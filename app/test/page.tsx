"use client";
import React, {
  useCallback,
  useMemo,
  useRef,
  useState,
  StrictMode,
} from "react";
import { createRoot } from "react-dom/client";
import { AgGridReact } from "ag-grid-react";
import "ag-grid-community/styles/ag-grid.css"; // Mandatory CSS required by the grid
import "ag-grid-community/styles/ag-theme-quartz.css"; // Optional Theme applied to the grid
import "./styles.css";

// import { ClientSideRowModelModule } from "@ag-grid-community/client-side-row-model";
// import { ModuleRegistry } from "@ag-grid-community/core";
// ModuleRegistry.registerModules([ClientSideRowModelModule]);

export default () => {
  const containerStyle = useMemo(() => ({ width: "100%", height: "100%" }), []);
  const gridStyle = useMemo(() => ({ height: "100%", width: "100%" }), []);
  const [rowData, setRowData] = useState([]);
  const defaultColDef = useMemo(() => {
    return {
      flex: 1,
    };
  }, []);
  const [columnDefs, setColumnDefs] = useState([
    {
      field: "company",
      cellRenderer: companyRenderer,
    },
    {
      headerName: "Logo",
      field: "company",
      cellRenderer: companyLogoRenderer,
    },
    {
      headerName: "Mission Cost",
      field: "price",
      cellRenderer: priceRenderer,
    },
    {
      field: "successful",
      headerName: "Success",
      cellRenderer: missionResultRenderer,
    },
    {
      field: "actions",
      headerName: "Actions",
      cellRenderer: customButtonComponent,
    },
  ]);

  const onGridReady = useCallback((params) => {
    fetch(
      "https://www.ag-grid.com/example-assets/small-space-mission-data.json",
    )
      .then((resp) => resp.json())
      .then((data) => {
        setRowData(data);
      });
  }, []);

  return (
    <div style={containerStyle}>
      <div
        style={gridStyle}
        className={
          "ag-theme-quartz-dark"
        }
      >
        <AgGridReact
          rowData={rowData}
          defaultColDef={defaultColDef}
          columnDefs={columnDefs}
          onGridReady={onGridReady}
        />
      </div>
    </div>
  );
};


const companyLogoRenderer = (params) => (
  <span
    className="imgSpan"
  >
    {params.value && (
      <img
        alt={`${params.value} Flag`}
        src={`https://www.ag-grid.com/example-assets/space-company-logos/${params.value.toLowerCase()}.png`}
        className="logo"
      />
    )}
  </span>
)

const companyRenderer = (params) => {
  return (
    <a href={`https://en.wikipedia.org/wiki/${params.value}`} target="_blank">
      {params.value}
    </a>
  )
}

const customButtonComponent = () => {
  return (
    <button onClick={() => window.alert("Mission Launched")}>Launch!</button>
  )
}

const missionResultRenderer = (params) => (
  <span
    className="missionSpan"
  >
    {
      <img
        alt={`${params.value}`}
        src={`https://www.ag-grid.com/example-assets/icons/${
          params.value ? "tick-in-circle" : "cross-in-circle"
        }.png`}
        className="missionIcon"
      />
    }
  </span>
)

const priceRenderer = (params) => {

  let priceMultiplier = 1
  if (params.value > 5000000) {
    priceMultiplier = 2
  }
  if (params.value > 10000000) {
    priceMultiplier = 3
  }
  if (params.value > 25000000) {
    priceMultiplier = 4
  }
  if (params.value > 20000000) {
    priceMultiplier = 5
  }

  const priceArr = new Array(priceMultiplier).fill("")

  return (
    <span
      className="imgSpan"
    >
      {priceArr.map((_, index) => (
        <img
          key={index}
          src="https://www.ag-grid.com/example-assets/pound-coin-color-icon.png"
          className="priceIcon"
        />
      ))}
    </span>
  )
}