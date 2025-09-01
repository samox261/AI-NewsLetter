//client component
//access this page if they are not authenticated. 
// If they are then no need for this page , we can redirect to Dashbpoard
'use client';
import { createClient } from "@/lib/client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function SigninPage() {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const supabase = createClient();

  const router = useRouter();
  


  async function handleAuth(event: React.FormEvent) {
    event.preventDefault();

    try {

      if (isSignup) {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setMessage('Check Your email for confirmation');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        router.push('/dashboard');
      }

    } catch {

    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Personalized AI Newsletter
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            {isSignup ? 'Create your account to get started' : 'Sign in to your account'}
          </p>
        </div>

        <div>
          <form className="mt-8 space-y-6" onSubmit={handleAuth}>

            {message && (
              <div className="p-4 mb-4 text-sm rounded-lg">
                <p className="text-center font-medium text-indigo-600"> {message} </p>
              </div>
            )}

            <div className="space-y-4">
              {isSignup && (
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-black"
                  />
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-black"
                />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-black"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                {isSignup ? 'Sign up' : 'Sign in'}
              </button>
            </div>
          </form>
          <div className="mt-4 text-center">
            <div className="flex items-center justify-center space-x-2">
              <span className="text-gray-600 text-sm">
                {isSignup ? 'Already have an account?' : "Don't have an account?"}
              </span>
              <button
                onClick={() => setIsSignup(!isSignup)}
                className="text-indigo-600 hover:text-indigo-500 text-sm font-medium"
              >
                {isSignup ? 'Sign in' : 'Sign up'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
