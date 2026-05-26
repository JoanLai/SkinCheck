import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { z } from "zod";
import { createSkinDetection, getUserDetections, getDetectionById, createSkinIndicators, getIndicatorsByDetectionId, createCareRecommendations, getRecommendationsByDetectionId } from "./db";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  skinDetection: router({
    create: publicProcedure
      .input(
        z.object({
          userName: z.string().optional(),
          birthDate: z.string().optional(),
          overallScore: z.number().min(0).max(100),
          grade: z.enum(["A", "B", "C", "D"]),
          skinType: z.string(),
          skinAge: z.number().optional(),
          imageUrl: z.string().optional(),
          indicators: z.object({
            poresScore: z.number(),
            wrinklesScore: z.number(),
            spotsScore: z.number(),
            moistureScore: z.number(),
            sensitivityScore: z.number(),
            textureScore: z.number(),
            radianceScore: z.number(),
            uniformityScore: z.number(),
          }),
          recommendations: z.object({
            morningCare: z.string().optional(),
            eveningCare: z.string().optional(),
            focusCare: z.string().optional(),
            productRecommendations: z.string().optional(),
          }).optional(),
        })
      )
      .mutation(async ({ ctx, input }) => {
        // 允許未登錄用戶進行分析，但如果已登錄則保存到用戶帳戶
        const userId = ctx.user?.id || null;
        const detection = await createSkinDetection(userId, {
          userName: input.userName,
          birthDate: input.birthDate,
          overallScore: input.overallScore,
          grade: input.grade,
          skinType: input.skinType,
          skinAge: input.skinAge,
          imageUrl: input.imageUrl,
        });

        if (!detection) {
          throw new Error("Failed to create detection record");
        }

        await createSkinIndicators(detection.id, input.indicators);

        if (input.recommendations) {
          await createCareRecommendations(detection.id, input.recommendations);
        }

        return detection;
      }),

    list: protectedProcedure.query(async ({ ctx }) => {
      if (!ctx.user || !ctx.user.id) {
        throw new Error("User not authenticated");
      }
      try {
        return await getUserDetections(ctx.user.id);
      } catch (error) {
        console.error("[skinDetection.list] Error:", error);
        throw error;
      }
    }),

    getDetail: protectedProcedure
      .input(z.object({ detectionId: z.number() }))
      .query(async ({ ctx, input }) => {
        if (!ctx.user || !ctx.user.id) {
          throw new Error("User not authenticated");
        }
        const detection = await getDetectionById(input.detectionId);
        if (!detection || detection.userId !== ctx.user.id) {
          throw new Error("Detection not found or access denied");
        }

        const indicators = await getIndicatorsByDetectionId(input.detectionId);
        const recommendations = await getRecommendationsByDetectionId(input.detectionId);

        return {
          detection,
          indicators,
          recommendations,
        };
      }),
  }),
});

export type AppRouter = typeof appRouter;
