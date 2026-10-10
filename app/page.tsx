import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import TheMandate from '@/components/TheMandate';
import Approach from '@/components/Approach';
import CapabilityCard from '@/components/Capabilities';
import Insights from '@/components/Insights';
import Contact from '@/components/Contact';
import ExperienceUs from '@/components/ExperienceUs';
import TheDecision from '@/components/TheDecision';
import StructureLedger from '@/components/StructureLedger';
import PovWorld from '@/components/PovWorld';
import PovMilestone from '@/components/PovMilestone';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Home() {
  return (
    <main className="page-wrapper">
      {/* Navbar stays fixed outside the 3D world */}
      <Navbar />

      {/* 2D Overlay for projecting titles using portals */}
      <div id="pov-2d-overlay" style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 10 }} />

      {/* Global Fixed WhatsApp Button (fades out at footer) */}
      <WhatsAppButton />

      <PovWorld>
        <PovMilestone z={0}>
          <Hero />
        </PovMilestone>
        
        <PovMilestone z={-10000} x={-150} y={100}>
          <Approach />
        </PovMilestone>

        {/* CAPABILITIES TIMELINE */}
        {/* We move the elements down in Y (simulating camera moving UP) 
            and tilt the contents backwards (simulating camera looking DOWN). */}

        {/* 6 capability phase cards spaced 10000 apart so only 1 or 2 are visible at once.
            X is offset to ±800 to accommodate larger cards while maintaining a 640px wide zig-zag path. */}
        <PovMilestone z={-20000} x={-800} y={100}>
          <CapabilityCard index={0} />
        </PovMilestone>
        <PovMilestone z={-30000} x={800} y={100}>
          <CapabilityCard index={1} />
        </PovMilestone>
        <PovMilestone z={-40000} x={-800} y={100}>
          <CapabilityCard index={2} />
        </PovMilestone>
        <PovMilestone z={-50000} x={800} y={100}>
          <CapabilityCard index={3} />
        </PovMilestone>
        <PovMilestone z={-60000} x={-800} y={100}>
          <CapabilityCard index={4} />
        </PovMilestone>
        <PovMilestone z={-70000} x={800} y={100}>
          <CapabilityCard index={5} />
        </PovMilestone>

        <PovMilestone z={-75000} x={-100} y={50}>
          <Insights />
        </PovMilestone>

        <PovMilestone z={-80000} x={150} y={-100}>
          <Contact />
        </PovMilestone>

        {/* Experience planes live inside the global POV camera and advance along its Z path. */}
        <PovMilestone z={-90000} fadeOutOffset={0}>
          <ExperienceUs wave="food" />
        </PovMilestone>

        <PovMilestone z={-95000} fadeOutOffset={0}>
          <ExperienceUs wave="jewelry" />
        </PovMilestone>

        {/* Experience Video Milestone */}
        <PovMilestone z={-97000}>
          <div style={{ width: '90vw', maxWidth: '1400px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'white',
              margin: '0 0 30px 0',
              textAlign: 'center'
            }}>
              Cinematic Fabrication
            </h2>
            <video 
              src="/assets/jew_vids/jew%20video.webm" 
              autoPlay 
              loop 
              muted 
              playsInline 
              style={{ 
                width: '100%', 
                height: 'auto', 
                display: 'block',
                borderRadius: '0',
                border: '4px solid white',
              }} 
            />
          </div>
        </PovMilestone>

        {/* Keep this milestone on the POV optical axis: scroll advances it in Z only. */}
        <PovMilestone z={-107000}>
          <TheMandate />
        </PovMilestone>

        <PovMilestone z={-117000} x={0} y={0}>
          <StructureLedger />
        </PovMilestone>

        <PovMilestone z={-127000}>
          <TheDecision />
        </PovMilestone>
      </PovWorld>
    </main>
  );
}
