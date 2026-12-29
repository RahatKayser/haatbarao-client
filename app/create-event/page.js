import CreateEvent from "@/components/CreateEvent";
import { requireUser } from "@/lib/require-user";

export default async function CreateEventPage() {
  await requireUser("/create-event");
  return (
    <section className="mx-auto max-w-lg px-4 py-12">
      <h1 className="mb-6 text-3xl font-extrabold text-primary">Create Event</h1>
      <CreateEvent />
    </section>
  );
}