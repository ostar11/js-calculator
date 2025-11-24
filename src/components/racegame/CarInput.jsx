import { useState } from 'react';

export default function CarInput({onSubmitCarName}) {
    const [carName, setCarName] = useState("");

    const onChangeCarName = (event) => {
        setCarName(event.target.value);
    }

    return (
        <>
            <h3>자동차 이름을 입력해주세요.</h3>
            <input type="text" onChange={onChangeCarName}></input>
            <button type="button" onClick={() => onSubmitCarName(carName)}>참가자 등록</button>

            <p>입력한 자동차 이름 : {carName}</p>
        </>       
    );
}