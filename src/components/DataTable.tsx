import React from 'react';

interface DataTableProps {
  headers: string[];
  data: Array<{
    id: string;
    cells: (string | React.ReactNode)[];
  }>;
}

export function DataTable({ headers, data }: DataTableProps) {
  return (
    <div className="data-table">
      <table className="w-full">
        <thead className="bg-dark-border">
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className="px-6 py-3 text-left text-xs font-medium text-dark-text-secondary uppercase tracking-wider"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-dark-border">
          {data.map((row) => (
            <tr key={row.id} className="hover:bg-dark-border transition-colors">
              {row.cells.map((cell, index) => (
                <td key={index} className="px-6 py-4 whitespace-nowrap text-sm text-dark-text-primary">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}