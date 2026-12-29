/* eslint-disable @next/next/no-img-element */
import Link from "next/link";

export default function EventCard({ event }) {
  return (
    <div className="card h-full border border-base-300 bg-base-200">
      <figure>
        <img src={event.thumbnail} alt={event.title} className="h-48 w-full object-cover" />
      </figure>
      <div className="card-body">
        <span className="badge badge-secondary">{event.eventType}</span>
        <h3 className="card-title line-clamp-2">{event.title}</h3>
        <p>{event.location}</p>
        <p>{new Date(event.eventDate).toLocaleDateString("en-GB", { dateStyle: "medium" })}</p>
        <Link href={`/events/${event._id}`} className="btn btn-primary mt-2">
          View Event
        </Link>
      </div>
    </div>
  );
}