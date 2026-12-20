import { ArrowRight } from "lucide-react";
import logo from "@/assets/logo.jpeg";
import { DASHBOARDS } from "@/lib/config";

const LINKS = [
  { href: DASHBOARDS, title: "Explore the dashboards", text: "A demo with sample data. No account needed." },
  { href: "/blacklink", title: "Sign in to Black Link", text: "Connect to your own server." },
  { href: "mailto:support@anoneurx.com", title: "Email us", text: "Ask about accounts or applications." },
];

/** Shown instead of the account forms until there is an API to check them. */
const AccountsClosed = () => (
  <div>
    <div className="text-center">
      <img src={logo} alt="" className="mx-auto h-14 w-14 object-contain" />
      <p className="mt-2 font-brand text-xl font-semibold tracking-wider text-white">Anoneurx</p>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-white">Accounts aren't open yet</h1>
      <p className="mt-3 text-sm leading-relaxed text-white/75">You'll be able to sign in and create an account here soon.</p>
    </div>
    <ul className="mt-7 space-y-2">
      {LINKS.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            className="group flex items-center justify-between gap-3 rounded-md bg-black/25 px-4 py-3 transition-colors hover:bg-black/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            <span>
              <span className="block text-sm font-medium text-white">{l.title}</span>
              <span className="mt-0.5 block text-xs text-white/65">{l.text}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default AccountsClosed;
