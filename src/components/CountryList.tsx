import type { CountryType } from "../@types/countryType";
import { useCities } from "../contexts/CitiesContext";
import CountryItem from "./CountryItem";
import styles from "./CountryList.module.css";
import Message from "./Message";
import Spinner from "./Spinner";

const CountryList = () => {
  const { cities, isLoading } = useCities();

  if (isLoading) return <Spinner />;

  if (!cities.length)
    return (
      <Message message="Add your first city by clicking on a city on the map" />
    );

  const countriesObj = cities.reduce<Record<string, CountryType>>(
    (acc, curr) => {
      if (!acc[curr.country])
        acc[curr.country] = { country: curr.country, emoji: curr.emoji };
      return acc;
    },
    {}
  );

  const countries = Object.values(countriesObj);

  return (
    <ul className={styles.countryList}>
      {countries.map((country) => (
        <CountryItem country={country} key={country.country} />
      ))}
    </ul>
  );
};

export default CountryList;
