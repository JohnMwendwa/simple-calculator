import { useState, ChangeEventHandler } from "react";

import Calculate from "./components/Calculate";
import Resuts from "./components/Resuts";

type Operation = "add" | "subtract" | "multiply" | "divide";

function App() {
  const [values, setValues] = useState({
    first: "",
    second: "",
  });
  const [operation, setOperation] = useState<Operation>("add");

  const value1Handler: ChangeEventHandler<HTMLInputElement> = (e) => {
    setValues((prev) => ({
      ...prev,
      first: e.target.value,
    }));
  };

  const value2Handler: ChangeEventHandler<HTMLInputElement> = (e) => {
    setValues((prev) => ({
      ...prev,
      second: e.target.value,
    }));
  };

  const operationHandler: ChangeEventHandler<HTMLSelectElement> = (e) => {
    setOperation(e.target.value as Operation);
  };

  let result: number | null = null;
  let error: string | null = null;

  const hasFirstValue = values.first.trim() !== "";
  const hasSecondValue = values.second.trim() !== "";

  if (hasFirstValue || hasSecondValue) {
    if (!hasFirstValue || !hasSecondValue) {
      error = "Please enter both numbers.";
    } else {
      const first = Number(values.first);
      const second = Number(values.second);

      if (!Number.isFinite(first) || !Number.isFinite(second)) {
        error = "Please enter valid numbers.";
      } else {
        switch (operation) {
          case "add":
            result = first + second;
            break;
          case "subtract":
            result = first - second;
            break;
          case "multiply":
            result = first * second;
            break;
          case "divide":
            if (second === 0) {
              error = "Cannot divide by zero.";
            } else {
              result = first / second;
            }
            break;
        }

        if (result !== null && !Number.isFinite(result)) {
          result = null;
          error = "The result is outside the supported number range.";
        }
      }
    }
  }

  return (
    <div className="container">
      <h1>Simple Calculator</h1>
      <Calculate
        onOperationChange={operationHandler}
        onValue1Change={value1Handler}
        onValue2Change={value2Handler}
      />
      <Resuts results={result} error={error} />
    </div>
  );
}

export default App;
