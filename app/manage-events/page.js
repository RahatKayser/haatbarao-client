import ManageList from "@/components/ManageList";
import { requireUser } from "@/lib/require-user";

export default async function ManageEventsPage() {
  await requireUser("/manage-events");
  return (
    <section className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-6 text-3xl font-extrabold text-primary">Manage Events</h1>
      <ManageList />
    </section>
  );
}