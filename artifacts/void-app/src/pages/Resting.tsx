import { Link } from "wouter";
import { HelplineList } from "@/components/HelplineList";

// Shown for features that need the API server, which is not deployed.
const COPY = {
  chat: {
    title: "the chat is offline.",
    body: "no one is on the other end of this page right now, so nothing you write here would get an answer.",
  },
  diary: {
    title: "the diary is offline.",
    body: "it can't save anything right now, so please don't trust it with your words yet.",
  },
} as const;

const STILL_WORKS = [
  { href: "/breathe", label: "breathe" },
  { href: "/ground", label: "ground yourself" },
  { href: "/letter", label: "write a letter and let it go" },
];

export default function Resting({ feature }: { feature: keyof typeof COPY }) {
  const { title, body } = COPY[feature];

  return (
    <div className="min-h-[100dvh] bg-black text-white font-mono flex justify-center p-6 py-16 pb-28">
      <main className="w-full max-w-md">
        <Link href="/dashboard" className="text-white/60 hover:text-white text-sm transition-colors">
          ← back
        </Link>
        <h1 className="text-2xl mt-10 mb-4">{title}</h1>
        <p className="text-white/70 leading-relaxed mb-10">{body}</p>

        <h2 className="text-lg mb-2">if tonight is heavy, please call someone</h2>
        <p className="text-white/70 leading-relaxed mb-6">
          these are helplines in india. if you're in danger right now, call 112.
        </p>
        <HelplineList />

        <h2 className="text-lg mt-12 mb-4">what still works here</h2>
        <ul className="space-y-3">
          {STILL_WORKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-white/70 hover:text-white underline underline-offset-4 transition-colors">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
