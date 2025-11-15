import { useState, } from 'react';
import Input from './Input.js'
import Parse from './Parse.js'
import Caluclate from './Calculate.js';
import Race from "./Race";

export default function Main() {
  const [inputValue, setInputValue] = useState("");
  const [convertedValue, setConvertedValue] = useState([]);
  const [totalResult, setTotalResult] = useState("");

  const onSubmitFunc = (e) => {
    setInputValue(e);
  }

  const onParseFunc = (e) => {
    setConvertedValue(e);
  }

  const onCalculateFunc = (e, calucalateFunc) => {
    let result = calucalateFunc(e);
    setTotalResult(result);
  }

  return (
    <>
      <div>
        <h1>계산기</h1>
        <hr></hr>
        <Input onSubmit={onSubmitFunc} />
        <p>입력값: {inputValue}</p>
        <Parse numbers={inputValue} parseFunc={onParseFunc}/>
        <p>변환값:
          {convertedValue.map((value, index) => (
            <li key={index}>{value} </li>
        ))}</p>
        <Caluclate numberArray={convertedValue} calcaulateFunc={onCalculateFunc}/>
        <p>최종 결과: {totalResult}</p>
        <hr></hr>
      </div>
      <div>
        <Race />
        {/* <h1>자동차 경주</h1>
        <hr></hr>
        <CarInput /> */}
      </div>
    </>
  );
}