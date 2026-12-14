export const __rspack_esm_ids = [127589]
export const __webpack_modules__ = {
  rRYx(e, t, a) {
    var n = a("alUj")
    a.d(
      t,
      {},
      {
        X: (e) =>
          (0, n.jsx)("svg", {
            width: "1em",
            height: "1em",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            ...e,
            children: (0, n.jsx)("path", {
              fillRule: "evenodd",
              d: "M5.636 5.636a1 1 0 0 1 1.414 0l4.95 4.95 4.95-4.95a1 1 0 0 1 1.414 1.414L13.414 12l4.95 4.95a1 1 0 0 1-1.414 1.414L12 13.414l-4.95 4.95a1 1 0 0 1-1.414-1.414l4.95-4.95-4.95-4.95a1 1 0 0 1 0-1.414Z",
              clipRule: "evenodd",
            }),
          }),
      },
    )
  },
  mYbC(e, t, a) {
    a.d(t, { Y: () => f })
    var n = a("alUj"),
      r = a("on57"),
      i = a("AApV"),
      o = a("UIGa"),
      s = a("JyyI"),
      l = a("zZLM"),
      c = a("fkqc")
    let d = (e) =>
        (0, n.jsx)("svg", {
          width: "1em",
          height: "1em",
          viewBox: "0 0 16 9",
          fill: "currentColor",
          ...e,
          children: (0, n.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M0.292893 0.292893C0.683418 -0.0976311 1.31658 -0.0976311 1.70711 0.292893L8 6.58579L14.2929 0.292894C14.6834 -0.0976305 15.3166 -0.0976304 15.7071 0.292894C16.0976 0.683418 16.0976 1.31658 15.7071 1.70711L8.70711 8.70711C8.31658 9.09763 7.68342 9.09763 7.29289 8.70711L0.292893 1.70711C-0.0976311 1.31658 -0.0976311 0.683417 0.292893 0.292893Z",
          }),
        }),
      u = (e) =>
        (0, n.jsx)("svg", {
          width: "1em",
          height: "1em",
          viewBox: "0 0 10 16",
          fill: "currentColor",
          ...e,
          children: (0, n.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M4.34151 0.747423C4.71854 0.417526 5.28149 0.417526 5.65852 0.747423L9.65852 4.24742C10.0742 4.61111 10.1163 5.24287 9.75259 5.6585C9.38891 6.07414 8.75715 6.11626 8.34151 5.75258L5.00001 2.82877L1.65852 5.75258C1.24288 6.11626 0.61112 6.07414 0.247438 5.6585C-0.116244 5.24287 -0.0741267 4.61111 0.34151 4.24742L4.34151 0.747423ZM0.246065 10.3578C0.608879 9.94139 1.24055 9.89795 1.65695 10.2608L5.00001 13.1737L8.34308 10.2608C8.75948 9.89795 9.39115 9.94139 9.75396 10.3578C10.1168 10.7742 10.0733 11.4058 9.65695 11.7687L5.65695 15.2539C5.28043 15.582 4.7196 15.582 4.34308 15.2539L0.343082 11.7687C-0.0733128 11.4058 -0.116749 10.7742 0.246065 10.3578Z",
          }),
        })
    var p = a("rRYx"),
      h = a("SISV"),
      m = "DropdownIcon-JgkcTM"
    let f = ({
        ref: e,
        onPointerDown: t,
        onKeyDown: a,
        onPointerEnter: d,
        onInteract: u,
        invalid: m,
        disabled: f,
        children: v,
        className: b,
        variant: _ = "outline",
        size: y = "md",
        block: x,
        disablePressable: w,
        opticallyAlign: k,
        pill: C = s.N.pill,
        loading: S,
        onClearClick: M,
        selected: A = !1,
        StartIcon: j,
        dropdownIconType: E = "dropdown",
        ...I
      }) => {
        let N = (0, i.useRef)(null),
          U = !!M && A && !S && !f,
          D = E && "none" !== E && !S,
          R = U || S || D,
          T = !S && !f
        return (0, n.jsxs)("span", {
          ref: (0, o.P)([N, e]),
          className: (0, r.A)("SelectControl-e9frg7", b),
          role: "button",
          tabIndex: f ? -1 : 0,
          onPointerEnter: (e) => {
            ;(w || (0, l.Ny)(e), d?.(e))
          },
          onPointerDown: T
            ? (e) => {
                2 !== e.button && ((e.stopPropagation(), u) ? (e.preventDefault(), u()) : (t?.(e), I.onClick?.(e)))
              }
            : void 0,
          onKeyDown: T
            ? (e) => {
                switch (e.key) {
                  case "ArrowDown":
                  case "ArrowUp":
                  case " ":
                    ;(e.stopPropagation(),
                      e.preventDefault(),
                      u
                        ? u()
                        : N.current?.dispatchEvent(
                            new PointerEvent("pointerdown", { bubbles: !0, cancelable: !0, pointerType: "mouse" }),
                          ))
                    break
                  case "Enter":
                    break
                  default:
                    a?.(e)
                }
              }
            : void 0,
          "data-variant": _,
          "data-block": x ? "" : void 0,
          "data-disable-pressable": w ? "" : void 0,
          "data-pill": C ? "" : void 0,
          "data-size": y,
          "data-optically-align": k,
          "aria-busy": S ? "true" : void 0,
          "data-selected": A,
          "data-loading": S ? "" : void 0,
          "data-invalid": m ? "" : void 0,
          "data-disabled": f ? "" : void 0,
          "aria-disabled": f,
          ...I,
          onClick: void 0,
          children: [
            j && (0, n.jsx)(j, { className: "StartIcon-G0_1KP" }),
            (0, n.jsx)("span", { className: "TriggerText-Yb21lj", children: v }),
            R &&
              (0, n.jsxs)("div", {
                className: "IndicatorWrapper-JSRPnR",
                children: [
                  U &&
                    (0, n.jsx)(c.$, {
                      "aria-label": "Clear current value",
                      className: "Clear-sJKuP1",
                      onPointerDown: (e) => {
                        e.stopPropagation()
                      },
                      onClick: (e) => {
                        ;(e.stopPropagation(), e.preventDefault(), M())
                      },
                      color: "secondary",
                      variant: D ? "ghost" : "solid",
                      size: "3xs",
                      uniform: !0,
                      pill: C,
                      "data-only-child": D ? void 0 : "",
                      children: (0, n.jsx)(p.X, {}),
                    }),
                  S && (0, n.jsx)(h.I, { className: "LoadingIndicator-hecCTu" }),
                  D && (0, n.jsx)(g, { iconType: E }),
                ],
              }),
          ],
        })
      },
      g = ({ iconType: e }) =>
        "chevronDown" === e
          ? (0, n.jsx)(d, { className: (0, r.A)(m, "DropdownIconChevron-I7CDy8") })
          : (0, n.jsx)(u, { className: m })
  },
  elzr(e, t, a) {
    a.d(t, { Select: () => U })
    var n = a("alUj"),
      r = a("on57"),
      i = a("cwZf"),
      o = a("AApV"),
      s = a("JyyI"),
      l = a("glPz"),
      c = a("z303"),
      d = a("lNf7"),
      u = a("pdpP"),
      p = a("zZLM"),
      h = a("fkqc"),
      m = a("U1io"),
      f = a("iX0B"),
      g = a("rRYx"),
      v = a("ArVo"),
      b = a("mYbC"),
      _ = a("UIGa")
    let y = ({ label: e }) => (0, n.jsx)(n.Fragment, { children: e }),
      x = (e) => `Remove ${e.label}`,
      w = ({
        tags: e,
        onRemoveTag: t,
        TagView: a = y,
        getRemoveLabel: i = x,
        ref: s,
        className: l,
        inputClassName: c,
        disabled: d,
        placeholder: u,
        onKeyDown: p,
        startAdornment: h,
        ...m
      }) => {
        let f = (0, o.useRef)(null),
          b = (0, o.useRef)(new Map()),
          w = (t) => {
            let a = e[t]
            a ? b.current.get(a.value)?.focus({ preventScroll: !0 }) : f.current?.focus({ preventScroll: !0 })
          },
          k = (e) => {
            ;(t(e), f.current?.focus({ preventScroll: !0 }))
          }
        return (0, n.jsx)(v.p, {
          ...m,
          ref: (0, _.P)([f, s]),
          className: (0, r.A)("Container-doIFK6", l),
          inputClassName: (0, r.A)("Input-DYJ2Te", c),
          disabled: d,
          placeholder: 0 === e.length ? u : void 0,
          startAdornment: (0, n.jsxs)(n.Fragment, {
            children: [
              h,
              e.map((e, t) =>
                (0, n.jsxs)(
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
                      d || w(t)
                    },
                    onKeyDown: (a) => {
                      if (!d && a.target === a.currentTarget && !a.nativeEvent.isComposing)
                        switch (a.key) {
                          case "ArrowLeft":
                            ;(a.preventDefault(), w(Math.max(0, t - 1)))
                            break
                          case "ArrowRight":
                            ;(a.preventDefault(), w(t + 1))
                            break
                          case "Backspace":
                          case "Delete":
                            ;(a.preventDefault(), k(e))
                        }
                    },
                    children: [
                      (0, n.jsx)("span", { className: "TagValue-n_DT0W", children: (0, n.jsx)(a, { ...e }) }),
                      (0, n.jsx)("button", {
                        className: "TagRemove-sVb4Rm",
                        type: "button",
                        tabIndex: -1,
                        disabled: d,
                        "aria-label": i(e),
                        onClick: (t) => {
                          ;(t.stopPropagation(), k(e))
                        },
                        children: (0, n.jsx)(g.X, { width: 14, height: 14 }),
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
              ;(t.preventDefault(), w(e.length - 1))
              return
            }
            p?.(t)
          },
        })
      }
    var k = a("kVdW"),
      C = a("y3Fg"),
      S = a("b3h3"),
      M = a("vGXl"),
      A = a("hokd")
    let j = (0, o.createContext)(null),
      E = () => {
        let e = (0, o.use)(j)
        if (!e) throw Error("Select components must be wrapped in <Select />")
        return e
      },
      I = ({ label: e }) => (0, n.jsx)(n.Fragment, { children: e }),
      N = ({ values: e, selectedAll: t }) => {
        let a = t ? "All selected" : ((0, S.Np)(e) ?? "Select...")
        return (0, n.jsx)(n.Fragment, { children: a })
      }
    function U(e) {
      let {
          id: t,
          "aria-label": a,
          "aria-labelledby": r,
          "aria-describedby": i,
          required: l,
          value: p,
          name: h,
          multiple: m,
          variant: f = "outline",
          size: g = "md",
          dropdownIconType: v = "dropdown",
          loading: b = !1,
          open: _,
          onOpenChange: y,
          clearable: x = !1,
          disabled: w = !1,
          invalid: k = !1,
          placeholder: C = "Select...",
          loadingPlaceholder: M = "Loading...",
          pill: A = s.N.pill,
          disablePressable: E,
          listWidth: U,
          options: D,
          pagination: T,
          footer: O,
          actions: L = [],
          side: z = "bottom",
          avoidCollisions: K = !0,
          onChange: G,
          optionClassName: H,
          optionIndicatorPosition: B = "start",
          OptionView: F,
          TriggerStartIcon: q,
          endAdornment: $,
          triggerClassName: Y,
          onTriggerClickCapture: V,
          opticallyAlign: W,
          TriggerView: J,
          searchPlaceholder: Z = "",
          searchValue: X,
          searchPredicate: Q,
          searchEmptyMessage: ee = "No results found.",
          onSearchChange: et,
          searchable: ea,
          listMaxWidth: en = "auto",
          __isWidget: er = !1,
          forceNativeSelect: ei = !1,
        } = e,
        eo = e.block ?? "ghost" !== f,
        es = e.align ?? (eo ? "center" : "start"),
        el = e.alignOffset ?? ("center" === es ? 0 : -5),
        ec = e.listMinWidth ?? (eo ? "auto" : 300)
      if (ei && m && u.Cu) throw Error("Select: `forceNativeSelect` is only supported when `multiple` is false.")
      let ed = (0, S.op)(e),
        eu = m ? e.getTagRemoveLabel : void 0,
        ep = (0, c.Y)((e, t = !1) => {
          m ? G((0, S.rO)(ed, e, t)) : G(e)
        }),
        eh = (0, d.K)((e) => y?.(e)),
        em = y ? eh : void 0,
        ef = (0, d.K)((e) => et?.(e)),
        eg = et ? ef : void 0,
        ev = (0, d.K)((e) => V?.(e)),
        eb = V ? ev : void 0,
        e_ = (0, o.useMemo)(() => L, [L.length]),
        ey = (0, o.useRef)(L)
      ey.current = L
      let ex = (0, o.useCallback)((e) => {
          ey.current.find((t) => t.id === e)?.onSelect(e)
        }, []),
        ew = (0, o.useId)(),
        ek = `select-trigger-${ew}`,
        eC = (0, S.Lf)(D, ea),
        eS = (0, o.useMemo)(() => ({ "aria-label": a, "aria-labelledby": r, "aria-describedby": i }), [i, a, r]),
        eM = (0, o.useMemo)(
          () => (m ? { multiple: !0, value: p, TriggerView: J ?? N } : { multiple: !1, value: p, TriggerView: J ?? I }),
          [m, p, J],
        ),
        eA = (0, o.useMemo)(
          () => ({
            ...eM,
            triggerId: ek,
            id: t,
            name: h,
            required: l,
            options: D,
            pagination: T,
            selectedOptions: ed,
            getTagRemoveLabel: eu,
            endAdornment: $,
            placeholder: C,
            loadingPlaceholder: M,
            loading: b,
            open: _,
            onOpenChange: em,
            clearable: x,
            variant: f,
            pill: A,
            disablePressable: E,
            size: g,
            dropdownIconType: v,
            block: eo,
            align: es,
            alignOffset: el,
            side: z,
            avoidCollisions: K,
            listWidth: U,
            listMinWidth: ec,
            listMaxWidth: en,
            searchPlaceholder: Z,
            searchEmptyMessage: ee,
            searchPredicate: Q,
            onSearchChange: eg,
            TriggerStartIcon: q,
            triggerClassName: Y,
            onTriggerClickCapture: eb,
            opticallyAlign: W,
            optionClassName: H,
            optionIndicatorPosition: B,
            OptionView: F,
            footer: O,
            actions: e_,
            onActionSelect: ex,
            onSelectRef: ep,
            searchable: eC,
            disabled: w,
            invalid: k,
            __isWidget: er,
            forceNativeSelect: ei,
          }),
          [
            eM,
            ek,
            t,
            l,
            h,
            D,
            T,
            ed,
            eu,
            $,
            C,
            M,
            b,
            _,
            em,
            x,
            f,
            A,
            E,
            g,
            v,
            eo,
            es,
            el,
            z,
            K,
            U,
            ec,
            en,
            Z,
            ee,
            Q,
            eg,
            q,
            Y,
            eb,
            W,
            H,
            B,
            F,
            O,
            e_,
            ex,
            ep,
            eC,
            w,
            k,
            er,
            ei,
          ],
        )
      return (0, n.jsx)(j.Provider, {
        value: eA,
        children: ei ? (0, n.jsx)(R, { ariaProps: eS }) : (0, n.jsx)(P, { ariaProps: eS, searchValue: X }),
      })
    }
    let D = (e) => {
        let {
            triggerId: t,
            id: a,
            required: r,
            value: i,
            multiple: s,
            options: l,
            selectedOptions: c,
            loading: d,
            disabled: u,
            invalid: p,
            clearable: h,
            name: m,
            variant: f,
            pill: g,
            disablePressable: v,
            size: _,
            dropdownIconType: y,
            placeholder: x,
            loadingPlaceholder: w,
            block: k,
            opticallyAlign: C,
            triggerClassName: M,
            onTriggerClickCapture: A,
            TriggerStartIcon: j,
            TriggerView: I,
            onSelectRef: N,
            __isWidget: U,
            forceNativeSelect: D,
          } = E(),
          { onOpenChange: R, ariaProps: T, ...O } = e,
          P = T?.["aria-label"],
          L = T?.["aria-labelledby"],
          z = T?.["aria-describedby"],
          K = s ? i[0] : i,
          G = d ? w : x,
          H = (m || a) && !D,
          B = (0, o.useId)(),
          F = (0, o.useId)(),
          q = (0, o.useMemo)(() => (0, S.eU)(l, K) || { value: "", label: G }, [K, l, G]),
          $ = s ? i.length > 0 : !!i,
          Y = d || !$,
          V = (0, o.useMemo)(() => (0, S.ez)(), []),
          W = (0, o.useMemo)(() => {
            if (!s) return { values: [], selectedAll: !1 }
            let e = l.flatMap((e) => ("options" in e ? e.options : e))
            return {
              values: c.length ? c : [{ value: "", label: G }],
              selectedAll: e.length > 0 && e.length <= i.length,
            }
          }, [s, l, c, i, G]),
          J = (0, o.useMemo)(() => (L ? `${L} ${B}` : P ? `${F} ${B}` : void 0), [F, P, L, B])
        return (0, n.jsxs)(b.Y, {
          id: t,
          "aria-labelledby": J,
          "aria-describedby": z,
          className: M,
          selected: !Y,
          variant: f,
          pill: g,
          disablePressable: v,
          block: k,
          size: _,
          disabled: u,
          invalid: p,
          "aria-invalid": p || void 0,
          loading: d,
          StartIcon: j,
          opticallyAlign: C,
          onClickCapture: A,
          dropdownIconType: y,
          onClearClick: h
            ? () => {
                ;(N.current({ value: "", label: "" }), R?.(!1))
              }
            : void 0,
          onInteract: R,
          onKeyDown: (e) => {
            let t = e.key
            if (!s && (0, S.er)(t)) {
              let a = V(t)
              e.stopPropagation()
              let n = (0, S.tE)(l, a, K)
              n && N.current(n)
            }
          },
          "data-w-component": U ? "select" : void 0,
          ...O,
          children: [
            P &&
              !L &&
              (0, n.jsx)("span", {
                id: F,
                className: "sr-only w-full h-0 left-0 bottom-0 pointer-events-none",
                children: P,
              }),
            (0, n.jsx)("span", { id: B, children: s ? (0, n.jsx)(I, { ...W }) : (0, n.jsx)(I, { ...q }) }),
            H &&
              (0, n.jsx)("input", {
                id: a,
                name: m,
                value: K,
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
          multiple: a,
          name: i,
          options: o,
          placeholder: s,
          block: l,
          loading: c,
          onSelectRef: d,
          onTriggerClickCapture: u,
        } = E()
        if (a) throw Error("Rendered native select while using `multiple` selection mode.")
        return (0, n.jsx)("div", {
          className: "flex min-w-0",
          children: (0, n.jsxs)("div", {
            className: (0, r.A)("relative max-w-full", l && "w-full"),
            children: [
              (0, n.jsxs)("select", {
                name: i,
                "aria-label": e["aria-label"],
                "aria-labelledby": e["aria-labelledby"],
                "aria-describedby": e["aria-describedby"],
                className: A.A.NativeSelect,
                value: t,
                onClickCapture: u,
                onKeyDown: (e) => {
                  e.stopPropagation()
                },
                onChange: (e) => {
                  let t = e.target.value,
                    a = (0, S.eU)(o, t)
                  a && d.current(a)
                },
                disabled: c,
                "data-native-selectcontrol": "",
                children: [
                  !t && (0, n.jsx)("option", { value: "", children: s }),
                  o.map((e) => ((0, S.vO)(e) ? (0, n.jsx)(T, { ...e }, e.label) : (0, n.jsx)(O, { ...e }, e.value))),
                ],
              }),
              (0, n.jsx)(D, { ariaProps: e, tabIndex: -1, "aria-hidden": "true" }),
            ],
          }),
        })
      },
      T = ({ label: e, options: t }) =>
        (0, n.jsx)("optgroup", { label: e, children: t.map((e) => (0, n.jsx)(O, { ...e }, e.value)) }),
      O = ({ value: e, label: t, disabled: a }) => (0, n.jsx)("option", { value: e, disabled: a, children: t }),
      P = ({ ariaProps: e, searchValue: t }) => {
        let {
            triggerId: a,
            loading: r,
            open: c,
            onOpenChange: d,
            side: u,
            align: h,
            alignOffset: f,
            avoidCollisions: g,
            listWidth: v,
            listMinWidth: b,
            listMaxWidth: _,
            block: y,
            onTriggerClickCapture: x,
            multiple: w,
            value: S,
            options: j,
            pagination: I,
            searchable: N,
            searchPredicate: U,
            onSearchChange: R,
            footer: T,
            onSelectRef: O,
            searchEmptyMessage: P,
            OptionView: K,
            optionClassName: G,
            optionIndicatorPosition: H,
          } = E(),
          [B, F] = (0, o.useState)(!1),
          q = (0, o.useRef)(null),
          $ = (0, o.useRef)(null),
          Y = (0, m.jS)(),
          V = (0, o.useRef)(!1),
          W = (0, o.useRef)(null),
          {
            searchTerm: J,
            filteredOptions: Z,
            clearSearchTerm: X,
            changeSearchTerm: Q,
          } = (0, M.W)({ options: j, searchable: N, searchValue: t, searchPredicate: U, onSearchChange: R }),
          ee = !N || !!T || !R || j.some((e) => !("options" in e) || e.options.length > 0),
          et = ee || !!J.trim(),
          ea = (c ?? B) && et,
          en = (0, M.m)({
            options: j,
            filteredOptions: Z,
            open: ea,
            selectedValue: w ? S[0] : S,
            searchTerm: J,
            pagination: I,
          }),
          { searchInputProps: er, handleKeyDown: ei, focus: eo } = en,
          es = er.ref,
          el = (e) => {
            let t = (void 0 === e ? !ea : e) && et
            if (t === ea) return
            let n = !!q.current?.contains(document.activeElement)
            ;(t || X(),
              void 0 === c && F(t),
              d?.(t),
              t ||
                setTimeout(() => {
                  let e = document.activeElement,
                    t = !!q.current?.contains(e),
                    r = n && e === document.body
                  ;(t || r) &&
                    ((V.current = !0), document.getElementById(a)?.focus({ preventScroll: !0 }), (V.current = !1))
                }))
          }
        return (
          (0, l.r)(ea, () => {
            el(!1)
          }),
          (0, n.jsxs)(i.bL, {
            open: ea,
            onOpenChange: (e) => {
              ;(r && e) || el(e)
            },
            modal: !1,
            children: [
              N
                ? (0, n.jsx)(i.Mz, {
                    asChild: !0,
                    children: (0, n.jsx)("div", {
                      ref: $,
                      className: A.A.SearchControl,
                      "data-block": y ? "" : void 0,
                      onClickCapture: x,
                      children: (0, n.jsx)(L, {
                        ariaProps: e,
                        searchInputProps: er,
                        searchTerm: J,
                        onOpen: () => {
                          V.current || el(!0)
                        },
                        onKeyDown: (e) => {
                          if (ea && T && "Tab" === e.key && !e.shiftKey) {
                            let t = q.current?.querySelector("[data-select-footer]")
                            for (let a of Array.from(
                              t?.querySelectorAll(
                                "a[href], button, input, select, textarea, [tabindex], [contenteditable='true']",
                              ) ?? [],
                            ).filter(
                              (e) =>
                                e.tabIndex >= 0 &&
                                !e.matches(":disabled, input[type='hidden']") &&
                                !e.closest("[hidden], [inert]"),
                            ))
                              if ((a.focus(), a.ownerDocument.activeElement === a)) {
                                ;((W.current = a), e.preventDefault())
                                return
                              }
                          }
                          ea || ("ArrowDown" !== e.key && "ArrowUp" !== e.key)
                            ? ea && ei(e)
                            : (e.preventDefault(), el(!0))
                        },
                        onChange: (e) => {
                          let t = ee || !!e.trim()
                          ea && !t ? el(!1) : (Q(e), void 0 === c && F(t), !ea && t && d?.(!0))
                        },
                      }),
                    }),
                  })
                : (0, n.jsx)(i.l9, { asChild: !0, children: (0, n.jsx)(D, { ariaProps: e, onOpenChange: el }) }),
              (0, n.jsx)(i.ZL, {
                forceMount: !0,
                container: Y,
                children: (0, n.jsx)(k.F, {
                  className: A.A.Menu,
                  enterDuration: 350,
                  exitDuration: 200,
                  children:
                    ea &&
                    (0, n.jsx)(
                      i.UC,
                      {
                        onKeyDownCapture: (e) => {
                          "Tab" === e.key &&
                            e.shiftKey &&
                            e.target === W.current &&
                            (es.current?.focus(), e.preventDefault(), e.stopPropagation())
                        },
                        ref: q,
                        forceMount: !0,
                        className: A.A.MenuList,
                        side: u,
                        sideOffset: 5,
                        align: h,
                        alignOffset: f,
                        avoidCollisions: g,
                        collisionPadding: { bottom: 30, top: 30 },
                        onOpenAutoFocus: (e) => {
                          ;(e.preventDefault(), eo())
                        },
                        onCloseAutoFocus: p.iB,
                        onEscapeKeyDown: p.iB,
                        onInteractOutside: (e) => {
                          e.target instanceof Node && $.current?.contains(e.target) && e.preventDefault()
                        },
                        onMouseDown: (e) => {
                          N &&
                            !(e.target instanceof Element && e.target.closest("[data-select-footer]")) &&
                            e.preventDefault()
                        },
                        style: (0, p.mW)({
                          scale: s.N.pressable ? void 0 : "1",
                          "select-list-width": v,
                          "select-list-min-width": b,
                          "select-list-max-width": _,
                        }),
                        children: (0, n.jsxs)("div", {
                          className: A.A.MenuInner,
                          onKeyDown: ei,
                          tabIndex: N ? -1 : 0,
                          children: [
                            (0, n.jsx)(C.U, {
                              state: en,
                              options: Z,
                              value: S,
                              searchable: N,
                              searchTerm: J,
                              emptyMessage: P,
                              pagination: I,
                              OptionView: K,
                              optionClassName: G,
                              optionIndicatorPosition: H,
                              onSelect: (e, t) => {
                                ;(O.current(e, w && t), w ? N && Q("") : el(!1))
                              },
                            }),
                            (0, n.jsx)(z, { onClose: () => el(!1) }),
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
      L = ({ ariaProps: e, searchInputProps: t, searchTerm: a, onChange: i, onOpen: s, onKeyDown: l }) => {
        let {
            triggerId: c,
            id: d,
            name: u,
            required: p,
            value: m,
            multiple: b,
            selectedOptions: _,
            getTagRemoveLabel: y,
            size: x,
            pill: k,
            variant: C,
            disabled: S,
            invalid: M,
            loading: j,
            loadingPlaceholder: I,
            placeholder: N,
            searchPlaceholder: U,
            triggerClassName: D,
            opticallyAlign: R,
            TriggerStartIcon: T,
            TriggerView: O,
            clearable: P,
            onSelectRef: L,
            endAdornment: z,
          } = E(),
          K = t.ref,
          G = _[0],
          H = !b && !a && null != G,
          B = (0, o.useId)(),
          F = {
            ...e,
            ...t,
            id: c,
            className: (0, r.A)(D, "ghost" === C && A.A.SearchGhost),
            size: x,
            pill: k,
            variant: "ghost" === C ? "outline" : C,
            disabled: S || j,
            invalid: M,
            opticallyAlign: R,
            value: a,
            placeholder: j ? I : U || N,
            onChange: (e) => i(e.target.value),
            onFocus: s,
            onClick: s,
            onKeyDown: l,
            "aria-busy": j || void 0,
            endAdornment: z,
          }
        return (0, n.jsxs)(n.Fragment, {
          children: [
            b
              ? (0, n.jsx)(w, {
                  ...F,
                  tags: _,
                  getRemoveLabel: y,
                  onRemoveTag: (e) => L.current(e, !0),
                  startAdornment: T ? (0, n.jsx)(T, {}) : void 0,
                })
              : (0, n.jsx)(v.p, {
                  ...F,
                  inputClassName: A.A.SearchInput,
                  onKeyDown: (e) => {
                    if (
                      "Backspace" === e.key &&
                      P &&
                      H &&
                      !e.nativeEvent.isComposing &&
                      !e.altKey &&
                      !e.ctrlKey &&
                      !e.metaKey
                    ) {
                      ;(e.preventDefault(), L.current({ value: "", label: "" }))
                      return
                    }
                    l(e)
                  },
                  placeholder: H ? "" : F.placeholder,
                  "aria-describedby": [e["aria-describedby"], H ? B : void 0].filter(Boolean).join(" ") || void 0,
                  startAdornment: H
                    ? (0, n.jsx)("span", {
                        id: B,
                        className: A.A.SearchSelection,
                        role: "presentation",
                        onClick: S || j ? void 0 : s,
                        children: (0, n.jsx)(O, { ...G }),
                      })
                    : T
                      ? (0, n.jsx)(T, {})
                      : (0, n.jsx)(f.v, { width: 16, height: 16, className: "fill-secondary" }),
                  endAdornment:
                    P && _.length > 0
                      ? (0, n.jsx)(h.$, {
                          color: "secondary",
                          variant: "ghost",
                          size: "3xs",
                          uniform: !0,
                          "aria-label": "Clear current value",
                          disabled: S || j,
                          onClick: () => {
                            ;(L.current({ value: "", label: "" }), i(""), K.current?.focus())
                          },
                          children: (0, n.jsx)(g.X, {}),
                        })
                      : z,
                }),
            (u || d) &&
              (0, n.jsx)("input", {
                id: d,
                name: u,
                value: b ? (m[0] ?? "") : m,
                required: p,
                tabIndex: -1,
                inert: !0,
                "aria-hidden": "true",
                className: "sr-only",
                onChange: () => {},
                onFocus: () => K.current?.focus(),
              }),
          ],
        })
      },
      z = ({ onClose: e }) => {
        let { actions: t, footer: a } = E()
        return 0 !== t.length || a
          ? (0, n.jsxs)("div", {
              className: A.A.ActionsContainer,
              children: [
                a ? (0, n.jsx)(C.G, { children: a }) : null,
                t.map((t) => (0, n.jsx)(K, { ...t, onClose: e }, t.id)),
              ],
            })
          : null
      },
      K = ({ id: e, label: t, Icon: a, className: i, onClose: o }) => {
        let { onActionSelect: s } = E(),
          l = () => {
            ;(s(e), o())
          }
        return (0, n.jsx)("div", {
          className: A.A.Action,
          onPointerUp: l,
          onKeyDown: (e) => {
            switch (e.key) {
              case "Tab":
                break
              case "Enter":
              case " ":
                ;(e.stopPropagation(), l())
                break
              default:
                e.stopPropagation()
            }
          },
          tabIndex: 0,
          children: (0, n.jsxs)("div", {
            className: (0, r.A)(A.A.ActionInner, i),
            children: [a && (0, n.jsx)(a, { role: "presentation" }), t],
          }),
        })
      }
  },
  ujF8(e, t, a) {
    a.d(t, { T: () => l })
    var n = a("alUj"),
      r = a("on57"),
      i = a("AApV"),
      o = a("UIGa"),
      s = a("zZLM")
    let l = (e) => {
      let t = (0, i.useRef)(null),
        a = (0, i.useId)(),
        l = `search-ui-input-${a}`,
        {
          id: c,
          name: d,
          variant: u = "outline",
          size: p = "md",
          gutterSize: h,
          className: m,
          autoComplete: f,
          disabled: g = !1,
          readOnly: v = !1,
          invalid: b = !1,
          allowAutofillExtensions: _ = !!d || (!!f && "off" !== f),
          onFocus: y,
          onBlur: x,
          onAnimationStart: w,
          onAutofill: k,
          autoSelect: C,
          rows: S = 3,
          maxRows: M,
          autoResize: A,
          maxHeight: j,
          resize: E = "none",
          ref: I,
          onChange: N,
          __isWidget: U,
          ...D
        } = e,
        [R, T] = (0, i.useState)(!1),
        O = A ? Math.max(M ?? 10, S) : S,
        P = "none" !== E
      ;(0, i.useEffect)(() => {
        C && t.current?.select()
      }, [C])
      let L = (0, i.useCallback)(() => {
        if (!A || !t.current || void 0 === O) return
        t.current.style.height = "0px"
        let e = t.current.scrollHeight
        t.current.style.height = e + "px"
      }, [A, O])
      return (
        (0, i.useEffect)(() => {
          L()
        }, [e.value, S, L]),
        (0, n.jsx)("div", {
          className: (0, r.A)("Container-DlbkjP", m),
          "data-w-component": U ? "textarea" : "",
          "data-variant": u,
          "data-size": p,
          "data-gutter-size": h,
          "data-focused": R,
          "data-disabled": g ? "" : void 0,
          "data-readonly": v ? "" : void 0,
          "data-invalid": b ? "" : void 0,
          style: (0, s.mW)({
            "textarea-min-rows": `${S}`,
            "textarea-max-rows": `${O}`,
            "textarea-max-height": j,
            ...(P ? { "textarea-resize": E, "textarea-resizer-visibility": "visible" } : null),
          }),
          children: (0, n.jsx)("textarea", {
            ...D,
            onChange: (e) => {
              ;(N?.(e), L())
            },
            ref: (0, o.P)([t, I]),
            id: c || (_ ? void 0 : l),
            className: "Textarea-_fosA7",
            name: d,
            autoComplete: f,
            readOnly: v,
            disabled: g,
            rows: S,
            onFocus: (e) => {
              ;(T(!0), y?.(e))
            },
            onBlur: (e) => {
              ;(T(!1), x?.(e))
            },
            onAnimationStart: (e) => {
              ;(w?.(e), "native-autofill-in" === e.animationName && k?.())
            },
            "data-lpignore": !_ || void 0,
            "data-1p-ignore": !_ || void 0,
          }),
        })
      )
    }
  },
  OwuR(e, t, a) {
    var n = a("ASxG"),
      r = a("oo2L"),
      i = a("v2mk"),
      o = a("kK7d"),
      s = a("eShZ")
    class l extends Error {
      code
      constructor(e) {
        ;(super(e), (this.code = e))
      }
    }
    let c = { 401: "server-auth-rejected", 403: "server-auth-rejected", 404: "server-not-found" },
      d = {
        400: "invalid-configuration",
        401: "sign-in-required",
        403: "custom-app-not-allowed",
        422: "invalid-configuration",
      },
      u = (e) => ({ [r.ok]: (0, r.MR)(), "ChatGPT-Account-Id": e })
    function p(e, t, a) {
      if ("tunnel" === e) {
        let e = a.trim()
        return /^tunnel_(?:[a-z0-9]{4}_)?[a-z0-9]{32}$/.test(e) ? { tunnel_id: e } : null
      }
      let n = t.trim()
      if (!/^https?:\/\/[^/?#\s@\\]+(?:[/?#]|$)/i.test(n) || /[\s\\]|\p{Cc}/u.test(n)) return null
      try {
        let e = new URL(n)
        return ("http:" !== e.protocol && "https:" !== e.protocol) || !e.hostname || e.username || e.password
          ? null
          : { mcp_url: n }
      } catch {
        return null
      }
    }
    function h(e) {
      return e.size <= 10240 && ("image/png" === e.type.toLowerCase() || e.name.toLowerCase().endsWith(".png"))
    }
    function m(e) {
      return 413 === e
        ? "request-too-large"
        : 429 === e
          ? "rate-limited"
          : e >= 500 && e <= 599
            ? "service-unavailable"
            : null
    }
    async function f(e, t, a) {
      let n = await o.CodexRequest.safePost("/aip/connectors/mcp/oauth_config", {
        surface: "plugin_management",
        additionalHeaders: u(e),
        requestBody: t,
        expectedErrorStatuses: [400, 401, 403, 404, 413, 422, 424, 429],
        signal: a,
      }).catch((e) => {
        if (s.FetchError.hasStatus(e, 404)) return null
        throw e
      })
      return n?.oauth_config ?? null
    }
    function g(e, t) {
      return "USER_DEFINED" === t ||
        ("DCR" === t && e?.registration_url?.trim()) ||
        ("CIMD" === t && e?.client_id_metadata_document_supported)
        ? t
        : e?.client_id_metadata_document_supported
          ? "CIMD"
          : e?.registration_url?.trim()
            ? "DCR"
            : "USER_DEFINED"
    }
    function v(e, t = !1) {
      return [
        ...new Set(
          [
            ...(e.config.token_endpoint_auth_methods_supported ?? []),
            "none",
            "client_secret_post",
            "client_secret_basic",
            ...(t && !e.discovered ? ["private_key_jwt"] : []),
          ]
            .map((e) => e.trim())
            .filter(Boolean),
        ),
      ]
        .filter((e) => t || "private_key_jwt" !== e)
        .filter(
          (a) =>
            !e.clientSecret.trim() ||
            (0, i.E)(a, "none", "client_secret_post", "client_secret_basic") ||
            (t && "private_key_jwt" === a),
        )
        .sort((e, t) => ("none" === e ? -1 : "none" === t ? 1 : e.localeCompare(t)))
    }
    function b(e, t = !1) {
      let a = v(e, t)
      return "private_key_jwt" === e.tokenAuthMethod && a.includes("private_key_jwt")
        ? "private_key_jwt"
        : e.clientSecret.trim()
          ? "client_secret_basic" === e.tokenAuthMethod
            ? "client_secret_basic"
            : "client_secret_post"
          : a.includes(e.tokenAuthMethod)
            ? e.tokenAuthMethod
            : "none"
    }
    async function _(e, t, a) {
      let { oauth_clients: n } = await o.CodexRequest.safeGet("/aip/connectors/oauth_clients", {
        surface: "plugin_management",
        additionalHeaders: u(e),
        parameters: { query: { service: t } },
        signal: a,
      })
      return !!n?.length
    }
    function y(e) {
      return [
        ...new Set(
          e
            .split(/\r?\n|,/)
            .map((e) => e.trim())
            .filter(Boolean),
        ),
      ]
    }
    a.d(
      t,
      {},
      {
        $K: _,
        BG: f,
        DS: h,
        Lx: b,
        Qq: async function (e) {
          if (null != e.icon && !h(e.icon)) throw new l("invalid-icon")
          let t = { supported_auth: [] }
          if (
            (("NONE" === e.authentication || "MIXED" === e.authentication) && t.supported_auth?.push({ type: "NONE" }),
            "API_KEY" === e.authentication &&
              t.supported_auth?.push({
                type: "API_KEY",
                header_scheme:
                  "CUSTOM_HEADER" === e.apiKeyHeader
                    ? { type: "CUSTOM_HEADER", header_name: e.customHeaderName.trim() }
                    : { type: e.apiKeyHeader },
              }),
            "OAUTH" === e.authentication || "MIXED" === e.authentication)
          ) {
            let a = e.oauthSettings,
              n = a?.supportsPkceS256 && !a.config.pkce_methods?.length,
              r =
                null == a
                  ? await f(e.accountId, e.target)
                  : {
                      ...a.config,
                      pkce_required: !!n || a.config.pkce_required,
                      pkce_methods: n ? ["S256"] : a.config.pkce_methods,
                      authorization_url: a.config.authorization_url.trim(),
                      token_url: a.config.token_url.trim(),
                      registration_url: a.config.registration_url?.trim() || null,
                      authorization_server_base: a.config.authorization_server_base?.trim() || null,
                      authorization_response_iss_parameter_supported:
                        !0 === a.config.authorization_response_iss_parameter_supported
                          ? !!a.config.authorization_server_base?.trim()
                          : a.config.authorization_response_iss_parameter_supported,
                      resource: a.config.resource?.trim() || null,
                      base_scopes: y(a.baseScopes),
                      oidc_configuration_url: a.config.oidc_configuration_url?.trim() || null,
                      oidc_userinfo_endpoint: a.config.oidc_userinfo_endpoint?.trim() || null,
                      oidc_scopes_supported: y(a.oidcScopes),
                      token_endpoint_auth_methods_supported: a.discovered
                        ? a.config.token_endpoint_auth_methods_supported
                        : [a.tokenAuthMethod],
                      supports_domain_restriction: !1,
                    }
            if (null == r) throw new l("oauth-unavailable")
            if (!r.authorization_url || !r.token_url) throw new l("invalid-oauth-endpoints")
            for (let e of [
              r.authorization_url,
              r.token_url,
              r.registration_url,
              r.authorization_server_base,
              r.oidc_configuration_url,
              r.oidc_userinfo_endpoint,
            ])
              if (e && null == p("url", e, "")) throw new l("invalid-oauth-url")
            t.supported_auth?.push(r)
            let i = g(r, a?.clientMode)
            if ("USER_DEFINED" === i) {
              let n = a ? b(a, e.allowPrivateKeyJwt) : "none",
                r = e.allowPrivateKeyJwt && "private_key_jwt" === n
              if (r && !a?.privateKeyPem.trim()) throw new l("oauth-private-key-required")
              if (a?.clientId.trim())
                t.oauth_client_params = {
                  client_id: a.clientId.trim(),
                  client_secret: r
                    ? JSON.stringify({
                        private_key_pem: a.privateKeyPem.trim(),
                        private_key_jwt_kid: a.privateKeyJwtKid.trim() || void 0,
                      })
                    : a.clientSecret.trim(),
                  token_endpoint_auth_method: (function (e) {
                    switch (e) {
                      case "none":
                      case "client_secret_post":
                      case "client_secret_basic":
                      case "private_key_jwt":
                        return e
                      default:
                        return
                    }
                  })(n),
                }
              else {
                if (r || a?.clientSecret.trim()) throw new l("oauth-client-id-required")
                let t = "mcp_url" in e.target ? new URL(e.target.mcp_url).origin : null
                if (!(e.hasPreconfiguredOAuthClient ?? (null != t && (await _(e.accountId, t)))))
                  throw new l("oauth-client-id-required")
              }
            }
            if (null != a) {
              ;((t.use_cimd = "USER_DEFINED" === i ? void 0 : "CIMD" === i),
                (t.oidc_enabled = !!r.oidc_configuration_url && a.oidcEnabled))
              let e = y(a.scopes)
              t.default_scopes = a.discovered ? e.filter((e) => r.scopes_supported?.includes(e)) : e
            }
          }
          let a = e.icon,
            n =
              null == a
                ? null
                : await new Promise((e, t) => {
                    let n = new FileReader()
                    ;((n.onload = () => ("string" == typeof n.result ? e(n.result) : t(new l("icon-read-failed")))),
                      (n.onerror = () => t(new l("icon-read-failed"))),
                      n.readAsDataURL(a))
                  }),
            { connector: r } = await o.CodexRequest.safePost("/aip/connectors/mcp", {
              surface: "plugin_management",
              additionalHeaders: u(e.accountId),
              requestBody: {
                name: e.name.trim(),
                description: e.description.trim(),
                ...e.target,
                logo_url: n,
                auth_request: t,
              },
              expectedErrorStatuses: [400, 401, 403, 409, 413, 422, 424, 429],
            })
          return { connector: r, uploadedLogo: n }
        },
        UK: y,
        Xw: function (e, t) {
          let a = new URL(e),
            n = "http:" === a.protocol || "https:" === a.protocol ? a.origin : "https://chatgpt.com"
          return {
            redirect: new URL(
              null == t ? "/connector_platform_oauth_redirect" : `/connector/oauth/${encodeURIComponent(t)}`,
              n,
            ).href,
            metadata: new URL(null == t ? "/oauth/client.json" : `/oauth/${encodeURIComponent(t)}/client.json`, n).href,
          }
        },
        Yr: function (e) {
          let t
          if (e instanceof l) return e.code
          if (!(e instanceof s.FetchError)) return null
          if ("network" === e.errorKind) return "network-error"
          if ("tunnel_client_network_access_denied" === e.errorCode) return "tunnel-network-denied"
          try {
            t = n.Ikc({ detail: n.L5J() }).parse(JSON.parse(e.message)).detail
          } catch {}
          let a = n.KCZ([n.YjP(), n.Ikc({ message: n.YjP() }).transform((e) => e.message)]).safeParse(t).data
          if (403 === e.status && "Developer mode is required" === a) return "developer-mode-required"
          if (409 === e.status && null != a && /^Connector with name '[\s\S]*' already exists$/.test(a))
            return "name-already-exists"
          if (
            400 === e.status &&
            null != a &&
            ("Failed to resolve OAuth client" === a ||
              /^The server \S+ doesn't support (usable CIMD or RFC 7591 Dynamic Client Registration|RFC 7591 Dynamic Client Registration)$/.test(
                a,
              ))
          )
            return "oauth-registration-failed"
          let r = n
            .Ikc({
              type: n.euz("mcp_error"),
              kind: n.k5n(["http", "network", "json_rpc", "invalid_response"]),
              upstream_status: n.aig().int().min(100).max(599).nullish(),
              upstream_error_code: n.YjP().nullish(),
            })
            .safeParse(t)
          if (424 === e.status && r.success) {
            switch (r.data.upstream_error_code) {
              case "tunnel_client_network_access_denied":
                return "tunnel-network-denied"
              case "tunnel_client_not_seen":
              case "tunnel_client_not_connected":
                return "tunnel-unavailable"
            }
            let { kind: e, upstream_status: t } = r.data
            return "network" === e
              ? "server-unreachable"
              : null != t && (0, i.E)(e, "http", "invalid_response")
                ? (c[t] ?? m(t) ?? "invalid-server-response")
                : "invalid-server-response"
          }
          return d[e.status] ?? m(e.status)
        },
        cK: v,
        cz: p,
        ev: async function (e) {
          return (
            (
              await o.CodexRequest.safeGet("/aip/connectors/mcp/tunnels", {
                surface: "plugin_management",
                additionalHeaders: u(e),
              })
            ).tunnels ?? []
          )
        },
        rX: function (e) {
          let t = g(e),
            a = (e?.token_endpoint_auth_methods_supported ?? [])
              .map((e) => e.trim())
              .filter(Boolean)
              .sort((e, t) => e.localeCompare(t))
          return {
            config: e ?? { type: "OAUTH", authorization_url: "", token_url: "" },
            discovered: null != e,
            supportsPkceS256: !1,
            clientMode: t,
            clientId: "",
            clientSecret: "",
            privateKeyPem: "",
            privateKeyJwtKid: "",
            tokenAuthMethod:
              "USER_DEFINED" === t
                ? "none"
                : (["none", "client_secret_post", "client_secret_basic"].find((e) => a.includes(e)) ?? a[0] ?? "none"),
            scopes: (e?.scopes_supported ?? []).join("\n"),
            baseScopes: (e?.base_scopes ?? []).join("\n"),
            oidcScopes: (e?.oidc_scopes_supported ?? []).join("\n"),
            oidcEnabled: !!e?.oidc_configuration_url,
          }
        },
        rw: l,
        u_: g,
      },
    )
  },
  hVYU(e, t, a) {
    a.d(t, { PersonalMcpTemplateSetupDialog: () => e_ })
    var n = a("alUj"),
      r = a("niyd"),
      i = a("AApV")
    let o = {
      oauthAuthorizationUrl: ["authorization_url", "authorizationUrl"],
      oauthTokenUrl: ["token_url", "tokenUrl"],
      oauthRegistrationUrl: ["registration_url", "registrationUrl"],
      oauthAuthorizationServerBase: ["authorization_server_base", "authorizationServerBase"],
      oauthOidcConfigurationUrl: ["oidc_configuration_url", "oidcConfigurationUrl"],
      oauthOidcUserinfoEndpoint: ["oidc_userinfo_endpoint", "oidcUserinfoEndpoint"],
    }
    function s(e, t) {
      let a = { ...e.edits },
        n = (function (e) {
          if (!e) return {}
          let t = {}
          for (let [a, [n]] of Object.entries(o)) {
            let r = e[n]
            null != r && Object.assign(t, { [a]: r })
          }
          return (
            e.client &&
              ((t.oauthClientMode =
                "provided" === e.client.mode ? "USER_DEFINED" : "dcr" === e.client.mode ? "DCR" : "CIMD"),
              "provided" === e.client.mode &&
                ((t.oauthClientId = e.client.client_id),
                null != e.client.token_endpoint_auth_method &&
                  (t.oauthTokenEndpointAuthMethod = e.client.token_endpoint_auth_method))),
            null != e.resource && (t.oauthResource = e.resource),
            null != e.base_scopes && (t.oauthBaseScopes = e.base_scopes.join("\n")),
            null != e.default_scopes && (t.oauthRequestedScopes = [...e.default_scopes]),
            null != e.oidc_enabled && (t.oauthOidcEnabled = e.oidc_enabled),
            null != e.oidc_scopes_supported && (t.oauthOidcScopesSupported = e.oidc_scopes_supported.join("\n")),
            t
          )
        })(e.declaration?.declared),
        r = t?.settings,
        i = t?.defaultScopesSpecified === !1 ? null : t?.defaultScopes,
        s = t
          ? {
              oauthClientMode: t.preconfiguredClientAvailable ? "USER_DEFINED" : (t.clientModes[0] ?? "USER_DEFINED"),
              oauthTokenEndpointAuthMethod: t.tokenEndpointAuthMethods[0] ?? "",
              ...(null == i ? {} : { oauthRequestedScopes: i }),
              ...(r
                ? {
                    oauthResource: r.resource,
                    oauthBaseScopes: r.baseScopes.join("\n"),
                    oauthOidcScopesSupported: r.oidcScopesSupported.join("\n"),
                  }
                : {}),
            }
          : {},
        l = {
          oauthClientMode: "USER_DEFINED",
          oauthClientId: "",
          oauthClientSecret: "",
          oauthTokenEndpointAuthMethod: "none",
          oauthRequestedScopes: [],
          oauthBaseScopes: "",
          oauthAuthorizationUrl: "",
          oauthTokenUrl: "",
          oauthRegistrationUrl: "",
          oauthAuthorizationServerBase: "",
          oauthResource: "",
          oauthOidcEnabled: !1,
          oauthOidcConfigurationUrl: "",
          oauthOidcUserinfoEndpoint: "",
          oauthOidcScopesSupported: "",
        },
        c = Object.fromEntries(Object.keys(l).map((e) => [e, "unset"])),
        d = []
      for (let e of Object.keys(l))
        for (let [t, r] of [
          [s, "discovered"],
          [n, "declared"],
          [a, "edited"],
        ])
          Object.hasOwn(t, e) && (Object.assign(l, { [e]: t[e] }), (c[e] = r))
      if (t) {
        for (let e of ["oauthRequestedScopes", "oauthBaseScopes", "oauthResource"])
          "declared" === c[e] && Object.hasOwn(s, e) && JSON.stringify(n[e]) !== JSON.stringify(s[e]) && d.push(e)
        for (let [e, [, t]] of Object.entries(o)) {
          let a = r?.[t] ?? ""
          ;(("declared" === c[e] || "edited" === c[e]) && l[e] !== a && d.push(e), (l[e] = a), (c[e] = "discovered"))
        }
        for (let [e, n] of (t.clientModes.includes(l.oauthClientMode) ||
          (d.push("oauthClientMode"), (l.oauthClientMode = s.oauthClientMode), (c.oauthClientMode = "discovered")),
        "USER_DEFINED" !== l.oauthClientMode &&
          ((l.oauthClientId = ""),
          (l.oauthClientSecret = ""),
          (a.oauthClientId = ""),
          (a.oauthClientSecret = ""),
          (c.oauthClientId = "unset"),
          (c.oauthClientSecret = "unset")),
        l.oauthTokenEndpointAuthMethod &&
          !t.tokenEndpointAuthMethods.some((e) => e === l.oauthTokenEndpointAuthMethod) &&
          (d.push("oauthTokenEndpointAuthMethod"),
          (l.oauthTokenEndpointAuthMethod = s.oauthTokenEndpointAuthMethod),
          (c.oauthTokenEndpointAuthMethod = "discovered")),
        [
          ["oauthOidcEnabled", t.oidcAvailable],
          ["oauthOidcScopesSupported", r?.oidcScopesSupported.join("\n") ?? ""],
        ]))
          (("declared" === c[e] || "edited" === c[e]) && l[e] !== n && d.push(e),
            Object.assign(l, { [e]: n }),
            (c[e] = "discovered"))
      }
      return { ...e, edits: a, discovery: t, fields: l, sources: c, conflicts: d }
    }
    function l(e, t, a) {
      if (e.discovery && (t in o || "oauthOidcEnabled" === t || "oauthOidcScopesSupported" === t)) return e
      let n = { ...e.edits, [t]: a }
      return (
        "oauthClientMode" === t && ((n.oauthClientId = ""), (n.oauthClientSecret = "")),
        s({ ...e, edits: n }, e.discovery)
      )
    }
    let c = /\{([^{}]+)\}/g
    var d = a("LPKZ"),
      u = a.n(d),
      p = a("Uokk"),
      h = a("Ot7V"),
      m = a("aQvR")
    let f = (e) =>
      (0, n.jsx)("svg", {
        width: "1em",
        height: "1em",
        viewBox: "0 0 24 24",
        fill: "currentColor",
        ...e,
        children: (0, n.jsx)("path", {
          fillRule: "evenodd",
          d: "M5.293 12.707a1 1 0 0 1 0-1.414l5-5a1 1 0 1 1 1.414 1.414L8.414 11H18a1 1 0 1 1 0 2H8.414l3.293 3.293a1 1 0 0 1-1.414 1.414l-5-5Z",
          clipRule: "evenodd",
        }),
      })
    var g = a("aRCa"),
      v = a("xTMO"),
      b = a("rRYx"),
      _ = a("fkqc"),
      y = a("ArVo"),
      x = a("Kx6F"),
      w = a("elzr"),
      k = a("ujF8")
    function C(e) {
      return [
        ...new Set(
          e
            .split(/[\n,]/u)
            .map((e) => e.trim())
            .filter(Boolean),
        ),
      ]
    }
    function S(e, t = !0) {
      if (!e) return null
      if ("none" === e.type) return { type: "NONE" }
      if ("api_key" === e.type) {
        if (!e.headerScheme) return null
        let t = e.headerName?.trim()
        return "custom_header" !== e.headerScheme || /^[!#$%&'*+.^_`|~A-Za-z0-9-]{1,256}$/u.test(t ?? "")
          ? {
              type: "API_KEY",
              scheme:
                "custom_header" === e.headerScheme ? "CUSTOM_HEADER" : "basic" === e.headerScheme ? "BASIC" : "BEARER",
              ...("custom_header" === e.headerScheme ? { headerName: t } : {}),
            }
          : null
      }
      if (!t) {
        if (!e.discovery?.tokenEndpointAuthMethods.length) return null
        let t =
          e.discovery.preconfiguredClientAvailable || e.declaration?.client_credentials_required === !1
            ? "USER_DEFINED"
            : e.discovery.clientModes.includes("CIMD")
              ? "CIMD"
              : e.discovery.clientModes.includes("DCR")
                ? "DCR"
                : null
        return t ? { type: "mixed" === e.type ? "MIXED" : "OAUTH", clientMode: t } : null
      }
      if (
        !(
          !e ||
          ("oauth" !== e.type && "mixed" !== e.type) ||
          "USER_DEFINED" !== e.fields.oauthClientMode ||
          e.fields.oauthClientId.trim()
        ) &&
        [e.sources.oauthRequestedScopes, e.sources.oauthOidcEnabled].some((e) => "declared" === e || "edited" === e)
      )
        return null
      let a = e.fields,
        n = "USER_DEFINED" === a.oauthClientMode && !a.oauthClientId.trim(),
        r = a.oauthTokenEndpointAuthMethod
      if ("none" !== r && "client_secret_post" !== r && "client_secret_basic" !== r && "private_key_jwt" !== r)
        return null
      if ("USER_DEFINED" === a.oauthClientMode) {
        if (n) {
          if (
            (e.discovery?.preconfiguredClientAvailable !== !0 && e.declaration?.client_credentials_required !== !1) ||
            a.oauthClientSecret
          )
            return null
        } else if (
          (function (e, t = !0) {
            return !!(
              t &&
              (e?.type === "oauth" || e?.type === "mixed") &&
              "USER_DEFINED" === e.fields.oauthClientMode &&
              e.fields.oauthClientId.trim() &&
              ["client_secret_post", "client_secret_basic", "private_key_jwt"].includes(
                e.fields.oauthTokenEndpointAuthMethod,
              ) &&
              !e.fields.oauthClientSecret
            )
          })(e)
        )
          return null
      }
      let i =
        void 0 !== e.discovery ||
        [
          e.sources.oauthAuthorizationUrl,
          e.sources.oauthTokenUrl,
          e.sources.oauthRegistrationUrl,
          e.sources.oauthAuthorizationServerBase,
          e.sources.oauthResource,
          e.sources.oauthBaseScopes,
          e.sources.oauthOidcConfigurationUrl,
          e.sources.oauthOidcUserinfoEndpoint,
          e.sources.oauthOidcScopesSupported,
        ].some((e) => "unset" !== e)
      return {
        type: "mixed" === e.type ? "MIXED" : "OAUTH",
        clientMode: a.oauthClientMode,
        ...("USER_DEFINED" === a.oauthClientMode
          ? { clientId: a.oauthClientId.trim(), clientSecret: a.oauthClientSecret }
          : {}),
        tokenEndpointAuthMethod: r,
        ...(n
          ? {}
          : {
              ...("unset" === e.sources.oauthRequestedScopes ? {} : { scopes: [...a.oauthRequestedScopes] }),
              oidcEnabled: a.oauthOidcEnabled,
            }),
        ...(i
          ? {
              settings: {
                authorizationUrl: a.oauthAuthorizationUrl,
                tokenUrl: a.oauthTokenUrl,
                registrationUrl: a.oauthRegistrationUrl,
                authorizationServerBase: a.oauthAuthorizationServerBase,
                resource: a.oauthResource,
                baseScopes: C(a.oauthBaseScopes),
                oidcConfigurationUrl: a.oauthOidcConfigurationUrl,
                oidcUserinfoEndpoint: a.oauthOidcUserinfoEndpoint,
                oidcScopesSupported: C(a.oauthOidcScopesSupported),
              },
            }
          : {}),
      }
    }
    var M = a("H5Qk")
    let A = (0, M.YK)({
        createdTitle: {
          id: "workspace-plugins.template.created-title",
          defaultMessage: "App created",
          description: "The template instance was created successfully.",
        },
        createdPending: {
          id: "workspace-plugins.template.created-pending",
          defaultMessage:
            "Your app was created. Its plugin page is still becoming available. Refresh to continue setup.",
          description:
            "Keep the successful creation result when canonical plugin lookup is not ready; never repeat creation.",
        },
        createdClose: {
          id: "workspace-plugins.template.created-close",
          defaultMessage: "Close",
          description: "Close the successful app creation result.",
        },
        createdRefresh: {
          id: "workspace-plugins.template.created-refresh",
          defaultMessage: "Refresh",
          description: "Look up the newly created plugin without retrying its creation.",
        },
        previousAttempt: {
          id: "workspace-plugins.template.previous-attempt",
          defaultMessage:
            "A previous creation attempt may have succeeded. Review your apps and private drafts in ChatGPT before trying again. A new attempt may create a duplicate.",
          description:
            "A retained creation marker blocks another attempt without claiming whether the prior write completed.",
        },
        preflightError: {
          id: "workspace-plugins.template.preflight-error",
          defaultMessage:
            "Couldn't complete app setup. No creation request was sent. Check your settings, re-enter any cleared credentials, and try again.",
          description:
            "Creation was proven not dispatched by the server. The administrator can correct setup, re-enter credentials cleared on submission, and explicitly submit again.",
        },
        reviewedAttempt: {
          id: "workspace-plugins.template.reviewed-attempt",
          defaultMessage: "I checked my apps; try again",
          description:
            "Acknowledges review without sending a creation request. The user must separately submit a new attempt, which may create a duplicate.",
        },
        createdLookupFailed: {
          id: "workspace-plugins.template.created-lookup-failed",
          defaultMessage:
            "Your app was created, but we couldn't load its plugin page. Try refreshing again to continue setup.",
          description: "A read-only lookup failed after app creation succeeded. Refresh never repeats creation.",
        },
        serviceScopesHelp: {
          id: "workspace-plugins.template.service-scopes-help",
          defaultMessage: "Leave this as-is to use the template defaults, or override with your own requested scopes.",
          description: "Explains the optional OAuth scopes override for a service template.",
        },
        gitlabScopesHelp: {
          id: "chatgpt.connector_settings.service_template.gitlab_oauth.scopes.help_text",
          defaultMessage: "Enable these scopes for your GitLab OAuth application.",
          description: "Instructions below the read-only GitLab OAuth scopes.",
        },
        serviceBodyWithOAuth: {
          id: "workspace-plugins.template.service-body-with-oauth",
          defaultMessage:
            "Enter your organization's OAuth client details and provider settings. This creates a workspace-specific draft app that can be published afterward.",
          description: "Explains service template setup when provider OAuth credentials are required.",
        },
        serviceBodyWithoutOAuth: {
          id: "workspace-plugins.template.service-body-without-oauth",
          defaultMessage:
            "Enter your organization's provider settings. This creates a workspace-specific draft app that can be published afterward.",
          description: "Explains service template setup when provider OAuth credentials are optional.",
        },
        serviceSetupGuide: {
          id: "chatgpt.connector_settings.service_template.setup_guide.link.label",
          defaultMessage: "Learn more",
          description: "Opens the provider's Help Center setup guide in a new tab.",
        },
        gitlabInstanceTitle: {
          id: "chatgpt.connector_settings.service_template.gitlab_instance.section.title",
          defaultMessage: "GitLab instance",
          description: "Section title above GitLab instance settings.",
        },
        gitlabHostnameHelp: {
          id: "chatgpt.connector_settings.service_template.gitlab_instance.hostname.description",
          defaultMessage:
            "Enter the hostname for your self-managed or Dedicated GitLab instance. Do not use gitlab.com.",
          description: "Help for the GitLab hostname field. Do not translate gitlab.com.",
        },
        gitlabHostnameExample: {
          id: "chatgpt.connector_settings.service_template.gitlab_instance.hostname.placeholder",
          defaultMessage: "gitlab.example.com",
          description: "Example self-managed GitLab hostname. Do not translate the domain.",
        },
        serviceCreateDraft: {
          id: "workspace-plugins.template.service-create-draft",
          defaultMessage: "Create draft",
          description: "Creates an unpublished service template app in this workspace.",
        },
        privateKeyUploadLabel: {
          id: "workspace-plugins.template.private-key-upload",
          defaultMessage: "Drag and drop a .pem file here",
          description: "Prompt for uploading the GitHub App private key PEM file.",
        },
        privateKeyBrowse: {
          id: "workspace-plugins.template.private-key-browse",
          defaultMessage: "Browse files",
          description: "Opens the GitHub private key PEM file picker.",
        },
        privateKeyLoaded: {
          id: "workspace-plugins.template.private-key-loaded",
          defaultMessage: "Loaded {fileName}",
          description: "Status after loading a GitHub private key file into the form.",
        },
        privateKeyFileError: {
          id: "workspace-plugins.template.private-key-file-error",
          defaultMessage:
            "Couldn't read the private key file. Upload a single .pem file up to 16 KB, or paste the key below.",
          description: "Error for an unreadable, oversized, or unsupported private key file.",
        },
        githubWebhookReadyTitle: {
          id: "chatgpt.connector_settings.service_template.github_webhook.ready.title",
          defaultMessage: "Webhook settings",
          description: "Title for the post-create modal state that shows the GitHub webhook URL and secret.",
        },
        githubWebhookReadyBody: {
          id: "chatgpt.connector_settings.service_template.github_webhook.ready.body",
          defaultMessage: "Copy these values into your GitHub App webhook settings.",
          description: "Body text for the post-create modal state that shows the GitHub webhook URL and secret.",
        },
        githubWebhookSecretLabel: {
          id: "chatgpt.connector_settings.service_template.github_webhook.secret.label",
          defaultMessage: "Webhook secret",
          description:
            "Label for the generated GitHub webhook secret value in the GitHub Enterprise app template modal. The admin copies this shared secret into GitHub to verify incoming GitHub webhooks. Short label.",
        },
        webhookUrlLabel: {
          id: "chatgpt.connector_settings.service_template.github_webhook.url.label",
          defaultMessage: "Webhook URL",
          description:
            "Label for the webhook URL field in the service template modal. The admin copies this URL into the provider's webhook settings.",
        },
        githubWebhookSetupDescription: {
          id: "chatgpt.connector_settings.service_template.github_webhook.setup.description",
          defaultMessage:
            "Copy this generated secret into your GitHub App webhook settings. After creation, copy the webhook URL into the same settings.",
          description:
            "Explains how to use the generated GitHub webhook secret and where the webhook URL appears after creation.",
        },
        copySetupValue: {
          id: "workspace-plugins.template.copy-setup-value",
          defaultMessage: "Copy {label}",
          description: "Accessible label for copying a provider setup value.",
        },
        webhookValueUnavailable: {
          id: "workspace-plugins.template.webhook-value-unavailable",
          defaultMessage: "Unavailable",
          description: "Shown when a provider setup value is unavailable in this modal session.",
        },
        webhookDone: {
          id: "workspace-plugins.template.webhook-done",
          defaultMessage: "Done",
          description: "Continues from the GitHub webhook setup result to the created app.",
        },
        serviceTitle: {
          id: "createCustomConnectorModal.createTemplateAppModalTitle",
          defaultMessage: "New {templateName} App",
          description:
            "Modal title shown when creating an app from the {templateName} template. {templateName} is the app template's proper name, such as Databricks or Snowflake, and should not be translated. Use a short noun phrase, not an imperative action label.",
        },
        serviceName: {
          id: "workspace-plugins.template.service-name",
          defaultMessage: "Name",
          description: "Label for the instantiated service template name field.",
        },
        serviceNameHelp: {
          id: "chatgpt.connector_settings.service_template.name.help_text",
          defaultMessage:
            "Use a clear, descriptive name. Workspace members will see it, and ChatGPT uses it to decide when to use this app.",
          description:
            "Helper text under the name field in the app creation modal when an admin creates a workspace app from a template. Explains that the name is visible to workspace members and helps ChatGPT route app usage.",
        },
        serviceDescription: {
          id: "workspace-plugins.template.service-description",
          defaultMessage: "Description",
          description: "Label for the instantiated service template description field.",
        },
        serviceDescriptionHelp: {
          id: "chatgpt.connector_settings.service_template.description.help_text",
          defaultMessage:
            "Describe what the app connects to and what it should be used for. This is shown to workspace members and used by ChatGPT.",
          description:
            "Helper text under the description field in the app creation modal when an admin creates a workspace app from a template. Explains that the description is visible to workspace members and used by ChatGPT.",
        },
        serviceAdvanced: {
          id: "workspace-plugins.template.service-advanced",
          defaultMessage: "Advanced settings",
          description:
            "Button label that reveals optional OAuth client settings for an app template that has a managed OAuth client.",
        },
        serviceHideAdvanced: {
          id: "workspace-plugins.template.service-hide-advanced",
          defaultMessage: "Hide advanced settings",
          description:
            "Button label that hides optional OAuth client settings for an app template that has a managed OAuth client.",
        },
        authTypeTitle: {
          id: "createCustomConnectorModal.authTypeTitle",
          defaultMessage: "Authentication",
          description:
            "Title for a field that allows the user to choose the authentication type for the custom connector.",
        },
        oauthOption: {
          id: "createCustomConnectorModal.oauthOption",
          defaultMessage: "OAuth",
          description: "Dropdown option for OAuth authentication.",
        },
        apiKeyOption: {
          id: "createCustomConnectorModal.apiKeyOption",
          defaultMessage: "Access token / API key",
          description: "Dropdown option for API key authentication.",
        },
        noAuthOption: {
          id: "createCustomConnectorModal.noAuthOption",
          defaultMessage: "No Auth",
          description: "Dropdown option for no authentication.",
        },
        mixedAuthOption: {
          id: "createCustomConnectorModal.mixedAuthOption",
          defaultMessage: "Mixed",
          description: "Dropdown option for mixed authentication.",
        },
        headerSchemeTitle: {
          id: "createCustomConnectorModal.headerSchemeTitle",
          defaultMessage: "Header scheme",
          description: "Label for the header scheme selector when configuring API key auth for a custom MCP connector.",
        },
        bearerHeaderOption: {
          id: "createCustomConnectorModal.bearerHeaderOption",
          defaultMessage: "Bearer",
          description: "Dropdown option for a Bearer authorization header.",
        },
        basicHeaderOption: {
          id: "createCustomConnectorModal.basicHeaderOption",
          defaultMessage: "Basic",
          description: "Dropdown option for HTTP Basic authentication.",
        },
        customHeaderOption: {
          id: "createCustomConnectorModal.customHeaderOption",
          defaultMessage: "Custom header",
          description: "Dropdown option for a custom API key header.",
        },
        customHeaderNamePlaceholder: {
          id: "createCustomConnectorModal.customHeaderNamePlaceholder",
          defaultMessage: "Enter header name",
          description: "Placeholder for the custom header name input when configuring API key auth.",
        },
        customConnectorRiskBanner: {
          id: "createCustomConnectorModal.customConnectorRiskBanner",
          defaultMessage: "Custom MCP servers introduce risk. <link>Learn more</link>",
          description:
            "Banner that appears when a user is creating a custom connector that can link their ChatGPT account with arbitrary external accounts.",
        },
        acceptLabelTitle: {
          id: "createCustomConnectorModal.acceptLabelTitle",
          defaultMessage: "I understand and want to continue",
          description:
            "Title for a checkbox that allows the user to indicate they understand and accept the risks of enabling the custom connector they are about to create.",
        },
        customConnectorRiskSubtitle: {
          id: "chatgpt.apps.custom.creation.risk.description",
          defaultMessage:
            "Only connect to MCP servers you trust. An untrusted server may access or steal information shared through app use, or trick ChatGPT into using tools in unintended ways, including changing or deleting data.",
          description:
            "Warning beside the required acknowledgment in personal and workspace custom MCP app creation. Explains that an untrusted server can access information shared through app use and manipulate tool use to change or delete data. Users must acknowledge these risks before creating the app.",
        },
        verifiedTemplateConnectorRiskSubtitle: {
          id: "admin.plugins.v2.detail.create_custom_connector_modal.risk_acknowledgment.verified_template_data_access_description",
          defaultMessage:
            "This {templateName} template is verified by OpenAI, but OpenAI has not reviewed this specific MCP server. An untrusted server may access or steal information shared through app use, or trick ChatGPT into using tools in unintended ways, including changing or deleting data.",
          description:
            "Warning shown beside the required risk-acknowledgment checkbox when a workspace administrator creates a custom MCP server from an OpenAI-verified provider template in the redesigned plugin admin creation modal. Explains that provider-template verification does not establish trust in the particular workspace-supplied server. An untrusted server can access information shared through app use and manipulate tool use to change or delete data. Placeholder {templateName} is the provider name, such as Snowflake.",
        },
        advancedOauthSettingsDescription: {
          id: "createCustomConnectorModal.advancedOauthSettingsDescription",
          defaultMessage:
            "Review discovered OAuth settings, or enter them manually, then choose a client setup method and configure default scopes",
          description: "Helper text shown under the advanced settings button for OAuth connectors.",
        },
        advancedOauthSettingsRequiresUrl: {
          id: "createCustomConnectorModal.advancedOauthSettingsRequiresUrl",
          defaultMessage: "Enter a valid MCP Server URL to review discovered OAuth settings",
          description:
            "Helper text shown when the OAuth advanced settings button is disabled until a valid MCP URL is entered.",
        },
        advancedOauthSettingsLoading: {
          id: "createCustomConnectorModal.advancedOauthSettingsLoading",
          defaultMessage: "Loading...",
          description: "Temporary label shown while the modal fetches OAuth settings for the advanced panel.",
        },
        tunnelTooltip: {
          id: "createCustomConnectorModal.tunnelTooltip",
          defaultMessage:
            "Secure Tunnel connects your internal MCP server to OpenAI via a customer-hosted tunnel client over outbound-only HTTPS, so no inbound firewall changes are needed.",
          description: "Explains secure tunnel connections.",
        },
        tunnelTooltipAriaLabel: {
          id: "createCustomConnectorModal.tunnelTooltipAriaLabel",
          defaultMessage: "Learn about Secure Tunnel",
          description: "Accessible label for secure tunnel help.",
        },
        connectionTitle: {
          id: "createCustomConnectorModal.connectionTitle",
          defaultMessage: "Connection",
          description: "Label above the connection method toggle.",
        },
        serverUrlToggle: {
          id: "createCustomConnectorModal.serverUrlToggle",
          defaultMessage: "Server URL",
          description: "Select a server URL connection.",
        },
        tunnelToggle: {
          id: "createCustomConnectorModal.tunnelToggle",
          defaultMessage: "Tunnel",
          description: "Select a secure tunnel connection.",
        },
        serverUrlTitle: {
          id: "workspace-plugins.template.server-url",
          defaultMessage: "MCP Server URL",
          description: "Accessible label for the MCP server URL in template setup.",
        },
        snowflakeTemplateExplanation: {
          id: "chatgpt.connector_settings.snowflake_template.setup.help_text",
          defaultMessage:
            "Enter your organization's provider settings. This creates a workspace-specific draft app that can be published afterward. <link>Learn more</link>",
          description:
            "Introduction in the Snowflake app-template setup modal for workspace administrators. Provider settings are the organization's Snowflake server configuration. A draft app is unpublished until the admin publishes it for workspace members. The <link> tag opens the Snowflake setup guide in a new browser tab. Use concise, instructional body copy.",
        },
        modalTitle: {
          id: "admin.plugins.v2.detail.create_custom_connector_modal.title",
          defaultMessage: "New custom plugin",
          description:
            "Modal title shown when a workspace administrator creates a custom plugin instance from a reusable plugin template on the redesigned plugin admin detail page. Use the exact short noun phrase from the design.",
        },
        customNameTitle: {
          id: "admin.plugins.v2.detail.create_custom_connector_modal.custom_name.label",
          defaultMessage: "Custom name",
          description:
            "Label above the editable suffix of the custom plugin name in the redesigned plugin admin template creation modal. The template name is shown as a fixed prefix inside the same field.",
        },
        customNamePlaceholder: {
          id: "admin.plugins.v2.detail.create_custom_connector_modal.custom_name.placeholder",
          defaultMessage: "Custom name",
          description:
            "Placeholder inside the editable suffix portion of the custom plugin name field on the redesigned plugin admin template creation modal.",
        },
        customNameWorkspacePlaceholder: {
          id: "admin.plugins.v2.detail.create_custom_connector_modal.custom_name.workspace_placeholder",
          defaultMessage: "for {workspaceName}",
          description:
            "Placeholder for the editable custom plugin name suffix, after the fixed template name. workspaceName is the current workspace's display name; for example, the full field reads Oracle Analytics for HC Test Workspace.",
        },
        descriptionTitle: {
          id: "workspace-plugins.template.description-label",
          defaultMessage: "Description (240 characters)",
          description:
            "Label above the optional description field when creating an MCP template instance. The parenthetical text communicates the maximum character count for this field.",
        },
        descriptionPlaceholder: {
          id: "createCustomConnectorModal.descriptionPlaceholder",
          defaultMessage: "Explain what it does in a few words",
          description: "Placeholder for the connector description textarea",
        },
        v2ShortDescriptionTitle: {
          id: "admin.plugins.v2.detail.create_custom_connector_modal.short_description.label",
          defaultMessage: "Short description (30 characters)",
          description: "Label and character limit for the user-facing summary of a new custom plugin.",
        },
        v2ShortDescriptionPlaceholder: {
          id: "admin.plugins.v2.detail.create_custom_connector_modal.short_description.placeholder",
          defaultMessage: "Tell users when to use this plugin",
          description: "Placeholder for the user-facing summary of a new custom plugin.",
        },
        v2DescriptionTitle: {
          id: "admin.plugins.v2.detail.create_custom_connector_modal.description.label_220",
          defaultMessage: "Description (220 characters)",
          description:
            "Label and character limit for the description used by ChatGPT to select a custom plugin. The limit matches the installed-plugin prompt formatter.",
        },
        v2DescriptionPlaceholder: {
          id: "admin.plugins.v2.detail.create_custom_connector_modal.description.placeholder",
          defaultMessage: "Tell the model when to use this plugin",
          description:
            "Placeholder in the optional description field when a workspace administrator creates a plugin instance from a plugin template in Admin Console. Asks the administrator to describe when the AI model should use this plugin. Keep the instruction concise.",
        },
        readTheGuideLink: {
          id: "createCustomConnectorModal.readTheGuideLink",
          defaultMessage: "Read the guide",
          description: "Link to a guide that explains how to create a custom connector.",
        },
      }),
      j = (e) => {
        let t = ((e) => {
          let t = e.trim()
          if (!/^https?:\/\/[^/?#\s@\\]+(?:[/?#]|$)/i.test(t) || /[\s\x00-\x1F\x7F\\]/.test(t)) return null
          try {
            let e = new URL(t)
            if (("http:" !== e.protocol && "https:" !== e.protocol) || !e.hostname || e.username || e.password)
              return null
            return t
          } catch {
            return null
          }
        })(e)
        if (!t || /[{}\u0085]|%7[bd]/iu.test(t) || new URL(t).hash) return null
        let a = /^https?:\/\/[^/?#]*([^?#]*)/iu
          .exec(t)[1]
          .replace(/;[^/]*$/u, "")
          .split("/")
          .filter(Boolean)
        for (let e = 0; e < a.length - 1; e++) {
          let n = a[e + 1]
          if ("mcp" === a[e] && n.startsWith("tunnel_"))
            return /^tunnel_(?:[a-z0-9]{4}_)?[a-z0-9]{32}(?![\s\S])/u.test(n) ? null : t
        }
        return t
      }
    var E = a("on57"),
      I = a("VsZQ"),
      N = a("ygO2"),
      U = a("uuN8"),
      D = a("DU0b"),
      R = a("tO3J"),
      T = a("sMz9")
    let O = { cimd: "CIMD", dcr: "DCR", provided: "USER_DEFINED" }
    function P(e) {
      return /-----(?:BEGIN|END)(?:\s|$)/iu.test(e)
    }
    function L(e, t) {
      let a = t.length,
        n = [a]
      return (
        a >= 256 ? (n = [130, Math.floor(a / 256), a % 256]) : a >= 128 && (n = [129, a]),
        new Uint8Array([e, ...n, ...t])
      )
    }
    function z(e) {
      return L(48, new Uint8Array([2, 1, 0, 48, 13, 6, 9, 42, 134, 72, 134, 247, 13, 1, 1, 1, 5, 0, ...L(4, e)]))
    }
    function K(e) {
      return Uint8Array.from(e, (e) => e.charCodeAt(0))
    }
    function G(e) {
      return crypto.subtle.importKey("pkcs8", e, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, !1, ["sign"])
    }
    var H = "Field-kDhZBv",
      B = "Textarea-EG9wRg"
    let F = "custom"
    function q(e) {
      let t,
        a,
        o,
        s = (0, r.c)(30),
        {
          urlTemplate: l,
          form: c,
          pluginName: d,
          firstName: u,
          logoUrl: h,
          serverUrlGuide: m,
          oauthSetupGuide: f,
          onGuideClick: g,
          renderGuideIcon: v,
          discover: b,
          discoveryStatus: _,
          onSubmit: y,
          locked: x,
          saving: w,
          notice: k,
          onClose: C,
        } = e,
        M = void 0 === _ ? "idle" : _,
        A = void 0 !== x && x,
        j = void 0 !== w && w,
        [E, I] = (0, i.useState)("details")
      s[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { name: "", description: "" }), (s[0] = t)) : (t = s[0])
      let [N, U] = (0, i.useState)(t),
        [D, R] = (0, i.useState)(),
        [T, P] = (0, i.useState)(!1)
      s[1] !== y || s[2] !== N
        ? ((a =
            y &&
            (async (e) => {
              "name-conflict" === (await y(e, N)) && (R(N.name.trim()), I("details"))
            })),
          (s[1] = y),
          (s[2] = N),
          (s[3] = a))
        : (a = s[3])
      let L = a
      if ("details" === E) {
        let e, t
        return (
          s[4] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => I("server")), (s[4] = e)) : (e = s[4]),
          s[5] !== N || s[6] !== u || s[7] !== h || s[8] !== C || s[9] !== d || s[10] !== D
            ? ((t = (0, n.jsx)($, {
                pluginName: d,
                firstName: u,
                logoUrl: h,
                details: N,
                rejectedName: D,
                onChange: U,
                onContinue: e,
                onClose: C,
              })),
              (s[5] = N),
              (s[6] = u),
              (s[7] = h),
              (s[8] = C),
              (s[9] = d),
              (s[10] = D),
              (s[11] = t))
            : (t = s[11]),
          t
        )
      }
      return (
        s[12] !== b ||
        s[13] !== M ||
        s[14] !== c ||
        s[15] !== A ||
        s[16] !== h ||
        s[17] !== k ||
        s[18] !== f ||
        s[19] !== C ||
        s[20] !== g ||
        s[21] !== d ||
        s[22] !== v ||
        s[23] !== j ||
        s[24] !== m ||
        s[25] !== E ||
        s[26] !== L ||
        s[27] !== T ||
        s[28] !== l
          ? ((o =
              "server" === E
                ? (0, n.jsx)(X, {
                    pluginName: d,
                    logoUrl: h,
                    guideUrl: m,
                    onGuideClick: g,
                    renderGuideIcon: v,
                    urlTemplate: {
                      ...l,
                      onSelect: (e) => {
                        ;(P(!1), l.onSelect(e))
                      },
                      onChange: (e) => {
                        ;(P(!1), l.onChange(e))
                      },
                    },
                    url: c.url,
                    saving: j,
                    locked: A,
                    checking: "loading" === M,
                    notice: k,
                    onBack: () => I("details"),
                    discoveryError:
                      T || "failed" === M || "unsupported" === M
                        ? (0, n.jsx)("p", {
                            role: "alert",
                            className: "text-sm text-danger",
                            children: (0, n.jsx)(p.A, {
                              id: "plugins.personal-template.discovery.failed",
                              defaultMessage:
                                "{unsupported, select, true {This server doesn't advertise a supported OAuth client authentication method.} other {Couldn't read OAuth settings from this server. Check the server URL and try again.}}",
                              values: { unsupported: T },
                            }),
                          })
                        : null,
                    onUrlChange: (e) => {
                      ;(P(!1), c.setUrl(e))
                    },
                    onContinue: async () => {
                      if ((P(!1), b)) {
                        let e = await b()
                        if (e?.status !== "loaded" || !e.isCurrent()) return
                        let t = (function (e) {
                          if (!e.discovery) return null
                          let t = e.discovery.clientModes,
                            a = e.declaration?.declared?.client
                          if (a) {
                            let e = O[a.mode]
                            if (t.includes(e)) return e
                          }
                          return ["CIMD", "DCR", "USER_DEFINED"].find((e) => t.includes(e)) ?? null
                        })(e.auth)
                        if (null == t) return void P(!0)
                        if (
                          "USER_DEFINED" !== t ||
                          (e.auth.declaration?.declared?.client?.mode !== "provided" && null != S(e.auth, !1))
                        )
                          return void (await L?.({ clientMode: t }))
                      }
                      I("connection")
                    },
                    onClose: C,
                  })
                : (0, n.jsx)(ea, {
                    form: c,
                    pluginName: d,
                    logoUrl: h,
                    guideUrl: f,
                    onGuideClick: g,
                    renderGuideIcon: v,
                    discoveryStatus: M,
                    saving: j,
                    locked: A,
                    notice: k,
                    onBack: () => I("server"),
                    onSubmit: L,
                    onClose: C,
                  })),
            (s[12] = b),
            (s[13] = M),
            (s[14] = c),
            (s[15] = A),
            (s[16] = h),
            (s[17] = k),
            (s[18] = f),
            (s[19] = C),
            (s[20] = g),
            (s[21] = d),
            (s[22] = v),
            (s[23] = j),
            (s[24] = m),
            (s[25] = E),
            (s[26] = L),
            (s[27] = T),
            (s[28] = l),
            (s[29] = o))
          : (o = s[29]),
        o
      )
    }
    function $(e) {
      let t,
        a,
        o,
        s,
        l,
        c,
        d,
        u,
        h,
        m,
        f,
        g,
        v,
        b,
        _,
        x = (0, r.c)(60),
        {
          pluginName: w,
          firstName: C,
          logoUrl: S,
          details: M,
          rejectedName: A,
          onChange: j,
          onContinue: E,
          onClose: U,
        } = e,
        T = (0, I.A)(),
        O = (0, i.useId)(),
        [P, L] = (0, i.useState)(!1)
      x[0] !== M.name ? ((t = M.name.trim()), (x[0] = M.name), (x[1] = t)) : (t = x[1])
      let z = t,
        K = "" === z
      x[2] !== M.description ? ((a = M.description.trim()), (x[2] = M.description), (x[3] = a)) : (a = x[3])
      let G = "" === a,
        F = z === A,
        q = F || (P && K),
        $ = P && G
      x[4] !== T
        ? ((o = T.formatMessage({ id: "plugins.personal-template.details.name", defaultMessage: "Setup name" })),
          (x[4] = T),
          (x[5] = o))
        : (o = x[5])
      let V = o
      x[6] !== T
        ? ((s = T.formatMessage({
            id: "plugins.personal-template.details.description",
            defaultMessage: "Description",
          })),
          (x[6] = T),
          (x[7] = s))
        : (s = x[7])
      let W = s
      x[8] !== C || x[9] !== T || x[10] !== w
        ? ((l = C
            ? T.formatMessage(
                {
                  id: "plugins.personal-template.details.personal-name-placeholder",
                  defaultMessage: "{firstName}'s {name} setup",
                },
                { firstName: C, name: w },
              )
            : T.formatMessage(
                { id: "plugins.personal-template.details.name-placeholder", defaultMessage: "{name} setup" },
                { name: w },
              )),
          (x[8] = C),
          (x[9] = T),
          (x[10] = w),
          (x[11] = l))
        : (l = x[11])
      let J = l,
        Z = `${O}-name-error`,
        X = `${O}-description-error`
      ;(x[12] !== X || x[13] !== $ || x[14] !== Z || x[15] !== q || x[16] !== F || x[17] !== w
        ? ((c =
            q || $
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    q &&
                      (0, n.jsx)("span", {
                        id: Z,
                        role: "alert",
                        className: "block text-danger",
                        children: F
                          ? (0, n.jsx)(p.A, {
                              id: "plugins.personal-template.instance-name.conflict",
                              defaultMessage: "Setup name already in use",
                            })
                          : (0, n.jsx)(p.A, {
                              id: "plugins.personal-template.details.name-empty",
                              defaultMessage: "Setup name is empty",
                            }),
                      }),
                    " ",
                    $ &&
                      (0, n.jsx)("span", {
                        id: X,
                        role: "alert",
                        className: "block text-danger",
                        children: (0, n.jsx)(p.A, {
                          id: "plugins.personal-template.details.description-empty",
                          defaultMessage: "Description is empty",
                        }),
                      }),
                  ],
                })
              : (0, n.jsx)(p.A, {
                  id: "plugins.personal-template.details.title",
                  defaultMessage: "Name your {name} setup",
                  values: { name: w },
                })),
          (x[12] = X),
          (x[13] = $),
          (x[14] = Z),
          (x[15] = q),
          (x[16] = F),
          (x[17] = w),
          (x[18] = c))
        : (c = x[18]),
        x[19] !== G || x[20] !== K || x[21] !== F || x[22] !== E
          ? ((d = (e) => {
              ;(e.preventDefault(), L(!0), K || G || F || E())
            }),
            (x[19] = G),
            (x[20] = K),
            (x[21] = F),
            (x[22] = E),
            (x[23] = d))
          : (d = x[23]))
      let Q = q ? Z : void 0
      ;(x[24] !== M || x[25] !== j
        ? ((u = (e) => j({ ...M, name: e.target.value })), (x[24] = M), (x[25] = j), (x[26] = u))
        : (u = x[26]),
        x[27] !== M || x[28] !== K || x[29] !== J || x[30] !== j
          ? ((h = (e) => {
              K && (0, R.eg)(e.nativeEvent, "Tab") && !(0, D.z)(e) && j({ ...M, name: J })
            }),
            (x[27] = M),
            (x[28] = K),
            (x[29] = J),
            (x[30] = j),
            (x[31] = h))
          : (h = x[31]),
        x[32] !== M.name || x[33] !== q || x[34] !== V || x[35] !== J || x[36] !== h || x[37] !== Q || x[38] !== u
          ? ((m = (0, n.jsx)(y.p, {
              "aria-label": V,
              "aria-invalid": q,
              invalid: q,
              "aria-describedby": Q,
              required: !0,
              placeholder: J,
              value: M.name,
              onChange: u,
              onKeyDown: h,
              className: H,
              size: "3xl",
              gutterSize: "xl",
            })),
            (x[32] = M.name),
            (x[33] = q),
            (x[34] = V),
            (x[35] = J),
            (x[36] = h),
            (x[37] = Q),
            (x[38] = u),
            (x[39] = m))
          : (m = x[39]))
      let ee = $ ? X : void 0
      return (
        x[40] !== M || x[41] !== j
          ? ((f = (e) => j({ ...M, description: e.target.value })), (x[40] = M), (x[41] = j), (x[42] = f))
          : (f = x[42]),
        x[43] !== $ || x[44] !== W || x[45] !== M.description || x[46] !== ee || x[47] !== f
          ? ((g = (0, n.jsx)(k.T, {
              className: B,
              "aria-label": W,
              "aria-invalid": $,
              "aria-describedby": ee,
              invalid: $,
              required: !0,
              maxLength: 220,
              placeholder: W,
              value: M.description,
              onChange: f,
              size: "2xl",
              rows: 4,
            })),
            (x[43] = $),
            (x[44] = W),
            (x[45] = M.description),
            (x[46] = ee),
            (x[47] = f),
            (x[48] = g))
          : (g = x[48]),
        x[49] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, n.jsx)(N.$, {
              type: "submit",
              size: "dialogAction",
              radius: "full",
              className: "justify-center",
              children: (0, n.jsx)(p.A, {
                id: "plugins.personal-template.details.continue",
                defaultMessage: "Continue",
              }),
            })),
            (x[49] = v))
          : (v = x[49]),
        x[50] !== m || x[51] !== g || x[52] !== d
          ? ((b = (0, n.jsxs)("form", {
              className: "flex flex-col gap-4",
              noValidate: !0,
              "data-dd-privacy": "hidden",
              onSubmit: d,
              children: [m, g, v],
            })),
            (x[50] = m),
            (x[51] = g),
            (x[52] = d),
            (x[53] = b))
          : (b = x[53]),
        x[54] !== S || x[55] !== U || x[56] !== w || x[57] !== b || x[58] !== c
          ? ((_ = (0, n.jsx)(Y, { pluginName: w, logoUrl: S, onClose: U, description: c, children: b })),
            (x[54] = S),
            (x[55] = U),
            (x[56] = w),
            (x[57] = b),
            (x[58] = c),
            (x[59] = _))
          : (_ = x[59]),
        _
      )
    }
    function Y(e) {
      let t,
        a,
        i,
        o,
        s,
        l,
        c,
        d,
        u,
        h,
        m,
        g = (0, r.c)(34),
        {
          pluginName: v,
          logoUrl: y,
          description: w,
          onClose: k,
          onBack: C,
          backDisabled: S,
          saving: M,
          children: A,
        } = e,
        j = void 0 !== S && S,
        E = void 0 !== M && M,
        N = (0, I.A)()
      return (
        g[0] !== k || g[1] !== E ? ((t = (e) => !e && !E && k()), (g[0] = k), (g[1] = E), (g[2] = t)) : (t = g[2]),
        g[3] !== N
          ? ((a = N.formatMessage({ id: "workspace-plugins.template.close", defaultMessage: "Close" })),
            (g[3] = N),
            (g[4] = a))
          : (a = g[4]),
        g[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)(b.X, { "aria-hidden": !0 })), (g[5] = i))
          : (i = g[5]),
        g[6] !== k || g[7] !== E || g[8] !== a
          ? ((o = (0, n.jsx)(_.$, {
              type: "button",
              color: "secondary",
              variant: "soft",
              size: "xl",
              iconSize: "lg",
              pill: !0,
              uniform: !0,
              className: "absolute! end-6 top-6",
              "aria-label": a,
              disabled: E,
              onClick: k,
              children: i,
            })),
            (g[6] = k),
            (g[7] = E),
            (g[8] = a),
            (g[9] = o))
          : (o = g[9]),
        g[10] !== j || g[11] !== N || g[12] !== C || g[13] !== E
          ? ((s =
              C &&
              (0, n.jsx)(_.$, {
                type: "button",
                color: "secondary",
                variant: "soft",
                size: "xl",
                iconSize: "lg",
                pill: !0,
                uniform: !0,
                className: "absolute! start-6 top-6",
                "aria-label": N.formatMessage({ id: "plugins.personal-template.back", defaultMessage: "Back" }),
                disabled: E || j,
                onClick: C,
                children: (0, n.jsx)(f, { "aria-hidden": !0 }),
              })),
            (g[10] = j),
            (g[11] = N),
            (g[12] = C),
            (g[13] = E),
            (g[14] = s))
          : (s = g[14]),
        g[15] !== y || g[16] !== v
          ? ((l = (0, n.jsx)("div", {
              className:
                "mx-auto grid size-16 shrink-0 place-items-center overflow-hidden rounded-[20px] border border-subtle bg-surface-elevated",
              children: y
                ? (0, n.jsx)("img", { alt: "", className: "size-full object-contain", src: y })
                : (0, n.jsx)("span", {
                    "aria-hidden": !0,
                    className: "text-xl font-semibold",
                    children: v.slice(0, 1),
                  }),
            })),
            (g[15] = y),
            (g[16] = v),
            (g[17] = l))
          : (l = g[17]),
        g[18] !== v
          ? ((c = (0, n.jsx)(x.a.Title, {
              className: "text-[22px]! leading-7! font-semibold! tracking-[-0.26px]",
              children: (0, n.jsx)(p.A, {
                id: "plugins.personal-template.server-step.title",
                defaultMessage: "Set up {name}",
                values: { name: v },
              }),
            })),
            (g[18] = v),
            (g[19] = c))
          : (c = g[19]),
        g[20] !== w
          ? ((d = (0, n.jsx)(x.a.Description, {
              className: "m-0! text-base! leading-[23px]! tracking-[-0.3px] text-secondary",
              children: w,
            })),
            (g[20] = w),
            (g[21] = d))
          : (d = g[21]),
        g[22] !== d || g[23] !== c
          ? ((u = (0, n.jsxs)("div", {
              ref: V,
              tabIndex: -1,
              className: "flex flex-col gap-2 text-center outline-none",
              children: [c, d],
            })),
            (g[22] = d),
            (g[23] = c),
            (g[24] = u))
          : (u = g[24]),
        g[25] !== A || g[26] !== u || g[27] !== o || g[28] !== s || g[29] !== l
          ? ((h = (0, n.jsxs)(x.a.Content, {
              maxWidth: 440,
              backdrop: "dim",
              className: "relative gap-6 overflow-y-auto p-8 [--modal-radius:24px]",
              children: [o, s, l, u, A],
            })),
            (g[25] = A),
            (g[26] = u),
            (g[27] = o),
            (g[28] = s),
            (g[29] = l),
            (g[30] = h))
          : (h = g[30]),
        g[31] !== h || g[32] !== t
          ? ((m = (0, n.jsx)(x.a, { open: !0, onOpenChange: t, children: h })), (g[31] = h), (g[32] = t), (g[33] = m))
          : (m = g[33]),
        m
      )
    }
    function V(e) {
      e?.focus()
    }
    function W(e) {
      let t,
        a,
        i,
        o,
        s,
        l,
        c,
        d,
        u,
        p,
        h,
        m,
        f,
        g = (0, r.c)(28),
        { href: v, onGuideClick: b, renderGuideIcon: _, children: y } = e
      if (g[0] !== y || g[1] !== v || g[2] !== b || g[3] !== _) {
        o = Symbol.for("react.early_return_sentinel")
        e: {
          let e = v?.trim()
          if (!e) {
            o = null
            break e
          }
          ;((t = N.z),
            (a = e),
            (s = "_blank"),
            (l = "noopener noreferrer"),
            (c = "secondary"),
            (d = "dialogAction"),
            (u = "full"),
            (p = "justify-center gap-2"),
            (h = b),
            (m = y),
            (i = _(e)))
        }
        ;((g[0] = y),
          (g[1] = v),
          (g[2] = b),
          (g[3] = _),
          (g[4] = t),
          (g[5] = a),
          (g[6] = i),
          (g[7] = o),
          (g[8] = s),
          (g[9] = l),
          (g[10] = c),
          (g[11] = d),
          (g[12] = u),
          (g[13] = p),
          (g[14] = h),
          (g[15] = m))
      } else
        ((t = g[4]),
          (a = g[5]),
          (i = g[6]),
          (o = g[7]),
          (s = g[8]),
          (l = g[9]),
          (c = g[10]),
          (d = g[11]),
          (u = g[12]),
          (p = g[13]),
          (h = g[14]),
          (m = g[15]))
      return o !== Symbol.for("react.early_return_sentinel")
        ? o
        : (g[16] !== t ||
          g[17] !== a ||
          g[18] !== i ||
          g[19] !== s ||
          g[20] !== l ||
          g[21] !== c ||
          g[22] !== d ||
          g[23] !== u ||
          g[24] !== p ||
          g[25] !== h ||
          g[26] !== m
            ? ((f = (0, n.jsxs)(t, {
                href: a,
                target: s,
                rel: l,
                color: c,
                size: d,
                radius: u,
                className: p,
                onClick: h,
                children: [m, i],
              })),
              (g[16] = t),
              (g[17] = a),
              (g[18] = i),
              (g[19] = s),
              (g[20] = l),
              (g[21] = c),
              (g[22] = d),
              (g[23] = u),
              (g[24] = p),
              (g[25] = h),
              (g[26] = m),
              (g[27] = f))
            : (f = g[27]),
          f)
    }
    function J(e) {
      let t,
        a,
        i,
        o = (0, r.c)(8),
        { value: s, label: l } = e
      o[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, n.jsx)("span", {
            "aria-hidden": !0,
            className: "shrink-0",
            children: (0, n.jsx)(p.A, { ...eo.urlType }),
          })),
          (o[0] = t))
        : (t = o[0])
      let c = s === F ? "auto" : "ltr"
      return (
        o[1] !== l || o[2] !== s
          ? ((a = s === F ? l : l.replace(/\{([^{}]+)\}/gu, "$1")), (o[1] = l), (o[2] = s), (o[3] = a))
          : (a = o[3]),
        o[4] !== l || o[5] !== c || o[6] !== a
          ? ((i = (0, n.jsxs)("span", {
              className: "flex min-w-0 items-center justify-between gap-4 text-form-body font-normal",
              children: [
                t,
                (0, n.jsx)("span", { dir: c, className: "truncate text-secondary", title: l, children: a }),
              ],
            })),
            (o[4] = l),
            (o[5] = c),
            (o[6] = a),
            (o[7] = i))
          : (i = o[7]),
        i
      )
    }
    function Z(e) {
      let t,
        a = (0, r.c)(3),
        { value: i, label: o } = e,
        s = i === F ? "auto" : "ltr"
      return (
        a[0] !== o || a[1] !== s
          ? ((t = (0, n.jsx)("span", { dir: s, className: "block wrap-anywhere whitespace-normal", children: o })),
            (a[0] = o),
            (a[1] = s),
            (a[2] = t))
          : (t = a[2]),
        t
      )
    }
    function X(e) {
      let t,
        a,
        o,
        s,
        l,
        c,
        d,
        u,
        h,
        m,
        f,
        g,
        v,
        b,
        _ = (0, r.c)(63),
        {
          pluginName: x,
          logoUrl: k,
          guideUrl: C,
          onGuideClick: S,
          renderGuideIcon: M,
          urlTemplate: E,
          url: U,
          onUrlChange: D,
          onContinue: R,
          saving: T,
          locked: O,
          checking: P,
          notice: L,
          discoveryError: z,
          onBack: K,
          onClose: G,
        } = e,
        B = (0, I.A)(),
        q = (0, i.useId)(),
        [$, V] = (0, i.useState)(!1),
        { selected: X, allowsCustomUrl: ea, options: en } = E
      _[0] !== X || _[1] !== U || _[2] !== E.values
        ? ((t = null != j(U) && (null == X || !E.values.some(ee))),
          (_[0] = X),
          (_[1] = U),
          (_[2] = E.values),
          (_[3] = t))
        : (t = _[3])
      let er = t,
        ei = $ && !er,
        es = T || O
      _[4] !== B ? ((a = B.formatMessage(A.serverUrlToggle)), (_[4] = B), (_[5] = a)) : (a = _[5])
      let el = a,
        ec = O ? void 0 : K
      ;(_[6] !== x
        ? ((o = (0, n.jsx)(p.A, {
            id: "plugins.personal-template.server-step.description",
            defaultMessage: "{name} requires a server URL",
            values: { name: x },
          })),
          (_[6] = x),
          (_[7] = o))
        : (o = _[7]),
        _[8] !== P || _[9] !== es || _[10] !== R || _[11] !== er
          ? ((s = (e) => {
              ;(e.preventDefault(), V(!0), !er || es || P || R())
            }),
            (_[8] = P),
            (_[9] = es),
            (_[10] = R),
            (_[11] = er),
            (_[12] = s))
          : (s = _[12]),
        _[13] !== ea || _[14] !== es || _[15] !== B || _[16] !== en || _[17] !== X || _[18] !== E
          ? ((l =
              (en.length > 1 || ea) &&
              (0, n.jsx)(w.Select, {
                "aria-label": B.formatMessage(eo.urlType),
                disabled: es,
                searchable: !1,
                value: X ?? F,
                options: [
                  ...en.map(Q),
                  ...(ea
                    ? [
                        {
                          value: F,
                          label: B.formatMessage({
                            id: "plugins.personal-template.server-step.custom-url",
                            defaultMessage: "Custom",
                          }),
                        },
                      ]
                    : []),
                ],
                size: "3xl",
                pill: !1,
                triggerClassName: "Select-qG6pKy",
                dropdownIconType: "chevronDown",
                TriggerView: J,
                OptionView: Z,
                onChange: (e) => {
                  let { value: t } = e
                  ;(V(!1), E.onSelect(t === F ? null : t))
                },
              })),
            (_[13] = ea),
            (_[14] = es),
            (_[15] = B),
            (_[16] = en),
            (_[17] = X),
            (_[18] = E),
            (_[19] = l))
          : (l = _[19]),
        _[20] !== es ||
        _[21] !== q ||
        _[22] !== B ||
        _[23] !== ei ||
        _[24] !== D ||
        _[25] !== X ||
        _[26] !== U ||
        _[27] !== el ||
        _[28] !== E
          ? ((c =
              null == X
                ? (0, n.jsx)(y.p, {
                    disabled: es,
                    autoComplete: "off",
                    spellCheck: !1,
                    dir: "ltr",
                    type: "url",
                    className: H,
                    size: "3xl",
                    gutterSize: "xl",
                    "aria-label": el,
                    "aria-describedby": ei ? q : void 0,
                    invalid: ei,
                    placeholder: B.formatMessage(eo.customUrlPlaceholder),
                    value: U,
                    onChange: (e) => {
                      ;(V(!1), D(e.target.value))
                    },
                  })
                : (0, n.jsx)(et, {
                    parts: E.parts,
                    values: E.values,
                    disabled: es,
                    label: el,
                    errorId: ei ? q : void 0,
                    onChange: (e) => {
                      ;(V(!1), E.onChange(e))
                    },
                  })),
            (_[20] = es),
            (_[21] = q),
            (_[22] = B),
            (_[23] = ei),
            (_[24] = D),
            (_[25] = X),
            (_[26] = U),
            (_[27] = el),
            (_[28] = E),
            (_[29] = c))
          : (c = _[29]),
        _[30] !== l || _[31] !== c
          ? ((d = (0, n.jsxs)("div", { className: "flex flex-col gap-4", children: [l, c] })),
            (_[30] = l),
            (_[31] = c),
            (_[32] = d))
          : (d = _[32]),
        _[33] !== q || _[34] !== ei
          ? ((u =
              ei &&
              (0, n.jsx)("p", {
                id: q,
                className: "text-sm text-danger",
                role: "alert",
                children: (0, n.jsx)(p.A, {
                  id: "plugins.personal-template.server-step.invalid",
                  defaultMessage: "Enter a valid MCP server URL.",
                }),
              })),
            (_[33] = q),
            (_[34] = ei),
            (_[35] = u))
          : (u = _[35]),
        _[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, n.jsx)(p.A, {
              id: "plugins.personal-template.server-step.find-url",
              defaultMessage: "Find your server URL",
            })),
            (_[36] = h))
          : (h = _[36]),
        _[37] !== C || _[38] !== S || _[39] !== M
          ? ((m = (0, n.jsx)(W, { href: C, onGuideClick: S, renderGuideIcon: M, children: h })),
            (_[37] = C),
            (_[38] = S),
            (_[39] = M),
            (_[40] = m))
          : (m = _[40]))
      let ed = P || T,
        eu = P || T ? "unchanged" : "dimmed"
      return (
        _[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, n.jsx)(p.A, {
              id: "plugins.personal-template.server-step.continue",
              defaultMessage: "Continue",
            })),
            (_[41] = f))
          : (f = _[41]),
        _[42] !== O || _[43] !== ed || _[44] !== eu
          ? ((g = (0, n.jsx)(N.$, {
              type: "submit",
              size: "dialogAction",
              radius: "full",
              className: "justify-center",
              loading: ed,
              disabled: O,
              disabledAppearance: eu,
              children: f,
            })),
            (_[42] = O),
            (_[43] = ed),
            (_[44] = eu),
            (_[45] = g))
          : (g = _[45]),
        _[46] !== z || _[47] !== L || _[48] !== m || _[49] !== g || _[50] !== s || _[51] !== d || _[52] !== u
          ? ((v = (0, n.jsxs)("form", {
              className: "flex flex-col gap-4",
              noValidate: !0,
              "data-dd-privacy": "hidden",
              onSubmit: s,
              children: [d, u, L, z, m, g],
            })),
            (_[46] = z),
            (_[47] = L),
            (_[48] = m),
            (_[49] = g),
            (_[50] = s),
            (_[51] = d),
            (_[52] = u),
            (_[53] = v))
          : (v = _[53]),
        _[54] !== P ||
        _[55] !== k ||
        _[56] !== G ||
        _[57] !== x ||
        _[58] !== T ||
        _[59] !== v ||
        _[60] !== ec ||
        _[61] !== o
          ? ((b = (0, n.jsx)(Y, {
              pluginName: x,
              logoUrl: k,
              onClose: G,
              onBack: ec,
              backDisabled: P,
              saving: T,
              description: o,
              children: v,
            })),
            (_[54] = P),
            (_[55] = k),
            (_[56] = G),
            (_[57] = x),
            (_[58] = T),
            (_[59] = v),
            (_[60] = ec),
            (_[61] = o),
            (_[62] = b))
          : (b = _[62]),
        b
      )
    }
    function Q(e) {
      return { value: e, label: e }
    }
    function ee(e) {
      return /[/?#]/u.test(e)
    }
    function et(e) {
      let t,
        a,
        i,
        o = (0, r.c)(18),
        { parts: s, values: l, disabled: c, label: d, errorId: u, onChange: p } = e,
        h = u ? "border-danger" : "border-default"
      if (
        (o[0] !== h
          ? ((t = (0, E.A)(
              "min-h-12 content-center break-all rounded-2xl border px-5 py-2 text-start text-form-body leading-8 text-default pointer-coarse:text-(length:--font-text-md-size)",
              h,
            )),
            (o[0] = h),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== c || o[3] !== u || o[4] !== p || o[5] !== s || o[6] !== l)
      ) {
        let e
        ;(o[8] !== c || o[9] !== u || o[10] !== p || o[11] !== l
          ? ((e = (e, t) => {
              if (t % 2 == 0) return (0, n.jsx)("span", { children: e }, t)
              let a = (t - 1) / 2
              return (0, n.jsxs)(
                "span",
                {
                  className: "relative mx-0.5 inline-block h-7 max-w-full min-w-12 leading-7",
                  children: [
                    (0, n.jsx)("span", {
                      "aria-hidden": !0,
                      className: "invisible block overflow-clip px-1.5 whitespace-pre",
                      children: l[a] || e,
                    }),
                    (0, n.jsx)(y.p, {
                      "aria-label": e,
                      "aria-describedby": u,
                      invalid: null != u,
                      variant: "soft",
                      size: "sm",
                      gutterSize: "2xs",
                      className: "absolute inset-0 min-w-0 [font:inherit]!",
                      inputClassName: "min-h-0! min-w-0 placeholder-shown:not-focus:text-center",
                      placeholder: e,
                      value: l[a],
                      disabled: c,
                      autoCapitalize: "off",
                      autoComplete: "off",
                      autoCorrect: "off",
                      spellCheck: !1,
                      onChange: (e) => {
                        let t = [...l]
                        ;((t[a] = e.target.value), p(t))
                      },
                    }),
                  ],
                },
                t,
              )
            }),
            (o[8] = c),
            (o[9] = u),
            (o[10] = p),
            (o[11] = l),
            (o[12] = e))
          : (e = o[12]),
          (a = s.map(e)),
          (o[2] = c),
          (o[3] = u),
          (o[4] = p),
          (o[5] = s),
          (o[6] = l),
          (o[7] = a))
      } else a = o[7]
      return (
        o[13] !== u || o[14] !== d || o[15] !== t || o[16] !== a
          ? ((i = (0, n.jsx)("div", {
              role: "group",
              "aria-label": d,
              "aria-describedby": u,
              dir: "ltr",
              className: t,
              children: a,
            })),
            (o[13] = u),
            (o[14] = d),
            (o[15] = t),
            (o[16] = a),
            (o[17] = i))
          : (i = o[17]),
        i
      )
    }
    function ea(e) {
      let t,
        a,
        o,
        c,
        d,
        u,
        h,
        m,
        f,
        b,
        _,
        x = (0, r.c)(57),
        {
          pluginName: w,
          logoUrl: C,
          guideUrl: M,
          onGuideClick: A,
          renderGuideIcon: D,
          onClose: R,
          onBack: O,
          form: L,
          discoveryStatus: F,
          onSubmit: q,
          saving: $,
          locked: V,
          notice: J,
        } = e,
        Z = (0, I.A)(),
        X = (0, i.useId)(),
        { auth: Q, setAuth: ee } = L
      x[0] !== L.url ? ((t = j(L.url)), (x[0] = L.url), (x[1] = t)) : (t = x[1])
      let et = null != t,
        ea = Q?.type === "oauth" ? Q : void 0,
        eo = ea?.discovery,
        es = eo?.tokenEndpointAuthMethods ?? [],
        el = ea?.discovery?.clientModes.includes("USER_DEFINED")
          ? s({ ...ea, edits: { ...ea.edits, oauthClientMode: "USER_DEFINED" } }, eo)
          : void 0,
        ec = null != el,
        ed = el?.fields.oauthClientSecret ?? "",
        eu = es.includes("private_key_jwt"),
        ep = es.includes("client_secret_post") || es.includes("client_secret_basic"),
        eh = P(ed),
        em = eh || !ep,
        ef = ed
          ? P(ed)
            ? es.includes("private_key_jwt")
              ? "private_key_jwt"
              : void 0
            : ["client_secret_post", "client_secret_basic"].find((e) => es.includes(e))
          : es.includes("none")
            ? "none"
            : void 0,
        eg = "private_key_jwt" === ef,
        ev = null != ef && !eh && /^\s*M\s*[A-P]/u.test(ed),
        [eb, e_] = (0, i.useState)(null),
        ey = eb?.credential === ed ? eb : null,
        ex = ey?.secret,
        ew = (0, i.useRef)(null),
        ek = (0, i.useRef)(em)
      ;((0, i.useLayoutEffect)(() => {
        ek.current !== em && ((ek.current = em), ew.current?.focus())
      }, [em]),
        x[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (e) => {
              ew.current = e
            }),
            (x[2] = a))
          : (a = x[2]))
      let eC = a
      ;(0, i.useEffect)(() => {
        if (!eg && !ev) return
        let e = !0
        return (
          (eg
            ? (async function (e) {
                if (e.length > 16384) return null
                let t = /^-----BEGIN (RSA PRIVATE KEY|PRIVATE KEY)-----\s+([A-Za-z0-9+/=\s]+)-----END \1-----$/u.exec(
                    e.trim(),
                  ),
                  a = t?.[1],
                  n = t?.[2]
                if (null == a || null == n) return null
                try {
                  let e = atob(n.replace(/\s/gu, "")),
                    t = K(e)
                  await G("RSA PRIVATE KEY" === a ? z(t) : t)
                  let r = btoa(e).replace(/.{64}(?=.)/gu, "$&\n"),
                    i = JSON.stringify({
                      private_key_pem: `-----BEGIN ${a}-----
${r}
-----END ${a}-----`,
                    })
                  return i.length <= 16384 ? i : null
                } catch {
                  return null
                }
              })(ed).then(ei)
            : (async function (e) {
                let t = e.replace(/\s/gu, "")
                if (t.length > 16384) return !1
                try {
                  let e = K(atob(t))
                  return (await Promise.any([G(e), G(z(e))]), !0)
                } catch {
                  return !1
                }
              })(ed).then(er)
          ).then((t) => {
            e && e_({ credential: ed, ...t })
          }),
          () => {
            e = !1
          }
        )
      }, [ed, eg, ev])
      let eS = function (e, t) {
          t !== ed && (e_(null), ee(l(e, "oauthClientSecret", t)))
        },
        eM = null
      if (el && ef && el.fields.oauthClientId.trim() && (!eg || ex) && (!ev || ey?.unlabeledKey === !1)) {
        let e = S(
          { ...el, fields: { ...el.fields, oauthTokenEndpointAuthMethod: ef, oauthClientSecret: ex ?? ed } },
          !0,
        )
        if (e?.type === "OAUTH") {
          let t
          if (x[3] !== e) {
            let { type: a, ...n } = e
            ;((t = n), (x[3] = e), (x[4] = t))
          } else t = x[4]
          eM = { ...t, clientSecret: "none" === e.tokenEndpointAuthMethod ? void 0 : e.clientSecret }
        }
      }
      let eA = et && "loaded" === F,
        ej = eo && ((!eo.settings?.authorizationServerBase && eo.scopedCallbackUrl) || eo.callbackUrl),
        eE = null
      ;(eh || ey?.unlabeledKey) && !eu
        ? (eE = "unsupported")
        : ed && (!ef || ey?.unlabeledKey || (eg && null != ey && null == ey.secret)) && (eE = "invalid")
      let eI = V ? void 0 : O
      ;(x[5] !== w || x[6] !== ec
        ? ((o = ec
            ? (0, n.jsx)(p.A, {
                id: "plugins.personal-template.credentials.description",
                defaultMessage: "Visit {name} to obtain your credentials",
                values: { name: w },
              })
            : (0, n.jsx)(p.A, {
                id: "plugins.personal-template.connection.description",
                defaultMessage: "Check the connection to {name}",
                values: { name: w },
              })),
          (x[5] = w),
          (x[6] = ec),
          (x[7] = o))
        : (o = x[7]),
        x[8] !== eM || x[9] !== V || x[10] !== q || x[11] !== eA || x[12] !== $
          ? ((c = (e) => {
              ;(e.preventDefault(), eA && eM && !$ && !V && q?.(eM))
            }),
            (x[8] = eM),
            (x[9] = V),
            (x[10] = q),
            (x[11] = eA),
            (x[12] = $),
            (x[13] = c))
          : (c = x[13]),
        x[14] !== q
          ? ((d =
              !q &&
              (0, n.jsx)("p", {
                className: "text-form-body text-secondary",
                children: (0, n.jsx)(p.A, {
                  id: "plugins.personal-template.preview.unavailable",
                  defaultMessage: "Setup is currently unavailable.",
                }),
              })),
            (x[14] = q),
            (x[15] = d))
          : (d = x[15]),
        x[16] !== ep ||
        x[17] !== eu ||
        x[18] !== ej ||
        x[19] !== eS ||
        x[20] !== ed ||
        x[21] !== eE ||
        x[22] !== el ||
        x[23] !== X ||
        x[24] !== Z ||
        x[25] !== V ||
        x[26] !== $ ||
        x[27] !== ee ||
        x[28] !== eC ||
        x[29] !== em
          ? ((u =
              el &&
              (0, n.jsxs)("fieldset", {
                disabled: V || $,
                className: "mb-2 min-w-0 space-y-4",
                children: [
                  ej &&
                    (0, n.jsxs)("div", {
                      className: "flex flex-col gap-2",
                      children: [
                        (0, n.jsx)("label", {
                          htmlFor: `${X}-callback`,
                          className: "text-form-body text-default",
                          children: (0, n.jsx)(p.A, {
                            id: "plugins.personal-template.credentials.callback",
                            defaultMessage: "Callback URL",
                          }),
                        }),
                        (0, n.jsx)(y.p, {
                          id: `${X}-callback`,
                          className: H,
                          inputClassName: "text-ellipsis",
                          value: ej,
                          readOnly: !0,
                          size: "3xl",
                          gutterSize: "xl",
                          endAdornment: (0, n.jsx)(U.i, {
                            ariaLabel: Z.formatMessage({
                              id: "plugins.personal-template.credentials.copy-callback",
                              defaultMessage: "Copy callback URL",
                            }),
                            buttonText: !0,
                            className: "Copy-JA6AEZ",
                            icons: { copy: (0, n.jsx)(v.Q, {}), copied: (0, n.jsx)(g.J, {}) },
                            onCopy: (e) => (0, T.qw)(ej, e),
                            renderButton: en,
                          }),
                        }),
                      ],
                    }),
                  (0, n.jsxs)("div", {
                    className: "flex flex-col gap-2",
                    children: [
                      (0, n.jsx)("label", {
                        htmlFor: `${X}-client-id`,
                        className: "text-form-body text-default",
                        children: (0, n.jsx)(p.A, {
                          id: "plugins.personal-template.credentials.client-id",
                          defaultMessage: "Client ID",
                        }),
                      }),
                      (0, n.jsx)(y.p, {
                        id: `${X}-client-id`,
                        className: H,
                        size: "3xl",
                        gutterSize: "xl",
                        autoComplete: "off",
                        value: el.fields.oauthClientId,
                        onChange: (e) => ee(l(el, "oauthClientId", e.target.value)),
                      }),
                    ],
                  }),
                  (ep || eu) &&
                    (0, n.jsxs)("div", {
                      className: "flex flex-col gap-2",
                      children: [
                        (0, n.jsx)("label", {
                          htmlFor: `${X}-client-secret`,
                          className: "text-form-body text-default",
                          children: em
                            ? (0, n.jsx)(p.A, {
                                id: "plugins.personal-template.credentials.private-key",
                                defaultMessage: "Private key",
                              })
                            : (0, n.jsx)(p.A, {
                                id: "plugins.personal-template.credentials.client-secret",
                                defaultMessage: "Client secret",
                              }),
                        }),
                        em
                          ? (0, n.jsx)(k.T, {
                              ref: eC,
                              id: `${X}-client-secret`,
                              className: (0, E.A)(B, "dd-privacy-mask [-webkit-text-security:disc]"),
                              size: "2xl",
                              invalid: !!eE,
                              autoComplete: "off",
                              spellCheck: !1,
                              "aria-invalid": !!eE,
                              "aria-describedby": eE ? `${X}-credential-error` : void 0,
                              value: ed,
                              onChange: (e) => eS(el, e.target.value),
                            })
                          : (0, n.jsx)(y.p, {
                              ref: eC,
                              id: `${X}-client-secret`,
                              type: "password",
                              className: H,
                              size: "3xl",
                              gutterSize: "xl",
                              autoComplete: "off",
                              "aria-invalid": !!eE,
                              "aria-describedby": eE ? `${X}-credential-error` : void 0,
                              value: ed,
                              onPaste: (e) => {
                                let t = e.clipboardData.getData("text/plain")
                                P(t) && (e.preventDefault(), eS(el, t))
                              },
                              onChange: (e) => eS(el, e.target.value),
                            }),
                        eE &&
                          (0, n.jsx)("p", {
                            id: `${X}-credential-error`,
                            role: "alert",
                            className: "text-sm text-danger",
                            children: (0, n.jsx)(p.A, {
                              id: "plugins.personal-template.credentials.private-key-error",
                              defaultMessage:
                                "{reason, select, unsupported {This server does not support private key authentication.} other {Enter an unencrypted RSA private key in PEM format.}}",
                              values: { reason: eE },
                            }),
                          }),
                      ],
                    }),
                ],
              })),
            (x[16] = ep),
            (x[17] = eu),
            (x[18] = ej),
            (x[19] = eS),
            (x[20] = ed),
            (x[21] = eE),
            (x[22] = el),
            (x[23] = X),
            (x[24] = Z),
            (x[25] = V),
            (x[26] = $),
            (x[27] = ee),
            (x[28] = eC),
            (x[29] = em),
            (x[30] = u))
          : (u = x[30]),
        x[31] !== M || x[32] !== A || x[33] !== w || x[34] !== D || x[35] !== ec
          ? ((h =
              ec &&
              (0, n.jsx)(W, {
                href: M,
                onGuideClick: A,
                renderGuideIcon: D,
                children: (0, n.jsx)(p.A, {
                  id: "plugins.personal-template.credentials.guide",
                  defaultMessage: "{name} OAuth guide",
                  values: { name: w },
                }),
              })),
            (x[31] = M),
            (x[32] = A),
            (x[33] = w),
            (x[34] = D),
            (x[35] = ec),
            (x[36] = h))
          : (h = x[36]))
      let eN = !q || !eA || !eM || V,
        eU = $ ? "unchanged" : "dimmed"
      return (
        x[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, n.jsx)(p.A, { id: "plugins.personal-template.connect", defaultMessage: "Connect" })), (x[37] = m))
          : (m = x[37]),
        x[38] !== $ || x[39] !== eU || x[40] !== eN
          ? ((f = (0, n.jsx)(N.$, {
              type: "submit",
              size: "dialogAction",
              radius: "full",
              className: "justify-center",
              loading: $,
              disabled: eN,
              disabledAppearance: eU,
              children: m,
            })),
            (x[38] = $),
            (x[39] = eU),
            (x[40] = eN),
            (x[41] = f))
          : (f = x[41]),
        x[42] !== J || x[43] !== f || x[44] !== c || x[45] !== d || x[46] !== u || x[47] !== h
          ? ((b = (0, n.jsxs)("form", {
              className: "flex flex-col gap-4",
              "data-dd-privacy": "hidden",
              onSubmit: c,
              children: [J, d, u, h, f],
            })),
            (x[42] = J),
            (x[43] = f),
            (x[44] = c),
            (x[45] = d),
            (x[46] = u),
            (x[47] = h),
            (x[48] = b))
          : (b = x[48]),
        x[49] !== C || x[50] !== R || x[51] !== w || x[52] !== $ || x[53] !== b || x[54] !== eI || x[55] !== o
          ? ((_ = (0, n.jsx)(Y, {
              pluginName: w,
              logoUrl: C,
              saving: $,
              onClose: R,
              onBack: eI,
              description: o,
              children: b,
            })),
            (x[49] = C),
            (x[50] = R),
            (x[51] = w),
            (x[52] = $),
            (x[53] = b),
            (x[54] = eI),
            (x[55] = o),
            (x[56] = _))
          : (_ = x[56]),
        _
      )
    }
    function en(e) {
      let { children: t, ...a } = e
      return (0, n.jsx)(N.$, {
        ...a,
        type: "button",
        size: "dialogAction",
        color: "secondary",
        radius: "full",
        children: t,
      })
    }
    function er(e) {
      return { secret: null, unlabeledKey: e }
    }
    function ei(e) {
      return { secret: e, unlabeledKey: !1 }
    }
    let eo = (0, M.YK)({
      customUrlPlaceholder: {
        id: "plugins.personal-template.server-step.custom-url-placeholder",
        defaultMessage: "Enter custom URL",
      },
      urlType: { id: "plugins.personal-template.server-step.url-type", defaultMessage: "URL type" },
    })
    var es = a("meUz"),
      el = a("ASxG"),
      ec = a("Kwur"),
      ed = a("eShZ")
    let eu = el.Ikc({ plugin_id: el.YjP().min(1), connector_id: el.YjP().min(1) }),
      ep = el.Ikc({
        detail: el.Ikc({
          code: el.k5n(["mcp_template_name_conflict", "mcp_template_creation_unavailable"]),
          creation_outcome: el.euz("rejected_before_persistence"),
        }),
      })
    var eh = a("oo2L"),
      em = a("OwuR")
    function ef(e) {
      if (e instanceof ed.FetchError) {
        if (401 === e.status || 403 === e.status) return "denied"
        if (422 === e.status) {
          if ("mcp_oauth_not_supported" === e.errorCode) return "unsupported"
          try {
            if (el.Ikc({ detail: el.euz("mcp_oauth_not_supported") }).safeParse(JSON.parse(e.message)).success)
              return "unsupported"
          } catch {}
        }
      }
      return "failed"
    }
    let eg = []
    function ev(e) {
      ;(0, h.PQ)({
        event: e,
        href: e.currentTarget.href,
        initiator: "open_in_browser_bridge",
        openTarget: "external-browser",
      })
    }
    function eb(e) {
      return (0, n.jsx)(m.g, { href: e, openTarget: "external-browser", size: 16 })
    }
    function e_(e) {
      let t,
        a,
        o,
        l,
        c,
        d,
        u,
        p,
        h,
        m,
        f = (0, r.c)(41),
        { oauth: g, urlTemplates: v } = e.setup
      f[0] !== g ? ((t = null == g ? void 0 : { ...g, type: "oauth" }), (f[0] = g), (f[1] = t)) : (t = f[1])
      let b = t
      f[2] !== v[0] ? ((a = () => ex(v[0])), (f[2] = v[0]), (f[3] = a)) : (a = f[3])
      let [_, y] = (0, i.useState)(a),
        [x, w] = (0, i.useState)(null),
        k = !0 === e.setup.allowsCustomUrl,
        C = k && null != x
      f[4] !== b
        ? ((o = () => {
            var e
            return null == (e = b ?? { type: "oauth" })
              ? e
              : "oauth" === e.type || "mixed" === e.type
                ? s({ type: e.type, declaration: "supports_dcr" in e ? e : void 0, edits: {} })
                : { type: e.type }
          }),
          (f[4] = b),
          (f[5] = o))
        : (o = f[5])
      let [S, M] = (0, i.useState)(o)
      if (f[6] !== x || f[7] !== _.parts || f[8] !== _.values || f[9] !== C) {
        let e, t
        ;((l = C
          ? x
          : ((e = _.parts), (t = _.values), e.map((e, a) => (a % 2 == 0 ? e : t[(a - 1) / 2] || `{${e}}`)).join(""))),
          (f[6] = x),
          (f[7] = _.parts),
          (f[8] = _.values),
          (f[9] = C),
          (f[10] = l))
      } else l = f[10]
      f[11] !== S || f[12] !== l
        ? ((c = { url: l, setUrl: w, auth: S, setAuth: M }), (f[11] = S), (f[12] = l), (f[13] = c))
        : (c = f[13])
      let A = C ? null : _.exampleUrl
      ;(f[14] !== _.exampleUrl
        ? ((d = (e) => {
            null == e ? w(ey) : (w(null), e !== _.exampleUrl && y(ex(e)))
          }),
          (f[14] = _.exampleUrl),
          (f[15] = d))
        : (d = f[15]),
        f[16] !== _ ? ((u = (e) => y({ ..._, values: e })), (f[16] = _), (f[17] = u)) : (u = f[17]),
        f[18] !== k ||
        f[19] !== A ||
        f[20] !== d ||
        f[21] !== u ||
        f[22] !== _.parts ||
        f[23] !== _.values ||
        f[24] !== v
          ? ((p = {
              options: v,
              allowsCustomUrl: k,
              selected: A,
              parts: _.parts,
              values: _.values,
              onSelect: d,
              onChange: u,
            }),
            (f[18] = k),
            (f[19] = A),
            (f[20] = d),
            (f[21] = u),
            (f[22] = _.parts),
            (f[23] = _.values),
            (f[24] = v),
            (f[25] = p))
          : (p = f[25]),
        f[26] !== e.firstName ||
        f[27] !== e.logoUrl ||
        f[28] !== e.onClose ||
        f[29] !== e.pluginName ||
        f[30] !== e.setup.oauthSetupGuide ||
        f[31] !== e.setup.serverUrlGuide ||
        f[32] !== c ||
        f[33] !== p
          ? ((h = {
              form: c,
              urlTemplate: p,
              pluginName: e.pluginName,
              firstName: e.firstName,
              logoUrl: e.logoUrl,
              serverUrlGuide: e.setup.serverUrlGuide,
              oauthSetupGuide: e.setup.oauthSetupGuide,
              onGuideClick: ev,
              renderGuideIcon: eb,
              onClose: e.onClose,
            }),
            (f[26] = e.firstName),
            (f[27] = e.logoUrl),
            (f[28] = e.onClose),
            (f[29] = e.pluginName),
            (f[30] = e.setup.oauthSetupGuide),
            (f[31] = e.setup.serverUrlGuide),
            (f[32] = c),
            (f[33] = p),
            (f[34] = h))
          : (h = f[34]))
      let j = h
      if (!e.setup.mcpKey) {
        let e
        return (f[35] !== j ? ((e = (0, n.jsx)(q, { ...j })), (f[35] = j), (f[36] = e)) : (e = f[36]), e)
      }
      return (
        f[37] !== b || f[38] !== e || f[39] !== j
          ? ((m = (0, n.jsx)(ew, { ...e, mcpKey: e.setup.mcpKey, declaration: b, view: j })),
            (f[37] = b),
            (f[38] = e),
            (f[39] = j),
            (f[40] = m))
          : (m = f[40]),
        m
      )
    }
    function ey(e) {
      return e ?? ""
    }
    function ex(e) {
      let t,
        a,
        n,
        r,
        { parts: i, values: o } =
          ((a = (t = e.split(c))
            .map((e, t) => (t % 2 == 0 ? e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : "([\\s\\S]*?)"))
            .join("")),
          (n = RegExp(`^${a}$`).exec("")),
          (r = t
            .filter((e, t) => t % 2 == 1)
            .map((e, t) => {
              let a = n?.[t + 1] ?? ""
              return a === `{${e}}` ? "" : a
            })),
          { parts: t, values: r, matches: null != n })
      return { exampleUrl: e, parts: i, values: o }
    }
    function ew(e) {
      let t,
        a,
        o,
        l,
        c,
        d,
        h,
        m,
        f,
        g,
        v,
        b = (0, r.c)(44),
        { identity: _, setup: y, mcpKey: x, declaration: w, view: k, onAccessDenied: C, onCreated: S, onClose: M } = e,
        { form: A } = k,
        j = (0, i.useRef)(!0),
        E = (0, i.useRef)(!1),
        [I, N] = (0, i.useState)(!1),
        [U, D] = (0, i.useState)(null)
      ;(b[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => (
            (j.current = !0),
            () => {
              j.current = !1
            }
          )),
          (a = []),
          (b[0] = t),
          (b[1] = a))
        : ((t = b[0]), (a = b[1])),
        (0, i.useEffect)(t, a),
        b[2] !== _.accountId || b[3] !== _.userId
          ? ((o = JSON.stringify([_.accountId, _.userId])), (b[2] = _.accountId), (b[3] = _.userId), (b[4] = o))
          : (o = b[4]),
        b[5] !== w || b[6] !== x || b[7] !== y.releaseId
          ? ((l = { releaseId: y.releaseId, mcpKey: x, auth: w }),
            (b[5] = w),
            (b[6] = x),
            (b[7] = y.releaseId),
            (b[8] = l))
          : (l = b[8]),
        b[9] !== A.url ? ((c = { type: "url", value: A.url }), (b[9] = A.url), (b[10] = c)) : (c = b[10]),
        b[11] !== _
          ? ((d = (e, t, a) =>
              (async function (e, t, a, n) {
                if ("url" !== t.target.type) throw Error("Personal templates require a URL")
                let r = {
                    [es.zBc]: e.accountId,
                    "ChatGPT-Account-Id": e.accountId,
                    "OAI-Product-Sku": "CONNECTOR_SETTING",
                  },
                  i = { mcp_url: t.target.value },
                  o = !1,
                  s = (e) => {
                    throw (o || "denied" !== ef(e) || ((o = !0), n(e)), e)
                  },
                  { oauth_config: l } = await ec.Request.safePost("/aip/connectors/mcp/oauth_config", {
                    surface: "plugin_management",
                    expectedIdentity: e,
                    additionalHeaders: r,
                    requestBody: {
                      ...i,
                      plugin_id: t.template.pluginId,
                      release_id: t.template.releaseId,
                      mcp_key: t.template.mcpKey,
                      custom_headers: t.customHeaders,
                    },
                    signal: a,
                    retry: "never",
                    expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 424, 429],
                  }).catch(s),
                  [{ oauth_clients: c }, d, u] = await Promise.all([
                    ec.Request.safeGet("/aip/connectors/oauth_clients", {
                      surface: "plugin_management",
                      expectedIdentity: e,
                      additionalHeaders: r,
                      parameters: { query: { service: new URL(t.target.value).origin } },
                      signal: a,
                      expectedErrorStatuses: [400, 401, 403, 404, 422, 429],
                    }).catch((e) =>
                      "denied" === ef(e) ||
                      a.aborted ||
                      ("object" == typeof e && null != e && "name" in e && "AbortError" === e.name) ||
                      (e instanceof ed.FetchError && (499 === e.status || "account_changed" === e.errorCode))
                        ? s(e)
                        : { oauth_clients: [] },
                    ),
                    ec.Request.safeGet("/aip/connectors/oauth/callback_id", {
                      surface: "plugin_management",
                      expectedIdentity: e,
                      additionalHeaders: r,
                      parameters: { query: i },
                      signal: a,
                      expectedErrorStatuses: [400, 401, 403, 404, 422, 429],
                    }).catch(s),
                    (0, eh.Tj)(),
                  ]),
                  p = (0, em.Xw)(u, d.callback_id),
                  h =
                    !0 === l.authorization_response_iss_parameter_supported && l.authorization_server_base
                      ? (0, em.Xw)(u, null)
                      : p,
                  m = l.token_endpoint_auth_methods_supported,
                  f = ["client_secret_post", "client_secret_basic", "none", "private_key_jwt"].filter((e) =>
                    (m ?? ["client_secret_basic"]).includes(e),
                  ),
                  g =
                    !0 === l.client_id_metadata_document_supported &&
                    (null == m || f.includes("none") || f.includes("private_key_jwt")),
                  v = !!l.registration_url && f.some((e) => "private_key_jwt" !== e)
                return {
                  clientModes: f.length ? [...(g ? ["CIMD"] : []), ...(v ? ["DCR"] : []), "USER_DEFINED"] : [],
                  tokenEndpointAuthMethods: f,
                  scopes: l.scopes_supported ?? [],
                  defaultScopes: l.default_scopes ?? null,
                  defaultScopesSpecified: null != l.default_scopes,
                  oidcAvailable: !!l.oidc_configuration_url,
                  callbackUrl: h.redirect,
                  scopedCallbackUrl: p.redirect,
                  cimdClientMetadataUrl: h.metadata,
                  scopedCimdClientMetadataUrl: p.metadata,
                  preconfiguredClientAvailable: !!c?.length,
                  settings: {
                    authorizationUrl: l.authorization_url,
                    tokenUrl: l.token_url,
                    registrationUrl: l.registration_url ?? "",
                    authorizationServerBase: l.authorization_server_base ?? "",
                    resource: l.resource ?? "",
                    baseScopes: l.base_scopes ?? [],
                    oidcConfigurationUrl: l.oidc_configuration_url ?? "",
                    oidcUserinfoEndpoint: l.oidc_userinfo_endpoint ?? "",
                    oidcScopesSupported: l.oidc_scopes_supported ?? [],
                  },
                }
              })(_, e, t, a)),
            (b[11] = _),
            (b[12] = d))
          : (d = b[12]),
        b[13] !== C || b[14] !== M
          ? ((h = () => {
              ;(M(), C())
            }),
            (b[13] = C),
            (b[14] = M),
            (b[15] = h))
          : (h = b[15]),
        b[16] !== A.auth ||
        b[17] !== A.setAuth ||
        b[18] !== y.pluginId ||
        b[19] !== o ||
        b[20] !== l ||
        b[21] !== c ||
        b[22] !== d ||
        b[23] !== h
          ? ((m = {
              scopeId: o,
              pluginId: y.pluginId,
              setup: l,
              connection: c,
              headers: eg,
              auth: A.auth,
              setAuth: A.setAuth,
              requestMetadata: d,
              classifyError: ef,
              onAccessDenied: h,
              onInvalidate: u(),
            }),
            (b[16] = A.auth),
            (b[17] = A.setAuth),
            (b[18] = y.pluginId),
            (b[19] = o),
            (b[20] = l),
            (b[21] = c),
            (b[22] = d),
            (b[23] = h),
            (b[24] = m))
          : (m = b[24]))
      let R = (function ({
        scopeId: e,
        pluginId: t,
        setup: a,
        connection: n,
        headers: r,
        auth: o,
        setAuth: l,
        onAccessDenied: c,
        onInvalidate: d,
        autoDiscover: u = !1,
        requestMetadata: p,
        classifyError: h,
      }) {
        let [m, f] = (0, i.useState)("idle"),
          g = JSON.stringify([e, t, a.releaseId, a.mcpKey, n.type, n.value.trim(), o?.type, a.customHeadersEnabled]),
          v = (0, i.useRef)({ identity: g, headers: r }),
          b = (0, i.useRef)(0),
          _ = (0, i.useRef)(null),
          y = (0, i.useRef)(!0),
          x = (0, i.useRef)({ onAccessDenied: c, onInvalidate: d }),
          w = (0, i.useRef)(o)
        ;((0, i.useLayoutEffect)(() => {
          ;((x.current = { onAccessDenied: c, onInvalidate: d }), (w.current = o))
        }),
          (0, i.useLayoutEffect)(() => {
            if (v.current.identity === g && v.current.headers === r) return
            let e = v.current.identity !== g
            ;((v.current = { identity: g, headers: r }),
              (b.current += 1),
              _.current?.abort(),
              (_.current = null),
              f("idle"),
              l((t) =>
                t?.type !== "oauth" && t?.type !== "mixed"
                  ? t
                  : e
                    ? s({
                        type: t.type,
                        declaration: a.auth?.type === t.type ? a.auth : void 0,
                        edits: { oauthClientId: "", oauthClientSecret: "" },
                      })
                    : s({ ...t, edits: { ...t.edits, oauthClientId: "", oauthClientSecret: "" } }),
              ),
              x.current.onInvalidate())
          }, [g, r, a.auth, l]),
          (0, i.useLayoutEffect)(
            () => (
              (y.current = !0),
              () => {
                ;((y.current = !1), (b.current += 1), _.current?.abort())
              }
            ),
            [],
          ))
        let k = async () => {
            if (_.current || (o?.type !== "oauth" && o?.type !== "mixed")) return null
            let e = ++b.current,
              i = new AbortController()
            ;((_.current = i), f("loading"))
            let c = !1,
              d = () => y.current && b.current === e && !i.signal.aborted
            try {
              let e = await p(
                {
                  target: { ...n, value: n.value.trim() },
                  template: { pluginId: t, releaseId: a.releaseId, mcpKey: a.mcpKey },
                  ...(a.customHeadersEnabled && r.length ? { customHeaders: r } : {}),
                },
                i.signal,
                (e) => {
                  ;((c = !0), y.current && x.current.onAccessDenied(e))
                },
              )
              if (!d() || c) return null
              let o = w.current
              if (o?.type !== "oauth" && o?.type !== "mixed") return null
              let u = s(o, e)
              return ((w.current = u), l(u), f("loaded"), { status: "loaded", auth: u, isCurrent: d })
            } catch (e) {
              if (!d() || c) return null
              if ("denied" === h(e)) x.current.onAccessDenied(e)
              else {
                let t = "unsupported" === h(e) ? "unsupported" : "failed"
                return (f(t), l((e) => (e?.type === "oauth" || e?.type === "mixed" ? s(e) : e)), { status: t })
              }
              return null
            } finally {
              _.current === i && (_.current = null)
            }
          },
          C = (0, i.useRef)(null)
        return (
          (0, i.useLayoutEffect)(() => {
            C.current = u && !(a.customHeadersEnabled && r.length > 0) ? k : null
          }),
          (0, i.useEffect)(() => {
            if (
              !u ||
              (a.customHeadersEnabled && r.length > 0) ||
              "idle" !== m ||
              (o?.type !== "oauth" && o?.type !== "mixed")
            )
              return
            let e = window.setTimeout(() => void C.current?.(), 500)
            return () => window.clearTimeout(e)
          }, [u, m, g, r, a.customHeadersEnabled, o?.type]),
          { status: m, discover: k }
        )
      })(m)
      b[25] !== A.url ||
      b[26] !== _ ||
      b[27] !== x ||
      b[28] !== C ||
      b[29] !== M ||
      b[30] !== S ||
      b[31] !== y.pluginId ||
      b[32] !== y.releaseId
        ? ((f = async (e, t) => {
            let a
            if (!E.current && j.current) {
              ;((E.current = !0), N(!0), D(null))
              try {
                let a = await (async function (e, t, a) {
                  var n
                  let r,
                    i,
                    o = await ec.Request.safePost("/plugins/admin/{plugin_id}/instantiate", {
                      surface: "plugin_management",
                      expectedIdentity: e,
                      additionalHeaders: {
                        [es.zBc]: e.accountId,
                        "ChatGPT-Account-Id": e.accountId,
                        "OAI-Product-Sku": "CONNECTOR_SETTING",
                        "x-openai-use-sheep": "1",
                      },
                      parameters: { path: { plugin_id: t } },
                      requestBody:
                        ((r = (n = { ...a, auth: { ...a.auth, type: "OAUTH" } }).auth),
                        (i =
                          "NONE" === r.type
                            ? { type: r.type }
                            : "API_KEY" === r.type
                              ? {
                                  type: r.type,
                                  scheme: r.scheme,
                                  ...(void 0 === r.headerName ? {} : { header_name: r.headerName }),
                                }
                              : {
                                  type: r.type,
                                  client_mode: r.clientMode,
                                  ...(void 0 === r.clientId ? {} : { client_id: r.clientId }),
                                  ...(void 0 === r.clientSecret ? {} : { client_secret: r.clientSecret }),
                                  ...(void 0 === r.tokenEndpointAuthMethod
                                    ? {}
                                    : { token_endpoint_auth_method: r.tokenEndpointAuthMethod }),
                                  ...(void 0 === r.scopes ? {} : { scopes: [...r.scopes] }),
                                  ...(void 0 === r.oidcEnabled ? {} : { oidc_enabled: r.oidcEnabled }),
                                  ...(void 0 === r.settings
                                    ? {}
                                    : {
                                        settings: {
                                          authorization_url: r.settings.authorizationUrl,
                                          token_url: r.settings.tokenUrl,
                                          registration_url: r.settings.registrationUrl,
                                          authorization_server_base: r.settings.authorizationServerBase,
                                          resource: r.settings.resource,
                                          base_scopes: [...r.settings.baseScopes],
                                          oidc_configuration_url: r.settings.oidcConfigurationUrl,
                                          oidc_userinfo_endpoint: r.settings.oidcUserinfoEndpoint,
                                          oidc_scopes_supported: [...r.settings.oidcScopesSupported],
                                        },
                                      }),
                                }),
                        {
                          release_id: n.releaseId,
                          mcp_key: n.mcpKey,
                          name: n.name.trim(),
                          ...(n.shortDescription?.trim() ? { short_description: n.shortDescription.trim() } : {}),
                          description: n.description.trim(),
                          ...(void 0 === n.logoDataUrl ? {} : { logo_url: n.logoDataUrl }),
                          ...("url" === n.target.type ? { mcp_url: n.target.value } : { tunnel_id: n.target.value }),
                          auth_intent: i,
                          ...(n.customHeaders?.length
                            ? { custom_headers: n.customHeaders.map((e) => ({ ...e })) }
                            : {}),
                        }),
                      retry: "never",
                      expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429, 503],
                    }),
                    s = eu.parse(o)
                  return { pluginId: s.plugin_id, connectorId: s.connector_id }
                })(_, y.pluginId, {
                  releaseId: y.releaseId,
                  mcpKey: x,
                  ...t,
                  target: { type: "url", value: A.url.trim() },
                  auth: e,
                })
                j.current && S(a)
              } catch (t) {
                if (!j.current) return
                let e = (function (e) {
                  if (!(e instanceof ed.FetchError)) return "uncertain"
                  if (401 === e.status || 403 === e.status) return "denied"
                  try {
                    let t = ep.safeParse(JSON.parse(e.message))
                    if (t.success) {
                      if (409 === e.status && "mcp_template_name_conflict" === t.data.detail.code)
                        return "name-conflict"
                      if (503 === e.status && "mcp_template_creation_unavailable" === t.data.detail.code)
                        return "unavailable"
                    }
                  } catch {}
                  return "uncertain"
                })(t)
                "denied" === e ? (M(), C()) : ((E.current = "uncertain" === e), "name-conflict" === e ? (a = e) : D(e))
              }
              return (j.current && N(!1), a)
            }
          }),
          (b[25] = A.url),
          (b[26] = _),
          (b[27] = x),
          (b[28] = C),
          (b[29] = M),
          (b[30] = S),
          (b[31] = y.pluginId),
          (b[32] = y.releaseId),
          (b[33] = f))
        : (f = b[33])
      let T = f,
        O = "uncertain" === U
      return (
        b[34] !== U
          ? ((g =
              null == U
                ? void 0
                : (0, n.jsx)("p", {
                    role: "alert",
                    className: "mt-4 text-sm text-danger",
                    children: (0, n.jsx)(p.A, {
                      id: "plugins.personal-template.creation.resultError",
                      defaultMessage:
                        "{reason, select, unavailable {Creation is temporarily unavailable. Your plugin was not created. Try again.} other {We couldn't confirm whether your plugin was created. Check your plugins before starting again.}}",
                      values: { reason: U },
                    }),
                  })),
            (b[34] = U),
            (b[35] = g))
          : (g = b[35]),
        b[36] !== R.discover ||
        b[37] !== R.status ||
        b[38] !== I ||
        b[39] !== T ||
        b[40] !== O ||
        b[41] !== g ||
        b[42] !== k
          ? ((v = (0, n.jsx)(q, {
              ...k,
              discover: R.discover,
              onSubmit: T,
              discoveryStatus: R.status,
              saving: I,
              locked: O,
              notice: g,
            })),
            (b[36] = R.discover),
            (b[37] = R.status),
            (b[38] = I),
            (b[39] = T),
            (b[40] = O),
            (b[41] = g),
            (b[42] = k),
            (b[43] = v))
          : (v = b[43]),
        v
      )
    }
  },
}
//# sourceMappingURL=127589.52ee8155eb.js.map
