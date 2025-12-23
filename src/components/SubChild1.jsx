import { useDispatch, useSelector } from "react-redux";
import { increment, incrementByValue, decrement, reset } from "../features/counterSlice";

const SubChild1 = () => {
  const dispatch = useDispatch();
  const counterValue = useSelector((state) => state.counter.value);

  return (
    <div style={{ border: "2px solid green", padding: "20px", margin: "20px" }}>
      <h3>SubChild1 - Counter Value: {counterValue}</h3>
      
      <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
        <button 
          onClick={() => dispatch(increment())}
          style={{ padding: "10px 20px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "5px" }}
        >
          Increment (+1)
        </button>
        
        <button 
          onClick={() => dispatch(decrement())}
          style={{ padding: "10px 20px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "5px" }}
        >
          Decrement (-1)
        </button>
        
        <button 
          onClick={() => dispatch(incrementByValue(5))}
          style={{ padding: "10px 20px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "5px" }}
        >
          Add 5
        </button>
        
        <button 
          onClick={() => dispatch(reset())}
          style={{ padding: "10px 20px", backgroundColor: "#FF9800", color: "white", border: "none", borderRadius: "5px" }}
        >
          Reset
        </button>
      </div>
      
      <div style={{ marginTop: "20px" }}>
        <h4>Current State in Redux Store:</h4>
        <pre style={{ backgroundColor: "#f5f5f5", padding: "10px", borderRadius: "5px" }}>
          {JSON.stringify({ counter: { value: counterValue } }, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default SubChild1;