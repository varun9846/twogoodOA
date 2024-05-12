import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { useState } from "react";
import DebouncedInput from "./DebouncedInput";
import { Icon } from '@iconify/react';

const USERS = JSON.parse(`[{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/495.jpg","firstName":"Aurelie","lastName":"Kuvalis","age":33,"visits":527,"progress":88},{"profile":"https://avatars.githubusercontent.com/u/61056657","firstName":"Bryce","lastName":"Dickinson","age":9,"visits":680,"progress":57},{"profile":"https://avatars.githubusercontent.com/u/10326041","firstName":"Stan","lastName":"Dickens","age":2,"visits":55,"progress":69},{"profile":"https://avatars.githubusercontent.com/u/26682525","firstName":"Marvin","lastName":"Jast","age":18,"visits":507,"progress":87},{"profile":"https://avatars.githubusercontent.com/u/54164079","firstName":"Carmella","lastName":"Lockman","age":24,"visits":83,"progress":75},{"profile":"https://avatars.githubusercontent.com/u/55490486","firstName":"Rhett","lastName":"Wolff","age":13,"visits":271,"progress":74},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/871.jpg","firstName":"Danial","lastName":"Grimes","age":37,"visits":280,"progress":90},{"profile":"https://avatars.githubusercontent.com/u/26457770","firstName":"Eino","lastName":"Glover-Collier","age":32,"visits":650,"progress":91},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/1050.jpg","firstName":"Gillian","lastName":"Mayer","age":32,"visits":819,"progress":85},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/1119.jpg","firstName":"Abagail","lastName":"Klocko","age":28,"visits":718,"progress":0},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/88.jpg","firstName":"Edmond","lastName":"Stroman","age":33,"visits":587,"progress":68},{"profile":"https://avatars.githubusercontent.com/u/43689603","firstName":"Mavis","lastName":"Zemlak","age":21,"visits":887,"progress":15},{"profile":"https://avatars.githubusercontent.com/u/91107478","firstName":"Rolando","lastName":"Wiza","age":3,"visits":719,"progress":49},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/1087.jpg","firstName":"Deven","lastName":"Legros","age":13,"visits":153,"progress":83},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/167.jpg","firstName":"Freddy","lastName":"Leannon","age":32,"visits":919,"progress":39},{"profile":"https://avatars.githubusercontent.com/u/24211984","firstName":"Jeff","lastName":"Smith","age":8,"visits":61,"progress":47},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/1223.jpg","firstName":"Aimee","lastName":"Stroman","age":27,"visits":208,"progress":36},{"profile":"https://avatars.githubusercontent.com/u/67764439","firstName":"Laisha","lastName":"Kilback","age":39,"visits":0,"progress":16},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/612.jpg","firstName":"Hector","lastName":"Buckridge","age":29,"visits":847,"progress":44},{"profile":"https://avatars.githubusercontent.com/u/25478215","firstName":"Ashley","lastName":"Funk","age":31,"visits":936,"progress":7},{"profile":"https://avatars.githubusercontent.com/u/24726847","firstName":"Andre","lastName":"Lesch","age":31,"visits":433,"progress":56},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/250.jpg","firstName":"Twila","lastName":"Ondricka","age":39,"visits":58,"progress":32},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/895.jpg","firstName":"Roosevelt","lastName":"Crona","age":32,"visits":347,"progress":62},{"profile":"https://avatars.githubusercontent.com/u/74416569","firstName":"Abner","lastName":"Wuckert","age":1,"visits":293,"progress":8},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/685.jpg","firstName":"Ladarius","lastName":"Carroll","age":18,"visits":620,"progress":66},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/1188.jpg","firstName":"Yessenia","lastName":"Nicolas","age":24,"visits":238,"progress":76},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/796.jpg","firstName":"Vella","lastName":"Beatty","age":15,"visits":828,"progress":3},{"profile":"https://avatars.githubusercontent.com/u/65220894","firstName":"Antwon","lastName":"Stanton","age":20,"visits":592,"progress":43},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/918.jpg","firstName":"Lizeth","lastName":"Jerde","age":35,"visits":834,"progress":56},{"profile":"https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/553.jpg","firstName":"Gaston","lastName":"Osinski","age":29,"visits":816,"progress":79}]`);

const TanStackTable = () => {
  const columnHelper = createColumnHelper();

  const columns = [
    columnHelper.accessor("", {
      id: "S.No",
      cell: (info) => <span>{info.row.index + 1}</span>,
      header: "S.No",
    }),
    columnHelper.accessor("profile", {
      cell: (info) => (
        <img
          src={info?.getValue()}
          alt="..."
          className="rounded-full w-10 h-10 object-cover"
        />
      ),
      header: "Profile",
    }),
    columnHelper.accessor("firstName", {
      cell: (info) => <span>{info.getValue()}</span>,
      header: "First Name",
    }),
    columnHelper.accessor("lastName", {
      cell: (info) => <span>{info.getValue()}</span>,
      header: "Last Name",
    }),
    columnHelper.accessor("age", {
      cell: (info) => <span>{info.getValue()}</span>,
      header: "Age",
    }),
    columnHelper.accessor("visits", {
      cell: (info) => <span>{info.getValue()}</span>,
      header: "Visits",
    }),
    columnHelper.accessor("progress", {
      cell: (info) => <span>{info.getValue()}</span>,
      header: "Progress",
    }),
  ];
  const [data] = useState(() => [...USERS]);
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useReactTable({
    data,
    columns,
    state: {
      globalFilter,
    },
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <div className="p-2 max-w-5xl mx-auto text-white fill-gray-400">
      <div className="flex justify-between mb-2">
        <div className="w-full flex items-center gap-1">
          <Icon icon="ic:round-manage-search" width={20} className="text-graydark hover:text-orange-500 dark:text-white cursor-pointer" />
          <DebouncedInput
            value={globalFilter ?? ""}
            onChange={(value) => setGlobalFilter(String(value))}
            className="p-2 bg-transparent outline-none border-b-2 w-1/5 focus:w-1/3 duration-300 border-indigo-500"
            placeholder="Search all columns..."
          />
        </div>
      </div>
      <table className="border border-gray-700 w-full text-left">
        <thead className="bg-indigo-600">
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id} className="capitalize px-3.5 py-2">
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.length ? (
            table.getRowModel().rows.map((row, i) => (
              <tr
                key={row.id}
                className={`
                ${i % 2 === 0 ? "bg-gray-900" : "bg-gray-800"}
                `}
              >
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-3.5 py-2">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr className="text-center h-32">
              <td colSpan={12}>No Recoard Found!</td>
            </tr>
          )}
        </tbody>
      </table>
      {/* pagination */}
      <div className="flex items-center justify-end mt-2 gap-2">
        <button
          onClick={() => {
            table.previousPage();
          }}
          disabled={!table.getCanPreviousPage()}
          className="p-1 border border-gray-300 px-2 disabled:opacity-30"
        >
          {"<"}
        </button>
        <button
          onClick={() => {
            table.nextPage();
          }}
          disabled={!table.getCanNextPage()}
          className="p-1 border border-gray-300 px-2 disabled:opacity-30"
        >
          {">"}
        </button>

        <span className="flex items-center gap-1">
          <div>Page</div>
          <strong>
            {table.getState().pagination.pageIndex + 1} of{" "}
            {table.getPageCount()}
          </strong>
        </span>
        <span className="flex items-center gap-1">
          | Go to page:
          <input
            type="number"
            defaultValue={table.getState().pagination.pageIndex + 1}
            onChange={(e) => {
              const page = e.target.value ? Number(e.target.value) - 1 : 0;
              table.setPageIndex(page);
            }}
            className="border p-1 rounded w-16 bg-transparent"
          />
        </span>
        <select
          value={table.getState().pagination.pageSize}
          onChange={(e) => {
            table.setPageSize(Number(e.target.value));
          }}
          className="p-2 bg-transparent"
        >
          {[10, 20, 30, 50].map((pageSize) => (
            <option key={pageSize} value={pageSize}>
              Show {pageSize}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default TanStackTable;
