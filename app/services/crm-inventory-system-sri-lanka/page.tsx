import ServicePageView from "../../sections/ServicePageView";
import { servicePageMetadata, servicePages } from "../../service-pages";

export const metadata = servicePageMetadata(servicePages.crm);

export default function Page() {
  return <ServicePageView page={servicePages.crm} />;
}
