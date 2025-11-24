import { pgTable, varchar, uuid, text, timestamp } from 'drizzle-orm/pg-core';
import { usersTable } from './schema.js';

export const URLTable = pgTable('URL_Table', {
  id: uuid().primaryKey().defaultRandom(),
  userid: uuid('User_id').references(() => usersTable.id),
  shortcode: varchar('short_code', { length: 155 }).notNull().unique(),
  Target_Url: text('Target_Url').notNull(),

  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});
