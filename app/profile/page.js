import ProfileForm from "@/components/ProfileForm";
import { requireUser } from "@/lib/require-user";

export default async function ProfilePage() {
  const user = await requireUser("/profile");
  return (
    <section className="mx-auto max-w-sm px-4 py-12">
      <h1 className="text-3xl font-extrabold text-primary">My Profile</h1>
      <p className="my-4">{user.email}</p>
      <ProfileForm name={user.name} image={user.image} />
    </section>
  );
}