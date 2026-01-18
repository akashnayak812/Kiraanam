import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function createTestUsers() {
    try {
        // Create first user: admin/admin123
        const hashedPassword1 = await bcrypt.hash('admin123', 10);
        const user1 = await prisma.user.upsert({
            where: { username: 'admin' },
            update: {},
            create: {
                username: 'admin',
                password: hashedPassword1,
                email: 'admin@kiraanam.com',
                role: 'ADMIN'
            }
        });
        console.log('✅ User 1 created:', user1.username);

        // Create second user: testuser/test123
        const hashedPassword2 = await bcrypt.hash('test123', 10);
        const user2 = await prisma.user.upsert({
            where: { username: 'testuser' },
            update: {},
            create: {
                username: 'testuser',
                password: hashedPassword2,
                email: 'test@kiraanam.com',
                role: 'USER'
            }
        });
        console.log('✅ User 2 created:', user2.username);

        // Create some sample data for admin user
        const customer1 = await prisma.customer.create({
            data: {
                name: 'Rajesh Kumar',
                contactNumber: '+91 9876543210',
                email: 'rajesh@example.com',
                address: 'Mumbai, Maharashtra',
                userId: user1.id
            }
        });
        console.log('✅ Sample customer created for admin:', customer1.name);

        const product1 = await prisma.product.create({
            data: {
                name: 'Premium Basmati Rice',
                category: 'Grains',
                unitPrice: 150,
                stockQuantity: 100,
                reorderLevel: 20,
                supplierInfo: 'ABC Suppliers',
                userId: user1.id
            }
        });
        console.log('✅ Sample product created for admin:', product1.name);

        console.log('\n🎉 Test users created successfully!');
        console.log('\nLogin credentials:');
        console.log('User 1: admin / admin123');
        console.log('User 2: testuser / test123');
        console.log('\nEach user has isolated data. testuser starts with an empty dashboard.');

    } catch (error) {
        console.error('❌ Error creating test users:', error);
    } finally {
        await prisma.$disconnect();
    }
}

createTestUsers();
