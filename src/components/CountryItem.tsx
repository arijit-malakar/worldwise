import type { CountryType } from "../@types/countryType";
import styles from "./CountryItem.module.css";

interface CountryItemProps {
  country: CountryType;
}

const CountryItem: React.FC<CountryItemProps> = ({ country }) => {
  return (
    <li className={styles.countryItem}>
      <span>{country.emoji}</span>
      <span>{country.country}</span>
    </li>
  );
};

export default CountryItem;
