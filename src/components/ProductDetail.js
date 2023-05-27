import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { setSelectedProduct, removeSelectedProduct, setError } from "../redux/actions/productActions";
import { addToCart } from "../redux/actions/cartActions";
import Button from "./Button";
import { Link } from "react-router-dom";

const ProductDetails = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.products.allProducts);
  const product = useSelector((state) => state.products.selectedProduct);
  const productId = useParams().productId;
  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  useEffect(() => {
    try {
      const fetchProductDetail = () => {
        let data = products.filter((product) => {
          if (product._id === productId) {
            return true;
          }
          return false;
        });
        if (data.length > 0) {
          dispatch(setSelectedProduct(data[0]));
        } else {
          dispatch(setSelectedProduct(null));
        }
      };
      if (!product) {
        fetchProductDetail();
      }
    } catch (err) {
      dispatch(setError(err.toString()));
    }
  }, [productId, dispatch, product, products]);

  useEffect(() => {
    return () => {
      dispatch(removeSelectedProduct());
    };
  }, [dispatch]);

  const error = useSelector((state) => state.products.error);

  return (
    <div className="content content-inner">
      {error && <div>Error: {error}</div>}
      {!product ? (
        <div>Loading...</div>
      ) : (
        <div>
          <div>
            <div>
              <div className="product-detail-image-outer">
                <img alt={"product-image-" + productId} src={product.image} className="product-detail-image" />
              </div>
              <div>
                <h1>
                  {product.title} ({product.category})
                </h1>
                <h2>
                  <div className="teal-tag">${product.price}</div>
                </h2>
                <p>{product.description}</p>
              </div>
              <Link to={"/"}>
                <Button tabIndex="1">Return to Shop</Button>
              </Link>
              <Button onClick={(e) => handleAddToCart()} tabIndex="0" style={{ marginLeft: "10px" }}>
                Add to Cart
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
