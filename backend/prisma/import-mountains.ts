import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

interface MountainImportData {
  name: string;
  altitude: number;
  country: string;
  state: string;
  difficulty: string;
  latitude?: number;
  longitude?: number;
  description?: string;
}

/**
 * Script para importar montanhas de um arquivo JSON
 * 
 * Formato esperado do JSON:
 * [
 *   {
 *     "name": "Nome da Montanha",
 *     "altitude": 1000,
 *     "country": "País",
 *     "state": "Estado/Região",
 *     "difficulty": "Iniciante|Intermediária|Avançada|Extrema"
 *   }
 * ]
 */

async function importMountainsFromJSON(filePath: string) {
  try {
    // Verificar se o arquivo existe
    if (!fs.existsSync(filePath)) {
      throw new Error(`Arquivo não encontrado: ${filePath}`);
    }

    // Ler o arquivo JSON
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const mountainsData: MountainImportData[] = JSON.parse(fileContent);

    console.log(`📁 Arquivo carregado: ${mountainsData.length} montanhas encontradas`);

    let created = 0;
    let skipped = 0;
    let errors = 0;

    for (const mountainData of mountainsData) {
      try {
        // Validar dados obrigatórios
        if (!mountainData.name || !mountainData.altitude || !mountainData.country || !mountainData.state || !mountainData.difficulty) {
          console.error(`❌ Dados incompletos para montanha: ${mountainData.name || 'nome não informado'}`);
          errors++;
          continue;
        }

        // Verificar se a montanha já existe
        const existingMountain = await prisma.mountain.findUnique({
          where: { name: mountainData.name }
        });

        if (!existingMountain) {
          await prisma.mountain.create({
            data: {
              name: mountainData.name,
              altitude: mountainData.altitude,
              country: mountainData.country,
              state: mountainData.state,
              difficulty: mountainData.difficulty,
            }
          });
          console.log(`✅ Montanha criada: ${mountainData.name} (${mountainData.altitude}m)`);
          created++;
        } else {
          console.log(`⏭️  Montanha já existe: ${mountainData.name}`);
          skipped++;
        }
      } catch (error) {
        console.error(`❌ Erro ao processar montanha ${mountainData.name}:`, error);
        errors++;
      }
    }

    console.log('\n📊 Resumo da importação:');
    console.log(`✅ Criadas: ${created}`);
    console.log(`⏭️  Ignoradas (já existem): ${skipped}`);
    console.log(`❌ Erros: ${errors}`);
    console.log(`📋 Total processadas: ${created + skipped + errors}`);

  } catch (error) {
    console.error('❌ Erro durante a importação:', error);
    throw error;
  }
}

async function importMountainsFromCSV(filePath: string) {
  try {
    // Verificar se o arquivo existe
    if (!fs.existsSync(filePath)) {
      throw new Error(`Arquivo não encontrado: ${filePath}`);
    }

    // Ler o arquivo CSV
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const lines = fileContent.split('\n');
    
    // Assumir que a primeira linha contém os cabeçalhos
    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    
    console.log(`📁 Arquivo CSV carregado: ${lines.length - 1} linhas encontradas`);
    console.log(`📋 Cabeçalhos: ${headers.join(', ')}`);

    let created = 0;
    let skipped = 0;
    let errors = 0;

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue; // Pular linhas vazias

      try {
        const values = line.split(',').map(v => v.trim());
        
        // Mapear colunas (ajustar conforme necessário)
        const nameIndex = headers.findIndex(h => h.includes('name') || h.includes('nome'));
        const altitudeIndex = headers.findIndex(h => h.includes('altitude') || h.includes('height') || h.includes('elevation'));
        const countryIndex = headers.findIndex(h => h.includes('country') || h.includes('país') || h.includes('pais'));
        const stateIndex = headers.findIndex(h => h.includes('state') || h.includes('estado') || h.includes('region'));
        const difficultyIndex = headers.findIndex(h => h.includes('difficulty') || h.includes('dificuldade'));

        if (nameIndex === -1 || altitudeIndex === -1) {
          console.error(`❌ Colunas obrigatórias não encontradas na linha ${i + 1}`);
          errors++;
          continue;
        }

        const mountainData = {
          name: values[nameIndex],
          altitude: parseInt(values[altitudeIndex]),
          country: values[countryIndex] || 'Não informado',
          state: values[stateIndex] || 'Não informado',
          difficulty: values[difficultyIndex] || 'Intermediária',
        };

        // Verificar se a montanha já existe
        const existingMountain = await prisma.mountain.findUnique({
          where: { name: mountainData.name }
        });

        if (!existingMountain) {
          await prisma.mountain.create({
            data: mountainData
          });
          console.log(`✅ Montanha criada: ${mountainData.name} (${mountainData.altitude}m)`);
          created++;
        } else {
          console.log(`⏭️  Montanha já existe: ${mountainData.name}`);
          skipped++;
        }
      } catch (error) {
        console.error(`❌ Erro ao processar linha ${i + 1}:`, error);
        errors++;
      }
    }

    console.log('\n📊 Resumo da importação:');
    console.log(`✅ Criadas: ${created}`);
    console.log(`⏭️  Ignoradas (já existem): ${skipped}`);
    console.log(`❌ Erros: ${errors}`);

  } catch (error) {
    console.error('❌ Erro durante a importação:', error);
    throw error;
  }
}

async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    console.log(`
🏔️  Script de Importação de Montanhas

Uso:
  npm run import-mountains <caminho-do-arquivo>

Formatos suportados:
  - JSON: .json
  - CSV: .csv

Exemplos:
  npm run import-mountains ./data/mountains.json
  npm run import-mountains ./data/mountains.csv

Para JSON, o formato esperado é:
[
  {
    "name": "Nome da Montanha",
    "altitude": 1000,
    "country": "País",
    "state": "Estado",
    "difficulty": "Iniciante|Intermediária|Avançada|Extrema"
  }
]

Para CSV, as colunas devem incluir pelo menos: name, altitude
Colunas opcionais: country, state, difficulty
    `);
    return;
  }

  const filePath = path.resolve(args[0]);
  const fileExtension = path.extname(filePath).toLowerCase();

  console.log(`🏔️  Iniciando importação de montanhas...`);
  console.log(`📁 Arquivo: ${filePath}`);
  console.log(`📋 Formato: ${fileExtension}`);

  try {
    if (fileExtension === '.json') {
      await importMountainsFromJSON(filePath);
    } else if (fileExtension === '.csv') {
      await importMountainsFromCSV(filePath);
    } else {
      throw new Error(`Formato de arquivo não suportado: ${fileExtension}. Use .json ou .csv`);
    }

    console.log('\n🎉 Importação concluída com sucesso!');
  } catch (error) {
    console.error('\n❌ Falha na importação:', error);
    process.exit(1);
  }
}

main()
  .catch((e) => {
    console.error('❌ Erro fatal:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
