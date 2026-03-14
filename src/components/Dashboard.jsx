import React, { useState } from "react";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function Dashboard() {
  const [active, setActive] = useState(null);

  return (
    <div className="container">
      <h1>News Portal Dashboard</h1>

      <div className="nav">
        <button onClick={() => setActive("local")}>Local Users</button>
        <button onClick={() => setActive("api")}>Users API</button>
        <button onClick={() => setActive("fake")}>Fake API Posts</button>
      </div>

      <div className="content">
        {active === "local" && <LocalUserList />}
        {active === "api" && <UserList />}
        {active === "fake" && <FakePostList />}
        {active === null && <p>Click a button to load data</p>}
      </div>
    </div>
  );
}

export default Dashboard;
