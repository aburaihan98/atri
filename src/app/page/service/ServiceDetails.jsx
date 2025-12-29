import PageBanner from "../../../components/common/PageBanner";
import { ServiceContent } from "../../../components/service/ServiceContent";
import ContactUs from "../../../components/shared/ContactUs";
import NotSureWhereStart from "../../../components/shared/NotSureWhereStart";

export default function ServiceDetails() {
  return (
    <div>
      <PageBanner
        title="Service Details"
        description="We believe great marketing starts with understanding people. Our agency focuses on creating meaningful."
        currentPage={["Services", "Service Details"]}
      />
      <ServiceContent />
      <NotSureWhereStart />
      <ContactUs className="mt-6 md:mt-0" />
    </div>
  );
}
