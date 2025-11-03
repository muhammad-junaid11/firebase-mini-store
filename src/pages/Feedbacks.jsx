import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs, query, where, orderBy } from "firebase/firestore";
import { Box, Typography, Card, CardContent } from "@mui/material";

const Feedbacks = () => {
  const { productId } = useParams();
  const [feedbacks, setFeedbacks] = useState([]);
  const [productName, setProductName] = useState("");

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        // fetch all feedbacks for this product
        const q = query(
          collection(db, "feedbacks"),
          where("productId", "==", productId)
          // temporarily skip orderBy to avoid Firestore index issue
        );

        const snapshot = await getDocs(q);
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setFeedbacks(list);

        // set product name from first feedback
        if (list.length > 0) setProductName(list[0].productName);
      } catch (error) {
        console.error("Error fetching feedbacks:", error);
      }
    };

    fetchFeedbacks();
  }, [productId]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Feedbacks {productName && `for ${productName}`}
      </Typography>

      {feedbacks.length === 0 && <Typography>No feedbacks yet.</Typography>}

      {feedbacks.map(fb => (
        <Card key={fb.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="subtitle1">{fb.name}</Typography>
            <Typography variant="body2">{fb.comment}</Typography>
            {fb.email && <Typography variant="caption">{fb.email}</Typography>}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default Feedbacks;
