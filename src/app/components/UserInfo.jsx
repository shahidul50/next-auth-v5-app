import { signOut } from "next-auth/react";
import Image from "next/image";
import { redirect } from "next/navigation";
import { auth } from "../auth";
import Logout from "./Logout";
import ProfileImage from "../../../public/images/userLogo.png";

const UserInfo = async () => {
  const session = await auth();

  if (!session?.user) redirect("/");
  return (
    <div className="grid place-items-center h-screen">
      <div className="border-2 rounded-md p-8 bg-zince-300/10 flex flex-col gap-2 my-6">
        <div className="flex justify-center mb-4">
          {session?.user?.image !== undefined ? (
            <Image
              className="rounded-full"
              src={session?.user?.image}
              alt="User Logo"
              width={60}
              height={60}
            />
          ) : (
            <Image
              className="rounded-full"
              src={ProfileImage}
              alt="User Logo"
              width={60}
              height={60}
            />
          )}
        </div>
        <div>
          Name: <span className="font-bold">{session?.user?.name}</span>
        </div>
        <div>
          Email: <span className="font-bold">{session?.user?.email}</span>
        </div>
        <Logout />
      </div>
    </div>
  );
};

export default UserInfo;
