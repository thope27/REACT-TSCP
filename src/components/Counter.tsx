import React, { useState } from "react";

/*
  Step 1:
  Create a functional component named Counter.
*/

const Counter: React.FC = () => { 

    /*
    Step 2:
    Create a state variable called 'count'.

    count      -> current state value
    setCount   -> function used to update the state

    The initial value is 0.
    TypeScript ensures this state is a number.
  */



  const [count, setCount] = useState<number>(0);


    /*
    Step 3:
    Create a function to increase the count value by 1.
  */

  const increment = () => {
    setCount(count + 1);
  };
  /*
    Step 4:
    Return the JSX UI.
  */

  return (
    <div>
         {/* Display the current count value */}
      <h2>Count: {count}</h2>

      {/* Button to trigger increment function */}
      <button onClick={increment} >
        Increment
      </button>
    </div>
  );
};


/*
  Step 5:
  Export the component.
*/
export default Counter;