import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { Blog } from "@/components/site/Blog";
import { Certificates } from "@/components/site/Certificates";
import { Contact } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { Journey } from "@/components/site/Journey";
import { Projects } from "@/components/site/Projects";
import { Skills } from "@/components/site/Skills";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pavitha Kannan — Full Stack Developer" },
      {
        name: "description",
        content:
          "Pavitha Kannan is a Full Stack Developer and B.Tech CSE (Cybersecurity) student at SRM Trichy. Explore her projects, skills, journey and writing.",
      },
      { property: "og:title", content: "Pavitha Kannan — Full Stack Developer" },
      {
        property: "og:description",
        content: "Building digital experiences through code: projects, skills and writing by Pavitha Kannan.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <About />
      <Skills />
      <Journey />
      <Projects />
      <Blog />
      <Certificates />
      <Contact />
    </main>
  );
}
