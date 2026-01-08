import React from "react";
import Form from "./Filter";

export default function NewComputer(props) {
  const saveComputerDataHandler = (enteredComputerData) => {
    const computerData = {
      ...enteredComputerData,
      id: Math.random().toString(),
    };

    props.onAddComputer(computerData);
  };

  return (
    <div>
      <Form onSaveComputerData={saveComputerDataHandler}></Form>
    </div>
  );
}
