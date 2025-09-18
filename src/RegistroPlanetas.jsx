import React, { useRef } from "react";
import { Typography, TextField, Button, Grid, Card, CardContent } from "@mui/material";

function RegistroPlanetas({ planetas, setPlanetas, volver }) {
    const nombreRef = useRef();
    const descripcionRef = useRef();

    const manejarRegistro = (e) => {
        e.preventDefault();
        const nombre = nombreRef.current.value.trim();
        const descripcion = descripcionRef.current.value.trim();
        if (!nombre || !descripcion) return;

        // Posición random distribuida
        let posicion;
        if (planetas.length % 3 === 0) {
            posicion = Math.floor(Math.random() * 500) + 500; // 500 a 999 km
        } else if (planetas.length % 3 === 1) {
            posicion = Math.floor(Math.random() * 1000) + 1000; // 1000 a 1999 km
        } else {
            posicion = Math.floor(Math.random() * 2000) + 2000; // 2000 a 3999 km
        }

        // 🔹 Actualización funcional para evitar pérdida de datos
        setPlanetas((prevPlanetas) => [
            ...prevPlanetas,
            { nombre, descripcion, posicion, descubierto: false }
        ]);

        nombreRef.current.value = "";
        descripcionRef.current.value = "";
    };

    return (
        <div>
            <Typography variant="h4" gutterBottom>
                🌍 Registro de Planetas
            </Typography>
            <form onSubmit={manejarRegistro}>
                <TextField
                    inputRef={nombreRef}
                    label="Nombre del planeta"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    required
                />
                <TextField
                    inputRef={descripcionRef}
                    label="Descripción"
                    variant="outlined"
                    fullWidth
                    margin="normal"
                    multiline
                    required
                />
                <Button type="submit" variant="contained" color="primary" sx={{ marginTop: 2 }}>
                    Registrar Planeta
                </Button>
            </form>

            <Button variant="outlined" sx={{ marginTop: 2 }} onClick={volver}>
                Volver al Panel de Control
            </Button>

            <Typography variant="h5" sx={{ marginTop: 3 }}>
                Planetas Registrados
            </Typography>
            <Grid container spacing={2} sx={{ marginTop: 1 }}>
                {planetas.map((p, i) => (
                    <Grid item key={i} xs={12} sm={6} md={4}>
                        <Card>
                            <CardContent>
                                <Typography variant="h6">{p.nombre}</Typography>
                                <Typography variant="body2">{p.descripcion}</Typography>
                                <Typography variant="caption">
                                    {p.descubierto ? "✅ Descubierto" : "❓ No descubierto"}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </div>
    );
}

export default RegistroPlanetas;