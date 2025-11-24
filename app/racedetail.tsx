"use client"
import { RootState } from "@reduxjs/toolkit/query";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setVehicle } from "./store/race.slice";

export default function RaceDetail() {

  const  race:any = useSelector((state:any) => state.race);
  const dispatch = useDispatch()
  return (
    <div className="px-5 h-full space-y-10 py-10 w-1/3 bg-foreground rounded-md border border-white/20 flex flex-col items-center justify-between">
      <div className="w-full flex flex-col space-y-10">
        <h2 className="text-white text-2xl font-bold leading-tight tracking-[-0.033em] ">
          Data Summary
        </h2>
        <div className=" flex flex-col space-y-3">
          <div className="w-full bg-white/5 rounded-lg flex justify-between py-4 px-2">
            <p className="text-gray-500  text-base font-normal leading-normal">
              Race Event
            </p>
            <p className="text-white text-base font-bold leading-normal">
              {race.name}
            </p>
          </div>
          <div className="w-full bg-white/5 rounded-lg flex justify-between py-4 px-2">
            <p className="text-gray-500  text-base font-normal leading-normal">
              Data Type
            </p>
            <p className="text-white text-base font-bold leading-normal">
              Lap Times
            </p>
          </div>
          <div className="w-full bg-white/5 rounded-lg flex justify-between py-4 px-2">
            <p className="text-gray-500  text-base font-normal leading-normal">
              Laps Recorded
            </p>
            <p className="text-white text-base font-bold leading-normal">{race.laps}</p>
          </div>
          <div className="w-full bg-white/5 rounded-lg flex justify-between py-4 px-2">
            <p className="text-gray-500  text-base font-normal leading-normal">
              Drivers Found
            </p>
            <p className="text-white text-base font-bold leading-normal">{race.vehicules?.length}</p>
          </div>
        </div>
      </div>
      <select onChange={(e:any)=>dispatch(setVehicle(parseInt(e.target.value)))} className="w-full h-12 px-10 bg-white/5 border border-[#444444] rounded-lg focus:ring-primary focus:border-primary text-black">
  {race.vehicules?.map((vehicule: any, index: number) => (
    <option className="bg-white/5" value={vehicule} key={index}>
      {vehicule}
    </option>
  ))}

</select>
      <div className="w-full">
        <Link href={'/simulation'} className="w-full text-center text-base text-white font-bold px-5 py-2 rounded-md bg-primary">
          Start Simulation
        </Link>
      </div>
    </div>
  );
}
