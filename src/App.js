import { useState } from 'react';
import Input from './Input.js'
import Parse from './Parse.js'
import Caluclate from './Calculate.js';

export default function Main() {
  const [inputValue, setInputValue] = useState("");
  const [convertedValue, setConvertedValue] = useState([]);
  const [totalResult, setTotalResult] = useState("");

  const onSubmitFunc = (e) => {
    e.preventDefault();
    const value = document.getElementById("textInput").value;
    setInputValue(value);
  }

  const onParseFunc = (e, splitFunc, convertFunc) => {
    let splitResult = splitFunc(e);
    let convertResult = convertFunc(splitResult);
    setConvertedValue(convertResult);
  }

  const onCalculateFunc = (e, calucalateFunc) => {
    let result = calucalateFunc(e);
    setTotalResult(result);
  }


  return (
    <>
      <Input onSubmit={onSubmitFunc} />
      <p>입력값: {inputValue}</p>
      <Parse numbers={inputValue} parseFunc={onParseFunc}/>
      <p>변환값: {convertedValue}</p>
      <Caluclate numberArray={convertedValue} calcaulateFunc={onCalculateFunc}/>
      <p>최종 결과: {totalResult}</p>
    </>
  );
}