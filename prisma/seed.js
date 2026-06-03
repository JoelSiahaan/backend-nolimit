import "dotenv/config";
import bcrypt from "bcryptjs";
import prisma from "../src/config/db.js";

async function main() {
  await prisma.post.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password123", 10);

  const users = await prisma.user.createMany({
    data: [
      {
        name: "John Doe",
        email: "john@example.com",
        password: passwordHash,
      },
      {
        name: "Jane Doe",
        email: "jane@example.com",
        password: passwordHash,
      },
    ],
  });

  const createdUsers = await prisma.user.findMany({
    orderBy: { email: "asc" },
  });

  const john = createdUsers.find((user) => user.email === "john@example.com");
  const jane = createdUsers.find((user) => user.email === "jane@example.com");

  if (!john || !jane) {
    throw new Error("Seeder failed to create base users");
  }

  await prisma.post.createMany({
    data: [
      {
        content: "Jane post 1",
        authorId: jane.id,
      },
      {
        content: "Jane post 2",
        authorId: jane.id,
      },
      {
        content: "Jane post 3",
        authorId: jane.id,
      },
      {
        content: "John post 1",
        authorId: john.id,
      },
      {
        content: "John post 2",
        authorId: john.id,
      },
      {
        content: "John post 3",
        authorId: john.id,
      },
    ],
  });

  console.log(`Seed completed: ${createdUsers.length} users created and 6 posts created.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });