import { useState } from 'react';

export default function RoundInput({onRegister}) {
    const [roundInput, setRoundInput] = useState(0);

    return (
        <>
            <h3>진행할 라운드를 입력해주세요.</h3>
            <input type="text" onChange={(e) => setRoundInput(e.target.value)}></input>
            <button type="button" onClick={() => onRegister(roundInput)}>라운드 등록</button>
            <br/>
        </>
    )
}