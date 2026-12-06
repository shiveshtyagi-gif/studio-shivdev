import { supabase } from "@/lib/supabase";

// Called once a day by Vercel (see vercel.json). Supabase's free plan pauses
// a project after 7 days with no activity, which would break the contact and
// booking forms. One tiny read of public data counts as activity.
export async function GET() {
  const { error } = await supabase.from("artists").select("id").limit(1);
  if (error) {
    return Response.json({ ok: false }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
