export const __rspack_esm_ids = [583168]
export const __webpack_modules__ = {
  VcaB(e, a, t) {
    t.d(
      a,
      {},
      {
        F: { $type: "protobuf_analytics_events.v1.ChatgptCmeHomeEntryClicked" },
        k: { $type: "protobuf_analytics_events.v1.ChatgptCmeClaimSubmitted" },
      },
    )
  },
  yKpL(e, a, t) {
    t.d(a, { z: () => o })
    var l = t("alUj"),
      s = t("on57"),
      n = t("OdeM"),
      i = t("AApV")
    let r = (0, i.createContext)(null),
      o = ({
        onChange: e,
        children: a,
        className: t,
        direction: o = "row",
        variant: c = "default",
        disabled: d = !1,
        __isWidget: m,
        ...u
      }) => {
        let x = (0, i.useMemo)(() => ({ disabled: d, direction: o, variant: c }), [d, o, c])
        return (0, l.jsx)(r, {
          value: x,
          children: (0, l.jsx)(n.Root, {
            className: (0, s.A)("RadioGroup-cbcdqn", t),
            "data-direction": o,
            "data-variant": c,
            orientation: "list" === c ? "vertical" : void 0,
            "data-w-component": m ? "radio-group" : void 0,
            onValueChange: e,
            disabled: d,
            ...u,
            children: a,
          }),
        })
      }
    o.Item = ({ value: e, disabled: a = !1, id: t, required: o, children: c, className: d, block: m = !1, ...u }) => {
      let { disabled: x, variant: p } = (() => {
          let e = (0, i.use)(r)
          if (!e) throw Error("RadioGroup components must be wrapped in <RadioGroup />")
          return e
        })(),
        g = x || a,
        f = (0, i.useId)(),
        h = t ?? `${e}-${f}`
      return (0, l.jsx)("div", {
        className: "RadioOptionWrapper-SwCbCs",
        "data-variant": p,
        ...u,
        children: (0, l.jsxs)("label", {
          htmlFor: h,
          className: (0, s.A)("RadioLabel-hAPNWr", d),
          "data-disabled": g ? "" : void 0,
          "data-block": m ? "" : void 0,
          "data-variant": p,
          onMouseDown: (e) => {
            !e.defaultPrevented && e.detail > 1 && e.preventDefault()
          },
          children: [
            (0, l.jsx)("div", {
              className: "RadioIndicatorWrapper-GNb9bM",
              children: (0, l.jsx)(n.Item, {
                id: h,
                value: e,
                disabled: g,
                required: o,
                className: "RadioItem-qSZK7e",
                children: (0, l.jsx)(n.Indicator, { className: "RadioIndicator-sNlzaK" }),
              }),
            }),
            c,
          ],
        }),
      })
    }
  },
  Y9i8(e, a, t) {
    var l = t("alUj"),
      s = t("niyd"),
      n = t("on57"),
      i = t("nucZ"),
      r = t("AApV")
    t.d(
      a,
      {},
      {
        q: function (e) {
          let a,
            t,
            o,
            c,
            d = (0, s.c)(23),
            { ariaLabel: m, className: u, options: x, selectedId: p, animateSelection: g, size: f, onSelect: h } = e,
            v = void 0 === g || g,
            b = void 0 === f ? "default" : f,
            y = (0, r.useId)(),
            j =
              "compact" === b
                ? "inline-grid gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5"
                : "bg-text/10 inline-grid gap-1 rounded-2xl p-1"
          d[0] !== u || d[1] !== j ? ((a = (0, n.A)(j, u)), (d[0] = u), (d[1] = j), (d[2] = a)) : (a = d[2])
          let C = `repeat(${x.length}, minmax(0, 1fr))`
          if (
            (d[3] !== C ? ((t = { gridTemplateColumns: C }), (d[3] = C), (d[4] = t)) : (t = d[4]),
            d[5] !== v || d[6] !== y || d[7] !== h || d[8] !== x || d[9] !== p || d[10] !== b)
          ) {
            let e
            ;(d[12] !== v || d[13] !== y || d[14] !== h || d[15] !== p || d[16] !== b
              ? ((e = (e) => {
                  let a = e.id === p
                  return (0, l.jsxs)(
                    "button",
                    {
                      className: (0, n.A)(
                        "cursor-interaction relative isolate min-w-0 transition-transform duration-basic active:scale-[0.98]",
                        "compact" === b
                          ? "flex h-6 items-center justify-center rounded-lg px-2 py-0 text-xs leading-4 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
                          : "rounded-xl px-3 py-1.5 text-sm font-medium",
                        a ? ("compact" === b && "text-default") || "text-black" : "text-secondary",
                      ),
                      type: "button",
                      "aria-label": e.ariaLabel,
                      "aria-pressed": a,
                      onClick: () => {
                        h(e.id)
                      },
                      children: [
                        a
                          ? (0, l.jsx)(i.P.span, {
                              layoutId: v ? y : void 0,
                              className:
                                "compact" === b
                                  ? "absolute inset-0 -z-10 rounded-lg bg-surface shadow-sm"
                                  : "absolute inset-0 -z-10 rounded-xl bg-white shadow-sm",
                              transition: { type: "spring", duration: 0.28, bounce: 0 },
                            })
                          : null,
                        e.label,
                      ],
                    },
                    e.id,
                  )
                }),
                (d[12] = v),
                (d[13] = y),
                (d[14] = h),
                (d[15] = p),
                (d[16] = b),
                (d[17] = e))
              : (e = d[17]),
              (o = x.map(e)),
              (d[5] = v),
              (d[6] = y),
              (d[7] = h),
              (d[8] = x),
              (d[9] = p),
              (d[10] = b),
              (d[11] = o))
          } else o = d[11]
          return (
            d[18] !== m || d[19] !== a || d[20] !== t || d[21] !== o
              ? ((c = (0, l.jsx)("div", { className: a, role: "group", "aria-label": m, style: t, children: o })),
                (d[18] = m),
                (d[19] = a),
                (d[20] = t),
                (d[21] = o),
                (d[22] = c))
              : (c = d[22]),
            c
          )
        },
      },
    )
  },
  okCa(e, a, t) {
    var l = t("alUj"),
      s = t("niyd"),
      n = t("on57"),
      i = t("AApV"),
      r = t("VsZQ"),
      o = t("wUG1"),
      c = t("BrXf"),
      d = t("bVeK"),
      m = t("UxN3")
    t.d(
      a,
      {},
      {
        s: function (e) {
          let a,
            t,
            u,
            x,
            p,
            g,
            f,
            h,
            v,
            b = (0, s.c)(74),
            {
              id: y,
              inputRef: j,
              className: C,
              "aria-activedescendant": N,
              "aria-autocomplete": w,
              "aria-controls": A,
              "aria-expanded": _,
              autoFocus: M,
              clearLabel: S,
              disabled: k,
              inputKey: I,
              inputRole: T,
              isClearable: P,
              label: O,
              maxLength: E,
              onFocus: B,
              onInput: R,
              onKeyDown: L,
              onSearchQueryChange: $,
              placeholder: z,
              readOnly: U,
              searchQuery: q,
              toolbarIconTone: F,
              statusIndicator: D,
              trailingControl: G,
              variant: Y,
            } = e,
            H = void 0 === P || P,
            W = void 0 === F ? "secondary" : F,
            K = void 0 === Y ? "default" : Y,
            V = (0, r.A)(),
            Z = (0, i.useRef)(null),
            Q = j ?? Z,
            X = "plugin-search" === K,
            J =
              "settings-dialog" === K ||
              "catalog-compact" === K ||
              "toolbar" === K ||
              "toolbar-action" === K ||
              "toolbar-compact" === K,
            ee = X && "rounded-full border border-primary-outline",
            ea = X && "h-8 bg-transparent text-sm leading-5 browser:h-9",
            et =
              ("default" === K || "settings" === K) &&
              "h-page-search gap-2 border border-primary-outline bg-page-search px-2.5",
            el = "default" === K && "rounded-full",
            es = "settings" === K && "rounded-button-toolbar",
            en = J && "gap-2 border border-primary-outline bg-transparent text-sm leading-5",
            ei = J && "catalog-compact" !== K && "rounded-full px-3",
            er = "catalog-compact" === K && "h-9 rounded-xl px-2",
            eo = "toolbar" === K && "h-9",
            ec = "settings-dialog" === K && "h-10",
            ed = "toolbar-action" === K && "h-token-button-composer",
            em = "toolbar-compact" === K && "h-8 browser:h-9",
            eu =
              "sidebar" === K &&
              "sidebar-item h-[var(--height-token-row)] bg-background-secondary-soft-alpha pe-[var(--padding-row-cell-x,var(--padding-row-x))]",
            ex = "sidebar-header" === K && "h-9 shrink-0 gap-2 rounded-full bg-background-secondary-soft-alpha px-3",
            ep = "catalog" === K && "h-14 gap-3 rounded-xl border border-primary-outline bg-surface px-5",
            eg =
              "catalog-filter" === K && "h-12 gap-3 rounded-xl border border-primary-outline bg-surface-secondary px-4",
            ef =
              "discovery" === K &&
              "h-12.5 gap-2 rounded-full border border-primary-outline bg-surface-card px-3 text-sm leading-5"
          b[0] !== C ||
          b[1] !== ei ||
          b[2] !== er ||
          b[3] !== eo ||
          b[4] !== ec ||
          b[5] !== ed ||
          b[6] !== em ||
          b[7] !== eu ||
          b[8] !== ex ||
          b[9] !== ep ||
          b[10] !== eg ||
          b[11] !== ef ||
          b[12] !== ee ||
          b[13] !== ea ||
          b[14] !== et ||
          b[15] !== el ||
          b[16] !== es ||
          b[17] !== en
            ? ((a = (0, n.A)(
                "no-drag flex items-center py-0 text-base leading-[18px]",
                ee,
                ea,
                et,
                el,
                es,
                en,
                ei,
                er,
                eo,
                ec,
                ed,
                em,
                eu,
                ex,
                ep,
                eg,
                ef,
                C,
              )),
              (b[0] = C),
              (b[1] = ei),
              (b[2] = er),
              (b[3] = eo),
              (b[4] = ec),
              (b[5] = ed),
              (b[6] = em),
              (b[7] = eu),
              (b[8] = ex),
              (b[9] = ep),
              (b[10] = eg),
              (b[11] = ef),
              (b[12] = ee),
              (b[13] = ea),
              (b[14] = et),
              (b[15] = el),
              (b[16] = es),
              (b[17] = en),
              (b[18] = a))
            : (a = b[18])
          let eh = "sidebar-header" === K || void 0
          ;(b[19] !== X || b[20] !== J || b[21] !== W || b[22] !== K
            ? ((t =
                "sidebar" === K
                  ? (0, l.jsx)(c.B, { icon: (0, l.jsx)(o.A, { className: "icon-sm text-secondary" }) })
                  : (0, l.jsxs)("span", {
                      className: (0, n.A)("flex shrink-0 items-center justify-center", X && "aspect-square h-full"),
                      children: [
                        J &&
                          (0, l.jsx)(m.b5, {
                            icon: { 16: d.QmT, 20: d.zcw },
                            className: "tertiary" === W ? "text-tertiary" : "text-secondary",
                          }),
                        "discovery" === K && (0, l.jsx)(d.zcw, {}),
                        !J &&
                          "discovery" !== K &&
                          ("sidebar-header" === K || X
                            ? (0, l.jsx)(d.QmT, { className: "text-secondary" })
                            : (0, l.jsx)(o.A, { className: "icon-sm text-secondary" })),
                      ],
                    })),
              (b[19] = X),
              (b[20] = J),
              (b[21] = W),
              (b[22] = K),
              (b[23] = t))
            : (t = b[23]),
            b[24] !== y || b[25] !== O
              ? ((u = (0, l.jsx)("label", { className: "sr-only", htmlFor: y, children: O })),
                (b[24] = y),
                (b[25] = O),
                (b[26] = u))
              : (u = b[26]))
          let ev = "discovery" === K ? "placeholder:text-default" : "placeholder:text-tertiary",
            eb = J || X || "discovery" === K ? "text-sm leading-5" : "text-base leading-[18px]",
            ey = "discovery" === K && "tracking-[-0.15px] max-md:text-base"
          return (
            b[27] !== ev || b[28] !== eb || b[29] !== ey
              ? ((x = (0, n.A)(
                  "min-w-0 flex-1 bg-transparent text-default outline-none select-text [&::placeholder]:select-none",
                  ev,
                  eb,
                  ey,
                )),
                (b[27] = ev),
                (b[28] = eb),
                (b[29] = ey),
                (b[30] = x))
              : (x = b[30]),
            b[31] !== $
              ? ((p = (e) => {
                  $(e.target.value)
                }),
                (b[31] = $),
                (b[32] = p))
              : (p = b[32]),
            b[33] !== N ||
            b[34] !== w ||
            b[35] !== A ||
            b[36] !== _ ||
            b[37] !== M ||
            b[38] !== k ||
            b[39] !== y ||
            b[40] !== I ||
            b[41] !== T ||
            b[42] !== E ||
            b[43] !== B ||
            b[44] !== R ||
            b[45] !== L ||
            b[46] !== z ||
            b[47] !== U ||
            b[48] !== Q ||
            b[49] !== q ||
            b[50] !== x ||
            b[51] !== p
              ? ((g = (0, l.jsx)(
                  "input",
                  {
                    "aria-activedescendant": N,
                    "aria-autocomplete": w,
                    "aria-controls": A,
                    "aria-expanded": _,
                    autoFocus: M,
                    id: y,
                    ref: Q,
                    className: x,
                    autoComplete: "off",
                    disabled: k,
                    maxLength: E,
                    readOnly: U,
                    role: T,
                    type: "text",
                    value: q,
                    onChange: p,
                    onFocus: B,
                    onInput: R,
                    onKeyDown: L,
                    placeholder: z,
                  },
                  I,
                )),
                (b[33] = N),
                (b[34] = w),
                (b[35] = A),
                (b[36] = _),
                (b[37] = M),
                (b[38] = k),
                (b[39] = y),
                (b[40] = I),
                (b[41] = T),
                (b[42] = E),
                (b[43] = B),
                (b[44] = R),
                (b[45] = L),
                (b[46] = z),
                (b[47] = U),
                (b[48] = Q),
                (b[49] = q),
                (b[50] = x),
                (b[51] = p),
                (b[52] = g))
              : (g = b[52]),
            b[53] !== S ||
            b[54] !== k ||
            b[55] !== V ||
            b[56] !== H ||
            b[57] !== X ||
            b[58] !== $ ||
            b[59] !== Q ||
            b[60] !== q ||
            b[61] !== K
              ? ((f =
                  H && q.length > 0
                    ? (0, l.jsx)("button", {
                        disabled: k,
                        "aria-label":
                          S ?? V.formatMessage({ id: "skills.pageSearchInput.clear", defaultMessage: "Clear search" }),
                        className: (0, n.A)(
                          "flex shrink-0 cursor-interaction items-center justify-center text-secondary hover:text-default",
                          "sidebar" === K && "size-6",
                          X && "aspect-square h-full rounded-full",
                        ),
                        type: "button",
                        onClick: () => {
                          ;(Q.current?.focus(), $(""))
                        },
                        children: (0, l.jsx)(d.YwO, {}),
                      })
                    : null),
                (b[53] = S),
                (b[54] = k),
                (b[55] = V),
                (b[56] = H),
                (b[57] = X),
                (b[58] = $),
                (b[59] = Q),
                (b[60] = q),
                (b[61] = K),
                (b[62] = f))
              : (f = b[62]),
            b[63] !== G
              ? ((h = null == G ? null : (0, l.jsx)("div", { className: "flex shrink-0 items-center", children: G })),
                (b[63] = G),
                (b[64] = h))
              : (h = b[64]),
            b[65] !== D ||
            b[66] !== a ||
            b[67] !== eh ||
            b[68] !== t ||
            b[69] !== u ||
            b[70] !== g ||
            b[71] !== f ||
            b[72] !== h
              ? ((v = (0, l.jsxs)("div", {
                  className: a,
                  "data-sidebar-header-search": eh,
                  children: [t, u, g, D, f, h],
                })),
                (b[65] = D),
                (b[66] = a),
                (b[67] = eh),
                (b[68] = t),
                (b[69] = u),
                (b[70] = g),
                (b[71] = f),
                (b[72] = h),
                (b[73] = v))
              : (v = b[73]),
            v
          )
        },
      },
    )
  },
  YhpF(e, a, t) {
    var l = t("alUj"),
      s = t("niyd"),
      n = t("ibLK"),
      i = t("PkPj")
    let r = { contentWidth: "browse", headerTopInset: "catalog", wrapActionsAtNarrowWidth: !0 }
    function o(e) {
      let a,
        t,
        n,
        r,
        o,
        c,
        d,
        m = (0, s.c)(15)
      m[0] !== e
        ? (({ contentWidth: n, headerTopInset: r, search: t, title: o, ...a } = e),
          (m[0] = e),
          (m[1] = a),
          (m[2] = t),
          (m[3] = n),
          (m[4] = r),
          (m[5] = o))
        : ((a = m[1]), (t = m[2]), (n = m[3]), (r = m[4]), (o = m[5]))
      let u = void 0 === n ? "directory" : n,
        x = void 0 === r ? "product" : r,
        p = null != o || null != a.headerAction ? "sticky" : "none"
      return (
        m[6] !== t ? ((c = t && { ...t, variant: "toolbar-compact" }), (m[6] = t), (m[7] = c)) : (c = m[7]),
        m[8] !== u || m[9] !== x || m[10] !== a || m[11] !== p || m[12] !== c || m[13] !== o
          ? ((d = (0, l.jsx)(i.Ql, {
              ...a,
              expandSearchWhenWrapped: !0,
              contentWidth: u,
              headerPlacement: p,
              headerTopInset: x,
              search: c,
              title: o,
            })),
            (m[8] = u),
            (m[9] = x),
            (m[10] = a),
            (m[11] = p),
            (m[12] = c),
            (m[13] = o),
            (m[14] = d))
          : (d = m[14]),
        d
      )
    }
    t.d(
      a,
      {},
      {
        d: o,
        l: function (e) {
          let a,
            t = (0, s.c)(3)
          return (
            (0, n.U)(null),
            t[0] !== r || t[1] !== e
              ? ((a = (0, l.jsx)(o, { ...r, ...e })), (t[0] = r), (t[1] = e), (t[2] = a))
              : (a = t[2]),
            a
          )
        },
      },
    )
  },
  PkPj(e, a, t) {
    var l = t("alUj"),
      s = t("niyd"),
      n = t("on57"),
      i = t("HgnK"),
      r = t("nucZ"),
      o = t("gLTP"),
      c = t("fo2r"),
      d = t("AApV"),
      m = t("wD9O"),
      u = t("khOd"),
      x = t("HgLj"),
      p = t("MCtJ"),
      g = t("I7bK"),
      f = t("okCa"),
      h = t("DiyT")
    let v = { widthClassName: "max-w-page-extra-wide", padding: "px-panel px-6 lg:px-12" },
      b = {
        directory: { widthClassName: "max-w-[calc(768px+var(--padding-panel)*2)]", padding: "px-4 md:px-panel" },
        extraWide: v,
        browse: v,
        full: { widthClassName: "max-w-none", padding: "px-6" },
        wide: { widthClassName: "max-w-5xl", padding: "px-panel" },
      }
    function y() {
      return document.activeElement
    }
    function j(e, a, t) {
      let l = a.getBoundingClientRect().top - e.getBoundingClientRect().top,
        s = (0, m.Ud)(Math.max(0, -l), t)
      return (a.style.setProperty("--header-background-top-inset", `${s}px`), l)
    }
    function C(e) {
      let a,
        t,
        i = (0, s.c)(7),
        { children: r, inset: o, wrap: c, variant: d } = e,
        m = void 0 === o || o,
        u = void 0 !== c && c,
        x = "directory" === (void 0 === d ? "default" : d) ? "pb-4" : "pb-2"
      return (
        i[0] !== m || i[1] !== x || i[2] !== u
          ? ((a = (0, n.A)("flex items-center justify-between gap-4", x, { "flex-wrap": u, "px-3": m })),
            (i[0] = m),
            (i[1] = x),
            (i[2] = u),
            (i[3] = a))
          : (a = i[3]),
        i[4] !== r || i[5] !== a
          ? ((t = (0, l.jsx)("div", { className: a, children: r })), (i[4] = r), (i[5] = a), (i[6] = t))
          : (t = i[6]),
        t
      )
    }
    t.d(
      a,
      { J1: () => h.J1 },
      {
        Ql: function (e) {
          let a,
            t,
            v,
            N,
            w,
            A,
            _,
            M,
            S,
            k,
            I,
            T,
            P,
            O,
            E,
            B,
            R,
            L,
            $,
            z,
            U,
            q,
            F,
            D,
            G,
            Y,
            H,
            W,
            K,
            V,
            Z,
            Q,
            X,
            J = (0, s.c)(142),
            {
              collapseHeaderOnScroll: ee,
              expandSearchWhenWrapped: ea,
              banner: et,
              bannerAfterHeader: el,
              bannerPlacement: es,
              children: en,
              contentClassName: ei,
              contentWidth: er,
              controls: eo,
              headerAction: ec,
              headerPlacement: ed,
              headerTopInset: em,
              horizontalPaddingClassName: eu,
              inlineNavigation: ex,
              balanceScrollbarGutter: ep,
              navigation: eg,
              pageActions: ef,
              scrollContainerRef: eh,
              search: ev,
              searchContent: eb,
              searchToolbar: ey,
              subtitle: ej,
              title: eC,
              wrapActionsAtNarrowWidth: eN,
            } = e,
            ew = void 0 !== ea && ea,
            eA = void 0 === es ? "inset" : es,
            e_ = void 0 !== ep && ep,
            eM = (0, c.Ul)(u.GB),
            eS = (0, m.dz)(),
            ek = eM ? "pb-4" : "pb-panel",
            { widthClassName: eI, padding: eT } = b[er]
          J[0] !== er || J[1] !== eu || J[2] !== eT || J[3] !== eM
            ? ((a =
                eu ??
                (eM && "browse" === er
                  ? "[--page-content-gutter:--spacing(12)] px-(--page-content-gutter)"
                  : (0, n.A)(eT, { "[[data-app-shell-compact-page-gutter=true]_&]:px-7.5": eM && "full" !== er }))),
              (J[0] = er),
              (J[1] = eu),
              (J[2] = eT),
              (J[3] = eM),
              (J[4] = a))
            : (a = J[4])
          let eP = a,
            [eO] = (0, d.useState)(y),
            [eE, eB] = (0, d.useState)(!1),
            eR = (0, d.useRef)(null),
            eL = (0, d.useRef)(null),
            e$ = (0, d.useRef)(null)
          J[5] !== eh ? ((t = (0, x.P)(eR, eh)), (J[5] = eh), (J[6] = t)) : (t = J[6])
          let ez = t,
            eU = document.activeElement,
            eq = "none" !== ed
          J[7] !== ed || J[8] !== ex || J[9] !== eE
            ? ((v = { contentInset: "when-present" }),
              (w = (N = "inline" === ed) && null != ex),
              N && ((v.background = "header"), (v.divider = eE ? "header" : void 0), (v.hideContentFade = !0)),
              (J[7] = ed),
              (J[8] = ex),
              (J[9] = eE),
              (J[10] = v),
              (J[11] = N),
              (J[12] = w))
            : ((v = J[10]), (N = J[11]), (w = J[12]))
          let eF = null != ev || null != eb,
            eD = "sticky" === ed,
            eG = eD && void 0 !== ee && ee,
            eY = null != eg || null != ef,
            eH = eD || N,
            eW = eD || w,
            eK = (0, i.I)()
          J[13] !== eK ? ((A = eK ? { duration: 0 } : g.m9), (J[13] = eK), (J[14] = A)) : (A = J[14])
          let eV = A,
            eZ = ev?.autoFocus ?? (null == eU || eU === document.body || eU === document.documentElement || eU === eO)
          J[15] !== ev || J[16] !== eb || J[17] !== eZ
            ? ((_ =
                eb ??
                (null == ev
                  ? null
                  : (0, l.jsx)(f.s, { ...ev, autoFocus: eZ, className: (0, n.A)("min-w-0 flex-1", ev.className) }))),
              (J[15] = ev),
              (J[16] = eb),
              (J[17] = eZ),
              (J[18] = _))
            : (_ = J[18])
          let eQ = _
          ;(J[19] !== eD || J[20] !== eM || J[21] !== eS
            ? ((M = () => {
                let e = eR.current,
                  a = eL.current
                if (!eM || !eD || null == e || null == a) return
                let t = new ResizeObserver(() => {
                  j(e, a, eS)
                })
                return (
                  t.observe(e),
                  t.observe(a),
                  () => {
                    ;(t.disconnect(), a.style.removeProperty("--header-background-top-inset"))
                  }
                )
              }),
              (S = [eM, eD, eS]),
              (J[19] = eD),
              (J[20] = eM),
              (J[21] = eS),
              (J[22] = M),
              (J[23] = S))
            : ((M = J[22]), (S = J[23])),
            (0, d.useLayoutEffect)(M, S),
            J[24] !== et || J[25] !== eA || J[26] !== eP || J[27] !== eI
              ? ((k =
                  null == et
                    ? null
                    : (0, l.jsx)("div", {
                        className: (0, n.A)("w-full empty:hidden", "inset" === eA && ["mx-auto pt-panel", eI, eP]),
                        children: et,
                      })),
                (J[24] = et),
                (J[25] = eA),
                (J[26] = eP),
                (J[27] = eI),
                (J[28] = k))
              : (k = J[28]))
          let eX = k,
            eJ = void 0 !== el && el && eH
          J[29] !== eY || J[30] !== eD || J[31] !== eg || J[32] !== ef
            ? ((I = eY
                ? (0, l.jsxs)(C, {
                    inset: !eD,
                    wrap: eD,
                    children: [eg, null == ef ? null : (0, l.jsx)("div", { className: "ms-auto", children: ef })],
                  })
                : null),
              (J[29] = eY),
              (J[30] = eD),
              (J[31] = eg),
              (J[32] = ef),
              (J[33] = I))
            : (I = J[33])
          let e0 = I
          J[34] !== eD || J[35] !== eG || J[36] !== eM || J[37] !== eS
            ? ((T = function (e) {
                let a = eL.current,
                  t = e$.current
                if (eG && !eM && null != a && null != t) {
                  let e = a.getBoundingClientRect()
                  a.style.setProperty(
                    "--header-scroll-overlap",
                    `${Math.max(0, ((e.bottom - t.getBoundingClientRect().top) * a.offsetHeight) / e.height + parseFloat(getComputedStyle(a).marginBottom))}px`,
                  )
                }
                if (eM && eD && null != a) {
                  let t = j(e.currentTarget, a, eS)
                  eB(e.currentTarget.scrollTop > 0 && t <= parseFloat(getComputedStyle(a).top))
                } else eB(e.currentTarget.scrollTop > 0)
              }),
              (J[34] = eD),
              (J[35] = eG),
              (J[36] = eM),
              (J[37] = eS),
              (J[38] = T))
            : (T = J[38])
          let e1 = T
          J[39] !== eG || J[40] !== ej || J[41] !== eC
            ? ((P = function (e) {
                return (0, l.jsxs)(l.Fragment, {
                  children: [
                    (0, l.jsx)("h1", {
                      className: (0, n.A)(e, "browser:max-md:text-lg browser:max-md:font-medium"),
                      children: eC,
                    }),
                    null == ej
                      ? null
                      : (0, l.jsx)("div", {
                          className: (0, n.A)(
                            "text-base leading-6 text-secondary browser:max-md:hidden",
                            eG && "max-w-lg",
                          ),
                          children: ej,
                        }),
                  ],
                })
              }),
              (J[39] = eG),
              (J[40] = ej),
              (J[41] = eC),
              (J[42] = P))
            : (P = J[42])
          let e2 = P
          if (
            J[43] !== e_ ||
            J[44] !== eJ ||
            J[45] !== eX ||
            J[46] !== eP ||
            J[47] !== er ||
            J[48] !== eo ||
            J[49] !== ew ||
            J[50] !== e1 ||
            J[51] !== eH ||
            J[52] !== eq ||
            J[53] !== eY ||
            J[54] !== eF ||
            J[55] !== eD ||
            J[56] !== ec ||
            J[57] !== v ||
            J[58] !== em ||
            J[59] !== ex ||
            J[60] !== N ||
            J[61] !== eW ||
            J[62] !== eE ||
            J[63] !== ez ||
            J[64] !== e0 ||
            J[65] !== w ||
            J[66] !== e2 ||
            J[67] !== eQ ||
            J[68] !== ey ||
            J[69] !== eG ||
            J[70] !== eM ||
            J[71] !== eC ||
            J[72] !== eI ||
            J[73] !== eN
          ) {
            ;((O = p.bn),
              (D = v),
              J[85] !== eq || J[86] !== eM
                ? ((F = eq
                    ? "contents"
                    : (0, n.A)(
                        "relative flex h-full min-h-0 flex-1 flex-col",
                        eM ? "browser:max-md:pt-[var(--height-toolbar)]" : "max-md:pt-[var(--height-toolbar)]",
                      )),
                  (J[85] = eq),
                  (J[86] = eM),
                  (J[87] = F))
                : (F = J[87]),
              (L = ez),
              ($ = eM || void 0))
            let e = e_ ? "md:[scrollbar-gutter:stable_both-edges]" : "[scrollbar-gutter:stable]"
            ;(J[88] !== e
              ? ((z = (0, n.A)("relative h-full min-h-0 flex-1 overflow-x-hidden overflow-y-auto", e)),
                (J[88] = e),
                (J[89] = z))
              : (z = J[89]),
              (U = !0),
              (q = eH ? e1 : void 0))
            let a = !eq && "h-full"
            ;(J[90] !== a
              ? ((E = (0, n.A)("flex min-h-full w-full flex-col", a)), (J[90] = a), (J[91] = E))
              : (E = J[91]),
              (B = eJ ? null : eX),
              (R = eH
                ? (0, l.jsx)(h.gX, {
                    ref: eL,
                    className: eI,
                    horizontalPaddingClassName: eP,
                    topInset: "full" === er && N && !w ? "large" : em,
                    collapseOnScroll: eG,
                    expandSearchWhenWrapped: ew,
                    wrapActionsAtNarrowWidth: eN,
                    showDivider: eW && eE,
                    sticky: eW,
                    inlineNavigation: w ? ex : void 0,
                    title:
                      null == eC
                        ? null
                        : e2(
                            (0, n.A)(
                              "heading-lg flex min-h-9 items-center text-default",
                              eM && "browser:max-md:min-h-0",
                            ),
                          ),
                    actions: eF ? (0, l.jsx)(h.Tz, { search: eQ, controls: ey, actions: ec }) : ec,
                    navigation:
                      eD && (eY || null != eo)
                        ? (0, l.jsxs)("div", { className: "flex w-full min-w-0 flex-col", children: [e0, eo] })
                        : null,
                  })
                : null),
              (J[43] = e_),
              (J[44] = eJ),
              (J[45] = eX),
              (J[46] = eP),
              (J[47] = er),
              (J[48] = eo),
              (J[49] = ew),
              (J[50] = e1),
              (J[51] = eH),
              (J[52] = eq),
              (J[53] = eY),
              (J[54] = eF),
              (J[55] = eD),
              (J[56] = ec),
              (J[57] = v),
              (J[58] = em),
              (J[59] = ex),
              (J[60] = N),
              (J[61] = eW),
              (J[62] = eE),
              (J[63] = ez),
              (J[64] = e0),
              (J[65] = w),
              (J[66] = e2),
              (J[67] = eQ),
              (J[68] = ey),
              (J[69] = eG),
              (J[70] = eM),
              (J[71] = eC),
              (J[72] = eI),
              (J[73] = eN),
              (J[74] = O),
              (J[75] = E),
              (J[76] = B),
              (J[77] = R),
              (J[78] = L),
              (J[79] = $),
              (J[80] = z),
              (J[81] = U),
              (J[82] = q),
              (J[83] = F),
              (J[84] = D))
          } else
            ((O = J[74]),
              (E = J[75]),
              (B = J[76]),
              (R = J[77]),
              (L = J[78]),
              ($ = J[79]),
              (z = J[80]),
              (U = J[81]),
              (q = J[82]),
              (F = J[83]),
              (D = J[84]))
          let e3 = eJ ? eX : null
          ;(J[92] !== eP || J[93] !== eF || J[94] !== ec || J[95] !== ed || J[96] !== e2 || J[97] !== eV || J[98] !== eI
            ? ((G =
                "page" === ed
                  ? (0, l.jsx)(
                      r.P.div,
                      {
                        animate: { opacity: 1, transform: "translateY(0)" },
                        exit: { opacity: 0, transform: "translateY(-4px)" },
                        initial: { opacity: 0, transform: "translateY(-4px)" },
                        transition: eV,
                        children: (0, l.jsx)("div", {
                          className: (0, n.A)("mx-auto w-full pt-6", eI, !eF && "pb-6", eP),
                          children: (0, l.jsxs)("div", {
                            className: "flex flex-wrap items-center justify-between gap-4",
                            children: [
                              (0, l.jsx)("div", {
                                className: "flex min-w-0 flex-col gap-1",
                                children: e2("heading-lg text-default"),
                              }),
                              null == ec ? null : (0, l.jsx)("div", { className: "max-w-full min-w-0", children: ec }),
                            ],
                          }),
                        }),
                      },
                      "page-heading",
                    )
                  : null),
              (J[92] = eP),
              (J[93] = eF),
              (J[94] = ec),
              (J[95] = ed),
              (J[96] = e2),
              (J[97] = eV),
              (J[98] = eI),
              (J[99] = G))
            : (G = J[99]),
            J[100] !== G
              ? ((Y = (0, l.jsx)(o.N, { initial: !1, mode: "popLayout", children: G })), (J[100] = G), (J[101] = Y))
              : (Y = J[101]),
            J[102] !== eP || J[103] !== eH || J[104] !== eF || J[105] !== eQ || J[106] !== ey || J[107] !== eI
              ? ((H =
                  !eH && eF
                    ? (0, l.jsx)(h.J1, {
                        className: "top-0",
                        children: (0, l.jsxs)("div", {
                          className: (0, n.A)("mx-auto flex w-full items-center gap-2 pt-panel pb-2", eI, eP),
                          children: [eQ, ey],
                        }),
                      })
                    : null),
                (J[102] = eP),
                (J[103] = eH),
                (J[104] = eF),
                (J[105] = eQ),
                (J[106] = ey),
                (J[107] = eI),
                (J[108] = H))
              : (H = J[108]))
          let e4 = "full" === er ? "pb-6" : ek,
            e5 = "page" === ed && "pt-3.5"
          J[109] !== ei || J[110] !== eP || J[111] !== e4 || J[112] !== e5 || J[113] !== eI
            ? ((W = (0, n.A)("mx-auto flex min-h-0 w-full flex-1 flex-col", e4, eI, e5, ei, eP)),
              (J[109] = ei),
              (J[110] = eP),
              (J[111] = e4),
              (J[112] = e5),
              (J[113] = eI),
              (J[114] = W))
            : (W = J[114])
          let e6 = eD ? null : e0,
            e7 = eD ? null : eo
          return (
            J[115] !== en || J[116] !== W || J[117] !== e6 || J[118] !== e7
              ? ((K = (0, l.jsxs)("div", { ref: e$, className: W, children: [e6, e7, en] })),
                (J[115] = en),
                (J[116] = W),
                (J[117] = e6),
                (J[118] = e7),
                (J[119] = K))
              : (K = J[119]),
            J[120] !== E ||
            J[121] !== B ||
            J[122] !== R ||
            J[123] !== e3 ||
            J[124] !== Y ||
            J[125] !== H ||
            J[126] !== K
              ? ((V = (0, l.jsxs)("div", { className: E, children: [B, R, e3, Y, H, K] })),
                (J[120] = E),
                (J[121] = B),
                (J[122] = R),
                (J[123] = e3),
                (J[124] = Y),
                (J[125] = H),
                (J[126] = K),
                (J[127] = V))
              : (V = J[127]),
            J[128] !== L || J[129] !== $ || J[130] !== z || J[131] !== U || J[132] !== q || J[133] !== V
              ? ((Z = (0, l.jsx)("div", {
                  ref: L,
                  "data-new-slate-layout": $,
                  className: z,
                  "data-app-shell-inline-page-header": U,
                  onScroll: q,
                  children: V,
                })),
                (J[128] = L),
                (J[129] = $),
                (J[130] = z),
                (J[131] = U),
                (J[132] = q),
                (J[133] = V),
                (J[134] = Z))
              : (Z = J[134]),
            J[135] !== F || J[136] !== Z
              ? ((Q = (0, l.jsx)("div", { className: F, children: Z })), (J[135] = F), (J[136] = Z), (J[137] = Q))
              : (Q = J[137]),
            J[138] !== O || J[139] !== D || J[140] !== Q
              ? ((X = (0, l.jsx)(O, { ...D, children: Q })), (J[138] = O), (J[139] = D), (J[140] = Q), (J[141] = X))
              : (X = J[141]),
            X
          )
        },
        uC: C,
      },
    )
  },
  DiyT(e, a, t) {
    t.d(a, { J1: () => v, gX: () => g, Tz: () => h })
    var l = t("alUj"),
      s = t("niyd"),
      n = t("on57"),
      i = t("rxNx"),
      r = t("nucZ"),
      o = t("AApV"),
      c = t("I7bK"),
      d = t("HgLj"),
      m = "title-x3JvHx",
      u = "productTopInset-Dn7Hhp",
      x = "toolbar-wpnXAF"
    let p = { default: void 0, large: "largeTopInset-m0lgSx", product: u, catalog: [u, "catalogTopInset-zewhMB"] }
    function g(e) {
      let a,
        t,
        i,
        r,
        c,
        u,
        g,
        h,
        v,
        b,
        y,
        j,
        C = (0, s.c)(37),
        {
          ref: N,
          className: w,
          horizontalPaddingClassName: A,
          collapseOnScroll: _,
          expandSearchWhenWrapped: M,
          showDivider: S,
          sticky: k,
          topInset: I,
          wrapActionsAtNarrowWidth: T,
          title: P,
          actions: O,
          inlineNavigation: E,
          navigation: B,
        } = e,
        R = void 0 === A ? "px-panel" : A,
        L = void 0 !== _ && _,
        $ = (0, o.useRef)(null)
      C[0] !== N ? ((a = (0, d.P)($, N)), (C[0] = N), (C[1] = a)) : (a = C[1])
      let z = a,
        U = (0, o.useRef)(null)
      ;(C[2] !== L
        ? ((t = () => {
            let e = $.current,
              a = U.current
            if (!e || !a) return
            let t = new ResizeObserver(() => {
                let t = a.offsetLeft + parseFloat(getComputedStyle(a).paddingInlineStart)
                e.style.setProperty("--header-content-start", `${t}px`)
                let l = a.querySelector(`.${x}`)
                if (!L || null == l) return void e.removeAttribute("data-collapsible")
                let s = a.querySelector(`.${m}`)
                null != s &&
                  (e.style.setProperty(
                    "--header-collapse-offset",
                    `${s.offsetHeight + parseFloat(getComputedStyle(e).paddingTop)}px`,
                  ),
                  e.toggleAttribute("data-collapsible", !0))
              }),
              l = () => {
                for (let l of (t.disconnect(), [e, a, ...a.querySelectorAll(`.${m}`)])) t.observe(l)
              },
              s = new MutationObserver(l)
            return (
              s.observe(a, { childList: !0, characterData: !0, subtree: !0 }),
              l(),
              () => {
                ;(t.disconnect(), s.disconnect())
              }
            )
          }),
          (i = [L]),
          (C[2] = L),
          (C[3] = t),
          (C[4] = i))
        : ((t = C[3]), (i = C[4])),
        (0, o.useLayoutEffect)(t, i))
      let q = L || void 0,
        F = (void 0 !== M && M) || void 0,
        D = S || void 0,
        G = void 0 === k || k || void 0,
        Y = T || void 0,
        H = p[void 0 === I ? "default" : I],
        W = null != E && "inlineNavigationShell-B9fmLZ",
        K = S ? "border-subtle" : "border-transparent"
      ;(C[5] !== H || C[6] !== W || C[7] !== K
        ? ((r = (0, n.A)(
            "shell-yWQKe6",
            H,
            W,
            "not-in-data-settings-panel:[--spacing-token-button-composer:--spacing(8)] browser:not-in-data-settings-panel:[--spacing-token-button-composer:--spacing(9)]",
            K,
          )),
          (C[5] = H),
          (C[6] = W),
          (C[7] = K),
          (C[8] = r))
        : (r = C[8]),
        C[9] !== F || C[10] !== D || C[11] !== G || C[12] !== Y || C[13] !== r || C[14] !== q
          ? ((c = {
              "data-scroll-collapse": q,
              "data-expand-search": F,
              "data-scrolled": D,
              "data-sticky": G,
              "data-wrap-actions": Y,
              className: r,
            }),
            (C[9] = F),
            (C[10] = D),
            (C[11] = G),
            (C[12] = Y),
            (C[13] = r),
            (C[14] = q),
            (C[15] = c))
          : (c = C[15]))
      let V = c
      ;(C[16] !== w || C[17] !== R
        ? ((u = (0, n.A)("content-ymUHGU", "mx-auto w-full", R, w)), (C[16] = w), (C[17] = R), (C[18] = u))
        : (u = C[18]),
        C[19] !== E || C[20] !== P
          ? ((g =
              null == P
                ? null
                : (0, l.jsxs)("div", {
                    className: m,
                    children: [
                      (0, l.jsx)("div", { className: "titleContent-nEpGod", children: P }),
                      null == E ? null : (0, l.jsx)("div", { className: "min-w-0 flex-1", children: E }),
                    ],
                  })),
            (C[19] = E),
            (C[20] = P),
            (C[21] = g))
          : (g = C[21]),
        C[22] !== O
          ? ((h = (0, l.jsx)("div", { className: "actions-hHaS5d", children: O })), (C[22] = O), (C[23] = h))
          : (h = C[23]),
        C[24] !== g || C[25] !== h
          ? ((v = (0, l.jsxs)("div", { className: "headerRow-4OaZM9", children: [g, h] })),
            (C[24] = g),
            (C[25] = h),
            (C[26] = v))
          : (v = C[26]),
        C[27] !== B
          ? ((b = (0, l.jsx)("div", { className: "navigation-AqGYXP", children: B })), (C[27] = B), (C[28] = b))
          : (b = C[28]),
        C[29] !== u || C[30] !== v || C[31] !== b
          ? ((y = (0, l.jsxs)("div", { ref: U, className: u, children: [v, b] })),
            (C[29] = u),
            (C[30] = v),
            (C[31] = b),
            (C[32] = y))
          : (y = C[32]))
      let Z = y
      return (
        C[33] !== Z || C[34] !== V || C[35] !== z
          ? ((j = (0, l.jsxs)(l.Fragment, {
              children: [(0, l.jsx)(l.Fragment, { children: (0, l.jsx)(f, { ref: z, ...V, children: Z }) }), null],
            })),
            (C[33] = Z),
            (C[34] = V),
            (C[35] = z),
            (C[36] = j))
          : (j = C[36]),
        j
      )
    }
    function f(e) {
      let a,
        t,
        n,
        d = (0, s.c)(8),
        m = (0, o.useContext)(c.f$)
      d[0] !== m?.titleBarLeftInset || d[1] !== m?.titleBarLeftInset.get
        ? ((a = () => `${m?.titleBarLeftInset.get() ?? 0}px`),
          (d[0] = m?.titleBarLeftInset),
          (d[1] = m?.titleBarLeftInset.get),
          (d[2] = a))
        : (a = d[2])
      let u = (0, i.G)(a)
      d[3] !== u ? ((t = { "--app-shell-titlebar-left-inset": u }), (d[3] = u), (d[4] = t)) : (t = d[4])
      let x = t
      return (
        d[5] !== e || d[6] !== x
          ? ((n = (0, l.jsx)(r.P.div, { ...e, style: x })), (d[5] = e), (d[6] = x), (d[7] = n))
          : (n = d[7]),
        n
      )
    }
    function h(e) {
      let a,
        t,
        i,
        r,
        o,
        c = (0, s.c)(15),
        { filterTags: d, controls: m, search: u, actions: p, fixedSearchWidth: g, expandSearchOnFocus: f } = e
      return (
        c[0] !== d
          ? ((a = (0, l.jsx)("div", {
              className: "filterTags-NLxoNh",
              children: (0, l.jsx)("div", { className: "filterTagsContent-VSk9tY", children: d }),
            })),
            (c[0] = d),
            (c[1] = a))
          : (a = c[1]),
        c[2] !== m
          ? ((t = (0, l.jsx)("div", { className: "viewControls-ty6WO3", children: m })), (c[2] = m), (c[3] = t))
          : (t = c[3]),
        c[4] !== f || c[5] !== g || c[6] !== u
          ? ((i =
              null != u &&
              (0, l.jsx)("div", {
                className: (0, n.A)("search-gLCdCn", f && "searchExpandsOnFocus-EpbNID"),
                "data-fixed-width": g || void 0,
                children: u,
              })),
            (c[4] = f),
            (c[5] = g),
            (c[6] = u),
            (c[7] = i))
          : (i = c[7]),
        c[8] !== p
          ? ((r = (0, l.jsx)("div", { className: "pageActions-Q2Fd0B", children: p })), (c[8] = p), (c[9] = r))
          : (r = c[9]),
        c[10] !== a || c[11] !== t || c[12] !== i || c[13] !== r
          ? ((o = (0, l.jsxs)("div", { className: x, children: [a, t, i, r] })),
            (c[10] = a),
            (c[11] = t),
            (c[12] = i),
            (c[13] = r),
            (c[14] = o))
          : (o = c[14]),
        o
      )
    }
    function v(e) {
      let a,
        t,
        i = (0, s.c)(6),
        { children: r, className: o, fadeSize: c } = e,
        d = "compact" === (void 0 === c ? "default" : c) ? "after:h-2" : "after:h-8"
      return (
        i[0] !== o || i[1] !== d
          ? ((a = (0, n.A)(
              "sticky z-30 bg-surface after:pointer-events-none after:absolute after:top-full after:right-0 after:left-0 after:bg-linear-to-b after:from-surface after:to-transparent after:content-['']",
              d,
              o,
            )),
            (i[0] = o),
            (i[1] = d),
            (i[2] = a))
          : (a = i[2]),
        i[3] !== r || i[4] !== a
          ? ((t = (0, l.jsx)("div", { className: a, children: r })), (i[3] = r), (i[4] = a), (i[5] = t))
          : (t = i[5]),
        t
      )
    }
  },
  BrP7(e, a, t) {
    t.d(a, { t: () => A })
    var l = t("alUj"),
      s = t("niyd"),
      n = t("s3Uq"),
      i = t("on57"),
      r = t("HgnK"),
      o = t("nucZ"),
      c = t("AApV"),
      d = t("UxN3"),
      m = t("L8Yo"),
      u = t("Fx3v"),
      x = t("hZax"),
      p = t("v2mk"),
      g = t("ygO2")
    let f = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function h(e) {
      let a,
        t,
        n,
        r,
        o,
        c,
        d,
        m,
        u,
        x,
        p,
        h,
        v = (0, s.c)(26)
      v[0] !== e
        ? (({ children: a, icon: t, size: r, surface: o, labelVisibility: c, ...n } = e),
          (v[0] = e),
          (v[1] = a),
          (v[2] = t),
          (v[3] = n),
          (v[4] = r),
          (v[5] = o),
          (v[6] = c))
        : ((a = v[1]), (t = v[2]), (n = v[3]), (r = v[4]), (o = v[5]), (c = v[6]))
      let b = void 0 === o ? "elevated" : o,
        y = void 0 === c ? "visible" : c,
        j = "large" === r && "visible" === y && "pb-1.5"
      v[7] !== j ? ((d = (0, i.A)("group/labeled-icon flex-col gap-1.5", j)), (v[7] = j), (v[8] = d)) : (d = v[8])
      let C = "elevated" === b ? "border shadow-xs" : "border-hairline",
        N = f[r]
      ;(v[9] !== C || v[10] !== N.icon
        ? ((m = (0, i.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            C,
            N.icon,
          )),
          (v[9] = C),
          (v[10] = N.icon),
          (v[11] = m))
        : (m = v[11]),
        v[12] !== t || v[13] !== m
          ? ((u = (0, l.jsx)("span", { className: m, children: t })), (v[12] = t), (v[13] = m), (v[14] = u))
          : (u = v[14]))
      let w = "hidden" === y ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        A = "visible" === y && f[r].caption
      return (
        v[15] !== A || v[16] !== w ? ((x = (0, i.A)(w, A)), (v[15] = A), (v[16] = w), (v[17] = x)) : (x = v[17]),
        v[18] !== a || v[19] !== x
          ? ((p = (0, l.jsx)("span", { className: x, children: a })), (v[18] = a), (v[19] = x), (v[20] = p))
          : (p = v[20]),
        v[21] !== n || v[22] !== p || v[23] !== d || v[24] !== u
          ? ((h = (0, l.jsxs)(g.$, {
              ...n,
              className: d,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [u, p],
            })),
            (v[21] = n),
            (v[22] = p),
            (v[23] = d),
            (v[24] = u),
            (v[25] = h))
          : (h = v[25]),
        h
      )
    }
    let v = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      b = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${v} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      y = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      j = {
        ...b,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${y} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      C = {
        ...b,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      N = {
        ...b,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      w = {
        text: {
          ...b,
          listClassName: "flex min-w-0 items-center justify-center gap-5",
          tabButtonClassName: "flex min-h-9 min-w-0 items-center font-medium",
          selectedClassName: "text-default font-semibold",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:text-default",
        },
        segmented: {
          closeButtonClassName: "px-1",
          itemClassName: "flex-1",
          listClassName: "border-default flex items-center rounded-lg border",
          segmentedEdges: !0,
          selectedClassName: "bg-text-emphasis/25 text-default",
          selectionIndicator: null,
          tabButtonClassName: "relative flex-1 rounded-none px-4 py-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:bg-text-emphasis/5",
        },
        toolbar: b,
        settings: { ...b, tabButtonClassName: `${v} button-toolbar` },
        search: {
          ...b,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ...b,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ...b,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${b.tabButtonClassName} ring-inset`,
        },
        pill: {
          ...b,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ...b, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: j,
        searchFilter: {
          ...j,
          tabButtonClassName: `${y} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...N, tabButtonClassName: `${N.tabButtonClassName} px-4` },
        sectionFilter: {
          ...j,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${y} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...j,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${y} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ...b,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: N,
        directory: {
          ...b,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: C,
        segmentedPillMuted: {
          ...C,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...C,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ...b,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ...b, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
        underline: {
          closeButtonClassName: "px-1",
          itemClassName: "shrink-0 pb-2",
          listClassName: "border-default flex min-w-0 items-start gap-8 border-b",
          segmentedEdges: !1,
          selectedClassName: "text-default",
          selectionIndicator: "underline",
          tabButtonClassName: "flex min-w-0 gap-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:text-default",
        },
      }
    function A(e) {
      let a,
        t,
        r,
        o = (0, s.c)(45),
        {
          tabs: f,
          selectedKey: v,
          onSelect: b,
          onTabClick: y,
          onTabHover: j,
          onTabLeave: C,
          className: N,
          fill: A,
          scrollable: S,
          tabListRef: k,
          variant: I,
          ariaLabel: T,
          ariaLabelledBy: P,
          activationMode: O,
          animateSelection: E,
          dividerBefore: B,
        } = e,
        R = void 0 !== A && A,
        L = void 0 !== S && S,
        $ = void 0 === I ? "segmented" : I,
        z = void 0 === O ? "automatic" : O,
        U = void 0 !== E && E,
        q = (0, c.useId)(),
        F = w[$]
      o[0] !== $ ? ((a = (0, p.E)($, "inset", "choice")), (o[0] = $), (o[1] = a)) : (a = o[1])
      let D = a,
        G = (0, x.Zj)(!D && "icon" !== $ && "text-secondary" === F.unselectedTextClassName && "2200939124")
      o[2] !== U || o[3] !== $
        ? ((t = U && (0, p.E)($, "segmentedPill", "segmentedPillMuted")), (o[2] = U), (o[3] = $), (o[4] = t))
        : (t = o[4])
      let Y = t,
        H = Y ? "text-default font-medium" : F.selectedClassName
      if (
        o[5] !== z ||
        o[6] !== Y ||
        o[7] !== T ||
        o[8] !== P ||
        o[9] !== N ||
        o[10] !== B ||
        o[11] !== R ||
        o[12] !== b ||
        o[13] !== y ||
        o[14] !== j ||
        o[15] !== C ||
        o[16] !== F.closeButtonClassName ||
        o[17] !== F.itemClassName ||
        o[18] !== F.listClassName ||
        o[19] !== F.segmentedEdges ||
        o[20] !== F.selectionIndicator ||
        o[21] !== F.tabButtonClassName ||
        o[22] !== F.textSizeClassName ||
        o[23] !== F.unselectedClassName ||
        o[24] !== F.unselectedTextClassName ||
        o[25] !== L ||
        o[26] !== H ||
        o[27] !== v ||
        o[28] !== q ||
        o[29] !== k ||
        o[30] !== f ||
        o[31] !== G ||
        o[32] !== D ||
        o[33] !== $
      ) {
        let e,
          a,
          t = (0, i.A)(G ? "text-tertiary" : F.unselectedTextClassName, F.unselectedClassName),
          s = D ? g.$ : "button"
        ;(o[35] !== N || o[36] !== R || o[37] !== F.listClassName || o[38] !== L
          ? ((e = (0, i.A)(F.listClassName, { "w-full": R, "hide-scrollbar overflow-x-auto overflow-y-hidden": L }, N)),
            (o[35] = N),
            (o[36] = R),
            (o[37] = F.listClassName),
            (o[38] = L),
            (o[39] = e))
          : (e = o[39]),
          o[40] !== z || o[41] !== b || o[42] !== L || o[43] !== f
            ? ((a = (e) => {
                let a
                if ((0, u.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let t = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  l = t.findIndex((a) => a === e.target)
                if (l < 0 || 0 === t.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let s = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((a =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? t.length - 1
                      : (l + (e.key === (s ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + t.length) % t.length),
                  t[a]?.focus(),
                  L && t[a]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let n = f[a]
                null != n && "automatic" === z && b(n.key, e.timeStamp)
              }),
              (o[40] = z),
              (o[41] = b),
              (o[42] = L),
              (o[43] = f),
              (o[44] = a))
            : (a = o[44]),
          (r = (0, l.jsx)("div", {
            ref: k,
            role: "tablist",
            tabIndex: -1,
            "aria-label": T,
            "aria-labelledby": P,
            className: e,
            onWheel: L ? _ : void 0,
            onKeyDown: a,
            children: f.map((e, a) => {
              let r,
                o,
                c = e.key === v,
                u = c ? H : t,
                x = 0 === a,
                p = a === f.length - 1,
                g = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": c,
                  tabIndex: c || (null == v && x) ? 0 : -1,
                  onPointerEnter: null == j ? void 0 : () => j(e.key),
                  onPointerLeave: C,
                  onClick: (a) => {
                    ;((c && "manual" !== z) || b(e.key, a.timeStamp), y?.(e.key))
                  },
                }
              return (
                "inset" === $
                  ? ((r = c ? "segmentedInsetSelected" : "ghost"), (o = "compact"))
                  : "choice" === $ && ((r = c ? "choiceSelected" : "outlineGhost"), (o = "dialogAction")),
                (0, l.jsxs)(
                  "div",
                  {
                    className: (0, i.A)("relative flex min-w-0 items-center", F.itemClassName, {
                      "flex-1": R,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      x || e.key !== B
                        ? null
                        : (0, l.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === $
                        ? (0, l.jsx)(h, { ...g, icon: e.icon, size: "large", children: e.name })
                        : (0, l.jsxs)(s, {
                            ...g,
                            className: (0, i.A)(
                              { "min-w-0 flex-1 justify-center": R, "relative isolate": Y },
                              !D && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                F.textSizeClassName ?? "text-sm",
                                F.tabButtonClassName,
                                "browse" === $ && (e.iconOnly && !R ? "w-9 justify-center" : "px-4"),
                                L && "ring-inset",
                                F.segmentedEdges && x && "rounded-l-md",
                                F.segmentedEdges && p && "rounded-r-md",
                                "browse" === $ && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", c && "ring-1 ring-border-strong"]
                                  : u,
                              ],
                            ),
                            color: r,
                            radius: "choice" === $ ? "full" : void 0,
                            size: o,
                            children: [
                              Y && c ? (0, l.jsx)(M, { layoutId: q }) : null,
                              null != e.icon
                                ? (0, l.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || R
                                ? (0, l.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === F.selectionIndicator && c
                        ? (0, l.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, l.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, i.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              F.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, l.jsx)(d.bF, {
                              "aria-hidden": !1,
                              asset16: n.Q,
                              legacyIcon: m.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      F.segmentedEdges && !p
                        ? (0, l.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (o[5] = z),
          (o[6] = Y),
          (o[7] = T),
          (o[8] = P),
          (o[9] = N),
          (o[10] = B),
          (o[11] = R),
          (o[12] = b),
          (o[13] = y),
          (o[14] = j),
          (o[15] = C),
          (o[16] = F.closeButtonClassName),
          (o[17] = F.itemClassName),
          (o[18] = F.listClassName),
          (o[19] = F.segmentedEdges),
          (o[20] = F.selectionIndicator),
          (o[21] = F.tabButtonClassName),
          (o[22] = F.textSizeClassName),
          (o[23] = F.unselectedClassName),
          (o[24] = F.unselectedTextClassName),
          (o[25] = L),
          (o[26] = H),
          (o[27] = v),
          (o[28] = q),
          (o[29] = k),
          (o[30] = f),
          (o[31] = G),
          (o[32] = D),
          (o[33] = $),
          (o[34] = r))
      } else r = o[34]
      return r
    }
    function _(e) {
      let a = e.deltaX || e.deltaY
      0 !== a && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + a)
    }
    function M(e) {
      let a,
        t,
        n = (0, s.c)(5),
        { layoutId: i } = e,
        c = 0.25 * !(0, r.I)()
      return (
        n[0] !== c ? ((a = { type: "spring", duration: c, bounce: 0 }), (n[0] = c), (n[1] = a)) : (a = n[1]),
        n[2] !== i || n[3] !== a
          ? ((t = (0, l.jsx)(o.P.span, {
              "aria-hidden": !0,
              layoutId: i,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: a,
            })),
            (n[2] = i),
            (n[3] = a),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
  },
  w0km(e, a, t) {
    t.d(a, { CmePage: () => H })
    var l = t("alUj"),
      s = t("niyd"),
      n = t("fo2r"),
      i = t("AApV"),
      r = t("VsZQ"),
      o = t("Uokk"),
      c = t("H5Qk"),
      d = t("To5n"),
      m = t("MM0V"),
      u = t("ygO2"),
      x = t("NXhR"),
      p = t("bVeK"),
      g = t("YhpF"),
      f = t("PkPj"),
      h = t("RNul"),
      v = t("BrP7"),
      b = t("mUDD"),
      y = t("SGsN"),
      j = t("OWtl"),
      C = t("v3GR")
    function N(e) {
      let a,
        t,
        c,
        d,
        m,
        x,
        p,
        g,
        f,
        v,
        N,
        _ = (0, s.c)(42),
        { identity: M, approvedYear: S } = e,
        k = (0, n.gh)(j.u),
        I = (0, r.A)(),
        [T, P] = (0, i.useState)(null),
        {
          data: O,
          isLoading: E,
          isFetching: B,
          isError: R,
          refetch: L,
          hasNextPage: $,
          isFetchingNextPage: z,
          fetchNextPage: U,
        } = (0, n._U)(C.CP, M),
        q = E || (B && !z)
      if (
        _[0] !== S ||
        _[1] !== O ||
        _[2] !== T ||
        _[3] !== M ||
        _[4] !== I ||
        _[5] !== q ||
        _[6] !== R ||
        _[7] !== k
      ) {
        let e,
          s,
          n = new Set([...(O?.pages.flatMap(A) ?? []), ...(null == S ? [] : [S])])
        _[14] !== T || _[15] !== M || _[16] !== k
          ? ((e = async function (e) {
              if (null == T)
                return (
                  P(e),
                  (0, C.mL)(k, M, e)
                    .catch(() => {
                      let e = k.get(C.OX)
                      e?.accountId === M.accountId &&
                        e.userId === M.userId &&
                        k
                          .get(y.Id)
                          .danger(
                            (0, l.jsx)(o.A, {
                              id: "codex.cme.approved.credits.downloadFailedPleaseTryAgain",
                              defaultMessage: "Download failed. Please try again.",
                            }),
                            { errorAnalytics: { toastId: "codex.cme.approved.credits.downloadFailedPleaseTryAgain" } },
                          )
                    })
                    .finally(() => P(null))
                )
            }),
            (_[14] = T),
            (_[15] = M),
            (_[16] = k),
            (_[17] = e))
          : (e = _[17])
        let i = e
        ;(_[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, l.jsx)("h3", {
              className: "font-semibold",
              children: (0, l.jsx)(o.A, {
                id: "codex.cme.approved.credits.approvedCredits",
                defaultMessage: "Approved credits",
              }),
            })),
            (_[18] = s))
          : (s = _[18]),
          _[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = (0, l.jsxs)(b.OO, {
                children: [
                  s,
                  (0, l.jsx)("p", {
                    className: "text-sm text-codex-description",
                    children: (0, l.jsx)(o.A, {
                      id: "codex.cme.approved.credits.downloadYourCmeTranscriptByCalendarYear",
                      defaultMessage: "Download your CME transcript by calendar year",
                    }),
                  }),
                ],
              })),
              (_[19] = x))
            : (x = _[19]),
          (a = b.OO),
          (t = "divide-default divide-y overflow-hidden rounded-lg border border-default"),
          _[20] !== q
            ? ((c = q
                ? (0, l.jsxs)("div", {
                    className: "flex items-center justify-center py-10 text-sm text-codex-description",
                    role: "status",
                    children: [
                      (0, l.jsx)(h.y, { className: "size-5" }),
                      (0, l.jsx)("span", {
                        className: "sr-only",
                        children: (0, l.jsx)(o.A, {
                          id: "codex.cme.approved.credits.loadingApprovedCredits",
                          defaultMessage: "Loading approved credits\u2026",
                        }),
                      }),
                    ],
                  })
                : null),
              (_[20] = q),
              (_[21] = c))
            : (c = _[21]),
          (d =
            q || null == O || 0 !== n.size || R
              ? null
              : (0, l.jsx)("p", {
                  className: "py-10 text-center text-sm text-codex-description",
                  children: (0, l.jsx)(o.A, {
                    id: "codex.cme.approved.credits.noApprovedCreditsYet",
                    defaultMessage: "No approved credits yet",
                  }),
                })),
          (m =
            !q &&
            [...n]
              .sort(w)
              .map((e) =>
                (0, l.jsxs)(
                  "div",
                  {
                    className: "flex items-center justify-between gap-3 px-4 py-3",
                    children: [
                      (0, l.jsx)("span", { className: "font-medium", children: e }),
                      (0, l.jsx)(u.$, {
                        color: "secondary",
                        loading: T === e,
                        disabled: null != T,
                        onClick: () => void i(e),
                        "aria-label": I.formatMessage(
                          {
                            id: "codex.cme.approved.credits.downloadYearTranscript",
                            defaultMessage: "Download {year} transcript",
                          },
                          { year: e },
                        ),
                        children: (0, l.jsx)(o.A, {
                          id: "codex.cme.approved.credits.download",
                          defaultMessage: "Download",
                        }),
                      }),
                    ],
                  },
                  e,
                ),
              )),
          (_[0] = S),
          (_[1] = O),
          (_[2] = T),
          (_[3] = M),
          (_[4] = I),
          (_[5] = q),
          (_[6] = R),
          (_[7] = k),
          (_[8] = a),
          (_[9] = t),
          (_[10] = c),
          (_[11] = d),
          (_[12] = m),
          (_[13] = x))
      } else ((a = _[8]), (t = _[9]), (c = _[10]), (d = _[11]), (m = _[12]), (x = _[13]))
      return (
        _[22] !== t || _[23] !== c || _[24] !== d || _[25] !== m
          ? ((p = (0, l.jsxs)("div", { className: t, children: [c, d, m] })),
            (_[22] = t),
            (_[23] = c),
            (_[24] = d),
            (_[25] = m),
            (_[26] = p))
          : (p = _[26]),
        _[27] !== a || _[28] !== p
          ? ((g = (0, l.jsx)(a, { children: p })), (_[27] = a), (_[28] = p), (_[29] = g))
          : (g = _[29]),
        _[30] !== R || _[31] !== L
          ? ((f = R
              ? (0, l.jsxs)(b.OO, {
                  children: [
                    (0, l.jsx)("p", {
                      role: "alert",
                      children: (0, l.jsx)(o.A, {
                        id: "codex.cme.approved.credits.unableToLoadApprovedCredits",
                        defaultMessage: "Unable to load approved credits",
                      }),
                    }),
                    (0, l.jsx)(u.$, {
                      color: "secondary",
                      onClick: () => void L(),
                      children: (0, l.jsx)(o.A, {
                        id: "codex.cme.approved.credits.tryAgain",
                        defaultMessage: "Try again",
                      }),
                    }),
                  ],
                })
              : null),
            (_[30] = R),
            (_[31] = L),
            (_[32] = f))
          : (f = _[32]),
        _[33] !== U || _[34] !== $ || _[35] !== z
          ? ((v = $
              ? (0, l.jsx)(b.OO, {
                  children: (0, l.jsx)(u.$, {
                    color: "secondary",
                    loading: z,
                    onClick: () => void U(),
                    children: (0, l.jsx)(o.A, {
                      id: "codex.cme.approved.credits.loadMore",
                      defaultMessage: "Load more",
                    }),
                  }),
                })
              : null),
            (_[33] = U),
            (_[34] = $),
            (_[35] = z),
            (_[36] = v))
          : (v = _[36]),
        _[37] !== x || _[38] !== g || _[39] !== f || _[40] !== v
          ? ((N = (0, l.jsxs)(l.Fragment, { children: [x, g, f, v] })),
            (_[37] = x),
            (_[38] = g),
            (_[39] = f),
            (_[40] = v),
            (_[41] = N))
          : (N = _[41]),
        N
      )
    }
    function w(e, a) {
      return a - e
    }
    function A(e) {
      return e.claims.map(_)
    }
    function _(e) {
      return e.calendar_year
    }
    var M = t("VcaB"),
      S = t("D015"),
      k = t("JyQW"),
      I = t("Y9i8"),
      T = t("fUne"),
      P = t("yGJW"),
      O = t("on57"),
      E = t("ZtSy"),
      B = t("aQvR")
    function R(e) {
      let a,
        t,
        n,
        c,
        d,
        m,
        g,
        f,
        h,
        v,
        b,
        y,
        j,
        C,
        N,
        w,
        A,
        _ = (0, s.c)(47),
        { conversation: M, selected: S, onToggle: k, onRemove: I, disabled: T } = e,
        P = (0, r.A)(),
        [R, L] = (0, i.useState)(!1)
      _[0] !== M.conversation_id || _[1] !== M.prompt_text
        ? ((a = M.prompt_text?.trim() || M.conversation_id),
          (_[0] = M.conversation_id),
          (_[1] = M.prompt_text),
          (_[2] = a))
        : (a = _[2])
      let $ = a
      ;(_[3] !== P || _[4] !== $
        ? ((t = P.formatMessage(
            { id: "codex.cme.conversation.row.selectTitle", defaultMessage: "Select {title}" },
            { title: $ },
          )),
          (_[3] = P),
          (_[4] = $),
          (_[5] = t))
        : (t = _[5]),
        _[6] !== T || _[7] !== k || _[8] !== S || _[9] !== t
          ? ((n = (0, l.jsx)("div", {
              className: "relative",
              children: (0, l.jsx)(x.S, { checked: S, disabled: T, onCheckedChange: k, "aria-label": t }),
            })),
            (_[6] = T),
            (_[7] = k),
            (_[8] = S),
            (_[9] = t),
            (_[10] = n))
          : (n = _[10]),
        _[11] !== R ? ((c = () => L(!R)), (_[11] = R), (_[12] = c)) : (c = _[12]))
      let z = R ? "whitespace-pre-wrap break-words" : "line-clamp-2"
      ;(_[13] !== z ? ((d = (0, O.A)(z)), (_[13] = z), (_[14] = d)) : (d = _[14]),
        _[15] !== d || _[16] !== $
          ? ((m = (0, l.jsx)("span", { className: d, children: $ })), (_[15] = d), (_[16] = $), (_[17] = m))
          : (m = _[17]),
        _[18] !== R || _[19] !== c || _[20] !== m
          ? ((g = (0, l.jsx)("button", {
              type: "button",
              className: "text-start text-sm font-medium",
              "aria-expanded": R,
              onClick: c,
              children: m,
            })),
            (_[18] = R),
            (_[19] = c),
            (_[20] = m),
            (_[21] = g))
          : (g = _[21]),
        _[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, l.jsx)("span", {
              className: "text-xs text-secondary select-none",
              children: (0, l.jsx)(o.A, {
                id: "codex.cme.conversation.row.cmeConversation",
                defaultMessage: "CME conversation",
              }),
            })),
            (_[22] = f))
          : (f = _[22]),
        _[23] !== g
          ? ((h = (0, l.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col gap-2", children: [g, f] })),
            (_[23] = g),
            (_[24] = h))
          : (h = _[24]))
      let U = `https://chatgpt.com/c/${encodeURIComponent(M.conversation_id)}`
      _[25] !== P
        ? ((v = P.formatMessage({
            id: "codex.cme.conversation.row.openConversation",
            defaultMessage: "Open conversation",
          })),
          (_[25] = P),
          (_[26] = v))
        : (v = _[26])
      let q = `https://chatgpt.com/c/${encodeURIComponent(M.conversation_id)}`
      return (
        _[27] !== q
          ? ((b = (0, l.jsx)(B.g, { size: 16, href: q, openTarget: "external-browser" })), (_[27] = q), (_[28] = b))
          : (b = _[28]),
        _[29] !== U || _[30] !== v || _[31] !== b
          ? ((y = (0, l.jsx)(E.G, {
              href: U,
              initiator: "open_in_browser_bridge",
              openTarget: "external-browser",
              "aria-label": v,
              children: b,
            })),
            (_[29] = U),
            (_[30] = v),
            (_[31] = b),
            (_[32] = y))
          : (y = _[32]),
        _[33] !== P
          ? ((j = P.formatMessage({
              id: "codex.cme.conversation.row.removeConversation",
              defaultMessage: "Remove conversation",
            })),
            (_[33] = P),
            (_[34] = j))
          : (j = _[34]),
        _[35] === Symbol.for("react.memo_cache_sentinel") ? ((C = (0, l.jsx)(p.cSG, {})), (_[35] = C)) : (C = _[35]),
        _[36] !== T || _[37] !== I || _[38] !== j
          ? ((N = (0, l.jsx)(u.$, {
              color: "ghost",
              size: "icon",
              onClick: I,
              disabled: T,
              "aria-label": j,
              children: C,
            })),
            (_[36] = T),
            (_[37] = I),
            (_[38] = j),
            (_[39] = N))
          : (N = _[39]),
        _[40] !== y || _[41] !== N
          ? ((w = (0, l.jsxs)("div", { className: "flex items-center gap-2", children: [y, N] })),
            (_[40] = y),
            (_[41] = N),
            (_[42] = w))
          : (w = _[42]),
        _[43] !== h || _[44] !== w || _[45] !== n
          ? ((A = (0, l.jsxs)("div", { className: "flex items-start gap-3 px-4 py-3", children: [n, h, w] })),
            (_[43] = h),
            (_[44] = w),
            (_[45] = n),
            (_[46] = A))
          : (A = _[46]),
        A
      )
    }
    var L = t("yKpL")
    function $(e) {
      let a,
        t,
        n,
        i,
        c,
        d,
        m,
        g,
        f,
        h,
        v,
        b,
        y,
        j,
        C,
        N,
        w,
        A,
        _,
        M,
        S,
        k,
        I,
        T,
        P,
        O,
        E,
        B,
        R,
        $,
        F,
        D,
        G = (0, s.c)(78),
        { conversation: Y, response: H, onChange: W, onRemove: K, disabled: V } = e,
        Z = (0, r.A)()
      G[0] !== Z
        ? ((a = Z.formatMessage({
            id: "codex.cme.survey.howDidThisResponseAndTheReferencesUsed",
            defaultMessage: "How did this response and the references used affect your clinical practice?",
          })),
          (G[0] = Z),
          (G[1] = a))
        : (a = G[1])
      let Q = a
      G[2] !== Z
        ? ((t = Z.formatMessage({
            id: "codex.cme.survey.didYourMedicalKnowledgeImproveBecauseOfThe",
            defaultMessage: "Did your medical knowledge improve because of the answer and the references used?",
          })),
          (G[2] = Z),
          (G[3] = t))
        : (t = G[3])
      let X = t
      ;(G[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = {
            value: "modified_clinical_practice",
            label: (0, l.jsx)(o.A, {
              id: "codex.cme.survey.thisModifiedMyClinicalPracticeOrHealthcarePlan",
              defaultMessage: "This modified my clinical practice or healthcare plan",
            }),
          }),
          (G[4] = n))
        : (n = G[4]),
        G[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = {
              value: "reinforced_current_clinical_practice",
              label: (0, l.jsx)(o.A, {
                id: "codex.cme.survey.thisReinforcedMyCurrentClinicalPracticeOrHealthcare",
                defaultMessage: "This reinforced my current clinical practice or healthcare plan",
              }),
            }),
            (G[5] = i))
          : (i = G[5]),
        G[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = [
              n,
              i,
              {
                value: "did_not_affect_current_clinical_practice",
                label: (0, l.jsx)(o.A, {
                  id: "codex.cme.survey.thisDidNotAffectMyCurrentClinicalPractice",
                  defaultMessage: "This did not affect my current clinical practice or healthcare plan",
                }),
              },
            ]),
            (G[6] = c))
          : (c = G[6]))
      let J = c
      ;(G[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = {
            value: "increased_significantly",
            label: (0, l.jsx)(o.A, {
              id: "codex.cme.survey.increasedSignificantly",
              defaultMessage: "Increased significantly",
            }),
          }),
          (G[7] = d))
        : (d = G[7]),
        G[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = {
              value: "increased_slightly",
              label: (0, l.jsx)(o.A, {
                id: "codex.cme.survey.increasedSlightly",
                defaultMessage: "Increased slightly",
              }),
            }),
            (G[8] = m))
          : (m = G[8]),
        G[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = [
              d,
              m,
              {
                value: "no_change",
                label: (0, l.jsx)(o.A, { id: "codex.cme.survey.didNotChange", defaultMessage: "Did not change" }),
              },
            ]),
            (G[9] = g))
          : (g = G[9]))
      let ee = g,
        ea = Y.prompt_text || Y.conversation_id
      ;(G[10] !== ea
        ? ((f = (0, l.jsx)("legend", { className: "sr-only", children: ea })), (G[10] = ea), (G[11] = f))
        : (f = G[11]),
        G[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, l.jsx)("span", {
              className: "text-xs font-semibold text-codex-description uppercase select-none",
              children: (0, l.jsx)(o.A, { id: "codex.cme.survey.conversation", defaultMessage: "Conversation" }),
            })),
            (G[12] = h))
          : (h = G[12]))
      let et = Y.prompt_text || Y.conversation_id
      ;(G[13] !== et
        ? ((v = (0, l.jsxs)("div", {
            className: "flex flex-col gap-1",
            children: [h, (0, l.jsx)("p", { className: "font-medium", children: et })],
          })),
          (G[13] = et),
          (G[14] = v))
        : (v = G[14]),
        G[15] !== Z
          ? ((b = Z.formatMessage({
              id: "codex.cme.survey.removeConversationFromSurvey",
              defaultMessage: "Remove conversation from survey",
            })),
            (G[15] = Z),
            (G[16] = b))
          : (b = G[16]),
        G[17] === Symbol.for("react.memo_cache_sentinel") ? ((y = (0, l.jsx)(p.cSG, {})), (G[17] = y)) : (y = G[17]),
        G[18] !== V || G[19] !== K || G[20] !== b
          ? ((j = (0, l.jsx)(u.$, {
              color: "ghost",
              size: "icon",
              onClick: K,
              disabled: V,
              "aria-label": b,
              children: y,
            })),
            (G[18] = V),
            (G[19] = K),
            (G[20] = b),
            (G[21] = j))
          : (j = G[21]),
        G[22] !== v || G[23] !== j
          ? ((C = (0, l.jsxs)("div", { className: "flex items-start justify-between gap-3", children: [v, j] })),
            (G[22] = v),
            (G[23] = j),
            (G[24] = C))
          : (C = G[24]),
        G[25] !== Q
          ? ((N = (0, l.jsx)("legend", { className: "mb-3 font-medium", children: Q })), (G[25] = Q), (G[26] = N))
          : (N = G[26]))
      let el = `practice-${Y.conversation_id}`,
        es = H.practice_changed ?? ""
      ;(G[27] !== W || G[28] !== H
        ? ((w = (e) => W({ ...H, practice_changed: e || null })), (G[27] = W), (G[28] = H), (G[29] = w))
        : (w = G[29]),
        G[30] === Symbol.for("react.memo_cache_sentinel") ? ((A = J.map(U)), (G[30] = A)) : (A = G[30]),
        G[31] !== V || G[32] !== Q || G[33] !== el || G[34] !== es || G[35] !== w
          ? ((_ = (0, l.jsx)(L.z, {
              name: el,
              value: es,
              onChange: w,
              direction: "col",
              disabled: V,
              "aria-label": Q,
              children: A,
            })),
            (G[31] = V),
            (G[32] = Q),
            (G[33] = el),
            (G[34] = es),
            (G[35] = w),
            (G[36] = _))
          : (_ = G[36]),
        G[37] !== H.practice_changed
          ? ((M = "did_not_affect_current_clinical_practice" === H.practice_changed ? (0, l.jsx)(q, {}) : null),
            (G[37] = H.practice_changed),
            (G[38] = M))
          : (M = G[38]),
        G[39] !== N || G[40] !== _ || G[41] !== M
          ? ((S = (0, l.jsxs)("fieldset", { className: "flex flex-col gap-3", children: [N, _, M] })),
            (G[39] = N),
            (G[40] = _),
            (G[41] = M),
            (G[42] = S))
          : (S = G[42]),
        G[43] !== X
          ? ((k = (0, l.jsx)("legend", { className: "mb-3 font-medium", children: X })), (G[43] = X), (G[44] = k))
          : (k = G[44]))
      let en = `knowledge-${Y.conversation_id}`,
        ei = H.knowledge_improvement ?? ""
      return (
        G[45] !== W || G[46] !== H
          ? ((I = (e) => W({ ...H, knowledge_improvement: e || null })), (G[45] = W), (G[46] = H), (G[47] = I))
          : (I = G[47]),
        G[48] === Symbol.for("react.memo_cache_sentinel") ? ((T = ee.map(z)), (G[48] = T)) : (T = G[48]),
        G[49] !== V || G[50] !== X || G[51] !== en || G[52] !== ei || G[53] !== I
          ? ((P = (0, l.jsx)(L.z, {
              name: en,
              value: ei,
              onChange: I,
              direction: "col",
              disabled: V,
              "aria-label": X,
              children: T,
            })),
            (G[49] = V),
            (G[50] = X),
            (G[51] = en),
            (G[52] = ei),
            (G[53] = I),
            (G[54] = P))
          : (P = G[54]),
        G[55] !== H.knowledge_improvement
          ? ((O = "no_change" === H.knowledge_improvement ? (0, l.jsx)(q, {}) : null),
            (G[55] = H.knowledge_improvement),
            (G[56] = O))
          : (O = G[56]),
        G[57] !== k || G[58] !== P || G[59] !== O
          ? ((E = (0, l.jsxs)("fieldset", { className: "flex flex-col gap-3", children: [k, P, O] })),
            (G[57] = k),
            (G[58] = P),
            (G[59] = O),
            (G[60] = E))
          : (E = G[60]),
        G[61] !== W || G[62] !== H
          ? ((B = (e) => W({ ...H, no_commercial_bias: e })), (G[61] = W), (G[62] = H), (G[63] = B))
          : (B = G[63]),
        G[64] !== V || G[65] !== H.no_commercial_bias || G[66] !== B
          ? ((R = (0, l.jsx)(x.S, {
              variant: "secondary",
              checked: H.no_commercial_bias,
              disabled: V,
              onCheckedChange: B,
            })),
            (G[64] = V),
            (G[65] = H.no_commercial_bias),
            (G[66] = B),
            (G[67] = R))
          : (R = G[67]),
        G[68] === Symbol.for("react.memo_cache_sentinel")
          ? (($ = (0, l.jsx)(o.A, {
              id: "codex.cme.survey.thereWasNoCommercialBias",
              defaultMessage: "There was no commercial bias",
            })),
            (G[68] = $))
          : ($ = G[68]),
        G[69] !== R
          ? ((F = (0, l.jsxs)("label", {
              className: "relative flex items-center gap-2 select-none",
              children: [R, $],
            })),
            (G[69] = R),
            (G[70] = F))
          : (F = G[70]),
        G[71] !== V || G[72] !== f || G[73] !== C || G[74] !== S || G[75] !== E || G[76] !== F
          ? ((D = (0, l.jsxs)("fieldset", {
              disabled: V,
              className: "flex flex-col gap-4 rounded-lg border border-default p-4 text-sm",
              children: [f, C, S, E, F],
            })),
            (G[71] = V),
            (G[72] = f),
            (G[73] = C),
            (G[74] = S),
            (G[75] = E),
            (G[76] = F),
            (G[77] = D))
          : (D = G[77]),
        D
      )
    }
    function z(e) {
      return (0, l.jsx)(L.z.Item, { className: "select-none", value: e.value, children: e.label }, e.value)
    }
    function U(e) {
      return (0, l.jsx)(L.z.Item, { className: "select-none", value: e.value, children: e.label }, e.value)
    }
    function q() {
      let e,
        a = (0, s.c)(1)
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, l.jsx)("p", {
              className: "text-xs font-bold text-danger",
              role: "alert",
              children: (0, l.jsx)(o.A, {
                id: "codex.cme.survey.aPositiveResponseIsRequiredToGrantCredit",
                defaultMessage: "A positive response is required to grant credit for this conversation",
              }),
            })),
            (a[0] = e))
          : (e = a[0]),
        e
      )
    }
    let F = { practice_changed: null, knowledge_improvement: null, no_commercial_bias: !1 }
    function D(e) {
      let a,
        t,
        c,
        m,
        g,
        f,
        v,
        w,
        A,
        _,
        O,
        E,
        B,
        L,
        z,
        U,
        q,
        D,
        H,
        W,
        K,
        V,
        Z,
        Q = (0, s.c)(102),
        { identity: X, onClose: J, onCloseAutoFocus: ee, initialSelectedIds: ea, onClaimApproved: et } = e,
        el = (0, n.gh)(j.u),
        es = (0, r.A)(),
        en = (0, d.Zp)(),
        ei = (0, i.useRef)(null),
        [er, eo] = (0, i.useState)("claim"),
        [ec, ed] = (0, i.useState)(ea ? "survey" : "select")
      Q[0] !== ea ? ((a = new Set(ea)), (Q[0] = ea), (Q[1] = a)) : (a = Q[1])
      let [em, eu] = (0, i.useState)(a)
      Q[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Set()), (Q[2] = t)) : (t = Q[2])
      let [ex, ep] = (0, i.useState)(t),
        [eg, ef] = (0, i.useState)(null)
      Q[3] === Symbol.for("react.memo_cache_sentinel") ? ((c = {}), (Q[3] = c)) : (c = Q[3])
      let [eh, ev] = (0, i.useState)(c),
        [eb, ey] = (0, i.useState)(!1),
        [ej, eC] = (0, i.useState)(!1),
        [eN, ew] = (0, i.useState)(null),
        [eA, e_] = (0, i.useState)(!1),
        [eM, eS] = (0, i.useState)(null),
        { data: ek, isLoading: eI, isError: eT, refetch: eP } = (0, n._U)(C.Zf, X),
        eO = "claim" === er
      Q[4] !== eO ? ((m = { enabled: eO }), (Q[4] = eO), (Q[5] = m)) : (m = Q[5])
      let {
          data: eE,
          isLoading: eB,
          isFetching: eR,
          isError: eL,
          refetch: e$,
          hasNextPage: ez,
          isFetchingNextPage: eU,
          fetchNextPage: eq,
        } = (0, n._U)(C.CC, X, m),
        eF = eB || (eR && !eU)
      if (
        Q[6] !== ek ||
        Q[7] !== eT ||
        Q[8] !== eI ||
        Q[9] !== eg ||
        Q[10] !== eA ||
        Q[11] !== eb ||
        Q[12] !== eE?.pages ||
        Q[13] !== eE?.pages.flatMap ||
        Q[14] !== eM ||
        Q[15] !== eq ||
        Q[16] !== ez ||
        Q[17] !== X ||
        Q[18] !== es ||
        Q[19] !== eF ||
        Q[20] !== eL ||
        Q[21] !== eU ||
        Q[22] !== en ||
        Q[23] !== et ||
        Q[24] !== J ||
        Q[25] !== ee ||
        Q[26] !== eN ||
        Q[27] !== e$ ||
        Q[28] !== eP ||
        Q[29] !== ex ||
        Q[30] !== eh ||
        Q[31] !== el ||
        Q[32] !== em ||
        Q[33] !== ej ||
        Q[34] !== ec ||
        Q[35] !== er
      ) {
        let e,
          a,
          t,
          s,
          n,
          i,
          r = eE?.pages.flatMap(Y).filter((e) => !ex.has(e.conversation_id)),
          c = r?.filter((e) => em.has(e.conversation_id)) ?? [],
          d = null != r && r.length > 0 && r.every((e) => em.has(e.conversation_id)),
          m =
            ek?.is_complete === !0 &&
            c.length > 0 &&
            c.every((e) => {
              var a
              return (
                ("modified_clinical_practice" === (a = eh[e.conversation_id] ?? F).practice_changed ||
                  "reinforced_current_clinical_practice" === a.practice_changed) &&
                ("increased_significantly" === a.knowledge_improvement ||
                  "increased_slightly" === a.knowledge_improvement) &&
                a.no_commercial_bias
              )
            }),
          j = function (e) {
            ;(eu((a) => {
              let t = new Set(a)
              return (t.delete(e), t)
            }),
              ev((a) => {
                let t = { ...a }
                return (delete t[e], t)
              }),
              1 === c.length && ed("select"))
          },
          K = async function () {
            if (!eA && m)
              return eb
                ? (e_(!0),
                  eS(null),
                  (0, C.qk)(el, X, {
                    credit_administration_consent: eb,
                    conversations: c.map((e) => {
                      let a = eh[e.conversation_id] ?? F
                      return {
                        conversation_id: e.conversation_id,
                        practice_changed: a.practice_changed ?? "did_not_affect_current_clinical_practice",
                        knowledge_improvement: a.knowledge_improvement ?? "no_change",
                        no_commercial_bias: a.no_commercial_bias,
                      }
                    }),
                  })
                    .then((e) => {
                      if (
                        ((0, P.yy)(el, M.k, {
                          approved: e.approved,
                          conversationCount: (0, S.At)(e.conversation_count),
                          claimId: e.claim_id ?? void 0,
                        }),
                        e.approved)
                      ) {
                        if (e.claim_id) {
                          let a = new Date(e.created_at ?? Date.now()),
                            t = Number.isNaN(a.getTime()) ? new Date().getUTCFullYear() : a.getUTCFullYear()
                          t >= 2026 && ef(t)
                        }
                        ;(eo("credits"),
                          ed("select"),
                          eu(new Set()),
                          ev({}),
                          ey(!1),
                          eC(!1),
                          el
                            .get(y.Id)
                            .success(
                              (0, l.jsx)(o.A, {
                                id: "codex.cme.dialog.creditsApproved",
                                defaultMessage: "Credits approved",
                              }),
                            ),
                          et?.())
                      } else
                        eS(
                          (0, l.jsx)(o.A, {
                            id: "codex.cme.dialog.creditsCouldNotBeApproved",
                            defaultMessage: "Credits could not be approved",
                          }),
                        )
                    })
                    .catch(() => {
                      eS(
                        (0, l.jsx)(o.A, {
                          id: "codex.cme.dialog.unableToSubmitYourClaimPleaseTryAgain",
                          defaultMessage: "Unable to submit your claim. Please try again.",
                        }),
                      )
                    })
                    .finally(() => e_(!1)))
                : void eC(!0)
          }
        ;(Q[52] !== eA || Q[53] !== j || Q[54] !== X || Q[55] !== eN || Q[56] !== el
          ? ((e = async function () {
              if (!eA && null != eN)
                return (
                  e_(!0),
                  eS(null),
                  (0, C.ZB)(el, X, eN)
                    .then(() => {
                      ;(ep((e) => new Set([...e, eN])), j(eN), ew(null))
                    })
                    .catch(() => {
                      eS(
                        (0, l.jsx)(o.A, {
                          id: "codex.cme.dialog.unableToRemoveThisConversationPleaseTryAgain",
                          defaultMessage: "Unable to remove this conversation. Please try again.",
                        }),
                      )
                    })
                    .finally(() => e_(!1))
                )
            }),
            (Q[52] = eA),
            (Q[53] = j),
            (Q[54] = X),
            (Q[55] = eN),
            (Q[56] = el),
            (Q[57] = e))
          : (e = Q[57]),
          (v = e),
          (f = T.lG),
          (E = !0),
          Q[58] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = () => {
                ei.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
              }),
              (Q[58] = a))
            : (a = Q[58]),
          Q[59] !== ee
            ? ((B = {
                onOpenAutoFocus: a,
                onCloseAutoFocus: (e) => {
                  null != ee
                    ? (e.preventDefault(), ee())
                    : ei.current?.isConnected && (e.preventDefault(), ei.current.focus({ preventScroll: !0 }))
                },
              }),
              (Q[59] = ee),
              (Q[60] = B))
            : (B = Q[60]),
          Q[61] !== eA || Q[62] !== J
            ? ((L = (e) => {
                e || eA || J()
              }),
              (Q[61] = eA),
              (Q[62] = J),
              (Q[63] = L))
            : (L = Q[63]),
          (z = "large"),
          (U = eA),
          (g = b.R4),
          (q = "form"),
          (D = "viewport"),
          (H = (e) => {
            ;(e.preventDefault(), "survey" === ec && "claim" === er && K())
          }),
          Q[64] === Symbol.for("react.memo_cache_sentinel")
            ? ((W = (0, l.jsx)(b.c7, {
                title: (0, l.jsx)(T.L3, {
                  className: "font-normal",
                  children: (0, l.jsx)(o.A, { id: "codex.cme.dialog.cme", defaultMessage: "CME" }),
                }),
              })),
              (Q[64] = W))
            : (W = Q[64]),
          Q[65] === Symbol.for("react.memo_cache_sentinel")
            ? ((w = (0, l.jsx)(T.rr, {
                className: "sr-only",
                children: (0, l.jsx)(o.A, {
                  id: "codex.cme.dialog.manageYourContinuingMedicalEducationCredits",
                  defaultMessage: "Manage your continuing medical education credits",
                }),
              })),
              (Q[65] = w))
            : (w = Q[65]),
          Q[66] !== es
            ? ((t = es.formatMessage({ id: "codex.cme.dialog.cmeTabs", defaultMessage: "CME tabs" })),
              (Q[66] = es),
              (Q[67] = t))
            : (t = Q[67]),
          Q[68] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = { id: "claim", label: (0, l.jsx)(o.A, { id: "codex.cme.dialog.claim", defaultMessage: "Claim" }) }),
              (Q[68] = s))
            : (s = Q[68]),
          Q[69] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = [
                s,
                {
                  id: "credits",
                  label: (0, l.jsx)(o.A, {
                    id: "codex.cme.dialog.approvedCredits",
                    defaultMessage: "Approved credits",
                  }),
                },
              ]),
              (Q[69] = n))
            : (n = Q[69]),
          Q[70] !== t || Q[71] !== er
            ? ((i = (0, l.jsx)(I.q, {
                className: "w-full",
                animateSelection: !1,
                selectedId: er,
                onSelect: eo,
                ariaLabel: t,
                options: n,
              })),
              (Q[70] = t),
              (Q[71] = er),
              (Q[72] = i))
            : (i = Q[72]),
          Q[73] !== eA || Q[74] !== i
            ? ((A = (0, l.jsx)(b.OO, { children: (0, l.jsx)("fieldset", { disabled: eA, children: i }) })),
              (Q[73] = eA),
              (Q[74] = i),
              (Q[75] = A))
            : (A = Q[75]),
          Q[76] !== eM
            ? ((_ = eM
                ? (0, l.jsx)(b.OO, {
                    children: (0, l.jsx)("p", { role: "alert", className: "text-sm text-danger", children: eM }),
                  })
                : null),
              (Q[76] = eM),
              (Q[77] = _))
            : (_ = Q[77]),
          (O =
            "credits" === er
              ? (0, l.jsx)(N, { identity: X, approvedYear: eg })
              : (0, l.jsxs)(l.Fragment, {
                  children: [
                    (0, l.jsxs)(b.OO, {
                      children: [
                        (0, l.jsxs)("div", {
                          className: "flex items-center gap-2",
                          children: [
                            (0, l.jsx)("h3", {
                              className: "font-semibold",
                              children: (0, l.jsx)(o.A, {
                                id: "codex.cme.dialog.claimYourCredits",
                                defaultMessage: "Claim your credits",
                              }),
                            }),
                            (0, l.jsx)(k.m, {
                              content: (0, l.jsx)(o.A, {
                                id: "codex.cme.dialog.thisActivityHasBeenPlannedAndImplementedIn",
                                defaultMessage:
                                  "This activity has been planned and implemented in accordance with the accreditation requirements and policies of the Accreditation Council for Continuing Medical Education (ACCME) through the joint providership of MEDICUSCME and OpenAI. MEDICUSCME is accredited by the ACCME to provide continuing medical education for physicians.",
                              }),
                              children: (0, l.jsx)(u.$, {
                                color: "ghost",
                                size: "iconCircleSm",
                                "aria-label": es.formatMessage({
                                  id: "codex.cme.dialog.cmeAccreditationInformation",
                                  defaultMessage: "CME accreditation information",
                                }),
                                children: (0, l.jsx)(p.ehD, { className: "text-codex-description" }),
                              }),
                            }),
                          ],
                        }),
                        "select" === ec
                          ? (0, l.jsx)("p", {
                              className: "text-sm text-codex-description",
                              children: (0, l.jsx)(o.A, {
                                id: "codex.cme.dialog.selectCmeConversationsToIncludeInYourCredit",
                                defaultMessage: "Select CME conversations to include in your credit claim",
                              }),
                            })
                          : (0, l.jsx)("p", {
                              className: "text-sm text-codex-description",
                              children: (0, l.jsx)(o.A, {
                                id: "codex.cme.dialog.completeThisShortQuestionnaireToSubmitYourClaim",
                                defaultMessage: "Complete this short questionnaire to submit your claim",
                              }),
                            }),
                      ],
                    }),
                    eI
                      ? (0, l.jsx)(b.OO, {
                          children: (0, l.jsx)("p", {
                            role: "status",
                            children: (0, l.jsx)(o.A, {
                              id: "codex.cme.dialog.loadingCmeProfile",
                              defaultMessage: "Loading CME profile\u2026",
                            }),
                          }),
                        })
                      : null,
                    eT
                      ? (0, l.jsxs)(b.OO, {
                          children: [
                            (0, l.jsx)("p", {
                              role: "alert",
                              children: (0, l.jsx)(o.A, {
                                id: "codex.cme.dialog.unableToLoadYourCmeProfile",
                                defaultMessage: "Unable to load your CME profile",
                              }),
                            }),
                            (0, l.jsx)(u.$, {
                              color: "secondary",
                              onClick: () => void eP(),
                              children: (0, l.jsx)(o.A, {
                                id: "codex.cme.dialog.tryAgain",
                                defaultMessage: "Try again",
                              }),
                            }),
                          ],
                        })
                      : null,
                    null == ek || ek.is_complete
                      ? null
                      : (0, l.jsx)(b.OO, {
                          children: (0, l.jsxs)("div", {
                            className: "flex flex-col items-start gap-3 rounded-lg border border-default p-4 text-sm",
                            children: [
                              (0, l.jsx)("p", {
                                children: (0, l.jsx)(o.A, {
                                  id: "codex.cme.dialog.completeYourCmeProfileInAccountSettingsAnd",
                                  defaultMessage:
                                    "Complete your CME profile in Account settings and confirm physician eligibility to claim CME credits",
                                }),
                              }),
                              (0, l.jsx)(u.$, {
                                color: "secondary",
                                disabled: eA,
                                onClick: () => {
                                  ;(J(), en("/settings/account"))
                                },
                                children: (0, l.jsx)(o.A, {
                                  id: "codex.cme.dialog.openAccountSettings",
                                  defaultMessage: "Open Account settings",
                                }),
                              }),
                            ],
                          }),
                        }),
                    "select" === ec
                      ? (0, l.jsxs)(l.Fragment, {
                          children: [
                            (0, l.jsx)(b.OO, {
                              children: (0, l.jsxs)("div", {
                                className: "flex items-center justify-between gap-3 text-sm select-none",
                                children: [
                                  (0, l.jsxs)("label", {
                                    className: "relative flex items-center gap-2",
                                    children: [
                                      (0, l.jsx)(x.S, {
                                        checked: d || (c.length > 0 && "indeterminate"),
                                        disabled: eA || null == r || 0 === r.length,
                                        onCheckedChange: () => eu(new Set(d ? [] : r?.map(G))),
                                      }),
                                      (0, l.jsx)(o.A, {
                                        id: "codex.cme.dialog.selectAll",
                                        defaultMessage: "Select all",
                                      }),
                                    ],
                                  }),
                                  c.length > 0
                                    ? (0, l.jsx)("span", {
                                        className: "text-codex-description",
                                        children: (0, l.jsx)(o.A, {
                                          id: "codex.cme.dialog.countSelected",
                                          defaultMessage: "{count} selected",
                                          values: { count: c.length },
                                        }),
                                      })
                                    : null,
                                ],
                              }),
                            }),
                            (0, l.jsx)(b.OO, {
                              children: (0, l.jsxs)("div", {
                                className: "overflow-hidden rounded-lg border border-default",
                                children: [
                                  eF
                                    ? (0, l.jsxs)("div", {
                                        className:
                                          "flex items-center justify-center py-10 text-sm text-codex-description",
                                        role: "status",
                                        children: [
                                          (0, l.jsx)(h.y, { className: "size-5" }),
                                          (0, l.jsx)("span", {
                                            className: "sr-only",
                                            children: (0, l.jsx)(o.A, {
                                              id: "codex.cme.dialog.loadingConversations",
                                              defaultMessage: "Loading conversations\u2026",
                                            }),
                                          }),
                                        ],
                                      })
                                    : null,
                                  eF || r?.length !== 0 || eL
                                    ? null
                                    : (0, l.jsx)("p", {
                                        className: "py-10 text-center text-sm text-codex-description",
                                        children: (0, l.jsx)(o.A, {
                                          id: "codex.cme.dialog.noCmeConversationsYet",
                                          defaultMessage: "No CME conversations yet",
                                        }),
                                      }),
                                  !eF && null != r && r.length > 0
                                    ? (0, l.jsx)("div", {
                                        className: "divide-default divide-y",
                                        children: r?.map((e) =>
                                          (0, l.jsx)(
                                            R,
                                            {
                                              conversation: e,
                                              selected: em.has(e.conversation_id),
                                              disabled: eA,
                                              onToggle: () =>
                                                eu((a) => {
                                                  let t = new Set(a)
                                                  return (
                                                    t.has(e.conversation_id)
                                                      ? t.delete(e.conversation_id)
                                                      : t.add(e.conversation_id),
                                                    t
                                                  )
                                                }),
                                              onRemove: () => {
                                                ;(eS(null), ew(e.conversation_id))
                                              },
                                            },
                                            e.conversation_id,
                                          ),
                                        ),
                                      })
                                    : null,
                                ],
                              }),
                            }),
                            eL
                              ? (0, l.jsxs)(b.OO, {
                                  children: [
                                    (0, l.jsx)("p", {
                                      role: "alert",
                                      children: (0, l.jsx)(o.A, {
                                        id: "codex.cme.dialog.unableToLoadCmeConversations",
                                        defaultMessage: "Unable to load CME conversations",
                                      }),
                                    }),
                                    (0, l.jsx)(u.$, {
                                      color: "secondary",
                                      onClick: () => void e$(),
                                      children: (0, l.jsx)(o.A, {
                                        id: "codex.cme.dialog.tryAgain",
                                        defaultMessage: "Try again",
                                      }),
                                    }),
                                  ],
                                })
                              : null,
                            ez
                              ? (0, l.jsx)(b.OO, {
                                  children: (0, l.jsx)(u.$, {
                                    color: "secondary",
                                    loading: eU,
                                    onClick: () => void eq(),
                                    children: (0, l.jsx)(o.A, {
                                      id: "codex.cme.dialog.loadMore",
                                      defaultMessage: "Load more",
                                    }),
                                  }),
                                })
                              : null,
                            c.length > 0
                              ? (0, l.jsx)(b.OO, {
                                  children: (0, l.jsx)(b.Es, {
                                    expandSingleButton: !1,
                                    children: (0, l.jsx)(u.$, {
                                      disabled: eA || ek?.is_complete !== !0 || eT,
                                      onClick: () => {
                                        ;(eS(null), ed("survey"))
                                      },
                                      children: (0, l.jsx)(o.A, {
                                        id: "codex.cme.dialog.next",
                                        defaultMessage: "Next",
                                      }),
                                    }),
                                  }),
                                })
                              : null,
                          ],
                        })
                      : (0, l.jsxs)("div", {
                          className: "flex flex-col gap-6 pt-6",
                          children: [
                            (0, l.jsx)("div", {
                              className: "flex flex-col gap-4",
                              children: c.map((e) =>
                                (0, l.jsx)(
                                  $,
                                  {
                                    conversation: e,
                                    response: eh[e.conversation_id] ?? F,
                                    disabled: eA,
                                    onChange: (a) => ev((t) => ({ ...t, [e.conversation_id]: a })),
                                    onRemove: () => j(e.conversation_id),
                                  },
                                  e.conversation_id,
                                ),
                              ),
                            }),
                            (0, l.jsxs)("div", {
                              className: "flex flex-col gap-2",
                              children: [
                                (0, l.jsxs)("label", {
                                  className: "relative flex items-start gap-2 text-sm select-none",
                                  children: [
                                    (0, l.jsx)(x.S, {
                                      variant: "secondary",
                                      checked: eb,
                                      disabled: eA,
                                      onCheckedChange: (e) => {
                                        ;(ey(e), eC(!1))
                                      },
                                      "aria-invalid": ej,
                                    }),
                                    (0, l.jsx)(o.A, {
                                      id: "codex.cme.dialog.iAgreeThatOpenaiMayShareMyName",
                                      defaultMessage:
                                        "I agree that OpenAI may share my name, date of birth, NPI and medical license information with our CME vendor and ACCME for credit administration.",
                                    }),
                                  ],
                                }),
                                ej
                                  ? (0, l.jsx)("p", {
                                      role: "alert",
                                      className: "text-sm text-danger",
                                      children: (0, l.jsx)(o.A, {
                                        id: "codex.cme.dialog.pleaseAgreeToTheCreditAdministrationDisclosureTo",
                                        defaultMessage:
                                          "Please agree to the credit administration disclosure to submit your claim",
                                      }),
                                    })
                                  : null,
                              ],
                            }),
                            (0, l.jsxs)("div", {
                              className: "flex items-center justify-between gap-3",
                              children: [
                                (0, l.jsx)(u.$, {
                                  color: "secondary",
                                  radius: "full",
                                  size: "medium",
                                  disabled: eA,
                                  onClick: () => ed("select"),
                                  children: (0, l.jsx)(o.A, { id: "codex.cme.dialog.back", defaultMessage: "Back" }),
                                }),
                                (0, l.jsx)(u.$, {
                                  radius: "full",
                                  size: "medium",
                                  type: "submit",
                                  disabled: !m || eT,
                                  loading: eA,
                                  children: (0, l.jsx)(o.A, {
                                    id: "codex.cme.dialog.submit",
                                    defaultMessage: "Submit",
                                  }),
                                }),
                              ],
                            }),
                          ],
                        }),
                  ],
                })),
          (Q[6] = ek),
          (Q[7] = eT),
          (Q[8] = eI),
          (Q[9] = eg),
          (Q[10] = eA),
          (Q[11] = eb),
          (Q[12] = eE?.pages),
          (Q[13] = eE?.pages.flatMap),
          (Q[14] = eM),
          (Q[15] = eq),
          (Q[16] = ez),
          (Q[17] = X),
          (Q[18] = es),
          (Q[19] = eF),
          (Q[20] = eL),
          (Q[21] = eU),
          (Q[22] = en),
          (Q[23] = et),
          (Q[24] = J),
          (Q[25] = ee),
          (Q[26] = eN),
          (Q[27] = e$),
          (Q[28] = eP),
          (Q[29] = ex),
          (Q[30] = eh),
          (Q[31] = el),
          (Q[32] = em),
          (Q[33] = ej),
          (Q[34] = ec),
          (Q[35] = er),
          (Q[36] = g),
          (Q[37] = f),
          (Q[38] = v),
          (Q[39] = w),
          (Q[40] = A),
          (Q[41] = _),
          (Q[42] = O),
          (Q[43] = E),
          (Q[44] = B),
          (Q[45] = L),
          (Q[46] = z),
          (Q[47] = U),
          (Q[48] = q),
          (Q[49] = D),
          (Q[50] = H),
          (Q[51] = W))
      } else
        ((g = Q[36]),
          (f = Q[37]),
          (v = Q[38]),
          (w = Q[39]),
          (A = Q[40]),
          (_ = Q[41]),
          (O = Q[42]),
          (E = Q[43]),
          (B = Q[44]),
          (L = Q[45]),
          (z = Q[46]),
          (U = Q[47]),
          (q = Q[48]),
          (D = Q[49]),
          (H = Q[50]),
          (W = Q[51]))
      return (
        Q[78] !== g ||
        Q[79] !== w ||
        Q[80] !== A ||
        Q[81] !== _ ||
        Q[82] !== O ||
        Q[83] !== q ||
        Q[84] !== D ||
        Q[85] !== H ||
        Q[86] !== W
          ? ((K = (0, l.jsxs)(g, { as: q, size: D, onSubmit: H, children: [W, w, A, _, O] })),
            (Q[78] = g),
            (Q[79] = w),
            (Q[80] = A),
            (Q[81] = _),
            (Q[82] = O),
            (Q[83] = q),
            (Q[84] = D),
            (Q[85] = H),
            (Q[86] = W),
            (Q[87] = K))
          : (K = Q[87]),
        Q[88] !== eA || Q[89] !== eM || Q[90] !== eN || Q[91] !== v
          ? ((V =
              null != eN
                ? (0, l.jsx)(T.lG, {
                    open: !0,
                    onOpenChange: (e) => {
                      e || eA || ew(null)
                    },
                    shouldIgnoreClickOutside: eA,
                    children: (0, l.jsxs)(b.R4, {
                      as: "form",
                      onSubmit: (e) => {
                        ;(e.preventDefault(), v())
                      },
                      children: [
                        (0, l.jsx)(b.c7, {
                          title: (0, l.jsx)(T.L3, {
                            children: (0, l.jsx)(o.A, {
                              id: "codex.cme.dialog.removeConversationFromClaim",
                              defaultMessage: "Remove conversation from Claim?",
                            }),
                          }),
                        }),
                        (0, l.jsxs)(b.OO, {
                          children: [
                            (0, l.jsx)(T.rr, {
                              children: (0, l.jsx)(o.A, {
                                id: "codex.cme.dialog.thisConversationWillNoLongerAppearInYour",
                                defaultMessage: "This conversation will no longer appear in your Claim list",
                              }),
                            }),
                            eM
                              ? (0, l.jsx)("p", { role: "alert", className: "text-sm text-danger", children: eM })
                              : null,
                          ],
                        }),
                        (0, l.jsx)(b.OO, {
                          children: (0, l.jsxs)(b.Es, {
                            children: [
                              (0, l.jsx)(u.$, {
                                color: "secondary",
                                disabled: eA,
                                onClick: () => ew(null),
                                children: (0, l.jsx)(o.A, { id: "codex.cme.dialog.cancel", defaultMessage: "Cancel" }),
                              }),
                              (0, l.jsx)(u.$, {
                                type: "submit",
                                color: "danger",
                                loading: eA,
                                children: (0, l.jsx)(o.A, { id: "codex.cme.dialog.remove", defaultMessage: "Remove" }),
                              }),
                            ],
                          }),
                        }),
                      ],
                    }),
                  })
                : null),
            (Q[88] = eA),
            (Q[89] = eM),
            (Q[90] = eN),
            (Q[91] = v),
            (Q[92] = V))
          : (V = Q[92]),
        Q[93] !== f ||
        Q[94] !== E ||
        Q[95] !== B ||
        Q[96] !== L ||
        Q[97] !== z ||
        Q[98] !== U ||
        Q[99] !== K ||
        Q[100] !== V
          ? ((Z = (0, l.jsxs)(f, {
              open: E,
              contentProps: B,
              onOpenChange: L,
              size: z,
              shouldIgnoreClickOutside: U,
              children: [K, V],
            })),
            (Q[93] = f),
            (Q[94] = E),
            (Q[95] = B),
            (Q[96] = L),
            (Q[97] = z),
            (Q[98] = U),
            (Q[99] = K),
            (Q[100] = V),
            (Q[101] = Z))
          : (Z = Q[101]),
        Z
      )
    }
    function G(e) {
      return e.conversation_id
    }
    function Y(e) {
      return e.conversations
    }
    function H() {
      let e,
        a = (0, s.c)(2),
        t = (0, n.Ul)(C.OX)
      return (
        a[0] !== t
          ? ((e = null == t ? null : (0, l.jsx)(W, { identity: t }, `${t.accountId}:${t.userId}`)),
            (a[0] = t),
            (a[1] = e))
          : (e = a[1]),
        e
      )
    }
    function W(e) {
      let a,
        t,
        b,
        y,
        j,
        w,
        A,
        _,
        M,
        S,
        k,
        I,
        T,
        P,
        O,
        E,
        B,
        R,
        L,
        $,
        z,
        U,
        q,
        F,
        G = (0, s.c)(79),
        { identity: Y } = e,
        H = (0, r.A)(),
        W = (0, d.Zp)(),
        [Z, Q] = (0, i.useState)("available")
      G[0] === Symbol.for("react.memo_cache_sentinel") ? ((a = new Set()), (G[0] = a)) : (a = G[0])
      let [X, J] = (0, i.useState)(a),
        [ee, ea] = (0, i.useState)(!1),
        { data: et, isLoading: el, isError: es, refetch: en } = (0, n._U)(C.Zf, Y)
      G[1] !== Y || G[2] !== Z
        ? ((t = "claimed" === Z ? { ...Y, status: "claimed" } : Y), (G[1] = Y), (G[2] = Z), (G[3] = t))
        : (t = G[3])
      let {
        data: ei,
        isLoading: er,
        isError: eo,
        refetch: ec,
        hasNextPage: ed,
        fetchNextPage: em,
        isFetchingNextPage: eu,
      } = (0, n._U)(C.CC, t)
      G[4] !== ei?.pages || G[5] !== ei?.pages.flatMap || G[6] !== X
        ? ((b = ei?.pages.flatMap(V)),
          (y = b?.filter((e) => X.has(e.conversation_id))),
          (G[4] = ei?.pages),
          (G[5] = ei?.pages.flatMap),
          (G[6] = X),
          (G[7] = b),
          (G[8] = y))
        : ((b = G[7]), (y = G[8]))
      let ex = y,
        ep = "available" === Z ? (ex?.length ?? 0) : 0,
        eg = null != b && b.length > 0 && ep === b.length
      return (
        G[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, l.jsx)(o.A, {
              id: "codex.cme.page.title",
              defaultMessage: "Continuing Medical Education (CME)",
            })),
            (w = (0, l.jsx)(o.A, { id: "codex.cme.page.subtitle", defaultMessage: "Claim your CME" })),
            (G[9] = j),
            (G[10] = w))
          : ((j = G[9]), (w = G[10])),
        G[11] !== H
          ? ((A = H.formatMessage({ id: "codex.cme.page.tabs", defaultMessage: "CME activities" })),
            (G[11] = H),
            (G[12] = A))
          : (A = G[12]),
        G[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = {
              key: "available",
              name: (0, l.jsx)(o.A, { id: "codex.cme.page.available", defaultMessage: "Available" }),
            }),
            (G[13] = _))
          : (_ = G[13]),
        G[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = [
              _,
              { key: "claimed", name: (0, l.jsx)(o.A, { id: "codex.cme.page.claimed", defaultMessage: "Claimed" }) },
            ]),
            (G[14] = M))
          : (M = G[14]),
        G[15] !== A || G[16] !== Z
          ? ((S = (0, l.jsx)(f.uC, {
              inset: !1,
              children: (0, l.jsx)(v.t, { ariaLabel: A, selectedKey: Z, variant: "browse", onSelect: Q, tabs: M }),
            })),
            (G[15] = A),
            (G[16] = Z),
            (G[17] = S))
          : (S = G[17]),
        G[18] !== et || G[19] !== W || G[20] !== Z
          ? ((k =
              "available" !== Z || null == et || et.is_complete
                ? null
                : (0, l.jsx)(m.l, {
                    variant: "settings",
                    icon: (0, l.jsx)(p.pq1, {}),
                    stackOnNarrow: !0,
                    content: (0, l.jsx)(o.A, {
                      id: "codex.cme.dialog.completeYourCmeProfileInAccountSettingsAnd",
                      defaultMessage:
                        "Complete your CME profile in Account settings and confirm physician eligibility to claim CME credits",
                    }),
                    primaryCtaText: (0, l.jsx)(o.A, {
                      id: "codex.cme.page.accountSettings",
                      defaultMessage: "Account settings",
                    }),
                    onPrimaryCtaClick: () => void W("/settings/account"),
                  })),
            (G[18] = et),
            (G[19] = W),
            (G[20] = Z),
            (G[21] = k))
          : (k = G[21]),
        G[22] !== el || G[23] !== Z
          ? ((I =
              el && "available" === Z
                ? (0, l.jsx)("p", {
                    role: "status",
                    children: (0, l.jsx)(o.A, {
                      id: "codex.cme.dialog.loadingCmeProfile",
                      defaultMessage: "Loading CME profile\u2026",
                    }),
                  })
                : null),
            (G[22] = el),
            (G[23] = Z),
            (G[24] = I))
          : (I = G[24]),
        G[25] !== es || G[26] !== en || G[27] !== Z
          ? ((T =
              es && "available" === Z
                ? (0, l.jsx)(m.l, {
                    type: "error",
                    content: (0, l.jsx)(o.A, {
                      id: "codex.cme.dialog.unableToLoadYourCmeProfile",
                      defaultMessage: "Unable to load your CME profile",
                    }),
                    primaryCtaText: (0, l.jsx)(o.A, { id: "codex.cme.page.retryProfile", defaultMessage: "Try again" }),
                    onPrimaryCtaClick: () => void en(),
                  })
                : null),
            (G[25] = es),
            (G[26] = en),
            (G[27] = Z),
            (G[28] = T))
          : (T = G[28]),
        G[29] !== er
          ? ((P = er
              ? (0, l.jsxs)("div", {
                  role: "status",
                  className: "flex justify-center gap-2 py-10",
                  children: [
                    (0, l.jsx)(h.y, {}),
                    (0, l.jsx)(o.A, { id: "codex.cme.page.loading", defaultMessage: "Loading CME activities\u2026" }),
                  ],
                })
              : null),
            (G[29] = er),
            (G[30] = P))
          : (P = G[30]),
        G[31] !== eg || G[32] !== b || G[33] !== H || G[34] !== W || G[35] !== ep || G[36] !== X || G[37] !== Z
          ? ((O =
              null != b && b.length > 0
                ? (0, l.jsx)("div", {
                    className: "overflow-x-auto",
                    children: (0, l.jsxs)("table", {
                      className: "w-full text-start text-sm",
                      children: [
                        (0, l.jsx)("thead", {
                          className: "text-secondary",
                          children: (0, l.jsxs)("tr", {
                            className: "border-b border-default",
                            children: [
                              "available" === Z
                                ? (0, l.jsx)("th", {
                                    scope: "col",
                                    className: "w-12 py-3 pe-4",
                                    children: (0, l.jsx)("div", {
                                      className: "relative flex justify-center",
                                      children: (0, l.jsx)(x.S, {
                                        checked: ep > 0 && (eg || "indeterminate"),
                                        onCheckedChange: () => J(eg ? new Set() : new Set(b.map(K))),
                                        "aria-label": H.formatMessage({
                                          id: "codex.cme.page.selectAll",
                                          defaultMessage: "Select all loaded activities",
                                        }),
                                      }),
                                    }),
                                  })
                                : null,
                              (0, l.jsx)("th", {
                                scope: "col",
                                className: "w-24 py-3 pe-4 text-start font-normal",
                                children: (0, l.jsx)(o.A, { id: "codex.cme.page.credits", defaultMessage: "Credits" }),
                              }),
                              (0, l.jsx)("th", {
                                scope: "col",
                                className: "py-3 pe-4 text-start font-normal",
                                children: (0, l.jsx)(o.A, {
                                  id: "codex.cme.page.conversation",
                                  defaultMessage: "Conversation",
                                }),
                              }),
                              (0, l.jsx)("th", {
                                scope: "col",
                                className: "py-3 text-start font-normal whitespace-nowrap",
                                children:
                                  "claimed" === Z
                                    ? (0, l.jsx)(o.A, {
                                        id: "codex.cme.page.dateClaimed",
                                        defaultMessage: "Date claimed",
                                      })
                                    : (0, l.jsx)(o.A, { id: "codex.cme.page.date", defaultMessage: "Date" }),
                              }),
                            ],
                          }),
                        }),
                        (0, l.jsx)("tbody", {
                          children: b.map((e) => {
                            let a =
                                e.title ||
                                e.prompt_text ||
                                H.formatMessage({
                                  id: "codex.cme.page.untitled",
                                  defaultMessage: "Untitled conversation",
                                }),
                              t = "claimed" === Z ? e.claimed_at : e.created_at
                            return (0, l.jsxs)(
                              "tr",
                              {
                                className: "border-b border-default",
                                children: [
                                  "available" === Z
                                    ? (0, l.jsx)("td", {
                                        className: "py-4 pe-4",
                                        children: (0, l.jsx)("div", {
                                          className: "relative flex justify-center",
                                          children: (0, l.jsx)(x.S, {
                                            checked: X.has(e.conversation_id),
                                            onCheckedChange: (a) =>
                                              J((t) => {
                                                let l = new Set(t)
                                                return (a ? l.add(e.conversation_id) : l.delete(e.conversation_id), l)
                                              }),
                                            "aria-label": H.formatMessage(
                                              { id: "codex.cme.page.selectActivity", defaultMessage: "Select {title}" },
                                              { title: a },
                                            ),
                                          }),
                                        }),
                                      })
                                    : null,
                                  (0, l.jsx)("td", {
                                    className: "py-4 pe-4",
                                    children:
                                      null != e.credits
                                        ? (0, l.jsx)(c.Gr, { value: e.credits, maximumFractionDigits: 2 })
                                        : (0, l.jsx)(o.A, {
                                            id: "codex.cme.page.unavailableValue",
                                            defaultMessage: "\u2014",
                                          }),
                                  }),
                                  (0, l.jsx)("td", {
                                    className: "max-w-0 py-4 pe-4",
                                    children: (0, l.jsx)("button", {
                                      type: "button",
                                      className: "block w-full cursor-interaction truncate text-start hover:underline",
                                      title: a,
                                      onClick: () => void W(`/c/${e.conversation_id}`),
                                      children: a,
                                    }),
                                  }),
                                  (0, l.jsx)("td", {
                                    className: "py-4 whitespace-nowrap text-secondary",
                                    children: t
                                      ? (0, l.jsx)(c.XU, { value: t, year: "numeric", month: "short", day: "numeric" })
                                      : (0, l.jsx)(o.A, {
                                          id: "codex.cme.page.unavailableValue",
                                          defaultMessage: "\u2014",
                                        }),
                                  }),
                                ],
                              },
                              e.conversation_id,
                            )
                          }),
                        }),
                      ],
                    }),
                  })
                : null),
            (G[31] = eg),
            (G[32] = b),
            (G[33] = H),
            (G[34] = W),
            (G[35] = ep),
            (G[36] = X),
            (G[37] = Z),
            (G[38] = O))
          : (O = G[38]),
        G[39] !== b?.length || G[40] !== eo || G[41] !== er || G[42] !== Z
          ? ((E =
              er || eo || b?.length !== 0
                ? null
                : (0, l.jsx)("p", {
                    className: "py-10 text-center text-secondary",
                    children:
                      "claimed" === Z
                        ? (0, l.jsx)(o.A, {
                            id: "codex.cme.page.emptyClaimed",
                            defaultMessage: "No claimed CME activities yet",
                          })
                        : (0, l.jsx)(o.A, {
                            id: "codex.cme.page.emptyAvailable",
                            defaultMessage: "No CME activities available to claim",
                          }),
                  })),
            (G[39] = b?.length),
            (G[40] = eo),
            (G[41] = er),
            (G[42] = Z),
            (G[43] = E))
          : (E = G[43]),
        G[44] !== eo || G[45] !== ec
          ? ((B = eo
              ? (0, l.jsx)(m.l, {
                  type: "error",
                  content: (0, l.jsx)(o.A, {
                    id: "codex.cme.page.loadError",
                    defaultMessage: "Unable to load CME activities",
                  }),
                  primaryCtaText: (0, l.jsx)(o.A, {
                    id: "codex.cme.page.retryActivities",
                    defaultMessage: "Try again",
                  }),
                  onPrimaryCtaClick: () => void ec(),
                })
              : null),
            (G[44] = eo),
            (G[45] = ec),
            (G[46] = B))
          : (B = G[46]),
        G[47] !== em || G[48] !== ed || G[49] !== eu
          ? ((R = ed
              ? (0, l.jsx)("div", {
                  children: (0, l.jsx)(u.$, {
                    color: "secondary",
                    loading: eu,
                    onClick: () => void em(),
                    children: (0, l.jsx)(o.A, { id: "codex.cme.page.loadMore", defaultMessage: "Load more" }),
                  }),
                })
              : null),
            (G[47] = em),
            (G[48] = ed),
            (G[49] = eu),
            (G[50] = R))
          : (R = G[50]),
        G[51] !== Y || G[52] !== Z
          ? ((L =
              "claimed" === Z
                ? (0, l.jsx)("section", {
                    className: "flex flex-col gap-4",
                    children: (0, l.jsx)(N, { identity: Y, approvedYear: null }),
                  })
                : null),
            (G[51] = Y),
            (G[52] = Z),
            (G[53] = L))
          : (L = G[53]),
        G[54] !== k ||
        G[55] !== I ||
        G[56] !== T ||
        G[57] !== P ||
        G[58] !== O ||
        G[59] !== E ||
        G[60] !== B ||
        G[61] !== R ||
        G[62] !== L
          ? (($ = (0, l.jsxs)("div", { className: "flex flex-col gap-6 pb-6", children: [k, I, T, P, O, E, B, R, L] })),
            (G[54] = k),
            (G[55] = I),
            (G[56] = T),
            (G[57] = P),
            (G[58] = O),
            (G[59] = E),
            (G[60] = B),
            (G[61] = R),
            (G[62] = L),
            (G[63] = $))
          : ($ = G[63]),
        G[64] !== $ || G[65] !== S
          ? ((z = (0, l.jsx)(g.d, { title: j, subtitle: w, controls: S, children: $ })),
            (G[64] = $),
            (G[65] = S),
            (G[66] = z))
          : (z = G[66]),
        G[67] !== et?.is_complete || G[68] !== es || G[69] !== ep
          ? ((U =
              ep > 0
                ? (0, l.jsxs)("div", {
                    className: "flex shrink-0 items-center justify-between gap-4 border-t border-default px-6 py-4",
                    children: [
                      (0, l.jsx)("span", {
                        "aria-live": "polite",
                        children: (0, l.jsx)(o.A, {
                          id: "codex.cme.page.selected",
                          defaultMessage: "{count, plural, one {# activity selected} other {# activities selected}}",
                          values: { count: ep },
                        }),
                      }),
                      (0, l.jsx)(u.$, {
                        color: "primary",
                        disabled: et?.is_complete !== !0 || es,
                        onClick: () => ea(!0),
                        children: (0, l.jsx)(o.A, { id: "codex.cme.page.claim", defaultMessage: "Claim CME" }),
                      }),
                    ],
                  })
                : null),
            (G[67] = et?.is_complete),
            (G[68] = es),
            (G[69] = ep),
            (G[70] = U))
          : (U = G[70]),
        G[71] !== ee || G[72] !== Y || G[73] !== X
          ? ((q = ee
              ? (0, l.jsx)(D, {
                  identity: Y,
                  initialSelectedIds: X,
                  onClose: () => ea(!1),
                  onClaimApproved: () => {
                    ;(ea(!1), J(new Set()), Q("claimed"))
                  },
                })
              : null),
            (G[71] = ee),
            (G[72] = Y),
            (G[73] = X),
            (G[74] = q))
          : (q = G[74]),
        G[75] !== z || G[76] !== U || G[77] !== q
          ? ((F = (0, l.jsxs)("div", { className: "flex h-full min-h-0 flex-col", children: [z, U, q] })),
            (G[75] = z),
            (G[76] = U),
            (G[77] = q),
            (G[78] = F))
          : (F = G[78]),
        F
      )
    }
    function K(e) {
      return e.conversation_id
    }
    function V(e) {
      return e.conversations
    }
  },
  v3GR(e, a, t) {
    var l = t("fo2r"),
      s = t("ChYf"),
      n = t("SPnB"),
      i = t("Kwur"),
      r = t("OWtl"),
      o = t("CwT5"),
      c = t("ripK"),
      d = t("rvFo")
    let m = (0, l.un)(r.u, ({ get: e }) => {
        if (!e(s.G, { name: "chatgpt.cme" }).isCapable) return null
        let a = e(n.m0),
          { userId: t } = e(n.PO)
        return "allowed" === a.status && "accountId" in a && null != a.accountId && null != t
          ? { accountId: a.accountId, userId: t }
          : null
      }),
      u = (0, l.vU)(r.u, (e, { get: a, scope: t }) => ({
        queryKey: ["cme-account", e.accountId, e.userId],
        enabled: g(e, a(m)),
        staleTime: d.D.FIVE_MINUTES,
        queryFn: async ({ signal: a }) => {
          f(t, e)
          let l = await i.Request.safeGet("/cme/account", {
            additionalHeaders: { "ChatGPT-Account-Id": e.accountId },
            signal: a,
          })
          return (f(t, e), l)
        },
      })),
      x = (0, l.N3)(r.u, (e, { get: a, scope: t }) => ({
        queryKey: ["claimed" === e.status ? "cme-claimed-conversations" : "cme-conversations", e.accountId, e.userId],
        enabled: g(e, a(m)),
        staleTime: 0,
        gcTime: 0,
        initialPageParam: 1,
        getNextPageParam: (e) => e.next_page ?? void 0,
        queryFn: async ({ pageParam: a, signal: l }) => {
          f(t, e)
          let s = await i.Request.safeGet("/cme/conversations", {
            parameters: { query: { page: a, page_size: 25, status: e.status } },
            additionalHeaders: { "ChatGPT-Account-Id": e.accountId },
            signal: l,
          })
          return (f(t, e), s)
        },
      })),
      p = (0, l.N3)(r.u, (e, { get: a, scope: t }) => ({
        queryKey: ["cme-credits", e.accountId, e.userId],
        enabled: g(e, a(m)),
        staleTime: 0,
        gcTime: 0,
        initialPageParam: 1,
        getNextPageParam: (e) => e.next_page ?? void 0,
        queryFn: async ({ pageParam: a, signal: l }) => {
          f(t, e)
          let s = await i.Request.safeGet("/cme/credits", {
            parameters: { query: { page: a, page_size: 25 } },
            additionalHeaders: { "ChatGPT-Account-Id": e.accountId },
            signal: l,
          })
          return (f(t, e), s)
        },
      }))
    function g(e, a) {
      return e.accountId === a?.accountId && e.userId === a.userId
    }
    function f(e, a) {
      if (!g(a, e.get(m))) throw Error("CME workspace or user changed during the request.")
    }
    t.d(
      a,
      {},
      {
        CC: x,
        CP: p,
        Kt: async function (e, a, t) {
          f(e, a)
          let l = await i.Request.safePatch("/cme/account", {
            requestBody: t,
            additionalHeaders: { "ChatGPT-Account-Id": a.accountId },
          })
          return (f(e, a), e.query.setData(u, a, l), await e.query.invalidate(u, a), f(e, a), l)
        },
        OX: m,
        ZB: async function (e, a, t) {
          ;(f(e, a),
            await i.Request.safePost("/cme/conversations/{conversation_id}/remove", {
              parameters: { path: { conversation_id: t } },
              additionalHeaders: { "ChatGPT-Account-Id": a.accountId },
            }),
            f(e, a),
            await e.query.invalidate(x, a),
            f(e, a))
        },
        Zf: u,
        mL: async function (e, a, t) {
          f(e, a)
          let l = await i.Request.getResponse("/cme/credits/{calendar_year}/artifact", {
              parameters: { path: { calendar_year: t } },
              additionalHeaders: { "ChatGPT-Account-Id": a.accountId },
            }),
            s = await l.blob()
          ;(f(e, a), (0, c.W)(s, (0, o.u)(l.headers.get("Content-Disposition")) ?? `cme-transcript-${t}.pdf`))
        },
        qk: async function (e, a, t) {
          f(e, a)
          let l = await i.Request.safePost("/cme/claims", {
            requestBody: t,
            additionalHeaders: { "ChatGPT-Account-Id": a.accountId },
          })
          return (
            f(e, a),
            await Promise.all([
              e.query.invalidate(x, a),
              e.query.invalidate(x, { ...a, status: "claimed" }),
              e.query.invalidate(p, a),
            ]),
            f(e, a),
            l
          )
        },
      },
    )
  },
  CwT5(e, a, t) {
    function l(e) {
      if (0 === e.trim().length || "." === e || ".." === e || e.includes("/") || e.includes("\\")) return !1
      for (let a of e) {
        let e = a.charCodeAt(0)
        if (e <= 31 || 127 === e) return !1
      }
      return !0
    }
    t.d(
      a,
      {},
      {
        u: function (e) {
          if (!e) return null
          let a = new Map()
          for (let t of e.matchAll(/(?:^|;)\s*([^=\s;]+)\s*=\s*(?:"((?:\\.|[^"\\])*)"|([^;]*))/g)) {
            let e = t[1]?.toLowerCase()
            if ("filename" !== e && "filename*" !== e) continue
            let l = t[2],
              s = void 0 === l ? (t[3]?.trim() ?? "") : l.replace(/\\"/g, '"')
            a.has(e) || a.set(e, s)
          }
          let t = a.get("filename*"),
            s = t?.match(/^utf-8'[^']*'(.*)$/i)?.[1]
          if (s)
            try {
              let e = decodeURIComponent(s)
              if (l(e)) return e
            } catch {}
          let n = a.get("filename")
          return n && l(n) ? n : null
        },
      },
    )
  },
}
//# sourceMappingURL=583168.087d71dcb8.js.map
