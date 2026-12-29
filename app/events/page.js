import EventCard from "@/components/EventCard";
import { events } from "@/lib/events";

export const metadata = { title: "Upcoming Events | HaatBarao" };

export default function EventsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-extrabold text-primary">Upcoming Events</h1>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event._id} event={event} />
        ))}
      </div>
    </section>
  );
}