import { SignUp } from "@clerk/nextjs";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-cyan-600/8 rounded-full blur-[100px]" />
        <div className="grid-pattern absolute inset-0 opacity-20" />
      </div>

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mb-8 group">
        <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-violet-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
          <Sparkles className="h-5 w-5 text-white" />
        </div>
        <span className="text-2xl font-bold font-display gradient-text">ArtificAI</span>
      </Link>

      <SignUp
        appearance={{
          elements: {
            rootBox: "w-full max-w-md",
          },
        }}
      />
    </div>
  );
}
