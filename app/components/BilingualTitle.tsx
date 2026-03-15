interface BilingualTitleProps {
  en: string;
  kn: string;
  dark?: boolean;
  size?: "default" | "large";
}

export default function BilingualTitle({
  en,
  kn,
  dark = false,
  size = "default",
}: BilingualTitleProps) {
  return (
    <div className="mb-10">
      <h1
        className={`font-syne font-extrabold leading-tight ${
          dark ? "text-white" : "text-primary"
        } ${size === "large" ? "text-6xl" : "text-5xl"}`}
      >
        {en}
      </h1>
      <p
        className={`font-kannada text-2xl mt-3 ${
          dark ? "text-white/60" : "text-secondary"
        }`}
      >
        {kn}
      </p>
    </div>
  );
}
