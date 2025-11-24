import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./../components/util/Button";

const Join = () => {

  const [joinInput, setJoinInput] = useState({
    joinId: "",
    joinPassword: ""
  });
  const nav = useNavigate();

  const onChangeJoinInfo = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    
    setJoinInput((prev) => (
        {
            ...prev,
            [name]: value,
        }
    ));
  };
  
  const onSubmitInfo = () => {
    if (!joinInput.joinId || !joinInput.joinPassword) {
        window.alert("아이디와 비밀번호를 입력해주세요.");
        return;
    }

    let members = JSON.parse(localStorage.getItem("members"));

    if (!members) {
        members = [];
    }
    
    if (members.filter((m) => String(m.id) === String(joinInput.joinId)).length > 0) {
        window.alert("이미 존재하는 아이디입니다.");
        return;
    }

    const newMember = { id: joinInput.joinId, password: joinInput.joinPassword };
    members.push(newMember);

    localStorage.setItem("members", JSON.stringify(members));
    window.alert("회원가입 성공");
    nav("/login", {replace: true})
  };

  return (
    <div className="Login">
      <div className="id_section">
        <p>ID : </p>
        <input 
          name={"joinId"} 
          value={joinInput.joinId} 
          type="text" 
          onChange={onChangeJoinInfo} 
        />
      </div>
      <div className="password_section">
        <p>PASSWORD : </p>
        <input 
          name={"joinPassword"} 
          value={joinInput.joinPassword} 
          type="text" 
          onChange={onChangeJoinInfo} 
        />
      </div>
      <div>
        <Button onClick={onSubmitInfo} value={joinInput} text={"가입 요청"} type={"general"}/>
      </div>
    </div>
  );
}

export default Join;