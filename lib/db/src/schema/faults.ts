import { createInsertSchema } from "drizzle-zod";
import { integer, pgTable, text } from "drizzle-orm/pg-core";

export const faultUrgencies = ["Stop safely", "Address soon", "Monitor"] as const;
export type FaultUrgency = (typeof faultUrgencies)[number];

export const faultsTable = pgTable("car_faults", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  symptoms: text("symptoms").array().notNull(),
  causes: text("causes").array().notNull(),
  checks: text("checks").array().notNull(),
  urgency: text("urgency").$type<FaultUrgency>().notNull(),
  codes: text("codes").array().notNull(),
  aliases: text("aliases").array().notNull(),
  summary: text("summary").notNull(),
  sortOrder: integer("sort_order").notNull().default(0),
});

export const insertFaultSchema = createInsertSchema(faultsTable);
export type InsertFault = typeof faultsTable.$inferInsert;
export type FaultRecord = typeof faultsTable.$inferSelect;
