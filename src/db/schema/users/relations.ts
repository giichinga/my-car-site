import { relations } from "drizzle-orm";

import { uploadsTable } from "../uploads/tables";
import {
  accountTable,
  sessionTable,
  twoFactorTable,
  userTable,
} from "./tables";

export const userRelations = relations(userTable, ({ many }) => ({
  accounts: many(accountTable),
  sessions: many(sessionTable),
  twoFactors: many(twoFactorTable),
  uploads: many(uploadsTable),
}));

export const sessionRelations = relations(sessionTable, ({ one }) => ({
  user: one(userTable, {
    fields: [sessionTable.userId],
    references: [userTable.id],
  }),
}));

export const accountRelations = relations(accountTable, ({ one }) => ({
  user: one(userTable, {
    fields: [accountTable.userId],
    references: [userTable.id],
  }),
}));

export const twoFactorRelations = relations(twoFactorTable, ({ one }) => ({
  user: one(userTable, {
    fields: [twoFactorTable.userId],
    references: [userTable.id],
  }),
}));
