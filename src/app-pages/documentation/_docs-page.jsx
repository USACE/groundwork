import { useConnect } from "redux-bundler-hook";
import { Container, Sidebar, Breadcrumbs, BreadcrumbItem } from "../../../lib";
import sidebarLinks from "../../nav-links";

const BASE_URL = import.meta.env.BASE_URL;

function DocsPage({ breadcrumbs = [], children }) {
  const { hash } = useConnect("selectHash");
  return (
    <Container fluid>
      <Breadcrumbs baseUrl={`${BASE_URL}#/`}>
        {breadcrumbs.map((breadcrumb) => (
          <BreadcrumbItem
            key={breadcrumb.text}
            href={breadcrumb.href}
            text={breadcrumb.text}
          />
        ))}
      </Breadcrumbs>
      <div className="gw:md:grid gw:grid-cols-12 gw:gap-6">
        <div className="gw:md:col-span-2">
          <Sidebar
            title="Contents"
            selectedPath={`${BASE_URL}#${hash}`}
            sidebarLinks={sidebarLinks}
          />
        </div>
        <div className="gw:col-span-12 gw:md:col-span-10">{children}</div>
      </div>
    </Container>
  );
}

export default DocsPage;
export { DocsPage };
