// Point d'entree pour un scan UNIQUE, destine a etre lance par GitHub Actions (cron),
// et non plus par un serveur qui tourne en permanence (fini la dependance a un
// hebergeur payant comme Railway). Le fichier data/db.json (veilles, historique,
// cache) est commite dans le depot GitHub lui-meme par le workflow apres chaque
// scan, ce qui sert de "base de donnees" persistante gratuite entre deux executions.
require('dotenv').config();
const { scanAllWatches } = require('./scheduler');

(async () => {
  console.log(`[${new Date().toISOString()}] Debut du scan (execution unique via GitHub Actions).`);
  try {
    await scanAllWatches();
    console.log(`[${new Date().toISOString()}] Scan termine avec succes.`);
    process.exit(0);
  } catch (err) {
    console.error('Erreur durant le scan :', err);
    // On sort avec un code d'erreur pour que GitHub Actions marque le run comme
    // echoue et alerte l'utilisateur (email GitHub automatique en cas d'echec).
    process.exit(1);
  }
})();
