import CTASection from "./home/CTASection"
import FAQ from "./home/FAQ"
import Header from "./home/Header"
import HeroSection from "./home/HeroSection"
import HowItWorks from "./home/HowItWorks"
import Portfolio from "./home/Portfolio"
import Services from "./home/Services"
import SocialProof from "./home/SocialProof"
import Testimonials from "./home/Testimonials"
import WhyChooseUs from "./home/WhyChooseUs"

const App = () => {
  return (
    <div>
      <Header/>
      <HeroSection/>
      <SocialProof />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <Portfolio />
      <Testimonials />
      <FAQ />
      <CTASection />
    </div>
  )
}

export default App