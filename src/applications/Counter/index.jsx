import { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);
  const [value, setValue] = useState("1");

  const step = Number(value);
  const isValid = Number.isInteger(step) && step > 0;
  console.log(isValid, count, value, step, isNaN(step));
  const increment = () => {
    if (!isValid) return;
    setCount((prev) => Math.min(prev + step, 100));
  };
  const decrement = () => {
    if (!isValid) return;
    setCount((prev) => Math.max(prev - step, 0));
  };
  const onChangeHandler = (e) => {
    setValue(e.target.value);
  };
  return (
    <div className="page-wrapper">
    <div className="container">
      <h1 className="title">Counter</h1>
      <div className="card1">
        <h2 className="count">{count}</h2>
        <span className="limithint">Range: 0 - 100</span>
      </div>
      <div className="card2">
        <div className="input-row">
        <label htmlFor="step">Enter increment value:</label>
        <input
          id="step"
          type="number"
          value={value}
          min="1"
          max="100"
          name="count"
          onChange={onChangeHandler}
        />
        </div>
        {!isValid && <p role="alert" className="message message-error">Enter a positive whole number.</p>}

        {count === 100 && <p role="status" className="message message-status">You reached the maximum limit!</p>}

        <div className="buttons">
            <button
              className="btn-step btn-minus"
              title="Decrease by count"
              disabled={count === 0}
              onClick={decrement}
            >
              −
            </button>
            <button
              className="btn-step btn-plus"
              title="Increase by count"
              disabled={count >= 100}
              onClick={increment}
            >
              +
            </button>
          </div>
        <button className="btn-reset" title="Reset" onClick={() => {setCount(0); setValue('1')}}>
          Reset
        </button>
      </div>
    </div>
    </div>
  );
};

export default Counter;
