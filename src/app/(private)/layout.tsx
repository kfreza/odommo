import { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

// Pages that need login but live outside the dashboard; each page calls requireSession()
const PrivateLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
      {/* The navbar reads the URL, which is not known in advance on routes with an [id] */}
      <Suspense fallback={<div className="cs_site_header h-16 md:h-20" />}>
        <Navbar />
      </Suspense>
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
};

export default PrivateLayout;
