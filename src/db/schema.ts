import { userTable } from "@auth-schema";
import { integer, sqliteTable, text } from "void/schema-d1";

/**
 * What a signed-in reader has saved on the map, one row a reader, so their
 * other devices show it too.
 *
 * Each of the two texts is a JSON object keyed by item, which a write changes
 * key by key, so two devices saving at once keep each other's changes.
 */
export const roadmapSaves = sqliteTable("roadmapSaves", {
  /** Each started item's status. */
  progress: text("progress").notNull(),
  /** When each lesson kept to read later was saved, in milliseconds. */
  readLater: text("readLater").notNull(),
  updatedAt: integer("updatedAt", { mode: "timestamp_ms" }).notNull(),
  userId: text("userId")
    .primaryKey()
    .references(() => userTable.id, { onDelete: "cascade" }),
});
