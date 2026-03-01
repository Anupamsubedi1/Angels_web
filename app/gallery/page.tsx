import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Gallery from "@/components/Gallery";

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="page-wrap">
        <PageIntro
          eyebrow="Gallery"
          title="School Photo Gallery"
          description="Explore our school's photo gallery showcasing memorable moments from classrooms, events, and activities."
          imageUrl="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1800&q=80"
        />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
