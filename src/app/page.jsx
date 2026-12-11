import LandingPage from "@/components/landing/LandingPage";

// New landing page. The previous home page is preserved at /old-home
// (src/app/old-home/page.jsx) until the new design is approved.

export const viewport = {
  themeColor: "#05c76b",
};

export default function HomePage() {
  return <LandingPage />;
}
