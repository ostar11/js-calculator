import "./PostHeader.css";

const PostHeader = ({
  title,
  category,
  writer,
  createdDate
} ) => {
  return (
    <div className={"PostHeader"}>
      
      <div className="categorySection">
        <h5>{category}</h5>
      </div>

      <div className={"titleSection"}>
        <h5>{title}</h5>
      </div>
      
      <div className={"writeSection"}>
        <p className="writer_section">{`작성자 : ${writer}`}</p>
        <p className="date_section">{new Date(createdDate).toLocaleString()}</p>
      </div>
    </div>
  )
};

export default PostHeader;