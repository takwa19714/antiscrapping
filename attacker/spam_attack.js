// attacker/spam_attack.js
const axios = require('axios');

/**
 * CONFIGURATION DE DÉGUISEMENT :
 * Ici, on modifie manuellement le Header 'User-Agent'.
 * On fait croire au serveur que la requête vient d'un vrai navigateur Google Chrome sur Windows.
 * Cela permet de contourner le premier filtre 'botDetection' de ton backend.
 */
const config = {
    headers: { 
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36' 
    }
};

/**
 * FONCTION SPAM :
 * Simule une attaque par "Force Brute" ou "Scraping Intensif".
 * Le bot essaie de lancer 110 requêtes à la suite sans aucune pause.
 */
async function spam() {
    console.log("--- Tentative d'extraction massive (Rate Limiting) ---");
    
    for (let i = 1; i <= 110; i++) {
        try {
            // Envoi de la requête avec l'identité volée (User-Agent Chrome)
            const res = await axios.get('http://localhost:5000/api/data/sensitive', config);
            
            // Si le serveur accepte, on affiche le succès
            console.log(`Requête ${i} : Succès (Donnée récupérée)`);
            
        } catch (err) {
            // --- DÉTECTION DU BLOCAGE ---
            
            // Le serveur doit renvoyer un code 429 (Too Many Requests) 
            // dès que le seuil défini dans le backend (11 requêtes) est dépassé.
            if (err.response?.status === 429) {
                console.log(`\n[!] ALERTE SÉCURITÉ : BLOQUÉ après ${i} requêtes.`);
                
                // On affiche le message d'erreur du Rate Limiter
                console.log("Message du serveur :", err.response?.data?.error);
                
                // On arrête la boucle car l'IP est maintenant bannie temporairement
                break;
            } else {
                console.log(`Erreur inattendue sur la requête ${i} :`, err.message);
            }
        }
    }
}

// Lancement du test de résistance
spam();