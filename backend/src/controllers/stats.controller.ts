import { Request, Response } from "express";
import { supabase } from "../services/supabase.service.js";

export async function getDashboardStats(req: Request, res: Response): Promise<void> {
  try {
    const [
      { data: enquiries, error: enquiriesError },
      { count: projectCount, error: projectsError },
      { count: galleryCount, error: galleryError },
      { count: servicesCount, error: servicesError },
    ] = await Promise.all([
      supabase.from("enquiries").select("status, mail_history"),
      supabase.from("projects").select("*", { count: "exact", head: true }),
      supabase.from("gallery").select("*", { count: "exact", head: true }),
      supabase.from("services").select("*", { count: "exact", head: true }),
    ]);

    const dbError = enquiriesError || projectsError || galleryError || servicesError;
    if (dbError) {
      res.status(500).json({ success: false, error: dbError.message });
      return;
    }

    const list = enquiries || [];

    let newCount = 0;
    let inReviewCount = 0;
    let contactedCount = 0;
    let mailSentCount = 0;
    let archivedCount = 0;
    let totalEmailsSent = 0;

    list.forEach((e: any) => {
      if (e.status === "new") newCount++;
      else if (e.status === "in_review") inReviewCount++;
      else if (e.status === "contacted") contactedCount++;
      else if (e.status === "mail_sent") mailSentCount++;
      else if (e.status === "archived") archivedCount++;

      if (e.mail_history && Array.isArray(e.mail_history)) {
        totalEmailsSent += e.mail_history.length;
      }
    });

    res.json({
      success: true,
      stats: {
        total: list.length,
        new: newCount,
        inReview: inReviewCount,
        contacted: contactedCount,
        mailSent: mailSentCount,
        archived: archivedCount,
        totalEmailsSent,
        totalProjects: projectCount ?? 0,
        totalGalleryItems: galleryCount ?? 0,
        totalServices: servicesCount ?? 0,
      },
    });
  } catch (err: unknown) {
    res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Error fetching stats" });
  }
}
