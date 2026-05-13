import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CharaIcon from "@/components/CharaIcon";

type CharaName = "pen" | "owl" | "turtle" | "pochi" | "risu";

// Sample article data — only hsp-ibasho is fully implemented
const articles: Record<
  string,
  {
    title: string;
    category: string;
    charas: CharaName[];
    content: React.ReactNode;
  }
> = {
  "hsp-ibasho": {
    title: "HSPの人が居場所を見つけにくいわけ",
    category: "HSP",
    charas: ["pen", "risu"],
    content: null, // populated below
  },
};

function Bubble({
  chara,
  text,
  isRight,
}: {
  chara: CharaName;
  text: string;
  isRight?: boolean;
}) {
  if (isRight) {
    return (
      <div className="flex items-start gap-3 flex-row-reverse">
        <CharaIcon name={chara} size={40} />
        <div className="bg-nakayoshi-green/10 border border-nakayoshi-green/20 rounded-2xl rounded-tr-sm px-4 py-3 max-w-xs text-sm leading-relaxed text-nakayoshi-text">
          {text}
        </div>
      </div>
    );
  }
  return (
    <div className="flex items-start gap-3">
      <CharaIcon name={chara} size={40} />
      <div className="bg-white border border-nakayoshi-beige rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs text-sm leading-relaxed text-nakayoshi-text shadow-sm">
        {text}
      </div>
    </div>
  );
}

function Explanation({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-nakayoshi-cream rounded-2xl px-6 py-5 my-6 text-sm leading-[1.9] text-nakayoshi-text">
      <span className="font-bold text-nakayoshi-brown mr-2">📖 解説コラム</span>
      <br />
      {children}
    </div>
  );
}

function ArticleContent() {
  return (
    <div className="flex flex-col gap-5" style={{ lineHeight: "1.9" }}>
      {/* Section 1 */}
      <h2 className="text-lg font-bold text-nakayoshi-text mt-4">
        なんかここにいていいのかな、って思うこと
      </h2>
      <Bubble chara="pen" text="人といると楽しいのに、帰るとどっと疲れる。何なんだろう。" isRight />
      <Bubble chara="risu" text="それ、すごくよくわかるよ。気を遣いすぎちゃうんだよね。" />
      <Bubble chara="pen" text="自分だけそう感じてるのかなって、ちょっと不安になる。" isRight />
      <Bubble chara="risu" text="全然そんなことないよ。HSPの人には、よくあることなんだって。" />

      <Explanation>
        HSP（Highly Sensitive Person）は、人口の約15〜20%に見られる気質です。
        <br />
        感覚や感情の処理が深く、他者の気持ちや環境の変化に敏感に反応します。
        <br />
        これは病気ではなく、生まれつきの神経系の特性。
        <br />
        アメリカの心理学者エレイン・アーロン博士が1990年代に提唱しました。
      </Explanation>

      {/* Section 2 */}
      <h2 className="text-lg font-bold text-nakayoshi-text mt-4">
        なんで居場所が見つかりにくいの？
      </h2>
      <Bubble chara="pen" text="HSPって、友達を作るのが苦手なのかな。" isRight />
      <Bubble chara="risu" text="苦手じゃないんだよ。ただ、深いつながりじゃないと疲れちゃうの。" />
      <Bubble chara="pen" text="ちょっとした雑談とか、大人数の場が苦手な感じ？" isRight />
      <Bubble chara="risu" text="そう。刺激が多いと、気持ちがいっぱいいっぱいになるんだよね。" />

      <Explanation>
        HSPの人は、浅く広い人間関係よりも、深く少ない関係を好む傾向があります。
        <br />
        大人数の場や騒がしい環境では情報量が多く、脳が処理に疲れてしまいます。
        <br />
        「居場所がない」と感じるのは、コミュニケーションが苦手なのではなく、
        <br />
        環境が自分に合っていないことが多いのです。
      </Explanation>

      {/* Section 3 */}
      <h2 className="text-lg font-bold text-nakayoshi-text mt-4">
        じゃあ、どうすればいいの？
      </h2>
      <Bubble chara="pen" text="居場所って、自分から作るしかないのかな。" isRight />
      <Bubble chara="risu" text="そうとも言えるけど、まず自分がHSPだって知ることが大事だと思う。" />
      <Bubble chara="pen" text="知ってるだけで、ちょっと楽になれる気がする。" isRight />

      <Explanation>
        自分の気質を知ることは、セルフコンパッション（自己への思いやり）につながります。
        <br />
        「疲れやすいのは弱いから」ではなく、「感じやすい神経系を持っているから」と理解するだけで、
        <br />
        自分を責めることが減っていきます。
        <br />
        少人数・静かな環境・深い話ができる場所——そういった空間を意識的に選んでいくことが、
        <br />
        HSPの人にとっての「居場所づくり」の第一歩です。
      </Explanation>

      {/* Closing */}
      <Bubble chara="pen" text="自分のこと、もう少し知ってみようかな。" isRight />
      <Bubble chara="risu" text="うん。知るだけで、ちょっとだけ優しくなれるよ、自分に。" />
    </div>
  );
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles[slug];

  if (!article) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="text-center">
            <p className="text-nakayoshi-text/60 mb-4">記事が見つかりませんでした。</p>
            <Link href="/columns" className="text-nakayoshi-green hover:underline text-sm">
              ← コラム一覧へ
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 px-4 py-10 max-w-2xl mx-auto w-full">
        {/* Back link */}
        <Link
          href="/columns"
          className="text-sm text-nakayoshi-green hover:underline mb-6 inline-block"
        >
          ← コラム一覧へ
        </Link>

        {/* Category tag */}
        <span className="inline-block text-xs bg-nakayoshi-cream text-nakayoshi-brown px-3 py-1 rounded-full font-medium mb-4">
          {article.category}
        </span>

        {/* Title */}
        <h1 className="text-2xl font-bold text-nakayoshi-text leading-snug mb-6">
          {article.title}
        </h1>

        {/* Character icons */}
        <div className="flex gap-3 mb-8">
          {article.charas.map((c) => (
            <CharaIcon key={c} name={c} size={52} />
          ))}
        </div>

        {/* Article body */}
        <ArticleContent />
      </main>

      <Footer />
    </div>
  );
}
