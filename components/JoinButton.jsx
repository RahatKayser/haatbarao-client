"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function JoinButton({ eventId }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const handleJoin = () => {
    if (!session) return router.push(`/login?redirect=/events/${eventId}`);
    // server তৈরি হলে এখানে join API call বসবে
    toast("Joining will work once the server is connected");
  };

  return (
    <button onClick={handleJoin} disabled={isPending} className="btn btn-primary">
      Join Event
    </button>
  );
}