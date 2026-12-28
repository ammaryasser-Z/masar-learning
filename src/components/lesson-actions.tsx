"use client";

import { useSyncExternalStore } from "react";
import { Check, Circle } from "lucide-react";

function subscribeProgress(callback: () => void) {
  window.addEventListener("masar-progress", callback);
  return () => window.removeEventListener("masar-progress", callback);
}

function isLessonComplete(lessonSlug: string) {
  const completed = JSON.parse(localStorage.getItem("masar-completed") || "[]") as string[];
  return completed.includes(lessonSlug);
}

export default function LessonActions({ lessonSlug, courseSlug }: { lessonSlug: string; courseSlug: string }) {
  const done = useSyncExternalStore(subscribeProgress, () => isLessonComplete(lessonSlug), () => false);

  function toggleDone() {
    const completed = JSON.parse(localStorage.getItem("masar-completed") || "[]") as string[];
    const next = done ? completed.filter((slug) => slug !== lessonSlug) : [...new Set([...completed, lessonSlug])];
    localStorage.setItem("masar-completed", JSON.stringify(next));
    window.dispatchEvent(new Event("masar-progress"));
  }

  return <button className={`button ${done ? "button-outline" : "button-primary"}`} type="button" onClick={toggleDone}>{done ? <Check size={17} /> : <Circle size={17} />}{done ? "أُنجز الدرس" : "أنهيت هذا الدرس"}<span className="sr-only">في دورة {courseSlug}</span></button>;
}