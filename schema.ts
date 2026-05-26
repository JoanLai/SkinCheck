import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * 皮膚檢測記錄表
 * 存儲每次用戶的皮膚檢測數據
 */
export const skinDetections = mysqlTable("skinDetections", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  userName: varchar("userName", { length: 100 }),
  birthDate: varchar("birthDate", { length: 10 }),
  overallScore: int("overallScore").notNull(),
  grade: varchar("grade", { length: 1 }).notNull(),
  skinType: varchar("skinType", { length: 50 }).notNull(),
  skinAge: int("skinAge"),
  imageUrl: text("imageUrl"),
  detectionDate: timestamp("detectionDate").defaultNow().notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SkinDetection = typeof skinDetections.$inferSelect;
export type InsertSkinDetection = typeof skinDetections.$inferInsert;

/**
 * 膚質指標表
 */
export const skinIndicators = mysqlTable("skinIndicators", {
  id: int("id").autoincrement().primaryKey(),
  detectionId: int("detectionId").notNull(),
  poresScore: int("poresScore").notNull(),
  wrinklesScore: int("wrinklesScore").notNull(),
  spotsScore: int("spotsScore").notNull(),
  moistureScore: int("moistureScore").notNull(),
  sensitivityScore: int("sensitivityScore").notNull(),
  textureScore: int("textureScore").notNull(),
  radianceScore: int("radianceScore").notNull(),
  uniformityScore: int("uniformityScore").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SkinIndicator = typeof skinIndicators.$inferSelect;
export type InsertSkinIndicator = typeof skinIndicators.$inferInsert;

/**
 * 護理建議表
 */
export const careRecommendations = mysqlTable("careRecommendations", {
  id: int("id").autoincrement().primaryKey(),
  detectionId: int("detectionId").notNull(),
  morningCare: text("morningCare"),
  eveningCare: text("eveningCare"),
  focusCare: text("focusCare"),
  productRecommendations: text("productRecommendations"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type CareRecommendation = typeof careRecommendations.$inferSelect;
export type InsertCareRecommendation = typeof careRecommendations.$inferInsert;