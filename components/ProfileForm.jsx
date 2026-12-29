"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function ProfileForm({ name, image }) {
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    if (!data.name.trim()) return toast.error("Please enter your name");
    const { error } = await authClient.updateUser({
      name: data.name.trim(),
      image: data.image.trim(),
    });
    if (error) return toast.error(error.message || "Update failed");
    toast.success("Profile updated");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input name="name" required defaultValue={name} placeholder="Name" className="input w-full" />
      <input name="image" type="url" required defaultValue={image || ""} placeholder="Photo URL" className="input w-full" />
      <button className="btn btn-primary">Update profile</button>
    </form>
  );
}