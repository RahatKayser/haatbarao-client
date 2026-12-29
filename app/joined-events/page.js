import EventCard from "@/components/EventCard";
import { events } from "@/lib/events";
import { requireUser } from "@/lib/require-user";

export default async function JoinedEventsPage() {
  await requireUser("/joined-events");
  // সাময়িক data, তারিখ অনুযায়ী সাজানো
  const joined = [...events].sort((a, b) => a.eventDate.localeCompare(b.eventDate));
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-extrabold text-primary">Joined Events</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {joined.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </section>
  );
}