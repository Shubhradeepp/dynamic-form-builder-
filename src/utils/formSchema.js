/*
 * Generate unique ID
 */
export function createId(prefix = "Id") {

    return (
        prefix +
        "_" +
        Math.random()
            .toString(36)
            .substring(2, 9)
    );

}


/*
 * Create a row ID
 */
export function createRow() {

    return createId("Row");

}


/*
 * Create initial form schema
 */
export function createInitialSchema() {

    return {

        type: "default",

        schemaVersion: 19,

        id: "Form_POC",

        components: []

    };

}


/*
 * Create a field
 */
export function createField(
    type,
    rowId = null
) {

    const id =
        createId("Field");


    const key =
        type +
        "_" +
        Math.random()
            .toString(36)
            .substring(2, 8);


    const field = {

        id,

        key,

        type,

        label:
            getDefaultLabel(type),

        layout: {

            row:
                rowId ||
                createRow(),

            columns: 12

        }

    };


    /*
     * Select
     */
    if (
        type === "select" ||
        type === "radio" ||
        type === "checkboxgroup"
    ) {

        field.values = [

            {
                label: "Option 1",
                value: "option1"
            },

            {
                label: "Option 2",
                value: "option2"
            }

        ];

    }


    /*
     * Checkbox
     */
    if (type === "checkbox") {

        field.defaultValue = false;

    }


    /*
     * Text
     */
    if (type === "text") {

        field.text =
            "Text content";

    }


    return field;

}


/*
 * Default labels
 */
export function getDefaultLabel(type) {

    const labels = {

        textfield:
            "Text Field",

        textarea:
            "Text Area",

        number:
            "Number",

        datetime:
            "Date Time",

        checkbox:
            "Checkbox",

        select:
            "Select",

        radio:
            "Radio",

        checkboxgroup:
            "Checkbox Group",

        text:
            "Text",

        html:
            "HTML"

    };


    return (
        labels[type] ||
        "Field"
    );

}