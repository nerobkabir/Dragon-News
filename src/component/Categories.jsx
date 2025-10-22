import React, { use } from "react";
import { NavLink } from "react-router-dom";

const data = fetch("/categories.json").then((res) => res.json());

const Categories = () => {
  const use_data = use(data);
  return (
    <div>
      <h1 className="font-bold">All Categories ({use_data.length})</h1>
      <div className="grid grid-cols-1 mt-3 gap-3">
        {use_data.map((data) => (
          <NavLink
            key={data.id}
            className={({ isActive }) =>
              `btn ${isActive ? "bg-blue-700" : "bg-blue-500"} text-white`
            }
            to={`/data/${data.id}`}
          >
            {data.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
};

export default Categories;
