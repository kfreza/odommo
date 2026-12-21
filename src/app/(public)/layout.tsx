import { Navbar } from "@/components/layout/Navbar";

// Public pages share the site navbar (and the footer, added later)
const PublicLayout = ({ children }: LayoutProps<"/">) => {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
    </>
  );
};

export default PublicLayout;
