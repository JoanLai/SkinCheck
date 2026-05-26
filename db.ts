import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, skinDetections, InsertSkinDetection, SkinDetection, skinIndicators, InsertSkinIndicator, careRecommendations, InsertCareRecommendation } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// 皮膚檢測相關查詢函數

export async function createSkinDetection(
  userId: number | null,
  data: Omit<InsertSkinDetection, 'userId'>
): Promise<SkinDetection | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create detection: database not available");
    return null;
  }

  try {
    const result = await db.insert(skinDetections).values({
      ...data,
      userId,
    });
    
    const insertResult = result as any;
    const detectionId = insertResult.insertId || insertResult[0]?.insertId;
    
    if (!detectionId) {
      console.error("[Database] Failed to get insert ID");
      return null;
    }
    
    const records = await db.select().from(skinDetections).where(eq(skinDetections.id, Number(detectionId)));
    return records.length > 0 ? records[0] : null;
  } catch (error) {
    console.error("[Database] Failed to create detection:", error);
    throw error;
  }
}

export async function getUserDetections(userId: number): Promise<SkinDetection[]> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get detections: database not available");
    return [];
  }

  try {
    return await db
      .select()
      .from(skinDetections)
      .where(eq(skinDetections.userId, userId))
      .orderBy(desc(skinDetections.detectionDate));
  } catch (error) {
    console.error("[Database] Failed to get detections:", error);
    return [];
  }
}

export async function getDetectionById(detectionId: number): Promise<SkinDetection | null> {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get detection: database not available");
    return null;
  }

  try {
    const result = await db
      .select()
      .from(skinDetections)
      .where(eq(skinDetections.id, detectionId))
      .limit(1);
    return result.length > 0 ? result[0] : null;
  } catch (error) {
    console.error("[Database] Failed to get detection:", error);
    return null;
  }
}

export async function createSkinIndicators(
  detectionId: number,
  data: Omit<InsertSkinIndicator, 'detectionId'>
) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create indicators: database not available");
    return null;
  }

  try {
    await db.insert(skinIndicators).values({
      ...data,
      detectionId,
    });
    return true;
  } catch (error) {
    console.error("[Database] Failed to create indicators:", error);
    return null;
  }
}

export async function getIndicatorsByDetectionId(detectionId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get indicators: database not available");
    return null;
  }

  try {
    const result = await db
      .select()
      .from(skinIndicators)
      .where(eq(skinIndicators.detectionId, detectionId))
      .limit(1);
    return result.length > 0 ? result[0] : null;
  } catch (error) {
    console.error("[Database] Failed to get indicators:", error);
    return null;
  }
}

export async function createCareRecommendations(
  detectionId: number,
  data: Omit<InsertCareRecommendation, 'detectionId'>
) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot create recommendations: database not available");
    return null;
  }

  try {
    await db.insert(careRecommendations).values({
      ...data,
      detectionId,
    });
    return true;
  } catch (error) {
    console.error("[Database] Failed to create recommendations:", error);
    return null;
  }
}

export async function getRecommendationsByDetectionId(detectionId: number) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get recommendations: database not available");
    return null;
  }

  try {
    const result = await db
      .select()
      .from(careRecommendations)
      .where(eq(careRecommendations.detectionId, detectionId))
      .limit(1);
    return result.length > 0 ? result[0] : null;
  } catch (error) {
    console.error("[Database] Failed to get recommendations:", error);
    return null;
  }
}
