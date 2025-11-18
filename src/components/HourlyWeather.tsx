import {
  AlertCircle,
  Clock,
  CloudOff,
  CloudRain,
  Droplets,
  Wind,
} from "lucide-react";

// Type definitions based on the provided data structure
interface WeatherCondition {
  text: string;
  icon: string;
  code: number;
}

interface HourlyWeatherData {
  time_epoch: number;
  time: string;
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
  snow_cm: number;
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
  will_it_rain: number;
  chance_of_rain: number;
  will_it_snow: number;
  chance_of_snow: number;
  vis_km: number;
  vis_miles: number;
  gust_mph: number;
  gust_kph: number;
  uv: number;
  short_rad: number;
  diff_rad: number;
  dni: number;
  gti: number;
}

interface ForecastDay {
  date: string;
  date_epoch: number;
  day: {
    maxtemp_c: number;
    maxtemp_f: number;
    mintemp_c: number;
    mintemp_f: number;
    avgtemp_c: number;
    avgtemp_f: number;
    maxwind_mph: number;
    maxwind_kph: number;
    totalprecip_mm: number;
    totalprecip_in: number;
    totalsnow_cm: number;
    avgvis_km: number;
    avgvis_miles: number;
    avghumidity: number;
    daily_will_it_rain: number;
    daily_chance_of_rain: number;
    daily_will_it_snow: number;
    daily_chance_of_snow: number;
    condition: WeatherCondition;
    uv: number;
  };
  astro: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: number;
    is_moon_up: number;
    is_sun_up: number;
  };
  hour: HourlyWeatherData[];
}

export interface WeatherResponse {
  location: {
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
    tz_id: string;
    localtime_epoch: number;
    localtime: string;
  };
  current: {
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
    short_rad: number;
    diff_rad: number;
    dni: number;
    gti: number;
  };
  forecast: {
    forecastday: ForecastDay[];
  };
}

export default function HourlyWeather({
  weatherData,
  loading,
  error,
}: {
  weatherData: WeatherResponse | null;
  loading: boolean;
  error: string | null;
}) {
  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });
  };

  // Get current hour to highlight in the forecast
  const getCurrentHour = () => {
    return new Date().getHours();
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="animate-pulse flex space-x-4">
          <div className="flex-1 space-y-4 py-1">
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
        <AlertCircle className="w-8 h-8 mx-auto mb-2 text-red-500" />
        <p className="text-red-700 font-medium">Error: {error}</p>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
        <CloudOff className="w-8 h-8 mx-auto mb-2 text-gray-400" />
        <p className="text-gray-600 font-medium">No weather data available</p>
      </div>
    );
  }

  const hourlyData = weatherData?.forecast?.forecastday[0]?.hour || [];
  const currentHour = getCurrentHour();

  return (
    <div className="bg-white  shadow-lg p-6">
      <div className="flex items-center mb-6">
        <Clock className="w-6 h-6 text-blue-500 mr-2" />
        <h2 className="text-xl font-bold text-gray-800">
          Hourly Forecast for {weatherData.location.name}
        </h2>
      </div>

      <div className="overflow-x-auto">
        <div className="flex space-x-4 pb-4 min-w-max">
          {hourlyData.map((hour, index) => {
            const hourDate = new Date(hour.time);
            const isCurrentHour = hourDate.getHours() === currentHour;

            return (
              <div
                key={hour.time_epoch}
                className={`flex flex-col items-center p-3 rounded-xl transition-all ${
                  isCurrentHour
                    ? "bg-blue-50 border-2 border-blue-200 shadow-sm"
                    : "bg-gray-50 border border-gray-200"
                }`}
              >
                <div
                  className={`font-semibold text-sm ${
                    isCurrentHour ? "text-blue-600" : "text-gray-700"
                  }`}
                >
                  {index === 0 ? "Now" : formatTime(hour.time)}
                </div>

                <div className="my-3">
                  <img
                    src={`https:${hour.condition.icon}`}
                    alt={hour.condition.text}
                    className="w-8 h-8"
                  />
                </div>

                <div className="text-sm font-bold text-gray-800 mb-2 ">
                  {Math.round(hour.temp_c)}°C
                </div>

                <div className="flex items-center text-xs text-blue-600 mb-2">
                  <CloudRain className="w-4 h-4 mr-1" />
                  {hour.chance_of_rain > 0 ? `${hour.chance_of_rain}%` : "0%"}
                </div>

                <div className="space-y-1 text-xs text-gray-600">
                  <div className="flex items-center">
                    <Wind className="w-3 h-3 mr-1" />
                    {hour.wind_kph} km/h
                  </div>
                  <div className="flex items-center">
                    <Droplets className="w-3 h-3 mr-1" />
                    {hour.humidity}%
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
