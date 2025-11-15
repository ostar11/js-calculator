import { useState } from 'react';

import CarInput from "./CarInput"
import RoundInput from './RoundInput';
import CarList from './CarList';
import RaceController from './RaceController';

export default function Race() {
    const [cars, setCars] = useState([]);
    const [round, setRound] = useState(0);

    const onSubmitCarName = (carName) => {
        setCars([...cars, {
            entryNumber: cars.length + 1,
            name: carName,
            position: 0
        }]);
    };

    const onSubmitRound = (roundInput) => { 
        setRound(roundInput); 
    };

    return (<>
        <h1>자동차 경주</h1>
        <hr></hr>
        <CarInput onSubmitCarName={onSubmitCarName}/>
        <CarList cars={cars} />

        <RoundInput onRegister={onSubmitRound}/>
        

        <h3>경기 정보 : 총 선수 {cars.length} 명, {round} 라운드 진행</h3>
        <RaceController cars={cars} round={round} />
        <br/>
    
    </>);
}