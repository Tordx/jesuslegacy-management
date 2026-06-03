/* eslint-disable @typescript-eslint/no-explicit-any */
import AboutIcon from "@/components/icons/navigation/about-icon";
import ArticleIcon from "@/components/icons/navigation/article-icon";
import BannerIcon from "@/components/icons/navigation/banner-icon";
import CarTagIcon from "@/components/icons/navigation/car-tag-icon";
import ChurchIcon from "@/components/icons/navigation/church-icon";
import EmailIcon from "@/components/icons/navigation/email-icon";
import ForumIcon from "@/components/icons/navigation/forum-icon";
import GalleryIcon from "@/components/icons/navigation/gallery-icon";
import GiveIcon from "@/components/icons/navigation/give-icon";
import HeroIcon from "@/components/icons/navigation/hero-icon";
import HomeIcon from "@/components/icons/navigation/home-icon";
import NatureIcon from "@/components/icons/navigation/nature-icon";
import VoiceIcon from "@/components/icons/navigation/voice-icon";
import { ComponentType } from "react";

export const SITE_NAME = "Tachyon Motors";
export const SITE_DESCRIPTION = "Expert Motorcycle Consulting in Performance, Reliability, and Design";
export const SITE_URL = "https://www.tachyonmotors.com";
export const SITE_AUTHOR = "Tachyon Motors";
export const SITE_KEYWORDS = ["Motorcycle Consulting", "Performance", "Reliability", "Design", "Tachyon Motors"];
export const CONTACT_EMAIL = "info@tachyonmotors.com";
export const NAVIGATION_LINKS: { name: string; href: string }[] = [
  { name: "Forum", href: "/forum" },
  { name: "Cars & Motorcycles", href: "/products/vehicles" },
  { name: "Articles", href: "/articles" },
  { name: "About", href: "/about" },
];

export const ADMIN_NAVIGATION_LINKS: Record<string, { name: string; href: string, icon: ComponentType<any>; }[]> = {
  admin: [
    { name: "Home", href: "home", icon: HomeIcon },
    { name: "Activities", href: "/admin/jesus-legacy/dashboard/activities", icon: NatureIcon },
    { name: "Testimonies", href: "/admin/jesus-legacy/dashboard/testimonies", icon: VoiceIcon },
    { name: "Give", href: "/admin/jesus-legacy/dashboard/give", icon: GiveIcon },
    { name: "Ministries", href: "/admin/jesus-legacy/dashboard/ministries", icon: ChurchIcon },
    { name: "Contact", href: "/admin/jesus-legacy/dashboard/contact", icon: EmailIcon },
    { name: "About", href: "/admin/jesus-legacy/dashboard/about", icon: AboutIcon },


  ],
  something: [
      { name: "Forum", href: "/admin/jesus-legacy/dashboard/forum", icon: ForumIcon },
      { name: "Products", href: "/admin/jesus-legacy/dashboard/products", icon: CarTagIcon },
      { name: "Home", href: "/admin/jesus-legacy/dashboard/home", icon: ArticleIcon },
      { name: "About", href: "/admin/jesus-legacy/dashboard/about", icon: AboutIcon },
  ]
};
export const SUB_MENU_LINKS: Record<string, { name: string; href: string, icon: ComponentType<any> }[]> = {
  home: [
    { name: "Hero", href: "/admin/jesus-legacy/dashboard/home/hero", icon: HeroIcon },
    { name: "Gallery", href: "/admin/jesus-legacy/dashboard/home/gallery", icon: GalleryIcon },
    { name: "Banner", href: "/admin/jesus-legacy/dashboard/home/banner", icon: BannerIcon },
  
  ],
}
export const VIDEO_SRCS = [
  '/assets/videos/toyota.mp4',
  '/assets/videos/hyundai.mp4',
  '/assets/videos/honda.mp4',
  '/assets/videos/volkswagen.mp4',
  '/assets/videos/commute.mp4',
  '/assets/videos/yamaha.mp4',
  '/assets/videos/honda-motorcycle.mp4',
  '/assets/videos/motorcycle-wheel.mp4',
  '/assets/videos/suzuki.mp4',
]