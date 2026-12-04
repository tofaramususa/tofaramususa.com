import Link from "next/link";

const links = [
  { href: "/posts", label: "Posts" },
  { href: "/projects", label: "Projects" },
  { href: "/hire", label: "Hire" },
];

export const Navbar = () => {
  return (
    <nav className="mx-auto mt-12 mb-8 max-w-xl fade-in md:mt-16">
      <div className="grid gap-2">
        <div className="flex flex-col items-center justify-center">
          <Link href="/">
            <div
              className="font-['Departure_Mono'] font-black text-blue text-4xl md:text-5xl tracking-tight leading-none transform hover:scale-105 transition-transform duration-200"
              style={{ textShadow: "0.5px 0.5px 0px #0043ff" }}
            >
              TOFARA MUSUSA
            </div>
          </Link>
          <div className="mt-4 flex gap-6 font-['Departure_Mono'] text-sm text-smoke">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-blue transition-colors">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
