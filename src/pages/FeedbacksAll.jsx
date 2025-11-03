import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { Box, Typography, Card, CardContent } from "@mui/material";

const FeedbacksAll = () => {
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        // Query all feedbacks ordered by createdAt descending
        const q = query(collection(db, "feedbacks"), orderBy("createdAt", "desc"));
        const snapshot = await getDocs(q);
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setFeedbacks(list);
      } catch (error) {
        console.error("Error fetching feedbacks:", error);
      }
    };

    fetchFeedbacks();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        All Feedbacks
      </Typography>

      {feedbacks.length === 0 && <Typography>No feedbacks yet.</Typography>}

      {feedbacks.map(fb => (
        <Card key={fb.id} sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="subtitle1">
              Product: {fb.productName || "Unknown Product"}
            </Typography>
            <Typography variant="subtitle2">Name: {fb.name}</Typography>
            <Typography variant="body2">{fb.comment}</Typography>
            {fb.email && <Typography variant="caption">Email: {fb.email}</Typography>}
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default FeedbacksAll;
