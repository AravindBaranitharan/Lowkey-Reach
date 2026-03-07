import { redirect } from "next/navigation";
import SignInForm from "@/components/auth/sign-in-form";
import { getSession } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default function SignInPage() {
  const session = getSession();

  if (session) {
    redirect("/dashboard");
  }

  return (
    <main className="container-main flex min-h-[calc(100vh-120px)] items-center justify-center py-14 md:py-20">
      <SignInForm />
    </main>
  );
}