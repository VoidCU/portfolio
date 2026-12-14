import type { Metadata } from "next";
import MotionComic from "@/components/inside/MotionComic";
import "./motion.css";
export const metadata: Metadata = {
  title: { absolute: "Inside VoidCU — A Motion Comic" },
  description:
    "Scroll through the story of Saroj: a low-spec laptop in class 5, a curious mind, and a world of things to build.",
  alternates: { canonical: "https://voidcu.com/inside" },
  openGraph: {
    title: "Inside VoidCU — A Motion Comic",
    images: ["/assets/motion/origin-sheet.webp"],
  },
};
export default function InsidePage() {
  return <MotionComic />;
}
