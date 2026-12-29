"use client";

import { useEffect, useSyncExternalStore } from "react";

// <html>-এর data-theme বদলালে React-কে জানানো
function subscribe(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

// এখন কোন থিম চলছে (সেট করা না থাকলে ডিভাইসের থিম)
function getTheme() {
  const current = document.documentElement.getAttribute("data-theme");
  if (current) return current;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "haatdark"
    : "haatlight";
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "haatlight");

  // সেভ করা থিম থাকলে সেটা বসানো
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);
  }, []);

  const toggle = () => {
    const next = theme === "haatlight" ? "haatdark" : "haatlight";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  return (
    <button onClick={toggle} className="btn btn-ghost btn-sm">
      {theme === "haatlight" ? "Dark mode" : "Light mode"}
    </button>
  );
}