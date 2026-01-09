import { useState, useMemo } from "react";


const FilterList = () => {
const [search, setSearch] = useState("");
const items = ["Apple", "Banana", "Orange", "Grapes"];


const filteredItems = useMemo(() => {
return items.filter(item =>
item.toLowerCase().includes(search.toLowerCase())
);
}, [search]);


return (
<div>
<input value={search} onChange={e => setSearch(e.target.value)} />
<ul>
{filteredItems.map(item => <li key={item}>{item}</li>)}
</ul>
</div>
);
};


export default FilterList;