// import { LoadingButton } from "@mui/lab";

// export default ({isLoading, fullScreen}) => {
//   return (
//     <>
//       <div className="print:hidden">
//         <LoadingButton
//           variant="text"
//           size="small"
//           loading={pageState.settings.isLoading}
//           startIcon={
//             pageState.settings.fullScreen ? (
//               <Icon icon="mdi-light:fullscreen-exit" />
//             ) : (
//               <Icon icon="qlementine-icons:fullscreen-16" />
//             )
//           }
//           onClick={() => {
//             setPageState((prev) => ({
//               ...prev,
//               settings: {
//                 ...prev.settings,
//                 fullScreen: !prev.settings.fullScreen
//               }
//             }));
//           }}
//         >
//           {pageState.settings.fullScreen ? "Exit" : "Full Screen"}
//         </LoadingButton>
//         <LoadingButton
//           variant="text"
//           color="success"
//           size="small"
//           loading={pageState.settings.isLoading}
//           startIcon={<Icon icon="basil:add-solid" />}
//           onClick={() => {
//             // window.print();
//           }}
//         >
//           Download PDF
//         </LoadingButton>
//       </div>
//     </>
//   );
// };
