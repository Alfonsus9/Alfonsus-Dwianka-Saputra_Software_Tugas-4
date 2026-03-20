require("dotenv").config();

const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      { name: "Mouse", price: 100000, category: "Electronics", stock: 10 },
      { name: "Keyboard", price: 200000, category: "Electronics", stock: 5 },
      { name: "Monitor", price: 1500000, category: "Electronics", stock: 3 },
      { name: "Laptop Stand", price: 250000, category: "Accessories", stock: 15 },
      { name: "USB Hub", price: 80000, category: "Accessories", stock: 25 },
      { name: "Headset Gaming", price: 350000, category: "Electronics", stock: 7 },
      { name: "Webcam", price: 300000, category: "Electronics", stock: 12 },
      { name: "Flashdisk 32GB", price: 60000, category: "Storage", stock: 50 },
      { name: "Harddisk External", price: 900000, category: "Storage", stock: 6 },
      { name: "Meja Komputer", price: 1200000, category: "Furniture", stock: 2 }
    ],
  });

  console.log("Seed berhasil!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());