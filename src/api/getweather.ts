const API_KEY = "27320580e96141888fa142935251711";

const Base_URL = "http://api.weatherapi.com/v1/";

// https://api.weatherapi.com/v1/forecast.json?key=27320580e96141888fa142935251711&q=lahore&days=7

type ILoc = {
  lat: number;
  lon: number;
};

// searchCity
export const searchCity = async ({ city }: { city: string }) => {
  const res = await fetch(`${Base_URL}search.json?key=${API_KEY}&q=${city}`);
  return res.json();
};

// currtentWeather
export const currtentWeather = async ({
  location,
  city,
}: {
  location?: ILoc; // <-- make optional
  city?: string;
}) => {
  if (!city && location) {
    const res = await fetch(
      `${Base_URL}current.json?key=${API_KEY}&q=${location.lat},${location.lon}`
    );
    return res.json();
  }

  if (city) {
    const res = await fetch(`${Base_URL}current.json?key=${API_KEY}&q=${city}`);
    return res.json();
  }

  throw new Error("City or location must be provided");
};

// hourlyWeather
export const hourlyWeather = async ({
  location,
  city,
}: {
  location?: ILoc; // <-- make optional
  city?: string;
}) => {
  if (!city && location) {
    const res = await fetch(
      `${Base_URL}forecast.json?key=${API_KEY}&q=${location.lat},${location.lon}&hours`
    );

    return res.json();
  }

  if (city) {
    const res = await fetch(
      `${Base_URL}forecast.json?key=${API_KEY}&q=${city}&hours`
    );
    return res.json();
  }

  throw new Error("City or location must be provided");
};

// forecastWeather7day
export const forecastWeather = async ({
  location,
  city,
}: {
  location?: ILoc; // <-- make optional
  city?: string;
}) => {
  if (!city && location) {
    const res = await fetch(
      `${Base_URL}forecast.json?key=${API_KEY}&q=${location?.lat},${location?.lon}&days=5`
    );
    return res.json();
  }

  if (city) {
    const res = await fetch(
      `${Base_URL}forecast.json?key=${API_KEY}&q=${city}&days=5`
    );
    return res.json();
  }

  throw new Error("City or location must be provided");
};
