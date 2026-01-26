import { authClient } from "@/lib/auth-client";

export async function signUpUser(name: string, email: string, password: string) {
  try {
    const { data, error } = await authClient.signUp.email({
      name,
      email,
      password,
      callbackURL: "/dashboard",
    });

    if (error) {
      throw new Error(error.message || "Não foi possível criar a conta");
    }

    return data;
  } catch (err) {
    console.error("SignUp error:", err);
    throw err;
  }
}
