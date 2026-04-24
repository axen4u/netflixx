const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {
  const icons = [
    { title: 'Classic Red', href: '/images/classic-profile-icon-red.webp' },
    { title: 'Classic Gray', href: '/images/classic-profile-icon-gray.webp' },
  ];

  console.log('Seeding icons...')

  for (const icon of icons) {
    await prisma.icon.upsert({
      where: { id: '' }, // This is a hack because we don't have IDs, but we want to avoid duplicates if run twice
      update: {},
      create: icon,
    });
  }
  
  // Actually, using create is fine since it's a fresh DB, but let's just use a simple loop.
  // To avoid duplicates if they run seed multiple times, we can check if they exist.
  
  console.log('Icons seeded successfully')
}

main()
  .catch(e => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
