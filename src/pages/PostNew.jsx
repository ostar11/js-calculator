import "./PostNew.css";
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Button from "./../components/util/Button";
import {PostContext} from "../App";

const PostNew = () => {
  const nav = useNavigate();
  const { onCreatePost, categoryList } = useContext(PostContext);

  const [postInput, setPostInput] = useState({
    title: "",
    content: "",
    category: "ALL",
    createdDate: new Date(),
  });

  const onChangeInput = (e) => {
    let name = e.target.name;
    let value = e.target.value;

    setPostInput({
      ...postInput,
      [name]: value,
    });
  }

  const onClickSubmitButton = (input) => {
    onCreatePost(input.title, input.content, input.category, input.createdDate, "jjw");
    nav("/discuss", {replace: true});
  }

  return (
    <div className="PostNew">
      <section className="title_section" >
        <h5>제목</h5>
        <input name="title" value={postInput.title} onChange={onChangeInput} placeholder="제목을 입력해주세요."/>
      </section>
      <section className="content_section">
        <textarea name="content" value={postInput.content} onChange={onChangeInput} placeholder="토론 내용을 입력해주세요" />
      </section>
      <section className="category_section">
        <p>카테고리 : </p>
        <select name="category" value={postInput.category} onChange={onChangeInput}>
          {categoryList.map((category) => (
            <option key={category.value} value={category.value}>{category.name}</option>
          ))}
        </select>
      </section>
      <section className="button_section">
        <Button onClick={() => nav(-1)} text={"취소하기"} />
        <Button onClick={() => onClickSubmitButton(postInput)} text={"게시하기"} type={"general"} />
      </section>


    </div>
  )
}

export default PostNew;