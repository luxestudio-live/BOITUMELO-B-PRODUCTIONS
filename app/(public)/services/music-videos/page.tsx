import { servicesData } from "@/data/services";
import ServiceDetailView from "@/components/public/ServiceDetailView";

export const metadata = {
  title: "Music Video Production Adelaide | Boitumelo B Productions",
  description:
    "Looking for a music video videographer in Adelaide? Collaborate on concept, location filming, and rhythmic editing through a clear process.",
};

export default function MusicVideosPage() {
  const service = servicesData["music-videos"];
  return <ServiceDetailView service={service} aestheticVariant="music" />;
}
