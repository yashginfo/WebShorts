import 'dotenv/config';

import { eq } from 'drizzle-orm';
import { db } from './src/index.js';
import { URLTable } from './src/db/url.schema.js';
import express from 'express';
import User_data_Router from './routes/user.routes.js';
import { Ensuring_User_Authentication, UserMiddleware } from './middlewares/usermiddleware.js';
import Url_Shortner_Router from './routes/url.routes.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';

const app = express();
const port = 5000;

app.use(
  cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
    credentials: true,
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get('/', (req, res) => {
  return res.status(200).json({ status: 'Node is Up And Running Fast' });
});

app.use('/user',UserMiddleware, User_data_Router);
// app.get('/user', UserMiddleware, async (req, res) => {
//   console.log('6. In route handler, req.user:', req.user);

//   if (!req.user) {
//     return res.status(401).json({
//       success: false,
//       message: 'User not authenticated',
//     });
//   }

//   return res.json({
//     success: true,
//     user: req.user, // Make sure you're returning req.user
//   });
// });

app.use('/api', UserMiddleware , Url_Shortner_Router);

app.get('/:shortcode', async (req, res) => {
  try {
    const code = req.params.shortcode;

    const [Navigating_Address] = await db
      .select({ Target_Url: URLTable.Target_Url })
      .from(URLTable)
      .where(eq(URLTable.shortcode, code))
      .limit(1);

    if (!Navigating_Address) {
      return res.status(404).json({
        success: false,
        message: 'Short URL not found',
      });
    }

    return res.redirect(Navigating_Address.Target_Url);
  } catch (error) {
    console.error('Redirect error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to redirect',
    });
  }
});

app.listen(port, () => {
  console.log('Server is working normal');
});
