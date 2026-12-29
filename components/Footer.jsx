import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-content">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div>
          <h2 className="text-2xl font-extrabold">HaatBarao</h2>
          <p className="mt-3 max-w-xs">
            Find a social service event near you, join it, and lend a hand.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold">Explore</h3>
          <Link href="/" className="link-hover">Home</Link>
          <Link href="/events" className="link-hover">Upcoming Events</Link>
          <Link href="/create-event" className="link-hover">Create Event</Link>
          <Link href="/privacy" className="link-hover">Privacy Policy</Link>
        </div>

        <div>
          <h3 className="font-bold">Stay connected</h3>
          <p className="mt-2">Khulna, Bangladesh</p>
          <div className="mt-3 flex items-center gap-4">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="link-hover">Facebook</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="link-hover">GitHub</a>
          </div>
        </div>
      </div>

      <p className="border-t border-primary-content/20 py-4 text-center text-sm">
        © {new Date().getFullYear()} HaatBarao. All rights reserved.
      </p>
    </footer>
  );
}