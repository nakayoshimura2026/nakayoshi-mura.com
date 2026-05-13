import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CharaIcon from "@/components/CharaIcon";

const latestColumns = [
  {
    slug: "hsp-tsukareyasui",
    title: "繊細さんが疲れやすい理由、知っていますか？",
    category: "繊細さん",
    charas: ["pen", "owl"] as const,
  },
  {
    slug: "hsp-ibasho",
    title: "HSPの人が居場所を見つけにくいわけ",
    category: "HSP",
    charas: ["pen", "risu"] as const,
  },
  {
    slug: "empath-what",
    title: "エンパスって何？共感しすぎてしまう人へ",
    category: "エンパス",
    charas: ["pen", "turtle"] as const,
  },
];

const notices = [
  {
    id: 1,
    date: "2026.05.10",
    title: "仲良し村SNS、正式リリースのお知らせ",
    story: { label: "仲良し村の物語", noteUrl: "#" },
    work: { label: "悩み解決×ワーク（有料記事）", noteUrl: "#" },
  },
  {
    id: 2,
    date: "2026.04.20",
    title: "新コラム「HSPの人が居場所を見つけにくいわけ」公開",
    story: { label: "仲良し村の物語", noteUrl: "#" },
    work: { label: "悩み解決×ワーク（有料記事）", noteUrl: "#" },
  },
  {
    id: 3,
    date: "2026.04.01",
    title: "仲良し村、オープンしました！",
    story: { label: "仲良し村の物語", noteUrl: "#" },
    work: { label: "悩み解決×ワーク（有料記事）", noteUrl: "#" },
  },
];

const characters = [
  { name: "pen" as const, label: "ペンちゃん", role: "みんなの気持ちを代弁するよ" },
  { name: "owl" as const, label: "フクロウ先生", role: "わかりやすく教えるのが得意です" },
  { name: "turtle" as const, label: "カメ村長", role: "ゆっくり、深く考えましょう" },
  { name: "pochi" as const, label: "ポチ", role: "元気出して！一緒にがんばろう！" },
  { name: "risu" as const, label: "リスちゃん", role: "疲れたときは、ここで休んでね" },
];

function NoticeCard({
  notice,
}: {
  notice: {
    id: number;
    date: string;
    title: string;
    story: { label: string; noteUrl: string };
    work: { label: string; noteUrl: string };
  };
}) {
  return (
    <details className="bg-white rounded-2xl shadow-sm overflow-hidden group">
      <summary className="px-5 py-4 cursor-pointer list-none flex items-center justify-between gap-4 hover:bg-nakayoshi-bg transition-colors">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs text-nakayoshi-text/50 whitespace-nowrap flex-shrink-0">{notice.date}</span>
          <span className="text-sm text-nakayoshi-text font-medium truncate">{notice.title}</span>
        </div>
        <span className="text-nakayoshi-green text-lg group-open:rotate-180 transition-transform duration-200 flex-shrink-0">
          ▾
        </span>
      </summary>
      <div className="px-5 pb-5 pt-3 flex flex-col sm:flex-row gap-3 border-t border-nakayoshi-cream">
        <a
          href={notice.story.noteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 border border-nakayoshi-green text-nakayoshi-green text-sm text-center py-2 rounded-full hover:bg-nakayoshi-green hover:text-white transition-colors"
        >
          {notice.story.label}
        </a>
        <a
          href={notice.work.noteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-nakayoshi-green text-white text-sm text-center py-2 rounded-full hover:opacity-90 transition-opacity"
        >
          {notice.work.label}
        </a>
      </div>
    </details>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      {/* ① Hero */}
      <section
        className="relative overflow-hidden px-4 py-20 md:py-32"
        style={{ background: "linear-gradient(to bottom, #F5F2EE, #EDE8E2)" }}
      >
        <div className="absolute top-8 right-8 animate-bounce opacity-80">
          <CharaIcon name="pen" size={56} />
        </div>
        <div
          className="absolute top-24 left-6 animate-bounce opacity-70"
          style={{ animationDelay: "0.3s" }}
        >
          <CharaIcon name="risu" size={40} />
        </div>
        <div
          className="absolute bottom-12 right-16 animate-bounce opacity-70"
          style={{ animationDelay: "0.6s" }}
        >
          <CharaIcon name="turtle" size={44} />
        </div>
        <div
          className="absolute bottom-8 left-12 animate-bounce opacity-60"
          style={{ animationDelay: "0.9s" }}
        >
          <CharaIcon name="owl" size={36} />
        </div>

        <div className="relative max-w-xl mx-auto text-center">
          <p className="text-sm text-nakayoshi-text/60 mb-3 tracking-widest">
            繊細さん・HSP・エンパスのあなたへ
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-nakayoshi-text leading-tight mb-6">
            知って、楽になる。
            <br />
            仲良し村へようこそ。
          </h1>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/join"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-nakayoshi-green text-white px-8 py-3 rounded-full font-medium hover:opacity-90 transition-opacity shadow-sm"
            >
              村に入る
            </Link>
            <Link
              href="/columns"
              className="border-2 border-nakayoshi-green text-nakayoshi-green px-8 py-3 rounded-full font-medium hover:bg-nakayoshi-green hover:text-white transition-colors"
            >
              コラムを読む
            </Link>
          </div>
        </div>
      </section>

      {/* ② Latest columns */}
      <section className="px-4 py-16 max-w-4xl mx-auto w-full">
        <h2 className="text-2xl font-bold text-nakayoshi-text mb-8 text-center">最新のコラム</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {latestColumns.map((col) => (
            <div
              key={col.slug}
              className="bg-white rounded-2xl shadow-sm p-5 flex flex-col gap-3 hover:shadow-md transition-shadow"
            >
              <span className="inline-block text-xs bg-nakayoshi-cream text-nakayoshi-brown px-3 py-1 rounded-full self-start font-medium">
                {col.category}
              </span>
              <p className="text-nakayoshi-text font-medium leading-relaxed text-sm flex-1">
                {col.title}
              </p>
              <div className="flex items-center justify-between mt-2">
                <div className="flex gap-1">
                  {col.charas.map((c) => (
                    <CharaIcon key={c} name={c} size={28} />
                  ))}
                </div>
                <Link
                  href={`/columns/${col.slug}`}
                  className="text-xs text-nakayoshi-green font-medium hover:underline"
                >
                  読む →
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            href="/columns"
            className="border border-nakayoshi-green text-nakayoshi-green px-6 py-2 rounded-full text-sm hover:bg-nakayoshi-green hover:text-white transition-colors"
          >
            一覧を見る
          </Link>
        </div>
      </section>

      {/* ③ Notices */}
      <section className="px-4 py-16 bg-nakayoshi-cream">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-2xl font-bold text-nakayoshi-text mb-8 text-center">お知らせ</h2>
          <div className="flex flex-col gap-4">
            {notices.map((n) => (
              <NoticeCard key={n.id} notice={n} />
            ))}
          </div>
        </div>
      </section>

      {/* ④ Introduction */}
      <section className="px-4 py-16 max-w-2xl mx-auto w-full text-center">
        <h2 className="text-2xl font-bold text-nakayoshi-text mb-6">仲良し村って？</h2>
        <div className="flex justify-center mb-6">
          <CharaIcon name="pen" size={64} />
        </div>
        <p className="text-nakayoshi-text leading-loose text-base">
          繊細さん・HSP・エンパス・INFJの人が、知って楽になれる場所です。
          <br />
          正しい情報と、村の仲間たちとともに、
          <br />
          少しだけ生きやすくなれますように。
        </p>
      </section>

      {/* ⑤ Characters */}
      <section id="characters" className="px-4 py-16 bg-nakayoshi-cream">
        <div className="max-w-4xl mx-auto w-full">
          <h2 className="text-2xl font-bold text-nakayoshi-text mb-8 text-center">村のなかま</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-6">
            {characters.map((c) => (
              <div key={c.name} className="flex flex-col items-center gap-2 text-center">
                <CharaIcon name={c.name} size={64} />
                <p className="font-medium text-sm text-nakayoshi-text">{c.label}</p>
                <p className="text-xs text-nakayoshi-text/70 leading-snug">{c.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
