/**
 * Site photography. All photos are from Unsplash (https://unsplash.com/license):
 * free for commercial use, no permission or attribution required. They are stored
 * in the repo (never hotlinked) and listed with their source IDs in CREDITS.md.
 *
 * They are illustrative stock photos, not pictures of Bharat Solutions' own team
 * or office, so alt text describes the scene, never "our team".
 * Swap any file in src/assets/images/ for your own photo with the same name.
 */
import type { StaticImageData } from "next/image";
import aboutCollaboration from "@/assets/images/about-collaboration.webp";
import aboutWorkspace from "@/assets/images/about-workspace.webp";
import cloudSolutions from "@/assets/images/cloud-solutions.webp";
import contactOffice from "@/assets/images/contact-office.webp";
import cybersecurity from "@/assets/images/cybersecurity.webp";
import dataAnalytics from "@/assets/images/data-analytics.webp";
import globalReach from "@/assets/images/global-reach.webp";
import itSupport from "@/assets/images/it-support.webp";
import mobileApps from "@/assets/images/mobile-apps.webp";
import processWorkshop from "@/assets/images/process-workshop.webp";
import servicesHero from "@/assets/images/services-hero.webp";
import webDevelopment from "@/assets/images/web-development.webp";

export type Photo = { src: StaticImageData; alt: string };

export const photos = {
  aboutCollaboration: {
    src: aboutCollaboration,
    alt: "A group of developers working together on laptops around a shared table",
  },
  aboutWorkspace: {
    src: aboutWorkspace,
    alt: "A bright, open-plan technology workspace with people working at desks",
  },
  globalReach: {
    src: globalReach,
    alt: "City lights across the Earth at night, seen from space",
  },
  processWorkshop: {
    src: processWorkshop,
    alt: "A planning workshop with sticky notes on a wall and laptops on the table",
  },
  servicesHero: {
    src: servicesHero,
    alt: "Overhead view of a shared desk with several laptops, notebooks and a phone",
  },
  contactOffice: {
    src: contactOffice,
    alt: "A calm, light-filled office with a laptop on a long desk beside tall windows",
  },
} satisfies Record<string, Photo>;

/** One photo per service, keyed by service slug. */
export const servicePhotos: Record<string, Photo> = {
  "web-development": {
    src: webDevelopment,
    alt: "A laptop showing website code on a bright desk",
  },
  "mobile-apps": {
    src: mobileApps,
    alt: "A person using a mobile app on a phone beside an open laptop",
  },
  "cloud-solutions": {
    src: cloudSolutions,
    alt: "Server racks with neatly routed network cables in a data centre",
  },
  cybersecurity: {
    src: cybersecurity,
    alt: "A glowing circuit-board pattern in the dark",
  },
  "data-analytics": {
    src: dataAnalytics,
    alt: "A laptop displaying an analytics dashboard with charts and metrics",
  },
  "it-support": {
    src: itSupport,
    alt: "Close-up of network cables connected to a numbered patch panel",
  },
};
