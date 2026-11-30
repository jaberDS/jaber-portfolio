import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#060b17] px-6 text-center">
      <p className="font-mono text-sm tracking-widest text-cyan-400">ERROR 404</p>
      <h1 className="mt-3 text-5xl font-bold text-white">Access denied.</h1>
      <p className="mt-3 text-slate-400">This page does not exist.</p>
      <Link href="/" className="mt-8 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-[#060b17]">Back to portfolio</Link>
    </main>
  );
}