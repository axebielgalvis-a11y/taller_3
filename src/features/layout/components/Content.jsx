import {
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Box,
  Stack
} from "@mui/material";

import GitHubIcon from "@mui/icons-material/GitHub";
import LaptopIcon from "@mui/icons-material/Laptop";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import TabletIcon from "@mui/icons-material/Tablet";

import { Link as RouterLink } from "react-router-dom";

export const Content = () => {

  const products = [
    { img: "/img/macbook.webp", name: "MacBook Pro M3", price: "$4.500.000" },
    { img: "/img/dell15.jpg", name: "Dell XPS 15", price: "$4.000.000" },
    { img: "/img/iphone.webp", name: "iPhone 15 Pro", price: "$3.400.000" },
    { img: "/img/s24.webp", name: "Samsung S24 Ultra", price: "$5.000.000" },
  ];

  return (

    <main>

      {/* HERO */}

      <Box
        component="section"
        aria-labelledby="hero-title"
        sx={{
          position: "relative",
          height: { xs: "60vh", md: "80vh" },
          overflow: "hidden"
        }}
      >

        <Box
          component="img"
          src="/img/fondo.avif"
          loading="eager"
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover"
          }}
        />

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(25,118,210,0.3) 100%)"
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",
            color: "white",
            px: 2
          }}
        >

          <Typography
            id="hero-title"
            variant="h3"
            component="h1"
            fontWeight="bold"
          >
            Tecnología que transforma tu mundo
          </Typography>

          <Typography
            component="p"
            sx={{ mt: 2, maxWidth: 600 }}
          >
            Descubre lo último en dispositivos electrónicos con el mejor rendimiento
            y la tecnología más avanzada del mercado.
          </Typography>

          <Button
            variant="contained"
            size="large"
            component={RouterLink}
            to="/shopping"
            sx={{ mt: 4 }}
          >
            Comprar ahora
          </Button>

        </Box>

      </Box>

      {/* CARACTERISTICAS */}

      <Container
        component="section"
        aria-labelledby="features-title"
        sx={{ py: 8 }}
      >

        <Typography
          id="features-title"
          variant="h4"
          component="h2"
          textAlign="center"
          fontWeight="bold"
          mb={5}
        >
          Características
        </Typography>

        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={6}
          justifyContent="center"
          textAlign="center"
        >

          <Box>

            <LaptopIcon sx={{ fontSize: 40, mb: 1, color: "#1976d2" }} aria-hidden />

            <Typography component="h3" fontWeight="bold">
              Alto rendimiento
            </Typography>

            <Typography color="text.secondary">
              Equipos con los procesadores más potentes del mercado.
            </Typography>

          </Box>

          <Box>

            <SmartphoneIcon sx={{ fontSize: 40, mb: 1, color: "#1976d2" }} aria-hidden />

            <Typography component="h3" fontWeight="bold">
              Última tecnología
            </Typography>

            <Typography color="text.secondary">
              Smartphones con las características más innovadoras.
            </Typography>

          </Box>

          <Box>

            <TabletIcon sx={{ fontSize: 40, mb: 1, color: "#1976d2" }} aria-hidden />

            <Typography component="h3" fontWeight="bold">
              Versatilidad
            </Typography>

            <Typography color="text.secondary">
              Tablets para trabajo y entretenimiento sin límites.
            </Typography>

          </Box>

        </Stack>

      </Container>

      {/* PRODUCTOS */}

      <Container
        component="section"
        aria-labelledby="products-title"
        sx={{ pb: 8 }}
      >

        <Typography
          id="products-title"
          variant="h4"
          component="h2"
          fontWeight="bold"
          textAlign="center"
          mb={4}
        >
          Productos destacados
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 3,
            overflowX: "auto",
            pb: 2,
            scrollSnapType: "x mandatory",
            "&::-webkit-scrollbar": { display: "none" }
          }}
        >

          {products.map((product) => (

            <Card
              key={product.name}
              sx={{
                minWidth: 280,
                flexShrink: 0,
                borderRadius: 3,
                scrollSnapAlign: "start",
                transition: "0.25s",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: 6
                }
              }}
            >

              <CardMedia
                component="img"
                image={product.img}
                alt={product.name}
                loading="lazy"
                sx={{
                  height: 220,
                  objectFit: "cover"
                }}
              />

              <CardContent>

                <Typography component="h3" variant="h6">
                  {product.name}
                </Typography>

                <Typography color="text.secondary">
                  Precio: {product.price}
                </Typography>

                <Button
                  fullWidth
                  variant="contained"
                  sx={{ mt: 2 }}
                  component={RouterLink}
                  to="/shopping"
                >
                  Ver producto
                </Button>

              </CardContent>

            </Card>

          ))}

        </Box>

      </Container>

      {/* REPOSITORIO */}

      <Box
        component="section"
        aria-labelledby="repo-title"
        sx={{
          py: 10,
          px: 2,
          textAlign: "center",
          background: "linear-gradient(135deg,#0f172a,#1e293b)",
          color: "white"
        }}
      >

        <Container maxWidth="md">

          <Stack spacing={3} alignItems="center">

            <GitHubIcon sx={{ fontSize: 50 }} aria-hidden />

            <Typography
              id="repo-title"
              variant="h4"
              component="h2"
              fontWeight="bold"
            >
              Repositorio de la Web
            </Typography>

            <Typography sx={{ maxWidth: 600 }}>
              Este proyecto es una tienda de tecnología desarrollada con React,
              Vite y Material UI.
            </Typography>

            <Button
              component="a"
              variant="contained"
              size="large"
              startIcon={<GitHubIcon />}
              href="https://github.com/fauriorrego-create/Taller-3-Tienda-De-Autos"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                mt: 2,
                px: 4,
                py: 1.5,
                fontWeight: "bold",
                borderRadius: 3,
                background: "#24292e",
                "&:hover": { background: "#000" }
              }}
            >
              Ver repositorio en GitHub
            </Button>

          </Stack>

        </Container>

      </Box>

    </main>
  );
};