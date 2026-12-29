/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import JoinButton from "@/components/JoinButton";
import { events } from "@/lib/events";

export default async function EventDetailsPage({ params }) {
  const { id } = await params;
  const event = events.find((item) => item._id === id);
  if (!event) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <img src={event.thumbnail} alt={event.title} className="aspect-video w-full rounded-box object-cover" />
      <span className="badge badge-secondary mt-6">{event.eventType}</span>
      <h1 className="mt-2 text-3xl font-extrabold text-primary">{event.title}</h1>
      <p className="mt-2 font-semibold">
        {event.location} · {new Date(event.eventDate).toLocaleDateString("en-GB", { dateStyle: "long" })}
      </p>
      <p className="my-6 leading-relaxed">{event.description}</p>
      <JoinButton eventId={event._id} />
    </article>
  );
}