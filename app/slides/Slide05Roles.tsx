import SlideLayout from "../components/SlideLayout";
import BilingualTitle from "../components/BilingualTitle";
import RoleCard from "../components/RoleCard";
import {
  BarChart3,
  PenLine,
  UserCheck,
  CalendarDays,
  Wallet,
  FolderKanban,
  Search,
  GraduationCap,
  Sparkles,
} from "lucide-react";

const roles = [
  { icon: BarChart3, en: "Analyst", kn: "ವಿಶ್ಲೇಷಕ" },
  { icon: PenLine, en: "Writer", kn: "ಬರಹಗಾರ" },
  { icon: UserCheck, en: "HR Screener", kn: "HR ಸಹಾಯಕ" },
  { icon: CalendarDays, en: "Scheduler", kn: "ವೇಳಾಪಟ್ಟಿ ತಯಾರಕ" },
  { icon: Wallet, en: "Finance Tracker", kn: "ಹಣಕಾಸು ಟ್ರ್ಯಾಕರ್" },
  { icon: FolderKanban, en: "Organizer", kn: "ಆಯೋಜಕ" },
  { icon: Search, en: "Researcher", kn: "ಸಂಶೋಧಕ" },
  { icon: GraduationCap, en: "Trainer", kn: "ತರಬೇತುದಾರ" },
];

export default function Slide05Roles({
  current,
  total,
}: {
  current: number;
  total: number;
}) {
  return (
    <SlideLayout currentSlide={current} totalSlides={total}>
      <BilingualTitle
        en="Cowork wears many hats"
        kn="ಇದು ಒಂದೇ ಸಮಯದಲ್ಲಿ ಅನೇಕ ಪಾತ್ರ ನಿಭಾಯಿಸುತ್ತದೆ"
      />
      <div className="grid grid-cols-3 gap-4 mt-8">
        {roles.slice(0, 4).map((r, i) => (
          <RoleCard key={i} icon={r.icon} titleEN={r.en} titleKN={r.kn} />
        ))}
        <RoleCard icon={Sparkles} titleEN="Claude Cowork" titleKN="" center />
        {roles.slice(4).map((r, i) => (
          <RoleCard key={i + 4} icon={r.icon} titleEN={r.en} titleKN={r.kn} />
        ))}
      </div>
    </SlideLayout>
  );
}
