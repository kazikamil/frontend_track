import { configureStore } from "@reduxjs/toolkit";
import RaceReducer from "./race.slice";

export const store = configureStore({
  reducer: {
    race: RaceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
