import Hero from "./components/home/Hero";
import AboutMe from "./components/home/AboutMe";
import Consultations from "./components/home/Consultations";
import WhyMe from "./components/home/WhyMe";
import PatientOpinions from "./components/home/PatientOpinions";
import Image from "next/image";
import DoctorsOffice from "./components/home/DoctorsOffice";
import Contact from "./components/home/Contact";
import ScrollReveal from "./components/ui/ScrollReveal";

export default function Home() {
  return (
    <main>
      <ScrollReveal revealOnMount><Hero /></ScrollReveal>
      <ScrollReveal><AboutMe /></ScrollReveal>
      <ScrollReveal><Consultations /></ScrollReveal>
      <ScrollReveal><DoctorsOffice /></ScrollReveal>
      <ScrollReveal>
        <div className="relative isolate overflow-hidden">
          <WhyMe />
          <PatientOpinions />
          <Image
            src="/Akwarelowa%20ga%C5%82%C4%85zka%20sza%C5%82wii%20na%20transparentnym%20tle.png"
            alt=""
            aria-hidden="true"
            width={1070}
            height={1470}
            className="pointer-events-none absolute left-0 top-[40%] z-10 h-40 w-auto max-w-none object-contain object-left-top md:top-[30%] md:h-[50%] md:max-h-[48rem]"
          />
        </div>
      </ScrollReveal>
      <ScrollReveal><Contact /></ScrollReveal>
    </main>
  );
}
