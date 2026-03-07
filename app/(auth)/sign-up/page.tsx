import { redirect } from "next/navigation";
import SignUpForm from "@/components/auth/sign-up-form";
import { getSession } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default function SignUpPage() {
  const session = getSession();

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="container-main flex min-h-[calc(100vh-120px)] items-center justify-center py-14 md:py-20">
      <SignUpForm />
    </main>
  );
}