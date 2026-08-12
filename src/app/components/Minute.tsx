"use client";

import { useEffect, useState } from "react";

export const rotateTime = (time: number) => {
  if (time > 14) {
    return `${(time - 15) * 6}deg`;
  } else {
    return `${360 + (time - 15) * 6}deg`;
  }
};

export const Minute = () => {
  const [minute, setMinute] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMinute(new Date(Date.now()).getMinutes());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="minute h-1.5 w-20 bg-black rounded-md absolute self-center left-[50%] origin-left"
      style={{ rotate: `${rotateTime(minute)}` }}
    ></div>
  );
};
