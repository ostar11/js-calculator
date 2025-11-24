function createWinningNumbers() {
    let numbers = [];

    while (numbers.length < 6) {
        let n = Math.floor(Math.random() * 45) + 1;
        if (numbers.includes(n)) continue;
        numbers.push(n);
    }

    numbers.sort();

    return numbers;
}

export default function WinningNumber({ create }) {
    return <>
    <div>
        <p>시작 버튼을 누르면 당첨 번호를 생성합니다.</p>
        <button type="button" onClick={() => create(createWinningNumbers())}>시작</button>
    </div>
    </>;
}