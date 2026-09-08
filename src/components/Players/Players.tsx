import { use } from "react";
import type PlayerDataTypes from "../../types/playerDataTypes";

interface PlayersProps {
  playersData: Promise<PlayerDataTypes[]>;
}

const Players = ({ playersData }: PlayersProps) => {
  const players = use(playersData);

  console.log(players);

  return (
    <section className="py-5">
      <div className="flex justify-between">
        <h2 className="font-semibold text-xl">Available Players</h2>

        <div className="">
          <button className="btn btn-soft btn-warning border-l-0">
            Available
          </button>
          <button className="btn border-r-0">Selected</button>
        </div>
      </div>
    </section>
  );
};

export default Players;
