import "./Header.css";
import Button from "./../components/util/Button";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const nav = useNavigate();

    return (
      <div className="Header">
        <h3>우테코 커뮤니티</h3>
        <section className="Header_category_section">
            <Button onClick={() => nav("/discuss")} text={"토론하기"} type={"header"}></Button>
            <Button onClick={() => nav("/mission")} text={"미션"} type={"header"}></Button>
            <Button onClick={() => nav("/search")} text={"검색"} type={"header"}></Button>
        </section>
        
        <section className="Header_auth_section">
            <Button onClick={() => nav("/login")} text={"로그인"} type={"header"}></Button>
            <Button onClick={() => nav("/mypage")} text={"내 정보"} type={"header"}></Button>
        </section>

      </div>
    );

};

export default Header;