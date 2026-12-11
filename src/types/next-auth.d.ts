import "next-auth";
import "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      mobile: string;
      roleId: number;
      role: string;
    };
  }

  interface User {
    id: string;
    roleId: number;
    role: string;
    mobile: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    roleId: number;
    role: string;
    mobile: string;
  }
}

export type Doctor = {
  slug: string
  name: string
  specialty: string
  qualification: string
  experience: number // years
  rating: number
  reviews: number
  availability: string
  image?: string // e.g. "/doctors/anita-sharma.jpg" (put files in /public/doctors)
}
