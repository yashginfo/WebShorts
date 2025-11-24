import { pgTable, pgEnum, varchar, uuid, integer, text, timestamp } from 'drizzle-orm/pg-core';

//export const roleEnum = pgEnum("role_enum", ["ADMIN", "USER"]);

export const usersTable = pgTable('users', {
  id: uuid().primaryKey().defaultRandom(),
  name: varchar('full_name', { length: 255 }).notNull(),
  age: integer('age').notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: text('password').notNull(),
  salt: text('salt').notNull(),
  //role: roleEnum("role").notNull().default("USER"),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date()),
});
