import { useState } from "react";
import "./Button.css";

//state - state of data

function Button() {
  const [countValue, setCountValue] = useState(0);
  function additionHandler() {
    setCountValue((countValue) => countValue + 1);
  }
  function subtractHandler() {
    setCountValue((countValue) => countValue - 1);
  }
  return (
    <>
      <h1>Counter Value : {countValue}</h1>
      <button class="custom-button" onClick={subtractHandler}>
        -
      </button>
      Counter
      <button class="custom-button" onClick={additionHandler}>
        +
      </button>
    </>
  );
}

export default Button;
