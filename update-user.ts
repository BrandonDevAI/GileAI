import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const email = 'brandondevnunez@gmail.com';
  
  console.log('🗑️ Eliminando todos los registros de sesiones anónimas...');
  await prisma.anonymousSession.deleteMany({});
  
  console.log('🗑️ Eliminando usuarios anteriores (excepto brandondevnunez@gmail.com)...');
  await prisma.user.deleteMany({
    where: {
      email: {
        not: email
      }
    }
  });

  console.log('👑 Configurando cuenta premium...');
  const user = await prisma.user.findUnique({ where: { email } });
  
  if (user) {
    await prisma.user.update({
      where: { email },
      data: { isPremium: true, premiumUntil: new Date('2030-01-01'), coins: -1 }
    });
    console.log('✅ Usuario actualizado exitosamente a Premium Ilimitado.');
  } else {
    await prisma.user.create({
      data: {
        email,
        name: 'Brandon',
        isPremium: true,
        premiumUntil: new Date('2030-01-01'),
        coins: -1
      }
    });
    console.log('✅ Usuario Premium Ilimitado creado exitosamente.');
  }
}

main()
  .catch(e => {
    console.error('❌ Error ejecutando el script:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    console.log('Proceso finalizado.');
  });
