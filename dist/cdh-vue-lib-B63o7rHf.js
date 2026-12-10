/*!
* Copyright 2022, 2023 Utrecht University
*
* Licensed under the EUPL, Version 1.2 only
* You may not use this work except in compliance with the
Licence.
* A copy of the Licence is provided in the 'LICENCE' file in this project.
* You may also obtain a copy of the Licence at:
*
* https://joinup.ec.europa.eu/collection/eupl/eupl-text-eupl-12
*
* Unless required by applicable law or agreed to in
writing, software distributed under the Licence is
distributed on an "AS IS" basis,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
express or implied.
* See the Licence for the specific language governing
permissions and limitations under the Licence.
*/
import { r as O } from "./composables-8caSj8na.js";
import { Fragment as z, Teleport as de, computed as b, createBlock as _, createCommentVNode as p, createElementBlock as o, createElementVNode as m, createStaticVNode as ce, createTextVNode as Z, createVNode as B, defineComponent as f, normalizeClass as $, onMounted as Q, onUnmounted as me, openBlock as l, ref as D, renderList as V, renderSlot as g, resolveDynamicComponent as W, toDisplayString as S, unref as h, watch as J, withCtx as U } from "vue";
import { v4 as ve } from "uuid";
import { FontAwesomeIcon as T } from "@fortawesome/vue-fontawesome";
import { Modal as fe } from "bootstrap";
import { useI18n as I } from "vue-i18n";
var j = Object.defineProperty, pe = (e, t) => {
  let a = Object.setPrototypeOf({}, null);
  for (var s in e)
    j(a, s, {
      get: e[s],
      enumerable: !0
    });
  return t & 1 || j(a, Symbol.toStringTag, { value: "Module" }), t & 2 ? a : Object.preventExtensions(a);
}, ge = [
  "id",
  "href",
  "target"
], he = { class: "btn-text" }, ye = [
  "id",
  "type",
  "name",
  "disabled"
], be = { class: "btn-text" }, _e = /* @__PURE__ */ f({
  __name: "BSButton",
  props: {
    id: {},
    href: {},
    name: {},
    variant: { default: "dark" },
    size: { default: "normal" },
    outlined: {
      type: Boolean,
      default: !1
    },
    active: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    loading: {
      type: Boolean,
      default: !1
    },
    input: { default: "button" },
    newTab: {
      type: Boolean,
      default: !1
    },
    cssClasses: {}
  },
  setup(e) {
    const t = e, a = b(() => {
      const s = ["btn"];
      return t.size === "large" ? s.push("btn-lg") : t.size === "small" && s.push("btn-sm"), t.outlined ? s.push(`btn-outline-${t.variant}`) : s.push(`btn-${t.variant}`), t.loading && s.push("btn-loading"), t.active && s.push("active"), t.disabled && s.push("cursor-not-allowed"), t.cssClasses && s.push(t.cssClasses), s.join(" ");
    });
    return (s, i) => e.href ? (l(), o("a", {
      key: 0,
      id: e.id,
      href: e.href,
      class: $(a.value),
      target: e.newTab ? "_blank" : "_self"
    }, [m("span", he, [g(s.$slots, "default")])], 10, ge)) : (l(), o("button", {
      key: 1,
      id: e.id,
      type: e.input,
      class: $(a.value),
      name: e.name,
      disabled: e.disabled
    }, [m("span", be, [g(s.$slots, "default")])], 10, ye));
  }
}), R = _e, Se = { class: "card" }, ke = { class: "d-flex" }, $e = {
  key: 0,
  class: "me-auto"
}, we = {
  key: 2,
  class: "card-image-top"
}, Be = { class: "card-body" }, Ce = {
  key: 3,
  class: "card-footer"
}, De = /* @__PURE__ */ f({
  __name: "BSCard",
  props: { headerClasses: {} },
  emits: ["header-icon-clicked"],
  setup(e, { emit: t }) {
    const a = e, s = b(() => a.headerClasses ? `card-header fw-bold ${a.headerClasses}` : "card-header fw-bold");
    return (i, u) => (l(), o("div", Se, [
      i.$slots.header ? (l(), o("div", {
        key: 0,
        class: $(s.value)
      }, [g(i.$slots, "header", {}, void 0, !0)], 2)) : i.$slots.title || i.$slots.header_icon ? (l(), o("div", {
        key: 1,
        class: $(s.value)
      }, [m("div", ke, [i.$slots.title ? (l(), o("div", $e, [g(i.$slots, "title", {}, void 0, !0)])) : p("", !0), i.$slots.header_icon ? (l(), o("div", {
        key: 1,
        class: "ms-auto card-header-icon",
        onClick: u[0] || (u[0] = (r) => i.$emit("header-icon-clicked"))
      }, [g(i.$slots, "header_icon", {}, void 0, !0)])) : p("", !0)])], 2)) : p("", !0),
      i.$slots.image ? (l(), o("div", we, [g(i.$slots, "image", {}, void 0, !0)])) : p("", !0),
      m("div", Be, [g(i.$slots, "default", {}, void 0, !0)]),
      i.$slots.footer ? (l(), o("div", Ce, [g(i.$slots, "footer", {}, void 0, !0)])) : p("", !0)
    ]));
  }
}), ze = (e, t) => {
  const a = e.__vccOpts || e;
  for (const [s, i] of t) a[s] = i;
  return a;
}, Da = /* @__PURE__ */ ze(De, [["__scopeId", "data-v-533879f9"]]);
function M() {
  return "id_" + ve().toString().replace(/-/g, "");
}
var Ve = { class: "dropdown" }, Ue = ["aria-labelledby"], xe = /* @__PURE__ */ f({
  __name: "BSDropdown",
  props: {
    id: { default: null },
    variant: { default: "primary" }
  },
  setup(e) {
    const t = e, a = b(() => t.id ?? M());
    return (s, i) => (l(), o("div", Ve, [B(h(R), {
      id: a.value,
      variant: e.variant,
      class: "dropdown-toggle",
      "data-bs-toggle": "dropdown",
      "aria-expanded": "false"
    }, {
      default: U(() => [g(s.$slots, "button")]),
      _: 3
    }, 8, ["id", "variant"]), m("ul", {
      class: "dropdown-menu",
      "aria-labelledby": a.value
    }, [g(s.$slots, "default")], 8, Ue)]));
  }
}), za = xe, Le = { class: "dropdown dropdown-select is-hoverable" }, Pe = { class: "me-2" }, Oe = ["id"], Ee = { class: "dropdown-content ps-4" }, Ie = /* @__PURE__ */ f({
  __name: "BSDropdownMultiSelect",
  props: {
    label: {},
    options: {},
    modelValue: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const a = D(M());
    return (s, i) => (l(), o("div", Le, [B(R, {
      class: "dropdown-toggle",
      "aria-haspopup": "true",
      "data-bs-toggle": "dropdown",
      "aria-expanded": "false"
    }, {
      default: U(() => [m("span", Pe, S(e.label), 1)]),
      _: 1
    }), m("div", {
      id: a.value,
      class: "dropdown-menu",
      role: "menu"
    }, [m("div", Ee, [B(h(K), {
      options: e.options,
      "model-value": e.modelValue,
      "container-classes": "dropdown-item",
      "onUpdate:modelValue": i[0] || (i[0] = (u) => s.$emit("update:modelValue", u))
    }, null, 8, ["options", "model-value"])])], 8, Oe)]));
  }
}), Va = Ie, Me = { key: 0 }, Ne = { class: "icon me-1" }, Re = /* @__PURE__ */ f({
  __name: "BSIcon",
  props: {
    inline: {
      type: Boolean,
      default: !1
    },
    border: { type: Boolean },
    fixedWidth: { type: Boolean },
    icon: {},
    listItem: { type: Boolean },
    pulse: { type: Boolean },
    swapOpacity: { type: Boolean },
    spin: { type: Boolean },
    symbol: {
      type: [Boolean, String],
      default: !1
    },
    inverse: { type: Boolean },
    flip: {},
    mask: {},
    pull: {},
    rotation: {},
    size: {},
    title: {},
    transform: {}
  },
  setup(e) {
    const t = e, a = b(() => t.inline ? "span" : "div");
    return (s, i) => (l(), _(W(a.value), null, {
      default: U(() => [s.$slots.default ? (l(), o("span", Me, [m("span", Ne, [B(h(T), {
        border: e.border,
        "fixed-width": e.fixedWidth,
        flip: e.flip,
        icon: e.icon,
        mask: e.mask,
        "list-item": e.listItem,
        pull: e.pull,
        pulse: e.pulse,
        rotation: e.rotation,
        "swap-opacity": e.swapOpacity,
        size: e.size,
        spin: e.spin,
        transform: e.transform,
        symbol: e.symbol,
        title: e.title,
        inverse: e.inverse
      }, null, 8, [
        "border",
        "fixed-width",
        "flip",
        "icon",
        "mask",
        "list-item",
        "pull",
        "pulse",
        "rotation",
        "swap-opacity",
        "size",
        "spin",
        "transform",
        "symbol",
        "title",
        "inverse"
      ])]), m("span", null, [g(s.$slots, "default")])])) : (l(), _(h(T), {
        key: 1,
        border: e.border,
        "fixed-width": e.fixedWidth,
        flip: e.flip,
        icon: e.icon,
        mask: e.mask,
        "list-item": e.listItem,
        pull: e.pull,
        pulse: e.pulse,
        rotation: e.rotation,
        "swap-opacity": e.swapOpacity,
        size: e.size,
        spin: e.spin,
        transform: e.transform,
        symbol: e.symbol,
        title: e.title,
        inverse: e.inverse
      }, null, 8, [
        "border",
        "fixed-width",
        "flip",
        "icon",
        "mask",
        "list-item",
        "pull",
        "pulse",
        "rotation",
        "swap-opacity",
        "size",
        "spin",
        "transform",
        "symbol",
        "title",
        "inverse"
      ]))]),
      _: 3
    }));
  }
}), Ua = Re, Te = { class: "modal-content" }, je = {
  key: 0,
  class: "modal-title mw-100"
}, Fe = {
  key: 1,
  type: "button",
  class: "btn-close",
  "data-bs-dismiss": "modal",
  "aria-label": "Close"
}, qe = { class: "modal-body" }, Ae = {
  key: 1,
  class: "modal-footer justify-content-start"
}, Ge = /* @__PURE__ */ f({
  __name: "BSModal",
  props: {
    id: { default: null },
    active: { type: Boolean },
    hasBackground: {
      type: Boolean,
      default: !0
    },
    backgroundClickCloses: {
      type: Boolean,
      default: !0
    },
    showCloseButton: {
      type: Boolean,
      default: !0
    },
    size: { default: "default" },
    headerColor: { default: "primary" },
    headerBold: {
      type: Boolean,
      default: !0
    },
    centered: {
      type: Boolean,
      default: !1
    }
  },
  emits: ["shown", "hidden"],
  setup(e, { emit: t }) {
    const a = e, s = t, i = b(() => {
      const c = [];
      switch (a.centered && c.push("modal-dialog-centered"), a.size) {
        case "small":
          c.push("modal-sm modal-fullscreen-sm-down");
          break;
        case "large":
          c.push("modal-lg modal-fullscreen-lg-down");
          break;
        case "extra-large":
          c.push("modal-xl modal-fullscreen-xl-down");
          break;
        default:
          c.push("modal-fullscreen-md-down");
      }
      return c.join(" ");
    }), u = b(() => {
      const c = [];
      return a.headerColor && c.push(`text-bg-${a.headerColor}`), a.headerBold && c.push("fw-bold"), c.join(" ");
    });
    let r;
    const n = D(null);
    function d(c) {
      c ? r?.value?.show() : r?.value?.hide();
    }
    return Q(() => {
      if (!n.value) return;
      let c = a.hasBackground;
      c && !a.backgroundClickCloses && (c = "static"), r = D(new fe(n.value, { backdrop: c })), n.value.addEventListener("hidden.bs.modal", () => s("hidden")), n.value.addEventListener("shown.bs.modal", () => s("shown")), d(a.active);
    }), me(() => {
      r?.value?.dispose();
    }), J(() => a.active, (c) => {
      d(c);
    }), (c, k) => (l(), _(de, { to: "body" }, [m("div", {
      ref_key: "modalElement",
      ref: n,
      class: "modal fade",
      tabindex: "-1"
    }, [m("div", { class: $(["modal-dialog modal-dialog-scrollable", i.value]) }, [m("div", Te, [
      c.$slots.title || e.showCloseButton ? (l(), o("div", {
        key: 0,
        class: $(["modal-header", u.value])
      }, [c.$slots.title ? (l(), o("p", je, [g(c.$slots, "title")])) : p("", !0), e.showCloseButton ? (l(), o("button", Fe)) : p("", !0)], 2)) : p("", !0),
      m("div", qe, [g(c.$slots, "default")]),
      c.$slots.footer ? (l(), o("div", Ae, [g(c.$slots, "footer")])) : p("", !0)
    ])], 2)], 512)]));
  }
}), xa = Ge, He = ["value"], Ze = {
  key: 0,
  disabled: "",
  value: ""
}, Qe = ["value"], N = "___NULL_VALUE___", We = /* @__PURE__ */ f({
  __name: "BSSelect",
  props: {
    options: {},
    modelValue: {},
    containerClasses: { default: "" },
    placeholder: { default: void 0 }
  },
  emits: ["update:model-value"],
  setup(e, { emit: t }) {
    const a = e, s = t, i = b(() => a.modelValue === null ? N : a.modelValue), u = b(() => a.options.map((n) => {
      const [d, c] = n;
      return [d === null ? N : d, c];
    }));
    function r(n) {
      const d = a.options.find((c) => n === N ? c[0] === null : String(c[0]) === n);
      d && s("update:model-value", d[0]);
    }
    return (n, d) => (l(), o("div", null, [m("select", {
      class: $(["form-select", e.containerClasses]),
      value: i.value,
      onChange: d[0] || (d[0] = (c) => r(h(O)(c)))
    }, [e.placeholder ? (l(), o("option", Ze, S(e.placeholder), 1)) : p("", !0), (l(!0), o(z, null, V(u.value, ([c, k]) => (l(), o("option", {
      key: c,
      value: c
    }, S(k), 9, Qe))), 128))], 42, He)]));
  }
}), Je = We, Ke = [
  "id",
  "value",
  "checked",
  "onClick"
], Xe = ["for"], Ye = /* @__PURE__ */ f({
  __name: "BSMultiSelect",
  props: {
    options: {},
    modelValue: {},
    containerClasses: { default: "" },
    uniqueId: { default: () => M() }
  },
  emits: ["update:model-value"],
  setup(e, { emit: t }) {
    const a = e, s = t;
    function i(u) {
      const r = a.modelValue.includes(u), n = [...a.modelValue], d = n.indexOf(u);
      r ? d > -1 && n.splice(d, 1) : n.push(u), s("update:model-value", n);
    }
    return (u, r) => (l(), o("div", null, [(l(!0), o(z, null, V(e.options, ([n, d]) => (l(), o("div", {
      key: n,
      class: $(["form-check", e.containerClasses])
    }, [m("input", {
      id: `${e.uniqueId}-${n}`,
      type: "checkbox",
      class: "form-check-input",
      value: n,
      checked: a.modelValue.includes(n),
      onClick: (c) => i(n)
    }, null, 8, Ke), m("label", {
      class: "form-check-label",
      for: `${e.uniqueId}-${n}`
    }, S(d), 9, Xe)], 2))), 128))]));
  }
}), K = Ye, et = {
  class: "pagination justify-content-center",
  role: "navigation",
  "aria-label": "pagination"
}, tt = ["onClick"], at = {
  key: 1,
  class: "page-link"
}, X = /* @__PURE__ */ f({
  __name: "BSPagination",
  props: {
    maxPages: {},
    currentpage: {},
    showButtons: {
      type: Boolean,
      default: !0
    },
    numOptions: { default: 2 }
  },
  emits: ["change-page"],
  setup(e, { emit: t }) {
    const a = e;
    function s(d, c, k) {
      return Math.min(Math.max(d, c), k);
    }
    const i = b(() => {
      const d = a.numOptions, c = a.currentpage - d, k = a.currentpage + d, P = Array.from({ length: a.maxPages }, (C, L) => L + 1).filter((C) => C === 1 || C === a.maxPages || C >= c && C <= k), x = [];
      return P.forEach((C, L) => {
        if (L === 0) {
          x.push(C);
          return;
        }
        C - P[L - 1] > 1 && x.push("ellipsis"), x.push(C);
      }), x;
    }), u = t;
    function r(d) {
      d !== "ellipsis" && (d = s(d, 1, a.maxPages), u("change-page", d));
    }
    const { t: n } = I();
    return (d, c) => (l(), o("ul", et, [
      m("li", { class: $(["page-item page-button", e.currentpage === 1 ? "disabled" : ""]) }, [e.showButtons ? (l(), o("a", {
        key: 0,
        class: "page-link",
        onClick: c[0] || (c[0] = (k) => r(e.currentpage - 1))
      }, S(h(n)("previous")), 1)) : p("", !0)], 2),
      (l(!0), o(z, null, V(i.value, (k) => (l(), o("li", {
        key: k,
        class: $(["page-item", (k === "ellipsis" ? "disabled page-ellipsis " : "") + (k === e.currentpage ? "active" : "")])
      }, [k !== -42 ? (l(), o("a", {
        key: 0,
        class: "page-link",
        onClick: (P) => r(k)
      }, S(k), 9, tt)) : (l(), o("span", at, "…"))], 2))), 128)),
      m("li", { class: $(["page-item page-button", e.currentpage >= e.maxPages ? "disabled" : ""]) }, [e.showButtons ? (l(), o("a", {
        key: 0,
        class: "page-link",
        onClick: c[1] || (c[1] = (k) => r(e.currentpage + 1))
      }, S(h(n)("next")), 1)) : p("", !0)], 2)
    ]));
  }
});
function F(e) {
  const t = e;
  t.__i18n = t.__i18n || [], t.__i18n.push({
    locale: "",
    resource: {
      en: {
        next: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Next"
          }
        },
        previous: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Previous"
          }
        }
      },
      nl: {
        next: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Volgende"
          }
        },
        previous: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Vorige"
          }
        }
      }
    }
  });
}
typeof F == "function" && F(X);
var Y = X, lt = [
  "id",
  "value",
  "checked",
  "onClick"
], nt = ["for"], st = /* @__PURE__ */ f({
  __name: "BSRadioSelect",
  props: {
    options: {},
    modelValue: {},
    containerClasses: { default: "" }
  },
  emits: ["update:model-value"],
  setup(e, { emit: t }) {
    const a = t;
    return (s, i) => (l(), o("div", null, [(l(!0), o(z, null, V(e.options, ([u, r]) => (l(), o("div", {
      key: u,
      class: $(["form-check", e.containerClasses])
    }, [m("input", {
      id: "id_" + u,
      type: "radio",
      class: "form-check-input",
      value: u,
      checked: e.modelValue == u,
      onClick: (n) => a("update:model-value", u)
    }, null, 8, lt), m("label", {
      class: "form-check-label",
      for: "id_" + u
    }, S(r), 9, nt)], 2))), 128))]));
  }
}), ut = st, it = { class: "uu-sidebar" }, ot = ["data-bs-target"], rt = ["id"], dt = { class: "uu-sidebar-content" }, ct = /* @__PURE__ */ f({
  __name: "BSSidebar",
  props: {
    id: { default: null },
    placement: { default: "left" },
    mobilePlacement: { default: "top" },
    stickySidebar: {
      type: Boolean,
      default: !1
    },
    mobileStickySidebar: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const t = e, a = M(), s = b(() => t.id ?? a), i = b(() => {
      const u = [];
      return t.placement === "right" && u.push("uu-sidebar-right"), t.mobilePlacement === "bottom" && u.push("uu-sidebar-mobile-bottom"), t.stickySidebar && u.push("uu-sidebar-sticky"), t.mobileStickySidebar && u.push("uu-sidebar-mobile-sticky"), u.join(" ");
    });
    return (u, r) => (l(), o("div", { class: $(["uu-sidebar-container", i.value]) }, [m("aside", it, [m("button", {
      class: "uu-sidebar-toggle",
      type: "button",
      "data-bs-toggle": "collapse",
      "data-bs-target": "#" + s.value,
      "aria-expanded": "false"
    }, [g(u.$slots, "sidebar-button")], 8, ot), m("div", {
      id: s.value,
      class: "uu-sidebar-collapse collapse"
    }, [g(u.$slots, "sidebar")], 8, rt)]), m("section", dt, [g(u.$slots, "default")])], 2));
  }
}), mt = ct, vt = { class: "uu-list-filter" }, ft = { class: "uu-list-filter-label" }, pt = {
  key: 3,
  class: "uu-list-filter-field"
}, gt = ["value"], ht = /* @__PURE__ */ f({
  __name: "Filter",
  props: {
    filter: {},
    value: {}
  },
  emits: ["update:value"],
  setup(e, { emit: t }) {
    const a = t;
    return (s, i) => (l(), o("div", vt, [
      m("div", ft, S(e.filter.label), 1),
      e.filter.type === "checkbox" ? (l(), _(h(K), {
        key: 0,
        options: e.filter.options ?? [],
        "model-value": e.value ?? [],
        "onUpdate:modelValue": i[0] || (i[0] = (u) => a("update:value", u))
      }, null, 8, ["options", "model-value"])) : p("", !0),
      e.filter.type === "select" ? (l(), _(h(Je), {
        key: 1,
        options: e.filter.options ?? [],
        "model-value": e.value ?? "",
        class: "uu-list-filter-field",
        "onUpdate:modelValue": i[1] || (i[1] = (u) => a("update:value", u))
      }, null, 8, ["options", "model-value"])) : p("", !0),
      e.filter.type === "radio" ? (l(), _(h(ut), {
        key: 2,
        options: e.filter.options ?? [],
        "model-value": e.value ?? "",
        "onUpdate:modelValue": i[2] || (i[2] = (u) => a("update:value", u))
      }, null, 8, ["options", "model-value"])) : p("", !0),
      e.filter.type === "date" ? (l(), o("div", pt, [m("input", {
        type: "date",
        value: e.value,
        class: "form-control",
        onInput: i[3] || (i[3] = (u) => a("update:value", h(O)(u)))
      }, null, 40, gt)])) : p("", !0)
    ]));
  }
}), yt = ht, bt = /* @__PURE__ */ f({
  __name: "FilterBar",
  props: { filterProps: {} },
  emits: ["update:filter-values"],
  setup(e, { emit: t }) {
    const a = e, s = b(() => a.filterProps.filters), i = b(() => a.filterProps.filterValues), u = t;
    function r(n, d) {
      let c = { ...i.value };
      c[n] = d, u("update:filter-values", c);
    }
    return (n, d) => (l(!0), o(z, null, V(s.value, (c) => (l(), _(yt, {
      key: c.field,
      filter: c,
      value: i.value[c.field],
      "onUpdate:value": (k) => r(c.field, k)
    }, null, 8, [
      "filter",
      "value",
      "onUpdate:value"
    ]))), 128));
  }
}), ee = bt, _t = { class: "search" }, St = ["value", "placeholder"], te = /* @__PURE__ */ f({
  __name: "SearchControl",
  props: { modelValue: {} },
  emits: ["update:model-value"],
  setup(e, { emit: t }) {
    function a(n, d = 500) {
      let c;
      return (...k) => {
        clearTimeout(c), c = setTimeout(() => {
          n(...k);
        }, d);
      };
    }
    const s = t;
    function i(n) {
      s("update:model-value", n);
    }
    const u = a((n) => i(n)), { t: r } = I();
    return (n, d) => (l(), o("div", _t, [m("input", {
      id: "search",
      class: "form-control",
      value: e.modelValue,
      placeholder: h(r)("placeholder"),
      onInput: d[0] || (d[0] = (c) => h(u)(h(O)(c)))
    }, null, 40, St)]));
  }
});
function q(e) {
  const t = e;
  t.__i18n = t.__i18n || [], t.__i18n.push({
    locale: "",
    resource: {
      en: { placeholder: {
        t: 0,
        b: {
          t: 2,
          i: [{ t: 3 }],
          s: "Search"
        }
      } },
      nl: { placeholder: {
        t: 0,
        b: {
          t: 2,
          i: [{ t: 3 }],
          s: "Zoeken"
        }
      } }
    }
  });
}
typeof q == "function" && q(te);
var ae = te, kt = ["value"], $t = ["value"], wt = /* @__PURE__ */ f({
  __name: "PageSizeControl",
  props: {
    pageSize: {},
    pageSizeOptions: {}
  },
  emits: ["update:page-size"],
  setup(e, { emit: t }) {
    const a = e, s = t;
    function i(u) {
      if (typeof u == "string") {
        const r = parseInt(u);
        isNaN(r) ? u = a.pageSizeOptions[0] ?? 10 : u = r;
      }
      s("update:page-size", u);
    }
    return (u, r) => (l(), o("select", {
      value: e.pageSize,
      class: "form-select",
      onChange: r[0] || (r[0] = (n) => i(h(O)(n)))
    }, [(l(!0), o(z, null, V(e.pageSizeOptions, (n) => (l(), o("option", {
      key: n,
      value: n
    }, S(n), 9, $t))), 128))], 40, kt));
  }
}), le = wt, Bt = ["value"], Ct = ["value"], Dt = /* @__PURE__ */ f({
  __name: "SortControl",
  props: {
    currentSort: {},
    sortOptions: {}
  },
  emits: ["update:current-sort"],
  setup(e, { emit: t }) {
    return (a, s) => (l(), o("select", {
      value: e.currentSort,
      class: "form-select",
      onChange: s[0] || (s[0] = (i) => a.$emit("update:current-sort", h(O)(i).trim()))
    }, [(l(!0), o(z, null, V(e.sortOptions, ({ field: i, label: u }) => (l(), o("option", {
      key: i,
      value: i
    }, S(u), 9, Ct))), 128))], 40, Bt));
  }
}), ne = Dt, zt = { key: 0 }, se = /* @__PURE__ */ f({
  __name: "SearchResultNum",
  props: {
    searchQuery: {},
    pageNum: {},
    totalNum: {}
  },
  setup(e) {
    const { t } = I();
    return (a, s) => (l(), o("div", null, [e.searchQuery ? (l(), o("span", zt, S(h(t)("search", { query: e.searchQuery })), 1)) : p("", !0), Z(" " + S(h(t)("showing", {
      pageNum: e.pageNum,
      totalNum: Intl.NumberFormat().format(e.totalNum)
    })), 1)]));
  }
});
function A(e) {
  const t = e;
  t.__i18n = t.__i18n || [], t.__i18n.push({
    locale: "",
    resource: {
      en: {
        search: {
          t: 0,
          b: {
            t: 2,
            i: [
              {
                t: 3,
                v: "Search result: "
              },
              {
                t: 4,
                k: "query"
              },
              {
                t: 3,
                v: ","
              }
            ]
          }
        },
        showing: {
          t: 0,
          b: {
            t: 2,
            i: [
              {
                t: 3,
                v: "showing "
              },
              {
                t: 4,
                k: "pageNum"
              },
              {
                t: 3,
                v: " of "
              },
              {
                t: 4,
                k: "totalNum"
              },
              {
                t: 3,
                v: " results"
              }
            ]
          }
        }
      },
      nl: {
        search: {
          t: 0,
          b: {
            t: 2,
            i: [
              {
                t: 3,
                v: "Zoekresultaat: "
              },
              {
                t: 4,
                k: "query"
              },
              {
                t: 3,
                v: ","
              }
            ]
          }
        },
        showing: {
          t: 0,
          b: {
            t: 2,
            i: [
              {
                t: 4,
                k: "pageNum"
              },
              {
                t: 3,
                v: " van "
              },
              {
                t: 4,
                k: "totalNum"
              },
              {
                t: 3,
                v: " getoond"
              }
            ]
          }
        }
      }
    }
  });
}
typeof A == "function" && A(se);
var ue = se;
function ie(e) {
  const { filters: t, filterValues: a } = e;
  return !t || !a ? null : {
    filters: t,
    filterValues: a
  };
}
var Vt = { class: "uu-container" }, Ut = { class: "uu-list" }, xt = { class: "uu-list-controls" }, Lt = {
  key: 1,
  class: "uu-list-order-control"
}, Pt = { class: "uu-list-page-size-control" }, Ot = {
  key: 0,
  class: "uu-list-filters"
}, Et = { class: "uu-list-content" }, It = /* @__PURE__ */ f({
  __name: "Default",
  props: {
    data: {},
    isLoading: { type: Boolean },
    totalData: {},
    currentPage: {},
    searchEnabled: { type: Boolean },
    search: {},
    sortEnabled: { type: Boolean },
    currentSort: {},
    sortOptions: {},
    pageSize: {},
    pageSizeOptions: {},
    filtersEnabled: { type: Boolean },
    filters: {},
    filterValues: {}
  },
  emits: [
    "update:current-page",
    "update:search",
    "update:current-sort",
    "update:page-size",
    "update:filter-values"
  ],
  setup(e, { emit: t }) {
    const a = e, s = t, i = b(() => Math.ceil(a.totalData / a.pageSize)), u = b(() => ie(a));
    return (r, n) => (l(), o("div", Vt, [m("div", Ut, [
      m("div", xt, [
        e.searchEnabled ? (l(), _(ae, {
          key: 0,
          "model-value": e.search,
          class: "uu-list-search-control",
          "onUpdate:modelValue": n[0] || (n[0] = (d) => r.$emit("update:search", d))
        }, null, 8, ["model-value"])) : p("", !0),
        B(ue, {
          "search-query": e.search,
          "page-num": e.data?.length ?? 0,
          "total-num": e.totalData,
          class: "uu-list-search-text-control"
        }, null, 8, [
          "search-query",
          "page-num",
          "total-num"
        ]),
        e.sortEnabled ? (l(), o("div", Lt, [B(ne, {
          "current-sort": e.currentSort,
          "sort-options": e.sortOptions,
          "onUpdate:currentSort": n[1] || (n[1] = (d) => s("update:current-sort", d))
        }, null, 8, ["current-sort", "sort-options"])])) : p("", !0),
        m("div", Pt, [B(le, {
          "page-size-options": e.pageSizeOptions,
          "page-size": e.pageSize,
          "onUpdate:pageSize": n[2] || (n[2] = (d) => s("update:page-size", d))
        }, null, 8, ["page-size-options", "page-size"])])
      ]),
      e.filtersEnabled && u.value ? (l(), o("div", Ot, [
        g(r.$slots, "filters-top", {
          data: e.data,
          isLoading: e.isLoading
        }),
        B(ee, {
          "filter-props": u.value,
          "onUpdate:filterValues": n[3] || (n[3] = (d) => r.$emit("update:filter-values", d))
        }, null, 8, ["filter-props"]),
        g(r.$slots, "filters-bottom", {
          data: e.data,
          isLoading: e.isLoading
        })
      ])) : p("", !0),
      m("div", Et, [g(r.$slots, "data", {
        data: e.data,
        isLoading: e.isLoading
      }), m("div", null, [e.data ? (l(), _(h(Y), {
        key: 0,
        "max-pages": i.value,
        currentpage: e.currentPage,
        onChangePage: n[4] || (n[4] = (d) => r.$emit("update:current-page", d))
      }, null, 8, ["max-pages", "currentpage"])) : p("", !0)])])
    ])]));
  }
}), Mt = It, Nt = { class: "w-100 d-flex align-items-center gap-3 uu-list-controls" }, Rt = {
  key: 0,
  class: "ms-auto"
}, oe = /* @__PURE__ */ f({
  __name: "Sidebar",
  props: {
    data: {},
    isLoading: { type: Boolean },
    totalData: {},
    currentPage: {},
    searchEnabled: { type: Boolean },
    search: {},
    sortEnabled: { type: Boolean },
    currentSort: {},
    sortOptions: {},
    pageSize: {},
    pageSizeOptions: {},
    filtersEnabled: { type: Boolean },
    filters: {},
    filterValues: {}
  },
  emits: [
    "update:current-page",
    "update:search",
    "update:current-sort",
    "update:page-size",
    "update:filter-values"
  ],
  setup(e, { emit: t }) {
    const a = e, s = t, i = b(() => Math.ceil(a.totalData / a.pageSize)), u = b(() => ie(a));
    return (r, n) => (l(), _(h(mt), { class: "uu-list-sidebar" }, {
      sidebar: U(() => [
        e.searchEnabled ? (l(), _(ae, {
          key: 0,
          "model-value": e.search,
          "onUpdate:modelValue": n[0] || (n[0] = (d) => r.$emit("update:search", d))
        }, null, 8, ["model-value"])) : p("", !0),
        g(r.$slots, "filters-top", {
          data: e.data,
          isLoading: e.isLoading
        }),
        u.value ? (l(), _(ee, {
          key: 1,
          "filter-props": u.value,
          "onUpdate:filterValues": n[1] || (n[1] = (d) => r.$emit("update:filter-values", d))
        }, null, 8, ["filter-props"])) : p("", !0),
        g(r.$slots, "filters-bottom", {
          data: e.data,
          isLoading: e.isLoading
        })
      ]),
      default: U(() => [m("div", null, [
        m("div", Nt, [
          B(ue, {
            "search-query": e.search,
            "page-num": e.data?.length ?? 0,
            "total-num": e.totalData
          }, null, 8, [
            "search-query",
            "page-num",
            "total-num"
          ]),
          e.sortEnabled ? (l(), o("div", Rt, [B(ne, {
            "current-sort": e.currentSort,
            "sort-options": e.sortOptions,
            "onUpdate:currentSort": n[2] || (n[2] = (d) => s("update:current-sort", d))
          }, null, 8, ["current-sort", "sort-options"])])) : p("", !0),
          m("div", null, [B(le, {
            "page-size-options": e.pageSizeOptions,
            "page-size": e.pageSize,
            "onUpdate:pageSize": n[3] || (n[3] = (d) => s("update:page-size", d))
          }, null, 8, ["page-size-options", "page-size"])])
        ]),
        g(r.$slots, "data", {
          data: e.data,
          isLoading: e.isLoading
        }),
        m("div", null, [e.data ? (l(), _(h(Y), {
          key: 0,
          "max-pages": i.value,
          currentpage: e.currentPage,
          onChangePage: n[4] || (n[4] = (d) => r.$emit("update:current-page", d))
        }, null, 8, ["max-pages", "currentpage"])) : p("", !0)])
      ])]),
      _: 3
    }));
  }
});
function G(e) {
  const t = e;
  t.__i18n = t.__i18n || [], t.__i18n.push({
    locale: "",
    resource: {
      en: {
        loading: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Loading...."
          }
        },
        no_data: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "No items to display"
          }
        }
      },
      nl: {
        loading: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Gegevens worden laden..."
          }
        },
        no_data: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Geen gegevens om te tonen"
          }
        }
      }
    }
  });
}
typeof G == "function" && G(oe);
var Tt = oe, jt = /* @__PURE__ */ f({
  __name: "DebugVisualizer",
  props: {
    data: { default: void 0 },
    isLoading: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    return (t, a) => (l(), o("pre", null, S(e.data), 1));
  }
}), Ft = jt, qt = /* @__PURE__ */ f({
  __name: "UUList",
  props: {
    data: {},
    isLoading: {
      type: Boolean,
      default: !1
    },
    totalData: {},
    currentPage: {},
    searchEnabled: {
      type: Boolean,
      default: !1
    },
    search: { default: "" },
    sortEnabled: {
      type: Boolean,
      default: !1
    },
    currentSort: { default: "" },
    sortOptions: { default: () => [] },
    pageSize: { default: 10 },
    pageSizeOptions: { default: () => [
      10,
      25,
      50
    ] },
    filtersEnabled: {
      type: Boolean,
      default: !1
    },
    filters: {},
    filterValues: {},
    container: { default: "default" }
  },
  emits: [
    "update:current-page",
    "update:search",
    "update:current-sort",
    "update:page-size",
    "update:filter-values"
  ],
  setup(e, { emit: t }) {
    const a = e, s = t, i = b(() => a.container === "sidebar" ? Tt : Mt);
    return (u, r) => (l(), _(W(i.value), {
      "is-loading": e.isLoading,
      data: e.data,
      "total-data": e.totalData,
      "search-enabled": e.searchEnabled,
      search: e.search,
      "sort-enabled": e.sortEnabled,
      "current-sort": e.currentSort,
      "current-page": e.currentPage,
      "page-size-options": e.pageSizeOptions,
      "sort-options": e.sortOptions,
      "page-size": e.pageSize,
      "filters-enabled": e.filtersEnabled,
      filters: e.filters,
      "filter-values": e.filterValues,
      "onUpdate:search": r[0] || (r[0] = (n) => s("update:search", n)),
      "onUpdate:currentSort": r[1] || (r[1] = (n) => s("update:current-sort", n)),
      "onUpdate:pageSize": r[2] || (r[2] = (n) => s("update:page-size", n)),
      "onUpdate:currentPage": r[3] || (r[3] = (n) => s("update:current-page", n)),
      "onUpdate:filterValues": r[4] || (r[4] = (n) => s("update:filter-values", n))
    }, {
      data: U(({ data: n, isLoading: d }) => [g(u.$slots, "data", {
        data: n,
        isLoading: d
      }, () => [B(Ft, {
        data: n,
        "is-loading": d
      }, null, 8, ["data", "is-loading"])])]),
      "filters-top": U(({ data: n, isLoading: d }) => [g(u.$slots, "filters-top", {
        data: n,
        isLoading: d
      })]),
      "filters-bottom": U(({ data: n, isLoading: d }) => [g(u.$slots, "filters-bottom", {
        data: n,
        isLoading: d
      })]),
      _: 3
    }, 40, [
      "is-loading",
      "data",
      "total-data",
      "search-enabled",
      "search",
      "sort-enabled",
      "current-sort",
      "current-page",
      "page-size-options",
      "sort-options",
      "page-size",
      "filters-enabled",
      "filters",
      "filter-values"
    ]));
  }
}), At = qt, Gt = /* @__PURE__ */ f({
  __name: "DDVString",
  props: {
    item: {},
    column: {}
  },
  setup(e) {
    return (t, a) => (l(), o("span", { class: $(e.column.classes) }, S(e.item[e.column.field]), 3));
  }
}), Ht = Gt, Zt = /* @__PURE__ */ f({
  __name: "DDVDate",
  props: {
    item: {},
    column: {}
  },
  setup(e) {
    const t = e, a = b(() => {
      let s = null;
      try {
        s = new Date(t.item[t.column.field]);
      } catch (u) {
        return console.error(u), "";
      }
      let i;
      if (t.column.language !== void 0 && t.column.language !== null && (i = t.column.language), typeof t.column.format == "string") {
        let u = null;
        switch (t.column.format) {
          case "date":
            u = { dateStyle: "medium" };
            break;
          case "time":
            u = { timeStyle: "short" };
            break;
          case "datetime":
            u = {
              dateStyle: "medium",
              timeStyle: "short"
            };
        }
        return new Intl.DateTimeFormat(i, u).format(s);
      }
      return typeof t.column.format == "object" && t.column.format !== null ? new Intl.DateTimeFormat(i, t.column.format).format(s) : new Intl.DateTimeFormat(i).format(s);
    });
    return (s, i) => (l(), o("span", { class: $(e.column.classes) }, S(a.value), 3));
  }
}), Qt = Zt, Wt = { key: 0 }, Jt = /* @__PURE__ */ f({
  __name: "DDVButton",
  props: {
    item: {},
    column: {}
  },
  setup(e) {
    return (t, a) => e.item[e.column.field] ? (l(), o("span", Wt, [B(h(R), {
      href: e.item[e.column.field].link,
      "css-classes": e.item[e.column.field].classes,
      "new-tab": e.item[e.column.field].new_tab,
      size: e.column.size,
      variant: e.column.variant
    }, {
      default: U(() => [Z(S(e.item[e.column.field].text), 1)]),
      _: 1
    }, 8, [
      "href",
      "css-classes",
      "new-tab",
      "size",
      "variant"
    ])])) : p("", !0);
  }
}), Kt = Jt, Xt = { key: 0 }, Yt = ["href", "target"], ea = /* @__PURE__ */ f({
  __name: "DDVLink",
  props: {
    item: {},
    column: {}
  },
  setup(e) {
    return (t, a) => e.item[e.column.field] ? (l(), o("span", Xt, [m("a", {
      href: e.item[e.column.field].link,
      class: $(e.column.classes),
      target: e.item[e.column.field].new_tab ? "_blank" : "_self"
    }, S(e.item[e.column.field].text), 11, Yt)])) : p("", !0);
  }
}), ta = ea, aa = ["innerHTML"], la = /* @__PURE__ */ f({
  __name: "DDVHTML",
  props: {
    item: {},
    column: {}
  },
  setup(e) {
    return (t, a) => (l(), o("span", { innerHTML: e.item[e.column.field] }, null, 8, aa));
  }
}), na = la, sa = {
  key: 0,
  class: "dropdown"
}, ua = { class: "dropdown-menu" }, ia = {
  key: 0,
  class: "dropdown-divider"
}, oa = ["href", "target"], ra = /* @__PURE__ */ f({
  __name: "DDVActions",
  props: {
    item: {},
    column: {}
  },
  setup(e) {
    const t = e, a = b(() => t.item[t.column.field].entries());
    return (s, i) => a.value ? (l(), o("div", sa, [i[0] || (i[0] = ce('<button class="btn p-1" type="button" data-bs-toggle="dropdown" aria-expanded="false" style="line-height:1rem;"><svg width="16px" height="16px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 13.75C12.9665 13.75 13.75 12.9665 13.75 12C13.75 11.0335 12.9665 10.25 12 10.25C11.0335 10.25 10.25 11.0335 10.25 12C10.25 12.9665 11.0335 13.75 12 13.75Z" fill="#000000"></path><path d="M19 13.75C19.9665 13.75 20.75 12.9665 20.75 12C20.75 11.0335 19.9665 10.25 19 10.25C18.0335 10.25 17.25 11.0335 17.25 12C17.25 12.9665 18.0335 13.75 19 13.75Z" fill="#000000"></path><path d="M5 13.75C5.9665 13.75 6.75 12.9665 6.75 12C6.75 11.0335 5.9665 10.25 5 10.25C4.0335 10.25 3.25 11.0335 3.25 12C3.25 12.9665 4.0335 13.75 5 13.75Z" fill="#000000"></path></svg></button>', 1)), m("ul", ua, [(l(!0), o(z, null, V(a.value, ([u, r]) => (l(), o("li", { key: u }, [r.divider ? (l(), o("hr", ia)) : (l(), o("a", {
      key: 1,
      href: r.link,
      class: $(["dropdown-item", r.classes ?? ""]),
      target: r.new_tab ? "_blank" : "_self"
    }, S(r.text), 11, oa))]))), 128))])])) : p("", !0);
  }
}), da = ra, ca = /* @__PURE__ */ f({
  __name: "DDVColumn",
  props: {
    item: {},
    column: {}
  },
  setup(e) {
    return (t, a) => e.column.type == "string" ? (l(), _(Ht, {
      key: 0,
      item: e.item,
      column: e.column
    }, null, 8, ["item", "column"])) : e.column.type == "date" ? (l(), _(Qt, {
      key: 1,
      item: e.item,
      column: e.column
    }, null, 8, ["item", "column"])) : e.column.type == "button" ? (l(), _(Kt, {
      key: 2,
      item: e.item,
      column: e.column
    }, null, 8, ["item", "column"])) : e.column.type == "link" ? (l(), _(ta, {
      key: 3,
      item: e.item,
      column: e.column
    }, null, 8, ["item", "column"])) : e.column.type == "html" ? (l(), _(na, {
      key: 4,
      item: e.item,
      column: e.column
    }, null, 8, ["item", "column"])) : e.column.type == "actions" ? (l(), _(da, {
      key: 5,
      item: e.item,
      column: e.column
    }, null, 8, ["item", "column"])) : p("", !0);
  }
}), ma = ca, va = /* @__PURE__ */ f({
  __name: "DDVRow",
  props: {
    item: {},
    columns: {}
  },
  setup(e) {
    return (t, a) => (l(), o("tr", null, [(l(!0), o(z, null, V(e.columns, (s) => (l(), o("td", {
      key: s.field,
      class: "align-middle"
    }, [B(ma, {
      column: s,
      item: e.item
    }, null, 8, ["column", "item"])]))), 128))]));
  }
}), fa = va, pa = {
  key: 0,
  class: "alert alert-info w-100"
}, ga = { key: 0 }, ha = { key: 1 }, ya = ["colspan"], re = /* @__PURE__ */ f({
  __name: "DataDefinedVisualizer",
  props: {
    data: { default: null },
    columns: {},
    isLoading: {
      type: Boolean,
      default: !1
    }
  },
  setup(e) {
    const t = e, a = b(() => t.data === null || t.data === void 0 || t.data.length === 0), { t: s } = I();
    return (i, u) => e.isLoading && a.value ? (l(), o("div", pa, S(h(s)("loading")), 1)) : (l(), o("table", {
      key: 1,
      class: $(["table", e.isLoading ? "loading" : ""])
    }, [m("thead", null, [m("tr", null, [(l(!0), o(z, null, V(e.columns, (r) => (l(), o("th", { key: r.field }, S(r.label), 1))), 128))])]), a.value ? (l(), o("tbody", ha, [m("tr", null, [m("td", { colspan: e.columns.length }, S(h(s)("no_data")), 9, ya)])])) : (l(), o("tbody", ga, [(l(!0), o(z, null, V(e.data, (r) => (l(), _(fa, {
      key: r.id,
      item: r,
      columns: e.columns
    }, null, 8, ["item", "columns"]))), 128))]))], 2));
  }
});
function H(e) {
  const t = e;
  t.__i18n = t.__i18n || [], t.__i18n.push({
    locale: "",
    resource: {
      en: {
        loading: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Loading...."
          }
        },
        no_data: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "No items to display"
          }
        }
      },
      nl: {
        loading: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Gegevens worden laden..."
          }
        },
        no_data: {
          t: 0,
          b: {
            t: 2,
            i: [{ t: 3 }],
            s: "Geen gegevens om te tonen"
          }
        }
      }
    }
  });
}
typeof H == "function" && H(re);
var ba = re, _a = /* @__PURE__ */ f({
  __name: "DSCList",
  props: { config: {} },
  setup(e) {
    const t = e, a = D(t.config.pageSize), s = D(1), i = D(""), u = D("id"), r = D(!0);
    function n() {
      let y = {};
      return t.config.filters?.forEach((v) => {
        if (v.initial) {
          y[v.field] = v.initial;
          return;
        }
        switch (v.type) {
          case "date":
            y[v.field] = null;
            break;
          case "checkbox":
            y[v.field] = [];
            break;
          case "radio":
            v.options?.length != 0 && v.options && (y[v.field] = v.options[0][0]);
        }
      }), y;
    }
    const d = D(n());
    let c = D(null);
    const k = b(() => {
      let y = [];
      y.push("page_size=" + encodeURIComponent(a.value));
      for (const [v, w] of Object.entries(d.value))
        w != null && (typeof w == "object" ? w.forEach((E) => y.push(v + "=" + encodeURIComponent(E))) : y.push(v + "=" + encodeURIComponent(w)));
      return i.value && y.push("search=" + encodeURIComponent(i.value)), y.push("ordering=" + encodeURIComponent(u.value)), s.value = 1, y;
    }), P = b(() => {
      let y = k.value, v = "page=" + encodeURIComponent(s.value);
      return y.length !== 0 && (v = "&" + v), "?" + y.join("&") + v;
    }), x = b(() => {
      let y = new URL(window.location.protocol + "//" + window.location.host);
      return y.pathname = t.config.dataUri, y.search = P.value, y.toString();
    });
    J(x, () => {
      L();
    });
    const C = D(null);
    function L() {
      C.value?.abort(), C.value = new AbortController(), r.value = !0, fetch(x.value, { signal: C.value.signal }).then((y) => {
        y.json().then((v) => {
          c.value = v, r.value = !1, v.ordering && (u.value = v.ordering), C.value = null;
        });
      }).catch((y) => {
        console.log(y);
      });
    }
    return Q(() => {
      L();
    }), (y, v) => (l(), _(At, {
      "is-loading": r.value,
      data: h(c)?.results ?? void 0,
      "total-data": h(c)?.count ?? 0,
      "search-enabled": e.config.searchEnabled,
      search: i.value,
      "sort-enabled": e.config.sortEnabled,
      "current-sort": u.value,
      "page-size-options": e.config.pageSizeOptions,
      "sort-options": e.config.sortOptions ?? [],
      "page-size": h(c)?.page_size ?? 10,
      "current-page": s.value,
      "filters-enabled": e.config.filtersEnabled,
      filters: e.config.filters ?? [],
      "filter-values": d.value,
      container: e.config.container,
      "onUpdate:search": v[0] || (v[0] = (w) => i.value = w),
      "onUpdate:currentSort": v[1] || (v[1] = (w) => u.value = w),
      "onUpdate:pageSize": v[2] || (v[2] = (w) => a.value = w),
      "onUpdate:currentPage": v[3] || (v[3] = (w) => s.value = w),
      "onUpdate:filterValues": v[4] || (v[4] = (w) => d.value = w)
    }, {
      data: U(({ data: w, isLoading: E }) => [g(y.$slots, "data", {
        data: w,
        isLoading: E
      }, () => [B(ba, {
        data: w,
        columns: e.config.columns,
        "is-loading": E
      }, null, 8, [
        "data",
        "columns",
        "is-loading"
      ])])]),
      _: 3
    }, 8, [
      "is-loading",
      "data",
      "total-data",
      "search-enabled",
      "search",
      "sort-enabled",
      "current-sort",
      "page-size-options",
      "sort-options",
      "page-size",
      "current-page",
      "filters-enabled",
      "filters",
      "filter-values",
      "container"
    ]));
  }
}), La = _a, Pa = /* @__PURE__ */ pe({});
export {
  ut as a,
  Je as c,
  Va as d,
  za as f,
  mt as i,
  xa as l,
  R as m,
  La as n,
  Y as o,
  Da as p,
  At as r,
  K as s,
  Pa as t,
  Ua as u
};
