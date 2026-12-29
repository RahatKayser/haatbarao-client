"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

// login-এর পর কোন পেজে যাবে (শুধু নিজের সাইটের path)
function getRedirect() {
  const path = new URLSearchParams(window.location.search).get("redirect");
  return path && /^\/(?![\/\\])/.test(path) ? path : "/";
}

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
  const code = new URLSearchParams(window.location.search).get("error");
  if (!code) return;
  toast.error(
    code === "account_not_linked"
      ? "This email already has a password account. Please log in with your password."
      : "Google login failed",
    { id: "google-error" }
  );
}, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.currentTarget));
    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);
    if (error) return toast.error(error.message || "Login failed");
    toast.success("Logged in successfully");
    router.push(getRedirect());
  };

  const handleGoogle = async () => {
    const path = getRedirect();
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: `${path}${path.includes("?") ? "&" : "?"}login=success`,
      errorCallbackURL: "/login",
    });
    if (error) toast.error(error.message || "Google login failed");
  };

  return (
    <section className="mx-auto max-w-sm px-4 py-12">
      <h1 className="text-3xl font-extrabold text-primary">Login</h1>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
        <input name="email" type="email" required placeholder="Email" className="input w-full" />
        <input name="password" type="password" required placeholder="Password" className="input w-full" />
        <button disabled={loading} className="btn btn-primary">
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <button onClick={handleGoogle} className="btn btn-outline mt-3 w-full">
        Continue with Google
      </button>
      <p className="mt-4 text-sm">
        New here? <Link href="/register" className="link link-primary">Register</Link>
      </p>
    </section>
  );
}