import { useParams } from "react-router-dom";
import ForecastWeather from "../components/ForeCostWeather";
import HourlyWeather, {
  type WeatherResponse,
} from "../components/HourlyWeather";
import SearchCityWeather from "../components/SearchCityWeather";
import { forecastWeather, hourlyWeather } from "../api/getweather";
import { useEffect, useState } from "react";

export default function SeacrhPage() {
  const { city } = useParams();

  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [forcostweatherData, setforcostWeatherData] =
    useState<WeatherResponse | null>(null);

  //   hourlyWeather
  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      setError(null);

      if (!location) {
        setLoading(false);
        return;
      }

      try {
        const data = await hourlyWeather({
          city,
        });

        // console.log("location in current weather component", data);

        if (!data) {
          setError("Current weather data is unavailable.");
          setWeatherData(null);
        } else {
          setWeatherData(data as WeatherResponse);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch current weather."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  // forecastWeather
  useEffect(() => {
    async function fetchWeather() {
      setLoading(true);
      setError(null);

      if (!location) {
        setLoading(false);
        return;
      }

      try {
        const data = await forecastWeather({
          city,
        });

        if (!data) {
          setError("Forecast weather data is unavailable.");
          setWeatherData(null);
        } else {
          setforcostWeatherData(data as WeatherResponse);
        }
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Failed to fetch forecast weather."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchWeather();
  }, [city]);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-600 to-indigo-500 py-8 px-14 ">
      <div className="  space-y-6 grid grid-cols-2 gap-5 ">
        <div className="w-full">
          <SearchCityWeather />
          <HourlyWeather
            weatherData={weatherData}
            loading={loading}
            error={error}
          />
        </div>
        <ForecastWeather
          weatherData={forcostweatherData}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
}
