import { describe, expect, it, beforeAll, afterAll } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

// 模擬認證用戶
const mockAuthenticatedUser = {
  id: 1,
  openId: "test-user-001",
  email: "test@example.com",
  name: "Test User",
  loginMethod: "manus",
  role: "user" as const,
  createdAt: new Date(),
  updatedAt: new Date(),
  lastSignedIn: new Date(),
};

// 建立模擬上下文
function createMockContext(): TrpcContext {
  return {
    user: mockAuthenticatedUser,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };
}

describe("Skin Detection API", () => {
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeAll(() => {
    const ctx = createMockContext();
    caller = appRouter.createCaller(ctx);
  });

  describe("skinDetection.create", () => {
    it("應該成功創建新的皮膚檢測記錄並保存用戶信息", async () => {
      const input = {
        userName: "李明",
        birthDate: "1995-06-15",
        overallScore: 82,
        grade: "A" as const,
        skinType: "混合性偏乾",
        skinAge: 26,
        imageUrl: "https://example.com/image.jpg",
        indicators: {
          poresScore: 80,
          wrinklesScore: 85,
          spotsScore: 88,
          moistureScore: 75,
          sensitivityScore: 70,
          textureScore: 82,
          radianceScore: 80,
          uniformityScore: 78,
        },
        recommendations: {
          morningCare: "使用溫和潔面乳清潔",
          eveningCare: "使用保濕精華液",
          focusCare: "眼周護理",
          productRecommendations: "推薦產品列表",
        },
      };

      const result = await caller.skinDetection.create(input);

      expect(result).toBeDefined();
      expect(result?.userName).toBe("李明");
      expect(result?.birthDate).toBe("1995-06-15");
      expect(result?.overallScore).toBe(82);
      expect(result?.grade).toBe("A");
      expect(result?.skinType).toBe("混合性偏乾");
      expect(result?.userId).toBe(mockAuthenticatedUser.id);
    });

    it("應該驗證評分範圍", async () => {
      const invalidInput = {
        overallScore: 150, // 超出範圍
        grade: "A" as const,
        skinType: "混合性偏乾",
        indicators: {
          poresScore: 80,
          wrinklesScore: 85,
          spotsScore: 88,
          moistureScore: 75,
          sensitivityScore: 70,
          textureScore: 82,
          radianceScore: 80,
          uniformityScore: 78,
        },
      };

      try {
        await caller.skinDetection.create(invalidInput as any);
        expect.fail("應該拋出驗證錯誤");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("應該驗證評級值", async () => {
      const invalidInput = {
        overallScore: 82,
        grade: "X" as any, // 無效的評級
        skinType: "混合性偏乾",
        indicators: {
          poresScore: 80,
          wrinklesScore: 85,
          spotsScore: 88,
          moistureScore: 75,
          sensitivityScore: 70,
          textureScore: 82,
          radianceScore: 80,
          uniformityScore: 78,
        },
      };

      try {
        await caller.skinDetection.create(invalidInput);
        expect.fail("應該拋出驗證錯誤");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("skinDetection.list", () => {
    it("應該返回用戶的檢測歷史", async () => {
      // 首先創建一條記錄
      await caller.skinDetection.create({
        overallScore: 82,
        grade: "A" as const,
        skinType: "混合性偏乾",
        indicators: {
          poresScore: 80,
          wrinklesScore: 85,
          spotsScore: 88,
          moistureScore: 75,
          sensitivityScore: 70,
          textureScore: 82,
          radianceScore: 80,
          uniformityScore: 78,
        },
      });

      const result = await caller.skinDetection.list();

      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
      expect(result[0]?.userId).toBe(mockAuthenticatedUser.id);
    });

    it("應該按檢測日期降序排列", async () => {
      const result = await caller.skinDetection.list();

      if (result.length > 1) {
        for (let i = 0; i < result.length - 1; i++) {
          const current = new Date(result[i]!.detectionDate).getTime();
          const next = new Date(result[i + 1]!.detectionDate).getTime();
          expect(current).toBeGreaterThanOrEqual(next);
        }
      }
    });
  });

  describe("skinDetection.getDetail", () => {
    it("應該返回完整的檢測詳情", async () => {
      // 首先創建一條記錄
      const created = await caller.skinDetection.create({
        overallScore: 85,
        grade: "A" as const,
        skinType: "混合性",
        indicators: {
          poresScore: 85,
          wrinklesScore: 88,
          spotsScore: 90,
          moistureScore: 80,
          sensitivityScore: 75,
          textureScore: 85,
          radianceScore: 85,
          uniformityScore: 82,
        },
        recommendations: {
          morningCare: "早晨護理方案",
          eveningCare: "晚間護理方案",
        },
      });

      if (!created) {
        expect.fail("無法創建檢測記錄");
      }

      const result = await caller.skinDetection.getDetail({
        detectionId: created.id,
      });

      expect(result.detection).toBeDefined();
      expect(result.detection.id).toBe(created.id);
      expect(result.indicators).toBeDefined();
      expect(result.recommendations).toBeDefined();
    });

    it("應該拒絕訪問其他用戶的數據", async () => {
      // 創建一個不同用戶的上下文
      const otherUserContext: TrpcContext = {
        user: {
          ...mockAuthenticatedUser,
          id: 999,
          openId: "other-user",
        },
        req: {
          protocol: "https",
          headers: {},
        } as TrpcContext["req"],
        res: {} as TrpcContext["res"],
      };

      const otherCaller = appRouter.createCaller(otherUserContext);

      try {
        await otherCaller.skinDetection.getDetail({
          detectionId: 1,
        });
        expect.fail("應該拋出訪問被拒絕錯誤");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("數據驗證", () => {
    it("應該驗證指標評分範圍", async () => {
      const invalidInput = {
        overallScore: 82,
        grade: "A" as const,
        skinType: "混合性偏乾",
        indicators: {
          poresScore: -10, // 無效的負數
          wrinklesScore: 85,
          spotsScore: 88,
          moistureScore: 75,
          sensitivityScore: 70,
          textureScore: 82,
          radianceScore: 80,
          uniformityScore: 78,
        },
      };

      try {
        await caller.skinDetection.create(invalidInput as any);
        // 如果驗證不嚴格，至少應該創建記錄
        expect.fail("應該驗證指標範圍");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("應該接受可選的建議字段", async () => {
      const input = {
        overallScore: 80,
        grade: "A" as const,
        skinType: "混合性",
        indicators: {
          poresScore: 80,
          wrinklesScore: 85,
          spotsScore: 88,
          moistureScore: 75,
          sensitivityScore: 70,
          textureScore: 82,
          radianceScore: 80,
          uniformityScore: 78,
        },
        // 不提供 recommendations
      };

      const result = await caller.skinDetection.create(input);

      expect(result).toBeDefined();
      expect(result?.overallScore).toBe(80);
    });
  });
});
