import { useContext } from "react";
import UserContext from "./context/UserContext";

function User() {
  const { user } = useContext(UserContext);
  return (
    <div>
      <span>Hello {user.name},</span>
      <span>
        <b>Your email id is {user.email} & you are</b>
      </span>
      <span> {user.age} years old.</span>
    </div>
  );
}

export default User;
