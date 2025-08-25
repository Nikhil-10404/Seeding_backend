// seed1.ts
import "dotenv/config";
import { Client, Databases, ID, Query, Models } from "node-appwrite";
import { platformConfig, coupons } from "./data1";

/* ===== Appwrite config (env or hardcoded) ===== */
const ENDPOINT   = process.env.APPWRITE_ENDPOINT   || "https://fra.cloud.appwrite.io/v1";
const PROJECT_ID = process.env.APPWRITE_PROJECT_ID || "689f4acb0019f2d2bc66";
const API_KEY    = process.env.APPWRITE_API_KEY    || "YOUR_API_KEY";
const DATABASE_ID            = process.env.APPWRITE_DB_ID                   || "689f4cf400382bb1fa55";
const PLATFORM_COLLECTION_ID = process.env.APPWRITE_PLATFORM_COLLECTION_ID  || "68ac5bd000040b4f38e7";
const COUPONS_COLLECTION_ID  = process.env.APPWRITE_COUPONS_COLLECTION_ID   || "68ac5c54000559cc6654";
const PLATFORM_DOC_ID_ENV    = process.env.APPWRITE_PLATFORM_DOC_ID; // optional

/* ===== Types ===== */
interface PlatformDoc extends Models.Document {
  platformFee: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
}
interface CouponDoc extends Models.Document {
  restaurantId: string;
  code: string;
  type: "fixed" | "percentage" | "freeship";
  value: number;
  minSubtotal: number;
  activeUntil: string;
  isActive: boolean;
  title: string;
}

/* ===== Client ===== */
const client = new Client().setEndpoint(ENDPOINT).setProject(PROJECT_ID).setKey(API_KEY);
const databases = new Databases(client);

/* ===== Retry helper ===== */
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

/* ===== Helpers ===== */
function normalizeCoupon(raw: any) {
  const t = String(raw.type || "").toLowerCase();
  if (!["fixed", "percentage", "freeship"].includes(t)) {
    throw new Error(`Invalid coupon type "${raw.type}".`);
  }
  return {
    restaurantId: String(raw.restaurantId),
    code: String(raw.code || "").toUpperCase(),
    type: t as "fixed" | "percentage" | "freeship",
    value: Number(raw.value ?? 0),
    minSubtotal: Number(raw.minSubtotal ?? 0),
    activeUntil: String(raw.activeUntil || ""),
    isActive: Boolean(raw.isActive),
    title: String(raw.title || ""),
  };
}

/* ===== Seeders ===== */
async function ensurePlatformConfig() {
  const id = PLATFORM_DOC_ID_ENV?.trim();
  if (id) {
    console.log(`🌱 Upserting Platform (id=${id})…`);
    await withRetry("platform upsert by env id", async () => {
      try {
        await databases.updateDocument<PlatformDoc>(DATABASE_ID, PLATFORM_COLLECTION_ID, id, platformConfig as any);
        console.log("🔄 Updated platform config");
      } catch {
        await databases.createDocument<PlatformDoc>(DATABASE_ID, PLATFORM_COLLECTION_ID, id, platformConfig as any);
        console.log("➕ Created platform config");
      }
    });
    return;
  }

  console.log("🌱 Creating Platform with a real ID (no APPWRITE_PLATFORM_DOC_ID set) …");
  const created = await databases.createDocument<PlatformDoc>(
    DATABASE_ID, PLATFORM_COLLECTION_ID, ID.unique(), platformConfig as any
  );
  console.log("✅ Platform config created with id:", created.$id);
  console.log("👉 Add to .env: APPWRITE_PLATFORM_DOC_ID=" + created.$id);
}

async function upsertCoupons() {
  console.log("🌱 Upserting Coupons…");
  for (const raw of coupons) {
    const c = normalizeCoupon(raw);

    await withRetry(`coupon ${c.code} (${c.restaurantId})`, async () => {
      let existing: Models.Document | null = null;
      try {
        const list = await databases.listDocuments<CouponDoc>(DATABASE_ID, COUPONS_COLLECTION_ID, [
          Query.equal("restaurantId", c.restaurantId),
          Query.limit(1000),
        ]);
        existing = list.documents.find((d: any) => String(d.code || "").toUpperCase() === c.code) ?? null;
      } catch { existing = null; }

      if (existing) {
        await databases.updateDocument<CouponDoc>(DATABASE_ID, COUPONS_COLLECTION_ID, existing.$id, c as any);
        console.log(`🔄 Updated: ${c.code} for ${c.restaurantId}`);
        return;
      }

      try {
        await databases.createDocument<CouponDoc>(DATABASE_ID, COUPONS_COLLECTION_ID, ID.unique(), c as any);
        console.log(`➕ Created: ${c.code} for ${c.restaurantId}`);
      } catch (err: any) {
        const msg = String(err?.message || err).toLowerCase();
        if (msg.includes("unique") || msg.includes("already exists")) {
          const list2 = await databases.listDocuments<CouponDoc>(DATABASE_ID, COUPONS_COLLECTION_ID, [
            Query.equal("restaurantId", c.restaurantId),
            Query.limit(1000),
          ]);
          const again = list2.documents.find((d: any) => String(d.code || "").toUpperCase() === c.code);
          if (again) {
            await databases.updateDocument<CouponDoc>(DATABASE_ID, COUPONS_COLLECTION_ID, again.$id, c as any);
            console.log(`🔄 Updated (after conflict): ${c.code} for ${c.restaurantId}`);
            return;
          }
        }
        throw err;
      }
    });
  }
}

/* ===== Runner ===== */
(async function seedOnce() {
  try {
    console.log("🚀 Booting seeder…");
    console.log({ ENDPOINT, PROJECT_ID, DATABASE_ID, PLATFORM_COLLECTION_ID, COUPONS_COLLECTION_ID });
    await ensurePlatformConfig();
    await upsertCoupons();
    console.log("✅ Seeding complete.");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
})();
