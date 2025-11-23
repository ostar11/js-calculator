import "./CategoryMenu.css";
import Button from "./../components/util/Button";

const CategoryMenu = ({ onSelect }) => {

  return (
    <div className={"CategoryMenu"}>
        <h5>카테고리</h5>
        <section className="category_button_section">
          <Button onClick={onSelect} value={"BACKEND"} text={"백엔드"} type={"category"} />
          <Button onClick={onSelect} value={"FRONTEND"} text={"프론트엔드"} type={"category"} />
          <Button onClick={onSelect} value={"MOBILE"} text={"모바일"} type={"category"} />
          <Button onClick={onSelect} value={"INFRA"} text={"인프라"} type={"category"} />
          <Button onClick={onSelect} value={"JAVA"} text={"자바"} type={"category"} />
          <Button onClick={onSelect} value={"JAVASCRIPT"} text={"자바스크립트"} type={"category"} />
          <Button onClick={onSelect} value={"KOTLIN"} text={"코틀린"} type={"category"} />
        </section>
        
    </div>
  )
}

export default CategoryMenu;