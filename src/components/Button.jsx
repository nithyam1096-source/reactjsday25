import React from "react";


const Button = ({ onClick }) => {
console.log("Button rendered");
return <button onClick={onClick}>Increment</button>;
};


export default React.memo(Button);