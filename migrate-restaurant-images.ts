// migrate-images-to-storage.ts
// Copy external image URLs into Appwrite Storage, update docs to stable /view URLs.
// Idempotent: skips documents already pointing at your bucket.

import { Client, Databases, Storage, Query } from "node-appwrite";
import fetch from "node-fetch";
import FormData from "form-data";

// === Your Appwrite creds ===
const ENDPOINT   = "https://fra.cloud.appwrite.io/v1";
const PROJECT_ID = "689f4acb0019f2d2bc66";
const API_KEY    = "standard_7de18e47d6d481575ef51b7d22e9434c942b3121769a2f608d03c3a366211f00956c477a69171b4f7856e71e4b617f59d619485bfc8efa76b6be4e526a756750309429de92926a0a9d08e9e1e00633c63e2026e967c51cd1164a71c8f75d48742c7a4ba784203f0f60bfced5f74677045daa0d878609ebdbbaea7d0d8ff6933c";

const DATABASE_ID               = "689f4cf400382bb1fa55";
const RESTAURANTS_COLLECTION_ID = "68a8499900095c6a7583";
const MENU_ITEMS_COLLECTION_ID  = "68a9e32e00019e153f95"; // <-- fill this
const BUCKET_ID                 = "68a20c42001aef95854e";

// Placeholder if external URL fails
const PLACEHOLDER = "https://placehold.co/1200x800/png?text=Image";

const client    = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID).setKey(API_KEY);
const databases = new Databases(client);
const storage   = new Storage(client);

// Build public view URL (works if files are readable by "any")
const fileViewUrl = (fileId: string) =>
  `${ENDPOINT}/storage/buckets/${BUCKET_ID}/files/${fileId}/view?project=${PROJECT_ID}`;

const isHttpUrl = (s?: string) => !!s && /^https?:\/\//i.test(s.trim());
const isOurUrl  = (s?: string) => !!s && s.includes(`/storage/buckets/${BUCKET_ID}/files/`);

async function downloadToBuffer(url: string): Promise<Buffer> {
  const res = await fetch(url, { redirect: "follow" });
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
  const ab = await res.arrayBuffer();
  return Buffer.from(ab);
}

// Upload via raw multipart (HTTP API) so we don’t need InputFile
async function uploadBufferMultipart(buf: Buffer, filename: string): Promise<string> {
  const form = new FormData();
  form.append("fileId", "unique()");
  form.append("file", buf, { filename });

  const resp = await fetch(`${ENDPOINT}/storage/buckets/${BUCKET_ID}/files`, {
    method: "POST",
    headers: {
      "X-Appwrite-Project": PROJECT_ID,
      "X-Appwrite-Key": API_KEY,
      // If File Security is ON, you can add permissions here via query/body if needed
      ...form.getHeaders(),
    },
    body: form as any,
  });

  if (!resp.ok) {
    const text = await resp.text().catch(() => "");
    throw new Error(`Upload failed: ${resp.status} ${resp.statusText} ${text}`);
  }
  const json: any = await resp.json();
  return json.$id as string;
}

const safeName = (s: string) => (s || "file").replace(/[^\w.-]+/g, "_").slice(0, 60) + ".jpg";

async function uploadFromUrlOrPlaceholder(url: string, name: string) {
  try {
    const buf = await downloadToBuffer(url);
    return await uploadBufferMultipart(buf, safeName(name));
  } catch {
    const buf = await downloadToBuffer(PLACEHOLDER);
    return await uploadBufferMultipart(buf, safeName(`placeholder_${name}`));
  }
}

// -------- Restaurants --------
async function migrateRestaurants() {
  let cursor: string | undefined;
  let updated = 0;

  while (true) {
    const q: any[] = [Query.limit(100)];
    if (cursor) q.push(Query.cursorAfter(cursor));
    const page = await databases.listDocuments(DATABASE_ID, RESTAURANTS_COLLECTION_ID, q);
    if (!page.documents.length) break;

    for (const doc of page.documents as any[]) {
      const url: string | undefined = doc.imageUrl;
      if (!url || !isHttpUrl(url) || isOurUrl(url)) continue;

      const fileId = await uploadFromUrlOrPlaceholder(url, `restaurant_${doc.name || doc.$id}`);
      await databases.updateDocument(DATABASE_ID, RESTAURANTS_COLLECTION_ID, doc.$id, {
        imageUrl: fileViewUrl(fileId),
      });
      updated++;
      console.log(`✔ Restaurant migrated: ${doc.name || doc.$id}`);
    }

    if (page.documents.length < 100) break;
    cursor = page.documents[page.documents.length - 1].$id;
  }

  console.log(`✅ Restaurants updated: ${updated}`);
}

// -------- Menu Items --------
async function migrateMenuItems() {
  if (!MENU_ITEMS_COLLECTION_ID || MENU_ITEMS_COLLECTION_ID.startsWith("PUT_")) {
    console.warn("⚠️  MENU_ITEMS_COLLECTION_ID not set. Skipping menu items.");
    return;
  }

  let cursor: string | undefined;
  let updated = 0;

  while (true) {
    const q: any[] = [Query.limit(100)];
    if (cursor) q.push(Query.cursorAfter(cursor));
    const page = await databases.listDocuments(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, q);
    if (!page.documents.length) break;

    for (const doc of page.documents as any[]) {
      const url: string | undefined = doc.photoId;
      if (!url || !isHttpUrl(url) || isOurUrl(url)) continue;

      const fileId = await uploadFromUrlOrPlaceholder(url, `item_${doc.name || doc.$id}`);
      await databases.updateDocument(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, doc.$id, {
        photoId: fileViewUrl(fileId),
      });
      updated++;
      console.log(`✔ Menu item migrated: ${doc.name || doc.$id}`);
    }

    if (page.documents.length < 100) break;
    cursor = page.documents[page.documents.length - 1].$id;
  }

  console.log(`✅ Menu items updated: ${updated}`);
}

(async () => {
  console.log("🔄 Migrating all images to Appwrite Storage…");
  await migrateRestaurants();
  await migrateMenuItems();
  console.log("🎉 Image migration complete.");
})();
