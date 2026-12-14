export const __rspack_esm_ids = [426743]
export const __webpack_modules__ = {
  hokd(e, t) {
    t.A = {
      MenuList: "MenuList-gjezMA",
      menuList: "MenuList-gjezMA",
      Menu: "Menu-Y3EFto",
      menu: "Menu-Y3EFto",
      MenuInner: "MenuInner-ZrRiTX",
      menuInner: "MenuInner-ZrRiTX",
      OptionsList: "OptionsList-jpIehd",
      optionsList: "OptionsList-jpIehd",
      PaginationSkeleton: "PaginationSkeleton-edUTot",
      paginationSkeleton: "PaginationSkeleton-edUTot",
      OptionInner: "OptionInner-V3xxTb",
      optionInner: "OptionInner-V3xxTb",
      Option: "Option-IKeYo8",
      option: "Option-IKeYo8",
      PressableInner: "PressableInner-Ya35Ka",
      pressableInner: "PressableInner-Ya35Ka",
      OptionCheck: "OptionCheck-uXx2dc",
      optionCheck: "OptionCheck-uXx2dc",
      OptionIndicatorSlot: "OptionIndicatorSlot-aAK7ws",
      optionIndicatorSlot: "OptionIndicatorSlot-aAK7ws",
      OptionGroupHeading: "OptionGroupHeading-UcajdJ",
      optionGroupHeading: "OptionGroupHeading-UcajdJ",
      OptionHardLimitHeading: "OptionHardLimitHeading-DtvUtK",
      optionHardLimitHeading: "OptionHardLimitHeading-DtvUtK",
      OptionsLimit: "OptionsLimit-PZU6Td",
      optionsLimit: "OptionsLimit-PZU6Td",
      Action: "Action-fsUaJe",
      action: "Action-fsUaJe",
      ActionInner: "ActionInner-tD_YOJ",
      actionInner: "ActionInner-tD_YOJ",
      ActionsContainer: "ActionsContainer-Z3o1kY",
      actionsContainer: "ActionsContainer-Z3o1kY",
      SearchControl: "SearchControl-LaHxo7",
      searchControl: "SearchControl-LaHxo7",
      SearchGhost: "SearchGhost-g7mPuc",
      searchGhost: "SearchGhost-g7mPuc",
      SearchInput: "SearchInput-XIVxsq",
      searchInput: "SearchInput-XIVxsq",
      SearchSelection: "SearchSelection-f9LTOa",
      searchSelection: "SearchSelection-f9LTOa",
      SearchEmpty: "SearchEmpty-DLPGW6",
      searchEmpty: "SearchEmpty-DLPGW6",
      NativeSelect: "NativeSelect-gu3gKj",
      nativeSelect: "NativeSelect-gu3gKj",
    }
  },
  iX0B(e, t, a) {
    var n = a("alUj")
    a.d(
      t,
      {},
      {
        v: (e) =>
          (0, n.jsx)("svg", {
            width: "1em",
            height: "1em",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            ...e,
            children: (0, n.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M10.875 4.5C7.35418 4.5 4.5 7.35418 4.5 10.875C4.5 14.3958 7.35418 17.25 10.875 17.25C14.3958 17.25 17.25 14.3958 17.25 10.875C17.25 7.35418 14.3958 4.5 10.875 4.5ZM2.5 10.875C2.5 6.24962 6.24962 2.5 10.875 2.5C15.5004 2.5 19.25 6.24962 19.25 10.875C19.25 12.8273 18.582 14.6236 17.462 16.0478L21.2071 19.7929C21.5976 20.1834 21.5976 20.8166 21.2071 21.2071C20.8166 21.5976 20.1834 21.5976 19.7929 21.2071L16.0478 17.462C14.6236 18.582 12.8273 19.25 10.875 19.25C6.24962 19.25 2.5 15.5004 2.5 10.875Z",
              fill: "currentColor",
            }),
          }),
      },
    )
  },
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
  ArVo(e, t, a) {
    a.d(t, { p: () => s })
    var n = a("alUj"),
      r = a("on57"),
      i = a("AApV"),
      o = a("UIGa")
    let s = (e) => {
      let t = (0, i.useRef)(null),
        a = (0, i.useId)(),
        s = `search-ui-input-${a}`,
        {
          id: l,
          name: d,
          type: c = "text",
          variant: u = "outline",
          size: p = "md",
          gutterSize: m,
          className: f,
          autoComplete: h,
          disabled: g = !1,
          readOnly: v = !1,
          invalid: x = !1,
          allowAutofillExtensions: y = "password" === c || !!d || (!!h && "off" !== h),
          onFocus: b,
          onBlur: j,
          onAnimationStart: w,
          onAutofill: _,
          autoSelect: A,
          startAdornment: k,
          endAdornment: C,
          inputClassName: S,
          pill: M = !1,
          opticallyAlign: q,
          ref: N,
          __isWidget: I,
          ...P
        } = e,
        [O, R] = (0, i.useState)(!1)
      return (
        (0, i.useEffect)(() => {
          A && t.current?.select()
        }, [A]),
        (0, n.jsxs)("div", {
          className: (0, r.A)("Container-fTF7Ag", f),
          "data-w-component": I ? "input" : "",
          "data-variant": u,
          "data-size": p,
          "data-gutter-size": m,
          "data-focused": O,
          "data-disabled": g ? "" : void 0,
          "data-readonly": v ? "" : void 0,
          "data-invalid": x ? "" : void 0,
          "data-pill": M ? "" : void 0,
          "data-optically-align": q,
          "data-has-start-adornment": k ? "" : void 0,
          "data-has-end-adornment": C ? "" : void 0,
          onMouseDown: (e) => {
            let a = t.current
            if (
              !e.target ||
              !(e.target instanceof Element) ||
              !a ||
              a.contains(e.target) ||
              e.target.closest("button, [type='button'], [role='button'], [role='menuitem']")
            )
              return
            ;(e.preventDefault(), document.activeElement !== a && a.focus())
            let { left: n, top: r } = a.getBoundingClientRect(),
              { clientX: i, clientY: o } = e,
              s = o < r || i < n
            if (1 === e.detail)
              if (s) a.setSelectionRange(0, 0)
              else {
                let e = a.value.length
                a.setSelectionRange(e, e)
              }
            else if (2 === e.detail) {
              let e = a.value.match(/\w+|[^\w\s]/g) || [],
                t = s ? e.at(0) : e.at(-1)
              if (t) {
                let e = s ? a.value.indexOf(t) : a.value.lastIndexOf(t)
                a.setSelectionRange(e, e + t.length)
              }
            } else a.select()
          },
          children: [
            k,
            (0, n.jsx)("input", {
              ...P,
              ref: (0, o.P)([N, t]),
              id: l || (y ? void 0 : s),
              className: (0, r.A)("Input-tCEPwu", S),
              type: c,
              name: d,
              autoComplete: h,
              readOnly: v,
              disabled: g,
              onFocus: (e) => {
                ;(R(!0), b?.(e))
              },
              onBlur: (e) => {
                ;(R(!1), j?.(e))
              },
              onAnimationStart: (e) => {
                ;(w?.(e), "native-autofill-in" === e.animationName && _?.())
              },
              "data-lpignore": !y || void 0,
              "data-1p-ignore": !y || void 0,
            }),
            C,
          ],
        })
      )
    }
  },
  mYbC(e, t, a) {
    a.d(t, { Y: () => h })
    var n = a("alUj"),
      r = a("on57"),
      i = a("AApV"),
      o = a("UIGa"),
      s = a("JyyI"),
      l = a("zZLM"),
      d = a("fkqc")
    let c = (e) =>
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
      m = a("SISV"),
      f = "DropdownIcon-JgkcTM"
    let h = ({
        ref: e,
        onPointerDown: t,
        onKeyDown: a,
        onPointerEnter: c,
        onInteract: u,
        invalid: f,
        disabled: h,
        children: v,
        className: x,
        variant: y = "outline",
        size: b = "md",
        block: j,
        disablePressable: w,
        opticallyAlign: _,
        pill: A = s.N.pill,
        loading: k,
        onClearClick: C,
        selected: S = !1,
        StartIcon: M,
        dropdownIconType: q = "dropdown",
        ...N
      }) => {
        let I = (0, i.useRef)(null),
          P = !!C && S && !k && !h,
          O = q && "none" !== q && !k,
          R = P || k || O,
          D = !k && !h
        return (0, n.jsxs)("span", {
          ref: (0, o.P)([I, e]),
          className: (0, r.A)("SelectControl-e9frg7", x),
          role: "button",
          tabIndex: h ? -1 : 0,
          onPointerEnter: (e) => {
            ;(w || (0, l.Ny)(e), c?.(e))
          },
          onPointerDown: D
            ? (e) => {
                2 !== e.button && ((e.stopPropagation(), u) ? (e.preventDefault(), u()) : (t?.(e), N.onClick?.(e)))
              }
            : void 0,
          onKeyDown: D
            ? (e) => {
                switch (e.key) {
                  case "ArrowDown":
                  case "ArrowUp":
                  case " ":
                    ;(e.stopPropagation(),
                      e.preventDefault(),
                      u
                        ? u()
                        : I.current?.dispatchEvent(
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
          "data-variant": y,
          "data-block": j ? "" : void 0,
          "data-disable-pressable": w ? "" : void 0,
          "data-pill": A ? "" : void 0,
          "data-size": b,
          "data-optically-align": _,
          "aria-busy": k ? "true" : void 0,
          "data-selected": S,
          "data-loading": k ? "" : void 0,
          "data-invalid": f ? "" : void 0,
          "data-disabled": h ? "" : void 0,
          "aria-disabled": h,
          ...N,
          onClick: void 0,
          children: [
            M && (0, n.jsx)(M, { className: "StartIcon-G0_1KP" }),
            (0, n.jsx)("span", { className: "TriggerText-Yb21lj", children: v }),
            R &&
              (0, n.jsxs)("div", {
                className: "IndicatorWrapper-JSRPnR",
                children: [
                  P &&
                    (0, n.jsx)(d.$, {
                      "aria-label": "Clear current value",
                      className: "Clear-sJKuP1",
                      onPointerDown: (e) => {
                        e.stopPropagation()
                      },
                      onClick: (e) => {
                        ;(e.stopPropagation(), e.preventDefault(), C())
                      },
                      color: "secondary",
                      variant: O ? "ghost" : "solid",
                      size: "3xs",
                      uniform: !0,
                      pill: A,
                      "data-only-child": O ? void 0 : "",
                      children: (0, n.jsx)(p.X, {}),
                    }),
                  k && (0, n.jsx)(m.I, { className: "LoadingIndicator-hecCTu" }),
                  O && (0, n.jsx)(g, { iconType: q }),
                ],
              }),
          ],
        })
      },
      g = ({ iconType: e }) =>
        "chevronDown" === e
          ? (0, n.jsx)(c, { className: (0, r.A)(f, "DropdownIconChevron-I7CDy8") })
          : (0, n.jsx)(u, { className: f })
  },
  elzr(e, t, a) {
    a.d(t, { Select: () => P })
    var n = a("alUj"),
      r = a("on57"),
      i = a("cwZf"),
      o = a("AApV"),
      s = a("JyyI"),
      l = a("glPz"),
      d = a("z303"),
      c = a("lNf7"),
      u = a("pdpP"),
      p = a("zZLM"),
      m = a("fkqc"),
      f = a("U1io"),
      h = a("iX0B"),
      g = a("rRYx"),
      v = a("ArVo"),
      x = a("mYbC"),
      y = a("UIGa")
    let b = ({ label: e }) => (0, n.jsx)(n.Fragment, { children: e }),
      j = (e) => `Remove ${e.label}`,
      w = ({
        tags: e,
        onRemoveTag: t,
        TagView: a = b,
        getRemoveLabel: i = j,
        ref: s,
        className: l,
        inputClassName: d,
        disabled: c,
        placeholder: u,
        onKeyDown: p,
        startAdornment: m,
        ...f
      }) => {
        let h = (0, o.useRef)(null),
          x = (0, o.useRef)(new Map()),
          w = (t) => {
            let a = e[t]
            a ? x.current.get(a.value)?.focus({ preventScroll: !0 }) : h.current?.focus({ preventScroll: !0 })
          },
          _ = (e) => {
            ;(t(e), h.current?.focus({ preventScroll: !0 }))
          }
        return (0, n.jsx)(v.p, {
          ...f,
          ref: (0, y.P)([h, s]),
          className: (0, r.A)("Container-doIFK6", l),
          inputClassName: (0, r.A)("Input-DYJ2Te", d),
          disabled: c,
          placeholder: 0 === e.length ? u : void 0,
          startAdornment: (0, n.jsxs)(n.Fragment, {
            children: [
              m,
              e.map((e, t) =>
                (0, n.jsxs)(
                  "div",
                  {
                    ref: (t) => {
                      t ? x.current.set(e.value, t) : x.current.delete(e.value)
                    },
                    className: "Tag-o7diCf",
                    tabIndex: -1,
                    role: "group",
                    "aria-label": e.label,
                    onClick: () => {
                      c || w(t)
                    },
                    onKeyDown: (a) => {
                      if (!c && a.target === a.currentTarget && !a.nativeEvent.isComposing)
                        switch (a.key) {
                          case "ArrowLeft":
                            ;(a.preventDefault(), w(Math.max(0, t - 1)))
                            break
                          case "ArrowRight":
                            ;(a.preventDefault(), w(t + 1))
                            break
                          case "Backspace":
                          case "Delete":
                            ;(a.preventDefault(), _(e))
                        }
                    },
                    children: [
                      (0, n.jsx)("span", { className: "TagValue-n_DT0W", children: (0, n.jsx)(a, { ...e }) }),
                      (0, n.jsx)("button", {
                        className: "TagRemove-sVb4Rm",
                        type: "button",
                        tabIndex: -1,
                        disabled: c,
                        "aria-label": i(e),
                        onClick: (t) => {
                          ;(t.stopPropagation(), _(e))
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
    var _ = a("kVdW"),
      A = a("y3Fg"),
      k = a("b3h3"),
      C = a("vGXl"),
      S = a("hokd")
    let M = (0, o.createContext)(null),
      q = () => {
        let e = (0, o.use)(M)
        if (!e) throw Error("Select components must be wrapped in <Select />")
        return e
      },
      N = ({ label: e }) => (0, n.jsx)(n.Fragment, { children: e }),
      I = ({ values: e, selectedAll: t }) => {
        let a = t ? "All selected" : ((0, k.Np)(e) ?? "Select...")
        return (0, n.jsx)(n.Fragment, { children: a })
      }
    function P(e) {
      let {
          id: t,
          "aria-label": a,
          "aria-labelledby": r,
          "aria-describedby": i,
          required: l,
          value: p,
          name: m,
          multiple: f,
          variant: h = "outline",
          size: g = "md",
          dropdownIconType: v = "dropdown",
          loading: x = !1,
          open: y,
          onOpenChange: b,
          clearable: j = !1,
          disabled: w = !1,
          invalid: _ = !1,
          placeholder: A = "Select...",
          loadingPlaceholder: C = "Loading...",
          pill: S = s.N.pill,
          disablePressable: q,
          listWidth: P,
          options: O,
          pagination: D,
          footer: E,
          actions: L = [],
          side: z = "bottom",
          avoidCollisions: F = !0,
          onChange: U,
          optionClassName: K,
          optionIndicatorPosition: H = "start",
          OptionView: V,
          TriggerStartIcon: $,
          endAdornment: B,
          triggerClassName: G,
          onTriggerClickCapture: W,
          opticallyAlign: J,
          TriggerView: Z,
          searchPlaceholder: Y = "",
          searchValue: X,
          searchPredicate: Q,
          searchEmptyMessage: ee = "No results found.",
          onSearchChange: et,
          searchable: ea,
          listMaxWidth: en = "auto",
          __isWidget: er = !1,
          forceNativeSelect: ei = !1,
        } = e,
        eo = e.block ?? "ghost" !== h,
        es = e.align ?? (eo ? "center" : "start"),
        el = e.alignOffset ?? ("center" === es ? 0 : -5),
        ed = e.listMinWidth ?? (eo ? "auto" : 300)
      if (ei && f && u.Cu) throw Error("Select: `forceNativeSelect` is only supported when `multiple` is false.")
      let ec = (0, k.op)(e),
        eu = f ? e.getTagRemoveLabel : void 0,
        ep = (0, d.Y)((e, t = !1) => {
          f ? U((0, k.rO)(ec, e, t)) : U(e)
        }),
        em = (0, c.K)((e) => b?.(e)),
        ef = b ? em : void 0,
        eh = (0, c.K)((e) => et?.(e)),
        eg = et ? eh : void 0,
        ev = (0, c.K)((e) => W?.(e)),
        ex = W ? ev : void 0,
        ey = (0, o.useMemo)(() => L, [L.length]),
        eb = (0, o.useRef)(L)
      eb.current = L
      let ej = (0, o.useCallback)((e) => {
          eb.current.find((t) => t.id === e)?.onSelect(e)
        }, []),
        ew = (0, o.useId)(),
        e_ = `select-trigger-${ew}`,
        eA = (0, k.Lf)(O, ea),
        ek = (0, o.useMemo)(() => ({ "aria-label": a, "aria-labelledby": r, "aria-describedby": i }), [i, a, r]),
        eC = (0, o.useMemo)(
          () => (f ? { multiple: !0, value: p, TriggerView: Z ?? I } : { multiple: !1, value: p, TriggerView: Z ?? N }),
          [f, p, Z],
        ),
        eS = (0, o.useMemo)(
          () => ({
            ...eC,
            triggerId: e_,
            id: t,
            name: m,
            required: l,
            options: O,
            pagination: D,
            selectedOptions: ec,
            getTagRemoveLabel: eu,
            endAdornment: B,
            placeholder: A,
            loadingPlaceholder: C,
            loading: x,
            open: y,
            onOpenChange: ef,
            clearable: j,
            variant: h,
            pill: S,
            disablePressable: q,
            size: g,
            dropdownIconType: v,
            block: eo,
            align: es,
            alignOffset: el,
            side: z,
            avoidCollisions: F,
            listWidth: P,
            listMinWidth: ed,
            listMaxWidth: en,
            searchPlaceholder: Y,
            searchEmptyMessage: ee,
            searchPredicate: Q,
            onSearchChange: eg,
            TriggerStartIcon: $,
            triggerClassName: G,
            onTriggerClickCapture: ex,
            opticallyAlign: J,
            optionClassName: K,
            optionIndicatorPosition: H,
            OptionView: V,
            footer: E,
            actions: ey,
            onActionSelect: ej,
            onSelectRef: ep,
            searchable: eA,
            disabled: w,
            invalid: _,
            __isWidget: er,
            forceNativeSelect: ei,
          }),
          [
            eC,
            e_,
            t,
            l,
            m,
            O,
            D,
            ec,
            eu,
            B,
            A,
            C,
            x,
            y,
            ef,
            j,
            h,
            S,
            q,
            g,
            v,
            eo,
            es,
            el,
            z,
            F,
            P,
            ed,
            en,
            Y,
            ee,
            Q,
            eg,
            $,
            G,
            ex,
            J,
            K,
            H,
            V,
            E,
            ey,
            ej,
            ep,
            eA,
            w,
            _,
            er,
            ei,
          ],
        )
      return (0, n.jsx)(M.Provider, {
        value: eS,
        children: ei ? (0, n.jsx)(R, { ariaProps: ek }) : (0, n.jsx)(T, { ariaProps: ek, searchValue: X }),
      })
    }
    let O = (e) => {
        let {
            triggerId: t,
            id: a,
            required: r,
            value: i,
            multiple: s,
            options: l,
            selectedOptions: d,
            loading: c,
            disabled: u,
            invalid: p,
            clearable: m,
            name: f,
            variant: h,
            pill: g,
            disablePressable: v,
            size: y,
            dropdownIconType: b,
            placeholder: j,
            loadingPlaceholder: w,
            block: _,
            opticallyAlign: A,
            triggerClassName: C,
            onTriggerClickCapture: S,
            TriggerStartIcon: M,
            TriggerView: N,
            onSelectRef: I,
            __isWidget: P,
            forceNativeSelect: O,
          } = q(),
          { onOpenChange: R, ariaProps: D, ...E } = e,
          T = D?.["aria-label"],
          L = D?.["aria-labelledby"],
          z = D?.["aria-describedby"],
          F = s ? i[0] : i,
          U = c ? w : j,
          K = (f || a) && !O,
          H = (0, o.useId)(),
          V = (0, o.useId)(),
          $ = (0, o.useMemo)(() => (0, k.eU)(l, F) || { value: "", label: U }, [F, l, U]),
          B = s ? i.length > 0 : !!i,
          G = c || !B,
          W = (0, o.useMemo)(() => (0, k.ez)(), []),
          J = (0, o.useMemo)(() => {
            if (!s) return { values: [], selectedAll: !1 }
            let e = l.flatMap((e) => ("options" in e ? e.options : e))
            return {
              values: d.length ? d : [{ value: "", label: U }],
              selectedAll: e.length > 0 && e.length <= i.length,
            }
          }, [s, l, d, i, U]),
          Z = (0, o.useMemo)(() => (L ? `${L} ${H}` : T ? `${V} ${H}` : void 0), [V, T, L, H])
        return (0, n.jsxs)(x.Y, {
          id: t,
          "aria-labelledby": Z,
          "aria-describedby": z,
          className: C,
          selected: !G,
          variant: h,
          pill: g,
          disablePressable: v,
          block: _,
          size: y,
          disabled: u,
          invalid: p,
          "aria-invalid": p || void 0,
          loading: c,
          StartIcon: M,
          opticallyAlign: A,
          onClickCapture: S,
          dropdownIconType: b,
          onClearClick: m
            ? () => {
                ;(I.current({ value: "", label: "" }), R?.(!1))
              }
            : void 0,
          onInteract: R,
          onKeyDown: (e) => {
            let t = e.key
            if (!s && (0, k.er)(t)) {
              let a = W(t)
              e.stopPropagation()
              let n = (0, k.tE)(l, a, F)
              n && I.current(n)
            }
          },
          "data-w-component": P ? "select" : void 0,
          ...E,
          children: [
            T &&
              !L &&
              (0, n.jsx)("span", {
                id: V,
                className: "sr-only w-full h-0 left-0 bottom-0 pointer-events-none",
                children: T,
              }),
            (0, n.jsx)("span", { id: H, children: s ? (0, n.jsx)(N, { ...J }) : (0, n.jsx)(N, { ...$ }) }),
            K &&
              (0, n.jsx)("input", {
                id: a,
                name: f,
                value: F,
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
          loading: d,
          onSelectRef: c,
          onTriggerClickCapture: u,
        } = q()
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
                className: S.A.NativeSelect,
                value: t,
                onClickCapture: u,
                onKeyDown: (e) => {
                  e.stopPropagation()
                },
                onChange: (e) => {
                  let t = e.target.value,
                    a = (0, k.eU)(o, t)
                  a && c.current(a)
                },
                disabled: d,
                "data-native-selectcontrol": "",
                children: [
                  !t && (0, n.jsx)("option", { value: "", children: s }),
                  o.map((e) => ((0, k.vO)(e) ? (0, n.jsx)(D, { ...e }, e.label) : (0, n.jsx)(E, { ...e }, e.value))),
                ],
              }),
              (0, n.jsx)(O, { ariaProps: e, tabIndex: -1, "aria-hidden": "true" }),
            ],
          }),
        })
      },
      D = ({ label: e, options: t }) =>
        (0, n.jsx)("optgroup", { label: e, children: t.map((e) => (0, n.jsx)(E, { ...e }, e.value)) }),
      E = ({ value: e, label: t, disabled: a }) => (0, n.jsx)("option", { value: e, disabled: a, children: t }),
      T = ({ ariaProps: e, searchValue: t }) => {
        let {
            triggerId: a,
            loading: r,
            open: d,
            onOpenChange: c,
            side: u,
            align: m,
            alignOffset: h,
            avoidCollisions: g,
            listWidth: v,
            listMinWidth: x,
            listMaxWidth: y,
            block: b,
            onTriggerClickCapture: j,
            multiple: w,
            value: k,
            options: M,
            pagination: N,
            searchable: I,
            searchPredicate: P,
            onSearchChange: R,
            footer: D,
            onSelectRef: E,
            searchEmptyMessage: T,
            OptionView: F,
            optionClassName: U,
            optionIndicatorPosition: K,
          } = q(),
          [H, V] = (0, o.useState)(!1),
          $ = (0, o.useRef)(null),
          B = (0, o.useRef)(null),
          G = (0, f.jS)(),
          W = (0, o.useRef)(!1),
          J = (0, o.useRef)(null),
          {
            searchTerm: Z,
            filteredOptions: Y,
            clearSearchTerm: X,
            changeSearchTerm: Q,
          } = (0, C.W)({ options: M, searchable: I, searchValue: t, searchPredicate: P, onSearchChange: R }),
          ee = !I || !!D || !R || M.some((e) => !("options" in e) || e.options.length > 0),
          et = ee || !!Z.trim(),
          ea = (d ?? H) && et,
          en = (0, C.m)({
            options: M,
            filteredOptions: Y,
            open: ea,
            selectedValue: w ? k[0] : k,
            searchTerm: Z,
            pagination: N,
          }),
          { searchInputProps: er, handleKeyDown: ei, focus: eo } = en,
          es = er.ref,
          el = (e) => {
            let t = (void 0 === e ? !ea : e) && et
            if (t === ea) return
            let n = !!$.current?.contains(document.activeElement)
            ;(t || X(),
              void 0 === d && V(t),
              c?.(t),
              t ||
                setTimeout(() => {
                  let e = document.activeElement,
                    t = !!$.current?.contains(e),
                    r = n && e === document.body
                  ;(t || r) &&
                    ((W.current = !0), document.getElementById(a)?.focus({ preventScroll: !0 }), (W.current = !1))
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
              I
                ? (0, n.jsx)(i.Mz, {
                    asChild: !0,
                    children: (0, n.jsx)("div", {
                      ref: B,
                      className: S.A.SearchControl,
                      "data-block": b ? "" : void 0,
                      onClickCapture: j,
                      children: (0, n.jsx)(L, {
                        ariaProps: e,
                        searchInputProps: er,
                        searchTerm: Z,
                        onOpen: () => {
                          W.current || el(!0)
                        },
                        onKeyDown: (e) => {
                          if (ea && D && "Tab" === e.key && !e.shiftKey) {
                            let t = $.current?.querySelector("[data-select-footer]")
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
                                ;((J.current = a), e.preventDefault())
                                return
                              }
                          }
                          ea || ("ArrowDown" !== e.key && "ArrowUp" !== e.key)
                            ? ea && ei(e)
                            : (e.preventDefault(), el(!0))
                        },
                        onChange: (e) => {
                          let t = ee || !!e.trim()
                          ea && !t ? el(!1) : (Q(e), void 0 === d && V(t), !ea && t && c?.(!0))
                        },
                      }),
                    }),
                  })
                : (0, n.jsx)(i.l9, { asChild: !0, children: (0, n.jsx)(O, { ariaProps: e, onOpenChange: el }) }),
              (0, n.jsx)(i.ZL, {
                forceMount: !0,
                container: G,
                children: (0, n.jsx)(_.F, {
                  className: S.A.Menu,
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
                            e.target === J.current &&
                            (es.current?.focus(), e.preventDefault(), e.stopPropagation())
                        },
                        ref: $,
                        forceMount: !0,
                        className: S.A.MenuList,
                        side: u,
                        sideOffset: 5,
                        align: m,
                        alignOffset: h,
                        avoidCollisions: g,
                        collisionPadding: { bottom: 30, top: 30 },
                        onOpenAutoFocus: (e) => {
                          ;(e.preventDefault(), eo())
                        },
                        onCloseAutoFocus: p.iB,
                        onEscapeKeyDown: p.iB,
                        onInteractOutside: (e) => {
                          e.target instanceof Node && B.current?.contains(e.target) && e.preventDefault()
                        },
                        onMouseDown: (e) => {
                          I &&
                            !(e.target instanceof Element && e.target.closest("[data-select-footer]")) &&
                            e.preventDefault()
                        },
                        style: (0, p.mW)({
                          scale: s.N.pressable ? void 0 : "1",
                          "select-list-width": v,
                          "select-list-min-width": x,
                          "select-list-max-width": y,
                        }),
                        children: (0, n.jsxs)("div", {
                          className: S.A.MenuInner,
                          onKeyDown: ei,
                          tabIndex: I ? -1 : 0,
                          children: [
                            (0, n.jsx)(A.U, {
                              state: en,
                              options: Y,
                              value: k,
                              searchable: I,
                              searchTerm: Z,
                              emptyMessage: T,
                              pagination: N,
                              OptionView: F,
                              optionClassName: U,
                              optionIndicatorPosition: K,
                              onSelect: (e, t) => {
                                ;(E.current(e, w && t), w ? I && Q("") : el(!1))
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
            triggerId: d,
            id: c,
            name: u,
            required: p,
            value: f,
            multiple: x,
            selectedOptions: y,
            getTagRemoveLabel: b,
            size: j,
            pill: _,
            variant: A,
            disabled: k,
            invalid: C,
            loading: M,
            loadingPlaceholder: N,
            placeholder: I,
            searchPlaceholder: P,
            triggerClassName: O,
            opticallyAlign: R,
            TriggerStartIcon: D,
            TriggerView: E,
            clearable: T,
            onSelectRef: L,
            endAdornment: z,
          } = q(),
          F = t.ref,
          U = y[0],
          K = !x && !a && null != U,
          H = (0, o.useId)(),
          V = {
            ...e,
            ...t,
            id: d,
            className: (0, r.A)(O, "ghost" === A && S.A.SearchGhost),
            size: j,
            pill: _,
            variant: "ghost" === A ? "outline" : A,
            disabled: k || M,
            invalid: C,
            opticallyAlign: R,
            value: a,
            placeholder: M ? N : P || I,
            onChange: (e) => i(e.target.value),
            onFocus: s,
            onClick: s,
            onKeyDown: l,
            "aria-busy": M || void 0,
            endAdornment: z,
          }
        return (0, n.jsxs)(n.Fragment, {
          children: [
            x
              ? (0, n.jsx)(w, {
                  ...V,
                  tags: y,
                  getRemoveLabel: b,
                  onRemoveTag: (e) => L.current(e, !0),
                  startAdornment: D ? (0, n.jsx)(D, {}) : void 0,
                })
              : (0, n.jsx)(v.p, {
                  ...V,
                  inputClassName: S.A.SearchInput,
                  onKeyDown: (e) => {
                    if (
                      "Backspace" === e.key &&
                      T &&
                      K &&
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
                  placeholder: K ? "" : V.placeholder,
                  "aria-describedby": [e["aria-describedby"], K ? H : void 0].filter(Boolean).join(" ") || void 0,
                  startAdornment: K
                    ? (0, n.jsx)("span", {
                        id: H,
                        className: S.A.SearchSelection,
                        role: "presentation",
                        onClick: k || M ? void 0 : s,
                        children: (0, n.jsx)(E, { ...U }),
                      })
                    : D
                      ? (0, n.jsx)(D, {})
                      : (0, n.jsx)(h.v, { width: 16, height: 16, className: "fill-secondary" }),
                  endAdornment:
                    T && y.length > 0
                      ? (0, n.jsx)(m.$, {
                          color: "secondary",
                          variant: "ghost",
                          size: "3xs",
                          uniform: !0,
                          "aria-label": "Clear current value",
                          disabled: k || M,
                          onClick: () => {
                            ;(L.current({ value: "", label: "" }), i(""), F.current?.focus())
                          },
                          children: (0, n.jsx)(g.X, {}),
                        })
                      : z,
                }),
            (u || c) &&
              (0, n.jsx)("input", {
                id: c,
                name: u,
                value: x ? (f[0] ?? "") : f,
                required: p,
                tabIndex: -1,
                inert: !0,
                "aria-hidden": "true",
                className: "sr-only",
                onChange: () => {},
                onFocus: () => F.current?.focus(),
              }),
          ],
        })
      },
      z = ({ onClose: e }) => {
        let { actions: t, footer: a } = q()
        return 0 !== t.length || a
          ? (0, n.jsxs)("div", {
              className: S.A.ActionsContainer,
              children: [
                a ? (0, n.jsx)(A.G, { children: a }) : null,
                t.map((t) => (0, n.jsx)(F, { ...t, onClose: e }, t.id)),
              ],
            })
          : null
      },
      F = ({ id: e, label: t, Icon: a, className: i, onClose: o }) => {
        let { onActionSelect: s } = q(),
          l = () => {
            ;(s(e), o())
          }
        return (0, n.jsx)("div", {
          className: S.A.Action,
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
            className: (0, r.A)(S.A.ActionInner, i),
            children: [a && (0, n.jsx)(a, { role: "presentation" }), t],
          }),
        })
      }
  },
  y3Fg(e, t, a) {
    a.d(t, { G: () => h, U: () => g })
    var n = a("alUj"),
      r = a("on57"),
      i = a("JIN0"),
      o = a("AApV"),
      s = a("lNf7"),
      l = a("aRCa")
    let d = (e) =>
        (0, n.jsxs)("svg", {
          width: "1em",
          height: "1em",
          viewBox: "0 0 24 24",
          fill: "currentColor",
          ...e,
          children: [
            (0, n.jsx)("path", {
              d: "M13 12a1 1 0 1 0-2 0v4a1 1 0 1 0 2 0v-4Zm-1-2.5A1.25 1.25 0 1 0 12 7a1.25 1.25 0 0 0 0 2.5Z",
            }),
            (0, n.jsx)("path", {
              fillRule: "evenodd",
              d: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2ZM4 12a8 8 0 1 1 16 0 8 8 0 0 1-16 0Z",
              clipRule: "evenodd",
            }),
          ],
        }),
      c = ({ width: e, height: t, animate: a = !0, animation: i = "shimmer", className: o, style: s, ...l }) =>
        (0, n.jsx)("span", {
          ...l,
          "aria-hidden": "true",
          className: (0, r.A)("ShimmerBlock-HV5CoD", o),
          "data-animate": a ? "" : void 0,
          "data-animation": i,
          style: { width: e, height: t, ...s },
        })
    var u = a("JyQW"),
      p = a("b3h3"),
      m = a("hokd")
    let f = ({ label: e }) => (0, n.jsx)(n.Fragment, { children: e })
    function h({ children: e }) {
      return (0, n.jsx)("div", {
        "data-select-footer": "",
        onKeyDown: (e) => {
          "Escape" !== e.key && "Tab" !== e.key && e.stopPropagation()
        },
        children: e,
      })
    }
    function g({
      options: e,
      state: t,
      value: a,
      searchTerm: i,
      emptyMessage: o = "No results found.",
      searchable: s,
      pagination: l,
      className: d,
      optionClassName: c,
      OptionView: u = f,
      optionIndicatorPosition: h = "start",
      onSelect: v,
    }) {
      let { listId: y, listRef: w, activeDescendant: _ } = t,
        A = Array.isArray(a),
        C = {
          state: t,
          optionIndicatorPosition: h,
          optionClassName: c,
          OptionView: u,
          isSelected: (e) => (A ? a.includes(e.value) : e.value === ("" === a ? "" : t.valueAtOpen.current)),
          onSelect: v,
        },
        S = e.reduce((e, t) => e + ("options" in t ? t.options.length : 1), 0),
        M = l && "manual" !== l.mode && (l.hasNextPage || l.isFetching) ? l : void 0
      if (!e.length && !M)
        return (0, n.jsx)("div", {
          id: y,
          ref: w,
          tabIndex: -1,
          role: "listbox",
          "aria-multiselectable": A || void 0,
          children: (0, n.jsx)("div", {
            className: m.A.SearchEmpty,
            "data-text-only": "string" == typeof o ? "" : void 0,
            role: "status",
            children: o,
          }),
        })
      let q = (0, p.wr)(e),
        N = null == l && !q && e.length > 300,
        I = q
          ? e.map((e) => (0, n.jsx)(b, { group: e, rowProps: C, searchTerm: i, pagination: l }, e.label))
          : e.slice(0, null == l ? 300 : void 0).map((e) => (0, n.jsx)(k, { option: e, ...C }, e.value))
      return (0, n.jsxs)("div", {
        id: y,
        className: (0, r.A)(m.A.OptionsList, d),
        ref: w,
        role: "listbox",
        tabIndex: s ? -1 : 0,
        "aria-activedescendant": _,
        "aria-busy": M?.isFetching,
        "aria-multiselectable": A || void 0,
        children: [
          I,
          N && (0, n.jsx)(j, { numHidden: e.length - 300, optionIndicatorPosition: h }),
          M && (0, n.jsx)(x, { pagination: M, optionIndicatorPosition: h }, S),
        ],
      })
    }
    function v(e) {
      let t = e?.previousElementSibling
      for (; t && !t.hasAttribute("data-option-id");) t = t.previousElementSibling
      if (!e || !t) return
      let a = new ResizeObserver(([t]) => {
        let a = t?.borderBoxSize[0]?.blockSize
        null != a && e.style.setProperty("--select-option-height", `${a}px`)
      })
      return (a.observe(t, { box: "border-box" }), () => a.disconnect())
    }
    let x = ({ pagination: e, optionIndicatorPosition: t }) => {
        let a = (0, s.K)(e.onLoadMore),
          r = (0, o.useCallback)(
            (e) => {
              if (null == e) return
              let t = !0,
                n = new IntersectionObserver(
                  (e) => {
                    t && e.some((e) => e.isIntersecting) && ((t = !1), n.disconnect(), a())
                  },
                  { root: e.parentElement },
                )
              return (
                n.observe(e),
                () => {
                  ;((t = !1), n.disconnect())
                }
              )
            },
            [a],
          ),
          l = (0, i.s)(v, e.isFetching ? void 0 : r)
        return (0, n.jsx)("div", {
          "aria-hidden": !0,
          ref: l,
          children: ["48%", "34%", "42%"].map((a, r) =>
            (0, n.jsx)(
              "div",
              {
                className: m.A.PaginationSkeleton,
                children: (0, n.jsxs)("div", {
                  className: m.A.OptionInner,
                  children: [
                    "start" === t && (0, n.jsx)(_, { position: "start" }),
                    (0, n.jsx)(c, {
                      width: a,
                      height: "calc(var(--spacing) * 3)",
                      animate: e.isFetching,
                      style: { animationDelay: `${-(120 * r)}ms` },
                    }),
                  ],
                }),
              },
              a,
            ),
          ),
        })
      },
      y = { limit: 100, label: "Show all" }
    function b({ group: { label: e, options: t, optionsLimit: a = y }, rowProps: r, searchTerm: i, pagination: s }) {
      let l = (0, o.useId)(),
        { optionIndicatorPosition: d, state: c } = r,
        { setHighlightedValue: u } = c,
        [p, f] = (0, o.useState)(!1),
        h = null == s && a.limit < t.length && !i && !p,
        g = null == s && 300 < t.length && !h,
        v = t
      return (
        h ? (v = t.slice(0, a.limit)) : g && (v = t.slice(0, 300)),
        (0, n.jsxs)(n.Fragment, {
          children: [
            (0, n.jsxs)("div", {
              className: m.A.OptionGroupHeading,
              children: [
                "start" === d && (0, n.jsx)(_, { position: d }),
                e,
                "end" === d && (0, n.jsx)(_, { position: d }),
              ],
            }),
            v.map((e) => (0, n.jsx)(k, { option: e, ...r }, e.value)),
            h &&
              (0, n.jsx)(w, {
                value: `group-limit-${l}`,
                label: a.label,
                onPointerUp: () => {
                  ;(f(!0), u(t[a.limit]?.value ?? ""))
                },
                state: c,
                optionIndicatorPosition: d,
              }),
            g && (0, n.jsx)(j, { numHidden: t.length - 300, optionIndicatorPosition: d }),
          ],
        })
      )
    }
    let j = ({ numHidden: e, optionIndicatorPosition: t }) =>
        (0, n.jsxs)("div", {
          className: m.A.OptionHardLimitHeading,
          children: [
            "start" === t && (0, n.jsx)(_, { position: t }),
            `\u{2026}and ${e.toLocaleString()} more options. Use search to refine results further.`,
            "end" === t && (0, n.jsx)(_, { position: t }),
          ],
        }),
      w = ({ value: e, label: t, onPointerUp: a, state: i, optionIndicatorPosition: o }) => {
        let { listId: s, highlightedValue: l, setHighlightedValue: d } = i,
          c = e === l
        return (0, n.jsx)("div", {
          className: (0, r.A)(m.A.Option, m.A.OptionsLimit),
          id: (0, p.zi)(s, e),
          "data-option-id": e,
          "data-highlight": c ? "" : void 0,
          role: "option",
          "aria-selected": !1,
          onPointerUp: a,
          onPointerMove: () => {
            c || d(e)
          },
          onPointerLeave: () => {
            d((t) => (t !== e ? t : ""))
          },
          children: (0, n.jsxs)("div", {
            className: (0, r.A)(m.A.PressableInner, m.A.OptionInner),
            children: [
              "start" === o && (0, n.jsx)(_, { position: o }),
              t,
              "end" === o && (0, n.jsx)(_, { position: o }),
            ],
          }),
        })
      },
      _ = ({ children: e, indicator: t = !1, position: a }) =>
        (0, n.jsx)("div", {
          className: m.A.OptionIndicatorSlot,
          "data-option-indicator-position": a,
          "data-select-option-indicator": t ? "" : void 0,
          children: e,
        }),
      A = ({ isSelected: e, position: t }) =>
        (0, n.jsx)(_, { indicator: !0, position: t, children: e && (0, n.jsx)(l.J, { className: m.A.OptionCheck }) })
    function k({
      option: e,
      state: t,
      optionClassName: a,
      OptionView: i,
      isSelected: o,
      optionIndicatorPosition: s,
      onSelect: l,
    }) {
      let { listId: c, highlightedValue: f, setHighlightedValue: h } = t,
        { value: g, disabled: v, tooltip: x } = e,
        y = o(e),
        b = g === f
      return (0, n.jsx)("div", {
        className: (0, r.A)(m.A.Option, a),
        id: (0, p.zi)(c, g),
        "data-highlight": b ? "" : void 0,
        role: "option",
        "aria-selected": y,
        "data-selected": y ? "" : void 0,
        "data-option-id": g,
        onPointerUp: v ? void 0 : () => l(e, y),
        onPointerMove: v
          ? void 0
          : () => {
              b || h(g)
            },
        onPointerLeave: v
          ? void 0
          : () => {
              h((e) => (e !== g ? e : ""))
            },
        "aria-disabled": v,
        "data-disabled": v ? "" : void 0,
        children: (0, n.jsxs)("div", {
          className: m.A.PressableInner,
          children: [
            (0, n.jsxs)("div", {
              className: m.A.OptionInner,
              children: [
                "start" === s && (0, n.jsx)(A, { isSelected: y, position: s }),
                (0, n.jsx)(i, { ...e }),
                x &&
                  (0, n.jsx)(u.m, {
                    content: x.content,
                    maxWidth: x.maxWidth,
                    side: "right",
                    children: (0, n.jsx)(d, {}),
                  }),
                "end" === s && (0, n.jsx)(A, { isSelected: y, position: s }),
              ],
            }),
            e.description &&
              (0, n.jsxs)("div", {
                className: m.A.OptionInner,
                children: [
                  "start" === s && (0, n.jsx)(_, { position: s }),
                  e.description,
                  "end" === s && (0, n.jsx)(_, { position: s }),
                ],
              }),
          ],
        }),
      })
    }
  },
  b3h3(e, t, a) {
    let n = (e) => "options" in e,
      r = (e) => !!e[0] && n(e[0]),
      i = (e, t) => {
        let a
        for (let r of e)
          if (n(r)) {
            let e = r.options.find((e) => e.value === t)
            if (e) {
              a = e
              break
            }
          } else if (r.value === t) {
            a = r
            break
          }
        return a
      }
    a.d(
      t,
      {},
      {
        Cd: (e) => {
          let t
          if (e.length) {
            for (let a of e)
              if (n(a)) {
                let e = a.options.find((e) => !e.disabled)
                if (e) {
                  t = e
                  break
                }
              } else if (!a.disabled) {
                t = a
                break
              }
            return t
          }
        },
        Lf: function (e, t) {
          return t ?? (r(e) ? e.reduce((e, t) => e + t.options.length, 0) : e.length) > 15
        },
        Np: function (e) {
          return e.length > 1 ? `${e.length} selected` : e[0]?.label
        },
        V$: (e, t) => e.label.toLowerCase().includes(t),
        eU: i,
        er: (e) => /^[a-zA-Z0-9]$/.test(e),
        ez: () => {
          let e,
            t = ""
          return (a) => {
            let n = a.toLowerCase()
            return (
              (t += n),
              e && clearTimeout(e),
              (e = setTimeout(() => {
                t = ""
              }, 500)),
              n.repeat(t.length) === t ? n : t
            )
          }
        },
        f2: (e, t, a) => {
          let n = t.trim().toLocaleLowerCase()
          if (!n) return e
          let i = (e) => a(e, n)
          return r(e)
            ? e.reduce((e, t) => {
                let a = t.options.filter(i)
                return (a.length && e.push({ ...t, options: a }), e)
              }, [])
            : e.reduce((e, t) => (i(t) && e.push(t), e), [])
        },
        op: function (e) {
          let { options: t, multiple: a, value: r } = e
          if (!a) {
            let e = i(t, r)
            return e ? [e] : []
          }
          if (e.selectedOptions) return e.selectedOptions
          let o = [],
            s = new Set(r)
          for (let e of t)
            if (n(e)) {
              let t = e.options.filter((e) => s.has(e.value))
              o = o.concat(t)
            } else s.has(e.value) && o.push(e)
          return o
        },
        rO: function (e, t, a) {
          return t.value ? (a ? e.filter((e) => e.value !== t.value) : e.concat(t)) : []
        },
        tE: (e, t, a) => {
          let r, i
          if (!e.length) return
          let o = !a,
            s = ({ disabled: e, label: n, value: r }) =>
              r === a ? ((o = !0), !1) : !e && n.toLowerCase().startsWith(t)
          for (let t of e)
            if (n(t)) {
              for (let e of t.options)
                if (s(e))
                  if (o) {
                    i = e
                    break
                  } else r = r || e
            } else if (s(t))
              if (o) {
                i = t
                break
              } else r = r || t
          return i || r
        },
        vO: n,
        wr: r,
        zi: (e, t) => `${e}-option-${encodeURIComponent(t)}`,
      },
    )
  },
  vGXl(e, t, a) {
    var n = a("AApV"),
      r = a("zZLM"),
      i = a("b3h3")
    let o = (e, t) => t.querySelector(`[data-option-id="${e}"]`),
      s = (e) => e.matches("[data-option-id]:not([data-disabled])")
    a.d(
      t,
      {},
      {
        W: function ({ options: e, searchable: t, searchValue: a, searchPredicate: r = i.V$, onSearchChange: o }) {
          let [s, l] = (0, n.useState)(""),
            d = t ? (a ?? s) : "",
            c = (0, n.useRef)(r)
          c.current = r
          let u = (0, n.useMemo)(() => (0, i.f2)(e, d, c.current), [e, d])
          return {
            searchTerm: d,
            filteredOptions: u,
            changeSearchTerm: (e) => {
              ;(l(e), o?.(e))
            },
            clearSearchTerm: () => {
              ;(l(""), d && o?.(""))
            },
          }
        },
        m: function ({ options: e, filteredOptions: t, open: a, selectedValue: l, searchTerm: d, pagination: c }) {
          let u = (0, n.useRef)(null),
            p = (0, n.useRef)(null),
            m = `select-list-${(0, n.useId)()}`,
            f = (0, n.useRef)(l),
            h = (0, n.useMemo)(i.ez, []),
            g = (0, i.Cd)(t),
            [v, x] = (0, n.useState)(() => (0, i.eU)(t, l)?.value ?? g?.value ?? ""),
            y = (0, n.useRef)(d),
            b = (0, n.useRef)(null),
            j = c?.mode === "manual" && c.isFetching,
            w = () => {
              ;(p.current ?? u.current)?.focus({ preventScroll: !0 })
            }
          ;((0, n.useLayoutEffect)(() => {
            if (!a) return
            f.current = l
            let e = (0, i.eU)(t, l)?.value ?? g?.value ?? ""
            x(e)
            let n = (0, r.yQ)(() => {
              let t = u.current
              if (!t) return
              let a = o(e, t)
              if (a) {
                let e = t.clientHeight,
                  n = a.offsetTop,
                  r = a.offsetHeight,
                  i = t.scrollHeight - e
                t.scrollTop = Math.max(0, Math.min(n - e / 2 + r / 2, i))
              }
            })
            return (w(), n)
          }, [a]),
            (0, n.useLayoutEffect)(() => {
              a || (b.current = null)
            }, [a]),
            (0, n.useLayoutEffect)(() => {
              let e = null != c && y.current === d
              if (((y.current = d), !a || !u.current)) {
                b.current = null
                return
              }
              if (c?.mode === "manual") {
                let e = t.flatMap((e) => ("options" in e ? e.options : [e]))
                if (c.isFetching && !b.current)
                  b.current = { values: new Set(e.map((e) => e.value)), searchTerm: d, highlightedValue: v }
                else if (!c.isFetching && b.current) {
                  let t = b.current
                  b.current = null
                  let a = document.activeElement,
                    n = a === p.current || a === u.current,
                    r =
                      t.searchTerm === d && t.highlightedValue === v
                        ? e.find((e) => !e.disabled && !t.values.has(e.value))
                        : void 0
                  if (n && r) {
                    x(r.value)
                    let e = o(r.value, u.current)
                    if (e) {
                      let t = e.getBoundingClientRect(),
                        a = u.current.getBoundingClientRect()
                      t.top < a.top
                        ? (u.current.scrollTop -= a.top - t.top)
                        : t.bottom > a.bottom && (u.current.scrollTop += t.bottom - a.bottom)
                    }
                  }
                  if ((n && t.searchTerm === d && (p.current ?? u.current)?.focus({ preventScroll: !0 }), n && r))
                    return
                }
              } else b.current = null
              let n = (0, i.eU)(t, v)
              ;(e && n && !n.disabled) || (e || (u.current.scrollTop = 0), x((0, i.Cd)(t)?.value ?? ""))
            }, [t, d, null != c, j]))
          let _ = v ? (0, i.zi)(m, v) : void 0
          return {
            listId: m,
            listRef: u,
            valueAtOpen: f,
            highlightedValue: v,
            setHighlightedValue: x,
            activeDescendant: _,
            focus: w,
            handleKeyDown: (t) => {
              if (t.nativeEvent.isComposing) return
              let a = t.key,
                n = v || g?.value || l,
                r = document.activeElement === p.current,
                d = u.current
              if (!d) return
              let c = () => {
                  let e = new PointerEvent("pointerup", { bubbles: !0, cancelable: !0, pointerType: "mouse" }),
                    t = o(v, d)
                  t?.dispatchEvent(e)
                },
                m = (e, t) => {
                  ;(x(e), t.scrollIntoView({ block: "nearest" }))
                },
                f = () => {
                  if (l) {
                    let e = o(l, d)
                    if (e) return void m(l, e)
                  }
                  if (g) {
                    let e = o(g.value, d)
                    e && m(g.value, e)
                  }
                }
              switch (a) {
                case "ArrowDown": {
                  if ((t.preventDefault(), !v || !o(v, d))) return void f()
                  let e = ((e, t) => {
                      let a = o(e, t),
                        n = a?.nextElementSibling,
                        r = 0
                      for (; n && r < 40;) {
                        if (s(n)) return n
                        ;((n = n.nextElementSibling), (r += 1))
                      }
                    })(v, d),
                    a = e?.getAttribute("data-option-id")
                  e && a && m(a, e)
                  return
                }
                case "ArrowUp": {
                  if ((t.preventDefault(), !v || !o(v, d))) return void f()
                  let e = ((e, t) => {
                      let a = o(e, t),
                        n = a?.previousElementSibling,
                        r = 0
                      for (; n && r < 40;) {
                        if (s(n)) return n
                        ;((n = n.previousElementSibling), (r += 1))
                      }
                    })(n, d),
                    a = e?.getAttribute("data-option-id")
                  e && a && m(a, e)
                  return
                }
                case "Enter":
                  ;(t.preventDefault(), c())
                  return
                case " ":
                  if (r) return
                  ;(t.preventDefault(), c())
                  return
              }
              if ((0, i.er)(a)) {
                if (r) return
                let n = h(a)
                t.stopPropagation()
                let s = (0, i.tE)(e, n, v)
                if (s) {
                  let e = o(s.value, d)
                  e && (x(s.value), e.scrollIntoView({ block: "nearest" }))
                }
              }
            },
            searchInputProps: {
              ref: p,
              role: "combobox",
              autoComplete: "off",
              autoCorrect: "off",
              spellCheck: !1,
              "aria-autocomplete": "list",
              "aria-controls": a ? m : void 0,
              "aria-expanded": a,
              "aria-activedescendant": a ? _ : void 0,
            },
          }
        },
      },
    )
  },
  lNf7(e, t, a) {
    var n = a("AApV")
    a.d(
      t,
      {},
      {
        K: function (e) {
          let t = (0, n.useRef)(e)
          return ((t.current = e), (0, n.useCallback)((...e) => t.current(...e), []))
        },
      },
    )
  },
  StdV(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      i = a("on57")
    let o = "flex flex-col gap-[var(--detail-page-section-gap)]"
    a.d(
      t,
      {},
      {
        P: function (e) {
          let t,
            a,
            s = (0, r.c)(3),
            { children: l } = e
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.A)(
                  o,
                  "@container mx-auto w-full max-w-[var(--thread-content-max-width)] [--detail-page-inline-inset:var(--padding-row-x)] [--detail-page-section-gap:calc(var(--spacing)*6)]",
                )),
                (s[0] = t))
              : (t = s[0]),
            s[1] !== l ? ((a = (0, n.jsx)("div", { className: t, children: l })), (s[1] = l), (s[2] = a)) : (a = s[2]),
            a
          )
        },
        m: o,
      },
    )
  },
  okCa(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      i = a("on57"),
      o = a("AApV"),
      s = a("VsZQ"),
      l = a("wUG1"),
      d = a("BrXf"),
      c = a("bVeK"),
      u = a("UxN3")
    a.d(
      t,
      {},
      {
        s: function (e) {
          let t,
            a,
            p,
            m,
            f,
            h,
            g,
            v,
            x,
            y = (0, r.c)(74),
            {
              id: b,
              inputRef: j,
              className: w,
              "aria-activedescendant": _,
              "aria-autocomplete": A,
              "aria-controls": k,
              "aria-expanded": C,
              autoFocus: S,
              clearLabel: M,
              disabled: q,
              inputKey: N,
              inputRole: I,
              isClearable: P,
              label: O,
              maxLength: R,
              onFocus: D,
              onInput: E,
              onKeyDown: T,
              onSearchQueryChange: L,
              placeholder: z,
              readOnly: F,
              searchQuery: U,
              toolbarIconTone: K,
              statusIndicator: H,
              trailingControl: V,
              variant: $,
            } = e,
            B = void 0 === P || P,
            G = void 0 === K ? "secondary" : K,
            W = void 0 === $ ? "default" : $,
            J = (0, s.A)(),
            Z = (0, o.useRef)(null),
            Y = j ?? Z,
            X = "plugin-search" === W,
            Q =
              "settings-dialog" === W ||
              "catalog-compact" === W ||
              "toolbar" === W ||
              "toolbar-action" === W ||
              "toolbar-compact" === W,
            ee = X && "rounded-full border border-primary-outline",
            et = X && "h-8 bg-transparent text-sm leading-5 browser:h-9",
            ea =
              ("default" === W || "settings" === W) &&
              "h-page-search gap-2 border border-primary-outline bg-page-search px-2.5",
            en = "default" === W && "rounded-full",
            er = "settings" === W && "rounded-button-toolbar",
            ei = Q && "gap-2 border border-primary-outline bg-transparent text-sm leading-5",
            eo = Q && "catalog-compact" !== W && "rounded-full px-3",
            es = "catalog-compact" === W && "h-9 rounded-xl px-2",
            el = "toolbar" === W && "h-9",
            ed = "settings-dialog" === W && "h-10",
            ec = "toolbar-action" === W && "h-token-button-composer",
            eu = "toolbar-compact" === W && "h-8 browser:h-9",
            ep =
              "sidebar" === W &&
              "sidebar-item h-[var(--height-token-row)] bg-background-secondary-soft-alpha pe-[var(--padding-row-cell-x,var(--padding-row-x))]",
            em = "sidebar-header" === W && "h-9 shrink-0 gap-2 rounded-full bg-background-secondary-soft-alpha px-3",
            ef = "catalog" === W && "h-14 gap-3 rounded-xl border border-primary-outline bg-surface px-5",
            eh =
              "catalog-filter" === W && "h-12 gap-3 rounded-xl border border-primary-outline bg-surface-secondary px-4",
            eg =
              "discovery" === W &&
              "h-12.5 gap-2 rounded-full border border-primary-outline bg-surface-card px-3 text-sm leading-5"
          y[0] !== w ||
          y[1] !== eo ||
          y[2] !== es ||
          y[3] !== el ||
          y[4] !== ed ||
          y[5] !== ec ||
          y[6] !== eu ||
          y[7] !== ep ||
          y[8] !== em ||
          y[9] !== ef ||
          y[10] !== eh ||
          y[11] !== eg ||
          y[12] !== ee ||
          y[13] !== et ||
          y[14] !== ea ||
          y[15] !== en ||
          y[16] !== er ||
          y[17] !== ei
            ? ((t = (0, i.A)(
                "no-drag flex items-center py-0 text-base leading-[18px]",
                ee,
                et,
                ea,
                en,
                er,
                ei,
                eo,
                es,
                el,
                ed,
                ec,
                eu,
                ep,
                em,
                ef,
                eh,
                eg,
                w,
              )),
              (y[0] = w),
              (y[1] = eo),
              (y[2] = es),
              (y[3] = el),
              (y[4] = ed),
              (y[5] = ec),
              (y[6] = eu),
              (y[7] = ep),
              (y[8] = em),
              (y[9] = ef),
              (y[10] = eh),
              (y[11] = eg),
              (y[12] = ee),
              (y[13] = et),
              (y[14] = ea),
              (y[15] = en),
              (y[16] = er),
              (y[17] = ei),
              (y[18] = t))
            : (t = y[18])
          let ev = "sidebar-header" === W || void 0
          ;(y[19] !== X || y[20] !== Q || y[21] !== G || y[22] !== W
            ? ((a =
                "sidebar" === W
                  ? (0, n.jsx)(d.B, { icon: (0, n.jsx)(l.A, { className: "icon-sm text-secondary" }) })
                  : (0, n.jsxs)("span", {
                      className: (0, i.A)("flex shrink-0 items-center justify-center", X && "aspect-square h-full"),
                      children: [
                        Q &&
                          (0, n.jsx)(u.b5, {
                            icon: { 16: c.QmT, 20: c.zcw },
                            className: "tertiary" === G ? "text-tertiary" : "text-secondary",
                          }),
                        "discovery" === W && (0, n.jsx)(c.zcw, {}),
                        !Q &&
                          "discovery" !== W &&
                          ("sidebar-header" === W || X
                            ? (0, n.jsx)(c.QmT, { className: "text-secondary" })
                            : (0, n.jsx)(l.A, { className: "icon-sm text-secondary" })),
                      ],
                    })),
              (y[19] = X),
              (y[20] = Q),
              (y[21] = G),
              (y[22] = W),
              (y[23] = a))
            : (a = y[23]),
            y[24] !== b || y[25] !== O
              ? ((p = (0, n.jsx)("label", { className: "sr-only", htmlFor: b, children: O })),
                (y[24] = b),
                (y[25] = O),
                (y[26] = p))
              : (p = y[26]))
          let ex = "discovery" === W ? "placeholder:text-default" : "placeholder:text-tertiary",
            ey = Q || X || "discovery" === W ? "text-sm leading-5" : "text-base leading-[18px]",
            eb = "discovery" === W && "tracking-[-0.15px] max-md:text-base"
          return (
            y[27] !== ex || y[28] !== ey || y[29] !== eb
              ? ((m = (0, i.A)(
                  "min-w-0 flex-1 bg-transparent text-default outline-none select-text [&::placeholder]:select-none",
                  ex,
                  ey,
                  eb,
                )),
                (y[27] = ex),
                (y[28] = ey),
                (y[29] = eb),
                (y[30] = m))
              : (m = y[30]),
            y[31] !== L
              ? ((f = (e) => {
                  L(e.target.value)
                }),
                (y[31] = L),
                (y[32] = f))
              : (f = y[32]),
            y[33] !== _ ||
            y[34] !== A ||
            y[35] !== k ||
            y[36] !== C ||
            y[37] !== S ||
            y[38] !== q ||
            y[39] !== b ||
            y[40] !== N ||
            y[41] !== I ||
            y[42] !== R ||
            y[43] !== D ||
            y[44] !== E ||
            y[45] !== T ||
            y[46] !== z ||
            y[47] !== F ||
            y[48] !== Y ||
            y[49] !== U ||
            y[50] !== m ||
            y[51] !== f
              ? ((h = (0, n.jsx)(
                  "input",
                  {
                    "aria-activedescendant": _,
                    "aria-autocomplete": A,
                    "aria-controls": k,
                    "aria-expanded": C,
                    autoFocus: S,
                    id: b,
                    ref: Y,
                    className: m,
                    autoComplete: "off",
                    disabled: q,
                    maxLength: R,
                    readOnly: F,
                    role: I,
                    type: "text",
                    value: U,
                    onChange: f,
                    onFocus: D,
                    onInput: E,
                    onKeyDown: T,
                    placeholder: z,
                  },
                  N,
                )),
                (y[33] = _),
                (y[34] = A),
                (y[35] = k),
                (y[36] = C),
                (y[37] = S),
                (y[38] = q),
                (y[39] = b),
                (y[40] = N),
                (y[41] = I),
                (y[42] = R),
                (y[43] = D),
                (y[44] = E),
                (y[45] = T),
                (y[46] = z),
                (y[47] = F),
                (y[48] = Y),
                (y[49] = U),
                (y[50] = m),
                (y[51] = f),
                (y[52] = h))
              : (h = y[52]),
            y[53] !== M ||
            y[54] !== q ||
            y[55] !== J ||
            y[56] !== B ||
            y[57] !== X ||
            y[58] !== L ||
            y[59] !== Y ||
            y[60] !== U ||
            y[61] !== W
              ? ((g =
                  B && U.length > 0
                    ? (0, n.jsx)("button", {
                        disabled: q,
                        "aria-label":
                          M ?? J.formatMessage({ id: "skills.pageSearchInput.clear", defaultMessage: "Clear search" }),
                        className: (0, i.A)(
                          "flex shrink-0 cursor-interaction items-center justify-center text-secondary hover:text-default",
                          "sidebar" === W && "size-6",
                          X && "aspect-square h-full rounded-full",
                        ),
                        type: "button",
                        onClick: () => {
                          ;(Y.current?.focus(), L(""))
                        },
                        children: (0, n.jsx)(c.YwO, {}),
                      })
                    : null),
                (y[53] = M),
                (y[54] = q),
                (y[55] = J),
                (y[56] = B),
                (y[57] = X),
                (y[58] = L),
                (y[59] = Y),
                (y[60] = U),
                (y[61] = W),
                (y[62] = g))
              : (g = y[62]),
            y[63] !== V
              ? ((v = null == V ? null : (0, n.jsx)("div", { className: "flex shrink-0 items-center", children: V })),
                (y[63] = V),
                (y[64] = v))
              : (v = y[64]),
            y[65] !== H ||
            y[66] !== t ||
            y[67] !== ev ||
            y[68] !== a ||
            y[69] !== p ||
            y[70] !== h ||
            y[71] !== g ||
            y[72] !== v
              ? ((x = (0, n.jsxs)("div", {
                  className: t,
                  "data-sidebar-header-search": ev,
                  children: [a, p, h, H, g, v],
                })),
                (y[65] = H),
                (y[66] = t),
                (y[67] = ev),
                (y[68] = a),
                (y[69] = p),
                (y[70] = h),
                (y[71] = g),
                (y[72] = v),
                (y[73] = x))
              : (x = y[73]),
            x
          )
        },
      },
    )
  },
  gCxO(e, t, a) {
    var n = a("GG1M"),
      r = a("SZCv"),
      i = a.n(r),
      o = a("Kwur"),
      s = a("v2mk"),
      l = a("aX4B"),
      d = a("H3ts")
    function c(e) {
      return 1 === e.status && !e.is_scim_managed && !!e.email_address
    }
    function u(e) {
      return "all" !== e && !Array.isArray(e)
    }
    function p(e, t, a, n, r = 25) {
      return o.Request.safeGet("/accounts/{account_id}/invites", {
        ...(0, d.M)(e),
        cache: "no-store",
        signal: n,
        parameters: {
          path: { account_id: e.accountId },
          query: {
            include_pending: !1,
            include_requests: !0,
            request_type: "join",
            limit: r,
            offset: t,
            ...("object" == typeof a ? a : { query: a }),
          },
        },
      })
    }
    class m extends Error {}
    class f extends Error {
      step
      constructor(e, t) {
        ;(super("Workspace join approval preparation failed", { cause: t }), (this.step = e))
      }
    }
    async function h(e, t) {
      try {
        return await t()
      } catch (t) {
        if (t instanceof m) throw t
        throw new f(e, t)
      }
    }
    async function g(e, t) {
      if (!t.email_address || t.is_scim_managed || 1 !== t.status) throw new m("request_changed")
      let a = (await p(e, 0, t.email_address)).items.find(
        (e) =>
          e.id === t.id &&
          1 === e.status &&
          !e.is_scim_managed &&
          e.email_address === t.email_address &&
          e.created_time === t.created_time,
      )
      if (!a) throw new m("request_changed")
      return a
    }
    async function v(e, t) {
      if (!C(await g(e, t), t)) throw new m("request_changed")
    }
    function x(e, t, a = !1) {
      return o.Request.safePatch("/accounts/{account_id}/invites/{invite_id}", {
        ...(0, d.M)(e),
        parameters: { path: { account_id: e.accountId, invite_id: t.id } },
        requestBody: {
          accept_request: !0,
          ...(a &&
            (function (e) {
              let t = e.seat_type ?? "default"
              if ("standard-user" !== e.role || !(0, s.E)(t, "default", "prolite", "usage_based"))
                throw new m("request_changed")
              return { role: "standard-user", seat_type: t }
            })(t)),
        },
      })
    }
    async function y(e) {
      let t = new Map(),
        a = 0
      for (;;) {
        let n = await p(e, a)
        for (let e of n.items) 1 === e.status && t.set(e.id, e)
        if (((a += n.items.length), !n.items.length || a >= n.total)) return [...t.values()]
      }
    }
    async function b(e, t, a) {
      let r = t.some((e) => {
        let t = e.seat_type ?? "default"
        return (0, s.E)(t, "default", "prolite") && null == (0, n.hz)(a, t)
      })
        ? await h("read_seat_counts", () =>
            o.Request.safeGet("/accounts/{account_id}/users/seat_type_counts", {
              ...(0, d.M)(e),
              parameters: { path: { account_id: e.accountId } },
            }),
          )
        : void 0
      return h("plan_seats", () =>
        (function (e, t, a) {
          let r = { default: 0, prolite: 0 }
          for (let t of e) {
            let e = t.seat_type ?? "default"
            if ("usage_based" !== e) {
              if ("default" !== e && "prolite" !== e) throw Error("unsupported_seat")
              r[e] += 1
            }
          }
          let i = { seat_capacity: t.seat_capacity ?? [] },
            o = (e) => {
              let a = "default" !== e || (0, n.k5)(i, "prolite") ? 0 : (t.seats_entitled ?? 0 / 0)
              return (0, n.k5)(i, e, a)
            },
            s = (e) => {
              if (!r[e]) return 0
              let t = (0, n.hz)(i, e) ?? (a && Math.max(0, o(e) - (a[e] ?? 0)))
              if (null == t || !Number.isSafeInteger(t) || t < 0) throw Error("unknown_capacity")
              return Math.max(0, r[e] - t)
            },
            l = { standard: s("default"), premium: s("prolite") }
          if (l.standard + l.premium === 0) return null
          let d = (e) => {
              let t = (0, n.uO)(i, e, o(e))
              if (!Number.isSafeInteger(t) || t < 0) throw Error("unknown_capacity")
              return t
            },
            c = (0, n.Jt)({
              subscription: i,
              initialRenewalSeatCounts: { standard: d("default"), premium: d("prolite") },
              capacityShortfallSeatCounts: l,
            })
          return {
            shortfall: l,
            quantities: [
              { seat_type: "default", quantity: c.standard },
              { seat_type: "prolite", quantity: c.premium },
            ],
          }
        })(t, a, r?.seat_type_counts),
      )
    }
    function j() {
      return { flow_id: crypto.randomUUID(), mutation_attempt_id: crypto.randomUUID() }
    }
    function w(e) {
      return ["workspace", e.accountId, "join-approval-quote", e.userId]
    }
    function _(e, t, a, n, r, i) {
      return e.fetchQuery({
        queryKey: [
          ...w(t),
          a.active_until,
          a.billing_currency,
          a.is_processor_stripe,
          a.is_delinquent,
          a.will_renew,
          n,
        ],
        queryFn: async () => ({ quote: await (0, l.bD)(t, a, n, r, i), attempt: r }),
        staleTime: 15e3,
        gcTime: 15e3,
        retry: !1,
      })
    }
    function A(e) {
      return e.some((e) => "usage_based" !== e.seat_type)
    }
    function k(e) {
      return (0, l.Ly)(e, "workspace-join-seat", (e) => "boolean" == typeof e.bulk && Array.isArray(e.requests))
    }
    function C(e, t) {
      return (
        e.id === t.id &&
        e.created_time === t.created_time &&
        e.role === t.role &&
        (e.seat_type ?? "default") === (t.seat_type ?? "default")
      )
    }
    a.d(
      t,
      {},
      {
        $l: async function (e, t, a, n) {
          let r = [
              ["workspace", t.accountId, "join-approval", t.userId],
              ["workspace", t.accountId, "invites", "requests", "join"],
            ],
            i = new Set(a.map(({ id: e }) => e)),
            o = () => Promise.all(r.map((t) => e.invalidateQueries({ queryKey: t })))
          for (let t of (await o(), [500, 2e3, 8e3])) {
            if (
              !r.some((t) =>
                e
                  .getQueriesData({ queryKey: t, type: "active" })
                  .some(([, e]) => e?.items.some(({ id: e }) => i.has(e))),
              ) ||
              !n() ||
              (await new Promise((e) => window.setTimeout(e, t)), !n())
            )
              return
            await o()
          }
        },
        C: function (e) {
          return {
            bulk: !u(e.target),
            requests: e.requests.map(({ id: e, created_time: t, seat_type: a, role: n }) => ({
              id: e,
              created_time: t,
              seat_type: a,
              role: n,
            })),
          }
        },
        F8: async function (e, t, a, n) {
          if ((await v(e, t), !n())) throw new m("request_changed")
          if (
            !(
              await o.Request.safePatch("/accounts/{account_id}/invites/{invite_id}", {
                ...(0, d.M)(e),
                parameters: { path: { account_id: e.accountId, invite_id: t.id } },
                requestBody: a,
              })
            ).success
          )
            throw Error("Could not update pending join request")
          let r = { ...t, ...a }
          for (let a of [0, 500, 1500, 3e3, 5e3, 1e4]) {
            if ((a > 0 && (await new Promise((e) => window.setTimeout(e, a))), !n())) break
            let i = await g(e, t).catch((e) => {
              if (e instanceof m) throw e
              return null
            })
            if (i && C(i, r)) return !0
            if (i && !C(i, t)) throw new m("request_changed")
          }
          return !1
        },
        II: async function (e, t, a, n) {
          try {
            let r
            if (k(t).read()) return
            if ("all" === a) {
              let e = await p(t, 0)
              if (e.items.length !== e.total) return
              r = e.items
            } else r = Array.isArray(a) ? a : [a]
            if (!A(r) || !r.every(c)) return
            let i = await (0, l.XZ)(t)
            if (!i) return
            let o = await b(t, r, i)
            o && (await _(e, t, i, o.quantities, j(), n))
          } catch {}
        },
        JN: async function (e, t, a) {
          if ((await h("read_pending_requests", () => v(e, t)), !a() || !t.email_address))
            throw new m("request_changed")
          await o.Request.safeDelete("/accounts/{account_id}/invites", {
            ...(0, d.M)(e),
            parameters: { path: { account_id: e.accountId } },
            requestBody: { email_address: t.email_address },
          })
        },
        SR: x,
        Sb: m,
        V7: c,
        Vz: ["standard-user", "analytics-viewer", "account-admin", "account-owner"],
        ZD: f,
        dJ: async function ({
          owner: e,
          target: t,
          attempt: a,
          metrics: n,
          client: r,
          confirmed: o,
          grantAvailable: s,
        }) {
          o && r.removeQueries({ queryKey: w(e) })
          let d = o?.requests ?? t,
            p = h("read_pending_requests", () =>
              (async function (e, t) {
                if (u(t)) return (await v(e, t), [t])
                let a = await y(e)
                if ("all" === t) return a
                let n = new Map(t.map((e) => [e.id, e]))
                return a.filter((e) => {
                  let t = n.get(e.id)
                  if (!t) return !1
                  if (!C(e, t) || e.email_address !== t.email_address) throw new m("request_changed")
                  return !0
                })
              })(e, d),
            ),
            g = (t) => (A(t) ? h("read_subscription", () => (0, l.XZ)(e)) : null),
            [x, k] = await Promise.all([p, "all" === d ? p.then(g) : g(u(d) ? [d] : d)])
          if (o && x.length !== o.requests.length) throw new m("request_changed")
          if (!x.every(c)) throw new f("validate_requests", Error("manual_approval_unavailable"))
          if (!A(x)) return { action: "approve", requests: x }
          if (!k) throw new f("read_subscription", Error("unknown_capacity"))
          let S = { currency: k.billing_currency ?? void 0, renewsOn: k.active_until },
            M = await b(e, x, k)
          if (!M) return { action: "approve", requests: x, ...S }
          if (o)
            switch (
              (function (e, t) {
                let { standard: a, premium: n } = e.shortfall
                return a > t.shortfall.standard || n > t.shortfall.premium
                  ? "changed"
                  : a < t.shortfall.standard || n < t.shortfall.premium
                    ? "smaller"
                    : i()(e.quantities, t.quantities)
                      ? "same"
                      : "changed"
              })(M, o)
            ) {
              case "same":
                return { action: "purchase", requests: x, review: o, ...S }
              case "changed":
                throw new m("capacity_changed")
            }
          let q = x,
            N = t
          if (!o && "all" === t) {
            let e = { ...M.shortfall },
              t = new Set()
            for (let a of x.toReversed()) {
              if ("usage_based" === a.seat_type) continue
              let n = "prolite" === a.seat_type ? "premium" : "standard"
              e[n] > 0 && (t.add(a.id), e[n]--)
            }
            let a = x.filter((e) => !t.has(e.id))
            a.length && (await h("approve_existing_seats", () => s(a)), (N = q = x.filter((e) => t.has(e.id))))
          }
          let I = await h("preview_checkout", () => _(r, e, k, M.quantities, o ? j() : a, n))
          return { action: "show_checkout", requests: q, review: { target: N, requests: q, ...M, ...I }, ...S }
        },
        dh: C,
        h7: p,
        hQ: async function (e) {
          await o.Request.safePost("/accounts/{account_id}/invites/accept_all_requests", {
            ...(0, d.M)(e),
            parameters: { path: { account_id: e.accountId }, query: { request_type: "join" } },
          })
        },
        k4: j,
        om: function (e, t, a = t.length) {
          if (!Array.isArray(e) || !e.length || t.length !== e.length || a !== t.length) return !1
          let n = new Set(e.map(({ id: e }) => e))
          return n.size === t.length && t.every((e) => n.delete(e))
        },
        pV: async function (e, t, a, n = !1) {
          for (let r of t) {
            if (!a()) throw Error("workspace_changed")
            await x(e, r, n)
          }
        },
        qM: k,
        readAllRequests: y,
        ss: v,
        uH: u,
      },
    )
  },
  Oo1z(e, t, a) {
    a.d(t, { JoinRequestsDialog: () => en })
    var n = a("alUj"),
      r = a("niyd"),
      i = a("GG1M"),
      o = a("XyTt"),
      s = a("iRMi"),
      l = a("V6y6"),
      d = a("Qj3r"),
      c = a("fo2r"),
      u = a("AApV"),
      p = a("H5Qk"),
      m = a("VsZQ"),
      f = a("Uokk"),
      h = a("rLEB"),
      g = a("PFjh"),
      v = a("fVOX"),
      x = a("CLax"),
      y = a("SPnB"),
      b = a("w5lF"),
      j = a("mFDr"),
      w = a("ygO2"),
      _ = a("StdV"),
      A = a("fUne"),
      k = a("mUDD"),
      C = a("okCa"),
      S = a("SGsN"),
      M = a("yGJW"),
      q = a("OWtl"),
      N = a("v2mk"),
      I = a("GEsy"),
      P = a("eShZ"),
      O = a("XuTD"),
      R = a("aX4B"),
      D = a("gCxO"),
      E = a("zdJD"),
      T = a("gviT"),
      L = a("B2b6"),
      z = a("elzr")
    let F = (0, p.YK)({
      title: { id: "workspaceOwnerHome.join.billing.title", defaultMessage: "Turn on automatic approval?" },
      subtitle: {
        id: "workspaceOwnerHome.join.billing.subtitle",
        defaultMessage:
          "All current pending join requests and all future join requests will be automatically approved. You will be billed for new seats.",
      },
      select: { id: "workspaceOwnerHome.join.billing.select", defaultMessage: "Seat type for {email}" },
      standard: { id: "workspaceOwnerHome.join.billing.standard", defaultMessage: "Standard seat" },
      premium: { id: "workspaceOwnerHome.join.billing.premium", defaultMessage: "Premium seat" },
      usage: { id: "workspaceOwnerHome.join.billing.usage", defaultMessage: "Usage-based seat" },
      increase: {
        id: "workspaceOwnerHome.join.billing.increase",
        defaultMessage: "{period, select, year {Annual increase} other {Monthly increase}}",
      },
      rate: {
        id: "workspaceOwnerHome.join.billing.rate",
        defaultMessage: "{period, select, year {+{amount}/yr} other {+{amount}/mo}}",
      },
      seatCount: {
        id: "workspaceOwnerHome.join.billing.seatCount",
        defaultMessage:
          "{tier, select, premium {{count, plural, one {# Premium seat} other {# Premium seats}}} other {{count, plural, one {# Standard seat} other {# Standard seats}}}}",
      },
      effective: { id: "workspaceOwnerHome.join.billing.effective", defaultMessage: "From {date}, before tax" },
      beforeTax: { id: "workspaceOwnerHome.join.billing.beforeTax", defaultMessage: "Before tax" },
      existing: { id: "workspaceOwnerHome.join.billing.existing", defaultMessage: "No additional seats needed" },
      today: { id: "workspaceOwnerHome.join.billing.today", defaultMessage: "Due today" },
      proration: {
        id: "workspaceOwnerHome.join.billing.proration",
        defaultMessage: "Prorated for this billing period",
      },
      proratedDays: {
        id: "workspaceOwnerHome.join.billing.proratedDays",
        defaultMessage: "{days, plural, one {Prorated for # day} other {Prorated for # days}}",
      },
      reset: { id: "workspaceOwnerHome.join.billing.reset", defaultMessage: "A new billing period starts today" },
      cancel: { id: "workspaceOwnerHome.join.billing.cancel", defaultMessage: "Cancel" },
      approve: { id: "workspaceOwnerHome.join.billing.approve", defaultMessage: "Approve requests" },
      pay: { id: "workspaceOwnerHome.join.billing.pay", defaultMessage: "Approve and pay {amount}" },
    })
    function U(e) {
      let t,
        a,
        o,
        s,
        l,
        d,
        c,
        u,
        p,
        f,
        h,
        g,
        v,
        x,
        y,
        b,
        j,
        _,
        C,
        S,
        M,
        q,
        N,
        I,
        P,
        O,
        R,
        D,
        E,
        U,
        K,
        H,
        V = (0, r.c)(174),
        $ = (0, m.A)(),
        B = $.formatMessage,
        { review: G, requests: W } = e,
        J = G?.quote,
        Z = J?.currency ?? e.currency ?? "USD",
        Y = 10 ** (0, L.OG)(Z)
      V[0] !== Z || V[1] !== $.locale || V[2] !== Y
        ? ((t = (e) =>
            (0, T.ej)({
              amountMinorUnits: e,
              currency: Z,
              locale: $.locale,
              ...(e % Y == 0 ? { maximumFractionDigits: 0 } : {}),
            })),
          (V[0] = Z),
          (V[1] = $.locale),
          (V[2] = Y),
          (V[3] = t))
        : (t = V[3])
      let X = t
      if (V[4] !== $ || V[5] !== X || V[6] !== e || V[7] !== J || V[8] !== W || V[9] !== G || V[10] !== B) {
        let t,
          r,
          m,
          E,
          T,
          L,
          U,
          K,
          H,
          Z,
          Y,
          Q,
          ee,
          et = J ? (0, i.Ms)(J).totalDueTodayMinorUnits : 0,
          ea = J?.proposed_recurring.price_interval ?? "month"
        V[38] !== J
          ? ((t = J
              ? (0, i.vC)(J.proposed_recurring).billAmount.amountMinorUnits -
                (0, i.vC)(J.current_recurring).billAmount.amountMinorUnits
              : 0),
            (V[38] = J),
            (V[39] = t))
          : (t = V[39])
        let en = t,
          er = J?.billing_adjustment,
          ei = er?.type === "billing_cycle_reset" ? er.renewal_date : e.renewsOn
        if (
          V[40] !== er?.type ||
          V[41] !== en ||
          V[42] !== $ ||
          V[43] !== X ||
          V[44] !== ea ||
          V[45] !== e ||
          V[46] !== J ||
          V[47] !== ei ||
          V[48] !== W ||
          V[49] !== G ||
          V[50] !== B
        ) {
          let t,
            a,
            i,
            o,
            d,
            g,
            v,
            j = ei ? new Date(ei) : null,
            w = null != j && Number.isFinite(j.valueOf()),
            q = w ? Math.ceil((j.valueOf() - (e.quotedAt ?? j.valueOf())) / 864e5) : 0
          V[69] !== B
            ? ((t = { default: B(F.standard), prolite: B(F.premium), usage_based: B(F.usage) }),
              (a = ["default", "prolite"].map((e) => ({ value: e, label: t[e] }))),
              (V[69] = B),
              (V[70] = t),
              (V[71] = a))
            : ((t = V[70]), (a = V[71]))
          let N = a,
            I = ["standard", "premium"].flatMap((e) => {
              let t = G?.shortfall[e] ?? 0
              return t ? [B(F.seatCount, { tier: e, count: t })] : []
            })
          if (
            (V[72] !== B ? ((i = B(F.existing)), (V[72] = B), (V[73] = i)) : (i = V[73]),
            (r = i),
            J && er?.type === "billing_cycle_reset")
          ) {
            let e
            ;(V[74] !== B ? ((e = B(F.reset)), (V[74] = B), (V[75] = e)) : (e = V[75]), (r = e))
          } else if (J && q > 0) {
            let e
            ;(V[76] !== q || V[77] !== B
              ? ((e = B(F.proratedDays, { days: q })), (V[76] = q), (V[77] = B), (V[78] = e))
              : (e = V[78]),
              (r = e))
          } else if (J) {
            let e
            ;(V[79] !== B ? ((e = B(F.proration)), (V[79] = B), (V[80] = e)) : (e = V[80]), (r = e))
          }
          if (
            ((l = A.lG),
            (x = !0),
            (y = "large"),
            (b = "chatgptConfirmation"),
            (_ = "soft"),
            (C = !e.busy),
            (S = e.busy),
            V[81] !== e
              ? ((M = (t) => {
                  t || e.busy || e.onCancel()
                }),
                (V[81] = e),
                (V[82] = M))
              : (M = V[82]),
            (s = k.R4),
            (c = "viewport"),
            (u = "checkoutConfirmation"),
            (p = "gap-4!"),
            V[83] !== B ? ((o = B(F.title)), (V[83] = B), (V[84] = o)) : (o = V[84]),
            V[85] !== o
              ? ((d = (0, n.jsx)(A.L3, { className: "text-[18px]! leading-[26px]! font-[590]!", children: o })),
                (V[85] = o),
                (V[86] = d))
              : (d = V[86]),
            V[87] !== G || V[88] !== B
              ? ((g = G
                  ? B(F.subtitle)
                  : B({
                      id: "workspaceOwnerHome.join.existingSeats.subtitle",
                      defaultMessage:
                        "These pending join requests fit within your existing workspace seats. Future eligible join requests will be approved automatically and you will be billed for any new seats.",
                      description:
                        "Explains why these current join requests cost nothing but future seats can cost money.",
                    })),
                (V[87] = G),
                (V[88] = B),
                (V[89] = g))
              : (g = V[89]),
            V[90] !== d || V[91] !== g
              ? ((f = (0, n.jsx)(k.c7, {
                  title: d,
                  subtitle: g,
                  subtitleClassName: "text-[14px]! leading-5!",
                  subtitleSize: "sm",
                  subtitleTone: "secondary",
                })),
                (V[90] = d),
                (V[91] = g),
                (V[92] = f))
              : (f = V[92]),
            V[93] !== e || V[94] !== W || V[95] !== t || V[96] !== N || V[97] !== B)
          ) {
            let a
            ;(V[99] !== e || V[100] !== t || V[101] !== N || V[102] !== B
              ? ((a = (a) => {
                  let { id: r, email_address: i, seat_type: o } = a,
                    s = o ?? "default"
                  return (0, n.jsxs)(
                    "li",
                    {
                      className: "grid grid-cols-1 gap-2 @sm:grid-cols-[minmax(0,1fr)_10.25rem] @sm:gap-3",
                      children: [
                        (0, n.jsx)("span", {
                          className:
                            "flex min-h-10 items-center rounded-xl border border-default bg-surface-secondary px-3 text-[14px] leading-5 break-all text-secondary select-text",
                          children: i,
                        }),
                        e.canChoosePremium && "usage_based" !== s
                          ? (0, n.jsx)(z.Select, {
                              "aria-label": B(F.select, { email: i }),
                              variant: "outline",
                              pill: !1,
                              size: "xl",
                              block: !0,
                              dropdownIconType: "chevronDown",
                              optionIndicatorPosition: "end",
                              disabled: e.busy,
                              options: N,
                              value: s,
                              onChange: (t) => {
                                let { value: a } = t
                                return e.onChangeSeat(r, a)
                              },
                            })
                          : (0, n.jsx)("span", {
                              className:
                                "flex min-h-10 items-center rounded-xl border border-default px-3 text-[14px] leading-5 text-secondary",
                              children: t["prolite" === s || "usage_based" === s ? s : "default"],
                            }),
                      ],
                    },
                    r,
                  )
                }),
                (V[99] = e),
                (V[100] = t),
                (V[101] = N),
                (V[102] = B),
                (V[103] = a))
              : (a = V[103]),
              (v = W.map(a)),
              (V[93] = e),
              (V[94] = W),
              (V[95] = t),
              (V[96] = N),
              (V[97] = B),
              (V[98] = v))
          } else v = V[98]
          ;(V[104] !== v
            ? ((h = (0, n.jsx)("ul", {
                className: "@container flex max-h-60 flex-col gap-2 overflow-y-auto",
                children: v,
              })),
              (V[104] = v),
              (V[105] = h))
            : (h = V[105]),
            (m = "rounded-2xl bg-surface-secondary px-4 text-[14px] leading-5"),
            (E = e.busy),
            (T =
              J &&
              (0, n.jsxs)("div", {
                className: "flex justify-between gap-4 py-4",
                children: [
                  (0, n.jsxs)("div", {
                    children: [
                      (0, n.jsx)("p", { className: "font-medium", children: B(F.increase, { period: ea }) }),
                      I.length > 0 && (0, n.jsx)("p", { className: "text-secondary", children: $.formatList(I) }),
                    ],
                  }),
                  (0, n.jsxs)("div", {
                    className: "text-end",
                    children: [
                      (0, n.jsx)("p", {
                        className: "font-medium tabular-nums",
                        children: B(F.rate, { amount: X(en), period: ea }),
                      }),
                      (0, n.jsx)("p", {
                        className: "text-secondary",
                        children: w
                          ? B(F.effective, {
                              date: $.formatDate(j, { month: "short", day: "numeric", timeZone: "UTC" }),
                            })
                          : B(F.beforeTax),
                      }),
                    ],
                  }),
                ],
              })),
            (V[40] = er?.type),
            (V[41] = en),
            (V[42] = $),
            (V[43] = X),
            (V[44] = ea),
            (V[45] = e),
            (V[46] = J),
            (V[47] = ei),
            (V[48] = W),
            (V[49] = G),
            (V[50] = B),
            (V[51] = s),
            (V[52] = l),
            (V[53] = r),
            (V[54] = c),
            (V[55] = u),
            (V[56] = p),
            (V[57] = f),
            (V[58] = h),
            (V[59] = x),
            (V[60] = y),
            (V[61] = b),
            (V[62] = _),
            (V[63] = C),
            (V[64] = S),
            (V[65] = M),
            (V[66] = m),
            (V[67] = E),
            (V[68] = T))
        } else
          ((s = V[51]),
            (l = V[52]),
            (r = V[53]),
            (c = V[54]),
            (u = V[55]),
            (p = V[56]),
            (f = V[57]),
            (h = V[58]),
            (x = V[59]),
            (y = V[60]),
            (b = V[61]),
            (_ = V[62]),
            (C = V[63]),
            (S = V[64]),
            (M = V[65]),
            (m = V[66]),
            (E = V[67]),
            (T = V[68]))
        let eo = J ? "border-t border-default py-4" : "py-4"
        ;(V[106] !== B ? ((L = B(F.today)), (V[106] = B), (V[107] = L)) : (L = V[107]),
          V[108] !== L ? ((U = (0, n.jsx)("span", { children: L })), (V[108] = L), (V[109] = U)) : (U = V[109]))
        let es = Math.max(0, et)
        ;(V[110] !== X || V[111] !== es ? ((K = X(es)), (V[110] = X), (V[111] = es), (V[112] = K)) : (K = V[112]),
          V[113] !== K
            ? ((H = (0, n.jsx)("span", { className: "tabular-nums", children: K })), (V[113] = K), (V[114] = H))
            : (H = V[114]),
          V[115] !== U || V[116] !== H
            ? ((Z = (0, n.jsxs)("div", { className: "flex justify-between gap-4 font-medium", children: [U, H] })),
              (V[115] = U),
              (V[116] = H),
              (V[117] = Z))
            : (Z = V[117]),
          V[118] !== r
            ? ((Y = (0, n.jsx)("p", { className: "text-secondary", children: r })), (V[118] = r), (V[119] = Y))
            : (Y = V[119]),
          V[120] !== eo || V[121] !== Z || V[122] !== Y
            ? ((Q = (0, n.jsxs)("div", { className: eo, children: [Z, Y] })),
              (V[120] = eo),
              (V[121] = Z),
              (V[122] = Y),
              (V[123] = Q))
            : (Q = V[123]),
          V[124] !== m || V[125] !== E || V[126] !== T || V[127] !== Q
            ? ((g = (0, n.jsxs)("div", { className: m, "aria-busy": E, children: [T, Q] })),
              (V[124] = m),
              (V[125] = E),
              (V[126] = T),
              (V[127] = Q),
              (V[128] = g))
            : (g = V[128]),
          V[129] !== e.busy || V[130] !== e.onPaymentMethod || V[131] !== G || V[132] !== B
            ? ((v =
                G &&
                (0, n.jsx)("button", {
                  type: "button",
                  className: "self-start text-[14px] text-secondary underline",
                  disabled: e.busy,
                  onClick: e.onPaymentMethod,
                  children: B({
                    id: "workspaceOwnerHome.join.paymentMethod",
                    defaultMessage: "Change payment method",
                    description: "Open workspace seat checkout to choose another payment method",
                  }),
                })),
              (V[129] = e.busy),
              (V[130] = e.onPaymentMethod),
              (V[131] = G),
              (V[132] = B),
              (V[133] = v))
            : (v = V[133]),
          (o = k.Es),
          (R = "mt-2"))
        let el = e.busy,
          ed = e.onCancel
        ;(V[134] !== B ? ((ee = B(F.cancel)), (V[134] = B), (V[135] = ee)) : (ee = V[135]),
          V[136] !== e.busy || V[137] !== e.onCancel || V[138] !== ee
            ? ((D = (0, n.jsx)(w.$, {
                color: "outline",
                size: "formAction",
                className: "text-[14px]!",
                radius: "full",
                disabled: el,
                onClick: ed,
                children: ee,
              })),
              (V[136] = e.busy),
              (V[137] = e.onCancel),
              (V[138] = ee),
              (V[139] = D))
            : (D = V[139]),
          (a = w.$),
          (d = "solidNeutral"),
          (j = "formAction"),
          (q = "text-[14px]!"),
          (N = "full"),
          (I = e.busy),
          (P = e.onConfirm),
          (O = et > 0 ? B(F.pay, { amount: X(et) }) : B(F.approve)),
          (V[4] = $),
          (V[5] = X),
          (V[6] = e),
          (V[7] = J),
          (V[8] = W),
          (V[9] = G),
          (V[10] = B),
          (V[11] = a),
          (V[12] = o),
          (V[13] = s),
          (V[14] = l),
          (V[15] = d),
          (V[16] = c),
          (V[17] = u),
          (V[18] = p),
          (V[19] = f),
          (V[20] = h),
          (V[21] = g),
          (V[22] = v),
          (V[23] = x),
          (V[24] = y),
          (V[25] = b),
          (V[26] = j),
          (V[27] = _),
          (V[28] = C),
          (V[29] = S),
          (V[30] = M),
          (V[31] = q),
          (V[32] = N),
          (V[33] = I),
          (V[34] = P),
          (V[35] = O),
          (V[36] = R),
          (V[37] = D))
      } else
        ((a = V[11]),
          (o = V[12]),
          (s = V[13]),
          (l = V[14]),
          (d = V[15]),
          (c = V[16]),
          (u = V[17]),
          (p = V[18]),
          (f = V[19]),
          (h = V[20]),
          (g = V[21]),
          (v = V[22]),
          (x = V[23]),
          (y = V[24]),
          (b = V[25]),
          (j = V[26]),
          (_ = V[27]),
          (C = V[28]),
          (S = V[29]),
          (M = V[30]),
          (q = V[31]),
          (N = V[32]),
          (I = V[33]),
          (P = V[34]),
          (O = V[35]),
          (R = V[36]),
          (D = V[37]))
      return (
        V[140] !== a ||
        V[141] !== d ||
        V[142] !== j ||
        V[143] !== q ||
        V[144] !== N ||
        V[145] !== I ||
        V[146] !== P ||
        V[147] !== O
          ? ((E = (0, n.jsx)(a, { color: d, size: j, className: q, radius: N, loading: I, onClick: P, children: O })),
            (V[140] = a),
            (V[141] = d),
            (V[142] = j),
            (V[143] = q),
            (V[144] = N),
            (V[145] = I),
            (V[146] = P),
            (V[147] = O),
            (V[148] = E))
          : (E = V[148]),
        V[149] !== o || V[150] !== E || V[151] !== R || V[152] !== D
          ? ((U = (0, n.jsxs)(o, { className: R, children: [D, E] })),
            (V[149] = o),
            (V[150] = E),
            (V[151] = R),
            (V[152] = D),
            (V[153] = U))
          : (U = V[153]),
        V[154] !== s ||
        V[155] !== c ||
        V[156] !== u ||
        V[157] !== p ||
        V[158] !== f ||
        V[159] !== h ||
        V[160] !== g ||
        V[161] !== v ||
        V[162] !== U
          ? ((K = (0, n.jsxs)(s, { size: c, variant: u, className: p, children: [f, h, g, v, U] })),
            (V[154] = s),
            (V[155] = c),
            (V[156] = u),
            (V[157] = p),
            (V[158] = f),
            (V[159] = h),
            (V[160] = g),
            (V[161] = v),
            (V[162] = U),
            (V[163] = K))
          : (K = V[163]),
        V[164] !== l ||
        V[165] !== x ||
        V[166] !== y ||
        V[167] !== b ||
        V[168] !== _ ||
        V[169] !== C ||
        V[170] !== S ||
        V[171] !== M ||
        V[172] !== K
          ? ((H = (0, n.jsx)(l, {
              open: x,
              size: y,
              variant: b,
              backdrop: _,
              showDialogClose: C,
              shouldIgnoreClickOutside: S,
              onOpenChange: M,
              children: K,
            })),
            (V[164] = l),
            (V[165] = x),
            (V[166] = y),
            (V[167] = b),
            (V[168] = _),
            (V[169] = C),
            (V[170] = S),
            (V[171] = M),
            (V[172] = K),
            (V[173] = H))
          : (H = V[173]),
        H
      )
    }
    var K = a("Kwur"),
      H = a("H3ts")
    let V = [0, 500, 1500, 3e3]
    var $ = a("fkqc"),
      B = a("D8DZ"),
      G = a("LhhH"),
      W = a("NXhR"),
      J = a("MrQ5"),
      Z = a("f38C")
    let Y = (0, p.YK)({
        missingDate: { id: "codex.joinApproval.missingDate", defaultMessage: "\u2014" },
        actions: { id: "codex.joinApproval.rowActions", defaultMessage: "Actions" },
        requesterActions: { id: "codex.joinApproval.requesterActions", defaultMessage: "More actions for {email}" },
        reject: { id: "codex.joinApproval.reject", defaultMessage: "Reject" },
        denyRequest: { id: "codex.joinApproval.modal.denyRequest", defaultMessage: "Deny request" },
        accept: { id: "codex.joinApproval.rowAccept", defaultMessage: "Accept" },
        request: { id: "codex.joinApproval.requestColumn", defaultMessage: "Request" },
        joinWorkspace: { id: "codex.joinApproval.joinWorkspaceType", defaultMessage: "Join workspace" },
        dateRequested: { id: "codex.joinApproval.dateRequested", defaultMessage: "Date requested" },
        email: { id: "codex.joinApproval.memberEmail", defaultMessage: "Email" },
        role: { id: "codex.joinApproval.memberRole", defaultMessage: "Role" },
        seatType: { id: "codex.joinApproval.seatType", defaultMessage: "Seat type" },
        seat: {
          id: "codex.joinApproval.requestedSeat",
          defaultMessage: "{tier, select, prolite {Premium} usage_based {Usage-based} other {Standard}}",
        },
        seatOption: {
          id: "codex.joinApproval.modal.seatOption",
          defaultMessage: "{tier, select, prolite {Premium seat} usage_based {Usage-based seat} other {Standard seat}}",
        },
        changeSeat: { id: "codex.joinApproval.modal.changeSeat", defaultMessage: "Change seat type for {email}" },
        changeRole: { id: "codex.joinApproval.changeRole", defaultMessage: "Change role for {email}" },
        memberRole: {
          id: "codex.joinApproval.requestedRole",
          defaultMessage: "{role, select, owner {Owner} admin {Admin} analytics {Analytics viewer} other {Member}}",
        },
        selectMember: { id: "codex.joinApproval.selectMember", defaultMessage: "Select {email}" },
        selectPage: { id: "codex.joinApproval.selectPage", defaultMessage: "Select all requests on this page" },
      }),
      X = ["default", "prolite"]
    function Q(e) {
      let t,
        a,
        i,
        o,
        s = (0, r.c)(33),
        {
          requests: l,
          selected: d,
          busy: c,
          loadingRow: u,
          onSelect: p,
          onReject: f,
          onMenuOpen: h,
          paymentRequests: g,
          canChoosePremium: v,
          onSeatChange: x,
        } = e,
        { formatMessage: y } = (0, m.A)()
      s[0] !== y ? ((t = (e) => y(Y.seatOption, { tier: e })), (s[0] = y), (s[1] = t)) : (t = s[1])
      let b = t
      s[2] !== b ? ((a = X.map((e) => ({ value: e, label: b(e) }))), (s[2] = b), (s[3] = a)) : (a = s[3])
      let j = a
      if (
        s[4] !== c ||
        s[5] !== v ||
        s[6] !== u ||
        s[7] !== h ||
        s[8] !== f ||
        s[9] !== x ||
        s[10] !== p ||
        s[11] !== g ||
        s[12] !== l ||
        s[13] !== b ||
        s[14] !== j ||
        s[15] !== d ||
        s[16] !== y
      ) {
        let e
        ;(s[18] !== c ||
        s[19] !== v ||
        s[20] !== u ||
        s[21] !== h ||
        s[22] !== f ||
        s[23] !== x ||
        s[24] !== p ||
        s[25] !== g ||
        s[26] !== b ||
        s[27] !== j ||
        s[28] !== d ||
        s[29] !== y
          ? ((e = (e) => {
              let t = e.email_address,
                a = e.account_user_name,
                r = e.seat_type ?? "default",
                i = c || !(0, D.V7)(e),
                o =
                  i ||
                  !!g?.some((t) => {
                    let { id: a } = t
                    return a === e.id
                  })
              return (0, n.jsxs)(
                "li",
                {
                  className: "flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 first:pt-2 last:pb-0",
                  children: [
                    (0, n.jsxs)("div", {
                      className: "min-w-24 flex-1",
                      children: [
                        a && (0, n.jsx)("div", { className: "truncate font-medium", title: a, children: a }),
                        (0, n.jsx)("div", { className: "truncate text-secondary", title: t ?? void 0, children: t }),
                      ],
                    }),
                    (0, n.jsxs)("div", {
                      className: "relative flex shrink-0 items-center gap-3",
                      children: [
                        (v || "prolite" === r) && "usage_based" !== r
                          ? (0, n.jsx)(z.Select, {
                              "aria-label": y(Y.changeSeat, { email: t }),
                              variant: "outline",
                              pill: !0,
                              size: "md",
                              block: !1,
                              dropdownIconType: "chevronDown",
                              optionIndicatorPosition: "end",
                              options: j,
                              value: r,
                              disabled: o,
                              loading: u === `seat:${e.id}`,
                              onChange: (t) => {
                                let { value: a } = t
                                a !== r && x(e, a)
                              },
                            })
                          : (0, n.jsx)("span", { className: "text-secondary", children: b(r) }),
                        (0, n.jsx)(W.S, {
                          "aria-label": y(Y.selectMember, { email: t }),
                          variant: "choice",
                          checked: d.has(e.id),
                          disabled: i,
                          onCheckedChange: (t) => p([e], t),
                        }),
                        (0, n.jsx)(et, { compact: !0, request: e, disabled: o, onReject: f, onMenuOpen: h }),
                      ],
                    }),
                  ],
                },
                e.id,
              )
            }),
            (s[18] = c),
            (s[19] = v),
            (s[20] = u),
            (s[21] = h),
            (s[22] = f),
            (s[23] = x),
            (s[24] = p),
            (s[25] = g),
            (s[26] = b),
            (s[27] = j),
            (s[28] = d),
            (s[29] = y),
            (s[30] = e))
          : (e = s[30]),
          (i = l.map(e)),
          (s[4] = c),
          (s[5] = v),
          (s[6] = u),
          (s[7] = h),
          (s[8] = f),
          (s[9] = x),
          (s[10] = p),
          (s[11] = g),
          (s[12] = l),
          (s[13] = b),
          (s[14] = j),
          (s[15] = d),
          (s[16] = y),
          (s[17] = i))
      } else i = s[17]
      return (
        s[31] !== i
          ? ((o = (0, n.jsx)("ul", { className: "divide-y divide-token-border text-sm leading-5", children: i })),
            (s[31] = i),
            (s[32] = o))
          : (o = s[32]),
        o
      )
    }
    function ee(e) {
      let t,
        a,
        i,
        o,
        s,
        l,
        d,
        c,
        u,
        p = (0, r.c)(79),
        {
          requests: f,
          selected: h,
          busy: g,
          loadingRow: v,
          onSelect: x,
          onAccept: y,
          onReject: b,
          onRoleChange: j,
          paymentRequests: w,
        } = e,
        { formatMessage: _, formatDate: A } = (0, m.A)()
      p[0] !== _
        ? ((t = (e) => _(Y.memberRole, { role: "analytics-viewer" === e ? "analytics" : e.replace("account-", "") })),
          (p[0] = _),
          (p[1] = t))
        : (t = p[1])
      let k = t
      if (
        p[2] !== g ||
        p[3] !== A ||
        p[4] !== v ||
        p[5] !== y ||
        p[6] !== b ||
        p[7] !== j ||
        p[8] !== x ||
        p[9] !== w ||
        p[10] !== f ||
        p[11] !== k ||
        p[12] !== h ||
        p[13] !== _
      ) {
        let e, t, r, d, c, u, m, C, S, M, q, N, I, P, O, R, E, T
        p[19] !== k ? ((e = (e) => ({ value: e, label: k(e) })), (p[19] = k), (p[20] = e)) : (e = p[20])
        let L = D.Vz.map(e)
        if (p[21] !== f || p[22] !== h) {
          let e
          ;((t = f.filter(D.V7)),
            p[25] !== h ? ((e = (e) => h.has(e.id)), (p[25] = h), (p[26] = e)) : (e = p[26]),
            (r = t.filter(e)),
            (p[21] = f),
            (p[22] = h),
            (p[23] = t),
            (p[24] = r))
        } else ((t = p[23]), (r = p[24]))
        let F = r.length,
          U = F > 0 && F === t.length
        ;((l = "overflow-x-auto"),
          (o = "w-full min-w-[860px] table-fixed text-start text-form-body"),
          p[27] !== _ ? ((d = _(Y.selectPage)), (p[27] = _), (p[28] = d)) : (d = p[28]))
        let K = g || !t.length,
          H = F > 0 && !U ? "indeterminate" : U
        ;(p[29] !== t || p[30] !== x
          ? ((c = (e) => {
              x(t, e)
            }),
            (p[29] = t),
            (p[30] = x),
            (p[31] = c))
          : (c = p[31]),
          p[32] !== K || p[33] !== H || p[34] !== c || p[35] !== d
            ? ((u = (0, n.jsx)("th", {
                scope: "col",
                className: "w-8 py-2 text-start",
                children: (0, n.jsx)(W.S, { "aria-label": d, disabled: K, checked: H, onCheckedChange: c }),
              })),
              (p[32] = K),
              (p[33] = H),
              (p[34] = c),
              (p[35] = d),
              (p[36] = u))
            : (u = p[36]),
          p[37] !== _ ? ((m = _(Y.email)), (p[37] = _), (p[38] = m)) : (m = p[38]),
          p[39] !== m
            ? ((C = (0, n.jsx)("th", { scope: "col", className: "py-2 text-start font-medium", children: m })),
              (p[39] = m),
              (p[40] = C))
            : (C = p[40]),
          p[41] !== _ ? ((S = _(Y.request)), (p[41] = _), (p[42] = S)) : (S = p[42]),
          p[43] !== S
            ? ((M = (0, n.jsx)("th", { scope: "col", className: "w-32 px-2 text-start font-medium", children: S })),
              (p[43] = S),
              (p[44] = M))
            : (M = p[44]),
          p[45] !== _ ? ((q = _(Y.dateRequested)), (p[45] = _), (p[46] = q)) : (q = p[46]),
          p[47] !== q
            ? ((N = (0, n.jsx)("th", { scope: "col", className: "w-32 px-2 text-start font-medium", children: q })),
              (p[47] = q),
              (p[48] = N))
            : (N = p[48]),
          p[49] !== _ ? ((I = _(Y.role)), (p[49] = _), (p[50] = I)) : (I = p[50]),
          p[51] !== I
            ? ((P = (0, n.jsx)("th", { scope: "col", className: "w-44 px-2 text-start font-medium", children: I })),
              (p[51] = I),
              (p[52] = P))
            : (P = p[52]),
          p[53] !== _ ? ((O = _(Y.seatType)), (p[53] = _), (p[54] = O)) : (O = p[54]),
          p[55] !== O
            ? ((R = (0, n.jsx)("th", { scope: "col", className: "w-24 px-2 text-start font-medium", children: O })),
              (p[55] = O),
              (p[56] = R))
            : (R = p[56]),
          p[57] !== _ ? ((E = _(Y.actions)), (p[57] = _), (p[58] = E)) : (E = p[58]),
          p[59] !== E
            ? ((T = (0, n.jsx)("th", { scope: "col", className: "w-32 px-2 text-end font-medium", children: E })),
              (p[59] = E),
              (p[60] = T))
            : (T = p[60]),
          p[61] !== u || p[62] !== C || p[63] !== M || p[64] !== N || p[65] !== P || p[66] !== R || p[67] !== T
            ? ((s = (0, n.jsx)("thead", {
                className: "border-b border-token-border text-start text-xs text-secondary",
                children: (0, n.jsxs)("tr", { children: [u, C, M, N, P, R, T] }),
              })),
              (p[61] = u),
              (p[62] = C),
              (p[63] = M),
              (p[64] = N),
              (p[65] = P),
              (p[66] = R),
              (p[67] = T),
              (p[68] = s))
            : (s = p[68]),
          (a = "divide-y divide-token-border"),
          (i = f.map((e) => {
            let t = e.email_address,
              a = e.account_user_name,
              r = g || !(0, D.V7)(e),
              i =
                r ||
                w?.some((t) => {
                  let { id: a } = t
                  return a === e.id
                }),
              o = L.find((t) => t.value === e.role),
              s = _(Y.seat, { tier: e.seat_type ?? "default" })
            return (0, n.jsxs)(
              "tr",
              {
                children: [
                  (0, n.jsx)("td", {
                    className: "py-3",
                    children: (0, n.jsx)(W.S, {
                      "aria-label": _(Y.selectMember, { email: t }),
                      disabled: r,
                      checked: h.has(e.id),
                      onCheckedChange: (t) => {
                        x([e], t)
                      },
                    }),
                  }),
                  (0, n.jsx)("td", {
                    className: "min-w-0 py-3 pe-2",
                    children: (0, n.jsxs)("div", {
                      className: "flex items-center gap-2",
                      children: [
                        (0, n.jsx)(G.e, { alt: "", name: a || t || null, colorKey: t ?? e.id, src: null, size: "sm" }),
                        (0, n.jsxs)("div", {
                          className: "min-w-0",
                          children: [
                            a && (0, n.jsx)("div", { className: "truncate font-medium", children: a }),
                            (0, n.jsx)("div", { className: "truncate", title: t ?? void 0, children: t }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  (0, n.jsx)("td", { className: "px-2", children: _(Y.joinWorkspace) }),
                  (0, n.jsx)("td", {
                    className: "px-2",
                    children: e.created_time
                      ? A(e.created_time, { day: "numeric", month: "short", year: "numeric" })
                      : _(Y.missingDate),
                  }),
                  (0, n.jsx)("td", {
                    className: "px-2",
                    children:
                      o && e.email_address && !e.is_scim_managed && 1 === e.status
                        ? (0, n.jsx)(z.Select, {
                            "aria-label": _(Y.changeRole, { email: t }),
                            variant: "ghost",
                            loading: v === `role:${e.id}`,
                            size: "md",
                            block: !1,
                            opticallyAlign: "start",
                            optionIndicatorPosition: "end",
                            listMinWidth: 200,
                            triggerClassName: "max-w-full text-secondary font-normal",
                            disabled: i,
                            options: L,
                            value: o.value,
                            onChange: (t) => {
                              let { value: a } = t
                              a !== e.role && j(e, a)
                            },
                          })
                        : k(e.role),
                  }),
                  (0, n.jsx)("td", { className: "px-2", children: s }),
                  (0, n.jsx)("td", {
                    className: "text-end whitespace-nowrap",
                    children: (0, n.jsxs)("div", {
                      className: "flex items-center justify-end gap-1",
                      children: [
                        (0, n.jsx)($.$, {
                          color: "secondary",
                          size: "sm",
                          variant: "outline",
                          pill: !0,
                          loading: v === e.id,
                          "aria-busy": v === e.id,
                          disabled: r,
                          onClick: () => y(e),
                          children: _(Y.accept),
                        }),
                        (0, n.jsx)(et, { request: e, disabled: !!i, onReject: b }),
                      ],
                    }),
                  }),
                ],
              },
              e.id,
            )
          })),
          (p[2] = g),
          (p[3] = A),
          (p[4] = v),
          (p[5] = y),
          (p[6] = b),
          (p[7] = j),
          (p[8] = x),
          (p[9] = w),
          (p[10] = f),
          (p[11] = k),
          (p[12] = h),
          (p[13] = _),
          (p[14] = a),
          (p[15] = i),
          (p[16] = o),
          (p[17] = s),
          (p[18] = l))
      } else ((a = p[14]), (i = p[15]), (o = p[16]), (s = p[17]), (l = p[18]))
      return (
        p[69] !== a || p[70] !== i
          ? ((d = (0, n.jsx)("tbody", { className: a, children: i })), (p[69] = a), (p[70] = i), (p[71] = d))
          : (d = p[71]),
        p[72] !== o || p[73] !== s || p[74] !== d
          ? ((c = (0, n.jsxs)("table", { className: o, children: [s, d] })),
            (p[72] = o),
            (p[73] = s),
            (p[74] = d),
            (p[75] = c))
          : (c = p[75]),
        p[76] !== l || p[77] !== c
          ? ((u = (0, n.jsx)("div", { className: l, children: c })), (p[76] = l), (p[77] = c), (p[78] = u))
          : (u = p[78]),
        u
      )
    }
    function et(e) {
      let t,
        a,
        i,
        o,
        s,
        l,
        d,
        c = (0, r.c)(27),
        { compact: u, request: p, disabled: f, onReject: h, onMenuOpen: g } = e,
        v = void 0 !== u && u,
        { formatMessage: x } = (0, m.A)(),
        y = v ? "compact" : void 0,
        b = v ? "opaque" : void 0,
        j = v ? void 0 : "xs"
      ;(c[0] !== g
        ? ((t = (e) => {
            e && g?.()
          }),
          (c[0] = g),
          (c[1] = t))
        : (t = c[1]),
        c[2] !== p.email_address || c[3] !== x
          ? ((a = x(Y.requesterActions, { email: p.email_address })), (c[2] = p.email_address), (c[3] = x), (c[4] = a))
          : (a = c[4]))
      let w = v ? "lg" : "sm",
        _ = v ? "sm" : "md"
      ;(c[5] !== f || c[6] !== a || c[7] !== w || c[8] !== _
        ? ((i = (0, n.jsx)(Z.p, { label: a, disabled: f, iconSize: w, size: _ })),
          (c[5] = f),
          (c[6] = a),
          (c[7] = w),
          (c[8] = _),
          (c[9] = i))
        : (i = c[9]),
        c[10] !== h || c[11] !== p ? ((o = () => h(p)), (c[10] = h), (c[11] = p), (c[12] = o)) : (o = c[12]))
      let A = v ? Y.denyRequest : Y.reject
      return (
        c[13] !== x || c[14] !== A ? ((s = x(A)), (c[13] = x), (c[14] = A), (c[15] = s)) : (s = c[15]),
        c[16] !== f || c[17] !== o || c[18] !== s
          ? ((l = (0, n.jsx)(J.ms.Item, { tone: "danger", leftIconAsset: B.c, disabled: f, onSelect: o, children: s })),
            (c[16] = f),
            (c[17] = o),
            (c[18] = s),
            (c[19] = l))
          : (l = c[19]),
        c[20] !== l || c[21] !== y || c[22] !== b || c[23] !== j || c[24] !== t || c[25] !== i
          ? ((d = (0, n.jsx)(J.Ab, {
              align: "end",
              size: y,
              surface: b,
              contentWidth: j,
              onOpenChange: t,
              triggerButton: i,
              children: l,
            })),
            (c[20] = l),
            (c[21] = y),
            (c[22] = b),
            (c[23] = j),
            (c[24] = t),
            (c[25] = i),
            (c[26] = d))
          : (d = c[26]),
        d
      )
    }
    let ea = (0, p.YK)({
      title: { id: "codex.joinApproval.title", defaultMessage: "Workspace join requests" },
      modalTitle: { id: "codex.joinApproval.modal.title", defaultMessage: "Pending join requests" },
      modalApprove: {
        id: "codex.joinApproval.modal.approve",
        defaultMessage: "Approve {count, plural, one {# request} other {# requests}}",
      },
      modalConfirm: { id: "codex.joinApproval.modal.confirmPurchase", defaultMessage: "Confirm purchase" },
      additionalSeats: {
        id: "codex.joinApproval.purchase.title",
        defaultMessage: "{count, plural, one {# additional seat required} other {# additional seats required}}",
      },
      additionalSeatsDetail: {
        id: "codex.joinApproval.purchase.description",
        defaultMessage:
          "To add these members to the workspace, you must purchase {count, plural, one {# additional seat} other {# additional seats}}.",
      },
      checkout: {
        id: "codex.joinApproval.checkout",
        defaultMessage: "Buy {count, plural, one {a seat} other {# seats}}?",
      },
      empty: {
        id: "codex.joinApproval.empty",
        defaultMessage: "You\u2019re all caught up. There are no pending requests.",
      },
      loading: { id: "codex.joinApproval.loading", defaultMessage: "Loading requests\u2026" },
      roleSyncing: {
        id: "codex.joinApproval.roleSyncing",
        defaultMessage: "Role saved. The request for {email} is still updating. Try approval again in a moment.",
      },
      roleChangeFailed: {
        id: "codex.joinApproval.roleChangeFailed",
        defaultMessage: "Couldn\u2019t change the role for {email}. Try selecting the role again.",
      },
      seatSyncing: {
        id: "codex.joinApproval.modal.seatSyncing",
        defaultMessage: "Seat type saved. The request for {email} is still updating. Try approval again in a moment.",
      },
      seatChangeFailed: {
        id: "codex.joinApproval.modal.seatChangeFailed",
        defaultMessage: "Couldn\u2019t change the seat type for {email}. Try selecting the seat again.",
      },
      rejected: { id: "codex.joinApproval.rejected", defaultMessage: "Rejected the request from {email}." },
      rejectionFailed: {
        id: "codex.joinApproval.rejectionFailed",
        defaultMessage: "Couldn\u2019t reject the request from {email}. Review its status and try again.",
      },
      approved: { id: "codex.joinApproval.approved", defaultMessage: "Accepted the invite for {email}." },
      approvedAll: {
        id: "codex.joinApproval.approvedAll",
        defaultMessage: "{count, plural, one {Accepted # invite.} other {Accepted # invites.}}",
      },
      handled: { id: "codex.joinApproval.handled", defaultMessage: "These invites have already been handled." },
      earlier: {
        id: "codex.joinApproval.earlier",
        defaultMessage: "Your earlier seat purchase has been processed. Review the remaining invites.",
      },
      bulkDetail: {
        id: "codex.joinApproval.bulkDetail",
        defaultMessage:
          "Your workspace needs more seats to accept {count, plural, one {this invite} other {these # invites}}.",
      },
      standardSeats: {
        id: "codex.joinApproval.standardSeats",
        defaultMessage: "{count, plural, one {# Standard seat} other {# Standard seats}}",
      },
      premiumSeats: {
        id: "codex.joinApproval.premiumSeats",
        defaultMessage: "{count, plural, one {# Premium seat} other {# Premium seats}}",
      },
      detail: {
        id: "codex.joinApproval.detail",
        defaultMessage:
          "{email} requested a {tier, select, prolite {Premium} other {Standard}} seat. Your workspace has no available seats of this type.",
      },
      selectedPeople: { id: "codex.joinApproval.selectedPeople", defaultMessage: "Selected people" },
      acceptAllWithCount: {
        id: "codex.joinApproval.acceptAllWithCount",
        defaultMessage: "Accept all ({count, number})",
      },
      acceptSelected: { id: "codex.joinApproval.acceptSelected", defaultMessage: "Accept selected ({count, number})" },
      search: { id: "codex.joinApproval.searchMembers", defaultMessage: "Search members" },
      noMatches: { id: "codex.joinApproval.noMatchingRequests", defaultMessage: "No matching requests." },
      retry: { id: "codex.joinApproval.retry", defaultMessage: "Try again" },
      selectionChanged: {
        id: "codex.joinApproval.selectionChanged",
        defaultMessage: "Workspace requests or available seats changed. Review the requests before continuing.",
      },
      failed: {
        id: "codex.joinApproval.failed",
        defaultMessage: "We couldn\u2019t complete this request. Check its status or open workspace settings.",
      },
      checkoutBlocked: {
        id: "codex.joinApproval.checkoutBlocked",
        defaultMessage:
          "Seat purchase is unavailable here. Open workspace settings to manage seats and review pending requests.",
      },
      verify: {
        id: "codex.joinApproval.verify",
        defaultMessage: "Open billing to verify this payment, then return here to check its status.",
      },
      billing: { id: "codex.joinApproval.billing", defaultMessage: "Open billing" },
      pending: {
        id: "codex.joinApproval.pending",
        defaultMessage: "Payment is still pending. Check your billing history before approving this request.",
      },
      cancellationPending: {
        id: "codex.joinApproval.cancellationPending",
        defaultMessage:
          "The purchase was canceled and billing is still finishing the cancellation. Try again to check its status.",
      },
      paid: {
        id: "codex.joinApproval.paid",
        defaultMessage: "The seat purchase succeeded. Try again to finish accepting the invites.",
      },
      declined: {
        id: "codex.joinApproval.declined",
        defaultMessage: "Payment needs attention. Review your payment method in workspace settings.",
      },
      settings: { id: "codex.joinApproval.settings", defaultMessage: "Open workspace settings" },
      unavailable: {
        id: "codex.joinApproval.unavailable",
        defaultMessage: "This account can\u2019t review these requests.",
      },
      close: { id: "codex.joinApproval.close", defaultMessage: "Close" },
      previous: { id: "codex.joinApproval.previous", defaultMessage: "Previous" },
      next: { id: "codex.joinApproval.next", defaultMessage: "Next" },
    })
    function en(e) {
      let t,
        a = (0, r.c)(2)
      return (
        a[0] !== e ? ((t = (0, n.jsx)(ei, { ...e, presentation: "modal" })), (a[0] = e), (a[1] = t)) : (t = a[1]),
        t
      )
    }
    function er(e) {
      return e instanceof P.FetchError
        ? {
            error_kind: "network" === e.errorKind ? "network_error" : "http_error",
            error_code: b.m.parse(e.errorCode),
            http_status: e.responseStatus ?? void 0,
            request_id: b.gg.parse(e.diagnostics?.request_id),
          }
        : e instanceof D.Sb
          ? { error_kind: "request_changed" }
          : e instanceof Error
            ? {
                error_kind: "error",
                error_code: (0, N.E)(
                  e.message,
                  "unknown_capacity",
                  "unsupported_seat",
                  "manual_approval_unavailable",
                  "workspace_changed",
                )
                  ? e.message
                  : void 0,
              }
            : null == e
              ? {}
              : { error_kind: "error" }
    }
    function ei(e) {
      let t,
        a,
        p,
        b,
        T,
        L,
        z,
        F,
        $,
        B,
        G,
        W,
        J,
        Z,
        Y,
        X,
        et,
        en,
        ei = (0, r.c)(76),
        {
          accountId: ep,
          userId: em,
          initialTarget: ef,
          reminder: eh,
          onClose: eg,
          onRequestsResolved: ev,
          ownerSetup: ex,
          presentation: ey,
          entry: eb,
        } = e,
        ej = (0, c.gh)(q.u),
        ew = eb ?? ("modal" === ey ? "home" : "activity"),
        e_ = (0, m.A)(),
        eA = e_.formatMessage,
        ek = (0, l.jE)(),
        eC = { accountId: ep, userId: em },
        eS = (0, D.qM)(eC),
        eM = (0, c.Ul)(y.PO),
        { data: eq } = (0, c._U)(x.sE, "modal" === ey ? ep : null),
        eN = eq?.accounts[ep],
        eI = eN?.entitlement?.has_active_subscription === !0 && !0 === eN.account.subscription_seat_pools_enabled
      ei[0] !== ep || ei[1] !== em
        ? ((t = (e) =>
            !e.authLoading &&
            !e.accountLoading &&
            "chatgpt" === e.authMethod &&
            e.accountId === ep &&
            e.authenticatedAccountId === ep &&
            e.authenticatedUserId === em),
          (ei[0] = ep),
          (ei[1] = em),
          (ei[2] = t))
        : (t = ei[2])
      let eP = t,
        eO = eP(eM)
      ei[3] !== eP || ei[4] !== ej
        ? ((a = () => eP(ej.get(y.PO))), (ei[3] = eP), (ei[4] = ej), (ei[5] = a))
        : (a = ei[5])
      let eR = a,
        eD = (0, u.useId)(),
        eE = (0, u.useId)(),
        [eT, eL] = (0, u.useState)("")
      ei[6] !== eT ? ((p = eT.trim()), (ei[6] = eT), (ei[7] = p)) : (p = ei[7])
      let ez = p,
        eF = (0, I.o)(ez, 250)
      ei[8] === Symbol.for("react.memo_cache_sentinel") ? ((b = new Map()), (ei[8] = b)) : (b = ei[8])
      let [eU, eK] = (0, u.useState)(b)
      ei[9] === Symbol.for("react.memo_cache_sentinel") ? ((T = new Set()), (ei[9] = T)) : (T = ei[9])
      let [eH, eV] = (0, u.useState)(T),
        [e$, eB] = (0, u.useState)(0),
        eG = "modal" === ey ? 10 : 25,
        [eW, eJ] = (0, u.useState)(null),
        [eZ, eY] = (0, u.useState)(!1),
        [eX, eQ] = (0, u.useState)(),
        [e0, e1] = (0, u.useState)(null),
        [e2, e5] = (0, u.useState)(null),
        [e4, e3] = (0, u.useState)(null != ef),
        [e7, e6] = (0, u.useState)(null),
        e8 = null != e7,
        e9 = (0, u.useRef)(!1)
      ei[10] !== ep || ei[11] !== ey || ei[12] !== em
        ? ((L = (e, t) => ("modal" === ey && t?.queryKey[1] === ep && t.queryKey[3] === em ? e : void 0)),
          (ei[10] = ep),
          (ei[11] = ey),
          (ei[12] = em),
          (ei[13] = L))
        : (L = ei[13])
      let te = (0, d.I)({
          queryKey: ["workspace", ep, "join-approval", em, e$, ez, eh?.request.id ?? eG],
          enabled: eO && !eh && !e4 && !eW && (!ez || ez === eF),
          refetchOnMount: "modal" === ey || void 0,
          queryFn: async (e) => {
            let { signal: t } = e
            return { ...(await (0, D.h7)(eC, e$, ez || void 0, t, eG)), offset: e$ }
          },
          placeholderData: L,
          staleTime: 0,
        }),
        tt = te.isPlaceholderData,
        ta = e8 || tt
      ei[14] !== eH || ei[15] !== ey || ei[16] !== te.data || ei[17] !== eU
        ? ((z = "modal" === ey ? new Map(te.data?.items.filter((e) => (0, D.V7)(e) && !eH.has(e.id)).map(eu)) : eU),
          (ei[14] = eH),
          (ei[15] = ey),
          (ei[16] = te.data),
          (ei[17] = eU),
          (ei[18] = z))
        : (z = ei[18])
      let tn = z,
        tr = function () {
          ;((e9.current = !1), e6(null))
        },
        ti = function (e, t) {
          let a = to(t)
          return (eJ(null), e3(!1), e5(null), "modal" === ey && eg(), ev ? ev(e, a) : ej.get(S.Id).success(e), a)
        }
      async function to(e) {
        await Promise.all([
          (0, D.$l)(ek, eC, e, eR),
          ...["notifications-inbox", "notifications-grouped-inbox", "notifications-unread-count"].map((e) =>
            ej.queryClient.invalidateQueries({ queryKey: ["space", e, ep, em] }),
          ),
        ])
      }
      let ts = function (e) {
          return (
            eR() &&
            !eS.read()?.requests.some((t) => {
              let { id: a } = t
              return a === e.id
            })
          )
        },
        tl = async function (e, t) {
          if (e9.current || !ts(e)) return
          let a = "role" in t ? "role" : "seat"
          ;((e9.current = !0), e6(`${a}:${e.id}`))
          let n = (0, g.dj)(ej),
            r = { entry: ew, action: "role" === a ? "change_role" : "change_seat_type", selection: "single" }
          n.count("teams", "join_approval.started", r)
          let i = `${a}_change_failed`
          await (0, D.F8)(eC, e, t, () => ts(e))
            .then((n) => {
              if (((i = n ? `${a}_changed` : `${a}_sync_pending`), !eR())) return
              let r = (a) => (a.id === e.id && a.created_time === e.created_time ? { ...a, ...t } : a),
                o = ["workspace", ep, "join-approval", em]
              ;(ek.setQueriesData({ queryKey: o }, (e) => e && { ...e, items: e.items.map(r) }),
                eK((t) => {
                  let a = t.get(e.id)
                  return a ? new Map(t).set(e.id, r(a)) : t
                }),
                e5(n ? null : { type: "role" === a ? "roleSyncing" : "seatSyncing", target: e }),
                ek.invalidateQueries({ queryKey: o, refetchType: "none" }),
                ek.invalidateQueries({ queryKey: ["workspace", ep, "invites", "requests", "join"] }))
            })
            .catch((t) => {
              eR() &&
                (t instanceof D.Sb
                  ? ((i = "selection_changed"), tS([e], !1), e5({ type: "selectionChanged", target: e }))
                  : ((0, j.z)(Error("Workspace join request update did not complete"), r),
                    e5({ type: "role" === a ? "roleChangeFailed" : "seatChangeFailed", target: e })),
                te.refetch())
            })
            .finally(() => {
              ;(tr(), n.count("teams", "join_approval.finished", { ...r, outcome: i }))
            })
        },
        td = async function (e) {
          if (e9.current || !ts(e)) return
          ;((e9.current = !0), e6("reject"))
          let t = (0, g.dj)(ej),
            a = { entry: ew, action: "reject", selection: "single" }
          t.count("teams", "join_approval.started", a)
          let n = "rejection_failed"
          await (0, D.JN)(eC, e, () => ts(e))
            .then(async () => {
              ;((n = "rejected"),
                eR() && (tS([e], !1), eB(0), await ti(eA(ea.rejected, { email: e.email_address }), [e])))
            })
            .catch((r) => {
              if (eR()) {
                if (r instanceof D.Sb)
                  ((n = "selection_changed"), tS([e], !1), e5({ type: "selectionChanged", target: e }))
                else if ("rejected" !== n) {
                  e5({ type: "rejectionFailed", target: e })
                  let i = r instanceof D.ZD,
                    o = i ? r.step : "delete_request"
                  ;(t.count("teams", "join_approval.failure", { ...a, step: o }),
                    ej
                      .get(v.u)
                      .log({
                        message: "Workspace join approval failed",
                        status: "error",
                        context: { ...a, outcome: n, step: o, ...er(i ? r.cause : r) },
                      }),
                    (0, j.z)(Error("Workspace join rejection did not complete"), a))
                }
                te.refetch()
              }
            })
            .finally(() => {
              ;(tr(), t.count("teams", "join_approval.finished", { ...a, outcome: n }))
            })
        },
        tc = async function (e, t, a, n, r) {
          let i,
            s = void 0 !== r && r
          if (e9.current || !eR() || (ex && (!Array.isArray(e) || !(0, D.om)(ef, e.map(ec))))) return
          ;((e9.current = !0), e6(void 0 === n ? "primary" : n))
          let l = (0, g.dj)(ej),
            d = performance.now(),
            c = (0, D.uH)(e) ? "single" : "selected",
            u = { entry: ew, action: t ? "confirm" : "accept", selection: "all" === e ? "all" : c },
            p = t?.attempt ?? (0, D.k4)(),
            m = "interrupted",
            f = "read_payment_receipt"
          l.count("teams", "join_approval.started", u)
          let h = !1,
            x = async (a) => {
              let n = { step: "read_paid_receipt", operation: eS.read()?.operation, resumed: a }
              i = n
              let r = await (async function (e) {
                let { owner: t, target: a, setStep: n, isCurrent: r, recordRecovery: i } = e,
                  o = (0, D.qM)(t),
                  s = o.read()
                if (s?.state !== "paid") throw Error("payment_unconfirmed")
                n("read_pending_requests")
                let l = (0, D.uH)(a) && !s.bulk && 1 === s.requests.length && (0, D.dh)(a, s.requests[0]) ? a : null,
                  d = l ? (await (0, D.h7)(t, 0, l.email_address ?? void 0)).items : await (0, D.readAllRequests)(t),
                  c = new Map((Array.isArray(a) ? a : []).map((e) => [e.id, e])),
                  u = new Map(d.map((e) => [e.id, e])),
                  p = 0,
                  m = !1
                for (let t of s.requests) {
                  if (t.granted) {
                    p++
                    continue
                  }
                  let a = u.get(t.id),
                    n = l ?? c.get(t.id),
                    r = t.retry?.email ?? n?.email_address ?? a?.email_address
                  if (!r) continue
                  let d = a && (0, D.dh)(a, t) && (0, D.V7)(a) && a.email_address === r ? a : void 0,
                    f = await (async function ({ owner: e, isCurrent: t, setStep: a, ownerSetup: n }, r, i, o, s) {
                      let l = () => (
                        a("verify_workspace_member"),
                        (async function (e, t, a) {
                          return (
                            await K.Request.safeGet("/accounts/{account_id}/users", {
                              ...(0, H.M)(e),
                              cache: "no-store",
                              parameters: {
                                path: { account_id: e.accountId },
                                query: { query: a, limit: 25, offset: 0 },
                              },
                            })
                          ).items.some(
                            (e) =>
                              !e.deactivated_time &&
                              e.email?.toLowerCase() === a.toLowerCase() &&
                              e.role === t.role &&
                              (e.seat_type ?? "default") === (t.seat_type ?? "default"),
                          )
                        })(e, r, i)
                      )
                      if (!t()) throw Error("workspace_changed")
                      if (!o) return (r.retry || ((r.retry = { email: i }), s()), l())
                      if (r.retry && (await l())) return !0
                      for (let d of V) {
                        if (d) {
                          if ((await new Promise((e) => window.setTimeout(e, d)), !t()))
                            throw Error("workspace_changed")
                          a("read_pending_requests")
                          try {
                            await (0, D.ss)(e, o)
                          } catch (e) {
                            if (!(e instanceof D.Sb)) throw e
                            if (await l()) return !0
                            continue
                          }
                        }
                        if (!t()) throw Error("workspace_changed")
                        a("approve_request")
                        try {
                          return (await (0, D.SR)(e, o, n), !0)
                        } catch (e) {
                          if (!(
                            e instanceof P.FetchError &&
                            (404 === e.status ||
                              (409 === e.status &&
                                e.diagnosticError?.message ===
                                  "This workspace subscription is being updated. Please retry."))
                          ))
                            throw e
                          if (!t()) throw Error("workspace_changed")
                          if (
                            (r.retry?.status !== e.status && ((r.retry = { email: i, status: e.status }), s()),
                            404 === e.status && (await l()))
                          )
                            return !0
                        }
                      }
                      return !1
                    })(e, t, r, d, () => o.write(s))
                  ;(t.retry?.status && i(t.retry.status, f ? "recovered" : "deferred"),
                    f ? ((t.granted = !0), delete t.retry, p++) : (m = !0))
                }
                if (!r()) throw Error("workspace_changed")
                return m ? (o.write(s), { status: "deferred" }) : (o.clear(), { status: "complete", count: p })
              })({
                owner: eC,
                target: "all" === e && t ? t.requests : e,
                isCurrent: eR,
                ownerSetup: null != ex || (null != eh && !h),
                setStep: (e) => {
                  n.step = e
                },
                recordRecovery: (e, t) => {
                  ;("deferred" === t && (n.deferredStatus = e),
                    l.count("teams", "join_approval.paid_grant_recovery", { ...u, http_status: String(e), result: t }))
                },
              })
              return "deferred" === r.status
                ? ((m = "approval_deferred_after_payment"),
                  eR() &&
                    (eh?.onAction("PENDING_FULFILLMENT"), e5({ type: "paid", target: e, operation: n.operation })),
                  null)
                : r.count
            }
          await (async () => {
            let n, r
            if (a && ((f = "select_invoice"), await (0, R.VO)(eC, eS, a.attemptId, a.id), !eR())) return
            f = "read_payment_receipt"
            let d = eS.read()
            if (d) {
              if (ex) {
                let a = Array.isArray(ef) ? ef : [],
                  n = d.requests.some((e) => {
                    let { id: t } = e
                    return a.some((e) => e.id === t)
                  })
                if (!(0, D.om)(a, d.requests.map(ed)) && !("paid" === d.state && n))
                  throw new D.Sb("unrelated_pending_payment")
                if (e4 && !t && "paid" !== d.state)
                  return void e5({ type: "pending", target: e, operation: d.operation })
              }
              if (((f = "reconcile_payment"), !(await (0, R.yA)(eC, eS, eR)))) {
                m = d.cancellationPending ? "cancellation_pending" : "payment_pending"
                let t = "verification" === d.state ? "verify" : "pending"
                ;(d.cancellationPending && (t = "cancellationPending"),
                  e5({ type: t, operation: eS.read()?.operation, target: e }))
                return
              }
              if ((0, D.uH)(e)) h = d.bulk || d.requests[0]?.id !== e.id
              else if ("all" === e) h = !d.bulk
              else {
                let t = new Set(e.map(el))
                h = t.size !== d.requests.length || d.requests.some((e) => !t.has(e.id))
              }
              ;((n = d.requests), (r = await x(!0)))
            } else {
              f = "prepare_approval"
              let a = await (0, D.dJ)({
                owner: eC,
                target: e,
                attempt: p,
                metrics: l,
                confirmed: t,
                client: ek,
                grantAvailable: async (e) => {
                  if ((await (0, D.pV)(eC, e, eR, null != ex), !eR())) throw Error("workspace_changed")
                  ;(l.count("teams", "join_approval.existing_seats_used", u, e.length), (0, D.$l)(ek, eC, e, eR))
                },
              })
              if (!eR()) return
              if (
                ((n = a.requests),
                (r = a.requests.length),
                ex && eQ({ renewsOn: a.renewsOn, quotedAt: Date.now() }),
                "show_checkout" === a.action)
              ) {
                ;((m = "checkout_shown"), e5(null), e1(null), eJ(a.review))
                return
              }
              if ("purchase" === a.action) {
                f = "submit_checkout"
                let n = await (0, R.g_)({
                  owner: eC,
                  review: a.review,
                  metrics: l,
                  store: eS,
                  context: (0, D.C)(a.review),
                  paymentMethodId: t?.paymentMethodId,
                  isCurrent: eR,
                  onPaymentAttention: (e) =>
                    ej
                      .get(v.u)
                      .log({
                        message: "Business seat checkout payment needs attention",
                        status: "info",
                        context: { ...u, ...p, ...e },
                      }),
                  getStripe: () => (0, o.sY)(ek, ep, e_.locale),
                })
                if ("paid" !== n) {
                  ;(eh?.onPaymentResult(n),
                    (m = n),
                    e5({
                      type: {
                        failed: "declined",
                        verification: "verify",
                        pending: "pending",
                        cancellation_pending: "cancellationPending",
                      }[n],
                      operation: eS.read()?.operation,
                      target: e,
                    }))
                  return
                }
                r = await x(!1)
              } else if (r > 0) {
                if (ex && !s && !t) {
                  ;(eJ(null), e1({ requests: a.requests, currency: a.currency }), e3(!1))
                  return
                }
                ;((f = "approve_existing_seats"),
                  "all" !== e || t
                    ? (0, D.uH)(e)
                      ? await (0, D.SR)(eC, e, null != ex || null != eh)
                      : await (0, D.pV)(eC, a.requests, eR, null != ex)
                    : await (0, D.hQ)(eC))
              }
            }
            if (null != r && eR())
              if (
                ((m = "already_handled"),
                r && (m = i ? "approved_after_payment" : "approved_without_purchase"),
                eB(0),
                eK(new Map()),
                (f = "refresh_requests"),
                h && ex?.onPriorRecovery)
              )
                (ex.onPriorRecovery(), to(n))
              else if (h || !r) (eJ(null), e3(!1), e5({ type: h ? "earlier" : "handled", target: e }), await to(n))
              else if (ex) {
                let t = n.map(es)
                ;((0, D.om)(ef, t, r)
                  ? ex.onApproved(t)
                  : (e1(null), eJ(null), e3(!1), e5({ type: "handled", target: e })),
                  to(n))
              } else
                (eh?.onApproved(null != i),
                  await ti(
                    (0, D.uH)(e) ? eA(ea.approved, { email: e.email_address }) : eA(ea.approvedAll, { count: r }),
                    n,
                  ))
          })()
            .catch((a) => {
              let n = a instanceof D.ZD ? a : void 0
              if (n?.cause instanceof O.m) {
                let t = n.cause
                ;((m = "checkout_blocked"),
                  ej
                    .get(v.u)
                    .log({
                      message: "Workspace join checkout blocked",
                      status: "info",
                      context: { ...u, outcome: m, reason: t.reason, ...p, ...er(t.cause) },
                    }),
                  eR() && (eJ(null), e5({ type: "checkoutBlocked", target: e })))
                return
              }
              let r = "read_payment_receipt" === f ? null : eS.read(),
                o = r?.state,
                s = r?.operation,
                d = s?.flowId,
                c = s?.attemptId
              if (a instanceof D.Sb && "paid" !== o && eR()) {
                ;((m = "selection_changed"), eJ(null), eK(new Map()), e5({ type: "selectionChanged", target: e }))
                return
              }
              let h = r ? { paid: "paid", submitted: "pending", verification: "verify" }[r.state] : "failed"
              if (((m = "paid" === o ? "approval_failed_after_payment" : h), i && "paid" === o && (i.error = a), !i)) {
                let e = n?.step ?? f
                ;(l.count("teams", "join_approval.failure", { ...u, step: e }),
                  ej
                    .get(v.u)
                    .log({
                      message: "Workspace join approval failed",
                      status: "error",
                      context: {
                        ...u,
                        outcome: m,
                        step: e,
                        payment_state: o,
                        flow_id: r ? d : p.flow_id,
                        mutation_attempt_id: c ?? p.mutation_attempt_id,
                        ...er(n ? n.cause : a),
                      },
                    }))
              }
              ;((0, j.z)(Error("Workspace join approval did not complete"), {
                ...u,
                outcome: m,
                payment_state: o,
                flow_id: d ?? t?.attempt.flow_id,
                mutation_attempt_id: c ?? t?.attempt.mutation_attempt_id,
                approval_step: i?.step,
              }),
                eR() && e5({ type: h, target: e, operation: s }))
            })
            .finally(() => {
              if (
                (tr(),
                l.count("teams", "join_approval.finished", { ...u, outcome: m }),
                l.hist("teams", "join_approval.duration_ms", { ...u, outcome: m }, performance.now() - d),
                i)
              ) {
                let { error: e, operation: a, resumed: n, step: r } = i
                ej.get(v.u).log({
                  message: "Workspace join approval after seat purchase",
                  status: e ? "error" : "info",
                  context: {
                    ...u,
                    outcome: m,
                    step: r,
                    resumed_payment: n,
                    flow_id: a?.flowId ?? t?.attempt.flow_id,
                    mutation_attempt_id: a?.attemptId,
                    http_status: i.deferredStatus,
                    ...er(e),
                  },
                })
              }
            })
        },
        tu = (0, u.useRef)(!1),
        tp = (0, u.useEffectEvent)((e) => {
          tc(e).finally(() => e3(!1))
        })
      ;(0, u.useEffect)(() => {
        eO && null != ef && !tu.current && ((tu.current = !0), tp(ef))
      }, [eO, ef])
      let tm = (0, u.useEffectEvent)(() => {
          let e = [...tn.values()]
          e.length && (0, D.II)(ek, eC, e, (0, g.dj)(ej))
        }),
        tf = eO && !eW && !e2,
        th = !ex && "modal" === ey && tf && !e4 && !te.isFetching && !ta
      ;(ei[19] !== th || ei[20] !== tm
        ? ((F = () => {
            th && tm()
          }),
          (ei[19] = th),
          (ei[20] = tm),
          (ei[21] = F))
        : (F = ei[21]),
        ei[22] !== th || ei[23] !== eH || ei[24] !== te.data
          ? (($ = [th, te.data, eH]), (ei[22] = th), (ei[23] = eH), (ei[24] = te.data), (ei[25] = $))
          : ($ = ei[25]),
        (0, u.useEffect)(F, $))
      let tg = eW?.quote,
        tv = e2?.type,
        tx = null != ex
      if (ei[26] !== tv || ei[27] !== tx) {
        let e, t, a, n
        ;((e = "checkoutBlocked" === tv),
          (t = tx && e),
          (a = (0, N.E)(tv, "verify", "pending", "declined")),
          (n = t || a || (0, N.E)(tv, "failed", "paid", "cancellationPending")),
          (B = { checkoutBlocked: e, ownerSetupCheckoutBlocked: t, billingNotice: a, recovery: n }),
          (ei[26] = tv),
          (ei[27] = tx),
          (ei[28] = B))
      } else B = ei[28]
      let { checkoutBlocked: ty, ownerSetupCheckoutBlocked: tb, billingNotice: tj, recovery: tw } = B,
        t_ = tf && e4,
        tA = eO && null != eW && !tw,
        tk = eW ? eW.shortfall.standard + eW.shortfall.premium : 0,
        tC = async function () {
          let e = eW?.target ?? e2?.target
          !e9.current &&
            eR() &&
            e &&
            ((e9.current = !0),
            e6("billing"),
            await (0, R.gf)(eC)
              .then((e) => {
                eR() && (0, h.jJ)(e.url)
              })
              .catch(() => e5({ type: "failed", target: e }))
              .finally(tr))
        }
      function tS(e, t) {
        "modal" === ey
          ? eV((a) => {
              let n = new Set(a)
              for (let { id: a } of e) t ? n.delete(a) : n.add(a)
              return n
            })
          : eK((a) => {
              let n = new Map(a)
              for (let a of e) t ? n.set(a.id, a) : n.delete(a.id)
              return n
            })
      }
      ei[29] !== ew || ei[30] !== ey || ei[31] !== ej
        ? ((G = function (e) {
            "modal" === ey &&
              (0, M.yy)(ej, s.CodexWorkspaceJoinApprovalClick, { entry: ew, surface: "request_modal", action: e })
          }),
          (ei[29] = ew),
          (ei[30] = ey),
          (ei[31] = ej),
          (ei[32] = G))
        : (G = ei[32])
      let tM = G
      ei[33] !== eg || ei[34] !== ex || ei[35] !== eZ
        ? ((W = function () {
            ex ? (eZ ? eY(!1) : eg()) : (eJ(null), e5(null))
          }),
          (ei[33] = eg),
          (ei[34] = ex),
          (ei[35] = eZ),
          (ei[36] = W))
        : (W = ei[36])
      let tq = W
      ei[37] !== tq || ei[38] !== eg || ei[39] !== ey
        ? ((J = function () {
            e9.current || ("page" === ey ? tq() : eg())
          }),
          (ei[37] = tq),
          (ei[38] = eg),
          (ei[39] = ey),
          (ei[40] = J))
        : (J = ei[40])
      let tN = J
      function tI() {
        let e
        if (te.isPending) return (0, n.jsx)("p", { role: "status", children: eA(ea.loading) })
        if (te.isError) return (0, n.jsx)("p", { role: "alert", children: eA(ea.failed) })
        let t = {
          requests: te.data.items,
          selected: tn,
          busy: ta,
          loadingRow: e7,
          onSelect: tS,
          onReject: (e) => void td(e),
          paymentRequests: eS.read()?.requests,
        }
        return (
          (e =
            0 === t.requests.length
              ? (0, n.jsx)("p", { children: eA(ez ? ea.noMatches : ea.empty) })
              : "modal" === ey
                ? (0, n.jsx)(Q, {
                    ...t,
                    canChoosePremium: eI,
                    onSelect: (e, t) => {
                      ;(tM(t ? "select_request" : "deselect_request"), tS(e, t))
                    },
                    onMenuOpen: () => tM("request_menu"),
                    onSeatChange: (e, t) => void tl(e, { seat_type: t }),
                  })
                : (0, n.jsx)(ee, {
                    ...t,
                    onRoleChange: (e, t) => void tl(e, { role: t }),
                    onAccept: (e) => void tc(e, void 0, void 0, e.id),
                  })),
          (0, n.jsxs)(n.Fragment, { children: [e, "page" === ey && tP()] })
        )
      }
      function tP() {
        let e = te.data
        if (!e || te.isError) return null
        let t = "modal" === ey && e.total > eG,
          a = e.offset > 0,
          r = e.items.length ? e.offset + e.items.length : 0,
          i = r > 0 && r < e.total
        return a || i
          ? (0, n.jsxs)("div", {
              className: "flex flex-wrap items-center gap-2",
              children: [
                t &&
                  (0, n.jsx)("span", {
                    "aria-live": "polite",
                    className: "me-auto text-sm text-secondary",
                    children: (0, n.jsx)(f.A, {
                      id: "codex.joinApproval.modal.pageRange",
                      defaultMessage: "{start, number}\u2013{end, number} of {total, number} requests",
                      values: { start: r > 0 ? e.offset + 1 : 0, end: r, total: e.total },
                    }),
                  }),
                (t || a) &&
                  (0, n.jsx)(w.$, {
                    size: "dialogAction",
                    color: "ghost",
                    disabled: ta || !a,
                    onClick: () => {
                      ;(tM("previous_page"), eB(Math.max(0, e.offset - eG)))
                    },
                    children: eA(ea.previous),
                  }),
                (t || i) &&
                  (0, n.jsx)(w.$, {
                    size: "dialogAction",
                    color: "ghost",
                    disabled: ta || !i,
                    onClick: () => {
                      ;(tM("next_page"), eB(e.offset + eG))
                    },
                    children: eA(ea.next),
                  }),
              ],
            })
          : null
      }
      let tO = eO && !ez && (te.data?.total ?? 0) > 0,
        tR = function () {
          let e = {
            color: "primary",
            size: "dialogAction",
            disabled: e8,
            loading: "primary" === e7,
            "aria-busy": "primary" === e7,
          }
          return t_
            ? (0, n.jsx)(w.$, {
                color: "primary",
                size: "dialogAction",
                loading: !0,
                children: eA("all" === ef ? E.J.acceptAll : E.J.accept),
              })
            : eO && tw && e2
              ? (0, n.jsx)(w.$, { ...e, onClick: () => void tc(e2.target), children: eA(ea.retry) })
              : eO && "modal" === ey && (te.data?.items.length ?? 0) > 0
                ? (0, n.jsx)(w.$, {
                    ...e,
                    type: "submit",
                    color: "chatgptPrimary",
                    size: "formAction",
                    className: "w-full",
                    disabled: ta || 0 === tn.size,
                    children: eA(ea.modalApprove, { count: tn.size }),
                  })
                : eO && "page" === ey && eU.size > 0
                  ? (0, n.jsx)(w.$, {
                      ...e,
                      onClick: () => {
                        let e = [...eU.values()]
                        tc(1 === e.length ? e[0] : e)
                      },
                      children: eA(ea.acceptSelected, { count: eU.size }),
                    })
                  : "page" === ey && tO
                    ? (0, n.jsx)(w.$, {
                        ...e,
                        onClick: () => void tc("all"),
                        children: eA(ea.acceptAllWithCount, { count: te.data?.total }),
                      })
                    : eO && te.isError
                      ? (0, n.jsx)(w.$, {
                          color: "primary",
                          size: "dialogAction",
                          loading: te.isFetching,
                          disabled: e8,
                          onClick: () => void te.refetch(),
                          children: eA(ea.retry),
                        })
                      : (0, n.jsx)(w.$, {
                          color: "secondary",
                          size: "dialogAction",
                          disabled: e8,
                          onClick: eg,
                          children: eA(ea.close),
                        })
        },
        tD = "modal" === ey ? ea.modalTitle : ea.title
      ei[41] !== eA || ei[42] !== tD ? ((Z = eA(tD)), (ei[41] = eA), (ei[42] = tD), (ei[43] = Z)) : (Z = ei[43])
      let tE = Z
      if (t_) {
        let e,
          t = "all" === ef ? E.J.acceptAll : E.J.accept
        ;(ei[44] !== eA || ei[45] !== t ? ((e = eA(t)), (ei[44] = eA), (ei[45] = t), (ei[46] = e)) : (e = ei[46]),
          (tE = e))
      } else if (eW && eO) {
        let e
        ;(ei[47] !== tk || ei[48] !== eA
          ? ((e = eA(ea.checkout, { count: tk })), (ei[47] = tk), (ei[48] = eA), (ei[49] = e))
          : (e = ei[49]),
          (tE = e))
      }
      let tT = eO && e2?.type === "pending" ? e2.operation : void 0,
        tL = !eO && (0, n.jsx)("p", { children: eA(ea.unavailable) }),
        tz =
          eO &&
          !t_ &&
          (0, n.jsxs)(n.Fragment, {
            children: [
              e2 &&
                (0, n.jsx)("p", {
                  role: "status",
                  children: eA(ea[e2.type], { email: (0, D.uH)(e2.target) ? e2.target.email_address : void 0 }),
                }),
              tT &&
                e2 &&
                (0, n.jsx)(R._2, {
                  owner: eC,
                  operation: tT,
                  onSelect: (e) => void tc(e2.target, void 0, { attemptId: tT.attemptId, id: e }),
                }),
              !eW &&
                "page" === ey &&
                (0, n.jsx)(C.s, {
                  id: eE,
                  variant: "settings",
                  label: eA(ea.search),
                  placeholder: eA(ea.search),
                  searchQuery: eT,
                  onSearchQueryChange: (e) => {
                    ;(eB(0), eL(e))
                  },
                  disabled: e8,
                }),
              !tb &&
                (!eh || eW) &&
                (function () {
                  if (eW && tg) {
                    let e = (0, D.uH)(eW.target)
                      ? (0, n.jsx)("p", {
                          children: eA(ea.detail, {
                            email: eW.target.email_address,
                            tier: eW.target.seat_type ?? "default",
                          }),
                        })
                      : (0, n.jsxs)(n.Fragment, {
                          children: [
                            (0, n.jsx)("p", { children: eA(ea.bulkDetail, { count: eW.requests.length }) }),
                            Array.isArray(eW.target) &&
                              (0, n.jsx)("ul", {
                                "aria-label": eA(ea.selectedPeople),
                                className: "mt-2 max-h-24 overflow-y-auto text-secondary",
                                children: eW.requests.map(eo),
                              }),
                            (0, n.jsxs)("ul", {
                              className: "mt-2",
                              children: [
                                eW.shortfall.standard > 0 &&
                                  (0, n.jsx)("li", {
                                    children: eA(ea.standardSeats, { count: eW.shortfall.standard }),
                                  }),
                                eW.shortfall.premium > 0 &&
                                  (0, n.jsx)("li", { children: eA(ea.premiumSeats, { count: eW.shortfall.premium }) }),
                              ],
                            }),
                          ],
                        })
                    return tw
                      ? (0, n.jsxs)(n.Fragment, { children: [e, (0, n.jsx)(R.aj, { quote: tg })] })
                      : (0, n.jsx)(R.qJ, {
                          owner: eC,
                          quote: tg,
                          seatCount: tk,
                          additions: eW.shortfall,
                          heading: (0, n.jsx)(A.L3, { children: eA(ea.additionalSeats, { count: tk }) }),
                          description: (0, n.jsx)(A.rr, { children: eA(ea.additionalSeatsDetail, { count: tk }) }),
                          onClose: tN,
                          telemetry: {
                            metrics: (0, g.dj)(ej),
                            logger: ej.get(M.YV),
                            entry: ew,
                            flowId: eW.attempt.flow_id,
                          },
                          confirmLabel: eA(ea.modalConfirm),
                          busy: e8,
                          billingBusy: "billing" === e7,
                          onBack: tq,
                          navigationLabel:
                            ex || eh
                              ? void 0
                              : (0, n.jsx)(f.A, {
                                  id: "codex.joinApproval.checkout.navigation.viewRequests",
                                  defaultMessage: "View requests",
                                }),
                          onConfirm: (e) => {
                            ;(eh?.onAction("CONFIRM_PURCHASE_CLICKED"), tc(eW.target, { ...eW, paymentMethodId: e }))
                          },
                          onManageBilling: () => void tC(),
                        })
                  }
                  return tI()
                })(),
            ],
          })
      ei[50] !== tt || ei[51] !== tL || ei[52] !== tz
        ? ((Y = (0, n.jsxs)("div", {
            "aria-busy": tt,
            className: "flex min-w-0 flex-col gap-4 text-form-body",
            children: [tL, tz],
          })),
          (ei[50] = tt),
          (ei[51] = tL),
          (ei[52] = tz),
          (ei[53] = Y))
        : (Y = ei[53])
      let tF = Y,
        tU =
          eO &&
          tj &&
          (0, n.jsx)(w.$, {
            color: "secondary",
            size: "dialogAction",
            loading: "billing" === e7,
            disabled: e8,
            onClick: () => void tC(),
            children: eA(ea.billing),
          }),
        tK =
          eO &&
          (tw || ty || te.isError) &&
          (0, n.jsx)(w.$, {
            size: "dialogAction",
            color: "ghost",
            disabled: e8,
            onClick: () => (0, h.Af)(ep),
            children: eA(ea.settings),
          })
      ;(ei[54] !== tR ? ((X = tR()), (ei[54] = tR), (ei[55] = X)) : (X = ei[55]),
        ei[56] !== tU || ei[57] !== tK || ei[58] !== X
          ? ((et = (0, n.jsxs)(n.Fragment, { children: [tU, tK, X] })),
            (ei[56] = tU),
            (ei[57] = tK),
            (ei[58] = X),
            (ei[59] = et))
          : (et = ei[59]))
      let tH = et,
        tV =
          "page" === ey &&
          (0, n.jsx)("section", {
            "aria-labelledby": eD,
            className: "bg-primary min-h-0 flex-1 overflow-y-auto px-5 py-8 [--thread-content-max-width:60rem] sm:px-8",
            children: (0, n.jsxs)(_.P, {
              children: [
                (0, n.jsx)("h1", { id: eD, className: "heading-lg text-default", children: tA ? eA(ea.title) : tE }),
                tA ? tI() : !t_ && tF,
                !tA && (0, n.jsx)("div", { className: "flex flex-wrap items-center justify-end gap-2", children: tH }),
              ],
            }),
          }),
        t$ = !e8 && !tA,
        tB = eW?.requests ?? e0?.requests
      if (ex && eO && tB && !e2 && !eZ && (!tg || !(0, i.Me)(tg))) {
        let e
        return (
          ei[60] === Symbol.for("react.memo_cache_sentinel") ? ((e = () => eY(!0)), (ei[60] = e)) : (e = ei[60]),
          (0, n.jsx)(U, {
            ...eX,
            requests: tB,
            review: eW,
            currency: e0?.currency,
            canChoosePremium: eI,
            busy: e8,
            onCancel: eg,
            onPaymentMethod: e,
            onChangeSeat: (e, t) => {
              let a = tB.find((t) => t.id === e)
              a &&
                (a.seat_type ?? "default") !== t &&
                tl(a, { seat_type: t }).then(() => tc(tB.map((a) => (a.id === e ? { ...a, seat_type: t } : a))))
            },
            onConfirm: () => {
              tc(tB, eW ?? void 0, void 0, "primary", !eW)
            },
          })
        )
      }
      let tG =
        (!tV || tA) &&
        (0, n.jsx)(A.lG, {
          open: !0,
          size: "large",
          variant: "chatgpt",
          backdrop: ex ? "soft" : void 0,
          contentClassName: "p-0!",
          contentProps: tA ? void 0 : { "aria-describedby": void 0 },
          showDialogClose: t$,
          onOpenChange: (e) => {
            e || e9.current || (tA ? tN() : (tM("close"), eg()))
          },
          children: tA
            ? (0, n.jsxs)(k.R4, { variant: "chatgpt", size: "viewport", children: [eh?.checkoutShown, tF] })
            : (0, n.jsxs)(k.R4, {
                as: "form",
                size: "scrollable",
                className: "p-6",
                onSubmit: (e) => {
                  if ((e.preventDefault(), !e9.current && eO && !tt && tn.size > 0 && !tw)) {
                    let e = [...tn.values()]
                    ;(tM("approve_selected"), tc(1 === e.length ? e[0] : e))
                  }
                },
                children: [
                  (0, n.jsx)(k.OO, {
                    className: "shrink-0",
                    children: (0, n.jsx)(k.c7, { title: (0, n.jsx)(A.L3, { children: tE }) }),
                  }),
                  !t_ &&
                    (0, n.jsx)(
                      k.OO,
                      { className: "min-h-0 overflow-y-auto overscroll-contain", children: tF },
                      te.data?.offset ?? e$,
                    ),
                  (0, n.jsxs)(k.OO, {
                    className: "shrink-0 gap-2",
                    children: [eO && !t_ && !eW && tP(), (0, n.jsx)(k.Es, { expandSingleButton: !1, children: tH })],
                  }),
                ],
              }),
        })
      ei[61] !== tV || ei[62] !== tG
        ? ((en = (0, n.jsxs)(n.Fragment, { children: [tV, tG] })), (ei[61] = tV), (ei[62] = tG), (ei[63] = en))
        : (en = ei[63])
      let tW = en
      if (eh && !eW) {
        let e, t
        ei[64] !== tc || ei[65] !== eh.request
          ? ((e = () => void tc(eh.request)), (ei[64] = tc), (ei[65] = eh.request), (ei[66] = e))
          : (e = ei[66])
        let a = eN?.account.name,
          r = e2?.type
        return (
          ei[67] !== ep ||
          ei[68] !== e8 ||
          ei[69] !== tW ||
          ei[70] !== eg ||
          ei[71] !== eh ||
          ei[72] !== e ||
          ei[73] !== a ||
          ei[74] !== r
            ? ((t = (0, n.jsx)(eh.Preview, {
                ...eh,
                accountId: ep,
                busy: e8,
                approve: e,
                workspaceName: a,
                notice: r,
                onClose: eg,
                children: tW,
              })),
              (ei[67] = ep),
              (ei[68] = e8),
              (ei[69] = tW),
              (ei[70] = eg),
              (ei[71] = eh),
              (ei[72] = e),
              (ei[73] = a),
              (ei[74] = r),
              (ei[75] = t))
            : (t = ei[75]),
          t
        )
      }
      return tW
    }
    function eo(e) {
      return (0, n.jsx)("li", { children: e.email_address }, e.id)
    }
    function es(e) {
      let { id: t } = e
      return t
    }
    function el(e) {
      return e.id
    }
    function ed(e) {
      let { id: t } = e
      return t
    }
    function ec(e) {
      let { id: t } = e
      return t
    }
    function eu(e) {
      return [e.id, e]
    }
  },
  zdJD(e, t, a) {
    let n = (0, a("H5Qk").YK)({
      accept: { id: "codex.joinApproval.acceptInvite", defaultMessage: "Accept invite" },
      acceptAll: { id: "codex.joinApproval.acceptAll", defaultMessage: "Accept all invites" },
    })
    a.d(t, {}, { J: n })
  },
  GEsy(e, t, a) {
    var n = a("niyd"),
      r = a("AApV")
    a.d(
      t,
      {},
      {
        o: function (e, t) {
          let a,
            i,
            o = (0, n.c)(4),
            [s, l] = (0, r.useState)(e)
          return (
            o[0] !== t || o[1] !== e
              ? ((a = () => {
                  let a = window.setTimeout(() => l(e), t)
                  return () => window.clearTimeout(a)
                }),
                (i = [e, t]),
                (o[0] = t),
                (o[1] = e),
                (o[2] = a),
                (o[3] = i))
              : ((a = o[2]), (i = o[3])),
            (0, r.useEffect)(a, i),
            s
          )
        },
      },
    )
  },
}
//# sourceMappingURL=426743.870e50847d.js.map
