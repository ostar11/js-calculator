import "./PostList.css";
import PostItem from "./PostItem";

const PostList = ({ posts }) => {
  
  return (
    <div className="PostList">
      {posts.map((item) => (
        <PostItem key={item.id} {...item} />
      ))}
    </div>
  );
}

export default PostList;