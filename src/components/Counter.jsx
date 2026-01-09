import { useState, useCallback } from "react";
import Button from "./Button";


const Counter = () => {
const [count, setCount] = useState(0);


const increment = useCallback(() => {
setCount(prev => prev + 1);
}, []);


return (
<div>
<h2>Count: {count}</h2>
<Button onClick={increment} />
</div>
);
};


export default Counter;