"use client";

import { ErrorView } from "@/components/shared/ErrorView";

// Errors in public pages; the navbar and footer stay on screen
const PublicError = ({ error, retry }: { error: unknown; retry: () => void }) => {
  return <ErrorView error={error} retry={retry} />;
};

export default PublicError;
