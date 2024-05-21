// "use client";
// import React, { useEffect, useState } from "react";
// import DefaultLayout from "../components/Layouts/DefaultLayout";
// import Breadcrumb from "../components/Breadcrumbs/Breadcrumb";

// import { AgGridReact } from 'ag-grid-react'; // AG Grid Component
// import "./../css/ag-grid-theme-small-light.css";

// import { Icon } from '@iconify/react';

// const ActionComp = () => {
//   return (
//     <div className="flex flex-1 flex-row justify-center items-center h-full" >
//       <div>
//         <Icon icon="ic:baseline-edit-note" width={20} className="text-graydark hover:text-orange-500 dark:text-white cursor-pointer" />
//       </div>
//       <div>
//         <Icon icon="ic:baseline-delete" width={20} className="text-graydark hover:text-orange-500 cursor-pointer" />
//       </div>
//     </div>
//   )
// }

// export default function Plans() {
  
//   const [rowData, setRowData] = useState([
//     {
//       "PlanName": "Throttled",
//       "DisplayName": "Throttled",
//       "Price": "N.A",
//       "PlanType": "Unlimited",
//       "DurationLimit": "Unlimited",
//       "VolumeLimit": "Unlimited",
//       "QoSClass": "None",
//       "DownloadBandwidth": "Unlimited",
//       "UploadBandwidth": "Unlimited",
//       "Sharing": 1,	
//       "Relogin": true,
//       "Roaming": false
//     },
//     {
//       "PlanName": "Form (Temp)",
//       "DisplayName": "Form (Temp)",
//       "Price": "N.A",
//       "PlanType": "Unlimited",
//       "DurationLimit": "Unlimited",
//       "VolumeLimit": "Unlimited",
//       "QoSClass": "None",
//       "DownloadBandwidth": "Unlimited",
//       "UploadBandwidth": "Unlimited",
//       "Sharing": 1,	
//       "Relogin": true,
//       "Roaming": true
//     },
//     {
//       "PlanName": "Omantel",
//       "DisplayName": "Omantel",
//       "Price": "N.A",
//       "PlanType": "Fixed Duration",
//       "DurationLimit": "4 hrs",
//       "VolumeLimit": "Unlimited",
//       "QoSClass": "None",
//       "DownloadBandwidth": "10 Mbps",
//       "UploadBandwidth": "10 Mbps",
//       "Sharing": 1,	
//       "Relogin": false,
//       "Roaming": false
//     }
//   ]);

//   // Column Definitions: Defines the columns to be displayed.
//   const [colDefs, setColDefs] = useState<any>([
//     { field: "PlanName", headerName: "Plan Name", flex: 0.8 },
//     { field: "DisplayName", headerName: "Display Name", flex: 0.8 },
//     { field: "Price", headerName: "Price", flex: 0.5 },
//     { field: "PlanType", headerName: "Plan Type", flex: 0.7 },
//     { field: "DurationLimit", headerName: "Duration Limit", flex: 0.7 },
//     { field: "DownloadBandwidth", headerName: "Download Bandwidth", flex: 0.7 },
//     { field: "UploadBandwidth", headerName: "UploadBand width", flex: 0.7 },
//     { field: "Sharing", headerName: "Sharing", flex: 0.5 },
//     { field: "Relogin", headerName: "Relogin", flex: 0.5 },
//     { field: "Roaming", headerName: "Roaming", flex: 0.5 },
//     { field: "Relogin", headerName: "Relogin", flex: 0.5 },
//     { 
//       field: "action",
//       headerName: "Action",
//       cellRenderer: ActionComp,
//       flex: 0.5
//     }
//   ]);

//   return (
//     <>
//       <DefaultLayout>
//         <Breadcrumb pageName="Plans" />
//         <div
//           className="ag-theme-custom" // applying the grid theme
//           style={{ height: 500 }} // the grid will fill the size of the parent container
//         >
//           <AgGridReact
//               animateRows
//               rowData={rowData}
//               columnDefs={colDefs}
//           />
//         </div>
//       </DefaultLayout>
//     </>
//   )
// }
