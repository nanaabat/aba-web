import Link from "next/link";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`aba-box ${className}`} aria-label="Aba home">
      <span>A</span>
      <span>B</span>
      <span>A</span>
      <i aria-hidden="true" />
    </Link>
  );
}
