"use client";

import { ErrorView } from "@/components/shared/ErrorView";

// Fallback for errors outside a route group that has its own error.tsx
const RootError = ({ error, retry }: { error: unknown; retry: () => void }) => {
  return <ErrorView error={error} retry={retry} />;
};

export default RootError;
