import * as React from "react"
import { useEffect } from "react";
import { keyframes, motion, useAnimation } from "framer-motion";
import { use } from "react";
import "./Forecastbar.css";
import { setDay, setNight } from "./Weather";

const CloudIcon = ({icon}) => {
  // console.log(icon);
    useEffect(() => {
    if (!icon) return;

    // main function to handle animation logic
    handleAnimation(icon);
  }, [icon]);

  const dayRef = React.useRef(0);

  if(icon){
    // console.log({icon})
  }

  const weatherStates = React.useRef({
    day: 0,
    moon: 0,
    sun: 0,
    clouds: 0,
    rain: 0,
    thunderstorm: 0,
  });

  // console.log(weatherStates)

  // Animation controllers
  const sunControls = useAnimation();
  const cloudControls = useAnimation();
  const cloudHover = useAnimation();
  const moonControls = useAnimation();
  const rainControls = useAnimation();
  const thunderstormControls = useAnimation();
  const snowControls = useAnimation();


    // 🌞 Sun animations
  const fullSun = () =>{
    sunControls.start({r:70, x:-70, y:-70,opacity:1, transition: { duration: 1 }});}
  const partialSun = () =>
    sunControls.start({ r: 45, x: 5, y: -100, opacity: 1, transition: { duration: 1 } });
  const removeSun = () =>
    sunControls.start({ r:10, x:-60, y:-60, opacity:0,  transition: { duration: 1 } });

  // 🌙 Moon animations
  const fullMoon = () =>
    moonControls.start({ r:70, x:-70, y:-70,opacity:1, transition: { duration: 1} });
  const partialMoon = () =>
    moonControls.start({ r: 45, x: 5, y: -100, opacity: 1, transition: { duration: 1 } });
  const removeMoon = () =>
    moonControls.start({ r:10, x:-60, y:-60, opacity:0, transition: { duration: 1 } });

  // ☁️ Clouds
  const fullClouds = () =>
    cloudControls.start({ x: -20, scale: 0.65, opacity: 1, transition: { duration: 1 } });
  const partialClouds = () =>
    cloudControls.start({ x: -20, y:-50, scale:0.55, opacity: 1, transition: { duration: 1 } });
  const removeClouds = () =>
    cloudControls.start({ x: -80, y:-50, opacity: 0, transition: { duration: 1 } });

  // 🌧️ Rain
  const putRain = () =>
    rainControls.start({x:-20, opacity: 1, scale: [0.85,0.85], transition: { duration: 1 } });
  const removeRain = () =>
    rainControls.start({ opacity: 0, transition: { duration: 1 } });

  // ⛈️ Thunderstorm
  const putThunderstorm = () =>
    thunderstormControls.start({ opacity: 1, transition: { duration: 1 } });
  const removeThunderstorm = () =>
    thunderstormControls.start({ opacity: 0, transition: { duration: 1 } });

  const putSnow = () =>
    snowControls.start({opacity: 1, transition: { duration: 1 }}) 

  // ☀️/🌙 Day-Night background

  // 🔄 Main handler
  const handleAnimation = (icon) => {
    const ws = weatherStates.current;

    switch (icon) {
      
      case "01d": // clear day  

        if (ws.day === 0) {
          setDay();
          ws.day = 1;
        }
        if (ws.sun === 0 || ws.sun === 0.5) {
          ws.sun = 1;
          fullSun();
        }
        if (ws.moon === 1 || ws.moon === 0.5) {
          removeMoon();
          ws.moon = 0;
        }
        if (ws.clouds === 1 || ws.clouds === 0.5) {
          removeClouds();
          ws.clouds = 0;
        }
        if (ws.rain === 1) {
          removeRain();
          ws.rain = 0;
        }
        if (ws.thunderstorm === 1) {
          removeThunderstorm();
          ws.thunderstorm = 0;
        }
        fullMoon();
        break;

      case "01n": // clear night
        setNight();
        if (ws.day === 1) {
          setNight();
          ws.day = 0;
        }
        if (ws.sun === 1 || ws.sun === 0.5) {
          ws.sun = 0;
          removeSun();
        }
        if (ws.moon === 0 || ws.moon === 0.5) {
          fullMoon();
          ws.moon = 1;
        }
        if (ws.clouds === 1 || ws.clouds === 0.5) {
          removeClouds();
          ws.clouds = 0;
        }
        if (ws.rain === 1) {
          removeRain();
          ws.rain = 0;
        }
        if (ws.thunderstorm === 1) {
          removeThunderstorm();
          ws.thunderstorm = 0;
        }
        
        break;

      case "02n": // few clouds night
        if (ws.day === 1) {
          setNight();
          ws.day = 0;
        }
        if (ws.sun === 1 || ws.sun === 0.5) {
          ws.sun = 0;
          removeSun();
        }
        if (ws.moon === 0 || ws.moon === 1) {
          partialMoon();
          ws.moon = 0.5;
        }
        if (ws.clouds === 1 || ws.clouds === 0) {
          partialClouds();
          ws.clouds = 0.5;
        }
        if (ws.rain === 1) {
          removeRain();
          ws.rain = 0;
        }
        if (ws.thunderstorm === 1) {
          removeThunderstorm();
          ws.thunderstorm = 0;
        }
        break;

      case "02d": // partial clouds day
        if (ws.day === 0) {
          setDay();
          ws.day = 1;
        }
        if (ws.sun === 0 || ws.sun === 1) {
          ws.sun = 0.5;
          partialSun();
        }
        if (ws.moon === 1 || ws.moon === 0.5) {
          removeMoon();
          ws.moon = 0;
        }
        if (ws.clouds === 1 || ws.clouds === 0) {
          partialClouds();
          ws.clouds = 0.5;
        }
        if (ws.rain === 1) {
          removeRain();
          ws.rain = 0;
        }
        if (ws.thunderstorm === 1) {
          removeThunderstorm();
          ws.thunderstorm = 0;
        }
        break;

      case "03d":
      case "04d": // full clouds day
        if (ws.day === 0) {
          setDay();
          ws.day = 1;
        }
        if (ws.sun === 1 || ws.sun === 0.5) {
          ws.sun = 0;
          removeSun();
        }
        if (ws.moon === 1 || ws.moon === 0.5) {
          ws.moon = 0;
          removeMoon();
        }
        if (ws.clouds === 0.5 || ws.clouds === 0) {
          fullClouds();
          ws.clouds = 1;
        }
        if (ws.rain === 1) {
          removeRain();
          ws.rain = 0;
        }
        if (ws.thunderstorm === 1) {
          removeThunderstorm();
          ws.thunderstorm = 0;
        }
        break;

      case "03n":
      case "04n": // full clouds night
        if (ws.day === 1) {
          setNight();
          ws.day = 0;
        }
        if (ws.sun === 1 || ws.sun === 0.5) {
          ws.sun = 0;
          removeSun();
        }
        if (ws.moon === 0 || ws.moon === 0.5) {
          ws.moon = 1;
          removeMoon();
        }
        if (ws.clouds === 0.5 || ws.clouds === 0) {
          fullClouds();
          ws.clouds = 1;
        }
        if (ws.rain === 1) {
          removeRain();
          ws.rain = 0;
        }
        if (ws.thunderstorm === 1) {
          removeThunderstorm();
          ws.thunderstorm = 0;
        }
        break;

      case "09d":
      case "10d": // rain day
        if (ws.day === 0) {
          setDay();
          ws.day = 1;
        }
        if (ws.sun === 1 || ws.sun === 0.5) {
          ws.sun = 0;
          removeSun();
        }
        if (ws.moon === 1 || ws.moon === 0.5) {
          ws.moon = 0;
          removeMoon();
        }
        if (ws.clouds === 1 || ws.clouds === 0) {
          partialClouds();
          ws.clouds = 0.5;
        }
        if (ws.rain === 0) {
          putRain();
          ws.rain = 1;
        }
        if (ws.thunderstorm === 1) {
          removeThunderstorm();
          ws.thunderstorm = 0;
        }
        break;

      case "09n":
      case "10n": // rain night
        if (ws.day === 1) {
          setNight();
          ws.day = 0;
        }
        if (ws.sun === 1 || ws.sun === 0.5) {
          ws.sun = 0;
          removeSun();
        }
        if (ws.moon === 1 || ws.moon === 0.5) {
          ws.moon = 0;
          removeMoon();
        }
        if (ws.clouds === 1 || ws.clouds === 0) {
          partialClouds();
          ws.clouds = 0.5;
        }
        if (ws.rain === 0) {
          putRain();
          ws.rain = 1;
        }
        if (ws.thunderstorm === 1) {
          removeThunderstorm();
          ws.thunderstorm = 0;
        }
        break;

      case "11n": // thunderstorm night
        if (ws.day === 1) {
          setNight();
          ws.day = 0;
        }
        if (ws.sun === 1 || ws.sun === 0.5) {
          ws.sun = 0;
          removeSun();
        }
        if (ws.moon === 1 || ws.moon === 0.5) {
          ws.moon = 0;
          removeMoon();
        }
        if (ws.clouds === 1 || ws.clouds === 0) {
          partialClouds();
          ws.clouds = 0.5;
        }
        if (ws.rain === 0) {
          putRain();
          ws.rain = 1;
        }
        if (ws.thunderstorm === 0) {
          putThunderstorm();
          ws.thunderstorm =  1;
        }
        break;
      
      default:
        console.log("Default animation");
    }
  };


  return(
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox= "0 0 372 218"
    width={372}
    height={218}
    fill="none"
    preserveAspectRatio="xMidYMid meet"
    style={{ width: '100%', height: '100%' }}
  >
    <g filter="url(#a)">
      <motion.path
        fill="#E1DFDF"
        d="M220.76 14c54.849 0 99.778 42.464 103.711 96.31 33.831 4.598 59.904 33.599 59.904 68.692 0 38.289-31.039 69.329-69.328 69.329-.929 0-1.854-.019-2.774-.056v.056H82.103v-.015C42.156 247.578 10 214.966 10 174.843c0-40.587 32.902-73.489 73.488-73.489 12.117 0 23.548 2.933 33.623 8.126C121.442 56.028 166.192 14 220.76 14Z"
        animate = {cloudControls}
        initial={{ opacity: 0, x:-30, y: -40, scale:0.75}}  
      />
    </g>
    <motion.g animate = {moonControls} initial={{ opacity: 0, x:-50, y:-50, r:20, scale:0.5 }}   >
    <g filter="url(#b)">
      <circle cx={262.464} cy={170.686} r={136.228} fill="#F5F5F4" />
    </g>
    <path
      fill="#B4B0A6"
      d="M287.718 276.583c8.6-2.63 16.387-2.096 17.391 1.19 1.005 3.287-5.152 8.082-13.752 10.711-8.6 2.629-16.386 2.097-17.391-1.189-1.005-3.287 5.152-8.083 13.752-10.712Zm-136.895-74.72c8.841-5.963 25.407 3.138 37.001 20.328 11.595 17.19 13.828 35.959 4.988 41.922-8.841 5.963-25.407-3.139-37.001-20.328-11.595-17.19-13.828-35.959-4.988-41.922Zm137.385-30.105c13.625.001 24.671 11.046 24.671 24.671 0 13.626-11.046 24.672-24.671 24.672-13.626 0-24.672-11.046-24.672-24.672 0-13.625 11.047-24.671 24.672-24.671Zm-41.835-42.906c9.479 0 17.163 7.684 17.163 17.162 0 9.479-7.684 17.163-17.163 17.163-9.478 0-17.162-7.684-17.162-17.163 0-9.478 7.684-17.162 17.162-17.162Zm-92.096-15.796c7.018-11.679 18.881-17.437 26.498-12.86 7.617 4.577 8.103 17.755 1.085 29.434-7.017 11.679-18.881 17.437-26.498 12.861-7.617-4.577-8.102-17.755-1.085-29.435ZM333.26 79.509c13.625 0 24.671 11.046 24.671 24.671 0 13.626-11.046 24.672-24.671 24.672-13.626 0-24.672-11.046-24.672-24.672 0-13.625 11.046-24.67 24.672-24.67Zm-58.997-36.47c7.109 0 12.872 5.763 12.872 12.872s-5.763 12.872-12.872 12.872-12.872-5.763-12.872-12.872c0-7.11 5.763-12.872 12.872-12.872Z"
    />
    </motion.g>
    <motion.g animate = {rainControls} initial={{ opacity: 0 }} >
      <motion.path
        fill="url(#d)"
        d="M137.369 217.186s22.842 26.62 16.195 43.212c-6.535 16.312-25.854 16.312-32.389 0-6.647-16.592 16.194-43.212 16.194-43.212Z"
        scale = {0.8} 
        animate = {{y: [-130, -10], scale:[0.5,0.5] }}
        transition={{
          times:[0,1],
          duration:0.5,
          repeat: Infinity,
          delay: 1.2
        }}
        
      />
      <motion.path
        fill="url(#e)"
        d="M172.184 272.632s22.842 26.62 16.195 43.211c-6.535 16.313-25.854 16.313-32.389 0-6.647-16.591 16.194-43.211 16.194-43.211Z"
        scale = {0.8} 
        animate = {{y: [-170, -60], scale:[0.5,0.5] }}
        transition={{
          times:[0,1],
          duration:0.6,
          repeat: Infinity,
          delay:0.3,
        }}      
      />
      <motion.path
        fill="url(#f)"
        d="M228.92 245.554s22.841 26.62 16.194 43.211c-6.535 16.313-25.854 16.313-32.389 0-6.647-16.591 16.195-43.211 16.195-43.211Z"
        animate = {{y: [-100, 60], scale:[0.5,0.5] }}
        transition={{
          times:[0,1],
          duration:0.5,
          repeat: Infinity,
          delay:1.6
        }}        
      />
      <motion.path
        fill="url(#g)"
        d="M285.655 299.71s22.842 26.62 16.195 43.212c-6.536 16.312-25.854 16.312-32.39 0-6.647-16.592 16.195-43.212 16.195-43.212Z"
        animate = {{y: [-220, -90], scale:[0.5,0.5] }}
        transition={{
          times:[0,1],
          duration:0.5,
          repeat: Infinity,
          delay: 1.1
        }}           
      />
      <motion.path
        fill="url(#h)"
        d="M190.237 188.818s22.841 26.62 16.194 43.212c-6.535 16.313-25.854 16.313-32.389 0-6.647-16.592 16.195-43.212 16.195-43.212Z"     
        animate = {{y: [-100, 20], scale:[0.5,0.5] }}
        transition={{
          times:[0,1],
          duration:0.5,
          repeat: Infinity,
          delay: 0.7,
        }}      
      />
      <motion.path
        fill="url(#i)"
        d="M268.892 192.687s22.842 26.62 16.195 43.211c-6.535 16.313-25.854 16.313-32.389 0-6.647-16.591 16.194-43.211 16.194-43.211Z"
        animate = {{y: [-100, 15], scale:[0.5,0.5] }}   
        transition={{
          times:[0,1],
          duration:0.5,
          repeat: Infinity,
          delay: 0.44,
        }}  
      />
      {/* <motion.path
        fill="url(#j)"
        d="M320.469 223.633s22.842 26.62 16.195 43.212c-6.535 16.312-25.854 16.312-32.389 0-6.647-16.592 16.194-43.212 16.194-43.212Z"
        animate = {{y: [-100, 60], scale:[0.5,0.5] }}   
        transition={{
          times:[0,1],
          duration:0.5,
          repeat: Infinity,
          delay: 0.44,
        }}      
      />
      <path
        fill="url(#k)"
        d="M214.736 326.789s22.842 26.619 16.195 43.211c-6.535 16.313-25.854 16.313-32.39 0-6.646-16.592 16.195-43.211 16.195-43.211Z"
        animate = {{y: [-200, -100], scale:[0.6,0.6] }}
        transition={{
          times:[0,1],
          duration:0.5,
          repeat: Infinity,
        }}    */}
    </motion.g>
    <motion.g animate = {thunderstormControls} initial={{ opacity: 0, y:-100, scale: 0.5, x: -40 }} >
      <motion.g  animate = {{x: [50, -40], y: [-50, 80], scale:[0.7,0.7] }}
        transition={{
          times:[0,1],
          duration:1.5,
          repeat: Infinity,
        }}>
      {/* <path
        fill="url(#l)"
        d="M123.185 297.131s22.842 26.62 16.195 43.212c-6.535 16.313-25.854 16.313-32.389 0-6.647-16.592 16.194-43.212 16.194-43.212Z"
      /> */}
      <path
        fill="#FBFF00"
        d="M292.311 272.076c1.996-2.294 5.746-.505 5.218 2.49l-10.342 58.653a3 3 0 0 1-3.476 2.433l-35.271-6.219c-2.297-.405-3.273-3.163-1.742-4.923l45.613-52.434Z" 
      />
      <path
        fill="#FBFF00"
        d="M263.213 378.506c-1.996 2.294-5.746.505-5.218-2.49l10.342-58.653a3 3 0 0 1 3.475-2.434l35.271 6.22c2.298.405 3.274 3.163 1.743 4.923l-45.613 52.434ZM198.217 181.813c1.996-2.294 5.746-.505 5.218 2.49l-9.502 53.887a3.001 3.001 0 0 1-3.476 2.434l-32.405-5.714c-2.298-.405-3.274-3.163-1.742-4.924l41.907-48.173Z"
      />
      <path
        fill="#FBFF00"
        d="M171.974 280.147c-1.996 2.294-5.746.505-5.218-2.49l9.502-53.887a3 3 0 0 1 3.475-2.434l32.406 5.714c2.297.405 3.273 3.163 1.742 4.924l-41.907 48.173Z"
      />
      </motion.g>
    </motion.g>
    <motion.g animate = {snowControls} initial={{ opacity: 0, scale:0.55 }}>
      <motion.circle cx={112.421} cy={159.992} r={17.269} fill="url(#m)" 
        animate = {{y: [-60, 65] }}   
        transition={{
          times:[0,1],
          duration:1.5,
          repeat: Infinity,
          delay: 0.44,
        }}/>
      <motion.circle cx={146.959} cy={206.043} r={17.269} fill="url(#n)" 
        animate = {{y: [-120, 35] }}   
        transition={{
          times:[0,1],
          duration:1.4,
          repeat: Infinity,
          delay: 1,
        }}/>
      <motion.circle cx={95.151} cy={256.7} r={17.269} fill="url(#o)" 
        animate = {{y: [-180, 10] }}   
        transition={{
          times:[0,1],
          duration:1.6,
          repeat: Infinity,
          delay: 2.44,
        }}
      />
      <motion.circle cx={240.213} cy={298.146} r={17.269} fill="url(#p)" 
        animate = {{y: [-220, -50] }}   
        transition={{
          times:[0,1],
          duration:1.5,
          repeat: Infinity,
          delay: 0.7,
        }}      
      />
      <motion.circle cx={229.852} cy={171.505} r={17.269} fill="url(#q)" 
        animate = {{y: [-100, 40] }}   
        transition={{
          times:[0,1],
          duration:1.5,
          repeat: Infinity,
          delay: 1.44,
        }}        
      />
      <motion.circle cx={203.373} cy={231.372} r={17.269} fill="url(#r)" 
        animate = {{y: [-150, 40] }}   
        transition={{
          times:[0,1],
          duration:1.5,
          repeat: Infinity,
          delay: 0.6,
        }}         
      />
      <circle cx={340.375} cy={283.18} r={17.269} fill="url(#s)" 
        animate = {{y: [-200, 40] }}   
        transition={{
          times:[0,1],
          duration:1.5,
          repeat: Infinity,
          delay: 0.6,
        }}       
      />
      <circle cx={309.291} cy={153.084} r={17.269} fill="url(#t)" 
        animate = {{y: [-200, 40] }}   
        transition={{
          times:[0,1],
          duration:1.5,
          repeat: Infinity,
          delay: 1.2,
        }} 
      />
      {/* <circle cx={285.113} cy={360.316} r={17.269} fill="url(#u)" />
      <circle cx={126.237} cy={325.777} r={17.269} fill="url(#v)" />
      <circle cx={164.229} cy={280.877} r={17.269} fill="url(#w)" />
      <circle cx={281.659} cy={240.582} r={17.269} fill="url(#x)" /> */}
    </motion.g>
    <g filter="url(#c)">
      <motion.circle cx={262.464} cy={170.686} r={136.228} fill="#FFB300" animate = {sunControls} initial={{ opacity: 0, x:-50, y:-50, r:20 }} />
    </g>
    <g filter="url(#y)">
      <motion.path
        fill="#fff"
        d="M234.708 34.458c54.849 0 99.779 42.463 103.711 96.309 33.831 4.598 59.905 33.6 59.905 68.692 0 38.29-31.04 69.33-69.329 69.33-.928 0-1.853-.02-2.772-.056v.056H96.051v-.015c-39.947-.739-72.103-33.35-72.103-73.474 0-40.586 32.902-73.489 73.488-73.489 12.117 0 23.548 2.933 33.624 8.126 4.331-53.452 49.081-95.48 103.648-95.48Z"
        animate = {cloudControls}
        initial={{ opacity: 0, x:-30, y: -40, scale:0.75}}
      />
    </g>
    <defs>
      <radialGradient
        id="m"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 -23.978 136.399) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="n"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 -29.734 176.693) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="o"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 -80.966 176.118) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="p"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 -29.159 269.372) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="q"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 28.981 200.87) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="r"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 -14.192 217.565) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="s"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 28.406 311.969) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="t"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 77.911 231.38) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="u"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 -37.794 322.906) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="v"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 -99.962 226.199) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="w"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 -58.516 222.745) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <radialGradient
        id="x"
        cx={0}
        cy={0}
        r={1}
        gradientTransform="rotate(90 20.346 261.313) scale(36.4574)"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#F8F8F8" />
        <stop offset={1} stopColor="#89FBFF" />
      </radialGradient>
      <linearGradient
        id="d"
        x1={137.369}
        x2={137.369}
        y1={217.186}
        y2={272.632}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#23C8C0" />
        <stop offset={1} stopColor="#E3F1F2" />
      </linearGradient>
      <linearGradient
        id="e"
        x1={172.184}
        x2={172.184}
        y1={272.632}
        y2={328.078}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#23C8C0" />
        <stop offset={1} stopColor="#E3F1F2" />
      </linearGradient>
      <linearGradient
        id="f"
        x1={228.92}
        x2={228.92}
        y1={245.554}
        y2={301}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#23C8C0" />
        <stop offset={1} stopColor="#E3F1F2" />
      </linearGradient>
      <linearGradient
        id="g"
        x1={285.655}
        x2={285.655}
        y1={299.71}
        y2={355.156}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#23C8C0" />
        <stop offset={1} stopColor="#E3F1F2" />
      </linearGradient>
      <linearGradient
        id="h"
        x1={190.237}
        x2={190.237}
        y1={188.818}
        y2={244.264}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#23C8C0" />
        <stop offset={1} stopColor="#E3F1F2" />
      </linearGradient>
      <linearGradient
        id="i"
        x1={268.892}
        x2={268.892}
        y1={192.687}
        y2={248.133}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#23C8C0" />
        <stop offset={1} stopColor="#E3F1F2" />
      </linearGradient>
      <linearGradient
        id="j"
        x1={320.469}
        x2={320.469}
        y1={223.633}
        y2={279.079}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#23C8C0" />
        <stop offset={1} stopColor="#E3F1F2" />
      </linearGradient>
      <linearGradient
        id="k"
        x1={214.736}
        x2={214.736}
        y1={326.789}
        y2={382.235}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#23C8C0" />
        <stop offset={1} stopColor="#E3F1F2" />
      </linearGradient>
      <linearGradient
        id="l"
        x1={123.185}
        x2={123.185}
        y1={297.131}
        y2={352.577}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#23C8C0" />
        <stop offset={1} stopColor="#E3F1F2" />
      </linearGradient>
      <filter
        id="a"
        width={414.375}
        height={274.331}
        x={-6}
        y={0}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset dx={4} dy={6} />
        <feGaussianBlur stdDeviation={10} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
        <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_82_197" />
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_82_197"
          result="shape"
        />
      </filter>
      <filter
        id="b"
        width={312.457}
        height={312.456}
        x={111.235}
        y={19.457}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset dx={5} dy={5} />
        <feGaussianBlur stdDeviation={10} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
        <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_82_197" />
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_82_197"
          result="shape"
        />
      </filter>
      <filter
        id="c"
        width={312.457}
        height={312.456}
        x={111.235}
        y={19.457}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset dx={5} dy={5} />
        <feGaussianBlur stdDeviation={10} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
        <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_82_197" />
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_82_197"
          result="shape"
        />
      </filter>
      <filter
        id="y"
        width={414.376}
        height={274.331}
        x={7.948}
        y={20.457}
        colorInterpolationFilters="sRGB"
        filterUnits="userSpaceOnUse"
      >
        <feFlood floodOpacity={0} result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          result="hardAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
        />
        <feOffset dx={4} dy={6} />
        <feGaussianBlur stdDeviation={10} />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
        <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_82_197" />
        <feBlend
          in="SourceGraphic"
          in2="effect1_dropShadow_82_197"
          result="shape"
        />
      </filter>
    </defs>
  </svg>//   <svg
  //   xmlns="http://www.w3.org/2000/svg"
  //   viewBox= "0 0 372 218"
  //   width={372}
  //   height={218}
  //   fill="none"
  //   preserveAspectRatio="xMidYMid meet"
  //   style={{ width: '100%', height: '100%' }}
  // >
  //   <g filter="url(#a)">
  //     <path
  //       fill="#E1DFDF"
  //       d="M175 14c39.558 0 71.961 30.625 74.797 69.459C274.196 86.775 293 107.691 293 133c0 27.614-22.386 50-50 50-.67 0-1.337-.015-2-.041V183H75v-.011c-28.81-.533-52-24.052-52-52.989 0-29.271 23.729-53 53-53 8.738 0 16.983 2.115 24.249 5.86C103.372 44.31 135.646 14 175 14Z"
  //     />
  //   </g>
  //   <path stroke="#000" d="M.5 3.5h368v202H.5z" />
  //   <g filter="url(#b)">
  //     <circle cx={182.5} cy={129.5} r={63.5} fill="#F5F5F4" />
  //   </g>
  //   <path
  //     fill="#B4B0A6"
  //     d="M194.272 178.861c4.008-1.225 7.637-.976 8.106.555.469 1.532-2.401 3.768-6.41 4.993-4.008 1.226-7.638.977-8.106-.555-.468-1.531 2.402-3.767 6.41-4.993Zm-63.811-34.828c4.121-2.779 11.843 1.462 17.248 9.475 5.404 8.012 6.445 16.761 2.324 19.541-4.121 2.779-11.843-1.463-17.247-9.476-5.405-8.012-6.445-16.76-2.325-19.54ZM194.501 130c6.351 0 11.5 5.149 11.5 11.5s-5.149 11.5-11.5 11.5c-6.352 0-11.5-5.149-11.5-11.5s5.148-11.5 11.5-11.5Zm-19.5-20a8 8 0 1 1 0 16 8 8 0 0 1 0-16Zm-42.929-7.363c3.271-5.444 8.801-8.128 12.351-5.994 3.551 2.133 3.777 8.275.506 13.719-3.271 5.444-8.801 8.128-12.351 5.995-3.551-2.133-3.777-8.276-.506-13.72ZM215.501 87c6.351 0 11.5 5.149 11.5 11.5s-5.149 11.5-11.5 11.5c-6.352 0-11.5-5.149-11.5-11.5s5.148-11.5 11.5-11.5Zm-27.5-17A6 6 0 1 1 188 82.001 6 6 0 0 1 188 70Z"
  //   />
    
  //   <path stroke="#000" d="M.5 3.5h368v202H.5z" />
  //   <g filter="url(#c)">
  //     <motion.circle cx={283.5} cy={93.5} r={63.5} fill="#FFB300" 
  //     animate = {{x:-30, y:-40, scale:0.6}}/>
  //   </g>
  //   <path stroke="#000" d="M.5 3.5h368v202H.5z" />
  //   <defs>
  //     <filter
  //       id="a"
  //       width={310}
  //       height={209}
  //       x={7}
  //       y={0}
  //       colorInterpolationFilters="sRGB"
  //       filterUnits="userSpaceOnUse"
  //     >
  //       <feFlood floodOpacity={0} result="BackgroundImageFix" />
  //       <feColorMatrix
  //         in="SourceAlpha"
  //         result="hardAlpha"
  //         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
  //       />
  //       <feOffset dx={4} dy={6} />
  //       <feGaussianBlur stdDeviation={10} />
  //       <feComposite in2="hardAlpha" operator="out" />
  //       <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
  //       <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_70_70" />
  //       <feBlend
  //         in="SourceGraphic"
  //         in2="effect1_dropShadow_70_70"
  //         result="shape"
  //       />
  //     </filter>
  //     <filter
  //       id="b"
  //       width={167}
  //       height={167}
  //       x={104}
  //       y={51}
  //       colorInterpolationFilters="sRGB"
  //       filterUnits="userSpaceOnUse"
  //     >
  //       <feFlood floodOpacity={0} result="BackgroundImageFix" />
  //       <feColorMatrix
  //         in="SourceAlpha"
  //         result="hardAlpha"
  //         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
  //       />
  //       <feOffset dx={5} dy={5} />
  //       <feGaussianBlur stdDeviation={10} />
  //       <feComposite in2="hardAlpha" operator="out" />
  //       <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
  //       <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_70_70" />
  //       <feBlend
  //         in="SourceGraphic"
  //         in2="effect1_dropShadow_70_70"
  //         result="shape"
  //       />
  //     </filter>
  //     <filter
  //       id="c"
  //       width={167}
  //       height={167}
  //       x={205}
  //       y={15}
  //       colorInterpolationFilters="sRGB"
  //       filterUnits="userSpaceOnUse"
  //     >
  //       <feFlood floodOpacity={0} result="BackgroundImageFix" />
  //       <feColorMatrix
  //         in="SourceAlpha"
  //         result="hardAlpha"
  //         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
  //       />
  //       <feOffset dx={5} dy={5} />
  //       <feGaussianBlur stdDeviation={10} />
  //       <feComposite in2="hardAlpha" operator="out" />
  //       <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
  //       <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_70_70" />
  //       <feBlend
  //         in="SourceGraphic"
  //         in2="effect1_dropShadow_70_70"
  //         result="shape"
  //       />
  //     </filter>
  //   </defs>
  // </svg>
  // <svg
  //   xmlns="http://www.w3.org/2000/svg"
  //   viewBox= "0 0 400 220"
  //   fill="none"
  //   preserveAspectRatio="xMidYMid meet"
  //   style={{ width: '100%', height: '100%' }}
  // >
  //   <g filter="url(#a)">
  //     <motion.path
  //       fill="#E1DFDF"
  //       d="M168 14c39.558 0 71.961 30.625 74.797 69.459C267.196 86.775 286 107.691 286 133c0 27.614-22.386 50-50 50-.67 0-1.337-.015-2-.041V183H68v-.011c-28.81-.533-52-24.052-52-52.989 0-29.271 23.729-53 53-53 8.738 0 16.983 2.115 24.249 5.86C96.372 44.31 128.646 14 168 14Z"
  //       animate = {cloudControls}
  //     />
  //   </g>
  //   <g filter="url(#b)">
  //     <motion.circle cx={276.5} cy={93.5} r={63.5} fill="#FFB300" animate={sunControls}/>
  //   </g>
  //   <g filter="url(#c)">
  //     <motion.circle cx={177.5} cy={129.5} r={63.5} fill="#F5F5F4" animate = {moonControls}/>
  //   </g>
  //   <motion.path
  //     fill="#B4B0A6"
  //     d="M189.272 178.861c4.008-1.225 7.637-.976 8.106.555.469 1.532-2.401 3.768-6.41 4.993-4.009 1.226-7.638.977-8.106-.555-.468-1.531 2.401-3.767 6.41-4.993Zm-63.811-34.828c4.121-2.779 11.843 1.462 17.247 9.475 5.405 8.012 6.445 16.761 2.325 19.541-4.121 2.779-11.843-1.463-17.247-9.476-5.405-8.012-6.445-16.76-2.325-19.54ZM189.5 130c6.352 0 11.5 5.149 11.5 11.5s-5.148 11.5-11.5 11.5c-6.351 0-11.5-5.149-11.5-11.5s5.149-11.5 11.5-11.5ZM170 110a8 8 0 0 1 8 8 8 8 0 1 1-16 0 8 8 0 0 1 8-8Zm-42.928-7.363c3.271-5.444 8.801-8.128 12.351-5.994 3.551 2.133 3.777 8.275.506 13.719-3.271 5.444-8.801 8.128-12.351 5.995-3.551-2.133-3.777-8.276-.506-13.72ZM210.5 87c6.352 0 11.5 5.149 11.5 11.5s-5.148 11.5-11.5 11.5c-6.351 0-11.5-5.149-11.5-11.5S204.149 87 210.5 87ZM183 70a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"
  //     animate = {moonControls}
  //   />
  //   <g filter="url(#d)">
  //     <motion.path
  //       fill="#fff"
  //       d="M185 30c39.558 0 71.961 30.625 74.797 69.459C284.196 102.775 303 123.691 303 149c0 27.614-22.386 50-50 50-.67 0-1.337-.015-2-.041V199H85v-.011c-28.81-.533-52-24.052-52-52.989 0-29.271 23.729-53 53-53 8.738 0 16.982 2.115 24.249 5.86C113.372 60.31 145.646 30 185 30Z"
  //       animate = {{scale : 1.2, opacity: 0}}
  //       transition={{duration: 1}}
  //     />
  //   </g>
  //   <defs>
  //     <filter
  //       id="a"
  //       width={310}
  //       height={209}
  //       x={0}
  //       y={0}
  //       colorInterpolationFilters="sRGB"
  //       filterUnits="userSpaceOnUse"
  //     >
  //       <feFlood floodOpacity={0} result="BackgroundImageFix" />
  //       <feColorMatrix
  //         in="SourceAlpha"
  //         result="hardAlpha"
  //         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
  //       />
  //       <feOffset dx={4} dy={6} />
  //       <feGaussianBlur stdDeviation={10} />
  //       <feComposite in2="hardAlpha" operator="out" />
  //       <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
  //       <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_62_124" />
  //       <feBlend
  //         in="SourceGraphic"
  //         in2="effect1_dropShadow_62_124"
  //         result="shape"
  //       />
  //     </filter>
  //     <filter
  //       id="b"
  //       width={167}
  //       height={167}
  //       x={198}
  //       y={15}
  //       colorInterpolationFilters="sRGB"
  //       filterUnits="userSpaceOnUse"
  //     >
  //       <feFlood floodOpacity={0} result="BackgroundImageFix" />
  //       <feColorMatrix
  //         in="SourceAlpha"
  //         result="hardAlpha"
  //         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
  //       />
  //       <feOffset dx={5} dy={5} />
  //       <feGaussianBlur stdDeviation={10} />
  //       <feComposite in2="hardAlpha" operator="out" />
  //       <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
  //       <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_62_124" />
  //       <feBlend
  //         in="SourceGraphic"
  //         in2="effect1_dropShadow_62_124"
  //         result="shape"
  //       />
  //     </filter>
  //     <filter
  //       id="c"
  //       width={167}
  //       height={167}
  //       x={99}
  //       y={51}
  //       colorInterpolationFilters="sRGB"
  //       filterUnits="userSpaceOnUse"
  //     >
  //       <feFlood floodOpacity={0} result="BackgroundImageFix" />
  //       <feColorMatrix
  //         in="SourceAlpha"
  //         result="hardAlpha"
  //         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
  //       />
  //       <feOffset dx={5} dy={5} />
  //       <feGaussianBlur stdDeviation={10} />
  //       <feComposite in2="hardAlpha" operator="out" />
  //       <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
  //       <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_62_124" />
  //       <feBlend
  //         in="SourceGraphic"
  //         in2="effect1_dropShadow_62_124"
  //         result="shape"
  //       />
  //     </filter>
  //     <filter
  //       id="d"
  //       width={310}
  //       height={209}
  //       x={18}
  //       y={15}
  //       colorInterpolationFilters="sRGB"
  //       filterUnits="userSpaceOnUse"
  //     >
  //       <feFlood floodOpacity={0} result="BackgroundImageFix" />
  //       <feColorMatrix
  //         in="SourceAlpha"
  //         result="hardAlpha"
  //         values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
  //       />
  //       <feOffset dx={5} dy={5} />
  //       <feGaussianBlur stdDeviation={10} />
  //       <feComposite in2="hardAlpha" operator="out" />
  //       <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
  //       <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_62_124" />
  //       <feBlend
  //         in="SourceGraphic"
  //         in2="effect1_dropShadow_62_124"
  //         result="shape"
  //       />
  //     </filter>
  //   </defs>
  // </svg>
);
}
export default CloudIcon



// i will give you full scenario. 
// weatherStates ={
//   day: 0,
//   moon: 0,
//   sun:0,
//   clouds: 0,
//   rain:0,
//   thunderstorm:0
// }

// switch (icon) {
//       case "01d": // clear day
//         if(day == 0){
//           setday();
//           weatherStates.day = 1;
//         }
//         if(sun == 0 || sun == 0.5){
//           weatherStates.sun = 1;
//           fullSun();
//           removeMoon();
//         }
//         if(moon == 1 || moon == 0.5){
//           removeMoon()
//         }
//         if(clouds == 1 || clouds == 0.5){
//           removeClouds();
//           weatherStates.clouds = 0;
//         }
//         if(rain == 1){
//           removeRain();
//           weatherStates.rain = 0;
//         }
//         if(thunderstorm == 1){
//           removeThunderstorm();
//           weatherStates.thunderstorm = 0;
//         }
//         break;
//       case "01n": // clear night
//         if(day == 1){
//           setnight();
//           weatherStates.day = 0;
//         }
//         if(sun == 1 || sun == 0.5 ){
//           weatherStates.sun = 0;
//           removeSun();
//         }
//         if(moon == 0 || moon == 0.5){
//           fullMoon();
//           weatherStates.moon = 0;
//         }
//         if(clouds == 1 || clouds == 0.5){
//           removeClouds();
//           weatherStates.clouds = 0;
//         }
//         if(rain == 1){
//           removeRain();
//           weatherStates.rain = 0;
//         }
//         if(thunderstorm == 1){
//           removeThunderstorm();
//           weatherStates.thunderstorm = 0;
//         }
//         break;
//       case "02n": //few clouds night
//         if(day == 1){
//           setnight();
//           weatherStates.day = 0;
//         }
//         if(sun == 1 || sun == 0.5 ){
//           weatherStates.sun = 0;
//           removeSun();
//         }
//         if(moon == 0 || moon == 1){
//           partialMoon();
//           weatherStates.moon = 0.5;
//         }
//         if(clouds == 1 || clouds == 0){
//           partialClouds();
//           weatherStates.clouds = 0.5;
//         }
//         if(rain == 1){
//           removeRain();
//           weatherStates.rain = 0;
//         }
//         if(thunderstorm == 1){
//           removeThunderstorm();
//           weatherStates.thunderstorm = 0;
//         }
//         break;
//       case "02d": // partial clouds day
//         if(day == 0){
//           setnight();
//           weatherStates.day = 0;
//         }
//         if(sun == 0 || sun == 1){
//           weatherStates.sun = 0.5;
//           partialSun();
//         }
//         if(moon == 1 || moon == 0.5){
//           removeMoon();
//         }
//         if(clouds == 1 || clouds == 0){
//           partialClouds();
//           weatherStates.clouds = 0.5;
//         }
//         if(rain == 1){
//           removeRain();
//           weatherStates.rain = 0;
//         }
//         if(thunderstorm == 1){
//           removeThunderstorm();
//           weatherStates.thunderstorm = 0;
//         }
//         break;
//       case "03d" || "04d": //full clouds day
//         if(day == 0){
//           setday();
//           weatherStates.day = 1;
//         }
//         if(sun == 0 || sun == 0.5){
//           weatherStates.sun = 0;
//           removeSun();
//         }
//         if(moon == 1 || moon == 0.5){
//           weatherStates.moon = 0;
//           removeMoon();
//         }
//         if(clouds == 0.5 || clouds == 0){
//           fullClouds();
//           weatherStates.clouds = 1;
//         }
//         if(rain == 1){
//           removeRain();
//           weatherStates.rain = 0;
//         }
//         if(thunderstorm == 1){
//           removeThunderstorm();
//           weatherStates.thunderstorm = 0;
//         }
//         break;

//       case "03n" || "04n": //full clouds night
//         if(day == 1){
//           setnight();
//           weatherStates.day = 0;
//         }
//         if(sun == 0 || sun == 0.5){
//           weatherStates.sun = 0;
//           removeSun();
//         }
//         if(moon == 1 || moon == 0.5){
//           weatherStates.moon = 0;
//           removeMoon();
//         }
//         if(clouds == 0.5 || clouds == 0){
//           fullClouds();
//           weatherStates.clouds = 1;
//         }
//         if(rain == 1){
//           removeRain();
//           weatherStates.rain = 0;
//         }
//         if(thunderstorm == 1){
//           removeThunderstorm();
//           weatherStates.thunderstorm = 0;
//         }
//         break;
//       case "09d" || "10d":
//  //full clouds rain day
//         if(day == 0){
//           setday();
//           weatherStates.day = 1;
//         }
//         if(sun == 0 || sun == 0.5){
//           weatherStates.sun = 0;
//           removeSun();
//         }
//         if(moon == 1 || moon == 0.5){
//           weatherStates.moon = 0;
//           removeMoon();
//         }
//         if(clouds == 0.5 || clouds == 0){
//           fullClouds();
//           weatherStates.clouds = 1;
//         }
//         if(rain == 0){
//           putRain();
//           weatherStates.rain = 1;
//         }
//         if(thunderstorm == 1){
//           removeThunderstorm();
//           weatherStates.thunderstorm = 0;
//         }
//         break;
//       case "09n" || "10n": //full clouds night rain
//         if(day == 1){
//           setnight();
//           weatherStates.day = 0;
//         }
//         if(sun == 0 || sun == 0.5){
//           weatherStates.sun = 0;
//           removeSun();
//         }
//         if(moon == 1 || moon == 0.5){
//           weatherStates.moon = 0;
//           removeMoon();
//         }
//         if(clouds == 0.5 || clouds == 0){
//           fullClouds();
//           weatherStates.clouds = 1;
//         }
//         if(rain == 0){
//           putRain();
//           weatherStates.rain =1;
//         }
//         if(thunderstorm == 1){
//           removeThunderstorm();
//           weatherStates.thunderstorm = 0;
//         }
//         break;
//       default:
//         console.log("Default animation");
//     }




//     return me full code that would work with react. 


//     import * as React from "react"
// import { useEffect } from "react";
// import { motion, useAnimation } from "framer-motion";
// import { use } from "react";

// const weathericons = {
//   clouds: 0,
//   day: 0,
//   rain: 0
// }

// const CloudIcon = ({icon}) => {
//     useEffect(() => {
//     if (!icon) return;

//     // main function to handle animation logic
//     handleAnimation(icon);
//   }, [icon]);

//   const dayRef = React.useRef(0);

//   if(icon){
//     console.log({icon})
//   }

//   const sunControls = useAnimation();
  
//   const growSun = () =>{
//     sunControls.start({
//       r : 70,
//       transition: { duration: 1, ease: "easeInOut" },
//     })
//   }

//   const shrinkSun = () =>{
//     sunControls.start({
//     r : 45,
//     transition: { duration: 1, ease: "easeInOut" },
//     })
//   }

//   const frontCloudControls = useAnimation();

//   const removemoveFrontCloud = () =>{
//     frontCloudControls.start({
//       x:300,
//       transition: { duration: 1 }
//     })
//   };


//   const handleAnimation = (icon) => {
//     switch (icon) {
//       case "01d": // clear day
//       case "01n":
//         console.log("Animate sun → show, clouds → hide");
//         break;
//       case "02d":
//       case "02n":
//         console.log("Animate partly cloudy");
//         break;
//       case "09d":
//       case "10d":
//         console.log("Animate rain");
//         break;
//       case "11d":
//         console.log("Animate thunderstorm");
//         break;
//       case "10n":
//         console.log("shrinksun");
//         if (dayRef.current === 0) {
//           dayRef.current = 1; // ✅ this persists
//           console.log("dayRef updated →", dayRef.current);
//           shrinkSun();
//         }
//         break;
//       case "04n":
//         console.log("growsun");

//         growSun();
//         removemoveFrontCloud();

//         break;
//       default:
//         console.log("Default animation");
//     }
//   };

//   return(
//   <svg
//     xmlns="http://www.w3.org/2000/svg"
//     viewBox= "0 0 400 220"
//     fill="none"
//     preserveAspectRatio="xMidYMid meet"
//     style={{ width: '100%', height: '100%' }}
//   >
//     <g filter="url(#a)">
//       <path
//         fill="#E1DFDF"
//         d="M168 14c39.558 0 71.961 30.625 74.797 69.459C267.196 86.775 286 107.691 286 133c0 27.614-22.386 50-50 50-.67 0-1.337-.015-2-.041V183H68v-.011c-28.81-.533-52-24.052-52-52.989 0-29.271 23.729-53 53-53 8.738 0 16.983 2.115 24.249 5.86C96.372 44.31 128.646 14 168 14Z"
//       />
//     </g>
//     <g filter="url(#b)">
//       <motion.circle cx={276.5} cy={93.5} r={63.5} fill="#FFB300" animate={sunControls}/>
//     </g>
//     <g filter="url(#c)">
//       <circle cx={177.5} cy={129.5} r={63.5} fill="#F5F5F4" />
//     </g>
//     <path
//       fill="#B4B0A6"
//       d="M189.272 178.861c4.008-1.225 7.637-.976 8.106.555.469 1.532-2.401 3.768-6.41 4.993-4.009 1.226-7.638.977-8.106-.555-.468-1.531 2.401-3.767 6.41-4.993Zm-63.811-34.828c4.121-2.779 11.843 1.462 17.247 9.475 5.405 8.012 6.445 16.761 2.325 19.541-4.121 2.779-11.843-1.463-17.247-9.476-5.405-8.012-6.445-16.76-2.325-19.54ZM189.5 130c6.352 0 11.5 5.149 11.5 11.5s-5.148 11.5-11.5 11.5c-6.351 0-11.5-5.149-11.5-11.5s5.149-11.5 11.5-11.5ZM170 110a8 8 0 0 1 8 8 8 8 0 1 1-16 0 8 8 0 0 1 8-8Zm-42.928-7.363c3.271-5.444 8.801-8.128 12.351-5.994 3.551 2.133 3.777 8.275.506 13.719-3.271 5.444-8.801 8.128-12.351 5.995-3.551-2.133-3.777-8.276-.506-13.72ZM210.5 87c6.352 0 11.5 5.149 11.5 11.5s-5.148 11.5-11.5 11.5c-6.351 0-11.5-5.149-11.5-11.5S204.149 87 210.5 87ZM183 70a6 6 0 1 1 0 12 6 6 0 0 1 0-12Z"
//     />
//     <g filter="url(#d)">
//       <motion.path
//         fill="#fff"
//         d="M185 30c39.558 0 71.961 30.625 74.797 69.459C284.196 102.775 303 123.691 303 149c0 27.614-22.386 50-50 50-.67 0-1.337-.015-2-.041V199H85v-.011c-28.81-.533-52-24.052-52-52.989 0-29.271 23.729-53 53-53 8.738 0 16.982 2.115 24.249 5.86C113.372 60.31 145.646 30 185 30Z"
//         animate = {frontCloudControls}
//       />
//     </g>
//     <defs>
//       <filter
//         id="a"
//         width={310}
//         height={209}
//         x={0}
//         y={0}
//         colorInterpolationFilters="sRGB"
//         filterUnits="userSpaceOnUse"
//       >
//         <feFlood floodOpacity={0} result="BackgroundImageFix" />
//         <feColorMatrix
//           in="SourceAlpha"
//           result="hardAlpha"
//           values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
//         />
//         <feOffset dx={4} dy={6} />
//         <feGaussianBlur stdDeviation={10} />
//         <feComposite in2="hardAlpha" operator="out" />
//         <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
//         <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_62_124" />
//         <feBlend
//           in="SourceGraphic"
//           in2="effect1_dropShadow_62_124"
//           result="shape"
//         />
//       </filter>
//       <filter
//         id="b"
//         width={167}
//         height={167}
//         x={198}
//         y={15}
//         colorInterpolationFilters="sRGB"
//         filterUnits="userSpaceOnUse"
//       >
//         <feFlood floodOpacity={0} result="BackgroundImageFix" />
//         <feColorMatrix
//           in="SourceAlpha"
//           result="hardAlpha"
//           values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
//         />
//         <feOffset dx={5} dy={5} />
//         <feGaussianBlur stdDeviation={10} />
//         <feComposite in2="hardAlpha" operator="out" />
//         <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
//         <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_62_124" />
//         <feBlend
//           in="SourceGraphic"
//           in2="effect1_dropShadow_62_124"
//           result="shape"
//         />
//       </filter>
//       <filter
//         id="c"
//         width={167}
//         height={167}
//         x={99}
//         y={51}
//         colorInterpolationFilters="sRGB"
//         filterUnits="userSpaceOnUse"
//       >
//         <feFlood floodOpacity={0} result="BackgroundImageFix" />
//         <feColorMatrix
//           in="SourceAlpha"
//           result="hardAlpha"
//           values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
//         />
//         <feOffset dx={5} dy={5} />
//         <feGaussianBlur stdDeviation={10} />
//         <feComposite in2="hardAlpha" operator="out" />
//         <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
//         <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_62_124" />
//         <feBlend
//           in="SourceGraphic"
//           in2="effect1_dropShadow_62_124"
//           result="shape"
//         />
//       </filter>
//       <filter
//         id="d"
//         width={310}
//         height={209}
//         x={18}
//         y={15}
//         colorInterpolationFilters="sRGB"
//         filterUnits="userSpaceOnUse"
//       >
//         <feFlood floodOpacity={0} result="BackgroundImageFix" />
//         <feColorMatrix
//           in="SourceAlpha"
//           result="hardAlpha"
//           values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
//         />
//         <feOffset dx={5} dy={5} />
//         <feGaussianBlur stdDeviation={10} />
//         <feComposite in2="hardAlpha" operator="out" />
//         <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
//         <feBlend in2="BackgroundImageFix" result="effect1_dropShadow_62_124" />
//         <feBlend
//           in="SourceGraphic"
//           in2="effect1_dropShadow_62_124"
//           result="shape"
//         />
//       </filter>
//     </defs>
//   </svg>
// );
// }
// export default CloudIcon
