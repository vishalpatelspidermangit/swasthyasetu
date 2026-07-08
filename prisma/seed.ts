import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("Cleaning up existing data...");
  await prisma.aIInsight.deleteMany();
  await prisma.test.deleteMany();
  await prisma.ward.deleteMany();
  await prisma.doctor.deleteMany();
  await prisma.medicine.deleteMany();
  await prisma.user.deleteMany();
  await prisma.facility.deleteMany();
  await prisma.district.deleteMany();

  console.log("Seeding District...");
  const district = await prisma.district.create({
    data: { name: "North Health District" },
  });

  console.log("Seeding Facilities...");
  const phc1 = await prisma.facility.create({
    data: { name: "Green Valley PHC", type: "PHC", districtId: district.id },
  });
  const phc2 = await prisma.facility.create({
    data: { name: "Sunrise PHC", type: "PHC", districtId: district.id },
  });
  const chc1 = await prisma.facility.create({
    data: { name: "Central CHC", type: "CHC", districtId: district.id },
  });

  console.log("Seeding Users...");
  const hashedPassword = await bcrypt.hash("password123", 10);
  
  await prisma.user.create({
    data: {
      name: "John Staff",
      email: "staff@swasthyasetu.gov",
      password: hashedPassword,
      role: "STAFF",
      facilityId: phc1.id,
    }
  });

  await prisma.user.create({
    data: {
      name: "Dr. Smith (MO)",
      email: "mo@swasthyasetu.gov",
      password: hashedPassword,
      role: "MEDICAL_OFFICER",
      facilityId: chc1.id,
    }
  });

  await prisma.user.create({
    data: {
      name: "Admin Jane",
      email: "admin@swasthyasetu.gov",
      password: hashedPassword,
      role: "DISTRICT_ADMIN",
    }
  });

  console.log("Seeding Medicines, Doctors, Wards, Tests...");
  const facilities = [phc1, phc2, chc1];
  for (const facility of facilities) {
    // Medicines
    await prisma.medicine.createMany({
      data: [
        { name: "Paracetamol", stock: Math.floor(Math.random() * 500) + 10, avgDailyConsumption: 50, facilityId: facility.id },
        { name: "Amoxicillin", stock: Math.floor(Math.random() * 200) + 5, avgDailyConsumption: 20, facilityId: facility.id },
        { name: "ORS Packets", stock: Math.floor(Math.random() * 1000) + 50, avgDailyConsumption: 100, facilityId: facility.id },
      ]
    });

    // Doctors
    await prisma.doctor.createMany({
      data: [
        { name: `Dr. A (${facility.name})`, specialty: "General", present: true, facilityId: facility.id },
        { name: `Dr. B (${facility.name})`, specialty: "Pediatrics", present: Math.random() > 0.5, facilityId: facility.id },
      ]
    });

    // Wards
    await prisma.ward.create({
      data: { name: "General Ward", capacity: 50, occupiedBeds: Math.floor(Math.random() * 50), facilityId: facility.id }
    });

    // Tests
    await prisma.test.createMany({
      data: [
        { name: "Blood Test", available: true, facilityId: facility.id },
        { name: "X-Ray", available: facility.type === "CHC", facilityId: facility.id }, // Only CHC has X-Ray
      ]
    });
  }

  console.log("Database seeded successfully!");
  console.log("--- Credentials ---");
  console.log("STAFF: staff@swasthyasetu.gov / password123");
  console.log("MO: mo@swasthyasetu.gov / password123");
  console.log("ADMIN: admin@swasthyasetu.gov / password123");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
