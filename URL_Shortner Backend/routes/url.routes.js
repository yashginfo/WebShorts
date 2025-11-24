import express from 'express';
import { Url_Shortner_Schema } from '../validation/user.validation.js';
import { db } from '../src/index.js';
import { URLTable } from '../src/db/url.schema.js';
import { nanoid } from 'nanoid';
import { Ensuring_User_Authentication } from '../middlewares/usermiddleware.js';
import { Inserting_Url_Data } from '../services/url.services.js';
import { eq, and, ne } from 'drizzle-orm';

const router = express.Router();

router.post('/shorten', Ensuring_User_Authentication, async (req, res) => {
  try {
    console.log('===== DEBUG START =====');
    console.log('1. req.body:', JSON.stringify(req.body));

    const Userid = req.user.id;
    console.log('2. Userid:', Userid);

    const url_validation = await Url_Shortner_Schema.safeParseAsync(req.body);
    console.log('3. Validation success:', url_validation.success);
    console.log('4. Validation data:', JSON.stringify(url_validation.data));

    if (!url_validation.success) {
      console.log('5. Validation FAILED');
      return res.status(400).json({
        message: 'Invalid URL format',
        error: url_validation.error.errors,
      });
    }

    console.log('6. About to destructure...');
    const { Url, Code } = url_validation.data;
    console.log('7. Url:', Url);
    console.log('8. Code:', Code);

    const shortcode = Code ?? nanoid(6);
    console.log('9. shortcode:', shortcode);

    console.log('10. Calling Inserting_Url_Data with:', {
      shortcode,
      Target_Url: Url,
      userid: Userid,
    });
    const Adding_Url = await Inserting_Url_Data({ shortcode, Target_Url: Url, userid: Userid });
    console.log('11. Result:', Adding_Url);

    return res.status(201).json({
      success: true,
      data: Adding_Url,
    });
  } catch (error) {
    console.error('===== ERROR =====');
    console.error('Message:', error.message);
    console.error('Stack:', error.stack);
    console.error('=================');

    return res.status(500).json({
      success: false,
      message: 'Failed to create short URL',
      error: error.message,
    });
  }
});

router.get('/allcodes', Ensuring_User_Authentication, async (req, res) => {
  const All_Codes = await db.select().from(URLTable).where(eq(URLTable.userid, req.user.id));

  return res.status(200).json({ Recieved: All_Codes });
});

router.delete('/:id', Ensuring_User_Authentication, async (req, res) => {
  try {
    const urlId = req.params.id;

    // Check if URL exists and belongs to user
    const [isuser_exist_with_url] = await db
      .select()
      .from(URLTable)
      .where(and(eq(URLTable.id, urlId), eq(URLTable.userid, req.user.id)))
      .limit(1);

    if (!isuser_exist_with_url) {
      return res.status(404).json({
        success: false,
        message: 'Short URL not found or you do not have permission to delete it',
      });
    }

    // Delete the URL
    await db.delete(URLTable).where(eq(URLTable.id, urlId));

    return res.status(200).json({
      success: true,
      message: 'Short URL deleted successfully',
    });
  } catch (error) {
    console.error('Delete error:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete short URL',
      error: error.message,
    });
  }
});

router.patch('/:id', Ensuring_User_Authentication, async (req, res) => {
  try {
    const urlId = req.params.id;

    const url_validation = await Url_Shortner_Schema.safeParseAsync(req.body);

    if (!url_validation.success) {
      console.log('5. Validation FAILED');
      return res.status(400).json({
        message: 'Invalid URL format',
        error: url_validation.error.errors,
      });
    }

    const { Url } = url_validation.data;

    const [updated_Url] = await db
      .update(URLTable)
      .set({ Target_Url: Url })
      .where(eq(URLTable.id, urlId))
      .returning({
        newUrl: URLTable.Target_Url,
      });

    return res.status(200).json({
      success: true,
      message: 'Short URL updated successfully',
      data: updated_Url.newUrl,
    });
  } catch (error) {
    console.error('Update error:', error);

    return res.status(500).json({
      success: false,
      message: 'Failed to update short URL',
      error: error.message,
    });
  }
});

export default router;
