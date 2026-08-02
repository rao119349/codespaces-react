import { useState } from "react";
import UserContext from "../context/UserContext";

// create provider
export default function UserProvider({ children }) {
  const [user, setUser] = useState({
    name: "Guest",
    email: "guest@example.com",
    age: 25,
  });
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}
