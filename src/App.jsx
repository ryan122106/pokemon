import {
  Button,
  Card,
  CardContent,
  Typography,
  Box,
  LinearProgress,
  Grid,
} from "@mui/material";

import React, { useState } from "react";

const pokemon = [
  { id: 1, name: "Pikachu", type: "Electric", power: 82 },
  { id: 2, name: "Charizard", type: "Fire", power: 94 },
  { id: 3, name: "Squirtle", type: "Water", power: 78 },
  { id: 4, name: "Mewtwo", type: "Psychic", power: 99 },
  { id: 5, name: "Bulbasaur", type: "Grass", power: 80 },
  { id: 6, name: "Bulba", type: "Grass", power: 23 },
];

const typeColors = {
  Electric: "#FFD54F",
  Fire: "#FF7043",
  Water: "#42A5F5",
  Grass: "#66BB6A",
  Psychic: "#AB47BC",
};

function App() {
  const [selectedType, setSelectedType] = useState("All");

  const types = ["All", ...new Set(pokemon.map((p) => p.type))];

  const typeCounts = pokemon.reduce((acc, p) => {
    acc[p.type] = (acc[p.type] || 0) + 1;
    return acc;
  }, {});

  const filteredPokemon =
    selectedType === "All"
      ? pokemon
      : pokemon.filter((p) => p.type === selectedType);

  return (
    <div>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          p: 15,
        }}
      >
        <Typography variant="h4" gutterBottom>
          Pokemon Type Browser
        </Typography>

        <Box sx={{ mb: 3 }}>
          {types.map((type) => (
            <Button
              key={type}
              variant={selectedType === type ? "contained" : "outlined"}
              color="primary"
              onClick={() => setSelectedType(type)}
              sx={{ mr: 1, mb: 1 }}
            >
              {type}{" "}
              {type === "All"
                ? `(${pokemon.length})`
                : `(${typeCounts[type] || 0})`}
            </Button>
          ))}
        </Box>

        <Grid container spacing={2}>
          {filteredPokemon.map((p) => (
            <Grid item xs={12} sm={6} md={4} key={p.id}>
              <Card
                sx={{
                  minWidth: 300,
                  height: "auto",
                  backgroundColor: typeColors[p.type] || "#E0E0E0",
                  color: "white",
                }}
              >
                <CardContent>
                  <Typography variant="h6">{p.name}</Typography>
                  <Typography variant="body2">Type: {p.type}</Typography>
                  <Typography variant="body2">Power: {p.power}</Typography>

                  <Box sx={{ mt: 2 }}>
                    <LinearProgress
                      variant="determinate"
                      value={p.power}
                      sx={{
                        backgroundColor: "rgba(255,255,255,0.3)",
                        "& .MuiLinearProgress-bar": {
                          backgroundColor: "#fff",
                        },
                      }}
                    />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </div>
  );
}

export default App;
