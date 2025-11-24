"use client"
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setValue } from "./store/race.slice";

const BACKEND_URL = "https://backend-track-abkb.onrender.com"

export default function Settings() {
  const [races,setRaces] = useState([])
  const [selected,setSelected]= useState(-1)
  const dispatch = useDispatch();

  const getRaces=async ()=>{
    const fetchUrl = `${BACKEND_URL}/races`
    
    const response = await fetch(fetchUrl,{
      method:"GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
    
    const content = await response.json()
    setRaces(content.races)
  }

  const getRaceDetail=async (name:String)=>{
    const fetchUrl = `${BACKEND_URL}/load_csv/${name}`
    
    const response = await fetch(fetchUrl,{
      method:"GET",
      headers: {
        "Content-Type": "application/json"
      }
    })
    
    const content = await response.json()
    content.name=name
    dispatch(setValue(content))
  }

  useEffect(()=>{
    getRaces()
  },[])
  return (
    <div className="h-full w-2/3 flex flex-col space-y-7">
      <div className="flex flex-col space-y-3">
        <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em]">
          Select Race
        </h1>
        <p className="text-gray-500 dark:text-[#EAEAEA]/60 text-base font-normal leading-normal">
          Choose a race from the list below to load its data for analysis.
        </p>
      </div>
      <div className="w-full border space-y-7 py-7 border-white/20 rounded-lg flex flex-col items-center justify-center ">
        <div className="w-full relative p-3">
          <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-white/50">
            search
          </span>
          <input
            className="w-full h-12 pl-10 pr-4 bg-white/5 border border-[#444444] rounded-lg focus:ring-primary focus:border-primary placeholder:text-white/50 text-white"
            placeholder="Search races (e.g., Monaco 2023)"
            type="text"
            disabled={true}
          />
        </div>
        <div className="w-full h-96 flex-grow space-y-3 scrollable-div overflow-y-auto">
          {races.map((race, index) => (
            <div key={index} onClick={()=>{setSelected(index);getRaceDetail(race)}} className={`flex mx-3 items-center justify-between p-4 rounded-lg ${selected==index?"":"bg-white/5"}   ${selected==index?"bg-primary/10":"hover:bg-white/10"}  border-2  ${selected==index?"hover:border-primary/40":"hover:border-white/20"} ${selected==index?"border-primary/40":""}  transition-colors duration-200 cursor-pointer`}>
              <div className="text-left">
                <p className="font-medium text-white/90">
                  {race}
                </p>
                <p className="text-sm text-white/60">
                  Suzuka International Racing Course
                </p>
              </div>
              <span className={`material-symbols-outlined ${selected==index?"text-primary/70":"text-white/40"}  text-2xl`}>
                {selected==index?"radio_button_checked":"radio_button_unchecked"}
              </span>
            </div>
          ))}

        </div>
      </div>
      {/*<div className="flex items-center gap-4 p-4 border border-success/50 rounded-lg bg-success/10">
        <span className="material-symbols-outlined text-success">
          check_circle
        </span>
        <div className="flex flex-col">
          <p className="font-bold text-success">
            Race data loaded successfully
          </p>
          <p className="text-sm text-success/80">
            Data is validated and ready for analysis.
          </p>
        </div>
      </div>*/}
      {/*<div className="flex items-center gap-4 p-4 border border-error/50 rounded-lg bg-error/10">
        <span className="material-symbols-outlined text-error">error</span>
        <div className="flex flex-col">
          <p className="font-bold text-error">Load Failed</p>
          <p className="text-sm text-error/80">
            Error: Could not retrieve data for the selected race. Please try
            again.
          </p>
        </div>
      </div>*/}
    </div>
  );
}
