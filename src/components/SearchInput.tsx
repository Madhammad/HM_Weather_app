import { useEffect, useState } from "react";
import { searchCity } from "../api/getweather";
import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { Link } from "react-router-dom";
import { LocateFixed, SearchCode } from "lucide-react";

export default function SearchInput() {
  type ICitySearch = {
    id?: number;
    name?: string;
    region?: string;
    country?: string;
    lat?: number;
    lon?: number;
    url?: string;
  };

  const [cityData, setCityData] = useState<ICitySearch[]>([]);
  const [selectedCity, setSelectedCity] = useState<ICitySearch | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [city, setCity] = useState<string>("");

  // Fetch city list
  useEffect(() => {
    async function fetchCityList() {
      setLoading(true);
      setError(null);

      if (!city) {
        setCityData([]);
        setLoading(false);
        return;
      }

      try {
        const data = await searchCity({ city });

        if (!data || data.length === 0) {
          setError("No cities found. Try another name.");
          setCityData([]);
        } else {
          setCityData(data);
        }
      } catch {
        setError("Failed to fetch city data.");
        setCityData([]);
      } finally {
        setLoading(false);
      }
    }

    const timeoutId = setTimeout(fetchCityList, 500);
    return () => clearTimeout(timeoutId);
  }, [city]);

  return (
    <div className="max-w-4xl mx-auto p-6 sm:p-8  bg-linear-to-br ">
      <h2 className="text-3xl sm:text-4xl font-light text-center text-gray-800 mb-2">
       <span className="text-violet-700 font-extrabold">MH</span> Weather App
      </h2>

      <div className="card flex flex-col sm:flex-row gap-4 justify-center items-center">
        {/* Dropdown */}
        <Dropdown
          value={selectedCity}
          onChange={(e) => setSelectedCity(e.value)}
          options={cityData}
          optionLabel="name"
          editable
          placeholder="Search & Select a City"
          className="w-full md:w-72"
          onInput={(e) => setCity(e.target?.value)} // for typing search
        />

        {/* Select Button */}
        <Button disabled={!selectedCity}>
          {selectedCity ? (
            <Link to={`/${selectedCity.name}`}>Select</Link>
          ) : (
            <SearchCode />
          )}
        </Button>
        <Link to={"/"}>
          <LocateFixed />
        </Link>
      </div>

      {error && <p className="text-red-500 text-center mt-3">{error}</p>}
    </div>
  );
}
