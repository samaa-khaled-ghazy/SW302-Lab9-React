
import { useState } from "react";

function ControlledInputTask() {
  const [username, setUsername] = useState("");

  return (
    <div>
      <h2>Task 2 - Controlled Input</h2>

      <input
        type="text"
        placeholder="Enter your username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <p>Current value: {username}</p>
    </div>
  );
}

export default ControlledInputTask;
