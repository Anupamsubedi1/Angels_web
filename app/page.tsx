import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import About from "@/components/About";
import Facilities from "@/components/Facilities";
import Admissions from "@/components/Admissions";
import Notices from "@/components/Notices";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="page-wrap">
        <Hero />
        <Features />
        <About sectionClassName="bg-pink" />
        <Facilities />
        <Admissions />
        <Notices />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
