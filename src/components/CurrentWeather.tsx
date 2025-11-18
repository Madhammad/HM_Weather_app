import { useEffect, useState } from "react"
import useUserLocation from "../hook/useUserLocation"
import { currtentWeather } from "../api/getweather"
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Gauge, 
  Eye, 
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudDrizzle,
  AlertCircle,
  CloudOff
} from "lucide-react"

// Type definitions for the weather API response
interface WeatherCondition {
  text: string;
  icon: string;
  code: number;
}

interface WeatherLocation {
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  tz_id: string;
  localtime_epoch: number;
  localtime: string;
}

interface CurrentWeather {
  last_updated_epoch: number;
  last_updated: string;
  temp_c: number;
  temp_f: number;
  is_day: number;
  condition: WeatherCondition;
  wind_mph: number;
  wind_kph: number;
  wind_degree: number;
  wind_dir: string;
  pressure_mb: number;
  pressure_in: number;
  precip_mm: number;
  precip_in: number;
  humidity: number;
  cloud: number;
  feelslike_c: number;
  feelslike_f: number;
  windchill_c: number;
  windchill_f: number;
  heatindex_c: number;
  heatindex_f: number;
  dewpoint_c: number;
  dewpoint_f: number;
  vis_km: number;
  vis_miles: number;
  uv: number;
  gust_mph: number;
  gust_kph: number;
}

interface WeatherData {
  location: WeatherLocation;
  current: CurrentWeather;
}

export default function CurrentWeather() {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [useCelsius, setUseCelsius] = useState<boolean>(true)

  const location = useUserLocation()

  useEffect(() => {
    let cancelled = false
    
    async function fetchWeather() {
      setLoading(true)
      setError(null)

      if (!location) {
        setLoading(false)
        return
      }

      try {
        const data = await currtentWeather({
          location: { lat: location.lat || 0, lon: location.lon || 0 },
        })
        
        // console.log("location in current weather component", data)

        if (cancelled) return

        if (!data) {
          setError("Current weather data is unavailable.")
          setWeatherData(null)
        } else {
          setWeatherData(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to fetch current weather."
          )
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    fetchWeather()

    return () => {
      cancelled = true
    }
  }, [location])

  // Helper function to get weather icon based on condition code and day/night
  const getWeatherIcon = (conditionCode: number, isDay: number) => {
    if (conditionCode === 1000) {
      return isDay ? <Sun className="w-8 h-8 text-yellow-500" /> : <Moon className="w-8 h-8 text-blue-300" />
    }
    if (conditionCode >= 1003 && conditionCode <= 1009) {
      return <Cloud className="w-8 h-8 text-gray-400" />
    }
    if (conditionCode >= 1063 && conditionCode <= 1276) {
      return <CloudRain className="w-8 h-8 text-blue-400" />
    }
    if (conditionCode >= 1069 && conditionCode <= 1204) {
      return <CloudDrizzle className="w-8 h-8 text-blue-300" />
    }
    if (conditionCode >= 1210 && conditionCode <= 1225) {
      return <CloudSnow className="w-8 h-8 text-blue-200" />
    }
    return <Cloud className="w-8 h-8 text-gray-400" />
  }

 if (loading)
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );

  if (error)
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-center">
        {error}
      </div>
    );

  if (!weatherData)
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 text-gray-500 text-center">
        No weather data available
      </div>
    );

  const { location: loc, current } = weatherData;

 
  return (
    <div className=" mx-auto bg-white  shadow-lg overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-linear-to-r from-blue-500 to-purple-600 text-white">
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-2xl font-bold">{loc.name}</h2>
            <p className="text-blue-100">{loc.region}, {loc.country}</p>
            <p className="text-sm text-blue-200 mt-1">{loc.localtime}</p>
          </div>
          <button
            onClick={() => setUseCelsius(!useCelsius)}
            className="bg-white/20 hover:bg-white/30 transition-colors px-3 py-1 rounded-full text-sm font-medium"
          >
            °{useCelsius ? "C" : "F"}
          </button>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center">
            {getWeatherIcon(current.condition.code, current.is_day)}
            <div className="ml-3">
              <div className="flex items-baseline">
                <span className="text-5xl font-light">
                  {useCelsius ? Math.round(current.temp_c) : Math.round(current.temp_f)}
                </span>
                <span className="text-2xl ml-1">°{useCelsius ? "C" : "F"}</span>
              </div>
              <p className="text-blue-100 capitalize">{current.condition.text}</p>
            </div>
          </div>
          {current.condition.icon && (
            <img src={`https:${current.condition.icon}`} alt={current.condition.text} className="w-16 h-16" />
          )}
        </div>
      </div>

      {/* Weather Grid */}
      <div className="p-6 grid grid-cols-2 gap-4">
        <WeatherCard icon={<Thermometer className="w-6 h-6 text-blue-500" />} title="Feels Like" value={`${useCelsius ? Math.round(current.feelslike_c) : Math.round(current.feelslike_f)}°${useCelsius ? "C" : "F"}`} />
        <WeatherCard icon={<Droplets className="w-6 h-6 text-blue-500" />} title="Humidity" value={`${current.humidity}%`} />
        <WeatherCard icon={<Wind className="w-6 h-6 text-blue-500" />} title="Wind" value={`${useCelsius ? current.wind_kph : current.wind_mph} ${useCelsius ? "km/h" : "mph"}`} />
        <WeatherCard icon={<Gauge className="w-6 h-6 text-blue-500" />} title="Pressure" value={`${useCelsius ? current.pressure_mb : current.pressure_in} ${useCelsius ? "mb" : "in"}`} />
        <WeatherCard icon={<Eye className="w-6 h-6 text-blue-500" />} title="Visibility" value={`${useCelsius ? current.vis_km : current.vis_miles} ${useCelsius ? "km" : "mi"}`} />
        <WeatherCard icon={<Sun className="w-6 h-6 text-yellow-500" />} title="UV Index" value={current.uv} />
      </div>
    </div>
  );
}

function WeatherCard({ icon, title, value }: { icon: tSX.Element; title: string; value: string | number }) {
  return (
    <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
      {icon}
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="font-semibold">{value}</p>
      </div>
    </div>
  );
}