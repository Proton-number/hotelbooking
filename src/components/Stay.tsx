import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { useCopyToClipboard } from "@uidotdev/usehooks";
import { toast } from "sonner";
import { useEffect } from "react";
export default function Stay() {
  const [copiedText, copyToClipboard] = useCopyToClipboard();

  const text = "soleil-2026";
  useEffect(() => {
    if (copiedText) {
      toast("Your item has been copied");
    }
  }, [copiedText]);

  return (
    <div>
      <div>
        <div className="flex justify-between items-center flex-col md:flex-row gap-4">
          <div>
            <p className="space-y-3 text-[11px] tracking-[0.15em] text-neutral-500">
              BOOKINGS · CASSIS
            </p>
            <h1 className="mt-2 font-serif text-5xl leading-none">
              Bienvenue,<span className="text-[#c2582e]">Lucia.</span>
            </h1>
          </div>
          <div className="flex space-x-8">
            <Button
              variant="outline"
              className="border-black/20 text-neutral-700 hover:bg-black/5 rounded-full px-6 py-2 text-sm font-medium tracking-wide cursor-pointer"
            >
              Print receipt
            </Button>
            <Button className="bg-neutral-900 text-white hover:bg-neutral-800 rounded-full px-6 py-2 text-sm font-medium tracking-wide cursor-pointer">
              Add to calendar
            </Button>
          </div>
        </div>

        {/* Mobile view*/}
        <div className="flex flex-col gap-4 mt-6 md:hidden">
          <Card className="relative text-white bg-linear-to-bl from-[#c96a3a] to-[#8b3419] p-6 flex flex-col justify-between overflow-hidden min-h-95">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium tracking-[0.2em] uppercase text-white/70">
                Welcome card
              </p>
              <img src="/icon-sun.svg" alt="sun-img" className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <p className="font-serif italic text-lg text-orange-100">
                A note from your host,
              </p>
              <h1 className="font-serif italic text-4xl">Margaux.</h1>
              <p className="text-sm text-white/90 leading-relaxed pt-2">
                We're so glad you're coming. The shutters will be open, the
                lemonade cold, and the cat – Poivre – pretending not to notice
                you.
              </p>
            </div>

            <div>
              <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/60">
                Room
              </p>
              <h2 className="font-serif text-xl">La Garrigue</h2>
            </div>
          </Card>

          <Card className="p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div>
                <p className="uppercase tracking-[0.3em] text-[10px] text-neutral-500">
                  receipt
                </p>
                <p className="font-serif text-2xl">Your stay</p>
              </div>
              <div className="tracking-[0.2em] text-[10px] text-neutral-500 text-right">
                <p>No MS-2026</p>
                <p>0421-AH</p>
              </div>
            </div>

            <div className="border-b border-dashed border-neutral-300 my-4" />

            <div className="flex items-center justify-between text-center">
              <div className="space-y-1">
                <p className="uppercase tracking-[0.3em] text-[10px] text-neutral-500">
                  check in
                </p>
                <p className="font-serif text-3xl">25 Apr</p>
                <p className="tracking-[0.15em] text-[10px] text-neutral-500">
                  Saturday · 15:00
                </p>
              </div>
              <div className="space-y-1">
                <p className="uppercase tracking-[0.3em] text-[10px] text-neutral-500">
                  check out
                </p>
                <p className="font-serif text-3xl">29 Apr</p>
                <p className="tracking-[0.15em] text-[10px] text-neutral-500">
                  Wednesday · 11:00
                </p>
              </div>
            </div>

            <div className="border-b border-dashed border-neutral-300 my-4" />

            <div className="space-y-1.5 text-sm text-neutral-600">
              <div className="flex items-center justify-between">
                <p>Room · La Garrigue x 4 nights</p>
                <p>€ 620.00</p>
              </div>
              <div className="flex items-center justify-between">
                <p>Breakfast x 2 guests</p>
                <p>€ 96.00</p>
              </div>
              <div className="flex items-center justify-between">
                <p>Tourist tax</p>
                <p>€ 14.40</p>
              </div>
            </div>

            <div className="border-b border-neutral-300 my-4" />

            <div className="flex items-center justify-between">
              <p className="uppercase tracking-[0.2em] text-[10px] text-neutral-500">
                Total Paid
              </p>
              <p className="font-serif text-2xl">€ 730.40</p>
            </div>

            <div className="flex items-center justify-between mt-4">
              <p className="text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
                Paid · Wise · GBP
              </p>
              <img src="/icon-barcode.svg" alt="barcode-img" className="h-5" />
            </div>
          </Card>
        </div>

        {/* Desktop */}
        <motion.div
          initial="rest"
          whileHover="fan"
          className=" mt-2 sm:mt-14 hidden md:flex flex-col-reverse sm:flex-row relative justify-center items-stretch"
        >
          {/* Left card */}
          <motion.div
            variants={{
              rest: { rotate: -12, x: 92, y: 0 },
              fan: { rotate: 0, x: -20, y: -10 },
            }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 20,
            }}
            className="rounded-md w-full max-w-100 z-20 "
          >
            <Card className="p-6 h-110 md:h-100 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <div>
                  <p className="uppercase tracking-[0.3em] text-[10px] text-neutral-500">
                    receipt
                  </p>
                  <p className="font-serif text-2xl">Your stay</p>
                </div>
                <div className="tracking-[0.3em] text-[10px] text-neutral-500 ">
                  <p>No MS-2026</p>
                  <p className="text-right">0421-AH</p>
                </div>
              </div>
              <div className="border-b-3 border-dotted border-gray-300 w-full" />
              {/*  check in check out */}
              <div className="flex items-center justify-between  text-center px-0 md:px-6">
                <div className="space-y-1">
                  <p className="uppercase tracking-[0.3em] text-[10px] text-neutral-500">
                    check in
                  </p>
                  <p className="font-serif text-3xl">25 Apr</p>
                  <p className="tracking-[0.15em] text-[10px] text-neutral-500">
                    Saturday · 15:00
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="uppercase tracking-[0.3em] text-[10px] text-neutral-500">
                    check out
                  </p>
                  <p className="font-serif text-3xl">29 Apr</p>
                  <p className="tracking-[0.3em] text-[10px] text-neutral-500">
                    Wednesday · 11:00
                  </p>
                </div>
              </div>
              <div className="border-b-3 border-dotted border-gray-300 w-full" />
              <div className="space-y-1 text-sm text-neutral-600">
                <div className="flex items-center justify-between text-center ">
                  <p>Room · La Garrigue x 4 nights</p>
                  <p>£ 620.00</p>
                </div>
                <div className="flex items-center justify-between text-center ">
                  <p>Breakfast x 2 guests</p>
                  <p>£ 96.00</p>
                </div>
                <div className="flex items-center justify-between text-center ">
                  <p>Tourist tax</p>
                  <p>£ 14.00</p>
                </div>
              </div>
              <div className="border-b-3  border-gray-300 w-full" />
              {/* Total */}
              <div className="flex items-center justify-between text-center">
                <p className="uppercase tracking-[0.2em] text-[10px] text-neutral-500">
                  Total Paid
                </p>
                <p className="font-serif text-xl">£ 730.40</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-[10px] tracking-[0.2em] text-neutral-400 uppercase">
                  Paid · Wise · GBP
                </p>
                <img
                  src="/icon-barcode.svg"
                  alt="barcode-img"
                  className="h-6"
                />
              </div>
            </Card>
          </motion.div>
          <img src="/illustration-sun.svg" className="relative z-10 " />
          {/* Right card */}
          <motion.div
            variants={{
              rest: { rotate: 12, x: -92, y: 0 },
              fan: { rotate: 0, x: 20, y: -10 },
            }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className=" rounded-md w-full max-w-100 z-20 "
          >
            <Card className="relative text-white bg-linear-to-bl from-[#c96a3a] to-[#8b3419] p-6 h-110 md:h-100 flex flex-col justify-between overflow-hidden">
              <div className="border-b-3 border-dotted border-gray-300 w-full" />
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-white/70">
                  Welcome card
                </p>
                <img src="/icon-sun.svg" alt="sun-img" className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <p className="font-serif italic text-lg text-orange-100">
                  A note from your host,
                </p>
                <h1 className="font-serif italic text-4xl">Margaux.</h1>
                <p className="text-sm text-white/90 leading-relaxed pt-2">
                  We're so glad you're coming. The shutters will be open, the
                  lemonade cold, and the cat – Poivre – pretending not to notice
                  you.
                </p>
              </div>

              <div>
                <p className="text-[10px] font-medium tracking-[0.2em] uppercase text-white/60">
                  Room
                </p>
                <h2 className="font-serif text-xl">La Garrigue</h2>
              </div>
            </Card>
          </motion.div>
          <p className="absolute -bottom-10 text-xs tracking-widest uppercase text-neutral-400">
            <span className="flex items-center gap-1">
              {" "}
              <img src="/icon-sparkle.svg" alt="sparkle-img" /> hover to fan{" "}
              <img src="/icon-sparkle.svg" alt="sparkle-img" />
            </span>
          </p>
        </motion.div>
      </div>
      {/* Cards below */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-20">
        {/* First Card */}
        <Card className="w-full max-w-2xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[#b93f1e]">
              <div className="bg-[#b93f1e] p-2 rounded-md">
                <img src="/icon-key.svg" alt="key-img" className="w-4 h-4 " />
              </div>
              <p className="text-xs font-medium tracking-[0.15em] uppercase">
                Arrival
              </p>
            </div>
            <h1 className="font-serif text-3xl text-[#b93f1e]">01</h1>
          </div>
          <div className="space-y-1">
            {" "}
            <h1 className="font-serif text-2xl">Check-in from 15:00</h1>
            <p className="text-sm text-neutral-500">Sat, 25 April</p>
            <p className="text-sm text-neutral-600 leading-relaxed pt-2">
              Ring the brass bell by the blue door. If we're at the market, the
              key is in the terracotta pot by the olive tree.
            </p>
          </div>
        </Card>
        {/* Second card */}
        <Card className="w-full max-w-2xl p-6 space-y-6">
          {" "}
          <div className="flex items-center gap-4 justify-between">
            <div className="flex items-center gap-2 text-[#5569c7]">
              <div className="bg-[#5569c7] p-2 rounded-md">
                {" "}
                <img src="/icon-wifi.svg" alt="key-img" className="w-4 h-4" />
              </div>
              <p className="text-xs font-medium tracking-[0.15em] uppercase">
                wifi
              </p>
            </div>
            <h1 className="font-serif text-3xl text-[#5569c7]">02</h1>
          </div>
          <div className=" space-y-1">
            <h1 className="font-serif text-2xl">Le Soleil · Guest</h1>
            <p className="text-sm text-neutral-500">Password below</p>
          </div>
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between bg-[#f2efea] rounded-md px-3 py-2">
              <p className="text-xs tracking-widest text-neutral-400">
                NETWORK
              </p>
              <p className="text-sm text-neutral-700">Le Soleil · Guest</p>
            </div>
            <div className="flex items-center justify-between bg-[#f2efea] rounded-md px-3 py-2">
              <p className="text-xs tracking-widest text-neutral-400">
                PASSWORD
              </p>
              <div className="flex items-center gap-2">
                <p className="text-sm text-neutral-700">{text}</p>
                <Button
                  // disabled={hasCopiedText}
                  onClick={() => {
                    copyToClipboard(text);
                  }}
                  className="bg-[#ede9e1] border border-[#c36537] text-[#c36537] hover:bg-[#ecdbd3] hover:text-[#b1aeaa] rounded-full px-4 py-1 text-xs font-medium tracking-wide cursor-pointer h-auto"
                >
                  Copy
                </Button>
              </div>
            </div>
          </div>
        </Card>
        {/* Third card */}
        <Card className="w-full max-w-2xl p-6 space-y-6">
          {" "}
          <div className="flex items-center justify-between ">
            <div className="flex items-center gap-2 text-[#be4d73]">
              <div className="bg-[#be4d73] p-2 rounded-md">
                {" "}
                <img
                  src="/icon-breakfast.svg"
                  alt="key-img"
                  className="w-4 h-4"
                />
              </div>
              <p className="text-xs font-medium tracking-[0.15em] uppercase">
                breakfast
              </p>
            </div>
            <h1 className="font-serif text-3xl text-[#be4d73]">03</h1>
          </div>
          <div className=" space-y-1">
            <h1 className="font-serif text-2xl">Served 8 - 10:30</h1>
            <p className="text-sm text-neutral-500">On the terrace</p>
            <p className="text-sm text-neutral-600 leading-relaxed pt-2">
              Fresh figs, Marseille honey, pain au levain, and espresso,
              Gluten-free option? Leave a note the night before.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
