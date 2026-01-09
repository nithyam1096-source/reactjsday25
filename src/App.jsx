// import { useDispatch, useSelector } from "react-redux";
// import { fetchUsers, simpleThunk } from "./features/users/userThunk";
// import { fetchQuote } from "./features/quotes/quoteThunk";
// import { fetchJoke } from "./features/jokes/jokeThunk";
// import { fetchWeather } from "./features/weather/weatherThunk";

// function App() {
//   const dispatch = useDispatch();
//   const { data, loading, error } = useSelector((state) => state.users);

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Day 23 tasks</h1>
//       <h1>Redux Thunk Demo</h1>

//       <button onClick={() => dispatch(simpleThunk())}>
//         Simple Thunk
//       </button>

//       <button onClick={() => dispatch(fetchUsers())}>
//         Fetch Users
//       </button>

//       <button onClick={() => dispatch(fetchQuote())}>
//         Get Quote
//       </button>

//       <button onClick={() => dispatch(fetchJoke())}>
//         Get Joke
//       </button>

//       <button onClick={() => dispatch(fetchWeather("Delhi"))}>
//         Get Weather
//       </button>

//       {loading && <p>Loading...</p>}
//       {error && <p>{error}</p>}

//       <ul>
//         {data.map((user) => (
//           <li key={user.id}>{user.name}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default App;
// import ErrorBoundary from "./components/ErrorBoundary";
// import ErrorThrower from "./components/ErrorThrower";
// import TryCatchExample from "./components/TryCatchExample";
// import AsyncError from "./components/AsyncError";

// import CounterError from "./projects/CounterError";
// import UserApiError from "./projects/UserApiError";
// import FormError from "./projects/FormError";
// import JokeError from "./projects/JokeError";

// export default function App() {
//   return (
//     <div style={{ padding: 20 }}>
//       <h1>day24 tasks and miniprojects</h1>
//       <h1>Error Boundary Demo</h1>

//       <ErrorBoundary message="Crash Component Failed">
//         <ErrorThrower />
//       </ErrorBoundary>

//       <TryCatchExample />
//       <AsyncError />

//       <ErrorBoundary message="Counter Error">
//         <CounterError />
//       </ErrorBoundary>

//       <ErrorBoundary message="User API Error">
//         <UserApiError />
//       </ErrorBoundary>

//       <FormError />

//       <ErrorBoundary message="Joke API Error">
//         <JokeError />
//       </ErrorBoundary>
//     </div>
//   );
// }
import FilterList from "./components/FilterList";
import Counter from "./components/Counter";
import Search from "./components/Search";
import HeavyCalc from "./components/HeavyCalc";

import Button from "./components/Button";

function App() {
return (
<div>
  <h1>Day25 miniprojects</h1>
<FilterList />
<Counter />
<Search />
<HeavyCalc />
<Button/>
</div>
);
}


export default App;