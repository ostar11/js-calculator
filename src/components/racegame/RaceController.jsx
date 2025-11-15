import { useState, useEffect } from "react";

function getDice() {
    return  Math.floor(Math.random() * 6) + 1;
}

export default function RaceController({ cars, round }) {

    const [raceStarted, setRaceStarted] = useState(false);
    const [currentRound, setCurrentRound] = useState(1);
    const [currentRoundResult, setCurrentRoundResult] = useState(null);
    const [totalResult, setTotalResult] = useState([]);

    // const onStartGame = () => {
    //     // 라운드별로 게임을 진행
    //     // currentRoundResult :  라운드 별 사용자 위치를 기록한다.
    //     // totalResult : 라운별 기록을 모두 모은다.

    //     while(currentRound <= round) {
    //         startEachRound({currentRound, cars});
    //     }
    // };

    const startRace = () => {
        const initialScores = cars.map((car) => {
            return {
                entryNumber: car.entryNumber,
                score: 0
            };
        });
        setCurrentRoundResult({
            roundNumber: 0,
            result: initialScores
        });
        setRaceStarted(true);
    };

    useEffect(() => {
        if (!raceStarted) return;
        if (currentRound === 0) return;

        if (currentRound <= round) {
            setTimeout(() => {
                startEachRound({currentRound, cars});
                setCurrentRound(prev => prev + 1);
            }, 3000);
        } else {
            setRaceStarted(false);
        }
    }, [raceStarted, currentRound]);

    useEffect(() => {
        if (!currentRoundResult) return;

        setTotalResult(prev => [...prev, currentRoundResult]);
    }, [currentRoundResult])
    
    const startEachRound = () => {
        const result = currentRoundResult.result.map((rs) => {
            const dice = getDice();
            return {
                entryNumber: rs.entryNumber,
                score: dice > 3 ? rs.score + 1 : rs.score
            };
        });

        setCurrentRoundResult({
            roundNumber: currentRound, 
            result: result
        });
    };

    function RoundResult() {
        return <>
            <h3>경기 진행 정보</h3>
            <p>라운드 {currentRound} / {round} 진행중</p>
            {currentRoundResult && currentRoundResult.result.map((rs) => 
                <li key={rs.entryNumber}>{rs.entryNumber} 의 위치는 {rs.score}</li>
            )}
        </>;
    }

    function FinalResult() {
        return <>
            <h3>경기 결과</h3>
            {totalResult && totalResult.map((tr) => (
                <div key={tr.roundNumber}>
                    {tr.roundNumber} 라운드
                    <div>
                        {tr.result.map((rs) => (
                            <li key={rs.entryNumber}>
                                {rs.entryNumber}번 참가자 - {rs.score}점
                            </li>
                        )
                        )}
                    </div>
                </div>
            ))}
        </>;
    }

    return (
        <>
        <button type="button" onClick={startRace}>게임 시작</button>
        {/* <h3>경기 진행 정보</h3> */}
        <RoundResult />
        <FinalResult />
        </>
    );
    
}