import RegisterForm from "../components/RegisterForm";
import { redirect } from "next/navigation";
import { auth } from "../auth";
const Register = async () => {
  const session = await auth();
  if (session?.user) {
    redirect("/dashboard");
  }
  return <RegisterForm />;
};

export default Register;
