import { Link, useLoaderData } from "react-router-dom";
import type { Posts } from "./Posts";

type CommentData = {
  id: number;
  postId: number;
  email: string;
  body: string;
};

type PostLoaderData = {
  postData: Posts;
  commentsData: CommentData[];
  userData: {
    email: string;
    id: number;
  };
};

export function Post() {
  const { postData, commentsData, userData } = useLoaderData<PostLoaderData>();
  console.dir(postData);
  console.dir(commentsData);
  console.dir(userData);
  return (
    <div className="container">
      <h1 className="page-title">{postData.title}</h1>
      <span className="page-subtitle">
        By: <Link to={`/users/${userData.id}`}>{userData.email}</Link>
      </span>
      <div>{postData.body}</div>
      <h3 className="mt-4 mb-2">Comments</h3>
      {commentsData.map((comment) => (
        <Comment userEmail={comment.email} comment={comment.body} />
      ))}
    </div>
  );
}

type CommentProps = {
  userEmail: string;
  comment: string;
};

function Comment({ userEmail, comment }: CommentProps) {
  return (
    <>
      <div className="card-stack">
        <div className="card">
          <div className="card-body">
            <div className="text-sm mb-1">{userEmail}</div>
            {comment}
          </div>
        </div>
      </div>
    </>
  );
}
