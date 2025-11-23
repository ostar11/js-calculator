import "./Mission.css";
import { useState } from "react";
import CalculateView from './../components/calculatorgame/CalculateView.jsx';
import Race from "./../components/racegame/Race.js";
import LottoGame from "./../components/lottogame/LottoGame.jsx"
import MissionHeader from "./../components/MissionHeader.jsx";

const Mission = () => {

  const [visible, setVisible] = useState({
    calculatorVisible: true,
    raceVisible: false,
    lottoVisible: false
  });

  const selectGame = (selectedGame) => {
    switch (selectedGame) {
      case "calculate":
        setVisible({calculatorVisible: true, raceVisible: false, lottoVisible: false});
        break;
      case "race":
        setVisible({calculatorVisible: false, raceVisible: true, lottoVisible: false});
        break;
      case "lotto":
        setVisible({calculatorVisible: false, raceVisible: false, lottoVisible: true});
        break;
      default:
        setVisible({calculatorVisible: true, raceVisible: false, lottoVisible: false});
        break;
    }
  };


  return (
    <div>
      <MissionHeader onSelectGame={selectGame}/>
      {visible.calculatorVisible && <CalculateView />}
      {visible.raceVisible && <Race />}
      {visible.lottoVisible && <LottoGame />}
    </div>
  );
};

export default Mission;