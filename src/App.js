import Home from "./pages/Home.jsx";
import Header from "./components/Header.jsx";
import Discuss from "./pages/Discuss.jsx"
import Mission from "./pages/Mission.jsx";
import PostView from "./pages/PostView.jsx";
import PostNew from "./pages/PostNew.jsx";
import Login from "./pages/Login.jsx";
import Join from "./pages/Join.jsx";
import { Routes, Route } from "react-router-dom";
import { useState, createContext } from "react";

const initialPosts = [
  {
    postId: 1,
    title: "스프링 질문",
    writer: "jjw",
    createdDate: new Date().getTime(),
    content: "스프링 내용, 스프링 내용, 스프링 내용, 스프링 내용, 스프링 내용, 스프링 내용, 스프링 내용, 스프링 내용, ",
    category: "BACKEND",
    comments: [
      {
        commentId: 1,
        commentContent: "댓글 1",
        commenter: "댓글1 작성자",
        createdDate: new Date().getTime()
      },
      {
        commentId: 2,
        commentContent: "댓글 2",
        commenter: "댓글2 작성자",
        createdDate: new Date().getTime()
      }
    ]
  },
  {
    postId: 2,
    title: "리액트 질문",
    writer: "jjw",
    createdDate: new Date().getTime(),
    content: "리액트 내용",
    category: "FRONTEND",
    comments: [
      {
        commentId: 3,
        commentContent: "댓글 3",
        commenter: "댓글3 작성자",
        createdDate: new Date().getTime()
      },
      {
        commentId: 4,
        commentContent: "댓글 4",
        commenter: "댓글4 작성자",
        createdDate: new Date().getTime()
      }
    ]
  },
  {
    postId: 3,
    title: "java oop",
    writer: "jjw",
    createdDate: new Date().getTime(),
    content: "solid 원칙을 지키는 방법에 관해",
    category: "JAVA",
    comments: []
  },
  {
    postId: 4,
    title: "jenkins",
    writer: "jjw",
    createdDate: new Date().getTime(),
    content: "젠킨스 파이프라인 문법은 다들 어떻게 작성하시나요?",
    category: "INFRA",
    comments: []
  },
  {
    postId: 5,
    title: "모바일",
    writer: "jjw",
    createdDate: new Date().getTime(),
    content: "모바일 내용",
    category: "MOBILE",
    comments: []
  },
  {
    postId: 6,
    title: "js es6",
    writer: "jjw",
    createdDate: new Date().getTime(),
    content: "함수형 프로그래밍",
    category: "JAVASCRIPT",
    comments: []
  },
  {
    postId: 7,
    title: "java vs kotlin",
    writer: "jjw",
    createdDate: new Date().getTime(),
    content: "kotlin",
    category: "KOTLIN",
    comments: []
  },
];

const categoryList = [
  {
    name: "백엔드",
    value: "BACKEND"
  },
  {
    name: "프론트엔드",
    value: "FRONTEND"
  },
  {
    name: "모바일",
    value: "MOBILE"
  },
  {
    name: "인프라",
    value: "INFRA"
  },
  {
    name: "자바",
    value: "JAVA"
  },
  {
    name: "코틀린",
    value: "KOTLIN"
  },
  {
    name: "자바스크립트",
    value: "JAVASCRIPT"
  },
  {
    name: "기타",
    value: "ALL"
  }
];

export const PostContext = createContext();

export default function Main() {

  const [posts, setPosts] = useState(initialPosts);

  const onCreatePost = (title, content, category, createdDate, writer) => {
    const newPost = {
      postId: posts.length + 1,
      title: title,
      content: content,
      category: category,
      writer: writer,
      createdDate: createdDate,
      comments: []
    };
    setPosts([newPost, ...posts])
  }

  const onAddComment = (postId, newComment) => {
    const updatedPosts = posts.map((post) => post.postId===postId
      ? {...post, comments:  [...post.comments, newComment]}
      : post
    );
    setPosts(updatedPosts);
  }

  return (
    <>
      <Header />
      <PostContext.Provider value={{posts, categoryList, onCreatePost, onAddComment}} >
        <Routes>
          <Route path="/discuss" element={<Discuss />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/post/:id" element={<PostView />} />
          <Route path="/post/new" element={<PostNew />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/login" element={<Login />} />
          <Route path="/join" element={<Join />} />
          <Route path="/" element={<Home />} />
        </Routes>
      </PostContext.Provider>
    </>
  );
}