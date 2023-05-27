import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductListing from "./components/ProductListing";
import ProductDetail from "./components/ProductDetail";
import ShoppingCart from "./components/ShoppingCart";
import Orders from "./components/Orders";
import OrderForm from "./components/OrderForm";

function App() {
  return (
    <div>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<ProductListing />} exact />
          <Route path="/shopping-cart" element={<ShoppingCart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/order-form" element={<OrderForm />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route>404 Not Found</Route>
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
