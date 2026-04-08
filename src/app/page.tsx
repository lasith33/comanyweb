import Nav from './component/Nav'
import HeroSection from './component/Hero';
import InvestorsSection from './component/investigation';
import AboutSection from './component/abot';
import Aboutus from './component/aboutus';
import ContactUs from './component/contact';
import Footer from './component/footer';

export default function Home() {
  return (
    <>
    <Nav />
    <HeroSection/>
    <InvestorsSection />
    <AboutSection />
    <Aboutus/>
    <ContactUs />
    <Footer />
    </>
  );
}
