import LoginForm from "./components/LoginForm";
import { auth } from "./auth";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth()
  console.log(session?.user);

  if (session?.user) redirect('/dashboard')

  return (
    <main>
      <LoginForm />
    </main>
  )
}
