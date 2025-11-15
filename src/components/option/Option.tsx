import { AutocompleteJClasses, BaseItem } from "../../types/types";
import React from "react";
import "../../styles/index.css";

interface Props<T extends BaseItem> {
    item: T;
    isChecked: boolean;
    onClick: (item: T) => void;
    onMouseDown: React.MouseEventHandler<HTMLLIElement>;
    classes?: AutocompleteJClasses;
    label: string;
}

const OptionInner =  <T extends BaseItem>({
    item,
    isChecked,
    onClick,
    onMouseDown,
    classes,
    label
}: Props<T>) => {


    const classNames = {
        option: "j-dropdown-option" +
            (isChecked ? " j-dropdown-option-checked" : "") +
            (classes?.option ? " " + classes.option : "") +
            (isChecked && classes?.optionChecked ? " " + classes.optionChecked : ""),
        checkBox: `j-option-checkbox ${classes?.optionCheckbox ?? ""}`
    };

    const handleClick = () => onClick(item);

    return (
        <li key={item.id}
            onMouseDown={onMouseDown}
            onClick={handleClick} className={classNames.option}>
            <input
                type="checkbox"
                checked={isChecked}
                readOnly
                className={classNames.checkBox}
            />
            <span>{label}</span>
        </li>
    );
};

export const Option = React.memo(OptionInner) as typeof OptionInner;
