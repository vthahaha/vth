import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserPage from "../pages/UserPage";
import Products from "../pages/Products";

const UserPage = () => {
  return <div>User Page</div>;
};

const ProductPage = () => {
  return <div>Product Page</div>;
};

const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserPage />} />
        <Route path="/products" element={<Products />} />
      </Routes>
    </Router>
  );
};

export default AppRouter;