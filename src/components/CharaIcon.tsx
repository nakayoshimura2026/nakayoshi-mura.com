type CharaName = "pen" | "owl" | "turtle" | "pochi" | "risu";

const charaConfig: Record<
  CharaName,
  { bg: string; emoji: string; className: string }
> = {
  pen: { bg: "#B0B8C0", emoji: "🐧", className: "chara-pen" },
  owl: { bg: "#C4B49A", emoji: "🦉", className: "chara-owl" },
  turtle: { bg: "#8BA888", emoji: "🐢", className: "chara-turtle" },
  pochi: { bg: "#C4956A", emoji: "🐩", className: "chara-pochi" },
  risu: { bg: "#D4B896", emoji: "🐿️", className: "chara-risu" },
};

interface CharaIconProps {
  name: CharaName;
  size?: number;
}

export default function CharaIcon({ name, size = 48 }: CharaIconProps) {
  const config = charaConfig[name];
  return (
    <div
      className={`rounded-full flex items-center justify-center flex-shrink-0 ${config.className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: config.bg,
        fontSize: size * 0.45,
      }}
      aria-label={name}
    >
      {config.emoji}
    </div>
  );
}
