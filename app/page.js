import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

// HINT: Use the `usePathname` hook to get the current pathname.
// HINT: Use the `clsx` utility to conditionally apply the 'dark-mode' class.
// HINT: There should also be two new pages we are redirecting to. Think about how we make more pages within Next.js.

function Home() {
  const pathname = usePathname();

  const container = clsx("container", {
    "dark-mode": pathname === "/dark-mode",
    "light-mode": pathname === "/light-mode",
  });

  return (
    <div className={container}>
      <h1>Home Page</h1>

      <button>
        <Link href="/dark-mode">Dark-Mode</Link>
      </button>

      <button>
        <Link href="/light-mode">Light-Mode</Link>
      </button>
    </div>
  );
}

export default Home;