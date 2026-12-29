"use client";

import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  // Authentication সেটআপের পর এখানে আসল ইউজার বসবে।
  // UI পরীক্ষা করতে: { name: "Rahat", image: "https://i.pravatar.cc/80" }
  const user = null;

  const handleLogout = () => {
    // পরের ধাপে BetterAuth-এর signOut বসবে
  };

  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100">
      <nav className="navbar mx-auto max-w-6xl px-4">
        <div className="navbar-start">
          <Link href="/" className="text-2xl font-extrabold text-primary">
            HaatBarao
          </Link>
        </div>

        <div className="navbar-end gap-1 sm:gap-3">
          <Link href="/events" className="btn btn-ghost btn-sm">
            <span className="sm:hidden">Events</span>
            <span className="hidden sm:inline">Upcoming Events</span>
          </Link>
          <ThemeToggle />

          {user ? (
            <>
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  title={user.name}
                  className="avatar btn btn-circle btn-ghost"
                >
                  <div className="w-10 rounded-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={user.image} alt={user.name} />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="dropdown-content menu z-10 mt-2 w-52 rounded-box bg-base-200 p-2 shadow"
                >
                  <li><Link href="/create-event">Create Event</Link></li>
                  <li><Link href="/manage-events">Manage Events</Link></li>
                  <li><Link href="/joined-events">Joined Events</Link></li>
                </ul>
              </div>
              <button onClick={handleLogout} className="btn btn-primary btn-sm">
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="btn btn-primary btn-sm">
              Login
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}