import React, { ForwardedRef, forwardRef, useMemo } from 'react';
import { useAutocompleteJ } from '../../core/useAutocompleteJ';
import type { AutocompleteJProps, BaseItem } from '../../types/types';
import { Option } from "../option/Option";
import { ClearIcon as DefaultClearIcon } from "../icons/ClearIcon";
import { ChevronUpIcon as DefaultChevronUpIcon } from "../icons/ChevronUpIcon";
import { ChevronDownIcon as DefaultChevronDownIcon } from "../icons/ChevronDownIcon";
import "../../styles/index.css";
import { renderIcon } from "./utils/renderIcon";
import { buildStyles } from "./utils/buildStyles";
import { createOptionLabelResolver } from "./utils/createOptionLabelResolver";
import { useClickOutside } from "../../core/useClickOutside";


const AutocompleteJInner = <T extends BaseItem>({
        selectedItems,
        items,
        onToggleItem,
        placeholder,
        classes,
        icons,
        filterFn,
        getOptionLabel
    }: AutocompleteJProps<T>,
    ref: ForwardedRef<HTMLInputElement>) => {

    const resolveOptionLabel = useMemo(() => createOptionLabelResolver<T>(getOptionLabel), [getOptionLabel]);

    const {
        searchTerm,
        isDropdownOpen,
        listToShow,
        isItemChecked,
        handler,
        setDropdownOpen
    } = useAutocompleteJ<T>({
        selectedItems,
        items,
        filterFn,
        getOptionLabel: resolveOptionLabel,
    });

    const {containerRef} = useClickOutside(() => setDropdownOpen(false));


    const classNames = buildStyles({ classes, isDropdownOpen });
    const ClearIcon = useMemo(
        () => renderIcon(icons?.ClearIcon, DefaultClearIcon, {size: 24}),
        [icons?.ClearIcon]
    );
    const ChevronIcon = useMemo(
        () => isDropdownOpen
            ? renderIcon(icons?.ChevronUpIcon, DefaultChevronUpIcon, {size: 24})
            : renderIcon(icons?.ChevronDownIcon, DefaultChevronDownIcon, {size: 24}),
        [icons?.ChevronUpIcon, icons?.ChevronDownIcon, isDropdownOpen]
    );


    return (
        <section
            className={classNames.autocomplete}
            ref={containerRef}
        >

            <form
                className={classNames.form}
                onSubmit={handler.onFormSubmit}
            >
                <input
                    ref={ref}
                    className={classNames.input}
                    value={searchTerm}
                    placeholder={placeholder}
                    onFocus={handler.onInputSearchFocus}
                    onChange={handler.onInputSearchChange}
                    onBlur={handler.onInputSearchBlur}
                />
            </form>

            {searchTerm && (
                <button
                    className={classNames.clearIcon}
                    type="button"
                    onMouseDown={handler.onClearSearchButtonMouseDown}
                    onClick={handler.onClearSearchButtonClick}
                >
                    {ClearIcon}
                </button>
            )}

            <button
                type="button"
                onClick={handler.onDropdownToggleClick}
                className={classNames.toggleListIcon}
            >
                {ChevronIcon}
            </button>

            {isDropdownOpen && (
                <ul className={classNames.dropdown}>
                    {listToShow.map((item) => (
                        <Option
                            key={item.id}
                            item={item}
                            label={resolveOptionLabel(item)}
                            onMouseDown={handler.onListElementMouseDown}
                            onClick={onToggleItem}
                            isChecked={isItemChecked(item)}
                            classes={classes}
                        />
                    ))}
                </ul>
            )}
        </section>
    );
}

type AutocompleteJComponent = <T extends BaseItem>(
    props: AutocompleteJProps<T> & React.RefAttributes<HTMLInputElement>
) => React.ReactElement | null;

export const AutocompleteJ = forwardRef(AutocompleteJInner) as AutocompleteJComponent;


