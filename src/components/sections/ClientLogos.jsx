import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Link } from "react-router-dom"
import { useLanguage } from "@/i18n/language";
import { fadeInUp, staggerContainer } from "@/utils/animations"
import { cn } from "@/lib/utils"

// Account for whitespace in the source images and contrast on the white section.
const logoStyles = {
  "Changan Myanmar": "size-full rounded-lg bg-blue-950",
  DeviHouse: "scale-200",
  "H2K Clothset": "scale-165",
  "Ko Min DIY Store": "scale-150",
  "MoKo Beauty Gallery": "scale-200",
  "Shwe Pyi Thit": "scale-125",
  "Sober Shield": "scale-200",
}

export function ClientLogos() {
  const { content } = useLanguage();
  return (
    <section className="py-16 md:py-24 bg-white select-none w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">

        <motion.h2
          className="text-3xl sm:text-4xl lg:text-[44px] text-primary text-center font-aj11 leading-tight mb-16 max-w-4xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          {content.clientsLogo.title}
        </motion.h2>

        <motion.div
          className="-mx-4 mb-16 flex flex-wrap justify-center gap-y-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {content.clientsLogo.items.map((client) => (
            <motion.div
              key={client.id}
              className="group flex w-1/2 flex-col items-center space-y-4 px-4 sm:w-1/3 md:w-1/4 lg:w-1/5"
              variants={fadeInUp}
            >
              <div className="h-16 w-16 md:h-20 md:w-20 flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105">
                <img
                  src={client.logo}
                  alt={client.name}
                  className={cn("max-h-full max-w-full object-contain", logoStyles[client.name])}
                />
              </div>

              <p className="text-slate-900 text-xs md:text-sm font-semibold uppercase font-sans tracking-wide max-w-[160px] leading-snug">
                {client.name}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="flex justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInUp}
        >
          <Link to="/clients" className="group inline-flex flex-col items-center justify-center cursor-pointer">
            <div className="flex items-center gap-2 text-primary font-aj11 text-base sm:text-lg md:text-[20px]">
              <span>{content.clientsLogo.viewAll}</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
            <div className="w-full h-[2px] bg-[#2F75F7] mt-1 transition-transform duration-300 scale-x-100 group-hover:scale-x-110"></div>
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
