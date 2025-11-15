import { IconJCommonProps, IconJSlot } from "../../../types/types";
import React from "react";

export const renderIcon = (
    Icon: IconJSlot | undefined,
    defaultIcon: React.ElementType<any>,
    props: IconJCommonProps
) => {
    if (!Icon) {
        const Fallback = defaultIcon;
        return <Fallback {...props} />;
    }

    if (React.isValidElement(Icon)) return Icon;

    const safeProps: IconJCommonProps =
        typeof Icon === "function" ? props : {};

    const Cmp = Icon as React.ElementType<any>;
    return <Cmp {...safeProps} />;
}
