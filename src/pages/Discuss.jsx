import { useState, useContext } from "react";
import {useNavigate } from "react-router-dom";
import "./Discuss.css";
import CategoryMenu from "./../components/discuss/CategoryMenu.jsx";
import PostList from "./../components/discuss/PostList.jsx";
import Button from "./../components/util/Button.jsx";
import {PostContext} from "./../App.js";

function getTrendPosts(posts) {
  const copiedPosts = Array.from(posts);
  return copiedPosts.sort((x, y) => {
      if (x.comments.length === y.comments.length) {
        return y.createdDate - x.createdDate;
      }
      return y.comments.length - x.comments.length;
    })
    .slice(0, 3);
}

const Discuss = () => {
  const [category, setCategory] = useState("ALL");
  const { posts } = useContext(PostContext);
  const [visiblePosts, setVisiblePosts] = useState(posts);
  const nav = useNavigate();

  const trendPosts = getTrendPosts(posts);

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
      
      <section className="trend_section">
        <h5>불타는 글</h5>
        <PostList posts={trendPosts} category={"TREND"}/>
      </section>
      
      <div className="discuss_section">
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
      

    </div>
  )
};

export default Discuss;