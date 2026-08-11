import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Profile from "@/components/Profile";
import SelectedWork from "@/components/SelectedWork";
import TechStack from "@/components/TechStack";
import Experience from "@/components/Experience";
import HowIBuild from "@/components/HowIBuild";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Profile />
      <SelectedWork />
      <TechStack />
      <Experience />
      <HowIBuild />
      <Contact />
      <Footer />
    </main>
  );
}
