const express = require("express");
const router = express.Router();
const {
  createPokemon,
  getAllPokemon,
  getPokemonById,
  updatePokemon,
  deletePokemon,
  toggleCaptured
} = require("../controller/pokemonController");

// Create a new Pokemon
router.post("/", createPokemon);

// Get all Pokemon
router.get("/", getAllPokemon);

// Get a single Pokemon by ID
router.get("/:id", getPokemonById);

// Update a Pokemon
router.put("/:id", updatePokemon);

// Delete a Pokemon
router.delete("/:id", deletePokemon);

// Toggle captured status
router.patch("/:id/capture", toggleCaptured);

module.exports = router;
