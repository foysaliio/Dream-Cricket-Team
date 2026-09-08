import { Suspense } from "react";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Players from "./components/Players/Players";
import type PlayerDataTypes from "./types/playerDataTypes";

const playersData = async (): Promise<PlayerDataTypes[]> => {
  const response = await fetch("/data.json");
  const players = await response.json();

  return players;
};

function App() {
  return (
    <main className="container mx-auto">
      <Navbar />
      <Hero />
      <Suspense fallback={<p>Loading</p>}>
        <Players playersData={playersData()} />
      </Suspense>
    </main>
  );
}

export default App;
