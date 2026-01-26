"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function signInUser(email: string, password: string) {
  try {
    const result = await auth.api.signInEmail({
      body: { email, password },
      headers: headers(), 
    });

    if (!result.user) {
      throw new Error("Email ou senha inválidos");
    }

    return result;
  } catch (err) {
    console.error("SignIn error:", err);
    throw err;
  }
}
