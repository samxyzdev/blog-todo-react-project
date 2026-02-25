import {
  createBrowserRouter,
  Navigate,
  Outlet,
  useNavigation,
} from "react-router-dom";
import { Posts } from "./pages/Posts";
import { Todos } from "./pages/Todos";
import { Users } from "./pages/Users";
import { NavBar } from "./components/NavBar";

import "./styles.css";
import { Post } from "./pages/Post";
import { User } from "./pages/User";
import { Loading } from "./components/Loading";
import { ErrorPage } from "./components/Error";

export const router = createBrowserRouter([
  {
    element: <NavLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", element: <Navigate to={"/posts"} /> },
      {
        path: "/posts",
        loader: ({ request: { signal } }) => {
          return fetch("http://127.0.0.1:3000/posts", { signal });
        },
        element: <Posts />,
      },
      {
        path: "/posts/:postId",
        loader: async ({ params, request: { signal } }) => {
          const [postRes, commentsRes, userRes] = await Promise.all([
            fetch(`http://127.0.0.1:3000/posts/${params.postId}`, {
              signal,
            }),
            fetch(`http://127.0.0.1:3000/posts/${params.postId}/comments`, {
              signal,
            }),
            fetch(`http://127.0.0.1:3000/users/${params.postId}`, {
              signal,
            }),
          ]);
          const postData = await postRes.json();
          const commentsData = await commentsRes.json();
          const userData = await userRes.json();

          return { postData, commentsData, userData };
        },
        element: <Post />,
      },
      {
        path: "/users",
        loader: ({ request: { signal } }) => {
          return fetch("  http://127.0.0.1:3000/users", { signal });
        },
        element: <Users />,
      },
      {
        path: "/users/:userId",
        loader: async ({ params, request: { signal } }) => {
          const [userRes, userPostsRes, userTodosRes] = await Promise.all([
            fetch(`http://127.0.0.1:3000/users/${params.userId}`, {
              signal,
            }),
            fetch(`http://127.0.0.1:3000/posts?userId=${params.userId}`, {
              signal,
            }),
            fetch(`http://127.0.0.1:3000/todos?userId=${params.userId}`, {
              signal,
            }),
          ]);

          const userData = await userRes.json();
          const userPostsData = await userPostsRes.json();
          const userTodosData = await userTodosRes.json();

          return { userData, userPostsData, userTodosData };
        },
        element: <User />,
      },
      {
        path: "/todos",
        loader: ({ request: { signal } }) => {
          return fetch("http://127.0.0.1:3000/todos", { signal });
        },
        element: <Todos />,
      },
    ],
  },
]);

function NavLayout() {
  const { state } = useNavigation();
  return (
    <>
      <NavBar />
      {state === "loading" ? <Loading /> : <Outlet />}
    </>
  );
}
