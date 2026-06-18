const Pokemon = require("../models/Pokemon");

// Create a new Pokemon
const createPokemon = async (req, res) => {
  try {
    const pokemon = await Pokemon.create(req.body);
    res.status(201).json({
      message: "Pokemon created successfully",
      pokemon
    });
  } catch (err) {
    res.status(500).json({
      message: "Error creating Pokemon",
      error: err.message
    });
  }
};

// Get all Pokemon
const getAllPokemon = async (req, res) => {
  try {
    const pokemon = await Pokemon.find();
    res.status(200).json({
      message: "All Pokemon retrieved",
      count: pokemon.length,
      pokemon
    });
  } catch (err) {
    res.status(500).json({
      message: "Error retrieving Pokemon",
      error: err.message
    });
  }
};

// Get a single Pokemon by ID
const getPokemonById = async (req, res) => {
  try {
    const pokemon = await Pokemon.findById(req.params.id);
    if (!pokemon) {
      return res.status(404).json({
        message: "Pokemon not found"
      });
    }
    res.status(200).json({
      message: "Pokemon retrieved",
      pokemon
    });
  } catch (err) {
    res.status(500).json({
      message: "Error retrieving Pokemon",
      error: err.message
    });
  }
};

// Update a Pokemon
const updatePokemon = async (req, res) => {
  try {
    const pokemon = await Pokemon.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    if (!pokemon) {
      return res.status(404).json({
        message: "Pokemon not found"
      });
    }
    res.status(200).json({
      message: "Pokemon updated successfully",
      pokemon
    });
  } catch (err) {
    res.status(500).json({
      message: "Error updating Pokemon",
      error: err.message
    });
  }
};

// Delete a Pokemon
const deletePokemon = async (req, res) => {
  try {
    const pokemon = await Pokemon.findByIdAndDelete(req.params.id);
    if (!pokemon) {
      return res.status(404).json({
        message: "Pokemon not found"
      });
    }
    res.status(200).json({
      message: "Pokemon deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      message: "Error deleting Pokemon",
      error: err.message
    });
  }
};

// Toggle captured status
const toggleCaptured = async (req, res) => {
  try {
    const pokemon = await Pokemon.findById(req.params.id);
    if (!pokemon) {
      return res.status(404).json({
        message: "Pokemon not found"
      });
    }
    pokemon.captured = !pokemon.captured;
    await pokemon.save();
    res.status(200).json({
      message: `Pokemon ${pokemon.captured ? 'captured' : 'released'}`,
      pokemon
    });
  } catch (err) {
    res.status(500).json({
      message: "Error toggling captured status",
      error: err.message
    });
  }
};

module.exports = {
  createPokemon,
  getAllPokemon,
  getPokemonById,
  updatePokemon,
  deletePokemon,
  toggleCaptured
};
