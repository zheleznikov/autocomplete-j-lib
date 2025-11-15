import React, { ChangeEvent, FormEvent, useCallback, useMemo, useRef, useState } from "react";
import { BaseItem, FilterFn } from "../types/types";

interface UseAutocompleteJOptions<T extends BaseItem> {
    selectedItems: T[];
    items: T[];
    getOptionLabel: (item: T) => string;
    filterFn?: FilterFn<T>;
}

export const useAutocompleteJ = <T extends BaseItem>({
    selectedItems,
    items,
    filterFn,
    getOptionLabel
}: UseAutocompleteJOptions<T>) => {

const [searchTerm, setSearchTerm] = useState("");
    const [isDropdownOpen, setDropdownOpen] = useState(false);

    const selectedIds = useMemo(() => selectedItems.map((i) => i.id), [selectedItems]);

    const [listToShow, setListToShow] = useState<T[]>(items);

    const isItemChecked = useCallback(
        (item: T) => selectedIds.includes(item.id),
        [selectedIds]
    );

    const sortOnOpenRef = useRef(false);

    const getSortedList = useCallback(() => {
        const normalizedSearch = searchTerm.trim().toLowerCase();

        const filtered = filterFn
            ? items.filter((item) => filterFn(item, normalizedSearch))
            : items.filter((item) =>
                getOptionLabel(item)
                    .toLowerCase()
                    .includes(normalizedSearch)
            );

        if (normalizedSearch === "" && sortOnOpenRef.current) {
            return [...filtered].sort((a, b) => {
                const aSelected = selectedIds.includes(a.id) ? -1 : 1;
                const bSelected = selectedIds.includes(b.id) ? -1 : 1;
                return aSelected - bSelected;
            });
        }

        return filtered;
    }, [searchTerm, items, selectedIds]);


    const handler = {
        onInputSearchChange: (e: ChangeEvent<HTMLInputElement>) => {
            setSearchTerm(e.currentTarget.value);
            setDropdownOpen(true);
            setListToShow(getSortedList());
        },

        onInputSearchBlur: () => {
            setDropdownOpen(false);
            setSearchTerm("");
        },

        onInputSearchFocus: () => {
            sortOnOpenRef.current = true;
            setDropdownOpen(true);
            setListToShow(getSortedList());
        },

        onClearSearchButtonClick: () => {
            setSearchTerm("");
            setDropdownOpen(true);
        },

        onDropdownToggleClick: () => {
            const willOpen = !isDropdownOpen;
            setDropdownOpen(willOpen);

            // if (willOpen and checkedFirst)
            if (willOpen) {
                sortOnOpenRef.current = true;
                setListToShow(getSortedList());
            }
        },
        onFormSubmit: (e: FormEvent<HTMLFormElement>) => e.preventDefault(),
        onClearSearchButtonMouseDown: (e: React.MouseEvent<HTMLButtonElement>) =>e.preventDefault(),
        onListElementMouseDown: (e: React.MouseEvent<HTMLLIElement>) => e.preventDefault(),
    };

    return {
        searchTerm,
        isDropdownOpen,
        setSearchTerm,
        setDropdownOpen,
        listToShow,
        isItemChecked,
        handler
    };
};
