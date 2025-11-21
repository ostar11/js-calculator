const PostHeader = ({
  title,
  writer,
  createdDate
} ) => {
  return (
    <div className={"PostHeader"}>
      <div className={"titleSection"}>
        <h5>{title}</h5>
      </div>
      <div className={"writeSection"}>
        <p>{`작성자 : ${writer}`}</p>
        <p>{new Date(createdDate).toLocaleString()}</p>
      </div>
    </div>
  )
};

export default PostHeader;