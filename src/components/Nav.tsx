import { useState } from "react";
import { Separator } from "./ui/separator";
import { TabsList, TabsTrigger } from "./ui/tabs";
import { motion, AnimatePresence } from "framer-motion";

export default function Nav() {
  const [open, setOpen] = useState(false);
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

  const menuHandler = () => {
    setOpen(true);
  };
  const closeHandler = () => {
    setOpen(false);
  };

  return (
    <div className="md:hidden border-b border-black/15 flex flex-col w-full  bg-[#fbf6f0] ">
      <AnimatePresence>
        {!open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className={`${!open ? "block" : "hidden"}`}
          >
            <div className="flex justify-between items-center px-4 py-2  ">
              <img src="/logo.svg" alt="logo-img" />
              <img
                src="/icon-menu.svg"
                alt="menu-img"
                className="w-6 h-6 cursor-pointer"
                onClick={menuHandler}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* The actual nav */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`${
              open ? "block" : "hidden"
            } fixed inset-0 z-50 bg-[#fbf6f0]`}
          >
            <div className="flex justify-between items-center px-4 py-2  mt-1">
              <img src="/logo.svg" alt="logo-img" />
              <img
                src="/icon-close.svg"
                alt="menu-img"
                className="w-6 h-6 cursor-pointer"
                onClick={closeHandler}
              />
            </div>
            <Separator className=" mx-auto data-[orientation=horizontal]:w-[88%] sm:data-[orientation=horizontal]:w-[94%] bg-black/30 mt-2  " />
            <TabsList className="border-black/10 flex-col border-r  w-full rounded-none">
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

                <p className="mt-1 text-sm text-neutral-700">
                  Sunny · light breeze
                </p>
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
