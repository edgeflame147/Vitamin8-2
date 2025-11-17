import Link from "next/link";

export default function LightModePage() {
  return (
    <div className="container light-mode">
      <h1>Light Mode Page</h1>

      <button>
        <Link href="/dark-mode">Dark-Mode</Link>
      </button>

      <button>
        <Link href="/light-mode">Light-Mode</Link>
      </button>
    </div>
  );
}