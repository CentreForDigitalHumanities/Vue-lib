export type BSButtonVariant = "primary" | "secondary" | "link" | "info" | "success" | "warning" | "danger" | "light" | "dark" | "blue" | "cream" | "dark-blue" | "indigo" | "purple" | "pink" | "red" | "brown" | "orange" | "yellow" | "green" | "teal" | "cyan" | "white" | "gray" | "gray-dark";
export type BSButtonSize = "small" | "normal" | "large";
interface Props {
    id?: string;
    href?: string;
    name?: string;
    variant?: BSButtonVariant;
    size?: BSButtonSize;
    outlined?: boolean;
    active?: boolean;
    disabled?: boolean;
    loading?: boolean;
    input?: "submit" | "reset" | "button";
    newTab?: boolean;
    cssClasses?: string;
}
declare const __VLS_template: () => {
    __VLS_Slots: {
        default?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<Props> & Readonly<{}>, {
    variant: BSButtonVariant;
    size: BSButtonSize;
    outlined: boolean;
    active: boolean;
    disabled: boolean;
    loading: boolean;
    input: "submit" | "reset" | "button";
    newTab: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=BSButton.vue.d.ts.map