import { AboutMe } from "./components/AboutMe";
import { FAQ } from "./components/FAQ";
import { Hero } from "./components/Hero";
import { Contact } from "./components/Contact";
import { SocialMediaButtons } from "./components/SocialMediaButtons";
import { HeroBackgroundImage } from "./components/Hero/styles";
import { Divisor } from "./components/Divisor";
import { Presentation } from "./components/Presentation";
import { HowToStart } from "./components/HowToStart";
import { Footer } from "./components/Footer";

export const Home = () => {
  return (
    <>
      <HeroBackgroundImage aria-hidden="true" />
      <Hero />
      <main id="conteudo">
        <Presentation />
        <Divisor />
        <AboutMe />
        <Divisor />
        <HowToStart />
        <Divisor />
        <FAQ />
        <Divisor />
        <Contact />
      </main>
      <Footer />
      <SocialMediaButtons />
    </>
  );
};
