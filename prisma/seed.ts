import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Converted from database/seeders/RoleSeeder.php + DatabaseSeeder.php
async function main() {
  const roleNames = ["Super Admin", "Admin", "Doctor", "Patient"];
  const doctors = [
    { slug: "dr-anita-sharma", name: "Dr. Anita Sharma", specialty: "General Physician", qualification: "MBBS, MD (Internal Medicine)", experience: 14, rating: 4.9, reviews: 312, availability: "Mon - Sat, 9 AM - 2 PM", order: 1 },
  ]

  for (const name of roleNames) {
    await prisma.role.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  const superAdminRole = await prisma.role.findUniqueOrThrow({ where: { name: "Super Admin" } });

  const password = await bcrypt.hash("password", 10);
  await prisma.user.upsert({
    where: { email: "admin@urmilaclinic.test" },
    update: {},
    create: {
      name: "Clinic Admin",
      mobile: "9999999999",
      email: "admin@urmilaclinic.test",
      password,
      roleId: superAdminRole.id,
    },
  });
  await prisma.treatment.createMany({
    data: [
      {
        disease: "Arthritis",
        image: "https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg",
        description: "Homoeopathic treatment reduces joint inflammation and pain naturally.",
        symptoms: "Joint pain, swelling, stiffness, reduced mobility",
      },
      {
        disease: "Migraine",
        image: "https://images.pexels.com/photos/3807517/pexels-photo-3807517.jpeg",
        description: "Natural remedies to reduce frequency and intensity of migraines.",
        symptoms: "Severe headache, nausea, light sensitivity, vomiting",
      },
      {
        disease: "Diabetes",
        image: "https://images.pexels.com/photos/6823568/pexels-photo-6823568.jpeg",
        description: "Homoeopathy helps regulate blood sugar and manage symptoms.",
        symptoms: "Frequent urination, excessive thirst, fatigue, blurred vision",
      },
      {
        disease: "Asthma",
        image: "https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg",
        description: "Treats respiratory inflammation and reduces asthma attacks.",
        symptoms: "Wheezing, shortness of breath, chest tightness, coughing",
      },
      {
        disease: "Eczema",
        image: "https://images.pexels.com/photos/5069432/pexels-photo-5069432.jpeg",
        description: "Homoeopathic treatment relieves skin inflammation and itching.",
        symptoms: "Itchy skin, redness, dry patches, blisters",
      },
      {
        disease: "Thyroid",
        image: "https://images.pexels.com/photos/7089401/pexels-photo-7089401.jpeg",
        description: "Balances thyroid hormone levels through natural remedies.",
        symptoms: "Fatigue, weight changes, hair loss, mood swings",
      },
      {
        disease: "Anxiety",
        image: "https://images.pexels.com/photos/3807730/pexels-photo-3807730.jpeg",
        description: "Calms the nervous system and reduces anxiety naturally.",
        symptoms: "Restlessness, rapid heartbeat, sweating, worry",
      },
      {
        disease: "Sinusitis",
        image: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg",
        description: "Clears sinus congestion and reduces inflammation effectively.",
        symptoms: "Nasal congestion, facial pain, headache, runny nose",
      },
      {
        disease: "Psoriasis",
        image: "https://images.pexels.com/photos/5938244/pexels-photo-5938244.jpeg",
        description: "Treats chronic skin condition with long-lasting relief.",
        symptoms: "Scaly patches, red skin, itching, dry cracked skin",
      },
      {
        disease: "Insomnia",
        image: "https://images.pexels.com/photos/3771069/pexels-photo-3771069.jpeg",
        description: "Promotes natural sleep patterns without dependency.",
        symptoms: "Difficulty sleeping, waking at night, fatigue, irritability",
      },
    ],
  });
  for (const d of doctors) {
    await prisma.doctor.upsert({ where: { slug: d.slug }, update: d, create: d })
  }

  console.log("Seed complete. Login with admin@urmilaclinic.test / password");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
