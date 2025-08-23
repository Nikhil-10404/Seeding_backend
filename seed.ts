// seed.ts
import { Client, Databases, ID, Query, Models } from "node-appwrite";
import { RESTAURANTS, MENU_ITEMS } from "./data";

// ===== Appwrite config (fill these) =====
const ENDPOINT   = "https://fra.cloud.appwrite.io/v1";
const PROJECT_ID = "689f4acb0019f2d2bc66";
const API_KEY    = "standard_7de18e47d6d481575ef51b7d22e9434c942b3121769a2f608d03c3a366211f00956c477a69171b4f7856e71e4b617f59d619485bfc8efa76b6be4e526a756750309429de92926a0a9d08e9e1e00633c63e2026e967c51cd1164a71c8f75d48742c7a4ba784203f0f60bfced5f74677045daa0d878609ebdbbaea7d0d8ff6933c";

const DATABASE_ID                 = "689f4cf400382bb1fa55";
const RESTAURANTS_COLLECTION_ID   = "68a8499900095c6a7583";
const MENU_ITEMS_COLLECTION_ID    = "68a9e32e00019e153f95";

// ===== Strongly-typed documents (your schema) =====
interface RestaurantDoc extends Models.Document {
  name: string;
  description?: string;
  imageUrl?: string;
  openingsstart: string;
  openingend: string;
  opendays: number[];
  timezone?: string;
}

interface MenuItemDoc extends Models.Document {
  name: string;
  price: number;
  photoId?: string;
  description?: string;
  restaurant: string; // relation (document id)
}

// ===== Client =====
const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID).setKey(API_KEY);
const databases = new Databases(client);

// ----- Seed Restaurants (upsert) -----
async function seedRestaurants() {
  console.log("🌱 Seeding Restaurants (upsert)...");
  const slugToId = new Map<string, string>();

  for (const r of RESTAURANTS) {
    // Find by unique name
    const found = await databases.listDocuments(DATABASE_ID, RESTAURANTS_COLLECTION_ID, [
      Query.equal("name", r.name),
      Query.limit(1),
    ]);

    if (found.total > 0) {
      const doc = found.documents[0] as any;

      // Compare fields (undefined-safe)
      const needsUpdate =
        (doc.description ?? "")           !== (r.description ?? "") ||
        (doc.imageUrl ?? "")              !== (r.imageUrl ?? "") ||
        (doc.openingsstart ?? "")         !== (r.openingsstart ?? "") ||
        (doc.openingend ?? "")            !== (r.openingend ?? "") ||
        JSON.stringify(doc.opendays ?? []) !== JSON.stringify(r.opendays ?? []) ||
        (doc.timezone ?? "")              !== (r.timezone ?? "");

      if (needsUpdate) {
        await databases.updateDocument(DATABASE_ID, RESTAURANTS_COLLECTION_ID, doc.$id, {
          description:   r.description ?? "",
          imageUrl:      r.imageUrl ?? "",
          openingsstart: r.openingsstart,
          openingend:    r.openingend,
          opendays:      r.opendays ?? [],
          timezone:      r.timezone ?? "",
        });
        console.log(`🔄 Updated: ${r.name}`);
      } else {
        console.log(`✔ Skipped (no changes): ${r.name}`);
      }

      slugToId.set(r.slug, doc.$id);
    } else {
      // Create new
      const created = await databases.createDocument<RestaurantDoc>(
        DATABASE_ID,
        RESTAURANTS_COLLECTION_ID,
        ID.unique(),
        {
          name:          r.name,
          description:   r.description ?? "",
          imageUrl:      r.imageUrl ?? "",
          openingsstart: r.openingsstart,
          openingend:    r.openingend,
          opendays:      r.opendays ?? [],
          timezone:      r.timezone ?? "",
        }
      );
      slugToId.set(r.slug, created.$id);
      console.log(`➕ Created: ${r.name}`);
    }
  }

  return slugToId;
}

// ----- Seed Menu Items (upsert) -----
async function seedMenuItems(slugToId: Map<string, string>) {
  console.log("🌱 Seeding Menu Items (upsert)...");
  for (const m of MENU_ITEMS) {
    const restaurantId = slugToId.get(m.restaurantSlug);
    if (!restaurantId) {
      console.warn(`⚠️ Skipped (no restaurant): ${m.name}`);
      continue;
    }

    // Unique by (name + restaurant)
    const found = await databases.listDocuments(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, [
      Query.equal("name", m.name),
      Query.equal("restaurant", restaurantId),
      Query.limit(1),
    ]);

    if (found.total > 0) {
      const doc = found.documents[0] as any;

      const needsUpdate =
        Number(doc.price)           !== Number(m.price) ||
        (doc.photoId ?? "")         !== (m.photoId ?? "") ||
        (doc.description ?? "")     !== (m.description ?? "");

      if (needsUpdate) {
        await databases.updateDocument(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, doc.$id, {
          price:       Number(m.price),
          photoId:     m.photoId ?? "",
          description: m.description ?? "",
          // restaurant stays the same
        });
        console.log(`🔄 Updated: ${m.name}`);
      } else {
        console.log(`✔ Skipped (no changes): ${m.name}`);
      }
    } else {
      await databases.createDocument<MenuItemDoc>(
        DATABASE_ID,
        MENU_ITEMS_COLLECTION_ID,
        ID.unique(),
        {
          name:        m.name,
          price:       Number(m.price),
          photoId:     m.photoId ?? "",
          description: m.description ?? "",
          restaurant:  restaurantId,
        }
      );
      console.log(`➕ Created: ${m.name}`);
    }
  }
}

// ----- Run once -----
async function seedOnce() {
  try {
    const slugToId = await seedRestaurants();
    await seedMenuItems(slugToId);
    console.log("✅ Seeding complete.");
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seedOnce();
