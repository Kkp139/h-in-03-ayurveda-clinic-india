import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Treatments from "@/components/Treatments";
import DoshaQuiz from "@/components/DoshaQuiz";
import TreatmentPackages from "@/components/TreatmentPackages";
import VaidyaProfile from "@/components/VaidyaProfile";
import InternationalVisitors from "@/components/InternationalVisitors";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import BookingForm from "@/components/BookingForm";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-amber-50 min-h-screen">
      <Navbar />
      <Hero />
      <Treatments />
      <DoshaQuiz />
      <TreatmentPackages />
      <VaidyaProfile />
      <InternationalVisitors />
      <Reviews />
      <FAQ />
      <BookingForm />
      <WhatsAppFloat />
      <Footer />
    </main>
  );
}
