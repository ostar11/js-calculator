import "./CommentList.css"
const CommentList = ({comments}) => {
  return (
    <div className="CommentList">
      {comments.map((comment) => (
        <div className="commentItem" key={comment.commentId}>
          <p className="commenter">{comment.commenter}</p>
          <p className="content">{comment.commentContent}</p>
          <p className="date">{new Date(comment.createdDate).toLocaleString()}</p>
        </div>
      ))}
    </div>
  )
};

export default CommentList;