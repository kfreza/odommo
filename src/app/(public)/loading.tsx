import { PageLoader } from "@/components/shared/PageLoader";

// Shown inside the public layout (navbar and footer stay) while a page loads
const PublicLoading = () => {
  return <PageLoader />;
};

export default PublicLoading;
