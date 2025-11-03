import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { db, serverTimestamp } from "../firebase";
import { collection, addDoc, doc, getDoc } from "firebase/firestore";
import { Box, Typography, TextField, Button } from "@mui/material";

const FeedbackForm = () => {
  const { productId } = useParams();
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      // fetch product name
      const productDoc = await getDoc(doc(db, "products", productId));
      const productName = productDoc.exists() ? productDoc.data().name : "Unknown Product";

      await addDoc(collection(db, "feedbacks"), {
        productId,
        productName,
        ...data,
        createdAt: serverTimestamp(),
      });

      reset();
      alert("Thanks for your feedback!");
      navigate(`/product/${productId}/feedbacks`);
    } catch (error) {
      console.error("Error submitting feedback:", error);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 5 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Your Feedback</Typography>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField label="Name" fullWidth sx={{ mb: 2 }} {...register("name", { required: true })} />
        <TextField label="Email" type="email" fullWidth sx={{ mb: 2 }} {...register("email")} />
        <TextField label="Comment" multiline rows={4} fullWidth sx={{ mb: 2 }} {...register("comment", { required: true })} />
        <Button type="submit" variant="contained">Submit</Button>
      </form>
    </Box>
  );
};

export default FeedbackForm;
