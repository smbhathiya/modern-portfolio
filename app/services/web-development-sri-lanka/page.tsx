import ServicePageView from "../../sections/ServicePageView";
import { servicePageMetadata, servicePages } from "../../service-pages";

export const metadata = servicePageMetadata(servicePages.web);

export default function Page() {
  return <ServicePageView page={servicePages.web} />;
}
