import Image from "next/image";
import Navbar from "../navbar";

export default function Params() {
  return (
    <div className="bg-white/10  w-[14%] rounded-md flex flex-col space-y-7 p-5">
      <h3 className="text-white text-lg font-semibold leading-tight tracking-[-0.033em]">
        Simulation Parameters
      </h3>
      <div className="flex w-full flex-col space-y-3">
        <label
          htmlFor=""
          className="text-[#EAEAEA]/60 text-s text-base font-normal leading-normal"
        >
          Pit Time Loss(s)
        </label>
        <input className="w-full bg-foreground rounded-md p-2 text-white"></input>
      </div>
      <div className="flex w-full flex-col space-y-3">
        <label
          htmlFor=""
          className="text-[#EAEAEA]/60 text-s text-base font-normal leading-normal"
        >
          Laps remaining
        </label>
        <input className="w-full bg-foreground text-white rounded-md p-2"></input>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-white/70">Tire Degradation Multiplier</span>
        <input
          className="form-range h-2 bg-background-dark rounded-lg appearance-none cursor-pointer accent-primary"
          max="1.5"
          min="0.5"
          step="0.1"
          type="range"
          value="1.0"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="text-white/70">Incident Risk Sensitivity</span>
        <input
          className="form-range h-2 bg-background-dark rounded-lg appearance-none cursor-pointer accent-primary"
          max="100"
          min="0"
          step="10"
          type="range"
          value="50"
        />
      </label>
    </div>
  );
}
