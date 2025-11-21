const CommentList = ({comments}) => {
  return (
    <div>
      {comments.map((comment) => (
        <li key={comment.commentId}>
          {comment.commentContent}
          <p>{comment.commenter}</p>
          <p>{new Date(comment.createdDate).toLocaleString()}</p>
        </li>
      ))}
    </div>
  )
};

export default CommentList;