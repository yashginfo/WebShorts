import jwt from 'jsonwebtoken';

/**
 *
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 */
export const UserMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.token || req.header['Authorization']?.trim().replace('Bearer ', '');

    if (!token) {
      return next();
      // return res.status(401).json({ message: 'No token provided' });
    }
    const decoded = jwt.verify(token, process.env.password_jwt);
    req.user = decoded;

    return next();
  } catch (error) {
    return next();
    // console.log('5. Error occurred:', error.message);
    // if (error.name === 'JsonWebTokenError') {
    //   return res.status(401).json({ message: 'Invalid token' });
    // }
    // if (error.name === 'TokenExpiredError') {
    //   return res.status(401).json({ message: 'Token expired' });
    // }
    // return res.status(500).json({ message: 'Authentication error' });
  }
};

export const User_Authentication = async (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: 'You must be authenticated' });
  }
  next();
};

export const Ensuring_User_Authentication = (req, res, next) => {
  if (!req.user?.role == "admin") {
    return res.status(401).json({ message: 'You must be authorized' });
  }
  next();
};
