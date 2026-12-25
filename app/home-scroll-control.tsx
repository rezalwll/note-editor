"use client";

import { ArrowDown } from "lucide-react";
import { useSyncExternalStore } from "react";
import styles from "./landing.module.css";

const labels = {
  up: "رفتن به بالای صفحه",
  down: "رفتن به پایین صفحه",
};

function subscribe(onChange: () => void) {
  const observer = new ResizeObserver(onChange);
  observer.observe(document.body);
  window.addEventListener("scroll", onChange, { passive: true });
  window.addEventListener("resize", onChange);

  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", onChange);
    window.removeEventListener("resize", onChange);
  };
}

function getDirection() {
  const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
  const distance = scrollHeight - clientHeight;
  if (distance <= 1) return null;
  return scrollTop > distance / 2 ? "up" : "down";
}

const getServerDirection = () => null;

export function HomeScrollControl() {
  const direction = useSyncExternalStore(subscribe, getDirection, getServerDirection);
  if (!direction) return null;

  function scrollPage() {
    window.scrollTo({
      top: direction === "up" ? 0 : document.documentElement.scrollHeight,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }

  return (
    <button
      type="button"
      className={styles.scrollControl}
      data-direction={direction}
      aria-label={labels[direction]}
      onClick={scrollPage}
    >
      <ArrowDown size={21} aria-hidden="true" />
    </button>
  );
}
