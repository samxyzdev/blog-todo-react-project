import { useLoaderData } from "react-router-dom";
import { PostCard } from "../components/PostCard";

export type Posts = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

export function Posts({ userPostsData }: { userPostsData?: Posts[] }) {
  let posts;

  if (userPostsData?.length === 0 || userPostsData === undefined) {
    posts = useLoaderData<Posts[]>();
  } else {
    posts = userPostsData;
  }

  return (
    <div>
      <div className="container">
        <h1 className="page-title">Posts</h1>
        <div className="card-grid">
          {posts?.map(({ id, title, body }) => (
            <PostCard key={id} id={id} title={title} description={body} />
          ))}
        </div>
      </div>
    </div>
  );
}
