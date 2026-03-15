// models/pointDeVente.model.js
const mongoose = require('mongoose');

const pointDeVenteSchema = new mongoose.Schema({
    dateAjout: {
        type: Date,
        default: Date.now // Date d’ajout du produit aux favoris
    }
});

// Exporter le modèle
module.exports = mongoose.model('PointDeVente', pointDeVenteSchema);