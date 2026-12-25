// À compléter avec l'algorithme de recherche d'itinéraire.
// Prévoir: origine, destination, lignes disponibles, arrêts et correspondances.
const findRecommendedRoutes = async ({ origin, destination }) => {
  if (!origin || !destination) {
    throw new Error("Origin and destination are required");
  }

  // TODO: implémenter la recherche réelle à partir des lignes et arrêts MongoDB.
  return [];
};

module.exports = { findRecommendedRoutes };
