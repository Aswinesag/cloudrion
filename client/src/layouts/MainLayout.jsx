import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SpotlightGlow from "../components/SpotlightGlow";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <SpotlightGlow />
    </>
  );
}
