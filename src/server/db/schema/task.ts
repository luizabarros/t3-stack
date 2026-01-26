import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { taskStatusEnum } from "@/server/db/schema/enums";
import { user } from "@/server/db/schema/auth";

export const tasks = pgTable("tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  status: taskStatusEnum("status")
    .default("pending")
    .notNull(),
  userId: text("user_id")
    .references(() => user.id)
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});
