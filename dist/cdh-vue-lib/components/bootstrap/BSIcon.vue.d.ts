interface Props {
    inline?: boolean;
    border?: boolean;
    fixedWidth?: boolean;
    icon: object | Array<string> | string;
    listItem?: boolean;
    pulse?: boolean;
    swapOpacity?: boolean;
    spin?: boolean;
    symbol?: boolean | string;
    inverse?: boolean;
    flip?: "horizontal" | "vertical" | "both";
    mask?: object | Array<string> | string;
    pull?: "right" | "left";
    rotation?: 90 | 180 | 270 | "90" | "180" | "270";
    size?: "lg" | "xs" | "sm" | "1x" | "2x" | "3x" | "4x" | "5x" | "6x" | "7x" | "8x" | "9x" | "10x";
    title?: string;
    transform?: object | string;
}
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<Props> & Readonly<{}>, {
    symbol: string | boolean;
    inline: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=BSIcon.vue.d.ts.map