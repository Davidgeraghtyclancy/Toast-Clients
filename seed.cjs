
/* Simple seed with one org, one client, and an admin user */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
  const org = await prisma.org.create({ data: { name: 'Your Agency' } });
  const client = await prisma.client.create({ data: { name: 'Sport London Group', orgId: org.id } });
  const password = await bcrypt.hash('admin123', 10);
  await prisma.user.create({
    data: {
      email: 'admin@youragency.com',
      name: 'Admin',
      orgId: org.id,
      role: 'ADMIN',
      password,
    }
  });
  await prisma.ticket.create({
    data: {
      clientId: client.id,
      title: 'Update £5 corkage banners',
      description: 'Swap creative set B across paid and site.',
      priority: 'HIGH',
      status: 'IN_PROGRESS',
      createdBy: 'Admin'
    }
  });
}

main().catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
