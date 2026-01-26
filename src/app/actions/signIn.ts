import { authClient } from "@/lib/auth-client";

export async function signInUser(email: string, password: string) {
  try {
    const { data, error } = await authClient.signIn.email({
      email,
      password,
      callbackURL: "/dashboard",
    });

    if (error) {
      throw new Error(error.message || "Email ou senha inválidos");
    }

    return data;
  } catch (err) {
    console.error("SignIn error:", err);
    throw err;
  }
}
