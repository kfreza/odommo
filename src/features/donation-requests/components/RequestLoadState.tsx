import { isAxiosError } from "axios";
import { FileSearch } from "lucide-react";
import { ErrorView } from "@/components/shared/ErrorView";
import { Notice } from "@/components/shared/Notice";
import { PageLoader } from "@/components/shared/PageLoader";

type RequestLoadStateProps = {
  error: Error | null;
  retry: () => void;
};

// What to show while one request has no data yet: loading, not found, or failed
export const RequestLoadState = ({ error, retry }: RequestLoadStateProps) => {
  if (!error) return <PageLoader label="Loading the request" />;

  const status = isAxiosError(error) ? error.response?.status : undefined;
  // 400 means the id in the URL is not a real id
  if (status === 404 || status === 400) {
    return (
      <Notice icon={FileSearch} title="Request not found" message="It may have been deleted, or the link is wrong." />
    );
  }
  return <ErrorView error={error} retry={retry} />;
};
