import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Contact from "@/components/Contact";

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main className="page-wrap">
        <PageIntro
          eyebrow="Contact Us"
          title="We'd Love to Hear From You"
          description="Reach out for admissions support, school visits, or general inquiries. Our team is ready to help."
          imageUrl="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1800&q=80"
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
