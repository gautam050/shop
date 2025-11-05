import React, { useState, useEffect } from "react";

const FilterBar = ({ categories, maxPrice, onCategory, onPrice }) => {
  const [category, setCategory] = useState("all");
  const [price, setPrice] = useState(maxPrice);

  useEffect(() => {
    onCategory(category);
  }, [category]);

  useEffect(() => {
    onPrice([0, Number(price)]);
  }, [price]);

  return (
    <div className="filter-bar">
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <div>
        <label>Max ₹{price}</label>
        <input
          type="range"
          min="0"
          max={maxPrice}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>
    </div>
  );
};

export default FilterBar;
