"use client";
import React from "react";

export default function AppCampaignSlider() {

  const desktopCampaigns = [
    {
      id: "01",
      title: "AFTER DARK: CHAPTER 2",
      subtitle: "WE ARE INFINITE WORLDS",
      img: "/ownerbanner/1.png",
      tag: "CYBERPUNK EDITORIAL",
      color: "bg-neutral-900"
    },
    {
      id: "02",
      title: "NEO-MACHINA PROTOCOL",
      subtitle: "DISSOLVING REALITIES",
      img: "/ownerbanner/2.png",
      tag: "TECH-WEAR CAPSULE",
      color: "bg-zinc-900"
    },

  ];

  const mobileCampaigns = [
    {
      id: "01",
      title: "AFTER DARK: CHAPTER 2",
      subtitle: "WE ARE INFINITE WORLDS",
      img: "/ownerbanner/11.png",
      tag: "CYBERPUNK EDITORIAL",
      color: "bg-neutral-900"
    },
    {
      id: "02",
      title: "NEO-MACHINA PROTOCOL",
      subtitle: "DISSOLVING REALITIES",
      img: "/ownerbanner/22.png",
      tag: "TECH-WEAR CAPSULE",
      color: "bg-zinc-900"
    }
  ];

  return (
    <div className="w-full antialiased selection:bg-white selection:text-black lg:pt-2">
      {/* Desktop Overlapping Slider Layer */}
      <div className="w-full relative lg:block hidden">
        {desktopCampaigns.map((campaign, idx) => (
          <div
            key={campaign.id}
            className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center"
            style={{ zIndex: idx + 1 }}
          >
            <div className={`absolute inset-0 w-full h-full ${campaign.color}`}>
              <img
                src={campaign.img}
                alt={campaign.title}
                className="w-full h-full object-cover object-center brightness-[90%] contrast-[105%]"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Overlapping Slider Layer */}
      <div className="w-full relative block lg:hidden">
        {mobileCampaigns.map((campaign, idx) => (
          <div
            key={campaign.id}
            className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center"
            style={{ zIndex: idx + 1 }}
          >
            <div className={`absolute inset-0 w-full h-full ${campaign.color}`}>
              <img
                src={campaign.img}
                alt={campaign.title}
                className="w-full h-full object-cover object-center brightness-[90%] contrast-[105%]"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}