import { Link } from "react-router-dom";

type PostCardPors = {
  title: string;
  description: string;
  id: number;
};

export function PostCard({ id, title, description }: PostCardPors) {
  return (
    <div className="card">
      <div className="card-header">{title}</div>
      <div className="card-body">
        <div className="card-preview-text">{description}</div>
      </div>
      <div className="card-footer">
        <Link className="btn" to={`/posts/${id}`}>
          View
        </Link>
      </div>
    </div>
  );
}
