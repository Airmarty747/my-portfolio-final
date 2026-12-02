interface SpecTableProps {
  rows: { label: string; value: string }[];
  caption?: string;
}

/** Datasheet table: label left as metadata, value right. Styling follows the page's theme. */
export default function SpecTable({ rows, caption }: SpecTableProps) {
  return (
    <table className="w-full border-collapse">
      {caption && <caption className="meta text-label text-left pb-3">{caption}</caption>}
      <tbody className="border-t border-ink">
        {rows.map((r) => (
          <tr key={r.label} className="border-b border-rule-soft last:border-b-ink">
            <th scope="row" className="meta text-label py-2.5 pr-4 text-left align-top w-2/5">
              {r.label}
            </th>
            <td className="py-2 font-mono text-[13px] leading-snug align-top">{r.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
