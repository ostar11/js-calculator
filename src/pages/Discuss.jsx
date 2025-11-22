import { useState, useContext } from "react";
import {useNavigate } from "react-router-dom";
import "./Discuss.css";
import CategoryMenu from "./../components/CategoryMenu.jsx";
import PostList from "./../components/PostList.jsx";
import Button from "./../components/util/Button.jsx";
import {PostContext} from "./../App.js";

const Discuss = () => {
  const [category, setCategory] = useState("ALL");
  const { posts } = useContext(PostContext);
  const [visiblePosts, setVisiblePosts] = useState(posts);
  const nav = useNavigate();

  const getPostList = (category) => {
    return (category === "ALL") ?
      posts:
      posts.filter((post) => post.category === category);
  }

  const selectCategory = (categoryName) => {
    setCategory(categoryName);
    const selectedPosts = getPostList(categoryName);
    setVisiblePosts(selectedPosts)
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
        <PostList posts={visiblePosts} category={category}/>
      </section>
    </div>
  )
};

export default Discuss;