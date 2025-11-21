import CalculateView from './components/calculatorgame/CalculateView.jsx';
import Race from "./components/racegame/Race.js";
import LottoGame from "./components/lottogame/LottoGame.jsx"
import MissionHeader from "./components/MissionHeader.jsx";
import Header from "./components/Header.jsx";
import Discuss from "./pages/Discuss.jsx"
import Mission from "./pages/Mission.jsx";
import PostView from "./pages/PostView.jsx";
import { Routes, Route } from "react-router-dom";

import { useState } from "react";

export default function Main() {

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
    <>
      <Header />
      <Routes>
        <Route path="/discuss" element={<Discuss />} />
        <Route path="/mission" element={<Mission />} />
        <Route path="/post/:id" element={<PostView />} />
      </Routes>
      
      
      {/* <MissionHeader onSelectGame={selectGame}/>
      {visible.calculatorVisible && <CalculateView />}
      {visible.raceVisible && <Race />}
      {visible.lottoVisible && <LottoGame />} */}
    </>
  );
}