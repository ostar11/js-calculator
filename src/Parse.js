function split(numbers) {
    return numbers.split(",");
}
function convert(numbers) {
    return numbers.map(n => parseInt(n));
}

export default function Parse({ numbers, parseFunc }) {
    // const splitNumbers = split(numbers);
    // const parsedNumbers = convert(splitNumbers);

    return (
        <>
            <h1>변환</h1>
            <button type="submit" onClick={() => parseFunc(numbers, split, convert)}>변환</button>
        </>
    );
}