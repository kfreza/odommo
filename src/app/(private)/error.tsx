"use client";

import { ErrorView } from "@/components/shared/ErrorView";

// Errors in private pages; the navbar and footer stay on screen
const PrivateError = ({ error, retry }: { error: unknown; retry: () => void }) => {
  return <ErrorView error={error} retry={retry} />;
};

export default PrivateError;
