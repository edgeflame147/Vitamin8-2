import Link from "next/link";

export default function DarkModePage() {
  return (
    <div className="container dark-mode">
      <h1>Dark Mode Page</h1>

      <button>
        <Link href="/dark-mode">Dark-Mode</Link>
      </button>

      <button>
        <Link href="/light-mode">Light-Mode</Link>
      </button>
    </div>
  );
}