// seed.ts
import { Client, Databases, ID, Query, Models } from "node-appwrite";
import { RESTAURANTS, MENU_ITEMS } from "./data";

/* ================= Appwrite config ================= */
const ENDPOINT   = "https://fra.cloud.appwrite.io/v1";
const PROJECT_ID = "689f4acb0019f2d2bc66";
const API_KEY    = "standard_7de18e47d6d481575ef51b7d22e9434c942b3121769a2f608d03c3a366211f00956c477a69171b4f7856e71e4b617f59d619485bfc8efa76b6be4e526a756750309429de92926a0a9d08e9e1e00633c63e2026e967c51cd1164a71c8f75d48742c7a4ba784203f0f60bfced5f74677045daa0d878609ebdbbaea7d0d8ff6933c";

const DATABASE_ID               = "689f4cf400382bb1fa55";
const RESTAURANTS_COLLECTION_ID = "68a8499900095c6a7583";
const MENU_ITEMS_COLLECTION_ID  = "68a9e32e00019e153f95";

/* ================= Types ================= */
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
  seedKey: string;          // NEW: stable slug from data.ts (unique)
  name: string;
  price: number;
  photoId?: string;
  description?: string;
  restaurant: string;       // relation (restaurant $id)
  category?: string;
  veg: boolean;
  pairWith: string[];       // will be stored as REAL $ids after pass 2
}

/* ================= Client ================= */
const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID).setKey(API_KEY);
const databases = new Databases(client);

/* ================= Retry helper ================= */
const SLOW_ERRORS = ["UND_ERR_CONNECT_TIMEOUT", "fetch failed"];
function isTransient(err: any) {
  const msg = String(err?.message || err || "");
  const code = String(err?.code || err?.response?.code || "");
  return SLOW_ERRORS.some((k) => msg.includes(k)) || code === "408" || code === "503";
}
async function withRetry<T>(label: string, fn: () => Promise<T>, tries = 5): Promise<T> {
  let lastErr: any;
  for (let i = 1; i <= tries; i++) {
    try { return await fn(); }
    catch (err: any) {
      lastErr = err;
      if (!isTransient(err) || i === tries) break;
      const wait = Math.min(1000 * 2 ** (i - 1), 8000);
      console.warn(`⏳ ${label}: transient (${err?.code || err?.message}). retry ${i}/${tries - 1} in ${wait}ms`);
      await new Promise(r => setTimeout(r, wait));
    }
  }
  console.error(`❌ ${label}: giving up.`, lastErr?.message || lastErr);
  throw lastErr;
}

/* ================= Index Type shim ================= */
const INDEX_TYPE_KEY: any = ((): any => {
  const anyDb: any = databases as any;
  return anyDb?.IndexType?.Key ?? anyDb?.DatabaseIndexType?.Key ?? "key";
})();

/* ================= Schema helpers ================= */
async function ensureMenuAttributesAndIndexes() {
  // category (string)
  await withRetry("attr:category", async () => {
    try {
      // @ts-ignore
      await databases.createStringAttribute(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, "category", 64, false, undefined, false, undefined);
      console.log("🆕 Created attribute: category");
    } catch (e: any) { if ((e.code||e.response?.code) !== 409) throw e; }

  });

  // veg (boolean)
  await withRetry("attr:veg", async () => {
    try {
      // @ts-ignore
      await databases.createBooleanAttribute(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, "veg", false, true, false);
      console.log("🆕 Created attribute: veg");
    } catch (e: any) { if ((e.code||e.response?.code) !== 409) throw e; }
  });

  // pairWith (string[])
  await withRetry("attr:pairWith[]", async () => {
    try {
      // @ts-ignore
      await databases.createStringAttribute(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, "pairWith", 128, false, undefined, true, undefined);
      console.log("🆕 Created attribute: pairWith[]");
    } catch (e: any) { if ((e.code||e.response?.code) !== 409) throw e; }
  });

  // seedKey (string, unique)
  await withRetry("attr:seedKey", async () => {
    try {
      // @ts-ignore
      await databases.createStringAttribute(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, "seedKey", 64, true, undefined, false, undefined);
      console.log("🆕 Created attribute: seedKey");
    } catch (e: any) { if ((e.code||e.response?.code) !== 409) throw e; }
  });

  // indexes
  await withRetry("index:idx_category_eq", async () => {
    try {
      // @ts-ignore
      await databases.createIndex(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, "idx_category_eq", INDEX_TYPE_KEY, ["category"], ["ASC"]);
      console.log("🆕 Created index: idx_category_eq");
    } catch (e: any) { if ((e.code||e.response?.code) !== 409) throw e; }
  });

  await withRetry("index:idx_veg_eq", async () => {
    try {
      // @ts-ignore
      await databases.createIndex(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, "idx_veg_eq", INDEX_TYPE_KEY, ["veg"], ["ASC"]);
      console.log("🆕 Created index: idx_veg_eq");
    } catch (e: any) { if ((e.code||e.response?.code) !== 409) throw e; }
  });

  // unique index on seedKey
  await withRetry("index:uniq_seedKey", async () => {
    try {
      // @ts-ignore
      await databases.createIndex(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, "uniq_seedKey", INDEX_TYPE_KEY, ["seedKey"], ["ASC"]);
      console.log("🆕 Created index: uniq_seedKey");
    } catch (e: any) { if ((e.code||e.response?.code) !== 409) throw e; }
  });
}

/* ================= Category inference (fallback) ================= */
function inferCategory(name: string): string {
  const n = (name || "").toLowerCase();
  if (/(pani|sev|bhel|papdi|chaat|tikki|raj kachori)/.test(n)) return "Chaat";
  if (/(samosa|kachori|pakora|pakode|bhajiya)/.test(n)) return "Fried Snacks";
  if (/(vada pav|pav bhaji|misal|tawa pulao)/.test(n)) return "Mumbai Specials";
  if (/(chhole|bhature|rajma|kadhi)/.test(n)) return "North Indian Plates";
  if (/(chowmein|hakka|schezwan|fried rice|manchurian|chilli)/.test(n)) return "Indo-Chinese";
  if (/momo/.test(n)) return "Momos";
  if (/(dal)/.test(n)) return "Dals";
  if (/(paneer|curry|sabzi|gobi|palak|veg curry)/.test(n)) return "Curries";
  if (/(jeera rice|biryani|pulao)/.test(n)) return "Rice & Biryani";
  if (/(naan|roti|kulcha|paratha)/.test(n)) return "Breads & Rotis";
  if (/(raita|salad|papad|pickle)/.test(n)) return "Sides";
  if (/(rasgulla|gulab|kheer|jalebi|sandesh|laddu|barfi|halwa|katli|rasmalai|cham cham)/.test(n)) return "Desserts";
  if (/(chai|coffee|hot chocolate|badam milk)/.test(n)) return "Hot Beverages";
  if (/(lassi|curd)/.test(n)) return "Lassi & Yogurt Drinks";
  if (/(juice|jaljeera|shikanji|thandai|kokum|soda|lime)/.test(n)) return "Coolers";
  if (/(shake|smoothie)/.test(n)) return /(shake)/.test(n) ? "Shakes" : "Smoothies";
  if (/(idli|dosa|vada|upma)/.test(n)) return "South Indian Breakfast";
  if (/(poha|paratha|thepla|kulche|sandwich|toast|chilla|omelette)/.test(n)) return "North & West Indian Breakfast";
  return "Others";
}

/* ================= Seeders ================= */
async function seedRestaurants() {
  console.log("🌱 Seeding Restaurants (upsert)...");
  const slugToId = new Map<string, string>();

  for (const r of RESTAURANTS) {
    const found = await withRetry("listDocuments(restaurants)", () =>
      databases.listDocuments<RestaurantDoc>(DATABASE_ID, RESTAURANTS_COLLECTION_ID, [
        Query.equal("name", r.name),
        Query.limit(1),
      ])
    );

    if (found.total > 0) {
      const doc = found.documents[0];
      const needsUpdate =
        (doc.description ?? "") !== (r.description ?? "") ||
        (doc.imageUrl ?? "") !== (r.imageUrl ?? "") ||
        (doc.openingsstart ?? "") !== (r.openingsstart ?? "") ||
        (doc.openingend ?? "") !== (r.openingend ?? "") ||
        JSON.stringify(doc.opendays ?? []) !== JSON.stringify(r.opendays ?? []) ||
        (doc.timezone ?? "") !== (r.timezone ?? "");

      if (needsUpdate) {
        await withRetry("updateDocument(restaurant)", () =>
          databases.updateDocument<RestaurantDoc>(DATABASE_ID, RESTAURANTS_COLLECTION_ID, doc.$id, {
            description: r.description ?? "",
            imageUrl: r.imageUrl ?? "",
            openingsstart: r.openingsstart,
            openingend: r.openingend,
            opendays: r.opendays ?? [],
            timezone: r.timezone ?? "",
          })
        );
        console.log(`🔄 Updated: ${r.name}`);
      } else {
        console.log(`✔ Skipped (no changes): ${r.name}`);
      }
      slugToId.set(r.slug, doc.$id);
    } else {
      const created = await withRetry("createDocument(restaurant)", () =>
        databases.createDocument<RestaurantDoc>(DATABASE_ID, RESTAURANTS_COLLECTION_ID, ID.unique(), {
          name: r.name,
          description: r.description ?? "",
          imageUrl: r.imageUrl ?? "",
          openingsstart: r.openingsstart,
          openingend: r.openingend,
          opendays: r.opendays ?? [],
          timezone: r.timezone ?? "",
        })
      );
      slugToId.set(r.slug, created.$id);
      console.log(`➕ Created: ${r.name}`);
    }
  }
  return slugToId;
}

async function seedMenuItems(slugToId: Map<string, string>) {
  console.log("🌱 Seeding Menu Items (2-pass: upsert by seedKey, then link pairWith)…");

  // -------- Pass 1: Upsert all items by seedKey (without pairWith) --------
  const seedToDocId = new Map<string, string>();

  for (const m of MENU_ITEMS as Array<{
    id: string;                 // seedKey
    restaurantSlug: string;
    name: string;
    price: number | string;
    photoId?: string;
    description?: string;
    category?: string;
    veg: boolean;
    pairWith?: string[];        // seed keys
  }>) {
    const restaurantId = slugToId.get(m.restaurantSlug);
    if (!restaurantId) { console.warn(`⚠️ Skipped (no restaurant): ${m.name}`); continue; }

    const category = (m as any).category ?? inferCategory(m.name);

    // Find by seedKey
    const found = await withRetry("listDocuments(menuitems by seedKey)", () =>
      databases.listDocuments<MenuItemDoc>(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, [
        Query.equal("seedKey", m.id),
        Query.limit(1),
      ])
    );

    const base = {
      seedKey: m.id,
      name: m.name,
      price: Number(m.price),
      photoId: m.photoId ?? "",
      description: m.description ?? "",
      restaurant: restaurantId,
      category,
      veg: Boolean(m.veg),
      // pairWith intentionally left for pass 2 (we'll convert seed keys → $ids)
    };

    if (found.total > 0) {
      const doc = found.documents[0];
      const needsUpdate =
        doc.seedKey !== base.seedKey ||
        doc.name !== base.name ||
        Number(doc.price) !== base.price ||
        (doc.photoId ?? "") !== base.photoId ||
        (doc.description ?? "") !== base.description ||
        (doc.restaurant ?? "") !== base.restaurant ||
        (doc.category ?? "") !== base.category ||
        Boolean(doc.veg) !== base.veg;

      if (needsUpdate) {
        await withRetry(`update(menuitem:${m.id})`, () =>
          databases.updateDocument<MenuItemDoc>(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, doc.$id, base as any)
        );
        console.log(`🔄 Updated: ${m.name} (${m.id})`);
      } else {
        console.log(`✔ Skipped (no changes): ${m.name} (${m.id})`);
      }
      seedToDocId.set(m.id, doc.$id);
    } else {
      const created = await withRetry(`create(menuitem:${m.id})`, () =>
        databases.createDocument<MenuItemDoc>(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, ID.unique(), {
          ...base,
          pairWith: [], // temp
        } as any)
      );
      console.log(`➕ Created: ${m.name} (${m.id})`);
      seedToDocId.set(m.id, created.$id);
    }
  }

  // -------- Pass 2: Convert pairWith (seed keys) → actual $ids --------
  for (const m of MENU_ITEMS as Array<{ id: string; pairWith?: string[] }>) {
    const thisDocId = seedToDocId.get(m.id);
    if (!thisDocId) continue;

    const seedPairs = Array.isArray(m.pairWith) ? m.pairWith : [];
    const resolved = seedPairs.map(sk => seedToDocId.get(sk)).filter(Boolean) as string[];

    // Fetch current doc to compare existing pairWith
    const curr = await withRetry(`get(menuitem for pairWith:${m.id})`, () =>
      databases.getDocument<MenuItemDoc>(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, thisDocId)
    );

    const same =
      JSON.stringify((curr.pairWith ?? []).sort()) === JSON.stringify(resolved.slice().sort());
    if (same) {
      console.log(`✔ pairWith unchanged: ${m.id}`);
      continue;
    }

    await withRetry(`update pairWith (${m.id})`, () =>
      databases.updateDocument<MenuItemDoc>(DATABASE_ID, MENU_ITEMS_COLLECTION_ID, thisDocId, {
        pairWith: resolved,
      } as any)
    );
    console.log(`🔗 pairWith set (${m.id}) → [${resolved.join(", ")}]`);
  }
}

/* ================= Runner ================= */
async function seedOnce() {
  try {
    await ensureMenuAttributesAndIndexes();
    const slugToId = await seedRestaurants();
    await seedMenuItems(slugToId);
    console.log("✅ Seeding complete.");
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}
seedOnce();
