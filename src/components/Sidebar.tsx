import { TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";

const tabs = [
  { value: "your-stay", label: "Your stay", icon: "/icon-bed.svg" },
  { value: "the-house", label: "The house", icon: "/icon-house.svg" },
  { value: "around-town", label: "Around town", icon: "/icon-pin.svg" },
  {
    value: "breakfast",
    label: "Breakfast",
    icon: "/icon-breakfast-outline.svg",
  },
  { value: "messages", label: "Messages", icon: "/icon-mail.svg" },
];

export default function Sidebar() {
  return (
    <nav className="hidden md:flex w-72 h-full  shadow-lg  flex-col ">
      <TabsList className="border-black/10 flex-col border-r  w-full rounded-none">
        <div className="w-full flex justify-start  py-3">
          <img src="/logo.svg" alt="logo-img" />
        </div>
        <Separator className="my-2" />
        {tabs.map(({ value, label, icon }) => (
          <TabsTrigger
            key={value}
            value={value}
            className=" space-y-8  w-full justify-start rounded-sm px-4 py-3 mt-2 text-md font-medium text-neutral-700 transition-all cursor-pointer"
          >
            <img src={icon} alt={`${value}-img`} className="w-6 h-6" />
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      <div className="flex flex-col gap-2 px-4 py-3 mt-auto">
        <div className="space-y-2 bg-[#F7D77A] px-6 py-5 rounded-2xl shadow-sm relative overflow-hidden">
          <img
            src="/icon-weather.svg"
            alt="sun-img"
            className="absolute -top-3 -right-3 w-24 h-24"
          />
          <p className="uppercase tracking-[0.3em] text-[10px] text-neutral-700">
            Today in Cassis
          </p>

          <h2 className="mt-2 font-serif text-5xl leading-none">27°</h2>

          <p className="mt-1 text-sm text-neutral-700">Sunny · light breeze</p>
        </div>
        <Separator className="my-2" />
        <div className="space-y-3 text-[11px] tracking-[0.15em] text-neutral-500">
          <p>EST. 1987</p>

          <p>
            MAISON SOLEIL · 12 RUE DES
            <br />
            OLIVIERS · CASSIS
          </p>

          <p>© 2026 MAISON SOLEIL</p>
        </div>
      </div>
    </nav>
  );
}
