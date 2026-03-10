import { HeroSection } from "../components/HeroSection";
import { ContentSection } from "../components/ContentSection";
import heroImage2 from "figma:asset/07092af08e032e6333eb755fa90bc1f2dc170c5a.png";
import heroImage3 from "figma:asset/2a138f7e252708f35cda4aaf159bdf722cf1a2d8.png";

const heroImages = [
  "placeholder-1",
  heroImage2,
  heroImage3
];

export function HomePage() {
  return (
    <>
      <HeroSection images={heroImages} />
      <ContentSection />
    </>
  );
}