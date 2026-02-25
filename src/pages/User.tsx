import { useLoaderData } from "react-router-dom";
import { Posts } from "./Posts";
import { Todos } from "./Todos";

export function User() {
  const { userData, userPostsData, userTodosData } = useLoaderData();
  console.dir(userData);

  return (
    <>
      <UserCard
        name={userData.name}
        email={userData.email}
        companyName={userData.company.name}
        website={userData.website}
        Address={`${userData.address.street} ${userData.address.suite} ${userData.address.city} ${userData.address.zipcode}`}
      />

      <Posts userPostsData={userPostsData} />
      <Todos userTodosData={userTodosData} />
    </>
  );
}

type UserCardProps = {
  name: string;
  email: string;
  companyName: string;
  website: string;
  Address: string;
};

function UserCard({
  name,
  email,
  companyName,
  website,
  Address,
}: UserCardProps) {
  return (
    <div>
      <div className="container">
        <h1 className="page-title">{name}</h1>
        <div className="page-subtitle">{email}</div>
        <div>
          <b>Company:</b> {companyName}
        </div>
        <div>
          <b>Website:</b> {website}
        </div>
        <div>
          <b>Address:</b> {Address}
        </div>
      </div>
    </div>
  );
}
