import "./MissionHeader.css";

const MissionHeader = ({ onSelectGame }) => {

  return (
    <header>
      <div className="MissionHeader">
        <div onClick={() => onSelectGame("calculate")}>계산기 게임</div>
        <div onClick={() => onSelectGame("race")}>경주 게임</div>
        <div onClick={() => onSelectGame("lotto")}>로또 게임</div>
      </div>
    </header>
  );
};

export default MissionHeader;