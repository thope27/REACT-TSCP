import React from "react";

/*
  Step 1:
  Create an interface to define the props type.
  This component expects a prop called 'name'
  and its value must be a string.
*/
interface GreetingProps {
  name: string;
}

/*
  Step 2:
  Create the functional component using React.FC.
  The component receives props of type GreetingProps.
*/
const Greeting: React.FC<GreetingProps> = ({ name }) => {

  /*
    Step 3:
    Return JSX that displays the greeting message.
  */
  return (
    <div>
      Hello, {name}!
    </div>
  );
};

/*
  Step 4:
  Export the component so it can be used in other files.
*/
export default Greeting;