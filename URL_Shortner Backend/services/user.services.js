import { usersTable } from '../src/db/schema.js';
import { db } from '../src/index.js';
import { eq } from 'drizzle-orm';

export const Get_User_By_Email = async (email) => {
  const [ExistingUser] = await db
    .select({
      id: usersTable.id,
      name: usersTable.name,
      email: usersTable.email,
      age: usersTable.age,
      salt: usersTable.salt,
      password: usersTable.password,
    })
    .from(usersTable)
    .where(eq(usersTable.email, email));

  return ExistingUser;
};

export const Inserting_User_Data = async (userdata) => {
  const New_User = await db
    .insert(usersTable)
    .values({
      name: userdata.name,
      email: userdata.email,
      age: userdata.age,
      password: userdata.password,

      salt: userdata.salt,
    })
    .returning({ id: usersTable.id });

  return New_User;
};
