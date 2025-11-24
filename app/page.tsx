import Image from "next/image";
import Navbar from "./navbar";
import Settings from "./settings";
import RaceDetail from "./racedetail";

export default function Home() {
  return (
    <div className=" min-h-screen  font-sans  bg-background-dark">
      <Navbar/>
      <div className="p-7 space-x-7 flex justify-center w-full ">
        <Settings/>
        <RaceDetail/>
      </div>
    </div>
  );
}
