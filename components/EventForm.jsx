"use client";

import toast from "react-hot-toast";

function tomorrow() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toLocaleDateString("en-CA"); // YYYY-MM-DD
}

export default function EventForm({ event = {}, submitText, onSave }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    for (const key in data) data[key] = data[key].trim();
    if (Object.values(data).some((value) => !value))
      return toast.error("Please fill in every field");
    if (data.eventDate < tomorrow())
      return toast.error("Event date must be in the future");
    onSave(data);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input name="title" required defaultValue={event.title} placeholder="Title" className="input w-full" />
      <textarea name="description" required defaultValue={event.description} placeholder="Description" className="textarea w-full" />
      <select name="eventType" required defaultValue={event.eventType || ""} className="select w-full">
        <option value="" disabled>Event type</option>
        {["Cleanup", "Plantation", "Donation", "Health", "Education"].map((type) => (
          <option key={type}>{type}</option>
        ))}
      </select>
      <input name="thumbnail" required defaultValue={event.thumbnail} placeholder="Thumbnail image URL" className="input w-full" />
      <input name="location" required defaultValue={event.location} placeholder="Location" className="input w-full" />
      <input name="eventDate" type="date" required min={tomorrow()} defaultValue={event.eventDate} suppressHydrationWarning className="input w-full" />
      <button className="btn btn-primary">{submitText}</button>
    </form>
  );
}