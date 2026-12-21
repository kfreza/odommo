// Public pages share the site navbar and footer (added in Phase 3)
const PublicLayout = ({ children }: LayoutProps<"/">) => {
  return <main className="flex flex-1 flex-col">{children}</main>;
};

export default PublicLayout;
