"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import EventForm from "./EventForm";
import { events as demo } from "@/lib/events";

export default function ManageList() {
  const [events, setEvents] = useState(demo);
  const [selected, setSelected] = useState(null); // { type, event }
  const close = () => setSelected(null);

  // server তৈরি হলে নিচের দুটো function-এ API call বসবে
  const update = (data) => {
    setEvents(events.map((e) => (e._id === selected.event._id ? { ...e, ...data } : e)));
    toast.success("Updated (demo only)");
    close();
  };

  const remove = () => {
    setEvents(events.filter((e) => e._id !== selected.event._id));
    toast.success("Deleted (demo only)");
    close();
  };

  return (
    <>
      {events.length === 0 && <p>You have not created any events yet.</p>}
      {events.map((event) => (
        <div key={event._id} className="mb-3 flex flex-col gap-3 rounded-box bg-base-200 p-4 sm:flex-row sm:items-center">
          <div className="flex-1">
            <h2 className="font-bold">{event.title}</h2>
            <p>{event.location} · {event.eventDate}</p>
          </div>
          <button onClick={() => setSelected({ type: "edit", event })} className="btn btn-primary btn-sm">Update</button>
          <button onClick={() => setSelected({ type: "delete", event })} className="btn btn-error btn-sm">Delete</button>
        </div>
      ))}

      {selected && (
        <div className="modal modal-open">
          <div className="modal-box">
            {selected.type === "edit" ? (
              <EventForm event={selected.event} submitText="Save changes" onSave={update} />
            ) : (
              <>
                <p className="mb-4">Delete “{selected.event.title}”?</p>
                <button onClick={remove} className="btn btn-error">Yes, delete</button>
              </>
            )}
            <button onClick={close} className="btn btn-ghost mt-2">Cancel</button>
          </div>
        </div>
      )}
    </>
  );
}