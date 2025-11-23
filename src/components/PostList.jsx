import "./PostList.css";
import PostItem from "./PostItem";
import { useNavigate } from "react-router-dom";

const PostList = ({ posts, category }) => {
  const nav = useNavigate();
  
  return (
    <div className="PostList">
      <h5>{`"${category}" 글`}</h5>
      <section className="post_section">
        {posts.map((post) => (
          <PostItem 
            key={post.postId} 
            onClick={() => nav(`/post/${post.postId}`)} 
            {...post} 
          />)
        )}
      </section>
    </div>
  );
}

export default PostList;