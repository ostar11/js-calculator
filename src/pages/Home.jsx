import { useNavigate } from "react-router-dom";
import Button from "./../components/util/Button";
import "./Home.css";

const Home = () => {
    const nav = useNavigate();

    return (
        <div className="Home">
            <Button onClick={() => nav("/discuss")} text={"토론장"} type={"home"} />
            <Button onClick={() => nav("/mission")} text={"미션"} type={"home"} />
        </div>
    )
}

export default Home;