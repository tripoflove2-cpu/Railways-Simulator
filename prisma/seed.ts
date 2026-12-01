import 'dotenv/config';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const INITIAL_METADATA: ReadonlyArray<{
  key: string;
  value: string;
  description: string;
}> = [
  {
    key: 'platform.name',
    value: 'Indian Railway Simulator',
    description: 'Platform display name',
  },
  {
    key: 'platform.timezone',
    value: 'Asia/Kolkata',
    description: 'Canonical railway operational display timezone',
  },
  {
    key: 'platform.foundation_phase',
    value: 'phase-1',
    description: 'Current initialized schema foundation marker',
  },
];

async function main(): Promise<void> {
  await prisma.$transaction(async (tx) => {
    for (const item of INITIAL_METADATA) {
      await tx.systemMetadata.upsert({
        where: { key: item.key },
        update: {
          value: item.value,
          description: item.description,
        },
        create: {
          key: item.key,
          value: item.value,
          description: item.description,
        },
      });
    }
  });

  console.info(`Seeded ${String(INITIAL_METADATA.length)} system metadata records.`);
}

main()
  .catch((error: unknown) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
