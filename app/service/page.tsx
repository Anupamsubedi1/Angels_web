import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageIntro from "@/components/PageIntro";
import Academics from "@/components/Academics";
import Facilities from "@/components/Facilities";

export default function ServicePage() {
  return (
    <>
      <Navbar />
      <main className="page-wrap">
        <PageIntro
          eyebrow="Service"
          title="Academic & School Services"
          description="From classroom learning to modern facilities, we provide comprehensive services that support every stage of student growth."
          imageUrl="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1800&q=80"
        />
        <Academics />
        <Facilities sectionClassName="bg-pink" />
      </main>
      <Footer />
    </>
  );
}
