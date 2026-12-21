import { testimonials } from "./testimonials";
import type { Testimonial } from "@/types/testimonial";

/** Traduções das declarações originais em português. A tela avisa que são traduzidas. */
export const testimonialsEn: Record<string, Testimonial> = {
  zeHubz: {
    ...testimonials.zeHubz!,
    quote:
      "The partnership with Tingle has been fundamental to the success of our R&D project in Amapá and of other initiatives we are developing. The partners’ technical expertise and strategic vision make a real difference in developing innovative businesses in the energy sector.",
    role: "Director",
  },
  fabioCasaBrasil: {
    ...testimonials.fabioCasaBrasil!,
    quote:
      "Tingle is an extremely valuable and important partner for Casa Brasil. Its ability to understand our needs and turn them into creative, efficient solutions makes all the difference in our projects. It is a partnership that creates real value.",
    role: "Director",
  },
  pauloQBanho: {
    ...testimonials.pauloQBanho!,
    quote:
      "Tingle has been essential to developing the QBanho and 5EC businesses in the distribution sector. Its technology expertise and ability to understand the specifics of our market helped us grow in a structured and sustainable way.",
  },
  lucasNel: {
    ...testimonials.lucasNel!,
    quote:
      "Tingle took Agência Nel to another level. The team dives into our business, proposes smart solutions and delivers with speed and care. Communication is transparent and the process is always organized, which gives us a lot of confidence. It is a strategic and trustworthy partnership.",
  },
  julianBurger: {
    ...testimonials.julianBurger!,
    quote:
      "Tingle’s insights were decisive for BurgerNight to increase sales. They mapped our bottlenecks, adjusted our communication and brought practical actions that quickly paid off. The impact went straight to the cash register.",
    role: "Founder",
  },
};
