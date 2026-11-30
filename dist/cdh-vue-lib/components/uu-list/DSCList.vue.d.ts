import type { DSCListConfig, Data } from "./types";
declare const __VLS_export: <T extends Data<string> | Data<number>>(__VLS_props: NonNullable<Awaited<typeof __VLS_setup>>["props"], __VLS_ctx?: __VLS_PrettifyLocal<Pick<NonNullable<Awaited<typeof __VLS_setup>>, "attrs" | "emit" | "slots">>, __VLS_exposed?: NonNullable<Awaited<typeof __VLS_setup>>["expose"], __VLS_setup?: Promise<{
    props: import("vue").PublicProps & __VLS_PrettifyLocal<{
        config: DSCListConfig;
    }> & (typeof globalThis extends {
        __VLS_PROPS_FALLBACK: infer P;
    } ? P : {});
    expose: (exposed: {}) => void;
    attrs: any;
    slots: {
        data(props: {
            data: T[] | undefined;
            isLoading: boolean;
        }): unknown;
        "filters-top"(props: {
            data: T[] | undefined;
            isLoading: boolean;
        }): unknown;
        "filters-bottom"(props: {
            data: T[] | undefined;
            isLoading: boolean;
        }): unknown;
    };
    emit: {};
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
//# sourceMappingURL=DSCList.vue.d.ts.map