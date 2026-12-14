import { servicesData } from "@/data/services";
import ServiceDetailView from "@/components/public/ServiceDetailView";

export const metadata = {
  title: "Events",
  description:
    "Looking for event videography in Adelaide? Plan your project, capture your event and receive an edited video through a clear filming process.",
};

export default function DocumentaryFilmPage() {
  const service = servicesData["events-parties"];
  return <ServiceDetailView service={service} aestheticVariant="events" />;
}
