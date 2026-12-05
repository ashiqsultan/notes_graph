import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { AllNodesList } from "@/components/sidebar/AllNodesList";
import { CypherQueryForm } from "@/components/sidebar/CypherQueryForm";
import { GraphResultsTabs } from "@/components/sidebar/GraphResultsTabs";
import { GraphSearchInput } from "@/components/sidebar/GraphSearchInput";
import { NodeItemsList } from "@/components/sidebar/NodeItemsList";
import { SidebarShowAllButton } from "@/components/sidebar/SidebarShowAllButton";
import { listableNodesFromRows } from "@/graph/nodeItems";
import { nodeConnectionsQuery } from "@/graph/sidebarQueries";
import type { GraphData } from "@/graph/relateElements";

interface GraphViewFullProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  graph: GraphData;
  rows: unknown[];
  running: boolean;
  error: string;
  typesVersion: number;
  selectedType: string | null;
  queryText: string;
  searchText: string;
  onSearchChange: (value: string) => void;
  onQueryTextChange: (query: string) => void;
  onShowAll: () => void;
  onSelectType: (type: string) => void;
  onRunQuery: (query: string) => void;
}

/** Large dialog: search on top, then query, show all and node type filters on the left and the full-size graph on the right. */
function GraphViewFull({
  open,
  onOpenChange,
  graph,
  rows,
  running,
  error,
  typesVersion,
  selectedType,
  queryText,
  searchText,
  onSearchChange,
  onQueryTextChange,
  onShowAll,
  onSelectType,
  onRunQuery,
}: GraphViewFullProps) {
  const listableNodes = listableNodesFromRows(rows);

  function selectNode(nodeId: number) {
    const query = nodeConnectionsQuery(nodeId);
    onQueryTextChange(query);
    onRunQuery(query);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="h-[90vh] w-[95vw] max-w-none grid-rows-[auto_minmax(0,1fr)] sm:max-w-none">
        <DialogHeader>
          <DialogTitle>Graph view</DialogTitle>
          {/*<DialogDescription>Full-size view of the sidebar graph.</DialogDescription>*/}
        </DialogHeader>
        <div className="flex min-h-0 flex-col gap-4">
          <div className="mx-auto w-full max-w-xl">
            <GraphSearchInput value={searchText} onChange={onSearchChange} />
          </div>
          <div className="flex min-h-0 gap-4">
            <div className="flex w-80 shrink-0 flex-col gap-4 overflow-y-auto">
              <CypherQueryForm
                value={queryText}
                running={running}
                onChange={onQueryTextChange}
                onRun={onRunQuery}
              />
              {error && <p className="text-sm text-destructive">{error}</p>}
              <div className="flex align-middle gap-2">
                <SidebarShowAllButton onClick={onShowAll} disabled={running} />
                <AllNodesList onSelectType={onSelectType} typesVersion={typesVersion} />
              </div>
              <NodeItemsList
                nodes={listableNodes}
                selectedType={selectedType}
                onSelectNode={selectNode}
              />
            </div>
            <GraphResultsTabs graph={graph} rows={rows} onSelectNode={selectNode} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { GraphViewFull };
