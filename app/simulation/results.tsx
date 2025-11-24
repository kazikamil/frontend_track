"use client";
import Image from "next/image";
import Navbar from "../navbar";
import { useSelector } from "react-redux";

export default function Results() {
  const race: any = useSelector((state: any) => state.race);
  return (
    <div className="bg-white/10  w-[23%] rounded-md p-5 flex flex-col space-y-7">
      <h3 className="text-white text-lg font-semibold leading-tight tracking-[-0.033em]">
        Simulation Parameters
      </h3>

      <div className="flex justify-between space-x-3">
        <div className="w-1/2 aspect-square justify-center rounded-md space-y-3 flex flex-col p-2 bg-foreground">
          <p className="text-[#EAEAEA]/60 text-base font-normal leading-normal">
            Tyre Age
          </p>
          <h3 className="text-white text-2xl font-black leading-tight tracking-[-0.033em]">
            {race.tyreAge}
          </h3>
        </div>
        <div className="w-1/2 aspect-square rounded-md justify-center space-y-3 flex flex-col p-2 bg-foreground">
          <p className="text-[#EAEAEA]/60 text-base font-normal leading-normal">
            Time Loss
          </p>
          <h3
            className={`${
              race.lapTimeGain > 0 ? "text-primary" : "text-success"
            } text-2xl font-black leading-tight tracking-[-0.033em]`}
          >
            {race.lapTimeGain}s
          </h3>
        </div>
      </div>
      <div className="w-full  rounded-md justify-center space-y-3 flex flex-col p-5 bg-foreground">
        <p className="text-[#EAEAEA]/60 text-base font-normal leading-normal">
          Expected gain/loss pit now
        </p>
        <h3
          className={`${
            race.expectedGain<  0 ? "text-primary" : "text-success"
          } text-2xl font-black leading-tight tracking-[-0.033em]`}
        >
          {race.expectedGain}
        </h3>
      </div>
    </div>
  );
}
