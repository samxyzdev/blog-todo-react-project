import { useLoaderData } from "react-router-dom";
import { UserCard } from "../components/UserCard";

type UserData = {
  id: string;
  name: string;
  email: string;
  company: {
    name: string;
  };
  website: string;
};

export function Users() {
  const usersData = useLoaderData<UserData[]>();
  return (
    <>
      <div className="container">
        <h1 className="page-title">Users</h1>
        <div className="card-grid">
          {usersData.map((user) => (
            <UserCard
              userId={user.id}
              name={user.name}
              email={user.email}
              companyName={user.company.name}
              website={user.website}
            />
          ))}
        </div>
      </div>
    </>
  );
}
