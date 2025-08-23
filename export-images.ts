// export-all.ts
// Export every attribute from Restaurants and MenuItems collections,
// with pagination. Also writes a joined view.
//
// Run:  npx tsx export-all.ts

import { Client, Databases, Models, Query } from "node-appwrite";
import { writeFileSync } from "fs";

// ====== Appwrite config (use your real values) ======
const ENDPOINT   = "https://fra.cloud.appwrite.io/v1";
const PROJECT_ID = "689f4acb0019f2d2bc66";
const API_KEY    = "standard_7de18e47d6d481575ef51b7d22e9434c942b3121769a2f608d03c3a366211f00956c477a69171b4f7856e71e4b617f59d619485bfc8efa76b6be4e526a756750309429de92926a0a9d08e9e1e00633c63e2026e967c51cd1164a71c8f75d48742c7a4ba784203f0f60bfced5f74677045daa0d878609ebdbbaea7d0d8ff6933c";

const DATABASE_ID = "689f4cf400382bb1fa55";
const RESTAURANTS_COLLECTION_ID = "68a8499900095c6a7583";
const MENUITEMS_COLLECTION_ID   = "68a9e32e00019e153f95";
// ====================================================

type AnyDoc = Models.Document & { [k: string]: any };

const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID).setKey(API_KEY);
const databases = new Databases(client);

// Generic list-all with pagination (no Query.select -> fetches ALL attributes)
async function listAll<T extends Models.Document>(
  databaseId: string,
  collectionId: string
): Promise<T[]> {
  const out: T[] = [];
  let cursor: string | undefined;

  while (true) {
    const queries: string[] = [Query.limit(100)];
    if (cursor) queries.push(Query.cursorAfter(cursor));

    const res = await databases.listDocuments<T>(databaseId, collectionId, queries);
    out.push(...res.documents);
    if (res.documents.length < 100) break;
    cursor = res.documents[res.documents.length - 1].$id;
  }

  return out;
}

function normalizeName(s?: string) {
  if (!s) return "";
  return s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

async function main() {
  console.log("🔎 Exporting ALL restaurant & menu item docs…");

  // quick auth preflight
  await databases.listCollections(DATABASE_ID, [Query.limit(1)]);

  const restaurants = await listAll<AnyDoc>(DATABASE_ID, RESTAURANTS_COLLECTION_ID);
  const menuItems   = await listAll<AnyDoc>(DATABASE_ID, MENUITEMS_COLLECTION_ID);

  // Write raw dumps (every field)
  writeFileSync("restaurants-dump.json", JSON.stringify(restaurants, null, 2), "utf8");
  writeFileSync("menuitems-dump.json", JSON.stringify(menuItems, null, 2), "utf8");

  // ---- Joined convenience view (items grouped per restaurant) ----
  const idToRestaurant = new Map<string, AnyDoc>();
  const nameToId = new Map<string, string>();

  for (const r of restaurants) {
    idToRestaurant.set(r.$id, r);
    if (typeof r.name === "string") {
      nameToId.set(normalizeName(r.name), r.$id);
    }
  }

  const grouped: Record<string, AnyDoc[]> = {};
  const orphans: AnyDoc[] = [];

  for (const it of menuItems) {
    let rid: string | undefined;

    const rel = it.restaurant as any;
    if (rel) {
      if (typeof rel === "object" && rel.$id) {
        rid = rel.$id; // embedded relation object
      } else if (typeof rel === "string") {
        // could be ID or a name string—try both
        rid = idToRestaurant.has(rel) ? rel : nameToId.get(normalizeName(rel));
      }
    }

    // extra fallbacks:
    if (!rid && typeof it.restaurantName === "string") {
      rid = nameToId.get(normalizeName(it.restaurantName));
    }
    if (!rid && typeof it.restaurant_name === "string") {
      rid = nameToId.get(normalizeName(it.restaurant_name));
    }

    if (rid && idToRestaurant.has(rid)) {
      (grouped[rid] ||= []).push(it);
    } else {
      orphans.push(it);
    }
  }

  const joined = restaurants.map((r) => ({
    restaurant: r,
    menuItems: grouped[r.$id] || [],
  }));

  writeFileSync(
    "joined-by-restaurant.json",
    JSON.stringify({ joined, orphans }, null, 2),
    "utf8"
  );

  console.log(
    `✅ Export complete.
• restaurants-dump.json (${restaurants.length})
• menuitems-dump.json   (${menuItems.length})
• joined-by-restaurant.json (with ${orphans.length} orphan item(s))`
  );
}

main().catch((e) => {
  console.error("❌ Export failed:", e);
  process.exit(1);
});
