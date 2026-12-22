"use server";

import { redirect } from "next/navigation";
import { knock, leave, type Knock } from "./session";

export async function login(_: Knock | null, form: FormData): Promise<Knock> {
  const answer = await knock(String(form.get("password") ?? ""));
  if (answer !== "in") return answer;
  const to = String(form.get("to") ?? "");
  redirect(/^\/admin(?:[/?]|$)/.test(to) ? to : "/admin");
}

export async function logout() {
  await leave();
  redirect("/admin/login");
}
