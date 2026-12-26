import {
  pgTable,
  text,
  integer,
  serial,
  timestamp,
  primaryKey,
} from "drizzle-orm/pg-core";
export const users = pgTable("users", {
  id: text().primaryKey(),
  username: text().notNull().unique(),
  score: integer(),
  customer: text("stripe_customer_id").unique(),
  checkout: text("stripe_checkout_id").unique(),
});
export const groups = pgTable("groups", {
  id: serial().primaryKey(),
  name: text().notNull().unique(),
  description: text().notNull(),
});
export const memberships = pgTable(
  "memberships",
  {
    uid: text()
      .notNull()
      .references(() => users.id),
    gid: integer()
      .notNull()
      .references(() => groups.id),
  },
  (t) => [primaryKey({ columns: [t.uid, t.gid] })],
);
export const messages = pgTable("messages", {
  id: serial().primaryKey(),
  uid: text()
    .notNull()
    .references(() => users.id),
  text: text().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
import { jsonb } from "drizzle-orm/pg-core";
export const attempts = pgTable("attempts", {
  id: text().primaryKey(),
  owner: text(),
  variant: integer().notNull().default(1),
  ids: integer().array().notNull(),
  deadline: timestamp({ withTimezone: true }).notNull(),
  draft: jsonb().notNull().default({}),
  final: jsonb(),
  saved: timestamp({ withTimezone: true }),
});
