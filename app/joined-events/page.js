import EventCard from "@/components/EventCard";
import { headers } from "next/headers";
import { API } from "@/lib/api";
import { auth } from "@/lib/auth";
import { requireUser } from "@/lib/require-user";

export default async function JoinedEventsPage() {
  await requireUser("/joined-events");
  const { token } = await auth.api.getToken({ headers: await headers() });
  const res = await fetch(`${API}/joined-events`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Could not load joined events");
  const joined = await res.json();
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-extrabold text-primary">Joined Events</h1>
      {joined.length === 0 && <p>You have not joined any events yet.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {joined.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </section>
  );
}