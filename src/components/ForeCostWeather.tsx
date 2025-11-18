import React, { useEffect, useState } from "react";
import {
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudSnow,
  CloudDrizzle,
  CloudLightning,
  Eye,
  Wind,
  Thermometer,
  Droplets,
  Gauge,
  Clock,
  MapPin,
  CloudOff,
  AlertCircle,
  CloudOffIcon,
} from "lucide-react";
import { forecastWeather } from "../api/getweather";

// Types for the weather data
interface WeatherCondition {
  text: string;
  icon: string;
  code: number;
}

interface DayForecast {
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
  avgvis_km: number;
  avgvis_miles: number;
  avghumidity: number;
  daily_will_it_rain: number;
  daily_chance_of_rain: number;
  daily_will_it_snow: number;
  daily_chance_of_snow: number;
  condition: WeatherCondition;
  uv: number;
}

interface Astro {
  sunrise: string;
  sunset: string;
  moonrise: string;
  moonset: string;
  moon_phase: string;
  moon_illumination: number;
}

interface HourForecast {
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
}

interface ForecastDay {
  date: string;
  date_epoch: number;
  day: DayForecast;
  astro: Astro;
  hour: HourForecast[];
}

interface WeatherResponse {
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
    temp_c: number;
    temp_f: number;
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
    vis_km: number;
    vis_miles: number;
    uv: number;
    gust_mph: number;
    gust_kph: number;
  };
  forecast: {
    forecastday: ForecastDay[];
  };
}



export default function ForecastWeather({
  weatherData,
  loading,
  error,
}: {
  weatherData: WeatherResponse;
  loading: boolean;
  errror: string;
}) {
  const [selectedDay, setSelectedDay] = useState<number>(0);

  // Helper functions
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  };

  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      hour12: true,
    });
  };

  const getWeatherIcon = (condition: any, isDay: number) => {
    const code = condition.code;
    if (code === 1000) {
      return isDay ? (
        <Sun className="w-8 h-8 text-yellow-500" />
      ) : (
        <Moon className="w-8 h-8 text-blue-300" />
      );
    }
    if (code >= 1003 && code <= 1009) {
      return <Cloud className="w-8 h-8 text-gray-500" />;
    }
    if (code >= 1063 && code <= 1276) {
      return <CloudRain className="w-8 h-8 text-blue-500" />;
    }
    return <Cloud className="w-8 h-8 text-gray-500" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8 bg-white rounded-2xl shadow-lg">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-red-700 text-center shadow-lg">
        <AlertCircle className="w-8 h-8 mx-auto mb-2" />
        <p className="font-medium">{error}</p>
      </div>
    );
  }

  if (!weatherData) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-gray-500 text-center shadow-lg">
        <CloudOffIcon className="w-8 h-8 mx-auto mb-2" />
        <p className="font-medium">No weather data available</p>
      </div>
    );
  }

  const { forecast, location: locationInfo } = weatherData;
  const selectedForecast = forecast?.forecastday[selectedDay];

  return (
    <div className="bg-white shadow-lg p-6">
      {/* Location Header */}
      <div className="mb-6">
        <div className="flex items-center mb-2">
          <MapPin className="w-5 h-5 text-blue-500 mr-2" />
          <h2 className="text-2xl font-bold text-gray-800">
            {locationInfo.name}, {locationInfo.country}
          </h2>
        </div>
        <p className="text-gray-600 text-lg">
          {formatDate(selectedForecast.date)}
        </p>
      </div>

      {/* Day Selection */}
      <div className="flex space-x-3 mb-6 overflow-x-auto pb-2">
        {forecast.forecastday.map((day, index) => (
          <button
            key={day.date_epoch}
            onClick={() => setSelectedDay(index)}
            className={`flex flex-col items-center p-3 rounded-xl border transition-all flex-shrink-0 min-w-4 ${
              selectedDay === index
                ? "bg-blue-50 border-blue-500 text-blue-700 shadow-sm"
                : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
            }`}
          >
            <div className="font-semibold text-sm">
              {formatDate(day.date).split(",")[0]}
            </div>
            <div className="text-xs mt-1 font-medium">
              {day.day.maxtemp_c}° / {day.day.mintemp_c}°
            </div>
          </button>
        ))}
      </div>

      {/* Current Day Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-blue-50 rounded-xl p-2 border border-blue-100">
          <div className="flex items-center space-x-2 mb-2">
            <Thermometer className="w-5 h-5 text-blue-600" />
            <span className="text-xs font-semibold text-blue-700">
              High / Low
            </span>
          </div>
          <p className="text-sm font-bold text-blue-900">
            {selectedForecast.day.maxtemp_c}° / {selectedForecast.day.mintemp_c}
            °
          </p>
        </div>

        <div className="bg-green-50 rounded-xl p-2 border border-green-100">
          <div className="flex items-center space-x-2 mb-2">
            <Droplets className="w-5 h-5 text-green-600" />
            <span className="text-xs font-semibold text-green-700">
              Humidity
            </span>
          </div>
          <p className="text-sm font-bold text-green-900">
            {selectedForecast.day.avghumidity}%
          </p>
        </div>

        <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
          <div className="flex items-center space-x-2 mb-2">
            <Wind className="w-5 h-5 text-purple-600" />
            <span className="text-xs font-semibold text-purple-700">Wind</span>
          </div>
          <p className="text-sm font-bold text-purple-900">
            {selectedForecast.day.maxwind_kph} km/h
          </p>
        </div>

        <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
          <div className="flex items-center space-x-2 mb-2">
            <Eye className="w-5 h-5 text-orange-600" />
            <span className="text-xs font-semibold text-orange-700">
              Visibility
            </span>
          </div>
          <p className="text-ms font-bold text-orange-900">
            {selectedForecast.day.avgvis_km} km
          </p>
        </div>
      </div>

      {/* Hourly Forecast */}
      <div className="mb-6">
        <div className="flex items-center mb-4">
          <Clock className="w-5 h-5 text-gray-600 mr-2" />
          <h3 className="text-sm font-semibold text-gray-800">
            24-Hour Forecast
          </h3>
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {selectedForecast.hour.map((hour) => (
            <div
              key={hour.time_epoch}
              className="flex flex-col items-center p-4 bg-gray-50 rounded-xl min-w-[80px] border border-gray-200"
            >
              <div className="text-xs font-semibold text-gray-600">
                {formatTime(hour.time)}
              </div>
              <div className="my-2">
                {getWeatherIcon(hour.condition, hour.is_day)}
              </div>
              <div className="text-sm font-bold text-gray-800">
                {Math.round(hour.temp_c)}°
              </div>
              <div className="text-xs text-gray-500 mt-1 flex items-center">
                <CloudRain className="w-3 h-3 mr-1" />
                {hour.chance_of_rain}%
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sunrise & Sunset */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <Sun className="w-5 h-5 mr-2" />
          Sun & Moon
        </h3>
        <div className="grid grid-cols-2 gap-6">
          <div className="text-center bg-white/20 rounded-lg p-4">
            <Sun className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">Sunrise</p>
            <p className="text-xl font-bold mt-1">
              {selectedForecast.astro.sunrise}
            </p>
          </div>
          <div className="text-center bg-white/20 rounded-lg p-4">
            <Moon className="w-8 h-8 mx-auto mb-2" />
            <p className="text-sm font-medium">Sunset</p>
            <p className="text-xl font-bold mt-1">
              {selectedForecast.astro.sunset}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
