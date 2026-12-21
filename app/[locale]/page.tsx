import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HomeHero } from "@/components/sections/home/home-hero";
import { HomeFeaturedProjects } from "@/components/sections/home/home-featured-projects";
import { HomeServices } from "@/components/sections/home/home-services";
import { HomeAppsLive } from "@/components/sections/home/home-apps-live";
import { HomeTestimonials } from "@/components/sections/home/home-testimonials";
import { HomeFaq } from "@/components/sections/home/home-faq";
import { HomeContact } from "@/components/sections/home/home-contact";
import { ValidationLogos } from "@/components/shared/validation-logos";
import { pageMetadata, resolveLocale, type LocaleParams } from "@/lib/page-locale";

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  return pageMetadata(await resolveLocale(params), "home", "/");
}

export default async function Home({ params }: LocaleParams) {
  setRequestLocale(await resolveLocale(params));
  const t = await getTranslations("validation");

  return (
    <>
      <HomeHero />
      <ValidationLogos eyebrow={t("eyebrow")} />
      <HomeFeaturedProjects />
      <HomeServices />
      <HomeAppsLive />
      <HomeTestimonials />
      <HomeFaq />
      <HomeContact />
    </>
  );
}
