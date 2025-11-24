import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useContext } from "react";
import PostHeader from "./../components/discuss/PostHeader";
import CommentList from "../components/discuss/CommentList";
import Button from "./../components/util/Button";
import { PostContext } from "./../App";
import "./PostView.css";

const PostView = () => {
  const params = useParams();
  
  const nav = useNavigate();
  const { posts, onAddComment } = useContext(PostContext);
  const [post, setPost] = useState(null);
  const [inputComment, setInputComment] = useState("");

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
  }, [params.id, posts]);

  if(!post) {
    return <div>문제 발생</div>;
  }

  const onSubmitComment = () => {
    if (!inputComment.trim()) {
      return;
    }

    const newComment = {
      commentId: post.comments.length + 1,
      commentContent: inputComment,
      commenter: "jjw",
      createdDate: new Date().getTime()
    };

    setPost({
      ...post,
      comment: [...post.comments, newComment]
    });
    
    onAddComment(post.postId, newComment);

    setInputComment("");
  }

  return (
    <div className="PostView">
      <div className="button_section">
        <Button onClick={() => nav(-1)} text={"뒤로가기"} type={"general"}/>
      </div>
      
      <div className="header_section">
        <PostHeader 
          title={post.title} 
          category={post.category}
          writer={post.writer} 
          createdDate={post.createdDate} 
        />
      </div>
      
      <div className="content_section">
        내용 : {post.content}
      </div>

      <div className="comment_section">
        <CommentList comments={post.comments} />
        <input value={inputComment} onChange={(e) => setInputComment(e.target.value)}/>
        <Button onClick={onSubmitComment} value={inputComment} text={"댓글 쓰기"} type={"general"}/>
      </div>
    </div>
  )
};

export default PostView;