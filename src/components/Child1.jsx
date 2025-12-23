import React from "react";
import SubChild1 from "./SubChild1";

const Child1 = () => {
  return (
    <div style={{ border: "2px solid blue", padding: "20px", margin: "20px" }}>
      <h2>Child1 Component</h2>
      <p>This is Child1 rendering SubChild1 below:</p>
      <SubChild1 />
    </div>
  );
};

export default Child1;