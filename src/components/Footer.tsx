import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-nakayoshi-cream border-t border-nakayoshi-beige py-8 px-4 mt-auto">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-4">
        <div className="flex gap-6 text-sm">
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-nakayoshi-text hover:text-nakayoshi-green transition-colors"
          >
            X（Twitter）
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-nakayoshi-text hover:text-nakayoshi-green transition-colors"
          >
            note
          </a>
          <Link
            href="/join"
            target="_blank"
            rel="noopener noreferrer"
            className="text-nakayoshi-green font-medium hover:underline"
          >
            村に入る
          </Link>
        </div>
        <p className="text-xs text-nakayoshi-text/60">
          © 2026 つむぎ ゆい / 仲良し村
        </p>
      </div>
    </footer>
  );
}
