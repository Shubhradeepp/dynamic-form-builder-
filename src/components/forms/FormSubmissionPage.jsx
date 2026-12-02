// import React, {
//     useState
// } from "react";


// function JsonPanel({
//     schema,
//     data
// }) {


//     const [
//         activeTab,
//         setActiveTab
//     ] = useState(
//         "schema"
//     );


//     const currentData =
//         activeTab === "schema"
//             ? schema
//             : data;


//     function exportJson() {

//         const json =
//             JSON.stringify(
//                 currentData,
//                 null,
//                 2
//             );


//         const blob =
//             new Blob(
//                 [json],
//                 {
//                     type:
//                         "application/json"
//                 }
//             );


//         const url =
//             URL.createObjectURL(
//                 blob
//             );


//         const link =
//             document.createElement(
//                 "a"
//             );


//         link.href = url;


//         link.download =
//             activeTab === "schema"
//                 ? "form-schema.json"
//                 : "form-data.json";


//         document.body.appendChild(
//             link
//         );


//         link.click();


//         document.body.removeChild(
//             link
//         );


//         URL.revokeObjectURL(
//             url
//         );

//     }


//     async function copyJson() {

//         await navigator.clipboard.writeText(
//             JSON.stringify(
//                 currentData,
//                 null,
//                 2
//             )
//         );


//         alert(
//             "JSON copied"
//         );

//     }


//     return (

//         <div className="json-panel">


//             <div className="json-header">


//                 <div className="json-tabs">


//                     <button
//                         className={
//                             activeTab ===
//                             "schema"
//                                 ? "json-tab active"
//                                 : "json-tab"
//                         }

//                         onClick={() =>
//                             setActiveTab(
//                                 "schema"
//                             )
//                         }
//                     >

//                         Schema

//                     </button>


//                     <button
//                         className={
//                             activeTab ===
//                             "data"
//                                 ? "json-tab active"
//                                 : "json-tab"
//                         }

//                         onClick={() =>
//                             setActiveTab(
//                                 "data"
//                             )
//                         }
//                     >

//                         Data

//                     </button>


//                 </div>


//                 <div>

//                     <button
//                         className="json-action"
//                         onClick={
//                             copyJson
//                         }
//                     >

//                         Copy

//                     </button>


//                     <button
//                         className="json-action"
//                         onClick={
//                             exportJson
//                         }
//                     >

//                         Export JSON

//                     </button>

//                 </div>


//             </div>


//             <pre>

//                 {
//                     JSON.stringify(
//                         currentData,
//                         null,
//                         2
//                     )
//                 }

//             </pre>


//         </div>

//     );

// }


// export default JsonPanel;