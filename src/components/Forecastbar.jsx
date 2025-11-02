import React, { useState, useEffect, useRef, useMemo } from "react";
import "./Forecastbar.css";

const Forecastbar = ({ data, onSelect }) => {
  const items = useMemo(() => (data?.list || []).slice(0, 6), [data]);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = items[selectedIndex] ?? items[0];
  const barRef = useRef(null);

  // Always start scrolled to the first card
const handleClick = (index) => {
  setSelectedIndex(index);
  if (onSelect) {
    onSelect(items[index].weather[0].icon);
  }
};

  // 👇 whenever selected changes, call onSelect with its icon code
  useEffect(() => {
    if (selected?.weather?.[0]?.icon && onSelect) {
      onSelect(selected.weather[0].icon);
    }
  }, [selected, onSelect]);

  if (!items?.length) return null;

  return (
    <div className="infodiv">
      <div className="currinfo">
        <p className="temp1">{Math.round(selected.main.temp)} °C</p>
        <p className="description">{selected.weather[0].description}</p>
        <div className="extrainfo">
          <div className="twoinfo">
            <p className="abovetext">Feels like</p>
            <p className="belowtext">
              {Math.round(selected.main.feels_like)} °C
            </p>
          </div>
          <div className="twoinfo">
            <p className="abovetext">Humidity</p>
            <p className="belowtext">{selected.main.humidity}%</p>
          </div>
        </div>
      </div>

      <div className="mainbar" ref={barRef}>
        {items.map((item, index) => {
          const date = new Date(item.dt_txt);
          const day = date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
          });
          const time = date.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          });

          return (
            <div
              key={item.dt}
              className={`cards ${index === selectedIndex ? "active" : ""}`}
              onClick={() => handleClick(index)}
            >
              <p className="date">{day}</p>
              <p className="temp2">{Math.round(item.main.temp)} °C</p>
              <p className="time">{time}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecastbar;
