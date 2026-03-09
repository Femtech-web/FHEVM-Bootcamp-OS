import type { HomeworkCriterion } from "@/types/curriculum";

type RubricTableProps = {
  rows: HomeworkCriterion[];
};

export function RubricTable({ rows }: RubricTableProps) {
  return (
    <table className="rubric-table">
      <thead>
        <tr>
          <th>Criterion</th>
          <th>Weight</th>
          <th>What Good Looks Like</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.criterion}>
            <td>{row.criterion}</td>
            <td>{row.weight}%</td>
            <td>{row.expectations}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
