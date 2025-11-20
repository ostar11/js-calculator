import {useState} from 'react';

export default function Input({ onSubmitNumbers }) {

    const[inputString, setInputString] = useState("");

    function onChange(event) {
        setInputString(event.target.value);
    }

    return (
        <>
            <h1>문자열을 입력해주세요.</h1>
                <input value={inputString} type="text" onChange={e => onChange(e)}></input>
                <button type="button" onClick={() => onSubmitNumbers(inputString)}>확인</button>
        </>
    );
}