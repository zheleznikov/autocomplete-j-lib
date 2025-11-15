import { AutocompleteJClasses } from "../../../types/types";

export const buildStyles = (params: {
    classes?: AutocompleteJClasses;
    isDropdownOpen: boolean;
}) => {

    const { classes, isDropdownOpen } = params;

    return {
        autocomplete: `autocomplete-j ${classes?.root ?? ""}`,
        form: classes?.form,
        input: `j-input ${
            isDropdownOpen ? "j-input--open" : "j-input--closed"
        } ${classes?.input ?? ""}`,
        clearIcon: `j-clear-icon ${classes?.clearButton ?? ""}`,
        toggleListIcon: `j-chevron-icon ${classes?.chevronButton ?? ""}`,
        dropdown: `j-dropdown ${classes?.dropdown ?? ""}`,
    };
};
