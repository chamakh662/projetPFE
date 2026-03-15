const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    role: { 
        type: String, 
        enum: ['consommateur', 'agent_saisie', 'fournisseur', 'administrateur'],
        default: 'consommateur'
    },
    nom: { type: String, required: true },
    prenom: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    mot_de_passe: { type: String, required: true },
});

// Middleware pour hasher le mot de passe
userSchema.pre('save', async function (next) {
    if (!this.isModified('mot_de_passe')) return next();
    this.mot_de_passe = await bcrypt.hash(this.mot_de_passe, 10);
    next();
});

// Méthode pour comparer les mots de passe
userSchema.methods.matchPassword = async function (password) {
    return await bcrypt.compare(password, this.mot_de_passe);
};

module.exports = mongoose.model('User', userSchema);