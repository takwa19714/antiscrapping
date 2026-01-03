const rateLimit = require('express-rate-limit');

// 1. Limiteur de débit (Rate Limiting)
// Bloque une IP si elle fait trop de requêtes (ex: plus de 50 en 15 min)
export const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 50,
    message: { error: "Trop de requêtes. Calmez-vous, robot !" }
});

// 2. Détection de User-Agent suspect
export const botDetection = (req, res, next) => {
    const ua = req.headers['user-agent'] || '';
    const suspiciousBots = ['python', 'curl', 'postman', 'selenium', 'headless'];
    
    if (suspiciousBots.some(bot => ua.toLowerCase().includes(bot))) {
        console.warn(`[ATTENTION] Bot détecté : ${ua}`);
        return res.status(403).json({ error: "Accès refusé. Les outils automatisés sont interdits." });
    }
    next();
};

// 3. Protection Honeypot (Pot de miel)
// Si le champ 'website' (caché en CSS) est rempli, c'est un bot
export const honeypot = (req, res, next) => {
    if (req.body.website) { 
        console.warn("[ALERTE] Honeypot déclenché par un bot !");
        return res.status(403).json({ error: "Bot détecté par honeypot." });
    }
    next();
};