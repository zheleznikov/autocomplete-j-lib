import React from "react";

export type Id = string | number;

export interface BaseItem {
    id: Id;
    label?: string;
    [key: string]: unknown;
}

export type FilterFn<T extends BaseItem> = (item: T, query: string) => boolean;

export interface AutocompleteJProps<T extends BaseItem> {
    items: T[];
    selectedItems: T[];
    onToggleItem: (item: T) => void;
    placeholder?: string
    filterFn?: FilterFn<T>;
    classes?: AutocompleteJClasses;
    icons?: AutocompleteJIcons,
    getOptionLabel?: (item: T) => string;
}

export type AutocompleteJClasses = Partial<{
    root: string;
    form: string;
    input: string;
    clearButton: string;
    chevronButton: string;
    dropdown: string;
    option: string;
    optionChecked: string;
    optionCheckbox: string;
    optionLabel: string;
    emptyState: string;
}>;

export type IconJCommonProps = {
    size?: number;
    color?: string;
    className?: string;
};

export type IconJSlot = React.ElementType | React.ReactElement;

export interface AutocompleteJIcons {
    ClearIcon?: IconJSlot;
    ChevronUpIcon?: IconJSlot;
    ChevronDownIcon?: IconJSlot;
}