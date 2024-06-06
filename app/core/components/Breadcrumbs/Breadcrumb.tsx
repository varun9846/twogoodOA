import Link from "next/link";
import { usePathname } from 'next/navigation';

// interface BreadcrumbProps {
//   pageName: string;
//   className?: string;
// }
// const Breadcrumb = ({ pageName, className = "" }: BreadcrumbProps) => {
//   return (
//     <div className={"mb-2 flex flex-col gap-1 items-start justify-between pt-1"+className}>
//       <nav>
//         <ol className="flex items-center gap-2">
//           <li>
//             <Link className="font-medium text-sm" href="/">
//               Dashboard /
//             </Link>
//           </li>
//           <li className="font-medium text-primary text-sm">{pageName}</li>
//         </ol>
//       </nav>
//     </div>
//   );
// };

interface BreadcrumbProps {
  className?: string;
}

const Breadcrumb = ({ className = "" }: BreadcrumbProps) => {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(segment => segment);

  return (
    <div className={"mb-2 flex flex-col gap-1 items-start justify-between pt-1 " + className}>
      <nav>
        <ol className="flex items-center gap-2">
          <li>
            <Link className="font-medium text-sm" href="/">
              Dashboard /
            </Link>
          </li>
          {pathSegments.map((segment, index) => {
            const href = '/' + pathSegments.slice(0, index + 1).join('/');
            const isLast = index === pathSegments.length - 1;
            return (
              <li key={href} className={isLast ? "font-medium text-primary text-sm" : "font-medium text-sm"}>
                {!isLast ? (
                  <Link href={href}>
                    {segment.replace(/-/g, ' ')} /
                  </Link>
                ) : (
                  segment.replace(/-/g, ' ')
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumb;
