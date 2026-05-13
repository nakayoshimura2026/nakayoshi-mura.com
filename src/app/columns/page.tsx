"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CharaIcon from "@/components/CharaIcon";

type CharaName = "pen" | "owl" | "turtle" | "pochi" | "risu";

const columns = [
  {
    slug: "hsp-tsukareyasui",
    title: "繊細さんが疲れやすい理由、知っていますか？",
    category: "繊細さん",
    charas: ["pen", "owl"] as CharaName[],
  },
  {
    slug: "hsp-ibasho",
    title: "HSPの人が居場所を見つけにくいわけ",
    category: "HSP",
    charas: ["pen", "risu"] as CharaName[],
  },
  {
    slug: "empath-what",
    title: "エンパスって何？共感しすぎてしまう人へ",
    category: "エンパス",
    charas: ["pen", "turtle"] as CharaName[],
  },
  {
    slug: "infj-traits",
    title: "INFJってどんな人？稀少な性格タイプを解説",
    category: "INFJ",
    charas: ["pen", "owl"] as CharaName[],
  },
  {
    slug: "ibasho-tsukurikata",
    title: "居場所って、自分でつくれるの？",
    category: "居場所",
    charas: ["pen", "pochi"] as CharaName[],
  },
  {
    slug: "ningen-kankei-疲れ",
    title: "人間関係で疲れやすいあなたへ",
    category: "人間関係",
    charas: ["pen", "risu"] as CharaName[],
  },
];

const categories = ["全て", "繊細さん", "HSP", "エンパス", "INFJ", "居場所", "人間関係"];

export default function ColumnsPage() {
  const [selected, setSelected] = useState("全て");

  const filtered =
    selected === "全て" ? columns : columns.filter((c) => c.category === selected);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1 px-4 py-12 max-w-4xl mx-auto w-full">
        <h1 className="text-2xl font-bold text-nakayoshi-text mb-8 text-center">コラム一覧</h1>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                selected === cat
                  ? "bg-nakayoshi-green text-white"
                  : "bg-white border border-nakayoshi-beige text-nakayoshi-text hover:border-nakayoshi-green hover:text-nakayoshi-green"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Article cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((col) => (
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
      </main>

      <Footer />
    </div>
  );
}
