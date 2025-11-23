import "./Button.css";

const Button = ({onClick, value, text, type}) => {
  return (
    <button 
      className={`button_${type}`} 
      onClick={() => onClick && onClick(value)}
    >
      {text}
    </button>
  );
};

export default Button;