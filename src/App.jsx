
import { useState } from "react";

import WelcomeTask from "./components/WelcomeTask";
import ControlledInputTask from "./components/ControlledInputTask";
import RegisterTask from "./components/RegisterTask";
import CounterButton from "./components/CounterButton";
import UserCardTask from "./components/UserCardTask";
import TodoListTask from "./components/TodoListTask";

function App() {
  const [count, setCount] = useState(0);

  function increase() {
    setCount(count + 1);
  }

  return (
    <div>
      <WelcomeTask />

      <ControlledInputTask />

      <RegisterTask />

      <h2>Task 4 - Child to Parent</h2>
      <p>Count: {count}</p>
      <CounterButton increase={increase} />

      <UserCardTask />

      <TodoListTask />
    </div>
  );
}

export default App;
