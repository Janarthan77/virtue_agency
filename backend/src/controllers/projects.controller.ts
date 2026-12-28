import { Request, Response } from "express";
import { supabase, ProjectRecord } from "../services/supabase.service.js";

function sanitizeGallery(gallery: unknown, fallbackImage?: string): string[] {
  let gal = gallery;
  if (typeof gal === "string") {
    try {
      gal = JSON.parse(gal);
    } catch {
      gal = [gal];
    }
  }
  if (!Array.isArray(gal)) {
    return fallbackImage ? [fallbackImage] : [];
  }
  return gal;
}

/**
 * Get all projects with optional filtering from Supabase DB
 */
export async function getProjects(req: Request, res: Response): Promise<void> {
  try {
    const { category, search } = req.query;

    let query = supabase.from("projects").select("*").order("id", { ascending: true });

    if (category && category !== "All") {
      query = query.eq("category", category as string);
    }
    if (search) {
      query = query.ilike("title", `%${search}%`);
    }

    const { data, error } = await query;

    if (error) {
      console.error("Supabase query error (projects):", error.message);
      res.status(500).json({ success: false, projects: [], error: error.message });
      return;
    }

    const sanitized = (data || []).map((p) => ({
      ...p,
      gallery: sanitizeGallery(p.gallery, p.image),
    }));

    res.json({ success: true, count: sanitized.length, projects: sanitized, source: "supabase" });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Error fetching projects";
    res.status(500).json({ success: false, projects: [], error: msg });
  }
}

/**
 * Get single project by ID from Supabase DB
 */
export async function getProjectById(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { data, error } = await supabase.from("projects").select("*").eq("id", id).single();

    if (error || !data) {
      res.status(404).json({ success: false, error: "Project not found" });
      return;
    }

    res.json({
      success: true,
      project: { ...data, gallery: sanitizeGallery(data.gallery, data.image) },
    });
  } catch (err: unknown) {
    res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Error" });
  }
}

/**
 * Create new project (Admin)
 */
export async function createProject(req: Request, res: Response): Promise<void> {
  try {
    const body: ProjectRecord = req.body;

    if (!body.title || !body.category || !body.image) {
      res.status(400).json({ success: false, error: "Title, category, and main cover image are required" });
      return;
    }

    const newProject: any = {
      title: body.title,
      category: body.category,
      subtitle: body.subtitle || "",
      location: body.location || "",
      image: body.image,
      gallery: body.gallery || [body.image],
      description: body.description || "",
      highlights: body.highlights || [],
      client: body.client || body.subtitle || "",
      tag:
        body.tag ||
        (body.category.toUpperCase().includes("PRODUCT")
          ? "PRODUCT LAUNCH"
          : body.category.toUpperCase().includes("ENTERTAIN")
          ? "ENTERTAINMENT"
          : "CORPORATE"),
      is_featured: body.is_featured ?? true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data, error } = await supabase.from("projects").insert([newProject]).select().single();

    if (error) {
      res.status(400).json({ success: false, error: error.message });
      return;
    }

    res.status(201).json({ success: true, project: data });
  } catch (err: unknown) {
    res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Error creating project" });
  }
}

/**
 * Update project (Admin)
 */
export async function updateProject(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const body = req.body;

    const updates: any = {
      ...body,
      updated_at: new Date().toISOString(),
    };
    delete updates.id;
    delete updates.sort_order;
    delete updates.year;
    delete updates.date;
    delete updates.month;
    delete updates.time;

    const { data, error } = await supabase.from("projects").update(updates).eq("id", id).select().single();

    if (error) {
      res.status(400).json({ success: false, error: error.message });
      return;
    }

    res.json({ success: true, project: data });
  } catch (err: unknown) {
    res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Error updating project" });
  }
}

/**
 * Delete project (Admin)
 */
export async function deleteProject(req: Request, res: Response): Promise<void> {
  try {
    const { id } = req.params;
    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) {
      res.status(400).json({ success: false, error: error.message });
      return;
    }

    res.json({ success: true, message: `Project ${id} deleted successfully` });
  } catch (err: unknown) {
    res.status(500).json({ success: false, error: err instanceof Error ? err.message : "Error deleting project" });
  }
}
