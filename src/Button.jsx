import { useContext } from "react";
import UserContext from "./context/UserContext";

function Button() {
  // consume the context
  const { user, setUser } = useContext(UserContext);

  return (
    <button
      className="btn"
      onClick={() => setUser({ ...user, name: "New User" })}
    >
      {user.name}
    </button>
  );
}

export default Button;
