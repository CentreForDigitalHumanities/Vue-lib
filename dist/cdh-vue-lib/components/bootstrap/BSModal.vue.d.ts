interface Props {
    id?: string | null;
    active: boolean;
    hasBackground?: boolean;
    backgroundClickCloses?: boolean;
    showCloseButton?: boolean;
    size?: "small" | "default" | "large" | "extra-large";
    headerColor?: string | undefined | null;
    headerBold?: boolean;
    centered?: boolean;
}
declare const __VLS_template: () => {
    __VLS_Slots: {
        title?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    } & {
        footer?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    hidden: () => any;
    shown: () => any;
}, string, import("vue").PublicProps, Readonly<Props> & Readonly<{
    onHidden?: (() => any) | undefined;
    onShown?: (() => any) | undefined;
}>, {
    id: string | null;
    size: "small" | "large" | "default" | "extra-large";
    hasBackground: boolean;
    backgroundClickCloses: boolean;
    showCloseButton: boolean;
    headerColor: string | null;
    headerBold: boolean;
    centered: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=BSModal.vue.d.ts.map