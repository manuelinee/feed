// @vitest-environment happy-dom
import { expect, test } from "vitest";
import { Table, TableBody, TableHead, TableHeader, TableRow } from "../src/components/Table.tsx";
import { reactRootHarness } from "./react-root.ts";

const harness = reactRootHarness();

const head = () => harness.container?.querySelector("th");

test("a header that is not sortable carries no aria-sort, and a sortable one says none until sorted", () => {
  harness.render(
    <Table label="Ranks">
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody />
    </Table>,
  );
  expect(head()?.getAttribute("aria-sort")).toBeNull();

  harness.render(
    <Table label="Ranks">
      <TableHeader>
        <TableRow>
          <TableHead onSort={() => undefined}>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody />
    </Table>,
  );
  expect(head()?.getAttribute("aria-sort")).toBe("none");

  harness.render(
    <Table label="Ranks">
      <TableHeader>
        <TableRow>
          <TableHead sort="ascending" onSort={() => undefined}>Name</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody />
    </Table>,
  );
  expect(head()?.getAttribute("aria-sort")).toBe("ascending");
});
