const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { honeypot } = require('../middleware/antiScrape'); // Importation du middleware de détection de bot

const router = express.Router();

/**
 * ROUTE : INSCRIPTION (SIGNUP)
 * Cette route utilise le middleware 'honeypot' pour intercepter les bots
 * avant même de traiter les données de l'utilisateur.
 */
router.post('/signup', honeypot, async (req, res) => {
    try {
        const { username, password } = req.body;

        // --- SÉCURITÉ DES MOTS DE PASSE ---
        // On ne stocke jamais le mot de passe en clair. 
        // 'bcrypt.hash' transforme le mot de passe en une chaîne illisible (le hash).
        const hashedPassword = await bcrypt.hash(password, 10);

        // Création du nouvel utilisateur avec le mot de passe crypté
        const newUser = new User({ username, password: hashedPassword });
        
        // Sauvegarde dans la base de données MongoDB
        await newUser.save();
        
        res.status(201).json({ message: "Utilisateur créé avec succès" });
    } catch (err) {
        // En cas d'erreur (ex: utilisateur déjà existant)
        res.status(400).json({ error: "Erreur lors de l'inscription. L'utilisateur existe peut-être déjà." });
    }
});

/**
 * ROUTE : CONNEXION (LOGIN)
 * Vérifie l'identité et génère un jeton (token) de session.
 */
router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    // 1. Recherche de l'utilisateur dans la base de données
    const user = await User.findOne({ username });

    // 2. Vérification : Si l'utilisateur n'existe pas ou si le mot de passe est faux
    // On compare le mot de passe saisi avec le hash stocké via 'bcrypt.compare'
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: "Identifiants invalides" });
    }

    // 3. GÉNÉRATION DU TOKEN JWT
    // Si tout est bon, on crée un ticket d'accès (token) sécurisé
    // Ce token est signé avec une clé secrète et expire après 1 heure.
    const token = jwt.sign(
        { id: user._id, role: user.role }, 
        'SECRET_KEY', 
        { expiresIn: '1h' }
    );

    // 4. RÉPONSE
    // On renvoie le token et le nom d'utilisateur au Frontend
    res.json({ token, username: user.username });
});

module.exports = router;