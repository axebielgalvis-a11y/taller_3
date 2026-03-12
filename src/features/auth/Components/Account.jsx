import {
  Container,
  Card,
  CardContent,
  Typography,
  Avatar,
  TextField,
  Button,
  Box,
  Stack,
  InputAdornment,
  Snackbar,
  Alert,
  LinearProgress,
  Divider
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import UploadIcon from "@mui/icons-material/Upload";
import SaveIcon from "@mui/icons-material/Save";
import DeleteIcon from "@mui/icons-material/Delete";
import WifiIcon from "@mui/icons-material/Wifi";
import WifiOffIcon from "@mui/icons-material/WifiOff";

import { useAccount } from "../hooks/useAccount";

export const Account = () => {
  const {
    user,
    form,
    errors,
    snackbar,
    isOnline,
    handleChange,
    handleImage,
    saveUser,
    deleteUser,
    closeSnackbar
  } = useAccount();

  const handleSubmit = (e) => {
    e.preventDefault();
    saveUser();
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      
      {/* Título */}
      <Typography variant="h4" component="h1" fontWeight="bold" textAlign="center" gutterBottom>
        Mi Cuenta
      </Typography>
      
      <Typography variant="body2" color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
        {user ? "Edita tu información" : "Crea tu cuenta"}
      </Typography>

      {/* Tarjeta principal */}
      <Card sx={{ borderRadius: 2 }}>
        <CardContent>
          
          {/* Avatar y estado */}
          <Box sx={{ textAlign: "center", mb: 3 }}>
            <Avatar
              src={form.image || user?.image || ""}
              alt={form.name || user?.name || "Usuario"}
              sx={{
                width: 80,
                height: 80,
                mx: "auto",
                mb: 1,
                bgcolor: "primary.main"
              }}
            >
              {!form.image && !user?.image && <PersonIcon sx={{ fontSize: 40 }} />}
            </Avatar>

            <Typography variant="h6" fontWeight="bold">
              {form.name || user?.name || "Invitado"}
            </Typography>
            
            <Typography variant="body2" color="text.secondary" gutterBottom>
              {form.email || user?.email || "correo@ejemplo.com"}
            </Typography>

            {/* Estado */}
            <Box 
              sx={{ 
                display: "inline-flex", 
                alignItems: "center", 
                gap: 0.5,
                bgcolor: isOnline ? "#e8f5e8" : "#ffebee",
                px: 2,
                py: 0.5,
                borderRadius: 2,
                mt: 1
              }}
            >
              {isOnline ? (
                <>
                  <WifiIcon sx={{ fontSize: 16, color: "success.main" }} />
                  <Typography variant="caption" color="success.main" fontWeight="bold">
                    En línea
                  </Typography>
                </>
              ) : (
                <>
                  <WifiOffIcon sx={{ fontSize: 16, color: "error.main" }} />
                  <Typography variant="caption" color="error.main" fontWeight="bold">
                    Sin conexión
                  </Typography>
                </>
              )}
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />

          {/* Formulario */}
          <Box component="form" onSubmit={handleSubmit}>
            <Stack spacing={2}>
              
              {/* Nombre */}
              <TextField
                label="Nombre completo"
                name="name"
                value={form.name}
                onChange={handleChange}
                fullWidth
                size="small"
                error={!!errors.name}
                helperText={errors.name}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon fontSize="small" color="action" />
                    </InputAdornment>
                  )
                }}
              />

              {/* Email */}
              <TextField
                label="Correo electrónico"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                fullWidth
                size="small"
                error={!!errors.email}
                helperText={errors.email}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon fontSize="small" color="action" />
                    </InputAdornment>
                  )
                }}
              />

              {/* Contraseña */}
              <TextField
                label="Contraseña"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                fullWidth
                size="small"
                error={!!errors.password}
                helperText={errors.password || "Mínimo 8 caracteres"}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon fontSize="small" color="action" />
                    </InputAdornment>
                  )
                }}
              />

              {/* Subir imagen */}
              <Button
                variant="outlined"
                component="label"
                startIcon={<UploadIcon />}
                fullWidth
                size="small"
              >
                {form.image ? "✓ Foto seleccionada" : "Subir foto"}
                <input hidden type="file" accept="image/*" onChange={(e) => handleImage(e, "image")} />
              </Button>
              {form.image && (
                <LinearProgress variant="determinate" value={100} sx={{ height: 4 }} />
              )}

              {/* Subir fondo */}
              <Button
                variant="outlined"
                component="label"
                startIcon={<UploadIcon />}
                fullWidth
                size="small"
              >
                {form.background ? "✓ Fondo seleccionado" : "Subir fondo"}
                <input hidden type="file" accept="image/*" onChange={(e) => handleImage(e, "background")} />
              </Button>
              {form.background && (
                <LinearProgress variant="determinate" value={100} sx={{ height: 4 }} />
              )}

              {/* Botones */}
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={<SaveIcon />}
                  fullWidth
                >
                  {user ? "Actualizar" : "Registrarse"}
                </Button>

                {user && (
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteIcon />}
                    onClick={deleteUser}
                  >
                    Eliminar
                  </Button>
                )}
              </Stack>
            </Stack>
          </Box>
        </CardContent>
      </Card>

      {/* Notificaciones */}
      <Snackbar 
        open={snackbar.open} 
        autoHideDuration={3000} 
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity="success" variant="filled" sx={{ borderRadius: 2 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};