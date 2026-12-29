"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import EventForm from "./EventForm";
import { authFetch } from "@/lib/auth-fetch";

export default function CreateEvent() {
  const router = useRouter();
  const save = async (data) => {
    try {
      await authFetch("/events", "POST", data);
      toast.success("Event created");
      router.push("/events");
    } catch (error) {
      toast.error(error.message);
    }
  };
  return <EventForm submitText="Create Event" onSave={save} />;
}