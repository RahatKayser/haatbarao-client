"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, image, password } = Object.fromEntries(
      new FormData(e.currentTarget)
    );

    if (!name.trim()) return toast.error("Please enter your name");
    if (password.length < 6) return toast.error("Password must be at least 6 characters");
    if (!/[A-Z]/.test(password)) return toast.error("Password needs an uppercase letter");
    if (!/[a-z]/.test(password)) return toast.error("Password needs a lowercase letter");

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: name.trim(),
      email,
      password,
      image,
    });
    setLoading(false);
    if (error) return toast.error(error.message || "Registration failed");
    toast.success("Account created");
    router.push("/");
  };

  return (
    <section className="mx-auto max-w-sm px-4 py-12">
      <h1 className="text-3xl font-extrabold text-primary">Register</h1>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3">
        <input name="name" required placeholder="Name" className="input w-full" />
        <input name="email" type="email" required placeholder="Email" className="input w-full" />
        <input name="image" type="url" required placeholder="Photo URL" className="input w-full" />
        <input name="password" type="password" required placeholder="Password" className="input w-full" />
        <button disabled={loading} className="btn btn-primary">
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
      <p className="mt-4 text-sm">
        Already have an account? <Link href="/login" className="link link-primary">Login</Link>
      </p>
    </section>
  );
}