import { useNavigate } from "react-router-dom";

const PostItem = ({ id, title, content, createdDate, writer}) => {
  return (
    <div className="PostItem">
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