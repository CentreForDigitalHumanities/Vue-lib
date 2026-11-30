interface Props {
    id?: string | null;
    placement?: "left" | "right";
    mobilePlacement?: "top" | "bottom";
    stickySidebar?: boolean;
    mobileStickySidebar?: boolean;
}
declare const __VLS_template: () => {
    __VLS_Slots: {
        'sidebar-button'?: (props: {}) => any;
    } & {
        sidebar?: (props: {}) => any;
    } & {
        default?: (props: {}) => any;
    };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: import("vue").DefineComponent<Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {}, string, import("vue").PublicProps, Readonly<Props> & Readonly<{}>, {
    id: string | null;
    placement: "right" | "left";
    mobilePlacement: "top" | "bottom";
    stickySidebar: boolean;
    mobileStickySidebar: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_WithSlots<T, S> = T & {
    new (): {
        $slots: S;
    };
};
//# sourceMappingURL=BSSidebar.vue.d.ts.map