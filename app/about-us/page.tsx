import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="page-wrap">
        <PageIntro
          eyebrow="About Us"
          title="Who We Are"
          description="Angel's World International Academy nurtures young learners with academic excellence, creativity, and strong values."
          imageUrl="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=80"
        />
        <About />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
