"use client";

import { ErrorView } from "@/components/shared/ErrorView";

// Errors in dashboard pages; the sidebar stays on screen
const DashboardError = ({ error, retry }: { error: unknown; retry: () => void }) => {
  return <ErrorView error={error} retry={retry} />;
};

export default DashboardError;
