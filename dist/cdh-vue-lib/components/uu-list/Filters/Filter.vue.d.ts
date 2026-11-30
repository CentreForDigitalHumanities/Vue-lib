import type { FilterDefinition, FilterValue } from "../types";
interface Props {
    filter: FilterDefinition;
    value?: FilterValue;
}
declare const __VLS_export: import("vue").DefineComponent<Props, {}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {} & {
    "update:value": (value: FilterValue) => any;
}, string, import("vue").PublicProps, Readonly<Props> & Readonly<{
    "onUpdate:value"?: ((value: FilterValue) => any) | undefined;
}>, {}, {}, {}, {}, string, import("vue").ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
//# sourceMappingURL=Filter.vue.d.ts.map