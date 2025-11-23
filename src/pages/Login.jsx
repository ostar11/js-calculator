import {useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./../components/util/Button";

const Login = () => {

  const [loginInput, setLoginInput] = useState({
    loginId: "",
    loginPassword: ""
  });
  const nav = useNavigate();

  const onChangeLoginInfo = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    
    setLoginInput((prev) => (
        {
            ...prev,
            [name]: value,
        }
    ));
  };
  
  const onSubmitInfo = () => {
    if (!loginInput.loginId || !loginInput.loginPassword) {
        window.alert("아이디와 비밀번호를 입력해주세요.");
        return;
    }
    const members = JSON.parse(localStorage.getItem("members"));
    
    if (!members) {
      window.alert("존재하지 않는 회원입니다.");
      return;  
    }

    if (members.filter((m) => m.id === loginInput.loginId && m.password === loginInput.loginPassword).length === 0) {
      window.alert("존재하지 않는 회원입니다.");
      return;
    }

    localStorage.setItem("authenticated", true);
    localStorage.setItem("nickname", loginInput.loginId);
    nav("/discuss", {replace: true})
  };

  return (
    <div className="Login">
      <div className="id_section">
        <p>ID : </p>
        <input 
          name={"loginId"} 
          value={loginInput.loginId} 
          type="text" 
          onChange={onChangeLoginInfo} 
        />
      </div>
      <div className="password_section">
        <p>PASSWORD : </p>
        <input 
          name={"loginPassword"} 
          value={loginInput.loginPassword} 
          type="text" 
          onChange={onChangeLoginInfo} 
        />
      </div>
      <div>
        <Button onClick={onSubmitInfo} value={loginInput} text={"로그인"} type={"general"}/>
        <Button onClick={() => nav("/join")} text={"회원가입"} type={"general"}/>
      </div>
    </div>
  );
};

export default Login;