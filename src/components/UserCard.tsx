import { Link } from "react-router-dom";

type UserCardProps = {
  userId: string;
  name: string;
  companyName: string;
  website: string;
  email: string;
};

export function UserCard({
  userId,
  name,
  companyName,
  website,
  email,
}: UserCardProps) {
  return (
    <div className="card">
      <div className="card-header">{name}</div>
      <div className="card-body">
        <div>{companyName}</div>
        <div>{website}</div>
        <div>{email}</div>
      </div>
      <div className="card-footer">
        <Link className="btn" to={`/users/${userId}`}>
          View
        </Link>
      </div>
    </div>
  );
}
