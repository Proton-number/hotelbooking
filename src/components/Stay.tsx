import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
export default function Stay() {
  return (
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
      <motion.div
        initial="rest"
        whileHover="fan"
        className=" mt-2 md:mt-14 flex relative items-center justify-center"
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
          className="bg-white rounded-md w-full max-w-100 z-20 "
        >
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt,
          eum ex? Perferendis dicta adipisci assumenda hic quisquam
          exercitationem ipsum ipsam, harum dignissimos, laborum debitis nam
          labore aut cum illo numquam. Ad aliquam ea quaerat ratione corrupti
          nam, soluta sed consectetur nihil laudantium nostrum dolore, omnis
          inventore. Sed dignissimos veniam esse mollitia eum dolores
          perferendis. Sunt illum voluptate autem quisquam officiis! Dolores
          expedita, beatae minima neque explicabo esse laboriosam vel doloribus
          cumque molestias obcaecati reprehenderit voluptatibus aliquid corporis
          iusto eveniet non cupiditate exercitationem, odio facere? Consequuntur
          mollitia officiis perferendis esse hic!
        </motion.div>
        <img src="/illustration-sun.svg" className="relative z-10 " />
        <motion.div
          variants={{
            rest: { rotate: 12, x: -92, y: 0 },
            fan: { rotate: 0, x: 20, y: -10 },
          }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className=" bg-white rounded-md w-full max-w-100 z-20 "
        >
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt
          rerum animi aliquid? Quos, totam itaque nesciunt laboriosam rerum cum
          doloremque quasi natus perspiciatis repellendus quidem reiciendis
          eaque id error voluptatibus. Repudiandae dolorem cumque qui maiores ad
          sequi quam, distinctio numquam amet unde rerum sed, exercitationem
          quod non magni animi et aliquid eaque similique! Dicta minima, sint
          nam ipsam accusantium incidunt. Ducimus natus fugit alias nesciunt
          consectetur culpa delectus, possimus beatae mollitia aspernatur error
          voluptatibus porro optio laboriosam aperiam totam qui maiores,
          provident repudiandae architecto accusamus atque pariatur modi?
          Molestias, nostrum!
        </motion.div>
      </motion.div>
    </div>
  );
}
