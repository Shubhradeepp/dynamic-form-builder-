// import React, {
//     useEffect,
//     useRef
// } from "react";

// import {
//     Form
// } from "@bpmn-io/form-js";


// function FormCanvas({
//     schema,
//     data,
//     selectedFieldId,
//     onSelectField
// }) {


//     const containerRef =
//         useRef(null);


//     const formRef =
//         useRef(null);


//     /*
//      * Create form-js instance
//      */
//     useEffect(() => {

//         if (
//             !containerRef.current
//         ) {

//             return;

//         }


//         if (
//             !formRef.current
//         ) {

//             formRef.current =
//                 new Form({

//                     container:
//                         containerRef.current

//                 });

//         }


//         renderForm();


//         async function renderForm() {

//             try {

//                 await formRef.current
//                     .importSchema(
//                         schema,
//                         data
//                     );


//                 attachFieldListeners();

//             }
//             catch (error) {

//                 console.error(
//                     "Form rendering failed:",
//                     error
//                 );

//             }

//         }


//         /*
//          * Attach click listener
//          */
//         function attachFieldListeners() {

//             const fields =
//                 containerRef.current
//                     .querySelectorAll(
//                         "[data-field-key]"
//                     );


//             fields.forEach(
//                 element => {

//                     /*
//                      * Avoid duplicate listeners
//                      */
//                     if (
//                         element.dataset
//                             .builderListener ===
//                         "true"
//                     ) {

//                         return;

//                     }


//                     element.dataset
//                         .builderListener =
//                         "true";


//                     element.addEventListener(
//                         "click",
//                         handleFieldClick
//                     );

//                 }
//             );


//             highlightSelected();

//         }


//         /*
//          * Field click
//          */
//         function handleFieldClick(
//             event
//         ) {

//             event.preventDefault();

//             event.stopPropagation();


//             const element =
//                 event.currentTarget;


//             const key =
//                 element.getAttribute(
//                     "data-field-key"
//                 );


//             const field =
//                 schema.components.find(
//                     item =>
//                         item.key === key
//                 );


//             if (!field) {

//                 return;

//             }


//             onSelectField(
//                 field.id
//             );

//         }


//         /*
//          * Highlight selected field
//          */
//         function highlightSelected() {

//             const fields =
//                 containerRef.current
//                     .querySelectorAll(
//                         "[data-field-key]"
//                     );


//             fields.forEach(
//                 element => {

//                     const key =
//                         element.getAttribute(
//                             "data-field-key"
//                         );


//                     const field =
//                         schema.components.find(
//                             item =>
//                                 item.key === key
//                         );


//                     if (
//                         field &&
//                         field.id ===
//                             selectedFieldId
//                     ) {

//                         element.classList.add(
//                             "builder-selected"
//                         );

//                     }
//                     else {

//                         element.classList.remove(
//                             "builder-selected"
//                         );

//                     }

//                 }
//             );

//         }


//     }, [
//         schema,
//         data,
//         selectedFieldId,
//         onSelectField
//     ]);


//     /*
//      * Destroy form-js
//      */
//     useEffect(() => {

//         return () => {

//             if (
//                 formRef.current
//             ) {

//                 formRef.current.destroy();

//                 formRef.current = null;

//             }

//         };

//     }, []);


//     return (

//         <main className="canvas">


//             <div className="canvas-toolbar">

//                 <div>

//                     <strong>
//                         Form Canvas
//                     </strong>

//                 </div>


//                 <div className="grid-info">

//                     12 Column Grid

//                 </div>

//             </div>


//             <div className="form-wrapper">

//                 <div
//                     ref={containerRef}
//                     className="form-container"
//                 />

//             </div>


//         </main>

//     );

// }


// export default FormCanvas;