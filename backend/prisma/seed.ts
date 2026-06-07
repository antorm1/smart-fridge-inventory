import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const seedItems = [
    { name: "Apples", category: "produce", expiryDays: 7, quantity: 3, unit: "pcs" },
    { name: "Milk", category: "dairy", expiryDays: 5, quantity: 1, unit: "L" },
    { name: "Chicken breast", category: "protein", expiryDays: 2, quantity: 2, unit: "packs" },
    { name: "Spinach", category: "produce", expiryDays: 3, quantity: 1, unit: "bunch" },
    { name: "Yogurt", category: "dairy", expiryDays: 10, quantity: 4, unit: "cups" },
  ];
  // Drop-in hint: seed logic can expand to create default pantry items when a user signs up.
  console.log("Seed logic is scaffolded.");
}

main()
  .then(async () => { await prisma.$disconnect(); })
  .catch(async (err) => { console.error(err); await prisma.$disconnect(); process.exit(1); });
