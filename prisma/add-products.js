const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function addSampleProducts() {
    const user = await prisma.user.findUnique({ where: { username: 'admin' } });
    if (!user) {
        console.log('No admin user found');
        return;
    }
    
    console.log('Adding products for user:', user.id);
    
    const products = [
        { name: 'Basmati Rice Premium 25kg', category: 'Basmati', unitPrice: 2500, stockQuantity: 50, reorderLevel: 10 },
        { name: 'Sona Masoori Rice 25kg', category: 'Sona Masoori', unitPrice: 1800, stockQuantity: 75, reorderLevel: 15 },
        { name: 'Ponni Rice 25kg', category: 'Ponni', unitPrice: 1600, stockQuantity: 100, reorderLevel: 20 },
        { name: 'Kolam Rice 25kg', category: 'Kolam', unitPrice: 1400, stockQuantity: 80, reorderLevel: 15 },
        { name: 'Idli Rice 25kg', category: 'Idli Rice', unitPrice: 1200, stockQuantity: 60, reorderLevel: 10 },
    ];
    
    for (const product of products) {
        try {
            const created = await prisma.product.create({
                data: {
                    ...product,
                    userId: user.id
                }
            });
            console.log('Created:', created.name);
        } catch (e) {
            console.log('Skipped (may exist):', product.name);
        }
    }
    
    const count = await prisma.product.count({ where: { userId: user.id } });
    console.log('Total products for admin:', count);
}

addSampleProducts()
    .then(() => prisma.$disconnect())
    .catch(e => {
        console.error(e);
        prisma.$disconnect();
    });
