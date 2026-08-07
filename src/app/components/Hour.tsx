"use client";

const rotateHour = () => {
  const hour = new Date(Date.now()).getHours();
  if (hour === 12) return "270deg";
  if (hour === 1) return "300deg";
  if (hour === 2) return "330deg";
  if (hour === 3) return "360deg";
  if (hour === 4) return "30deg";
  if (hour === 5) return "60deg";
  if (hour === 6) return "90deg";
  if (hour === 7) return "120deg";
  if (hour === 8) return "150deg";
  if (hour === 9) return "180deg";
  if (hour === 10) return "210deg";
  if (hour === 11) return "240deg";
};

export const Hour = () => {
  rotateHour();
  return (
    <div
      className="hour h-2 w-12 bg-black rounded-md absolute self-center left-[50%] origin-left"
      style={{ rotate: `${rotateHour()}` }}
    ></div>
  );
};
