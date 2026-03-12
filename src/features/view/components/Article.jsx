import {
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Divider,
  Box,
  Stack,
  Chip
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import FavoriteIcon from "@mui/icons-material/Favorite";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import { useShopping } from "../../auth/hooks/useShopping";
import { useFavorites } from "../hooks/useFavorites";

export const Article = () => {
  const { addCart } = useShopping();
  const { toggleFavorite, isFavorite } = useFavorites();

  const products = [
    { 
      id: 1, 
      img: "macbook.webp", 
      name: "MacBook Pro M3", 
      price: "$4.500.000",
      specs: ["M3 Chip", "16GB RAM", "512GB SSD"],
      badge: "Nuevo",
      category: "Laptop"
    },
    { 
      id: 2, 
      img: "dell15.jpg", 
      name: "Dell XPS 15", 
      price: "$4.000.000",
      specs: ["Intel i9", "32GB RAM", "1TB SSD"],
      badge: "Recomendado",
      category: "Laptop"
    },
    { 
      id: 3, 
      img: "iphone.webp", 
      name: "iPhone 15 Pro", 
      price: "$3.400.000",
      specs: ["A17 Pro", "256GB", "Titanio"],
      badge: "Más vendido",
      category: "Smartphone"
    },
    { 
      id: 4, 
      img: "s24.webp", 
      name: "Samsung S24 Ultra", 
      price: "$5.000.000",
      specs: ["Snapdragon 8 Gen 3", "512GB", "200MP"],
      category: "Smartphone"
    },
    { 
      id: 5, 
      img: "ipad.jpg", 
      name: "iPad Pro 12.9", 
      price: "$2.500.000",
      specs: ["Chip M2", "256GB", "Liquid Retina"],
      badge: "Oferta",
      category: "Tablet"
    },
    { 
      id: 6, 
      img: "watch.webp", 
      name: "Apple Watch Ultra", 
      price: "$2.000.000",
      specs: ["GPS + Cellular", "49mm", "Titanio"],
      category: "Wearable"
    },
    { 
      id: 7, 
      img: "air2.webp", 
      name: "AirPods Max", 
      price: "$1.500.000",
      specs: ["Cancelación ruido", "Audio espacial", "40h batería"],
      category: "Audio"
    },
    { 
      id: 8, 
      img: "asus.webp", 
      name: "ASUS ROG Zephyrus", 
      price: "$8.000.000",
      specs: ["RTX 4080", "32GB RAM", "240Hz"],
      badge: "Gaming",
      category: "Laptop"
    }
  ];

  return (
    <main>
      {/* HERO SIMPLE */}
      <Box
        sx={{
          bgcolor: "#1976d2",
          height: { xs: "40vh", md: "50vh" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "white",
          px: 2
        }}
      >
        <Box>
          <Typography variant="h2" component="h1" fontWeight="bold" gutterBottom>
            Tech Shop
          </Typography>
          <Typography variant="h5" sx={{ opacity: 0.9 }}>
            Productos tecnológicos de última generación
          </Typography>
        </Box>
      </Box>

      {/* LISTA DE PRODUCTOS */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Typography variant="h4" component="h2" fontWeight="bold" textAlign="center" mb={4}>
          Nuestros Productos
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              md: "repeat(3, 1fr)",
              lg: "repeat(4, 1fr)"
            },
            gap: 3
          }}
        >
          {products.map((product) => {
            const favorite = isFavorite(product.id);

            return (
              <Card
                key={product.id}
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: 2,
                  transition: "0.3s",
                  position: "relative",
                  "&:hover": { 
                    transform: "translateY(-5px)", 
                    boxShadow: 5
                  }
                }}
              >
                {/* Badge si existe */}
                {product.badge && (
                  <Chip
                    label={product.badge}
                    color="primary"
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 10,
                      left: 10,
                      zIndex: 1,
                      fontWeight: "bold"
                    }}
                  />
                )}

                <CardMedia
                  component="img"
                  image={`/img/${product.img}`}
                  alt={product.name}
                  sx={{ height: 180, objectFit: "cover" }}
                />

                <CardContent>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    {product.name}
                  </Typography>

                  <Typography variant="h6" color="primary" gutterBottom>
                    {product.price}
                  </Typography>

                  <Stack spacing={0.5} sx={{ mb: 2 }}>
                    {product.specs.map((spec, index) => (
                      <Typography key={index} variant="body2" color="text.secondary">
                        • {spec}
                      </Typography>
                    ))}
                  </Stack>

                  <Stack spacing={1}>
                    <Button
                      variant="contained"
                      fullWidth
                      startIcon={<ShoppingCartIcon />}
                      onClick={() => addCart(product)}
                      size="small"
                    >
                      Comprar
                    </Button>

                    <Button
                      variant={favorite ? "contained" : "outlined"}
                      startIcon={favorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
                      fullWidth
                      onClick={() => toggleFavorite(product)}
                      size="small"
                      color={favorite ? "error" : "primary"}
                    >
                      {favorite ? "Guardado" : "Favoritos"}
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Box>

        <Divider sx={{ my: 6 }} />
      </Container>
    </main>
  );
};