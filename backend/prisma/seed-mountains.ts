import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const mountainsData = [
  {
    name: "Monte Everest",
    altitude: 8849,
    country: "Nepal/China",
    state: "Sagarmatha/Tibet",
    difficulty: "Extrema"
  },
  {
    name: "K2",
    altitude: 8611,
    country: "Paquistão/China",
    state: "Gilgit-Baltistan/Xinjiang",
    difficulty: "Extrema"
  },
  {
    name: "Kangchenjunga",
    altitude: 8586,
    country: "Nepal/Índia",
    state: "Taplejung/Sikkim",
    difficulty: "Extrema"
  },
  {
    name: "Lhotse",
    altitude: 8516,
    country: "Nepal/China",
    state: "Sagarmatha/Tibet",
    difficulty: "Extrema"
  },
  {
    name: "Makalu",
    altitude: 8485,
    country: "Nepal/China",
    state: "Sagarmatha/Tibet",
    difficulty: "Extrema"
  },
  {
    name: "Cho Oyu",
    altitude: 8188,
    country: "Nepal/China",
    state: "Sagarmatha/Tibet",
    difficulty: "Extrema"
  },
  {
    name: "Dhaulagiri",
    altitude: 8167,
    country: "Nepal",
    state: "Dhaulagiri",
    difficulty: "Extrema"
  },
  {
    name: "Manaslu",
    altitude: 8163,
    country: "Nepal",
    state: "Gorkha",
    difficulty: "Extrema"
  },
  {
    name: "Nanga Parbat",
    altitude: 8126,
    country: "Paquistão",
    state: "Gilgit-Baltistan",
    difficulty: "Extrema"
  },
  {
    name: "Annapurna I",
    altitude: 8091,
    country: "Nepal",
    state: "Gandaki",
    difficulty: "Extrema"
  },
  {
    name: "Pico da Neblina",
    altitude: 2994,
    country: "Brasil",
    state: "Amazonas",
    difficulty: "Avançada"
  },
  {
    name: "Pico 31 de Março",
    altitude: 2992,
    country: "Brasil",
    state: "Roraima",
    difficulty: "Avançada"
  },
  {
    name: "Pico da Bandeira",
    altitude: 2892,
    country: "Brasil",
    state: "Minas Gerais/Espírito Santo",
    difficulty: "Intermediária"
  },
  {
    name: "Pedra da Mina",
    altitude: 2798,
    country: "Brasil",
    state: "São Paulo/Minas Gerais",
    difficulty: "Intermediária"
  },
  {
    name: "Pico das Agulhas Negras",
    altitude: 2791,
    country: "Brasil",
    state: "Rio de Janeiro/Minas Gerais",
    difficulty: "Avançada"
  },
  {
    name: "Monte Roraima",
    altitude: 2734,
    country: "Brasil/Venezuela/Guiana",
    state: "Roraima",
    difficulty: "Intermediária"
  },
  {
    name: "Morro da Igreja",
    altitude: 1822,
    country: "Brasil",
    state: "Santa Catarina",
    difficulty: "Iniciante"
  },
  {
    name: "Pico do Itacolomi",
    altitude: 1772,
    country: "Brasil",
    state: "Minas Gerais",
    difficulty: "Iniciante"
  },
  {
    name: "Mount Denali",
    altitude: 6190,
    country: "Estados Unidos",
    state: "Alaska",
    difficulty: "Extrema"
  },
  {
    name: "Mont Blanc",
    altitude: 4809,
    country: "França/Itália/Suíça",
    state: "Haute-Savoie/Aosta/Valais",
    difficulty: "Avançada"
  },
  {
    name: "Matterhorn",
    altitude: 4478,
    country: "Suíça/Itália",
    state: "Valais/Aosta",
    difficulty: "Extrema"
  },
  {
    name: "Mount Whitney",
    altitude: 4421,
    country: "Estados Unidos",
    state: "Califórnia",
    difficulty: "Intermediária"
  },
  {
    name: "Mount Elbert",
    altitude: 4401,
    country: "Estados Unidos",
    state: "Colorado",
    difficulty: "Intermediária"
  },
  {
    name: "Mount Rainier",
    altitude: 4392,
    country: "Estados Unidos",
    state: "Washington",
    difficulty: "Avançada"
  },
  {
    name: "Kilimanjaro",
    altitude: 5895,
    country: "Tanzânia",
    state: "Kilimanjaro",
    difficulty: "Intermediária"
  },
  {
    name: "Mount Kenya",
    altitude: 5199,
    country: "Quênia",
    state: "Central",
    difficulty: "Avançada"
  },
  {
    name: "Aconcágua",
    altitude: 6961,
    country: "Argentina",
    state: "Mendoza",
    difficulty: "Avançada"
  },
  {
    name: "Ojos del Salado",
    altitude: 6893,
    country: "Chile/Argentina",
    state: "Atacama/Catamarca",
    difficulty: "Extrema"
  },
  {
    name: "Monte Pissis",
    altitude: 6793,
    country: "Argentina",
    state: "La Rioja",
    difficulty: "Extrema"
  },
  {
    name: "Huascarán",
    altitude: 6768,
    country: "Peru",
    state: "Ancash",
    difficulty: "Extrema"
  }
];

async function main() {
  console.log('Iniciando seed das montanhas...');

  for (const mountainData of mountainsData) {
    try {
      const existingMountain = await prisma.mountain.findUnique({
        where: { name: mountainData.name }
      });

      if (!existingMountain) {
        await prisma.mountain.create({
          data: mountainData
        });
        console.log(`✅ Montanha criada: ${mountainData.name}`);
      } else {
        console.log(`⏭️  Montanha já existe: ${mountainData.name}`);
      }
    } catch (error) {
      console.error(`❌ Erro ao criar montanha ${mountainData.name}:`, error);
    }
  }

  console.log('🎉 Seed das montanhas concluído!');
}

main()
  .catch((e) => {
    console.error('❌ Erro durante o seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
