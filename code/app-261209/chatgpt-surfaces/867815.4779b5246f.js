export const __rspack_esm_ids = [867815]
export const __webpack_modules__ = {
  etOo(e, t, n) {
    var l = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, l.jsxs)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, l.jsx)("path", { d: "M3.25 3.25H11.25V11.25H3.25V3.25Z", fill: "#F35325" }),
            (0, l.jsx)("path", { d: "M12.75 3.25H20.75V11.25H12.75V3.25Z", fill: "#81BC06" }),
            (0, l.jsx)("path", { d: "M3.25 12.75H11.25V20.75H3.25V12.75Z", fill: "#05A6F0" }),
            (0, l.jsx)("path", { d: "M12.75 12.75H20.75V20.75H12.75V12.75Z", fill: "#FFBA08" }),
          ],
        })))
  },
  rRYx(e, t, n) {
    var l = n("alUj")
    n.d(
      t,
      {},
      {
        X: (e) =>
          (0, l.jsx)("svg", {
            width: "1em",
            height: "1em",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            ...e,
            children: (0, l.jsx)("path", {
              fillRule: "evenodd",
              d: "M5.636 5.636a1 1 0 0 1 1.414 0l4.95 4.95 4.95-4.95a1 1 0 0 1 1.414 1.414L13.414 12l4.95 4.95a1 1 0 0 1-1.414 1.414L12 13.414l-4.95 4.95a1 1 0 0 1-1.414-1.414l4.95-4.95-4.95-4.95a1 1 0 0 1 0-1.414Z",
              clipRule: "evenodd",
            }),
          }),
      },
    )
  },
  mYbC(e, t, n) {
    n.d(t, { Y: () => m })
    var l = n("alUj"),
      r = n("on57"),
      a = n("AApV"),
      o = n("UIGa"),
      i = n("JyyI"),
      s = n("zZLM"),
      c = n("fkqc")
    let d = (e) =>
        (0, l.jsx)("svg", {
          width: "1em",
          height: "1em",
          viewBox: "0 0 16 9",
          fill: "currentColor",
          ...e,
          children: (0, l.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M0.292893 0.292893C0.683418 -0.0976311 1.31658 -0.0976311 1.70711 0.292893L8 6.58579L14.2929 0.292894C14.6834 -0.0976305 15.3166 -0.0976304 15.7071 0.292894C16.0976 0.683418 16.0976 1.31658 15.7071 1.70711L8.70711 8.70711C8.31658 9.09763 7.68342 9.09763 7.29289 8.70711L0.292893 1.70711C-0.0976311 1.31658 -0.0976311 0.683417 0.292893 0.292893Z",
          }),
        }),
      u = (e) =>
        (0, l.jsx)("svg", {
          width: "1em",
          height: "1em",
          viewBox: "0 0 10 16",
          fill: "currentColor",
          ...e,
          children: (0, l.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M4.34151 0.747423C4.71854 0.417526 5.28149 0.417526 5.65852 0.747423L9.65852 4.24742C10.0742 4.61111 10.1163 5.24287 9.75259 5.6585C9.38891 6.07414 8.75715 6.11626 8.34151 5.75258L5.00001 2.82877L1.65852 5.75258C1.24288 6.11626 0.61112 6.07414 0.247438 5.6585C-0.116244 5.24287 -0.0741267 4.61111 0.34151 4.24742L4.34151 0.747423ZM0.246065 10.3578C0.608879 9.94139 1.24055 9.89795 1.65695 10.2608L5.00001 13.1737L8.34308 10.2608C8.75948 9.89795 9.39115 9.94139 9.75396 10.3578C10.1168 10.7742 10.0733 11.4058 9.65695 11.7687L5.65695 15.2539C5.28043 15.582 4.7196 15.582 4.34308 15.2539L0.343082 11.7687C-0.0733128 11.4058 -0.116749 10.7742 0.246065 10.3578Z",
          }),
        })
    var g = n("rRYx"),
      f = n("SISV"),
      p = "DropdownIcon-JgkcTM"
    let m = ({
        ref: e,
        onPointerDown: t,
        onKeyDown: n,
        onPointerEnter: d,
        onInteract: u,
        invalid: p,
        disabled: m,
        children: x,
        className: b,
        variant: y = "outline",
        size: w = "md",
        block: v,
        disablePressable: j,
        opticallyAlign: S,
        pill: k = i.N.pill,
        loading: A,
        onClearClick: _,
        selected: C = !1,
        StartIcon: M,
        dropdownIconType: N = "dropdown",
        ...I
      }) => {
        let E = (0, a.useRef)(null),
          L = !!_ && C && !A && !m,
          P = N && "none" !== N && !A,
          R = L || A || P,
          K = !A && !m
        return (0, l.jsxs)("span", {
          ref: (0, o.P)([E, e]),
          className: (0, r.A)("SelectControl-e9frg7", b),
          role: "button",
          tabIndex: m ? -1 : 0,
          onPointerEnter: (e) => {
            ;(j || (0, s.Ny)(e), d?.(e))
          },
          onPointerDown: K
            ? (e) => {
                2 !== e.button && ((e.stopPropagation(), u) ? (e.preventDefault(), u()) : (t?.(e), I.onClick?.(e)))
              }
            : void 0,
          onKeyDown: K
            ? (e) => {
                switch (e.key) {
                  case "ArrowDown":
                  case "ArrowUp":
                  case " ":
                    ;(e.stopPropagation(),
                      e.preventDefault(),
                      u
                        ? u()
                        : E.current?.dispatchEvent(
                            new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, pointerType: "mouse" }),
                          ))
                    break
                  case "Enter":
                    break
                  default:
                    n?.(e)
                }
              }
            : void 0,
          "data-variant": y,
          "data-block": v ? "" : void 0,
          "data-disable-pressable": j ? "" : void 0,
          "data-pill": k ? "" : void 0,
          "data-size": w,
          "data-optically-align": S,
          "aria-busy": A ? "true" : void 0,
          "data-selected": C,
          "data-loading": A ? "" : void 0,
          "data-invalid": p ? "" : void 0,
          "data-disabled": m ? "" : void 0,
          "aria-disabled": m,
          ...I,
          onClick: void 0,
          children: [
            M && (0, l.jsx)(M, { className: "StartIcon-G0_1KP" }),
            (0, l.jsx)("span", { className: "TriggerText-Yb21lj", children: x }),
            R &&
              (0, l.jsxs)("div", {
                className: "IndicatorWrapper-JSRPnR",
                children: [
                  L &&
                    (0, l.jsx)(c.$, {
                      "aria-label": "Clear current value",
                      className: "Clear-sJKuP1",
                      onPointerDown: (e) => {
                        e.stopPropagation()
                      },
                      onClick: (e) => {
                        ;(e.stopPropagation(), e.preventDefault(), _())
                      },
                      color: "secondary",
                      variant: P ? "ghost" : "solid",
                      size: "3xs",
                      uniform: !0,
                      pill: k,
                      "data-only-child": P ? void 0 : "",
                      children: (0, l.jsx)(g.X, {}),
                    }),
                  A && (0, l.jsx)(f.I, { className: "LoadingIndicator-hecCTu" }),
                  P && (0, l.jsx)(h, { iconType: N }),
                ],
              }),
          ],
        })
      },
      h = ({ iconType: e }) =>
        "chevronDown" === e
          ? (0, l.jsx)(d, { className: (0, r.A)(p, "DropdownIconChevron-I7CDy8") })
          : (0, l.jsx)(u, { className: p })
  },
  elzr(e, t, n) {
    n.d(t, { Select: () => L })
    var l = n("alUj"),
      r = n("on57"),
      a = n("cwZf"),
      o = n("AApV"),
      i = n("JyyI"),
      s = n("glPz"),
      c = n("z303"),
      d = n("lNf7"),
      u = n("pdpP"),
      g = n("zZLM"),
      f = n("fkqc"),
      p = n("U1io"),
      m = n("iX0B"),
      h = n("rRYx"),
      x = n("ArVo"),
      b = n("mYbC"),
      y = n("UIGa")
    let w = ({ label: e }) => (0, l.jsx)(l.Fragment, { children: e }),
      v = (e) => `Remove ${e.label}`,
      j = ({
        tags: e,
        onRemoveTag: t,
        TagView: n = w,
        getRemoveLabel: a = v,
        ref: i,
        className: s,
        inputClassName: c,
        disabled: d,
        placeholder: u,
        onKeyDown: g,
        startAdornment: f,
        ...p
      }) => {
        let m = (0, o.useRef)(null),
          b = (0, o.useRef)(new Map()),
          j = (t) => {
            let n = e[t]
            n ? b.current.get(n.value)?.focus({ preventScroll: !0 }) : m.current?.focus({ preventScroll: !0 })
          },
          S = (e) => {
            ;(t(e), m.current?.focus({ preventScroll: !0 }))
          }
        return (0, l.jsx)(x.p, {
          ...p,
          ref: (0, y.P)([m, i]),
          className: (0, r.A)("Container-doIFK6", s),
          inputClassName: (0, r.A)("Input-DYJ2Te", c),
          disabled: d,
          placeholder: 0 === e.length ? u : void 0,
          startAdornment: (0, l.jsxs)(l.Fragment, {
            children: [
              f,
              e.map((e, t) =>
                (0, l.jsxs)(
                  "div",
                  {
                    ref: (t) => {
                      t ? b.current.set(e.value, t) : b.current.delete(e.value)
                    },
                    className: "Tag-o7diCf",
                    tabIndex: -1,
                    role: "group",
                    "aria-label": e.label,
                    onClick: () => {
                      d || j(t)
                    },
                    onKeyDown: (n) => {
                      if (!d && n.target === n.currentTarget && !n.nativeEvent.isComposing)
                        switch (n.key) {
                          case "ArrowLeft":
                            ;(n.preventDefault(), j(Math.max(0, t - 1)))
                            break
                          case "ArrowRight":
                            ;(n.preventDefault(), j(t + 1))
                            break
                          case "Backspace":
                          case "Delete":
                            ;(n.preventDefault(), S(e))
                        }
                    },
                    children: [
                      (0, l.jsx)("span", { className: "TagValue-n_DT0W", children: (0, l.jsx)(n, { ...e }) }),
                      (0, l.jsx)("button", {
                        className: "TagRemove-sVb4Rm",
                        type: "button",
                        tabIndex: -1,
                        disabled: d,
                        "aria-label": a(e),
                        onClick: (t) => {
                          ;(t.stopPropagation(), S(e))
                        },
                        children: (0, l.jsx)(h.X, { width: 14, height: 14 }),
                      }),
                    ],
                  },
                  e.value,
                ),
              ),
            ],
          }),
          onKeyDown: (t) => {
            if (
              !t.nativeEvent.isComposing &&
              !t.altKey &&
              !t.ctrlKey &&
              !t.metaKey &&
              e.length > 0 &&
              0 === t.currentTarget.selectionStart &&
              0 === t.currentTarget.selectionEnd &&
              ("ArrowLeft" === t.key || "Backspace" === t.key)
            ) {
              ;(t.preventDefault(), j(e.length - 1))
              return
            }
            g?.(t)
          },
        })
      }
    var S = n("kVdW"),
      k = n("y3Fg"),
      A = n("b3h3"),
      _ = n("vGXl"),
      C = n("hokd")
    let M = (0, o.createContext)(null),
      N = () => {
        let e = (0, o.use)(M)
        if (!e) throw Error("Select components must be wrapped in <Select />")
        return e
      },
      I = ({ label: e }) => (0, l.jsx)(l.Fragment, { children: e }),
      E = ({ values: e, selectedAll: t }) => {
        let n = t ? "All selected" : ((0, A.Np)(e) ?? "Select...")
        return (0, l.jsx)(l.Fragment, { children: n })
      }
    function L(e) {
      let {
          id: t,
          "aria-label": n,
          "aria-labelledby": r,
          "aria-describedby": a,
          required: s,
          value: g,
          name: f,
          multiple: p,
          variant: m = "outline",
          size: h = "md",
          dropdownIconType: x = "dropdown",
          loading: b = !1,
          open: y,
          onOpenChange: w,
          clearable: v = !1,
          disabled: j = !1,
          invalid: S = !1,
          placeholder: k = "Select...",
          loadingPlaceholder: _ = "Loading...",
          pill: C = i.N.pill,
          disablePressable: N,
          listWidth: L,
          options: P,
          pagination: K,
          footer: D,
          actions: z = [],
          side: O = "bottom",
          avoidCollisions: V = !0,
          onChange: U,
          optionClassName: G,
          optionIndicatorPosition: B = "start",
          OptionView: W,
          TriggerStartIcon: $,
          endAdornment: F,
          triggerClassName: q,
          onTriggerClickCapture: H,
          opticallyAlign: Z,
          TriggerView: Y,
          searchPlaceholder: J = "",
          searchValue: X,
          searchPredicate: Q,
          searchEmptyMessage: ee = "No results found.",
          onSearchChange: et,
          searchable: en,
          listMaxWidth: el = "auto",
          __isWidget: er = !1,
          forceNativeSelect: ea = !1,
        } = e,
        eo = e.block ?? "ghost" !== m,
        ei = e.align ?? (eo ? "center" : "start"),
        es = e.alignOffset ?? ("center" === ei ? 0 : -5),
        ec = e.listMinWidth ?? (eo ? "auto" : 300)
      if (ea && p && u.Cu) throw Error("Select: `forceNativeSelect` is only supported when `multiple` is false.")
      let ed = (0, A.op)(e),
        eu = p ? e.getTagRemoveLabel : void 0,
        eg = (0, c.Y)((e, t = !1) => {
          p ? U((0, A.rO)(ed, e, t)) : U(e)
        }),
        ef = (0, d.K)((e) => w?.(e)),
        ep = w ? ef : void 0,
        em = (0, d.K)((e) => et?.(e)),
        eh = et ? em : void 0,
        ex = (0, d.K)((e) => H?.(e)),
        eb = H ? ex : void 0,
        ey = (0, o.useMemo)(() => z, [z.length]),
        ew = (0, o.useRef)(z)
      ew.current = z
      let ev = (0, o.useCallback)((e) => {
          ew.current.find((t) => t.id === e)?.onSelect(e)
        }, []),
        ej = (0, o.useId)(),
        eS = `select-trigger-${ej}`,
        ek = (0, A.Lf)(P, en),
        eA = (0, o.useMemo)(() => ({ "aria-label": n, "aria-labelledby": r, "aria-describedby": a }), [a, n, r]),
        e_ = (0, o.useMemo)(
          () => (p ? { multiple: !0, value: g, TriggerView: Y ?? E } : { multiple: !1, value: g, TriggerView: Y ?? I }),
          [p, g, Y],
        ),
        eC = (0, o.useMemo)(
          () => ({
            ...e_,
            triggerId: eS,
            id: t,
            name: f,
            required: s,
            options: P,
            pagination: K,
            selectedOptions: ed,
            getTagRemoveLabel: eu,
            endAdornment: F,
            placeholder: k,
            loadingPlaceholder: _,
            loading: b,
            open: y,
            onOpenChange: ep,
            clearable: v,
            variant: m,
            pill: C,
            disablePressable: N,
            size: h,
            dropdownIconType: x,
            block: eo,
            align: ei,
            alignOffset: es,
            side: O,
            avoidCollisions: V,
            listWidth: L,
            listMinWidth: ec,
            listMaxWidth: el,
            searchPlaceholder: J,
            searchEmptyMessage: ee,
            searchPredicate: Q,
            onSearchChange: eh,
            TriggerStartIcon: $,
            triggerClassName: q,
            onTriggerClickCapture: eb,
            opticallyAlign: Z,
            optionClassName: G,
            optionIndicatorPosition: B,
            OptionView: W,
            footer: D,
            actions: ey,
            onActionSelect: ev,
            onSelectRef: eg,
            searchable: ek,
            disabled: j,
            invalid: S,
            __isWidget: er,
            forceNativeSelect: ea,
          }),
          [
            e_,
            eS,
            t,
            s,
            f,
            P,
            K,
            ed,
            eu,
            F,
            k,
            _,
            b,
            y,
            ep,
            v,
            m,
            C,
            N,
            h,
            x,
            eo,
            ei,
            es,
            O,
            V,
            L,
            ec,
            el,
            J,
            ee,
            Q,
            eh,
            $,
            q,
            eb,
            Z,
            G,
            B,
            W,
            D,
            ey,
            ev,
            eg,
            ek,
            j,
            S,
            er,
            ea,
          ],
        )
      return (0, l.jsx)(M.Provider, {
        value: eC,
        children: ea ? (0, l.jsx)(R, { ariaProps: eA }) : (0, l.jsx)(T, { ariaProps: eA, searchValue: X }),
      })
    }
    let P = (e) => {
        let {
            triggerId: t,
            id: n,
            required: r,
            value: a,
            multiple: i,
            options: s,
            selectedOptions: c,
            loading: d,
            disabled: u,
            invalid: g,
            clearable: f,
            name: p,
            variant: m,
            pill: h,
            disablePressable: x,
            size: y,
            dropdownIconType: w,
            placeholder: v,
            loadingPlaceholder: j,
            block: S,
            opticallyAlign: k,
            triggerClassName: _,
            onTriggerClickCapture: C,
            TriggerStartIcon: M,
            TriggerView: I,
            onSelectRef: E,
            __isWidget: L,
            forceNativeSelect: P,
          } = N(),
          { onOpenChange: R, ariaProps: K, ...D } = e,
          T = K?.["aria-label"],
          z = K?.["aria-labelledby"],
          O = K?.["aria-describedby"],
          V = i ? a[0] : a,
          U = d ? j : v,
          G = (p || n) && !P,
          B = (0, o.useId)(),
          W = (0, o.useId)(),
          $ = (0, o.useMemo)(() => (0, A.eU)(s, V) || { value: "", label: U }, [V, s, U]),
          F = i ? a.length > 0 : !!a,
          q = d || !F,
          H = (0, o.useMemo)(() => (0, A.ez)(), []),
          Z = (0, o.useMemo)(() => {
            if (!i) return { values: [], selectedAll: !1 }
            let e = s.flatMap((e) => ("options" in e ? e.options : e))
            return {
              values: c.length ? c : [{ value: "", label: U }],
              selectedAll: e.length > 0 && e.length <= a.length,
            }
          }, [i, s, c, a, U]),
          Y = (0, o.useMemo)(() => (z ? `${z} ${B}` : T ? `${W} ${B}` : void 0), [W, T, z, B])
        return (0, l.jsxs)(b.Y, {
          id: t,
          "aria-labelledby": Y,
          "aria-describedby": O,
          className: _,
          selected: !q,
          variant: m,
          pill: h,
          disablePressable: x,
          block: S,
          size: y,
          disabled: u,
          invalid: g,
          "aria-invalid": g || void 0,
          loading: d,
          StartIcon: M,
          opticallyAlign: k,
          onClickCapture: C,
          dropdownIconType: w,
          onClearClick: f
            ? () => {
                ;(E.current({ value: "", label: "" }), R?.(!1))
              }
            : void 0,
          onInteract: R,
          onKeyDown: (e) => {
            let t = e.key
            if (!i && (0, A.er)(t)) {
              let n = H(t)
              e.stopPropagation()
              let l = (0, A.tE)(s, n, V)
              l && E.current(l)
            }
          },
          "data-w-component": L ? "select" : void 0,
          ...D,
          children: [
            T &&
              !z &&
              (0, l.jsx)("span", {
                id: W,
                className: "sr-only w-full h-0 left-0 bottom-0 pointer-events-none",
                children: T,
              }),
            (0, l.jsx)("span", { id: B, children: i ? (0, l.jsx)(I, { ...Z }) : (0, l.jsx)(I, { ...$ }) }),
            G &&
              (0, l.jsx)("input", {
                id: n,
                name: p,
                value: V,
                tabIndex: -1,
                onFocus: () => {
                  document.getElementById(t)?.focus({ preventScroll: !0 })
                },
                onChange: () => {},
                required: r,
                inert: !0,
                className: "sr-only w-full h-0 left-0 bottom-0 pointer-events-none",
                "aria-hidden": "true",
              }),
          ],
        })
      },
      R = ({ ariaProps: e }) => {
        let {
          value: t,
          multiple: n,
          name: a,
          options: o,
          placeholder: i,
          block: s,
          loading: c,
          onSelectRef: d,
          onTriggerClickCapture: u,
        } = N()
        if (n) throw Error("Rendered native select while using `multiple` selection mode.")
        return (0, l.jsx)("div", {
          className: "flex min-w-0",
          children: (0, l.jsxs)("div", {
            className: (0, r.A)("relative max-w-full", s && "w-full"),
            children: [
              (0, l.jsxs)("select", {
                name: a,
                "aria-label": e["aria-label"],
                "aria-labelledby": e["aria-labelledby"],
                "aria-describedby": e["aria-describedby"],
                className: C.A.NativeSelect,
                value: t,
                onClickCapture: u,
                onKeyDown: (e) => {
                  e.stopPropagation()
                },
                onChange: (e) => {
                  let t = e.target.value,
                    n = (0, A.eU)(o, t)
                  n && d.current(n)
                },
                disabled: c,
                "data-native-selectcontrol": "",
                children: [
                  !t && (0, l.jsx)("option", { value: "", children: i }),
                  o.map((e) => ((0, A.vO)(e) ? (0, l.jsx)(K, { ...e }, e.label) : (0, l.jsx)(D, { ...e }, e.value))),
                ],
              }),
              (0, l.jsx)(P, { ariaProps: e, tabIndex: -1, "aria-hidden": "true" }),
            ],
          }),
        })
      },
      K = ({ label: e, options: t }) =>
        (0, l.jsx)("optgroup", { label: e, children: t.map((e) => (0, l.jsx)(D, { ...e }, e.value)) }),
      D = ({ value: e, label: t, disabled: n }) => (0, l.jsx)("option", { value: e, disabled: n, children: t }),
      T = ({ ariaProps: e, searchValue: t }) => {
        let {
            triggerId: n,
            loading: r,
            open: c,
            onOpenChange: d,
            side: u,
            align: f,
            alignOffset: m,
            avoidCollisions: h,
            listWidth: x,
            listMinWidth: b,
            listMaxWidth: y,
            block: w,
            onTriggerClickCapture: v,
            multiple: j,
            value: A,
            options: M,
            pagination: I,
            searchable: E,
            searchPredicate: L,
            onSearchChange: R,
            footer: K,
            onSelectRef: D,
            searchEmptyMessage: T,
            OptionView: V,
            optionClassName: U,
            optionIndicatorPosition: G,
          } = N(),
          [B, W] = (0, o.useState)(!1),
          $ = (0, o.useRef)(null),
          F = (0, o.useRef)(null),
          q = (0, p.jS)(),
          H = (0, o.useRef)(!1),
          Z = (0, o.useRef)(null),
          {
            searchTerm: Y,
            filteredOptions: J,
            clearSearchTerm: X,
            changeSearchTerm: Q,
          } = (0, _.W)({ options: M, searchable: E, searchValue: t, searchPredicate: L, onSearchChange: R }),
          ee = !E || !!K || !R || M.some((e) => !("options" in e) || e.options.length > 0),
          et = ee || !!Y.trim(),
          en = (c ?? B) && et,
          el = (0, _.m)({
            options: M,
            filteredOptions: J,
            open: en,
            selectedValue: j ? A[0] : A,
            searchTerm: Y,
            pagination: I,
          }),
          { searchInputProps: er, handleKeyDown: ea, focus: eo } = el,
          ei = er.ref,
          es = (e) => {
            let t = (void 0 === e ? !en : e) && et
            if (t === en) return
            let l = !!$.current?.contains(document.activeElement)
            ;(t || X(),
              void 0 === c && W(t),
              d?.(t),
              t ||
                setTimeout(() => {
                  let e = document.activeElement,
                    t = !!$.current?.contains(e),
                    r = l && e === document.body
                  ;(t || r) &&
                    ((H.current = !0), document.getElementById(n)?.focus({ preventScroll: !0 }), (H.current = !1))
                }))
          }
        return (
          (0, s.r)(en, () => {
            es(!1)
          }),
          (0, l.jsxs)(a.bL, {
            open: en,
            onOpenChange: (e) => {
              ;(r && e) || es(e)
            },
            modal: !1,
            children: [
              E
                ? (0, l.jsx)(a.Mz, {
                    asChild: !0,
                    children: (0, l.jsx)("div", {
                      ref: F,
                      className: C.A.SearchControl,
                      "data-block": w ? "" : void 0,
                      onClickCapture: v,
                      children: (0, l.jsx)(z, {
                        ariaProps: e,
                        searchInputProps: er,
                        searchTerm: Y,
                        onOpen: () => {
                          H.current || es(!0)
                        },
                        onKeyDown: (e) => {
                          if (en && K && "Tab" === e.key && !e.shiftKey) {
                            let t = $.current?.querySelector("[data-select-footer]")
                            for (let n of Array.from(
                              t?.querySelectorAll(
                                "a[href], button, input, select, textarea, [tabindex], [contenteditable='true']",
                              ) ?? [],
                            ).filter(
                              (e) =>
                                e.tabIndex >= 0 &&
                                !e.matches(":disabled, input[type='hidden']") &&
                                !e.closest("[hidden], [inert]"),
                            ))
                              if ((n.focus(), n.ownerDocument.activeElement === n)) {
                                ;((Z.current = n), e.preventDefault())
                                return
                              }
                          }
                          en || ("ArrowDown" !== e.key && "ArrowUp" !== e.key)
                            ? en && ea(e)
                            : (e.preventDefault(), es(!0))
                        },
                        onChange: (e) => {
                          let t = ee || !!e.trim()
                          en && !t ? es(!1) : (Q(e), void 0 === c && W(t), !en && t && d?.(!0))
                        },
                      }),
                    }),
                  })
                : (0, l.jsx)(a.l9, { asChild: !0, children: (0, l.jsx)(P, { ariaProps: e, onOpenChange: es }) }),
              (0, l.jsx)(a.ZL, {
                forceMount: !0,
                container: q,
                children: (0, l.jsx)(S.F, {
                  className: C.A.Menu,
                  enterDuration: 350,
                  exitDuration: 200,
                  children:
                    en &&
                    (0, l.jsx)(
                      a.UC,
                      {
                        onKeyDownCapture: (e) => {
                          "Tab" === e.key &&
                            e.shiftKey &&
                            e.target === Z.current &&
                            (ei.current?.focus(), e.preventDefault(), e.stopPropagation())
                        },
                        ref: $,
                        forceMount: !0,
                        className: C.A.MenuList,
                        side: u,
                        sideOffset: 5,
                        align: f,
                        alignOffset: m,
                        avoidCollisions: h,
                        collisionPadding: { bottom: 30, top: 30 },
                        onOpenAutoFocus: (e) => {
                          ;(e.preventDefault(), eo())
                        },
                        onCloseAutoFocus: g.iB,
                        onEscapeKeyDown: g.iB,
                        onInteractOutside: (e) => {
                          e.target instanceof Node && F.current?.contains(e.target) && e.preventDefault()
                        },
                        onMouseDown: (e) => {
                          E &&
                            !(e.target instanceof Element && e.target.closest("[data-select-footer]")) &&
                            e.preventDefault()
                        },
                        style: (0, g.mW)({
                          scale: i.N.pressable ? void 0 : "1",
                          "select-list-width": x,
                          "select-list-min-width": b,
                          "select-list-max-width": y,
                        }),
                        children: (0, l.jsxs)("div", {
                          className: C.A.MenuInner,
                          onKeyDown: ea,
                          tabIndex: E ? -1 : 0,
                          children: [
                            (0, l.jsx)(k.U, {
                              state: el,
                              options: J,
                              value: A,
                              searchable: E,
                              searchTerm: Y,
                              emptyMessage: T,
                              pagination: I,
                              OptionView: V,
                              optionClassName: U,
                              optionIndicatorPosition: G,
                              onSelect: (e, t) => {
                                ;(D.current(e, j && t), j ? E && Q("") : es(!1))
                              },
                            }),
                            (0, l.jsx)(O, { onClose: () => es(!1) }),
                          ],
                        }),
                      },
                      "dropdown",
                    ),
                }),
              }),
            ],
          })
        )
      },
      z = ({ ariaProps: e, searchInputProps: t, searchTerm: n, onChange: a, onOpen: i, onKeyDown: s }) => {
        let {
            triggerId: c,
            id: d,
            name: u,
            required: g,
            value: p,
            multiple: b,
            selectedOptions: y,
            getTagRemoveLabel: w,
            size: v,
            pill: S,
            variant: k,
            disabled: A,
            invalid: _,
            loading: M,
            loadingPlaceholder: I,
            placeholder: E,
            searchPlaceholder: L,
            triggerClassName: P,
            opticallyAlign: R,
            TriggerStartIcon: K,
            TriggerView: D,
            clearable: T,
            onSelectRef: z,
            endAdornment: O,
          } = N(),
          V = t.ref,
          U = y[0],
          G = !b && !n && null != U,
          B = (0, o.useId)(),
          W = {
            ...e,
            ...t,
            id: c,
            className: (0, r.A)(P, "ghost" === k && C.A.SearchGhost),
            size: v,
            pill: S,
            variant: "ghost" === k ? "outline" : k,
            disabled: A || M,
            invalid: _,
            opticallyAlign: R,
            value: n,
            placeholder: M ? I : L || E,
            onChange: (e) => a(e.target.value),
            onFocus: i,
            onClick: i,
            onKeyDown: s,
            "aria-busy": M || void 0,
            endAdornment: O,
          }
        return (0, l.jsxs)(l.Fragment, {
          children: [
            b
              ? (0, l.jsx)(j, {
                  ...W,
                  tags: y,
                  getRemoveLabel: w,
                  onRemoveTag: (e) => z.current(e, !0),
                  startAdornment: K ? (0, l.jsx)(K, {}) : void 0,
                })
              : (0, l.jsx)(x.p, {
                  ...W,
                  inputClassName: C.A.SearchInput,
                  onKeyDown: (e) => {
                    if (
                      "Backspace" === e.key &&
                      T &&
                      G &&
                      !e.nativeEvent.isComposing &&
                      !e.altKey &&
                      !e.ctrlKey &&
                      !e.metaKey
                    ) {
                      ;(e.preventDefault(), z.current({ value: "", label: "" }))
                      return
                    }
                    s(e)
                  },
                  placeholder: G ? "" : W.placeholder,
                  "aria-describedby": [e["aria-describedby"], G ? B : void 0].filter(Boolean).join(" ") || void 0,
                  startAdornment: G
                    ? (0, l.jsx)("span", {
                        id: B,
                        className: C.A.SearchSelection,
                        role: "presentation",
                        onClick: A || M ? void 0 : i,
                        children: (0, l.jsx)(D, { ...U }),
                      })
                    : K
                      ? (0, l.jsx)(K, {})
                      : (0, l.jsx)(m.v, { width: 16, height: 16, className: "fill-secondary" }),
                  endAdornment:
                    T && y.length > 0
                      ? (0, l.jsx)(f.$, {
                          color: "secondary",
                          variant: "ghost",
                          size: "3xs",
                          uniform: !0,
                          "aria-label": "Clear current value",
                          disabled: A || M,
                          onClick: () => {
                            ;(z.current({ value: "", label: "" }), a(""), V.current?.focus())
                          },
                          children: (0, l.jsx)(h.X, {}),
                        })
                      : O,
                }),
            (u || d) &&
              (0, l.jsx)("input", {
                id: d,
                name: u,
                value: b ? (p[0] ?? "") : p,
                required: g,
                tabIndex: -1,
                inert: !0,
                "aria-hidden": "true",
                className: "sr-only",
                onChange: () => {},
                onFocus: () => V.current?.focus(),
              }),
          ],
        })
      },
      O = ({ onClose: e }) => {
        let { actions: t, footer: n } = N()
        return 0 !== t.length || n
          ? (0, l.jsxs)("div", {
              className: C.A.ActionsContainer,
              children: [
                n ? (0, l.jsx)(k.G, { children: n }) : null,
                t.map((t) => (0, l.jsx)(V, { ...t, onClose: e }, t.id)),
              ],
            })
          : null
      },
      V = ({ id: e, label: t, Icon: n, className: a, onClose: o }) => {
        let { onActionSelect: i } = N(),
          s = () => {
            ;(i(e), o())
          }
        return (0, l.jsx)("div", {
          className: C.A.Action,
          onPointerUp: s,
          onKeyDown: (e) => {
            switch (e.key) {
              case "Tab":
                break
              case "Enter":
              case " ":
                ;(e.stopPropagation(), s())
                break
              default:
                e.stopPropagation()
            }
          },
          tabIndex: 0,
          children: (0, l.jsxs)("div", {
            className: (0, r.A)(C.A.ActionInner, a),
            children: [n && (0, l.jsx)(n, { role: "presentation" }), t],
          }),
        })
      }
  },
  toKG(e, t, n) {
    n.d(
      t,
      {},
      {
        N: function (e) {
          return new URL("/codex/desktop-session", e?.trim() || "https://chatgpt.com").toString()
        },
      },
    )
  },
  zTZF(e, t, n) {
    n.d(t, { OnboardingLoginPage: () => th })
    var l = n("alUj"),
      r = n("niyd"),
      a = n("iRMi"),
      o = n("V6y6"),
      i = n("fo2r"),
      s = n("meUz"),
      c = n("AApV"),
      d = n("VsZQ"),
      u = n("Uokk"),
      g = n("To5n"),
      f = n("GLfw"),
      p = n("CfsC"),
      m = n("w0gB"),
      h = n("ZHMx"),
      x = n("Wd6S"),
      b = n("VloC"),
      y = n("ld84"),
      w = n("h6fL"),
      v = n("ygO2"),
      j = n("fUne"),
      S = n("mUDD"),
      k = n("Ot7V"),
      A = n("RNul"),
      _ = n("SGsN"),
      C = n("nlNF"),
      M = n("v9XN"),
      N = n("DIsA"),
      I = n("bdDz"),
      E = n("yGJW"),
      L = n("GaA7"),
      P = n("OWtl"),
      R = n("kfGJ"),
      K = n("D1V6"),
      D = n("hZax"),
      T = n("sMz9"),
      z = n("v2mk"),
      O = n("SzCH"),
      V = n("vvrk"),
      U = n("nsuH"),
      G = n("HgLj")
    let B = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } },
      W = { up: "down", down: "up", left: "right", right: "left" }
    function $(e) {
      let t,
        n,
        a,
        o,
        i,
        s,
        d,
        u,
        g,
        f,
        p,
        m,
        h,
        x,
        b,
        y = (0, r.c)(22),
        { onExit: w, audioContextRef: v } = e,
        j = (0, c.useRef)(null),
        S = (0, c.useRef)(null),
        k = (0, c.useRef)(null)
      y[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (y[0] = t)) : (t = y[0])
      let A = (0, c.useRef)(t)
      y[1] === Symbol.for("react.memo_cache_sentinel") ? ((n = { x: 0, y: 0 }), (y[1] = n)) : (n = y[1])
      let _ = (0, c.useRef)(n),
        C = (0, c.useRef)("right"),
        M = (0, c.useRef)("right")
      y[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = { columns: 12, rows: 12, cellSize: 18, width: 216, height: 216 }), (y[2] = a))
        : (a = y[2])
      let N = (0, c.useRef)(a),
        I = (0, c.useRef)(null),
        E = (0, c.useEffectEvent)(w)
      y[3] !== v
        ? ((o = (e, t, n) => {
            if (null == v.current) return
            let l = v.current
            "suspended" === l.state && l.resume()
            let r = t / 1e3,
              a = l.createOscillator(),
              o = l.createGain()
            ;((a.type = n),
              (a.frequency.value = e),
              o.gain.setValueAtTime(1e-4, l.currentTime),
              o.gain.exponentialRampToValueAtTime(0.18, l.currentTime + 0.01),
              o.gain.exponentialRampToValueAtTime(1e-4, l.currentTime + r),
              a.connect(o),
              o.connect(l.destination),
              a.start(),
              a.stop(l.currentTime + r),
              (a.onended = () => {
                ;(a.disconnect(), o.disconnect())
              }))
          }),
          (y[3] = v),
          (y[4] = o))
        : (o = y[4])
      let L = (0, c.useEffectEvent)(o)
      y[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((i = () => {
            null != k.current && (window.clearInterval(k.current), (k.current = null))
          }),
          (y[5] = i))
        : (i = y[5])
      let P = i
      y[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = () => {
            if (I.current) return I.current
            let e = j.current
            if (null == e) return { snake: "#ffffff", food: "#f97316" }
            let t = getComputedStyle(e).color || "#ffffff",
              n = getComputedStyle(document.documentElement),
              l = {
                snake: t,
                food:
                  n.getPropertyValue("--color-chart-red").trim() ||
                  n.getPropertyValue("--color-chart-orange").trim() ||
                  "#f97316",
              }
            return ((I.current = l), l)
          }),
          (y[6] = s))
        : (s = y[6])
      let R = s
      y[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = () => {
            if (null == j.current) return null
            let e = Math.max(1, Math.floor(window.devicePixelRatio || 1))
            ;((j.current.width = Math.max(1, Math.floor(N.current.width * e))),
              (j.current.height = Math.max(1, Math.floor(N.current.height * e))),
              (j.current.style.width = `${N.current.width}px`),
              (j.current.style.height = `${N.current.height}px`))
            let t = j.current.getContext("2d")
            return null == t ? null : (t.setTransform(e, 0, 0, e, 0, 0), (t.imageSmoothingEnabled = !1), t)
          }),
          (y[7] = d))
        : (d = y[7])
      let K = d
      y[8] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = (e) => {
            let t = { x: Math.floor(Math.random() * N.current.columns), y: Math.floor(Math.random() * N.current.rows) }
            for (; e.some((e) => e.x === t.x && e.y === t.y);)
              t = { x: Math.floor(Math.random() * N.current.columns), y: Math.floor(Math.random() * N.current.rows) }
            return t
          }),
          (y[8] = u))
        : (u = y[8])
      let D = u
      y[9] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = () => {
            let e = K()
            if (null == e) return
            let t = R()
            for (let n of (e.clearRect(0, 0, N.current.width, N.current.height), (e.fillStyle = t.snake), A.current))
              e.fillRect(n.x * N.current.cellSize, n.y * N.current.cellSize, N.current.cellSize, N.current.cellSize)
            ;((e.fillStyle = t.food),
              e.fillRect(
                _.current.x * N.current.cellSize,
                _.current.y * N.current.cellSize,
                N.current.cellSize,
                N.current.cellSize,
              ))
          }),
          (y[9] = g))
        : (g = y[9])
      let T = g,
        O = (0, c.useEffectEvent)(T)
      y[10] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = () => {
            let e, t
            if (null == S.current) return
            let n = Math.max(1, S.current.clientWidth),
              l = Math.max(1, S.current.clientHeight)
            if (n === N.current.width && l === N.current.height && A.current.length > 0) return
            let r = Math.min(n, l),
              a = r / Math.max(12, Math.floor(r / 18))
            ;((N.current = {
              columns: Math.max(12, Math.floor(n / a)),
              rows: Math.max(12, Math.floor(l / a)),
              cellSize: a,
              width: n,
              height: l,
            }),
              (e = Math.floor(N.current.columns / 2)),
              (A.current = [
                { x: e, y: (t = Math.floor(N.current.rows / 2)) },
                { x: e - 1, y: t },
                { x: e - 2, y: t },
              ]),
              (C.current = "right"),
              (M.current = "right"),
              (_.current = D(A.current)),
              T())
          }),
          (y[10] = f))
        : (f = y[10])
      let V = f,
        $ = (0, c.useEffectEvent)(V),
        F = (0, U.wY)(V)
      return (
        y[11] !== O || y[12] !== E || y[13] !== L || y[14] !== $
          ? ((p = () => {
              $()
              let e = (e) => {
                let t = null
                ;((0, z.E)(e.key, "ArrowUp", "w", "W")
                  ? (t = "up")
                  : (0, z.E)(e.key, "ArrowDown", "s", "S")
                    ? (t = "down")
                    : (0, z.E)(e.key, "ArrowLeft", "a", "A")
                      ? (t = "left")
                      : (0, z.E)(e.key, "ArrowRight", "d", "D") && (t = "right"),
                  null == t || (e.preventDefault(), W[C.current] !== t && (M.current = t)))
              }
              return (
                window.addEventListener("keydown", e),
                (k.current = window.setInterval(() => {
                  let e = A.current,
                    t = e[0],
                    n = M.current,
                    l = B[n],
                    r = { x: t.x + l.x, y: t.y + l.y }
                  if (r.x < 0 || r.y < 0 || r.x >= N.current.columns || r.y >= N.current.rows) {
                    ;(P(), L(140, 220, "sawtooth"), E())
                    return
                  }
                  let a = r.x === _.current.x && r.y === _.current.y
                  if ((a ? e : e.slice(0, -1)).some((e) => e.x === r.x && e.y === r.y)) {
                    ;(P(), L(160, 220, "sawtooth"), E())
                    return
                  }
                  let o = a ? [r, ...e] : [r, ...e.slice(0, -1)]
                  ;((A.current = o), (C.current = n), a && ((_.current = D(o)), L(660, 120, "square")), O())
                }, 120)),
                () => {
                  ;(P(), window.removeEventListener("keydown", e))
                }
              )
            }),
            (y[11] = O),
            (y[12] = E),
            (y[13] = L),
            (y[14] = $),
            (y[15] = p))
          : (p = y[15]),
        y[16] === Symbol.for("react.memo_cache_sentinel") ? ((m = []), (y[16] = m)) : (m = y[16]),
        (0, c.useEffect)(p, m),
        y[17] !== F ? ((h = (0, G.P)(S, F)), (y[17] = F), (y[18] = h)) : (h = y[18]),
        y[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, l.jsx)("canvas", { className: "h-full w-full text-default", ref: j })), (y[19] = x))
          : (x = y[19]),
        y[20] !== h
          ? ((b = (0, l.jsx)("div", { ref: h, className: "h-full w-full", children: x })), (y[20] = h), (y[21] = b))
          : (b = y[21]),
        b
      )
    }
    var F = n("ztxw"),
      q = n("elzr"),
      H = n("H5Qk"),
      Z = n("bVeK"),
      Y = n.p + "assets/c41ab3a754ce.svg",
      J = n("Wl9D"),
      X = n("aqd9"),
      Q = n("T1PX"),
      ee = n.p + "assets/ac32a15625d4.svg",
      et = n("nucZ")
    n("V8uZ")
    function en(e) {
      let t,
        n,
        a,
        o,
        i,
        s,
        d,
        u,
        g,
        f,
        p,
        m,
        h,
        x = (0, r.c)(31),
        { source: b, target: y, connector: w } = e,
        v = (0, Q.I)(),
        [j, S] = (0, c.useState)(v),
        [k, A] = (0, c.useState)(v)
      ;(x[0] !== v || x[1] !== j
        ? ((t = () => {
            if (!j || v) return
            let e = setTimeout(() => A(!0), 150)
            return () => clearTimeout(e)
          }),
          (n = [j, v]),
          (x[0] = v),
          (x[1] = j),
          (x[2] = t),
          (x[3] = n))
        : ((t = x[2]), (n = x[3])),
        (0, c.useEffect)(t, n),
        x[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = { position: "relative", width: 170.5, height: 48, flexShrink: 0 }), (x[4] = a))
          : (a = x[4]),
        x[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = {
              position: "absolute",
              left: "50%",
              top: "50%",
              marginLeft: -24,
              marginTop: -24,
              width: 48,
              height: 48,
              display: "grid",
              placeItems: "center",
              zIndex: 2,
            }),
            (x[5] = o))
          : (o = x[5]),
        x[6] !== v ? ((i = !v && { x: 0 }), (x[6] = v), (x[7] = i)) : (i = x[7]),
        x[8] === Symbol.for("react.memo_cache_sentinel") ? ((s = { x: -61.25 }), (x[8] = s)) : (s = x[8]))
      let _ = 0.5 * !v
      return (
        x[9] === Symbol.for("react.memo_cache_sentinel") ? ((d = [0.4, 0, 0.2, 1]), (x[9] = d)) : (d = x[9]),
        x[10] !== _ ? ((u = { duration: _, ease: d }), (x[10] = _), (x[11] = u)) : (u = x[11]),
        x[12] !== j
          ? ((g = (e) => {
              let { x: t } = e
              !j && "number" == typeof t && t <= -60.75 && S(!0)
            }),
            (x[12] = j),
            (x[13] = g))
          : (g = x[13]),
        x[14] !== b || x[15] !== g || x[16] !== i || x[17] !== u
          ? ((f = (0, l.jsx)(et.P.div, { style: o, initial: i, animate: s, transition: u, onUpdate: g, children: b })),
            (x[14] = b),
            (x[15] = g),
            (x[16] = i),
            (x[17] = u),
            (x[18] = f))
          : (f = x[18]),
        x[19] !== v || x[20] !== y || x[21] !== j
          ? ((p =
              (j || v) &&
              (0, l.jsx)(et.P.div, {
                style: {
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  marginLeft: -24,
                  marginTop: -24,
                  width: 48,
                  height: 48,
                  display: "grid",
                  placeItems: "center",
                  zIndex: 1,
                },
                initial: !v && { scale: 0, opacity: 0, x: 61.25 },
                animate: { scale: v ? 1 : [0, 1.1, 1], opacity: 1, x: 61.25 },
                transition: { duration: 0.3 * !v, ease: "easeOut" },
                children: y,
              })),
            (x[19] = v),
            (x[20] = y),
            (x[21] = j),
            (x[22] = p))
          : (p = x[22]),
        x[23] !== w || x[24] !== k || x[25] !== v
          ? ((m =
              (k || v) &&
              (0, l.jsx)("div", {
                style: { position: "absolute", inset: 0, display: "grid", placeItems: "center" },
                children: (0, l.jsx)(et.P.div, {
                  initial: !v && { opacity: 0, y: 12, scale: 0.9 },
                  animate: { opacity: 1, y: 0, scale: 1 },
                  transition: v ? { duration: 0 } : { type: "spring", stiffness: 360, damping: 26 },
                  children: w,
                }),
              })),
            (x[23] = w),
            (x[24] = k),
            (x[25] = v),
            (x[26] = m))
          : (m = x[26]),
        x[27] !== f || x[28] !== p || x[29] !== m
          ? ((h = (0, l.jsxs)("div", { "aria-hidden": "true", style: a, children: [f, p, m] })),
            (x[27] = f),
            (x[28] = p),
            (x[29] = m),
            (x[30] = h))
          : (h = x[30]),
        h
      )
    }
    var el = n.p + "assets/e51e44bbaeb5.svg"
    function er(e) {
      let t,
        n,
        a,
        o,
        i,
        s = (0, r.c)(13),
        { target: c, openaiLogoSize: d } = e,
        u = (0, Q.I)()
      s[0] !== d
        ? ((t = (0, l.jsx)("img", { alt: "", className: "invert-5 dark:invert-95", width: d, height: d, src: ee })),
          (s[0] = d),
          (s[1] = t))
        : (t = s[1])
      let g = u ? void 0 : "opacity-24"
      return (
        s[2] !== g ? ((n = (0, l.jsx)("img", { alt: "", className: g, src: el })), (s[2] = g), (s[3] = n)) : (n = s[3]),
        s[4] !== u
          ? ((a = u ? null : (0, l.jsx)("span", { ref: X.d, className: "dots-Qf_9QK" })), (s[4] = u), (s[5] = a))
          : (a = s[5]),
        s[6] !== n || s[7] !== a
          ? ((o = (0, l.jsxs)("span", { className: "relative block", children: [n, a] })),
            (s[6] = n),
            (s[7] = a),
            (s[8] = o))
          : (o = s[8]),
        s[9] !== t || s[10] !== o || s[11] !== c
          ? ((i = (0, l.jsx)(en, { source: t, target: c, connector: o })),
            (s[9] = t),
            (s[10] = o),
            (s[11] = c),
            (s[12] = i))
          : (i = s[12]),
        i
      )
    }
    function ea(e) {
      let t,
        n,
        a,
        o,
        i,
        s,
        c,
        d = (0, r.c)(21),
        {
          providerLogo: u,
          openaiLogoSize: g,
          title: f,
          errorMessage: p,
          children: m,
          backLabel: h,
          backDisabled: x,
          onBack: b,
        } = e
      return (
        d[0] !== g || d[1] !== u
          ? ((t = (0, l.jsx)(er, { target: u, openaiLogoSize: g })), (d[0] = g), (d[1] = u), (d[2] = t))
          : (t = d[2]),
        d[3] !== f
          ? ((n = (0, l.jsx)("h1", {
              className: "w-full text-center text-xl leading-9 font-normal text-default",
              children: f,
            })),
            (d[3] = f),
            (d[4] = n))
          : (n = d[4]),
        d[5] !== t || d[6] !== n
          ? ((a = (0, l.jsxs)("div", {
              className: "flex w-full shrink-0 flex-col items-center gap-4 select-none",
              children: [t, n],
            })),
            (d[5] = t),
            (d[6] = n),
            (d[7] = a))
          : (a = d[7]),
        d[8] !== p
          ? ((o =
              null != p
                ? (0, l.jsx)("p", {
                    role: "alert",
                    className: "text-center text-[14px] leading-5 font-normal text-codex-description",
                    children: p,
                  })
                : null),
            (d[8] = p),
            (d[9] = o))
          : (o = d[9]),
        d[10] !== x || d[11] !== h || d[12] !== b
          ? ((i = (0, l.jsx)(v.$, {
              className: "w-full shrink-0 justify-center",
              color: "ghostTertiary",
              size: "large",
              type: "button",
              disabled: x,
              onClick: b,
              children: h,
            })),
            (d[10] = x),
            (d[11] = h),
            (d[12] = b),
            (d[13] = i))
          : (i = d[13]),
        d[14] !== m || d[15] !== o || d[16] !== i
          ? ((s = (0, l.jsxs)("div", { className: "flex min-h-0 w-full flex-col gap-3", children: [o, m, i] })),
            (d[14] = m),
            (d[15] = o),
            (d[16] = i),
            (d[17] = s))
          : (s = d[17]),
        d[18] !== a || d[19] !== s
          ? ((c = (0, l.jsx)("div", {
              className: "flex h-full w-full justify-center overflow-y-auto bg-surface px-6 py-4 text-default",
              children: (0, l.jsxs)("div", {
                className: "my-auto flex max-h-full w-full max-w-lg shrink-0 flex-col items-center gap-8",
                children: [a, s],
              }),
            })),
            (d[18] = a),
            (d[19] = s),
            (d[20] = c))
          : (c = d[20]),
        c
      )
    }
    let eo = ["profile", "accessKeys", "apiKey"]
    function ei(e) {
      let t,
        n = (0, r.c)(60),
        {
          detectedCredentials: a,
          supportsAwsCredentials: o,
          supportsAccessKeys: i,
          isDetecting: s,
          isSubmitting: g,
          errorMessage: f,
          onBack: p,
          onClearError: m,
          onDetectCredentials: h,
          onSubmit: x,
        } = e,
        b = (0, d.A)(),
        y = (0, c.useId)(),
        w = (0, c.useId)(),
        [j, S] = (0, c.useState)(null),
        [k, A] = (0, c.useState)(null),
        [_, C] = (0, c.useState)(""),
        [M, N] = (0, c.useState)(""),
        [I, E] = (0, c.useState)(""),
        [L, P] = (0, c.useState)(""),
        [R, K] = (0, c.useState)(""),
        [D, T] = (0, c.useState)(""),
        z = o && s,
        O = a?.activeProfile ?? "default"
      if (
        n[0] !== I ||
        n[1] !== D ||
        n[2] !== a ||
        n[3] !== w ||
        n[4] !== k ||
        n[5] !== f ||
        n[6] !== b ||
        n[7] !== z ||
        n[8] !== g ||
        n[9] !== y ||
        n[10] !== p ||
        n[11] !== m ||
        n[12] !== h ||
        n[13] !== x ||
        n[14] !== O ||
        n[15] !== _ ||
        n[16] !== M ||
        n[17] !== L ||
        n[18] !== j ||
        n[19] !== R ||
        n[20] !== i ||
        n[21] !== o
      ) {
        let e,
          r,
          s,
          c,
          d,
          V,
          U,
          G,
          B = a?.profiles.slice().sort((e, t) => Number(t.name === O) - Number(e.name === O)),
          W =
            B?.find((e) => {
              let { name: t } = e
              return t === k
            }) ?? B?.[0],
          $ = (null != B && B.length > 0) || a?.environmentCredentialsAvailable === !0,
          F = o ? (j ?? ($ ? null : "profile")) : "apiKey"
        n[23] !== m
          ? ((e = (e) => {
              ;(m(), S(e))
            }),
            (n[23] = m),
            (n[24] = e))
          : (e = n[24])
        let H = e
        ;(n[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)("img", { alt: "", className: "w-12 dark:hue-rotate-180 dark:invert", src: Y })),
            (n[25] = r))
          : (r = n[25]),
          n[26] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.bedrock.title",
                defaultMessage: "Set up Amazon Bedrock",
              })),
              (n[26] = s))
            : (s = n[26]),
          n[27] === Symbol.for("react.memo_cache_sentinel")
            ? ((c = (0, l.jsx)(u.A, { id: "electron.onboarding.login.bedrock.back", defaultMessage: "Back" })),
              (n[27] = c))
            : (c = n[27]),
          n[28] !== $ || n[29] !== F || n[30] !== p || n[31] !== H || n[32] !== o
            ? ((d = () => {
                ;(H(null), (null != F && o && $) || p())
              }),
              (n[28] = $),
              (n[29] = F),
              (n[30] = p),
              (n[31] = H),
              (n[32] = o),
              (n[33] = d))
            : (d = n[33]),
          n[34] !== z
            ? ((V = z
                ? (0, l.jsx)("p", {
                    className: "text-center text-[14px] leading-5 font-normal text-codex-description select-none",
                    children: (0, l.jsx)(u.A, {
                      id: "electron.onboarding.login.bedrock.detecting",
                      defaultMessage: "Checking for AWS credentials\u2026",
                    }),
                  })
                : null),
              (n[34] = z),
              (n[35] = V))
            : (V = n[35]),
          n[36] !== a || n[37] !== f || n[38] !== $ || n[39] !== z || n[40] !== o
            ? ((U =
                z || !o || null == a || null != f || $
                  ? null
                  : (0, l.jsx)("p", {
                      className: "text-center text-[14px] leading-5 font-normal text-codex-description select-none",
                      children: (0, l.jsx)(u.A, {
                        id: "electron.onboarding.login.bedrock.noCredentials",
                        defaultMessage: "No AWS credentials found",
                      }),
                    })),
              (n[36] = a),
              (n[37] = f),
              (n[38] = $),
              (n[39] = z),
              (n[40] = o),
              (n[41] = U))
            : (U = n[41]),
          n[42] !== I ||
          n[43] !== D ||
          n[44] !== b ||
          n[45] !== z ||
          n[46] !== g ||
          n[47] !== F ||
          n[48] !== y ||
          n[49] !== m ||
          n[50] !== h ||
          n[51] !== x ||
          n[52] !== _ ||
          n[53] !== M ||
          n[54] !== L ||
          n[55] !== R ||
          n[56] !== H ||
          n[57] !== i ||
          n[58] !== o
            ? ((G =
                z || null == F
                  ? null
                  : (0, l.jsxs)("form", {
                      className: "flex w-full flex-col gap-4",
                      onChange: m,
                      onSubmit: (e) => {
                        switch ((e.preventDefault(), F)) {
                          case "profile":
                            x({ method: F, profile: _.trim(), region: M.trim() })
                            break
                          case "accessKeys":
                            x({
                              method: F,
                              accessKeyId: I,
                              secretAccessKey: L,
                              sessionToken: 0 === R.trim().length ? null : R,
                              region: M.trim(),
                            })
                            break
                          case "environment":
                            x({ method: F, region: M.trim() })
                            break
                          case "apiKey":
                            x({ method: F, apiKey: D, region: M.trim() })
                        }
                      },
                      children: [
                        o && "environment" !== F
                          ? (0, l.jsxs)("div", {
                              className: "flex flex-col gap-2 border-b border-default pb-4",
                              children: [
                                (0, l.jsx)("span", {
                                  id: y,
                                  className: "text-sm text-default select-none",
                                  children: (0, l.jsx)(u.A, {
                                    id: "electron.onboarding.login.bedrock.method.label",
                                    defaultMessage: "Choose sign-in method",
                                  }),
                                }),
                                (0, l.jsx)(q.Select, {
                                  "aria-labelledby": y,
                                  disabled: g,
                                  size: "3xl",
                                  value: F,
                                  options: eo
                                    .filter((e) => "accessKeys" !== e || i)
                                    .map((e) => ({ value: e, label: b.formatMessage(ec[e]) })),
                                  onChange: (e) => {
                                    let { value: t } = e
                                    return H(t)
                                  },
                                }),
                              ],
                            })
                          : null,
                        "profile" === F
                          ? (0, l.jsx)(J.P, {
                              value: _,
                              onChange: C,
                              children: (0, l.jsx)(u.A, {
                                id: "electron.onboarding.login.bedrock.profile.label",
                                defaultMessage: "AWS profile",
                              }),
                            })
                          : null,
                        "accessKeys" === F
                          ? (0, l.jsxs)(l.Fragment, {
                              children: [
                                (0, l.jsx)(J.P, {
                                  placeholder: b.formatMessage({
                                    id: "electron.onboarding.login.bedrock.accessKeyId.placeholder",
                                    defaultMessage: "e.g. AKIAIOSFODNN7EXAMPLE",
                                  }),
                                  value: I,
                                  onChange: E,
                                  children: (0, l.jsx)(u.A, {
                                    id: "electron.onboarding.login.bedrock.accessKeyId.label",
                                    defaultMessage: "AWS access key ID",
                                  }),
                                }),
                                (0, l.jsx)(J.P, {
                                  type: "password",
                                  placeholder: b.formatMessage({
                                    id: "electron.onboarding.login.bedrock.secretAccessKey.placeholder",
                                    defaultMessage: "40-character secret access key",
                                  }),
                                  value: L,
                                  onChange: P,
                                  children: (0, l.jsx)(u.A, {
                                    id: "electron.onboarding.login.bedrock.secretAccessKey.label",
                                    defaultMessage: "AWS secret access key",
                                  }),
                                }),
                                (0, l.jsx)(J.P, {
                                  type: "password",
                                  required: !1,
                                  placeholder: b.formatMessage({
                                    id: "electron.onboarding.login.bedrock.sessionToken.placeholder",
                                    defaultMessage: "Add session token, if required",
                                  }),
                                  value: R,
                                  onChange: K,
                                  children: (0, l.jsx)(u.A, {
                                    id: "electron.onboarding.login.bedrock.sessionToken.label",
                                    defaultMessage: "AWS session token (optional)",
                                  }),
                                }),
                              ],
                            })
                          : null,
                        "environment" === F
                          ? (0, l.jsx)("p", {
                              className:
                                "text-center text-[14px] leading-5 font-normal text-codex-description select-none",
                              children: (0, l.jsx)(u.A, {
                                id: "electron.onboarding.login.bedrock.environment.instructions",
                                defaultMessage: "AWS credentials detected. Enter your AWS Region to continue.",
                              }),
                            })
                          : null,
                        "apiKey" === F
                          ? (0, l.jsx)(J.P, {
                              autoFocus: !o,
                              type: "password",
                              placeholder: b.formatMessage({
                                id: "electron.onboarding.login.bedrock.apiKey.placeholder",
                                defaultMessage: "Paste your Amazon Bedrock API key",
                              }),
                              value: D,
                              onChange: T,
                              children: (0, l.jsx)(u.A, {
                                id: "electron.onboarding.login.bedrock.apiKey.label",
                                defaultMessage: "Bedrock API key",
                              }),
                            })
                          : null,
                        (0, l.jsx)(J.P, {
                          autoFocus: "environment" === F,
                          value: M,
                          onChange: N,
                          help: (0, l.jsx)(u.A, {
                            id: "electron.onboarding.login.bedrock.region.example",
                            defaultMessage: "For example, us-east-2",
                          }),
                          children: (0, l.jsx)(u.A, {
                            id: "electron.onboarding.login.bedrock.region.label",
                            defaultMessage: "AWS region",
                          }),
                        }),
                        (0, l.jsxs)("div", {
                          className: "flex w-full flex-col gap-3",
                          children: [
                            (0, l.jsx)(v.$, {
                              className: "w-full justify-center",
                              radius: "full",
                              size: "onboardingAction",
                              type: "submit",
                              disabled:
                                g ||
                                0 === M.trim().length ||
                                ("profile" === F && 0 === _.trim().length) ||
                                ("accessKeys" === F && (0 === I.trim().length || 0 === L.trim().length)) ||
                                ("apiKey" === F && 0 === D.trim().length),
                              loading: g,
                              children: (0, l.jsx)(u.A, {
                                id: "electron.onboarding.login.bedrock.continue",
                                defaultMessage: "Continue",
                              }),
                            }),
                            "environment" === F
                              ? (0, l.jsx)(v.$, {
                                  className: "w-full justify-center",
                                  color: "secondary",
                                  size: "large",
                                  type: "button",
                                  disabled: g,
                                  onClick: () => {
                                    ;(H(null), h())
                                  },
                                  children: (0, l.jsx)(u.A, {
                                    id: "electron.onboarding.login.bedrock.environment.retry",
                                    defaultMessage: "Check for credentials again",
                                  }),
                                })
                              : null,
                          ],
                        }),
                      ],
                    })),
              (n[42] = I),
              (n[43] = D),
              (n[44] = b),
              (n[45] = z),
              (n[46] = g),
              (n[47] = F),
              (n[48] = y),
              (n[49] = m),
              (n[50] = h),
              (n[51] = x),
              (n[52] = _),
              (n[53] = M),
              (n[54] = L),
              (n[55] = R),
              (n[56] = H),
              (n[57] = i),
              (n[58] = o),
              (n[59] = G))
            : (G = n[59]),
          (t = (0, l.jsxs)(ea, {
            providerLogo: r,
            openaiLogoSize: 48,
            title: s,
            errorMessage: f,
            backLabel: c,
            backDisabled: g,
            onBack: d,
            children: [
              V,
              U,
              G,
              z || null != F
                ? null
                : (0, l.jsxs)(l.Fragment, {
                    children: [
                      null != B && null != W
                        ? (0, l.jsxs)("div", {
                            className: "flex w-full flex-col gap-2",
                            children: [
                              (0, l.jsx)("p", {
                                id: w,
                                className: "text-sm font-normal text-default select-none",
                                children: (0, l.jsx)(u.A, {
                                  id: "electron.onboarding.login.bedrock.profiles.detected",
                                  defaultMessage: "AWS profile",
                                }),
                              }),
                              (0, l.jsx)(q.Select, {
                                "aria-labelledby": w,
                                searchEmptyMessage: (0, l.jsx)(u.A, {
                                  id: "electron.onboarding.login.bedrock.profile.noMatches",
                                  defaultMessage: "No matching profiles",
                                }),
                                disabled: g,
                                size: "3xl",
                                value: W.name,
                                options: B.map(es),
                                onChange: (e) => {
                                  let { value: t } = e
                                  ;(m(), A(t))
                                },
                                actions: [
                                  {
                                    id: "other-profile",
                                    Icon: Z.D_h,
                                    label: b.formatMessage({
                                      id: "electron.onboarding.login.bedrock.profile.other",
                                      defaultMessage: "Enter another profile",
                                    }),
                                    onSelect: () => {
                                      ;(C(""), N(""), H("profile"))
                                    },
                                  },
                                ],
                              }),
                              (0, l.jsx)(v.$, {
                                className: "mt-4 w-full justify-center",
                                radius: "full",
                                size: "onboardingAction",
                                disabled: g,
                                loading: g,
                                onClick: () => {
                                  let e = W.region
                                  if (null == e) {
                                    ;(C(W.name), N(""), H("profile"))
                                    return
                                  }
                                  x({ method: "profile", profile: W.name, region: e })
                                },
                                children: (0, l.jsx)(u.A, {
                                  id: "electron.onboarding.login.bedrock.continue",
                                  defaultMessage: "Continue",
                                }),
                              }),
                            ],
                          })
                        : null,
                      a?.environmentCredentialsAvailable === !0
                        ? (0, l.jsx)(v.$, {
                            className: "w-full justify-center",
                            color: null == W ? "primary" : "ghostTertiary",
                            size: null == W ? "large" : "default",
                            disabled: g,
                            onClick: () => {
                              ;(N(a.environmentRegion ?? ""), H("environment"))
                            },
                            children: (0, l.jsx)(u.A, {
                              id: "electron.onboarding.login.bedrock.environment.continue",
                              defaultMessage: "Continue with detected credentials",
                            }),
                          })
                        : null,
                      (0, l.jsx)(v.$, {
                        className: "w-full justify-center",
                        color: "outlineSurface",
                        radius: "full",
                        size: "onboardingAction",
                        disabled: g,
                        onClick: () => {
                          ;(C(W?.name ?? ""), N(null != W ? (W.region ?? "") : (a?.region ?? "")), H("profile"))
                        },
                        children: (0, l.jsx)(u.A, {
                          id: "electron.onboarding.login.bedrock.otherMethods",
                          defaultMessage: "Other AWS sign-in methods",
                        }),
                      }),
                    ],
                  }),
            ],
          })),
          (n[0] = I),
          (n[1] = D),
          (n[2] = a),
          (n[3] = w),
          (n[4] = k),
          (n[5] = f),
          (n[6] = b),
          (n[7] = z),
          (n[8] = g),
          (n[9] = y),
          (n[10] = p),
          (n[11] = m),
          (n[12] = h),
          (n[13] = x),
          (n[14] = O),
          (n[15] = _),
          (n[16] = M),
          (n[17] = L),
          (n[18] = j),
          (n[19] = R),
          (n[20] = i),
          (n[21] = o),
          (n[22] = t))
      } else t = n[22]
      return t
    }
    function es(e) {
      let { name: t, region: n } = e
      return {
        value: t,
        label: t,
        description:
          null == n
            ? void 0
            : (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.bedrock.profile.region",
                defaultMessage: "Region: {region}",
                values: { region: n },
              }),
      }
    }
    let ec = (0, H.YK)({
      profile: { id: "electron.onboarding.login.bedrock.profile.method", defaultMessage: "AWS profile" },
      accessKeys: { id: "electron.onboarding.login.bedrock.accessKeys.method", defaultMessage: "AWS access keys" },
      apiKey: { id: "electron.onboarding.login.bedrock.apiKey.method", defaultMessage: "Bedrock API key" },
    })
    var ed = n("ZjI6"),
      eu = n("iiY7"),
      eg = n("Przp"),
      ef = n("eO2m"),
      ep = n("JyQW"),
      em = n("MrQ5"),
      eh = n("q4Sp"),
      ex = n("vTR8"),
      eb = n("LmJ3"),
      ey = n("ocvj"),
      ew = n("ASxG"),
      ev = n("p4kj"),
      ej = n("B81s"),
      eS = n("uSOC"),
      ek = n("X5YM")
    let eA = ew.Ikc({
      data: ew.Ikc({ config_write_error_code: ew.euz("configValidationError") }),
      message: ew.YjP().min(1),
    })
    class e_ extends Error {}
    let eC = (0, i.vU)(P.u, (e, { scope: t }) => ({
        queryKey: ["config", "onboarding-gateways", R.fI, e],
        staleTime: 0,
        retry: !1,
        queryFn: () => eN(t, e),
      })),
      eM = (0, i.un)(P.u, ({ get: e }) => {
        if (!e(b.uC, "gateway")) return !1
        let t = e(ek.Q, R.fI)
        return "ready" === t.status && (t.api || (e(eC, !1).data?.data.length ?? 0) > 0)
      })
    async function eN(e, t, n) {
      let l = (0, f.ls)(e, R.fI),
        { data: r, defaultProviderId: a, canChangeDefault: o } = await l.sendRequest("modelProvider/list", {}),
        i = t ? null : (n ?? (await l.sendRequest("config/read", { includeLayers: !1, cwd: null }))),
        s = (0, ex.YV)(i?.config.model_providers)
      return {
        data: r.filter(
          ({ id: e, settings: n }) =>
            "customGateway" === n.type && (o || e === a) && (t || !0 === (0, ex.YV)(s[e]).requires_openai_auth),
        ),
        defaultProviderId: a,
        canChangeDefault: o,
      }
    }
    async function eI(e, t) {
      let [n, l] = await Promise.all([(0, f.ls)(e, R.fI).getAccount(), (0, b.fz)(e)])
      if (l?.providerId !== t) throw Error("The selected gateway is not active")
      if ((e.set(b.ql, !1), (0, ev.k)(n))) return "primary"
      if (l.required && "succeeded" !== l.status) {
        await (0, h.$f)(e)
        let n = e.get(b.C4).data
        if (n?.providerId !== t || "succeeded" !== n.status) return "cancelled"
      }
      return (await (0, eS.q)(e, R.fI, !0), "ready")
    }
    function eE(e) {
      let t,
        n,
        a,
        o,
        s,
        g,
        f,
        p,
        m,
        h,
        x,
        b,
        y = (0, r.c)(66),
        { allowApiKey: w, busy: j, onBack: S, onCreate: k, onSelect: A } = e,
        _ = (0, d.A)(),
        { data: C, isError: M, isPending: N, refetch: I } = (0, i._U)(eC, w),
        [E, L] = (0, c.useState)(null),
        [P, R] = (0, c.useState)(!1),
        K = (0, c.useRef)(!1),
        [D, T] = (0, c.useState)(!1)
      y[0] !== C?.data ? ((t = C?.data ?? []), (y[0] = C?.data), (y[1] = t)) : (t = y[1])
      let z = t,
        O = w && C?.canChangeDefault,
        V = P && O
      y[2] !== _ || y[3] !== A || y[4] !== I
        ? ((n = async (e) => {
            L(null)
            try {
              await A(e)
            } catch {
              ;(L(
                _.formatMessage({
                  id: "electron.onboarding.login.gateway.connectError",
                  defaultMessage: "Couldn\u2019t connect. Check your provider configuration and try again.",
                }),
              ),
                I())
            }
          }),
          (y[2] = _),
          (y[3] = A),
          (y[4] = I),
          (y[5] = n))
        : (n = y[5])
      let U = n
      y[6] !== j || y[7] !== _ || y[8] !== k || y[9] !== I || y[10] !== D || y[11] !== U || y[12] !== V
        ? ((a = async (e) => {
            if (V && !j && !D) {
              ;(T(!0), L(null))
              try {
                let t = await k((0, ex.Li)(e))
                ;(R(!1), I(), await U(t))
              } catch (e) {
                e instanceof e_
                  ? L(e.message)
                  : (R(!1),
                    L(
                      _.formatMessage({
                        id: "electron.onboarding.login.gateway.createError",
                        defaultMessage:
                          "Couldn\u2019t confirm the provider was saved. Check the list before adding it again.",
                      }),
                    ),
                    await I())
              }
              T(!1)
            }
          }),
          (y[6] = j),
          (y[7] = _),
          (y[8] = k),
          (y[9] = I),
          (y[10] = D),
          (y[11] = U),
          (y[12] = V),
          (y[13] = a))
        : (a = y[13])
      let G = a
      if (V) {
        let e,
          t,
          n,
          r = j || D
        ;(y[14] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => L(null)), (y[14] = e)) : (e = y[14]),
          y[15] !== G ? ((t = (e) => void G(e)), (y[15] = G), (y[16] = t)) : (t = y[16]),
          y[17] !== r || y[18] !== t
            ? ((n = (0, l.jsx)(eL, { busy: r, onChange: e, onSave: t })), (y[17] = r), (y[18] = t), (y[19] = n))
            : (n = y[19]),
          (o = n))
      } else if (M) {
        let e
        ;(y[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)("p", {
              role: "alert",
              className: "text-center",
              children: (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.gateway.loadError",
                defaultMessage: "Couldn\u2019t load your providers",
              }),
            })),
            (y[20] = e))
          : (e = y[20]),
          (o = e))
      } else if (N) {
        let e
        ;(y[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)("p", {
              role: "status",
              className: "text-center",
              children: (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.gateway.loading",
                defaultMessage: "Loading providers\u2026",
              }),
            })),
            (y[21] = e))
          : (e = y[21]),
          (o = e))
      } else if (0 === z.length) {
        let e
        ;(y[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)("p", {
              className: "text-center text-secondary",
              children: (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.gateway.empty",
                defaultMessage: "No saved providers available",
              }),
            })),
            (y[22] = e))
          : (e = y[22]),
          (o = e))
      } else {
        let e,
          t,
          n,
          r,
          a,
          i = j || D,
          s = j || D
        if (
          (y[23] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.gateway.selectProvider",
                defaultMessage: "Select a model provider",
              })),
              (t = (0, l.jsx)(Z.Aq_, {})),
              (y[23] = e),
              (y[24] = t))
            : ((e = y[23]), (t = y[24])),
          y[25] !== s
            ? ((n = (0, l.jsxs)(v.$, {
                className: "w-full",
                color: "outlineSurface",
                radius: "full",
                size: "onboardingAction",
                disabled: s,
                children: [e, t],
              })),
              (y[25] = s),
              (y[26] = n))
            : (n = y[26]),
          y[27] !== z || y[28] !== U)
        ) {
          let e
          ;(y[30] !== U
            ? ((e = (e) => {
                let { id: t, name: n } = e
                return (0, l.jsx)(
                  em.ms.Item,
                  {
                    SubText: t !== n ? (0, l.jsx)("span", { children: t }) : void 0,
                    onClick: () => void U(t),
                    children: n,
                  },
                  t,
                )
              }),
              (y[30] = U),
              (y[31] = e))
            : (e = y[31]),
            (r = z.map(e)),
            (y[27] = z),
            (y[28] = U),
            (y[29] = r))
        } else r = y[29]
        ;(y[32] !== i || y[33] !== n || y[34] !== r
          ? ((a = (0, l.jsx)(em.Ab, {
              matchTriggerWidth: !0,
              contentMaxHeight: "list",
              disabled: i,
              triggerButton: n,
              children: r,
            })),
            (y[32] = i),
            (y[33] = n),
            (y[34] = r),
            (y[35] = a))
          : (a = y[35]),
          (o = a))
      }
      ;(y[36] === Symbol.for("react.memo_cache_sentinel")
        ? ((s = (0, l.jsx)(eb.s3, { type: "custom", size: "large" })), (y[36] = s))
        : (s = y[36]),
        y[37] !== V
          ? ((g = V
              ? (0, l.jsx)(u.A, {
                  id: "electron.onboarding.login.gateway.createTitle",
                  defaultMessage: "Add a provider",
                })
              : (0, l.jsx)(u.A, {
                  id: "electron.onboarding.login.gateway.title",
                  defaultMessage: "Choose a model provider",
                })),
            (y[37] = V),
            (y[38] = g))
          : (g = y[38]),
        y[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, l.jsx)(u.A, { id: "electron.onboarding.login.gateway.back", defaultMessage: "Back" })),
            (y[39] = f))
          : (f = y[39]))
      let B = j || D
      return (
        y[40] !== S || y[41] !== V
          ? ((p = V
              ? () => {
                  ;((K.current = !0), L(null), R(!1))
                }
              : S),
            (y[40] = S),
            (y[41] = V),
            (y[42] = p))
          : (p = y[42]),
        y[43] !== j || y[44] !== O || y[45] !== M || y[46] !== D || y[47] !== V
          ? ((m =
              V || !O || M
                ? null
                : (0, l.jsxs)(v.$, {
                    ref: (e) => {
                      null != e && K.current && (e.focus(), (K.current = !1))
                    },
                    className: "shrink-0",
                    color: "primary",
                    radius: "full",
                    size: "onboardingAction",
                    disabled: j || D,
                    onClick: () => {
                      ;(L(null), R(!0))
                    },
                    children: [
                      (0, l.jsx)(Z.D_h, {}),
                      (0, l.jsx)(u.A, {
                        id: "electron.onboarding.login.gateway.add",
                        defaultMessage: "Add a new model provider",
                      }),
                    ],
                  })),
            (y[43] = j),
            (y[44] = O),
            (y[45] = M),
            (y[46] = D),
            (y[47] = V),
            (y[48] = m))
          : (m = y[48]),
        y[49] !== j
          ? ((h = j
              ? (0, l.jsx)("p", {
                  role: "status",
                  className: "text-center",
                  children: (0, l.jsx)(u.A, {
                    id: "electron.onboarding.login.gateway.connecting",
                    defaultMessage: "Connecting\u2026",
                  }),
                })
              : null),
            (y[49] = j),
            (y[50] = h))
          : (h = y[50]),
        y[51] !== j || y[52] !== M || y[53] !== I || y[54] !== D || y[55] !== V
          ? ((x =
              !V && M
                ? (0, l.jsx)(v.$, {
                    color: "outlineSurface",
                    radius: "full",
                    disabled: j || D,
                    onClick: () => void I(),
                    children: (0, l.jsx)(u.A, {
                      id: "electron.onboarding.login.gateway.refresh",
                      defaultMessage: "Refresh",
                    }),
                  })
                : null),
            (y[51] = j),
            (y[52] = M),
            (y[53] = I),
            (y[54] = D),
            (y[55] = V),
            (y[56] = x))
          : (x = y[56]),
        y[57] !== o ||
        y[58] !== E ||
        y[59] !== h ||
        y[60] !== x ||
        y[61] !== g ||
        y[62] !== B ||
        y[63] !== p ||
        y[64] !== m
          ? ((b = (0, l.jsxs)(ea, {
              providerLogo: s,
              openaiLogoSize: 28,
              title: g,
              errorMessage: E,
              backLabel: f,
              backDisabled: B,
              onBack: p,
              children: [o, m, h, x],
            })),
            (y[57] = o),
            (y[58] = E),
            (y[59] = h),
            (y[60] = x),
            (y[61] = g),
            (y[62] = B),
            (y[63] = p),
            (y[64] = m),
            (y[65] = b))
          : (b = y[65]),
        b
      )
    }
    function eL(e) {
      let t,
        n,
        a,
        o,
        i,
        s,
        d,
        g,
        f,
        p,
        m = (0, r.c)(30),
        { busy: h, onChange: x, onSave: b } = e,
        [y, w] = (0, c.useState)(eP)
      m[0] !== y ? ((t = (0, ex.T$)(y, "create")), (m[0] = y), (m[1] = t)) : (t = m[1])
      let j = t
      ;(m[2] !== h || m[3] !== y || m[4] !== j.length || m[5] !== b
        ? ((n = (e) => {
            ;(e.preventDefault(), h || 0 !== j.length || b(y))
          }),
          (m[2] = h),
          (m[3] = y),
          (m[4] = j.length),
          (m[5] = b),
          (m[6] = n))
        : (n = m[6]),
        m[7] !== y || m[8] !== x
          ? ((a = (e) => {
              ;(x(), w({ ...y, ...e }))
            }),
            (m[7] = y),
            (m[8] = x),
            (m[9] = a))
          : (a = m[9]),
        m[10] !== h || m[11] !== y || m[12] !== a
          ? ((o = (0, l.jsx)("div", {
              className: "flex flex-col gap-4",
              children: (0, l.jsx)(eh.yA, { autoFocusName: !0, draft: y, disabled: h, onChange: a }),
            })),
            (m[10] = h),
            (m[11] = y),
            (m[12] = a),
            (m[13] = o))
          : (o = m[13]),
        m[14] !== h || m[15] !== o
          ? ((i = (0, l.jsx)("fieldset", { disabled: h, className: "min-w-0", children: o })),
            (m[14] = h),
            (m[15] = o),
            (m[16] = i))
          : (i = m[16]),
        m[17] !== j ? ((s = j.length ? (0, l.jsx)(ey.A, { issues: j }) : null), (m[17] = j), (m[18] = s)) : (s = m[18]))
      let S = j.length > 0 || void 0
      return (
        m[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, l.jsx)(u.A, {
              id: "electron.onboarding.login.gateway.saveAndContinue",
              defaultMessage: "Save and continue",
            })),
            (m[19] = d))
          : (d = m[19]),
        m[20] !== h || m[21] !== S
          ? ((g = (0, l.jsx)(v.$, {
              className: "w-full",
              radius: "full",
              size: "onboardingAction",
              type: "submit",
              loading: h,
              disabled: h,
              "aria-disabled": S,
              children: d,
            })),
            (m[20] = h),
            (m[21] = S),
            (m[22] = g))
          : (g = m[22]),
        m[23] !== s || m[24] !== g
          ? ((f = (0, l.jsx)(ep.m, { content: s, children: g })), (m[23] = s), (m[24] = g), (m[25] = f))
          : (f = m[25]),
        m[26] !== f || m[27] !== n || m[28] !== i
          ? ((p = (0, l.jsxs)("form", {
              className: "group/settings flex flex-col gap-4",
              "data-density": "form",
              onSubmit: n,
              children: [i, f],
            })),
            (m[26] = f),
            (m[27] = n),
            (m[28] = i),
            (m[29] = p))
          : (p = m[29]),
        p
      )
    }
    function eP() {
      return (0, ex.AT)()
    }
    var eR = n("lY20"),
      eK = n("S5i1")
    function eD(e) {
      let t,
        n,
        a,
        o,
        i,
        d,
        g,
        f,
        p,
        m,
        h,
        x,
        b,
        y,
        w = (0, r.c)(33),
        { onBack: j, onSubmit: S } = e
      w[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { projectId: "", location: null, credentialFile: null }), (w[0] = t))
        : (t = w[0])
      let [k, A] = (0, c.useState)(t),
        [_, C] = (0, c.useState)(!1),
        [M, N] = (0, c.useState)(null)
      return (
        w[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)(eR.A, { "aria-hidden": "true", className: "size-full" })), (w[1] = n))
          : (n = w[1]),
        w[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, l.jsx)(u.A, {
              id: "electron.onboarding.login.gcp.title",
              defaultMessage: "Set up Google Cloud",
            })),
            (w[2] = a))
          : (a = w[2]),
        w[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(u.A, { id: "electron.onboarding.login.gcp.back", defaultMessage: "Back" })), (w[3] = o))
          : (o = w[3]),
        w[4] === Symbol.for("react.memo_cache_sentinel") ? ((i = () => N(null)), (w[4] = i)) : (i = w[4]),
        w[5] !== k.credentialFile || w[6] !== k.location || w[7] !== k.projectId || w[8] !== _ || w[9] !== S
          ? ((d = (e) => {
              e.preventDefault()
              let t = k.projectId.trim()
              t &&
                !_ &&
                (N(null),
                C(!0),
                S({
                  projectId: t,
                  location: k.location?.trim() || null,
                  credentialFile: k.credentialFile?.trim() || null,
                })
                  .catch((e) => N((0, s.Rt_)(e)))
                  .finally(() => C(!1)))
            }),
            (w[5] = k.credentialFile),
            (w[6] = k.location),
            (w[7] = k.projectId),
            (w[8] = _),
            (w[9] = S),
            (w[10] = d))
          : (d = w[10]),
        w[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (e) => {
              ;(A((t) => ({ ...t, ...e })), N(null))
            }),
            (w[11] = g))
          : (g = w[11]),
        w[12] !== k
          ? ((f = (0, l.jsx)(eK.d, { fields: k, onChange: g, onError: N })), (w[12] = k), (w[13] = f))
          : (f = w[13]),
        w[14] !== k.projectId || w[15] !== _
          ? ((p = _ || !k.projectId.trim()), (w[14] = k.projectId), (w[15] = _), (w[16] = p))
          : (p = w[16]),
        w[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, l.jsx)(u.A, { id: "electron.onboarding.login.gcp.continue", defaultMessage: "Continue" })),
            (w[17] = m))
          : (m = w[17]),
        w[18] !== _ || w[19] !== p
          ? ((h = (0, l.jsx)(v.$, {
              className: "w-full justify-center",
              radius: "full",
              size: "onboardingAction",
              type: "submit",
              disabled: p,
              loading: _,
              children: m,
            })),
            (w[18] = _),
            (w[19] = p),
            (w[20] = h))
          : (h = w[20]),
        w[21] !== _ || w[22] !== h || w[23] !== f
          ? ((x = (0, l.jsxs)("fieldset", { className: "flex w-full flex-col gap-4", disabled: _, children: [f, h] })),
            (w[21] = _),
            (w[22] = h),
            (w[23] = f),
            (w[24] = x))
          : (x = w[24]),
        w[25] !== x || w[26] !== d
          ? ((b = (0, l.jsx)("form", { onChange: i, onSubmit: d, children: x })), (w[25] = x), (w[26] = d), (w[27] = b))
          : (b = w[27]),
        w[28] !== M || w[29] !== _ || w[30] !== j || w[31] !== b
          ? ((y = (0, l.jsx)(ea, {
              providerLogo: n,
              openaiLogoSize: 48,
              title: a,
              errorMessage: M,
              backLabel: o,
              backDisabled: _,
              onBack: j,
              children: b,
            })),
            (w[28] = M),
            (w[29] = _),
            (w[30] = j),
            (w[31] = b),
            (w[32] = y))
          : (y = w[32]),
        y
      )
    }
    function eT(e) {
      let t,
        n,
        a,
        o = (0, r.c)(4),
        { onClick: i } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(eR.A, { "aria-hidden": "true", className: "size-4" })),
            (n = (0, l.jsx)(u.A, { id: "electron.onboarding.login.gcp.open", defaultMessage: "Google Cloud" })),
            (o[0] = t),
            (o[1] = n))
          : ((t = o[0]), (n = o[1])),
        o[2] !== i
          ? ((a = (0, l.jsxs)(v.$, {
              className: "w-full",
              color: "outlineSurface",
              contentLayout: "balanced",
              radius: "full",
              size: "onboardingAction",
              type: "button",
              onClick: i,
              children: [t, n],
            })),
            (o[2] = i),
            (o[3] = a))
          : (a = o[3]),
        a
      )
    }
    var ez = n("J3WM"),
      eO = n("LH8k"),
      eV = n("VDGE")
    let eU = new Set([
        "EAI_AGAIN",
        "ECONNREFUSED",
        "ECONNRESET",
        "ENOTFOUND",
        "ETIMEDOUT",
        "ERR_CONNECTION_RESET",
        "ERR_NETWORK_CHANGED",
        "ERR_TIMED_OUT",
      ]),
      eG = new Set(["authentication_error", "forbidden", "invalid_api_key", "token_invalidated", "unauthorized"]),
      eB = new Set([
        "failed to fetch",
        "fetch failed",
        "load failed",
        "network request failed",
        "networkerror when attempting to fetch resource.",
        "request timed out",
      ])
    function eW(e) {
      if (e instanceof Error && "AbortError" === e.name) return "abort"
      if (e instanceof Error && "TimeoutError" === e.name) return "network"
      if (e instanceof eV.fk) {
        if (401 === e.status || 403 === e.status) return "auth"
        if (0 === e.status || 408 === e.status || 504 === e.status || (null != e.errorCode && eU.has(e.errorCode)))
          return "network"
        let t = (0, eO.d)(e)
        return (t?.type != null && eG.has(t.type)) || (null != e.errorCode && eG.has(e.errorCode)) ? "auth" : "unknown"
      }
      if (e instanceof Error && "code" in e && "string" == typeof e.code && eU.has(e.code)) return "network"
      let t = ("string" == typeof e ? e : e instanceof Error ? e.message : "").trim().toLowerCase()
      return eB.has(t) ? "network" : eG.has(t) || "auth failed" === t || "invalid api key" === t ? "auth" : "unknown"
    }
    var e$ = n("ppoO"),
      eF = n("on57"),
      eq = n("JIuM"),
      eH = n("LhhH"),
      eZ = n("HOLv"),
      eY = n("etOo"),
      eJ = n("IWSp"),
      eX = n("afqi"),
      eQ = n("iv8n"),
      e0 = n("dJBt"),
      e1 = n("IO5C"),
      e2 = n("XYHU")
    let e4 = (0, i.un)(P.u, ({ get: e }) => null != L.appServices.chatGptBrowserSession && "windows" === e(e2.IU)),
      e5 = (0, i.un)(P.u, ({ get: e }) => (e(e4) ? "504848717" : "1504988142"))
    var e3 = n("ClGD"),
      e6 = n("RHhA")
    let e7 = s.x1u.allowDebugMenu((0, e6.t)()),
      e8 = [],
      e9 = new Set()
    function te(e, t = {}) {
      e7 && tt({ source: "renderer", stage: e, details: t })
    }
    function tt(e) {
      if (e7)
        for (let t of (console.log(`[browser-session] ${JSON.stringify(e)}`), (e8 = [...e8.slice(-49), e]), e9)) t()
    }
    var tn = n("toKG")
    let tl = (0, i.RD)(P.u, ({ scope: e }) => ({
        gcTime: 1 / 0,
        queryFn: async ({ signal: t }) => {
          if (e7) for (let e of ((e8 = []), e9)) e()
          te("eligibility_query_started", { serviceAvailable: null != L.appServices.chatGptBrowserSession })
          let n = (await L.appServices.chatGptBrowserSession?.getLookupEligibility()) ?? null
          return t.aborted
            ? null
            : (te("eligibility_query_completed", { eligible: n?.eligible ?? !1, resultAvailable: null != n }),
              null != n &&
                (0, E.yy)(e, e3.CodexDesktopLoginBrowserSessionLookupEligibilityEvaluated, {
                  arm64CheckPassed: n.arm64,
                  browserHasVisibleWindow: n.browserHasVisibleWindow,
                  browserIsRunning: n.browserIsRunning,
                  eligible: n.eligible,
                  macosCheckPassed: n.macOS,
                }),
              n)
        },
        queryKey: ["chatgpt-browser-session-lookup-eligibility"],
        retry: !1,
        staleTime: 1 / 0,
      })),
      tr = (0, i.vU)(P.u, (e, { scope: t }) => ({
        gcTime: 1 / 0,
        queryFn: async ({ signal: n }) => {
          let l = L.appServices.chatGptBrowserSession
          if ((te("profile_query_started", { serviceAvailable: null != l }), null == l))
            return (te("profile_query_skipped", { reason: "service_unavailable" }), null)
          let r = crypto.randomUUID(),
            a = () => {
              l.cancelProbe(r)
            }
          if ((n.addEventListener("abort", a, { once: !0 }), n.aborted))
            return (te("profile_query_aborted_before_probe"), a(), null)
          try {
            let { chatGptDesktopAuthOrigin: a } = await L.appServices.appInfo.get()
            if (n.aborted) return (te("profile_query_aborted_before_probe"), null)
            let o = performance.now(),
              i = await l.probe(r, (0, tn.N)(a), e, e7 ? tt : void 0),
              s = (i?.length ?? 0) > 0
            return (
              n.aborted ||
                (0, E.yy)(t, e3.CodexDesktopLoginBrowserSessionLookupCompleted, {
                  latencyMs: Math.round(performance.now() - o),
                  profileFound: s,
                }),
              te("profile_query_completed", { profileFound: s, signedOut: i?.length === 0 }),
              i
            )
          } catch (e) {
            throw (te("profile_query_failed"), e)
          } finally {
            n.removeEventListener("abort", a)
          }
        },
        queryKey: ["chatgpt-browser-session-profiles", e],
        retry: !1,
        staleTime: 1 / 0,
      }))
    var ta = n("ZtSy")
    function to() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)("p", {
              className: "pb-3 text-start text-sm text-secondary select-none",
              children: (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.apikey.createKey",
                defaultMessage: "Don\u2019t have an API key? <createKey>Create one here.</createKey>",
                values: { createKey: ti },
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function ti(e) {
      return (0, l.jsx)(ta.G, {
        href: "https://platform.openai.com/api-keys",
        initiator: "open_in_browser_bridge",
        isBrowserEnabled: !1,
        openTarget: "external-browser",
        underline: "always",
        children: e,
      })
    }
    var ts = n("K1N8"),
      tc = n("zLIa")
    function td(e) {
      let t,
        n,
        a,
        o,
        i,
        s,
        c,
        g,
        f,
        p,
        m,
        h,
        x,
        b,
        y,
        w,
        j,
        S,
        k,
        A,
        _,
        C,
        M,
        N,
        I,
        E,
        L,
        P = (0, r.c)(46),
        { allowOtherSignInMethods: R, onChatGptSignIn: K, onShowOtherSignInMethods: D } = e,
        T = (0, d.A)()
      return (
        P[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(eX.A, { className: "shrink-0" })), (P[0] = t))
          : (t = P[0]),
        P[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsxs)("div", {
              className: "flex flex-col items-center gap-4 text-center",
              children: [
                t,
                (0, l.jsx)("h1", {
                  className: "text-3xl font-normal",
                  children: (0, l.jsx)(u.A, {
                    id: "electron.onboarding.login.fallback.title",
                    defaultMessage: "Log in or sign up",
                  }),
                }),
              ],
            })),
            (P[1] = n))
          : (n = P[1]),
        P[2] !== K ? ((a = () => void K("signin")), (P[2] = K), (P[3] = a)) : (a = P[3]),
        P[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsx)(eJ.A, { "aria-hidden": "true", className: "size-5 shrink-0" })),
            (i = (0, l.jsx)(u.A, {
              id: "electron.onboarding.login.fallback.chatgpt",
              defaultMessage: "Continue with ChatGPT",
            })),
            (P[4] = o),
            (P[5] = i))
          : ((o = P[4]), (i = P[5])),
        P[6] !== a
          ? ((s = (0, l.jsxs)(v.$, {
              color: "outlineSurface",
              radius: "full",
              size: "auth",
              type: "button",
              onClick: a,
              children: [o, i],
            })),
            (P[6] = a),
            (P[7] = s))
          : (s = P[7]),
        P[8] !== K ? ((c = () => void K("google")), (P[8] = K), (P[9] = c)) : (c = P[9]),
        P[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, l.jsx)(eR.A, { "aria-hidden": "true", className: "size-5 shrink-0" })),
            (f = (0, l.jsx)(u.A, {
              id: "electron.onboarding.login.google.signIn",
              defaultMessage: "Continue with Google",
            })),
            (P[10] = g),
            (P[11] = f))
          : ((g = P[10]), (f = P[11])),
        P[12] !== c
          ? ((p = (0, l.jsxs)(v.$, {
              color: "outlineSurface",
              radius: "full",
              size: "auth",
              type: "button",
              onClick: c,
              children: [g, f],
            })),
            (P[12] = c),
            (P[13] = p))
          : (p = P[13]),
        P[14] !== K ? ((m = () => void K("apple")), (P[14] = K), (P[15] = m)) : (m = P[15]),
        P[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, l.jsx)(Z.YEY, {})),
            (x = (0, l.jsx)(u.A, {
              id: "electron.onboarding.login.apple.signIn",
              defaultMessage: "Continue with Apple",
            })),
            (P[16] = h),
            (P[17] = x))
          : ((h = P[16]), (x = P[17])),
        P[18] !== m
          ? ((b = (0, l.jsxs)(v.$, {
              color: "outlineSurface",
              radius: "full",
              size: "auth",
              type: "button",
              onClick: m,
              children: [h, x],
            })),
            (P[18] = m),
            (P[19] = b))
          : (b = P[19]),
        P[20] !== p || P[21] !== b || P[22] !== s
          ? ((y = (0, l.jsxs)("div", { className: "flex w-full flex-col gap-3", children: [s, p, b] })),
            (P[20] = p),
            (P[21] = b),
            (P[22] = s),
            (P[23] = y))
          : (y = P[23]),
        P[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, l.jsxs)("div", {
              className: "flex items-center gap-6 py-1 text-xs text-secondary",
              "aria-hidden": "true",
              children: [
                (0, l.jsx)("div", { className: "h-px flex-1 bg-border" }),
                (0, l.jsx)(u.A, { id: "electron.onboarding.login.fallback.or", defaultMessage: "OR" }),
                (0, l.jsx)("div", { className: "h-px flex-1 bg-border" }),
              ],
            })),
            (P[24] = w))
          : (w = P[24]),
        P[25] !== K
          ? ((j = (e) => {
              e.preventDefault()
              let t = new FormData(e.currentTarget).get("username")
              "string" == typeof t && K("email", t.trim())
            }),
            (P[25] = K),
            (P[26] = j))
          : (j = P[26]),
        P[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, l.jsx)("span", {
              className: "sr-only",
              children: (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.fallback.emailLabel",
                defaultMessage: "Email address",
              }),
            })),
            (P[27] = S))
          : (S = P[27]),
        P[28] !== T
          ? ((k = T.formatMessage({
              id: "electron.onboarding.login.fallback.emailPlaceholder",
              defaultMessage: "Email",
            })),
            (P[28] = T),
            (P[29] = k))
          : (k = P[29]),
        P[30] !== k
          ? ((A = (0, l.jsxs)("label", {
              children: [
                S,
                (0, l.jsx)(tc.pd, {
                  variant: "auth",
                  name: "username",
                  type: "email",
                  autoComplete: "email",
                  maxLength: 320,
                  required: !0,
                  placeholder: k,
                }),
              ],
            })),
            (P[30] = k),
            (P[31] = A))
          : (A = P[31]),
        P[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, l.jsx)(v.$, {
              color: "primary",
              radius: "full",
              size: "auth",
              type: "submit",
              children: (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.fallback.continue",
                defaultMessage: "Continue",
              }),
            })),
            (P[32] = _))
          : (_ = P[32]),
        P[33] !== j || P[34] !== A
          ? ((C = (0, l.jsxs)("form", { className: "flex w-full flex-col gap-5", onSubmit: j, children: [A, _] })),
            (P[33] = j),
            (P[34] = A),
            (P[35] = C))
          : (C = P[35]),
        P[36] !== R || P[37] !== D
          ? ((M = R
              ? (0, l.jsx)(v.$, {
                  className: "self-center",
                  color: "ghostMuted",
                  size: "inline",
                  type: "button",
                  onClick: D,
                  children: (0, l.jsx)(u.A, {
                    id: "electron.onboarding.login.apikey.open.welcomeV2",
                    defaultMessage: "Sign in another way",
                  }),
                })
              : null),
            (P[36] = R),
            (P[37] = D),
            (P[38] = M))
          : (M = P[38]),
        P[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((N = (0, l.jsx)(ta.G, {
              appearance: "secondary",
              href: "https://openai.com/policies/terms-of-use/",
              initiator: "open_in_browser_bridge",
              openTarget: "external-browser",
              children: (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.fallback.terms",
                defaultMessage: "Terms of use",
              }),
            })),
            (I = (0, l.jsx)("div", { "aria-hidden": "true", className: "h-3 w-px bg-border" })),
            (P[39] = N),
            (P[40] = I))
          : ((N = P[39]), (I = P[40])),
        P[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (0, l.jsxs)("div", {
              className: "flex flex-wrap items-center justify-center gap-3 text-xs text-secondary",
              children: [
                N,
                I,
                (0, l.jsx)(ta.G, {
                  appearance: "secondary",
                  href: "https://openai.com/policies/privacy-policy/",
                  initiator: "open_in_browser_bridge",
                  openTarget: "external-browser",
                  children: (0, l.jsx)(u.A, {
                    id: "electron.onboarding.login.fallback.privacy",
                    defaultMessage: "Privacy policy",
                  }),
                }),
              ],
            })),
            (P[41] = E))
          : (E = P[41]),
        P[42] !== y || P[43] !== C || P[44] !== M
          ? ((L = (0, l.jsx)("div", {
              "data-desktop-login-surface": "",
              className: "flex h-full w-full flex-col overflow-y-auto bg-surface text-default select-none",
              children: (0, l.jsx)("main", {
                className: "flex w-full shrink-0 grow flex-col items-center justify-center px-6 py-4",
                children: (0, l.jsxs)("div", {
                  className: "flex w-full max-w-sm flex-col gap-5",
                  children: [n, y, w, C, M, E],
                }),
              }),
            })),
            (P[42] = y),
            (P[43] = C),
            (P[44] = M),
            (P[45] = L))
          : (L = P[45]),
        L
      )
    }
    function tu(e) {
      let t,
        n,
        a,
        o = (0, r.c)(6),
        { children: i, description: s } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, l.jsx)(eX.A, { className: "size-10 shrink-0" })), (o[0] = t))
          : (t = o[0]),
        o[1] !== s
          ? ((n = (0, l.jsx)("p", {
              className: "text-center text-base leading-5 font-normal text-codex-description select-none",
              children: s,
            })),
            (o[1] = s),
            (o[2] = n))
          : (n = o[2]),
        o[3] !== i || o[4] !== n
          ? ((a = (0, l.jsx)("div", {
              "data-desktop-login-surface": "",
              className: "flex h-full w-full items-center justify-center overflow-hidden bg-surface pb-12 text-default",
              children: (0, l.jsxs)("div", {
                className: "flex w-[340px] flex-col items-center gap-8",
                children: [t, n, i],
              }),
            })),
            (o[3] = i),
            (o[4] = n),
            (o[5] = a))
          : (a = o[5]),
        a
      )
    }
    let tg = { className: "w-full", color: "outlineSurface", radius: "full", size: "onboardingAction" }
    function tf(e) {
      let t,
        n,
        a,
        o,
        s,
        g,
        f,
        p,
        m,
        h,
        x,
        b,
        y,
        w,
        j,
        S,
        k,
        _,
        C,
        M,
        N,
        I,
        E,
        P = (0, r.c)(102),
        {
          allowApiKey: R,
          allowChatGpt: K,
          apiKeyHelpVariant: T,
          apiKeyValue: O,
          browserSessionProfiles: V,
          canCopySignInLink: U,
          isApiKeyEntryVisible: G,
          isOtherSignInMethodsVisible: B,
          isApiKeySignInPending: W,
          isChatGptSignInPending: $,
          showAmazonBedrockSignIn: F,
          showChatGptProviderSignIn: q,
          onApiKeySubmit: H,
          onApiKeyValueChange: J,
          onChatGptSignIn: X,
          onChatGptSignUp: Q,
          onCopySignInLink: et,
          onPlaySnake: en,
          onResetApiKeyEntry: el,
          onShowApiKeyEntry: er,
          onShowOtherSignInMethods: ea,
          onHideOtherSignInMethods: eo,
          onShowBedrockSetup: ei,
          onShowGcpSetup: es,
          onShowGatewaySetup: ec,
        } = e,
        ed = (0, d.A)(),
        eu = R && G,
        eg = (R && (F || null != es)) || null != ec,
        ef = R || eg,
        ep = eg && B && !eu,
        em = (0, D.Zj)(!!$ && !eu && "2502927686"),
        eh = L.appServices.chatGptBrowserSession,
        ex = K && void 0 === V && null != eh
      P[0] !== ex ? ((t = { enabled: ex }), (P[0] = ex), (P[1] = t)) : (t = P[1])
      let { data: eb, isPending: ey } = (0, i.Ul)(tl, t),
        ew = eb?.eligible ?? !1,
        ev = ex && ey,
        ej = (0, i.Ul)(e4),
        eS = (0, D.Ou)((0, i.Ul)(e5)),
        ek = ex && ew
      P[2] !== eS || P[3] !== ej || P[4] !== ek
        ? ((n = (function ({ eligible: e, isWindows: t, lookupLayer: n }) {
            if (!e) return { experience: "existing", enabled: !1, listAllAccounts: !1 }
            let l = n.get("experience", "existing")
            switch (l) {
              case "browser_lookup":
              case "browser_lookup_with_fallback":
                return { experience: l, enabled: !0, listAllAccounts: !0 }
              case "control":
                return { experience: l, enabled: !1, listAllAccounts: !1 }
              case "existing": {
                let e = n.get("enabled", !1)
                return { experience: l, enabled: e, listAllAccounts: e && (t || n.get("list_all_accounts", !1)) }
              }
              default:
                return { experience: "control", enabled: !1, listAllAccounts: !1 }
            }
          })({ eligible: ek, isWindows: ej, lookupLayer: eS })),
          (P[2] = eS),
          (P[3] = ej),
          (P[4] = ek),
          (P[5] = n))
        : (n = P[5])
      let { experience: eA, enabled: e_, listAllAccounts: eC } = n,
        eM = (0, D.Ou)("1561420571"),
        eN = !ev && "existing" === eA && (q ?? eM.get("enabled", !1)),
        eI = (0, D.Ou)("1072464827")
      P[6] !== eI || P[7] !== T || P[8] !== eu
        ? ((a = T ?? (eu ? eI.get("api_key_help_variant", "control") : "control")),
          (P[6] = eI),
          (P[7] = T),
          (P[8] = eu),
          (P[9] = a))
        : (a = P[9])
      let eE = a
      P[10] !== eE
        ? ((o = (0, z.E)(eE, "link", "explanation", "explanation-with-chatgpt") ? eE : "control"),
          (P[10] = eE),
          (P[11] = o))
        : (o = P[11])
      let eL = o
      P[12] !== eL || P[13] !== eu
        ? ((s = eu && (0, z.E)(eL, "explanation", "explanation-with-chatgpt")), (P[12] = eL), (P[13] = eu), (P[14] = s))
        : (s = P[14])
      let eP = s,
        eK = !ej && eS.get("update_cta_for_sign_in_with_api_key", !1),
        eD = ex && ew,
        ez = !ej && eD && eS.get("update_cta_for_sign_in_with_api_key_with_browser_lookup", !1)
      P[15] !== e_ ? ((g = { enabled: e_ }), (P[15] = e_), (P[16] = g)) : (g = P[16])
      let { data: eO, isPending: eV, isFetching: eU, isSuccess: eG } = (0, i._U)(tr, eC, g),
        eB = void 0 === eO ? null : eO,
        eW = e_ && eV,
        eq = K ? (V ?? null) : null
      K && e_ && void 0 === V && !eW && (eq = eB)
      let eH = eq?.slice(0, 3),
        e2 = (eH?.length ?? 0) > 0 && !eu && !ep
      if (ep) {
        let e
        ;(P[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(u.A, {
              id: "electron.onboarding.login.otherMethods.title",
              defaultMessage: "Sign in another way",
            })),
            (P[17] = e))
          : (e = P[17]),
          (f = e))
      } else if (!K || eP) {
        let e
        ;(P[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)(u.A, {
              id: "electron.onboarding.login.welcomeV2.title.apiKey",
              defaultMessage: "Sign in with an API key",
            })),
            (P[18] = e))
          : (e = P[18]),
          (f = e))
      } else {
        let e
        ;(P[19] !== e2
          ? ((e = e2
              ? (0, l.jsx)(u.A, {
                  id: "electron.onboarding.login.browserSession.welcomeBack",
                  defaultMessage: "Welcome back",
                })
              : (0, l.jsx)(u.A, {
                  id: "electron.onboarding.login.welcomeV2.title.chatgptSignIn",
                  defaultMessage: "Sign in to ChatGPT",
                })),
            (P[19] = e2),
            (P[20] = e))
          : (e = P[20]),
          (f = e))
      }
      let e3 = K && $ && !eu,
        e6 = !e3 && !eu && (ev || eW)
      if (
        (P[21] !== e6
          ? ((m = () => {
              e6 || (0, e1.Q4)()
            }),
            (p = [e6]),
            (P[21] = e6),
            (P[22] = p),
            (P[23] = m))
          : ((p = P[22]), (m = P[23])),
        (0, c.useLayoutEffect)(m, p),
        e3)
      ) {
        let e, t, n, r, a, o
        return (
          P[24] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.browserPending.welcomeV2",
                defaultMessage: "Continue signing in with your browser",
              })),
              (P[24] = e))
            : (e = P[24]),
          P[25] !== X ? ((t = () => void X()), (P[25] = X), (P[26] = t)) : (t = P[26]),
          P[27] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.chatgpt.cancel.welcomeV2",
                defaultMessage: "Cancel sign-in",
              })),
              (P[27] = n))
            : (n = P[27]),
          P[28] !== t
            ? ((r = (0, l.jsx)("button", {
                className:
                  "flex h-[42px] w-full cursor-interaction items-center justify-center rounded-full border border-default bg-surface text-[14px] leading-5 font-medium text-codex-description hover:bg-secondary-ghost-hover",
                type: "button",
                onClick: t,
                children: n,
              })),
              (P[28] = t),
              (P[29] = r))
            : (r = P[29]),
          P[30] !== U || P[31] !== et || P[32] !== em
            ? ((a = em
                ? (0, l.jsxs)("div", {
                    className: "flex flex-wrap items-center justify-center gap-2",
                    children: [
                      (0, l.jsx)("span", {
                        className: "py-2 text-sm leading-5 font-normal text-codex-description select-none",
                        children: (0, l.jsx)(u.A, {
                          id: "electron.onboarding.login.browserDidNotOpen",
                          defaultMessage: "Browser didn't open?",
                        }),
                      }),
                      (0, l.jsxs)(v.$, {
                        color: "ghost",
                        disabled: !U,
                        size: "dialog",
                        onClick: () => void et(),
                        children: [
                          (0, l.jsx)(Z.yDG, {}),
                          (0, l.jsx)(u.A, {
                            id: "electron.onboarding.login.copyLink",
                            defaultMessage: "Copy sign-in link",
                          }),
                        ],
                      }),
                    ],
                  })
                : null),
              (P[30] = U),
              (P[31] = et),
              (P[32] = em),
              (P[33] = a))
            : (a = P[33]),
          P[34] !== r || P[35] !== a
            ? ((o = (0, l.jsx)(tu, {
                description: e,
                children: (0, l.jsxs)("div", {
                  className: "flex w-full flex-col items-center gap-6",
                  children: [r, a],
                }),
              })),
              (P[34] = r),
              (P[35] = a),
              (P[36] = o))
            : (o = P[36]),
          o
        )
      }
      if (e6) {
        let e
        return (
          P[37] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsxs)("div", {
                "data-desktop-login-surface": "",
                className:
                  "flex h-full w-full flex-col items-center justify-center gap-3 bg-surface text-codex-description",
                children: [
                  (0, l.jsx)(A.y, { className: "h-4 w-4 text-default" }),
                  (0, l.jsx)(u.A, { id: "electron.onboarding.login.loading", defaultMessage: "Loading\u2026" }),
                ],
              })),
              (P[37] = e))
            : (e = P[37]),
          e
        )
      }
      P[38] === Symbol.for("react.memo_cache_sentinel")
        ? ((h = eQ.Uo.isRecording() ? (0, l.jsx)(e0.X, { requireVisibleAtPaint: !0, onPaint: tp }) : null), (P[38] = h))
        : (h = P[38])
      let e7 = h
      if ("browser_lookup_with_fallback" === eA && e_ && eG && !eU && eB?.length === 0 && !eu && !ep) {
        let e,
          t,
          n = eg ? ea : er
        return (
          P[39] !== ef || P[40] !== X || P[41] !== n
            ? ((e = (0, l.jsx)(td, { allowOtherSignInMethods: ef, onChatGptSignIn: X, onShowOtherSignInMethods: n })),
              (P[39] = ef),
              (P[40] = X),
              (P[41] = n),
              (P[42] = e))
            : (e = P[42]),
          P[43] !== e7 || P[44] !== e
            ? ((t = (0, l.jsxs)(l.Fragment, { children: [e7, e] })), (P[43] = e7), (P[44] = e), (P[45] = t))
            : (t = P[45]),
          t
        )
      }
      let e8 = ep && "px-6"
      P[46] !== e8
        ? ((x = (0, eF.A)(
            "flex h-full w-full scroll-pt-(--height-toolbar-sm) flex-col overflow-y-auto bg-surface pb-6 text-default",
            e8,
          )),
          (P[46] = e8),
          (P[47] = x))
        : (x = P[47])
      let e9 = eP ? "gap-5" : "gap-4"
      ;(P[48] !== e9
        ? ((b = (0, eF.A)("flex w-full flex-col items-center", e9)), (P[48] = e9), (P[49] = b))
        : (b = P[49]),
        P[50] !== ed
          ? ((y = ed.formatMessage({ id: "electron.onboarding.login.snake.start", defaultMessage: "Play Snake" })),
            (P[50] = ed),
            (P[51] = y))
          : (y = P[51]),
        P[52] !== ep
          ? ((w = ep
              ? (0, l.jsx)("img", { alt: "", className: "size-12 invert-5 dark:invert-95", src: ee })
              : (0, l.jsx)(eX.A, { className: "shrink-0" })),
            (P[52] = ep),
            (P[53] = w))
          : (w = P[53]),
        P[54] !== en || P[55] !== y || P[56] !== w
          ? ((j = (0, l.jsx)(v.$, {
              className: "group justify-center",
              color: "ghostMuted",
              radius: "full",
              size: "inline",
              type: "button",
              "aria-label": y,
              onClick: en,
              children: w,
            })),
            (P[54] = en),
            (P[55] = y),
            (P[56] = w),
            (P[57] = j))
          : (j = P[57]),
        P[58] !== f
          ? ((S = (0, l.jsx)("h1", {
              className: "w-[316px] max-w-full text-center text-[28px] leading-9 font-normal text-default",
              children: f,
            })),
            (P[58] = f),
            (P[59] = S))
          : (S = P[59]),
        P[60] !== eP
          ? ((k = eP
              ? (0, l.jsx)("p", {
                  className: "text-center text-base leading-6 text-secondary select-none",
                  children: (0, l.jsx)(u.A, {
                    id: "electron.onboarding.login.apikey.explanation",
                    defaultMessage: "Use OpenAI\u2019s developer platform with separate, usage-based billing",
                  }),
                })
              : null),
            (P[60] = eP),
            (P[61] = k))
          : (k = P[61]),
        P[62] !== e2
          ? ((_ = e2
              ? (0, l.jsx)("p", {
                  className: "text-center text-[14px] leading-5 text-codex-description",
                  children: (0, l.jsx)(u.A, {
                    id: "electron.onboarding.login.browserSession.chooseAccount",
                    defaultMessage: "Choose an account to continue to ChatGPT",
                  }),
                })
              : null),
            (P[62] = e2),
            (P[63] = _))
          : (_ = P[63]),
        P[64] !== b || P[65] !== j || P[66] !== S || P[67] !== k || P[68] !== _
          ? ((C = (0, l.jsxs)("div", { className: b, children: [j, S, k, _] })),
            (P[64] = b),
            (P[65] = j),
            (P[66] = S),
            (P[67] = k),
            (P[68] = _),
            (P[69] = C))
          : (C = P[69]),
        P[70] !== R ||
        P[71] !== K ||
        P[72] !== eL ||
        P[73] !== O ||
        P[74] !== G ||
        P[75] !== W ||
        P[76] !== $ ||
        P[77] !== H ||
        P[78] !== J ||
        P[79] !== X ||
        P[80] !== el ||
        P[81] !== er ||
        P[82] !== eu
          ? ((M = eu
              ? (0, l.jsxs)("div", {
                  className: "flex w-full flex-col gap-8",
                  children: [
                    (0, l.jsx)(ts.c, {
                      allowApiKey: R,
                      allowChatGpt: K,
                      apiKeyHelp: "control" !== eL ? (0, l.jsx)(to, {}) : null,
                      apiKeyValue: O,
                      isApiKeyEntryVisible: G,
                      isApiKeySignInPending: W,
                      isChatGptSignInPending: $,
                      onApiKeySecondaryAction: () => el("cancel"),
                      onApiKeySubmit: H,
                      onApiKeyValueChange: J,
                      onChatGptSignIn: X,
                      onShowApiKeyEntry: er,
                      apiKeySecondaryActionLabel: (0, l.jsx)(u.A, {
                        id: "electron.onboarding.login.apikey.cancel",
                        defaultMessage: "Cancel",
                      }),
                    }),
                    "explanation-with-chatgpt" === eL && K
                      ? (0, l.jsxs)("div", {
                          className: "flex flex-col items-center gap-2 text-center text-sm text-secondary select-none",
                          children: [
                            (0, l.jsx)("p", {
                              children: (0, l.jsx)(u.A, {
                                id: "electron.onboarding.login.apikey.chatGptAlternative",
                                defaultMessage: "Want to use your ChatGPT account?",
                              }),
                            }),
                            (0, l.jsx)(v.$, {
                              className: "underline",
                              color: "ghostMuted",
                              size: "inline",
                              type: "button",
                              disabled: W || $,
                              onClick: () => {
                                ;(el("switch-to-chatgpt"), X())
                              },
                              children: (0, l.jsx)(u.A, {
                                id: "electron.onboarding.login.apikey.signInWithChatGpt",
                                defaultMessage: "Sign in with ChatGPT",
                              }),
                            }),
                          ],
                        })
                      : null,
                  ],
                })
              : null),
            (P[70] = R),
            (P[71] = K),
            (P[72] = eL),
            (P[73] = O),
            (P[74] = G),
            (P[75] = W),
            (P[76] = $),
            (P[77] = H),
            (P[78] = J),
            (P[79] = X),
            (P[80] = el),
            (P[81] = er),
            (P[82] = eu),
            (P[83] = M))
          : (M = P[83]),
        P[84] !== R ||
        P[85] !== eo ||
        P[86] !== er ||
        P[87] !== ei ||
        P[88] !== ec ||
        P[89] !== es ||
        P[90] !== F ||
        P[91] !== ep
          ? ((N = ep
              ? (0, l.jsxs)("div", {
                  className: "flex w-full flex-col items-center gap-3",
                  children: [
                    R
                      ? (0, l.jsxs)(v.$, {
                          ...tg,
                          contentLayout: "balanced",
                          onClick: er,
                          children: [
                            (0, l.jsx)(eJ.A, { "aria-hidden": "true", className: "size-4" }),
                            (0, l.jsx)(u.A, {
                              id: "electron.onboarding.login.otherMethods.openaiApiKey",
                              defaultMessage: "OpenAI API Key",
                            }),
                          ],
                        })
                      : null,
                    R && F
                      ? (0, l.jsxs)(v.$, {
                          ...tg,
                          contentLayout: "balanced",
                          onClick: ei,
                          children: [
                            (0, l.jsx)("img", { alt: "", className: "h-2.5 dark:hue-rotate-180 dark:invert", src: Y }),
                            (0, l.jsx)(u.A, {
                              id: "electron.onboarding.login.bedrock.open.welcomeV2",
                              defaultMessage: "Amazon Bedrock",
                            }),
                          ],
                        })
                      : null,
                    R && null != es ? (0, l.jsx)(eT, { onClick: es }) : null,
                    null != ec
                      ? (0, l.jsxs)(v.$, {
                          ...tg,
                          contentLayout: "balanced",
                          onClick: ec,
                          children: [
                            (0, l.jsx)(eZ.I, { asset: e$.K, className: "shrink-0" }),
                            (0, l.jsx)(u.A, {
                              id: "electron.onboarding.login.gateway.open",
                              defaultMessage: "Gateway or custom provider",
                            }),
                          ],
                        })
                      : null,
                    (0, l.jsx)(v.$, {
                      color: "ghostTertiary",
                      onClick: eo,
                      children: (0, l.jsx)(u.A, {
                        id: "electron.onboarding.login.otherMethods.back",
                        defaultMessage: "Back",
                      }),
                    }),
                  ],
                })
              : null),
            (P[84] = R),
            (P[85] = eo),
            (P[86] = er),
            (P[87] = ei),
            (P[88] = ec),
            (P[89] = es),
            (P[90] = F),
            (P[91] = ep),
            (P[92] = N))
          : (N = P[92]))
      let te =
        eu || ep
          ? null
          : (0, l.jsxs)("div", {
              className: "flex w-full flex-col items-center gap-3",
              children: [
                K &&
                  (null != eH && eH.length > 0
                    ? (0, l.jsxs)(l.Fragment, {
                        children: [
                          eH.map((e) => (0, l.jsx)(tm, { profile: e, onChatGptSignIn: X }, e.email)),
                          (0, l.jsxs)("div", {
                            className: "flex w-full items-center gap-4 py-2",
                            "aria-hidden": "true",
                            children: [
                              (0, l.jsx)("span", { className: "h-px flex-1 bg-border" }),
                              (0, l.jsx)("span", {
                                className: "text-[12px] font-medium text-codex-description",
                                children: (0, l.jsx)(u.A, {
                                  id: "electron.onboarding.login.browserSession.or",
                                  defaultMessage: "OR",
                                }),
                              }),
                              (0, l.jsx)("span", { className: "h-px flex-1 bg-border" }),
                            ],
                          }),
                          (0, l.jsx)(v.$, {
                            ...tg,
                            onClick: () => void X("other-account"),
                            children: (0, l.jsx)(u.A, {
                              id: "electron.onboarding.login.browserSession.otherAccount",
                              defaultMessage: "Use another account",
                            }),
                          }),
                        ],
                      })
                    : (0, l.jsxs)(v.$, {
                        ...tg,
                        color: "primary",
                        onClick: () => void X(),
                        children: [
                          (0, l.jsx)(eJ.A, { className: "size-6 shrink-0 text-primary-solid" }),
                          (0, l.jsx)(u.A, {
                            id: "electron.onboarding.login.chatgpt.continueToSignIn",
                            defaultMessage: "Continue to sign in",
                          }),
                        ],
                      })),
                K && eN
                  ? (0, l.jsxs)(l.Fragment, {
                      children: [
                        (0, l.jsxs)(v.$, {
                          ...tg,
                          onClick: () => void X("google"),
                          children: [
                            (0, l.jsx)(eR.A, { className: "size-5 shrink-0", "aria-hidden": "true" }),
                            (0, l.jsx)(u.A, {
                              id: "electron.onboarding.login.google.signIn",
                              defaultMessage: "Continue with Google",
                            }),
                          ],
                        }),
                        (0, l.jsxs)(v.$, {
                          ...tg,
                          onClick: () => void X("microsoft"),
                          children: [
                            (0, l.jsx)(eY.A, { className: "size-5 shrink-0", "aria-hidden": "true" }),
                            (0, l.jsx)(u.A, {
                              id: "electron.onboarding.login.microsoft.signIn",
                              defaultMessage: "Continue with Microsoft",
                            }),
                          ],
                        }),
                      ],
                    })
                  : null,
                ef
                  ? (0, l.jsx)(v.$, {
                      ...tg,
                      onClick: eg ? ea : er,
                      children:
                        eg || (K && !(eK || ez))
                          ? (0, l.jsx)(u.A, {
                              id: "electron.onboarding.login.apikey.open.welcomeV2",
                              defaultMessage: "Sign in another way",
                            })
                          : (0, l.jsx)(u.A, {
                              id: "electron.onboarding.login.apikey.open.explicit.welcomeV2",
                              defaultMessage: "Sign in with an API key",
                            }),
                    })
                  : null,
                K
                  ? (0, l.jsx)("button", {
                      className:
                        "flex h-9 cursor-interaction items-center justify-center px-2 text-[14px] leading-5 font-medium text-codex-description underline hover:text-default",
                      type: "button",
                      onClick: Q,
                      children: (0, l.jsx)(u.A, {
                        id: "electron.onboarding.login.signup.welcomeV2",
                        defaultMessage: "Sign up",
                      }),
                    })
                  : null,
              ],
            })
      return (
        P[93] !== C || P[94] !== M || P[95] !== N || P[96] !== te
          ? ((I = (0, l.jsxs)("div", {
              className:
                "flex w-[340px] max-w-full shrink-0 grow flex-col items-center justify-center gap-8 self-center py-(--height-toolbar-sm)",
              children: [C, M, N, te],
            })),
            (P[93] = C),
            (P[94] = M),
            (P[95] = N),
            (P[96] = te),
            (P[97] = I))
          : (I = P[97]),
        P[98] !== e7 || P[99] !== x || P[100] !== I
          ? ((E = (0, l.jsxs)("div", { "data-desktop-login-surface": "", className: x, children: [e7, I] })),
            (P[98] = e7),
            (P[99] = x),
            (P[100] = I),
            (P[101] = E))
          : (E = P[101]),
        E
      )
    }
    function tp() {
      return eQ.Uo.markSignInVisible()
    }
    function tm(e) {
      let t,
        n,
        a,
        o,
        i,
        s,
        u,
        g,
        f = (0, r.c)(28),
        { profile: p, onChatGptSignIn: m } = e,
        h = (0, d.A)(),
        x = (0, eq.Dv)(p.avatarUrl),
        [b, y] = (0, c.useState)(null)
      f[0] !== p.name ? ((t = p.name?.trim() || null), (f[0] = p.name), (f[1] = t)) : (t = f[1])
      let w = t,
        j = w ?? p.email
      return (
        f[2] !== j || f[3] !== h || f[4] !== p.email || f[5] !== w
          ? ((n =
              null == w
                ? h.formatMessage(
                    {
                      id: "electron.onboarding.login.browserSession.continueAs",
                      defaultMessage: "Continue as {accountName}",
                    },
                    { accountName: j },
                  )
                : h.formatMessage(
                    {
                      id: "electron.onboarding.login.browserSession.continueAsWithEmail",
                      defaultMessage: "Continue as {accountName}, {email}",
                    },
                    { accountName: j, email: p.email },
                  )),
            (f[2] = j),
            (f[3] = h),
            (f[4] = p.email),
            (f[5] = w),
            (f[6] = n))
          : (n = f[6]),
        f[7] !== m || f[8] !== p.email
          ? ((a = () => m("signin", p.email)), (f[7] = m), (f[8] = p.email), (f[9] = a))
          : (a = f[9]),
        f[10] !== j || f[11] !== b || f[12] !== p.email || f[13] !== x
          ? ((o =
              null != x && x !== b
                ? (0, l.jsx)("img", {
                    src: x,
                    alt: "",
                    className: "size-10 shrink-0 rounded-full",
                    onError: () => {
                      y(x)
                    },
                  })
                : (0, l.jsx)(eH.e, { alt: "", colorKey: p.email, name: j, size: "row", src: null })),
            (f[10] = j),
            (f[11] = b),
            (f[12] = p.email),
            (f[13] = x),
            (f[14] = o))
          : (o = f[14]),
        f[15] !== j
          ? ((i = (0, l.jsx)("span", {
              className: "block truncate text-[14px] leading-5 font-medium text-default",
              children: j,
            })),
            (f[15] = j),
            (f[16] = i))
          : (i = f[16]),
        f[17] !== p.email || f[18] !== w
          ? ((s =
              null == w
                ? null
                : (0, l.jsx)("span", {
                    className: "block truncate text-[13px] leading-5 text-codex-description",
                    children: p.email,
                  })),
            (f[17] = p.email),
            (f[18] = w),
            (f[19] = s))
          : (s = f[19]),
        f[20] !== i || f[21] !== s
          ? ((u = (0, l.jsxs)("span", { className: "min-w-0 flex-1", children: [i, s] })),
            (f[20] = i),
            (f[21] = s),
            (f[22] = u))
          : (u = f[22]),
        f[23] !== n || f[24] !== a || f[25] !== o || f[26] !== u
          ? ((g = (0, l.jsxs)(v.$, {
              className: "w-full justify-start text-start",
              color: "outlineSurface",
              radius: "large",
              size: "auth",
              type: "button",
              "aria-label": n,
              onClick: a,
              children: [o, u],
            })),
            (f[23] = n),
            (f[24] = a),
            (f[25] = o),
            (f[26] = u),
            (f[27] = g))
          : (g = f[27]),
        g
      )
    }
    function th(e) {
      let t,
        n,
        U,
        G,
        B,
        W,
        q,
        H,
        Z,
        Y,
        J,
        X,
        Q,
        ee,
        et,
        en,
        el,
        er,
        ea,
        eo,
        es,
        ec,
        ep,
        em,
        eh,
        ex,
        eb,
        ey,
        ew,
        ev,
        eS,
        eC,
        eL,
        eP,
        eR,
        eK,
        eT,
        eO,
        eV = (0, r.c)(178),
        { workspaceRecovery: eU } = e,
        eG = void 0 !== eU && eU,
        eB = (0, i.gh)(P.u),
        e$ = (0, w.KD)(),
        eF = (0, g.Zp)(),
        eq = (0, d.A)()
      eV[0] !== eB
        ? ((t = (e) => {
            let t = eB.get(C.x2)
            return null != t ? (0, M.l8)(e, t.pathname, t.search) : e
          }),
          (eV[0] = eB),
          (eV[1] = t))
        : (t = eV[1])
      let eH = t,
        eZ = (0, o.jE)(),
        eY = (0, i._U)(m.bV, R.fI),
        [eJ, eX] = (0, c.useState)(null),
        eQ = (0, i._U)(ek.Q, R.fI),
        e0 = "ready" === eQ.status && eQ.chatgpt,
        e1 = "ready" === eQ.status && eQ.api,
        e2 = (0, i.Ul)(I.$f)
      eV[2] !== e2
        ? ((n = null == e2 ? null : { hasPreviouslyCompletedOnboarding: e2 }), (eV[2] = e2), (eV[3] = n))
        : (n = eV[3])
      let e4 = n,
        e5 = (0, D.AS)(),
        e3 = (0, i._U)(b.uC, "gcp")
      eV[4] !== eq || eV[5] !== eB
        ? ((U = (e) => {
            eB.get(_.Id).warning(
              eq.formatMessage(
                { id: "electron.onboarding.login.error", defaultMessage: "Sign-in failed: {rawMessage}" },
                { rawMessage: e },
              ),
            )
          }),
          (eV[4] = eq),
          (eV[5] = eB),
          (eV[6] = U))
        : (U = eV[6])
      let e6 = U,
        [e7, e8] = (0, c.useState)(null),
        e9 = (0, i._U)(y.b, R.fI),
        te = (0, i.Ul)(x.f2),
        tt = null != te ? te.authUrl : e9?.authUrl,
        tn = null != e7 || null != te,
        tl = (0, c.useRef)(null)
      ;(eV[7] !== eB.node
        ? ((G = () => () => {
            x.UL.has(eB.node) || tl.current?.abort()
          }),
          (eV[7] = eB.node),
          (eV[8] = G))
        : (G = eV[8]),
        eV[9] !== eB ? ((B = [eB]), (eV[9] = eB), (eV[10] = B)) : (B = eV[10]),
        (0, c.useEffect)(G, B),
        eV[11] !== e0
          ? ((W = () => {
              e0 || tl.current?.abort()
            }),
            (q = [e0]),
            (eV[11] = e0),
            (eV[12] = W),
            (eV[13] = q))
          : ((W = eV[12]), (q = eV[13])),
        (0, c.useEffect)(W, q))
      let [tr, ta] = (0, c.useState)(!1),
        [to, ti] = (0, c.useState)(!1),
        [ts, tc] = (0, c.useState)(!1),
        [td, tu] = (0, c.useState)(""),
        [tg, tp] = (0, c.useState)(null),
        tm = null != tg
      ;(eV[14] !== tg
        ? ((Z = () => () => tg?.abort()), (H = [tg]), (eV[14] = tg), (eV[15] = H), (eV[16] = Z))
        : ((H = eV[15]), (Z = eV[16])),
        (0, c.useEffect)(Z, H),
        eV[17] !== e1 || eV[18] !== tg
          ? ((Y = () => {
              e1 || tg?.abort()
            }),
            (J = [e1, tg]),
            (eV[17] = e1),
            (eV[18] = tg),
            (eV[19] = Y),
            (eV[20] = J))
          : ((Y = eV[19]), (J = eV[20])),
        (0, c.useEffect)(Y, J))
      let [th, tw] = (0, c.useState)(!1),
        tv = (0, i.Ul)(b.em),
        tj = (0, i.Ul)(eM),
        tS = (0, i.Ul)(b.mN),
        tk = tS && "object" == typeof tv ? tv?.primaryProviderId : void 0,
        [tA, t_] = (0, c.useState)(null),
        tC = (0, i.Ul)(ed.sW),
        tM = (0, c.useRef)(0),
        tN = (0, c.useRef)(null)
      eV[21] !== eB
        ? ((X = () => {
            ;(eB.set(I.gR, !1), eB.set(I.rz, !0))
          }),
          (eV[21] = eB),
          (eV[22] = X))
        : (X = eV[22])
      let tI = X
      eV[23] === Symbol.for("react.memo_cache_sentinel")
        ? ((Q = () => {
            ;(ta(!1), tp(null), tu(""))
          }),
          (eV[23] = Q))
        : (Q = eV[23])
      let tE = Q
      eV[24] !== eQ.api || eV[25] !== eQ.status || eV[26] !== e4 || eV[27] !== eB
        ? ((ee = () => {
            null != e4 &&
              "ready" === eQ.status &&
              eQ.api &&
              ((0, E.yy)(eB, a.CodexLoginMethodSelected, { method: "apikey", ...e4 }), ta(!0))
          }),
          (eV[24] = eQ.api),
          (eV[25] = eQ.status),
          (eV[26] = e4),
          (eV[27] = eB),
          (eV[28] = ee))
        : (ee = eV[28])
      let tL = ee
      eV[29] !== eq || eV[30] !== eB
        ? ((et = async () => {
            let e = (tM.current = tM.current + 1)
            if (null == L.appServices.appServerLifecycle)
              return void t_((e) =>
                null == e
                  ? null
                  : {
                      ...e,
                      isDetecting: !1,
                      errorMessage: eq.formatMessage({
                        id: "electron.onboarding.login.bedrock.unavailable",
                        defaultMessage: "Amazon Bedrock sign-in is unavailable on this host",
                      }),
                    },
              )
            t_(ty)
            try {
              let t = await (0, F.Y_)(eB)
              t_((n) => (null == n || e !== tM.current ? n : { ...n, detectedCredentials: t, isDetecting: !1 }))
            } catch (n) {
              let t = (0, s.Rg6)(n, "account/bedrock/discover")
                ? { errorMessage: null, supportsAwsCredentials: !1 }
                : { errorMessage: (0, s.Rt_)(n) }
              t_((n) => (null == n || e !== tM.current ? n : { ...n, ...t, isDetecting: !1 }))
            }
          }),
          (eV[29] = eq),
          (eV[30] = eB),
          (eV[31] = et))
        : (et = eV[31])
      let tP = et
      eV[32] !== tP || eV[33] !== eB
        ? ((en = () => {
            ;(t_({
              detectedCredentials: null,
              errorMessage: null,
              isDetecting: !0,
              isSubmitting: !1,
              supportsAwsCredentials: !0,
              supportsAccessKeys: (0, s.JFB)(eB.get(p.B, R.fI), "bedrockAccessKeysLogin"),
            }),
              tP())
          }),
          (eV[32] = tP),
          (eV[33] = eB),
          (eV[34] = en))
        : (en = eV[34])
      let tR = en
      eV[35] !== eH || eV[36] !== eF || eV[37] !== eB || eV[38] !== tI || eV[39] !== e$ || eV[40] !== eG
        ? ((el = async () => {
            if (eG) {
              ;(e$(), await eF(eH("/"), { replace: !0 }))
              return
            }
            ;(tI(), eB.set(I.pi, !0), eB.set(N.Z, void 0), e$(), await eF(eH("/welcome"), { replace: !0 }))
          }),
          (eV[35] = eH),
          (eV[36] = eF),
          (eV[37] = eB),
          (eV[38] = tI),
          (eV[39] = e$),
          (eV[40] = eG),
          (eV[41] = el))
        : (el = eV[41])
      let tK = el
      eV[42] !== tK
        ? ((er = async () => {
            ;(0, ed.iM)()?.status === "pending" && ((0, ed.EN)({ status: "complete" }), await tK())
          }),
          (eV[42] = tK),
          (eV[43] = er))
        : (er = eV[43])
      let tD = er,
        tT = (0, c.useEffectEvent)(tD)
      ;(eV[44] !== tT || eV[45] !== eB
        ? ((ea = () =>
            eB.watch((e) => {
              let { get: t } = e,
                n = t(ed.sW)
              n?.status === "pending" && null != n.warning && t(ed.sL) && tT()
            })),
          (eV[44] = tT),
          (eV[45] = eB),
          (eV[46] = ea))
        : (ea = eV[46]),
        eV[47] !== eB ? ((eo = [eB]), (eV[47] = eB), (eV[48] = eo)) : (eo = eV[48]),
        (0, c.useEffect)(ea, eo),
        eV[49] !== tD || eV[50] !== eB
          ? ((es = async () => {
              let e = L.appServices.appServerLifecycle,
                t = eB.get(ed.sW)
              if (t?.status !== "pending" || t.isChecking || null == e) return
              let n = { ...t, isChecking: !0 }
              ;(0, ed.EN)(n)
              let l = await (0, F.Wj)(e, t.region)
              if ((0, ed.iM)() === n) {
                if (null == l) return void (await tD())
                ;(0, ed.EN)({ ...t, warning: l, isChecking: !1 })
              }
            }),
            (eV[49] = tD),
            (eV[50] = eB),
            (eV[51] = es))
          : (es = eV[51]))
      let tz = es
      eV[52] !== e1 || eV[53] !== tD || eV[54] !== eq || eV[55] !== eB
        ? ((ec = async (e) => {
            if (!e1) return
            let t = L.appServices.appServerLifecycle
            if (null == t)
              return void t_((e) =>
                null == e
                  ? null
                  : {
                      ...e,
                      errorMessage: eq.formatMessage({
                        id: "electron.onboarding.login.bedrock.unavailable",
                        defaultMessage: "Amazon Bedrock sign-in is unavailable on this host",
                      }),
                    },
              )
            t_(tb)
            let n = { status: "pending", warning: null, region: e.region, isChecking: !0 }
            ;(0, ed.EN)(n)
            try {
              let l = await (0, F.$_)(eB, t, e)
              if ((0, ed.iM)() !== n) return
              if (null != l && !eB.get(ed.sL))
                return void (0, ed.EN)({ status: "pending", warning: l, region: e.region, isChecking: !1 })
              await tD()
            } catch (l) {
              if ((0, ed.iM)() !== n) return
              ;(0, ed.EN)(null)
              let t = (0, s.Rt_)(l)
              t_((n) => {
                if (null == n) return null
                let l =
                  "profile" === e.method &&
                  t.startsWith(`failed to load credentials for AWS profile \`${e.profile.trim()}\`:`)
                    ? eq.formatMessage(
                        {
                          id: "electron.onboarding.login.bedrock.profileCredentialsError",
                          defaultMessage:
                            "Couldn\u2019t load credentials for AWS profile \u201C{profile}\u201D. Check your AWS sign-in and try again.",
                        },
                        { profile: e.profile.trim() },
                      )
                    : t
                return { ...n, errorMessage: l, isSubmitting: !1 }
              })
            }
          }),
          (eV[52] = e1),
          (eV[53] = tD),
          (eV[54] = eq),
          (eV[55] = eB),
          (eV[56] = ec))
        : (ec = eV[56])
      let tO = ec
      eV[57] === Symbol.for("react.memo_cache_sentinel")
        ? ((ep = () => {
            tc(!1)
          }),
          (eV[57] = ep))
        : (ep = eV[57])
      let tV = ep
      eV[58] === Symbol.for("react.memo_cache_sentinel")
        ? ((em = () => {
            ;(null != tN.current ||
              "u" < typeof window ||
              ("AudioContext" in window &&
                ((tN.current = new window.AudioContext()), "suspended" === tN.current.state && tN.current.resume())),
              tc(!0))
          }),
          (eV[58] = em))
        : (em = eV[58])
      let tU = em
      eV[59] !== tt || eV[60] !== eq || eV[61] !== eB
        ? ((eh = async () => {
            null != tt &&
              (await (0, T.lW)(tt)) &&
              eB
                .get(_.Id)
                .success(
                  eq.formatMessage({
                    id: "electron.onboarding.login.linkCopied",
                    defaultMessage: "Sign-in link copied",
                  }),
                )
          }),
          (eV[59] = tt),
          (eV[60] = eq),
          (eV[61] = eB),
          (eV[62] = eh))
        : (eh = eV[62])
      let tG = eh
      eV[63] !== eq || eV[64] !== tk || eV[65] !== eB
        ? ((ex = async () => {
            if (null == tk) return !0
            eB.set(b.em, "connecting")
            try {
              let e = (await eI(eB, tk)) === "ready"
              return (eB.set(b.em, e ? null : "choose"), e)
            } catch {
              throw (
                eB.set(b.em, "choose"),
                Error(
                  eq.formatMessage({
                    id: "electron.onboarding.login.gateway.finishError",
                    defaultMessage: "Couldn\u2019t finish connecting to the gateway",
                  }),
                )
              )
            }
          }),
          (eV[63] = eq),
          (eV[64] = tk),
          (eV[65] = eB),
          (eV[66] = ex))
        : (ex = eV[66])
      let tB = ex
      eV[67] !== tB ||
      eV[68] !== eH ||
      eV[69] !== eQ.chatgpt ||
      eV[70] !== eQ.status ||
      eV[71] !== e4 ||
      eV[72] !== eF ||
      eV[73] !== tk ||
      eV[74] !== eZ ||
      eV[75] !== eB ||
      eV[76] !== e6 ||
      eV[77] !== tI ||
      eV[78] !== e5 ||
      eV[79] !== e$ ||
      eV[80] !== eG
        ? ((eb = async (e, t) => {
            let n = void 0 === e ? "signin" : e
            if (x.UL.has(eB.node)) return void x.UL.get(eB.node)?.cancel()
            if (null != tl.current) {
              ;(tl.current.abort(), (tl.current = null), e8(null))
              return
            }
            if (null == e4 || "ready" !== eQ.status || !eQ.chatgpt) return
            let l = (0, z.E)(n, "signin", "signup", "other-account") ? "chatgpt" : n
            ;(0, E.yy)(eB, a.CodexLoginMethodSelected, { method: l, ...e4 })
            let r = (0, s.JFB)(eB.get(p.B, R.fI), "gatewayOAuth") ? (0, eg.W)() : null,
              o = new AbortController()
            ;((tl.current = o), e8(o))
            let i = !1,
              c = !1
            await (async () => {
              try {
                var e
                let c,
                  { useDesktopAuth: d, useStreamlinedLoginUx: u } =
                    ((c = (e = (0, D.XM)(e5, "3446609779")).get("enabled", !1)),
                    {
                      useDesktopAuth: e.get("use_desktop_auth", c),
                      useStreamlinedLoginUx: e.get("use_streamlined_login_ux", c),
                    }),
                  {
                    authUrl: g,
                    completion: f,
                    setBrowserUrl: p,
                  } = await (0, h.NR)({
                    scope: eB,
                    signal: o.signal,
                    useHostedLoginSuccessPage: !0,
                    useStreamlinedLogin: u,
                  })
                if (g && !o.signal.aborted) {
                  let e = !d || eG ? void 0 : (await L.appServices.appInfo.get()).chatGptDesktopAuthOrigin
                  if (o.signal.aborted) return
                  let l = (function (e, t) {
                      if ("signin" === t) return e
                      try {
                        let n = new URL(e),
                          l = "/codex/desktop-auth" === n.pathname ? n.searchParams.get("authorize_url") : null,
                          r = null == l ? n : new URL(l)
                        switch (t) {
                          case "signup":
                            r.searchParams.set("screen_hint", "signup")
                            break
                          case "google":
                            ;(r.searchParams.set("screen_hint", "login_or_signup"),
                              r.searchParams.set("connection", "google-oauth2"))
                            break
                          case "microsoft":
                            ;(r.searchParams.set("screen_hint", "login_or_signup"),
                              r.searchParams.set("connection", "windowslive"))
                            break
                          case "apple":
                            ;(r.searchParams.set("screen_hint", "login_or_signup"),
                              r.searchParams.set("connection", "apple"))
                            break
                          case "email":
                            r.searchParams.set("screen_hint", "login_or_signup")
                            break
                          case "other-account":
                            r.searchParams.set("prompt", "select_account")
                        }
                        return (null != l && n.searchParams.set("authorize_url", r.toString()), n.toString())
                      } catch {
                        return e
                      }
                    })(g, n),
                    r = (0, K.Z)({
                      authUrl: l,
                      codexAppVersion: (0, K.y)(eB),
                      desktopAuthOrigin: e,
                      includeCodexOriginStableId: !0,
                      loginHint: t,
                      useDesktopAuth: d && !eG,
                      useStreamlinedLoginUx: u,
                    })
                  p(r) && (0, k.E0)({ href: r, initiator: "open_in_browser_bridge", openTarget: "external-browser" })
                }
                let m = await f
                if (o.signal.aborted) return
                if (m.success) {
                  if (!(await tB())) return
                  i = !0
                  let e = { method: l, ...e4, ...(0, O.tY)(m.onboardingEntrypoint) }
                  if (
                    (null != r ? r(e) : (0, E.yy)(eB, a.CodexLoginSuccess, e),
                    eZ.removeQueries({ queryKey: ["vscode", "account-info"], exact: !0 }),
                    eG)
                  ) {
                    ;(e$(), await eF(eH("/"), { replace: !0 }))
                    return
                  }
                  ;(tI(),
                    eB.set(I.pi, !0),
                    null != m.onboardingEntrypoint && (0, O.mU)(eB, m.onboardingEntrypoint),
                    eB.set(N.Z, m.onboardingEntrypoint),
                    e$(),
                    eF(eH("/welcome"), { replace: !0 }))
                } else
                  ((0, E.yy)(eB, a.CodexLoginFailure, { method: l, errorKind: eW(m.error), ...e4 }),
                    e6((0, s.Rt_)(m.error ?? "Unknown error")))
              } catch (e) {
                if (e instanceof Error && "AbortError" === e.name) {
                  ;(null != tk && (eB.set(b.em, "choose"), ti(!0)),
                    (c = !0),
                    (0, E.yy)(eB, a.CodexLoginFailure, { method: l, errorKind: "abort", ...e4 }))
                  return
                }
                ;((0, E.yy)(eB, a.CodexLoginFailure, { method: l, errorKind: eW(e), ...e4 }), e6((0, s.Rt_)(e)))
              }
            })().finally(() => {
              let e = ["chatgpt-browser-session-profiles", !0]
              ;(i ||
                c ||
                o.signal.aborted ||
                (null != tl.current && tl.current !== o) ||
                eZ.getQueryData(e)?.length !== 0 ||
                eZ.resetQueries({ queryKey: e, exact: !0 }),
                tl.current === o && (tl.current = null),
                e8((e) => (e === o ? null : e)))
            })
          }),
          (eV[67] = tB),
          (eV[68] = eH),
          (eV[69] = eQ.chatgpt),
          (eV[70] = eQ.status),
          (eV[71] = e4),
          (eV[72] = eF),
          (eV[73] = tk),
          (eV[74] = eZ),
          (eV[75] = eB),
          (eV[76] = e6),
          (eV[77] = tI),
          (eV[78] = e5),
          (eV[79] = e$),
          (eV[80] = eG),
          (eV[81] = eb))
        : (eb = eV[81])
      let tW = eb
      eV[82] !== td ||
      eV[83] !== tB ||
      eV[84] !== eH ||
      eV[85] !== tm ||
      eV[86] !== eQ.api ||
      eV[87] !== eQ.status ||
      eV[88] !== e4 ||
      eV[89] !== eF ||
      eV[90] !== eB ||
      eV[91] !== e6 ||
      eV[92] !== tI ||
      eV[93] !== e$ ||
      eV[94] !== eG
        ? ((ey = async () => {
            let e = td.trim()
            if (!e || tm || null == e4 || "ready" !== eQ.status || !eQ.api) return
            let t = new AbortController()
            ;(tp(t),
              await (async () => {
                try {
                  if ((await (0, f.ls)(eB, R.fI).loginWithApiKey(e), t.signal.aborted || !(await tB()))) return
                  if (((0, E.yy)(eB, a.CodexLoginSuccess, { method: "apikey", ...e4 }), eG)) {
                    ;(e$(), await eF(eH("/"), { replace: !0 }))
                    return
                  }
                  ;(tI(), eB.set(I.pi, !0), eB.set(N.Z, void 0), e$(), eF(eH("/welcome"), { replace: !0 }))
                } catch (e) {
                  if (t.signal.aborted) return
                  ;((0, E.yy)(eB, a.CodexLoginFailure, { method: "apikey", errorKind: eW(e), ...e4 }),
                    e6((0, s.Rt_)(e)))
                }
              })().finally(() => {
                tp((e) => (e === t ? null : e))
              }))
          }),
          (eV[82] = td),
          (eV[83] = tB),
          (eV[84] = eH),
          (eV[85] = tm),
          (eV[86] = eQ.api),
          (eV[87] = eQ.status),
          (eV[88] = e4),
          (eV[89] = eF),
          (eV[90] = eB),
          (eV[91] = e6),
          (eV[92] = tI),
          (eV[93] = e$),
          (eV[94] = eG),
          (eV[95] = ey))
        : (ey = eV[95])
      let t$ = ey
      if (tC?.status === "pending") {
        let e
        return (
          eV[96] !== tC.isChecking || eV[97] !== tC.warning || eV[98] !== tD || eV[99] !== tz || eV[100] !== eB
            ? ((e = (0, l.jsx)(V.cI, {
                children:
                  null == tC.warning
                    ? (0, l.jsxs)("div", {
                        className:
                          "flex h-full w-full flex-col items-center justify-center gap-3 text-codex-description",
                        children: [
                          (0, l.jsx)(A.y, { className: "h-4 w-4 text-default" }),
                          (0, l.jsx)(u.A, {
                            id: "electron.onboarding.login.bedrock.finishing",
                            defaultMessage: "Finishing Amazon Bedrock sign-in\u2026",
                          }),
                        ],
                      })
                    : (0, l.jsx)(eu.o, {
                        unverified: "unverified" === tC.warning,
                        isChecking: tC.isChecking,
                        onRetry: tz,
                        onContinue: async () => {
                          ;(eB.set(ed.sL, !0), await tD())
                        },
                      }),
              })),
              (eV[96] = tC.isChecking),
              (eV[97] = tC.warning),
              (eV[98] = tD),
              (eV[99] = tz),
              (eV[100] = eB),
              (eV[101] = e))
            : (e = eV[101]),
          e
        )
      }
      if (null != te && "chatgpt" !== te.stage) {
        let e
        return (
          eV[102] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(ef.m, {})), (eV[102] = e))
            : (e = eV[102]),
          e
        )
      }
      if ("ready" !== eQ.status || (!eQ.api && !eQ.chatgpt)) {
        let e,
          t,
          n = "loading" !== eQ.status
        return (
          eV[103] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(ez.G, { hostId: R.fI })), (eV[103] = e))
            : (e = eV[103]),
          eV[104] !== n
            ? ((t = (0, l.jsx)(V.cI, { contentReady: n, children: e })), (eV[104] = n), (eV[105] = t))
            : (t = eV[105]),
          t
        )
      }
      if (null == e4) {
        let e
        return (
          eV[106] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, l.jsx)(V.cI, {
                contentReady: !1,
                children: (0, l.jsxs)("div", {
                  className: "flex h-full w-full flex-col items-center justify-center gap-3 text-codex-description",
                  children: [
                    (0, l.jsx)(A.y, { className: "h-4 w-4 text-default" }),
                    (0, l.jsx)(u.A, { id: "electron.onboarding.login.loading", defaultMessage: "Loading\u2026" }),
                  ],
                }),
              })),
              (eV[106] = e))
            : (e = eV[106]),
          e
        )
      }
      let tF = L.appServices?.appServerLifecycle
      if (tS && null != tF && (0, z.E)(tv, "connecting", "choose")) {
        let e,
          t,
          n,
          r,
          a = "connecting" === tv
        return (
          eV[107] !== eB
            ? ((e = () => eB.set(b.em, null)),
              (t = (e) =>
                (async function (e, t) {
                  try {
                    let { provider: n } = await (0, f.ls)(e, R.fI).createCustomGateway(t)
                    return n.id
                  } catch (t) {
                    let e = eA.safeParse(t)
                    if (e.success) throw new e_(e.data.message, { cause: t })
                    throw t
                  }
                })(eB, e)),
              (eV[107] = eB),
              (eV[108] = e),
              (eV[109] = t))
            : ((e = eV[108]), (t = eV[109])),
          eV[110] !== tK || eV[111] !== eB
            ? ((n = async (e) => {
                if ("choose" === eB.get(b.em) && eB.get(b.mN)) {
                  eB.set(b.em, "connecting")
                  try {
                    let t = await (async function (e, t, n) {
                      let l = (0, f.ls)(e, R.fI),
                        r = await l.sendRequest("config/read", { includeLayers: !0, cwd: null }),
                        a = e.get(ek.Q, R.fI)
                      if ("ready" !== a.status || (!a.api && !a.chatgpt)) throw Error("Gateway sign-in is unavailable")
                      let { data: o, defaultProviderId: i } = await eN(e, a.api, r)
                      if (!o.some(({ id: e }) => e === n)) throw Error("Gateway is no longer available")
                      if (i !== n) {
                        let e = (0, ej.uy)(r.layers)
                        if (!e?.expectedVersion) throw Error("The user configuration version is unavailable")
                        if (
                          null !=
                          (
                            await l.setDefaultModelProvider(n, {
                              filePath: e.filePath,
                              expectedVersion: e.expectedVersion,
                            })
                          ).overriddenMetadata
                        )
                          throw Error("The default model provider is managed")
                      }
                      return (await t.restart(R.fI), eI(e, n))
                    })(eB, tF, e)
                    if ("cancelled" === t) return void eB.set(b.em, "choose")
                    if ("primary" === t) {
                      ;(eB.set(b.em, { primaryProviderId: e }), ti(!1))
                      return
                    }
                    ;(eB.set(b.em, null), await tK())
                  } catch (e) {
                    throw (eB.set(b.em, "choose"), e)
                  }
                }
              }),
              (eV[110] = tK),
              (eV[111] = eB),
              (eV[112] = n))
            : (n = eV[112]),
          eV[113] !== e1 || eV[114] !== a || eV[115] !== e || eV[116] !== t || eV[117] !== n
            ? ((r = (0, l.jsx)(V.cI, {
                fullBleed: !0,
                children: (0, l.jsx)(eE, { allowApiKey: e1, busy: a, onBack: e, onCreate: t, onSelect: n }),
              })),
              (eV[113] = e1),
              (eV[114] = a),
              (eV[115] = e),
              (eV[116] = t),
              (eV[117] = n),
              (eV[118] = r))
            : (r = eV[118]),
          r
        )
      }
      if (e3 && th && null != tF) {
        let e, t
        return (
          eV[119] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => tw(!1)), (eV[119] = e)) : (e = eV[119]),
          eV[120] !== tK || eV[121] !== eq || eV[122] !== eB
            ? ((t = (0, l.jsx)(V.cI, {
                fullBleed: !0,
                children: (0, l.jsx)(eD, {
                  onBack: e,
                  onSubmit: async (e) => {
                    try {
                      await (0, f.ls)(eB, R.fI).sendRequest("account/gcp/setup", e)
                    } catch (e) {
                      if (!(0, s.Rg6)(e, "account/gcp/setup")) throw e
                      throw Error(
                        eq.formatMessage({
                          id: "electron.onboarding.login.gcp.unsupported",
                          defaultMessage: "This app server does not support Google Cloud setup",
                        }),
                      )
                    }
                    ;(await tF.restart(R.fI), await tK())
                  },
                }),
              })),
              (eV[120] = tK),
              (eV[121] = eq),
              (eV[122] = eB),
              (eV[123] = t))
            : (t = eV[123]),
          t
        )
      }
      if (e1 && null != tA) {
        let e, t, n
        return (
          eV[124] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = () => {
                ;((tM.current = tM.current + 1), t_(null))
              }),
              (t = () => {
                t_(tx)
              }),
              (eV[124] = e),
              (eV[125] = t))
            : ((e = eV[124]), (t = eV[125])),
          eV[126] !== tA.detectedCredentials ||
          eV[127] !== tA.errorMessage ||
          eV[128] !== tA.isDetecting ||
          eV[129] !== tA.isSubmitting ||
          eV[130] !== tA.supportsAccessKeys ||
          eV[131] !== tA.supportsAwsCredentials ||
          eV[132] !== tP ||
          eV[133] !== tO
            ? ((n = (0, l.jsx)(V.cI, {
                fullBleed: !0,
                children: (0, l.jsx)(ei, {
                  detectedCredentials: tA.detectedCredentials,
                  errorMessage: tA.errorMessage,
                  isDetecting: tA.isDetecting,
                  isSubmitting: tA.isSubmitting,
                  supportsAwsCredentials: tA.supportsAwsCredentials,
                  supportsAccessKeys: tA.supportsAccessKeys,
                  onBack: e,
                  onClearError: t,
                  onDetectCredentials: tP,
                  onSubmit: tO,
                }),
              })),
              (eV[126] = tA.detectedCredentials),
              (eV[127] = tA.errorMessage),
              (eV[128] = tA.isDetecting),
              (eV[129] = tA.isSubmitting),
              (eV[130] = tA.supportsAccessKeys),
              (eV[131] = tA.supportsAwsCredentials),
              (eV[132] = tP),
              (eV[133] = tO),
              (eV[134] = n))
            : (n = eV[134]),
          n
        )
      }
      let tq,
        tH = eY?.governmentWorkspaceRequired === !0 && eY !== eJ
      ;(eV[135] !== eY ? ((ew = () => eX(eY)), (eV[135] = eY), (eV[136] = ew)) : (ew = eV[136]),
        eV[137] !== e0 || eV[138] !== eY || eV[139] !== tW || eV[140] !== tn
          ? ((ev = (e) => {
              ;(e.preventDefault(), e0 && !tn && (eX(eY), tW()))
            }),
            (eV[137] = e0),
            (eV[138] = eY),
            (eV[139] = tW),
            (eV[140] = tn),
            (eV[141] = ev))
          : (ev = eV[141]),
        eV[142] === Symbol.for("react.memo_cache_sentinel")
          ? ((eS = (0, l.jsx)(j.L3, {
              children: (0, l.jsx)(u.A, {
                id: "electron.onboarding.login.governmentWorkspaceRequired.title",
                defaultMessage: "Government workspace required",
              }),
            })),
            (eV[142] = eS))
          : (eS = eV[142]),
        eV[143] === Symbol.for("react.memo_cache_sentinel")
          ? ((eC = (0, l.jsx)(S.c7, {
              title: eS,
              subtitle: (0, l.jsx)(j.rr, {
                children: (0, l.jsx)(u.A, {
                  id: "electron.onboarding.login.governmentWorkspaceRequired.description",
                  defaultMessage:
                    "This app is configured for government use. Sign in again and select your government workspace.",
                }),
              }),
            })),
            (eV[143] = eC))
          : (eC = eV[143]))
      let tZ = !e0 || tn
      return (
        eV[144] === Symbol.for("react.memo_cache_sentinel")
          ? ((eL = (0, l.jsx)(u.A, {
              id: "electron.onboarding.login.governmentWorkspaceRequired.signIn",
              defaultMessage: "Sign in",
            })),
            (eV[144] = eL))
          : (eL = eV[144]),
        eV[145] !== tZ
          ? ((eP = (0, l.jsx)(S.Es, { children: (0, l.jsx)(v.$, { type: "submit", disabled: tZ, children: eL }) })),
            (eV[145] = tZ),
            (eV[146] = eP))
          : (eP = eV[146]),
        eV[147] !== ev || eV[148] !== eP
          ? ((eR = (0, l.jsxs)(S.R4, { variant: "confirmation", as: "form", onSubmit: ev, children: [eC, eP] })),
            (eV[147] = ev),
            (eV[148] = eP),
            (eV[149] = eR))
          : (eR = eV[149]),
        eV[150] !== tH || eV[151] !== ew || eV[152] !== eR
          ? ((eK = (0, l.jsx)(j.lG, { open: tH, onOpenChange: ew, children: eR })),
            (eV[150] = tH),
            (eV[151] = ew),
            (eV[152] = eR),
            (eV[153] = eK))
          : (eK = eV[153]),
        eV[154] !== e0 ||
        eV[155] !== td ||
        eV[156] !== tt ||
        eV[157] !== t$ ||
        eV[158] !== tW ||
        eV[159] !== tG ||
        eV[160] !== tr ||
        eV[161] !== tm ||
        eV[162] !== tn ||
        eV[163] !== to ||
        eV[164] !== ts ||
        eV[165] !== eQ.api ||
        eV[166] !== eQ.chatgpt ||
        eV[167] !== tk ||
        eV[168] !== eB ||
        eV[169] !== tL ||
        eV[170] !== tR ||
        eV[171] !== tj ||
        eV[172] !== e3
          ? ((eT = ts
              ? (0, l.jsx)("div", {
                  className: "flex h-full w-full",
                  children: (0, l.jsx)($, { onExit: tV, audioContextRef: tN }),
                })
              : (0, l.jsx)(tf, {
                  allowApiKey: eQ.api,
                  allowChatGpt: eQ.chatgpt,
                  apiKeyHelpVariant: (0, z.E)(tq, "link", "explanation", "explanation-with-chatgpt") ? tq : void 0,
                  apiKeyValue: td,
                  canCopySignInLink: null != tt,
                  isApiKeyEntryVisible: tr || (null != tk && !e0),
                  isOtherSignInMethodsVisible: to,
                  isApiKeySignInPending: tm,
                  isChatGptSignInPending: tn,
                  showAmazonBedrockSignIn: null == tk,
                  onApiKeySubmit: t$,
                  onApiKeyValueChange: tu,
                  onChatGptSignIn: tW,
                  onChatGptSignUp: () => tW("signup"),
                  onCopySignInLink: tG,
                  onPlaySnake: tU,
                  onResetApiKeyEntry: (e) => {
                    ;(tE(), "cancel" === e && null != tk && (eB.set(b.em, "choose"), ti(!0)))
                  },
                  onShowApiKeyEntry: tL,
                  onShowOtherSignInMethods: () => ti(!0),
                  onHideOtherSignInMethods: () => ti(!1),
                  onShowBedrockSetup: tR,
                  onShowGatewaySetup: null == tk && tj ? () => eB.set(b.em, "choose") : void 0,
                  onShowGcpSetup: null == tk && e3 ? () => tw(!0) : void 0,
                })),
            (eV[154] = e0),
            (eV[155] = td),
            (eV[156] = tt),
            (eV[157] = t$),
            (eV[158] = tW),
            (eV[159] = tG),
            (eV[160] = tr),
            (eV[161] = tm),
            (eV[162] = tn),
            (eV[163] = to),
            (eV[164] = ts),
            (eV[165] = eQ.api),
            (eV[166] = eQ.chatgpt),
            (eV[167] = tk),
            (eV[168] = eB),
            (eV[169] = tL),
            (eV[170] = tR),
            (eV[171] = tj),
            (eV[172] = e3),
            (eV[173] = eT))
          : (eT = eV[173]),
        eV[174] !== ts || eV[175] !== eK || eV[176] !== eT
          ? ((eO = (0, l.jsxs)(V.cI, { fullBleed: !0, hideHeader: ts, contentReady: ts, children: [eK, eT] })),
            (eV[174] = ts),
            (eV[175] = eK),
            (eV[176] = eT),
            (eV[177] = eO))
          : (eO = eV[177]),
        eO
      )
    }
    function tx(e) {
      return e?.errorMessage == null ? e : { ...e, errorMessage: null }
    }
    function tb(e) {
      return null == e ? null : { ...e, errorMessage: null, isSubmitting: !0 }
    }
    function ty(e) {
      return null == e ? null : { ...e, errorMessage: null, isDetecting: !0 }
    }
  },
  SzCH(e, t, n) {
    n.d(t, { tY: () => c, n6: () => u, zO: () => h, mU: () => d, cX: () => f, og: () => p, _T: () => g, $P: () => m })
    var l = n("iRMi")
    let r = { $type: "protobuf_analytics_events.v1.CodexOnboardingEntrypointLoginSucceeded" },
      a = { $type: "protobuf_analytics_events.v1.CodexOnboardingEntrypointStarted" },
      o = { $type: "protobuf_analytics_events.v1.CodexOnboardingEntrypointCompleted" }
    var i = n("yGJW")
    let s = { life_sciences: l.CodexOnboardingEntrypoint.CODEX_ONBOARDING_ENTRYPOINT_LIFE_SCIENCES }
    function c(e) {
      return null == e ? {} : { onboardingEntrypoint: s[e] }
    }
    function d(e, t) {
      ;(0, i.yy)(e, r, { onboardingEntrypoint: s[t] })
    }
    function u(e, t) {
      ;((0, i.yy)(e, l.CodexOnboardingEntered, { ...c(t) }),
        null != t && (0, i.yy)(e, a, { onboardingEntrypoint: s[t] }))
    }
    function g(e, t, n) {
      ;(0, i.yy)(e, l.CodexOnboardingStepViewed, { step: t, ...c(n) })
    }
    function f(e, t, n) {
      ;(0, i.yy)(e, l.CodexOnboardingStepContinueClicked, { step: t, ...c(n) })
    }
    function p(e, t, n) {
      ;(0, i.yy)(e, l.CodexOnboardingStepSkipped, { step: t, ...c(n) })
    }
    function m(e, t, n) {
      ;(0, i.yy)(e, l.CodexOnboardingWizardStep, { phase: t, action: n })
    }
    function h(e, t) {
      ;(0, i.yy)(e, o, { onboardingEntrypoint: s[t] })
    }
  },
  DIsA(e, t, n) {
    let l = (0, n("Nwp9").m3)("electron:onboarding-login-entrypoint", void 0)
    n.d(t, {}, { Z: l })
  },
}
//# sourceMappingURL=867815.4779b5246f.js.map
