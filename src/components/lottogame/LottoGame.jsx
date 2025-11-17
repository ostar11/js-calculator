import { useState, useEffect } from "react";
import WinningNumber from "./WinningNumber";
import LottoInput from "./LottoInput";
import GameController from "./GameController";

export default function LottoGame() {

    const [numbers, setNumbers] = useState(Array(6).fill(null));
    const [winningNumbers, setWinningNumbers] = useState([]);
    const [errorMessage, setErrorMessage] = useState(null);
    const [result, setResult] = useState(null);
    const [chance, setChance] = useState(5);
    const [gameStatus, setGameStatus] = useState("NONE");
    const [submittableStatus, setSubmittableStatus] = useState(false);

    const createWinningNumbers = (newWinningNumbers) => {
        setWinningNumbers(newWinningNumbers);
    }

    const onChangeNumber = (event, index) => {
        const input = event.target.value;

        // 빈 문자열이 들어오면
        if (input === "") {
            let copiedNumbers = [...numbers];
            copiedNumbers[index] = null;
            setNumbers(copiedNumbers);
            return;
        }

        // 숫자 중복 검사
        const inputNumber = parseInt(input);
        const otherNumbers = numbers.filter((value, i) => i !== index);
        if (otherNumbers.includes(inputNumber)) {
            setErrorMessage("중복된 숫자입니다.")
            return;
        }

        setErrorMessage(null);
        let copiedNumbers = [...numbers];
        copiedNumbers[index] = inputNumber;
        setNumbers(copiedNumbers);

    }

    const calculateResult = () => {
        const matchCount = numbers.filter(n => winningNumbers.includes(n)).length;

        switch(matchCount) {
            case 6:
                setResult("6개 맞추셨습니다. 1등입니다.");
                setGameStatus("END");
                break;
            case 5:
                setResult("5개 맞추셨습니다. 2등입니다.");
                break;
            case 4:
                setResult("4개 맞추셨습니다. 3등입니다.");
                break;
            default:
                setResult(`${matchCount}개 맞추셨습니다. 탈락입니다.`);
        }
    };

    const startGame = () => {
        if (chance === 0) {
            setGameStatus("END");
            return;
        }
        calculateResult();
        setChance(chance - 1);
    };

    useEffect(() => {
        if (chance === 0) {
            setGameStatus("END");
        }
    }, [chance]);

    useEffect(() => {
        const filled = (numbers.filter(n => n === null).length === 0);
        setSubmittableStatus(filled);
    }, [numbers])

    useEffect(() => {
        if (winningNumbers.length === 6) {
            setGameStatus("START");
        }
    }, [winningNumbers]);

    

    const onClickStop = () => {
        setChance(5);
        setGameStatus("END");
    }

    const onClickReset = () => {
        setNumbers(Array(6).fill(null));
        setWinningNumbers([]);
        setGameStatus("NONE");
        setChance(5);
        setResult(null);
        setErrorMessage(null);
        setSubmittableStatus(false);
    }

    return <>
        <h1>로또 번호 맞추기 게임</h1>
        <WinningNumber create={createWinningNumbers} gameStatus={gameStatus} />
        {winningNumbers.length === 6 && <p>"당첨번호 생성 완료"</p>}

        <h3>1부터 45 사이의 번호 6개를 입력하세요</h3>
        {numbers.map((num, i) => 
            <LottoInput 
                key={i} 
                index={i} 
                value={num ?? ""} 
                onChangeNumber={onChangeNumber}/>
            )
        }

        {errorMessage && <p>{errorMessage}</p>}

        <GameController 
            gameStatus={gameStatus}
            submittableStatus={submittableStatus}
            chance={chance} 
            winningNumbers={winningNumbers}
            startGame={startGame} 
            onClickStop={onClickStop} 
            onClickReset={onClickReset}
        />
        {result && <h3>{result}</h3>}
    </>;

}