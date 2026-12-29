"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authFetch } from "@/lib/auth-fetch";
import { authClient } from "@/lib/auth-client";

export default function JoinButton({ eventId }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleJoin = async () => {
    if (!session) return router.push(`/login?redirect=/events/${eventId}`);
    try {
      await authFetch(`/events/${eventId}/join`, "POST");
      toast.success("You joined this event");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <button onClick={handleJoin} disabled={isPending} className="btn btn-primary">
      Join Event
    </button>
  );
}