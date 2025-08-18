const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const southAmericaMountains = [
  {
    name: "Aconcágua",
    altitude: 6961,
    country: "Argentina",
    state: "Mendoza",
    difficulty: "Avançada",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "O Aconcágua é a montanha mais alta das Américas e do Hemisfério Sul, localizada na Cordilheira dos Andes. É conhecida como o 'Colossus da América' e atrai montanhistas do mundo inteiro que buscam conquistar os Sete Cumes. A montanha oferece várias rotas de escalada, sendo a Rota Normal a mais popular. Apesar de ser tecnicamente não muito difícil, a altitude extrema e as condições climáticas severas tornam a escalada um desafio significativo.",
    shortDescription: "A montanha mais alta das Américas, conhecida como o 'Colossus da América'.",
    uiaaGrade: "PD (Peu Difficile)",
    bestSeason: "Dezembro a Fevereiro",
    climbingDuration: "18-22 dias",
    culture: "Para os povos originários da região, o Aconcágua era considerado uma montanha sagrada. O nome deriva da língua quechua 'Ackon Cahuak', que significa 'sentinela de pedra'. A montanha tem grande importância cultural para Argentina, sendo símbolo nacional de conquista e aventura.",
    firstAscent: "14 de janeiro de 1897 por Matthias Zurbriggen (guia suíço)",
    logistics: "Acesso via Mendoza, Argentina. Requer permissões do governo argentino. Existem vários campos base: Plaza de Mulas (4.230m) é o principal. Necessário aclimatação gradual devido à altitude extrema.",
    permits: true,
    latitude: -32.6532,
    longitude: -70.0109,
    prominence: 6961,
    rockType: "Rocha sedimentar e vulcânica",
    basecamp: "Plaza de Mulas (4.230m) - campo base principal com infraestrutura completa",
    weatherConditions: "Ventos extremos podem chegar a 200km/h. Temperaturas podem cair para -40°C. Tempestades de neve frequentes mesmo no verão.",
    historicalFacts: "É parte dos Sete Cumes (as montanhas mais altas de cada continente). Primeira ascensão feminina em 1940 por Adriana Bance. Recorde de velocidade estabelecido em 2014.",
    accommodation: "Hotéis em Mendoza, refúgios na montanha, camping obrigatório em alguns campos. Plaza de Mulas oferece serviços básicos."
  },
  {
    name: "Ojos del Salado",
    altitude: 6893,
    country: "Chile",
    state: "Atacama",
    difficulty: "Extrema",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "O Ojos del Salado é o vulcão ativo mais alto do mundo e a segunda montanha mais alta das Américas. Localizado na fronteira entre Chile e Argentina, no Deserto do Atacama, é famoso por sua localização extremamente árida e por abrigar o lago mais alto do mundo em sua cratera. A escalada requer experiência em alta altitude e técnicas de montanhismo avançadas devido às condições climáticas extremas e à falta de água.",
    shortDescription: "O vulcão ativo mais alto do mundo, no coração do Deserto do Atacama.",
    uiaaGrade: "AD (Assez Difficile)",
    bestSeason: "Dezembro a Março",
    climbingDuration: "10-14 dias",
    culture: "Para os povos atacamenhos, era uma montanha sagrada associada aos deuses do fogo e da água. O nome significa 'Olhos do Salgado', referindo-se aos pequenos lagos salinos encontrados na região.",
    firstAscent: "26 de fevereiro de 1937 por Jan Alfred Szczepański e Justyn Wojsznis (poloneses)",
    logistics: "Acesso via Copiapó, Chile. Necessário veículo 4x4 para chegar ao campo base. Água extremamente escassa - deve ser carregada. Permissões chilenas obrigatórias.",
    permits: true,
    latitude: -27.1092,
    longitude: -68.5428,
    prominence: 2212,
    rockType: "Rocha vulcânica (andesito e dacito)",
    basecamp: "Tejos (5.825m) - último campo com possibilidade de água",
    weatherConditions: "Extremamente seco, ventos fortes, variações térmicas brutais. Radiação solar intensa devido à altitude e latitude.",
    historicalFacts: "Possui o lago mais alto do mundo (6.390m). Local de importantes descobertas arqueológicas incas. Base para pesquisas sobre vida em condições extremas.",
    accommodation: "Hotéis básicos em Copiapó, camping obrigatório na montanha. Sem infraestrutura na montanha."
  },
  {
    name: "Huascarán",
    altitude: 6768,
    country: "Peru",
    state: "Ancash",
    difficulty: "Avançada",
    imageUrl: "https://images.unsplash.com/photo-1464822759844-d150ad6d1f56?w=800&q=80",
    description: "O Huascarán é a montanha mais alta do Peru e a quarta mais alta das Américas. Localizado na Cordilheira Branca, é uma montanha com dois picos principais (Norte e Sul), sendo o Sul o mais alto. A região é Patrimônio Mundial da UNESCO e oferece algumas das paisagens mais espetaculares dos Andes. A escalada requer conhecimentos técnicos de montanhismo em gelo e neve.",
    shortDescription: "A montanha mais alta do Peru, no coração da Cordilheira Branca.",
    uiaaGrade: "AD (Assez Difficile)",
    bestSeason: "Maio a Setembro",
    climbingDuration: "8-12 dias",
    culture: "Nome deriva de Huascar, último imperador inca legítimo. Para os povos quechuas, era morada dos apus (espíritos da montanha). Considerada sagrada e protetora da região.",
    firstAscent: "20 de julho de 1932 por equipe alemã-austríaca liderada por Philipp Borchers",
    logistics: "Acesso via Huaraz. Campo base Campo Morada (4.200m). Necessário guias locais experientes. Trilha bem estabelecida com refúgios.",
    permits: true,
    latitude: -9.1219,
    longitude: -77.6053,
    prominence: 2776,
    rockType: "Granito e metamórfica",
    basecamp: "Campo Morada (4.200m) - acesso por trilha de 3-4 horas",
    weatherConditions: "Estação seca bem definida. Avalanches frequentes. Condições de neve e gelo durante todo o ano nos picos.",
    historicalFacts: "Parte do Parque Nacional Huascarán (UNESCO). Afetado por terremotos históricos. Centro de estudos glaciológicos importantes.",
    accommodation: "Hotéis e hostels em Huaraz, refúgios na montanha, camping nos campos estabelecidos."
  },
  {
    name: "Cotopaxi",
    altitude: 5897,
    country: "Equador",
    state: "Cotopaxi",
    difficulty: "Intermediária",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "O Cotopaxi é um dos vulcões ativos mais altos do mundo e uma das montanhas mais escaladas do Equador. Famoso por seu cone quase perfeito coberto de neve, é um vulcão ativo que atrai montanhistas iniciantes em alta altitude. A escalada oferece excelente treinamento para montanhas maiores, com técnicas básicas de caminhada em neve e uso de grampos.",
    shortDescription: "Vulcão ativo com cone perfeito, ideal para iniciantes em alta altitude.",
    uiaaGrade: "F (Facile)",
    bestSeason: "Dezembro a Janeiro, Junho a Agosto",
    climbingDuration: "2-3 dias",
    culture: "Nome deriva do quéchua 'coto' (pescoço) e 'paksi' (lua). Para os povos indígenas, era morada de deuses e fonte de fertilidade para as terras. Considerado montanha sagrada pelos incas.",
    firstAscent: "28 de novembro de 1872 por Wilhelm Reiss e Angel Escobar",
    logistics: "Acesso fácil via Quito (1h30 de carro). Refúgio José Rivas (4.864m) bem equipado. Ideal para aclimatação para outras montanhas.",
    permits: true,
    latitude: -0.6769,
    longitude: -78.4371,
    prominence: 2404,
    rockType: "Rocha vulcânica (andesito)",
    basecamp: "Refúgio José Rivas (4.864m) - com camas, cozinha e equipamentos",
    weatherConditions: "Clima equatorial de altitude. Tempestades vespertinas frequentes. Condições estáveis de madrugada.",
    historicalFacts: "Última erupção significativa em 1877. Inspirou pintores como Frederic Edwin Church. Importante centro de pesquisa vulcanológica.",
    accommodation: "Hotéis em Quito, refúgio bem equipado na montanha. Possibilidade de camping."
  },
  {
    name: "Chimborazo",
    altitude: 6263,
    country: "Equador",
    state: "Chimborazo",
    difficulty: "Avançada",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "O Chimborazo é tecnicamente o ponto da Terra mais próximo do Sol devido ao abaulamento equatorial. Este vulcão extinto é a montanha mais alta do Equador e oferece escaladas técnicas desafiadoras. Alexander von Humboldt tentou escalá-lo em 1802, estabelecendo um recorde de altitude que durou 30 anos. A montanha requer técnicas avançadas de montanhismo em gelo.",
    shortDescription: "O ponto da Terra mais próximo do Sol, devido ao abaulamento equatorial.",
    uiaaGrade: "AD (Assez Difficile)",
    bestSeason: "Dezembro a Janeiro, Junho a Agosto",
    climbingDuration: "4-6 dias",
    culture: "Considerado pai de todas as montanhas pelos povos indígenas. Nome deriva do quimsa (três) e pukyu (nascente). Sagrado para várias culturas pré-colombianas.",
    firstAscent: "4 de janeiro de 1880 por Edward Whymper e irmãos Carrel",
    logistics: "Acesso via Riobamba. Refúgio Whymper (5.000m). Necessário aclimatação prévia. Várias rotas técnicas disponíveis.",
    permits: true,
    latitude: -1.4696,
    longitude: -78.8178,
    prominence: 4123,
    rockType: "Rocha vulcânica (andesito e dacito)",
    basecamp: "Refúgio Whymper (5.000m) - refúgio em homenagem ao primeiro a escalar",
    weatherConditions: "Ventos fortes constantes. Condições de gelo técnico. Clima equatorial de alta altitude.",
    historicalFacts: "Humboldt estabeleceu recorde mundial de altitude aqui em 1802. Inspirou teorias sobre distribuição de plantas por altitude.",
    accommodation: "Hotéis em Riobamba, refúgio na montanha. Camping possível mas não recomendado devido ao vento."
  },
  {
    name: "Illimani",
    altitude: 6438,
    country: "Bolívia",
    state: "La Paz",
    difficulty: "Avançada",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "O Illimani é a montanha mais proeminente da Cordilheira Real boliviana e o guardião de La Paz. Visível de toda a cidade, é considerado uma das escaladas mais belas dos Andes. A montanha possui três picos principais e oferece rotas técnicas variadas. É um símbolo nacional da Bolívia e aparece no escudo do país.",
    shortDescription: "O guardião de La Paz e símbolo nacional da Bolívia.",
    uiaaGrade: "AD (Assez Difficile)",
    bestSeason: "Maio a Setembro",
    climbingDuration: "5-7 dias",
    culture: "Nome aymará significa 'águia dourada'. Considerado apu (espírito da montanha) protetor de La Paz. Aparece no escudo nacional boliviano como símbolo de grandeza.",
    firstAscent: "7 de setembro de 1898 por William Martin Conway",
    logistics: "Acesso via La Paz e povoado de Pinaya. Campo base Nido de Cóndores (4.600m). Necessário guias locais especializados.",
    permits: true,
    latitude: -16.6500,
    longitude: -67.7833,
    prominence: 4517,
    rockType: "Granito e gnaisse",
    basecamp: "Nido de Cóndores (4.600m) - campo base tradicional",
    weatherConditions: "Estação seca bem definida. Ventos fortes nas cristas. Condições de neve e gelo permanentes.",
    historicalFacts: "Primeira montanha de 6000m escalada na América do Sul. Símbolo nacional aparece na moeda boliviana. Centro de expedições científicas.",
    accommodation: "Hotéis em La Paz, camping obrigatório na montanha. Infraestrutura básica em Pinaya."
  },
  {
    name: "Cerro Torre",
    altitude: 3128,
    country: "Argentina",
    state: "Santa Cruz",
    difficulty: "Extrema",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "O Cerro Torre é considerado uma das escaladas mais difíceis do mundo. Localizado na Patagônia, esta agulha de granito é famosa pelos ventos extremos, gelo verglas e condições climáticas impiedosas. A montanha foi centro de controvérsias sobre primeiras ascensões e representa o maior desafio técnico da escalada sul-americana.",
    shortDescription: "Uma das escaladas mais difíceis do mundo, na selvagem Patagônia.",
    uiaaGrade: "ED (Extrêmement Difficile)",
    bestSeason: "Dezembro a Março",
    climbingDuration: "7-15 dias (dependendo das condições)",
    culture: "Para os povos tehuelches, era uma montanha de espíritos selvagens. Símbolo da escalada extrema mundial. Inspirou livros e filmes sobre alpinismo.",
    firstAscent: "Controversa - primeira ascensão confirmada em 1974 por Casimiro Ferrari",
    logistics: "Acesso via El Calafate e El Chaltén. Aproximação de 3 dias. Condições extremamente variáveis. Requer experiência em escalada técnica.",
    permits: false,
    latitude: -49.2933,
    longitude: -73.1033,
    prominence: 1708,
    rockType: "Granito patagônico",
    basecamp: "Campo base Cerro Torre (700m) - após trilha de aproximação",
    weatherConditions: "Ventos podem exceder 200km/h. Formação constante de gelo verglas. Janelas de bom tempo muito raras.",
    historicalFacts: "Centro da famosa controvérsia Maestri-Egger. Considerado 'montanha impossível' por décadas. Meca da escalada técnica mundial.",
    accommodation: "Hotéis e hostels em El Chaltén, camping obrigatório na aproximação e escalada."
  },
  {
    name: "Fitz Roy",
    altitude: 3405,
    country: "Argentina",
    state: "Santa Cruz",
    difficulty: "Extrema",
    imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    description: "O Fitz Roy, conhecido pelos tehuelches como Chaltén ('montanha que fuma'), é um dos picos mais técnicos da Patagônia. Esta agulha de granito oferece escaladas extremamente técnicas em um ambiente selvagem e imprevisível. É considerado um dos maiores desafios da escalada mundial, atraindo os melhores alpinistas do planeta.",
    shortDescription: "Chaltén, a 'montanha que fuma', desafio supremo da escalada técnica.",
    uiaaGrade: "ED (Extrêmement Difficile)",
    bestSeason: "Dezembro a Março",
    climbingDuration: "5-12 dias (dependendo da rota)",
    culture: "Nome tehuelche 'Chaltén' significa 'montanha que fuma' devido às nuvens que se formam no pico. Considerada sagrada pelos povos originários da Patagônia.",
    firstAscent: "2 de fevereiro de 1952 por Lionel Terray e Guido Magnone (franceses)",
    logistics: "Acesso via El Chaltén. Aproximação de 1-2 dias. Múltiplas rotas técnicas. Requer equipamento completo de escalada em rocha e gelo.",
    permits: false,
    latitude: -49.2739,
    longitude: -73.0456,
    prominence: 2405,
    rockType: "Granito patagônico de alta qualidade",
    basecamp: "Campo base Poincenot (1.100m) - principal campo para Fitz Roy",
    weatherConditions: "Clima extremamente instável. Ventos catabáticos violentos. Janelas de bom tempo muito curtas e imprevisíveis.",
    historicalFacts: "Nome homenageia Robert FitzRoy, capitão do Beagle de Darwin. Símbolo da marca Patagonia. Meca mundial da escalada em granito.",
    accommodation: "Hotéis e hostels em El Chaltén, camping obrigatório durante a escalada. El Chaltén é capital nacional do trekking."
  }
];

async function seedSouthAmericaMountains() {
  console.log('🏔️ Adicionando montanhas famosas da América do Sul...');
  
  for (const mountain of southAmericaMountains) {
    try {
      const created = await prisma.mountain.create({
        data: mountain
      });
      console.log(`✅ Montanha criada: ${created.name} (${created.altitude}m)`);
    } catch (error) {
      console.error(`❌ Erro ao criar ${mountain.name}:`, error.message);
    }
  }
  
  console.log('🎉 Processo de seed concluído!');
}

seedSouthAmericaMountains()
  .catch((e) => {
    console.error('Erro durante o seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
