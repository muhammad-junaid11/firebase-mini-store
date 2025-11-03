import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { TextField, Button, Box, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false); // <-- new state

  const onSubmit = async (data) => {
    try {
      setLoading(true); // disable button
      await addDoc(collection(db, "products"), data);
      reset();
      navigate("/");
    } catch (error) {
      console.error("Error adding product:", error);
    } finally {
      setLoading(false); // re-enable button
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 5 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Add New Product
      </Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="Product Name"
          fullWidth
          sx={{ mb: 2 }}
          {...register("name", { required: true })}
        />
        <TextField
          label="Price"
          type="number"
          fullWidth
          sx={{ mb: 2 }}
          {...register("price", { required: true })}
        />
        <TextField
          label="Description"
          fullWidth
          sx={{ mb: 2 }}
          {...register("description")}
        />
        <TextField
          label="Image URL"
          fullWidth
          sx={{ mb: 2 }}
          {...register("imageUrl")}
        />

        <Button
          type="submit"
          variant="contained"
          fullWidth
          disabled={loading} // <-- disables when submitting
        >
          {loading ? "Adding..." : "Add Product"} {/* <-- feedback text */}
        </Button>
      </form>
    </Box>
  );
};

export default AddProduct;
