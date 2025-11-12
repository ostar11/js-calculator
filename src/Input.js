
export default function Input({ onSubmit, input }) {
    return (
        <>
            <h1>문자열을 입력해주세요.</h1>
            <form onSubmit={onSubmit}>
                문자열: <input 
                    id="textInput" 
                    type="text" 
                    />
                <button type="submit">확인</button>
            </form>
        </>
    );
}