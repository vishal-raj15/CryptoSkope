"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaTwitter } from "react-icons/fa";

export default function LoginPage() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black selection:bg-primary/30">

      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[20%] h-[20%] rounded-full bg-emerald-500/10 blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-[420px] mx-4 p-8 sm:p-10 space-y-8 bg-zinc-950/50 backdrop-blur-xl rounded-3xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl shadow-inner mb-2 border border-white/5">
            <img
              src="/logo.png"
              alt="CryptoSkope Logo"
              className="w-14 h-14 rounded-xl shadow-2xl"
            />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
            CryptoSkope
          </h1>
          <p className="text-sm font-medium text-zinc-400">
            Your gateway to the decentralized future
          </p>
        </div>

        <div className="space-y-4 pt-4">
          <Button
            variant="outline"
            className="group w-full flex items-center justify-center gap-3 py-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-md"
            onClick={() => signIn("google", { callbackUrl: "/" })}
          >
            <div className="bg-white p-1 rounded-full group-hover:scale-110 transition-transform">
              <FcGoogle className="w-5 h-5" />
            </div>
            <span className="text-[15px] font-semibold text-zinc-200">Continue with Google</span>
          </Button>

          <Button
            variant="outline"
            className="group w-full flex items-center justify-center gap-3 py-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-md"
            onClick={() => alert('GitHub sign-in coming soon!')}
          >
            <FaGithub className="w-6 h-6 text-zinc-300 group-hover:text-white group-hover:scale-110 transition-all" />
            <span className="text-[15px] font-semibold text-zinc-200">Continue with GitHub</span>
          </Button>

          <Button
            variant="outline"
            className="group w-full flex items-center justify-center gap-3 py-6 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-md"
            onClick={() => alert('Twitter sign-in coming soon!')}
          >
            <FaTwitter className="w-6 h-6 text-[#1DA1F2] group-hover:scale-110 transition-transform" />
            <span className="text-[15px] font-semibold text-zinc-200">Continue with Twitter</span>
          </Button>
        </div>

        <div className="pt-4 text-center">
          <p className="text-xs text-zinc-500">
            By signing in, you agree to our <a href="#" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">Terms of Service</a> and <a href="#" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}