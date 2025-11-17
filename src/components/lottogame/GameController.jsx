export default function GameController({ 
    gameStatus, 
    submittableStatus, 
    chance, 
    winningNumbers, 
    startGame, 
    onClickStop, 
    onClickReset }) {

    return <>
        <button type="button" onClick={startGame} disabled={!submittableStatus}>제출</button>
        <button type="button" onClick={onClickStop} disabled={gameStatus !== "START"}>포기</button>

        {(gameStatus === "START" || gameStatus === "END") && <p>{`남은 횟수: ${chance}`}</p>}
        {(gameStatus === "END") && <p>{`당첨번호는 : ${winningNumbers.join(" ")}`}</p>}
        <button type="button" onClick={onClickReset} disabled={gameStatus !== "END"}>다시 하기</button>
        
    </>;
}