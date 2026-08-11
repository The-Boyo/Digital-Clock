"use client";

import { useEffect, useState } from "react";

const hourMinuteRotate = () => {
  const minute = new Date(Date.now()).getMinutes();

  return (30 / 60) * minute;
};

const rotateHour = () => {
  const hour = new Date(Date.now()).getHours();

  if ([0, 1, 2, 12, 13, 14].includes(hour)) {
    if (hour === 12 || hour === 0) return `${270 + hourMinuteRotate()}deg`;
    if (hour === 1 || hour === 13) return `${300 + hourMinuteRotate()}deg`;
    if (hour === 2 || hour === 14) return `${330 + hourMinuteRotate()}deg`;
  }

  let gottenDegrees;
  if (hour < 12) {
    gottenDegrees = (hour - 3) * 30;
  } else {
    gottenDegrees = (hour - 15) * 30;
  }
  return `${gottenDegrees + hourMinuteRotate()}deg`;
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
