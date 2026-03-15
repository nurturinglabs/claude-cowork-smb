import { LucideIcon } from "lucide-react";

interface RoleCardProps {
  icon: LucideIcon;
  titleEN: string;
  titleKN: string;
  center?: boolean;
}

export default function RoleCard({
  icon: Icon,
  titleEN,
  titleKN,
  center = false,
}: RoleCardProps) {
  if (center) {
    return (
      <div className="bg-accent rounded-xl p-5 flex flex-col items-center justify-center text-white">
        <Icon size={28} strokeWidth={1.5} />
        <h3 className="font-syne font-extrabold text-lg mt-2">{titleEN}</h3>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-xl p-4 border border-border flex flex-col items-center justify-center text-center">
      <Icon size={22} strokeWidth={1.5} className="text-accent" />
      <h3 className="font-syne font-bold text-sm text-primary mt-2">{titleEN}</h3>
      <p className="font-kannada text-xs text-secondary mt-0.5">{titleKN}</p>
    </div>
  );
}
