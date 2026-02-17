import Link from "next/link";

const tabs = [
  { href: "/gear", label: "장비" },
  { href: "/gallery", label: "갤러리" },
  { href: "/community", label: "커뮤니티" },
  { href: "/mypage", label: "마이페이지" }
];

export function TopNav() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-lg font-bold">
          Camera Community
        </Link>
        <nav className="flex gap-3 text-sm">
          {tabs.map((tab) => (
            <Link key={tab.href} href={tab.href} className="rounded-none border border-zinc-300 px-3 py-2 hover:bg-zinc-100">
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
