import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Notices from "@/components/Notices";
import Gallery from "@/components/Gallery";

export default function NewsPage() {
  return (
    <>
      <Navbar />
      <main className="page-wrap">
        <PageIntro
          eyebrow="News"
          title="News, Stories & School Highlights"
          description="Explore school updates, event recaps, and learning stories from our vibrant academy community."
          imageUrl="https://images.unsplash.com/photo-1453738773917-9c3eff1db985?auto=format&fit=crop&w=1800&q=80"
        />
        <Notices />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
