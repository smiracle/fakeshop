import React, { useEffect } from "react";
import { fetchProducts } from "../redux/actions/productActions";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import Filter from "./Filter";
import { setFilter, setSort } from "../redux/actions/productActions";

const ProductListing = () => {
  const dispatch = useDispatch();
  let counter = 0;
  const products = useSelector((state) => state.products.allProducts);
  const category = useSelector((state) => state.products.filter);
  const sort = useSelector((state) => state.products.sort);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const getSortFunction = (sortString) => {
    switch (sortString) {
      case "title-desc":
        return (a, b) => (a.title < b.title ? -1 : 1);
      case "title":
        return (a, b) => (b.title < a.title ? -1 : 1);
      case "price-desc":
        return (a, b) => b.price - a.price;
      case "price":
        return (a, b) => a.price - b.price;
      default:
        throw new Error("Unknown sort value");
    }
  };

  const sortProducts = (e) => {
    dispatch(setSort(e.target.value));
  };
  const filterProducts = (e) => {
    dispatch(setFilter(e.target.value));
  };

  const getFilteredAndSortedResults = () => {
    let results = [];
    if (products && products.length > 0) {
      results = products
        .filter((product) => {
          if (category === "" || product.category === category) {
            return true;
          }
          return false;
        })
        .sort(getSortFunction(sort));
    }

    counter = results.length;
    return results;
  };

  const renderList = getFilteredAndSortedResults().map((product, index) => {
    const { _id, title, image, price, category } = product;
    return (
      <div className="col one" key={index}>
        <Link to={`product/${_id}`}>
          <div className="product-card two">
            <div>
              <img className="card-image" src={image} alt={title} />
            </div>
            <div>
              <div>{title}</div>
              <div className="card-price">$ {price}</div>
              <div className="card-category">{category}</div>
            </div>
          </div>
        </Link>
      </div>
    );
  });

  return (
    <div>
      <Filter
        count={counter}
        category={category}
        sort={sort}
        filterProducts={filterProducts}
        sortProducts={sortProducts}
      ></Filter>
      <div className="product-listing">
        <div className="flex-grid-thirds product-listing-inner">
          {renderList}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;
