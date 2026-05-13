import Link from "next/link";
import CharaIcon from "@/components/CharaIcon";

const areas = [
  {
    name: "広場",
    emoji: "🌳",
    desc: "匿名で自由に発信できる交流の場。イベントやアップデートのお知らせも届く。",
  },
  {
    name: "カフェ",
    emoji: "☕",
    desc: "テーマ別コミュニティ、ポモドーロタイマー、自分の気持ちを確かめる場所。",
  },
  {
    name: "海",
    emoji: "🌊",
    desc: "嫌な気持ちを海に流せる。時間帯で空模様が変わる。",
  },
  {
    name: "図書館",
    emoji: "📚",
    desc: "詩・短めエッセイ・絵本が読める。スライド形式と本をめくるアニメーション。",
  },
  {
    name: "家",
    emoji: "🏠",
    desc: "誰にも見られない日記。設定もここで。",
  },
];

export default function JoinPage() {
  return (
    <div className="flex flex-col min-h-screen bg-nakayoshi-bg text-nakayoshi-text">
      {/* ① Hero */}
      <section
        className="px-4 py-24 flex flex-col items-center text-center"
        style={{ background: "linear-gradient(to bottom, #F5F2EE, #EDE8E2)" }}
      >
        <div className="mb-8 animate-bounce">
          <CharaIcon name="pen" size={96} />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
          ここは、小さな村です。
        </h1>
        <p className="text-nakayoshi-text/70 text-lg">
          情報じゃなくて、ただ友達がいる場所
        </p>
      </section>

      {/* ② What is it? */}
      <section className="px-4 py-14 max-w-xl mx-auto w-full">
        <h2 className="text-2xl font-bold mb-6 text-center">仲良し村SNSって何？</h2>
        <ul className="flex flex-col gap-4">
          <li className="flex items-start gap-3">
            <span className="mt-1 w-5 h-5 rounded-full bg-nakayoshi-green text-white text-xs flex items-center justify-center flex-shrink-0">✓</span>
            <span>無料で使えます</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 w-5 h-5 rounded-full bg-nakayoshi-green text-white text-xs flex items-center justify-center flex-shrink-0">✓</span>
            <span>スマートフォン専用（iPhone・Android対応）</span>
          </li>
          <li className="flex items-start gap-3">
            <span className="mt-1 w-5 h-5 rounded-full bg-nakayoshi-pink text-white text-xs flex items-center justify-center flex-shrink-0">×</span>
            <span className="text-nakayoshi-text/70">PCやタブレットには対応していません</span>
          </li>
        </ul>
      </section>

      {/* ③ 5 areas */}
      <section className="px-4 py-14 bg-nakayoshi-cream">
        <div className="max-w-2xl mx-auto w-full">
          <h2 className="text-2xl font-bold mb-8 text-center">5つのエリア</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {areas.map((area) => (
              <div
                key={area.name}
                className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{area.emoji}</span>
                  <span className="font-bold text-nakayoshi-green">{area.name}</span>
                </div>
                <p className="text-sm text-nakayoshi-text/80 leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ④ Login / Register */}
      <section className="px-4 py-16 max-w-sm mx-auto w-full flex flex-col items-center gap-5">
        <h2 className="text-2xl font-bold text-center">はじめる</h2>
        <button
          type="button"
          className="w-full bg-black text-white py-3 rounded-full font-medium flex items-center justify-center gap-2 hover:opacity-80 transition-opacity"
        >
          <span>𝕏</span>
          Xでログイン
        </button>
        <button
          type="button"
          className="w-full border border-nakayoshi-beige text-nakayoshi-text py-3 rounded-full font-medium hover:bg-nakayoshi-cream transition-colors"
        >
          メールアドレスでログイン
        </button>
        <button
          type="button"
          className="w-full bg-nakayoshi-green text-white py-3 rounded-full font-medium hover:opacity-90 transition-opacity"
        >
          新規登録
        </button>
        <p className="text-xs text-nakayoshi-text/60 text-center leading-relaxed">
          仲良し村SNSはスマートフォン専用です。<br />
          PCやタブレットからはご利用いただけません。
        </p>
      </section>

      {/* ⑤ Footer */}
      <footer className="mt-auto border-t border-nakayoshi-beige py-8 px-4 text-center">
        <Link href="/" className="text-nakayoshi-green text-sm hover:underline">
          ← メインサイトに戻る
        </Link>
        <p className="text-xs text-nakayoshi-text/50 mt-3">
          © 2026 つむぎ ゆい / 仲良し村
        </p>
      </footer>
    </div>
  );
}
