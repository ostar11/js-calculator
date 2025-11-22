const PostItem = ({ id, title, content, createdDate, writer, onClick}) => {
  return (
    <div className="PostItem" onClick={onClick}>
        <h5>{title}</h5>
        <p>{content}</p>
        <div>
            <p>{new Date(createdDate).toLocaleString()}</p>
            <p>{`작성자 : ${writer}`}</p>
        </div>
    </div>
  );

};

export default PostItem;