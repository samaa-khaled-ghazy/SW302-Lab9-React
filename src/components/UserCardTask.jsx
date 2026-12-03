
import { useState } from "react";

function UserCardTask() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [show, setShow] = useState(false);

  return (
    <div>
      <h2>Task 5 - User Card</h2>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <br />

      <input
        type="number"
        placeholder="Enter your age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br />

      <button onClick={() => setShow(!show)}>
        Toggle Info
      </button>

      {show && <p>{name} is {age} years old.</p>}
    </div>
  );
}

export default UserCardTask;
