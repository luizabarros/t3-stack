"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function signUpUser(name: string, email: string, password: string) {
  try {
    const result = await auth.api.signUpEmail({
      body: { name, email, password },
      headers: headers(), 
    });

    if (!result.user) {
      throw new Error("Não foi possível criar a conta");
    }

    return result;
  } catch (err) {
    console.error("SignUp error:", err);
    throw err;
  }
}
