import { Routes, Route } from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout.jsx";

import Home from "./pages/Home.jsx";
import Product from "./pages/Product.jsx";



import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
      </Route>



      {/*  */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}