import type { CityType } from "./cityType";

type CitiesState = {
  cities: CityType[];
  isLoading: boolean;
  currentCity: CityType | null;
  error: string;
};

type CitiesAction =
  | { type: "loading" }
  | { type: "cities/loaded"; payload: CityType[] }
  | { type: "city/loaded"; payload: CityType }
  | { type: "city/created"; payload: CityType }
  | { type: "city/deleted"; payload: number }
  | { type: "rejected"; payload: string };

export type { CitiesState, CitiesAction };
