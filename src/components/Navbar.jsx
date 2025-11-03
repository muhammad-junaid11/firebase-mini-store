import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <AppBar position="fixed" sx={{ backgroundColor: "primary.main"}}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Product Store
        </Typography>
        <Button color="inherit" onClick={() => navigate("/")}>
          Products
        </Button>
        <Button color="inherit" onClick={() => navigate("/add-product")}>
          Add Product
        </Button>
        <Button color="inherit" onClick={() => navigate("/feedbacks")}>
  Feedbacks
</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
