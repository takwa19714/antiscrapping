// attacker/bot_attack.js
const axios = require('axios');

/**
 * FONCTION D'ATTAQUE : Simule un script de scraping automatique.
 * Ce script tente d'accéder directement à l'API de données sensibles.
 */
async function attack() {
    console.log("--- Tentative de scraping (Detection Bot) ---");
    
    try {
        // Le script tente une requête GET vers l'endpoint protégé.
        // Par défaut, Axios envoie un header "User-Agent" qui contient "axios/1.x.x".
        const res = await axios.get('http://localhost:5000/api/data/sensitive');
        
        // Si le serveur n'est pas protégé, les données s'affichent ici.
        console.log("Données volées :", res.data);
        
    } catch (err) {
        // --- ANALYSE DE L'ÉCHEC (RÉSULTAT ATTENDU) ---
        
        // Le serveur doit renvoyer un code 403 (Forbidden).
        // Cela prouve que le middleware 'botDetection' a identifié le User-Agent d'Axios.
        console.log("Statut HTTP :", err.response?.status); 
        
        console.log("Résultat : 🛡️ BLOQUÉ PAR LE SERVEUR");
        
        // Affiche le message de sécurité personnalisé défini dans server.js
        console.log("Message de sécurité :", err.response?.data?.error);
    }
}

// Lancement de l'attaque
attack();