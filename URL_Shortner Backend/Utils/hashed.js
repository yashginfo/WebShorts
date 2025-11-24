import { randomBytes, createHmac } from 'crypto';

export const Get_Hashed_Password = (password) => {
  const salt = randomBytes(256).toString('hex');
  const hashpassword = createHmac('sha256', salt).update(password).digest('hex');

  return { salt, password: hashpassword };
};
