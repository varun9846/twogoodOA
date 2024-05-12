import Link from "next/link";
interface BreadcrumbProps {
  pageName: string;
  className?: string;
}
const Breadcrumb = ({ pageName, className = "" }: BreadcrumbProps) => {
  return (
    <div className={"mb-2 flex flex-col gap-1 items-start justify-between pt-1"+className}>
      <nav>
        <ol className="flex items-center gap-2">
          <li>
            <Link className="font-medium text-sm" href="/">
              Dashboard /
            </Link>
          </li>
          <li className="font-medium text-primary text-sm">{pageName}</li>
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumb;
