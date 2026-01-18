const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function addSampleCustomers() {
    const user = await prisma.user.findUnique({ where: { username: 'admin' } });
    if (!user) {
        console.log('No admin user found');
        return;
    }
    
    console.log('Adding customers for user:', user.id);
    
    const customers = [
        { name: 'Rajesh Kumar', contactNumber: '9876543210', email: 'rajesh@example.com', address: 'Shop No. 12, Main Market', creditLimit: 50000, currentDebt: 15000 },
        { name: 'Suresh Patel', contactNumber: '9876543211', email: 'suresh@example.com', address: '45, Gandhi Road', creditLimit: 30000, currentDebt: 8500 },
        { name: 'Vijay Sharma', contactNumber: '9876543212', email: 'vijay@example.com', address: 'Near Bus Stand', creditLimit: 25000, currentDebt: 0 },
        { name: 'Anil Verma', contactNumber: '9876543213', email: 'anil@example.com', address: '78, Station Road', creditLimit: 40000, currentDebt: 22000 },
        { name: 'Priya Devi', contactNumber: '9876543214', email: 'priya@example.com', address: 'New Colony', creditLimit: 20000, currentDebt: 5000 },
    ];
    
    for (const customer of customers) {
        try {
            const created = await prisma.customer.create({
                data: {
                    ...customer,
                    userId: user.id
                }
            });
            console.log('Created customer:', created.name);
        } catch (e) {
            console.log('Skipped (may exist):', customer.name);
        }
    }
    
    const count = await prisma.customer.count({ where: { userId: user.id } });
    console.log('Total customers for admin:', count);
}

addSampleCustomers()
    .then(() => prisma.$disconnect())
    .catch(e => {
        console.error(e);
        prisma.$disconnect();
    });
