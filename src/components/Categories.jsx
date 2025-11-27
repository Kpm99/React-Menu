import React from "react";
import data from "../data";
const Categories = ({setFilter}) => {
  const getUniqueObjects = (arr, key) => {
    const seen = new Set();
    return arr.filter((obj) => {
      const keyValue = obj[key];
      if (seen.has(keyValue)) {
        return false;
      } else {
        seen.add(keyValue);
        return true;
      }
    });
  };
  let array = getUniqueObjects(data ,'category');
  array.unshift({id:array.length,category:'All'})
  console.log("array",array);
  
  return (
    <div className="menu">
      <h3 className="title">Our Menu</h3>
      <div className="title-underline">

      </div>
      <div className="btn-container">
        {array.map((i) => {
          return <button className="btn" onClick={()=>setFilter(i.category)}>{i.category}</button>;
        })}
      </div>
    </div>
  );
};

export default Categories;
