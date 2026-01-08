"use client";

import Image from "next/image";
import { fetchPlayer } from "@/app/lib/data";
import { useState } from "react";
import { PlayerData, Achievement } from "@/app/lib/types";

export default function Home() {
  const [playerTagInput, setPlayerTagInput] = useState<string>("");
  const [playerData, setPlayerData] = useState<PlayerData>();

  const handleFetch = async () => {
    let tag = playerTagInput;
    if (tag.startsWith("#")) {
      tag = tag.substring(1);
    }
    const res = await fetch(`/api/player?tag=${encodeURIComponent(tag)}`);
    const data = await res.json();
    console.log(data);
    setPlayerData(data);
  };

  return (
    <div className="flex min-h-screen font-sans p-5">
      <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
        <a
          className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
          href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            className="dark:invert"
            src="/vercel.svg"
            alt="Vercel logomark"
            width={16}
            height={16}
          />
          Deploy Now
        </a>
        <div className="white">
          <input
            type="text"
            value={playerTagInput}
            onChange={(e) => setPlayerTagInput(e.target.value)}
            className="bg-zinc-800 text-white border-2 border-blue-400 rounded-md p-2 focus:outline-none caret-blue-400 mr-2"
          />
          <button
            disabled={playerTagInput.length == 0}
            onClick={handleFetch}
            className="bg-zinc-800 text-white border-2 border-blue-400 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 hover:border-blue-500 transition"
          >
            fetch
          </button>
        </div>
        {playerData ? (
          <div>
            <div>
              <b>Town Hall level: {playerData.townHallLevel}</b>
            </div>
            <div>
              <b>Achievements:</b>
              <ul>
                {playerData.achievements.map((a: Achievement, index) => (
                  <li key={index}>
                    {a.name}: {a.completionInfo ?? "No progress"}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
}
