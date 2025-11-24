import { URLTable } from '../src/db/url.schema.js';
import { db } from '../src/index.js';

export const Inserting_Url_Data = async ({ shortcode, Target_Url, userid }) => {
  const [Adding_Url] = await db
    .insert(URLTable)
    .values({
      shortcode,
      Target_Url,
      userid,
    })
    .returning({
      id: URLTable.id,
      shortcode: URLTable.shortcode,
      Target_Url: URLTable.Target_Url,
    });

  return Adding_Url;
};
