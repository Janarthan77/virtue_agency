import { Request, Response } from "express";
import { supabase, GalleryRecord } from "../services/supabase.service.js";

/**
 * Get all gallery items from Supabase DB
 */
export async function getGallery(req: Request, res: Response): Promise<void> {
  try {
    const { type } = req.query;

    let query = supabase.from("gallery").select("*").order("id", { ascending: false });

    if (type && type !== "all") {
      query = query.eq("type", type as string);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase gallery table error:", error.message);
      res.status(500).json({ success: false, items: [], error: error.message });
      return;
    }

    const items = data || [];
    res.json({ success: true, count: items.length, items, source: "supabase" });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Error fetching gallery items";
    res.status(500).json({ success: false, items: [], error: msg });
  }
}

/**
 * Get single gallery item from Supabase DB
 */
export async function getGalleryById(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from("gallery").select("*").eq("id", id).single();

    if (error || !data) {
      res.status(404).json({ success: false, error: "Gallery item not found" });
      return;
    }

    res.json({ success: true, item: data });
  } catch (err: unknown) {
    res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Error" });
  }
}

/**
 * Create gallery item
 */
export async function createGalleryItem(req: Request, res: Response): Promise<void> {
  try {
    const body: GalleryRecord = req.body;

    if (!body.title || !body.img) {
      res.status(400).json({ success: false, error: "Title and image URL are required" });
      return;
    }

    const newItem = {
      title: body.title,
      type: body.type || "photo",
      date: body.date || "",
      img: body.img,
      grid_class: body.grid_class || "md:col-span-1 md:row-span-1 h-[300px] md:h-[400px]",
      description: body.description || "",
      sort_order: body.sort_order || 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase.from("gallery").insert([newItem]).select().single();

    if (error) {
      res.status(400).json({ success: false, error: error.message });
      return;
    }

    res.status(201).json({ success: true, item: data });
  } catch (err: unknown) {
    res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Error creating gallery item" });
  }
}

/**
 * Update gallery item
 */
export async function updateGalleryItem(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const body = req.body;

    const updates = {
      ...body,
      updated_at: new Date().toISOString(),
    };
    delete updates.id;

    const { data, error } = await supabase.from("gallery").update(updates).eq("id", id).select().single();

    if (error) {
      res.status(400).json({ success: false, error: error.message });
      return;
    }

    res.json({ success: true, item: data });
  } catch (err: unknown) {
    res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Error updating gallery item" });
  }
}

/**
 * Delete gallery item
 */
export async function deleteGalleryItem(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { error } = await supabase.from("gallery").delete().eq("id", id);

    if (error) {
      res.status(400).json({ success: false, error: error.message });
      return;
    }

    res.json({ success: true, message: `Gallery item ${id} deleted successfully` });
  } catch (err: unknown) {
    res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Error deleting gallery item" });
  }
}
