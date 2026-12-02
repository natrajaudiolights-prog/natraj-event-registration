"use client";

import { useEffect, useState } from "react";

const EVENT_START = new Date(
  "2026-12-13T10:00:00+05:30"
).getTime();

const EVENT_END = new Date(
  "2026-12-13T18:00:00+05:30"
).getTime();

function getRemaining(now: number) {
  const distance = Math.max(0, EVENT_START - now);

  return {
    days: Math.floor(distance / 86400000),
    hours: Math.floor((distance / 3600000) % 24),
    minutes: Math.floor((distance / 60000) % 60),
    seconds: Math.floor((distance / 1000) % 60),
  };
}

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  if (now !== null && now >= EVENT_END) {
    return (
      <div className="countdown-status">
        कार्यक्रम संपन्न झाला आहे.
      </div>
    );
  }

  if (now !== null && now >= EVENT_START) {
    return (
      <div className="countdown-status">
        कार्यक्रम सुरू आहे!
      </div>
    );
  }

  const remaining =
    now === null ? null : getRemaining(now);

  const items = [
    { label: "DAYS", value: remaining?.days },
    { label: "HOURS", value: remaining?.hours },
    { label: "MINUTES", value: remaining?.minutes },
    { label: "SECONDS", value: remaining?.seconds },
  ];

  return (
    <div className="countdown-wrapper">

      <div className="countdown-heading">
        <span />
        THE EXPERIENCE BEGINS IN
        <span />
      </div>

      <div className="countdown-grid">
        {items.map((item) => (
          <div className="countdown-card" key={item.label}>
            <strong>
              {item.value === undefined
                ? "--"
                : String(item.value).padStart(2, "0")}
            </strong>
            <small>{item.label}</small>
          </div>
        ))}
      </div>

    </div>
  );
}