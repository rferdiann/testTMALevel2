'use client';
import { useState } from "react";
import Link from "next/link";
import {signIn, useSession} from "next-auth/react";
import { useRouter } from "next/navigation";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const { status } = useSession();
  const router = useRouter();
  const formSubmitted = async (event: { preventDefault: () => void; }) => {
    event.preventDefault();
    setPending(true);

    try {
      const res = await signIn('credentials', {
        redirect: false,
        email,
        password,
      });
      if (res?.error ) {
        console.log('res error :::: ',res)
        setErrorMessage(res.error);
        setPending(false);
      } else {
        setPending(false);
        // Handle successful login here (e.g., redirect or store user data)
        router.push("/dashboard");
  
      }
    } catch (error) {
      console.error("Login error:", error);
      setErrorMessage("An error occurred during login");
      setPending(false);
    }
  };


  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <form className="w-124 grid gap-4" >
        <h2 className="text-blue-950 text-center">LOGIN APP</h2>
        <input name="email" type="email" className="border-2 border-gray-300 p-2 rounded-md text-black" placeholder="email" />
        <input name="password" type="password" className="border-2 border-gray-300 p-2 rounded-md text-black" placeholder="password" />
        <button className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600">Login</button>
      </form>
    </div>
  );
}

// action={credentialsAction}
