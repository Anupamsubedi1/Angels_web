import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Notices from "@/components/Notices";
import Gallery from "@/components/Gallery";

export default function NewsPage() {
  return (
    <>
      <Navbar />
      <main className="page-wrap pt-[118px]">
        <PageIntro
          eyebrow="News"
          title="News, Stories & School Highlights"
          description="Explore school updates, event recaps, and learning stories from our vibrant academy community."
        />
        <Notices />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
