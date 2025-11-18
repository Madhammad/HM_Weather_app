import { useEffect, useState } from "react";
import CurrentWeather from "../components/CurrentWeather";
import ForecastWeather from "../components/ForeCostWeather";
import HourlyWeather, {
  type WeatherResponse,
} from "../components/HourlyWeather";
import useUserLocation from "../hook/useUserLocation";
import { forecastWeather, hourlyWeather } from "../api/getweather";

export default function Home() {
  const [weatherData, setWeatherData] = useState<WeatherResponse | null >(null);
  const [forcostweatherData, setforcostWeatherData] =
    useState<WeatherResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const location = useUserLocation();

  // hourlyWeather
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
          location: { lat: location.lat || 0, lon: location.lon || 0 },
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
  }, [location]);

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
          location: { lat: location.lat || 0, lon: location.lon || 0 },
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
  }, [location]);

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-600 to-indigo-500 py-8 md:px-14 ">
      <div className="  space-y-6 grid md:grid-cols-2 gap-5 grid-cols-1 ">
        <div className="w-full">
          <CurrentWeather />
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
