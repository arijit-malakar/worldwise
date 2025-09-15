import type { CountryType } from "./countryType";

export interface CityType extends CountryType {
  cityName: string;
  date: Date;
  notes: string;
  position: {
    lat: number;
    lng: number;
  };
  id?: number;
}
