export const __rspack_esm_ids = [380966]
export const __webpack_modules__ = {
  OXR4(e, t, s) {
    var a = s("alUj"),
      n = s("niyd"),
      l = s("on57"),
      r = s("PTWq"),
      i = s("aBXq")
    s.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            s,
            o,
            d,
            c,
            u,
            m,
            f,
            h = (0, n.c)(29),
            {
              actions: g,
              children: p,
              collapsible: x,
              defaultOpen: y,
              disableContentInlineInset: _,
              count: b,
              id: j,
              onOpenChange: S,
              showDivider: v,
              title: w,
            } = e,
            N = void 0 === y || y,
            A = void 0 === v || v
          h[0] !== g || h[1] !== x
            ? ((t =
                null == g
                  ? null
                  : (0, a.jsx)("span", {
                      className: "flex items-center gap-2",
                      role: "presentation",
                      onClick: (e) => {
                        x && (e.preventDefault(), e.stopPropagation())
                      },
                      onKeyDown: (e) => {
                        x && e.stopPropagation()
                      },
                      children: g,
                    })),
              (h[0] = g),
              (h[1] = x),
              (h[2] = t))
            : (t = h[2])
          let M = t
          ;(h[3] !== x
            ? ((s = x
                ? (0, a.jsx)(r.A, {
                    className:
                      "icon-2xs -rotate-90 transition-transform group-open/section:rotate-0 motion-reduce:transition-none",
                  })
                : null),
              (h[3] = x),
              (h[4] = s))
            : (s = h[4]),
            h[5] !== s || h[6] !== w
              ? ((o = (0, a.jsxs)(a.Fragment, { children: [w, s] })), (h[5] = s), (h[6] = w), (h[7] = o))
              : (o = h[7]))
          let C = o,
            k = x ? "details" : "section"
          h[8] !== x || h[9] !== N || h[10] !== S
            ? ((d = x
                ? {
                    open: N,
                    onToggle: (e) => {
                      S?.(e.currentTarget.open)
                    },
                  }
                : {}),
              (h[8] = x),
              (h[9] = N),
              (h[10] = S),
              (h[11] = d))
            : (d = h[11])
          let R = d,
            T = x ? "summary" : "div"
          h[12] !== M || h[13] !== b || h[14] !== C || h[15] !== A || h[16] !== T
            ? ((c = (0, a.jsx)(i.u, { action: M, as: T, count: b, showDivider: A, title: C })),
              (h[12] = M),
              (h[13] = b),
              (h[14] = C),
              (h[15] = A),
              (h[16] = T),
              (h[17] = c))
            : (c = h[17])
          let P = !(void 0 !== _ && _) && "px-[var(--detail-page-inline-inset,0px)]"
          return (
            h[18] !== P ? ((u = (0, l.A)("flex flex-col gap-1", P)), (h[18] = P), (h[19] = u)) : (u = h[19]),
            h[20] !== p || h[21] !== u
              ? ((m = (0, a.jsx)("div", { className: u, children: p })), (h[20] = p), (h[21] = u), (h[22] = m))
              : (m = h[22]),
            h[23] !== k || h[24] !== j || h[25] !== R || h[26] !== m || h[27] !== c
              ? ((f = (0, a.jsxs)(k, {
                  ...R,
                  id: j,
                  className:
                    "group/section flex flex-col gap-4 [--sectioned-page-leading-inset:var(--detail-page-inline-inset,0px)]",
                  children: [c, m],
                })),
                (h[23] = k),
                (h[24] = j),
                (h[25] = R),
                (h[26] = m),
                (h[27] = c),
                (h[28] = f))
              : (f = h[28]),
            f
          )
        },
      },
    )
  },
  aBXq(e, t, s) {
    var a = s("alUj"),
      n = s("niyd"),
      l = s("on57")
    s.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            s,
            r,
            i,
            o,
            d,
            c,
            u = (0, n.c)(23),
            { action: m, as: f, count: h, size: g, showDivider: p, title: x } = e,
            y = void 0 === f ? "div" : f,
            _ = void 0 === g ? "default" : g,
            b = "summary" === y && "cursor-interaction list-none marker:hidden",
            j = (void 0 === p || p) && "border-b border-subtle"
          u[0] !== b || u[1] !== j
            ? ((t = (0, l.A)(
                "flex items-center justify-between gap-3 pe-0.5 pb-2 text-default [padding-inline-start:var(--sectioned-page-leading-inset,0.5rem)]",
                b,
                j,
              )),
              (u[0] = b),
              (u[1] = j),
              (u[2] = t))
            : (t = u[2])
          let S = t
          ;(u[3] !== h || u[4] !== _
            ? ((s =
                null == h
                  ? null
                  : (0, a.jsx)("span", {
                      className: (0, l.A)("text-tertiary", "compact" === _ && "text-sm"),
                      children: h,
                    })),
              (u[3] = h),
              (u[4] = _),
              (u[5] = s))
            : (s = u[5]),
            u[6] !== s || u[7] !== x
              ? ((r = (0, a.jsxs)(a.Fragment, { children: [x, s] })), (u[6] = s), (u[7] = x), (u[8] = r))
              : (r = u[8]))
          let v = r,
            w = "summary" === y ? "span" : "h2",
            N = "summary" === y ? "span" : "div",
            A = "compact" === _ ? "text-base" : "text-lg"
          return (
            u[9] !== A
              ? ((i = (0, l.A)("flex min-h-7 items-center gap-1.5 leading-6 font-medium", A)), (u[9] = A), (u[10] = i))
              : (i = u[10]),
            u[11] !== w || u[12] !== v || u[13] !== i
              ? ((o = (0, a.jsx)(w, { className: i, children: v })), (u[11] = w), (u[12] = v), (u[13] = i), (u[14] = o))
              : (o = u[14]),
            u[15] !== N || u[16] !== m
              ? ((d = null == m ? null : (0, a.jsx)(N, { className: "shrink-0", children: m })),
                (u[15] = N),
                (u[16] = m),
                (u[17] = d))
              : (d = u[17]),
            u[18] !== y || u[19] !== S || u[20] !== o || u[21] !== d
              ? ((c = (0, a.jsxs)(y, { className: S, "data-slot": "section-header", children: [o, d] })),
                (u[18] = y),
                (u[19] = S),
                (u[20] = o),
                (u[21] = d),
                (u[22] = c))
              : (c = u[22]),
            c
          )
        },
      },
    )
  },
  EShr(e, t, s) {
    var a = s("alUj"),
      n = s("niyd"),
      l = s("JyQW"),
      r = s("on57"),
      i = s("AApV"),
      o = s("ygO2")
    let d = {
      default: { track: "gap-0.5" },
      mode: { track: "isolate h-9 auto-cols-fr grid-flow-col gap-0 rounded-full select-none" },
      inset: {
        track: "gap-0.5 rounded-[10px] bg-(--segmented-control-background) p-0.5",
        defaultSize: "compact",
        radius: "large",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      field: {
        track: "gap-0 h-8 rounded-lg bg-secondary-soft dark:bg-text/5",
        fixedSize: "fieldSegment",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      form: {
        track:
          "gap-0 isolate rounded-full bg-background-segmented-form-track dark:inset-shadow-sm dark:inset-ring-1 dark:inset-ring-border-subtle",
        button: "relative min-w-0 flex-1 basis-0 focus-visible:z-20",
        defaultSize: "recoveryAction",
        radius: "full",
        selected: "segmentedFormSelected",
        unselected: "segmentedFormUnselected",
      },
      pricing: { track: "gap-0.5 rounded-[20px] bg-surface-secondary p-1", fixedSize: "dialog", radius: "extraLarge" },
      tabs: {
        track: "gap-1",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostTertiary",
        button: "h-8 px-3 text-[14px] leading-5 font-normal tracking-[-0.15px]",
      },
      filter: {
        track: "gap-0.5",
        fixedSize: "compact",
        radius: "full",
        selected: "secondary",
        unselected: "ghostTertiary",
      },
      viewer: {
        track: "gap-0.5 h-full p-0.5",
        button: "h-full px-2.5",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostActive",
      },
    }
    function c(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    s.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            s,
            u,
            m,
            f,
            h,
            g,
            p,
            x,
            y,
            _,
            b,
            j,
            S,
            v,
            w = (0, n.c)(72),
            {
              options: N,
              selectedId: A,
              onHover: M,
              onSelect: C,
              size: k,
              className: R,
              buttonClassName: T,
              fullWidth: P,
              wrapLabels: I,
              uniform: U,
              selectedColor: F,
              unselectedColor: D,
              focusRing: E,
              variant: L,
              ariaLabel: q,
              ariaLabelledBy: z,
            } = e
          w[0] !== N ? ((t = void 0 === N ? [] : N), (w[0] = N), (w[1] = t)) : (t = w[1])
          let B = t,
            O = void 0 !== P && P,
            G = void 0 !== I && I,
            H = void 0 === L ? "default" : L,
            K = (0, i.useRef)(null)
          w[2] !== A ? ((s = (e) => e.id === A), (w[2] = A), (w[3] = s)) : (s = w[3])
          let V = B.findIndex(s)
          w[4] !== B.length || w[5] !== V
            ? ((u =
                -1 === V
                  ? void 0
                  : {
                      "--segmented-form-indicator-width": `${100 / B.length}%`,
                      "--segmented-form-indicator-offset": `${100 * V}%`,
                    }),
              (w[4] = B.length),
              (w[5] = V),
              (w[6] = u))
            : (u = w[6])
          let $ = u,
            {
              track: Y,
              button: Z,
              defaultSize: W,
              fixedSize: J,
              radius: Q,
              selected: X,
              unselected: ee,
              ring: et,
            } = d[H],
            es = void 0 === Q ? "default" : Q,
            ea = void 0 === X ? (void 0 === F ? "segmentedSelected" : F) : X,
            en = void 0 === ee ? (void 0 === D ? "ghost" : D) : ee,
            el = void 0 === et ? "inset" : et,
            er = J ?? k ?? (void 0 === W ? "default" : W),
            ei = U ?? ("icon" === er && B.length > 2)
          if (
            (w[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((m = () => {
                  let e = K.current
                  if (null == e) return
                  let t = () => {
                    let t = e.querySelector('button[aria-pressed="true"], a[aria-current="page"]')
                    if (null == t) return
                    let s = t.offsetLeft,
                      a = s + t.offsetWidth,
                      n = e.scrollLeft,
                      l = n + e.clientWidth
                    s < n ? (e.scrollLeft = s) : a > l && (e.scrollLeft = a - e.clientWidth)
                  }
                  if ("u" < typeof ResizeObserver) return void t()
                  let s = new ResizeObserver(t)
                  for (let t of (s.observe(e), e.querySelectorAll("button, a"))) s.observe(t)
                  return () => {
                    s.disconnect()
                  }
                }),
                (w[7] = m))
              : (m = w[7]),
            w[8] !== B || w[9] !== A ? ((f = [B, A]), (w[8] = B), (w[9] = A), (w[10] = f)) : (f = w[10]),
            (0, i.useLayoutEffect)(m, f),
            w[11] !== q ||
              w[12] !== z ||
              w[13] !== er ||
              w[14] !== R ||
              w[15] !== O ||
              w[16] !== $ ||
              w[17] !== V ||
              w[18] !== Y ||
              w[19] !== H)
          ) {
            let e = "compact" === er ? { padding: "p-0.5", inset: "inset-0.5" } : { padding: "p-1", inset: "inset-1" }
            ;((h = K),
              (g = (0, r.A)(
                "relative min-w-0 max-w-full items-center",
                "mode" === H
                  ? [O ? "grid w-full" : "inline-grid", Y]
                  : [O ? "flex w-full" : "inline-flex", "hide-scrollbar overflow-x-auto overflow-y-hidden", Y],
                "form" === H && e.padding,
                R,
              )),
              (p = "group"),
              (x = q),
              (y = z),
              (_ = c),
              (b =
                "form" === H && -1 !== V
                  ? (0, a.jsx)("span", {
                      "aria-hidden": !0,
                      className: (0, r.A)("pointer-events-none absolute z-10 flex forced-colors:hidden", e.inset),
                      style: $,
                      children: (0, a.jsx)("span", {
                        className:
                          "h-full w-(--segmented-form-indicator-width) rounded-full bg-background-segmented-form-selected shadow-md motion-safe:transition-transform motion-safe:duration-basic motion-safe:ease-in-out ltr:translate-x-(--segmented-form-indicator-offset) rtl:-translate-x-(--segmented-form-indicator-offset) dark:shadow-lg-stronger dark:inset-shadow-2xs dark:inset-shadow-border",
                      }),
                    })
                  : null),
              (w[11] = q),
              (w[12] = z),
              (w[13] = er),
              (w[14] = R),
              (w[15] = O),
              (w[16] = $),
              (w[17] = V),
              (w[18] = Y),
              (w[19] = H),
              (w[20] = h),
              (w[21] = g),
              (w[22] = p),
              (w[23] = x),
              (w[24] = y),
              (w[25] = _),
              (w[26] = b))
          } else ((h = w[20]), (g = w[21]), (p = w[22]), (x = w[23]), (y = w[24]), (_ = w[25]), (b = w[26]))
          if (
            (w[27] !== H
              ? ((j =
                  "mode" === H
                    ? (0, a.jsx)("span", {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute inset-x-px top-1/2 z-0 h-8.5 -translate-y-1/2 rounded-full bg-background-mode-toggle-track",
                      })
                    : null),
                (w[27] = H),
                (w[28] = j))
              : (j = w[28]),
            w[29] !== T ||
              w[30] !== Z ||
              w[31] !== er ||
              w[32] !== E ||
              w[33] !== O ||
              w[34] !== M ||
              w[35] !== C ||
              w[36] !== B ||
              w[37] !== es ||
              w[38] !== el ||
              w[39] !== ea ||
              w[40] !== A ||
              w[41] !== ei ||
              w[42] !== en ||
              w[43] !== H ||
              w[44] !== G)
          ) {
            let e
            ;(w[46] !== T ||
            w[47] !== Z ||
            w[48] !== er ||
            w[49] !== E ||
            w[50] !== O ||
            w[51] !== M ||
            w[52] !== C ||
            w[53] !== es ||
            w[54] !== el ||
            w[55] !== ea ||
            w[56] !== A ||
            w[57] !== ei ||
            w[58] !== en ||
            w[59] !== H ||
            w[60] !== G
              ? ((e = (e) => {
                  let t = e.id === A,
                    s = e.disabled ?? !1,
                    { id: n, label: i, ariaLabel: d, tooltipContent: c, disabled: u, ...m } = e,
                    f = t
                      ? {
                          color: ea,
                          className:
                            "border-mode-toggle-selected bg-background-mode-toggle-selected text-mode-toggle-primary shadow-mode-toggle-selected",
                          current: "page",
                        }
                      : {
                          color: en,
                          className:
                            "border-transparent text-mode-toggle-inactive hover:text-mode-toggle-primary focus-visible:text-mode-toggle-primary",
                        },
                    h = {
                      unstyled: "mode" === H,
                      color: f.color,
                      focusRing: E ?? el,
                      size: er,
                      radius: es,
                      onPointerEnter: null == M || s ? void 0 : () => M(n),
                      uniform: ei,
                      "aria-label": d,
                      disabled: s,
                      className: (0, r.A)(
                        O ? "flex-1 justify-center" : "shrink-0",
                        G && "self-stretch py-2",
                        Z,
                        "mode" === H && [
                          "relative z-10 h-full min-w-0 justify-center rounded-full border px-10 text-sm font-medium @max-lg/header-center-actions:px-2.5",
                          f.className,
                        ],
                        T,
                      ),
                      children:
                        "form" === H || G
                          ? (0, a.jsx)("span", {
                              className: (0, r.A)({
                                "relative z-20": "form" === H,
                                "min-w-0 wrap-anywhere whitespace-normal": G,
                              }),
                              children: i,
                            })
                          : i,
                    },
                    g =
                      null != m.to
                        ? (0, a.jsx)(o.z, { ...m, ...h, "aria-current": f.current }, n)
                        : (0, a.jsx)(o.$, { ...h, onClick: () => C?.(n), "aria-pressed": t }, n)
                  return c ? (0, a.jsx)(l.m, { content: c, children: g }, n) : g
                }),
                (w[46] = T),
                (w[47] = Z),
                (w[48] = er),
                (w[49] = E),
                (w[50] = O),
                (w[51] = M),
                (w[52] = C),
                (w[53] = es),
                (w[54] = el),
                (w[55] = ea),
                (w[56] = A),
                (w[57] = ei),
                (w[58] = en),
                (w[59] = H),
                (w[60] = G),
                (w[61] = e))
              : (e = w[61]),
              (S = B.map(e)),
              (w[29] = T),
              (w[30] = Z),
              (w[31] = er),
              (w[32] = E),
              (w[33] = O),
              (w[34] = M),
              (w[35] = C),
              (w[36] = B),
              (w[37] = es),
              (w[38] = el),
              (w[39] = ea),
              (w[40] = A),
              (w[41] = ei),
              (w[42] = en),
              (w[43] = H),
              (w[44] = G),
              (w[45] = S))
          } else S = w[45]
          return (
            w[62] !== h ||
            w[63] !== g ||
            w[64] !== p ||
            w[65] !== x ||
            w[66] !== y ||
            w[67] !== _ ||
            w[68] !== b ||
            w[69] !== j ||
            w[70] !== S
              ? ((v = (0, a.jsxs)("div", {
                  ref: h,
                  className: g,
                  role: p,
                  "aria-label": x,
                  "aria-labelledby": y,
                  onWheel: _,
                  children: [b, j, S],
                })),
                (w[62] = h),
                (w[63] = g),
                (w[64] = p),
                (w[65] = x),
                (w[66] = y),
                (w[67] = _),
                (w[68] = b),
                (w[69] = j),
                (w[70] = S),
                (w[71] = v))
              : (v = w[71]),
            v
          )
        },
      },
    )
  },
  BrP7(e, t, s) {
    s.d(t, { t: () => N })
    var a = s("alUj"),
      n = s("niyd"),
      l = s("s3Uq"),
      r = s("on57"),
      i = s("HgnK"),
      o = s("nucZ"),
      d = s("AApV"),
      c = s("UxN3"),
      u = s("L8Yo"),
      m = s("Fx3v"),
      f = s("hZax"),
      h = s("v2mk"),
      g = s("ygO2")
    let p = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function x(e) {
      let t,
        s,
        l,
        i,
        o,
        d,
        c,
        u,
        m,
        f,
        h,
        x,
        y = (0, n.c)(26)
      y[0] !== e
        ? (({ children: t, icon: s, size: i, surface: o, labelVisibility: d, ...l } = e),
          (y[0] = e),
          (y[1] = t),
          (y[2] = s),
          (y[3] = l),
          (y[4] = i),
          (y[5] = o),
          (y[6] = d))
        : ((t = y[1]), (s = y[2]), (l = y[3]), (i = y[4]), (o = y[5]), (d = y[6]))
      let _ = void 0 === o ? "elevated" : o,
        b = void 0 === d ? "visible" : d,
        j = "large" === i && "visible" === b && "pb-1.5"
      y[7] !== j ? ((c = (0, r.A)("group/labeled-icon flex-col gap-1.5", j)), (y[7] = j), (y[8] = c)) : (c = y[8])
      let S = "elevated" === _ ? "border shadow-xs" : "border-hairline",
        v = p[i]
      ;(y[9] !== S || y[10] !== v.icon
        ? ((u = (0, r.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            S,
            v.icon,
          )),
          (y[9] = S),
          (y[10] = v.icon),
          (y[11] = u))
        : (u = y[11]),
        y[12] !== s || y[13] !== u
          ? ((m = (0, a.jsx)("span", { className: u, children: s })), (y[12] = s), (y[13] = u), (y[14] = m))
          : (m = y[14]))
      let w = "hidden" === b ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        N = "visible" === b && p[i].caption
      return (
        y[15] !== N || y[16] !== w ? ((f = (0, r.A)(w, N)), (y[15] = N), (y[16] = w), (y[17] = f)) : (f = y[17]),
        y[18] !== t || y[19] !== f
          ? ((h = (0, a.jsx)("span", { className: f, children: t })), (y[18] = t), (y[19] = f), (y[20] = h))
          : (h = y[20]),
        y[21] !== l || y[22] !== h || y[23] !== c || y[24] !== m
          ? ((x = (0, a.jsxs)(g.$, {
              ...l,
              className: c,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [m, h],
            })),
            (y[21] = l),
            (y[22] = h),
            (y[23] = c),
            (y[24] = m),
            (y[25] = x))
          : (x = y[25]),
        x
      )
    }
    let y = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      _ = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${y} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      b = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      j = {
        ..._,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${b} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      S = {
        ..._,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      v = {
        ..._,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      w = {
        text: {
          ..._,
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
        toolbar: _,
        settings: { ..._, tabButtonClassName: `${y} button-toolbar` },
        search: {
          ..._,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ..._,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ..._,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${_.tabButtonClassName} ring-inset`,
        },
        pill: {
          ..._,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ..._, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: j,
        searchFilter: {
          ...j,
          tabButtonClassName: `${b} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...v, tabButtonClassName: `${v.tabButtonClassName} px-4` },
        sectionFilter: {
          ...j,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${b} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...j,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${b} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ..._,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: v,
        directory: {
          ..._,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: S,
        segmentedPillMuted: {
          ...S,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...S,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ..._,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ..._, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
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
    function N(e) {
      let t,
        s,
        i,
        o = (0, n.c)(45),
        {
          tabs: p,
          selectedKey: y,
          onSelect: _,
          onTabClick: b,
          onTabHover: j,
          onTabLeave: S,
          className: v,
          fill: N,
          scrollable: C,
          tabListRef: k,
          variant: R,
          ariaLabel: T,
          ariaLabelledBy: P,
          activationMode: I,
          animateSelection: U,
          dividerBefore: F,
        } = e,
        D = void 0 !== N && N,
        E = void 0 !== C && C,
        L = void 0 === R ? "segmented" : R,
        q = void 0 === I ? "automatic" : I,
        z = void 0 !== U && U,
        B = (0, d.useId)(),
        O = w[L]
      o[0] !== L ? ((t = (0, h.E)(L, "inset", "choice")), (o[0] = L), (o[1] = t)) : (t = o[1])
      let G = t,
        H = (0, f.Zj)(!G && "icon" !== L && "text-secondary" === O.unselectedTextClassName && "2200939124")
      o[2] !== z || o[3] !== L
        ? ((s = z && (0, h.E)(L, "segmentedPill", "segmentedPillMuted")), (o[2] = z), (o[3] = L), (o[4] = s))
        : (s = o[4])
      let K = s,
        V = K ? "text-default font-medium" : O.selectedClassName
      if (
        o[5] !== q ||
        o[6] !== K ||
        o[7] !== T ||
        o[8] !== P ||
        o[9] !== v ||
        o[10] !== F ||
        o[11] !== D ||
        o[12] !== _ ||
        o[13] !== b ||
        o[14] !== j ||
        o[15] !== S ||
        o[16] !== O.closeButtonClassName ||
        o[17] !== O.itemClassName ||
        o[18] !== O.listClassName ||
        o[19] !== O.segmentedEdges ||
        o[20] !== O.selectionIndicator ||
        o[21] !== O.tabButtonClassName ||
        o[22] !== O.textSizeClassName ||
        o[23] !== O.unselectedClassName ||
        o[24] !== O.unselectedTextClassName ||
        o[25] !== E ||
        o[26] !== V ||
        o[27] !== y ||
        o[28] !== B ||
        o[29] !== k ||
        o[30] !== p ||
        o[31] !== H ||
        o[32] !== G ||
        o[33] !== L
      ) {
        let e,
          t,
          s = (0, r.A)(H ? "text-tertiary" : O.unselectedTextClassName, O.unselectedClassName),
          n = G ? g.$ : "button"
        ;(o[35] !== v || o[36] !== D || o[37] !== O.listClassName || o[38] !== E
          ? ((e = (0, r.A)(O.listClassName, { "w-full": D, "hide-scrollbar overflow-x-auto overflow-y-hidden": E }, v)),
            (o[35] = v),
            (o[36] = D),
            (o[37] = O.listClassName),
            (o[38] = E),
            (o[39] = e))
          : (e = o[39]),
          o[40] !== q || o[41] !== _ || o[42] !== E || o[43] !== p
            ? ((t = (e) => {
                let t
                if ((0, m.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let s = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  a = s.findIndex((t) => t === e.target)
                if (a < 0 || 0 === s.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let n = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? s.length - 1
                      : (a + (e.key === (n ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + s.length) % s.length),
                  s[t]?.focus(),
                  E && s[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let l = p[t]
                null != l && "automatic" === q && _(l.key, e.timeStamp)
              }),
              (o[40] = q),
              (o[41] = _),
              (o[42] = E),
              (o[43] = p),
              (o[44] = t))
            : (t = o[44]),
          (i = (0, a.jsx)("div", {
            ref: k,
            role: "tablist",
            tabIndex: -1,
            "aria-label": T,
            "aria-labelledby": P,
            className: e,
            onWheel: E ? A : void 0,
            onKeyDown: t,
            children: p.map((e, t) => {
              let i,
                o,
                d = e.key === y,
                m = d ? V : s,
                f = 0 === t,
                h = t === p.length - 1,
                g = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": d,
                  tabIndex: d || (null == y && f) ? 0 : -1,
                  onPointerEnter: null == j ? void 0 : () => j(e.key),
                  onPointerLeave: S,
                  onClick: (t) => {
                    ;((d && "manual" !== q) || _(e.key, t.timeStamp), b?.(e.key))
                  },
                }
              return (
                "inset" === L
                  ? ((i = d ? "segmentedInsetSelected" : "ghost"), (o = "compact"))
                  : "choice" === L && ((i = d ? "choiceSelected" : "outlineGhost"), (o = "dialogAction")),
                (0, a.jsxs)(
                  "div",
                  {
                    className: (0, r.A)("relative flex min-w-0 items-center", O.itemClassName, {
                      "flex-1": D,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      f || e.key !== F
                        ? null
                        : (0, a.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === L
                        ? (0, a.jsx)(x, { ...g, icon: e.icon, size: "large", children: e.name })
                        : (0, a.jsxs)(n, {
                            ...g,
                            className: (0, r.A)(
                              { "min-w-0 flex-1 justify-center": D, "relative isolate": K },
                              !G && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                O.textSizeClassName ?? "text-sm",
                                O.tabButtonClassName,
                                "browse" === L && (e.iconOnly && !D ? "w-9 justify-center" : "px-4"),
                                E && "ring-inset",
                                O.segmentedEdges && f && "rounded-l-md",
                                O.segmentedEdges && h && "rounded-r-md",
                                "browse" === L && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", d && "ring-1 ring-border-strong"]
                                  : m,
                              ],
                            ),
                            color: i,
                            radius: "choice" === L ? "full" : void 0,
                            size: o,
                            children: [
                              K && d ? (0, a.jsx)(M, { layoutId: B }) : null,
                              null != e.icon
                                ? (0, a.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || D
                                ? (0, a.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === O.selectionIndicator && d
                        ? (0, a.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, a.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, r.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              O.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, a.jsx)(c.bF, {
                              "aria-hidden": !1,
                              asset16: l.Q,
                              legacyIcon: u.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      O.segmentedEdges && !h
                        ? (0, a.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (o[5] = q),
          (o[6] = K),
          (o[7] = T),
          (o[8] = P),
          (o[9] = v),
          (o[10] = F),
          (o[11] = D),
          (o[12] = _),
          (o[13] = b),
          (o[14] = j),
          (o[15] = S),
          (o[16] = O.closeButtonClassName),
          (o[17] = O.itemClassName),
          (o[18] = O.listClassName),
          (o[19] = O.segmentedEdges),
          (o[20] = O.selectionIndicator),
          (o[21] = O.tabButtonClassName),
          (o[22] = O.textSizeClassName),
          (o[23] = O.unselectedClassName),
          (o[24] = O.unselectedTextClassName),
          (o[25] = E),
          (o[26] = V),
          (o[27] = y),
          (o[28] = B),
          (o[29] = k),
          (o[30] = p),
          (o[31] = H),
          (o[32] = G),
          (o[33] = L),
          (o[34] = i))
      } else i = o[34]
      return i
    }
    function A(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function M(e) {
      let t,
        s,
        l = (0, n.c)(5),
        { layoutId: r } = e,
        d = 0.25 * !(0, i.I)()
      return (
        l[0] !== d ? ((t = { type: "spring", duration: d, bounce: 0 }), (l[0] = d), (l[1] = t)) : (t = l[1]),
        l[2] !== r || l[3] !== t
          ? ((s = (0, a.jsx)(o.P.span, {
              "aria-hidden": !0,
              layoutId: r,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (l[2] = r),
            (l[3] = t),
            (l[4] = s))
          : (s = l[4]),
        s
      )
    }
  },
  GlQn(e, t, s) {
    var a = s("alUj"),
      n = s("niyd"),
      l = s("Uokk")
    function r(e) {
      let t,
        s = (0, n.c)(6),
        { reason: r, field: i, part: o, showLabel: d, endWithPeriod: c } = e,
        u = void 0 === d || d,
        m = void 0 !== c && c,
        f = r ?? "unknown"
      return (
        "invalid_url" === r &&
          ["image_url", "image_link", "additional_image_urls", "additional_image_link"].includes(i.split(".")[0]) &&
          (f = "unsupported_image_url"),
        "currency_mismatch" === r &&
          ["price", "price_currency", "currency", "shop_currency"].includes(i) &&
          (f = "processing_currency_mismatch"),
        "type" === r &&
          (["title", "name", "brand", "description", "seller_name"].includes(i)
            ? (f = "text_type")
            : ["price", "sale_price", "shipping_price"].includes(i)
              ? (f = "price_type")
              : "item_id" === i && (f = "identifier_type")),
        "unsupported_value" === r && "availability" === i && (f = "gmc_availability"),
        "too_long" === r &&
          ["title", "description"].includes(i) &&
          (f = "title" === i ? "title_too_long" : "description_too_long"),
        s[0] !== m || s[1] !== i || s[2] !== f || s[3] !== o || s[4] !== u
          ? ((t =
              "cause" === o
                ? (0, a.jsx)(l.A, {
                    id: "businessProfiles.activity.examples.reasonCausePunctuation",
                    defaultMessage:
                      "<strong>Why:</strong> {reason, select, unverified_product_domain {The domain in {field} was not verified for this profile when this row was checked} product_domain_outside_profile {The domain in {field} was outside this profile's allowed domains when this row was checked} invalid_landing_page_url {{field} is not a valid product page URL} invalid_url {{field} is not a valid URL} unsupported_image_url {{field} contains an invalid or unsupported image URL} missing {A required value for {field} is missing} none {{field} has no value} text_type {{field} must contain text} price_type {{field} has the wrong data type for a price} identifier_type {{field} has the wrong data type for a product identifier} type {{field} has the wrong data type} gmc_availability {{field} is not a supported Google Merchant Center availability value} unsupported_value {{field} contains a value that is not supported} invalid_condition {{field} is not a supported product condition} invalid_price {{field} is not a valid price} invalid_availability {{field} is not a supported availability value} invalid_bool {{field} is not a valid true/false value} expected_price_with_currency {{field} is missing a valid amount or currency} expected_google_iso_8601 {{field} is not a supported date and time} expected_iso_8601 {{field} contains an invalid date or time} expected_start_end_range {{field} must contain both a start and an end date} start_must_precede_end {The start date in {field} is not earlier than the end date} requires_sale_price {{field} was supplied without a sale_price} required_for_preorder_or_backorder {{field} is required for products on preorder or backorder} requires_gtin_or_mpn {A product identifier is required because identifier_exists is not false} invalid_dimensions {{field} does not match the required dimensions structure} title_too_long {{field} exceeds the 150-character limit} description_too_long {{field} exceeds the 5,000-character limit} too_long {{field} exceeds its character limit} invalid_amount {{field} contains an invalid price amount} non_positive_amount {{field} contains a price amount that is zero or negative} currency_mismatch {{field} uses a different currency from the regular price} must_be_less_than_price {{field} is equal to or higher than the regular price} conflicting_alias {Multiple fields provide conflicting values for {field}} conflicting_target_country {target_country is not included in target_countries} userinfo_not_allowed {{field} contains a URL with a username or password} invalid_country {{field} contains an invalid country code} invalid_country_list {{field} does not contain a supported list of country codes} unsupported_country {Product targeting does not match the countries allowed for this feed} processing_currency_mismatch {{field} uses a currency that is not allowed for this feed} no_eligible_products {No eligible products could be read from this row} skip_file {This product sample could not be processed} invalid {{field} failed validation, but no more specific reason was saved} other {No specific validation reason was saved for {field}}}{endWithPeriod, select, yes {. } other {}}",
                    values: {
                      endWithPeriod: m ? "yes" : "no",
                      reason: f,
                      field: i,
                      strong: (e) => (u ? (0, a.jsx)("strong", { children: e }, "strong") : null),
                    },
                  })
                : (0, a.jsx)(l.A, {
                    id: "businessProfiles.activity.examples.reasonAction",
                    defaultMessage:
                      '<strong>How to fix:</strong> {reason, select, unverified_product_domain {Review the selected profile and its website. If they match your product URLs, contact support to resolve domain verification before trying again} product_domain_outside_profile {Use product URLs belonging to the selected profile, or upload to the matching profile} invalid_landing_page_url {Use a complete HTTP or HTTPS product page URL without credentials, spaces or invalid characters} invalid_url {Use a complete URL such as https://example.com/products/item. Replace spaces with %20} unsupported_image_url {Use a direct HTTP or HTTPS image URL, such as https://example.com/images/item%201.jpg. Replace spaces with %20} missing {Supply a value for {field}} none {Supply a non-empty value for {field}} text_type {Use text for {field}. In JSONL, put the text in a quoted string instead of an object or array} price_type {Use an amount with a currency, such as 12.99 USD. In JSONL, write it as a quoted string} identifier_type {Use a product identifier such as SKU-123. In JSONL, put a text identifier in a quoted string} type {Use the data type specified for {field} in the file requirements} gmc_availability {Use in_stock, out_of_stock, preorder or backorder for Google Merchant Center feeds} unsupported_value {Choose one of the allowed values for {field} in the file requirements} invalid_condition {Use new, refurbished or used} invalid_price {Enter an amount and currency, such as 12.99 USD} invalid_availability {Use in_stock, out_of_stock, pre_order, backorder or unknown} invalid_bool {Use true or false} expected_price_with_currency {Enter an amount and currency, such as 12.99 USD} expected_google_iso_8601 {Use an ISO 8601 date and time with a timezone, such as 2026-10-06T12:00:00Z} expected_iso_8601 {Use a valid ISO 8601 date and time, such as 2026-10-06T12:00:00Z} expected_start_end_range {Separate the start and end with a slash, such as 2026-10-06T12:00:00Z/2026-10-07T12:00:00Z} start_must_precede_end {Set the end date later than the start date} requires_sale_price {Add a valid sale_price, or remove sale_price_effective_date} required_for_preorder_or_backorder {Add availability_date with the expected availability date, such as 2026-10-06T12:00:00Z} requires_gtin_or_mpn {Supply a valid gtin or mpn. Set identifier_exists to false only if the product has neither identifier} invalid_dimensions {Supply at least two positive numeric dimensions: length, width or height. Set unit to in, cm, ft, m or mm, and remove extra keys} title_too_long {Shorten title to 150 characters or fewer} description_too_long {Shorten description to 5,000 characters or fewer} too_long {Shorten {field} to the character limit in the field requirements} invalid_amount {Enter a finite numeric amount, such as 12.99} non_positive_amount {Enter a price amount greater than zero} currency_mismatch {Use the same currency for the sale price and regular price} must_be_less_than_price {Set the sale price below the regular price} conflicting_alias {Keep one field name, or give the alias fields the same value} conflicting_target_country {Set target_country to a country listed in target_countries, or remove target_country to use the declared list. Use only countries allowed by this feed} userinfo_not_allowed {Remove the username and password from the URL} invalid_country {Use an uppercase two-letter country code supported by this feed, such as CA or GB. Use GB, not UK, for the United Kingdom} invalid_country_list {Use an array such as ["CA", "GB"] in JSONL, or CA,GB in a quoted CSV cell. Use only country codes supported by this feed} unsupported_country {Check target_countries and any overriding target_country against this feed\u2019s allowed countries. Use the intended market, for example CA for Canada. If they already match, ask OpenAI to check the feed configuration} processing_currency_mismatch {Use a currency allowed by this feed. If you change currencies, convert the amount too. If the source currency is correct, ask OpenAI to verify the feed configuration} no_eligible_products {Check the required fields and format. If they are correct, contact OpenAI to check the feed configuration} skip_file {Check the file format and required fields, then validate again} other {Check {field} against the linked file requirements. If its value is already valid, share the available feed details with OpenAI support}}',
                    values: {
                      reason: f,
                      field: i,
                      strong: (e) => (u ? (0, a.jsx)("strong", { children: e }, "strong") : null),
                    },
                  })),
            (s[0] = m),
            (s[1] = i),
            (s[2] = f),
            (s[3] = o),
            (s[4] = u),
            (s[5] = t))
          : (t = s[5]),
        t
      )
    }
    s.d(
      t,
      {},
      {
        P: r,
        s: function (e) {
          let t,
            s = (0, n.c)(2)
          return (
            s[0] !== e
              ? ((t = (0, a.jsxs)("ul", {
                  className: "flex list-disc flex-col gap-2 ps-5 text-sm text-secondary select-text",
                  children: [
                    (0, a.jsx)("li", { children: (0, a.jsx)(r, { ...e, part: "cause" }) }),
                    (0, a.jsx)("li", { children: (0, a.jsx)(r, { ...e, part: "action" }) }),
                  ],
                })),
                (s[0] = e),
                (s[1] = t))
              : (t = s[1]),
            t
          )
        },
      },
    )
  },
  Qrjj(e, t, s) {
    s.d(
      t,
      {},
      {
        D: [
          "AF",
          "AL",
          "DZ",
          "AS",
          "AD",
          "AO",
          "AI",
          "AQ",
          "AG",
          "AR",
          "AM",
          "AW",
          "AU",
          "AT",
          "AZ",
          "BS",
          "BH",
          "BD",
          "BB",
          "BY",
          "BE",
          "BZ",
          "BJ",
          "BM",
          "BT",
          "BO",
          "BQ",
          "BA",
          "BW",
          "BV",
          "BR",
          "IO",
          "BN",
          "BG",
          "BF",
          "BI",
          "CV",
          "KH",
          "CM",
          "CA",
          "KY",
          "CF",
          "TD",
          "CL",
          "CN",
          "CX",
          "CC",
          "CO",
          "KM",
          "CG",
          "CD",
          "CK",
          "CR",
          "HR",
          "CU",
          "CW",
          "CY",
          "CZ",
          "CI",
          "DK",
          "DJ",
          "DM",
          "DO",
          "EC",
          "EG",
          "SV",
          "GQ",
          "ER",
          "EE",
          "SZ",
          "ET",
          "FK",
          "FO",
          "FJ",
          "FI",
          "FR",
          "GF",
          "PF",
          "TF",
          "GA",
          "GM",
          "GE",
          "DE",
          "GH",
          "GI",
          "GR",
          "GL",
          "GD",
          "GP",
          "GU",
          "GT",
          "GG",
          "GN",
          "GW",
          "GY",
          "HT",
          "HM",
          "VA",
          "HN",
          "HK",
          "HU",
          "IS",
          "IN",
          "ID",
          "IR",
          "IQ",
          "IE",
          "IM",
          "IL",
          "IT",
          "JM",
          "JP",
          "JE",
          "JO",
          "KZ",
          "KE",
          "KI",
          "KP",
          "KR",
          "KW",
          "KG",
          "LA",
          "LV",
          "LB",
          "LS",
          "LR",
          "LY",
          "LI",
          "LT",
          "LU",
          "MO",
          "MG",
          "MW",
          "MY",
          "MV",
          "ML",
          "MT",
          "MH",
          "MQ",
          "MR",
          "MU",
          "YT",
          "MX",
          "FM",
          "MD",
          "MC",
          "MN",
          "ME",
          "MS",
          "MA",
          "MZ",
          "MM",
          "NA",
          "NR",
          "NP",
          "NL",
          "NC",
          "NZ",
          "NI",
          "NE",
          "NG",
          "NU",
          "NF",
          "MK",
          "MP",
          "NO",
          "OM",
          "PK",
          "PW",
          "PS",
          "PA",
          "PG",
          "PY",
          "PE",
          "PH",
          "PN",
          "PL",
          "PT",
          "PR",
          "QA",
          "RO",
          "RU",
          "RW",
          "RE",
          "BL",
          "SH",
          "KN",
          "LC",
          "MF",
          "PM",
          "VC",
          "WS",
          "SM",
          "ST",
          "SA",
          "SN",
          "RS",
          "SC",
          "SL",
          "SG",
          "SX",
          "SK",
          "SI",
          "SB",
          "SO",
          "ZA",
          "GS",
          "SS",
          "ES",
          "LK",
          "SD",
          "SR",
          "SJ",
          "SE",
          "CH",
          "SY",
          "TW",
          "TJ",
          "TZ",
          "TH",
          "TL",
          "TG",
          "TK",
          "TO",
          "TT",
          "TN",
          "TM",
          "TC",
          "TV",
          "TR",
          "UG",
          "UA",
          "AE",
          "GB",
          "US",
          "UM",
          "UY",
          "UZ",
          "VU",
          "VE",
          "VN",
          "VG",
          "VI",
          "WF",
          "EH",
          "YE",
          "ZM",
          "ZW",
          "AX",
        ],
        I: [
          "AED",
          "AFN",
          "ALL",
          "AMD",
          "AOA",
          "ARS",
          "AUD",
          "AWG",
          "AZN",
          "BAM",
          "BBD",
          "BDT",
          "BHD",
          "BIF",
          "BMD",
          "BND",
          "BOB",
          "BRL",
          "BSD",
          "BTN",
          "BWP",
          "BYN",
          "BZD",
          "CAD",
          "CDF",
          "CHF",
          "CLP",
          "CNY",
          "COP",
          "CRC",
          "CUP",
          "CVE",
          "CZK",
          "DJF",
          "DKK",
          "DOP",
          "DZD",
          "EGP",
          "ERN",
          "ETB",
          "EUR",
          "FJD",
          "FKP",
          "GBP",
          "GEL",
          "GHS",
          "GIP",
          "GMD",
          "GNF",
          "GTQ",
          "GYD",
          "HKD",
          "HNL",
          "HTG",
          "HUF",
          "IDR",
          "ILS",
          "INR",
          "IQD",
          "IRR",
          "ISK",
          "JMD",
          "JOD",
          "JPY",
          "KES",
          "KGS",
          "KHR",
          "KMF",
          "KPW",
          "KRW",
          "KWD",
          "KYD",
          "KZT",
          "LAK",
          "LBP",
          "LKR",
          "LRD",
          "LSL",
          "LYD",
          "MAD",
          "MDL",
          "MGA",
          "MKD",
          "MMK",
          "MNT",
          "MOP",
          "MRU",
          "MUR",
          "MVR",
          "MWK",
          "MXN",
          "MYR",
          "MZN",
          "NAD",
          "NGN",
          "NIO",
          "NOK",
          "NPR",
          "NZD",
          "OMR",
          "PAB",
          "PEN",
          "PGK",
          "PHP",
          "PKR",
          "PLN",
          "PYG",
          "QAR",
          "RON",
          "RSD",
          "RUB",
          "RWF",
          "SAR",
          "SBD",
          "SCR",
          "SDG",
          "SEK",
          "SGD",
          "SHP",
          "SLE",
          "SOS",
          "SRD",
          "SSP",
          "STN",
          "SVC",
          "SYP",
          "SZL",
          "THB",
          "TJS",
          "TMT",
          "TND",
          "TOP",
          "TRY",
          "TTD",
          "TWD",
          "TZS",
          "UAH",
          "UGX",
          "USD",
          "UYU",
          "UZS",
          "VED",
          "VES",
          "VND",
          "VUV",
          "WST",
          "XAF",
          "XCD",
          "XCG",
          "XOF",
          "XPF",
          "YER",
          "ZAR",
          "ZMW",
          "ZWG",
        ],
      },
    )
  },
  NoEg(e, t, s) {
    s.d(t, { FeedValidationError: () => A, R: () => j, FeedValidationReport: () => b })
    var a = s("alUj"),
      n = s("niyd"),
      l = s("Uokk"),
      r = s("ASxG"),
      i = s("MM0V"),
      o = s("ZtSy"),
      d = s("GlQn"),
      c = s("v2mk"),
      u = s("eShZ")
    let m = r.Ikc({
      field: r.YjP().optional(),
      issue: r.YjP().optional(),
      item_countries: r.YOg(r.YjP()).optional(),
      supported_countries: r.YOg(r.YjP()).optional(),
      kept_countries: r.YOg(r.YjP()).optional(),
      excluded_countries: r.YOg(r.YjP()).optional(),
      actual_currency: r.YjP().nullable().optional(),
      expected_currency: r.YjP().optional(),
      expected_currencies: r.YOg(r.YjP()).optional(),
    })
    function f(e) {
      let t,
        s = (0, n.c)(4),
        { detail: r } = e
      if (s[0] !== r) {
        t = Symbol.for("react.early_return_sentinel")
        e: {
          let e = m.safeParse(r)
          if (!e.success) {
            t = null
            break e
          }
          let n = e.data
          if (null != n.item_countries && null != n.supported_countries) {
            t = (0, a.jsx)("p", {
              className: "text-secondary",
              children: (0, a.jsx)(l.A, {
                id: "merchantSettings.validation.countryComparison",
                defaultMessage: "Product countries: {actual}. Countries allowed for this feed: {expected}",
                values: { actual: n.item_countries.join(", "), expected: n.supported_countries.join(", ") },
              }),
            })
            break e
          }
          let i = n.expected_currencies ?? (null == n.expected_currency ? [] : [n.expected_currency])
          if (null != n.actual_currency && i.length > 0) {
            let e,
              r = { actual: n.actual_currency, expected: i.join(", ") }
            ;(s[2] !== r
              ? ((e = (0, a.jsx)("p", {
                  className: "text-secondary",
                  children: (0, a.jsx)(l.A, {
                    id: "merchantSettings.validation.currencyComparison",
                    defaultMessage: "Product currency: {actual}. Currencies allowed for this feed: {expected}",
                    values: r,
                  }),
                })),
                (s[2] = r),
                (s[3] = e))
              : (e = s[3]),
              (t = e))
            break e
          }
        }
        ;((s[0] = r), (s[1] = t))
      } else t = s[1]
      return t !== Symbol.for("react.early_return_sentinel") ? t : null
    }
    function h(e) {
      let t,
        s,
        r,
        o,
        d,
        c,
        u = (0, n.c)(21),
        { report: m } = e,
        f = m.eligible_sampled_rows ?? 0,
        h = m.filtered_sampled_rows ?? 0,
        p = m.filter_counts?.defaulted_target_country ?? 0
      return (
        u[0] !== m.supported_countries
          ? ((t = m.supported_countries.join(", ")), (u[0] = m.supported_countries), (u[1] = t))
          : (t = u[1]),
        u[2] !== t
          ? ((s = (0, a.jsx)("p", {
              className: "text-secondary",
              children: (0, a.jsx)(l.A, {
                id: "merchantSettings.validation.configuredMarkets",
                defaultMessage: "Countries allowed for this feed: {countries}",
                values: { countries: t },
              }),
            })),
            (u[2] = t),
            (u[3] = s))
          : (s = u[3]),
        u[4] !== p || u[5] !== m.supported_countries[0] || u[6] !== m.supported_countries.length
          ? ((r =
              p > 0 &&
              1 === m.supported_countries.length &&
              (0, a.jsx)("p", {
                className: "text-secondary",
                children: (0, a.jsx)(l.A, {
                  id: "merchantSettings.validation.defaultedTargetCountry",
                  defaultMessage:
                    "Used {country} for {count, plural, one {# sampled product} other {# sampled products}} missing target_countries.",
                  values: { count: p, country: m.supported_countries[0] },
                }),
              })),
            (u[4] = p),
            (u[5] = m.supported_countries[0]),
            (u[6] = m.supported_countries.length),
            (u[7] = r))
          : (r = u[7]),
        u[8] !== m.filter_counts?.unsupported_country || u[9] !== m.legacy_country_parsing
          ? ((o =
              m.legacy_country_parsing &&
              (m.filter_counts?.unsupported_country ?? 0) > 0 &&
              (0, a.jsx)(i.l, {
                variant: "callout",
                layout: "vertical",
                type: "caution",
                content: (0, a.jsx)(l.A, {
                  id: "merchantSettings.validation.legacyCountryAction",
                  defaultMessage:
                    "OpenAI needs to check this feed\u2019s country configuration. If your product countries are correct, contact support before changing your file.",
                }),
              })),
            (u[8] = m.filter_counts?.unsupported_country),
            (u[9] = m.legacy_country_parsing),
            (u[10] = o))
          : (o = u[10]),
        u[11] !== f || u[12] !== h || u[13] !== m.filter_counts?.partial_country_match || u[14] !== m.filter_samples
          ? ((d =
              f > 0 &&
              (h > 0 || (m.filter_counts?.partial_country_match ?? 0) > 0) &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  h > 0 &&
                    (0, a.jsx)("p", {
                      children: (0, a.jsx)(l.A, {
                        id: "merchantSettings.validation.partialFilterAction",
                        defaultMessage:
                          "Some sampled products are outside this feed\u2019s allowed countries or currencies. Check these examples if the exclusions are unexpected",
                      }),
                    }),
                  (0, a.jsx)("ul", { className: "flex flex-col gap-3", children: m.filter_samples?.map(g) }),
                ],
              })),
            (u[11] = f),
            (u[12] = h),
            (u[13] = m.filter_counts?.partial_country_match),
            (u[14] = m.filter_samples),
            (u[15] = d))
          : (d = u[15]),
        u[16] !== s || u[17] !== r || u[18] !== o || u[19] !== d
          ? ((c = (0, a.jsxs)("section", { className: "flex flex-col gap-3", children: [s, r, o, d] })),
            (u[16] = s),
            (u[17] = r),
            (u[18] = o),
            (u[19] = d),
            (u[20] = c))
          : (c = u[20]),
        c
      )
    }
    function g(e, t) {
      if ("partial_country_match" === e.error_type) {
        let t = m.safeParse(e.details?.[0])
        if (t.success && t.data.kept_countries?.length && t.data.excluded_countries?.length)
          return (0, a.jsx)(
            "li",
            {
              children: (0, a.jsx)(l.A, {
                id: "merchantSettings.validation.partialCountrySample",
                defaultMessage: "Sample {number} can continue in {kept}. It will be excluded from {excluded}.",
                values: {
                  number: e.row_index + 1,
                  kept: t.data.kept_countries.join(", "),
                  excluded: t.data.excluded_countries.join(", "),
                },
              }),
            },
            e.row_index,
          )
      }
      return (0, a.jsxs)(
        "li",
        {
          children: [
            (0, a.jsx)("p", {
              children: (0, a.jsx)(l.A, {
                id: "merchantSettings.validation.filteredSample",
                defaultMessage: "Excluded sample {number}",
                values: { number: e.row_index + 1 },
              }),
            }),
            e.details?.map((t, s) => {
              let n = m.safeParse(t)
              return (0, a.jsxs)(
                "div",
                {
                  children: [
                    (0, a.jsx)(d.s, {
                      field: n.success ? (n.data.field ?? "product") : "product",
                      reason: e.error_type,
                    }),
                    (0, a.jsx)(f, { detail: t }),
                  ],
                },
                s,
              )
            }),
          ],
        },
        `${e.row_index}:${t}`,
      )
    }
    var p = s("iSMw"),
      x = s("U5No")
    let y = " [Validation diagnostics truncated to fit the report size limit.]",
      _ = r.Ikc({
        field: r.YjP().optional(),
        issue: r.YjP().optional(),
        loc: r.KCZ([r.YjP(), r.YOg(r.KCZ([r.YjP(), r.aig()]))]).optional(),
        type: r.YjP().optional(),
      })
    function b(e) {
      let t,
        s,
        r,
        d,
        u,
        m,
        f,
        g,
        p,
        y,
        _,
        b,
        S,
        v,
        w,
        N,
        A,
        M,
        C,
        k = (0, n.c)(47),
        { report: R, businessProfileId: T } = e,
        P = 0 === R.sampled_count,
        I = R.invalid_count > 0
      if (k[0] !== T || k[1] !== R) {
        let e
        ;((s = (0, x.p)(R, T)),
          k[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = {
                invalid: "error",
                empty: "caution",
                incomplete: "error",
                ineligible: "error",
                filtered: "caution",
                valid: "success",
              }),
              (k[9] = e))
            : (e = k[9]))
        let a = e
        ;((f = "flex min-w-0 flex-col gap-4 text-sm select-text"),
          (t = i.l),
          (r = "callout"),
          (d = "vertical"),
          (u = a[s]),
          (m = (0, c.E)(s, "valid", "filtered") ? "status" : "alert"),
          (k[0] = T),
          (k[1] = R),
          (k[2] = t),
          (k[3] = s),
          (k[4] = r),
          (k[5] = d),
          (k[6] = u),
          (k[7] = m),
          (k[8] = f))
      } else ((t = k[2]), (s = k[3]), (r = k[4]), (d = k[5]), (u = k[6]), (m = k[7]), (f = k[8]))
      return (
        k[10] !== R.processing?.filter_counts?.partial_country_match || k[11] !== s
          ? ((g =
              "filtered" === s && (R.processing?.filter_counts?.partial_country_match ?? 0) > 0
                ? (0, a.jsx)(l.A, {
                    id: "merchantSettings.validationReport.partialCountryTitle",
                    defaultMessage: "Some target countries will be excluded",
                  })
                : (0, a.jsx)(l.A, {
                    id: "merchantSettings.validationReport.status",
                    defaultMessage:
                      "{state, select, invalid {Validation errors} empty {No products could be checked} incomplete {Validation is incomplete} ineligible {No sampled products can be accepted} filtered {Some products will be excluded} other {No errors found in the sample}}",
                    values: { state: s },
                  })),
            (k[10] = R.processing?.filter_counts?.partial_country_match),
            (k[11] = s),
            (k[12] = g))
          : (g = k[12]),
        k[13] !== R.invalid_count || k[14] !== R.sampled_count
          ? ((p = (0, a.jsx)("p", {
              children: (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.checkedRows",
                defaultMessage: "Checked {sampled} sample rows; {invalid} rows have errors",
                values: { sampled: R.sampled_count, invalid: R.invalid_count },
              }),
            })),
            (k[13] = R.invalid_count),
            (k[14] = R.sampled_count),
            (k[15] = p))
          : (p = k[15]),
        k[16] !== P || k[17] !== I
          ? ((y =
              (I || P) &&
              (0, a.jsx)("p", {
                children: (0, a.jsx)(l.A, {
                  id: "merchantSettings.validationReport.nextStep",
                  defaultMessage:
                    "{empty, select, yes {Check that the feed contains product records, then validate again before submitting} other {Resolve the reported issues, then validate again before submitting}}",
                  values: { empty: P ? "yes" : "no" },
                }),
              })),
            (k[16] = P),
            (k[17] = I),
            (k[18] = y))
          : (y = k[18]),
        k[19] !== s
          ? ((_ =
              "incomplete" === s &&
              (0, a.jsx)("p", {
                children: (0, a.jsx)(l.A, {
                  id: "merchantSettings.validationReport.incompleteEligibility",
                  defaultMessage:
                    "The required feed checks did not complete. Validate again before submitting. If this continues, contact OpenAI support",
                }),
              })),
            (k[19] = s),
            (k[20] = _))
          : (_ = k[20]),
        k[21] !== s
          ? ((b =
              "ineligible" === s &&
              (0, a.jsx)("p", {
                children: (0, a.jsx)(l.A, {
                  id: "merchantSettings.validationReport.noEligibleProducts",
                  defaultMessage:
                    "Check the sample errors and this feed\u2019s country and currency settings, then validate again. If your product values already match, contact OpenAI support",
                }),
              })),
            (k[21] = s),
            (k[22] = b))
          : (b = k[22]),
        k[23] !== b || k[24] !== p || k[25] !== y || k[26] !== _
          ? ((S = (0, a.jsxs)("div", { className: "flex flex-col gap-2", children: [p, y, _, b] })),
            (k[23] = b),
            (k[24] = p),
            (k[25] = y),
            (k[26] = _),
            (k[27] = S))
          : (S = k[27]),
        k[28] !== t || k[29] !== r || k[30] !== S || k[31] !== d || k[32] !== u || k[33] !== m || k[34] !== g
          ? ((v = (0, a.jsx)(t, { variant: r, layout: d, type: u, role: m, title: g, content: S })),
            (k[28] = t),
            (k[29] = r),
            (k[30] = S),
            (k[31] = d),
            (k[32] = u),
            (k[33] = m),
            (k[34] = g),
            (k[35] = v))
          : (v = k[35]),
        k[36] !== R.processing
          ? ((w = null != R.processing && (0, a.jsx)(h, { report: R.processing })), (k[36] = R.processing), (k[37] = w))
          : (w = k[37]),
        k[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((N = (0, a.jsx)("p", {
              className: "text-secondary",
              children: (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.sampleScope",
                defaultMessage:
                  "Only a sample was checked. Processing the full feed and downloading images can reveal additional issues.",
              }),
            })),
            (k[38] = N))
          : (N = k[38]),
        k[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, a.jsx)(o.G, {
              href: "https://developers.openai.com/commerce/specs/file-upload/products",
              initiator: "open_in_browser_bridge",
              underline: "always",
              children: (0, a.jsx)(l.A, {
                id: "merchantSettings.feedFormats.specifications",
                defaultMessage: "Feed specifications",
              }),
            })),
            (k[39] = A))
          : (A = k[39]),
        k[40] !== R.error_samples
          ? ((M =
              R.error_samples.length > 0 &&
              (0, a.jsxs)("section", {
                className: "flex flex-col gap-3",
                children: [
                  (0, a.jsx)("h3", {
                    className: "font-semibold",
                    children: (0, a.jsx)(l.A, {
                      id: "merchantSettings.validationReport.examples",
                      defaultMessage: "What to fix",
                    }),
                  }),
                  (0, a.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, a.jsx)(l.A, {
                      id: "merchantSettings.validationReport.sampleNumbers",
                      defaultMessage:
                        "Sample numbers are not source line numbers. Examples may not cover every error in the feed.",
                    }),
                  }),
                  (0, a.jsx)(j, { samples: R.error_samples }),
                ],
              })),
            (k[40] = R.error_samples),
            (k[41] = M))
          : (M = k[41]),
        k[42] !== v || k[43] !== w || k[44] !== M || k[45] !== f
          ? ((C = (0, a.jsxs)("section", { className: f, children: [v, w, N, A, M] })),
            (k[42] = v),
            (k[43] = w),
            (k[44] = M),
            (k[45] = f),
            (k[46] = C))
          : (C = k[46]),
        C
      )
    }
    function j(e) {
      let t,
        s,
        l = (0, n.c)(4),
        { samples: r } = e
      return (
        l[0] !== r ? ((t = r.map(S)), (l[0] = r), (l[1] = t)) : (t = l[1]),
        l[2] !== t
          ? ((s = (0, a.jsx)("ul", { className: "flex flex-col gap-3", children: t })), (l[2] = t), (l[3] = s))
          : (s = l[3]),
        s
      )
    }
    function S(e, t) {
      return (0, a.jsxs)(
        "li",
        {
          className: "flex flex-col gap-2 border-b border-subtle py-3",
          children: [
            (0, a.jsx)("p", {
              className: "font-medium break-words",
              children: (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.samplePosition",
                defaultMessage: "Sample {number}",
                values: { number: e.row_index + 1 },
              }),
            }),
            !e.details?.some(w) && (0, a.jsx)(N, { message: e.message }),
            e.details?.map(v),
          ],
        },
        `${e.row_index}:${t}`,
      )
    }
    function v(e, t) {
      let s = _.safeParse(e)
      if (!s.success) return null
      let { field: n, loc: l, issue: r, type: i } = s.data,
        o = n ?? (Array.isArray(l) ? l.join(".") : l)
      return o
        ? (0, a.jsxs)(
            "div",
            { children: [(0, a.jsx)(d.s, { field: o, reason: r ?? i ?? null }), (0, a.jsx)(f, { detail: e })] },
            t,
          )
        : null
    }
    function w(e) {
      let t = _.safeParse(e)
      if (!t.success) return !1
      let { field: s, loc: a } = t.data
      return !!(s ?? (Array.isArray(a) ? a.join(".") : a))
    }
    function N(e) {
      let t,
        s,
        r = (0, n.c)(4),
        { message: i } = e
      return (
        r[0] !== i
          ? ((t = i.endsWith(y)
              ? (0, a.jsx)(l.A, {
                  id: "merchantSettings.validationReport.truncatedSample",
                  defaultMessage: "{diagnostic} [Validation diagnostics truncated to fit the report size limit.]",
                  values: { diagnostic: i.slice(0, -y.length) },
                })
              : i),
            (r[0] = i),
            (r[1] = t))
          : (t = r[1]),
        r[2] !== t ? ((s = (0, a.jsx)("p", { children: t })), (r[2] = t), (r[3] = s)) : (s = r[3]),
        s
      )
    }
    function A(e) {
      let t,
        s,
        o,
        d,
        m,
        f,
        h = (0, n.c)(24),
        { error: g, source: x, renderDetail: y } = e,
        _ = g instanceof u.FetchError ? g.status : null
      if (h[0] !== g || h[1] !== y || h[2] !== x || h[3] !== _) {
        let e = (function (e) {
          if (!u.FetchError.hasStatus(e, 400)) return null
          try {
            return r.Ikc({ detail: r.YjP() }).safeParse(JSON.parse(e.message)).data?.detail ?? null
          } catch {
            return null
          }
        })(g)
        if (g instanceof p.Hh) {
          let e
          ;(h[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.invalidDelimited",
                defaultMessage:
                  "The feed has mismatched columns or quotes. Give every record the same number of columns as the header. Quote cells containing delimiters or newlines, and double any quotes inside a quoted cell.",
              })),
              (h[5] = e))
            : (e = h[5]),
            (t = e))
        } else if (g instanceof p.pe) {
          let e
          ;(h[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.invalidEncoding",
                defaultMessage:
                  "The file is not valid UTF-8 text. Export it with UTF-8 encoding, gzip it, then validate again.",
              })),
              (h[6] = e))
            : (e = h[6]),
            (t = e))
        } else if (g instanceof p.Mz) {
          let e
          ;(h[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.invalidGzip",
                defaultMessage:
                  "This file is not gzip-compressed. Compress the CSV or JSONL file with gzip, then select it and validate again. Renaming a file to .gz does not compress it.",
              })),
              (h[7] = e))
            : (e = h[7]),
            (t = e))
        } else if (g instanceof p.tx) {
          let e
          ;(h[8] !== g.lineNumber
            ? ((e = (0, a.jsx)(l.A, {
                id: "merchantSettings.validationInvalidJsonlRecord",
                defaultMessage: "Invalid JSONL record on line {line}. Use one JSON object per line.",
                values: { line: g.lineNumber },
              })),
              (h[8] = g.lineNumber),
              (h[9] = e))
            : (e = h[9]),
            (t = e))
        } else if (null != e && ("hosted_url" !== x || "Invalid Business Profile feed request." !== e)) t = y?.(e) ?? e
        else if (null == _ && "file" === x) {
          let e
          ;(h[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.fileUnavailable",
                defaultMessage:
                  "The file could not be read or validated. Check that it decompresses and contains product records, then retry.",
              })),
              (h[10] = e))
            : (e = h[10]),
            (t = e))
        } else if ("file" === x && (0, c.E)(_, 413, 502, 504)) {
          let e
          ;(h[11] !== _
            ? ((e = (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.fileRequestAction",
                defaultMessage:
                  "{status, select, 413 {The validation sample exceeds the request size limit. Check record sizes against the feed specifications, then try again.} 504 {Validation timed out. Retry; if it keeps failing, contact OpenAI support with your feed ID.} other {The validation service could not complete the request. Retry; if it keeps failing, contact OpenAI support with your feed ID.}}",
                values: { status: _ },
              })),
              (h[11] = _),
              (h[12] = e))
            : (e = h[12]),
            (t = e))
        } else {
          let e,
            s = _ ?? "unknown"
          ;(h[13] !== s
            ? ((e = (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.requestAction",
                defaultMessage:
                  "{status, select, 400 {Check the source format and request settings, then retry validation} 401 {Sign in again, then retry validation} 403 {This account does not have access to validate this merchant feed. Ask a workspace administrator to check your access.} 413 {This feed exceeds the hosted validation size limit. Download the feed and validate it using Manual upload.} 429 {Too many validation requests. Wait a moment, then try again.} 502 {The hosted feed could not be fetched or validated. Check that the URL and HTTP headers allow access, then retry.} 504 {Validation timed out. Retry, or download the feed and validate it using Manual upload.} other {A preview can load before validation finishes, so it doesn\u2019t confirm that the feed passed. Fix any row errors shown and retry. If validation still fails, contact OpenAI Support with the time, time zone and any feed or request ID shown.}}",
                values: { status: s },
              })),
              (h[13] = s),
              (h[14] = e))
            : (e = h[14]),
            (t = e))
        }
        ;((h[0] = g), (h[1] = y), (h[2] = x), (h[3] = _), (h[4] = t))
      } else t = h[4]
      let b = g instanceof p.Mz || g instanceof p.tx || 400 === _ ? "error" : "caution"
      return (
        h[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)(l.A, {
              id: "merchantSettings.validationReport.incomplete",
              defaultMessage: "Validation could not complete",
            })),
            (h[15] = s))
          : (s = h[15]),
        h[16] !== t ? ((o = (0, a.jsx)("p", { children: t })), (h[16] = t), (h[17] = o)) : (o = h[17]),
        h[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)("p", {
              children: (0, a.jsx)(l.A, {
                id: "merchantSettings.validationReport.retryBeforeSubmit",
                defaultMessage: "Validate again before submitting; no passing result is available",
              }),
            })),
            (h[18] = d))
          : (d = h[18]),
        h[19] !== o
          ? ((m = (0, a.jsxs)("div", { className: "flex flex-col gap-2 select-text", children: [o, d] })),
            (h[19] = o),
            (h[20] = m))
          : (m = h[20]),
        h[21] !== b || h[22] !== m
          ? ((f = (0, a.jsx)(i.l, {
              variant: "callout",
              type: b,
              layout: "vertical",
              role: "alert",
              title: s,
              content: m,
            })),
            (h[21] = b),
            (h[22] = m),
            (h[23] = f))
          : (f = h[23]),
        f
      )
    }
  },
  iSMw(e, t, s) {
    var a = s("ASxG")
    let n = a.g1P(a.YjP(), a.L5J())
    class l extends Error {
      lineNumber
      constructor(e) {
        ;(super("Invalid JSONL record"), (this.lineNumber = e))
      }
    }
    class r extends Error {
      constructor() {
        super("The CSV has mismatched columns or quotes")
      }
    }
    class i extends Error {
      constructor() {
        super("The file is not valid UTF-8 text")
      }
    }
    class o extends Error {
      constructor() {
        super("The file does not have a gzip header.")
      }
    }
    function d(e, t) {
      try {
        return n.parse(JSON.parse(e))
      } catch {
        throw new l(t)
      }
    }
    function c(e) {
      let t = [],
        s = new Set()
      return (
        e.forEach((e, a) => {
          let n = e.trim() || `column_${a}`,
            l = n,
            r = 1
          for (; s.has(l);) ((l = `${n}_${r}`), (r += 1))
          ;(s.add(l), t.push(l))
        }),
        t
      )
    }
    function u(e, t, s, a, n) {
      if (a <= t) return void e.push(s)
      let l = Math.floor(n() * a)
      l < t && (e[l] = s)
    }
    async function m(e) {
      if ("function" == typeof e.arrayBuffer) return new Uint8Array(await e.arrayBuffer())
      if ("u" > typeof FileReader)
        return new Promise((t, s) => {
          let a = new FileReader()
          ;((a.onerror = () => {
            s(Error("Unable to read the selected file."))
          }),
            (a.onload = () => {
              let { result: e } = a
              e instanceof ArrayBuffer
                ? t(new Uint8Array(e))
                : "string" == typeof e
                  ? t(new TextEncoder().encode(e))
                  : s(Error("Unable to read the selected file."))
            }),
            a.readAsArrayBuffer(e))
        })
      if ("function" == typeof e.text) {
        let t = await e.text()
        return new TextEncoder().encode(t)
      }
      throw Error("Unable to read the selected file in this browser.")
    }
    s.d(
      t,
      {},
      {
        Hh: r,
        Mz: o,
        gN: async function (e, t = 100, f = Math.random, h) {
          let g, p
          h?.throwIfAborted()
          let x = await m(e.slice(0, 2))
          if ((h?.throwIfAborted(), !(x.length >= 2 && 31 === x[0] && 139 === x[1]))) throw new o()
          let y = (p = e.name.toLowerCase()).endsWith(".jsonl.gz")
              ? "jsonl"
              : /\.(tsv|txt)\.gz$/.test(p)
                ? "tsv"
                : "csv",
            _ = "tsv" === y ? "	" : ","
          try {
            h?.throwIfAborted()
            let s = e
              .stream()
              .pipeThrough(new DecompressionStream("gzip"), { signal: h })
              .pipeThrough(new TextDecoderStream("utf-8", { fatal: !0 }), { signal: h })
            g =
              "jsonl" === y
                ? await (async function (e, t, s) {
                    let a = e.getReader(),
                      n = [],
                      l = "",
                      r = 0,
                      i = 0
                    try {
                      for (; r < 1e3;) {
                        let { value: e, done: o } = await a.read()
                        if (o) break
                        let c = (l += e).split(/\r?\n/)
                        for (let e of ((l = c.pop() ?? ""), c)) {
                          if (((i += 1), !e.trim())) continue
                          let a = d(e, i)
                          if (((r += 1), u(n, t, a, r, s), r >= 1e3)) break
                        }
                      }
                      if (l.trim() && r < 1e3) {
                        let e = d(l, i + 1)
                        ;((r += 1), u(n, t, e, r, s))
                      }
                    } finally {
                      await a.cancel()
                    }
                    if (0 === n.length) throw Error("Unable to parse any JSONL records from the selected file.")
                    return n
                  })(s, t, f)
                : await (async function (e, t, s, a) {
                    let n = e.getReader(),
                      l = [],
                      i = 0,
                      o = 0,
                      d = null,
                      m = [],
                      f = "",
                      h = !1,
                      g = !1,
                      p = !1,
                      x = !1,
                      y = () => {
                        let e = [...m, f]
                        if (((m = []), (f = ""), e.every((e) => "" === e))) return
                        if (!d) {
                          d = c(e)
                          return
                        }
                        if (e.length !== d.length) throw new r()
                        let a = {}
                        ;(d.forEach((t, s) => {
                          a[t] = e[s] ?? ""
                        }),
                          (i += 1),
                          (o += 1),
                          u(l, t, a, i, s))
                      },
                      _ = (e) => {
                        for (let t = 0; t < e.length; t += 1) {
                          let s = e[t]
                          if (g) {
                            if (((g = !1), '"' === s)) {
                              f += '"'
                              continue
                            }
                            ;((h = !1), (p = !0))
                          }
                          if (p) {
                            if (s !== a && (" " === s || "	" === s)) continue
                            if (s !== a && "\r" !== s && "\n" !== s) throw new r()
                            p = !1
                          }
                          if (!x || ((x = !1), "\n" !== s)) {
                            if (h) {
                              if ('"' === s) {
                                g = !0
                                continue
                              }
                              f += s
                              continue
                            }
                            if ('"' === s) {
                              if ("" !== f.trim()) throw new r()
                              ;((f = ""), (h = !0))
                              continue
                            }
                            if (s === a) {
                              ;(m.push(f), (f = ""))
                              continue
                            }
                            if ("\n" === s || "\r" === s) {
                              if (
                                ("\r" === s && "\n" === e[t + 1]
                                  ? (t += 1)
                                  : "\r" === s && t === e.length - 1 && (x = !0),
                                y(),
                                o >= 1e3)
                              )
                                return
                              continue
                            }
                            f += s
                          }
                        }
                      }
                    try {
                      for (;;) {
                        let { value: e, done: t } = await n.read()
                        if (t || (_(e), o >= 1e3)) break
                      }
                      if (o < 1e3 && h && !g) throw new r()
                    } finally {
                      await n.cancel()
                    }
                    if ((o < 1e3 && (f || m.length > 0) && y(), !d || 0 === l.length))
                      throw Error("Unable to parse any CSV records from the selected file.")
                    return l
                  })(s, t, f, _)
          } catch (u) {
            if (u instanceof l || u instanceof r) throw u
            h?.throwIfAborted()
            let o = await (async function (e) {
              let [t, { ungzip: a }] = await Promise.all([m(e), s.e(463014).then(() => s("TUql"))])
              var n = a(t)
              try {
                return new TextDecoder("utf-8", { fatal: !0 }).decode(n)
              } catch {
                throw new i()
              }
            })(e)
            ;(h?.throwIfAborted(),
              (g = (function (e, t, s) {
                if (e.length <= t) return e.slice()
                let a = e.slice(0, t)
                for (let n = t; n < e.length; n += 1) {
                  let l = Math.floor(s() * (n + 1))
                  l < t && (a[l] = e[n])
                }
                return a
              })(
                "jsonl" === y
                  ? (function (e) {
                      let t = []
                      for (let [s, a] of e.split(/\r?\n/).entries())
                        if (a.trim() && (t.push(d(a, s + 1)), t.length >= 1e3)) break
                      if (0 === t.length) throw Error("Unable to parse any JSONL records from the selected file.")
                      return t
                    })(o)
                  : await (async function (e, t) {
                      let l,
                        { parse: i } = await s.e(749940).then(() => s("otI6"))
                      try {
                        l = i(e, { delimiter: t, columns: c, skip_empty_lines: !0, bom: !0, trim: !0, to: 1e3 })
                      } catch {
                        throw new r()
                      }
                      if (!Array.isArray(l) || 0 === l.length)
                        throw Error("Unable to parse any CSV records from the selected file.")
                      return a.YOg(n).parse(l)
                    })(o, _),
                t,
                f,
              )))
          }
          return { sampleRows: g, fileFormatHint: y }
        },
        pe: i,
        tx: l,
      },
    )
  },
  U5No(e, t, s) {
    function a(e, t) {
      return e.invalid_count > 0
        ? "invalid"
        : 0 === e.sampled_count
          ? "empty"
          : null == e.processing || (null != t && e.processing.business_profile_id !== t)
            ? "incomplete"
            : (e.processing.eligible_sampled_rows ?? 0) === 0
              ? "ineligible"
              : (e.processing.filtered_sampled_rows ?? 0) > 0 ||
                  (e.processing.filter_counts?.partial_country_match ?? 0) > 0
                ? "filtered"
                : "valid"
    }
    s.d(
      t,
      {},
      {
        i: function (e, t) {
          let s = a(e, t)
          return "valid" === s || "filtered" === s
        },
        p: a,
      },
    )
  },
  jqO9(e, t, s) {
    var a = s("alUj"),
      n = s("niyd"),
      l = s("VsZQ"),
      r = s("Uokk"),
      i = s("ZHbY"),
      o = s("VXJF"),
      d = s("ygO2"),
      c = s("ZtSy")
    s.d(
      t,
      {},
      {
        MerchantAgreementForm: function (e) {
          let t,
            s,
            u,
            m,
            f,
            h,
            g,
            p,
            x,
            y,
            _ = (0, n.c)(28),
            { openTarget: b, submitButton: j, submitting: S, onSubmit: v, onBack: w } = e,
            N = (0, l.A)(),
            A = j ?? d.$
          ;(_[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = {}), (_[0] = t)) : (t = _[0]),
            _[1] !== b
              ? ((s = (0, a.jsx)("p", {
                  id: "merchant-acceptance-notice",
                  children: (0, a.jsx)(r.A, {
                    id: "merchantSettings.agreement.nextAcceptanceWithCommercePoliciesStatement",
                    defaultMessage:
                      "By clicking Next, you electronically accept the <terms>OpenAI Merchant Feed Terms of Service</terms> and <policies>OpenAI Commerce Policies</policies> on behalf of your organization, represent that you have the authority to bind your organization to those terms, and agree that this acceptance is legally binding.",
                    values: {
                      terms: (e) =>
                        (0, a.jsx)(c.G, {
                          className: "font-semibold",
                          href: "https://openai.com/policies/merchant-feed-terms-of-service/",
                          initiator: "open_in_browser_bridge",
                          openTarget: b,
                          underline: "always",
                          children: e,
                        }),
                      policies: (e) =>
                        (0, a.jsx)(c.G, {
                          className: "font-semibold",
                          href: "https://openai.com/policies/commerce-policies/",
                          initiator: "open_in_browser_bridge",
                          openTarget: b,
                          underline: "always",
                          children: e,
                        }),
                    },
                  }),
                })),
                (_[1] = b),
                (_[2] = s))
              : (s = _[2]),
            _[3] !== b
              ? ((u = (0, a.jsx)("p", {
                  children: (0, a.jsx)(r.A, {
                    id: "merchantSettings.agreement.privacyStatement",
                    defaultMessage:
                      "You further acknowledge OpenAI\u2019s <privacy>Privacy Policy</privacy> and consent to receive OpenAI Merchant Program updates. You may unsubscribe at any time.",
                    values: {
                      privacy: (e) =>
                        (0, a.jsx)(c.G, {
                          className: "font-semibold",
                          href: "https://openai.com/policies/privacy-policy/",
                          initiator: "open_in_browser_bridge",
                          openTarget: b,
                          underline: "always",
                          children: e,
                        }),
                    },
                  }),
                })),
                (_[3] = b),
                (_[4] = u))
              : (u = _[4]),
            _[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((m = (0, a.jsx)(r.A, { id: "merchantSettings.agreement.back", defaultMessage: "Back" })), (_[5] = m))
              : (m = _[5]),
            _[6] !== N ? ((f = (0, a.jsx)(i.Kq, { value: N, children: m })), (_[6] = N), (_[7] = f)) : (f = _[7]),
            _[8] !== N.locale || _[9] !== w || _[10] !== f
              ? ((h = (0, a.jsx)(d.$, {
                  type: "button",
                  color: "secondary",
                  size: "large",
                  radius: "full",
                  lang: N.locale,
                  onClick: w,
                  children: f,
                })),
                (_[8] = N.locale),
                (_[9] = w),
                (_[10] = f),
                (_[11] = h))
              : (h = _[11]))
          let M = null != j && S
          return (
            _[12] !== j || _[13] !== S
              ? ((g =
                  S && null == j
                    ? (0, a.jsx)(r.A, {
                        id: "merchantSettings.agreement.submitting",
                        defaultMessage: "Submitting\u2026",
                      })
                    : (0, a.jsx)(r.A, { id: "merchantSettings.agreement.next", defaultMessage: "Next" })),
                (_[12] = j),
                (_[13] = S),
                (_[14] = g))
              : (g = _[14]),
            _[15] !== A || _[16] !== S || _[17] !== M || _[18] !== g
              ? ((p = (0, a.jsx)(A, {
                  type: "submit",
                  color: "primary",
                  size: "large",
                  radius: "full",
                  disabled: S,
                  loading: M,
                  "aria-describedby": "merchant-acceptance-notice",
                  children: g,
                })),
                (_[15] = A),
                (_[16] = S),
                (_[17] = M),
                (_[18] = g),
                (_[19] = p))
              : (p = _[19]),
            _[20] !== h || _[21] !== p
              ? ((x = (0, a.jsxs)("div", { className: "flex gap-4", children: [h, p] })),
                (_[20] = h),
                (_[21] = p),
                (_[22] = x))
              : (x = _[22]),
            _[23] !== v || _[24] !== x || _[25] !== s || _[26] !== u
              ? ((y = (0, a.jsx)(o.A, {
                  locale: "en-US",
                  defaultLocale: "en-US",
                  messages: t,
                  children: (0, a.jsxs)("form", {
                    onSubmit: v,
                    className: "flex flex-col gap-8 text-base leading-relaxed text-default",
                    lang: "en-US",
                    children: [s, u, x],
                  }),
                })),
                (_[23] = v),
                (_[24] = x),
                (_[25] = s),
                (_[26] = u),
                (_[27] = y))
              : (y = _[27]),
            y
          )
        },
      },
    )
  },
  HFjV(e, t, s) {
    s.d(t, { MerchantSettingsPage: () => eF })
    var a = s("alUj"),
      n = s("niyd"),
      l = s("V6y6"),
      r = s("Qj3r"),
      i = s("wBBm"),
      o = s("fo2r"),
      d = s("AApV"),
      c = s("VsZQ"),
      u = s("Uokk"),
      m = s("To5n"),
      f = s("h6fL"),
      h = s("Kwur"),
      g = s("w5lF"),
      p = s("MM0V"),
      x = s("ygO2"),
      y = s("ZtSy"),
      _ = s("bVeK"),
      b = s("BrP7"),
      j = s("zLIa"),
      S = s("Qrjj"),
      v = s("OMIV"),
      w = s("v2mk"),
      N = s("eShZ"),
      A = s("XHnB"),
      M = s("RNul"),
      C = s("jqO9")
    let k = new Map()
    function R(e, t, s) {
      if (null == e.accountId || null == e.userId) return
      let { accountId: a, userId: n, feedId: l } = e,
        r = JSON.stringify([a, n, l, t]),
        i = async () => {
          await h.Request.safePost("/shopping/onboarding/observations", {
            expectedIdentity: { accountId: a, userId: n },
            requestBody: {
              operation: t,
              outcome: null == s ? "succeeded" : "failed",
              ...(null == s ? {} : { reason: s }),
              ...(l ? { feed_id: l } : {}),
            },
            retry: "never",
            isExpectedError: () => !0,
            signal: AbortSignal.timeout(5e3),
          }).catch(() => {})
        },
        o = k.get(r),
        d = null == o ? i() : o.then(i)
      ;(k.set(r, d),
        d.finally(() => {
          k.get(r) === d && k.delete(r)
        }))
    }
    function T(e, t, s) {
      s instanceof N.FetchError && "network" === s.errorKind && null == s.responseStatus && R(e, t, "network")
    }
    function P(e, t, s) {
      return (a) => {
        throw (s.aborted || T(e, t, a), a)
      }
    }
    function I(e) {
      let t,
        s,
        l,
        o,
        c,
        f,
        g,
        p,
        y,
        _,
        b,
        j,
        S,
        v,
        w = (0, n.c)(50),
        { accountId: N, userId: A, children: k } = e,
        T = (0, m.Zp)(),
        I = (0, d.useRef)(null)
      ;(w[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => I.current?.abort()), (s = []), (w[0] = t), (w[1] = s))
        : ((t = w[0]), (s = w[1])),
        (0, d.useEffect)(t, s),
        w[2] !== N || w[3] !== A
          ? ((l = ["merchant-agreement", A, N]), (w[2] = N), (w[3] = A), (w[4] = l))
          : (l = w[4]))
      let F = null != A && null != N
      ;(w[5] !== N || w[6] !== A
        ? ((o = async (e) => {
            let { signal: t } = e
            if (null == N || null == A) throw Error("Merchant identity unavailable")
            let s = await h.Request.safeGet("/shopping/merchant-agreement/status", {
              expectedIdentity: { accountId: N, userId: A },
              signal: t,
              retry: !1,
              expectedErrorStatuses: [403, 503],
            }).catch(P({ accountId: N, userId: A }, "agreement_status", t))
            if (
              s.user_id !== A ||
              (s.account_id ?? s.workspace_id) !== N ||
              (null != s.workspace_id && s.workspace_id !== N)
            )
              throw Error("Merchant access identity changed")
            return (
              t.aborted ||
                "agreement_required" !== s.access ||
                R({ accountId: N, userId: A }, "agreement_version", U(s) ? null : "agreement_version"),
              s
            )
          }),
          (w[5] = N),
          (w[6] = A),
          (w[7] = o))
        : (o = w[7]),
        w[8] !== l || w[9] !== F || w[10] !== o
          ? ((c = {
              queryKey: l,
              enabled: F,
              queryFn: o,
              staleTime: 0,
              gcTime: 0,
              retry: !1,
              refetchOnWindowFocus: "always",
            }),
            (w[8] = l),
            (w[9] = F),
            (w[10] = o),
            (w[11] = c))
          : (c = w[11]))
      let { data: D, isPending: E, isError: L, refetch: q } = (0, r.I)(c)
      w[12] !== N || w[13] !== D
        ? ((f = D?.access === "agreement_required" && (D.account_id ?? D.workspace_id) === N && U(D)),
          (w[12] = N),
          (w[13] = D),
          (w[14] = f))
        : (f = w[14])
      let z = f
      w[15] !== N || w[16] !== z || w[17] !== q || w[18] !== A
        ? ((g = {
            mutationFn: async () => {
              if (null == N || null == A || !z || I.current) return
              let e = new AbortController()
              return (
                (I.current = e),
                h.Request.safePost("/shopping/merchant-agreement/domain/accept", {
                  expectedIdentity: { accountId: N, userId: A },
                  signal: e.signal,
                  retry: "never",
                  expectedErrorStatuses: [403, 409, 422, 503],
                  requestBody: {
                    agreement_version: "2026-06-15",
                    consent_version: "2026-10-14-commerce-policies",
                    accepted_terms: !0,
                  },
                })
                  .catch(P({ accountId: N, userId: A }, "agreement_accept", e.signal))
                  .then(async (t) => {
                    if (
                      (e.signal.throwIfAborted(),
                      (t.account_id ?? t.workspace_id) !== N ||
                        (null != t.workspace_id && t.workspace_id !== N) ||
                        t.user_id !== A)
                    )
                      throw Error("Merchant acceptance identity changed")
                    await q()
                  })
                  .finally(() => {
                    I.current === e && (I.current = null)
                  })
              )
            },
            retry: !1,
            gcTime: 0,
          }),
          (w[15] = N),
          (w[16] = z),
          (w[17] = q),
          (w[18] = A),
          (w[19] = g))
        : (g = w[19])
      let { mutate: B, isPending: O, isError: G } = (0, i.n)(g)
      if (E) {
        let e
        return (
          w[20] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(M.y, {})), (w[20] = e)) : (e = w[20]),
          e
        )
      }
      if (!L && D?.access === "allowed") {
        let e
        return (
          w[21] !== k ? ((e = (0, a.jsx)(a.Fragment, { children: k })), (w[21] = k), (w[22] = e)) : (e = w[22]),
          e
        )
      }
      return (
        w[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)("h1", {
              className: "text-2xl font-semibold",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.agreement.title",
                defaultMessage: "Set up merchant access",
              }),
            })),
            (w[23] = p))
          : (p = w[23]),
        w[24] !== L || w[25] !== G
          ? ((y =
              (L || G) &&
              (0, a.jsx)("p", {
                role: "alert",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.agreement.error",
                  defaultMessage: "We couldn\u2019t complete that request. Please try again.",
                }),
              })),
            (w[24] = L),
            (w[25] = G),
            (w[26] = y))
          : (y = w[26]),
        w[27] !== D?.access || w[28] !== L
          ? ((_ =
              !L &&
              D?.access === "denied" &&
              (0, a.jsx)("p", {
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.agreement.accountDenied",
                  defaultMessage: "Merchant settings aren\u2019t available for this account",
                }),
              })),
            (w[27] = D?.access),
            (w[28] = L),
            (w[29] = _))
          : (_ = w[29]),
        w[30] !== z || w[31] !== D?.access || w[32] !== L
          ? ((b =
              !L &&
              D?.access === "agreement_required" &&
              !z &&
              (0, a.jsx)("p", {
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.agreement.unavailable",
                  defaultMessage:
                    "Agreement acceptance isn\u2019t available right now. Please refresh or contact support.",
                }),
              })),
            (w[30] = z),
            (w[31] = D?.access),
            (w[32] = L),
            (w[33] = b))
          : (b = w[33]),
        w[34] !== z || w[35] !== L || w[36] !== B || w[37] !== T || w[38] !== O
          ? ((j =
              !L &&
              z &&
              (0, a.jsx)(C.MerchantAgreementForm, {
                submitting: O,
                onSubmit: (e) => {
                  ;(e.preventDefault(), O || I.current || B())
                },
                onBack: () => void T("/"),
              })),
            (w[34] = z),
            (w[35] = L),
            (w[36] = B),
            (w[37] = T),
            (w[38] = O),
            (w[39] = j))
          : (j = w[39]),
        w[40] !== z || w[41] !== L || w[42] !== q
          ? ((S =
              (L || !z) &&
              (0, a.jsx)(x.$, {
                className: "self-start",
                color: "secondary",
                onClick: () => void q(),
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.agreement.refresh",
                  defaultMessage: "Refresh status",
                }),
              })),
            (w[40] = z),
            (w[41] = L),
            (w[42] = q),
            (w[43] = S))
          : (S = w[43]),
        w[44] !== y || w[45] !== _ || w[46] !== b || w[47] !== j || w[48] !== S
          ? ((v = (0, a.jsx)("main", {
              className: "h-full overflow-y-auto bg-surface px-6 py-8 text-default",
              children: (0, a.jsxs)("div", {
                className: "mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center gap-8",
                children: [p, y, _, b, j, S],
              }),
            })),
            (w[44] = y),
            (w[45] = _),
            (w[46] = b),
            (w[47] = j),
            (w[48] = S),
            (w[49] = v))
          : (v = w[49]),
        v
      )
    }
    function U(e) {
      return "2026-06-15" === e.agreement_version && "2026-10-14-commerce-policies" === e.consent_version
    }
    var F = s("on57")
    function D(e) {
      let t,
        s,
        l,
        r,
        i = (0, n.c)(8)
      return (
        i[0] !== e ? (({ className: t, ...s } = e), (i[0] = e), (i[1] = t), (i[2] = s)) : ((t = i[1]), (s = i[2])),
        i[3] !== t
          ? ((l = (0, F.A)("bg-black! text-white! disabled:opacity-100! aria-disabled:opacity-100!", t)),
            (i[3] = t),
            (i[4] = l))
          : (l = i[4]),
        i[5] !== s || i[6] !== l
          ? ((r = (0, a.jsx)(x.$, { ...s, className: l, color: "primary" })), (i[5] = s), (i[6] = l), (i[7] = r))
          : (r = i[7]),
        r
      )
    }
    var E = s("kjzf"),
      L = s("BSnr"),
      q = s("H5Qk"),
      z = s("fUne"),
      B = s("mUDD"),
      O = s("GlQn")
    function G(e) {
      let t,
        s,
        l,
        i,
        o,
        d,
        c,
        m,
        g,
        y,
        _ = (0, n.c)(43),
        { feedId: b, uploadId: j, code: S, onAccessDenied: v } = e,
        w = void 0 === S ? "invalid_value" : S,
        { userId: A, accountId: M } = (0, f.As)()
      ;(_[0] !== M || _[1] !== w || _[2] !== b || _[3] !== j || _[4] !== A
        ? ((t = ["merchant-issue-reasons", A, M, b, j, w]),
          (_[0] = M),
          (_[1] = w),
          (_[2] = b),
          (_[3] = j),
          (_[4] = A),
          (_[5] = t))
        : (t = _[5]),
        _[6] !== w || _[7] !== b || _[8] !== v || _[9] !== j
          ? ((s = async (e) => {
              let { signal: t } = e
              try {
                return await h.Request.safeGet("/shopping/feeds/{feed_id}/uploads/{upload_id}/diagnostics", {
                  parameters: { path: { feed_id: b, upload_id: j }, query: { code: w } },
                  signal: t,
                  expectedErrorStatuses: [400, 401, 403, 404, 409, 410, 429, 503],
                })
              } catch (e) {
                throw (N.FetchError.hasStatus(e, 401, 403) && v?.(), e)
              }
            }),
            (_[6] = w),
            (_[7] = b),
            (_[8] = v),
            (_[9] = j),
            (_[10] = s))
          : (s = _[10]),
        _[11] !== t || _[12] !== s
          ? ((l = { queryKey: t, queryFn: s, staleTime: 0, gcTime: 0, retry: !1 }),
            (_[11] = t),
            (_[12] = s),
            (_[13] = l))
          : (l = _[13]))
      let { data: C, isFetching: k, isError: R, error: T, refetch: P } = (0, r.I)(l)
      if (k) {
        let e
        return (
          _[14] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)("p", {
                role: "status",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.issueReasons.loading",
                  defaultMessage: "Loading specific error reasons\u2026",
                }),
              })),
              (_[14] = e))
            : (e = _[14]),
          e
        )
      }
      if (R) {
        let e,
          t,
          s,
          n,
          l,
          r,
          i = N.FetchError.hasStatus(T, 404, 409, 410)
        if (N.FetchError.hasStatus(T, 401, 403)) {
          let t
          ;(_[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(u.A, {
                id: "merchantSettings.issueReasons.accessDenied",
                defaultMessage:
                  "You no longer have access to these saved reasons. Check the selected account or ask an administrator for access",
              })),
              (_[15] = t))
            : (t = _[15]),
            (e = t))
        } else if (i) {
          let t
          ;(_[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(u.A, {
                id: "merchantSettings.issueReasons.evidenceUnavailable",
                defaultMessage:
                  "Saved reasons are unavailable for this upload. Share the Feed ID and Upload ID with OpenAI support so they can investigate",
              })),
              (_[16] = t))
            : (t = _[16]),
            (e = t))
        } else {
          let t
          ;(_[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(u.A, {
                id: "merchantSettings.issueReasons.error",
                defaultMessage: "Specific error reasons could not be loaded",
              })),
              (_[17] = t))
            : (t = _[17]),
            (e = t))
        }
        return (
          _[18] !== e
            ? ((t = (0, a.jsx)(p.l, { variant: "callout", type: "caution", role: "alert", content: e })),
              (_[18] = e),
              (_[19] = t))
            : (t = _[19]),
          _[20] !== P ? ((s = () => void P()), (_[20] = P), (_[21] = s)) : (s = _[21]),
          _[22] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(u.A, { id: "merchantSettings.issueReasons.retry", defaultMessage: "Retry" })),
              (_[22] = n))
            : (n = _[22]),
          _[23] !== s
            ? ((l = (0, a.jsx)(x.$, { color: "ghost", size: "compact", onClick: s, children: n })),
              (_[23] = s),
              (_[24] = l))
            : (l = _[24]),
          _[25] !== t || _[26] !== l
            ? ((r = (0, a.jsxs)("div", { className: "flex flex-col gap-3", children: [t, l] })),
              (_[25] = t),
              (_[26] = l),
              (_[27] = r))
            : (r = _[27]),
          r
        )
      }
      if (null == C) return null
      _[28] !== C.examples ? ((i = C.examples ?? []), (_[28] = C.examples), (_[29] = i)) : (i = _[29])
      let I = i
      return (
        _[30] !== w
          ? ((o = (0, a.jsx)("h3", {
              className: "font-medium",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.issueReasons.examplesByCode",
                defaultMessage:
                  "{code, select, missing_required_column {Missing column examples} other {Rejected value examples}}",
                values: { code: w },
              }),
            })),
            (_[30] = w),
            (_[31] = o))
          : (o = _[31]),
        _[32] !== I
          ? ((d =
              0 === I.length
                ? (0, a.jsx)("p", {
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.issueReasons.unavailable",
                      defaultMessage: "Specific reasons were not saved or are no longer available for this upload",
                    }),
                  })
                : (0, a.jsxs)(a.Fragment, {
                    children: [
                      I.map(H),
                      (0, a.jsx)("p", {
                        children: (0, a.jsx)(u.A, {
                          id: "merchantSettings.issueReasons.sampleLimit",
                          defaultMessage:
                            "Reasons come from up to 5 saved examples per field and may not cover every rejected row",
                        }),
                      }),
                    ],
                  })),
            (_[32] = I),
            (_[33] = d))
          : (d = _[33]),
        _[34] !== P ? ((c = () => void P()), (_[34] = P), (_[35] = c)) : (c = _[35]),
        _[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)(u.A, { id: "merchantSettings.issueReasons.refresh", defaultMessage: "Refresh examples" })),
            (_[36] = m))
          : (m = _[36]),
        _[37] !== c
          ? ((g = (0, a.jsx)(x.$, { color: "ghost", size: "compact", onClick: c, children: m })),
            (_[37] = c),
            (_[38] = g))
          : (g = _[38]),
        _[39] !== g || _[40] !== o || _[41] !== d
          ? ((y = (0, a.jsxs)("div", { className: "flex flex-col gap-3 text-sm select-text", children: [o, d, g] })),
            (_[39] = g),
            (_[40] = o),
            (_[41] = d),
            (_[42] = y))
          : (y = _[42]),
        y
      )
    }
    function H(e, t) {
      return (0, a.jsxs)(
        "div",
        {
          className: "flex flex-col gap-3",
          children: [
            (0, a.jsx)("p", {
              className: "text-xs",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.issueReasons.position",
                defaultMessage: "{file} \xb7 Record {row, number}",
                values: { file: e.source_file, row: e.row_number },
              }),
            }),
            null != e.product_id &&
              (0, a.jsx)("p", {
                className: "text-sm break-all select-text",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.issueReasons.productId",
                  defaultMessage: "Product ID: {id}",
                  values: { id: e.product_id },
                }),
              }),
            (0, a.jsx)("div", {
              className: "text-sm break-all whitespace-pre-wrap select-text",
              children: (0, a.jsx)(K, { example: e }),
            }),
            e.value_truncated &&
              (0, a.jsx)("p", {
                className: "text-xs",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.issueReasons.truncatedValue",
                  defaultMessage: "This long value has been shortened",
                }),
              }),
            (0, a.jsx)(O.s, { field: e.field, reason: e.reason }),
          ],
        },
        t,
      )
    }
    function K(e) {
      let t,
        s,
        l = (0, n.c)(6),
        { example: r } = e
      if (r.value_redacted) {
        let e
        return (
          l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, {
                id: "merchantSettings.issueReasons.redactedValue",
                defaultMessage: "Value hidden because the URL contains credentials",
              })),
              (l[0] = e))
            : (e = l[0]),
          e
        )
      }
      if (null == r.failed_value) {
        let e
        return (
          l[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, {
                id: "merchantSettings.issueReasons.valueUnavailable",
                defaultMessage: "Value not available",
              })),
              (l[1] = e))
            : (e = l[1]),
          e
        )
      }
      return (
        l[2] !== r.failed_value
          ? ((t = JSON.stringify(r.failed_value)), (l[2] = r.failed_value), (l[3] = t))
          : (t = l[3]),
        l[4] !== t
          ? ((s = (0, a.jsx)(u.A, {
              id: "merchantSettings.issueReasons.rejectedValue",
              defaultMessage: "Rejected value: {value}",
              values: { value: t },
            })),
            (l[4] = t),
            (l[5] = s))
          : (s = l[5]),
        s
      )
    }
    function V(e) {
      let t,
        s = (0, n.c)(2),
        { code: l } = e,
        r = l ?? "unclassified"
      return (
        s[0] !== r
          ? ((t = (0, a.jsx)(u.A, {
              id: "merchantSettings.issueDetails.issueTitle",
              defaultMessage:
                "{code, select, missing_required_column {Missing required column} invalid_value {Invalid value} invalid_gzip {Invalid gzip file} unsupported_file_type {Unsupported file type} invalid_sftp_directory_layout {SFTP directory layout} other {Unclassified issue}}",
              values: { code: r },
            })),
            (s[0] = r),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    function $(e) {
      let t,
        s,
        l,
        r,
        i,
        o,
        d,
        c,
        m,
        f,
        h,
        g,
        x,
        _,
        b,
        j,
        S,
        v,
        w,
        N,
        A,
        M,
        C,
        k,
        R,
        T,
        P,
        I,
        U,
        F,
        D,
        E,
        L,
        O,
        H,
        K = (0, n.c)(74),
        { feedId: V, upload: $, onClose: X, onRestoreFocus: ee, onAccessDenied: et } = e
      ;(K[0] !== X
        ? ((t = (e) => {
            e || X()
          }),
          (K[0] = X),
          (K[1] = t))
        : (t = K[1]),
        K[2] !== ee
          ? ((s = {
              onCloseAutoFocus: (e) => {
                ;(e.preventDefault(), ee())
              },
            }),
            (K[2] = ee),
            (K[3] = s))
          : (s = K[3]),
        K[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(z.L3, {
              children: (0, a.jsx)(u.A, { id: "merchantSettings.issueDetails.title", defaultMessage: "Error details" }),
            })),
            (K[4] = l))
          : (l = K[4]),
        K[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)(B.c7, {
              titleSize: "base",
              title: l,
              subtitle: (0, a.jsx)(z.rr, {
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.issueDetails.description",
                  defaultMessage:
                    "Review what was recorded for this upload and the next steps supported by that evidence",
                }),
              }),
            })),
            (K[5] = r))
          : (r = K[5]))
      let es = "failed" === $.status ? "error" : "caution"
      return (
        K[6] !== $.status ? ((i = (0, a.jsx)(J, { status: $.status })), (K[6] = $.status), (K[7] = i)) : (i = K[7]),
        K[8] !== $.status
          ? ((o = (0, a.jsx)(u.A, {
              id: "merchantSettings.issueDetails.statusSummary",
              defaultMessage:
                "{status, select, failed {This upload did not complete successfully. Review the recorded issues below to identify the next step} completed_with_errors {Processing finished with errors. Use the recorded counts and saved examples to identify affected products} other {Use the recorded issues and examples below to identify the next step}}",
              values: { status: $.status },
            })),
            (K[8] = $.status),
            (K[9] = o))
          : (o = K[9]),
        K[10] !== es || K[11] !== i || K[12] !== o
          ? ((d = (0, a.jsx)(p.l, { variant: "callout", type: es, title: i, content: o })),
            (K[10] = es),
            (K[11] = i),
            (K[12] = o),
            (K[13] = d))
          : (d = K[13]),
        K[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)("dt", {
              className: "text-secondary",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.issueDetails.accepted",
                defaultMessage: "Accepted rows",
              }),
            })),
            (K[14] = c))
          : (c = K[14]),
        K[15] !== $.rows_accepted
          ? ((m = (0, a.jsx)("dd", { children: (0, a.jsx)(Q, { value: $.rows_accepted }) })),
            (K[15] = $.rows_accepted),
            (K[16] = m))
          : (m = K[16]),
        K[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)("dt", {
              className: "text-secondary",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.issueDetails.rejectedCount",
                defaultMessage: "Rejected rows",
              }),
            })),
            (K[17] = f))
          : (f = K[17]),
        K[18] !== $.rows_rejected
          ? ((h = (0, a.jsx)("dd", { children: (0, a.jsx)(Q, { value: $.rows_rejected }) })),
            (K[18] = $.rows_rejected),
            (K[19] = h))
          : (h = K[19]),
        K[20] !== m || K[21] !== h
          ? ((g = (0, a.jsxs)("dl", { className: "grid grid-cols-2 gap-3 text-sm", children: [c, m, f, h] })),
            (K[20] = m),
            (K[21] = h),
            (K[22] = g))
          : (g = K[22]),
        K[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)("h3", {
              className: "text-sm font-medium",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.issueDetails.fields",
                defaultMessage: "Recorded issues",
              }),
            })),
            (K[23] = x))
          : (x = K[23]),
        K[24] !== $.diagnostics
          ? ((_ = (0, a.jsxs)("section", {
              className: "flex flex-col gap-3",
              children: [
                x,
                $.diagnostics?.length
                  ? (0, a.jsx)("dl", { className: "text-sm", children: $.diagnostics.map(W) })
                  : (0, a.jsx)("p", {
                      className: "text-sm text-secondary",
                      children: (0, a.jsx)(u.A, {
                        id: "merchantSettings.issueDetails.noDiagnostics",
                        defaultMessage: "No structured issue details were recorded for this run",
                      }),
                    }),
              ],
            })),
            (b =
              null != $.diagnostics &&
              $.diagnostics.length > 1 &&
              (0, a.jsx)("p", {
                className: "text-xs text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.issueDetails.overlappingCounts",
                  defaultMessage: "A row can have more than one issue, so these counts may overlap",
                }),
              })),
            (K[24] = $.diagnostics),
            (K[25] = _),
            (K[26] = b))
          : ((_ = K[25]), (b = K[26])),
        K[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((j = (0, a.jsx)("h3", {
              className: "text-sm font-medium",
              children: (0, a.jsx)(u.A, { id: "merchantSettings.issueDetails.fix", defaultMessage: "Next steps" }),
            })),
            (K[27] = j))
          : (j = K[27]),
        K[28] !== $.diagnostics
          ? ((S = new Set($.diagnostics?.length ? $.diagnostics.map(Z) : ["unclassified"])),
            (K[28] = $.diagnostics),
            (K[29] = S))
          : (S = K[29]),
        K[30] !== S ? ((v = [...S].map(Y)), (K[30] = S), (K[31] = v)) : (v = K[31]),
        K[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, a.jsx)(y.G, {
              href: "https://developers.openai.com/commerce/specs/file-upload/products",
              initiator: "open_in_browser_bridge",
              underline: "always",
              openTarget: "external-browser",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.feedFormats.specifications",
                defaultMessage: "Feed specifications",
              }),
            })),
            (K[32] = w))
          : (w = K[32]),
        K[33] !== v
          ? ((N = (0, a.jsxs)("section", {
              className: "flex flex-col gap-3 border-t border-subtle pt-6",
              children: [j, v, w],
            })),
            (K[33] = v),
            (K[34] = N))
          : (N = K[34]),
        K[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = ["missing_required_column", "invalid_value"]), (K[35] = A))
          : (A = K[35]),
        K[36] !== V || K[37] !== et || K[38] !== $.diagnostics || K[39] !== $.upload_id
          ? ((M = A.map((e) =>
              $.diagnostics?.some((t) => t.code === e)
                ? (0, a.jsx)(G, { feedId: V, uploadId: $.upload_id, code: e, onAccessDenied: et }, e)
                : null,
            )),
            (K[36] = V),
            (K[37] = et),
            (K[38] = $.diagnostics),
            (K[39] = $.upload_id),
            (K[40] = M))
          : (M = K[40]),
        K[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, a.jsx)("h3", {
              className: "text-sm font-medium",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.issueDetails.upload",
                defaultMessage: "Upload details",
              }),
            })),
            (K[41] = C))
          : (C = K[41]),
        K[42] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, a.jsx)("dt", {
              className: "text-secondary",
              children: (0, a.jsx)(u.A, { id: "merchantSettings.issueDetails.feed", defaultMessage: "Feed ID" }),
            })),
            (K[42] = k))
          : (k = K[42]),
        K[43] !== V
          ? ((R = (0, a.jsx)("dd", { className: "break-all select-text", children: V })), (K[43] = V), (K[44] = R))
          : (R = K[44]),
        K[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (0, a.jsx)("dt", {
              className: "text-secondary",
              children: (0, a.jsx)(u.A, { id: "merchantSettings.issueDetails.run", defaultMessage: "Upload ID" }),
            })),
            (K[45] = T))
          : (T = K[45]),
        K[46] !== $.upload_id
          ? ((P = (0, a.jsx)("dd", { className: "break-all select-text", children: $.upload_id })),
            (K[46] = $.upload_id),
            (K[47] = P))
          : (P = K[47]),
        K[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, a.jsx)("dt", {
              className: "text-secondary",
              children: (0, a.jsx)(u.A, { id: "merchantSettings.issueList.source", defaultMessage: "Source" }),
            })),
            (K[48] = I))
          : (I = K[48]),
        K[49] !== $.source
          ? ((U = (0, a.jsx)("dd", {
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.issueList.sourceName",
                defaultMessage:
                  "{source, select, file_upload {File upload} hosted_url {Hosted URL} sftp {SFTP} other {Unknown source}}",
                values: { source: $.source },
              }),
            })),
            (K[49] = $.source),
            (K[50] = U))
          : (U = K[50]),
        K[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((F = (0, a.jsx)("dt", {
              className: "text-secondary",
              children: (0, a.jsx)(u.A, { id: "merchantSettings.issueDetails.uploaded", defaultMessage: "Uploaded" }),
            })),
            (K[51] = F))
          : (F = K[51]),
        K[52] !== $.uploaded_at
          ? ((D = (0, a.jsx)("dd", {
              children: (0, a.jsx)(q.XU, { value: $.uploaded_at, dateStyle: "medium", timeStyle: "short" }),
            })),
            (K[52] = $.uploaded_at),
            (K[53] = D))
          : (D = K[53]),
        K[54] !== $.completed_at
          ? ((E =
              null != $.completed_at &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("dt", {
                    className: "text-secondary",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.issueDetails.completed",
                      defaultMessage: "Processing ended",
                    }),
                  }),
                  (0, a.jsx)("dd", {
                    children: (0, a.jsx)(q.XU, { value: $.completed_at, dateStyle: "medium", timeStyle: "short" }),
                  }),
                ],
              })),
            (K[54] = $.completed_at),
            (K[55] = E))
          : (E = K[55]),
        K[56] !== R || K[57] !== P || K[58] !== U || K[59] !== D || K[60] !== E
          ? ((L = (0, a.jsxs)("section", {
              className: "flex flex-col gap-3 border-t border-subtle pt-6",
              children: [
                C,
                (0, a.jsxs)("dl", {
                  className: "grid grid-cols-2 gap-3 text-sm",
                  children: [k, R, T, P, I, U, F, D, E],
                }),
              ],
            })),
            (K[56] = R),
            (K[57] = P),
            (K[58] = U),
            (K[59] = D),
            (K[60] = E),
            (K[61] = L))
          : (L = K[61]),
        K[62] !== g || K[63] !== _ || K[64] !== b || K[65] !== N || K[66] !== M || K[67] !== L || K[68] !== d
          ? ((O = (0, a.jsx)(B.R4, {
              size: "viewport",
              children: (0, a.jsxs)("div", { className: "flex flex-col gap-6", children: [r, d, g, _, b, N, M, L] }),
            })),
            (K[62] = g),
            (K[63] = _),
            (K[64] = b),
            (K[65] = N),
            (K[66] = M),
            (K[67] = L),
            (K[68] = d),
            (K[69] = O))
          : (O = K[69]),
        K[70] !== t || K[71] !== s || K[72] !== O
          ? ((H = (0, a.jsx)(z.lG, {
              open: !0,
              onOpenChange: t,
              contentProps: s,
              variant: "chatgpt",
              size: "feature",
              contentPosition: "anchored",
              contentClassName: "inset-y-4 right-4 flex flex-col",
              children: O,
            })),
            (K[70] = t),
            (K[71] = s),
            (K[72] = O),
            (K[73] = H))
          : (H = K[73]),
        H
      )
    }
    function Y(e) {
      return (0, a.jsx)(
        "p",
        {
          className: "text-sm text-secondary",
          children: (0, a.jsx)(u.A, {
            id: "merchantSettings.issueDetails.fixDescription",
            defaultMessage:
              "{code, select, missing_required_column {Check the recorded field names and add the missing required columns before uploading again. If the columns are already present, share the Feed ID and Upload ID with OpenAI support} invalid_value {Review the saved reason for each rejected value before changing the feed. If the reason is unavailable or the value already meets the requirements, share the Feed ID and Upload ID with OpenAI support} invalid_gzip {Recreate the gzip file and verify that it decompresses, then upload it again} unsupported_file_type {Convert the feed to a supported file format, then upload it again} invalid_sftp_directory_layout {Upload the feed files directly to the SFTP root instead of a subfolder} other {These diagnostics do not identify a specific cause, so a source-file change cannot be recommended yet. Share the Feed ID and Upload ID below with OpenAI support so they can investigate}}",
            values: { code: e },
          }),
        },
        e,
      )
    }
    function Z(e) {
      return e.code
    }
    function W(e, t) {
      return (0, a.jsxs)(
        "div",
        {
          className: "flex items-start justify-between gap-4 border-b border-subtle py-3",
          children: [
            (0, a.jsxs)("dt", {
              className: "break-all select-text",
              children: [
                (0, a.jsx)(V, { code: e.code }),
                e.field
                  ? (0, a.jsx)("p", { className: "text-xs text-secondary", children: e.field })
                  : (0, a.jsx)("p", {
                      className: "text-xs text-secondary",
                      children: (0, a.jsx)(u.A, {
                        id: "merchantSettings.issueDetails.noField",
                        defaultMessage: "No field recorded",
                      }),
                    }),
              ],
            }),
            (0, a.jsx)("dd", {
              className: "shrink-0 text-secondary",
              children:
                null == e.rows_affected
                  ? (0, a.jsx)(Q, { value: e.rows_affected })
                  : (0, a.jsx)(u.A, {
                      id: "merchantSettings.issueDetails.affectedRows",
                      defaultMessage: "{count, plural, one {# row} other {# rows}}",
                      values: { count: e.rows_affected },
                    }),
            }),
          ],
        },
        t,
      )
    }
    function J(e) {
      let t,
        s = (0, n.c)(2),
        { status: l } = e
      return (
        s[0] !== l
          ? ((t = (0, a.jsx)(u.A, {
              id: "merchantSettings.issueDetails.status",
              defaultMessage:
                "{status, select, failed {Upload failed} completed_with_errors {Completed with errors} other {Status unavailable}}",
              values: { status: l },
            })),
            (s[0] = l),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    function Q(e) {
      let t,
        s = (0, n.c)(2),
        { value: l } = e
      return (
        s[0] !== l
          ? ((t =
              null == l
                ? (0, a.jsx)(u.A, {
                    id: "merchantSettings.issueDetails.countNotRecorded",
                    defaultMessage: "Not recorded",
                  })
                : (0, a.jsx)(q.Gr, { value: l })),
            (s[0] = l),
            (s[1] = t))
          : (t = s[1]),
        t
      )
    }
    function X(e) {
      let t,
        s,
        l,
        r,
        i,
        o,
        d,
        m,
        f,
        h,
        g,
        p = (0, n.c)(31),
        { page: y, total: _, onPageChange: b } = e,
        j = (0, c.A)(),
        S = Math.ceil(_ / 10)
      if (S <= 1) return null
      p[0] !== j
        ? ((t = j.formatMessage({
            id: "merchantSettings.activity.pagination.label",
            defaultMessage: "Feed activity pagination",
          })),
          (p[0] = j),
          (p[1] = t))
        : (t = p[1])
      let v = 10 * y + 1,
        w = Math.min((y + 1) * 10, _)
      p[2] !== v || p[3] !== w || p[4] !== _
        ? ((s = (0, a.jsx)("span", {
            "aria-live": "polite",
            children: (0, a.jsx)(u.A, {
              id: "merchantSettings.activity.pagination.range",
              defaultMessage: "Showing {start, number}\u2013{end, number} of {total, number}",
              values: { start: v, end: w, total: _ },
            }),
          })),
          (p[2] = v),
          (p[3] = w),
          (p[4] = _),
          (p[5] = s))
        : (s = p[5])
      let N = 0 === y
      ;(p[6] !== b || p[7] !== y ? ((l = () => b(y - 1)), (p[6] = b), (p[7] = y), (p[8] = l)) : (l = p[8]),
        p[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)(u.A, { id: "merchantSettings.activity.pagination.previous", defaultMessage: "Previous" })),
            (p[9] = r))
          : (r = p[9]),
        p[10] !== N || p[11] !== l
          ? ((i = (0, a.jsx)(x.$, {
              type: "button",
              color: "outlineCard",
              size: "actionSm",
              disabled: N,
              onClick: l,
              children: r,
            })),
            (p[10] = N),
            (p[11] = l),
            (p[12] = i))
          : (i = p[12]))
      let A = y + 1
      p[13] !== S || p[14] !== A
        ? ((o = (0, a.jsx)(u.A, {
            id: "merchantSettings.activity.pagination.page",
            defaultMessage: "Page {page, number} of {count, number}",
            values: { page: A, count: S },
          })),
          (p[13] = S),
          (p[14] = A),
          (p[15] = o))
        : (o = p[15])
      let M = y + 1 >= S
      return (
        p[16] !== b || p[17] !== y ? ((d = () => b(y + 1)), (p[16] = b), (p[17] = y), (p[18] = d)) : (d = p[18]),
        p[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)(u.A, { id: "merchantSettings.activity.pagination.next", defaultMessage: "Next" })),
            (p[19] = m))
          : (m = p[19]),
        p[20] !== M || p[21] !== d
          ? ((f = (0, a.jsx)(x.$, {
              type: "button",
              color: "outlineCard",
              size: "actionSm",
              disabled: M,
              onClick: d,
              children: m,
            })),
            (p[20] = M),
            (p[21] = d),
            (p[22] = f))
          : (f = p[22]),
        p[23] !== o || p[24] !== f || p[25] !== i
          ? ((h = (0, a.jsxs)("div", { className: "flex items-center gap-3", children: [i, o, f] })),
            (p[23] = o),
            (p[24] = f),
            (p[25] = i),
            (p[26] = h))
          : (h = p[26]),
        p[27] !== t || p[28] !== h || p[29] !== s
          ? ((g = (0, a.jsxs)("nav", {
              className: "flex flex-wrap items-center justify-between gap-3 text-xs",
              "aria-label": t,
              children: [s, h],
            })),
            (p[27] = t),
            (p[28] = h),
            (p[29] = s),
            (p[30] = g))
          : (g = p[30]),
        g
      )
    }
    var ee = s("MrQ5")
    function et(e) {
      let t,
        s,
        l,
        r,
        i,
        o,
        d,
        c,
        u,
        m,
        f = (0, n.c)(32),
        { label: h, value: g, options: p, onChange: y, disabled: b, showLabel: j, size: S } = e,
        v = void 0 !== j && j,
        w = void 0 === S ? "compact" : S,
        N = "field" === w ? "gap-1.5" : "gap-1"
      ;(f[0] !== N ? ((t = (0, F.A)("flex min-w-0 flex-col", N)), (f[0] = N), (f[1] = t)) : (t = f[1]),
        f[2] !== h || f[3] !== v || f[4] !== w
          ? ((s =
              v &&
              (0, a.jsx)("span", {
                className: (0, F.A)("font-medium", "field" === w ? "text-sm text-secondary" : "text-xs"),
                children: h,
              })),
            (f[2] = h),
            (f[3] = v),
            (f[4] = w),
            (f[5] = s))
          : (s = f[5]))
      let A = "field" === w ? "inputControl" : "settingsSelect"
      ;(f[6] !== p || f[7] !== g
        ? ((l = p.find((e) => e.value === g)?.label), (f[6] = p), (f[7] = g), (f[8] = l))
        : (l = f[8]),
        f[9] !== l
          ? ((r = (0, a.jsx)("span", { className: "truncate", children: l })), (f[9] = l), (f[10] = r))
          : (r = f[10]),
        f[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(_.Aq_, { className: "text-tertiary" })), (f[11] = i))
          : (i = f[11]),
        f[12] !== b || f[13] !== h || f[14] !== A || f[15] !== r
          ? ((o = (0, a.jsxs)(x.$, {
              className: "w-full min-w-0 justify-between",
              "aria-label": h,
              color: "outlineCard",
              size: A,
              radius: "small",
              disabled: b,
              children: [r, i],
            })),
            (f[12] = b),
            (f[13] = h),
            (f[14] = A),
            (f[15] = r),
            (f[16] = o))
          : (o = f[16]))
      let M = String(g)
      if (f[17] !== y || f[18] !== p) {
        let e
        ;(f[20] !== y
          ? ((e = (e) =>
              (0, a.jsx)(
                ee.ms.RadioItem,
                { value: String(e.value), onSelect: () => y(e.value), children: e.label },
                String(e.value),
              )),
            (f[20] = y),
            (f[21] = e))
          : (e = f[21]),
          (d = p.map(e)),
          (f[17] = y),
          (f[18] = p),
          (f[19] = d))
      } else d = f[19]
      return (
        f[22] !== M || f[23] !== d
          ? ((c = (0, a.jsx)(ee.ms.RadioGroup, { value: M, children: d })), (f[22] = M), (f[23] = d), (f[24] = c))
          : (c = f[24]),
        f[25] !== o || f[26] !== c
          ? ((u = (0, a.jsx)(ee.Ab, { contentWidth: "menuWide", triggerButton: o, children: c })),
            (f[25] = o),
            (f[26] = c),
            (f[27] = u))
          : (u = f[27]),
        f[28] !== u || f[29] !== t || f[30] !== s
          ? ((m = (0, a.jsxs)("div", { className: t, children: [s, u] })),
            (f[28] = u),
            (f[29] = t),
            (f[30] = s),
            (f[31] = m))
          : (m = f[31]),
        m
      )
    }
    function es(e) {
      let t,
        s,
        i,
        o,
        m,
        g,
        y,
        b,
        j,
        S,
        v,
        w,
        A,
        M,
        C,
        k,
        R,
        T,
        P,
        I,
        U,
        F,
        q = (0, n.c)(127),
        { feedId: z } = e,
        B = (0, c.A)(),
        O = (0, l.jE)(),
        G = (0, d.useRef)(null),
        [H, K] = (0, d.useState)(0),
        { userId: Y, accountId: Z } = (0, f.As)()
      q[0] !== Z || q[1] !== z || q[2] !== Y
        ? ((t = JSON.stringify([Y, Z, z])), (q[0] = Z), (q[1] = z), (q[2] = Y), (q[3] = t))
        : (t = q[3])
      let W = t,
        [Q, ee] = (0, d.useState)(null),
        [es, er] = (0, d.useState)(null),
        [ei, eo] = (0, d.useState)(7),
        [ed, ec] = (0, d.useState)("all"),
        [eu, em] = (0, d.useState)("newest")
      q[4] !== Z || q[5] !== W || q[6] !== z || q[7] !== O || q[8] !== Y
        ? ((s = function () {
            ;(ee(W),
              er(null),
              O.removeQueries({ queryKey: ["merchant-issues", Y, Z, z] }),
              O.removeQueries({ queryKey: ["merchant-issue-reasons", Y, Z, z] }))
          }),
          (q[4] = Z),
          (q[5] = W),
          (q[6] = z),
          (q[7] = O),
          (q[8] = Y),
          (q[9] = s))
        : (s = q[9])
      let ef = s
      ;(q[10] !== Z || q[11] !== ei || q[12] !== z || q[13] !== Y
        ? ((i = ["merchant-issues", Y, Z, z, ei]), (q[10] = Z), (q[11] = ei), (q[12] = z), (q[13] = Y), (q[14] = i))
        : (i = q[14]),
        q[15] !== W || q[16] !== ei || q[17] !== z || q[18] !== ef
          ? ((o =
              null == z
                ? E.hT
                : async (e) => {
                    let { signal: t } = e
                    try {
                      let e = await h.Request.safeGet("/shopping/feeds/{feed_id}/uploads", {
                        parameters: { path: { feed_id: z }, query: { lookback_days: ei ?? void 0, errors_only: !0 } },
                        signal: AbortSignal.any([t, AbortSignal.timeout(45e3)]),
                        expectedErrorStatuses: [400, 401, 403, 404, 429, 503],
                      })
                      return (t.throwIfAborted(), ee((e) => (e === W ? null : e)), e)
                    } catch (e) {
                      throw (N.FetchError.hasStatus(e, 401, 403) && ef(), e)
                    }
                  }),
            (q[15] = W),
            (q[16] = ei),
            (q[17] = z),
            (q[18] = ef),
            (q[19] = o))
          : (o = q[19]))
      let eh = null != z && Q !== W
      q[20] !== i || q[21] !== o || q[22] !== eh
        ? ((m = { queryKey: i, queryFn: o, enabled: eh, retry: !1, staleTime: 3e4 }),
          (q[20] = i),
          (q[21] = o),
          (q[22] = eh),
          (q[23] = m))
        : (m = q[23])
      let { data: eg, isPending: ep, isFetching: ex, isError: ey, error: e_, refetch: eb } = (0, r.I)(m)
      q[24] !== W || q[25] !== Q || q[26] !== e_
        ? ((g = Q === W || N.FetchError.hasStatus(e_, 401, 403)), (q[24] = W), (q[25] = Q), (q[26] = e_), (q[27] = g))
        : (g = q[27])
      let ej = g
      ;(ej && null != es && er(null),
        q[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, a.jsx)(u.A, { id: "merchantSettings.refreshIssues", defaultMessage: "Refresh" })), (q[28] = y))
          : (y = q[28]))
      let eS = y
      if (
        q[29] !== ej ||
        q[30] !== eg ||
        q[31] !== ei ||
        q[32] !== es ||
        q[33] !== z ||
        q[34] !== B ||
        q[35] !== ey ||
        q[36] !== ex ||
        q[37] !== ep ||
        q[38] !== ed ||
        q[39] !== eu ||
        q[40] !== H ||
        q[41] !== eb
      ) {
        let e,
          t,
          s,
          n,
          l,
          r,
          i,
          o,
          d,
          c,
          m,
          f,
          h,
          g,
          y,
          N,
          I,
          U,
          F,
          E,
          O,
          $,
          Y,
          Z = ej
            ? void 0
            : eg?.uploads
                .filter(
                  (e) =>
                    ("failed" === e.status || "completed_with_errors" === e.status) &&
                    ("all" === ed ||
                      ("unclassified" === ed ? !e.diagnostics?.length : e.diagnostics?.some((e) => e.code === ed))),
                )
                .sort((e, t) => (Date.parse(e.uploaded_at) - Date.parse(t.uploaded_at)) * ("oldest" === eu ? 1 : -1)),
          W = Math.min(H, Math.max(1, Math.ceil((Z?.length ?? 0) / 10)) - 1)
        null == Z || ey || H === W || K(W)
        let Q = Z?.slice(10 * W, (W + 1) * 10)
        ;((S = Q?.find((e) => e.upload_id === es)),
          (j = L.X),
          (b = L.X.Content),
          (P = "gap-4"),
          q[54] !== B
            ? ((e = B.formatMessage({ id: "merchantSettings.issueRange", defaultMessage: "Time range" })),
              (q[54] = B),
              (q[55] = e))
            : (e = q[55]),
          q[56] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (e) => {
                ;(eo(e), K(0), er(null))
              }),
              (s = [1, 3, 7, 30, 90]),
              (q[56] = t),
              (q[57] = s))
            : ((t = q[56]), (s = q[57])),
          q[58] === Symbol.for("react.memo_cache_sentinel") ? ((n = s.map(el)), (q[58] = n)) : (n = q[58]),
          q[59] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = [
                ...n,
                {
                  value: null,
                  label: (0, a.jsx)(u.A, {
                    id: "merchantSettings.recordedHistoryAllTime",
                    defaultMessage: "All time (recorded uploads)",
                  }),
                },
              ]),
              (q[59] = l))
            : (l = q[59]),
          q[60] !== ei || q[61] !== e
            ? ((r = (0, a.jsx)(et, { size: "field", showLabel: !0, label: e, value: ei, onChange: t, options: l })),
              (q[60] = ei),
              (q[61] = e),
              (q[62] = r))
            : (r = q[62]),
          q[63] !== B
            ? ((i = B.formatMessage({ id: "merchantSettings.issueType", defaultMessage: "Issue type" })),
              (q[63] = B),
              (q[64] = i))
            : (i = q[64]),
          q[65] === Symbol.for("react.memo_cache_sentinel")
            ? ((o = (e) => {
                ;(ec(e), K(0), er(null))
              }),
              (q[65] = o))
            : (o = q[65]),
          q[66] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = {
                value: "all",
                label: (0, a.jsx)(u.A, { id: "merchantSettings.allIssues", defaultMessage: "All issue types" }),
              }),
              (q[66] = d))
            : (d = q[66]),
          q[67] === Symbol.for("react.memo_cache_sentinel")
            ? ((c = {
                value: "missing_required_column",
                label: (0, a.jsx)(u.A, {
                  id: "merchantSettings.missingColumn",
                  defaultMessage: "Missing required column",
                }),
              }),
              (q[67] = c))
            : (c = q[67]),
          q[68] === Symbol.for("react.memo_cache_sentinel")
            ? ((m = {
                value: "invalid_value",
                label: (0, a.jsx)(u.A, { id: "merchantSettings.invalidValue", defaultMessage: "Invalid value" }),
              }),
              (q[68] = m))
            : (m = q[68]),
          q[69] === Symbol.for("react.memo_cache_sentinel")
            ? ((f = {
                value: "invalid_gzip",
                label: (0, a.jsx)(u.A, { id: "merchantSettings.invalidGzip", defaultMessage: "Invalid gzip file" }),
              }),
              (q[69] = f))
            : (f = q[69]),
          q[70] === Symbol.for("react.memo_cache_sentinel")
            ? ((h = {
                value: "unsupported_file_type",
                label: (0, a.jsx)(u.A, {
                  id: "merchantSettings.unsupportedType",
                  defaultMessage: "Unsupported file type",
                }),
              }),
              (q[70] = h))
            : (h = q[70]),
          q[71] === Symbol.for("react.memo_cache_sentinel")
            ? ((g = {
                value: "invalid_sftp_directory_layout",
                label: (0, a.jsx)(u.A, {
                  id: "merchantSettings.invalidLayout",
                  defaultMessage: "SFTP directory layout",
                }),
              }),
              (q[71] = g))
            : (g = q[71]),
          q[72] === Symbol.for("react.memo_cache_sentinel")
            ? ((y = [
                d,
                c,
                m,
                f,
                h,
                g,
                {
                  value: "unclassified",
                  label: (0, a.jsx)(u.A, { id: "merchantSettings.unclassified", defaultMessage: "Unclassified" }),
                },
              ]),
              (q[72] = y))
            : (y = q[72]),
          q[73] !== ed || q[74] !== i
            ? ((N = (0, a.jsx)(et, { size: "field", showLabel: !0, label: i, value: ed, onChange: o, options: y })),
              (q[73] = ed),
              (q[74] = i),
              (q[75] = N))
            : (N = q[75]),
          q[76] !== B
            ? ((I = B.formatMessage({ id: "merchantSettings.issueOrder", defaultMessage: "Sort by" })),
              (q[76] = B),
              (q[77] = I))
            : (I = q[77]),
          q[78] === Symbol.for("react.memo_cache_sentinel")
            ? ((U = (e) => {
                ;(em(e), K(0), er(null))
              }),
              (q[78] = U))
            : (U = q[78]),
          q[79] === Symbol.for("react.memo_cache_sentinel")
            ? ((F = {
                value: "newest",
                label: (0, a.jsx)(u.A, { id: "merchantSettings.latestFirst", defaultMessage: "Most recent" }),
              }),
              (q[79] = F))
            : (F = q[79]),
          q[80] === Symbol.for("react.memo_cache_sentinel")
            ? ((E = [
                F,
                {
                  value: "oldest",
                  label: (0, a.jsx)(u.A, { id: "merchantSettings.earliestFirst", defaultMessage: "Oldest" }),
                },
              ]),
              (q[80] = E))
            : (E = q[80]),
          q[81] !== eu || q[82] !== I
            ? ((O = (0, a.jsx)(et, { size: "field", showLabel: !0, label: I, value: eu, onChange: U, options: E })),
              (q[81] = eu),
              (q[82] = I),
              (q[83] = O))
            : (O = q[83]))
        let ee = null == z || ex
        ;(q[84] !== eb ? (($ = () => void eb()), (q[84] = eb), (q[85] = $)) : ($ = q[85]),
          q[86] !== ex || q[87] !== ee || q[88] !== $
            ? ((Y = (0, a.jsx)(D, {
                className: "self-end justify-self-end",
                size: "dialog",
                disabled: ee,
                loading: ex,
                sizingLabels: eS,
                onClick: $,
                children: eS,
              })),
              (q[86] = ex),
              (q[87] = ee),
              (q[88] = $),
              (q[89] = Y))
            : (Y = q[89]),
          q[90] !== r || q[91] !== N || q[92] !== O || q[93] !== Y
            ? ((v = (0, a.jsxs)("div", {
                className: "grid grid-cols-1 items-end gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_1.3fr_1fr_auto]",
                children: [r, N, O, Y],
              })),
              (q[90] = r),
              (q[91] = N),
              (q[92] = O),
              (q[93] = Y),
              (q[94] = v))
            : (v = q[94]),
          q[95] === Symbol.for("react.memo_cache_sentinel")
            ? ((w = (0, a.jsx)("p", {
                className: "text-xs text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.recordedIssueScope",
                  defaultMessage:
                    "Showing issues from recorded uploads in the selected time range. Earlier uploads may not be included.",
                }),
              })),
              (q[95] = w))
            : (w = q[95]),
          q[96] !== z
            ? ((A =
                null == z &&
                (0, a.jsx)("p", {
                  className:
                    "rounded-lg bg-(--color-background-secondary-soft)/60 p-4 text-sm text-secondary dark:bg-(--color-background-secondary-soft)/30",
                  children: (0, a.jsx)(u.A, {
                    id: "merchantSettings.selectForIssues",
                    defaultMessage: "Select a merchant above to check for issues.",
                  }),
                })),
              (q[96] = z),
              (q[97] = A))
            : (A = q[97]),
          q[98] !== ej || q[99] !== z || q[100] !== ep
            ? ((M =
                null != z &&
                !ej &&
                ep &&
                (0, a.jsx)("p", {
                  role: "status",
                  children: (0, a.jsx)(u.A, {
                    id: "merchantSettings.issuesLoading",
                    defaultMessage: "Loading feed issues\u2026",
                  }),
                })),
              (q[98] = ej),
              (q[99] = z),
              (q[100] = ep),
              (q[101] = M))
            : (M = q[101]),
          q[102] !== ej || q[103] !== ey
            ? ((C = ej
                ? (0, a.jsx)(p.l, {
                    variant: "callout",
                    type: "caution",
                    role: "alert",
                    content: (0, a.jsx)(u.A, {
                      id: "merchantSettings.issuesAccessDenied",
                      defaultMessage:
                        "You no longer have access to this merchant's issues. Check the selected account or ask an administrator for access",
                    }),
                  })
                : ey &&
                  (0, a.jsx)(p.l, {
                    variant: "callout",
                    type: "caution",
                    role: "alert",
                    content: (0, a.jsx)(u.A, {
                      id: "merchantSettings.issuesStatusUnavailable",
                      defaultMessage: "Status unavailable. Feed issues could not be loaded. Try refreshing.",
                    }),
                  })),
              (q[102] = ej),
              (q[103] = ey),
              (q[104] = C))
            : (C = q[104]),
          q[105] !== ej || q[106] !== eg?.truncated
            ? ((k =
                !ej &&
                eg?.truncated &&
                (0, a.jsx)("p", {
                  children: (0, a.jsx)(u.A, {
                    id: "merchantSettings.partialIssueHistory",
                    defaultMessage: "Some upload history could not be checked. Results may be incomplete.",
                  }),
                })),
              (q[105] = ej),
              (q[106] = eg?.truncated),
              (q[107] = k))
            : (k = q[107]),
          (R =
            !ey &&
            Z?.length === 0 &&
            (0, a.jsx)("p", {
              children: eg?.truncated
                ? (0, a.jsx)(u.A, {
                    id: "merchantSettings.noIssuesInPartialHistory",
                    defaultMessage: "No issues found in the loaded upload history. Additional issues may exist.",
                  })
                : (0, a.jsx)(u.A, {
                    id: "merchantSettings.noRecordedIssues",
                    defaultMessage: "No matching issues in the loaded upload history",
                  }),
            })),
          (T =
            null != Q &&
            Q.length > 0 &&
            (0, a.jsxs)(a.Fragment, {
              children: [
                (0, a.jsxs)("table", {
                  className: "w-full text-start text-sm",
                  children: [
                    (0, a.jsx)("thead", {
                      children: (0, a.jsxs)("tr", {
                        className: "text-xs text-secondary",
                        children: [
                          (0, a.jsx)("th", {
                            className: "py-3 font-normal",
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.issueList.issue",
                              defaultMessage: "Issue",
                            }),
                          }),
                          (0, a.jsx)("th", {
                            className: "py-3 font-normal",
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.issueList.source",
                              defaultMessage: "Source",
                            }),
                          }),
                          (0, a.jsx)("th", {
                            className: "py-3 font-normal",
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.issueList.time",
                              defaultMessage: "Time",
                            }),
                          }),
                          (0, a.jsx)("th", {
                            children: (0, a.jsx)("span", {
                              className: "sr-only",
                              children: (0, a.jsx)(u.A, {
                                id: "merchantSettings.issueList.details",
                                defaultMessage: "Details",
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    (0, a.jsx)("tbody", {
                      children: Q.map((e) =>
                        (0, a.jsxs)(
                          "tr",
                          {
                            className: "border-t border-subtle",
                            children: [
                              (0, a.jsxs)("td", {
                                className: "py-4 pe-4",
                                children: [
                                  (0, a.jsx)("button", {
                                    type: "button",
                                    className: "cursor-interaction text-start text-default hover:underline",
                                    onClick: (t) => {
                                      ;((G.current = t.currentTarget), er(e.upload_id))
                                    },
                                    children: (0, a.jsx)("span", {
                                      className: "flex flex-col gap-1",
                                      children: e.diagnostics?.length
                                        ? [...new Set(e.diagnostics.map(en))].map(ea)
                                        : (0, a.jsx)(V, { code: void 0 }),
                                    }),
                                  }),
                                  (0, a.jsx)("p", {
                                    className: "text-xs text-secondary",
                                    children: (0, a.jsx)(J, { status: e.status }),
                                  }),
                                ],
                              }),
                              (0, a.jsx)("td", {
                                className: "py-4 pe-4 text-secondary",
                                children: (0, a.jsx)(u.A, {
                                  id: "merchantSettings.issueList.sourceName",
                                  defaultMessage:
                                    "{source, select, file_upload {File upload} hosted_url {Hosted URL} sftp {SFTP} other {Unknown source}}",
                                  values: { source: e.source },
                                }),
                              }),
                              (0, a.jsx)("td", {
                                className: "py-4 text-xs text-secondary",
                                children: B.formatDate(e.uploaded_at, { dateStyle: "medium", timeStyle: "short" }),
                              }),
                              (0, a.jsx)("td", {
                                className: "py-4 text-end",
                                children: (0, a.jsx)(x.$, {
                                  type: "button",
                                  color: "ghost",
                                  size: "compact",
                                  uniform: !0,
                                  "aria-label": B.formatMessage({
                                    id: "merchantSettings.issueList.viewDetails",
                                    defaultMessage: "View error details",
                                  }),
                                  onClick: (t) => {
                                    ;((G.current = t.currentTarget), er(e.upload_id))
                                  },
                                  children: (0, a.jsx)(_.j1b, {}),
                                }),
                              }),
                            ],
                          },
                          e.upload_id,
                        ),
                      ),
                    }),
                  ],
                }),
                (0, a.jsx)(X, {
                  page: W,
                  total: Z?.length ?? 0,
                  onPageChange: (e) => {
                    ;(K(e), er(null))
                  },
                }),
              ],
            })),
          (q[29] = ej),
          (q[30] = eg),
          (q[31] = ei),
          (q[32] = es),
          (q[33] = z),
          (q[34] = B),
          (q[35] = ey),
          (q[36] = ex),
          (q[37] = ep),
          (q[38] = ed),
          (q[39] = eu),
          (q[40] = H),
          (q[41] = eb),
          (q[42] = b),
          (q[43] = j),
          (q[44] = S),
          (q[45] = v),
          (q[46] = w),
          (q[47] = A),
          (q[48] = M),
          (q[49] = C),
          (q[50] = k),
          (q[51] = R),
          (q[52] = T),
          (q[53] = P))
      } else
        ((b = q[42]),
          (j = q[43]),
          (S = q[44]),
          (v = q[45]),
          (w = q[46]),
          (A = q[47]),
          (M = q[48]),
          (C = q[49]),
          (k = q[50]),
          (R = q[51]),
          (T = q[52]),
          (P = q[53]))
      return (
        q[108] !== z || q[109] !== ef || q[110] !== S
          ? ((I =
              null != S &&
              null != z &&
              (0, a.jsx)(
                $,
                {
                  feedId: z,
                  upload: S,
                  onClose: () => er(null),
                  onRestoreFocus: () => G.current?.focus(),
                  onAccessDenied: ef,
                },
                S.upload_id,
              )),
            (q[108] = z),
            (q[109] = ef),
            (q[110] = S),
            (q[111] = I))
          : (I = q[111]),
        q[112] !== b ||
        q[113] !== v ||
        q[114] !== w ||
        q[115] !== A ||
        q[116] !== M ||
        q[117] !== C ||
        q[118] !== k ||
        q[119] !== R ||
        q[120] !== T ||
        q[121] !== I ||
        q[122] !== P
          ? ((U = (0, a.jsxs)(b, { className: P, children: [v, w, A, M, C, k, R, T, I] })),
            (q[112] = b),
            (q[113] = v),
            (q[114] = w),
            (q[115] = A),
            (q[116] = M),
            (q[117] = C),
            (q[118] = k),
            (q[119] = R),
            (q[120] = T),
            (q[121] = I),
            (q[122] = P),
            (q[123] = U))
          : (U = q[123]),
        q[124] !== j || q[125] !== U
          ? ((F = (0, a.jsx)(j, { children: U })), (q[124] = j), (q[125] = U), (q[126] = F))
          : (F = q[126]),
        F
      )
    }
    function ea(e) {
      return (0, a.jsx)(V, { code: e }, e)
    }
    function en(e) {
      return e.code
    }
    function el(e) {
      return {
        value: e,
        label:
          90 === e
            ? (0, a.jsx)(u.A, { id: "merchantSettings.threeMonths", defaultMessage: "3 months" })
            : (0, a.jsx)(u.A, {
                id: "merchantSettings.lastDays",
                defaultMessage: "{days, plural, one {# day} other {# days}}",
                values: { days: e },
              }),
      }
    }
    var er = s("ZZgR")
    function ei(e) {
      let t,
        s,
        l,
        r,
        i,
        o,
        m,
        f,
        h,
        g,
        p,
        y,
        b,
        j,
        S,
        v,
        w,
        N,
        A,
        M,
        C,
        k,
        R,
        T,
        P,
        I,
        U = (0, n.c)(90),
        { label: F, codes: D, type: E, value: L, onChange: q, disabled: z, invalid: B, describedBy: O, onBlur: G } = e,
        H = (0, c.A)(),
        K = (0, d.useId)()
      U[0] !== H
        ? ((t = H.formatMessage({
            id: "merchantSettings.marketSelect.search",
            defaultMessage: "Search by name or code",
          })),
          (U[0] = H),
          (U[1] = t))
        : (t = U[1])
      let V = t,
        [$, Y] = (0, d.useState)(!1),
        [Z, W] = (0, d.useState)("")
      if (
        U[2] !== D ||
        U[3] !== O ||
        U[4] !== z ||
        U[5] !== K ||
        U[6] !== H.locale ||
        U[7] !== B ||
        U[8] !== F ||
        U[9] !== G ||
        U[10] !== q ||
        U[11] !== $ ||
        U[12] !== Z ||
        U[13] !== V ||
        U[14] !== E ||
        U[15] !== L
      ) {
        let e,
          t,
          n,
          d = new Intl.DisplayNames([H.locale], { type: E }),
          c = D.map((e) => ({ code: e, name: d.of(e) ?? e })),
          M = Z.trim().toLocaleLowerCase(H.locale)
        ;((i = c.filter((e) => {
          let { code: t, name: s } = e
          return t.toLocaleLowerCase(H.locale).includes(M) || s.toLocaleLowerCase(H.locale).includes(M)
        })),
          (g = "flex min-w-0 flex-col gap-1 text-sm"),
          U[34] !== K || U[35] !== F
            ? ((p = (0, a.jsx)("label", { htmlFor: K, className: "font-medium select-none", children: F })),
              (U[34] = K),
              (U[35] = F),
              (U[36] = p))
            : (p = U[36]),
          (r = er.A),
          (w = $),
          (N = z),
          U[37] !== G
            ? ((A = (e) => {
                ;(Y(e), e || (W(""), G?.()))
              }),
              (U[37] = G),
              (U[38] = A))
            : (A = U[38]),
          (o = "form"),
          (m = "anchor"),
          (f = "list"),
          U[39] !== L.length
            ? ((e = (0, a.jsx)(u.A, {
                id: "merchantSettings.marketSelect.choose",
                defaultMessage: "Select codes ({count} selected)",
                values: { count: L.length },
              })),
              (U[39] = L.length),
              (U[40] = e))
            : (e = U[40]),
          U[41] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(_.Aq_, { className: "text-tertiary" })), (U[41] = t))
            : (t = U[41]),
          U[42] !== O || U[43] !== z || U[44] !== K || U[45] !== B || U[46] !== e
            ? ((h = (0, a.jsxs)(x.$, {
                id: K,
                type: "button",
                className: "w-full min-w-0 justify-between",
                color: "outlineCard",
                size: "inputControl",
                radius: "small",
                disabled: z,
                "aria-invalid": B,
                "aria-describedby": O,
                children: [e, t],
              })),
              (U[42] = O),
              (U[43] = z),
              (U[44] = K),
              (U[45] = B),
              (U[46] = e),
              (U[47] = h))
            : (h = U[47]),
          (l = er.G.Root),
          (j = F),
          (S = !0),
          U[48] !== Z || U[49] !== V
            ? ((v = (0, a.jsx)(er.G.Input, {
                presentation: "form",
                value: Z,
                onValueChange: W,
                "aria-label": V,
                placeholder: V,
              })),
              (U[48] = Z),
              (U[49] = V),
              (U[50] = v))
            : (v = U[50]),
          (s = er.G.List),
          (y = !0),
          U[51] !== q || U[52] !== L
            ? ((n = (e) => {
                let { code: t, name: s } = e,
                  n = (0, a.jsx)(u.A, {
                    id: "merchantSettings.marketSelect.option",
                    defaultMessage: "{name} ({code})",
                    values: { name: s, code: t },
                  })
                return (0, a.jsx)(
                  er.G.Item,
                  {
                    value: t,
                    checked: L.includes(t),
                    onSelect: () => q(L.includes(t) ? L.filter((e) => e !== t) : [...L, t]),
                    tooltipText: n,
                    tooltipOpenWhen: "trigger-overflows",
                    children: n,
                  },
                  t,
                )
              }),
              (U[51] = q),
              (U[52] = L),
              (U[53] = n))
            : (n = U[53]),
          (b = i.map(n)),
          (U[2] = D),
          (U[3] = O),
          (U[4] = z),
          (U[5] = K),
          (U[6] = H.locale),
          (U[7] = B),
          (U[8] = F),
          (U[9] = G),
          (U[10] = q),
          (U[11] = $),
          (U[12] = Z),
          (U[13] = V),
          (U[14] = E),
          (U[15] = L),
          (U[16] = s),
          (U[17] = l),
          (U[18] = r),
          (U[19] = i),
          (U[20] = o),
          (U[21] = m),
          (U[22] = f),
          (U[23] = h),
          (U[24] = g),
          (U[25] = p),
          (U[26] = y),
          (U[27] = b),
          (U[28] = j),
          (U[29] = S),
          (U[30] = v),
          (U[31] = w),
          (U[32] = N),
          (U[33] = A))
      } else
        ((s = U[16]),
          (l = U[17]),
          (r = U[18]),
          (i = U[19]),
          (o = U[20]),
          (m = U[21]),
          (f = U[22]),
          (h = U[23]),
          (g = U[24]),
          (p = U[25]),
          (y = U[26]),
          (b = U[27]),
          (j = U[28]),
          (S = U[29]),
          (v = U[30]),
          (w = U[31]),
          (N = U[32]),
          (A = U[33]))
      return (
        U[54] !== s || U[55] !== y || U[56] !== b
          ? ((M = (0, a.jsx)(s, { scrollable: y, children: b })), (U[54] = s), (U[55] = y), (U[56] = b), (U[57] = M))
          : (M = U[57]),
        U[58] !== i.length
          ? ((C =
              0 === i.length &&
              (0, a.jsx)("p", {
                role: "status",
                className: "px-row-x py-row-y text-sm text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.marketSelect.noMatches",
                  defaultMessage: "No matching code in the reference. Choose a listed option",
                }),
              })),
            (U[58] = i.length),
            (U[59] = C))
          : (C = U[59]),
        U[60] !== l || U[61] !== M || U[62] !== C || U[63] !== j || U[64] !== S || U[65] !== v
          ? ((k = (0, a.jsxs)(l, { label: j, scrollable: S, children: [v, M, C] })),
            (U[60] = l),
            (U[61] = M),
            (U[62] = C),
            (U[63] = j),
            (U[64] = S),
            (U[65] = v),
            (U[66] = k))
          : (k = U[66]),
        U[67] !== r ||
        U[68] !== o ||
        U[69] !== m ||
        U[70] !== f ||
        U[71] !== h ||
        U[72] !== k ||
        U[73] !== w ||
        U[74] !== N ||
        U[75] !== A
          ? ((R = (0, a.jsx)(r, {
              open: w,
              disabled: N,
              onOpenChange: A,
              presentation: o,
              contentWidth: m,
              contentMaxHeight: f,
              triggerButton: h,
              children: k,
            })),
            (U[67] = r),
            (U[68] = o),
            (U[69] = m),
            (U[70] = f),
            (U[71] = h),
            (U[72] = k),
            (U[73] = w),
            (U[74] = N),
            (U[75] = A),
            (U[76] = R))
          : (R = U[76]),
        U[77] !== z || U[78] !== H || U[79] !== G || U[80] !== q || U[81] !== L
          ? ((T = L.map((e) =>
              (0, a.jsxs)(
                x.$,
                {
                  type: "button",
                  color: "secondary",
                  size: "compact",
                  disabled: z,
                  "aria-label": H.formatMessage(
                    { id: "merchantSettings.marketSelect.remove", defaultMessage: "Remove {code}" },
                    { code: e },
                  ),
                  onClick: () => q(L.filter((t) => t !== e)),
                  onBlur: G,
                  children: [e, (0, a.jsx)(_.Gmf, {})],
                },
                e,
              ),
            )),
            (U[77] = z),
            (U[78] = H),
            (U[79] = G),
            (U[80] = q),
            (U[81] = L),
            (U[82] = T))
          : (T = U[82]),
        U[83] !== T
          ? ((P = (0, a.jsx)("div", { className: "flex flex-wrap gap-1", children: T })), (U[83] = T), (U[84] = P))
          : (P = U[84]),
        U[85] !== g || U[86] !== p || U[87] !== R || U[88] !== P
          ? ((I = (0, a.jsxs)("div", { className: g, children: [p, R, P] })),
            (U[85] = g),
            (U[86] = p),
            (U[87] = R),
            (U[88] = P),
            (U[89] = I))
          : (I = U[89]),
        I
      )
    }
    var eo = s("KIKs")
    function ed(e) {
      let t = e.trim()
      if (!/^\d{4}-\d{2}-\d{2}T/.test(t)) return t
      let s = Date.parse(t)
      return Number.isNaN(s) ? t : new Date(s).toISOString().replace(/[-:.]/g, "")
    }
    function ec(e) {
      if (!e) return null
      let t = Date.parse(
        e.replace(
          /^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})(\d{3,6})Z$/,
          (e, t, s, a, n, l, r, i) => `${t}-${s}-${a}T${n}:${l}:${r}.${i.slice(0, 3)}Z`,
        ),
      )
      return Number.isFinite(t) ? t : null
    }
    function eu(e) {
      let t,
        s,
        l,
        i,
        o,
        m,
        g,
        p,
        y,
        _,
        b,
        j,
        S,
        v,
        w,
        N,
        A,
        M,
        C,
        k,
        R,
        T,
        P,
        I,
        U = (0, n.c)(81),
        { feedId: F } = e,
        q = (0, c.A)(),
        { userId: z, accountId: B } = (0, f.As)(),
        [O, G] = (0, d.useState)(null),
        [H, K] = (0, d.useState)("all"),
        [V, $] = (0, d.useState)(0)
      ;(U[0] !== B || U[1] !== F || U[2] !== z
        ? ((t = ["merchant-runs", z, B, F]), (U[0] = B), (U[1] = F), (U[2] = z), (U[3] = t))
        : (t = U[3]),
        U[4] !== F
          ? ((s =
              null == F
                ? E.hT
                : (e) => {
                    let { signal: t } = e
                    return h.Request.safeGet("/shopping/feeds/{feed_id}/runs", {
                      parameters: { path: { feed_id: F } },
                      signal: AbortSignal.any([t, AbortSignal.timeout(45e3)]),
                    })
                  }),
            (U[4] = F),
            (U[5] = s))
          : (s = U[5]),
        U[6] !== t || U[7] !== s
          ? ((l = { queryKey: t, queryFn: s, retry: !1, staleTime: 1e4, refetchInterval: 15e3 }),
            (U[6] = t),
            (U[7] = s),
            (U[8] = l))
          : (l = U[8]))
      let { data: Y, isPending: Z, isFetching: W, isError: J, refetch: Q } = (0, r.I)(l)
      ;(U[9] !== B || U[10] !== F || U[11] !== z
        ? ((i = ["merchant-run-history", z, B, F]), (U[9] = B), (U[10] = F), (U[11] = z), (U[12] = i))
        : (i = U[12]),
        U[13] !== F
          ? ((o =
              null == F
                ? E.hT
                : (e) => {
                    let { signal: t } = e
                    return h.Request.safeGet("/shopping/feeds/{feed_id}/uploads", {
                      parameters: { path: { feed_id: F }, query: { lookback_days: 90, errors_only: !1 } },
                      signal: AbortSignal.any([t, AbortSignal.timeout(45e3)]),
                    })
                  }),
            (U[13] = F),
            (U[14] = o))
          : (o = U[14]),
        U[15] !== i || U[16] !== o
          ? ((m = { queryKey: i, queryFn: o, retry: !1, staleTime: 3e4 }), (U[15] = i), (U[16] = o), (U[17] = m))
          : (m = U[17]))
      let { data: ee, isPending: es, isFetching: ea, isError: en, refetch: el } = (0, r.I)(m)
      if (
        U[18] !== Y ||
        U[19] !== F ||
        U[20] !== q ||
        U[21] !== J ||
        U[22] !== V ||
        U[23] !== ee ||
        U[24] !== O ||
        U[25] !== H
      ) {
        let e
        ;((p = (function (e, t, s) {
          if (null == e) return []
          let a = new Map()
          for (let n of null == t ? [] : t.uploads) {
            let t = (function (e, t, s) {
              let a = e.upload_id.indexOf("_"),
                n = -1 === a ? "unknown" : e.upload_id.slice(0, a),
                l = e.upload_id.slice(a + 1)
              return {
                merchant_name: s,
                feed_id: t,
                feed_type: n,
                feed_key: `${t}/${n}/${l}`,
                run_id: l,
                timestamp: e.uploaded_at,
                source: e.source,
                status: "scanning" === e.status ? "received" : e.status,
                started_at: e.uploaded_at,
                completed_at: e.completed_at,
                updated_at: e.completed_at ?? e.uploaded_at,
                dimensions: { file_count: null, failed_file_count: null },
                metrics: { records_succeeded: e.rows_accepted ?? null, records_failed: e.rows_rejected ?? null },
              }
            })(n, s ?? "", e.merchant_name)
            a.set(t.feed_key, t)
          }
          for (let t of e.runs) a.set(t.feed_key, t)
          return [...a.values()].sort((e, t) => (ec(t.timestamp) ?? 0) - (ec(e.timestamp) ?? 0)).slice(0, 100)
        })(Y, ee, F)),
          (g = !!(Y?.truncated || ee?.truncated)),
          U[29] !== H
            ? ((e = (e) => "all" === H || (e.source ?? "unknown") === H), (U[29] = H), (U[30] = e))
            : (e = U[30]))
        let t = p.filter(e),
          s = t.length,
          n = Math.min(V, Math.max(1, Math.ceil(s / 10)) - 1)
        null == Y || J || V === n || $(n)
        let l = t.slice(10 * n, (n + 1) * 10),
          r = p.find(ef)
        ;((y =
          p.length > 0 &&
          (0, a.jsxs)("div", {
            className: "flex flex-col gap-4",
            children: [
              (0, a.jsx)("h3", {
                className: "sr-only",
                children: (0, a.jsx)(u.A, { id: "merchantSettings.runsHeading", defaultMessage: "Runs" }),
              }),
              (0, a.jsx)(et, {
                label: q.formatMessage({ id: "merchantSettings.sourceFilter", defaultMessage: "Filter by source" }),
                value: H,
                onChange: (e) => {
                  ;(K(e), $(0), G(null))
                },
                options: ["all", "file_upload", "hosted_url", "sftp", "unknown"].map(em),
              }),
              0 === s &&
                (0, a.jsx)("p", {
                  children: (0, a.jsx)(u.A, {
                    id: "merchantSettings.noLoadedSourceRuns",
                    defaultMessage: "No loaded runs for this source",
                  }),
                }),
              (0, a.jsx)("ol", {
                className: "flex flex-col gap-3",
                children: l.map((e) => {
                  let t = ec(e.timestamp),
                    s = e.feed_key === O
                  return (0, a.jsxs)(
                    "li",
                    {
                      className:
                        "flex flex-wrap items-center justify-between gap-3 border-t border-subtle pt-3 text-sm",
                      children: [
                        (0, a.jsxs)("div", {
                          className: "flex min-w-0 flex-col gap-1",
                          children: [
                            (0, a.jsx)("p", {
                              className: "font-medium",
                              children: (0, a.jsx)(u.A, { ...eg[e.status] }),
                            }),
                            (0, a.jsx)("p", {
                              className: "text-xs text-secondary",
                              children: (0, a.jsx)(u.A, { ...eg[e.source ?? "unknown"] }),
                            }),
                            (0, a.jsx)("p", {
                              className: "text-xs text-secondary",
                              children:
                                null == t
                                  ? (0, a.jsx)(u.A, { ...eg.unavailable })
                                  : q.formatDate(t, { dateStyle: "medium", timeStyle: "short" }),
                            }),
                          ],
                        }),
                        (0, a.jsx)(x.$, {
                          color: "ghostActive",
                          size: "actionSm",
                          "aria-expanded": s,
                          onClick: () => G(s ? null : e.feed_key),
                          children: s
                            ? (0, a.jsx)(u.A, { id: "merchantSettings.hideRunDetails", defaultMessage: "Hide details" })
                            : (0, a.jsx)(u.A, {
                                id: "merchantSettings.viewRunDetails",
                                defaultMessage: "View details",
                              }),
                        }),
                        s &&
                          (0, a.jsx)("div", {
                            className: "w-full rounded-lg bg-surface-secondary",
                            children: (0, a.jsx)(eh, { run: e, lastSuccessAt: r?.completed_at }, e.feed_key),
                          }),
                      ],
                    },
                    e.feed_key,
                  )
                }),
              }),
              (0, a.jsx)(X, {
                page: n,
                total: s,
                onPageChange: (e) => {
                  ;($(e), G(null))
                },
              }),
            ],
          })),
          (U[18] = Y),
          (U[19] = F),
          (U[20] = q),
          (U[21] = J),
          (U[22] = V),
          (U[23] = ee),
          (U[24] = O),
          (U[25] = H),
          (U[26] = g),
          (U[27] = p),
          (U[28] = y))
      } else ((g = U[26]), (p = U[27]), (y = U[28]))
      U[31] !== y ? ((_ = (0, a.jsx)(a.Fragment, { children: y })), (U[31] = y), (U[32] = _)) : (_ = U[32])
      let er = _
      U[33] === Symbol.for("react.memo_cache_sentinel")
        ? ((b = (0, a.jsx)("h3", {
            className: "sr-only",
            children: (0, a.jsx)(u.A, { id: "merchantSettings.runs", defaultMessage: "Ingestion metrics" }),
          })),
          (U[33] = b))
        : (b = U[33])
      let ei = null == F || W || ea,
        eo = W || ea
      return (
        U[34] !== Q || U[35] !== el
          ? ((j = () => {
              ;(Q(), el())
            }),
            (U[34] = Q),
            (U[35] = el),
            (U[36] = j))
          : (j = U[36]),
        U[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, a.jsx)(u.A, { id: "merchantSettings.refresh", defaultMessage: "Refresh runs" })), (U[37] = S))
          : (S = U[37]),
        U[38] !== ei || U[39] !== eo || U[40] !== j
          ? ((v = (0, a.jsxs)("div", {
              className: "mb-4 flex justify-end",
              children: [b, (0, a.jsx)(D, { size: "dialog", disabled: ei, loading: eo, onClick: j, children: S })],
            })),
            (U[38] = ei),
            (U[39] = eo),
            (U[40] = j),
            (U[41] = v))
          : (v = U[41]),
        U[42] !== F
          ? ((w =
              null == F &&
              (0, a.jsx)("p", {
                className:
                  "rounded-lg border border-subtle bg-(--color-background-secondary-soft)/60 p-4 text-sm text-secondary dark:bg-(--color-background-secondary-soft)/30",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.selectMerchantForRuns",
                  defaultMessage: "Select a merchant above to view runs",
                }),
              })),
            (U[42] = F),
            (U[43] = w))
          : (w = U[43]),
        U[44] !== F || U[45] !== Z
          ? ((N =
              null != F &&
              Z &&
              (0, a.jsx)("p", {
                role: "status",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.runsLoading",
                  defaultMessage: "Loading ingestion runs\u2026",
                }),
              })),
            (U[44] = F),
            (U[45] = Z),
            (U[46] = N))
          : (N = U[46]),
        U[47] !== J
          ? ((A =
              J &&
              (0, a.jsx)("p", {
                role: "alert",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.runsStatusUnavailable",
                  defaultMessage: "Status unavailable. Runs could not be loaded. Try refreshing.",
                }),
              })),
            (U[47] = J),
            (U[48] = A))
          : (A = U[48]),
        U[49] !== Y || U[50] !== en || U[51] !== es || U[52] !== J || U[53] !== g || U[54] !== p
          ? ((M =
              !J &&
              !es &&
              !en &&
              null != Y &&
              0 === p.length &&
              (0, a.jsx)("p", {
                className:
                  "rounded-lg border border-subtle bg-(--color-background-secondary-soft)/60 p-4 text-sm text-secondary dark:bg-(--color-background-secondary-soft)/30",
                children: g
                  ? (0, a.jsx)(u.A, {
                      id: "merchantSettings.noRunsInPartialHistory",
                      defaultMessage: "No runs found in the loaded history. Additional runs may exist.",
                    })
                  : (0, a.jsx)(u.A, {
                      id: "merchantSettings.noRecordedRuns",
                      defaultMessage: "No runs found in the loaded history",
                    }),
              })),
            (U[49] = Y),
            (U[50] = en),
            (U[51] = es),
            (U[52] = J),
            (U[53] = g),
            (U[54] = p),
            (U[55] = M))
          : (M = U[55]),
        U[56] !== F || U[57] !== es || U[58] !== Z
          ? ((C =
              null != F &&
              es &&
              !Z &&
              (0, a.jsx)("p", {
                role: "status",
                className: "text-xs text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.history.loading",
                  defaultMessage: "Loading more run history\u2026",
                }),
              })),
            (U[56] = F),
            (U[57] = es),
            (U[58] = Z),
            (U[59] = C))
          : (C = U[59]),
        U[60] !== F || U[61] !== en
          ? ((k =
              null != F &&
              en &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "text-xs text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.history.error",
                  defaultMessage: "Older run history could not be loaded. Refresh to try again.",
                }),
              })),
            (U[60] = F),
            (U[61] = en),
            (U[62] = k))
          : (k = U[62]),
        U[63] !== en || U[64] !== es
          ? ((R =
              !es &&
              !en &&
              (0, a.jsx)("p", {
                className: "text-xs text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.history.recordedScope",
                  defaultMessage: "Up to 100 recorded runs, including uploads from the past 90 days",
                }),
              })),
            (U[63] = en),
            (U[64] = es),
            (U[65] = R))
          : (R = U[65]),
        U[66] !== g
          ? ((T =
              g &&
              (0, a.jsx)("p", {
                role: "status",
                className: "text-xs text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.history.partial",
                  defaultMessage: "Some run history could not be checked. Results may be incomplete.",
                }),
              })),
            (U[66] = g),
            (U[67] = T))
          : (T = U[67]),
        U[68] !== er ||
        U[69] !== w ||
        U[70] !== N ||
        U[71] !== A ||
        U[72] !== M ||
        U[73] !== C ||
        U[74] !== k ||
        U[75] !== R ||
        U[76] !== T
          ? ((P = (0, a.jsxs)(L.X.Content, { children: [w, N, A, M, C, k, R, T, er] })),
            (U[68] = er),
            (U[69] = w),
            (U[70] = N),
            (U[71] = A),
            (U[72] = M),
            (U[73] = C),
            (U[74] = k),
            (U[75] = R),
            (U[76] = T),
            (U[77] = P))
          : (P = U[77]),
        U[78] !== v || U[79] !== P
          ? ((I = (0, a.jsxs)(L.X, { children: [v, P] })), (U[78] = v), (U[79] = P), (U[80] = I))
          : (I = U[80]),
        I
      )
    }
    function em(e) {
      return { value: e, label: (0, a.jsx)(u.A, { ...eg[e] }) }
    }
    function ef(e) {
      return (0, w.E)(e.status, "completed", "completed_with_errors") && e.completed_at
    }
    function eh(e) {
      let t,
        s,
        l,
        i,
        o,
        d,
        m,
        g,
        p,
        x,
        y,
        _,
        b,
        j,
        S,
        v,
        N,
        A,
        M = (0, n.c)(144),
        { run: C, lastSuccessAt: k } = e,
        R = (0, c.A)(),
        T = (0, eo.wv)(),
        { userId: P, accountId: I } = (0, f.As)(),
        U = (0, w.E)(C.feed_type, "snapshot", "incremental") ? C.feed_type : null
      if (M[0] !== I || M[1] !== U || M[2] !== C.feed_id || M[3] !== C.feed_type || M[4] !== C.run_id || M[5] !== P) {
        let e = ed(C.run_id)
        ;((l = r.I),
          M[9] !== I || M[10] !== C.feed_id || M[11] !== C.feed_type || M[12] !== C.run_id || M[13] !== P
            ? ((t = ["merchant-run-status", P, I, C.feed_id, C.run_id, C.feed_type]),
              (M[9] = I),
              (M[10] = C.feed_id),
              (M[11] = C.feed_type),
              (M[12] = C.run_id),
              (M[13] = P),
              (M[14] = t))
            : (t = M[14]),
          (s =
            null != U && /^\d{8}T\d{9}Z$/.test(e)
              ? (t) => {
                  let { signal: s } = t
                  return h.Request.safeGet("/shopping/feeds/{feed_id}/runs/{run_id}", {
                    parameters: { path: { feed_id: C.feed_id, run_id: e }, query: { feed_type: U } },
                    signal: s,
                  })
                }
              : E.hT),
          (M[0] = I),
          (M[1] = U),
          (M[2] = C.feed_id),
          (M[3] = C.feed_type),
          (M[4] = C.run_id),
          (M[5] = P),
          (M[6] = t),
          (M[7] = s),
          (M[8] = l))
      } else ((t = M[6]), (s = M[7]), (l = M[8]))
      ;(M[15] !== C.status
        ? ((i = (e) => {
            let t = e.state.data?.status ?? C.status
            return !!(0, w.E)(t, "received", "processing") && 15e3
          }),
          (M[15] = C.status),
          (M[16] = i))
        : (i = M[16]),
        M[17] !== t || M[18] !== s || M[19] !== i
          ? ((o = { queryKey: t, queryFn: s, staleTime: 1e4, refetchInterval: i }),
            (M[17] = t),
            (M[18] = s),
            (M[19] = i),
            (M[20] = o))
          : (o = M[20]))
      let { data: F, isError: L, refetch: q } = l(o)
      M[21] !== C || M[22] !== F
        ? ((d = function (e) {
            return F?.[e] ?? C[e]
          }),
          (M[21] = C),
          (M[22] = F),
          (M[23] = d))
        : (d = M[23])
      let z = d
      if (
        M[24] !== R ||
        M[25] !== k ||
        M[26] !== z ||
        M[27] !== T ||
        M[28] !== q ||
        M[29] !== C.detail ||
        M[30] !== C.dimensions ||
        M[31] !== C.feed_id ||
        M[32] !== C.feed_key ||
        M[33] !== C.message ||
        M[34] !== C.run_id ||
        M[35] !== C.source ||
        M[36] !== C.started_at ||
        M[37] !== C.timestamp ||
        M[38] !== L
      ) {
        _ = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            t,
            s,
            n,
            l,
            r,
            i,
            o,
            d,
            c,
            f,
            h,
            v,
            w,
            N,
            A,
            P,
            I,
            U,
            F,
            E,
            B = z("metrics")
          M[48] !== z ? ((e = z("status_phase") ?? "unknown"), (M[48] = z), (M[49] = e)) : (e = M[49])
          let O = e
          if (
            M[50] !== R ||
            M[51] !== k ||
            M[52] !== z ||
            M[53] !== T ||
            M[54] !== O ||
            M[55] !== q ||
            M[56] !== C.source ||
            M[57] !== C.started_at ||
            M[58] !== C.timestamp ||
            M[59] !== L
          ) {
            let e,
              m,
              h,
              p,
              x = ec(C.started_at ?? C.timestamp),
              y = ec(z("completed_at")),
              b = ec(k)
            if (
              ((s = null != x && null != y && y >= x ? y - x : null),
              (t = null != b && T.getTime() >= b ? T.getTime() - b : null),
              L)
            ) {
              let e, t, s, n
              ;(M[71] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(u.A, {
                    id: "merchantSettings.runStatusUnavailable",
                    defaultMessage: "Status unavailable",
                  })),
                  (M[71] = e))
                : (e = M[71]),
                M[72] !== q ? ((t = () => void q()), (M[72] = q), (M[73] = t)) : (t = M[73]),
                M[74] === Symbol.for("react.memo_cache_sentinel")
                  ? ((s = (0, a.jsx)(u.A, { id: "merchantSettings.retryRunStatus", defaultMessage: "Try again" })),
                    (M[74] = s))
                  : (s = M[74]),
                M[75] !== t
                  ? ((n = (0, a.jsxs)("div", {
                      role: "alert",
                      children: [e, (0, a.jsx)(D, { onClick: t, children: s })],
                    })),
                    (M[75] = t),
                    (M[76] = n))
                  : (n = M[76]),
                (_ = n))
              break e
            }
            ;((g = "flex flex-col gap-3"),
              (c = "rounded-lg border border-subtle p-4"),
              M[77] === Symbol.for("react.memo_cache_sentinel")
                ? ((f = (0, a.jsx)("h3", {
                    className: "text-sm font-semibold",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.identityTiming",
                      defaultMessage: "Run identity & timing",
                    }),
                  })),
                  (M[77] = f))
                : (f = M[77]),
              (n = "mt-3 grid gap-3 text-sm sm:grid-cols-2"),
              M[78] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)("dt", {
                    children: (0, a.jsx)(u.A, { id: "merchantSettings.status", defaultMessage: "Status" }),
                  })),
                  (M[78] = e))
                : (e = M[78]))
            let j = eg[z("status")]
            ;(M[79] !== j
              ? ((l = (0, a.jsxs)("div", { children: [e, (0, a.jsx)("dd", { children: (0, a.jsx)(u.A, { ...j }) })] })),
                (M[79] = j),
                (M[80] = l))
              : (l = M[80]),
              M[81] === Symbol.for("react.memo_cache_sentinel")
                ? ((m = (0, a.jsx)("dt", {
                    children: (0, a.jsx)(u.A, { id: "merchantSettings.phase", defaultMessage: "Phase" }),
                  })),
                  (M[81] = m))
                : (m = M[81]))
            let S = eg["unknown" === O ? "unavailable" : O]
            ;(M[82] !== S
              ? ((r = (0, a.jsxs)("div", { children: [m, (0, a.jsx)("dd", { children: (0, a.jsx)(u.A, { ...S }) })] })),
                (M[82] = S),
                (M[83] = r))
              : (r = M[83]),
              M[84] === Symbol.for("react.memo_cache_sentinel")
                ? ((h = (0, a.jsx)("dt", {
                    children: (0, a.jsx)(u.A, { id: "merchantSettings.source", defaultMessage: "Source" }),
                  })),
                  (M[84] = h))
                : (h = M[84]))
            let v = eg[C.source ?? "unknown"]
            ;(M[85] !== v
              ? ((i = (0, a.jsxs)("div", { children: [h, (0, a.jsx)("dd", { children: (0, a.jsx)(u.A, { ...v }) })] })),
                (M[85] = v),
                (M[86] = i))
              : (i = M[86]),
              M[87] === Symbol.for("react.memo_cache_sentinel")
                ? ((p = (0, a.jsx)("dt", {
                    children: (0, a.jsx)(u.A, { id: "merchantSettings.started", defaultMessage: "Started" }),
                  })),
                  (M[87] = p))
                : (p = M[87]))
            let w =
              null == x
                ? (0, a.jsx)(u.A, { ...eg.unavailable })
                : R.formatDate(x, { dateStyle: "medium", timeStyle: "short" })
            ;(M[88] !== w
              ? ((o = (0, a.jsxs)("div", { children: [p, (0, a.jsx)("dd", { children: w })] })),
                (M[88] = w),
                (M[89] = o))
              : (o = M[89]),
              (d =
                null != y &&
                (0, a.jsxs)("div", {
                  children: [
                    (0, a.jsx)("dt", {
                      children: (0, a.jsx)(u.A, { id: "merchantSettings.completed", defaultMessage: "Completed" }),
                    }),
                    (0, a.jsx)("dd", { children: R.formatDate(y, { dateStyle: "medium", timeStyle: "short" }) }),
                  ],
                })),
              (M[50] = R),
              (M[51] = k),
              (M[52] = z),
              (M[53] = T),
              (M[54] = O),
              (M[55] = q),
              (M[56] = C.source),
              (M[57] = C.started_at),
              (M[58] = C.timestamp),
              (M[59] = L),
              (M[60] = t),
              (M[61] = s),
              (M[62] = g),
              (M[63] = n),
              (M[64] = l),
              (M[65] = r),
              (M[66] = i),
              (M[67] = o),
              (M[68] = d),
              (M[69] = c),
              (M[70] = f))
          } else
            ((t = M[60]),
              (s = M[61]),
              (g = M[62]),
              (n = M[63]),
              (l = M[64]),
              (r = M[65]),
              (i = M[66]),
              (o = M[67]),
              (d = M[68]),
              (c = M[69]),
              (f = M[70]))
          ;(M[90] === Symbol.for("react.memo_cache_sentinel")
            ? ((h = (0, a.jsx)("dt", {
                children: (0, a.jsx)(u.A, { id: "merchantSettings.latency", defaultMessage: "End-to-end latency" }),
              })),
              (M[90] = h))
            : (h = M[90]),
            M[91] !== R || M[92] !== s
              ? ((v =
                  null == s
                    ? (0, a.jsx)(u.A, { ...eg.unavailable })
                    : R.formatNumber(s / 1e3, { style: "unit", unit: "second", maximumFractionDigits: 1 })),
                (M[91] = R),
                (M[92] = s),
                (M[93] = v))
              : (v = M[93]),
            M[94] !== v
              ? ((w = (0, a.jsxs)("div", { children: [h, (0, a.jsx)("dd", { children: v })] })),
                (M[94] = v),
                (M[95] = w))
              : (w = M[95]),
            M[96] === Symbol.for("react.memo_cache_sentinel")
              ? ((N = (0, a.jsx)("dt", {
                  children: (0, a.jsx)(u.A, {
                    id: "merchantSettings.freshness",
                    defaultMessage: "Freshness since last success",
                  }),
                })),
                (M[96] = N))
              : (N = M[96]),
            M[97] !== t || M[98] !== R
              ? ((A =
                  null == t
                    ? (0, a.jsx)(u.A, { ...eg.unavailable })
                    : R.formatNumber(t / 1e3, { style: "unit", unit: "second", maximumFractionDigits: 0 })),
                (M[97] = t),
                (M[98] = R),
                (M[99] = A))
              : (A = M[99]),
            M[100] !== A
              ? ((P = (0, a.jsxs)("div", { children: [N, (0, a.jsx)("dd", { children: A })] })),
                (M[100] = A),
                (M[101] = P))
              : (P = M[101]),
            M[102] !== n ||
            M[103] !== l ||
            M[104] !== r ||
            M[105] !== i ||
            M[106] !== o ||
            M[107] !== d ||
            M[108] !== w ||
            M[109] !== P
              ? ((I = (0, a.jsxs)("dl", { className: n, children: [l, r, i, o, d, w, P] })),
                (M[102] = n),
                (M[103] = l),
                (M[104] = r),
                (M[105] = i),
                (M[106] = o),
                (M[107] = d),
                (M[108] = w),
                (M[109] = P),
                (M[110] = I))
              : (I = M[110]),
            M[111] !== c || M[112] !== f || M[113] !== I
              ? ((p = (0, a.jsxs)("div", { className: c, children: [f, I] })),
                (M[111] = c),
                (M[112] = f),
                (M[113] = I),
                (M[114] = p))
              : (p = M[114]),
            M[115] !== z || M[116] !== C.detail || M[117] !== C.message
              ? ((U = z("status_message") ?? C.message ?? C.detail),
                (M[115] = z),
                (M[116] = C.detail),
                (M[117] = C.message),
                (M[118] = U))
              : (U = M[118]),
            M[119] !== U
              ? ((x = (0, a.jsx)("p", { className: "text-sm text-secondary", children: U })),
                (M[119] = U),
                (M[120] = x))
              : (x = M[120]),
            M[121] === Symbol.for("react.memo_cache_sentinel")
              ? ((F = (0, a.jsx)("summary", {
                  className: "cursor-interaction text-sm font-semibold",
                  children: (0, a.jsx)(u.A, { id: "merchantSettings.runIdentifiers", defaultMessage: "Identifiers" }),
                })),
                (M[121] = F))
              : (F = M[121]),
            M[122] !== z ||
            M[123] !== C.dimensions ||
            M[124] !== C.feed_id ||
            M[125] !== C.feed_key ||
            M[126] !== C.run_id
              ? ((E = JSON.stringify(
                  {
                    feed_id: C.feed_id,
                    run_id: C.run_id,
                    feed_key: C.feed_key,
                    dimensions: C.dimensions,
                    temporal: z("temporal"),
                    detail: z("detail"),
                  },
                  null,
                  2,
                )),
                (M[122] = z),
                (M[123] = C.dimensions),
                (M[124] = C.feed_id),
                (M[125] = C.feed_key),
                (M[126] = C.run_id),
                (M[127] = E))
              : (E = M[127]),
            M[128] !== E
              ? ((y = (0, a.jsxs)("details", {
                  className: "rounded-lg border border-subtle p-4",
                  children: [F, (0, a.jsx)("pre", { className: "overflow-x-auto text-sm", children: E })],
                })),
                (M[128] = E),
                (M[129] = y))
              : (y = M[129]),
            (S = "rounded-lg border border-subtle p-4"),
            M[130] === Symbol.for("react.memo_cache_sentinel")
              ? ((m = (0, a.jsx)("h3", {
                  className: "text-sm font-semibold",
                  children: (0, a.jsx)(u.A, {
                    id: "merchantSettings.volumeOutcome",
                    defaultMessage: "Volume & outcome",
                  }),
                })),
                (M[130] = m))
              : (m = M[130]),
            (b = "mt-3 grid gap-3 text-sm sm:grid-cols-2"),
            (j = [
              "records_received",
              "records_processed",
              "records_succeeded",
              "records_failed",
              "error_rate",
              "retry_count",
            ].map((e) => {
              let t = eg[e],
                s = B?.[e]
              return (
                "error_rate" === e &&
                  null == s &&
                  (s = (function (e) {
                    let { records_received: t, records_processed: s, records_failed: a } = e ?? {},
                      n = s ?? t ?? 0
                    return n > 0 && null != a ? a / n : null
                  })(B)),
                (0, a.jsxs)(
                  "div",
                  {
                    children: [
                      (0, a.jsx)("dt", { children: (0, a.jsx)(u.A, { ...t }) }),
                      (0, a.jsx)("dd", {
                        children:
                          null != s && Number.isFinite(s)
                            ? R.formatNumber(
                                s,
                                "error_rate" === e ? { style: "percent", maximumFractionDigits: 1 } : void 0,
                              )
                            : (0, a.jsx)(u.A, { id: "merchantSettings.unavailable", defaultMessage: "Unavailable" }),
                      }),
                    ],
                  },
                  e,
                )
              )
            })))
        }
        ;((M[24] = R),
          (M[25] = k),
          (M[26] = z),
          (M[27] = T),
          (M[28] = q),
          (M[29] = C.detail),
          (M[30] = C.dimensions),
          (M[31] = C.feed_id),
          (M[32] = C.feed_key),
          (M[33] = C.message),
          (M[34] = C.run_id),
          (M[35] = C.source),
          (M[36] = C.started_at),
          (M[37] = C.timestamp),
          (M[38] = L),
          (M[39] = m),
          (M[40] = g),
          (M[41] = p),
          (M[42] = x),
          (M[43] = y),
          (M[44] = _),
          (M[45] = b),
          (M[46] = j),
          (M[47] = S))
      } else
        ((m = M[39]),
          (g = M[40]),
          (p = M[41]),
          (x = M[42]),
          (y = M[43]),
          (_ = M[44]),
          (b = M[45]),
          (j = M[46]),
          (S = M[47]))
      return _ !== Symbol.for("react.early_return_sentinel")
        ? _
        : (M[131] !== b || M[132] !== j
            ? ((v = (0, a.jsx)("dl", { className: b, children: j })), (M[131] = b), (M[132] = j), (M[133] = v))
            : (v = M[133]),
          M[134] !== m || M[135] !== v || M[136] !== S
            ? ((N = (0, a.jsxs)("div", { className: S, children: [m, v] })),
              (M[134] = m),
              (M[135] = v),
              (M[136] = S),
              (M[137] = N))
            : (N = M[137]),
          M[138] !== g || M[139] !== p || M[140] !== x || M[141] !== y || M[142] !== N
            ? ((A = (0, a.jsxs)("div", { className: g, children: [p, x, y, N] })),
              (M[138] = g),
              (M[139] = p),
              (M[140] = x),
              (M[141] = y),
              (M[142] = N),
              (M[143] = A))
            : (A = M[143]),
          A)
    }
    let eg = (0, q.YK)({
      received: { id: "merchantSettings.runReceived", defaultMessage: "Received" },
      processing: { id: "merchantSettings.runProcessing", defaultMessage: "Processing" },
      completed: { id: "merchantSettings.runCompleted", defaultMessage: "Completed" },
      completed_with_errors: { id: "merchantSettings.runCompletedWithErrors", defaultMessage: "Completed with errors" },
      skipped: { id: "merchantSettings.runSkipped", defaultMessage: "Skipped" },
      failed: { id: "merchantSettings.runFailed", defaultMessage: "Failed" },
      ingesting: { id: "merchantSettings.runIngesting", defaultMessage: "Ingesting" },
      ingestion_error: { id: "merchantSettings.runIngestionError", defaultMessage: "Ingestion error" },
      processing_error: { id: "merchantSettings.runProcessingError", defaultMessage: "Processing error" },
      success: { id: "merchantSettings.runSuccess", defaultMessage: "Success" },
      records_received: { id: "merchantSettings.receivedRows", defaultMessage: "Records received" },
      records_processed: { id: "merchantSettings.processedRows", defaultMessage: "Records processed" },
      records_succeeded: { id: "merchantSettings.succeededRows", defaultMessage: "Records succeeded" },
      records_failed: { id: "merchantSettings.failedRows", defaultMessage: "Records failed" },
      error_rate: { id: "merchantSettings.errorRate", defaultMessage: "Error rate" },
      retry_count: { id: "merchantSettings.retryCount", defaultMessage: "Retry count" },
      all: { id: "merchantSettings.allSources", defaultMessage: "All sources" },
      file_upload: { id: "merchantSettings.fileSource", defaultMessage: "Uploaded file" },
      hosted_url: { id: "merchantSettings.urlSource", defaultMessage: "Hosted URL" },
      sftp: { id: "merchantSettings.sftpSource", defaultMessage: "SFTP" },
      unknown: { id: "merchantSettings.unknownSource", defaultMessage: "Unknown source" },
      unavailable: { id: "merchantSettings.unavailable", defaultMessage: "Unavailable" },
    })
    var ep = s("uuN8"),
      ex = s("EShr"),
      ey = s("sMz9")
    function e_(e) {
      let t,
        s,
        l,
        r,
        i,
        o,
        d = (0, n.c)(18),
        { title: c, description: u, children: m, compact: f, activity: h } = e,
        g = void 0 !== f && f,
        p = void 0 !== h && h,
        x = null == u && "mb-6",
        y = null != u && (g ? "mb-3" : "mb-4")
      ;(d[0] !== x || d[1] !== y ? ((t = (0, F.A)(x, y)), (d[0] = x), (d[1] = y), (d[2] = t)) : (t = d[2]),
        d[3] !== c
          ? ((s = (0, a.jsx)("h2", { className: "text-lg font-semibold", children: c })), (d[3] = c), (d[4] = s))
          : (s = d[4]),
        d[5] !== p || d[6] !== u
          ? ((l =
              null != u &&
              (0, a.jsx)("p", {
                className: p ? "mt-1 text-sm text-secondary" : "mt-2 text-sm text-secondary",
                children: u,
              })),
            (d[5] = p),
            (d[6] = u),
            (d[7] = l))
          : (l = d[7]),
        d[8] !== t || d[9] !== s || d[10] !== l
          ? ((r = (0, a.jsxs)("div", { className: t, children: [s, l] })),
            (d[8] = t),
            (d[9] = s),
            (d[10] = l),
            (d[11] = r))
          : (r = d[11]))
      let _ = g ? "flex flex-col gap-3" : "flex flex-col gap-4"
      return (
        d[12] !== m || d[13] !== _
          ? ((i = (0, a.jsx)("div", { className: _, children: m })), (d[12] = m), (d[13] = _), (d[14] = i))
          : (i = d[14]),
        d[15] !== i || d[16] !== r
          ? ((o = (0, a.jsxs)("section", {
              className: "min-w-0 rounded-lg border border-subtle bg-surface-card p-5 shadow-sm",
              children: [r, i],
            })),
            (d[15] = i),
            (d[16] = r),
            (d[17] = o))
          : (o = d[17]),
        o
      )
    }
    function eb(e) {
      let t,
        s,
        l,
        r = (0, n.c)(5),
        { feedId: i, configured: o } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(u.A, { id: "merchantSettings.sftp", defaultMessage: "SFTP" })),
            (s = (0, a.jsx)(u.A, {
              id: "merchantSettings.sftpDescription",
              defaultMessage:
                "Use SFTP for large feeds or multiple files. Connection details appear once access is enabled.",
            })),
            (r[0] = t),
            (r[1] = s))
          : ((t = r[0]), (s = r[1])),
        r[2] !== o || r[3] !== i
          ? ((l = (0, a.jsx)(e_, {
              compact: !0,
              title: t,
              description: s,
              children: (0, a.jsx)(ej, { feedId: i, configured: o }),
            })),
            (r[2] = o),
            (r[3] = i),
            (r[4] = l))
          : (l = r[4]),
        l
      )
    }
    function ej(e) {
      let t,
        s,
        l,
        o,
        m,
        g,
        p,
        x,
        y,
        b,
        S,
        v,
        w,
        A,
        M,
        C,
        k,
        R,
        I,
        U,
        F,
        L,
        q,
        z,
        B,
        O,
        G = (0, n.c)(86),
        { feedId: H, configured: K } = e,
        V = (0, c.A)(),
        { accountId: $, userId: Y } = (0, f.As)()
      G[0] !== $ || G[1] !== H || G[2] !== Y
        ? ((t = { accountId: $, userId: Y, feedId: H }), (G[0] = $), (G[1] = H), (G[2] = Y), (G[3] = t))
        : (t = G[3])
      let Z = t,
        [W, J] = (0, d.useState)(!1),
        [Q, X] = (0, d.useState)(""),
        [ee, et] = (0, d.useState)(null),
        [es, ea] = (0, d.useState)("idle")
      ;(G[4] !== $ || G[5] !== H || G[6] !== Y
        ? ((s = ["merchant-sftp", Y, $, H]), (G[4] = $), (G[5] = H), (G[6] = Y), (G[7] = s))
        : (s = G[7]),
        G[8] !== H || G[9] !== Z
          ? ((l =
              null == H
                ? E.hT
                : (e) => {
                    let { signal: t } = e
                    return h.Request.safeGet("/shopping/feeds/{feed_id}/sftp-access", {
                      parameters: { path: { feed_id: H } },
                      signal: t,
                      expectedErrorStatuses: [403],
                    }).catch(P(Z, "sftp_details", t))
                  }),
            (G[8] = H),
            (G[9] = Z),
            (G[10] = l))
          : (l = G[10]),
        G[11] !== K || G[12] !== s || G[13] !== l
          ? ((o = { queryKey: s, queryFn: l, enabled: K, staleTime: 3e4, gcTime: 0, retry: !1 }),
            (G[11] = K),
            (G[12] = s),
            (G[13] = l),
            (G[14] = o))
          : (o = G[14]))
      let { data: en, isFetching: el, error: er, refetch: ei } = (0, r.I)(o)
      G[15] !== H
        ? ((m = {
            mutationFn: () => {
              if (null == H) throw Error("No merchant selected")
              return h.Request.safePost("/shopping/feeds/{feed_id}/sftp-access/password-reset", {
                parameters: { path: { feed_id: H } },
              })
            },
            gcTime: 0,
          }),
          (G[15] = H),
          (G[16] = m))
        : (m = G[16])
      let eo = (0, i.n)(m)
      G[17] !== H || G[18] !== Q
        ? ((g = {
            mutationFn: () => {
              if (null == H) throw Error("No merchant selected")
              return h.Request.safePost("/shopping/feeds/{feed_id}/sftp-access/ssh-key", {
                parameters: { path: { feed_id: H } },
                requestBody: { ssh_public_key: Q.trim() },
              })
            },
          }),
          (G[17] = H),
          (G[18] = Q),
          (G[19] = g))
        : (g = G[19])
      let ed = (0, i.n)(g),
        ec = eo.error ?? ed.error ?? er
      G[20] !== ec ? ((p = N.FetchError.hasStatus(ec, 403)), (G[20] = ec), (G[21] = p)) : (p = G[21])
      let eu = p
      G[22] === Symbol.for("react.memo_cache_sentinel")
        ? ((x = async function (e) {
            let t = await (0, ey.lW)(e)
            return (ea(t ? "copied" : "failed"), t)
          }),
          (G[22] = x))
        : (x = G[22])
      let em = x,
        ef = null != en && null == er,
        eh = null == H || el || eu
      ;(G[23] !== en ||
      G[24] !== eu ||
      G[25] !== er ||
      G[26] !== H ||
      G[27] !== ef ||
      G[28] !== V ||
      G[29] !== el ||
      G[30] !== ei ||
      G[31] !== ec
        ? ((y =
            (el || null != ec || null != en || null == H) &&
            (0, a.jsxs)("div", {
              className: "rounded-lg border border-subtle px-4 py-2 text-sm",
              children: [
                null == H &&
                  (0, a.jsx)("p", {
                    className: "py-3 text-secondary",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.sftpSelection",
                      defaultMessage: "Select a merchant above to load SFTP details.",
                    }),
                  }),
                null != H &&
                  el &&
                  (0, a.jsx)("p", {
                    className: "py-3 text-secondary",
                    role: "status",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.sftpLoading",
                      defaultMessage: "Loading SFTP details\u2026",
                    }),
                  }),
                null != ec &&
                  (0, a.jsxs)("div", {
                    role: "alert",
                    children: [
                      eu
                        ? (0, a.jsx)(u.A, {
                            id: "merchantSettings.sftpDenied",
                            defaultMessage: "A workspace owner or admin must manage SFTP access",
                          })
                        : (0, a.jsx)(u.A, {
                            id: "merchantSettings.sftpUnavailable",
                            defaultMessage:
                              "SFTP is currently unavailable. Your merchant is saved, and you can still upload files or use a hosted URL. Try again later.",
                          }),
                      !eu &&
                        null != er &&
                        (0, a.jsx)(D, {
                          onClick: () => void ei(),
                          children: (0, a.jsx)(u.A, {
                            id: "merchantSettings.retrySftpDetails",
                            defaultMessage: "Try again",
                          }),
                        }),
                    ],
                  }),
                ef &&
                  (0, a.jsx)("dl", {
                    className: "divide-y divide-border-subtle",
                    children: ["host", "username", "root_path", "port"].map((e) =>
                      (0, a.jsxs)(
                        "div",
                        {
                          className: "flex items-center justify-between gap-4 py-3",
                          children: [
                            (0, a.jsx)("dt", { className: "text-secondary", children: (0, a.jsx)(u.A, { ...ev[e] }) }),
                            (0, a.jsxs)("dd", {
                              className: "flex min-w-0 items-center gap-3",
                              children: [
                                (0, a.jsx)("span", { className: "font-medium break-all select-text", children: en[e] }),
                                "port" !== e &&
                                  (0, a.jsx)(ep.i, {
                                    iconOnly: !0,
                                    showTooltip: !1,
                                    ariaLabel: V.formatMessage({ id: "merchantSettings.copy", defaultMessage: "Copy" }),
                                    onCopy: () => em(en[e]),
                                    icons: { copy: (0, a.jsx)(_.yDG, {}), copied: (0, a.jsx)(_.ALZ, {}) },
                                    renderButton: eS,
                                  }),
                              ],
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
              ],
            })),
          (G[23] = en),
          (G[24] = eu),
          (G[25] = er),
          (G[26] = H),
          (G[27] = ef),
          (G[28] = V),
          (G[29] = el),
          (G[30] = ei),
          (G[31] = ec),
          (G[32] = y))
        : (y = G[32]),
        G[33] !== ef
          ? ((b =
              ef &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.sftpIsolation",
                      defaultMessage:
                        "Access is scoped to your dedicated SFTP container. You can only read or write files within it.",
                    }),
                  }),
                  (0, a.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.sftpGuidance",
                      defaultMessage: "Upload files to your SFTP root folder, without subfolders",
                    }),
                  }),
                  (0, a.jsxs)("div", {
                    className:
                      "flex flex-col gap-2 rounded-lg border border-subtle bg-(--color-background-secondary-soft)/40 px-3 py-2 text-xs",
                    children: [
                      (0, a.jsx)("h3", {
                        className: "font-semibold",
                        children: (0, a.jsx)(u.A, {
                          id: "merchantSettings.sftpSteps",
                          defaultMessage: "Connect in three steps",
                        }),
                      }),
                      (0, a.jsxs)("ol", {
                        className: "flex list-decimal flex-col gap-1 ps-4 text-secondary",
                        children: [
                          (0, a.jsx)("li", {
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.sftpStep1",
                              defaultMessage: "Copy the host, username, and root path shown here",
                            }),
                          }),
                          (0, a.jsx)("li", {
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.sftpStep2",
                              defaultMessage: "Generate a password here, then save it in your SFTP client",
                            }),
                          }),
                          (0, a.jsx)("li", {
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.sftpStep3",
                              defaultMessage: "Connect and upload to the root path using a flat folder structure",
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              })),
            (G[33] = ef),
            (G[34] = b))
          : (b = G[34]),
        G[35] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, a.jsx)("h4", {
              className: "text-sm font-medium",
              children: (0, a.jsx)(u.A, { id: "merchantSettings.authentication", defaultMessage: "SFTP login method" }),
            })),
            (G[35] = S))
          : (S = G[35]),
        G[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, a.jsx)("p", {
              className: "text-xs text-secondary",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.authenticationHelp",
                defaultMessage: "Choose how this merchant will authenticate when uploading feed files",
              }),
            })),
            (G[36] = v))
          : (v = G[36]))
      let eg = W ? "ssh" : "password"
      ;(G[37] === Symbol.for("react.memo_cache_sentinel") ? ((w = (e) => J("ssh" === e)), (G[37] = w)) : (w = G[37]),
        G[38] !== V
          ? ((A = V.formatMessage({
              id: "merchantSettings.authenticationChoice",
              defaultMessage: "SFTP login method",
            })),
            (G[38] = V),
            (G[39] = A))
          : (A = G[39]))
      let e_ = eo.isPending || ed.isPending
      ;(G[40] === Symbol.for("react.memo_cache_sentinel")
        ? ((M = (0, a.jsx)(u.A, { id: "merchantSettings.passwordMethod", defaultMessage: "Username/password" })),
          (G[40] = M))
        : (M = G[40]),
        G[41] !== e_ ? ((C = { id: "password", disabled: e_, label: M }), (G[41] = e_), (G[42] = C)) : (C = G[42]))
      let eb = eo.isPending || ed.isPending
      return (
        G[43] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, a.jsx)(u.A, { id: "merchantSettings.sshMethod", defaultMessage: "SSH key" })), (G[43] = k))
          : (k = G[43]),
        G[44] !== eb ? ((R = { id: "ssh", disabled: eb, label: k }), (G[44] = eb), (G[45] = R)) : (R = G[45]),
        G[46] !== C || G[47] !== R ? ((I = [C, R]), (G[46] = C), (G[47] = R), (G[48] = I)) : (I = G[48]),
        G[49] !== eg || G[50] !== A || G[51] !== I
          ? ((U = (0, a.jsxs)("div", {
              className: "flex flex-col gap-2",
              children: [
                S,
                v,
                (0, a.jsx)(ex.T, {
                  size: "dialog",
                  selectedColor: "primary",
                  unselectedColor: "ghostActive",
                  selectedId: eg,
                  onSelect: w,
                  ariaLabel: A,
                  options: I,
                }),
              ],
            })),
            (G[49] = eg),
            (G[50] = A),
            (G[51] = I),
            (G[52] = U))
          : (U = G[52]),
        G[53] !== V ||
        G[54] !== ee ||
        G[55] !== ei ||
        G[56] !== eh ||
        G[57] !== eo ||
        G[58] !== Z ||
        G[59] !== W ||
        G[60] !== ed
          ? ((F =
              !W &&
              (0, a.jsxs)(a.Fragment, {
                children: [
                  (0, a.jsx)("p", {
                    className: "text-xs text-secondary",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.sftpPasswordNote",
                      defaultMessage: "Passwords are shown once when generated. Copy them immediately.",
                    }),
                  }),
                  (0, a.jsxs)("div", {
                    className: "mt-1 flex flex-col items-start gap-4 border-t border-subtle pt-4",
                    children: [
                      (0, a.jsxs)("div", {
                        className: "flex flex-col gap-1",
                        children: [
                          (0, a.jsx)("h3", {
                            className: "text-sm font-semibold",
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.passwordTitle",
                              defaultMessage: "Generate password",
                            }),
                          }),
                          (0, a.jsx)("p", {
                            className: "text-xs text-secondary",
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.passwordDescription",
                              defaultMessage: "Generate a password for SFTP access. You will only see it once.",
                            }),
                          }),
                        ],
                      }),
                      (0, a.jsx)(D, {
                        size: "dialog",
                        loading: eo.isPending,
                        disabled: eh || ed.isPending,
                        onClick: () => {
                          ;(et(null),
                            ea("idle"),
                            ed.reset(),
                            eo.mutate(void 0, {
                              onError: (e) => T(Z, "sftp_password", e),
                              onSuccess: (e) => {
                                ;(et(e.password), ei())
                              },
                            }))
                        },
                        children: (0, a.jsx)(u.A, {
                          id: "merchantSettings.resetPassword",
                          defaultMessage: "Generate password",
                        }),
                      }),
                      null != ee &&
                        (0, a.jsxs)("div", {
                          className: "flex flex-col gap-2",
                          children: [
                            (0, a.jsx)("code", { className: "break-all select-text", children: ee }),
                            (0, a.jsx)(ep.i, {
                              variant: "secondaryAction",
                              ariaLabel: V.formatMessage(ev.copyPassword),
                              buttonText: V.formatMessage(ev.copyPassword),
                              onCopy: () => em(ee),
                            }),
                          ],
                        }),
                    ],
                  }),
                ],
              })),
            (G[53] = V),
            (G[54] = ee),
            (G[55] = ei),
            (G[56] = eh),
            (G[57] = eo),
            (G[58] = Z),
            (G[59] = W),
            (G[60] = ed),
            (G[61] = F))
          : (F = G[61]),
        G[62] !== V ||
        G[63] !== Q ||
        G[64] !== ei ||
        G[65] !== eh ||
        G[66] !== eo ||
        G[67] !== Z ||
        G[68] !== W ||
        G[69] !== ed
          ? ((L =
              W &&
              (0, a.jsxs)("form", {
                className: "mt-1 flex flex-col items-start gap-3 border-t border-subtle pt-4",
                onSubmit: (e) => {
                  ;(e.preventDefault(),
                    eo.reset(),
                    ed.mutate(void 0, {
                      onError: (e) => T(Z, "sftp_ssh_key", e),
                      onSuccess: () => {
                        ;(et(null), X(""), ei())
                      },
                    }))
                },
                children: [
                  (0, a.jsxs)("div", {
                    className: "flex flex-col gap-1",
                    children: [
                      (0, a.jsx)("h3", {
                        className: "text-sm font-semibold",
                        children: (0, a.jsx)(u.A, {
                          id: "merchantSettings.sshKeysTitle",
                          defaultMessage: "Set SSH public keys",
                        }),
                      }),
                      (0, a.jsx)("p", {
                        className: "text-xs text-secondary",
                        children: (0, a.jsx)(u.A, {
                          id: "merchantSettings.sshKeysReplacementDescription",
                          defaultMessage:
                            "Paste up to 10 OpenSSH public keys, one per line. Saving replaces all existing keys and disables password authentication. Include every key that should retain access.",
                        }),
                      }),
                    ],
                  }),
                  (0, a.jsxs)("label", {
                    className: "flex w-full flex-col gap-1 text-sm font-medium",
                    children: [
                      (0, a.jsx)(u.A, { id: "merchantSettings.sshKeys", defaultMessage: "SSH public keys" }),
                      (0, a.jsx)(j.TM, {
                        variant: "code",
                        name: "sftp-public-key",
                        disabled: eh || ed.isPending || eo.isPending,
                        placeholder: V.formatMessage({
                          id: "merchantSettings.sshKeyPlaceholder",
                          defaultMessage: "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQ...",
                        }),
                        value: Q,
                        required: !0,
                        onChange: (e) => {
                          ;(X(e.target.value), ed.reset())
                        },
                      }),
                      (0, a.jsx)("p", {
                        className: "mt-1.5 text-xs font-normal text-secondary",
                        children: (0, a.jsx)(u.A, {
                          id: "merchantSettings.sshKeysHelp",
                          defaultMessage:
                            "Paste up to 10 public keys, one per line. Keep the matching private keys in your SFTP clients.",
                        }),
                      }),
                    ],
                  }),
                  (0, a.jsx)(D, {
                    type: "submit",
                    size: "dialog",
                    loading: ed.isPending,
                    disabled: eh || !Q.trim() || eo.isPending,
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.replaceKeys",
                      defaultMessage: "Replace SSH keys",
                    }),
                  }),
                ],
              })),
            (G[62] = V),
            (G[63] = Q),
            (G[64] = ei),
            (G[65] = eh),
            (G[66] = eo),
            (G[67] = Z),
            (G[68] = W),
            (G[69] = ed),
            (G[70] = L))
          : (L = G[70]),
        G[71] !== ed.isSuccess
          ? ((q =
              ed.isSuccess &&
              (0, a.jsx)("p", {
                role: "status",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.keysSaved",
                  defaultMessage: "SSH public keys saved",
                }),
              })),
            (G[71] = ed.isSuccess),
            (G[72] = q))
          : (q = G[72]),
        G[73] !== es
          ? ((z =
              "copied" === es &&
              (0, a.jsx)("p", {
                role: "status",
                children: (0, a.jsx)(u.A, { id: "merchantSettings.copied", defaultMessage: "Copied" }),
              })),
            (G[73] = es),
            (G[74] = z))
          : (z = G[74]),
        G[75] !== es
          ? ((B =
              "failed" === es &&
              (0, a.jsx)("p", {
                role: "alert",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.copyError",
                  defaultMessage: "Couldn\u2019t copy. Select and copy the value manually.",
                }),
              })),
            (G[75] = es),
            (G[76] = B))
          : (B = G[76]),
        G[77] !== b ||
        G[78] !== U ||
        G[79] !== F ||
        G[80] !== L ||
        G[81] !== q ||
        G[82] !== z ||
        G[83] !== B ||
        G[84] !== y
          ? ((O = (0, a.jsxs)(a.Fragment, { children: [y, b, U, F, L, q, z, B] })),
            (G[77] = b),
            (G[78] = U),
            (G[79] = F),
            (G[80] = L),
            (G[81] = q),
            (G[82] = z),
            (G[83] = B),
            (G[84] = y),
            (G[85] = O))
          : (O = G[85]),
        O
      )
    }
    function eS(e) {
      return (0, a.jsx)(x.$, { ...e, color: "ghostActive", size: "iconCircleSm" })
    }
    let ev = (0, q.YK)({
      copyPassword: { id: "merchantSettings.copyPassword", defaultMessage: "Copy password" },
      host: { id: "merchantSettings.host", defaultMessage: "Host" },
      username: { id: "merchantSettings.username", defaultMessage: "Username" },
      root_path: { id: "merchantSettings.root", defaultMessage: "Upload path" },
      port: { id: "merchantSettings.port", defaultMessage: "Port" },
    })
    var ew = s("dnF3"),
      eN = s("NXhR"),
      eA = s("OXR4"),
      eM = s("NoEg"),
      eC = s("iSMw"),
      ek = s("U5No")
    function eR(e) {
      let t,
        s,
        r,
        o,
        m,
        g,
        p,
        y,
        _,
        b,
        S,
        v,
        w,
        N,
        A,
        M,
        C,
        k,
        T = (0, n.c)(171),
        { feedId: I } = e,
        U = (0, c.A)(),
        { accountId: F, userId: D } = (0, f.As)(),
        E = (0, l.jE)()
      T[0] !== F || T[1] !== I || T[2] !== D
        ? ((t = { accountId: F, userId: D, feedId: I }), (T[0] = F), (T[1] = I), (T[2] = D), (T[3] = t))
        : (t = T[3])
      let L = t,
        q = (0, d.useRef)(!1),
        [z, B] = (0, d.useState)(null),
        [O, G] = (0, d.useState)(""),
        [H, K] = (0, d.useState)("once")
      T[4] === Symbol.for("react.memo_cache_sentinel") ? ((s = []), (T[4] = s)) : (s = T[4])
      let [V, $] = (0, d.useState)(s),
        [Y, Z] = (0, d.useState)(!1),
        [W, J] = (0, d.useState)("csv.gz"),
        [Q, X] = (0, d.useState)(!1),
        ee = (0, d.useRef)(null),
        es = (0, d.useRef)(null)
      ;(T[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = () => () => es.current?.abort()), (o = []), (T[5] = r), (T[6] = o))
        : ((r = T[5]), (o = T[6])),
        (0, d.useEffect)(r, o),
        T[7] !== O
          ? ((g = O.trim()),
            (m = URL.canParse(g) && "https:" === new URL(g).protocol),
            (T[7] = O),
            (T[8] = m),
            (T[9] = g))
          : ((m = T[8]), (g = T[9])))
      let ea = m
      T[10] !== V ? ((p = Object.fromEntries(V.filter(eI).map(eP))), (T[10] = V), (T[11] = p)) : (p = T[11])
      let en = p,
        el = null != z || !Y,
        er = null == z ? en : void 0,
        ei = null == z ? g : void 0,
        eo = null == z ? "hosted_url" : "file_upload"
      T[12] !== Y ||
      T[13] !== I ||
      T[14] !== eo ||
      T[15] !== z ||
      T[16] !== W ||
      T[17] !== el ||
      T[18] !== L ||
      T[19] !== er ||
      T[20] !== ei
        ? ((y = {
            mutationFn: async () => {
              if (null == I) throw Error("No merchant selected")
              es.current = new AbortController()
              let e = es.current.signal,
                t =
                  null == z
                    ? null
                    : await (0, eC.gN)(z, void 0, void 0, e).catch((t) => {
                        throw (
                          e.aborted || R(L, "file_validate", t instanceof eC.tx ? "invalid_jsonl" : "invalid_input"),
                          t
                        )
                      })
              return (
                e.throwIfAborted(),
                h.Request.safePost("/shopping/feeds/{feed_id}/validate", {
                  parameters: { path: { feed_id: I } },
                  signal: e,
                  requestBody: {
                    source: eo,
                    source_url: ei,
                    file_name: z?.name,
                    sample_rows: t?.sampleRows,
                    file_format_hint: t?.fileFormatHint ?? (Y ? W : void 0),
                    sample_limit: 100,
                    headers: er,
                    require_supported_filename: el,
                  },
                }).catch(P(L, null == z ? "hosted_validate" : "file_validate", e))
              )
            },
            gcTime: 0,
          }),
          (T[12] = Y),
          (T[13] = I),
          (T[14] = eo),
          (T[15] = z),
          (T[16] = W),
          (T[17] = el),
          (T[18] = L),
          (T[19] = er),
          (T[20] = ei),
          (T[21] = y))
        : (y = T[21])
      let ec = (0, i.n)(y)
      T[22] !== ec.data || T[23] !== ec.isSuccess
        ? ((_ = ec.isSuccess && (0, ek.i)(ec.data)), (T[22] = ec.data), (T[23] = ec.isSuccess), (T[24] = _))
        : (_ = T[24])
      let eu = _
      T[25] !== F ||
      T[26] !== I ||
      T[27] !== eo ||
      T[28] !== z ||
      T[29] !== H ||
      T[30] !== E ||
      T[31] !== en ||
      T[32] !== el ||
      T[33] !== L ||
      T[34] !== er ||
      T[35] !== ei ||
      T[36] !== g ||
      T[37] !== D ||
      T[38] !== eu
        ? ((b = {
            mutationFn: async () => {
              if (null == I) throw Error("No merchant selected")
              if (!eu) throw Error("Validate the selected source before submitting")
              es.current = new AbortController()
              let e = es.current.signal
              if (null == z && "once" !== H)
                return (
                  await h.Request.safePost("/shopping/feeds/{feed_id}/schedule", {
                    parameters: { path: { feed_id: I } },
                    requestBody: { frequency: H, feed_type: "snapshot", source_url: g, headers: en, enabled: !0 },
                    signal: e,
                  }).catch(P(L, "hosted_schedule", e)),
                  "scheduled"
                )
              let t = await h.Request.safePost("/shopping/feeds/{feed_id}/runs", {
                parameters: { path: { feed_id: I } },
                requestBody: {
                  source: eo,
                  feed_type: "snapshot",
                  file_name: z?.name,
                  source_url: ei,
                  headers: er,
                  require_supported_filename: el,
                },
                signal: e,
              }).catch(P(L, null == z ? "hosted_run_create" : "file_run_create", e))
              if ((e.throwIfAborted(), null != z)) {
                if (!t.upload_url)
                  throw (R(L, "file_transfer", "service_unavailable"), Error("Missing feed upload URL"))
                let s = z.size >= 0x40000000 ? 0x2000000 : 8388608
                try {
                  await new ew.wG(t.upload_url).uploadData(z, {
                    blockSize: s,
                    maxSingleShotSize: s,
                    concurrency: 4,
                    abortSignal: e,
                    blobHTTPHeaders: z.type ? { blobContentType: z.type } : void 0,
                  })
                } catch (t) {
                  throw (
                    e.aborted ||
                      (t instanceof Error && "AbortError" === t.name) ||
                      R(
                        L,
                        "file_transfer",
                        (function (e) {
                          if ("object" != typeof e || null == e) return "request_failed"
                          if ("statusCode" in e && "number" == typeof e.statusCode && e.statusCode >= 100) {
                            let t = e.statusCode
                            return 401 === t || 403 === t
                              ? "access_denied"
                              : 429 === t
                                ? "rate_limited"
                                : t >= 500 && t < 600
                                  ? "service_unavailable"
                                  : "request_failed"
                          }
                          return "code" in e &&
                            "string" == typeof e.code &&
                            [
                              "REQUEST_SEND_ERROR",
                              "ECONNRESET",
                              "ECONNREFUSED",
                              "ENETUNREACH",
                              "ENOTFOUND",
                              "ETIMEDOUT",
                              "EAI_AGAIN",
                              "EHOSTUNREACH",
                            ].includes(e.code)
                            ? "network"
                            : "request_failed"
                        })(t),
                      ),
                    t
                  )
                }
                ;(e.throwIfAborted(), R(L, "file_transfer", null))
              }
              return (
                e.throwIfAborted(),
                await h.Request.safePost("/shopping/feeds/{feed_id}/runs/{run_id}/submit", {
                  parameters: { path: { feed_id: I, run_id: ed(t.run_id) }, query: { feed_type: "snapshot" } },
                  signal: e,
                }).catch(P(L, "feed_submit", e)),
                await E.invalidateQueries({ queryKey: ["merchant-runs", D, F, I] }),
                "submitted"
              )
            },
            gcTime: 0,
          }),
          (T[25] = F),
          (T[26] = I),
          (T[27] = eo),
          (T[28] = z),
          (T[29] = H),
          (T[30] = E),
          (T[31] = en),
          (T[32] = el),
          (T[33] = L),
          (T[34] = er),
          (T[35] = ei),
          (T[36] = g),
          (T[37] = D),
          (T[38] = eu),
          (T[39] = b))
        : (b = T[39])
      let em = (0, i.n)(b),
        ef = em.isPending || ec.isPending
      if (
        T[40] !== Y ||
        T[41] !== ef ||
        T[42] !== I ||
        T[43] !== z ||
        T[44] !== Q ||
        T[45] !== H ||
        T[46] !== V ||
        T[47] !== W ||
        T[48] !== U ||
        T[49] !== L ||
        T[50] !== em ||
        T[51] !== g ||
        T[52] !== O ||
        T[53] !== ea ||
        T[54] !== ec ||
        T[55] !== eu
      ) {
        let e,
          t,
          s,
          n,
          l,
          r,
          i,
          o,
          d,
          c,
          m,
          f,
          h,
          p,
          y,
          _,
          b,
          C,
          k,
          P,
          F,
          D,
          E,
          en,
          el,
          er,
          ei,
          eo,
          ed,
          eh,
          eg,
          ep,
          ey,
          eb,
          ej,
          eS,
          ev,
          ew,
          eC,
          ek = function (e) {
            let t = "file" === e ? null != z : null == z,
              s = "file" === e ? null != z : ea
            return (0, a.jsxs)("div", {
              className: "flex flex-col gap-4",
              role: "group",
              "aria-label":
                "file" === e
                  ? U.formatMessage({ id: "merchantSettings.submitTitle", defaultMessage: "Manual upload" })
                  : U.formatMessage({ id: "merchantSettings.hostedUrlTitle", defaultMessage: "Hosted URL" }),
              children: [
                null == I &&
                  (0, a.jsx)("p", {
                    className: "text-sm text-caution select-none",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.selectBeforeSubmit",
                      defaultMessage: "Select a merchant above before validating or submitting a feed",
                    }),
                  }),
                t &&
                  s &&
                  ec.isIdle &&
                  (0, a.jsx)("p", {
                    className: "text-sm text-secondary select-none",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.validationRequired",
                      defaultMessage:
                        "Validate this source before submitting or scheduling it. Fix any reported errors, then validate again.",
                    }),
                  }),
                (0, a.jsxs)("div", {
                  className: "flex flex-wrap gap-3",
                  children: [
                    (0, a.jsx)(x.$, {
                      color: "primary",
                      size: "dialog",
                      loading: t && em.isPending,
                      disabled: null == I || !t || !s || ef || !eu,
                      onClick: () => em.mutate(),
                      children: (0, a.jsx)(u.A, { id: "merchantSettings.submit", defaultMessage: "Submit feed" }),
                    }),
                    (0, a.jsx)(x.$, {
                      color: "outlineCard",
                      size: "dialog",
                      loading: t && ec.isPending,
                      disabled: null == I || !t || !s || ef,
                      onClick: () => ec.mutate(),
                      children: (0, a.jsx)(u.A, { id: "merchantSettings.validate", defaultMessage: "Validate" }),
                    }),
                    t &&
                      ef &&
                      (0, a.jsx)(x.$, {
                        color: "outlineCard",
                        size: "actionSm",
                        onClick: () => es.current?.abort(),
                        children: (0, a.jsx)(u.A, { id: "merchantSettings.cancel", defaultMessage: "Cancel" }),
                      }),
                  ],
                }),
                t &&
                  (0, a.jsxs)(a.Fragment, {
                    children: [
                      em.isSuccess &&
                        (0, a.jsx)("p", {
                          role: "status",
                          children:
                            "scheduled" === em.data
                              ? (0, a.jsx)(u.A, {
                                  id: "merchantSettings.scheduled",
                                  defaultMessage: "Feed schedule saved",
                                })
                              : (0, a.jsx)(u.A, {
                                  id: "merchantSettings.submitted",
                                  defaultMessage: "Submission received. Processing will begin shortly.",
                                }),
                        }),
                      em.isError &&
                        (0, a.jsx)("p", {
                          className: "text-danger",
                          role: "alert",
                          children: (0, a.jsx)(u.A, {
                            id: "merchantSettings.submissionError",
                            defaultMessage: "The feed request did not complete. Check your input and try again.",
                          }),
                        }),
                      ec.isError && (0, a.jsx)(eM.FeedValidationError, { error: ec.error, source: e }),
                      ec.data && (0, a.jsx)(eM.FeedValidationReport, { report: ec.data }),
                    ],
                  }),
              ],
            })
          },
          eR = ef || null != z
        ;((A = "flex min-w-0 flex-col gap-5"),
          T[62] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(u.A, { id: "merchantSettings.submitTitle", defaultMessage: "Manual upload" })),
              (T[62] = e))
            : (e = T[62]),
          T[63] !== em || T[64] !== ec
            ? ((t = () => {
                ;(ec.reset(), em.reset())
              }),
              (T[63] = em),
              (T[64] = ec),
              (T[65] = t))
            : (t = T[65]),
          T[66] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(u.A, { id: "merchantSettings.file", defaultMessage: "Upload a file" })), (T[66] = s))
            : (s = T[66]),
          T[67] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsxs)("span", {
                className: "flex flex-col gap-1",
                children: [
                  s,
                  (0, a.jsx)("span", {
                    className: "text-xs font-normal text-secondary",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.fileHelp",
                      defaultMessage: "Upload a compressed feed file from your device.",
                    }),
                  }),
                ],
              })),
              (T[67] = n))
            : (n = T[67]),
          T[68] !== U
            ? ((l = U.formatMessage({ id: "merchantSettings.file", defaultMessage: "Upload a file" })),
              (T[68] = U),
              (T[69] = l))
            : (l = T[69]),
          T[70] !== L
            ? ((r = (e) => {
                let t = e.target.files?.[0] ?? null,
                  s = null != t && t.size > 0x200000000 ? "file_too_large" : null,
                  a = null == t || /\.(csv|jsonl)\.gz$/i.test(t.name) ? s : "unsupported_file_type",
                  n = null != a
                ;(null != t && R(L, "file_select", a),
                  X(n),
                  B(n ? null : t),
                  n ? (e.target.value = "") : null != t && G(""))
              }),
              (T[70] = L),
              (T[71] = r))
            : (r = T[71]),
          T[72] !== l || T[73] !== r
            ? ((i = (0, a.jsxs)("label", {
                className: "flex flex-col gap-6 text-sm font-semibold",
                children: [
                  n,
                  (0, a.jsx)("input", {
                    ref: ee,
                    className:
                      "w-full rounded-md border border-subtle bg-surface-card px-3 py-2 text-sm font-normal file:me-4 file:rounded-md file:border-0 file:bg-secondary-soft file:px-3 file:py-2 file:text-sm file:font-medium file:text-default",
                    name: "feed-file",
                    "aria-label": l,
                    type: "file",
                    accept: ".csv.gz,.jsonl.gz",
                    onChange: r,
                  }),
                ],
              })),
              (T[72] = l),
              (T[73] = r),
              (T[74] = i))
            : (i = T[74]),
          T[75] !== Q
            ? ((o =
                Q &&
                (0, a.jsx)("p", {
                  className: "text-danger",
                  role: "alert",
                  children: (0, a.jsx)(u.A, {
                    id: "merchantSettings.fileError",
                    defaultMessage: "Choose a supported compressed feed file no larger than 8 GB",
                  }),
                })),
              (T[75] = Q),
              (T[76] = o))
            : (o = T[76]),
          T[77] !== ef || T[78] !== t || T[79] !== i || T[80] !== o
            ? ((d = (0, a.jsxs)("fieldset", {
                disabled: ef,
                className: "flex flex-col gap-4",
                onChange: t,
                children: [i, o],
              })),
              (T[77] = ef),
              (T[78] = t),
              (T[79] = i),
              (T[80] = o),
              (T[81] = d))
            : (d = T[81]),
          (M = (0, a.jsxs)(e_, { title: e, children: [d, ek("file")] })),
          (S = e_),
          T[82] === Symbol.for("react.memo_cache_sentinel")
            ? ((v = (0, a.jsx)(u.A, { id: "merchantSettings.hostedUrlTitle", defaultMessage: "Hosted URL" })),
              (T[82] = v))
            : (v = T[82]),
          T[83] !== em || T[84] !== ec
            ? ((c = () => {
                ;(ec.reset(), em.reset())
              }),
              (T[83] = em),
              (T[84] = ec),
              (T[85] = c))
            : (c = T[85]),
          T[86] === Symbol.for("react.memo_cache_sentinel")
            ? ((m = (0, a.jsx)(u.A, { id: "merchantSettings.url", defaultMessage: "Provide a hosted URL" })),
              (T[86] = m))
            : (m = T[86]),
          T[87] === Symbol.for("react.memo_cache_sentinel")
            ? ((f = (0, a.jsxs)("span", {
                className: "flex flex-col gap-1",
                children: [
                  m,
                  (0, a.jsx)("span", {
                    className: "text-xs font-normal text-secondary",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.urlHelp",
                      defaultMessage: "Use this if your feed is already hosted online.",
                    }),
                  }),
                ],
              })),
              (T[87] = f))
            : (f = T[87]),
          T[88] !== U
            ? ((h = U.formatMessage({ id: "merchantSettings.hostedUrlLabel", defaultMessage: "Hosted URL" })),
              (T[88] = U),
              (T[89] = h))
            : (h = T[89]),
          T[90] !== U
            ? ((p = U.formatMessage({
                id: "merchantSettings.urlPlaceholder",
                defaultMessage: "https://example.com/catalog.jsonl.gz",
              })),
              (T[90] = U),
              (T[91] = p))
            : (p = T[91]),
          T[92] !== L || T[93] !== g || T[94] !== ea
            ? ((y = () => {
                ;(q.current && g && R(L, "hosted_url", ea ? null : "invalid_url"), (q.current = !1))
              }),
              (T[92] = L),
              (T[93] = g),
              (T[94] = ea),
              (T[95] = y))
            : (y = T[95]),
          T[96] === Symbol.for("react.memo_cache_sentinel")
            ? ((_ = (e) => {
                ;((q.current = !0), G(e.target.value), B(null), ee.current && (ee.current.value = ""), X(!1))
              }),
              (T[96] = _))
            : (_ = T[96]),
          T[97] !== h || T[98] !== p || T[99] !== y || T[100] !== O
            ? ((b = (0, a.jsxs)("label", {
                className: "flex flex-col gap-6 text-sm font-semibold",
                children: [
                  f,
                  (0, a.jsx)(j.pd, {
                    variant: "default",
                    name: "feed-url",
                    "aria-label": h,
                    placeholder: p,
                    type: "url",
                    value: O,
                    onBlur: y,
                    onChange: _,
                  }),
                ],
              })),
              (T[97] = h),
              (T[98] = p),
              (T[99] = y),
              (T[100] = O),
              (T[101] = b))
            : (b = T[101]),
          T[102] !== g || T[103] !== ea
            ? ((C =
                g &&
                !ea &&
                (0, a.jsx)("p", {
                  className: "text-danger",
                  role: "alert",
                  children: (0, a.jsx)(u.A, {
                    id: "merchantSettings.https",
                    defaultMessage: "Hosted URL must use HTTPS",
                  }),
                })),
              (T[102] = g),
              (T[103] = ea),
              (T[104] = C))
            : (C = T[104]),
          T[105] === Symbol.for("react.memo_cache_sentinel")
            ? ((k = (0, a.jsx)("h4", {
                className: "text-xs font-semibold uppercase",
                children: (0, a.jsx)(u.A, { id: "merchantSettings.frequency", defaultMessage: "Run frequency" }),
              })),
              (T[105] = k))
            : (k = T[105]),
          T[106] === Symbol.for("react.memo_cache_sentinel")
            ? ((P = (0, a.jsx)("p", {
                className: "text-xs text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.frequencyHelp",
                  defaultMessage: "Choose whether this hosted URL should run once or on a recurring schedule.",
                }),
              })),
              (T[106] = P))
            : (P = T[106]),
          T[107] !== U
            ? ((F = U.formatMessage({ id: "merchantSettings.frequency", defaultMessage: "Run frequency" })),
              (T[107] = U),
              (T[108] = F))
            : (F = T[108]),
          T[109] !== em || T[110] !== ec
            ? ((D = (e) => {
                ;(K(e), "once" !== e && Z(!1), ec.reset(), em.reset())
              }),
              (T[109] = em),
              (T[110] = ec),
              (T[111] = D))
            : (D = T[111]),
          T[112] === Symbol.for("react.memo_cache_sentinel")
            ? ((E = (0, a.jsx)(u.A, { id: "merchantSettings.once", defaultMessage: "Once" })), (T[112] = E))
            : (E = T[112]),
          T[113] !== eR ? ((en = { id: "once", disabled: eR, label: E }), (T[113] = eR), (T[114] = en)) : (en = T[114]),
          T[115] === Symbol.for("react.memo_cache_sentinel")
            ? ((el = (0, a.jsx)(u.A, { id: "merchantSettings.hourly", defaultMessage: "Hourly" })), (T[115] = el))
            : (el = T[115]),
          T[116] !== eR
            ? ((er = { id: "hourly", disabled: eR, label: el }), (T[116] = eR), (T[117] = er))
            : (er = T[117]),
          T[118] === Symbol.for("react.memo_cache_sentinel")
            ? ((ei = (0, a.jsx)(u.A, { id: "merchantSettings.daily", defaultMessage: "Daily" })), (T[118] = ei))
            : (ei = T[118]),
          T[119] !== eR
            ? ((eo = { id: "daily", disabled: eR, label: ei }), (T[119] = eR), (T[120] = eo))
            : (eo = T[120]),
          T[121] !== en || T[122] !== er || T[123] !== eo
            ? ((ed = [en, er, eo]), (T[121] = en), (T[122] = er), (T[123] = eo), (T[124] = ed))
            : (ed = T[124]),
          T[125] !== H || T[126] !== F || T[127] !== D || T[128] !== ed
            ? ((eh = (0, a.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [
                  k,
                  P,
                  (0, a.jsx)(ex.T, {
                    className: "gap-2",
                    size: "actionSm",
                    selectedColor: "segmentedSelected",
                    unselectedColor: "outlineCard",
                    ariaLabel: F,
                    selectedId: H,
                    onSelect: D,
                    options: ed,
                  }),
                ],
              })),
              (T[125] = H),
              (T[126] = F),
              (T[127] = D),
              (T[128] = ed),
              (T[129] = eh))
            : (eh = T[129]),
          T[130] === Symbol.for("react.memo_cache_sentinel")
            ? ((eg = (0, a.jsx)(u.A, {
                id: "merchantSettings.httpHeadersTitle",
                defaultMessage: "Advanced: HTTP headers (optional)",
              })),
              (T[130] = eg))
            : (eg = T[130]),
          T[131] === Symbol.for("react.memo_cache_sentinel")
            ? ((ep = (0, a.jsx)("p", {
                className: "text-xs text-secondary",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.httpHeadersHelp",
                  defaultMessage:
                    "Leave this blank for a public feed URL. If your feed provider requires headers for access, enter them here, for example Authorization: Bearer YOUR_TOKEN. These are HTTP request headers, not column names in your feed.",
                }),
              })),
              (T[131] = ep))
            : (ep = T[131]),
          T[132] !== V
            ? ((ey = () => $([...V, { id: crypto.randomUUID(), name: "", value: "" }])), (T[132] = V), (T[133] = ey))
            : (ey = T[133]),
          T[134] === Symbol.for("react.memo_cache_sentinel")
            ? ((eb = (0, a.jsx)(u.A, { id: "merchantSettings.addHeader", defaultMessage: "Add header" })),
              (T[134] = eb))
            : (eb = T[134]),
          T[135] !== ey
            ? ((ej = (0, a.jsx)("div", {
                children: (0, a.jsx)(x.$, { color: "outlineCard", size: "actionSm", onClick: ey, children: eb }),
              })),
              (T[135] = ey),
              (T[136] = ej))
            : (ej = T[136]),
          T[137] !== V || T[138] !== em || T[139] !== ec
            ? ((eS = V.map((e) =>
                (0, a.jsxs)(
                  "div",
                  {
                    className: "flex items-end gap-2",
                    children: [
                      (0, a.jsxs)("label", {
                        children: [
                          (0, a.jsx)(u.A, { id: "merchantSettings.header", defaultMessage: "Header" }),
                          (0, a.jsx)(j.pd, {
                            variant: "default",
                            name: `header-${e.id}`,
                            value: e.name,
                            onChange: (t) => $(V.map((s) => (s.id === e.id ? { ...s, name: t.target.value } : s))),
                          }),
                        ],
                      }),
                      (0, a.jsxs)("label", {
                        children: [
                          (0, a.jsx)(u.A, { id: "merchantSettings.headerValue", defaultMessage: "Value" }),
                          (0, a.jsx)(j.pd, {
                            variant: "default",
                            name: `value-${e.id}`,
                            type: "password",
                            autoComplete: "off",
                            value: e.value,
                            onChange: (t) => $(V.map((s) => (s.id === e.id ? { ...s, value: t.target.value } : s))),
                          }),
                        ],
                      }),
                      (0, a.jsx)(x.$, {
                        color: "outlineCard",
                        size: "actionSm",
                        onClick: () => {
                          ;($(V.filter((t) => t.id !== e.id)), ec.reset(), em.reset())
                        },
                        children: (0, a.jsx)(u.A, { id: "merchantSettings.remove", defaultMessage: "Remove" }),
                      }),
                    ],
                  },
                  e.id,
                ),
              )),
              (T[137] = V),
              (T[138] = em),
              (T[139] = ec),
              (T[140] = eS))
            : (eS = T[140]),
          T[141] !== ej || T[142] !== eS
            ? ((ev = (0, a.jsxs)(eA.J, {
                collapsible: !0,
                defaultOpen: !1,
                showDivider: !1,
                title: eg,
                children: [ep, ej, eS],
              })),
              (T[141] = ej),
              (T[142] = eS),
              (T[143] = ev))
            : (ev = T[143]),
          T[144] !== Y ||
          T[145] !== ef ||
          T[146] !== H ||
          T[147] !== W ||
          T[148] !== U ||
          T[149] !== em ||
          T[150] !== ec
            ? ((ew =
                "once" === H &&
                (0, a.jsxs)("div", {
                  className: "flex flex-col gap-1",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "relative flex items-center gap-2 text-sm",
                      children: [
                        (0, a.jsx)(eN.S, {
                          id: "allow-without-filename",
                          checked: Y,
                          onCheckedChange: (e) => {
                            ;(Z(e), ec.reset(), em.reset())
                          },
                          disabled: ef,
                        }),
                        (0, a.jsx)("label", {
                          htmlFor: "allow-without-filename",
                          children: (0, a.jsx)(u.A, {
                            id: "merchantSettings.allowFilename",
                            defaultMessage: "Allow URL without supported filename",
                          }),
                        }),
                      ],
                    }),
                    (0, a.jsx)("p", {
                      className: "text-xs text-secondary",
                      children: (0, a.jsx)(u.A, {
                        id: "merchantSettings.allowFilenameHelp",
                        defaultMessage:
                          "Only applies to one-time runs and allows URLs without a supported file extension.",
                      }),
                    }),
                    Y &&
                      (0, a.jsx)(et, {
                        size: "field",
                        showLabel: !0,
                        label: U.formatMessage({
                          id: "merchantSettings.validationFormat",
                          defaultMessage: "Feed file format",
                        }),
                        value: W,
                        disabled: ef,
                        onChange: (e) => {
                          ;(J(e), ec.reset(), em.reset())
                        },
                        options: ["csv.gz", "jsonl.gz", "tsv.gz", "csv", "parquet.gz", "tsv", "parquet"].map(eT),
                      }),
                  ],
                })),
              (T[144] = Y),
              (T[145] = ef),
              (T[146] = H),
              (T[147] = W),
              (T[148] = U),
              (T[149] = em),
              (T[150] = ec),
              (T[151] = ew))
            : (ew = T[151]),
          T[152] !== eh || T[153] !== ev || T[154] !== ew
            ? ((eC = (0, a.jsxs)("div", { className: "flex flex-col gap-3", children: [eh, ev, ew] })),
              (T[152] = eh),
              (T[153] = ev),
              (T[154] = ew),
              (T[155] = eC))
            : (eC = T[155]),
          T[156] !== ef || T[157] !== c || T[158] !== b || T[159] !== C || T[160] !== eC
            ? ((w = (0, a.jsxs)("fieldset", {
                disabled: ef,
                className: "flex flex-col gap-4",
                onChange: c,
                children: [b, C, eC],
              })),
              (T[156] = ef),
              (T[157] = c),
              (T[158] = b),
              (T[159] = C),
              (T[160] = eC),
              (T[161] = w))
            : (w = T[161]),
          (N = ek("hosted_url")),
          (T[40] = Y),
          (T[41] = ef),
          (T[42] = I),
          (T[43] = z),
          (T[44] = Q),
          (T[45] = H),
          (T[46] = V),
          (T[47] = W),
          (T[48] = U),
          (T[49] = L),
          (T[50] = em),
          (T[51] = g),
          (T[52] = O),
          (T[53] = ea),
          (T[54] = ec),
          (T[55] = eu),
          (T[56] = S),
          (T[57] = v),
          (T[58] = w),
          (T[59] = N),
          (T[60] = A),
          (T[61] = M))
      } else ((S = T[56]), (v = T[57]), (w = T[58]), (N = T[59]), (A = T[60]), (M = T[61]))
      return (
        T[162] !== S || T[163] !== v || T[164] !== w || T[165] !== N
          ? ((C = (0, a.jsxs)(S, { title: v, children: [w, N] })),
            (T[162] = S),
            (T[163] = v),
            (T[164] = w),
            (T[165] = N),
            (T[166] = C))
          : (C = T[166]),
        T[167] !== A || T[168] !== M || T[169] !== C
          ? ((k = (0, a.jsxs)("div", { className: A, children: [M, C] })),
            (T[167] = A),
            (T[168] = M),
            (T[169] = C),
            (T[170] = k))
          : (k = T[170]),
        k
      )
    }
    function eT(e) {
      return { value: e, label: e }
    }
    function eP(e) {
      return [e.name.trim(), e.value]
    }
    function eI(e) {
      return e.name.trim()
    }
    let eU = "https://cdn.openai.com/pdf/e5631ed2-f18b-4712-a73f-1410ae280f77/Merchant-Country-Currency-Reference.pdf"
    function eF() {
      let e,
        t,
        s = (0, n.c)(12),
        { accountId: l, userId: r } = (0, f.As)()
      if ((0, o._U)(v.JW, A.p)) {
        let e,
          t = `${r}:${l}`
        return (
          s[0] !== l || s[1] !== t || s[2] !== r
            ? ((e = (0, a.jsx)(eD, { accountId: l, userId: r }, t)), (s[0] = l), (s[1] = t), (s[2] = r), (s[3] = e))
            : (e = s[3]),
          e
        )
      }
      let i = `${r}:${l}`
      return (
        s[4] !== l || s[5] !== r
          ? ((e = (0, a.jsx)(eD, { accountId: l, userId: r })), (s[4] = l), (s[5] = r), (s[6] = e))
          : (e = s[6]),
        s[7] !== l || s[8] !== i || s[9] !== e || s[10] !== r
          ? ((t = (0, a.jsx)(I, { accountId: l, userId: r, children: e }, i)),
            (s[7] = l),
            (s[8] = i),
            (s[9] = e),
            (s[10] = r),
            (s[11] = t))
          : (t = s[11]),
        t
      )
    }
    function eD(e) {
      let t,
        s,
        i,
        o,
        f,
        h,
        g,
        S,
        v,
        A,
        M,
        C,
        k,
        R,
        P,
        I,
        U,
        F,
        E,
        L,
        q,
        z,
        B,
        O,
        G,
        H,
        K,
        V,
        $,
        Y,
        Z,
        W,
        J,
        Q,
        X,
        ee,
        ea,
        en = (0, n.c)(129),
        { accountId: el, userId: er } = e,
        ei = (0, c.A)(),
        [eo, ed] = (0, d.useState)("runs")
      en[0] !== ei
        ? ((t = ei.formatMessage({ id: "merchantSettings.recentRunsTab", defaultMessage: "Recent runs" })),
          (en[0] = ei),
          (en[1] = t))
        : (t = en[1])
      let ec = t
      en[2] !== ei
        ? ((s = ei.formatMessage({ id: "merchantSettings.issuesTab", defaultMessage: "Issues" })),
          (en[2] = ei),
          (en[3] = s))
        : (s = en[3])
      let em = s,
        [ef, eh] = (0, m.ok)(),
        [eg, ep] = (0, d.useState)(""),
        [ex, ey] = (0, d.useState)("newest"),
        [ej, eS] = (0, d.useState)(0),
        [ev, ew] = (0, d.useState)(!1),
        eN = (0, l.jE)()
      en[4] !== el || en[5] !== er
        ? ((i = ["merchant-feeds", er, el]), (en[4] = el), (en[5] = er), (en[6] = i))
        : (i = en[6])
      let eA = i
      en[7] !== eA ? ((o = { queryKey: eA, queryFn: ez, staleTime: 3e4 }), (en[7] = eA), (en[8] = o)) : (o = en[8])
      let {
          data: eM,
          isPending: eC,
          isError: ek,
          error: eT,
          errorUpdatedAt: eP,
          isFetchedAfterMount: eI,
          refetch: eU,
        } = (0, r.I)(o),
        eF = (0, d.useRef)(0)
      ;(en[9] !== el || en[10] !== eT || en[11] !== eP || en[12] !== ek || en[13] !== eI || en[14] !== er
        ? ((f = () => {
            ek && eI && eP !== eF.current && ((eF.current = eP), T({ accountId: el, userId: er }, "merchant_list", eT))
          }),
          (h = [el, er, eT, eP, ek, eI]),
          (en[9] = el),
          (en[10] = eT),
          (en[11] = eP),
          (en[12] = ek),
          (en[13] = eI),
          (en[14] = er),
          (en[15] = f),
          (en[16] = h))
        : ((f = en[15]), (h = en[16])),
        (0, d.useEffect)(f, h),
        en[17] !== eM?.feeds || en[18] !== eM?.feeds.find || en[19] !== ef
          ? ((g = eM?.feeds.find((e) => e.feed_id === ef.get("feed_id"))),
            (en[17] = eM?.feeds),
            (en[18] = eM?.feeds.find),
            (en[19] = ef),
            (en[20] = g))
          : (g = en[20]))
      let eD = g,
        eO = eD?.feed_id ?? null,
        eG = eO ?? "unselected"
      if (
        en[21] !== eM ||
        en[22] !== eT ||
        en[23] !== ei ||
        en[24] !== ek ||
        en[25] !== eC ||
        en[26] !== ej ||
        en[27] !== eU ||
        en[28] !== eg ||
        en[29] !== eO ||
        en[30] !== eh ||
        en[31] !== ex
      ) {
        let e,
          t,
          s,
          n,
          l,
          r,
          i,
          o,
          d = eM?.feeds
            .filter((e) =>
              [e.merchant_name, e.merchant_slug, e.feed_id].some((e) =>
                e.toLowerCase().includes(eg.trim().toLowerCase()),
              ),
            )
            .sort((e, t) =>
              (0, w.E)(ex, "name", "name-desc")
                ? e.merchant_name.localeCompare(t.merchant_name) * ("name" === ex ? 1 : -1)
                : (0, w.E)(ex, "id", "id-desc")
                  ? e.feed_id.localeCompare(t.feed_id) * ("id" === ex ? 1 : -1)
                  : (Date.parse(e.created_at) - Date.parse(t.created_at)) * ("oldest" === ex ? 1 : -1),
            ),
          c = Math.max(1, Math.ceil((d?.length ?? 0) / 10)),
          m = Math.min(ej, c - 1)
        ;(en[43] !== eh
          ? ((e = function (e) {
              eh((t) => {
                let s = new URLSearchParams(t)
                return (null == e ? s.delete("feed_id") : s.set("feed_id", e), s)
              })
            }),
            (en[43] = eh),
            (en[44] = e))
          : (e = en[44]),
          (v = e),
          (I = "h-full overflow-y-auto bg-surface px-6 py-8 text-default"),
          (k = "mx-auto flex w-full max-w-5xl flex-col gap-5"),
          en[45] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)("h1", {
                className: "text-2xl font-semibold select-none",
                children: (0, a.jsx)(u.A, { id: "merchantSettings.title", defaultMessage: "Product feed" }),
              })),
              (en[45] = t))
            : (t = en[45]),
          en[46] === Symbol.for("react.memo_cache_sentinel")
            ? ((R = (0, a.jsxs)("header", {
                className: "flex flex-col gap-2",
                children: [
                  t,
                  (0, a.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.feedSubmissionSubtitle",
                      defaultMessage: "Submit a product feed to keep your catalog up to date",
                    }),
                  }),
                ],
              })),
              (en[46] = R))
            : (R = en[46]),
          en[47] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(u.A, { id: "merchantSettings.feedFormats.title", defaultMessage: "Supported formats" })),
              (en[47] = s))
            : (s = en[47]),
          en[48] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)("li", {
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.feedFormats.manual",
                  defaultMessage: "<method>Manual upload</method>: .jsonl.gz or .csv.gz",
                  values: { method: eq },
                }),
              })),
              (en[48] = n))
            : (n = en[48]),
          en[49] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, a.jsx)("li", {
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.feedFormats.hosted",
                  defaultMessage: "<method>Hosted URL</method>: gzipped JSONL; CSV, TSV or Parquet (gzip optional)",
                  values: { method: eL },
                }),
              })),
              (en[49] = l))
            : (l = en[49]),
          en[50] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsxs)("ul", {
                className: "flex flex-col gap-1",
                children: [
                  n,
                  l,
                  (0, a.jsx)("li", {
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.feedFormats.sftp",
                      defaultMessage: "<method>SFTP</method>: gzipped JSONL; CSV or TSV (gzip optional); Parquet",
                      values: { method: eE },
                    }),
                  }),
                ],
              })),
              (en[50] = r))
            : (r = en[50]),
          en[51] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, a.jsxs)("div", {
                className: "flex flex-col gap-1",
                children: [
                  (0, a.jsx)("p", {
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.feedFormats.parquet",
                      defaultMessage: "Parquet with internal ZSTD compression keeps the .parquet extension",
                    }),
                  }),
                  (0, a.jsx)("p", {
                    children: (0, a.jsx)(u.A, {
                      id: "merchantSettings.feedFormats.sftpSize",
                      defaultMessage:
                        "For SFTP, we recommend splitting large feeds into files of up to 500,000 records and under 500 MB each",
                    }),
                  }),
                ],
              })),
              (en[51] = i))
            : (i = en[51]),
          en[52] === Symbol.for("react.memo_cache_sentinel")
            ? ((o = (0, a.jsx)(y.G, {
                href: "https://developers.openai.com/commerce/specs/file-upload/products",
                initiator: "open_in_browser_bridge",
                underline: "always",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.feedFormats.specifications",
                  defaultMessage: "Feed specifications",
                }),
              })),
              (en[52] = o))
            : (o = en[52]),
          en[53] === Symbol.for("react.memo_cache_sentinel")
            ? ((P = (0, a.jsx)(p.l, {
                variant: "callout",
                layout: "vertical",
                title: s,
                content: (0, a.jsxs)("div", {
                  className: "flex flex-col gap-3",
                  children: [
                    r,
                    i,
                    (0, a.jsxs)("div", {
                      className: "flex flex-wrap gap-3",
                      children: [
                        o,
                        (0, a.jsx)(y.G, {
                          href: "https://developers.openai.com/commerce/specs/file-upload/overview",
                          initiator: "open_in_browser_bridge",
                          underline: "always",
                          children: (0, a.jsx)(u.A, {
                            id: "merchantSettings.feedFormats.uploadGuide",
                            defaultMessage: "Upload guide",
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              })),
              (en[53] = P))
            : (P = en[53]),
          (S = e_),
          en[54] === Symbol.for("react.memo_cache_sentinel")
            ? ((U = (0, a.jsx)(u.A, { id: "merchantSettings.merchants", defaultMessage: "Merchants" })),
              (F = (0, a.jsx)(u.A, {
                id: "merchantSettings.merchantsDescription",
                defaultMessage: "Add a merchant, then select it to configure SFTP access and feed uploads below.",
              })),
              (en[54] = U),
              (en[55] = F))
            : ((U = en[54]), (F = en[55])),
          en[56] !== eC
            ? ((A =
                eC &&
                (0, a.jsx)("p", {
                  role: "status",
                  children: (0, a.jsx)(u.A, {
                    id: "merchantSettings.loading",
                    defaultMessage: "Loading merchants\u2026",
                  }),
                })),
              (en[56] = eC),
              (en[57] = A))
            : (A = en[57]),
          en[58] !== eT || en[59] !== ek || en[60] !== eU
            ? ((M =
                ek &&
                (0, a.jsxs)("div", {
                  className: "flex flex-col items-start gap-3 text-sm text-danger",
                  role: "alert",
                  children: [
                    N.FetchError.hasStatus(eT, 403)
                      ? (0, a.jsx)(u.A, {
                          id: "merchantSettings.workspaceAccessError",
                          defaultMessage:
                            "Merchant settings are unavailable in this workspace. Switch to an eligible workspace using your profile menu, then try again.",
                        })
                      : (0, a.jsx)(u.A, {
                          id: "merchantSettings.loadError",
                          defaultMessage: "Couldn\u2019t load merchants",
                        }),
                    (0, a.jsx)(x.$, {
                      color: "outlineCard",
                      size: "actionSm",
                      onClick: () => void eU(),
                      children: (0, a.jsx)(u.A, { id: "merchantSettings.retry", defaultMessage: "Try again" }),
                    }),
                  ],
                })),
              (en[58] = eT),
              (en[59] = ek),
              (en[60] = eU),
              (en[61] = M))
            : (M = en[61]),
          (C =
            !eC &&
            !ek &&
            (0, a.jsxs)(a.Fragment, {
              children: [
                (0, a.jsxs)("div", {
                  className: "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between",
                  children: [
                    (0, a.jsxs)("div", {
                      className: "min-w-0 flex-1",
                      children: [
                        (0, a.jsx)("h3", {
                          className: "text-sm font-medium",
                          children: (0, a.jsx)(u.A, {
                            id: "merchantSettings.saved",
                            defaultMessage: "Saved merchants",
                          }),
                        }),
                        null != d &&
                          d.length > 0 &&
                          (0, a.jsx)("p", {
                            className: "mt-1 text-xs text-secondary",
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.resultRange",
                              defaultMessage:
                                "Showing {first}-{last} of {count, plural, one {# merchant} other {# merchants}}",
                              values: { first: 10 * m + 1, last: Math.min((m + 1) * 10, d.length), count: d.length },
                            }),
                          }),
                      ],
                    }),
                    null != eM &&
                      eM.feeds.length > 0 &&
                      (0, a.jsxs)("div", {
                        className: "grid min-w-0 gap-2 sm:w-2/3 sm:grid-cols-[minmax(0,1fr)_12rem]",
                        children: [
                          (0, a.jsxs)("label", {
                            className: "flex min-w-0 flex-col gap-1",
                            children: [
                              (0, a.jsx)("span", {
                                className: "text-xs font-medium",
                                children: (0, a.jsx)(u.A, {
                                  id: "merchantSettings.searchLabel",
                                  defaultMessage: "Search merchants",
                                }),
                              }),
                              (0, a.jsx)(j.pd, {
                                variant: "default",
                                leadingControl: (0, a.jsx)(_.QmT, { className: "text-tertiary" }),
                                type: "search",
                                name: "merchant-search",
                                value: eg,
                                onChange: (e) => {
                                  ;(ep(e.target.value), eS(0))
                                },
                                placeholder: ei.formatMessage({
                                  id: "merchantSettings.search",
                                  defaultMessage: "Search by merchant or feed ID",
                                }),
                              }),
                            ],
                          }),
                          (0, a.jsxs)("div", {
                            className: "flex flex-col gap-1",
                            children: [
                              (0, a.jsx)("span", {
                                className: "text-xs font-medium",
                                children: (0, a.jsx)(u.A, { id: "merchantSettings.sort", defaultMessage: "Sort" }),
                              }),
                              (0, a.jsx)(et, {
                                label: ei.formatMessage({ id: "merchantSettings.sort", defaultMessage: "Sort" }),
                                value: ex,
                                onChange: (e) => {
                                  ;(ey(e), eS(0))
                                },
                                options: [
                                  {
                                    value: "newest",
                                    label: (0, a.jsx)(u.A, {
                                      id: "merchantSettings.newest",
                                      defaultMessage: "Newest created",
                                    }),
                                  },
                                  {
                                    value: "oldest",
                                    label: (0, a.jsx)(u.A, {
                                      id: "merchantSettings.oldest",
                                      defaultMessage: "Oldest created",
                                    }),
                                  },
                                  {
                                    value: "name",
                                    label: (0, a.jsx)(u.A, {
                                      id: "merchantSettings.nameAsc",
                                      defaultMessage: "Merchant A\u2013Z",
                                    }),
                                  },
                                  {
                                    value: "name-desc",
                                    label: (0, a.jsx)(u.A, {
                                      id: "merchantSettings.nameDesc",
                                      defaultMessage: "Merchant Z\u2013A",
                                    }),
                                  },
                                  {
                                    value: "id",
                                    label: (0, a.jsx)(u.A, {
                                      id: "merchantSettings.idAsc",
                                      defaultMessage: "Feed ID A\u2013Z",
                                    }),
                                  },
                                  {
                                    value: "id-desc",
                                    label: (0, a.jsx)(u.A, {
                                      id: "merchantSettings.idDesc",
                                      defaultMessage: "Feed ID Z\u2013A",
                                    }),
                                  },
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                  ],
                }),
                d?.length === 0 &&
                  (0, a.jsxs)("div", {
                    className:
                      "flex flex-col gap-1 rounded-md border border-subtle bg-(--color-background-secondary-soft)/40 px-3 py-3 text-sm",
                    children: [
                      (0, a.jsx)("p", {
                        className: "font-medium",
                        children:
                          eM?.feeds.length === 0
                            ? (0, a.jsx)(u.A, {
                                id: "merchantSettings.noMerchants",
                                defaultMessage: "No merchants yet",
                              })
                            : (0, a.jsx)(u.A, {
                                id: "merchantSettings.noSearchResults",
                                defaultMessage: "No merchants match your search",
                              }),
                      }),
                      (0, a.jsx)("p", {
                        className: "text-xs text-secondary",
                        children:
                          eM?.feeds.length === 0
                            ? (0, a.jsx)(u.A, {
                                id: "merchantSettings.noMerchantsHelpWithoutSftp",
                                defaultMessage:
                                  "Add your first merchant to start uploading feeds. You can set up SFTP separately if needed.",
                              })
                            : (0, a.jsx)(u.A, {
                                id: "merchantSettings.noSearchResultsHelp",
                                defaultMessage: "Try a merchant name or feed ID",
                              }),
                      }),
                    ],
                  }),
                null != d &&
                  d.length > 0 &&
                  (0, a.jsxs)("div", {
                    className: "overflow-hidden rounded-lg border border-subtle",
                    children: [
                      (0, a.jsxs)("div", {
                        className:
                          "hidden grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_10rem_auto] gap-3 bg-(--color-background-secondary-soft)/40 px-3 py-2 text-xs font-medium text-secondary sm:grid",
                        children: [
                          (0, a.jsx)("span", {
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.merchantColumn",
                              defaultMessage: "Merchant",
                            }),
                          }),
                          (0, a.jsx)("span", {
                            children: (0, a.jsx)(u.A, { id: "merchantSettings.feedColumn", defaultMessage: "Feed ID" }),
                          }),
                          (0, a.jsx)("span", {
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.createdColumn",
                              defaultMessage: "Created",
                            }),
                          }),
                          (0, a.jsx)("span", {
                            className: "text-end",
                            children: (0, a.jsx)(u.A, {
                              id: "merchantSettings.actionColumn",
                              defaultMessage: "Action",
                            }),
                          }),
                        ],
                      }),
                      (0, a.jsx)("ul", {
                        className: "divide-y divide-border-subtle",
                        children: d
                          ?.slice(10 * m, (m + 1) * 10)
                          .map((e) =>
                            (0, a.jsxs)(
                              "li",
                              {
                                className:
                                  "grid gap-3 px-3 py-3 text-sm sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.3fr)_10rem_auto] sm:items-center",
                                children: [
                                  (0, a.jsx)("div", {
                                    className: "min-w-0",
                                    children: (0, a.jsx)("p", {
                                      className: "truncate font-medium",
                                      children: e.merchant_name,
                                    }),
                                  }),
                                  (0, a.jsx)("p", {
                                    className: "font-mono text-xs break-all text-secondary",
                                    children: e.feed_id,
                                  }),
                                  (0, a.jsx)("p", {
                                    className: "text-xs text-secondary",
                                    children: ei.formatDate(e.created_at, { dateStyle: "medium", timeStyle: "short" }),
                                  }),
                                  (0, a.jsx)("div", {
                                    className: "flex sm:justify-end",
                                    children: (0, a.jsx)(x.$, {
                                      size: "actionSm",
                                      color: "ghostActive",
                                      "aria-pressed": eO === e.feed_id,
                                      onClick: () => v(eO === e.feed_id ? null : e.feed_id),
                                      children:
                                        eO === e.feed_id
                                          ? (0, a.jsx)(u.A, {
                                              id: "merchantSettings.selected",
                                              defaultMessage: "Selected",
                                            })
                                          : (0, a.jsx)(u.A, {
                                              id: "merchantSettings.select",
                                              defaultMessage: "Select",
                                            }),
                                    }),
                                  }),
                                ],
                              },
                              e.feed_id,
                            ),
                          ),
                      }),
                    ],
                  }),
                c > 1 &&
                  (0, a.jsxs)("div", {
                    className: "flex flex-wrap items-center justify-end gap-3 text-xs",
                    children: [
                      (0, a.jsx)(x.$, {
                        color: "outlineCard",
                        size: "actionSm",
                        disabled: 0 === m,
                        onClick: () => eS(m - 1),
                        children: (0, a.jsx)(u.A, { id: "merchantSettings.previous", defaultMessage: "Previous" }),
                      }),
                      (0, a.jsx)(u.A, {
                        id: "merchantSettings.page",
                        defaultMessage: "Page {page} of {count}",
                        values: { page: m + 1, count: c },
                      }),
                      (0, a.jsx)(x.$, {
                        color: "outlineCard",
                        size: "actionSm",
                        disabled: m + 1 >= c,
                        onClick: () => eS(m + 1),
                        children: (0, a.jsx)(u.A, { id: "merchantSettings.next", defaultMessage: "Next" }),
                      }),
                    ],
                  }),
              ],
            })),
          (en[21] = eM),
          (en[22] = eT),
          (en[23] = ei),
          (en[24] = ek),
          (en[25] = eC),
          (en[26] = ej),
          (en[27] = eU),
          (en[28] = eg),
          (en[29] = eO),
          (en[30] = eh),
          (en[31] = ex),
          (en[32] = S),
          (en[33] = v),
          (en[34] = A),
          (en[35] = M),
          (en[36] = C),
          (en[37] = k),
          (en[38] = R),
          (en[39] = P),
          (en[40] = I),
          (en[41] = U),
          (en[42] = F))
      } else
        ((S = en[32]),
          (v = en[33]),
          (A = en[34]),
          (M = en[35]),
          (C = en[36]),
          (k = en[37]),
          (R = en[38]),
          (P = en[39]),
          (I = en[40]),
          (U = en[41]),
          (F = en[42]))
      ;(en[62] !== ev || en[63] !== eA || en[64] !== eN || en[65] !== v
        ? ((E =
            ev &&
            (0, a.jsx)(eB, {
              onClose: () => ew(!1),
              onCreated: async (e) => {
                ;(eN.setQueryData(eA, (t) => ({ feeds: [...(t?.feeds ?? []), e] })),
                  v(e.feed_id),
                  ew(!1),
                  await eN.invalidateQueries({ queryKey: eA }))
              },
            })),
          (en[62] = ev),
          (en[63] = eA),
          (en[64] = eN),
          (en[65] = v),
          (en[66] = E))
        : (E = en[66]),
        en[67] !== ev
          ? ((L =
              !ev &&
              (0, a.jsx)("div", {
                children: (0, a.jsx)(D, {
                  size: "dialog",
                  onClick: () => ew(!0),
                  children: (0, a.jsx)(u.A, { id: "merchantSettings.add", defaultMessage: "Add merchant" }),
                }),
              })),
            (en[67] = ev),
            (en[68] = L))
          : (L = en[68]),
        en[69] !== S ||
        en[70] !== A ||
        en[71] !== M ||
        en[72] !== C ||
        en[73] !== E ||
        en[74] !== L ||
        en[75] !== U ||
        en[76] !== F
          ? ((q = (0, a.jsxs)(S, { title: U, description: F, children: [A, M, C, E, L] })),
            (en[69] = S),
            (en[70] = A),
            (en[71] = M),
            (en[72] = C),
            (en[73] = E),
            (en[74] = L),
            (en[75] = U),
            (en[76] = F),
            (en[77] = q))
          : (q = en[77]),
        en[78] !== ek || en[79] !== eC || en[80] !== ef || en[81] !== eD
          ? ((z =
              !eC &&
              !ek &&
              ef.has("feed_id") &&
              !eD &&
              (0, a.jsx)("p", {
                role: "alert",
                children: (0, a.jsx)(u.A, {
                  id: "merchantSettings.unavailableMerchant",
                  defaultMessage:
                    "This merchant is unavailable in the current workspace. Select a merchant from the list.",
                }),
              })),
            (en[78] = ek),
            (en[79] = eC),
            (en[80] = ef),
            (en[81] = eD),
            (en[82] = z))
          : (z = en[82]))
      let eH = eD?.sftp_created_at != null
      ;(en[83] !== eO || en[84] !== eH
        ? ((B = (0, a.jsx)(eb, { feedId: eO, configured: eH })), (en[83] = eO), (en[84] = eH), (en[85] = B))
        : (B = en[85]),
        en[86] !== eO ? ((O = (0, a.jsx)(eR, { feedId: eO })), (en[86] = eO), (en[87] = O)) : (O = en[87]),
        en[88] !== eG || en[89] !== B || en[90] !== O
          ? ((G = (0, a.jsxs)(
              "div",
              {
                className: "grid gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start",
                children: [B, O],
              },
              eG,
            )),
            (en[88] = eG),
            (en[89] = B),
            (en[90] = O),
            (en[91] = G))
          : (G = en[91]),
        en[92] === Symbol.for("react.memo_cache_sentinel")
          ? ((H = (0, a.jsx)(u.A, { id: "merchantSettings.activity", defaultMessage: "Feed activity" })),
            (K = (0, a.jsx)(u.A, {
              id: "merchantSettings.activityDescription",
              defaultMessage: "Track processing progress, review results, and resolve feed issues.",
            })),
            (en[92] = H),
            (en[93] = K))
          : ((H = en[92]), (K = en[93])),
        en[94] !== ei
          ? ((V = ei.formatMessage({ id: "merchantSettings.activityNavigation", defaultMessage: "Feed activity" })),
            (en[94] = ei),
            (en[95] = V))
          : (V = en[95]),
        en[96] !== ec
          ? (($ = { key: "runs", name: ec, panelId: "merchant-feed-runs-panel" }), (en[96] = ec), (en[97] = $))
          : ($ = en[97]),
        en[98] !== em
          ? ((Y = { key: "issues", name: em, panelId: "merchant-feed-issues-panel" }), (en[98] = em), (en[99] = Y))
          : (Y = en[99]),
        en[100] !== $ || en[101] !== Y ? ((Z = [$, Y]), (en[100] = $), (en[101] = Y), (en[102] = Z)) : (Z = en[102]),
        en[103] !== eo || en[104] !== V || en[105] !== Z
          ? ((W = (0, a.jsx)(b.t, { variant: "browse", ariaLabel: V, tabs: Z, selectedKey: eo, onSelect: ed })),
            (en[103] = eo),
            (en[104] = V),
            (en[105] = Z),
            (en[106] = W))
          : (W = en[106]))
      let eK = "runs" === eo ? "merchant-feed-runs-panel" : "merchant-feed-issues-panel",
        eV = "runs" === eo ? "merchant-feed-runs-panel-tab" : "merchant-feed-issues-panel-tab"
      return (
        en[107] !== eo || en[108] !== eG || en[109] !== eO
          ? ((J = "runs" === eo ? (0, a.jsx)(eu, { feedId: eO }, eG) : (0, a.jsx)(es, { feedId: eO }, eG)),
            (en[107] = eo),
            (en[108] = eG),
            (en[109] = eO),
            (en[110] = J))
          : (J = en[110]),
        en[111] !== eK || en[112] !== eV || en[113] !== J
          ? ((Q = (0, a.jsx)("div", {
              id: eK,
              role: "tabpanel",
              "aria-labelledby": eV,
              className: "pt-4",
              children: J,
            })),
            (en[111] = eK),
            (en[112] = eV),
            (en[113] = J),
            (en[114] = Q))
          : (Q = en[114]),
        en[115] !== W || en[116] !== Q
          ? ((X = (0, a.jsxs)(e_, { activity: !0, title: H, description: K, children: [W, Q] })),
            (en[115] = W),
            (en[116] = Q),
            (en[117] = X))
          : (X = en[117]),
        en[118] !== k ||
        en[119] !== R ||
        en[120] !== P ||
        en[121] !== q ||
        en[122] !== z ||
        en[123] !== G ||
        en[124] !== X
          ? ((ee = (0, a.jsxs)("div", { className: k, children: [R, P, q, z, G, X] })),
            (en[118] = k),
            (en[119] = R),
            (en[120] = P),
            (en[121] = q),
            (en[122] = z),
            (en[123] = G),
            (en[124] = X),
            (en[125] = ee))
          : (ee = en[125]),
        en[126] !== I || en[127] !== ee
          ? ((ea = (0, a.jsx)("div", { className: I, children: ee })), (en[126] = I), (en[127] = ee), (en[128] = ea))
          : (ea = en[128]),
        ea
      )
    }
    function eE(e) {
      return (0, a.jsx)("strong", { className: "font-medium", children: e }, "method")
    }
    function eL(e) {
      return (0, a.jsx)("strong", { className: "font-medium", children: e }, "method")
    }
    function eq(e) {
      return (0, a.jsx)("strong", { className: "font-medium", children: e }, "method")
    }
    function ez(e) {
      let { signal: t } = e
      return h.Request.safeGet("/shopping/feeds", { signal: t, expectedErrorStatuses: [403] })
    }
    function eB(e) {
      let t,
        s,
        l,
        r,
        o,
        m,
        p,
        y,
        _,
        b,
        v,
        w,
        A,
        M,
        C,
        k,
        P,
        I,
        U,
        F,
        E,
        L,
        q,
        z,
        B,
        O,
        G,
        H,
        K,
        V,
        $,
        Y,
        Z,
        W,
        J,
        Q = (0, n.c)(95),
        { onCreated: X, onClose: ee } = e,
        et = (0, c.A)(),
        { accountId: es, userId: ea } = (0, f.As)(),
        en = (0, d.useRef)(!1),
        [el, er] = (0, d.useState)("")
      Q[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = ["US"]), (Q[0] = t)) : (t = Q[0])
      let [eo, ed] = (0, d.useState)(t)
      Q[1] === Symbol.for("react.memo_cache_sentinel") ? ((s = []), (Q[1] = s)) : (s = Q[1])
      let [ec, eu] = (0, d.useState)(s),
        em = eo.filter(eK),
        ef = ec.filter(eH),
        eh = em.length > 0 ? "country_invalid" : null,
        eg = 0 === eo.length ? "country_required" : eh,
        ep = null != eg,
        ex = ef.length > 0
      Q[2] !== ep || Q[3] !== ex || Q[4] !== el
        ? ((l = "" !== el.trim() && !ep && !ex), (Q[2] = ep), (Q[3] = ex), (Q[4] = el), (Q[5] = l))
        : (l = Q[5])
      let ey = l
      Q[6] !== eo || Q[7] !== ec || Q[8] !== el
        ? ((r = {
            mutationFn: () =>
              h.Request.safePost("/shopping/feeds", {
                requestBody: { merchant_name: el.trim(), supported_countries: eo, supported_currencies: ec },
              }),
          }),
          (Q[6] = eo),
          (Q[7] = ec),
          (Q[8] = el),
          (Q[9] = r))
        : (r = Q[9])
      let { mutate: e_, isPending: eb, isError: ej, error: eS, reset: ev } = (0, i.n)(r)
      ;(Q[10] !== ev ? ((o = () => ev()), (Q[10] = ev), (Q[11] = o)) : (o = Q[11]),
        Q[12] !== es || Q[13] !== ey || Q[14] !== e_ || Q[15] !== X || Q[16] !== ea
          ? ((m = (e) => {
              ;(e.preventDefault(),
                ey &&
                  e_(void 0, {
                    onSuccess: (e) => void X(e),
                    onError: (e) => T({ accountId: es, userId: ea }, "merchant_create", e),
                  }))
            }),
            (Q[12] = es),
            (Q[13] = ey),
            (Q[14] = e_),
            (Q[15] = X),
            (Q[16] = ea),
            (Q[17] = m))
          : (m = Q[17]),
        Q[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)("h3", {
              className: "text-sm font-medium",
              children: (0, a.jsx)(u.A, { id: "merchantSettings.newMerchant", defaultMessage: "Add merchant" }),
            })),
            (Q[18] = p))
          : (p = Q[18]),
        Q[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, a.jsx)(u.A, { id: "merchantSettings.hideAdd", defaultMessage: "Hide" })), (Q[19] = y))
          : (y = Q[19]),
        Q[20] !== eb || Q[21] !== ee
          ? ((_ = (0, a.jsxs)("div", {
              className: "flex items-center justify-between gap-3",
              children: [
                p,
                (0, a.jsx)(x.$, { color: "ghostActive", size: "actionSm", disabled: eb, onClick: ee, children: y }),
              ],
            })),
            (Q[20] = eb),
            (Q[21] = ee),
            (Q[22] = _))
          : (_ = Q[22]),
        Q[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, a.jsx)(u.A, { id: "merchantSettings.requiredName", defaultMessage: "Merchant name *" })),
            (Q[23] = b))
          : (b = Q[23]),
        Q[24] !== et
          ? ((v = et.formatMessage({ id: "merchantSettings.namePlaceholder", defaultMessage: "Acme Hardware" })),
            (Q[24] = et),
            (Q[25] = v))
          : (v = Q[25]),
        Q[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (e) => er(e.target.value)), (Q[26] = w))
          : (w = Q[26]),
        Q[27] !== el || Q[28] !== v
          ? ((A = (0, a.jsxs)("label", {
              className: "flex flex-col gap-3 text-sm font-medium",
              children: [
                b,
                (0, a.jsx)(j.pd, {
                  variant: "default",
                  name: "merchant-name",
                  placeholder: v,
                  required: !0,
                  value: el,
                  onChange: w,
                }),
              ],
            })),
            (Q[27] = el),
            (Q[28] = v),
            (Q[29] = A))
          : (A = Q[29]),
        Q[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, a.jsx)("h4", {
              className: "text-sm font-semibold",
              children: (0, a.jsx)(u.A, { id: "merchantSettings.feedTargets", defaultMessage: "Feed targets" }),
            })),
            (Q[30] = M))
          : (M = Q[30]),
        Q[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = (0, a.jsx)("p", {
              className: "text-xs text-secondary",
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.feedMarketsReferenceHelp",
                defaultMessage:
                  "Choose target countries and price currencies for this feed. Listed codes do not establish market availability",
              }),
            })),
            (Q[31] = C))
          : (C = Q[31]),
        Q[32] !== et
          ? ((k = et.formatMessage({ id: "merchantSettings.countries", defaultMessage: "Target countries" })),
            (Q[32] = et),
            (Q[33] = k))
          : (k = Q[33]),
        Q[34] !== ev
          ? ((P = (e) => {
              ;((en.current = !0), ed(e), ev())
            }),
            (Q[34] = ev),
            (Q[35] = P))
          : (P = Q[35]),
        Q[36] !== es || Q[37] !== eg || Q[38] !== ea
          ? ((I = () => {
              en.current && (R({ accountId: es, userId: ea }, "merchant_country", eg), (en.current = !1))
            }),
            (Q[36] = es),
            (Q[37] = eg),
            (Q[38] = ea),
            (Q[39] = I))
          : (I = Q[39]),
        Q[40] !== eo || Q[41] !== ep || Q[42] !== eb || Q[43] !== k || Q[44] !== P || Q[45] !== I
          ? ((U = (0, a.jsx)(ei, {
              label: k,
              codes: S.D,
              type: "region",
              value: eo,
              disabled: eb,
              invalid: ep,
              describedBy: "merchant-country-help",
              onChange: P,
              onBlur: I,
            })),
            (Q[40] = eo),
            (Q[41] = ep),
            (Q[42] = eb),
            (Q[43] = k),
            (Q[44] = P),
            (Q[45] = I),
            (Q[46] = U))
          : (U = Q[46]),
        Q[47] === Symbol.for("react.memo_cache_sentinel")
          ? ((F = (0, a.jsx)("strong", {
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.countriesReference",
                defaultMessage: "Select one or more country codes from the <reference>reference list</reference>",
                values: { reference: eG },
              }),
            })),
            (Q[47] = F))
          : (F = Q[47]))
      let ew =
        ep &&
        (0, a.jsx)("p", {
          role: "alert",
          className: "text-danger",
          children:
            0 === eo.length
              ? (0, a.jsx)(u.A, {
                  id: "merchantSettings.countriesSelectionRequired",
                  defaultMessage: "Select at least one target country",
                })
              : (0, a.jsx)(u.A, {
                  id: "merchantSettings.countriesOutsideReference",
                  defaultMessage: "Countries outside the reference: {codes}",
                  values: { codes: em.join(", ") },
                }),
        })
      ;(Q[48] !== ew
        ? ((E = (0, a.jsxs)("div", {
            id: "merchant-country-help",
            className: "text-xs text-secondary",
            children: [F, ew],
          })),
          (Q[48] = ew),
          (Q[49] = E))
        : (E = Q[49]),
        Q[50] !== U || Q[51] !== E
          ? ((L = (0, a.jsxs)("div", { className: "flex min-w-0 flex-col gap-1", children: [U, E] })),
            (Q[50] = U),
            (Q[51] = E),
            (Q[52] = L))
          : (L = Q[52]),
        Q[53] !== et
          ? ((q = et.formatMessage({ id: "merchantSettings.currencies", defaultMessage: "Supported currencies" })),
            (Q[53] = et),
            (Q[54] = q))
          : (q = Q[54]),
        Q[55] !== ev
          ? ((z = (e) => {
              ;(eu(e), ev())
            }),
            (Q[55] = ev),
            (Q[56] = z))
          : (z = Q[56]),
        Q[57] !== ec || Q[58] !== ex || Q[59] !== eb || Q[60] !== q || Q[61] !== z
          ? ((B = (0, a.jsx)(ei, {
              label: q,
              codes: S.I,
              type: "currency",
              value: ec,
              disabled: eb,
              invalid: ex,
              describedBy: "merchant-currency-help",
              onChange: z,
            })),
            (Q[57] = ec),
            (Q[58] = ex),
            (Q[59] = eb),
            (Q[60] = q),
            (Q[61] = z),
            (Q[62] = B))
          : (B = Q[62]),
        Q[63] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (0, a.jsx)("strong", {
              children: (0, a.jsx)(u.A, {
                id: "merchantSettings.currenciesReference",
                defaultMessage:
                  "Optional. Select currencies from the <reference>reference list</reference>, independently of countries",
                values: { reference: eO },
              }),
            })),
            (Q[63] = O))
          : (O = Q[63]))
      let eN =
        ex &&
        (0, a.jsx)("p", {
          role: "alert",
          className: "text-danger",
          children: (0, a.jsx)(u.A, {
            id: "merchantSettings.currenciesOutsideReference",
            defaultMessage: "Currencies outside the reference: {codes}",
            values: { codes: ef.join(", ") },
          }),
        })
      ;(Q[64] !== O || Q[65] !== eN
        ? ((G = (0, a.jsxs)("div", {
            id: "merchant-currency-help",
            className: "text-xs text-secondary",
            children: [O, eN],
          })),
          (Q[64] = O),
          (Q[65] = eN),
          (Q[66] = G))
        : (G = Q[66]),
        Q[67] !== B || Q[68] !== G
          ? ((H = (0, a.jsxs)("div", { className: "flex min-w-0 flex-col gap-1", children: [B, G] })),
            (Q[67] = B),
            (Q[68] = G),
            (Q[69] = H))
          : (H = Q[69]),
        Q[70] !== L || Q[71] !== H
          ? ((K = (0, a.jsxs)("div", { className: "grid gap-3 sm:grid-cols-2", children: [L, H] })),
            (Q[70] = L),
            (Q[71] = H),
            (Q[72] = K))
          : (K = Q[72]),
        Q[73] !== M || Q[74] !== C || Q[75] !== K
          ? ((V = (0, a.jsxs)("div", {
              className: "flex flex-col gap-3 border-t border-subtle pt-4",
              children: [M, C, K],
            })),
            (Q[73] = M),
            (Q[74] = C),
            (Q[75] = K),
            (Q[76] = V))
          : (V = Q[76]),
        Q[77] !== eS || Q[78] !== ej
          ? (($ =
              ej &&
              (0, a.jsx)("p", {
                role: "alert",
                children:
                  eS instanceof N.FetchError &&
                  eS.diagnosticError instanceof g.rX &&
                  "merchant_workspace_analytics_viewer" === eS.diagnosticError.code
                    ? (0, a.jsx)(u.A, {
                        id: "merchantSettings.workspaceAnalyticsViewer",
                        defaultMessage:
                          "To add a merchant, your role in the selected workspace must be standard-user, account-admin, or account-owner. The analytics-viewer role cannot add merchants. Ask a workspace owner or admin to check your role.",
                      })
                    : (0, a.jsx)(u.A, {
                        id: "merchantSettings.createError",
                        defaultMessage: "Couldn\u2019t add the merchant. Check the details and try again.",
                      }),
              })),
            (Q[77] = eS),
            (Q[78] = ej),
            (Q[79] = $))
          : ($ = Q[79]))
      let eA = !ey
      return (
        Q[80] === Symbol.for("react.memo_cache_sentinel")
          ? ((Y = (0, a.jsx)(u.A, { id: "merchantSettings.createMerchant", defaultMessage: "Add merchant" })),
            (Q[80] = Y))
          : (Y = Q[80]),
        Q[81] !== eb || Q[82] !== eA
          ? ((Z = (0, a.jsx)(D, {
              className: "self-start",
              type: "submit",
              size: "dialog",
              loading: eb,
              disabled: eA,
              children: Y,
            })),
            (Q[81] = eb),
            (Q[82] = eA),
            (Q[83] = Z))
          : (Z = Q[83]),
        Q[84] !== eb || Q[85] !== A || Q[86] !== V || Q[87] !== $ || Q[88] !== Z
          ? ((W = (0, a.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-3",
              disabled: eb,
              children: [A, V, $, Z],
            })),
            (Q[84] = eb),
            (Q[85] = A),
            (Q[86] = V),
            (Q[87] = $),
            (Q[88] = Z),
            (Q[89] = W))
          : (W = Q[89]),
        Q[90] !== _ || Q[91] !== W || Q[92] !== o || Q[93] !== m
          ? ((J = (0, a.jsxs)("form", {
              className: "flex flex-col gap-3 rounded-md border border-subtle p-3",
              onChange: o,
              onSubmit: m,
              children: [_, W],
            })),
            (Q[90] = _),
            (Q[91] = W),
            (Q[92] = o),
            (Q[93] = m),
            (Q[94] = J))
          : (J = Q[94]),
        J
      )
    }
    function eO(e) {
      return (0, a.jsx)(
        y.G,
        { href: eU, initiator: "open_in_browser_bridge", underline: "always", children: e },
        "reference",
      )
    }
    function eG(e) {
      return (0, a.jsx)(
        y.G,
        { href: eU, initiator: "open_in_browser_bridge", underline: "always", children: e },
        "reference",
      )
    }
    function eH(e) {
      return !S.I.includes(e)
    }
    function eK(e) {
      return !S.D.includes(e)
    }
  },
  XHnB(e, t, s) {
    s.d(t, {}, { B: "/merchants/settings", p: "4201948282" })
  },
  BSnr(e, t, s) {
    s.d(t, { X: () => r })
    var a = s("alUj"),
      n = s("niyd"),
      l = s("on57")
    let r = Object.assign(
      function (e) {
        let t,
          s,
          r = (0, n.c)(6),
          { children: i, id: o, className: d } = e
        return (
          r[0] !== d ? ((t = (0, l.A)("flex flex-col", d)), (r[0] = d), (r[1] = t)) : (t = r[1]),
          r[2] !== i || r[3] !== o || r[4] !== t
            ? ((s = (0, a.jsx)("section", { id: o, className: t, children: i })),
              (r[2] = i),
              (r[3] = o),
              (r[4] = t),
              (r[5] = s))
            : (s = r[5]),
          s
        )
      },
      {
        Header: function (e) {
          let t,
            s,
            r,
            i,
            o,
            d,
            c,
            u = (0, n.c)(36),
            {
              title: m,
              subtitle: f,
              actions: h,
              actionsAlignment: g,
              className: p,
              size: x,
              showDivider: y,
              titleGap: _,
              spacing: b,
              subtitlePlacement: j,
              subtitleWrap: S,
            } = e,
            v = void 0 === x ? "default" : x,
            w = void 0 === b ? "default" : b,
            N = void 0 === j ? "below-title" : j,
            A = void 0 === S ? "balance" : S,
            M = null != m,
            C = null != f,
            k = null != h,
            R = "compact" === v
          u[0] !== R || u[1] !== v || u[2] !== f || u[3] !== N || u[4] !== A
            ? ((t = f
                ? (0, a.jsx)("div", {
                    className: (0, l.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === A ? "text-balance" : "text-wrap",
                      R && "text-xs leading-4",
                      "overview" === v && "text-settings-overview-subtitle",
                      !R && "overview" !== v && "text-sm leading-[18px]",
                      "below-header" === N && "w-full",
                    ),
                    children: f,
                  })
                : null),
              (u[0] = R),
              (u[1] = v),
              (u[2] = f),
              (u[3] = N),
              (u[4] = A),
              (u[5] = t))
            : (t = u[5])
          let T = t
          if (!M && !C && !k) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)(a.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let P =
              M &&
              (void 0 === y || y) &&
              "overview" !== v &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            I = "below-header" === N ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            U = C && "compact" === w && "pb-2",
            F = C && "compact" !== w && "pb-3",
            D = !C && "overview" === v && "items-center pb-3"
          u[7] !== p ||
          u[8] !== C ||
          u[9] !== R ||
          u[10] !== v ||
          u[11] !== w ||
          u[12] !== U ||
          u[13] !== F ||
          u[14] !== D ||
          u[15] !== P ||
          u[16] !== I
            ? ((s = (0, l.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                P,
                I,
                U,
                F,
                D,
                !C &&
                  "overview" !== v &&
                  (0, l.A)("items-center pb-1.5", "compact" === w ? "min-h-8" : "min-h-toolbar"),
                C && R && "items-center",
                C && !R && "items-start",
                p,
              )),
              (u[7] = p),
              (u[8] = C),
              (u[9] = R),
              (u[10] = v),
              (u[11] = w),
              (u[12] = U),
              (u[13] = F),
              (u[14] = D),
              (u[15] = P),
              (u[16] = I),
              (u[17] = s))
            : (s = u[17])
          let E =
            "none" === (void 0 === _ ? "default" : _)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== E ? ((r = (0, l.A)("flex min-w-0 flex-1 flex-col", E)), (u[18] = E), (u[19] = r)) : (r = u[19]),
            u[20] !== C || u[21] !== v || u[22] !== m
              ? ((i = m
                  ? (0, a.jsx)("div", {
                      className: (0, l.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === v ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === v && "text-sm leading-[18px]",
                        ("large" === v || ("default" === v && C)) && "text-lg",
                        ("base" === v || ("default" === v && !C)) && "text-base",
                      ),
                      children: m,
                    })
                  : null),
                (u[20] = C),
                (u[21] = v),
                (u[22] = m),
                (u[23] = i))
              : (i = u[23]))
          let L = "below-title" === N ? T : null
          ;(u[24] !== r || u[25] !== i || u[26] !== L
            ? ((o = (0, a.jsxs)("div", { className: r, children: [i, L] })),
              (u[24] = r),
              (u[25] = i),
              (u[26] = L),
              (u[27] = o))
            : (o = u[27]),
            u[28] !== h || u[29] !== g
              ? ((d = h
                  ? (0, a.jsx)("div", {
                      className: (0, l.A)("flex items-center gap-2", "end" === g && "self-end"),
                      children: h,
                    })
                  : null),
                (u[28] = h),
                (u[29] = g),
                (u[30] = d))
              : (d = u[30]))
          let q = "below-header" === N ? T : null
          return (
            u[31] !== s || u[32] !== o || u[33] !== d || u[34] !== q
              ? ((c = (0, a.jsxs)("div", { className: s, children: [o, d, q] })),
                (u[31] = s),
                (u[32] = o),
                (u[33] = d),
                (u[34] = q),
                (u[35] = c))
              : (c = u[35]),
            c
          )
        },
        Content: function (e) {
          let t,
            s,
            r = (0, n.c)(5),
            { children: i, className: o } = e
          return (
            r[0] !== o ? ((t = (0, l.A)("flex flex-col gap-1.5", o)), (r[0] = o), (r[1] = t)) : (t = r[1]),
            r[2] !== i || r[3] !== t
              ? ((s = (0, a.jsx)("div", { className: t, children: i })), (r[2] = i), (r[3] = t), (r[4] = s))
              : (s = r[4]),
            s
          )
        },
        Footer: function (e) {
          let t,
            s,
            r = (0, n.c)(6),
            { children: i, className: o, variant: d } = e,
            c =
              "action" === (void 0 === d ? "description" : d)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            r[0] !== o || r[1] !== c
              ? ((t = (0, l.A)("text-balance text-secondary", c, o)), (r[0] = o), (r[1] = c), (r[2] = t))
              : (t = r[2]),
            r[3] !== i || r[4] !== t
              ? ((s = (0, a.jsx)("div", { className: t, children: i })), (r[3] = i), (r[4] = t), (r[5] = s))
              : (s = r[5]),
            s
          )
        },
      },
    )
  },
}
//# sourceMappingURL=380966.ef314aa3f3.js.map
