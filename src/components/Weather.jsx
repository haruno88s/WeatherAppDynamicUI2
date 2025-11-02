import React, { useEffect, useState } from "react";
import "./Weather.css";
import CloudIcon from "./CloudIcon";
import Forecastbar from "./Forecastbar";
import { motion, useAnimation } from "framer-motion";

export let setDay;
export let setNight;

const Weather = () => {

  const [forecastData, setForecastData] = useState(null);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("delhi"); // default city
  const [selectedIcon, setSelectedIcon] = useState(null);

    const bgControls = useAnimation();
    setDay = () => {
    bgControls.start({
      background: "#29B2DD",
      transition: { duration: 1, ease: "easeInOut" }
    });
  };

  setNight = () => {
    bgControls.start({
      background: "#1875E6",
      transition: { duration: 1, ease: "easeInOut" }
    });
  };


  const search = async (cityName) => {
    try {
      setError(null);

      const url = `https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=4e887181310594dfcf4d97bdcb4d5bde&units=metric`;
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== "200") throw new Error(data.message || "API error");
      setForecastData(data);
      // console.log(data)
    } catch (err) {
      console.error("Fetch error:", err);
      setForecastData(null);
      setError(err.message || "Failed to load forecast");
    }
  };

  useEffect(() => {
    search(city); // fetch default on load
  }, []);

  const handleCardSelect = (icon) => {
    setSelectedIcon(icon); // 👈 update icon when user clicks a card
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      search(city);
    }
  };

  useEffect(() => {
  if (forecastData?.list?.length) {
    // pick the first forecast icon initially
    const firstIcon = forecastData.list[0].weather[0].icon;
    setSelectedIcon(firstIcon);
  }
}, [forecastData]);

  return (
    <motion.div className="mainBgBlue" animate = {bgControls}>
      {/* 🔍 Search bar */}
      <div className="searchContainer">
        <input
          type="text"
          className="searchCity"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={() => search(city)} className="searchButton">
          Search
        </button>
      </div>

      <div className="mainIcons">
        <div className="cloud">
          <CloudIcon icon={selectedIcon}/>
        </div>
      </div>

      {error && <div className="error">{error}</div>}
      {forecastData && <Forecastbar data={forecastData} onSelect={handleCardSelect} />}
    </motion.div>
  );
};

export default Weather;