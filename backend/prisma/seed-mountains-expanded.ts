import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const mountainsData = [
  {
    name: "Monte Everest",
    altitude: 8849,
    country: "Nepal/China",
    state: "Sagarmatha/Tibet",
    difficulty: "Extrema",
    description: "O Monte Everest, conhecido localmente como Sagarmatha (Nepal) e Chomolungma (Tibet), é a montanha mais alta do mundo. Localizado na cordilheira do Himalaia, na fronteira entre Nepal e China, representa o desafio supremo do montanhismo. Suas condições extremas, incluindo a 'zona da morte' acima de 8.000m, fazem dele um dos maiores testes de resistência humana.",
    shortDescription: "A montanha mais alta do mundo, desafio supremo do montanhismo mundial.",
    uiaaGrade: "II-III",
    ydsGrade: "5.7",
    bestSeason: "Abril-Maio e Setembro-Outubro",
    climbingDuration: "6-8 semanas",
    weatherConditions: "Ventos de até 200 km/h, temperaturas de -40°C, tempestades súbitas",
    logistics: "Voo para Kathmandu, trekking para campo base por 12-14 dias. Necessário guia certificado e equipe de apoio completa.",
    basecamp: "Campo Base Sul (5.364m) - Nepal | Campo Base Norte (5.150m) - Tibet",
    accommodation: "Lodges durante trekking, barracas em campos de altitude",
    permits: true,
    culture: "Montanha sagrada para os povos Sherpa e tibetanos, considerada a 'Deusa Mãe da Terra'",
    firstAscent: "29 de maio de 1953 - Edmund Hillary e Tenzing Norgay",
    historicalFacts: "Mais de 300 pessoas morreram tentando escalar o Everest. A primeira mulher a alcançar o cume foi Junko Tabei em 1975.",
    rockType: "Calcário, gnaisse e granito",
    prominence: 8849,
    isolation: 40.6,
    latitude: 27.9881,
    longitude: 86.9250,
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
  },
  {
    name: "K2",
    altitude: 8611,
    country: "Paquistão/China",
    state: "Gilgit-Baltistan/Xinjiang",
    difficulty: "Extrema",
    description: "O K2, conhecido como 'Montanha Selvagem' ou 'Montanha dos Mountaineers', é considerado por muitos a escalada mais difícil entre os 8.000m. Sua pirâmide quase perfeita esconde condições meteorológicas ainda mais severas que o Everest, com uma taxa de mortalidade historicamente alta.",
    shortDescription: "A montanha mais técnica e perigosa dos oito mil metros.",
    uiaaGrade: "III-IV",
    ydsGrade: "5.8-5.9",
    bestSeason: "Junho-Agosto",
    climbingDuration: "6-10 semanas",
    weatherConditions: "Tempestades imprevisíveis, avalanches frequentes, serac falls",
    logistics: "Voo para Islamabad, depois Skardu. Trekking de 7 dias até campo base via Baltoro Glacier.",
    basecamp: "Campo Base K2 (5.150m) - Paquistão",
    accommodation: "Camping completo, sem infraestrutura local",
    permits: true,
    culture: "Considerada sagrada pelos povos Balti. Nome K2 deriva da notação topográfica britânica.",
    firstAscent: "31 de julho de 1954 - Achille Compagnoni e Lino Lacedelli (expedição italiana)",
    historicalFacts: "Primeira mulher no cume: Wanda Rutkiewicz (1986). Taxa de mortalidade de aproximadamente 25%.",
    rockType: "Granito e gnaisse",
    prominence: 4017,
    isolation: 1316,
    latitude: 35.8808,
    longitude: 76.5155,
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
  },
  {
    name: "Pico da Neblina",
    altitude: 2994,
    country: "Brasil",
    state: "Amazonas",
    difficulty: "Avançada",
    description: "O Pico da Neblina é o ponto culminante do Brasil, localizado na Amazônia em região de floresta densa. A expedição combina trekking através da floresta tropical, navegação em rios e escalada técnica em rocha. É uma jornada única que conecta montanhismo com ecoturismo amazônico.",
    shortDescription: "O ponto mais alto do Brasil, uma aventura pela Amazônia.",
    uiaaGrade: "II-III",
    ydsGrade: "5.4-5.6",
    bestSeason: "Dezembro-Março (estação seca)",
    climbingDuration: "10-15 dias",
    weatherConditions: "Alta umidade, chuvas frequentes, neblina constante",
    logistics: "Voo para Manaus, depois São Gabriel da Cachoeira. Navegação pelo Rio Negro e caminhada pela floresta.",
    basecamp: "Acampamento na base do pico (2.400m)",
    accommodation: "Camping selvagem, aldeias indígenas no trajeto",
    permits: true,
    culture: "Terra sagrada dos povos Yanomami. Acesso controlado pela FUNAI.",
    firstAscent: "1965 - Expedição brasileira liderada por Mauro Muniz",
    historicalFacts: "Descoberto ser o ponto mais alto do Brasil apenas em 1950. Área de altíssima biodiversidade.",
    rockType: "Granito e quartzito",
    prominence: 2994,
    isolation: 1394,
    latitude: 0.8897,
    longitude: -66.0106,
    imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
  },
  {
    name: "Aconcágua",
    altitude: 6961,
    country: "Argentina",
    state: "Mendoza",
    difficulty: "Avançada",
    description: "O Aconcágua é o pico mais alto das Américas e o mais alto fora da Ásia. Conhecido como 'Colosso da América', oferece uma escalada não-técnica mas extremamente exigente fisicamente. Sua proximidade com grandes centros urbanos o torna um dos 'Seven Summits' mais acessíveis.",
    shortDescription: "O pico mais alto das Américas, porta de entrada para os grandes altitudes.",
    uiaaGrade: "I-II",
    ydsGrade: "5.2-5.4",
    bestSeason: "Dezembro-Março",
    climbingDuration: "18-21 dias",
    weatherConditions: "Ventos fortes (até 150 km/h), tempestades de neve, mudanças bruscas",
    logistics: "Voo para Mendoza, transfer para Penitentes. Trekking inicia no Parque Aconcágua.",
    basecamp: "Plaza de Mulas (4.370m) - rota normal",
    accommodation: "Refúgios em Penitentes, camping nos campos de altitude",
    permits: true,
    culture: "Nome deriva do quéchua 'Akon Cahuak' (Sentinela de Pedra). Área dos povos Huarpes.",
    firstAscent: "14 de janeiro de 1897 - Matthias Zurbriggen",
    historicalFacts: "Primeira montanha de 7.000m escalada. Local de treinamento para expedições ao Himalaia.",
    rockType: "Rocha vulcânica e sedimentar",
    prominence: 6961,
    isolation: 16536,
    latitude: -32.6532,
    longitude: -70.0109,
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
  },
  {
    name: "Mont Blanc",
    altitude: 4809,
    country: "França/Itália/Suíça",
    state: "Haute-Savoie/Aosta/Valais",
    difficulty: "Avançada",
    description: "O Mont Blanc, 'Monte Branco', é o pico mais alto da Europa Ocidental e berço do alpinismo moderno. Localizado nos Alpes, oferece diversas rotas de escalada em um ambiente de alta montanha europeu com excelente infraestrutura. É considerado um teste clássico de técnicas alpinas.",
    shortDescription: "O teto da Europa Ocidental, berço do alpinismo moderno.",
    uiaaGrade: "II-III",
    ydsGrade: "5.4-5.6",
    bestSeason: "Junho-Setembro",
    climbingDuration: "2-4 dias",
    weatherConditions: "Mudanças rápidas, tempestades súbitas, risco de avalanche",
    logistics: "Fácil acesso via Chamonix (França) ou Courmayeur (Itália). Teleférico até Aiguille du Midi.",
    basecamp: "Refuge du Goûter (3.835m)",
    accommodation: "Hotéis em Chamonix, refúgios de montanha bem equipados",
    permits: false,
    culture: "Marco do turismo alpino. Primeira escalada marca o nascimento do alpinismo como esporte.",
    firstAscent: "8 de agosto de 1786 - Jacques Balmat e Michel-Gabriel Paccard",
    historicalFacts: "Primeira escalada de uma grande montanha europeia. Inspirou o movimento romântico na literatura.",
    rockType: "Granito e gnaisse",
    prominence: 4696,
    isolation: 2812,
    latitude: 45.8326,
    longitude: 6.8652,
    imageUrl: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd"
  },
  {
    name: "Kilimanjaro",
    altitude: 5895,
    country: "Tanzânia",
    state: "Kilimanjaro",
    difficulty: "Intermediária",
    description: "O Kilimanjaro, 'Montanha Brilhante' em suaíli, é a montanha mais alta da África e o pico isolado mais alto do mundo. Seus três cones vulcânicos oferecem uma jornada através de múltiplos ecossistemas, desde savana tropical até glaciares alpinos, tudo sem necessidade de equipamentos técnicos.",
    shortDescription: "O teto da África, uma jornada através de diversos ecossistemas.",
    uiaaGrade: "I",
    ydsGrade: "5.0-5.2",
    bestSeason: "Janeiro-Março e Junho-Outubro",
    climbingDuration: "5-9 dias",
    weatherConditions: "Chuvas na floresta, neve no cume, grandes variações de temperatura",
    logistics: "Voo para Kilimanjaro Airport, transfer para Moshi ou Arusha. Múltiplas rotas disponíveis.",
    basecamp: "Vários campos dependendo da rota (Machame, Marangu, Lemosho)",
    accommodation: "Hotéis em Moshi, cabanas ou camping nas rotas",
    permits: true,
    culture: "Montanha sagrada para os povos Chagga e Maasai. Símbolo nacional da Tanzânia.",
    firstAscent: "5 de outubro de 1889 - Hans Meyer e Ludwig Purtscheller",
    historicalFacts: "Glaciares estão desaparecendo rapidamente devido às mudanças climáticas. Mais de 35.000 pessoas tentam escalar anualmente.",
    rockType: "Rocha vulcânica (basalto e traquito)",
    prominence: 5885,
    isolation: 5510,
    latitude: -3.0674,
    longitude: 37.3556,
    imageUrl: "https://images.unsplash.com/photo-1589553416260-f586c8f1514f"
  },
  {
    name: "Monte Roraima",
    altitude: 2734,
    country: "Brasil/Venezuela/Guiana",
    state: "Roraima",
    difficulty: "Intermediária",
    description: "O Monte Roraima é um tepui (montanha de topo plano) que inspirou o 'Mundo Perdido' de Arthur Conan Doyle. Seu platô de 31 km² abriga espécies endêmicas e formações rochosas únicas. A escalada combina trekking pela savana com escalada em rocha para acessar o platô.",
    shortDescription: "O 'Mundo Perdido' real, um tepui com ecossistema único.",
    uiaaGrade: "II-III",
    ydsGrade: "5.4-5.6",
    bestSeason: "Dezembro-Abril e Agosto-Setembro",
    climbingDuration: "6-8 dias",
    weatherConditions: "Chuvas frequentes no platô, neblina, ventos fortes",
    logistics: "Voo para Boa Vista, transfer para Santa Elena de Uairén (Venezuela). Trekking de 2 dias até a base.",
    basecamp: "Base das paredes do tepui (2.400m)",
    accommodation: "Camping selvagem, pousadas em Santa Elena",
    permits: true,
    culture: "Montanha sagrada para os povos Pemón. Considerada a 'Casa dos Deuses'.",
    firstAscent: "1884 - Everard im Thurn",
    historicalFacts: "Inspirou 'O Mundo Perdido' de Conan Doyle. Abriga plantas carnívoras gigantes e pedras negras únicas.",
    rockType: "Arenito pré-cambriano",
    prominence: 1400,
    isolation: 130,
    latitude: 5.1434,
    longitude: -60.7629,
    imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
  },
  {
    name: "Matterhorn",
    altitude: 4478,
    country: "Suíça/Itália",
    state: "Valais/Aosta",
    difficulty: "Extrema",
    description: "O Matterhorn é uma das montanhas mais icônicas e fotografadas do mundo. Sua pirâmide quase perfeita representa o ideal estético de uma montanha. A escalada é tecnicamente exigente, com exposição constante e rocha friável, sendo considerada uma das escaladas clássicas mais desafiadoras dos Alpes.",
    shortDescription: "A montanha mais icônica dos Alpes, símbolo da Suíça.",
    uiaaGrade: "III-IV",
    ydsGrade: "5.6-5.8",
    bestSeason: "Julho-Setembro",
    climbingDuration: "2-3 dias",
    weatherConditions: "Tempestades súbitas, queda de pedras, condições glaciais",
    logistics: "Acesso via Zermatt (Suíça) ou Cervinia (Itália). Teleférico reduz aproximação.",
    basecamp: "Hörnlihütte (3.260m) - rota suíça",
    accommodation: "Hotéis em Zermatt, refúgio de montanha",
    permits: false,
    culture: "Símbolo nacional suíço. Inspiração para logo da Toblerone e Paramount Pictures.",
    firstAscent: "14 de julho de 1865 - Edward Whymper e equipe",
    historicalFacts: "A primeira escalada terminou em tragédia com 4 mortes na descida. Última das grandes montanhas alpinas a ser escalada.",
    rockType: "Gnaisse e calcário",
    prominence: 1042,
    isolation: 13,
    latitude: 45.9763,
    longitude: 7.6586,
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4"
  }
];

async function main() {
  console.log('🏔️  Iniciando seed das montanhas com dados expandidos...');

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
        // Atualizar com os novos dados
        await prisma.mountain.update({
          where: { name: mountainData.name },
          data: mountainData
        });
        console.log(`🔄 Montanha atualizada: ${mountainData.name}`);
      }
    } catch (error) {
      console.error(`❌ Erro ao processar montanha ${mountainData.name}:`, error);
    }
  }

  console.log('🎉 Seed das montanhas expandido concluído!');
}

main()
  .catch((e) => {
    console.error('❌ Erro durante o seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
