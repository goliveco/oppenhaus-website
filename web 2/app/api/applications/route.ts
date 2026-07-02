import { supabaseAdmin, supabaseServer } from "@/lib/supabase/server";

// Saves a "Be An Expert" vetting application.
export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Record<string, string>;
  if (!body.full_name?.trim() || !body.category?.trim() || !body.contact?.trim()) {
    return Response.json({ error: "Name, category and contact are required" }, { status: 400 });
  }

  let userId: string | null = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = await supabaseServer();
    const { data: { user } } = await supabase.auth.getUser();
    userId = user?.id ?? null;
  }

  const admin = supabaseAdmin();
  const { error } = await admin.from("expert_applications").insert({
    user_id: userId,
    full_name: body.full_name.trim(),
    firm: body.firm?.trim() || null,
    category: body.category.trim(),
    location: body.location?.trim() || null,
    years_experience: body.years_experience?.trim() || null,
    contact: body.contact.trim(),
    specializations: body.specializations?.trim() || null,
  });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
