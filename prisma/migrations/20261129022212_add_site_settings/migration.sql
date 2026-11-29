-- CreateTable
CREATE TABLE "site_settings" (
    "id" SERIAL NOT NULL,
    "clinic_name" TEXT NOT NULL DEFAULT 'Curative',
    "tagline" TEXT NOT NULL DEFAULT 'Healing Naturally, Living Healthy',
    "doctor_name" TEXT NOT NULL DEFAULT 'Dr. Deepak Singh (BHMS)',
    "designation" TEXT NOT NULL DEFAULT 'Homoeopathic Consultant',
    "address" TEXT NOT NULL DEFAULT 'Baraunsha, Sultanpur, Uttar Pradesh',
    "phone" TEXT NOT NULL DEFAULT '+91 9695455228',
    "email" TEXT NOT NULL DEFAULT 'deepaksingh901011994@gmail.com',
    "hours" TEXT NOT NULL DEFAULT 'Mon – Sat, 9:00 AM – 7:00 PM',
    "whatsapp" TEXT NOT NULL DEFAULT 'https://wa.me/919695455228',
    "facebook" TEXT NOT NULL DEFAULT '',
    "instagram" TEXT NOT NULL DEFAULT '',
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "site_settings_pkey" PRIMARY KEY ("id")
);
