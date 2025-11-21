import "./PostList.css";
import PostItem from "./PostItem";
import { useNavigate } from "react-router-dom";

const PostList = ({ posts, category }) => {
  const nav = useNavigate();
  
  return (
    <div className="PostList">
      <h5>{`"${category}" 글`}</h5>
      {posts.map((item) => (
      <PostItem key={item.id} onClick={() => nav(`/post/${item.id}`)} {...item} />
      ))}
    </div>
  );
}

export default PostList;