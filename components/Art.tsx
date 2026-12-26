"use client";
import { useEffect } from "react";
import art from "@/lib/art";

let started = false;

/** Starts the drawings once the page is in the browser. Links on this site load whole pages, so once is enough. */
export default function Art() {
  useEffect(() => {
    if (started) return;
    started = true;
    art();
  }, []);
  return null;
}
