const mongoose = require('mongoose');
const RequestType = require('../src/models/RequestType');

async function seed() {
  await mongoose.connect('mongodb://localhost:27017/support-api');

  const requestTypes = [
    {
      code: 'TECH_ISSUE',
      name: 'Problème technique',
      description: 'Problème technique avec le produit',
      priority: 'high',
      category: 'technique',
      estimatedResponseTime: 24,
    },
    {
      code: 'BILLING_QUESTION',
      name: 'Question de facturation',
      description: 'Question liée à la facturation',
      priority: 'medium',
      category: 'facturation',
      estimatedResponseTime: 48,
    },
    {
      code: 'ACCOUNT_MODIFICATION',
      name: 'Demande de modification de compte',
      description: 'Modification des informations du compte',
      priority: 'medium',
      category: 'compte',
      estimatedResponseTime: 24,
    },
    {
      code: 'FEATURE_REQUEST',
      name: 'Demande de fonctionnalité',
      description: 'Nouvelle fonctionnalité demandée',
      priority: 'low',
      category: 'fonctionnalité',
      estimatedResponseTime: 72,
    },
    {
      code: 'COMPLAINT',
      name: 'Réclamation',
      description: 'Réclamation client',
      priority: 'high',
      category: 'réclamation',
      estimatedResponseTime: 12,
    },
  ];

  await RequestType.insertMany(requestTypes);
  console.log('Données initiales insérées !');
  mongoose.disconnect();
}

seed().catch(console.error);
