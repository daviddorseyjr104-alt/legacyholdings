import { Intro } from "@/components/layout/Intro";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Legacy } from "@/components/sections/Legacy";
import { OperatingModel } from "@/components/sections/OperatingModel";
import { Owners } from "@/components/sections/Owners";
import { Philosophy } from "@/components/sections/Philosophy";
import { Vision } from "@/components/sections/Vision";

export default function Home() {
  return (
    <>
      <Intro />
      <Hero />
      <Legacy />
      <Philosophy />
      <OperatingModel />
      <Industries />
      <Owners />
      <Vision />
      <About />
      <Contact />
    </>
  );
}
