import { Prisma } from "@/app/generated/prisma/browser";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const userData: Prisma.UserCreateInput[] = [
  {
    username: "Umakant05",
    email: "umakantrajpoot@gmail.com",
    roleId: 1,
    password: 'Uma@250986'
  }
];

export async function main() {
  for (const u of userData) {
    await prisma.user.create({ data: u });
  }
}

main();