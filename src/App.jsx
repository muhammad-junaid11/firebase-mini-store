import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CssBaseline, Box } from "@mui/material";

import "./App.css";
import ProductList from "./pages/ProductList";
import AddProduct from "./pages/AddProduct";
import FeedbackForm from "./pages/FeedbackForm";
import Feedbacks from "./pages/Feedbacks";
import Navbar from "./components/Navbar";
import FeedbacksAll from "./pages/FeedbacksAll";

function App() {
  return (
    <Router>
      {/* Reset default browser styles and enable MUI baseline */}
      <CssBaseline />

      {/* Top navigation bar */}
      <Navbar />

      {/* Main content (add top margin so it doesn’t hide under AppBar) */}
      <Box sx={{ mt: 10, p: 2 }}>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/feedback/:productId" element={<FeedbackForm />} />
          <Route path="/feedbacks" element={<FeedbacksAll />} />
          <Route path="/product/:productId/feedbacks" element={<Feedbacks />} />
        </Routes>
      </Box>
    </Router>
  );
}

export default App;
