const PostItem = ({ id, title, content, createdDate, writer, onClick}) => {
  return (
    <div className="PostItem" onClick={onClick}>
        <h5>{title}</h5>
        <p>{content}</p>
        <div>
            <p>{createdDate}</p>
            <p>{writer}</p>
        </div>
        
    </div>
  );

};

export default PostItem;