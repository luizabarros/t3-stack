import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { db, users } from "@/server/db"
import { accounts, sessions, verificationTokens } from "@/server/db/schema/auth"

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: users,
      account: accounts,
      session: sessions,
      verification: verificationTokens,
    }
  }),
  emailAndPassword: {
    enabled: true,
  },
})
