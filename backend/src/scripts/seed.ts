import { supabase } from "../services/supabase.service.js";

async function checkDatabaseCounts() {
  console.log("📊 Checking Supabase Database Status...");

  try {
    const [
      { count: finalProjectCount, error: projErr },
      { count: finalGalleryCount, error: galErr },
      { count: finalServicesCount, error: svcErr },
    ] = await Promise.all([
      supabase.from("projects").select("*", { count: "exact", head: true }),
      supabase.from("gallery").select("*", { count: "exact", head: true }),
      supabase.from("services").select("*", { count: "exact", head: true }),
    ]);

    const err = projErr || galErr || svcErr;
    if (err) {
      console.error("❌ Supabase query error:", err.message);
      process.exit(1);
    }

    console.log(`   • Total Projects in DB: ${finalProjectCount ?? 0}`);
    console.log(`   • Total Gallery items in DB: ${finalGalleryCount ?? 0}`);
    console.log(`   • Total Services in DB: ${finalServicesCount ?? 0}`);
  } catch (err: unknown) {
    console.error("Database check error:", err);
    process.exit(1);
  }
}

checkDatabaseCounts();
