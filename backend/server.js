const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// --- CONFIGURATION ---
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'secret_tp_securite';

// --- MIDDLEWARES DE PROTECTION ---

// 1. Limiteur STRICT pour les données (Déclenchement après 11 F5)
const dataLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // Fenêtre de 1 minute
    max: 11,                // Limite à 11 requêtes
    handler: (req, res) => {
        res.status(429).json({ 
            error: "ALERTE SÉCURITÉ : Tentative d'extraction massive détectée (Spam F5). IP bannie." 
        });
    }
});

// 2. Limiteur SOUPLE pour l'Auth (Permet l'utilisation normale sans blocage rapide)
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100, 
    message: { error: "Trop de tentatives. Réessayez plus tard." }
});

// 3. Détection de Bot par User-Agent (S'applique à tout le serveur)
const botDetection = (req, res, next) => {
    const ua = req.headers['user-agent'] || '';
    const suspiciousBots = ['python', 'requests', 'axios', 'headless', 'selenium', 'puppeteer'];
    
    if (suspiciousBots.some(bot => ua.toLowerCase().includes(bot))) {
        console.warn(`[BLOCAGE BOT] Tentative via : ${ua}`);
        return res.status(403).json({ error: "Accès refusé. Les navigateurs automatisés ne sont pas autorisés." });
    }
    next();
};

app.use(cors());
app.use(express.json());
app.use(botDetection); // Protège chaque route du serveur

// --- CONNEXION MONGODB ---
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/antiscraping_db')
    .then(() => console.log("✅ Connecté à MongoDB Local"))
    .catch(err => console.error("❌ Erreur MongoDB :", err.message));

// --- MODÈLES ---
const User = mongoose.model('User', new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}));

// --- ROUTES D'AUTHENTIFICATION (SOUPLES) ---

app.post('/api/auth/signup', authLimiter, async (req, res) => {
    try {
        const { username, password, website } = req.body;
        // Protection Honeypot
        if (website) {
            return res.status(403).json({ error: "Comportement bot détecté." });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({ username, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: "Utilisateur créé avec succès" });
    } catch (err) {
        res.status(400).json({ error: "Cet utilisateur existe déjà." });
    }
});

app.post('/api/auth/login', authLimiter, async (req, res) => {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: "Identifiants incorrects." });
    }
    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, username: user.username });
});

// --- ROUTE DES DONNÉES (SOUS HAUTE SURVEILLANCE - 11 REQUÊTES) ---



app.get('/api/data/sensitive', dataLimiter, (req, res) => {
    // Ces données seront bloquées visuellement dans le frontend après 11 F5
    res.json([
        { id: 1, name: "Database_Secret", value: "DB_PASS_2026", category: "Système" },
        { id: 2, name: "User_Transaction_Log", value: "8,430.00 USD", category: "Finance" },
        { id: 3, name: "Admin_SSH_Key", value: "rsa-pub-key-...", category: "Sécurité" }
    ]);
});

app.listen(PORT, () => {
    console.log(`
    🚀 Serveur lancé : http://localhost:${PORT}
    🛡️ Protection F5 : Activée (Max 11 sur /api/data)
    🛡️ Honeypot : Activé sur /signup
    `);
});