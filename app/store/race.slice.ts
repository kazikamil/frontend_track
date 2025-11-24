import { createSlice } from "@reduxjs/toolkit";

interface RaceState {
  name: string;
  vehicules: number[];
  laps: number;
  lap:number;
  vehicule:number;
  lapTime:number;
  lapTimeGain:number;
  speed:number;
  oldSpeed:number;
  tyreAge:number;
  expectedGain:number;
  incidentRisk:number;
  oldIncident:number;
  pitLap:number;
  oldLapTime:number,
}

const initialState: RaceState = {
  name: "BARBER race 1",
  vehicules:[],
  laps:0,
  lap:1,
  vehicule:7,
  lapTime:0,
  oldLapTime:0,
  lapTimeGain:0,
  speed:0,
  oldSpeed:0,
  tyreAge:0,
  expectedGain:0,
  incidentRisk:0,
  oldIncident:0,
  pitLap:1,
};

const RaceSlice = createSlice({
  name: "race",
  initialState,
  reducers: {
    
    setValue: (state, action) => {
      state.name = action.payload.name;
      state.vehicules = action.payload.vehicules;
      state.laps = action.payload.laps_recorded;
    },
     setStart: (state, action) => {
      state.lapTime = action.payload.lapTime;
      state.lapTimeGain = action.payload.lapTimeGain;
      state.speed = action.payload.speed;
      state.tyreAge = action.payload.tyreAge+1;
      state.expectedGain = action.payload.expectedGain;
      state.incidentRisk = action.payload.incidentRisk;
    },
    setOld:(state, action) => {
      state.oldIncident = action.payload.oldIncident;
      state.pitLap = action.payload.pitLap;
      state.oldSpeed = action.payload.oldSpeed;
      state.oldLapTime = action.payload.oldLapTime;
      state.lap +=1
    },
    setVehicle :(state, action) => {
      state.vehicule = action.payload;
    },
  },
});

export const { setValue , setStart ,setOld ,setVehicle} = RaceSlice.actions;

export default RaceSlice.reducer;
