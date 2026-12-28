import { Request, Response } from "express";
import { supabase } from "../services/supabase.service.js";

/**
 * GET /api/reviews
 * Fetch all client reviews directly from database (supports ?status=approved, ?category=corporate, ?search=...)
 */
export async function getReviews(req: Request, res: Response): Promise<void> {
  try {
    const { status, category, search } = req.query;

    let query = supabase.from("reviews").select("*").order("created_at", { ascending: false });

    if (status && status !== "all") {
      query = query.eq("status", status as string);
    }
    if (category && category !== "all") {
      query = query.eq("category", category as string);
    }
    if (search) {
      query = query.or(`name.ilike.%${search}%,role.ilike.%${search}%,text.ilike.%${search}%`);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase reviews query error:", error.message);
      res.status(500).json({ success: false, reviews: [], error: error.message });
      return;
    }

    const reviewsList = data || [];
    res.json({ success: true, count: reviewsList.length, reviews: reviewsList });
  } catch (err: unknown) {
    res.status(500).json({
      success: false,
      error: err instanceof Error ? err.message : "Error fetching reviews",
      reviews: [],
    });
  }
}

/**
 * POST /api/reviews
 * Submit a new client review / feedback
 */
export async function createReview(req: Request, res: Response): Promise<void> {
  try {
    const body = req.body;
    if (!body.name || !body.text) {
      res.status(400).json({ success: false, error: "Name and review text are required." });
      return;
    }

    const insertData = {
      name: String(body.name).trim(),
      role: body.role ? String(body.role).trim() : "Corporate Client",
      category: body.category || "corporate",
      rating: Number(body.rating) || 5,
      text: String(body.text).trim(),
      email: body.email ? String(body.email).trim() : "",
      phone: body.phone ? String(body.phone).trim() : "",
      avatar_color: body.avatar_color || "#2563EB",
      status: body.status || "approved",
      is_featured: body.is_featured !== undefined ? Boolean(body.is_featured) : true,
    };

    const { data: revData, error: revError } = await supabase
      .from("reviews")
      .insert([insertData])
      .select()
      .single();

    if (revError) {
      res.status(400).json({ success: false, error: revError.message });
      return;
    }

    // Automatically log as an enquiry lead so it reflects in Enquiries module
    try {
      await supabase.from("enquiries").insert([
        {
          name: insertData.name,
          email: insertData.email || "feedback@virtueinagency.com",
          phone: insertData.phone || "+91 74010 30000",
          company: insertData.name,
          venue: insertData.role || "Client Review",
          event_type:
            insertData.category === "corporate"
              ? "Corporate Conclave"
              : insertData.category === "launch"
              ? "Product Launch"
              : "Annual Gala",
          source: "Client Review & Feedback",
          status: "new",
          notes: `[CLIENT FEEDBACK SUBMISSION]\nRating: ${insertData.rating}/5 Stars\nRole/Event: ${insertData.role}\nCategory: ${insertData.category}\nReview Text:\n"${insertData.text}"`,
          created_at: new Date().toISOString(),
        },
      ]);
    } catch (enqErr) {
      console.warn("Could not insert enquiry mirror for review:", enqErr);
    }

    res.status(201).json({
      success: true,
      message: "Client feedback received and stored successfully.",
      review: revData,
    });
  } catch (err: unknown) {
    res.status(500).json({
      success: false,
      error: err instanceof Error ? err.message : "Error saving feedback",
    });
  }
}

/**
 * PUT /api/reviews/:id
 * Update review status or details
 */
export async function updateReview(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const updates = { ...req.body, updated_at: new Date().toISOString() };

    const { data, error } = await supabase
      .from("reviews")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) {
      res.status(400).json({ success: false, error: error.message });
      return;
    }

    res.json({ success: true, review: data });
  } catch (err: unknown) {
    res.status(500).json({
      success: false,
      error: err instanceof Error ? err.message : "Error updating review",
    });
  }
}

/**
 * DELETE /api/reviews/:id
 * Delete a review
 */
export async function deleteReview(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("reviews").delete().eq("id", id);

    if (error) {
      res.status(400).json({ success: false, error: error.message });
      return;
    }

    res.json({ success: true, message: "Review deleted successfully" });
  } catch (err: unknown) {
    res.status(500).json({
      success: false,
      error: err instanceof Error ? err.message : "Error deleting review",
    });
  }
}
