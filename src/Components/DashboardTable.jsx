import React, { useRef, useState, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";

// AG Grid modules
import { ModuleRegistry } from "ag-grid-community";
import { AllCommunityModule } from "ag-grid-community";
ModuleRegistry.registerModules([AllCommunityModule]);

// Styles
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import "../App.css";

// Data
import { rowData } from "../RowData";
import { columnPart } from "../ColumnPart";

const DashboardTable = ({ theme }) => {
  const gridRef = useRef();
  const [quickFilter, setQuickFilter] = useState("");

  const defaultColDef = useMemo(() => ({
    sortable: true,
    filter: true,
    resizable: true,
  }), []);

  const onQuickFilterChange = (e) => {
    setQuickFilter(e.target.value);
  };

  const onExportClick = () => {
    gridRef.current.api.exportDataAsCsv();
  };

  return (
    <>
      <div className="grid-controls">
        <input
          type="text"
          placeholder="Search..."
          className="grid-search"
          onChange={onQuickFilterChange}
        />
        <button className="export-button" onClick={onExportClick}>
          Export to CSV
        </button>
      </div>

      <div className={`ag-theme-${theme === 'dark' ? 'alpine-dark' : 'alpine'} grid-container`}>
        <AgGridReact
          ref={gridRef}
          rowData={rowData}
          columnDefs={columnPart}
          defaultColDef={defaultColDef}
          quickFilterText={quickFilter}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 20, 30]}
         domLayout="normal"
          theme="legacy"
        />
      </div>

      
    </>
  );
};

export default DashboardTable;
