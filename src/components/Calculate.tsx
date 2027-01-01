import { ChangeEventHandler } from "react";

interface CalculateProps {
  onOperationChange: ChangeEventHandler<HTMLSelectElement>;
  onValue1Change: ChangeEventHandler<HTMLInputElement>;
  onValue2Change: ChangeEventHandler<HTMLInputElement>;
}

const Calculate = ({
  onOperationChange,
  onValue1Change,
  onValue2Change,
}: CalculateProps) => {
  return (
    <div>
      <input
        type="number"
        step="any"
        inputMode="decimal"
        aria-label="First number"
        placeholder="First number"
        onChange={onValue1Change}
      />{" "}
      <select aria-label="Operation" onChange={onOperationChange}>
        <option value="add"> +</option>
        <option value="subtract"> -</option>
        <option value="multiply"> *</option>
        <option value="divide"> /</option>
      </select>{" "}
      <input
        type="number"
        step="any"
        inputMode="decimal"
        aria-label="Second number"
        placeholder="Second number"
        onChange={onValue2Change}
      />
    </div>
  );
};

export default Calculate;
