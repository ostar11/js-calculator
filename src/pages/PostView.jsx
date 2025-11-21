import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import PostHeader from "./../components/PostHeader";
import CommentList from "../components/CommentList";

const posts = [
  {
    postId: 1,
    title: "스프링 질문",
    writer: "jjw",
    createdDate: new Date().getTime(),
    content: "스프링 내용",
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
];

const PostView = () => {
  const params = useParams();
  const [post, setPost] = useState(null);
  const nav = useNavigate();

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
        nav("/", {replace: true});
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