import express from 'express';
import { createHmac } from 'crypto';
import { User_SignUp_Validation, User_Login_Validatio } from '../validation/user.validation.js';
import jwt from 'jsonwebtoken';
import { Get_Hashed_Password } from '../Utils/hashed.js';
import { Get_User_By_Email, Inserting_User_Data } from '../services/user.services.js';
import { success } from 'zod';

const router = express.Router();

router.post('/signup', async (req, res) => {
  try {
    const Validation_Check = await User_SignUp_Validation.safeParseAsync(req.body);

    if (Validation_Check.error) {
      return res
        .status(400)
        .json({ success: false, message: Validation_Check.error.issues[0].message });
    }

    const { name, email, age, password } = Validation_Check.data;

    const ExistingUser = await Get_User_By_Email(email);

    if (ExistingUser) {
      
      return res
        .status(400)
        .json({ success: false, message: 'User With This Email Already exist' });
    }

    const { salt, password: hashpassword } = Get_Hashed_Password(password);

    const New_User = await Inserting_User_Data({
      name,
      age,
      email,
      password: hashpassword,
      salt,
    });

    return res.status(200).json({ success: true, data: { userdetails: New_User } });
  } catch (error) {
    return res.status(400).json({ success: false, message: 'Error is accuring in Sign Up', error });
  }
});

router.post('/login', async (req, res) => {
  try {
    const Login_Validation = await User_Login_Validatio.safeParseAsync(req.body);

    if (Login_Validation.error) {
      return res.json({ message: Login_Validation.error });
    }

    const { email, password } = Login_Validation.data;

    const ExistingUser = await Get_User_By_Email(email);

    if (!ExistingUser) {
      return res.json({ success: false, message: 'User With this Email Does Not Exist' });
    }

    const salt = ExistingUser.salt;
    const hashpassword = ExistingUser.password;

    const newhashedpassword = createHmac('sha256', salt).update(password).digest('hex');

    if (newhashedpassword !== hashpassword) {
      return res.status(401).json({ success: false, message: 'Incorrect password' });
    }

    const options = {
      httpOnly: true,
      secure: false, // MUST be false for localhost HTTP
      sameSite: 'lax', // Important for cross-origin
      path: '/', // Ensure cookie is available for all paths
    };

    const payload = {
      name: ExistingUser.name,
      id: ExistingUser.id,
      Age: ExistingUser.age,
      email: ExistingUser.email,
    };

    const token = jwt.sign(payload, process.env.password_jwt);

    return res
      .status(200)
      .cookie('token', token, options)
      .json({ success: true, status: 'Token Created Succesfully', token });
  } catch (erro) {
    return res.status(401).json({ success: false, message: 'Error is accuring in Login' });
  }
});

export default router;
