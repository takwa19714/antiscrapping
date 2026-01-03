const mongoose = require('mongoose');

/**
 * DÉFINITION DU SCHÉMA (STRUCTURE)
 * Le schéma définit à quoi ressemble un document "Utilisateur" dans MongoDB.
 */
const UserSchema = new mongoose.Schema({
    // Le nom d'utilisateur est obligatoire (required) et doit être unique
    // pour éviter d'avoir deux comptes avec le même nom.
    username: { 
        type: String, 
        required: true, 
        unique: true 
    },
    
    // Le mot de passe sera stocké sous forme de "hash" (crypté via bcrypt)
    // dans la base de données pour une sécurité maximale.
    password: { 
        type: String, 
        required: true 
    },
    
    // Le rôle permet de distinguer les utilisateurs classiques des administrateurs.
    // Par défaut, chaque nouvel inscrit reçoit le rôle 'user'.
    role: { 
        type: String, 
        default: 'user' 
    }
});

/**
 * EXPORTATION DU MODÈLE
 * On transforme le schéma en un modèle utilisable par Node.js pour faire 
 * des requêtes (recherche, création, suppression) dans la collection 'users'.
 */
module.exports = mongoose.model('User', UserSchema);