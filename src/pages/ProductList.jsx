import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import { Card, CardContent, CardMedia, Typography, Button, Grid, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const snapshot = await getDocs(collection(db, "products"));
        const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProducts(list);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Grid container spacing={3}>
        {products.map(product => (
          <Grid item xs={12} sm={6} key={product.id}>
            <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
              {/* Fixed image height to make cards uniform */}
              {product.imageUrl && (
                <CardMedia
                  component="img"
                  image={product.imageUrl}
                  alt={product.name}
                  sx={{ height: 200, objectFit: "cover" }}
                />
              )}
              
              {/* Card content */}
              <CardContent sx={{ flexGrow: 1, minHeight: 140 }}>
                <Typography variant="h6" gutterBottom>
                  {product.name}
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                  ${product.price}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    mt: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {product.description}
                </Typography>
              </CardContent>

              {/* Button at the bottom */}
              <Box sx={{ p: 2, pt: 0 }}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => navigate(`/feedback/${product.id}`)}
                >
                  Buy
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ProductList;
