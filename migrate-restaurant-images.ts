// migrate-restaurant-images.ts
import { Client, Databases, Storage } from "node-appwrite";
import { writeFileSync, createReadStream, unlinkSync } from "fs";
import { tmpdir } from "os";
import path from "path";
import FormData from "form-data";
// If Node < 18, keep node-fetch:
import fetch from "node-fetch";

const ENDPOINT   = "https://fra.cloud.appwrite.io/v1"; // <-- keep https
const PROJECT_ID = "689f4acb0019f2d2bc66";
const API_KEY    = "standard_7de18e47d6d481575ef51b7d22e9434c942b3121769a2f608d03c3a366211f00956c477a69171b4f7856e71e4b617f59d619485bfc8efa76b6be4e526a756750309429de92926a0a9d08e9e1e00633c63e2026e967c51cd1164a71c8f75d48742c7a4ba784203f0f60bfced5f74677045daa0d878609ebdbbaea7d0d8ff6933c";                   // <-- put your key

const DATABASE_ID = "689f4cf400382bb1fa55";
const RESTAURANTS_COLLECTION_ID = "68a8499900095c6a7583";
const BUCKET_ID = "68a20c42001aef95854e";

type RestaurantDoc = {
  $id: string;
  name?: string;
  imageUrl?: string;    // URL field (we will write a https view URL)
  description?: string;
};

const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID).setKey(API_KEY);
const databases = new Databases(client);
const storage = new Storage(client);

function isHttpUrl(s?: string) {
  return !!s && /^https?:\/\//i.test(s.trim());
}

async function listRestaurants(): Promise<RestaurantDoc[]> {
  const res = await databases.listDocuments(DATABASE_ID, RESTAURANTS_COLLECTION_ID);
  return res.documents as unknown as RestaurantDoc[];
}

async function downloadToTempFile(url: string, nameBase: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Fetch failed: ${res.status} ${res.statusText}`);
  const arrayBuffer = await res.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const safe = (nameBase || "restaurant").replace(/[^\w.-]+/g, "_").slice(0, 40);
  const filePath = path.join(tmpdir(), `${safe}_${Date.now()}.jpg`);
  writeFileSync(filePath, buffer);
  return filePath;
}

async function uploadFileMultipart(filePath: string, filename: string): Promise<string> {
  const form = new FormData();
  form.append("fileId", "unique()"); // REQUIRED for HTTP API
  form.append("file", createReadStream(filePath), { filename });

  const resp = await fetch(`${ENDPOINT}/storage/buckets/${BUCKET_ID}/files`, {
    method: "POST",
    headers: {
      "X-Appwrite-Project": PROJECT_ID,
      "X-Appwrite-Key": API_KEY,
      ...form.getHeaders(),
    },
    body: form as any,
  });

  if (!resp.ok) {
    const text = await resp.text().catch(() => "");
    throw new Error(`Upload failed: ${resp.status} ${resp.statusText} ${text}`);
  }

  const json: any = await resp.json();
  const fileId: string = json.$id;
  if (!fileId) throw new Error("Upload succeeded but no fileId in response");
  return fileId;
}

async function migrate() {
  console.log("🔄 Migrating restaurant images to Appwrite Storage…");

  const restaurants = await listRestaurants();
  console.log(`Found ${restaurants.length} restaurant docs.`);

  for (const r of restaurants) {
    const current = r.imageUrl?.trim();
    const label = `${r.$id} (${r.name || "Unnamed"})`;

    if (!current) { console.log(`• ${label}: no imageUrl → skip`); continue; }
    if (!isHttpUrl(current)) { console.log(`• ${label}: already migrated (not http/https) → skip`); continue; }

    let tempPath = "";
    try {
      console.log(`• ${label}: downloading ${current} …`);
      tempPath = await downloadToTempFile(current, r.name || "restaurant");

      const filename = path.basename(tempPath);
      console.log(`  ⬆️ uploading "${filename}" to bucket ${BUCKET_ID} via multipart…`);
      const fileId = await uploadFileMultipart(tempPath, filename);

      // 🔁 Manually build a fully-qualified VIEW URL (no transformations)
      // Format: https://<endpoint>/storage/buckets/{bucketId}/files/{fileId}/view?project={projectId}
      // (ENDPOINT already has /v1)
      const viewUrl = `${ENDPOINT}/storage/buckets/${BUCKET_ID}/files/${fileId}/view?project=${PROJECT_ID}`;
      console.log("  🔗 view URL to save:", viewUrl);

      // Write the https view URL into your URL field
      await databases.updateDocument(DATABASE_ID, RESTAURANTS_COLLECTION_ID, r.$id, {
        imageUrl: viewUrl,
      });

      console.log(`  ✅ ${label}: migrated to view URL`);
    } catch (err: any) {
      console.error(`  ❌ ${label}: ${err?.message || err}`);
    } finally {
      if (tempPath) { try { unlinkSync(tempPath); } catch {} }
    }
  }

  console.log("✅ Migration complete.");
}

migrate().catch((e) => {
  console.error("Migration crashed:", e);
  process.exit(1);
});
