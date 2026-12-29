"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // Google login শেষে ফিরে এলে success toast
  useEffect(() => {
    const url = new URL(window.location.href);
    if (url.searchParams.get("login") !== "success") return;
    toast.success("Logged in successfully", { id: "google-login" });
    url.searchParams.delete("login");
    window.history.replaceState(null, "", url.pathname + url.search);
  }, []);

  const handleLogout = async () => {
    const { error } = await authClient.signOut();
    if (error) return toast.error(error.message || "Logout failed");
    toast.success("Logged out");
    router.push("/");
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

          {isPending ? (
            <span className="loading loading-spinner loading-sm" />
          ) : user ? (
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
                    <img
                      src={user.image || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}`}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="dropdown-content menu z-10 mt-2 w-52 rounded-box bg-base-200 p-2 shadow"
                >
                  <li><Link href="/profile">My Profile</Link></li>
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