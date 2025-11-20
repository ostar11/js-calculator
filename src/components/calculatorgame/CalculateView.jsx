import { useState } from "react";
import Input from "./Input";
import Parse from "./Parse";
import Caluclate from "./Calculate";

export default function CalculateView() {

    const [inputValue, setInputValue] = useState("");
    const [convertedValue, setConvertedValue] = useState([]);
    const [totalResult, setTotalResult] = useState("");

    const onSubmitNumbers = (input) => {
        setInputValue(input);
    }
    
    const onParseFunc = (e) => {
        setConvertedValue(e);
    }
    
    const onCalculateFunc = (e, calucalateFunc) => {
        let result = calucalateFunc(e);
        setTotalResult(result);
    }


    return (
    <div>    
      <h1>계산기</h1>
      <hr></hr>
      <Input onSubmitNumbers={onSubmitNumbers}/>
      <p>입력값: {inputValue}</p>
      <Parse numbers={inputValue} parseFunc={onParseFunc}/>
      <p>변환값:
        {convertedValue.map((value, index) => (
          <li key={index}>{value} </li>
        ))}
      </p>
      <Caluclate numberArray={convertedValue} calcaulateFunc={onCalculateFunc}/>
      <p>최종 결과: {totalResult}</p>
      <hr></hr>
    </div>
    );
};