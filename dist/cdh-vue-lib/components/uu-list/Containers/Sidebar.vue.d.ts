import type { ContainerEmits, ContainerProps, Data, FilterValues } from "../types";
declare const __VLS_export: <T extends Data<string> | Data<number>>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<ContainerProps<T> & {
        "onUpdate:current-page"?: ((value: number) => any) | undefined;
        "onUpdate:search"?: ((value: string) => any) | undefined;
        "onUpdate:current-sort"?: ((value: string) => any) | undefined;
        "onUpdate:page-size"?: ((value: number) => any) | undefined;
        "onUpdate:filter-values"?: ((value: FilterValues) => any) | undefined;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        'filters-top'?: (props: {
            data: T[] | undefined;
            isLoading: boolean;
        }) => any;
    } & {
        'filters-bottom'?: (props: {
            data: T[] | undefined;
            isLoading: boolean;
        }) => any;
    } & {
        data?: (props: {
            data: T[] | undefined;
            isLoading: boolean;
        }) => any;
    };
    emit: ContainerEmits;
}>) => import("vue").VNode & {
    __ctx?: NonNullable<Awaited<typeof __VLS_setup>>;
};
declare const _default: typeof __VLS_export;
export default _default;
type __VLS_PrettifyLocal<T> = (T extends any ? {
    [K in keyof T]: T[K];
} : {
    [K in keyof T as K]: T[K];
}) & {};
//# sourceMappingURL=Sidebar.vue.d.ts.map