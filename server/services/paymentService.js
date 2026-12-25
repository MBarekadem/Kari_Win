// Ne jamais stocker les numéros de carte bancaire ou CVV dans MongoDB.
// À connecter à un prestataire de paiement autorisé et disponible en Tunisie.
const createPaymentSession = async ({ amount, currency = "TND", ticketId }) => {
  // TODO: appeler l'API du prestataire après configuration de ses identifiants.
  throw new Error("Payment provider is not configured yet");
};

module.exports = { createPaymentSession };
