/* Generated from SiteSpec */
import SideBySideOnCard from "@/sections/SideBySideOnCard";
import OffsetWithFeatureList from "@/sections/OffsetWithFeatureList";
import ThreeTiersWithToggle from "@/sections/ThreeTiersWithToggle";
import WithTestimonial from "@/sections/WithTestimonial";

export default function home(){
  return (<main>
    <SideBySideOnCard {...{
  headline: "Unlock Seamless Deployments",
  subhead: "Experience the future of deployment with Deploy Key Test. Simplify your workflow and enhance productivity.",
  imageUrl: "https://example.com/image.jpg",
  primaryCta: {
    text: "Get Started Now",
    href: "/get-started"
  },
  secondaryCta: {
    text: "Learn More",
    href: "/learn-more"
  }
}} />
    <OffsetWithFeatureList {...{
  title: "Key Features of Deploy Key Test",
  subtitle: "Unlock the full potential of your deployment process",
  items: [
    {
      title: "Seamless Integration",
      body: "Easily integrate with your existing tools and workflows for a smooth deployment experience.",
      icon: "integration_icon.png"
    },
    {
      title: "Real-time Monitoring",
      body: "Track your deployments in real-time to ensure everything runs smoothly and efficiently.",
      icon: "monitoring_icon.png"
    },
    {
      title: "Robust Security",
      body: "Protect your code with top-notch security features, ensuring safe and secure deployments.",
      icon: "security_icon.png"
    },
    {
      title: "User-friendly Interface",
      body: "Navigate effortlessly with our intuitive interface designed for users of all skill levels.",
      icon: "interface_icon.png"
    }
  ]
}} />
    <ThreeTiersWithToggle {...{
  title: "Choose Your Plan",
  subtitle: "Flexible pricing to suit your needs",
  showToggle: true,
  tiers: [
    {
      name: "Basic",
      id: "basic",
      href: "/pricing/basic",
      price: {
        monthly: "$10",
        annually: "$100"
      },
      description: "Perfect for individuals getting started.",
      features: [
        "Access to basic features",
        "Email support",
        "Community access"
      ],
      mostPopular: false
    },
    {
      name: "Pro",
      id: "pro",
      href: "/pricing/pro",
      price: {
        monthly: "$25",
        annually: "$250"
      },
      description: "Ideal for small teams looking to scale.",
      features: [
        "All Basic features",
        "Priority support",
        "Team collaboration tools"
      ],
      mostPopular: true
    },
    {
      name: "Enterprise",
      id: "enterprise",
      href: "/pricing/enterprise",
      price: {
        monthly: "$50",
        annually: "$500"
      },
      description: "Comprehensive solutions for large organizations.",
      features: [
        "All Pro features",
        "Dedicated account manager",
        "Custom integrations"
      ],
      mostPopular: false
    }
  ]
}} />
    <WithTestimonial {...{
  headline: "What Our Users Say",
  subhead: "Real feedback from satisfied customers",
  imageUrl: "https://example.com/testimonial-image.jpg",
  primaryCta: {
    text: "Read More Testimonials",
    href: "/testimonials"
  },
  secondaryCta: {
    text: "Join Our Community",
    href: "/signup"
  }
}} />
  </main>);
}
