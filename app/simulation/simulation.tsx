"use client";
import Image from "next/image";
import Navbar from "../navbar";
import { useDispatch, useSelector } from "react-redux";
import { setOld, setStart } from "../store/race.slice";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const data = [
  { name: "Jan", value: 30 },
  { name: "Feb", value: 20 },
  { name: "Mar", value: 27 },
  { name: "Apr", value: 18 },
  { name: "May", value: 23 },
  { name: "Jun", value: 34 },
];

const BACKEND_URL = "https://backend-track-abkb.onrender.com";

export default function Simulation() {
  const race: any = useSelector((state: any) => state.race);
  const dispatch = useDispatch();
  
  const [data1, setData1] = useState<any[]>([]);

  const [data2,setData2] = useState<any[]>([]);


  const start = async () => {
    const fetchUrl = `${BACKEND_URL}/start`;

    const response = await fetch(fetchUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        vehicle_number: race.vehicule,
        name: race.name,
      }),
    });

    const content = await response.json();
    dispatch(setStart(content));
    setData1(prev => [...prev, { lap: 1, loss: content.lapTimeGain }]);
    setData2(prev => [...prev, { lap: 1, gain: content.expectedGain }]);
    
  };

  const next = async (pit: boolean) => {
    dispatch(
      setOld({
        oldSpeed: race.speed,
        oldIncident: race.incidentRisk,
        oldLapTime: race.lapTime,
        pitLap: pit ? race.lap + 1 : race.pitLap,
      })
    );
    const fetchUrl = `${BACKEND_URL}/next_lap`;

    const response = await fetch(fetchUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        vehicle_number: race.vehicule,
        name: race.name,
        pit_lap: pit ? race.lap + 1 : race.pitLap,
        lap_number: race.lap + 1,
        gain: race.expectedGain,
      }),
    });

    const content = await response.json();
    dispatch(setStart(content));
    setData1(prev => [...prev, { lap: race.lap+1, loss: content.lapTimeGain }]);
    setData2(prev => [...prev, { lap: race.lap+1, gain: content.expectedGain }]);
  };

  useEffect(() => {
    start();
  }, []);
  return (
    <div className="h-full w-[62%]  flex flex-col space-y-7 ">
      <div className="w-full bg-white/10 rounded-md flex flex-col text-left space-y-3 p-5">
        <h1 className="text-white text-3xl font-black leading-tight tracking-[-0.033em]">
          Live Strategy: {race.name}
        </h1>
        <p className="text-[#EAEAEA]/60 text-base font-normal leading-normal">
          vehicule: {race.vehicule} - Lap {race.lap}/{race.laps}
        </p>
        { race.lap === race.laps ? null : (
    <div className="w-1/2 flex space-x-5">
      <button
        className="w-3/5 text-center text-base text-white font-bold py-2 rounded-md bg-primary"
        onClick={() => next(true)}
      >
        Pit & Continue
      </button>
      <button
        className="w-2/5 text-center text-base text-white font-bold py-2 rounded-md bg-white/10 hover:bg-white/20"
        onClick={() => next(false)}
      >
        Continue
      </button>
    </div>
  )
}

      </div>
      <div className="flex space-x-7 justify-between w-full">
        <div className="w-1/3 p-5 aspect-square bg-white/10 rounded-md flex flex-col text-left justify-center space-y-3 ">
          <p className="text-[#EAEAEA]/60 text-base font-normal leading-normal">
            Lap Time
          </p>
          <h3 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">
            {race.lapTime} s
          </h3>
          <p
            className={`${
              race.lapTime - race.oldLapTime < 0
                ? "text-success"
                : "text-primary"
            } dark:text-[#EAEAEA]/60 text-base font-normal leading-normal`}
          >
            {(race.lapTime - race.oldLapTime).toFixed(2)} s
          </p>
        </div>
        <div className="w-1/3 p-5 aspect-square bg-white/10 rounded-md flex flex-col text-left justify-center space-y-3 ">
          <p className="text-[#EAEAEA]/60 text-base font-normal leading-normal">
            Incident Risk
          </p>
          <h3 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">
            {(race.incidentRisk * 100).toFixed(2)}%
          </h3>
          <p
            className={`${
              race.incidentRisk - race.incidentRisk >= 0
                ? "text-success"
                : "text-primary"
            } dark:text-[#EAEAEA]/60 text-base font-normal leading-normal`}
          >
            {((race.incidentRisk - race.oldIncident) * 100).toFixed(2)}%
          </p>
        </div>
        <div className="w-1/3 p-5 aspect-square bg-white/10 rounded-md flex flex-col text-left justify-center space-y-3 ">
          <p className="text-[#EAEAEA]/60 text-base font-normal leading-normal">
            Speed
          </p>
          <h3 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">
            {race.speed}km/h
          </h3>
          <p
            className={`${
              race.speed - race.oldSpeed >= 0 ? "text-success" : "text-primary"
            } dark:text-[#EAEAEA]/60 text-base font-normal leading-normal`}
          >
            {(race.speed - race.oldSpeed).toFixed(2)}km/h
          </p>
        </div>
      </div>
      <div className="flex   justify-between w-full">
        <div className="w-[49%] aspect-square bg-white/10 rounded-md p-5 text-left flex flex-col space-y-3">
          <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.033em]">
            Loss Time per Lap 
          </h2>
          <div className="w-full flex justify-center pr-5">
            <LineChart width={500} height={350} data={data1}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="lap" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="loss"
                stroke="#8884d8"
                strokeWidth={3}
              />
            </LineChart>
          </div>
        </div>
        <div className="w-[49%] aspect-square bg-white/10 p-5  rounded-md text-left flex flex-col space-y-3">
          <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.033em]">
            Pit Impact per Lap
          </h2>
          <div className="w-full flex justify-center pr-5">
            <LineChart width={500} height={350} data={data2}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="lap" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="gain"
                stroke="#8884d8"
                strokeWidth={3}
              />
            </LineChart>
          </div>
        </div>
      </div>
    </div>
  );
}
