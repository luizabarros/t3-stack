import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { users } from "@/server/db/schema/user";
import { taskStatusEnum } from "@/server/db/schema/enums";

export const tasks = pgTable("tasks", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: text("title").notNull(),
  description: text("description"),
  status: taskStatusEnum("status")
    .default("pending")
    .notNull(),
  userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});
