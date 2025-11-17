export default function LottoInput({ index, value, onChangeNumber}) {

    return <>
        <input 
            type="number" 
            value={value} 
            onChange={(e) => onChangeNumber(e, index)}>
        </input>
    </>;
}