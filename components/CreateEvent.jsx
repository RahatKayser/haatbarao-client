"use client";

import toast from "react-hot-toast";
import EventForm from "./EventForm";

export default function CreateEvent() {
  // server তৈরি হলে এখানে POST API call বসবে
  const save = () => toast("Form is valid. Saving needs the server.");
  return <EventForm submitText="Create Event" onSave={save} />;
}