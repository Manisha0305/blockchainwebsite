import { createFileRoute} from '@tanstack/react-router';
// import { ThemeProvider } from '@/components/theme-provider';
import  HeroSection  from '@/components/hero-section';
import About from '@/components/about';
import Why from '@/components/whyTaaqo';
import FeatureSection from '@/components/Network';
import BlockchainShowcase from '@/components/BlockchainShowcase';
export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
      // <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
    <div className="text-center">
        <main className=" flex-1">
          <HeroSection />
          <About/>
          <Why/>
          <FeatureSection/>
          <BlockchainShowcase />
        </main>
    </div>
    // {/* </ThemeProvider> */}
  )
}
