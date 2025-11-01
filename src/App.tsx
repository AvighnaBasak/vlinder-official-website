import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { ButterflyLogo } from "@/components/ui/butterfly-logo";
import { FeatureSteps } from "@/components/ui/feature-section";
import { HoverButton } from "@/components/ui/hover-button";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { DownloadTable } from "@/components/ui/download-table";
import { Footer } from "@/components/ui/footer-section";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Download, Github } from "lucide-react";
import browserScreenshot from "@/components/ui/mainpage sreenshot.png";
import aiChatImage from "@/components/ui/image2.png";
import customizationImage from "@/components/ui/image3.png";
import cleanUIImage from "@/components/ui/image1.png";

const features = [
  { 
    step: 'Feature 1', 
    title: 'AI Assistant Per Session',
    content: 'Built-in AI chat with OpenRouter integration. Ask questions, get help, and enhance your browsing with intelligent assistance in every session.', 
    image: aiChatImage
  },
  { 
    step: 'Feature 2',
    title: 'Full Customizability',
    content: 'Personalize every aspect of your browser. Custom themes, backgrounds, extensions, and settings tailored to your workflow.',
    image: customizationImage
  },
  { 
    step: 'Feature 3',
    title: 'Clean UI & Fast Loading',
    content: 'Lightning-fast performance with a beautiful, distraction-free interface. Built on Electron for speed and reliability.',
    image: cleanUIImage
  },
]

const versions = [
  {
    name: 'Vlinder-Setup v1.0.0',
    date: '01/11/2025',
    downloadUrl: 'https://github.com/AvighnaBasak/Vlinder-Browser/releases/download/browser/Vlinder-Setup.zip'
  }
]

function App() {
  const scrollRef = useRef(null);
  const featuresRef = useRef(null);
  const downloadRef = useRef(null);
  const isScrollInView = useInView(scrollRef, { once: true, margin: "-200px" });
  const isFeaturesInView = useInView(featuresRef, { once: true, margin: "-100px" });
  const isDownloadInView = useInView(downloadRef, { once: true, margin: "-100px" });

  const handleDownload = () => {
    window.open('https://github.com/AvighnaBasak/Vlinder-Browser/releases/download/browser/Vlinder-Setup.zip', '_blank');
  };

  return (
    <div className="min-h-screen bg-[#030303]">
      {/* Butterfly Logo */}
      <ButterflyLogo />
      
      <HeroGeometric
        title1="Vlinder"
        title2="Browse Smarter. Browse Safer"
        description="A fully-featured Electron browser with Chrome extension support, AI chat integration, and modern features. Experience the freedom of open-source browsing."
      >
        <HoverButton onClick={handleDownload} className="flex items-center gap-2">
          <Download className="w-5 h-5" />
          Download for Windows
        </HoverButton>
        
        <HoverButton 
          onClick={() => window.open('https://github.com/AvighnaBasak/Vlinder-Browser', '_blank')}
          className="flex items-center gap-2"
        >
          <Github className="w-5 h-5" />
          View on GitHub
        </HoverButton>
      </HeroGeometric>
      
      {/* Browser Scroll Animation Section */}
      <motion.section 
        id="screenshot"
        ref={scrollRef}
        className="relative w-full bg-[#030303] pt-10 pb-0"
        initial={{ opacity: 0, y: 60 }}
        animate={isScrollInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
        transition={{ 
          duration: 1, 
          ease: [0.25, 0.4, 0.25, 1] 
        }}
      >
        <ContainerScroll 
          titleComponent={
            <>
            <h2 className="text-2xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300 mb-8 ">
                Unleash Brilliance
              </h2>
              <h2 className="text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300 mb-32 ">
                Fully Open Source.
                Fully Private.
              </h2>   
              
            </>
          }
        >
          <img
            src={browserScreenshot}
            alt="Vlinder Browser Interface"
            className="mx-auto rounded-2xl object-cover h-full object-left-top"
            draggable={false}
          />
        </ContainerScroll>
        
        {/* Cinema text */}
        <div className="text-center -mt-20 mb-10">
          <p className="text-sm md:text-base text-white/30 italic font-light">
            ah yes absolute cinema....right?
          </p>
        </div>
      </motion.section>
      
      {/* Features Section */}
      <section id="features" className="relative w-full bg-[#030303] pb-20 pt-0">
        <motion.div
          ref={featuresRef}
          initial={{ opacity: 0, y: 80 }}
          animate={isFeaturesInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ 
            duration: 1, 
            ease: [0.25, 0.4, 0.25, 1] 
          }}
        >
          <FeatureSteps 
            features={features}
            title="Why Choose Vlinder?"
            autoPlayInterval={4000}
            imageHeight="h-[400px]"
          />
        </motion.div>
      </section>
      
      {/* Download Table Section */}
      <section id="download" className="relative w-full bg-[#030303] pb-20">
        <motion.div
          ref={downloadRef}
          initial={{ opacity: 0, y: 80 }}
          animate={isDownloadInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ 
            duration: 1, 
            ease: [0.25, 0.4, 0.25, 1] 
          }}
        >
          <DownloadTable versions={versions} />
        </motion.div>
      </section>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;

