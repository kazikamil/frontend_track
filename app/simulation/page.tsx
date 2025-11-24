import Image from "next/image";
import Navbar from "../navbar";
import Params from "./params";
import Simulation from "./simulation";
import Results from "./results";

export default function Home() {
  return (
    <div className=" min-h-screen  font-sans  bg-foreground">
      <Navbar/>
      <div className="flex justify-center p-7 space-x-7 w-full">
       
        <Simulation/>
        <Results/>
      </div>
    </div>
  );
}
