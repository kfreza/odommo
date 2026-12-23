import { PageLoader } from "@/components/shared/PageLoader";

// Shown inside the private layout (navbar and footer stay) while a page loads
const PrivateLoading = () => {
  return <PageLoader />;
};

export default PrivateLoading;
