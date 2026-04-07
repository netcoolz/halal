import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "15px 30px",
      background: "#ffffff",
      boxShadow: "0 2px 10px rgba(0,0,0,0.05)"
    }}>
      <h2>🐪 حلال</h2>

      <div style={{display:"flex", gap:20}}>
        <Link href="/livestock">حلال للبيع</Link>
        <Link href="/auctions">مزادات</Link>
        <Link href="/supplies">مستلزمات</Link>
      </div>
    </nav>
  );
}