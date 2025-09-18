import React, { useState, useEffect } from "react";
import { Container, Typography, Button, Grid } from "@mui/material";
import RegistroPlanetas from "./RegistroPlanetas";

// 🔹 Función para cargar planetas desde localStorage al inicio
const cargarPlanetas = () => {
  const data = localStorage.getItem("planetas");
  if (data) return JSON.parse(data);
  return [];
};

function App() {
  const [pantalla, setPantalla] = useState("principal");
  const [distancia, setDistancia] = useState(0);
  const [combustible, setCombustible] = useState(0);
  const [volando, setVolando] = useState(false);
  const [planetas, setPlanetas] = useState(cargarPlanetas); // 🔹 Inicialización correcta
  const [intervalo, setIntervalo] = useState(null);

  // 🔹 Guardar planetas en localStorage cuando cambien
  useEffect(() => {
    localStorage.setItem("planetas", JSON.stringify(planetas));
  }, [planetas]);

  // Simulación de vuelo
  useEffect(() => {
    if (volando) {
      const id = setInterval(() => {
        setDistancia((d) => d + 10);
        setCombustible((c) => (c > 0 ? c - 1 : 0));
      }, 1000);
      setIntervalo(id);
      return () => clearInterval(id);
    }
  }, [volando]);

  const despegar = () => {
    if (combustible <= 0) setCombustible(100);
    setVolando(true);
  };

  const aterrizar = () => {
    const planetaCercano = planetas.find(
      (p) => Math.abs(p.posicion - distancia) <= 50
    );

    if (planetaCercano) {
      clearInterval(intervalo);
      setVolando(false);
      setDistancia(planetaCercano.posicion);

      // Marcar como descubierto
      setPlanetas((prev) =>
        prev.map((p) =>
          p.posicion === planetaCercano.posicion
            ? { ...p, descubierto: true }
            : p
        )
      );

      // Recargar combustible
      const recarga = setInterval(() => {
        setCombustible((c) => {
          if (c < 100) return c + 2;
          clearInterval(recarga);
          return 100;
        });
      }, 500);
    } else {
      alert("❌ No hay planetas cercanos para aterrizar.");
    }
  };

  return (
    <Container sx={{ padding: 4 }}>
      {pantalla === "principal" && (
        <>
          <Typography variant="h3" gutterBottom>🚀 Panel de Control</Typography>
          <Typography variant="h5">Distancia: {distancia} km</Typography>
          <Typography variant="h5">Combustible: {combustible}%</Typography>

          <Grid container spacing={2} sx={{ marginTop: 2 }}>
            <Grid item>
              <Button variant="contained" onClick={despegar} disabled={volando}>
                Despegar
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="contained"
                color="secondary"
                onClick={aterrizar}
                disabled={!volando}
              >
                Aterrizar
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                onClick={() => setPantalla("registro")}
              >
                Ir a Registro de Planetas
              </Button>
            </Grid>
          </Grid>

          <Typography variant="h5" sx={{ marginTop: 3 }}>🪐 Planetas descubiertos</Typography>
          <ul>
            {planetas.filter((p) => p.descubierto).map((p, i) => (
              <li key={i}>
                {p.nombre} – Posición: {p.posicion} km – ✅ Descubierto
              </li>
            ))}
          </ul>
        </>
      )}

      {pantalla === "registro" && (
        <RegistroPlanetas
          planetas={planetas}
          setPlanetas={setPlanetas}
          volver={() => setPantalla("principal")}
        />
      )}
    </Container>
  );
}

export default App;