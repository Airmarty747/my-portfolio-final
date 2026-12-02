interface SpecTableProps {
  rows: { label: string; value: string }[];
  caption?: string;
}

/** Datasheet-style two-column table: label left, value in mono on the right. */
export default function SpecTable({ rows, caption }: SpecTableProps) {
  return (
    <table className="w-full border-collapse text-sm">
      {caption && <caption className="text-left text-sm font-semibold pb-2">{caption}</caption>}
      <tbody>
        {rows.map((r) => (
          <tr key={r.label} className="border-t border-grid first:border-t-ink last:border-b last:border-b-ink">
            <th scope="row" className="py-1.5 pr-4 text-left font-normal text-graphite align-top w-2/5">
              {r.label}
            </th>
            <td className="py-1.5 font-mono text-[0.8rem] text-ink align-top">{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
