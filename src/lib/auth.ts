import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Admin",
      credentials: {
        login: { label: "Login", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const expectedLogin = process.env.ADMIN_LOGIN || "admin";
        const expectedPassword = process.env.ADMIN_PASSWORD || "123456";

        if (
          credentials?.login === expectedLogin &&
          credentials?.password === expectedPassword
        ) {
          return { id: "admin", name: "Ads Pulse Admin", email: "admin@adspulse.eu" };
        }
        return null;
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET || "ads-pulse-nextauth-secret-key",
};
