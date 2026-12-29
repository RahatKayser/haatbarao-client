import EventCard from "@/components/EventCard";
import { getData } from "@/lib/api";

export const metadata = { title: "Upcoming Events | HaatBarao" };

export default async function EventsPage() {
  const events = await getData("/events");
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-primary">Upcoming Events</h1>
      {events.length === 0 && <p className="mt-6">No upcoming events yet.</p>}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </section>
  );
}