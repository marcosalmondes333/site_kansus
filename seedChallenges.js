import mongoose from 'mongoose';
import Challenge from '../models/Challenge.js';
import dotenv from 'dotenv';

dotenv.config();

const sustainableChallenges = [
  {
    title: 'Recicle Lixo Eletrônico',
    description: 'Descarte pilhas, baterias ou eletrônicos em pontos de coleta',
    category: 'reciclagem',
    difficulty: 'facil',
    points: 25,
    daily: true,
    icon: '🔋',
    instructions: 'Encontre um ponto de coleta de lixo eletrônico e descarte pelo menos 1 item. Tire foto como comprovação.',
    verificationType: 'foto'
  },
  {
    title: 'Transporte Sustentável',
    description: 'Use bike, transporte público ou caminhe para seus compromissos',
    category: 'transporte',
    difficulty: 'medio',
    points: 30,
    daily: true,
    icon: '🚲',
    instructions: 'Registre seu trajeto sustentável usando apps como Strava ou tire foto do transporte usado.',
    verificationType: 'foto'
  },
  {
    title: 'Denuncie Lixo Irregular',
    description: 'Reporte acúmulo de lixo em locais públicos inadequados',
    category: 'denuncia',
    difficulty: 'medio',
    points: 40,
    daily: false,
    icon: '📍',
    instructions: 'Encontre um local com descarte irregular, tire fotos e faça denúncia pelo nosso sistema.',
    verificationType: 'foto'
  },
  {
    title: 'Reduza Consumo de Plástico',
    description: 'Evite plásticos descartáveis por um dia inteiro',
    category: 'consumo',
    difficulty: 'facil',
    points: 20,
    daily: true,
    icon: '🛍️',
    instructions: 'Recuse sacolas plásticas, use ecobags e evite embalagens plásticas. Descreva suas alternativas.',
    verificationType: 'texto'
  },
  {
    title: 'Plante uma Árvore',
    description: 'Contribua para o reflorestamento urbano',
    category: 'educacao',
    difficulty: 'dificil',
    points: 50,
    daily: false,
    icon: '🌳',
    instructions: 'Plante uma árvore nativa em local apropriado. Compartilhe fotos do processo.',
    verificationType: 'foto'
  },
  {
    title: 'Economize Água',
    description: 'Reduza consumo de água com práticas conscientes',
    category: 'consumo',
    difficulty: 'facil',
    points: 15,
    daily: true,
    icon: '💧',
    instructions: 'Tome banhos curtos, feche torneiras e reaproveite água. Descreva suas ações.',
    verificationType: 'texto'
  },
  {
    title: 'Use Energia Solar',
    description: 'Experimente um carregador solar ou luz solar',
    category: 'energia',
    difficulty: 'medio',
    points: 35,
    daily: false,
    icon: '☀️',
    instructions: 'Use um carregador solar para dispositivos ou instale luz solar. Compartilhe foto.',
    verificationType: 'foto'
  },
  {
    title: 'Compre Local',
    description: 'Adquira produtos de produtores locais',
    category: 'consumo',
    difficulty: 'facil',
    points: 18,
    daily: true,
    icon: '🏪',
    instructions: 'Compre em feiras locais ou de pequenos produtores. Registre sua compra.',
    verificationType: 'foto'
  }
];

async function seedChallenges() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Conectado ao MongoDB');

    await Challenge.deleteMany({});
    console.log('🗑️  Desafios antigos removidos');

    await Challenge.insertMany(sustainableChallenges);
    console.log('🌱 Desafios sustentáveis inseridos!');

    const challengeCount = await Challenge.countDocuments();
    console.log(`📊 Total de desafios: ${challengeCount}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao popular desafios:', error);
    process.exit(1);
  }
}

seedChallenges();