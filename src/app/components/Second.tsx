"use client";

import { useEffect, useState } from "react";
import { rotateTime } from "./Minute";

export const Second = () => {
  const [second, setSecond] = useState<number>(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecond(new Date(Date.now()).getSeconds());
    }, 1000);

    return () => clearInterval(interval);
  }, [second]);

  return (
    <div
      className="second h-1.5 w-24 border rounded-md absolute self-center left-[50%] origin-left"
      style={{ rotate: `${rotateTime(second)}` }}
    ></div>
  );
};
