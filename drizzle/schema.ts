import { sql } from "drizzle-orm";
import { pgTable, text } from "drizzle-orm/pg-core";

export const reports = pgTable("reports", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  kind: text("kind").notNull(),
  category: text("category").notNull(),
  location: text("location").notNull(),
  description: text("description").notNull(),
  reporter: text("reporter").notNull(),
  status: text("status").notNull().default("active"),
  photo: text("photo"),
  createdAt: text("created_at").notNull().default(sql`now()`),
});

export const claims = pgTable("claims", {
  id: text("id").primaryKey(),
  reportId: text("report_id").notNull().references(() => reports.id),
  claimantName: text("claimant_name").notNull(),
  claimantEmail: text("claimant_email").notNull(),
  whatsapp: text("whatsapp").notNull(),
  proof: text("proof").notNull(),
  status: text("status").notNull().default("Menunggu Verifikasi"),
  createdAt: text("created_at").notNull().default(sql`now()`),
});