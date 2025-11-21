import { useState } from "react";
import {useNavigate } from "react-router-dom";
import "./Discuss.css";
import CategoryMenu from "./../components/CategoryMenu.jsx";
import PostList from "./../components/PostList.jsx";
import Button from "./../components/util/Button.jsx";

const postList = [
  {
    id: 1,
    title: "뷰와 리액트",
    content: "뷰와 리액트 내용",
    category: "FRONTEND",
    writer: "jjw",
    createdDate: new Date().getTime()
  },
  {
    id: 2,
    title: "spring",
    content: "spring 내용",
    category: "BACKEND",
    writer: "jjw",
    createdDate: new Date().getTime()
  },
  {
    id: 3,
    title: "코틀린",
    content: "코틀린 내용",
    category: "KOTLIN",
    writer: "jjw",
    createdDate: new Date().getTime()
  },
  {
    id: 4,
    title: "젠킨스",
    content: "젠킨스 내용",
    category: "INFRA",
    writer: "jjw",
    createdDate: new Date().getTime()
  },
  {
    id: 5,
    title: "모바일",
    content: "모바일 내용",
    category: "MOBILE",
    writer: "jjw",
    createdDate: new Date().getTime()
  },
  {
    id: 6,
    title: "oop",
    content: "oop 내용",
    category: "JAVA",
    writer: "jjw",
    createdDate: new Date().getTime()
  },
  {
    id: 7,
    title: "자바스크립트",
    content: "자바스크립트 어렵다",
    category: "JAVASCRIPT",
    writer: "jjw",
    createdDate: new Date().getTime()
  },
];

const Discuss = () => {
  const [category, setCategory] = useState("ALL");
  const [posts, setPosts] = useState(postList);
  const nav = useNavigate();

  const getPostList = (category) => {
    return (category === "ALL") ?
      postList:
      postList.filter((post) => post.category === category);
  }

  const selectCategory = (categoryName) => {
    setCategory(categoryName);
    const posts = getPostList(categoryName);
    setPosts(posts);
  }

  return (
    <div className={"DiscussPage"}>
      <section className={"CategorySection"}>
        <CategoryMenu onSelect={selectCategory}/>
      </section>
      <section className={"PostSection"}>
        <div>
          <Button onClick={() => nav("/post/new")} text={"새 글 쓰기"} type={"general"}/>
        </div>
        <PostList posts={posts} category={category}/>
      </section>
    </div>
  )
};

export default Discuss;