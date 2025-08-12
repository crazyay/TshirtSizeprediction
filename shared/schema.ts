import { sql } from "drizzle-orm";
import { pgTable, text, varchar, real, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const predictions = pgTable("predictions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  height: real("height").notNull(),
  weight: real("weight").notNull(),
  age: integer("age"),
  daily_calorie_intake: integer("daily_calorie_intake"),
  steps_per_day: integer("steps_per_day"),
  predicted_size: text("predicted_size").notNull(),
  confidence: real("confidence").notNull(),
  created_at: text("created_at").default(sql`CURRENT_TIMESTAMP`),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertPredictionSchema = createInsertSchema(predictions).omit({
  id: true,
  created_at: true,
}).extend({
  height: z.number().min(120).max(220),
  weight: z.number().min(30).max(200),
  age: z.number().min(13).max(100).optional(),
  daily_calorie_intake: z.number().min(1000).max(5000).optional(),
  steps_per_day: z.number().min(1000).max(30000).optional(),
});

export const predictionRequestSchema = insertPredictionSchema.omit({
  predicted_size: true,
  confidence: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertPrediction = z.infer<typeof insertPredictionSchema>;
export type Prediction = typeof predictions.$inferSelect;
export type PredictionRequest = z.infer<typeof predictionRequestSchema>;

export interface PredictionResponse {
  predicted_size: string;
  confidence: number;
  breakdown: {
    small: number;
    medium: number;
    large: number;
  };
}
