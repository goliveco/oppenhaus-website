import { supabaseAdmin, supabaseServer } from "@/lib/supabase/server";

// Saves a "Request an Expert" / request-introduction submission.
export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Record<string, string>;
  if (!body.need?.trim() || !body.contact?.trim()) {
    return Response.json({ error: "Please describe what you need and how to reach you" }, { status: 400 });
  }

  let userId: string | null = null;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const supabase = await supabaseServer();
    const { data: { user } } = await supabase.auth.getUser();
    userId = user?.id ?? null;
  }

  const admin = supabaseAdmin();
  const { error } = await admin.from("introduction_requests").insert({
    user_id: userId,
    need: body.need.trim(),
    category: body.category?.trim() || null,
    location: body.location?.trim() || null,
    property_type: body.property_type?.trim() || null,
    budget_stage: body.budget_stage?.trim() || null,
    vetting_level: body.vetting_level?.trim() || null,
    name: body.name?.trim() || null,
    contact: body.contact.trim(),
  });
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}

// Lets the signed-in user list their own requests (dashboard).
export async function GET() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return Response.json({ requests: [] });
  const supabase = await supabaseServer();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ requests: [] });
  const { data } = await supabase
    .from("introduction_requests")
    .select("id,need,category,location,status,created_at")
    .order("created_at", { ascending: false })
    .limit(10);
  return Response.json({ requests: data ?? [] });
}
