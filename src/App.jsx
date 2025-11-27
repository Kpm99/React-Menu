import data from "./data";
import Menu from "./components/Menu";
import Categories from "./components/Categories";
import { useState } from "react";
const App = () => {
  const [filter, setFilter] = useState("All");
  return (
    <div>
      <Categories setFilter={setFilter} />
      <div className="section-center">
        {data.map((i) => {
          console.log("filter", filter);
          return filter == "All" ? (
            <Menu i={i} />
          ) : i.category == filter ? (
            <Menu i={i} />
          ) : null;
        })}
      </div>
    </div>
  );
};
export default App;
