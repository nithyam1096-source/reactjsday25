import { useState, useMemo } from "react";


const Search = () => {
const [query, setQuery] = useState("");
const data = ["React", "Redux", "Router", "JavaScript"];


const suggestions = useMemo(() => {
return data.filter(item => item.toLowerCase().includes(query.toLowerCase()));
}, [query]);


return (
<div>
<input value={query} onChange={e => setQuery(e.target.value)} />
<ul>
{suggestions.map(item => <li key={item}>{item}</li>)}
</ul>
</div>
);
};


export default Search;