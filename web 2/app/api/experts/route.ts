import { EXPERTS } from "@/lib/data";
import { getSubscriptionState } from "@/lib/subscription";

const FREE_LIMIT = 5;

// Serves the expert list with the paywall enforced on the server:
// anonymous/free users get at most 5 results; active seeker subscribers get all.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const cat = searchParams.get("cat") || "All";
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  let filtered = cat === "All" ? EXPERTS : EXPERTS.filter((e) => e.cat === cat);
  if (q) {
    filtered = filtered.filter((e) =>
      (e.name + " " + e.cat + " " + e.loc + " " + e.bestFor + " " + e.specs.join(" ")).toLowerCase().includes(q)
    );
  }

  const state = await getSubscriptionState();
  const unlocked = state.seekerActive;
  const experts = unlocked ? filtered : filtered.slice(0, FREE_LIMIT);

  return Response.json({
    experts,
    total: filtered.length,
    locked: !unlocked && filtered.length > FREE_LIMIT,
    signedIn: Boolean(state.userId),
    subscribed: unlocked,
  });
}
