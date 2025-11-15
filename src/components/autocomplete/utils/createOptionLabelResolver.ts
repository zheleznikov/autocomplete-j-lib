import { BaseItem } from "../../../types/types";

export const createOptionLabelResolver = <T extends BaseItem>(
    getOptionLabel?: (item: T) => string
) => {
    if (getOptionLabel) {
        return getOptionLabel;
    }

    return (item: T) => item.label ?? "";
};
