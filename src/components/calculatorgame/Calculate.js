export default function Caluclate({ numberArray, calcaulateFunc}) {

    const add = (numberArray) => {
        let total = 0;
        for (let n of numberArray) {
            console.log(n);
            
            total += n;
        }
        return total;
    }

    return (
        <>
            <h1>합계</h1>
            <button type="submit" onClick={() => calcaulateFunc(numberArray, add)}>변환</button>
        </>
    );
}