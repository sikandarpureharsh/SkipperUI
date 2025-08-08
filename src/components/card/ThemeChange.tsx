"use client";
import React from "react";
import ThemeToggleButton from "../ui/theme-toggle-button";

const ThemeChange = () => {
  return (
    <div>
      <div className="my-20">
        <div className="w-[61.5%] mx-auto px-60">
          <ThemeToggleButton
            variant="gif"
            url="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMWI1ZmNvMGZyemhpN3VsdWp4azYzcWUxcXIzNGF0enp0eW1ybjF0ZyZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/Fa6uUw8jgJHFVS6x1t/giphy.gif"
          />
          <ThemeToggleButton
            variant="gif"
            url="https://media.giphy.com/media/ArfrRmFCzYXsC6etQX/giphy.gif?cid=ecf05e47kn81xmnuc9vd5g6p5xyjt14zzd3dzwso6iwgpvy3&ep=v1_stickers_search&rid=giphy.gif&ct=s"
          />
          <ThemeToggleButton 
          variant="gif"
          url="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExZnE3ZTc0MnJhcjh5Ynh1c2ViaXpxM3k4eGF3MmxrdGNsajd2c2J3MiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/C411Jbyw4sCKSKRuFG/giphy.gif"/>
           <ThemeToggleButton variant="gif" url="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Z3BwcHZ1Zmk3eTlmcTM1dnA2a2YwYXFtZ3Y1Mm92ZHU0bmRxbmM0cCZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/WwCyoUZDrOH8VvEDq2/giphy.gif"/>
            <ThemeToggleButton variant="gif" url="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3podGM3ZGV4Y3g2czg2OWMwZ3I5bmNmYmRjbms4cTNqZm5pZTF4NyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/rPUKu805RPmCViz5EC/giphy.gif"/>
             <ThemeToggleButton variant="gif" url="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3cHBqNm1pM2d0dWh1c2FjanVjbHZ3YXdkeGI4OTJkazgzZGlvMjR5bCZlcD12MV9zdGlja2Vyc19zZWFyY2gmY3Q9cw/p6uGjCaXhY9rQAYKiL/giphy.gif"/>
              <ThemeToggleButton/>
               <ThemeToggleButton/>
        </div>
      </div>
    </div>
  );
};

export default ThemeChange;
