import { defineHandler } from "void";
import {
  SavesChangeBody,
  serveSaves,
  serveSavesChange,
} from "@/features/roadmap/account-saves.server";

export const GET = defineHandler(() => serveSaves());

export const PATCH = defineHandler.withValidator({ body: SavesChangeBody })(
  (_c, { body }) => serveSavesChange(body)
);
