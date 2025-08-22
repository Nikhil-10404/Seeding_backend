// seed-once.ts
import { Client, Databases, ID } from "node-appwrite";
import dummyData from "./data";

// === Appwrite config (keep or switch to envs) ===
const ENDPOINT   = "https://fra.cloud.appwrite.io/v1";
const PROJECT_ID = "689f4acb0019f2d2bc66";
const API_KEY    = "standard_7de18e47d6d481575ef51b7d22e9434c942b3121769a2f608d03c3a366211f00956c477a69171b4f7856e71e4b617f59d619485bfc8efa76b6be4e526a756750309429de92926a0a9d08e9e1e00633c63e2026e967c51cd1164a71c8f75d48742c7a4ba784203f0f60bfced5f74677045daa0d878609ebdbbaea7d0d8ff6933c";

const DATABASE_ID = "689f4cf400382bb1fa55";
const RESTAURANTS_COLLECTION_ID = "68a8499900095c6a7583"; // ← your restaurants collection

const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID).setKey(API_KEY);
const databases = new Databases(client);

// Clear all docs in the restaurants collection
async function clearAll() {
  const list = await databases.listDocuments(DATABASE_ID, RESTAURANTS_COLLECTION_ID);
  if (!list.documents.length) return;
  await Promise.all(
    list.documents.map((doc) =>
      databases.deleteDocument(DATABASE_ID, RESTAURANTS_COLLECTION_ID, doc.$id)
    )
  );
}

async function seedOnce() {
  console.log("🌱 Seeding Restaurants (one-off)...");
  await clearAll();
  console.log("🧹 Cleared existing documents");

  if (!Array.isArray(dummyData.restaurants) || dummyData.restaurants.length === 0) {
    console.log("ℹ️ No restaurants found in data.ts");
    return;
  }

  for (const r of dummyData.restaurants) {
    console.log("➕ Inserting:", r.name);
    await databases.createDocument(
      DATABASE_ID,
      RESTAURANTS_COLLECTION_ID,
      ID.unique(),
      {
        name: r.name,
        imageUrl: r.imageUrl,
        ...(r.description ? { description: r.description } : {}),
      }
    );
  }

  console.log("✅ Restaurants seeding complete.");
}

// Run and exit
seedOnce()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  });
