import React from "react";

const Filter = ({ count, sort, sortProducts, category, filterProducts }) => {
  return (
    <div className="content">
      <div className="filter">
        <div>Displaying {count} results</div>
        <div>
          {" "}
          Order{" "}
          <select value={sort} onChange={sortProducts}>
            <option value="title-desc">Name Desc</option>
            <option value="title">Name Asc</option>
            <option value="price-desc">Price Desc</option>
            <option value="price">Price Asc</option>
          </select>
        </div>
        <div>
          Filter{" "}
          <select value={category} onChange={filterProducts}>
            <option value="">All</option>
            <option value="electronics">Electronics</option>
            <option value="jewelery">Jewelry</option>
            <option value="men's clothing">Men's Clothing</option>
            <option value="women's clothing">Women's Clothing</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default Filter;
