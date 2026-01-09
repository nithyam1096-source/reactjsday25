import { useState, useMemo } from "react";


const HeavyCalc = () => {
const [num, setNum] = useState(0);


const result = useMemo(() => {
let total = 0;
for (let i = 0; i < 1e7; i++) total += i;
return total + Number(num);
}, [num]);


return (
<div>
<input type="number" onChange={e => setNum(e.target.value)} />
<h3>Result: {result}</h3>
</div>
);
};


export default HeavyCalc;