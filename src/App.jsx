import React from "react";
import "./App.css";
import Posts from "./posts/Posts";

import Button from "./Button";
import UserProvider from "./provider/UserProvider";

export default function App() {
  return (
    <div>
      <UserProvider>
        <Button />
        <Posts />
      </UserProvider>
    </div>
  );
}
