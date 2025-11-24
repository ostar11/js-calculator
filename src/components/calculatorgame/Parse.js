function split(numbers) {
    return numbers.split(",");
}
function convert(numbers) {
    return numbers.map(n => parseInt(n));
}

export default function Parse({ numbers, parseFunc }) {
    
    const parseFunction = (numbers, callback) => {
        let splittedNumbers = split(numbers);
        let convertedNumbers = convert(splittedNumbers);
        callback(convertedNumbers);
    };

    return (
        <>
            <h1>변환</h1>
            <button type="button" onClick={() => parseFunction(numbers, parseFunc)}>변환</button>
        </>
    );
}