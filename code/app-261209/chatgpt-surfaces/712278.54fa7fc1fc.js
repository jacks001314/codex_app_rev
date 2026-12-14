export const __rspack_esm_ids = [712278]
export const __webpack_modules__ = {
  BrP7(e, t, a) {
    a.d(t, { t: () => C })
    var s = a("alUj"),
      l = a("niyd"),
      n = a("s3Uq"),
      i = a("on57"),
      r = a("HgnK"),
      o = a("nucZ"),
      d = a("AApV"),
      c = a("UxN3"),
      m = a("L8Yo"),
      u = a("Fx3v"),
      x = a("hZax"),
      f = a("v2mk"),
      g = a("ygO2")
    let h = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function b(e) {
      let t,
        a,
        n,
        r,
        o,
        d,
        c,
        m,
        u,
        x,
        f,
        b,
        p = (0, l.c)(26)
      p[0] !== e
        ? (({ children: t, icon: a, size: r, surface: o, labelVisibility: d, ...n } = e),
          (p[0] = e),
          (p[1] = t),
          (p[2] = a),
          (p[3] = n),
          (p[4] = r),
          (p[5] = o),
          (p[6] = d))
        : ((t = p[1]), (a = p[2]), (n = p[3]), (r = p[4]), (o = p[5]), (d = p[6]))
      let y = void 0 === o ? "elevated" : o,
        v = void 0 === d ? "visible" : d,
        j = "large" === r && "visible" === v && "pb-1.5"
      p[7] !== j ? ((c = (0, i.A)("group/labeled-icon flex-col gap-1.5", j)), (p[7] = j), (p[8] = c)) : (c = p[8])
      let N = "elevated" === y ? "border shadow-xs" : "border-hairline",
        _ = h[r]
      ;(p[9] !== N || p[10] !== _.icon
        ? ((m = (0, i.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            N,
            _.icon,
          )),
          (p[9] = N),
          (p[10] = _.icon),
          (p[11] = m))
        : (m = p[11]),
        p[12] !== a || p[13] !== m
          ? ((u = (0, s.jsx)("span", { className: m, children: a })), (p[12] = a), (p[13] = m), (p[14] = u))
          : (u = p[14]))
      let w = "hidden" === v ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        C = "visible" === v && h[r].caption
      return (
        p[15] !== C || p[16] !== w ? ((x = (0, i.A)(w, C)), (p[15] = C), (p[16] = w), (p[17] = x)) : (x = p[17]),
        p[18] !== t || p[19] !== x
          ? ((f = (0, s.jsx)("span", { className: x, children: t })), (p[18] = t), (p[19] = x), (p[20] = f))
          : (f = p[20]),
        p[21] !== n || p[22] !== f || p[23] !== c || p[24] !== u
          ? ((b = (0, s.jsxs)(g.$, {
              ...n,
              className: c,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [u, f],
            })),
            (p[21] = n),
            (p[22] = f),
            (p[23] = c),
            (p[24] = u),
            (p[25] = b))
          : (b = p[25]),
        b
      )
    }
    let p = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      y = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${p} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      v = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      j = {
        ...y,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${v} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      N = {
        ...y,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      _ = {
        ...y,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      w = {
        text: {
          ...y,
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
        toolbar: y,
        settings: { ...y, tabButtonClassName: `${p} button-toolbar` },
        search: {
          ...y,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ...y,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ...y,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${y.tabButtonClassName} ring-inset`,
        },
        pill: {
          ...y,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ...y, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: j,
        searchFilter: {
          ...j,
          tabButtonClassName: `${v} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ..._, tabButtonClassName: `${_.tabButtonClassName} px-4` },
        sectionFilter: {
          ...j,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${v} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...j,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${v} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ...y,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: _,
        directory: {
          ...y,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: N,
        segmentedPillMuted: {
          ...N,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...N,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ...y,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ...y, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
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
    function C(e) {
      let t,
        a,
        r,
        o = (0, l.c)(45),
        {
          tabs: h,
          selectedKey: p,
          onSelect: y,
          onTabClick: v,
          onTabHover: j,
          onTabLeave: N,
          className: _,
          fill: C,
          scrollable: S,
          tabListRef: M,
          variant: I,
          ariaLabel: B,
          ariaLabelledBy: E,
          activationMode: z,
          animateSelection: $,
          dividerBefore: T,
        } = e,
        D = void 0 !== C && C,
        P = void 0 !== S && S,
        F = void 0 === I ? "segmented" : I,
        U = void 0 === z ? "automatic" : z,
        L = void 0 !== $ && $,
        O = (0, d.useId)(),
        R = w[F]
      o[0] !== F ? ((t = (0, f.E)(F, "inset", "choice")), (o[0] = F), (o[1] = t)) : (t = o[1])
      let q = t,
        V = (0, x.Zj)(!q && "icon" !== F && "text-secondary" === R.unselectedTextClassName && "2200939124")
      o[2] !== L || o[3] !== F
        ? ((a = L && (0, f.E)(F, "segmentedPill", "segmentedPillMuted")), (o[2] = L), (o[3] = F), (o[4] = a))
        : (a = o[4])
      let G = a,
        W = G ? "text-default font-medium" : R.selectedClassName
      if (
        o[5] !== U ||
        o[6] !== G ||
        o[7] !== B ||
        o[8] !== E ||
        o[9] !== _ ||
        o[10] !== T ||
        o[11] !== D ||
        o[12] !== y ||
        o[13] !== v ||
        o[14] !== j ||
        o[15] !== N ||
        o[16] !== R.closeButtonClassName ||
        o[17] !== R.itemClassName ||
        o[18] !== R.listClassName ||
        o[19] !== R.segmentedEdges ||
        o[20] !== R.selectionIndicator ||
        o[21] !== R.tabButtonClassName ||
        o[22] !== R.textSizeClassName ||
        o[23] !== R.unselectedClassName ||
        o[24] !== R.unselectedTextClassName ||
        o[25] !== P ||
        o[26] !== W ||
        o[27] !== p ||
        o[28] !== O ||
        o[29] !== M ||
        o[30] !== h ||
        o[31] !== V ||
        o[32] !== q ||
        o[33] !== F
      ) {
        let e,
          t,
          a = (0, i.A)(V ? "text-tertiary" : R.unselectedTextClassName, R.unselectedClassName),
          l = q ? g.$ : "button"
        ;(o[35] !== _ || o[36] !== D || o[37] !== R.listClassName || o[38] !== P
          ? ((e = (0, i.A)(R.listClassName, { "w-full": D, "hide-scrollbar overflow-x-auto overflow-y-hidden": P }, _)),
            (o[35] = _),
            (o[36] = D),
            (o[37] = R.listClassName),
            (o[38] = P),
            (o[39] = e))
          : (e = o[39]),
          o[40] !== U || o[41] !== y || o[42] !== P || o[43] !== h
            ? ((t = (e) => {
                let t
                if ((0, u.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let a = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  s = a.findIndex((t) => t === e.target)
                if (s < 0 || 0 === a.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let l = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? a.length - 1
                      : (s + (e.key === (l ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + a.length) % a.length),
                  a[t]?.focus(),
                  P && a[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let n = h[t]
                null != n && "automatic" === U && y(n.key, e.timeStamp)
              }),
              (o[40] = U),
              (o[41] = y),
              (o[42] = P),
              (o[43] = h),
              (o[44] = t))
            : (t = o[44]),
          (r = (0, s.jsx)("div", {
            ref: M,
            role: "tablist",
            tabIndex: -1,
            "aria-label": B,
            "aria-labelledby": E,
            className: e,
            onWheel: P ? k : void 0,
            onKeyDown: t,
            children: h.map((e, t) => {
              let r,
                o,
                d = e.key === p,
                u = d ? W : a,
                x = 0 === t,
                f = t === h.length - 1,
                g = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": d,
                  tabIndex: d || (null == p && x) ? 0 : -1,
                  onPointerEnter: null == j ? void 0 : () => j(e.key),
                  onPointerLeave: N,
                  onClick: (t) => {
                    ;((d && "manual" !== U) || y(e.key, t.timeStamp), v?.(e.key))
                  },
                }
              return (
                "inset" === F
                  ? ((r = d ? "segmentedInsetSelected" : "ghost"), (o = "compact"))
                  : "choice" === F && ((r = d ? "choiceSelected" : "outlineGhost"), (o = "dialogAction")),
                (0, s.jsxs)(
                  "div",
                  {
                    className: (0, i.A)("relative flex min-w-0 items-center", R.itemClassName, {
                      "flex-1": D,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      x || e.key !== T
                        ? null
                        : (0, s.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === F
                        ? (0, s.jsx)(b, { ...g, icon: e.icon, size: "large", children: e.name })
                        : (0, s.jsxs)(l, {
                            ...g,
                            className: (0, i.A)(
                              { "min-w-0 flex-1 justify-center": D, "relative isolate": G },
                              !q && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                R.textSizeClassName ?? "text-sm",
                                R.tabButtonClassName,
                                "browse" === F && (e.iconOnly && !D ? "w-9 justify-center" : "px-4"),
                                P && "ring-inset",
                                R.segmentedEdges && x && "rounded-l-md",
                                R.segmentedEdges && f && "rounded-r-md",
                                "browse" === F && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", d && "ring-1 ring-border-strong"]
                                  : u,
                              ],
                            ),
                            color: r,
                            radius: "choice" === F ? "full" : void 0,
                            size: o,
                            children: [
                              G && d ? (0, s.jsx)(A, { layoutId: O }) : null,
                              null != e.icon
                                ? (0, s.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || D
                                ? (0, s.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === R.selectionIndicator && d
                        ? (0, s.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, s.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, i.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              R.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, s.jsx)(c.bF, {
                              "aria-hidden": !1,
                              asset16: n.Q,
                              legacyIcon: m.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      R.segmentedEdges && !f
                        ? (0, s.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (o[5] = U),
          (o[6] = G),
          (o[7] = B),
          (o[8] = E),
          (o[9] = _),
          (o[10] = T),
          (o[11] = D),
          (o[12] = y),
          (o[13] = v),
          (o[14] = j),
          (o[15] = N),
          (o[16] = R.closeButtonClassName),
          (o[17] = R.itemClassName),
          (o[18] = R.listClassName),
          (o[19] = R.segmentedEdges),
          (o[20] = R.selectionIndicator),
          (o[21] = R.tabButtonClassName),
          (o[22] = R.textSizeClassName),
          (o[23] = R.unselectedClassName),
          (o[24] = R.unselectedTextClassName),
          (o[25] = P),
          (o[26] = W),
          (o[27] = p),
          (o[28] = O),
          (o[29] = M),
          (o[30] = h),
          (o[31] = V),
          (o[32] = q),
          (o[33] = F),
          (o[34] = r))
      } else r = o[34]
      return r
    }
    function k(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function A(e) {
      let t,
        a,
        n = (0, l.c)(5),
        { layoutId: i } = e,
        d = 0.25 * !(0, r.I)()
      return (
        n[0] !== d ? ((t = { type: "spring", duration: d, bounce: 0 }), (n[0] = d), (n[1] = t)) : (t = n[1]),
        n[2] !== i || n[3] !== t
          ? ((a = (0, s.jsx)(o.P.span, {
              "aria-hidden": !0,
              layoutId: i,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (n[2] = i),
            (n[3] = t),
            (n[4] = a))
          : (a = n[4]),
        a
      )
    }
  },
  MLGW(e, t, a) {
    a.d(t, { ConnectedEmailDialogBody: () => eu })
    var s = a("alUj"),
      l = a("niyd"),
      n = a("fo2r"),
      i = a("AApV"),
      r = a("Uokk"),
      o = a("F0xz"),
      d = a("AWNZ"),
      c = a("OMIV"),
      m = a("FGEQ"),
      u = a("VsZQ"),
      x = a("ygO2"),
      f = a("bVeK"),
      g = a("zLIa"),
      h = a("VDGE"),
      b = a("Pmvo"),
      p = a("on57")
    function y(e) {
      let t,
        a,
        n,
        o,
        d,
        c,
        m,
        u,
        x = (0, l.c)(27),
        { title: g, count: h, children: b, open: y, onOpenChange: v, action: j } = e,
        N = (0, i.useId)()
      ;(x[0] !== v || x[1] !== y ? ((t = () => v(!y)), (x[0] = v), (x[1] = y), (x[2] = t)) : (t = x[2]),
        x[3] !== h || x[4] !== y
          ? ((a =
              y || null == h
                ? null
                : (0, s.jsx)("span", {
                    children: (0, s.jsx)(r.A, {
                      id: "orbit.email.section.count",
                      defaultMessage: "\u2022 {count, number}",
                      values: { count: h },
                    }),
                  })),
            (x[3] = h),
            (x[4] = y),
            (x[5] = a))
          : (a = x[5]))
      let _ = y ? "rotate-90" : "rtl:rotate-180"
      ;(x[6] !== _
        ? ((n = (0, p.A)("opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100", _)),
          (x[6] = _),
          (x[7] = n))
        : (n = x[7]),
        x[8] !== n ? ((o = (0, s.jsx)(f.uM3, { className: n })), (x[8] = n), (x[9] = o)) : (o = x[9]),
        x[10] !== N || x[11] !== y || x[12] !== t || x[13] !== a || x[14] !== o || x[15] !== g
          ? ((d = (0, s.jsxs)("button", {
              type: "button",
              className:
                "group flex min-h-7 flex-1 cursor-interaction items-center gap-1 text-start text-sm font-medium text-secondary hover:text-default",
              "aria-expanded": y,
              "aria-controls": N,
              onClick: t,
              children: [g, a, o],
            })),
            (x[10] = N),
            (x[11] = y),
            (x[12] = t),
            (x[13] = a),
            (x[14] = o),
            (x[15] = g),
            (x[16] = d))
          : (d = x[16]),
        x[17] !== j || x[18] !== d
          ? ((c = (0, s.jsxs)("div", { className: "flex items-center justify-between", children: [d, j] })),
            (x[17] = j),
            (x[18] = d),
            (x[19] = c))
          : (c = x[19]))
      let w = !y,
        C = y ? b : null
      return (
        x[20] !== N || x[21] !== w || x[22] !== C
          ? ((m = (0, s.jsx)("div", { id: N, hidden: w, children: C })),
            (x[20] = N),
            (x[21] = w),
            (x[22] = C),
            (x[23] = m))
          : (m = x[23]),
        x[24] !== m || x[25] !== c
          ? ((u = (0, s.jsxs)("section", { children: [c, m] })), (x[24] = m), (x[25] = c), (x[26] = u))
          : (u = x[26]),
        u
      )
    }
    var v = a("YsvR")
    function j(e) {
      let t,
        a,
        o,
        d,
        c,
        m,
        p,
        j,
        N = (0, l.c)(50),
        { aeonId: _, initialAddress: w } = e,
        C = (0, n._U)(v.Fz, _),
        k = (0, n._U)(v.zW, _),
        [A, S] = (0, i.useState)(null != w),
        [M, I] = (0, i.useState)(w),
        B = (0, u.A)()
      N[0] !== B
        ? ((t = B.formatMessage({
            id: "restricted.aeon.email.blockedSenders.address",
            defaultMessage: "Email address",
          })),
          (N[0] = B),
          (N[1] = t))
        : (t = N[1])
      let E = t,
        z = null
      if (C.isError) {
        let e, t, a, l
        ;(N[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              role: "alert",
              children: (0, s.jsx)(r.A, {
                id: "restricted.aeon.email.blockedSenders.loadError",
                defaultMessage: "Couldn\u2019t load blocked senders.",
              }),
            })),
            (N[2] = e))
          : (e = N[2]),
          N[3] !== C ? ((t = () => void C.refetch()), (N[3] = C), (N[4] = t)) : (t = N[4]),
          N[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(r.A, { id: "restricted.aeon.email.blockedSenders.retry", defaultMessage: "Try again" })),
              (N[5] = a))
            : (a = N[5]),
          N[6] !== t
            ? ((l = (0, s.jsxs)(s.Fragment, { children: [e, (0, s.jsx)(x.$, { onClick: t, children: a })] })),
              (N[6] = t),
              (N[7] = l))
            : (l = N[7]),
          (z = l))
      } else if (null == C.data) {
        let e
        ;(N[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(b.n, { kind: "blockedSenders" })), (N[8] = e))
          : (e = N[8]),
          (z = e))
      } else if (A) {
        let e, t, a, l, n, i
        if (
          (N[9] !== M || N[10] !== E || N[11] !== k
            ? ((e =
                null != M
                  ? (0, s.jsxs)("form", {
                      className: "flex flex-col gap-2",
                      onSubmit: (e) => {
                        ;(e.preventDefault(),
                          M.trim() &&
                            !k.isPending &&
                            k.mutate({ sender_address: M.trim(), blocked: !0 }, { onSuccess: () => I(void 0) }))
                      },
                      children: [
                        (0, s.jsx)("p", {
                          className: "text-sm text-secondary",
                          children: (0, s.jsx)(r.A, {
                            id: "restricted.aeon.email.blockedSenders.description",
                            defaultMessage: "New messages from these addresses won\u2019t reach your {dot}",
                            values: { dot: "dot" },
                          }),
                        }),
                        (0, s.jsxs)("div", {
                          className: "grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2",
                          children: [
                            (0, s.jsx)(g.pd, {
                              autoFocus: !0,
                              "aria-label": E,
                              placeholder: E,
                              variant: "outlined",
                              value: M,
                              type: "email",
                              required: !0,
                              autoComplete: "off",
                              disabled: k.isPending,
                              onChange: (e) => I(e.target.value),
                            }),
                            (0, s.jsx)(x.$, {
                              color: "primary",
                              type: "submit",
                              disabled: !M.trim() || k.isPending,
                              children: (0, s.jsx)(r.A, {
                                id: "restricted.aeon.email.blockedSenders.block",
                                defaultMessage: "Block",
                              }),
                            }),
                            (0, s.jsx)(x.$, {
                              type: "button",
                              color: "ghostSecondary",
                              disabled: k.isPending,
                              onClick: () => I(void 0),
                              children: (0, s.jsx)(r.A, {
                                id: "restricted.aeon.email.blockedSenders.cancel",
                                defaultMessage: "Cancel",
                              }),
                            }),
                          ],
                        }),
                      ],
                    })
                  : null),
              (N[9] = M),
              (N[10] = E),
              (N[11] = k),
              (N[12] = e))
            : (e = N[12]),
          N[13] !== M || N[14] !== C.data.blocked_senders.length
            ? ((t =
                null == M && 0 === C.data.blocked_senders.length
                  ? (0, s.jsx)("p", {
                      className: "text-sm text-secondary",
                      children: (0, s.jsx)(r.A, {
                        id: "restricted.aeon.email.blockedSenders.empty",
                        defaultMessage: "No blocked contacts",
                      }),
                    })
                  : null),
              (N[13] = M),
              (N[14] = C.data.blocked_senders.length),
              (N[15] = t))
            : (t = N[15]),
          N[16] !== k.error || N[17] !== k.isError
            ? ((a = k.isError
                ? (0, s.jsx)("p", {
                    role: "alert",
                    children: (0, s.jsx)(r.A, {
                      id: "restricted.aeon.email.blockedSenders.updateError",
                      defaultMessage:
                        "{status, select, 422 {Enter a valid sender address other than your own.} 403 {You don\u2019t have permission to change blocked senders.} other {Couldn\u2019t confirm the change. Check the list and try again if needed.}}",
                      values: { status: k.error instanceof h.fk ? k.error.status : 0 },
                    }),
                  })
                : null),
              (N[16] = k.error),
              (N[17] = k.isError),
              (N[18] = a))
            : (a = N[18]),
          N[19] !== B || N[20] !== C.data.blocked_senders || N[21] !== k)
        ) {
          let e
          ;(N[23] !== B || N[24] !== k
            ? ((e = (e) =>
                (0, s.jsxs)(
                  "li",
                  {
                    className: "flex items-center justify-between gap-2",
                    children: [
                      (0, s.jsx)("span", { className: "min-w-0 wrap-anywhere select-text", children: e }),
                      (0, s.jsx)(x.$, {
                        size: "compact",
                        color: "ghostSecondary",
                        "aria-label": B.formatMessage(
                          {
                            id: "restricted.aeon.email.blockedSenders.unblockAddress",
                            defaultMessage: "Unblock {sender}",
                          },
                          { sender: e },
                        ),
                        disabled: k.isPending,
                        onClick: () => k.mutate({ sender_address: e, blocked: !1 }),
                        children: (0, s.jsx)(r.A, {
                          id: "restricted.aeon.email.blockedSenders.unblock",
                          defaultMessage: "Unblock",
                        }),
                      }),
                    ],
                  },
                  e,
                )),
              (N[23] = B),
              (N[24] = k),
              (N[25] = e))
            : (e = N[25]),
            (l = C.data.blocked_senders.map(e)),
            (N[19] = B),
            (N[20] = C.data.blocked_senders),
            (N[21] = k),
            (N[22] = l))
        } else l = N[22]
        ;(N[26] !== l
          ? ((n = (0, s.jsx)("ul", { className: "flex flex-col gap-1 empty:hidden", children: l })),
            (N[26] = l),
            (N[27] = n))
          : (n = N[27]),
          N[28] !== e || N[29] !== t || N[30] !== a || N[31] !== n
            ? ((i = (0, s.jsxs)(s.Fragment, { children: [e, t, a, n] })),
              (N[28] = e),
              (N[29] = t),
              (N[30] = a),
              (N[31] = n),
              (N[32] = i))
            : (i = N[32]),
          (z = i))
      }
      N[33] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)(r.A, {
            id: "restricted.aeon.email.blockedSenders.title",
            defaultMessage: "Blocked contacts",
          })),
          (N[33] = a))
        : (a = N[33])
      let $ = C.isError ? void 0 : C.data?.blocked_senders.length
      N[34] !== B
        ? ((o = B.formatMessage({ id: "restricted.aeon.email.blockedSenders.add", defaultMessage: "Block a contact" })),
          (N[34] = B),
          (N[35] = o))
        : (o = N[35])
      let T = k.isPending || (A && null != M)
      return (
        N[36] !== M
          ? ((d = () => {
              ;(S(!0), I(M ?? ""))
            }),
            (N[36] = M),
            (N[37] = d))
          : (d = N[37]),
        N[38] === Symbol.for("react.memo_cache_sentinel") ? ((c = (0, s.jsx)(f.xFs, {})), (N[38] = c)) : (c = N[38]),
        N[39] !== o || N[40] !== T || N[41] !== d
          ? ((m = (0, s.jsx)(x.$, {
              size: "icon",
              color: "ghost",
              "aria-label": o,
              disabled: T,
              onClick: d,
              children: c,
            })),
            (N[39] = o),
            (N[40] = T),
            (N[41] = d),
            (N[42] = m))
          : (m = N[42]),
        N[43] !== z
          ? ((p = (0, s.jsx)("div", { className: "flex min-w-0 flex-col gap-2 text-sm", children: z })),
            (N[43] = z),
            (N[44] = p))
          : (p = N[44]),
        N[45] !== A || N[46] !== $ || N[47] !== m || N[48] !== p
          ? ((j = (0, s.jsx)(y, { title: a, count: $, open: A, onOpenChange: S, action: m, children: p })),
            (N[45] = A),
            (N[46] = $),
            (N[47] = m),
            (N[48] = p),
            (N[49] = j))
          : (j = N[49]),
        j
      )
    }
    var N = a("meUz"),
      _ = a("H5Qk"),
      w = a("SPnB"),
      C = a("Kwur"),
      k = a("fUne"),
      A = a("RNul"),
      S = a("BrP7"),
      M = a("SGsN"),
      I = a("OWtl"),
      B = a("soaw"),
      E = a("vPdz")
    let z = "EMAIL;TYPE=INTERNET:",
      $ = "PHOTO;ENCODING=b;TYPE=PNG:"
    function T(e) {
      return e.replace(/\\([\\,;n])/g, (e, t) => ("n" === t ? "\n" : t))
    }
    function D(e) {
      let t,
        a,
        o,
        c,
        m,
        u,
        g,
        h = (0, l.c)(31),
        { aeonId: b, accountId: p, userId: y, requestUserId: j, connectionId: _, emailAddress: S, disabled: D } = e,
        P = (0, n.gh)(I.u),
        F = (0, B.a)(),
        U = (0, i.useRef)(null),
        [O, R] = (0, i.useState)(null),
        [q, V] = (0, i.useState)(!1)
      h[0] !== p || h[1] !== b || h[2] !== _ || h[3] !== S || h[4] !== F || h[5] !== j || h[6] !== P || h[7] !== y
        ? ((t = function (e) {
            if (e.aborted || !F() || !(0, w.MI)(P, { accountId: p, userId: y }) || P.get(w.o8) !== j)
              throw new DOMException("Contact card request cancelled", "AbortError")
            let t = P.get(v.dk, b)
            if (
              !t.isSuccess ||
              t.data.aeon_id !== b ||
              "linked" !== t.data.status ||
              1 !== t.data.narrow_email_consent_version ||
              t.data.email_address !== S ||
              t.data.connection_id !== _ ||
              P.get(v.Ic, b).isPending
            )
              throw new DOMException("Email connection changed", "AbortError")
          }),
          (h[0] = p),
          (h[1] = b),
          (h[2] = _),
          (h[3] = S),
          (h[4] = F),
          (h[5] = j),
          (h[6] = P),
          (h[7] = y),
          (h[8] = t))
        : (t = h[8])
      let G = t
      h[9] !== p || h[10] !== b || h[11] !== G || h[12] !== _ || h[13] !== S || h[14] !== F || h[15] !== j
        ? ((a = async function () {
            ;(U.current?.abort(), (U.current = new AbortController()))
            let { signal: e } = U.current
            R("loading")
            try {
              G(e)
              let t = await C.Request.getResponse("/tbo/{tbo_id}/channels/email/contact-card", {
                  parameters: { path: { tbo_id: b }, query: { connection_id: _ } },
                  additionalHeaders: { [N.zBc]: p },
                  expectedIdentity: { accountId: p, userId: j },
                  assertRequestCurrent: () => G(e),
                  signal: e,
                  cache: "no-store",
                  redirect: "error",
                }),
                a = await (async function (e, t) {
                  let a = await e.blob()
                  if (!e.ok || "text/vcard" !== a.type.split(";")[0]) throw Error("Unexpected contact card response")
                  let s = (await a.text()).replaceAll("\r\n ", "").split("\r\n"),
                    [l, n, i, r, o, d, c, m] = s
                  if (
                    8 !== s.length ||
                    "BEGIN:VCARD" !== l ||
                    "VERSION:3.0" !== n ||
                    !i?.startsWith("FN:") ||
                    r !== `N:;${i.slice(3)};;;` ||
                    !o?.startsWith(z) ||
                    !d?.startsWith($) ||
                    "END:VCARD" !== c ||
                    "" !== m
                  )
                    throw Error("Unexpected email contact card fields")
                  let u = T(i.slice(3)),
                    x = T(o.slice(z.length)),
                    f = d.slice($.length)
                  if (!u || x !== t || !/^[A-Za-z0-9+/]+=*$/.test(f)) throw Error("Invalid email contact card")
                  return { blob: a, name: u, email: x, photoUrl: `data:image/png;base64,${f}` }
                })(t, S)
              ;(G(e), R(a))
            } catch {
              !e.aborted && F() && R("failed")
            }
          }),
          (h[9] = p),
          (h[10] = b),
          (h[11] = G),
          (h[12] = _),
          (h[13] = S),
          (h[14] = F),
          (h[15] = j),
          (h[16] = a))
        : (a = h[16])
      let W = a
      h[17] !== G || h[18] !== F || h[19] !== q || h[20] !== P
        ? ((o = async function (e) {
            let t = U.current?.signal
            if (t && !q) {
              V(!0)
              try {
                await (0, E.I)(P, e.blob, "dot.vcf", () => G(t))
              } catch {
                !t.aborted &&
                  F() &&
                  P.get(M.Id).danger(
                    (0, s.jsx)(r.A, {
                      id: "orbit.email.contactCard.downloadFailed",
                      defaultMessage: "Couldn\u2019t download the contact card. Try again.",
                    }),
                    { errorAnalytics: { toastId: "orbit-email-contact-card-failed" } },
                  )
              }
              F() && V(!1)
            }
          }),
          (h[17] = G),
          (h[18] = F),
          (h[19] = q),
          (h[20] = P),
          (h[21] = o))
        : (o = h[21])
      let Y = o
      h[22] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = (0, s.jsx)(r.A, { id: "orbit.email.contactCard.add", defaultMessage: "Add to contacts" })), (h[22] = c))
        : (c = h[22])
      let K = c
      return (
        h[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, s.jsx)(r.A, { id: "orbit.email.contactCard.title", defaultMessage: "Contact card" })),
            (h[23] = m))
          : (m = h[23]),
        h[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(r.A, {
              id: "orbit.email.contactCard.help",
              defaultMessage: "Your {dot}\u2019s sender name, email address, and photo",
              values: { dot: "dot" },
            })),
            (h[24] = u))
          : (u = h[24]),
        h[25] !== O || h[26] !== D || h[27] !== W || h[28] !== Y || h[29] !== q
          ? ((g = (0, s.jsx)(d.ic, {
              inset: !1,
              controlSizing: "content",
              label: m,
              description: u,
              control: (e) =>
                (0, s.jsx)(k.lG, {
                  open: null != O,
                  onOpenChange: (e) => {
                    e ? W() : (U.current?.abort(), R(null))
                  },
                  widthHint: 500,
                  variant: "opaque",
                  contentPosition: "scrollable",
                  contentProps: { "aria-describedby": void 0, shouldStopPointerDownPropagation: !1 },
                  triggerContent: (0, s.jsx)(x.$, {
                    color: "secondary",
                    size: "compact",
                    disabled: D || q,
                    "aria-describedby": e["aria-describedby"],
                    children: K,
                  }),
                  children: (0, s.jsxs)("div", {
                    className: "flex flex-col gap-6 p-6",
                    children: [
                      (0, s.jsx)(k.L3, { className: "text-heading-md font-medium", children: K }),
                      "loading" === O
                        ? (0, s.jsxs)("div", {
                            role: "status",
                            className: "flex items-center gap-2 text-sm text-secondary",
                            children: [
                              (0, s.jsx)(A.y, { className: "icon-sm" }),
                              (0, s.jsx)(r.A, {
                                id: "orbit.email.contactCard.loading",
                                defaultMessage: "Loading contact card\u2026",
                              }),
                            ],
                          })
                        : null,
                      "failed" === O
                        ? (0, s.jsxs)(s.Fragment, {
                            children: [
                              (0, s.jsx)("p", {
                                role: "alert",
                                children: (0, s.jsx)(r.A, {
                                  id: "orbit.email.contactCard.loadFailed",
                                  defaultMessage: "Couldn\u2019t load the contact card.",
                                }),
                              }),
                              (0, s.jsx)(x.$, {
                                className: "self-start",
                                onClick: () => void W(),
                                children: (0, s.jsx)(r.A, {
                                  id: "orbit.email.contactCard.retry",
                                  defaultMessage: "Try again",
                                }),
                              }),
                            ],
                          })
                        : null,
                      null != O && "string" != typeof O
                        ? (0, s.jsxs)(s.Fragment, {
                            children: [
                              (0, s.jsxs)("div", {
                                className: "flex items-center gap-3 text-sm",
                                children: [
                                  (0, s.jsx)("img", {
                                    className: "size-11 shrink-0 rounded-full object-contain",
                                    src: O.photoUrl,
                                    alt: "",
                                    onError: () => R("failed"),
                                  }),
                                  (0, s.jsxs)("div", {
                                    className: "min-w-0 wrap-anywhere",
                                    children: [
                                      (0, s.jsx)("div", { dir: "auto", children: O.name }),
                                      (0, s.jsx)("div", {
                                        dir: "ltr",
                                        className: "text-secondary select-text",
                                        children: O.email,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, s.jsx)(L, {}),
                              (0, s.jsxs)(x.$, {
                                className: "self-start",
                                color: "accent",
                                size: "dialogAction",
                                radius: "full",
                                disabled: D || q,
                                loading: q,
                                onClick: () => void Y(O),
                                children: [
                                  (0, s.jsx)(f.MxM, { "aria-hidden": !0, className: "icon-sm" }),
                                  (0, s.jsx)(r.A, {
                                    id: "orbit.email.contactCard.download",
                                    defaultMessage: "Download contact card",
                                  }),
                                ],
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                }),
            })),
            (h[25] = O),
            (h[26] = D),
            (h[27] = W),
            (h[28] = Y),
            (h[29] = q),
            (h[30] = g))
          : (g = h[30]),
        g
      )
    }
    let P = ["google", "mac", "other"],
      F = (0, _.YK)({
        google: { id: "orbit.email.contactCard.google", defaultMessage: "Google Contacts" },
        mac: { id: "orbit.email.contactCard.mac", defaultMessage: "Contacts on Mac" },
        other: { id: "orbit.email.contactCard.other", defaultMessage: "Other apps" },
      }),
      U = (0, _.YK)({
        google: {
          id: "orbit.email.contactCard.googleHelp",
          defaultMessage:
            "Download the card. In Google Contacts, switch to the account that receives your {dot}\u2019s email, choose Import, and select dot.vcf.",
        },
        mac: {
          id: "orbit.email.contactCard.macHelp",
          defaultMessage: "Download the card. Open dot.vcf in Contacts on your Mac and choose Add.",
        },
        other: {
          id: "orbit.email.contactCard.otherHelp",
          defaultMessage: "Import dot.vcf in an app that accepts contact cards. Some apps won\u2019t keep the photo.",
        },
      })
    function L() {
      let e,
        t,
        a,
        n,
        o,
        d,
        c = (0, l.c)(17),
        m = (0, u.A)(),
        x = (0, i.useId)(),
        [f, g] = (0, i.useState)("google")
      return (
        c[0] !== m
          ? ((e = m.formatMessage({ id: "orbit.email.contactCard.app", defaultMessage: "Contacts app" })),
            (c[0] = m),
            (c[1] = e))
          : (e = c[1]),
        c[2] !== x || c[3] !== m
          ? ((t = P.map((e) => ({ key: e, name: m.formatMessage(F[e]), panelId: `${x}-${e}` }))),
            (c[2] = x),
            (c[3] = m),
            (c[4] = t))
          : (t = c[4]),
        c[5] !== f || c[6] !== e || c[7] !== t
          ? ((a = (0, s.jsx)(S.t, { ariaLabel: e, variant: "compactFilter", tabs: t, selectedKey: f, onSelect: g })),
            (c[5] = f),
            (c[6] = e),
            (c[7] = t),
            (c[8] = a))
          : (a = c[8]),
        c[9] !== f || c[10] !== x
          ? ((n = P.map((e) =>
              (0, s.jsx)(
                "p",
                {
                  role: "tabpanel",
                  id: `${x}-${e}`,
                  "aria-labelledby": `${x}-${e}-tab`,
                  "aria-hidden": e !== f,
                  className: (0, p.A)("col-start-1 row-start-1", e !== f && "invisible"),
                  children: (0, s.jsx)(r.A, { ...U[e], values: { dot: "dot" } }),
                },
                e,
              ),
            )),
            (c[9] = f),
            (c[10] = x),
            (c[11] = n))
          : (n = c[11]),
        c[12] !== n
          ? ((o = (0, s.jsx)("div", { className: "grid", children: n })), (c[12] = n), (c[13] = o))
          : (o = c[13]),
        c[14] !== a || c[15] !== o
          ? ((d = (0, s.jsxs)("div", { className: "flex flex-col gap-3 text-sm", children: [a, o] })),
            (c[14] = a),
            (c[15] = o),
            (c[16] = d))
          : (d = c[16]),
        d
      )
    }
    var O = a("SAYX"),
      R = a("dMTK"),
      q = a("HOLv"),
      V = a("QdY6"),
      G = a("Nw18")
    function W(e) {
      let t,
        a = (0, l.c)(3),
        [n, o] = (0, i.useState)(!1)
      return (
        a[0] !== n || a[1] !== e
          ? ((t = n
              ? (0, s.jsx)("p", { role: "alert", children: (0, s.jsx)(r.A, { ...ed.mailboxUnavailable }) })
              : (0, s.jsx)(K, { ...e, onAccessLost: () => o(!0) })),
            (a[0] = n),
            (a[1] = e),
            (a[2] = t))
          : (t = a[2]),
        t
      )
    }
    function Y(e) {
      let t,
        a = (0, l.c)(2),
        { onAccessLost: s } = e
      return (a[0] !== s ? ((t = [s]), (a[0] = s), (a[1] = t)) : (t = a[1]), (0, i.useLayoutEffect)(s, t), null)
    }
    function K(e) {
      let t,
        a,
        o,
        d,
        c,
        m,
        u,
        f,
        g,
        h,
        p,
        j,
        N,
        _,
        w,
        C,
        k = (0, l.c)(53)
      k[0] !== e
        ? (({ onBlock: o, onAccessLost: a, ...t } = e), (k[0] = e), (k[1] = t), (k[2] = a), (k[3] = o))
        : ((t = k[1]), (a = k[2]), (o = k[3]))
      let A = (0, n.gh)(I.u),
        S = (0, i.useId)(),
        [M, B] = (0, i.useState)(!1),
        [E, z] = (0, i.useState)(null),
        $ = (0, i.useRef)(null)
      ;(k[4] !== S || k[5] !== A.queryClient
        ? ((d = () => () => {
            A.queryClient.removeQueries({ queryKey: ["dot-email-activity", S] })
          }),
          (k[4] = S),
          (k[5] = A.queryClient),
          (k[6] = d))
        : (d = k[6]),
        k[7] !== S || k[8] !== A ? ((c = [A, S]), (k[7] = S), (k[8] = A), (k[9] = c)) : (c = k[9]),
        (0, i.useLayoutEffect)(d, c),
        k[10] !== t || k[11] !== S
          ? ((m = { ...t, dialogId: S, folder: "inbox" }), (k[10] = t), (k[11] = S), (k[12] = m))
          : (m = k[12]))
      let T = (0, n._U)(v.Oz, m)
      k[13] !== t || k[14] !== S
        ? ((u = { ...t, dialogId: S, folder: "sent" }), (k[13] = t), (k[14] = S), (k[15] = u))
        : (u = k[15])
      let D = (0, n._U)(v.Oz, u)
      if (
        (k[16] !== T || k[17] !== D
          ? ((g = (f = [T, D].filter(Q)).some(H)), (k[16] = T), (k[17] = D), (k[18] = f), (k[19] = g))
          : ((f = k[18]), (g = k[19])),
        g)
      ) {
        let e
        return (k[20] !== a ? ((e = (0, s.jsx)(Y, { onAccessLost: a })), (k[20] = a), (k[21] = e)) : (e = k[21]), e)
      }
      k[22] !== T.data?.messages ? ((h = T.data?.messages ?? []), (k[22] = T.data?.messages), (k[23] = h)) : (h = k[23])
      let P = h
      k[24] !== D.data?.messages ? ((p = D.data?.messages ?? []), (k[24] = D.data?.messages), (k[25] = p)) : (p = k[25])
      let F = p,
        U = P.length + F.length,
        L = null
      if (f.length > 0) {
        let e, t, a, l
        ;(k[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("p", {
              role: "alert",
              children: (0, s.jsx)(r.A, {
                id: "orbit.email.activity.partialLoadError",
                defaultMessage: "Couldn\u2019t load all recent emails",
              }),
            })),
            (k[26] = e))
          : (e = k[26]),
          k[27] !== f
            ? ((t = () => {
                for (let { refetch: e } of f) e()
              }),
              (k[27] = f),
              (k[28] = t))
            : (t = k[28]),
          k[29] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, s.jsx)(r.A, { id: "restricted.aeon.email.activity.retry", defaultMessage: "Try again" })),
              (k[29] = a))
            : (a = k[29]),
          k[30] !== t
            ? ((l = (0, s.jsxs)("div", {
                className: "flex flex-col items-start gap-2",
                children: [e, (0, s.jsx)(x.$, { onClick: t, children: a })],
              })),
              (k[30] = t),
              (k[31] = l))
            : (l = k[31]),
          (L = l))
      } else if (null == T.data || null == D.data) {
        let e
        ;(k[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(b.n, { kind: "recent" })), (k[32] = e))
          : (e = k[32]),
          (L = e))
      }
      k[33] === Symbol.for("react.memo_cache_sentinel")
        ? ((j = (0, s.jsx)(r.A, { ...ed.recent })), (k[33] = j))
        : (j = k[33])
      let O = null == L ? U : void 0
      return (
        k[34] !== U || k[35] !== L || k[36] !== o || k[37] !== F || k[38] !== P
          ? ((N =
              (null == L || U > 0) &&
              (0, s.jsx)(Z, {
                inbox: P,
                sent: F,
                onOpen: (e, t) => {
                  ;(($.current = t), z(e))
                },
                onBlock: o,
              })),
            (k[34] = U),
            (k[35] = L),
            (k[36] = o),
            (k[37] = F),
            (k[38] = P),
            (k[39] = N))
          : (N = k[39]),
        k[40] !== L || k[41] !== M || k[42] !== N || k[43] !== O
          ? ((_ = (0, s.jsxs)(y, { title: j, count: O, open: M, onOpenChange: B, children: [L, N] })),
            (k[40] = L),
            (k[41] = M),
            (k[42] = N),
            (k[43] = O),
            (k[44] = _))
          : (_ = k[44]),
        k[45] !== t || k[46] !== a || k[47] !== S || k[48] !== E
          ? ((w =
              null != E &&
              (0, s.jsx)(V.W, {
                title: (0, s.jsx)(r.A, { ...ed.recent }),
                size: "wideTall",
                onClose: () => z(null),
                onCloseAutoFocus: (e) => {
                  ;(e.preventDefault(), $.current?.focus({ preventScroll: !0 }))
                },
                children: (0, s.jsx)(er, {
                  mailbox: t,
                  dialogId: S,
                  onAccessLost: a,
                  message: E,
                  onBack: () => z(null),
                }),
              })),
            (k[45] = t),
            (k[46] = a),
            (k[47] = S),
            (k[48] = E),
            (k[49] = w))
          : (w = k[49]),
        k[50] !== _ || k[51] !== w
          ? ((C = (0, s.jsxs)(s.Fragment, { children: [_, w] })), (k[50] = _), (k[51] = w), (k[52] = C))
          : (C = k[52]),
        C
      )
    }
    function H(e) {
      let { error: t } = e
      return "retry" !== (0, G.qk)(t)
    }
    function Q(e) {
      let { isError: t } = e
      return t
    }
    function Z(e) {
      let t,
        a = (0, l.c)(6),
        { inbox: n, sent: o, onOpen: d, onBlock: c } = e,
        [m, u] = (0, i.useState)(10)
      if (a[0] !== n || a[1] !== m || a[2] !== c || a[3] !== d || a[4] !== o) {
        let e = [...n.map(ee), ...o.map(J)].sort(X)
        ;((t =
          0 === e.length
            ? (0, s.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, s.jsx)(r.A, { id: "orbit.email.activity.empty", defaultMessage: "No recent emails" }),
              })
            : (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)("ul", {
                    className: "-mx-2 grid grid-cols-[minmax(0,1fr)_auto]",
                    children: e
                      .slice(0, m)
                      .map((e) => (0, s.jsx)(et, { message: e, onOpen: d, onBlock: c }, `${e.folder}:${e.id}`)),
                  }),
                  e.length > m &&
                    (0, s.jsx)(x.$, {
                      size: "compact",
                      color: "ghost",
                      onClick: () => u(m + 10),
                      children: (0, s.jsx)(r.A, { id: "orbit.email.activity.showMore", defaultMessage: "Show more" }),
                    }),
                ],
              })),
          (a[0] = n),
          (a[1] = m),
          (a[2] = c),
          (a[3] = d),
          (a[4] = o),
          (a[5] = t))
      } else t = a[5]
      return t
    }
    function X(e, t) {
      return Date.parse(t.created_at) - Date.parse(e.created_at)
    }
    function J(e) {
      return { ...e, folder: "sent" }
    }
    function ee(e) {
      return { ...e, folder: "inbox" }
    }
    function et(e) {
      var t, a
      let n,
        i,
        o,
        d,
        c,
        m,
        g,
        h,
        b,
        y,
        v,
        j,
        N,
        _,
        w,
        C,
        k,
        A,
        S = (0, l.c)(54),
        { message: M, onOpen: I, onBlock: B } = e,
        E = (0, u.A)(),
        z = "inbox" === M.folder,
        $ = M.sender_address,
        T = null != B && z && M.headers_available && M.can_block_sender && $
      ;(S[0] !== M.to_addresses[0]
        ? ((i = { address: M.to_addresses[0], label: ed.to }), (S[0] = M.to_addresses[0]), (S[1] = i))
        : (i = S[1]),
        S[2] !== M.cc_addresses[0]
          ? ((o = { address: M.cc_addresses[0], label: ed.cc }), (S[2] = M.cc_addresses[0]), (S[3] = o))
          : (o = S[3]),
        S[4] !== M.bcc_addresses[0]
          ? ((d = { address: M.bcc_addresses[0], label: ed.bcc }), (S[4] = M.bcc_addresses[0]), (S[5] = d))
          : (d = S[5]),
        S[6] !== i || S[7] !== o || S[8] !== d
          ? ((c = [i, o, d].find(ea)), (S[6] = i), (S[7] = o), (S[8] = d), (S[9] = c))
          : (c = S[9]))
      let D = c,
        P = z ? $ : D?.address,
        F = z ? ed.from : D?.label
      S[10] !== z
        ? ((m = z
            ? (0, s.jsx)(r.A, { ...ed.unknownSender })
            : (0, s.jsx)(r.A, { id: "orbit.email.activity.unknownRecipient", defaultMessage: "Unknown recipient" })),
          (S[10] = z),
          (S[11] = m))
        : (m = S[11])
      let U = m
      S[12] !== E || S[13] !== M.delivery_state || S[14] !== z
        ? ((g =
            z || "delivered" === M.delivery_state || "queued" === M.delivery_state
              ? null
              : E.formatMessage(ed.deliveryState, { state: M.delivery_state ?? "unknown" })),
          (S[12] = E),
          (S[13] = M.delivery_state),
          (S[14] = z),
          (S[15] = g))
        : (g = S[15])
      let L = g
      ;(S[16] !== M || S[17] !== I
        ? ((h = (e) => I(M, e.currentTarget)), (S[16] = M), (S[17] = I), (S[18] = h))
        : (h = S[18]),
        S[19] !== z
          ? ((b = z ? (0, s.jsx)(q.I, { asset: O.I, className: "shrink-0" }) : (0, s.jsx)(f.Xj_, {})),
            (S[19] = z),
            (S[20] = b))
          : (b = S[20]),
        S[21] !== F || S[22] !== P || S[23] !== M.headers_available || S[24] !== M.subject || S[25] !== U
          ? ((y = M.headers_available
              ? (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)("span", {
                      className: "w-2/5 truncate",
                      title: P ?? void 0,
                      children:
                        P && F
                          ? (0, s.jsx)(r.A, {
                              ...F,
                              values: { addresses: (0, s.jsx)("bdi", { children: P }, "address") },
                            })
                          : U,
                    }),
                    (0, s.jsx)("bdi", {
                      className: "flex-1 truncate",
                      title: M.subject ?? void 0,
                      children: M.subject || (0, s.jsx)(r.A, { ...ed.noSubject }),
                    }),
                  ],
                })
              : (0, s.jsx)("span", {
                  className: "truncate text-secondary",
                  children: (0, s.jsx)(r.A, { ...ed.headersUnavailable }),
                })),
            (S[21] = F),
            (S[22] = P),
            (S[23] = M.headers_available),
            (S[24] = M.subject),
            (S[25] = U),
            (S[26] = y))
          : (y = S[26]),
        S[27] !== L
          ? ((v =
              L &&
              (0, s.jsxs)("span", {
                className: "text-secondary",
                title: L,
                children: [(0, s.jsx)(f.Ko7, {}), (0, s.jsx)("span", { className: "sr-only", children: L })],
              })),
            (S[27] = L),
            (S[28] = v))
          : (v = S[28]),
        S[29] !== v || S[30] !== b || S[31] !== y
          ? ((j = (0, s.jsxs)("span", { className: "flex min-w-0 items-center gap-2", children: [b, y, v] })),
            (S[29] = v),
            (S[30] = b),
            (S[31] = y),
            (S[32] = j))
          : (j = S[32]))
      let V = M.created_at,
        G = T && "pointer-fine:group-hover/email:invisible pointer-fine:group-focus-within/email:invisible"
      return (
        S[33] !== G ? ((N = (0, p.A)("text-end text-tertiary", G)), (S[33] = G), (S[34] = N)) : (N = S[34]),
        S[35] !== E || S[36] !== M.created_at
          ? ((t = E),
            (a = new Date(M.created_at)),
            (_ =
              0 === (n = (0, R.f$)(new Date(), a))
                ? t.formatTime(a, { timeStyle: "short" })
                : 1 === n
                  ? (0, R.gE)(t, -1)
                  : t.formatDate(a, n > 1 && n < 7 ? { weekday: "short" } : { month: "short", day: "numeric" })),
            (S[35] = E),
            (S[36] = M.created_at),
            (S[37] = _))
          : (_ = S[37]),
        S[38] !== M.created_at || S[39] !== N || S[40] !== _
          ? ((w = (0, s.jsx)("time", { dateTime: V, className: N, children: _ })),
            (S[38] = M.created_at),
            (S[39] = N),
            (S[40] = _),
            (S[41] = w))
          : (w = S[41]),
        S[42] !== j || S[43] !== w || S[44] !== h
          ? ((C = (0, s.jsxs)("button", {
              type: "button",
              onClick: h,
              className:
                "col-span-full row-start-1 grid min-w-0 cursor-interaction grid-cols-subgrid items-center gap-2 rounded-lg px-2 py-1 text-start text-base",
              children: [j, w],
            })),
            (S[42] = j),
            (S[43] = w),
            (S[44] = h),
            (S[45] = C))
          : (C = S[45]),
        S[46] !== T || S[47] !== E || S[48] !== B || S[49] !== $
          ? ((k = T
              ? (0, s.jsx)(x.$, {
                  className:
                    "pointer-events-none relative col-start-2 row-start-1 justify-self-end opacity-0 group-focus-within/email:pointer-events-auto group-focus-within/email:opacity-100 group-hover/email:pointer-events-auto group-hover/email:opacity-100 pointer-coarse:pointer-events-auto pointer-coarse:row-start-2 pointer-coarse:opacity-100",
                  color: "ghostSecondary",
                  size: "compact",
                  "aria-label": E.formatMessage(ed.blockSenderAddress, { sender: $ }),
                  onClick: () => B($),
                  children: (0, s.jsx)(r.A, { ...ed.blockSender }),
                })
              : null),
            (S[46] = T),
            (S[47] = E),
            (S[48] = B),
            (S[49] = $),
            (S[50] = k))
          : (k = S[50]),
        S[51] !== C || S[52] !== k
          ? ((A = (0, s.jsxs)("li", {
              className:
                "group/email col-span-full grid min-w-0 grid-cols-subgrid items-center rounded-lg hover:bg-secondary-ghost-hover",
              children: [C, k],
            })),
            (S[51] = C),
            (S[52] = k),
            (S[53] = A))
          : (A = S[53]),
        A
      )
    }
    function ea(e) {
      let { address: t } = e
      return t
    }
    function es(e) {
      let t,
        a,
        n,
        i,
        o,
        d = (0, l.c)(23),
        { folder: c, detail: m } = e,
        x = (0, u.A)()
      if (
        (d[0] !== m.from_address || d[1] !== x
          ? ((t = m.from_address || x.formatMessage(ed.unknownSender)), (d[0] = m.from_address), (d[1] = x), (d[2] = t))
          : (t = d[2]),
        d[3] !== m.bcc_addresses ||
          d[4] !== m.cc_addresses ||
          d[5] !== m.subject ||
          d[6] !== m.to_addresses ||
          d[7] !== c ||
          d[8] !== x ||
          d[9] !== t)
      ) {
        let e,
          l = [
            { label: ed.from, addresses: [t] },
            { label: ed.to, addresses: m.to_addresses },
            { label: ed.cc, addresses: m.cc_addresses },
            { label: ed.bcc, addresses: "sent" === c ? m.bcc_addresses : [] },
          ]
        ;(d[12] !== m.subject || d[13] !== x
          ? ((e = m.subject || x.formatMessage(ed.noSubject)), (d[12] = m.subject), (d[13] = x), (d[14] = e))
          : (e = d[14]),
          d[15] !== e
            ? ((a = (0, s.jsx)("span", {
                className: "font-medium wrap-anywhere select-text",
                children: (0, s.jsx)("bdi", { children: e }),
              })),
              (d[15] = e),
              (d[16] = a))
            : (a = d[16]),
          (n = l.filter(en).map(el)),
          (d[3] = m.bcc_addresses),
          (d[4] = m.cc_addresses),
          (d[5] = m.subject),
          (d[6] = m.to_addresses),
          (d[7] = c),
          (d[8] = x),
          (d[9] = t),
          (d[10] = a),
          (d[11] = n))
      } else ((a = d[10]), (n = d[11]))
      return (
        d[17] !== m.recipients_truncated
          ? ((i = m.recipients_truncated
              ? (0, s.jsx)("span", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(r.A, { ...ed.recipientsTruncated }),
                })
              : null),
            (d[17] = m.recipients_truncated),
            (d[18] = i))
          : (i = d[18]),
        d[19] !== a || d[20] !== n || d[21] !== i
          ? ((o = (0, s.jsxs)(s.Fragment, { children: [a, n, i] })), (d[19] = a), (d[20] = n), (d[21] = i), (d[22] = o))
          : (o = d[22]),
        o
      )
    }
    function el(e) {
      let { label: t, addresses: a } = e
      return (0, s.jsx)(
        "span",
        {
          className: "text-sm wrap-anywhere text-secondary select-text",
          children: (0, s.jsx)(r.A, {
            ...t,
            values: { addresses: (0, s.jsx)("bdi", { children: a.join(", ") }, "addresses") },
          }),
        },
        t.id,
      )
    }
    function en(e) {
      let { addresses: t } = e
      return t.length > 0
    }
    function ei(e) {
      let t,
        a,
        n,
        i,
        o = (0, l.c)(12),
        { message: d } = e,
        c = (0, u.A)(),
        m = d.created_at
      return (
        o[0] !== c || o[1] !== d.created_at
          ? ((t = c.formatDate(d.created_at, { dateStyle: "medium", timeStyle: "short" })),
            (o[0] = c),
            (o[1] = d.created_at),
            (o[2] = t))
          : (t = o[2]),
        o[3] !== d.created_at || o[4] !== t
          ? ((a = (0, s.jsx)("time", { dateTime: m, children: t })), (o[3] = d.created_at), (o[4] = t), (o[5] = a))
          : (a = o[5]),
        o[6] !== d.delivery_state || o[7] !== d.folder
          ? ((n =
              "sent" === d.folder
                ? (0, s.jsx)(r.A, { ...ed.deliveryState, values: { state: d.delivery_state ?? "unknown" } })
                : null),
            (o[6] = d.delivery_state),
            (o[7] = d.folder),
            (o[8] = n))
          : (n = o[8]),
        o[9] !== a || o[10] !== n
          ? ((i = (0, s.jsxs)("span", {
              className: "flex flex-wrap gap-x-3 gap-y-1 text-xs text-secondary",
              children: [a, n],
            })),
            (o[9] = a),
            (o[10] = n),
            (o[11] = i))
          : (i = o[11]),
        i
      )
    }
    function er(e) {
      let t,
        a,
        o,
        d,
        c,
        m,
        u,
        g,
        h,
        y = (0, l.c)(57),
        { mailbox: j, dialogId: N, onAccessLost: _, message: w, onBack: C } = e,
        { folder: k } = w,
        A = (0, i.useId)()
      y[0] !== N || y[1] !== j || y[2] !== w.id || y[3] !== A
        ? ((t = { ...j, dialogId: N, messageId: w.id, openId: A }),
          (y[0] = N),
          (y[1] = j),
          (y[2] = w.id),
          (y[3] = A),
          (y[4] = t))
        : (t = y[4])
      let { data: S, error: M, isPending: I, isFetching: B, refetch: E } = (0, n._U)(v.zL, t)
      y[5] !== M ? ((a = (0, G.qk)(M)), (y[5] = M), (y[6] = a)) : (a = y[6])
      let z = a
      if ("mailbox" === z) {
        let e
        return (y[7] !== _ ? ((e = (0, s.jsx)(Y, { onAccessLost: _ })), (y[7] = _), (y[8] = e)) : (e = y[8]), e)
      }
      let $ = null
      if (I || (B && null != M)) {
        let e
        ;(y[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(b.n, { kind: "message", centerInDialog: !0 })), (y[9] = e))
          : (e = y[9]),
          ($ = e))
      } else if (null != M) {
        let e,
          t,
          a,
          l = "message" === z ? ed.unavailableDetail : ed.failedDetail
        ;(y[10] !== l
          ? ((e = (0, s.jsx)("p", { role: "alert", children: (0, s.jsx)(r.A, { ...l }) })), (y[10] = l), (y[11] = e))
          : (e = y[11]),
          y[12] !== z || y[13] !== E
            ? ((t =
                "retry" === z &&
                (0, s.jsx)(x.$, { onClick: () => void E(), children: (0, s.jsx)(r.A, { ...ed.retryDetail }) })),
              (y[12] = z),
              (y[13] = E),
              (y[14] = t))
            : (t = y[14]),
          y[15] !== e || y[16] !== t
            ? ((a = (0, s.jsxs)(s.Fragment, { children: [e, t] })), (y[15] = e), (y[16] = t), (y[17] = a))
            : (a = y[17]),
          ($ = a))
      } else if (null != S) {
        let e, t, a, l, n, i, o, d, c
        ;(y[18] !== S || y[19] !== k
          ? ((e = (0, s.jsx)(es, { folder: k, detail: S })), (y[18] = S), (y[19] = k), (y[20] = e))
          : (e = y[20]),
          y[21] !== w ? ((t = (0, s.jsx)(ei, { message: w })), (y[21] = w), (y[22] = t)) : (t = y[22]),
          y[23] !== e || y[24] !== t
            ? ((a = (0, s.jsxs)("header", { className: "flex min-w-0 flex-col gap-1", children: [e, t] })),
              (y[23] = e),
              (y[24] = t),
              (y[25] = a))
            : (a = y[25]),
          y[26] !== S.body_text || y[27] !== S.body_text_truncated
            ? ((l =
                S.body_text_truncated &&
                (0, s.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(r.A, { ...(S.body_text ? ed.shortenedBody : ed.incompleteBody) }),
                })),
              (y[26] = S.body_text),
              (y[27] = S.body_text_truncated),
              (y[28] = l))
            : (l = y[28]),
          y[29] !== S.body_text
            ? ((n =
                S.body_text &&
                (0, s.jsx)("p", {
                  dir: "auto",
                  className: "wrap-anywhere whitespace-pre-wrap select-text",
                  children: S.body_text,
                })),
              (y[29] = S.body_text),
              (y[30] = n))
            : (n = y[30]),
          y[31] !== S.body_text || y[32] !== S.body_text_truncated
            ? ((i =
                !S.body_text &&
                !S.body_text_truncated &&
                (0, s.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(r.A, { ...ed.emptyBody }),
                })),
              (y[31] = S.body_text),
              (y[32] = S.body_text_truncated),
              (y[33] = i))
            : (i = y[33]),
          y[34] !== l || y[35] !== n || y[36] !== i
            ? ((o = (0, s.jsxs)("div", {
                className: "flex min-w-0 flex-col gap-2 border-t border-default pt-3",
                children: [l, n, i],
              })),
              (y[34] = l),
              (y[35] = n),
              (y[36] = i),
              (y[37] = o))
            : (o = y[37]),
          y[38] !== S.attachment_names || y[39] !== S.attachments_truncated || y[40] !== k
            ? ((d =
                (S.attachment_names.length > 0 || S.attachments_truncated) &&
                (0, s.jsxs)("section", {
                  className: "flex min-w-0 flex-col gap-1 border-t border-default pt-3 text-sm",
                  children: [
                    (0, s.jsx)("h3", { className: "font-medium", children: (0, s.jsx)(r.A, { ...ed.attachments }) }),
                    (0, s.jsx)("ul", { children: S.attachment_names.map(eo) }),
                    S.attachments_truncated &&
                      (0, s.jsx)("p", {
                        className: "text-secondary",
                        children: (0, s.jsx)(r.A, { ...ed.shortenedAttachments }),
                      }),
                    "inbox" === k &&
                      S.attachment_names.length > 0 &&
                      (0, s.jsx)("p", {
                        className: "text-secondary",
                        children: (0, s.jsx)(r.A, { ...ed.attachmentPreview, values: { dot: "dot" } }),
                      }),
                  ],
                })),
              (y[38] = S.attachment_names),
              (y[39] = S.attachments_truncated),
              (y[40] = k),
              (y[41] = d))
            : (d = y[41]),
          y[42] !== d || y[43] !== a || y[44] !== o
            ? ((c = (0, s.jsxs)("article", { className: "flex w-full min-w-0 flex-col gap-3", children: [a, o, d] })),
              (y[42] = d),
              (y[43] = a),
              (y[44] = o),
              (y[45] = c))
            : (c = y[45]),
          ($ = c))
      }
      return (
        y[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, p.A)(
              "flex min-h-0 min-w-0 flex-col gap-3 text-start [@container_contact-setup_(height<10rem)]:overflow-y-auto",
              "flex-1 items-start",
            )),
            (y[46] = o))
          : (o = y[46]),
        y[47] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(f.tOb, { "aria-hidden": "true" })),
            (c = (0, s.jsx)(r.A, { ...ed.back })),
            (y[47] = d),
            (y[48] = c))
          : ((d = y[47]), (c = y[48])),
        y[49] !== C
          ? ((m = (0, s.jsxs)(x.$, {
              autoFocus: !0,
              color: "ghostSecondary",
              size: "compact",
              onClick: C,
              children: [d, c],
            })),
            (y[49] = C),
            (y[50] = m))
          : (m = y[50]),
        y[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, p.A)(
              "min-w-0 flex-1 [@container_contact-setup_(min-height:10rem)]:overflow-y-auto",
              "flex w-full flex-col items-start gap-3",
            )),
            (y[51] = u))
          : (u = y[51]),
        y[52] !== $ ? ((g = (0, s.jsx)("div", { className: u, children: $ })), (y[52] = $), (y[53] = g)) : (g = y[53]),
        y[54] !== m || y[55] !== g
          ? ((h = (0, s.jsxs)("div", { className: o, children: [m, g] })), (y[54] = m), (y[55] = g), (y[56] = h))
          : (h = y[56]),
        h
      )
    }
    function eo(e, t) {
      return (0, s.jsx)(
        "li",
        { className: "wrap-anywhere select-text", children: (0, s.jsx)("bdi", { children: e }) },
        `${t}:${e}`,
      )
    }
    let ed = (0, _.YK)({
      back: { id: "orbit.email.activity.back", defaultMessage: "Back" },
      mailboxUnavailable: {
        id: "orbit.email.activity.mailboxUnavailable",
        defaultMessage: "This mailbox is no longer available",
      },
      unavailableDetail: {
        id: "orbit.email.activity.unavailableDetail",
        defaultMessage: "This email is no longer available",
      },
      failedDetail: { id: "orbit.email.activity.failedDetail", defaultMessage: "Couldn\u2019t load this email" },
      retryDetail: { id: "orbit.email.activity.retryDetail", defaultMessage: "Try again" },
      emptyBody: { id: "orbit.email.activity.emptyBody", defaultMessage: "No message text" },
      shortenedBody: { id: "orbit.email.activity.shortenedBody", defaultMessage: "Only part of this email is shown" },
      incompleteBody: {
        id: "orbit.email.activity.incompleteBody",
        defaultMessage: "Couldn\u2019t show the message text",
      },
      attachments: { id: "orbit.email.activity.attachments", defaultMessage: "Attachments" },
      shortenedAttachments: {
        id: "orbit.email.activity.shortenedAttachments",
        defaultMessage: "Some attachment names may be shortened or missing from this view",
      },
      attachmentPreview: {
        id: "orbit.email.activity.previewAttachmentsWithDot",
        defaultMessage: "You can ask your {dot} to preview supported attachments",
      },
      recent: { id: "orbit.email.activity.recent", defaultMessage: "Recent emails" },
      noSubject: { id: "restricted.aeon.email.activity.noSubject", defaultMessage: "(No subject)" },
      from: { id: "restricted.aeon.email.activity.from", defaultMessage: "From: {addresses}" },
      unknownSender: { id: "restricted.aeon.email.activity.unknownSender", defaultMessage: "Unknown sender" },
      to: { id: "restricted.aeon.email.activity.to", defaultMessage: "To: {addresses}" },
      cc: { id: "restricted.aeon.email.activity.cc", defaultMessage: "Cc: {addresses}" },
      bcc: { id: "restricted.aeon.email.activity.bcc", defaultMessage: "Bcc: {addresses}" },
      recipientsTruncated: {
        id: "restricted.aeon.email.activity.recipientsTruncated",
        defaultMessage: "Some recipients aren\u2019t shown",
      },
      headersUnavailable: {
        id: "restricted.aeon.email.activity.headersUnavailable",
        defaultMessage: "Couldn\u2019t load the subject or addresses",
      },
      deliveryState: {
        id: "restricted.aeon.email.activity.deliveryState",
        defaultMessage:
          "{state, select, queued {Sent} delivered {Sent} failed {Couldn\u2019t send} bounced {Couldn\u2019t deliver} complained {Reported as spam} suppressed {Delivery blocked} other {Status unknown}}",
      },
      blockSender: { id: "restricted.aeon.email.activity.blockSender", defaultMessage: "Block sender" },
      blockSenderAddress: {
        id: "restricted.aeon.email.activity.blockSenderAddress",
        defaultMessage: "Block sender {sender}",
      },
    })
    var ec = a("IVEX")
    function em(e) {
      let t,
        a,
        r,
        o,
        d,
        c,
        m = (0, l.c)(26),
        { aeonId: u, nickname: x, connectionId: f, localPart: g, savedName: h, onClose: b } = e,
        p = (0, n.gh)(I.u),
        { data: y, isLoading: j } = (0, n._U)(v.Z0, u),
        { mutate: N, isPending: _ } = (0, n._U)(v.Ic, u),
        w = (0, B.a)(),
        [C, k] = (0, i.useState)(),
        A = C ?? h,
        [S, E] = (0, i.useState)(null)
      m[0] !== u || m[1] !== f || m[2] !== w || m[3] !== N || m[4] !== b || m[5] !== h || m[6] !== p
        ? ((t = function (e) {
            e === h ||
              p.get(v.Ic, u).isPending ||
              (E(null),
              N(
                { type: "settings", body: { connection_id: f, custom_sender_name: e } },
                {
                  onSuccess: () => k(void 0),
                  onError: (t) => {
                    let a = (0, G.T5)(t),
                      l = [
                        "access_denied",
                        "workspace_disabled",
                        "ineligible",
                        "permission_required",
                        "conflict",
                      ].includes(a.code)
                    w() && l && b()
                    let n = p.get(v.dk, u)
                    n.isSuccess &&
                    "linked" === n.data.status &&
                    n.data.connection_id === f &&
                    (n.data.custom_sender_name ?? null) === e
                      ? k(void 0)
                      : w() && !l
                        ? E(a)
                        : n.data?.connection_id === f &&
                          p
                            .get(M.Id)
                            .danger((0, s.jsx)(ec.n, { error: a }), {
                              errorAnalytics: { toastId: "orbit-email-sender-name-save-failed" },
                            })
                  },
                },
              ))
          }),
          (m[0] = u),
          (m[1] = f),
          (m[2] = w),
          (m[3] = N),
          (m[4] = b),
          (m[5] = h),
          (m[6] = p),
          (m[7] = t))
        : (t = m[7])
      let z = t
      m[8] !== z
        ? ((a = (e) => {
            ;(E(null), null == e ? (k(void 0), z(null)) : k(e))
          }),
          (m[8] = z),
          (m[9] = a))
        : (a = m[9])
      let $ = y?.suggested_sender_first_name,
        T = _ || (j && null == A)
      return (
        m[10] !== C || m[11] !== z
          ? ((r = () => {
              null != C && (0, G.XC)(C) && z((0, G.oE)(C))
            }),
            (m[10] = C),
            (m[11] = z),
            (m[12] = r))
          : (r = m[12]),
        m[13] !== A || m[14] !== g || m[15] !== x || m[16] !== a || m[17] !== $ || m[18] !== T || m[19] !== r
          ? ((o = (0, s.jsx)(ec.D, {
              inline: !0,
              value: A,
              onChange: a,
              nickname: x,
              suggestedFirstName: $,
              localPart: g,
              disabled: T,
              onBlur: r,
            })),
            (m[13] = A),
            (m[14] = g),
            (m[15] = x),
            (m[16] = a),
            (m[17] = $),
            (m[18] = T),
            (m[19] = r),
            (m[20] = o))
          : (o = m[20]),
        m[21] !== S
          ? ((d =
              null != S
                ? (0, s.jsx)("p", {
                    role: "alert",
                    className: "pb-2 text-sm text-danger",
                    children: (0, s.jsx)(ec.n, { error: S }),
                  })
                : null),
            (m[21] = S),
            (m[22] = d))
          : (d = m[22]),
        m[23] !== o || m[24] !== d
          ? ((c = (0, s.jsxs)(s.Fragment, { children: [o, d] })), (m[23] = o), (m[24] = d), (m[25] = c))
          : (c = m[25]),
        c
      )
    }
    function eu(e) {
      let t,
        a,
        u,
        x,
        f,
        g,
        h,
        b,
        p,
        y,
        v,
        N,
        _,
        w = (0, l.c)(48),
        {
          aeonId: C,
          nickname: k,
          email: A,
          emailAddress: S,
          connectionId: M,
          mailbox: I,
          isUpdating: B,
          savingName: E,
          readFailed: z,
          onDisclaimerChange: $,
          addressActions: T,
          contactCardOwner: P,
          onClose: F,
        } = e,
        U = void 0 !== E && E,
        L = (0, n._U)(c.JW, "660626832") && !z,
        [O, R] = (0, i.useState)()
      w[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = function (e) {
            R((t) => ({ sender: e, key: (t?.key ?? 0) + 1 }))
          }),
          (w[0] = t))
        : (t = w[0])
      let q = t
      return (
        w[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(r.A, { id: "orbit.email.settings.address", defaultMessage: "Email address" })), (w[1] = a))
          : (a = w[1]),
        w[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(r.A, {
              id: "orbit.email.settings.addressHelp",
              defaultMessage: "Your {dot} sends and receives email here",
              values: { dot: "dot" },
            })),
            (w[2] = u))
          : (u = w[2]),
        w[3] !== S
          ? ((x = (0, s.jsx)("span", {
              className: "min-w-0 truncate text-sm text-secondary select-text",
              title: S,
              children: S,
            })),
            (w[3] = S),
            (w[4] = x))
          : (x = w[4]),
        w[5] !== T || w[6] !== S
          ? ((f = T ?? (0, s.jsx)(m.Q, { emailAddress: S })), (w[5] = T), (w[6] = S), (w[7] = f))
          : (f = w[7]),
        w[8] !== x || w[9] !== f
          ? ((g = (0, s.jsx)(d.ic, {
              inset: !1,
              controlSizing: "grow",
              label: a,
              description: u,
              control: (0, s.jsxs)(s.Fragment, { children: [x, f] }),
            })),
            (w[8] = x),
            (w[9] = f),
            (w[10] = g))
          : (g = w[10]),
        w[11] !== C || w[12] !== M || w[13] !== A || w[14] !== k || w[15] !== F
          ? ((h =
              null != M
                ? (0, s.jsx)(em, {
                    aeonId: C,
                    nickname: k,
                    connectionId: M,
                    localPart: A.local_part ?? "",
                    savedName: A.custom_sender_name ?? null,
                    onClose: F,
                  })
                : null),
            (w[11] = C),
            (w[12] = M),
            (w[13] = A),
            (w[14] = k),
            (w[15] = F),
            (w[16] = h))
          : (h = w[16]),
        w[17] !== C || w[18] !== M || w[19] !== P || w[20] !== S || w[21] !== B || w[22] !== z
          ? ((b =
              P && M && !z
                ? (0, s.jsx)(D, { ...P, aeonId: C, connectionId: M, emailAddress: S, disabled: B }, S)
                : null),
            (w[17] = C),
            (w[18] = M),
            (w[19] = P),
            (w[20] = S),
            (w[21] = B),
            (w[22] = z),
            (w[23] = b))
          : (b = w[23]),
        w[24] !== M || w[25] !== A || w[26] !== B || w[27] !== $ || w[28] !== z || w[29] !== U
          ? ((p =
              null != M && !z && (A.can_disable_ai_disclaimer || !1 === A.include_ai_disclaimer)
                ? (0, s.jsx)(d.ic, {
                    inset: !1,
                    controlSizing: "content",
                    label: (0, s.jsx)(r.A, {
                      id: "orbit.email.signature.show",
                      defaultMessage: "Show email signature",
                    }),
                    description: (0, s.jsx)(r.A, {
                      id: "orbit.email.signature.footerPreview",
                      defaultMessage: "\u201CSent by a {dot}, a personal assistant in ChatGPT.\u201D",
                      values: { dot: "dot" },
                    }),
                    control: (e) =>
                      (0, s.jsx)(o.l, {
                        ...e,
                        checked: A.include_ai_disclaimer ?? !0,
                        disabled: B && !U,
                        focusableWhenDisabled: !0,
                        onChange: $,
                      }),
                  })
                : null),
            (w[24] = M),
            (w[25] = A),
            (w[26] = B),
            (w[27] = $),
            (w[28] = z),
            (w[29] = U),
            (w[30] = p))
          : (p = w[30]),
        w[31] !== p || w[32] !== g || w[33] !== h || w[34] !== b
          ? ((y = (0, s.jsxs)("div", { className: "mb-2 divide-y divide-border-subtle", children: [g, h, b, p] })),
            (w[31] = p),
            (w[32] = g),
            (w[33] = h),
            (w[34] = b),
            (w[35] = y))
          : (y = w[35]),
        w[36] !== C || w[37] !== O?.key || w[38] !== O?.sender || w[39] !== L
          ? ((v = L ? (0, s.jsx)(j, { aeonId: C, initialAddress: O?.sender }, O?.key) : null),
            (w[36] = C),
            (w[37] = O?.key),
            (w[38] = O?.sender),
            (w[39] = L),
            (w[40] = v))
          : (v = w[40]),
        w[41] !== L || w[42] !== I
          ? ((N = null != I ? (0, s.jsx)(W, { ...I, onBlock: L ? q : void 0 }, I.inboxId) : null),
            (w[41] = L),
            (w[42] = I),
            (w[43] = N))
          : (N = w[43]),
        w[44] !== y || w[45] !== v || w[46] !== N
          ? ((_ = (0, s.jsxs)(s.Fragment, { children: [y, v, N] })), (w[44] = y), (w[45] = v), (w[46] = N), (w[47] = _))
          : (_ = w[47]),
        _
      )
    }
  },
  IVEX(e, t, a) {
    var s = a("alUj"),
      l = a("niyd"),
      n = a("AApV"),
      i = a("VsZQ"),
      r = a("Uokk"),
      o = a("H5Qk"),
      d = a("ygO2"),
      c = a("MrQ5"),
      m = a("bVeK"),
      u = a("zLIa"),
      x = a("AWNZ"),
      f = a("IIBl"),
      g = a("Nw18")
    let h = (0, o.YK)({
      sendAs: { id: "orbit.email.senderName.sendAs", defaultMessage: "Send as" },
      custom: { id: "orbit.email.senderName.custom", defaultMessage: "Custom" },
      customName: { id: "orbit.email.senderName.customName", defaultMessage: "Custom sender name" },
      help: { id: "orbit.email.senderName.help", defaultMessage: "Customize the name used to send emails." },
      suggestion: { id: "orbit.email.senderName.suggestion", defaultMessage: "{firstName}'s {dot}" },
      invalid: {
        id: "orbit.email.senderName.invalid",
        defaultMessage: "Use a single line of 1\u2013{limit} characters without backslashes.",
      },
      unavailable: {
        id: "orbit.email.senderName.unavailable",
        defaultMessage: "Couldn\u2019t check this name. Please try again.",
      },
      failed: {
        id: "orbit.email.senderName.failed",
        defaultMessage: "Couldn\u2019t save the sender name. Please try again.",
      },
    })
    a.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            a,
            o,
            f,
            b,
            p,
            y,
            v,
            j,
            N,
            _,
            w,
            C,
            k,
            A,
            S,
            M,
            I,
            B,
            E,
            z,
            $,
            T,
            D = (0, l.c)(92),
            {
              value: P,
              nickname: F,
              suggestedFirstName: U,
              localPart: L,
              disabled: O,
              inline: R,
              onBlur: q,
              onChange: V,
            } = e,
            G = void 0 !== R && R,
            W = (0, i.A)(),
            Y = (0, n.useId)(),
            K = (0, n.useRef)(null),
            H = (0, n.useRef)(null),
            Q = (0, n.useRef)(!1),
            Z = null != P
          D[0] !== Z || D[1] !== G || D[2] !== P
            ? ((t = Z && (G || P.length > 0) && !(0, g.XC)(P)), (D[0] = Z), (D[1] = G), (D[2] = P), (D[3] = t))
            : (t = D[3])
          let X = t,
            J = O && !G
          ;(D[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (e) => {
                Q.current && ((Q.current = !1), e.preventDefault(), H.current?.focus(), H.current?.select())
              }),
              (D[4] = a))
            : (a = D[4]),
            D[5] !== G
              ? ((o = G
                  ? { color: "outlineSurface", size: "cardAction", radius: "full", className: "max-w-full" }
                  : {
                      color: "ghost",
                      size: "inline",
                      className: "flex h-10 w-full items-center justify-between px-3",
                    }),
                (D[5] = G),
                (D[6] = o))
              : (o = D[6]))
          let ee = `${Y}-label ${Y}-value`,
            et = `${Y}-label`,
            ea = G ? "sr-only" : "text-default"
          ;(D[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((f = (0, s.jsx)(r.A, { ...h.sendAs })), (D[7] = f))
            : (f = D[7]),
            D[8] !== et || D[9] !== ea
              ? ((b = (0, s.jsx)("span", { id: et, className: ea, children: f })),
                (D[8] = et),
                (D[9] = ea),
                (D[10] = b))
              : (b = D[10]))
          let es = G ? "flex min-w-0 items-center gap-1" : "flex min-w-0 items-center gap-1 text-secondary",
            el = `${Y}-value`
          ;(D[11] !== Z || D[12] !== F
            ? ((p = Z ? (0, s.jsx)(r.A, { ...h.custom }) : F), (D[11] = Z), (D[12] = F), (D[13] = p))
            : (p = D[13]),
            D[14] !== el || D[15] !== p
              ? ((y = (0, s.jsx)("span", { id: el, className: "truncate", children: p })),
                (D[14] = el),
                (D[15] = p),
                (D[16] = y))
              : (y = D[16]),
            D[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((v = (0, s.jsx)(m.Aq_, { "aria-hidden": !0 })), (D[17] = v))
              : (v = D[17]),
            D[18] !== es || D[19] !== y
              ? ((j = (0, s.jsxs)("span", { className: es, children: [y, v] })), (D[18] = es), (D[19] = y), (D[20] = j))
              : (j = D[20]),
            D[21] !== Y || D[22] !== O || D[23] !== b || D[24] !== j || D[25] !== o || D[26] !== ee
              ? ((N = (0, s.jsxs)(d.$, {
                  type: "button",
                  ...o,
                  disabled: O,
                  "aria-describedby": Y,
                  "aria-labelledby": ee,
                  children: [b, j],
                })),
                (D[21] = Y),
                (D[22] = O),
                (D[23] = b),
                (D[24] = j),
                (D[25] = o),
                (D[26] = ee),
                (D[27] = N))
              : (N = D[27]))
          let en = Z ? "custom" : "nickname"
          ;(D[28] !== Z || D[29] !== W || D[30] !== L || D[31] !== V || D[32] !== U || D[33] !== P
            ? ((_ = (e) => {
                if ("nickname" === e) ((K.current = P), V(null))
                else if (!Z) {
                  Q.current = !0
                  let e = U ? W.formatMessage(h.suggestion, { firstName: U, dot: "dot" }) : L.slice(0, 24)
                  V(K.current ?? e)
                }
              }),
              (D[28] = Z),
              (D[29] = W),
              (D[30] = L),
              (D[31] = V),
              (D[32] = U),
              (D[33] = P),
              (D[34] = _))
            : (_ = D[34]),
            D[35] !== O || D[36] !== F
              ? ((w = (0, s.jsx)(c.ms.RadioItem, { disabled: O, value: "nickname", children: F })),
                (D[35] = O),
                (D[36] = F),
                (D[37] = w))
              : (w = D[37]),
            D[38] === Symbol.for("react.memo_cache_sentinel")
              ? ((C = (0, s.jsx)(r.A, { ...h.custom })), (D[38] = C))
              : (C = D[38]),
            D[39] !== O
              ? ((k = (0, s.jsx)(c.ms.RadioItem, { disabled: O, value: "custom", children: C })),
                (D[39] = O),
                (D[40] = k))
              : (k = D[40]),
            D[41] !== en || D[42] !== _ || D[43] !== w || D[44] !== k
              ? ((A = (0, s.jsxs)(c.ms.RadioGroup, { value: en, onValueChange: _, children: [w, k] })),
                (D[41] = en),
                (D[42] = _),
                (D[43] = w),
                (D[44] = k),
                (D[45] = A))
              : (A = D[45]),
            D[46] !== N || D[47] !== A || D[48] !== J
              ? ((S = (0, s.jsx)(c.Ab, {
                  align: "end",
                  disabled: J,
                  onCloseAutoFocus: a,
                  triggerButton: N,
                  children: A,
                })),
                (D[46] = N),
                (D[47] = A),
                (D[48] = J),
                (D[49] = S))
              : (S = D[49]))
          let ei = S
          D[50] !== Z ||
          D[51] !== Y ||
          D[52] !== O ||
          D[53] !== G ||
          D[54] !== W ||
          D[55] !== q ||
          D[56] !== V ||
          D[57] !== X ||
          D[58] !== P
            ? ((M = Z
                ? (0, s.jsx)(u.pd, {
                    variant: G ? "field" : "plain",
                    focusRing: G,
                    ref: H,
                    value: P,
                    "aria-label": W.formatMessage(h.customName),
                    "aria-describedby": G ? `${Y}-custom` : Y,
                    "aria-invalid": X || void 0,
                    autoComplete: "off",
                    "data-1p-ignore": !0,
                    disabled: O,
                    placeholder: "Dot",
                    required: !0,
                    onChange: (e) => V(e.target.value),
                    onBlur: q,
                  })
                : null),
              (D[50] = Z),
              (D[51] = Y),
              (D[52] = O),
              (D[53] = G),
              (D[54] = W),
              (D[55] = q),
              (D[56] = V),
              (D[57] = X),
              (D[58] = P),
              (D[59] = M))
            : (M = D[59])
          let er = M
          D[60] === Symbol.for("react.memo_cache_sentinel")
            ? ((I = (0, s.jsx)(r.A, { ...h.invalid, values: { limit: 24 } })), (D[60] = I))
            : (I = D[60])
          let eo = I,
            ed = X ? "alert" : void 0
          if (G) {
            let e, t, a, l, n, i
            return (
              D[61] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(r.A, { ...h.sendAs })), (D[61] = e))
                : (e = D[61]),
              D[62] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, s.jsx)(r.A, {
                    id: "orbit.email.senderName.recipients",
                    defaultMessage: "The sender name recipients see",
                  })),
                  (D[62] = t))
                : (t = D[62]),
              D[63] !== Y ? ((a = (0, s.jsx)("span", { id: Y, children: t })), (D[63] = Y), (D[64] = a)) : (a = D[64]),
              D[65] !== ei || D[66] !== a
                ? ((l = (0, s.jsx)(x.ic, { inset: !1, controlSizing: "grow", label: e, description: a, control: ei })),
                  (D[65] = ei),
                  (D[66] = a),
                  (D[67] = l))
                : (l = D[67]),
              D[68] !== Z || D[69] !== Y || D[70] !== er || D[71] !== ed || D[72] !== X
                ? ((n = Z
                    ? (0, s.jsx)(x.ic, {
                        inset: !1,
                        controlSizing: "grow",
                        label: (0, s.jsx)(r.A, {
                          id: "orbit.email.senderName.customLabel",
                          defaultMessage: "Custom name",
                        }),
                        description: (0, s.jsx)("span", {
                          id: `${Y}-custom`,
                          role: ed,
                          children: X
                            ? eo
                            : (0, s.jsx)(r.A, {
                                id: "orbit.email.senderName.customHelp",
                                defaultMessage: "Shown instead of your {dot}\u2019s name",
                                values: { dot: "dot" },
                              }),
                        }),
                        control: (0, s.jsx)("div", { className: "w-50 max-w-full", children: er }),
                      })
                    : null),
                  (D[68] = Z),
                  (D[69] = Y),
                  (D[70] = er),
                  (D[71] = ed),
                  (D[72] = X),
                  (D[73] = n))
                : (n = D[73]),
              D[74] !== l || D[75] !== n
                ? ((i = (0, s.jsxs)(s.Fragment, { children: [l, n] })), (D[74] = l), (D[75] = n), (D[76] = i))
                : (i = D[76]),
              i
            )
          }
          return (
            D[77] !== Z || D[78] !== er
              ? ((B = Z
                  ? (0, s.jsx)("div", { className: "mx-3 flex border-t border-default py-1.5", children: er })
                  : null),
                (D[77] = Z),
                (D[78] = er),
                (D[79] = B))
              : (B = D[79]),
            D[80] !== ei || D[81] !== B
              ? ((E = (0, s.jsxs)("div", {
                  className:
                    "overflow-hidden rounded-xl bg-surface-secondary focus-within:ring-2 focus-within:ring-ring",
                  children: [ei, B],
                })),
                (D[80] = ei),
                (D[81] = B),
                (D[82] = E))
              : (E = D[82]),
            D[83] !== X ? ((z = X ? eo : (0, s.jsx)(r.A, { ...h.help })), (D[83] = X), (D[84] = z)) : (z = D[84]),
            D[85] !== Y || D[86] !== ed || D[87] !== z
              ? (($ = (0, s.jsx)("p", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)("span", { id: Y, role: ed, children: z }),
                })),
                (D[85] = Y),
                (D[86] = ed),
                (D[87] = z),
                (D[88] = $))
              : ($ = D[88]),
            D[89] !== E || D[90] !== $
              ? ((T = (0, s.jsxs)("div", { className: "flex w-full flex-col gap-2 text-start", children: [E, $] })),
                (D[89] = E),
                (D[90] = $),
                (D[91] = T))
              : (T = D[91]),
            T
          )
        },
        n: function (e) {
          let t,
            a = (0, l.c)(2),
            { error: n } = e,
            i = (0, g.fK)(n),
            o = "rejected" === i ? f.Bw.rejected : h[i ?? "failed"]
          return (a[0] !== o ? ((t = (0, s.jsx)(r.A, { ...o })), (a[0] = o), (a[1] = t)) : (t = a[1]), t)
        },
      },
    )
  },
  vPdz(e, t, a) {
    var s = a("aPIw"),
      l = a("WSqI"),
      n = a("ZG9f"),
      i = a("SGsN"),
      r = a("cwWb"),
      o = a("svjy"),
      d = a("GaA7"),
      c = a("t45s"),
      m = a("ripK")
    a.d(
      t,
      {},
      {
        I: async function (e, t, a, u) {
          let x = { stack: [], error: void 0, hasError: !1 }
          try {
            let l = d.appServices.workspaceFiles,
              f = (0, s._)(x, await Promise.resolve(l?.saveStream), !1)
            if ((u(), null == f)) {
              ;((0, m.W)(t, a),
                e
                  .get(i.Id)
                  .info(
                    e
                      .get(o.g)
                      .formatMessage({
                        id: "orbit.fileAttachment.downloadStarted",
                        defaultMessage: "Download started",
                        description: "Shown when the browser takes over a Dot file download",
                      }),
                  ))
              return
            }
            let g = (0, s._)(x, new n.AX(new c.B(t)), !1),
              h = (0, s._)(x, await l?.saveStream?.({ fileName: a, source: g }), !1)
            if (h?.path == null) return
            ;(u(), (0, r.B)(e, h.path, "save-as"))
          } catch (e) {
            ;((x.error = e), (x.hasError = !0))
          } finally {
            ;(0, l._)(x)
          }
        },
      },
    )
  },
  SAYX(e, t, a) {
    let s = (0, a("xvF4").a)({
      name: "envelope-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 2.80835, width: 13.050781, height: 10.383789 },
        visualBounds: { x: 1.474609, y: 2.80835, width: 13.050781, height: 10.383789 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.474609, y: 2.80835, width: 13.050781, height: 10.383789 },
        center: { x: 8, y: 8.000245 },
        insets: { top: 2.80835, right: 1.47461, bottom: 2.807861, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8.000245 }, foreground: { x: 8, y: 8.000245 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.1375 2.8125c1.3125 0 2.3875 1.0625 2.3875 2.3875v5.6c0 1.325-1.075 2.3875-2.3875 2.3875h-8.275c-1.3125 0-2.3875-1.0625-2.3875-2.3875v-5.6c0-1.325 1.075-2.3875 2.3875-2.3875h8.275zM9.075 9.2125c-0.6375 0.475-1.5 0.475-2.15 0.025l-4.4-3.05v4.6125c0 0.7375 0.6 1.3375 1.3375 1.3375h8.275c0.7375 0 1.3375-0.6 1.3375-1.3375v-4.8125l-4.4 3.225zM3.8625 3.8625c-0.6375 0-1.1875 0.45-1.3125 1.0625l4.9625 3.45c0.2875 0.2 0.6625 0.2 0.95-0.0125l4.7625-3.4875c0.0625-0.0375 0.125-0.075 0.1875-0.0875-0.175-0.5375-0.6875-0.925-1.275-0.925h-8.275z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { I: s })
  },
}
//# sourceMappingURL=712278.54fa7fc1fc.js.map
