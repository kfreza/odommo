import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

// Public pages share the site navbar and footer
const PublicLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
};

export default PublicLayout;
