import { Hour } from "./Hour";
import { Second } from "./Second";
import { Minute } from "./Minute";

export const Clock = () => {
  return (
    <main className="w-full h-full flex items-center justify-center absolute bg-blue-400">
      <div className="w-60 h-60 border-3 border-double rounded-full border-black absolute grid">
        <h3 className="absolute left-[46%] text-2xl">12</h3>
        <h3 className="absolute left-[70%] bottom-[80%] text-2xl">1</h3>
        <h3 className="absolute left-[85%] bottom-[65%] text-2xl">2</h3>
        <h3 className="absolute left-[92%] bottom-[45%] text-2xl">3</h3>
        <h3 className="absolute left-[87%] bottom-[25%] text-2xl">4</h3>
        <h3 className="absolute left-[72%] bottom-[7%] text-2xl">5</h3>
        <h3 className="absolute left-[48.5%] bottom-0 text-2xl">6</h3>
        <h3 className="absolute left-[25%] bottom-[7%] text-2xl">7</h3>
        <h3 className="absolute left-[7%] bottom-[25%] text-2xl">8</h3>
        <h3 className="absolute left-[2%] bottom-[45%] text-2xl">9</h3>
        <h3 className="absolute left-[7%] bottom-[65%] text-2xl">10</h3>
        <h3 className="absolute left-[25%] bottom-[80%] text-2xl">11</h3>
        <div className="h-3 w-3 rounded-full bg-black absolute self-center justify-self-center z-10"></div>
        <Hour />
        <Minute />
        <Second />
      </div>
    </main>
  );
};
