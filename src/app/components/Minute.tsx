"use client";

import { useEffect, useState } from "react";

export const rotateTime = (time: number) => {
  if (time === 0) return "270deg";
  if (time === 1) return "276deg";
  if (time === 2) return "282deg";
  if (time === 3) return "288deg";
  if (time === 4) return "294deg";
  if (time === 5) return "300deg";
  if (time === 6) return "306deg";
  if (time === 7) return "312deg";
  if (time === 8) return "318deg";
  if (time === 9) return "324deg";
  if (time === 10) return "330deg";
  if (time === 11) return "336deg";
  if (time === 12) return "342deg";
  if (time === 13) return "348deg";
  if (time === 14) return "354deg";
  if (time === 15) return "360deg";
  if (time === 16) return "6deg";
  if (time === 17) return "12deg";
  if (time === 18) return "18deg";
  if (time === 19) return "24deg";
  if (time === 20) return "30deg";
  if (time === 21) return "36deg";
  if (time === 22) return "42deg";
  if (time === 23) return "48deg";
  if (time === 24) return "54deg";
  if (time === 25) return "60deg";
  if (time === 26) return "66deg";
  if (time === 27) return "72deg";
  if (time === 28) return "78deg";
  if (time === 29) return "84deg";
  if (time === 30) return "90deg";
  if (time === 31) return "96deg";
  if (time === 32) return "102deg";
  if (time === 33) return "108deg";
  if (time === 34) return "114deg";
  if (time === 35) return "120deg";
  if (time === 36) return "126deg";
  if (time === 37) return "132deg";
  if (time === 38) return "138deg";
  if (time === 39) return "144deg";
  if (time === 40) return "150deg";
  if (time === 41) return "156deg";
  if (time === 42) return "162deg";
  if (time === 43) return "168deg";
  if (time === 44) return "174deg";
  if (time === 45) return "180deg";
  if (time === 46) return "186deg";
  if (time === 47) return "192deg";
  if (time === 48) return "198deg";
  if (time === 49) return "204deg";
  if (time === 50) return "210deg";
  if (time === 51) return "216deg";
  if (time === 52) return "222deg";
  if (time === 53) return "228deg";
  if (time === 54) return "234deg";
  if (time === 55) return "240deg";
  if (time === 56) return "246deg";
  if (time === 57) return "252deg";
  if (time === 58) return "258deg";
  if (time === 59) return "264deg";
  if (time === 60) return "270deg";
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
