const Location = require('../models/Location');

// Obtener todas las ubicaciones
const getAllLocations = async (req, res) => {
  try {
    const locations = await Location.find();
    res.json(locations);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener las ubicaciones', error });
  }
};

// Obtener una ubicación por ID
const getLocationById = async (req, res) => {
  try {
    const location = await Location.findById(req.params.id);
    if (!location) {
      return res.status(404).json({ message: 'Ubicación no encontrada' });
    }
    res.json(location);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener la ubicación', error });
  }
};

// Crear una nueva ubicación
const createLocation = async (req, res) => {
  try {
    console.log("Body recibido:", req.body);

    const { name, description, latitude, longitude } = req.body;

    if (!name || !description || latitude === undefined || longitude === undefined) {
      return res.status(400).json({ message: 'Faltan datos requeridos' });
    }

    const newLocation = new Location({
      name,
      description,
      latitude,
      longitude
    });

    await newLocation.save();

    res.status(201).json(newLocation);
  } catch (error) {
    res.status(500).json({ message: 'Error al crear la ubicación', error });
  }
};

// Actualizar una ubicación
const updateLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedLocation = await Location.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedLocation) {
      return res.status(404).json({ message: 'Ubicación no encontrada' });
    }

    res.json(updatedLocation);
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar la ubicación', error });
  }
};

// Eliminar una ubicación
const deleteLocation = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedLocation = await Location.findByIdAndDelete(id);

    if (!deletedLocation) {
      return res.status(404).json({ message: 'Ubicación no encontrada' });
    }

    res.json({ message: 'Ubicación eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar la ubicación', error });
  }
};

module.exports = {
  getAllLocations,
  getLocationById,
  createLocation,
  updateLocation,
  deleteLocation
};
