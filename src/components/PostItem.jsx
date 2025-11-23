import "./PostItem.css";

const PostItem = ({ id, title, category, content, createdDate, writer, onClick}) => {
  return (
    <div className="PostItem" onClick={onClick}>
      <section className="title_section">
        <h5>{category} - {title}</h5>
      </section>

      <section className="content_section">
        <p>{content}</p>
      </section>
        
      <section className="writer_section">
          <p>{new Date(createdDate).toLocaleString()}</p>
          <p>{`작성자 : ${writer}`}</p>
      </section>

    </div>
  );

};

export default PostItem;