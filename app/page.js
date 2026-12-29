/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import EventCard from "@/components/EventCard";

const heading = "text-3xl font-extrabold text-primary";

// সাময়িক data: server তৈরি হলে API থেকে আসবে
const events = [
  { _id: "1", title: "Winter Clothes Distribution", eventType: "Donation", location: "Mirpur 10, Dhaka", eventDate: "2027-01-08", thumbnail: "/gallery/1.jpg" },
  { _id: "2", title: "Blanket Distribution for the Needy", eventType: "Donation", location: "Mohammadpur, Dhaka", eventDate: "2027-01-15", thumbnail: "/gallery/2.jpg" },
  { _id: "3", title: "Riverside Cleanup Drive", eventType: "Cleanup", location: "Rupsha Ghat, Khulna", eventDate: "2027-01-22", thumbnail: "/gallery/3.jpg" },
];

const features = [
  ["Create events", "Post a drive with its date, place and type in a few minutes."],
  ["Join nearby", "See upcoming events and join the ones you can attend."],
  ["Stay organised", "Keep track of what you created and what you joined."],
];

export default function HomePage() {
  return (
    <>
      {/* <section className="bg-primary text-primary-content">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h1 className="max-w-2xl text-4xl font-extrabold sm:text-5xl">
            Lend a hand to your neighbourhood
          </h1>
          <p className="mt-4 max-w-xl">
            Find clothes drives, cleanups and tree plantations near you, or start your own.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/events" className="btn btn-secondary">Browse events</Link>
            <Link href="/create-event" className="btn btn-outline">Create event</Link>
          </div>
        </div>
      </section> */}

      <section className="bg-primary text-primary-content">
  <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
    <div>
      <h1 className="text-4xl font-extrabold lg:text-5xl">
        Lend a hand to your neighbourhood
      </h1>
      <p className="mt-4">
        Find clothes drives, cleanups and tree plantations near you, or start your own.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/events" className="btn btn-secondary">Browse events</Link>
        <Link href="/create-event" className="btn btn-outline">Create event</Link>
      </div>
    </div>
    <img
      src="/banner.jpg"
      alt="Volunteers working together"
      className="aspect-4/3 w-full rounded-box object-cover shadow-xl"
    />
  </div>
</section>

      <div className="mx-auto max-w-6xl space-y-16 px-4 py-16">
        <section>
          <h2 className={heading}>What you can do</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {features.map(([title, text]) => (
              <div key={title} className="rounded-box bg-base-200 p-6">
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-2">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={heading}>Recent upcoming events</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        </section>

        <section>
          <h2 className={heading}>Gallery</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <img key={n} src={`/gallery/${n}.jpg`} alt={`Community service photo ${n}`} className="aspect-video w-full rounded-box object-cover" />
            ))}
          </div>
        </section>

        <section className="rounded-box bg-base-200 p-8 text-center">
          <h2 className={heading}>Get event updates</h2>
          <p className="mt-2">Subscribe to our newsletter for new drives near you.</p>
          <div className="mx-auto mt-4 flex max-w-md flex-col gap-2 sm:flex-row">
            <input type="email" placeholder="Your email" className="input w-full" />
            <button type="button" className="btn btn-primary">Subscribe</button>
          </div>
        </section>
      </div>
    </>
  );
}