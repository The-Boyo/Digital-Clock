"use client";

import { useEffect, useState } from "react";

const hourMinuteRotate = () => {
  const minute = new Date(Date.now()).getMinutes();

  return (30 / 60) * minute;
};

const rotateHour = () => {
  const hour = new Date(Date.now()).getHours();
  if (hour === 12) return `${270 + hourMinuteRotate()}deg`;
  if (hour === 1) return `${300 + hourMinuteRotate()}deg`;
  if (hour === 2) return `${330 + hourMinuteRotate()}deg`;
  if (hour === 3) return `${0 + hourMinuteRotate()}deg`;
  if (hour === 4) return `${30 + hourMinuteRotate()}deg`;
  if (hour === 5) return `${60 + hourMinuteRotate()}deg`;
  if (hour === 6) return `${90 + hourMinuteRotate()}deg`;
  if (hour === 7) return `${120 + hourMinuteRotate()}deg`;
  if (hour === 8) return `${150 + hourMinuteRotate()}deg`;
  if (hour === 9) return `${180 + hourMinuteRotate()}deg`;
  if (hour === 10) return `${210 + hourMinuteRotate()}deg`;
  if (hour === 11) return `${240 + hourMinuteRotate()}deg`;
};

export const Hour = () => {
  const [hour, setHour] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHour(new Date(Date.now()).getHours());
    }, 1000);

    return () => clearInterval(interval);
  }, [hour]);

  return (
    <div
      className="hour h-2 w-12 bg-black rounded-md absolute self-center left-[50%] origin-left"
      style={{ rotate: `${rotateHour()}` }}
    ></div>
  );
};
