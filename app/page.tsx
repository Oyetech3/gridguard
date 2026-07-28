import Link from "next/link";
import {
  Radio,
  BellRing,
  History as HistoryIcon,
  Cpu,
  ShieldCheck as Shield,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import HeroTelemetryCard from "@/components/marketing/HeroTelemetryCard";

const steps = [
  {
    title: "Deployment",
    body: "Install the sensing module directly at the monitored distribution point or socket.",
  },
  {
    title: "Connection",
    body: "The ESP32 node connects over Wi-Fi to the GridGuard server for secure, real-time transmission.",
  },
  {
    title: "Analysis",
    body: "The dashboard processes incoming telemetry and gives you a live view of power status.",
  },
];

const stats = [
  { value: "< 50ms", label: "Detection-to-dashboard latency" },
  { value: "24/7", label: "Continuous power monitoring" },
  { value: "ON / OFF", label: "Real-time status resolution" },
];

export default function Home() {
  return (
    <div className="bg-surface text-on-surface">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <span className="flex items-center gap-2 text-lg font-semibold text-primary-container">
          <Shield size={20} /> GridGuard IoT
        </span>
        <nav className="hidden gap-8 text-sm font-medium text-on-surface-variant md:flex">
          <a href="#features">Features</a>
          <a href="#architecture">Technology</a>
          <a href="#stats">Benefits</a>
        </nav>
        <Link href="/dashboard">
          <Button variant="primary" size="md">
            Get Started
          </Button>
        </Link>
      </header>

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 py-6 md:grid-cols-2 md:py-24">
        <div>
          <span className="label-mono mb-4 inline-block rounded-full bg-secondary-container px-3 py-1 text-on-secondary-container">
            Vigilant Power Monitoring
          </span>
          <h1 className="text-3xl font-bold leading-tight text-on-surface md:text-5xl">
            Precision control over your electrical grid.
          </h1>
          <p className="mt-4 max-w-md text-base text-on-surface-variant">
            GridGuard IoT detects power availability the moment it changes and puts a live,
            web-based status in front of the people who need it &mdash; no more guessing whether
            the lights are on.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/dashboard">
              <Button variant="primary" size="lg">
                View Dashboard &rarr;
              </Button>
            </Link>
            {/*<Button variant="outlined" size="lg">
              View Documentation
            </Button>*/}
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <HeroTelemetryCard />
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold text-on-surface">System capabilities</h2>
        <p className="mt-2 max-w-xl text-on-surface-variant">
          Built around one sensing node reporting one clear thing: is the power on, or off,
          right now.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          <Card>
            <Radio className="mb-3 text-primary-container" size={22} />
            <h3 className="font-semibold text-on-surface">Live status streaming</h3>
            <p className="mt-1 text-sm text-on-surface-variant">
              The moment the sensor detects power on or off, it's pushed to the dashboard
              over WebSocket — no polling, no refresh.
            </p>
          </Card>
          <Card className="bg-primary-container text-on-primary">
            <BellRing className="mb-3 text-primary-container" size={22} />
            <h3 className="font-semibold text-on-surface">Instant critical alerts</h3>
            <p className="mt-1 text-sm text-on-surface-variant">
              Get notified the moment an outage is detected or power is restored.
            </p>
          </Card>
          <Card>
            <HistoryIcon className="mb-3 text-primary-container" size={22} />
            <h3 className="font-semibold text-on-surface">Historical logs</h3>
            <p className="mt-1 text-sm text-on-surface-variant">
              Every ON/OFF event is time-stamped and stored so you can review outage patterns
              later.
            </p>
          </Card>
          <Card>
            <Cpu className="mb-3 text-primary-container" size={22} />
            <h3 className="font-semibold text-on-surface">ESP32 &amp; IoT ready</h3>
            <p className="mt-1 text-sm text-on-surface-variant">
              Built for the ESP32&apos;s native Wi-Fi &mdash; flash the firmware and it connects
              straight to this dashboard.
            </p>
          </Card>
        </div>
      </section>

      <section id="architecture" className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl font-semibold text-on-surface">Integration architecture</h2>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <Card key={step.title}>
              <span className="label-mono text-primary-container">Step {i + 1}</span>
              <h3 className="mt-2 font-semibold text-on-surface">{step.title}</h3>
              <p className="mt-1 text-sm text-on-surface-variant">{step.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="stats" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 gap-6 rounded-xl border border-outline-variant/30 bg-surface-container-lowest p-8 md:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-bold text-primary-container">{stat.value}</p>
              <p className="mt-1 text-sm text-on-surface-variant">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-xl bg-inverse-surface px-8 py-12 text-center text-inverse-on-surface">
          <h2 className="text-2xl font-semibold">Know the moment the power changes.</h2>
          <p className="mt-2 text-inverse-on-surface/80">
            A final-year project turned real monitoring tool &mdash; built with Next.js and an
            ESP32 sensing node.
          </p>
          {/* <div className="mt-6 flex justify-center gap-3">
            <Link href="/signup">
              <Button variant="primary" size="lg">
                Request Access
              </Button>
            </Link>
          </div> */}
        </div>
      </section>

      <footer className="border-t border-outline-variant/30 px-6 py-8 text-center text-sm text-on-surface-variant">
        © {new Date().getFullYear()} GridGuard IoT - Development of a Web-Based
        Electricity Detection System
      </footer>
    </div>
  );
}
