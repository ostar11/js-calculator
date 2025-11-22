import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import PostHeader from "./../components/PostHeader";
import CommentList from "../components/CommentList";
import { PostContext } from "./../App";

const PostView = () => {
  const params = useParams();
  
  const nav = useNavigate();
  const { posts } = useContext(PostContext);
  const [post, setPost] = useState(null);

  const findPostInfo = (postId) => {
    return posts.find((item) => String(item.postId) === String(postId));
  }

  useEffect(() => {
    const id = params.id;
    if (!id) {
        console.log(`${id}가 없습니다.`);
        return;
    }
    const currentPost = findPostInfo(id);
    if (!currentPost) {
        window.alert("존재하지 않는 게시물입니다.");
        nav("/discuss", {replace: true});
    }
    setPost(currentPost);
  }, [params.id]);

  if(!post) {
    return <div>문제 발생</div>;
  }

  return (
    <div className="PostView">
      <PostHeader 
        title={post.title} 
        writer={post.writer} 
        createdDate={post.createdDate} 
      />
      <div>
        내용 : {post.content}
      </div>
      <CommentList 
        comments={post.comments}
      />
    </div>
  )
};

export default PostView;