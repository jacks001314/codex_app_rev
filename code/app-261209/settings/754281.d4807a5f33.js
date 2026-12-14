export const __rspack_esm_ids = [754281]
export const __webpack_modules__ = {
  OXR4(e, t, n) {
    var s = n("alUj"),
      l = n("niyd"),
      a = n("on57"),
      i = n("PTWq"),
      r = n("aBXq")
    n.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            n,
            o,
            c,
            d,
            m,
            u,
            p,
            g = (0, l.c)(29),
            {
              actions: f,
              children: v,
              collapsible: x,
              defaultOpen: h,
              disableContentInlineInset: j,
              count: b,
              id: y,
              onOpenChange: S,
              showDivider: E,
              title: k,
            } = e,
            A = void 0 === h || h,
            w = void 0 === E || E
          g[0] !== f || g[1] !== x
            ? ((t =
                null == f
                  ? null
                  : (0, s.jsx)("span", {
                      className: "flex items-center gap-2",
                      role: "presentation",
                      onClick: (e) => {
                        x && (e.preventDefault(), e.stopPropagation())
                      },
                      onKeyDown: (e) => {
                        x && e.stopPropagation()
                      },
                      children: f,
                    })),
              (g[0] = f),
              (g[1] = x),
              (g[2] = t))
            : (t = g[2])
          let N = t
          ;(g[3] !== x
            ? ((n = x
                ? (0, s.jsx)(i.A, {
                    className:
                      "icon-2xs -rotate-90 transition-transform group-open/section:rotate-0 motion-reduce:transition-none",
                  })
                : null),
              (g[3] = x),
              (g[4] = n))
            : (n = g[4]),
            g[5] !== n || g[6] !== k
              ? ((o = (0, s.jsxs)(s.Fragment, { children: [k, n] })), (g[5] = n), (g[6] = k), (g[7] = o))
              : (o = g[7]))
          let M = o,
            P = x ? "details" : "section"
          g[8] !== x || g[9] !== A || g[10] !== S
            ? ((c = x
                ? {
                    open: A,
                    onToggle: (e) => {
                      S?.(e.currentTarget.open)
                    },
                  }
                : {}),
              (g[8] = x),
              (g[9] = A),
              (g[10] = S),
              (g[11] = c))
            : (c = g[11])
          let C = c,
            _ = x ? "summary" : "div"
          g[12] !== N || g[13] !== b || g[14] !== M || g[15] !== w || g[16] !== _
            ? ((d = (0, s.jsx)(r.u, { action: N, as: _, count: b, showDivider: w, title: M })),
              (g[12] = N),
              (g[13] = b),
              (g[14] = M),
              (g[15] = w),
              (g[16] = _),
              (g[17] = d))
            : (d = g[17])
          let I = !(void 0 !== j && j) && "px-[var(--detail-page-inline-inset,0px)]"
          return (
            g[18] !== I ? ((m = (0, a.A)("flex flex-col gap-1", I)), (g[18] = I), (g[19] = m)) : (m = g[19]),
            g[20] !== v || g[21] !== m
              ? ((u = (0, s.jsx)("div", { className: m, children: v })), (g[20] = v), (g[21] = m), (g[22] = u))
              : (u = g[22]),
            g[23] !== P || g[24] !== y || g[25] !== C || g[26] !== u || g[27] !== d
              ? ((p = (0, s.jsxs)(P, {
                  ...C,
                  id: y,
                  className:
                    "group/section flex flex-col gap-4 [--sectioned-page-leading-inset:var(--detail-page-inline-inset,0px)]",
                  children: [d, u],
                })),
                (g[23] = P),
                (g[24] = y),
                (g[25] = C),
                (g[26] = u),
                (g[27] = d),
                (g[28] = p))
              : (p = g[28]),
            p
          )
        },
      },
    )
  },
  aBXq(e, t, n) {
    var s = n("alUj"),
      l = n("niyd"),
      a = n("on57")
    n.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            n,
            i,
            r,
            o,
            c,
            d,
            m = (0, l.c)(23),
            { action: u, as: p, count: g, size: f, showDivider: v, title: x } = e,
            h = void 0 === p ? "div" : p,
            j = void 0 === f ? "default" : f,
            b = "summary" === h && "cursor-interaction list-none marker:hidden",
            y = (void 0 === v || v) && "border-b border-subtle"
          m[0] !== b || m[1] !== y
            ? ((t = (0, a.A)(
                "flex items-center justify-between gap-3 pe-0.5 pb-2 text-default [padding-inline-start:var(--sectioned-page-leading-inset,0.5rem)]",
                b,
                y,
              )),
              (m[0] = b),
              (m[1] = y),
              (m[2] = t))
            : (t = m[2])
          let S = t
          ;(m[3] !== g || m[4] !== j
            ? ((n =
                null == g
                  ? null
                  : (0, s.jsx)("span", {
                      className: (0, a.A)("text-tertiary", "compact" === j && "text-sm"),
                      children: g,
                    })),
              (m[3] = g),
              (m[4] = j),
              (m[5] = n))
            : (n = m[5]),
            m[6] !== n || m[7] !== x
              ? ((i = (0, s.jsxs)(s.Fragment, { children: [x, n] })), (m[6] = n), (m[7] = x), (m[8] = i))
              : (i = m[8]))
          let E = i,
            k = "summary" === h ? "span" : "h2",
            A = "summary" === h ? "span" : "div",
            w = "compact" === j ? "text-base" : "text-lg"
          return (
            m[9] !== w
              ? ((r = (0, a.A)("flex min-h-7 items-center gap-1.5 leading-6 font-medium", w)), (m[9] = w), (m[10] = r))
              : (r = m[10]),
            m[11] !== k || m[12] !== E || m[13] !== r
              ? ((o = (0, s.jsx)(k, { className: r, children: E })), (m[11] = k), (m[12] = E), (m[13] = r), (m[14] = o))
              : (o = m[14]),
            m[15] !== A || m[16] !== u
              ? ((c = null == u ? null : (0, s.jsx)(A, { className: "shrink-0", children: u })),
                (m[15] = A),
                (m[16] = u),
                (m[17] = c))
              : (c = m[17]),
            m[18] !== h || m[19] !== S || m[20] !== o || m[21] !== c
              ? ((d = (0, s.jsxs)(h, { className: S, "data-slot": "section-header", children: [o, c] })),
                (m[18] = h),
                (m[19] = S),
                (m[20] = o),
                (m[21] = c),
                (m[22] = d))
              : (d = m[22]),
            d
          )
        },
      },
    )
  },
  EShr(e, t, n) {
    var s = n("alUj"),
      l = n("niyd"),
      a = n("JyQW"),
      i = n("on57"),
      r = n("AApV"),
      o = n("ygO2")
    let c = {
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
    function d(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    n.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            n,
            m,
            u,
            p,
            g,
            f,
            v,
            x,
            h,
            j,
            b,
            y,
            S,
            E,
            k = (0, l.c)(72),
            {
              options: A,
              selectedId: w,
              onHover: N,
              onSelect: M,
              size: P,
              className: C,
              buttonClassName: _,
              fullWidth: I,
              wrapLabels: z,
              uniform: $,
              selectedColor: R,
              unselectedColor: T,
              focusRing: L,
              variant: O,
              ariaLabel: U,
              ariaLabelledBy: D,
            } = e
          k[0] !== A ? ((t = void 0 === A ? [] : A), (k[0] = A), (k[1] = t)) : (t = k[1])
          let F = t,
            X = void 0 !== I && I,
            W = void 0 !== z && z,
            H = void 0 === O ? "default" : O,
            Q = (0, r.useRef)(null)
          k[2] !== w ? ((n = (e) => e.id === w), (k[2] = w), (k[3] = n)) : (n = k[3])
          let V = F.findIndex(n)
          k[4] !== F.length || k[5] !== V
            ? ((m =
                -1 === V
                  ? void 0
                  : {
                      "--segmented-form-indicator-width": `${100 / F.length}%`,
                      "--segmented-form-indicator-offset": `${100 * V}%`,
                    }),
              (k[4] = F.length),
              (k[5] = V),
              (k[6] = m))
            : (m = k[6])
          let B = m,
            {
              track: J,
              button: Z,
              defaultSize: q,
              fixedSize: K,
              radius: G,
              selected: Y,
              unselected: ee,
              ring: et,
            } = c[H],
            en = void 0 === G ? "default" : G,
            es = void 0 === Y ? (void 0 === R ? "segmentedSelected" : R) : Y,
            el = void 0 === ee ? (void 0 === T ? "ghost" : T) : ee,
            ea = void 0 === et ? "inset" : et,
            ei = K ?? P ?? (void 0 === q ? "default" : q),
            er = $ ?? ("icon" === ei && F.length > 2)
          if (
            (k[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((u = () => {
                  let e = Q.current
                  if (null == e) return
                  let t = () => {
                    let t = e.querySelector('button[aria-pressed="true"], a[aria-current="page"]')
                    if (null == t) return
                    let n = t.offsetLeft,
                      s = n + t.offsetWidth,
                      l = e.scrollLeft,
                      a = l + e.clientWidth
                    n < l ? (e.scrollLeft = n) : s > a && (e.scrollLeft = s - e.clientWidth)
                  }
                  if ("u" < typeof ResizeObserver) return void t()
                  let n = new ResizeObserver(t)
                  for (let t of (n.observe(e), e.querySelectorAll("button, a"))) n.observe(t)
                  return () => {
                    n.disconnect()
                  }
                }),
                (k[7] = u))
              : (u = k[7]),
            k[8] !== F || k[9] !== w ? ((p = [F, w]), (k[8] = F), (k[9] = w), (k[10] = p)) : (p = k[10]),
            (0, r.useLayoutEffect)(u, p),
            k[11] !== U ||
              k[12] !== D ||
              k[13] !== ei ||
              k[14] !== C ||
              k[15] !== X ||
              k[16] !== B ||
              k[17] !== V ||
              k[18] !== J ||
              k[19] !== H)
          ) {
            let e = "compact" === ei ? { padding: "p-0.5", inset: "inset-0.5" } : { padding: "p-1", inset: "inset-1" }
            ;((g = Q),
              (f = (0, i.A)(
                "relative min-w-0 max-w-full items-center",
                "mode" === H
                  ? [X ? "grid w-full" : "inline-grid", J]
                  : [X ? "flex w-full" : "inline-flex", "hide-scrollbar overflow-x-auto overflow-y-hidden", J],
                "form" === H && e.padding,
                C,
              )),
              (v = "group"),
              (x = U),
              (h = D),
              (j = d),
              (b =
                "form" === H && -1 !== V
                  ? (0, s.jsx)("span", {
                      "aria-hidden": !0,
                      className: (0, i.A)("pointer-events-none absolute z-10 flex forced-colors:hidden", e.inset),
                      style: B,
                      children: (0, s.jsx)("span", {
                        className:
                          "h-full w-(--segmented-form-indicator-width) rounded-full bg-background-segmented-form-selected shadow-md motion-safe:transition-transform motion-safe:duration-basic motion-safe:ease-in-out ltr:translate-x-(--segmented-form-indicator-offset) rtl:-translate-x-(--segmented-form-indicator-offset) dark:shadow-lg-stronger dark:inset-shadow-2xs dark:inset-shadow-border",
                      }),
                    })
                  : null),
              (k[11] = U),
              (k[12] = D),
              (k[13] = ei),
              (k[14] = C),
              (k[15] = X),
              (k[16] = B),
              (k[17] = V),
              (k[18] = J),
              (k[19] = H),
              (k[20] = g),
              (k[21] = f),
              (k[22] = v),
              (k[23] = x),
              (k[24] = h),
              (k[25] = j),
              (k[26] = b))
          } else ((g = k[20]), (f = k[21]), (v = k[22]), (x = k[23]), (h = k[24]), (j = k[25]), (b = k[26]))
          if (
            (k[27] !== H
              ? ((y =
                  "mode" === H
                    ? (0, s.jsx)("span", {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute inset-x-px top-1/2 z-0 h-8.5 -translate-y-1/2 rounded-full bg-background-mode-toggle-track",
                      })
                    : null),
                (k[27] = H),
                (k[28] = y))
              : (y = k[28]),
            k[29] !== _ ||
              k[30] !== Z ||
              k[31] !== ei ||
              k[32] !== L ||
              k[33] !== X ||
              k[34] !== N ||
              k[35] !== M ||
              k[36] !== F ||
              k[37] !== en ||
              k[38] !== ea ||
              k[39] !== es ||
              k[40] !== w ||
              k[41] !== er ||
              k[42] !== el ||
              k[43] !== H ||
              k[44] !== W)
          ) {
            let e
            ;(k[46] !== _ ||
            k[47] !== Z ||
            k[48] !== ei ||
            k[49] !== L ||
            k[50] !== X ||
            k[51] !== N ||
            k[52] !== M ||
            k[53] !== en ||
            k[54] !== ea ||
            k[55] !== es ||
            k[56] !== w ||
            k[57] !== er ||
            k[58] !== el ||
            k[59] !== H ||
            k[60] !== W
              ? ((e = (e) => {
                  let t = e.id === w,
                    n = e.disabled ?? !1,
                    { id: l, label: r, ariaLabel: c, tooltipContent: d, disabled: m, ...u } = e,
                    p = t
                      ? {
                          color: es,
                          className:
                            "border-mode-toggle-selected bg-background-mode-toggle-selected text-mode-toggle-primary shadow-mode-toggle-selected",
                          current: "page",
                        }
                      : {
                          color: el,
                          className:
                            "border-transparent text-mode-toggle-inactive hover:text-mode-toggle-primary focus-visible:text-mode-toggle-primary",
                        },
                    g = {
                      unstyled: "mode" === H,
                      color: p.color,
                      focusRing: L ?? ea,
                      size: ei,
                      radius: en,
                      onPointerEnter: null == N || n ? void 0 : () => N(l),
                      uniform: er,
                      "aria-label": c,
                      disabled: n,
                      className: (0, i.A)(
                        X ? "flex-1 justify-center" : "shrink-0",
                        W && "self-stretch py-2",
                        Z,
                        "mode" === H && [
                          "relative z-10 h-full min-w-0 justify-center rounded-full border px-10 text-sm font-medium @max-lg/header-center-actions:px-2.5",
                          p.className,
                        ],
                        _,
                      ),
                      children:
                        "form" === H || W
                          ? (0, s.jsx)("span", {
                              className: (0, i.A)({
                                "relative z-20": "form" === H,
                                "min-w-0 wrap-anywhere whitespace-normal": W,
                              }),
                              children: r,
                            })
                          : r,
                    },
                    f =
                      null != u.to
                        ? (0, s.jsx)(o.z, { ...u, ...g, "aria-current": p.current }, l)
                        : (0, s.jsx)(o.$, { ...g, onClick: () => M?.(l), "aria-pressed": t }, l)
                  return d ? (0, s.jsx)(a.m, { content: d, children: f }, l) : f
                }),
                (k[46] = _),
                (k[47] = Z),
                (k[48] = ei),
                (k[49] = L),
                (k[50] = X),
                (k[51] = N),
                (k[52] = M),
                (k[53] = en),
                (k[54] = ea),
                (k[55] = es),
                (k[56] = w),
                (k[57] = er),
                (k[58] = el),
                (k[59] = H),
                (k[60] = W),
                (k[61] = e))
              : (e = k[61]),
              (S = F.map(e)),
              (k[29] = _),
              (k[30] = Z),
              (k[31] = ei),
              (k[32] = L),
              (k[33] = X),
              (k[34] = N),
              (k[35] = M),
              (k[36] = F),
              (k[37] = en),
              (k[38] = ea),
              (k[39] = es),
              (k[40] = w),
              (k[41] = er),
              (k[42] = el),
              (k[43] = H),
              (k[44] = W),
              (k[45] = S))
          } else S = k[45]
          return (
            k[62] !== g ||
            k[63] !== f ||
            k[64] !== v ||
            k[65] !== x ||
            k[66] !== h ||
            k[67] !== j ||
            k[68] !== b ||
            k[69] !== y ||
            k[70] !== S
              ? ((E = (0, s.jsxs)("div", {
                  ref: g,
                  className: f,
                  role: v,
                  "aria-label": x,
                  "aria-labelledby": h,
                  onWheel: j,
                  children: [b, y, S],
                })),
                (k[62] = g),
                (k[63] = f),
                (k[64] = v),
                (k[65] = x),
                (k[66] = h),
                (k[67] = j),
                (k[68] = b),
                (k[69] = y),
                (k[70] = S),
                (k[71] = E))
              : (E = k[71]),
            E
          )
        },
      },
    )
  },
  UtcH(e, t, n) {
    var s = n("alUj"),
      l = n("niyd"),
      a = n("MdJ0"),
      i = n("on57"),
      r = n("AApV"),
      o = n("VsZQ"),
      c = n("HOLv"),
      d = n("ygO2")
    n.d(
      t,
      {},
      {
        V: function (e) {
          let t,
            n,
            m,
            u,
            p,
            g = (0, l.c)(17),
            { ancestors: f, current: v, textSm: x } = e,
            h = (0, o.A)()
          g[0] !== h
            ? ((t = h.formatMessage({ id: "toolbarBreadcrumb.label", defaultMessage: "Breadcrumb" })),
              (g[0] = h),
              (g[1] = t))
            : (t = g[1])
          let j = x ? "text-sm" : "text-base"
          if (
            (g[2] !== j
              ? ((n = (0, i.$)("flex min-w-0 items-center gap-1 text-codex-description", j)), (g[2] = j), (g[3] = n))
              : (n = g[3]),
            g[4] !== f || g[5] !== x)
          ) {
            let e
            ;(g[7] !== x
              ? ((e = (e, t) => {
                  let { id: n, ...l } = e,
                    o =
                      "content" in l
                        ? l.content
                        : (0, s.jsx)("span", { className: "min-w-0 truncate", children: l.label }),
                    m = o
                  if (!("content" in l)) {
                    let { label: e, ...t } = l,
                      n = { className: (0, i.$)("min-w-0", x && "text-sm"), color: "ghost", size: "toolbar" }
                    m =
                      null != t.to
                        ? (0, s.jsx)(d.z, { ...t, ...n, children: o })
                        : (0, s.jsx)(d.$, { ...n, onClick: t.onClick, children: o })
                  }
                  return (0, s.jsxs)(
                    r.Fragment,
                    { children: [t > 0 ? (0, s.jsx)(c.I, { className: "shrink-0", asset: a.q }) : null, m] },
                    n,
                  )
                }),
                (g[7] = x),
                (g[8] = e))
              : (e = g[8]),
              (m = f.map(e)),
              (g[4] = f),
              (g[5] = x),
              (g[6] = m))
          } else m = g[6]
          return (
            g[9] !== f.length || g[10] !== v
              ? ((u =
                  null != v
                    ? (0, s.jsxs)(s.Fragment, {
                        children: [
                          f.length > 0 ? (0, s.jsx)(c.I, { className: "shrink-0", asset: a.q }) : null,
                          (0, s.jsx)("span", {
                            "aria-current": "page",
                            className:
                              "flex h-token-button-composer min-w-0 flex-auto items-center truncate px-2 text-default",
                            children: v,
                          }),
                        ],
                      })
                    : null),
                (g[9] = f.length),
                (g[10] = v),
                (g[11] = u))
              : (u = g[11]),
            g[12] !== t || g[13] !== n || g[14] !== m || g[15] !== u
              ? ((p = (0, s.jsxs)("nav", { "aria-label": t, className: n, children: [m, u] })),
                (g[12] = t),
                (g[13] = n),
                (g[14] = m),
                (g[15] = u),
                (g[16] = p))
              : (p = g[16]),
            p
          )
        },
      },
    )
  },
  KRgb(e, t, n) {
    var s = n("H5Qk")
    let l = [
      {
        value: "tool",
        message: (0, s.zR)({ id: "settings.localEnvironments.actions.icon.tool", defaultMessage: "Tool" }),
      },
      {
        value: "run",
        message: (0, s.zR)({ id: "settings.localEnvironments.actions.icon.run", defaultMessage: "Run" }),
      },
      {
        value: "debug",
        message: (0, s.zR)({ id: "settings.localEnvironments.actions.icon.debug", defaultMessage: "Debug" }),
      },
      {
        value: "test",
        message: (0, s.zR)({ id: "settings.localEnvironments.actions.icon.test", defaultMessage: "Test" }),
      },
    ]
    n.d(t, {}, { I: l })
  },
  zXOI(e, t, n) {
    var s = n("alUj"),
      l = n("niyd"),
      a = n("QKtJ"),
      i = n("m6Sv"),
      r = n("kCYE"),
      o = n("Ft6X"),
      c = n("o203"),
      d = n("xwhI"),
      m = n("QvDN"),
      u = n("ovFs"),
      p = n("HOLv")
    let g = {
      tool: { 16: r.T, 20: o.w },
      run: { 16: m.k, 20: u.d },
      debug: { 16: c.c, 20: d.b },
      test: { 16: a.L, 20: i.o },
    }
    n.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            n = (0, l.c)(3),
            { className: a, icon: i, size: r } = e,
            o = g[i][void 0 === r ? 20 : r]
          return (
            n[0] !== a || n[1] !== o
              ? ((t = (0, s.jsx)(p.I, { className: a, "aria-hidden": !1, asset: o })),
                (n[0] = a),
                (n[1] = o),
                (n[2] = t))
              : (t = n[2]),
            t
          )
        },
      },
    )
  },
  tNgt(e, t, n) {
    var s = n("meUz"),
      l = n("v2mk")
    let a = /[\x00-\x08\x0b-\x1f\x7f]/,
      i = `cd "$CODEX_WORKTREE_PATH"
pip install -r requirements.txt
npm install
./run/setup.sh`,
      r = `docker compose down --remove-orphans
rm -rf .cache/tmp`,
      o = `python -m pip install -r requirements.txt
pnpm install`
    function c(e) {
      return { darwin: e?.darwin?.script ?? "", linux: e?.linux?.script ?? "", win32: e?.win32?.script ?? "" }
    }
    function d(e, t, n, l) {
      let a = s.jtP.flatMap((e) => {
        let t = l[e]
        return null == t || 0 === t.length ? [] : [{ platform: e, script: t }]
      })
      if (
        (("setup" === t || n.length > 0 || a.length > 0) && (e.push(""), e.push(`[${t}]`), e.push(`script = ${m(n)}`)),
        0 !== a.length)
      )
        for (let [n, s] of (e.push(""), a.entries()))
          (e.push(`[${t}.${s.platform}]`), e.push(`script = ${m(s.script)}`), n < a.length - 1 && e.push(""))
    }
    function m(e) {
      if (e.includes("\n") && !a.test(e)) {
        if (!e.includes("'''"))
          return `'''
${e}'''`
        let t = e.replace(/\\/g, "\\\\").replace(/"/g, '\\"')
        return `"""
${t}"""`
      }
      return JSON.stringify(e).replaceAll("", "\\u007f")
    }
    n.d(
      t,
      {},
      {
        GU: function ({
          version: e,
          name: t,
          setupScript: n,
          setupPlatformScripts: s,
          cleanupScript: l,
          cleanupPlatformScripts: a,
          actions: i,
        }) {
          let r = i.flatMap((e) => {
              let t = e.name.trim()
              return 0 === t.length || 0 === e.command.trim().length ? [] : [{ ...e, name: t }]
            }),
            o = []
          for (let i of (o.push("# THIS IS AUTOGENERATED. DO NOT EDIT MANUALLY"),
          o.push(`version = ${e}`),
          o.push(`name = ${m(t.trim())}`),
          d(o, "setup", n, s),
          d(o, "cleanup", l, a),
          r.length > 0 && o.push(""),
          r))
            (o.push("[[actions]]"),
              o.push(`name = ${m(i.name)}`),
              i.icon && o.push(`icon = ${m(i.icon)}`),
              o.push(`command = ${m(i.command)}`),
              i.platform && o.push(`platform = ${m(i.platform)}`),
              o.push(""))
          return `${o.join("\n").trimEnd()}
`
        },
        Ub: function () {
          return { id: crypto.randomUUID(), name: "", icon: "tool", command: "", platform: null }
        },
        XB: function (e, t = "default") {
          return "action" === e
            ? "npm run dev"
            : "win32" === t
              ? "setup" === e
                ? o
                : "docker compose down --remove-orphans"
              : "setup" === e
                ? i
                : r
        },
        YP: function (e) {
          return "defaultName" in e
            ? {
                actions: [],
                cleanupPlatformScripts: c(null),
                cleanupScript: "",
                name: e.defaultName,
                setupPlatformScripts: c(null),
                setupScript: "",
              }
            : {
                actions: (e.environment.actions ?? []).map((e) => ({
                  ...e,
                  id: crypto.randomUUID(),
                  platform: e.platform ?? null,
                })),
                cleanupPlatformScripts: c(e.environment.cleanup),
                cleanupScript: e.environment.cleanup?.script ?? "",
                name: e.environment.name,
                setupPlatformScripts: c(e.environment.setup),
                setupScript: e.environment.setup.script,
              }
        },
        Zh: function (e, t) {
          return null == t
            ? null
            : ((0, l.E)(t, "darwin", "linux", "win32") && e.setupPlatformScripts[t]) || e.setupScript
        },
        ls: function (e, t) {
          return {
            incompleteActionIds: t.flatMap((e) =>
              e.name.trim().length > 0 == e.command.trim().length > 0 ? [] : [e.id],
            ),
            missingName: 0 === e.trim().length,
          }
        },
      },
    )
  },
  O8dD(e, t, n) {
    n.d(t, { I: () => B })
    var s = n("alUj"),
      l = n("niyd"),
      a = n("JyQW"),
      i = n("bQt2"),
      r = n("wBBm"),
      o = n("SZCv"),
      c = n.n(o),
      d = n("fo2r"),
      m = n("meUz"),
      u = n("AApV"),
      p = n("VsZQ"),
      g = n("Uokk"),
      f = n("H5Qk"),
      v = n("ygO2")
    n("jHDJ")
    var x = n("OXR4"),
      h = n("zLIa"),
      j = n("SGsN"),
      b = n("qhKf"),
      y = n("cIfC"),
      S = n("MI1z"),
      E = n("C4bN"),
      k = n("nn0H"),
      A = n("CEvE"),
      w = n("MrQ5"),
      N = n("HOLv"),
      M = n("evwP"),
      P = n("zXOI"),
      C = n("KRgb"),
      _ = n("tNgt"),
      I = n("Tr6k"),
      z = n("gTr2"),
      $ = n("BSnr"),
      R = n("ZEx5")
    function T(e) {
      let t,
        n,
        i,
        r,
        o,
        c,
        d,
        m,
        u = (0, l.c)(33),
        { actions: f, dropdownDisabled: x, incompleteActionIds: j, onChange: b } = e,
        y = (0, p.A)()
      if (u[0] !== f || u[1] !== x || u[2] !== j || u[3] !== y || u[4] !== b) {
        let e, l, d, m, p
        u[11] !== y
          ? ((e = (e) => ({
              label: y.formatMessage(e.message),
              value: e.value,
              icon: (0, s.jsx)(P.M, { icon: e.value }),
            })),
            (u[11] = y),
            (u[12] = e))
          : (e = u[12])
        let S = C.I.map(e)
        u[13] !== f || u[14] !== b
          ? ((l = (e, t) => {
              b(f.map((n) => (n.id !== e ? n : { ...n, ...t })))
            }),
            (u[13] = f),
            (u[14] = b),
            (u[15] = l))
          : (l = u[15])
        let E = l
        ;((n = $.X),
          u[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = (0, s.jsx)(g.A, { ...I.n.actionsTitle })), (u[16] = d))
            : (d = u[16]),
          u[17] !== f || u[18] !== b
            ? ((m = () => {
                b([...f, (0, _.Ub)()])
              }),
              (u[17] = f),
              (u[18] = b),
              (u[19] = m))
            : (m = u[19]),
          u[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((p = (0, s.jsx)(g.A, { ...I.n.addAction })), (u[20] = p))
            : (p = u[20]),
          u[21] !== m
            ? ((c = (0, s.jsx)($.X.Header, {
                title: d,
                actions: (0, s.jsx)(v.$, {
                  color: "secondary",
                  size: "toolbar",
                  type: "button",
                  onClick: m,
                  children: p,
                }),
              })),
              (u[21] = m),
              (u[22] = c))
            : (c = u[22]),
          (t = $.X.Content),
          (i = "gap-1"),
          u[23] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, s.jsx)("div", {
                className: "text-sm text-secondary",
                children: (0, s.jsx)(g.A, { ...I.n.actionsDescription }),
              })),
              (u[23] = r))
            : (r = u[23]),
          (o =
            0 === f.length
              ? (0, s.jsx)(R.t, {
                  children: (0, s.jsx)(M.W, {
                    layout: "settings-row",
                    children: (0, s.jsx)(g.A, { ...I.n.actionsEmpty }),
                  }),
                })
              : (0, s.jsx)("div", {
                  className: "flex flex-col gap-3",
                  children: f.map((e) => {
                    let t = S.find((t) => t.value === (e.icon ?? "tool")) ?? S[0],
                      n = j.includes(e.id),
                      l = n && 0 === e.name.trim().length,
                      i = n && 0 === e.command.trim().length,
                      r = `local-env-action-name-error-${e.id}`,
                      o = `local-env-action-command-error-${e.id}`
                    return (0, s.jsxs)(
                      "div",
                      {
                        className: "flex flex-col gap-3 rounded-lg border border-default bg-primary-soft p-3",
                        children: [
                          (0, s.jsxs)("div", {
                            className: "flex flex-col gap-2",
                            children: [
                              (0, s.jsx)("label", {
                                className: "text-xs font-medium tracking-wide text-secondary uppercase",
                                htmlFor: `local-env-action-name-${e.id}`,
                                children: (0, s.jsx)(g.A, { ...I.n.actionName }),
                              }),
                              (0, s.jsxs)("div", {
                                className: "flex items-center gap-2",
                                children: [
                                  (0, s.jsx)(w.Ab, {
                                    align: "start",
                                    contentWidth: "icon",
                                    disabled: x,
                                    triggerButton: (0, s.jsx)(v.$, {
                                      id: `local-env-action-icon-${e.id}`,
                                      color: "secondary",
                                      uniform: !0,
                                      size: "toolbar",
                                      type: "button",
                                      "aria-label": t.label,
                                      children: t.icon,
                                    }),
                                    children: (0, s.jsx)(w.ms.RadioGroup, {
                                      value: t.value,
                                      children: S.map((t) =>
                                        (0, s.jsx)(
                                          w.ms.RadioItem,
                                          {
                                            value: t.value,
                                            onSelect: () => {
                                              E(e.id, { icon: t.value })
                                            },
                                            children: (0, s.jsxs)("span", {
                                              className: "flex items-center gap-2",
                                              children: [t.icon, (0, s.jsx)("span", { children: t.label })],
                                            }),
                                          },
                                          t.value,
                                        ),
                                      ),
                                    }),
                                  }),
                                  (0, s.jsx)("div", {
                                    className: "flex-1",
                                    children: (0, s.jsx)(h.pd, {
                                      id: `local-env-action-name-${e.id}`,
                                      value: e.name,
                                      "aria-describedby": l ? r : void 0,
                                      "aria-invalid": l,
                                      onChange: (t) => {
                                        E(e.id, { name: t.target.value })
                                      },
                                    }),
                                  }),
                                ],
                              }),
                              l
                                ? (0, s.jsx)("div", {
                                    id: r,
                                    className: "text-xs text-danger",
                                    children: (0, s.jsx)(g.A, {
                                      id: "settings.localEnvironments.actions.item.nameRequired",
                                      defaultMessage: "Enter an action name",
                                    }),
                                  })
                                : null,
                            ],
                          }),
                          (0, s.jsxs)("div", {
                            className: "flex flex-col gap-2",
                            children: [
                              (0, s.jsx)("label", {
                                className: "text-xs font-medium tracking-wide text-secondary uppercase",
                                htmlFor: `local-env-action-command-${e.id}`,
                                children: (0, s.jsx)(g.A, { ...I.n.actionScript }),
                              }),
                              (0, s.jsx)(h.TM, {
                                variant: "code",
                                id: `local-env-action-command-${e.id}`,
                                value: e.command,
                                placeholder: (0, _.XB)("action"),
                                rows: 4,
                                "aria-describedby": i ? o : void 0,
                                "aria-invalid": i,
                                onChange: (t) => {
                                  E(e.id, { command: t.target.value })
                                },
                              }),
                              i
                                ? (0, s.jsx)("div", {
                                    id: o,
                                    className: "text-xs text-danger",
                                    children: (0, s.jsx)(g.A, {
                                      id: "settings.localEnvironments.actions.item.commandRequired",
                                      defaultMessage: "Enter an action command",
                                    }),
                                  })
                                : null,
                            ],
                          }),
                          (0, s.jsxs)("div", {
                            className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
                            children: [
                              (0, s.jsxs)("div", {
                                className: "flex min-w-0 flex-col gap-2",
                                children: [
                                  (0, s.jsx)("div", {
                                    className: "text-xs font-medium tracking-wide text-secondary uppercase",
                                    children: (0, s.jsx)(g.A, { ...I.n.actionPlatforms }),
                                  }),
                                  (0, s.jsx)(z.t, {
                                    leadingOption: "all",
                                    selectedId: e.platform ?? "all",
                                    onSelect: (t) => {
                                      E(e.id, { platform: "all" === t ? null : t })
                                    },
                                    ariaLabel: y.formatMessage({
                                      id: "settings.localEnvironments.actions.item.platforms.selector",
                                      defaultMessage: "Action platform",
                                    }),
                                  }),
                                ],
                              }),
                              (0, s.jsx)("div", {
                                className: "flex justify-end sm:justify-center",
                                children: (0, s.jsx)(a.m, {
                                  content: (0, s.jsx)(g.A, {
                                    id: "settings.localEnvironments.actions.item.tooltip.delete",
                                    defaultMessage: "Delete",
                                  }),
                                  children: (0, s.jsx)(v.$, {
                                    color: "ghost",
                                    uniform: !0,
                                    size: "toolbar",
                                    type: "button",
                                    "aria-label": y.formatMessage({
                                      id: "settings.localEnvironments.actions.item.button.delete",
                                      defaultMessage: "Delete",
                                    }),
                                    onClick: () => {
                                      b(f.filter((t) => t.id !== e.id))
                                    },
                                    children: (0, s.jsx)(N.I, { "aria-hidden": !1, asset: A.N }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                        ],
                      },
                      e.id,
                    )
                  }),
                })),
          (u[0] = f),
          (u[1] = x),
          (u[2] = j),
          (u[3] = y),
          (u[4] = b),
          (u[5] = t),
          (u[6] = n),
          (u[7] = i),
          (u[8] = r),
          (u[9] = o),
          (u[10] = c))
      } else ((t = u[5]), (n = u[6]), (i = u[7]), (r = u[8]), (o = u[9]), (c = u[10]))
      return (
        u[24] !== t || u[25] !== i || u[26] !== r || u[27] !== o
          ? ((d = (0, s.jsxs)(t, { className: i, children: [r, o] })),
            (u[24] = t),
            (u[25] = i),
            (u[26] = r),
            (u[27] = o),
            (u[28] = d))
          : (d = u[28]),
        u[29] !== n || u[30] !== c || u[31] !== d
          ? ((m = (0, s.jsxs)(n, { children: [c, d] })), (u[29] = n), (u[30] = c), (u[31] = d), (u[32] = m))
          : (m = u[32]),
        m
      )
    }
    var L = n("lXzT"),
      O = n("xNQs"),
      U = n("DJRx"),
      D = n("OWtl"),
      F = n("AWNZ"),
      X = n("kfGJ"),
      W = n("Zt82")
    function H(e) {
      let t,
        n,
        a,
        i,
        r,
        o,
        c,
        d,
        m,
        f,
        v = (0, l.c)(37),
        { actions: x, draft: j, scriptType: b, simpleSetup: y, onScriptChange: S } = e,
        E = void 0 !== y && y,
        k = (0, p.A)(),
        [A, w] = (0, u.useState)("default"),
        N = "setup" === b
      t =
        "default" === A
          ? N
            ? j.setupScript
            : j.cleanupScript
          : N
            ? (j.setupPlatformScripts[A] ?? "")
            : (j.cleanupPlatformScripts[A] ?? "")
      let M = null
      if (!E && N) {
        let e
        ;(v[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(g.A, {
              id: "settings.localEnvironments.editor.setup.description",
              defaultMessage: "Runs at the project root on worktree creation",
            })),
            (v[0] = e))
          : (e = v[0]),
          (M = e))
      } else if (!N) {
        let e
        ;(v[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(g.A, { ...I.n.cleanupDescription })), (v[1] = e))
          : (e = v[1]),
          (M = e))
      }
      ;(v[2] !== N
        ? ((n = N ? (0, s.jsx)(g.A, { ...I.n.setupScript }) : (0, s.jsx)(g.A, { ...I.n.cleanupScript })),
          (v[2] = N),
          (v[3] = n))
        : (n = v[3]),
        v[4] !== x || v[5] !== M || v[6] !== n
          ? ((a = (0, s.jsx)($.X.Header, { title: n, subtitle: M, actions: x })),
            (v[4] = x),
            (v[5] = M),
            (v[6] = n),
            (v[7] = a))
          : (a = v[7]),
        v[8] !== k || v[9] !== A || v[10] !== N || v[11] !== E
          ? ((i = E
              ? null
              : (0, s.jsx)(z.t, {
                  leadingOption: "default",
                  selectedId: A,
                  onSelect: w,
                  ariaLabel: N
                    ? k.formatMessage(I.n.setupPlatformSelector)
                    : k.formatMessage(I.n.cleanupPlatformSelector),
                })),
            (v[8] = k),
            (v[9] = A),
            (v[10] = N),
            (v[11] = E),
            (v[12] = i))
          : (i = v[12]))
      let P = `local-environment-${b}-script-${A}`
      return (
        v[13] !== k || v[14] !== N
          ? ((r = N
              ? k.formatMessage(I.n.setupScript)
              : k.formatMessage({
                  id: "settings.localEnvironments.environment.cleanup.input",
                  defaultMessage: "Cleanup script",
                })),
            (v[13] = k),
            (v[14] = N),
            (v[15] = r))
          : (r = v[15]),
        v[16] !== k || v[17] !== b || v[18] !== A || v[19] !== E
          ? ((o = E
              ? k.formatMessage({
                  id: "settings.localEnvironments.editor.simpleSetup.placeholder",
                  defaultMessage: "For example: npm install",
                })
              : (0, _.XB)(b, A)),
            (v[16] = k),
            (v[17] = b),
            (v[18] = A),
            (v[19] = E),
            (v[20] = o))
          : (o = v[20]),
        v[21] !== S || v[22] !== b || v[23] !== A
          ? ((c = (e) => {
              S(b, A, e.target.value)
            }),
            (v[21] = S),
            (v[22] = b),
            (v[23] = A),
            (v[24] = c))
          : (c = v[24]),
        v[25] !== t || v[26] !== P || v[27] !== r || v[28] !== o || v[29] !== c
          ? ((d = (0, s.jsx)(h.TM, {
              variant: "code",
              id: P,
              value: t,
              "aria-label": r,
              placeholder: o,
              rows: 6,
              onChange: c,
            })),
            (v[25] = t),
            (v[26] = P),
            (v[27] = r),
            (v[28] = o),
            (v[29] = c),
            (v[30] = d))
          : (d = v[30]),
        v[31] !== i || v[32] !== d
          ? ((m = (0, s.jsxs)($.X.Content, { className: "gap-2", children: [i, d] })),
            (v[31] = i),
            (v[32] = d),
            (v[33] = m))
          : (m = v[33]),
        v[34] !== m || v[35] !== a
          ? ((f = (0, s.jsxs)($.X, { children: [a, m] })), (v[34] = m), (v[35] = a), (v[36] = f))
          : (f = v[36]),
        f
      )
    }
    var Q = n("BsEo")
    let V = "local-environment-name-error"
    function B(e) {
      let t,
        n,
        o,
        f,
        A,
        w,
        N,
        M,
        P,
        C,
        z,
        B,
        G,
        Y,
        ee,
        et,
        en,
        es = (0, l.c)(91),
        {
          hostId: el,
          workspaceRoot: ea,
          resolvedProject: ei,
          configPath: er,
          expectedRevision: eo,
          initialEnvironment: ec,
          hasParseError: ed,
          hasReadError: em,
          onDirtyChange: eu,
          onDiscardConflict: ep,
          onRetryRead: eg,
          onSavingChange: ef,
          onSaved: ev,
          simpleSetup: ex,
        } = e,
        eh = void 0 !== ex && ex,
        ej = (0, d.gh)(D.u),
        eb = (0, p.A)(),
        { data: ey } = (0, E.a)()
      es[0] !== er || es[1] !== eo || es[2] !== ed || es[3] !== ec || es[4] !== eb || es[5] !== ea
        ? ((t = () => ({
            configPath: er,
            draft: (0, _.YP)(
              null == ec
                ? { defaultName: (0, W.P)(ea) ?? eb.formatMessage(I.n.defaultEnvironmentName) }
                : { environment: ec },
            ),
            hasParseError: ed,
            revision: eo,
            version: ec?.version ?? 1,
          })),
          (es[0] = er),
          (es[1] = eo),
          (es[2] = ed),
          (es[3] = ec),
          (es[4] = eb),
          (es[5] = ea),
          (es[6] = t))
        : (t = es[6])
      let [eS] = (0, u.useState)(t),
        { data: eE, error: ek, refetch: eA } = (0, S.f)(el),
        ew = eE?.codexHome
      es[7] !== ew || es[8] !== eE?.worktreesSegment || es[9] !== ei?.isCodexWorktree || es[10] !== ea
        ? ((n = ei?.isCodexWorktree === !0 || (null != ew && (0, m.n9x)(ea, ew, eE?.worktreesSegment))),
          (es[7] = ew),
          (es[8] = eE?.worktreesSegment),
          (es[9] = ei?.isCodexWorktree),
          (es[10] = ea),
          (es[11] = n))
        : (n = es[11])
      let eN = n,
        eM = (0, X.Qz)(el),
        eP = (0, d.Ul)(U.AQ)
      ;(es[12] !== eM || es[13] !== ea
        ? ((o = { cwd: ea, hostConfig: eM }), (es[12] = eM), (es[13] = ea), (es[14] = o))
        : (o = es[14]),
        es[15] !== eP ? ((f = { retainRepoWatch: eP }), (es[15] = eP), (es[16] = f)) : (f = es[16]))
      let { data: eC, error: e_, refetch: eI } = (0, y.E)(o, "local_environment_editor", f)
      es[17] !== el || es[18] !== ea
        ? ((A = { hostId: el, workspaceRoot: ea }), (es[17] = el), (es[18] = ea), (es[19] = A))
        : (A = es[19])
      let { updateSelection: ez } = (0, k.GF)(A)
      es[20] !== eC || es[21] !== eM || es[22] !== ej
        ? ((w = {
            onSuccess: (e, t) => {
              e.success && eC && (0, k.SH)(ej, eC, eM, t.value, "local_environment_editor")
            },
          }),
          (es[20] = eC),
          (es[21] = eM),
          (es[22] = ej),
          (es[23] = w))
        : (w = es[23])
      let e$ = (0, b.JX)("set-config-value", eM, w),
        [eR, eT] = (0, u.useState)(null == eS.revision),
        [eL, eO] = (0, u.useState)(!1),
        eU = eR && ((null == ei && null != ek) || (eN && null != e_)),
        eD = !eR || ((null != ei || null != ew) && (!eN || eC?.root != null))
      ;(es[24] !== eN ||
      es[25] !== eS.configPath ||
      es[26] !== eS.revision ||
      es[27] !== eS.version ||
      es[28] !== eC?.root ||
      es[29] !== el ||
      es[30] !== eR ||
      es[31] !== ej ||
      es[32] !== e$ ||
      es[33] !== ez ||
      es[34] !== ea
        ? ((N = (e) =>
            (0, L.b)({
              configPath: eS.configPath,
              draft: e,
              expectedRevision: eS.revision,
              hostId: el,
              queryClient: ej.queryClient,
              selectEnvironment: eR
                ? (e) =>
                    (0, L.z)({
                      codexWorktree: eN,
                      configPath: e,
                      gitRoot: eC?.root ?? null,
                      selectForWorkspace: ez,
                      selectForWorktree: async (e, t) => {
                        let n = await e$
                          .mutateAsync({
                            root: e,
                            key: m.fRB,
                            operationSource: "local_environment_editor",
                            value: t,
                            scope: "worktree",
                          })
                          .catch(Z)
                        return n?.success === !0
                      },
                    })
                : void 0,
              version: eS.version,
              workspaceRoot: ea,
            })),
          (es[24] = eN),
          (es[25] = eS.configPath),
          (es[26] = eS.revision),
          (es[27] = eS.version),
          (es[28] = eC?.root),
          (es[29] = el),
          (es[30] = eR),
          (es[31] = ej),
          (es[32] = e$),
          (es[33] = ez),
          (es[34] = ea),
          (es[35] = N))
        : (N = es[35]),
        es[36] !== ef
          ? ((P = () => {
              ef?.(!0)
            }),
            (M = () => {
              ef?.(!1)
            }),
            (es[36] = ef),
            (es[37] = M),
            (es[38] = P))
          : ((M = es[37]), (P = es[38])),
        es[39] !== M || es[40] !== N || es[41] !== P
          ? ((C = { mutationFn: N, networkMode: "always", onMutate: P, onSettled: M }),
            (es[39] = M),
            (es[40] = N),
            (es[41] = P),
            (es[42] = C))
          : (C = es[42]))
      let eF = (0, r.n)(C)
      es[43] !== eS.draft || es[44] !== eS.hasParseError || es[45] !== eS.revision
        ? ((z = (e) => null == eS.revision || eS.hasParseError || !c()(e, eS.draft)),
          (es[43] = eS.draft),
          (es[44] = eS.hasParseError),
          (es[45] = eS.revision),
          (es[46] = z))
        : (z = es[46])
      let eX = z
      ;(es[47] !== eX ||
      es[48] !== em ||
      es[49] !== eb ||
      es[50] !== eD ||
      es[51] !== eR ||
      es[52] !== ep ||
      es[53] !== ev ||
      es[54] !== ey?.platform ||
      es[55] !== eF ||
      es[56] !== ej ||
      es[57] !== eU ||
      es[58] !== eh
        ? ((B = (e) => {
            let { value: t } = e
            eF.data?.type === "conflict"
              ? ep()
              : (eh && !(0, _.Zh)(t, ey?.platform)?.trim()) ||
                (null ==
                  q({
                    hasChanges: eX(t),
                    isSelectionReady: eD,
                    readError: em,
                    selectionError: eU,
                    isSaving: eF.isPending,
                    validation: (0, _.ls)(t.name, t.actions),
                  }) &&
                  eF.mutate(t, {
                    onSuccess: (e) => {
                      if ("invalid" !== e.type) {
                        if ("conflict" === e.type)
                          return void ej
                            .get(j.Id)
                            .danger(
                              eb.formatMessage({
                                id: "settings.localEnvironments.save.conflict",
                                defaultMessage:
                                  "This environment changed on disk. Discard your edits before saving again",
                              }),
                              { errorAnalytics: { toastId: "settings.localEnvironments.save.conflict" } },
                            )
                        ;(eR && eT(!1),
                          "selection-failed" === e.type
                            ? ej
                                .get(j.Id)
                                .danger(
                                  eb.formatMessage({
                                    id: "settings.localEnvironments.save.selectionError",
                                    defaultMessage: "Saved the environment file, but could not select it",
                                  }),
                                  { errorAnalytics: { toastId: "settings.localEnvironments.save.selectionError" } },
                                )
                            : ej
                                .get(j.Id)
                                .success(
                                  eb.formatMessage({
                                    id: "settings.localEnvironments.save.success",
                                    defaultMessage: "Saved local environment",
                                  }),
                                ),
                          ev(e.configPath, "selection-failed" === e.type ? void 0 : t))
                      }
                    },
                  }))
          }),
          (es[47] = eX),
          (es[48] = em),
          (es[49] = eb),
          (es[50] = eD),
          (es[51] = eR),
          (es[52] = ep),
          (es[53] = ev),
          (es[54] = ey?.platform),
          (es[55] = eF),
          (es[56] = ej),
          (es[57] = eU),
          (es[58] = eh),
          (es[59] = B))
        : (B = es[59]),
        es[60] !== eS.draft || es[61] !== B
          ? ((G = { defaultValues: eS.draft, onSubmit: B }), (es[60] = eS.draft), (es[61] = B), (es[62] = G))
          : (G = es[62]))
      let eW = (0, i.m)(G)
      return (
        es[63] !== eW
          ? ((Y = (e) => {
              ;(e.preventDefault(), eW.handleSubmit())
            }),
            (es[63] = eW),
            (es[64] = Y))
          : (Y = es[64]),
        es[65] !== eL ||
        es[66] !== eS.draft ||
        es[67] !== eS.hasParseError ||
        es[68] !== eS.version ||
        es[69] !== eW ||
        es[70] !== eX ||
        es[71] !== em ||
        es[72] !== eD ||
        es[73] !== eu ||
        es[74] !== ep ||
        es[75] !== eg ||
        es[76] !== ey?.platform ||
        es[77] !== eA ||
        es[78] !== eI ||
        es[79] !== eF.data?.type ||
        es[80] !== eF.error ||
        es[81] !== eF.isPending ||
        es[82] !== eU ||
        es[83] !== eh
          ? ((ee = (e) => {
              var t
              let n = (e) => {
                  eu?.(!c()(e, eS.draft))
                },
                l = (0, _.ls)(e.name, e.actions),
                i = q({
                  hasChanges: eX(e),
                  isSelectionReady: eD,
                  readError: em,
                  selectionError: eU,
                  isSaving: eF.isPending,
                  validation: l,
                }),
                r = eF.data?.type === "conflict",
                o = r || null == (t = i) ? null : (0, s.jsx)(g.A, { ...K[t] }),
                d = (t, s, l) => {
                  if ("default" === s) {
                    let s = "setup" === t ? "setupScript" : "cleanupScript",
                      a = { ...e, [s]: l }
                    ;(eW.setFieldValue(s, l), n(a))
                    return
                  }
                  let a = "setup" === t ? "setupPlatformScripts" : "cleanupPlatformScripts",
                    i = { ...e[a], [s]: l },
                    r = { ...e, [a]: i }
                  ;(eW.setFieldValue(a, i), n(r))
                },
                m = (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(R.t, {
                      children: (0, s.jsx)(F.ic, {
                        variant: "stacked",
                        label: (0, s.jsx)("label", {
                          htmlFor: "local-environment-name",
                          children: (0, s.jsx)(g.A, { ...I.n.environmentName }),
                        }),
                        control: (0, s.jsxs)("div", {
                          className: "flex flex-col gap-1",
                          children: [
                            (0, s.jsx)(h.pd, {
                              id: "local-environment-name",
                              value: e.name,
                              "aria-describedby": l.missingName ? V : void 0,
                              "aria-invalid": l.missingName,
                              onChange: (t) => {
                                let s = t.target.value
                                ;(eW.setFieldValue("name", s), n({ ...e, name: s }))
                              },
                            }),
                            l.missingName
                              ? (0, s.jsx)("div", {
                                  id: V,
                                  className: "text-xs text-danger",
                                  children: (0, s.jsx)(g.A, {
                                    id: "settings.localEnvironments.editor.nameRequired",
                                    defaultMessage: "Enter an environment name",
                                  }),
                                })
                              : null,
                          ],
                        }),
                      }),
                    }),
                    (0, s.jsx)(H, { actions: (0, s.jsx)(Q.r, {}), draft: e, scriptType: "setup", onScriptChange: d }),
                    (0, s.jsx)(H, { draft: e, scriptType: "cleanup", onScriptChange: d }),
                    (0, s.jsx)(T, {
                      actions: e.actions,
                      dropdownDisabled: eF.isPending,
                      incompleteActionIds: l.incompleteActionIds,
                      onChange: (t) => {
                        ;(eW.setFieldValue("actions", t), n({ ...e, actions: t }))
                      },
                    }),
                    null,
                  ],
                })
              return (0, s.jsxs)("fieldset", {
                className: "contents",
                "aria-busy": eF.isPending || void 0,
                disabled: eF.isPending,
                children: [
                  (0, s.jsx)($.X, {
                    children: (0, s.jsxs)($.X.Content, {
                      className: "gap-[var(--padding-panel)]",
                      children: [
                        eS.hasParseError
                          ? (0, s.jsx)("div", {
                              className: "text-sm text-danger",
                              role: "alert",
                              children: (0, s.jsx)(g.A, { ...O.y.parseError }),
                            })
                          : null,
                        em
                          ? (0, s.jsxs)("div", {
                              className: "flex items-center justify-between gap-3 text-sm text-danger",
                              role: "alert",
                              children: [
                                (0, s.jsx)("span", { children: (0, s.jsx)(g.A, { ...O.y.readError }) }),
                                (0, s.jsx)(v.$, {
                                  color: "secondary",
                                  size: "toolbar",
                                  type: "button",
                                  onClick: eg,
                                  children: (0, s.jsx)(g.A, { ...O.y.retry }),
                                }),
                              ],
                            })
                          : null,
                        eU
                          ? (0, s.jsx)(R.t, {
                              children: (0, s.jsx)(F.ic, {
                                label: (0, s.jsx)("div", {
                                  className: "text-sm text-danger",
                                  children: (0, s.jsx)(g.A, {
                                    id: "settings.localEnvironments.projectInfo.error",
                                    defaultMessage: "Could not load project information",
                                  }),
                                }),
                                control: (0, s.jsx)(v.$, {
                                  color: "secondary",
                                  size: "toolbar",
                                  type: "button",
                                  onClick: () => {
                                    Promise.all([eA(), eI()])
                                  },
                                  children: (0, s.jsx)(g.A, {
                                    id: "settings.localEnvironments.projectInfo.retry",
                                    defaultMessage: "Retry",
                                  }),
                                }),
                              }),
                            })
                          : null,
                      ],
                    }),
                  }),
                  eh && !eL
                    ? (0, s.jsx)(H, { draft: e, scriptType: "setup", simpleSetup: !0, onScriptChange: d })
                    : null,
                  eh
                    ? (0, s.jsx)(x.J, {
                        collapsible: !0,
                        defaultOpen: !1,
                        title: (0, s.jsx)(g.A, {
                          id: "settings.localEnvironments.editor.advancedSetup",
                          defaultMessage: "Advanced options",
                        }),
                        onOpenChange: eO,
                        children: eL ? m : null,
                      })
                    : m,
                  r &&
                    (0, s.jsx)("div", {
                      className: "text-sm text-danger",
                      role: "alert",
                      children: (0, s.jsx)(g.A, {
                        id: "settings.localEnvironments.preview.saveConflict",
                        defaultMessage: "This environment changed on disk. Continuing will discard your unsaved edits",
                      }),
                    }),
                  !r &&
                    null != eF.error &&
                    (0, s.jsx)("div", {
                      className: "text-sm text-danger",
                      role: "alert",
                      children: (0, s.jsx)(g.A, {
                        id: "settings.localEnvironments.preview.saveFailure",
                        defaultMessage: "Could not save the environment. Try again",
                      }),
                    }),
                  (0, s.jsx)("div", {
                    className: "flex justify-end gap-2",
                    children: (0, s.jsx)(a.m, {
                      disabled: null == o,
                      content: o,
                      children: (0, s.jsx)("span", {
                        className: "inline-flex",
                        children: (0, s.jsxs)(v.$, {
                          "aria-busy": eF.isPending || void 0,
                          color: "primary",
                          size: "toolbar",
                          type: r ? "button" : "submit",
                          disabled: !r && (null != i || (eh && !(0, _.Zh)(e, ey?.platform)?.trim())),
                          loading: eF.isPending,
                          onClick: r
                            ? () => {
                                ep()
                              }
                            : void 0,
                          children: [
                            r &&
                              (0, s.jsx)(g.A, {
                                id: "settings.localEnvironments.preview.discardAndReload",
                                defaultMessage: "Discard edits",
                              }),
                            !r &&
                              null != eF.error &&
                              (0, s.jsx)(g.A, {
                                id: "settings.localEnvironments.preview.retrySave",
                                defaultMessage: "Retry save",
                              }),
                            !r && null == eF.error && eh
                              ? (0, s.jsx)(g.A, {
                                  id: "settings.localEnvironments.editor.saveSimpleSetup",
                                  defaultMessage: "Set up project",
                                })
                              : null,
                            r || null != eF.error || eh
                              ? null
                              : (0, s.jsx)(g.A, {
                                  id: "settings.localEnvironments.preview.save",
                                  defaultMessage: "Save",
                                }),
                          ],
                        }),
                      }),
                    }),
                  }),
                ],
              })
            }),
            (es[65] = eL),
            (es[66] = eS.draft),
            (es[67] = eS.hasParseError),
            (es[68] = eS.version),
            (es[69] = eW),
            (es[70] = eX),
            (es[71] = em),
            (es[72] = eD),
            (es[73] = eu),
            (es[74] = ep),
            (es[75] = eg),
            (es[76] = ey?.platform),
            (es[77] = eA),
            (es[78] = eI),
            (es[79] = eF.data?.type),
            (es[80] = eF.error),
            (es[81] = eF.isPending),
            (es[82] = eU),
            (es[83] = eh),
            (es[84] = ee))
          : (ee = es[84]),
        es[85] !== eW.Subscribe || es[86] !== ee
          ? ((et = (0, s.jsx)(eW.Subscribe, { selector: J, children: ee })),
            (es[85] = eW.Subscribe),
            (es[86] = ee),
            (es[87] = et))
          : (et = es[87]),
        es[88] !== Y || es[89] !== et
          ? ((en = (0, s.jsx)("form", {
              className: "flex flex-col gap-[var(--padding-panel)]",
              onSubmit: Y,
              children: et,
            })),
            (es[88] = Y),
            (es[89] = et),
            (es[90] = en))
          : (en = es[90]),
        en
      )
    }
    function J(e) {
      return e.values
    }
    function Z() {
      return null
    }
    function q({ hasChanges: e, isSelectionReady: t, readError: n, selectionError: s, isSaving: l, validation: a }) {
      return l
        ? "saving"
        : t
          ? n
            ? "read-error"
            : a.missingName
              ? "missing-name"
              : a.incompleteActionIds.length > 0
                ? "incomplete-action"
                : e
                  ? null
                  : "no-changes"
          : s
            ? "project-error"
            : "loading-project"
    }
    let K = (0, f.YK)({
      "incomplete-action": {
        id: "settings.localEnvironments.save.disabled.incompleteAction",
        defaultMessage: "Add both a name and command for each action",
      },
      "loading-project": {
        id: "settings.localEnvironments.save.disabled.loadingProject",
        defaultMessage: "Loading project information",
      },
      "missing-name": {
        id: "settings.localEnvironments.save.disabled.name",
        defaultMessage: "Add an environment name to save",
      },
      "no-changes": { id: "settings.localEnvironments.save.disabled.noChanges", defaultMessage: "No changes to save" },
      "project-error": {
        id: "settings.localEnvironments.save.disabled.projectError",
        defaultMessage: "Retry loading project information to save",
      },
      "read-error": {
        id: "settings.localEnvironments.save.disabled.readError",
        defaultMessage: "Retry loading the environment before saving",
      },
      saving: { id: "settings.localEnvironments.save.disabled.saving", defaultMessage: "Saving\u2026" },
    })
  },
  Tr6k(e, t, n) {
    let s = (0, n("H5Qk").YK)({
      actionPlatforms: { id: "settings.localEnvironments.actions.item.platforms", defaultMessage: "Platforms" },
      actionScript: { id: "settings.localEnvironments.actions.item.command", defaultMessage: "Action script" },
      actionName: { id: "settings.localEnvironments.actions.item.name", defaultMessage: "Name" },
      addAction: { id: "settings.localEnvironments.actions.add", defaultMessage: "Add action" },
      actionsDescription: {
        id: "settings.localEnvironments.environment.actions.description",
        defaultMessage: "These actions can run any command and will be displayed in the header",
      },
      actionsEmpty: {
        id: "settings.localEnvironments.actions.empty",
        defaultMessage: "Add an action to run commands from the local toolbar",
      },
      actionsTitle: { id: "settings.localEnvironments.actions.title", defaultMessage: "Actions" },
      cleanupPlatformSelector: {
        id: "settings.localEnvironments.environment.cleanup.platformSelector",
        defaultMessage: "Cleanup script platform",
      },
      cleanupDescription: {
        id: "settings.localEnvironments.environment.cleanup.description",
        defaultMessage: "Runs at the project root before worktree cleanup",
      },
      cleanupScript: { id: "settings.localEnvironments.environment.cleanup.title", defaultMessage: "Cleanup script" },
      defaultEnvironmentName: { id: "settings.localEnvironments.environment.defaultName", defaultMessage: "local" },
      environmentName: { id: "settings.localEnvironments.environment.name", defaultMessage: "Name" },
      setupPlatformSelector: {
        id: "settings.localEnvironments.environment.setup.platformSelector",
        defaultMessage: "Setup script platform",
      },
      setupScript: { id: "settings.localEnvironments.environment.setup", defaultMessage: "Setup script" },
    })
    n.d(t, {}, { n: s })
  },
  gTr2(e, t, n) {
    n.d(t, { t: () => c })
    var s = n("alUj"),
      l = n("niyd"),
      a = n("meUz"),
      i = n("VsZQ"),
      r = n("EShr")
    let o = (0, n("H5Qk").YK)({
      all: { id: "settings.localEnvironments.actions.item.platforms.all", defaultMessage: "All platforms" },
      default: { id: "settings.localEnvironments.environment.script.default", defaultMessage: "Default" },
      darwin: { id: "settings.localEnvironments.actions.item.platforms.macos", defaultMessage: "macOS" },
      linux: { id: "settings.localEnvironments.actions.item.platforms.linux", defaultMessage: "Linux" },
      win32: { id: "settings.localEnvironments.actions.item.platforms.windows", defaultMessage: "Windows" },
    })
    function c(e) {
      let t,
        n,
        c,
        d = (0, l.c)(10),
        { leadingOption: m, selectedId: u, onSelect: p, ariaLabel: g } = e,
        f = (0, i.A)()
      d[0] !== m ? ((t = [m, ...a.jtP]), (d[0] = m), (d[1] = t)) : (t = d[1])
      let v = t
      return (
        d[2] !== f || d[3] !== v
          ? ((n = v.map((e) => {
              let t = f.formatMessage(o[e])
              return { id: e, label: t, ariaLabel: t }
            })),
            (d[2] = f),
            (d[3] = v),
            (d[4] = n))
          : (n = d[4]),
        d[5] !== g || d[6] !== p || d[7] !== u || d[8] !== n
          ? ((c = (0, s.jsx)(r.T, { selectedId: u, onSelect: p, ariaLabel: g, options: n })),
            (d[5] = g),
            (d[6] = p),
            (d[7] = u),
            (d[8] = n),
            (d[9] = c))
          : (c = d[9]),
        c
      )
    }
  },
  lXzT(e, t, n) {
    var s = n("GaA7"),
      l = n("Rxpj"),
      a = n("tNgt")
    n.d(
      t,
      {},
      {
        b: async function ({
          configPath: e,
          draft: t,
          expectedRevision: n,
          hostId: i,
          queryClient: r,
          selectEnvironment: o,
          version: c,
          workspaceRoot: d,
        }) {
          let m = (0, a.ls)(t.name, t.actions)
          if (m.missingName || m.incompleteActionIds.length > 0) return { type: "invalid" }
          let u = (0, a.GU)({ version: c, ...t }),
            p = s.appServices.localEnvironments
          if (null == p) throw Error("Local environments are not supported by this host.")
          let g = await p.saveConfig({ configPath: e, expectedRevision: n, hostId: i, raw: u }),
            f = g.configPath,
            v = (0, l._m)(r, i, [e, f], d)
          if ("conflict" === g.type) return { type: "conflict" }
          await v
          let x = await o?.(f)
          return { configPath: f, type: !1 === x ? "selection-failed" : "success" }
        },
        z: async function ({
          codexWorktree: e,
          configPath: t,
          gitRoot: n,
          selectForWorkspace: s,
          selectForWorktree: l,
        }) {
          return e ? null != n && l(n, t) : (s(t), !0)
        },
      },
    )
  },
  BsEo(e, t, n) {
    var s = n("alUj"),
      l = n("niyd"),
      a = n("meUz"),
      i = n("Uokk"),
      r = n("ygO2"),
      o = n("nzx4")
    function c(e) {
      let t,
        n,
        a,
        i = (0, l.c)(7),
        { variableName: r, description: o } = e
      return (
        i[0] !== o
          ? ((t = (0, s.jsx)("div", { className: "text-sm text-secondary", children: o })), (i[0] = o), (i[1] = t))
          : (t = i[1]),
        i[2] !== r
          ? ((n = (0, s.jsx)("div", {
              className:
                "overflow-x-auto rounded-md border border-background-primary-soft bg-secondary-soft-alpha px-2 py-1.5",
              children: (0, s.jsx)("code", {
                className: "block text-xs font-medium whitespace-nowrap text-default",
                children: r,
              }),
            })),
            (i[2] = r),
            (i[3] = n))
          : (n = i[3]),
        i[4] !== t || i[5] !== n
          ? ((a = (0, s.jsxs)("div", { className: "flex flex-col gap-0.5 rounded-lg px-2 py-1", children: [t, n] })),
            (i[4] = t),
            (i[5] = n),
            (i[6] = a))
          : (a = i[6]),
        a
      )
    }
    n.d(
      t,
      {},
      {
        r: function () {
          let e,
            t,
            n,
            d,
            m = (0, l.c)(4)
          return (
            m[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(o.Wv, {
                  asChild: !0,
                  children: (0, s.jsx)(r.$, {
                    color: "secondary",
                    size: "toolbar",
                    className: "w-auto",
                    children: (0, s.jsx)(i.A, {
                      id: "settings.localEnvironments.environment.setup.envVars.button",
                      defaultMessage: "Variables",
                    }),
                  }),
                })),
                (m[0] = e))
              : (e = m[0]),
            m[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)(o.eO, {
                  className: "px-2 py-1 text-sm font-medium text-default",
                  children: (0, s.jsx)(i.A, {
                    id: "settings.localEnvironments.environment.setup.envVars.title",
                    defaultMessage: "Setup script environment variables",
                  }),
                })),
                (m[1] = t))
              : (t = m[1]),
            m[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, s.jsx)(c, {
                  description: (0, s.jsx)(i.A, {
                    id: "settings.localEnvironments.environment.setup.envVars.sourcePath.description",
                    defaultMessage: "Source workspace path",
                  }),
                  variableName: a.l_T,
                })),
                (m[2] = n))
              : (n = m[2]),
            m[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, s.jsxs)(o.AM, {
                  children: [
                    e,
                    (0, s.jsxs)(o.hl, {
                      align: "end",
                      className: "w-80 max-w-[min(20rem,var(--radix-popover-content-available-width))] gap-1",
                      children: [
                        t,
                        (0, s.jsxs)("div", {
                          className: "flex flex-col gap-1",
                          children: [
                            n,
                            (0, s.jsx)(c, {
                              variableName: a.eXE,
                              description: (0, s.jsx)(i.A, {
                                id: "settings.localEnvironments.environment.setup.envVars.worktreePath.description",
                                defaultMessage: "New worktree path",
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                })),
                (m[3] = d))
              : (d = m[3]),
            d
          )
        },
      },
    )
  },
  xNQs(e, t, n) {
    let s = (0, n("H5Qk").YK)({
      needsAttention: { id: "localEnvironment.needsAttention", defaultMessage: "Environment needs attention" },
      parseError: {
        id: "settings.localEnvironments.file.invalidEnvironmentWarning",
        defaultMessage: "This environment file is invalid. Saving will replace its contents",
      },
      readError: {
        id: "settings.localEnvironments.file.readFailure",
        defaultMessage: "Unable to load this environment file. Try again",
      },
      retry: { id: "settings.localEnvironments.retry", defaultMessage: "Retry" },
      setup: { id: "threadPage.runAction.environment.setup", defaultMessage: "Set up local environment" },
    })
    n.d(t, {}, { y: s })
  },
  O1Cs(e, t, n) {
    var s = n("fo2r"),
      l = n("H5Qk"),
      a = n("SPnB"),
      i = n("OFP1"),
      r = n("GaA7"),
      o = n("OWtl"),
      c = n("jBHQ")
    let d = { section: "codex-cloud", searchParams: { tab: "personal-vault" } },
      m = (0, l.YK)({
        create: { id: "settings.codexCloud.create", defaultMessage: "Create environment" },
        addProject: { id: "settings.localEnvironments.workspace.add", defaultMessage: "Add project" },
        vaultFilter: { id: "personalVault.filters", defaultMessage: "Vault entry type" },
        vaultImport: { id: "personalVault.importAction", defaultMessage: "Import" },
        vaultAdd: { id: "personalVault.addEntry", defaultMessage: "Add" },
        all: { id: "personalVault.filterAll", defaultMessage: "All types" },
        not_sensitive: { id: "personalVault.filterVariables", defaultMessage: "Environment Variables" },
        sensitive: { id: "personalVault.networkSecrets", defaultMessage: "Network secrets" },
      }),
      u = { all: m.all, not_sensitive: m.not_sensitive, sensitive: m.sensitive },
      p = {
        create: { section: "codex-cloud", id: "create-cloud-environment", title: m.create },
        addProject: { section: "local-environments", id: "local-environment-add-project", title: m.addProject },
        vaultFilter: { ...d, id: "vault-entry-type", title: m.vaultFilter, options: Object.values(u) },
        vaultImport: { ...d, id: "import-personal-vault", title: m.vaultImport, keywords: [m.not_sensitive] },
        vaultAdd: { ...d, id: "add-personal-vault-entry", title: m.vaultAdd, keywords: [m.not_sensitive, m.sensitive] },
      },
      g = (0, s.un)(o.u, ({ get: e }) => {
        if (!e(i.Py)) return []
        let t = [p.create]
        return (
          e(a.PO).authLoading ||
            null == e(a.chatGptAuthenticatedAccountId$) ||
            null == e(a.chatGptAuthenticatedUserId$) ||
            (t.push(p.vaultFilter, p.vaultAdd), r.appServices?.localPersonalSecrets != null && t.push(p.vaultImport)),
          t
        )
      }),
      f = (0, s.un)(o.u, ({ get: e }) =>
        e(c.P, "375130565") ? { ...p.addProject, section: "worktrees", searchParams: { tab: "environments" } } : null,
      )
    n.d(t, {}, { Sd: p, iJ: u, nZ: f, xz: g })
  },
  V39R(e, t, n) {
    n.d(t, { LocalEnvironmentsSettingsContent: () => eE })
    var s = n("alUj"),
      l = n("niyd"),
      a = n("rQOT"),
      i = n("Q2Lg"),
      r = n("fo2r"),
      o = n("meUz"),
      c = n("AApV"),
      d = n("VsZQ"),
      m = n("Uokk"),
      u = n("To5n"),
      p = n("ygO2"),
      g = n("HOLv"),
      f = n("UtcH"),
      v = n("Wbxh"),
      x = n("nn0H"),
      h = n("BQ8Y"),
      j = n("O8dD"),
      b = n("xNQs"),
      y = n("Zt82")
    function S(e, t) {
      return t?.label ?? (0, y.P)(e) ?? e
    }
    var E = n("pki7"),
      k = n("XsHM"),
      A = n("OWtl"),
      w = n("jxU8"),
      N = n("BSnr"),
      M = n("fHlE"),
      P = n("odCE"),
      C = n("AWNZ"),
      _ = n("QyE3"),
      I = n("ZEx5"),
      z = n("qUPv"),
      $ = n("SOLA"),
      R = n("kfGJ"),
      T = n("tCrR"),
      L = n("hZax"),
      O = n("hNt3"),
      U = n("pAJp"),
      D = n("aTcy"),
      F = n("Ot7V")
    function X() {
      let e,
        t = (0, l.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)("div", {
              className: "select-none",
              children: (0, s.jsx)(m.A, {
                id: "settings.localEnvironments.workspaceSelect.descriptionWithLink",
                defaultMessage:
                  "Local environments tell ChatGPT how to set up worktrees for a project. <learnMore>Learn more</learnMore>",
                values: { learnMore: W },
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function W(e) {
      return (0, s.jsx)("a", {
        className: "inline-flex items-center gap-1 text-base text-link-primary!",
        href: D.pU,
        target: "_blank",
        rel: "noreferrer",
        onClick: H,
        children: e,
      })
    }
    function H(e) {
      ;(0, F.PQ)({ event: e, href: D.pU, initiator: "open_in_browser_bridge" })
    }
    var Q = n("TlLQ"),
      V = n("on57"),
      B = n("evwP"),
      J = n("PTWq"),
      Z = n("zXOI"),
      q = n("jHDJ"),
      K = n("Tr6k"),
      G = n("gTr2")
    function Y(e) {
      let t,
        n,
        a,
        i,
        r,
        u,
        p,
        g,
        f,
        v = (0, l.c)(29),
        { actions: x, lifecycle: h, scriptType: j } = e,
        b = (0, d.A)(),
        [y, S] = (0, c.useState)("default"),
        E = h?.script ?? "",
        k = "default" === y ? null : (h?.[y]?.script ?? ""),
        A = "" === k && E.length > 0,
        w = null == k || A ? E : k
      v[0] !== E.length || v[1] !== h
        ? ((t = E.length > 0 || o.jtP.some((e) => !!h?.[e]?.script)), (v[0] = E.length), (v[1] = h), (v[2] = t))
        : (t = v[2])
      let M = t,
        P = "setup" === j
      return (
        v[3] !== P
          ? ((n = P ? (0, s.jsx)(m.A, { ...K.n.setupScript }) : (0, s.jsx)(m.A, { ...K.n.cleanupScript })),
            (a = P
              ? (0, s.jsx)(m.A, {
                  id: "settings.localEnvironments.environment.setup.description",
                  defaultMessage: "This script runs on worktree creation",
                })
              : (0, s.jsx)(m.A, { ...K.n.cleanupDescription })),
            (v[3] = P),
            (v[4] = n),
            (v[5] = a))
          : ((n = v[4]), (a = v[5])),
        v[6] !== x || v[7] !== n || v[8] !== a
          ? ((i = (0, s.jsx)(N.X.Header, { title: n, subtitle: a, actions: x })),
            (v[6] = x),
            (v[7] = n),
            (v[8] = a),
            (v[9] = i))
          : (i = v[9]),
        v[10] !== M || v[11] !== b || v[12] !== y || v[13] !== P
          ? ((r = M
              ? (0, s.jsx)(G.t, {
                  leadingOption: "default",
                  selectedId: y,
                  onSelect: S,
                  ariaLabel: P
                    ? b.formatMessage(K.n.setupPlatformSelector)
                    : b.formatMessage(K.n.cleanupPlatformSelector),
                })
              : null),
            (v[10] = M),
            (v[11] = b),
            (v[12] = y),
            (v[13] = P),
            (v[14] = r))
          : (r = v[14]),
        v[15] !== y || v[16] !== A
          ? ((u =
              "default" !== y && A
                ? (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(m.A, {
                      id: "settings.localEnvironments.environment.platformUsesDefault",
                      defaultMessage: "No platform override. Using the default script",
                    }),
                  })
                : null),
            (v[15] = y),
            (v[16] = A),
            (v[17] = u))
          : (u = v[17]),
        v[18] !== M || v[19] !== w || v[20] !== y
          ? ((p =
              w.length > 0
                ? (0, s.jsx)(q.CodeSnippet, {
                    language: "win32" === y ? "text" : "bash",
                    content: w,
                    shouldWrapCode: !0,
                    codeContainerClassName: "max-h-56",
                  })
                : (0, s.jsx)(I.t, {
                    variant: "secondary",
                    children: (0, s.jsx)(C.ic, {
                      label:
                        "default" !== y && M
                          ? (0, s.jsx)(m.A, {
                              id: "settings.localEnvironments.environment.platformScript.empty",
                              defaultMessage: "No script configured for this platform",
                            })
                          : (0, s.jsx)(m.A, {
                              id: "settings.localEnvironments.environment.script.empty",
                              defaultMessage: "No script configured",
                            }),
                      control: null,
                      size: "compact",
                    }),
                  })),
            (v[18] = M),
            (v[19] = w),
            (v[20] = y),
            (v[21] = p))
          : (p = v[21]),
        v[22] !== r || v[23] !== u || v[24] !== p
          ? ((g = (0, s.jsxs)(N.X.Content, { className: "gap-2", children: [r, u, p] })),
            (v[22] = r),
            (v[23] = u),
            (v[24] = p),
            (v[25] = g))
          : (g = v[25]),
        v[26] !== i || v[27] !== g
          ? ((f = (0, s.jsxs)(N.X, { className: "gap-2", children: [i, g] })), (v[26] = i), (v[27] = g), (v[28] = f))
          : (f = v[28]),
        f
      )
    }
    var ee = n("BsEo"),
      et = n("EjYe")
    function en(e) {
      let t,
        n,
        a,
        i = (0, l.c)(12),
        { configExists: r, initialEnvironment: o, hasParseError: c, hasReadError: d } = e,
        u = null != o,
        p = o?.actions
      return (
        i[0] !== r || i[1] !== c || i[2] !== u || i[3] !== d
          ? ((t =
              !u || c || d
                ? (0, s.jsx)(N.X, {
                    className: "gap-2",
                    children: (0, s.jsxs)(N.X.Content, {
                      children: [
                        r
                          ? null
                          : (0, s.jsx)(I.t, {
                              children: (0, s.jsx)(B.W, {
                                layout: "settings-row",
                                children: (0, s.jsx)(m.A, {
                                  id: "settings.localEnvironments.environment.empty",
                                  defaultMessage: "No local environment is configured for this project yet",
                                }),
                              }),
                            }),
                        c
                          ? (0, s.jsx)("div", {
                              className: "mt-2 text-sm text-danger",
                              children: (0, s.jsx)(m.A, { ...b.y.parseError }),
                            })
                          : null,
                        d
                          ? (0, s.jsx)("div", {
                              className: "mt-2 text-sm text-danger",
                              children: (0, s.jsx)(m.A, { ...b.y.readError }),
                            })
                          : null,
                      ],
                    }),
                  })
                : null),
            (i[0] = r),
            (i[1] = c),
            (i[2] = u),
            (i[3] = d),
            (i[4] = t))
          : (t = i[4]),
        i[5] !== p || i[6] !== u || i[7] !== o
          ? ((n = u
              ? (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(Y, { actions: (0, s.jsx)(ee.r, {}), lifecycle: o.setup, scriptType: "setup" }),
                    (0, s.jsx)(Y, { lifecycle: o.cleanup, scriptType: "cleanup" }),
                    (0, s.jsxs)(N.X, {
                      className: "gap-2",
                      children: [
                        (0, s.jsx)(N.X.Header, {
                          title: (0, s.jsx)(m.A, {
                            id: "settings.localEnvironments.environment.actionsLabel",
                            defaultMessage: "Actions",
                          }),
                          subtitle: (0, s.jsx)(m.A, { ...K.n.actionsDescription }),
                        }),
                        (0, s.jsx)(N.X.Content, {
                          children: (0, s.jsx)(I.t, {
                            children:
                              null != p && p.length > 0
                                ? p.map(es)
                                : (0, s.jsx)(B.W, {
                                    layout: "settings-row",
                                    children: (0, s.jsx)(m.A, { ...K.n.actionsEmpty }),
                                  }),
                          }),
                        }),
                      ],
                    }),
                  ],
                })
              : null),
            (i[5] = p),
            (i[6] = u),
            (i[7] = o),
            (i[8] = n))
          : (n = i[8]),
        i[9] !== t || i[10] !== n
          ? ((a = (0, s.jsxs)(s.Fragment, { children: [t, n] })), (i[9] = t), (i[10] = n), (i[11] = a))
          : (a = i[11]),
        a
      )
    }
    function es(e, t) {
      return (0, s.jsx)(el, { action: e }, `${e.name}-${t}`)
    }
    function el(e) {
      let t,
        n,
        a,
        i,
        r,
        o,
        d,
        u = (0, l.c)(25),
        { action: g } = e,
        [f, v] = (0, c.useState)(!1),
        x = (0, c.useId)()
      if (u[0] !== g.command) {
        let e
        ;(u[2] === Symbol.for("react.memo_cache_sentinel") ? ((e = /\r?\n/), (u[2] = e)) : (e = u[2]),
          (t = g.command.trimEnd().split(e)),
          (u[0] = g.command),
          (u[1] = t))
      } else t = u[1]
      let h = t,
        j = h.length > 1
      u[3] !== g.command || u[4] !== j
        ? ((n = j
            ? (0, s.jsx)(C.ic, {
                label: null,
                control: (0, s.jsx)("code", {
                  className: "block w-full font-mono text-xs break-all whitespace-pre-wrap",
                  dir: "ltr",
                  children: g.command,
                }),
                variant: "nested",
              })
            : null),
          (u[3] = g.command),
          (u[4] = j),
          (u[5] = n))
        : (n = u[5])
      let b = j && f,
        y = g.icon ?? "tool"
      return (
        u[6] !== y
          ? ((a = (0, s.jsx)("span", { className: "text-secondary", children: (0, s.jsx)(Z.M, { icon: y }) })),
            (u[6] = y),
            (u[7] = a))
          : (a = u[7]),
        u[8] !== h[0]
          ? ((i = (0, s.jsx)("code", { className: "font-mono text-wrap break-all", dir: "ltr", children: h[0] })),
            (u[8] = h[0]),
            (u[9] = i))
          : (i = u[9]),
        u[10] !== g.name || u[11] !== x || u[12] !== f || u[13] !== j
          ? ((r = j
              ? (0, s.jsxs)(p.$, {
                  "aria-controls": x,
                  "aria-expanded": f,
                  color: "ghost",
                  size: "icon",
                  uniform: !0,
                  onClick: () => {
                    v(!f)
                  },
                  children: [
                    (0, s.jsx)("span", {
                      className: "sr-only",
                      children: f
                        ? (0, s.jsx)(m.A, {
                            id: "settings.localEnvironments.environment.action.hideCommand",
                            defaultMessage: "Hide full command for {actionName}",
                            values: { actionName: g.name },
                          })
                        : (0, s.jsx)(m.A, {
                            id: "settings.localEnvironments.environment.action.showCommand",
                            defaultMessage: "Show full command for {actionName}",
                            values: { actionName: g.name },
                          }),
                    }),
                    (0, s.jsx)(J.A, {
                      "aria-hidden": !0,
                      className: (0, V.A)(
                        "icon-2xs shrink-0 text-tertiary transition-transform",
                        f ? "rotate-0" : "-rotate-90",
                      ),
                    }),
                  ],
                })
              : null),
            (u[10] = g.name),
            (u[11] = x),
            (u[12] = f),
            (u[13] = j),
            (u[14] = r))
          : (r = u[14]),
        u[15] !== g.name || u[16] !== a || u[17] !== i || u[18] !== r
          ? ((o = (0, s.jsx)(C.ic, { icon: a, label: g.name, description: i, control: r })),
            (u[15] = g.name),
            (u[16] = a),
            (u[17] = i),
            (u[18] = r),
            (u[19] = o))
          : (o = u[19]),
        u[20] !== x || u[21] !== n || u[22] !== b || u[23] !== o
          ? ((d = (0, s.jsx)(et.H, { content: n, contentId: x, expanded: b, children: o })),
            (u[20] = x),
            (u[21] = n),
            (u[22] = b),
            (u[23] = o),
            (u[24] = d))
          : (d = u[24]),
        d
      )
    }
    var ea = n("JyQW"),
      ei = n("KoXI"),
      er = n("nGRg"),
      eo = n("zKw6"),
      ec = n.n(eo),
      ed = n("RNul"),
      em = n("UxN3"),
      eu = n("SSmX"),
      ep = n("ydnc"),
      eg = n("O1Cs"),
      ef = n("pO0d"),
      ev = n("bnxy")
    let ex = (0, n("H5Qk").YK)({
      selectProject: { id: "settings.localEnvironments.workspaceSelect.title", defaultMessage: "Select a project" },
      editEnvironment: { id: "settings.localEnvironments.environment.editAction", defaultMessage: "Edit" },
      createEnvironment: {
        id: "settings.localEnvironments.environment.create",
        defaultMessage: "Create local environment",
      },
    })
    function eh(e) {
      let t,
        n,
        a,
        i,
        r,
        o = (0, l.c)(9)
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(m.A, { ...ex.selectProject })), (o[0] = t))
          : (t = o[0]),
        o[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(ef.Ct, { title: eg.Sd.addProject.title })), (o[1] = n))
          : (n = o[1]),
        o[2] !== e.onAddWorkspace
          ? ((a = (0, s.jsx)(N.X.Header, {
              title: t,
              actions: (0, s.jsx)(ef.ek, {
                entry: eg.Sd.addProject,
                children: (0, s.jsx)(p.$, {
                  color: "secondary",
                  size: "toolbar",
                  onClick: e.onAddWorkspace,
                  children: n,
                }),
              }),
            })),
            (o[2] = e.onAddWorkspace),
            (o[3] = a))
          : (a = o[3]),
        o[4] !== e
          ? ((i = (0, s.jsx)(N.X.Content, {
              children: (0, s.jsx)("div", { className: "flex flex-col gap-2", children: (0, s.jsx)(ej, { ...e }) }),
            })),
            (o[4] = e),
            (o[5] = i))
          : (i = o[5]),
        o[6] !== a || o[7] !== i
          ? ((r = (0, s.jsxs)(N.X, { children: [a, i] })), (o[6] = a), (o[7] = i), (o[8] = r))
          : (r = o[8]),
        r
      )
    }
    function ej(e) {
      let t,
        n,
        a,
        i,
        r,
        o,
        c = (0, l.c)(33),
        {
          groups: u,
          hasError: g,
          hostId: f,
          isLoading: v,
          workspaceRoots: x,
          onAddWorkspace: h,
          onCreateEnvironment: j,
          onRetry: y,
          onSelectEnvironment: S,
        } = e,
        E = (0, d.A)()
      if (
        c[0] !== u ||
        c[1] !== g ||
        c[2] !== f ||
        c[3] !== E ||
        c[4] !== v ||
        c[5] !== h ||
        c[6] !== j ||
        c[7] !== y ||
        c[8] !== S ||
        c[9] !== x
      ) {
        r = Symbol.for("react.early_return_sentinel")
        e: {
          let e = new Set()
          if (v) {
            let e
            ;(c[15] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(P.j, {
                  children: (0, s.jsx)(m.A, {
                    id: "settings.localEnvironments.workspaceSelect.loading",
                    defaultMessage: "Loading projects\u2026",
                  }),
                })),
                (c[15] = e))
              : (e = c[15]),
              (r = e))
            break e
          }
          if (g) {
            let e, t, n, l
            ;(c[16] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(m.A, { ...b.y.retry })), (c[16] = e))
              : (e = c[16]),
              c[17] !== y
                ? ((t = (0, s.jsx)(p.$, { color: "secondary", size: "toolbar", onClick: y, children: e })),
                  (c[17] = y),
                  (c[18] = t))
                : (t = c[18]),
              c[19] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = (0, s.jsx)("span", {
                    className: "text-danger",
                    role: "alert",
                    children: (0, s.jsx)(m.A, {
                      id: "settings.localEnvironments.workspaceSelect.error",
                      defaultMessage: "Could not load projects",
                    }),
                  })),
                  (c[19] = n))
                : (n = c[19]),
              c[20] !== t
                ? ((l = (0, s.jsx)(I.t, { children: (0, s.jsx)(C.ic, { control: t, label: n }) })),
                  (c[20] = t),
                  (c[21] = l))
                : (l = c[21]),
              (r = l))
            break e
          }
          if (0 === x.length) {
            let e, t, n
            ;(c[22] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(m.A, {
                  id: "settings.localEnvironments.workspaceSelect.empty",
                  defaultMessage: "No projects yet. Add one to configure local environments.",
                })),
                (c[22] = e))
              : (e = c[22]),
              c[23] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, s.jsx)(ef.Ct, { title: eg.Sd.addProject.title })), (c[23] = t))
                : (t = c[23]),
              c[24] !== h
                ? ((n = (0, s.jsx)(I.t, {
                    children: (0, s.jsxs)("div", {
                      className: "flex flex-col gap-3 p-3 text-sm text-secondary",
                      children: [
                        e,
                        (0, s.jsx)("div", {
                          children: (0, s.jsx)(p.$, { color: "primary", size: "toolbar", onClick: h, children: t }),
                        }),
                      ],
                    }),
                  })),
                  (c[24] = h),
                  (c[25] = n))
                : (n = c[25]),
              (r = n))
            break e
          }
          ;((t = "flex flex-col gap-3"),
            (n = "list"),
            c[26] !== E
              ? ((a = E.formatMessage({
                  id: "settings.localEnvironments.workspaceSelect.listLabel",
                  defaultMessage: "Available projects",
                })),
                (c[26] = E),
                (c[27] = a))
              : (a = c[27]),
            (i = x.map((t) => {
              let n = (0, ev.XH)(t),
                l = u.find((s) => !e.has(`${s.projectId}:${n}`) && null != s.path && (0, ev.y7)(s.path, t)) ?? null
              return (
                null != l && e.add(`${l.projectId}:${n}`),
                (0, s.jsx)(
                  eb,
                  { hostId: f, resolvedProject: l, workspaceRoot: t, onCreateEnvironment: j, onSelectEnvironment: S },
                  `${l?.projectId ?? "unassigned"}:${t}`,
                )
              )
            })))
        }
        ;((c[0] = u),
          (c[1] = g),
          (c[2] = f),
          (c[3] = E),
          (c[4] = v),
          (c[5] = h),
          (c[6] = j),
          (c[7] = y),
          (c[8] = S),
          (c[9] = x),
          (c[10] = t),
          (c[11] = n),
          (c[12] = a),
          (c[13] = i),
          (c[14] = r))
      } else ((t = c[10]), (n = c[11]), (a = c[12]), (i = c[13]), (r = c[14]))
      return r !== Symbol.for("react.early_return_sentinel")
        ? r
        : (c[28] !== t || c[29] !== n || c[30] !== a || c[31] !== i
            ? ((o = (0, s.jsx)("div", { className: t, role: n, "aria-label": a, children: i })),
              (c[28] = t),
              (c[29] = n),
              (c[30] = a),
              (c[31] = i),
              (c[32] = o))
            : (o = c[32]),
          o)
    }
    function eb(e) {
      let t,
        n,
        a,
        i,
        u,
        f,
        v,
        h,
        j,
        y,
        E = (0, l.c)(70),
        { hostId: k, resolvedProject: A, workspaceRoot: w, onCreateEnvironment: N, onSelectEnvironment: M } = e,
        P = (0, d.A)()
      E[0] !== k || E[1] !== w
        ? ((t = { hostId: k, workspaceRoot: w }), (E[0] = k), (E[1] = w), (E[2] = t))
        : (t = E[2])
      let { data: _, isLoading: z, isFetching: $, error: R, refetch: T } = (0, r._U)(x.Ly, t)
      E[3] !== _ ? ((n = void 0 === _ ? [] : _), (E[3] = _), (E[4] = n)) : (n = E[4])
      let L = n,
        [U, D] = (0, c.useState)(!1),
        F = `local-environment-inherited-${(0, c.useId)()}`
      E[5] !== A ? ((a = null == A ? void 0 : (0, o.Np8)(A.projectId)), (E[5] = A), (E[6] = a)) : (a = E[6])
      let X = a,
        W = z || $,
        H = !W && null == R
      if (
        E[7] !== H ||
        E[8] !== L ||
        E[9] !== R ||
        E[10] !== F ||
        E[11] !== P ||
        E[12] !== N ||
        E[13] !== M ||
        E[14] !== X ||
        E[15] !== T ||
        E[16] !== A ||
        E[17] !== U ||
        E[18] !== W ||
        E[19] !== w
      ) {
        let e,
          t,
          n,
          l,
          a,
          r,
          o,
          c,
          d,
          x,
          j,
          y,
          k,
          _,
          z,
          $ = H
            ? (function (e, t) {
                let n = [],
                  s = []
                for (let l of e) (0, ev.y7)(eS(l.configPath), t) ? n.push(l) : s.push(l)
                return { projectEnvironments: n, inheritedEnvironments: s }
              })(L, w)
            : null,
          Q = $?.projectEnvironments ?? [],
          B = $?.inheritedEnvironments ?? [],
          Z = (0, O.Dz)(Q),
          q = A?.isCodexWorktree ? ep.A : eu.A
        E[25] !== R || E[26] !== P || E[27] !== A || E[28] !== w
          ? ((a = S(w, A)),
            (n = A?.gitRepos[0]?.ownerRepo?.owner ?? null),
            (t = null != R),
            (e = P.formatMessage(
              {
                id: "settings.localEnvironments.workspaceSelect.addLabel",
                defaultMessage: "Add environment to {projectName}",
              },
              { projectName: a },
            )),
            (l = P.formatMessage(
              { id: "settings.localEnvironments.workspaceSelect.openProject", defaultMessage: "Open {projectName}" },
              { projectName: a },
            )),
            (E[25] = R),
            (E[26] = P),
            (E[27] = A),
            (E[28] = w),
            (E[29] = e),
            (E[30] = t),
            (E[31] = n),
            (E[32] = l),
            (E[33] = a))
          : ((e = E[29]), (t = E[30]), (n = E[31]), (l = E[32]), (a = E[33]))
        let K = l
        E[34] !== H || E[35] !== L || E[36] !== w
          ? ((r = H ? (0, O.JT)(L, w) : null), (E[34] = H), (E[35] = L), (E[36] = w), (E[37] = r))
          : (r = E[37])
        let G = r
        E[38] !== P
          ? ((o = P.formatMessage({
              id: "settings.localEnvironments.workspaceSelect.loadingLabel",
              defaultMessage: "Loading environment",
            })),
            (E[38] = P),
            (E[39] = o))
          : (o = E[39])
        let Y = o
        E[40] !== P
          ? ((c = P.formatMessage({
              id: "settings.localEnvironments.workspaceSelect.errorLabel",
              defaultMessage: "Environment needs attention",
            })),
            (E[40] = P),
            (E[41] = c))
          : (c = E[41])
        let ee = c
        E[42] !== P || E[43] !== U
          ? ((d = U
              ? P.formatMessage({
                  id: "settings.localEnvironments.workspaceSelect.inherited.hide",
                  defaultMessage: "Hide inherited environments",
                })
              : P.formatMessage({
                  id: "settings.localEnvironments.workspaceSelect.inherited.show",
                  defaultMessage: "Show inherited environments",
                })),
            (E[42] = P),
            (E[43] = U),
            (E[44] = d))
          : (d = E[44])
        let en = d
        E[45] !== q
          ? ((x = (0, s.jsx)(q, { className: "icon-sm text-secondary" })), (E[45] = q), (E[46] = x))
          : (x = E[46])
        let es = x
        E[47] !== a
          ? ((j = (0, s.jsx)("span", { className: "block truncate", children: a })), (E[47] = a), (E[48] = j))
          : (j = E[48])
        let el = j,
          ei = null == G
        ;(E[49] !== G || E[50] !== N || E[51] !== X || E[52] !== w
          ? ((y = () => {
              null != G && N(w, G, X)
            }),
            (E[49] = G),
            (E[50] = N),
            (E[51] = X),
            (E[52] = w),
            (E[53] = y))
          : (y = E[53]),
          E[54] === Symbol.for("react.memo_cache_sentinel")
            ? ((k = (0, s.jsx)(g.I, { "aria-hidden": !1, asset: er.f })), (E[54] = k))
            : (k = E[54]),
          E[55] !== e || E[56] !== ei || E[57] !== y
            ? ((_ = (0, s.jsx)(p.$, {
                "aria-label": e,
                color: "secondary",
                disabled: ei,
                size: "toolbar",
                uniform: !0,
                onClick: y,
                children: k,
              })),
              (E[55] = e),
              (E[56] = ei),
              (E[57] = y),
              (E[58] = _))
            : (_ = E[58]),
          E[59] !== e || E[60] !== _
            ? ((z = (0, s.jsx)(ea.m, { content: e, children: _ })), (E[59] = e), (E[60] = _), (E[61] = z))
            : (z = E[61]))
        let eo = z
        ;((v = a),
          (h = "listitem"),
          (i = I.t),
          (u =
            null == Z
              ? (0, s.jsx)(C.ic, { control: eo, description: n, icon: es, label: el })
              : (0, s.jsx)(C.kG, {
                  actions: eo,
                  ariaLabel: K,
                  description: n,
                  icon: es,
                  label: el,
                  onClick: () => {
                    M(w, Z, X)
                  },
                })),
          (f = W
            ? (0, s.jsx)(C.ic, {
                control: null,
                icon: (0, s.jsx)(ed.y, { className: "icon-xs" }),
                label: Y,
                size: "compact",
              })
            : t
              ? (0, s.jsx)(C.ic, {
                  control: (0, s.jsx)(p.$, {
                    color: "secondary",
                    size: "toolbar",
                    onClick: () => {
                      T()
                    },
                    children: (0, s.jsx)(m.A, { ...b.y.retry }),
                  }),
                  label: (0, s.jsx)("span", { className: "text-danger", role: "alert", children: ee }),
                  size: "compact",
                })
              : (0, s.jsxs)(s.Fragment, {
                  children: [
                    Q.map((e) =>
                      (0, s.jsx)(
                        ey,
                        {
                          environment: e,
                          errorLabel: ee,
                          onSelectEnvironment: () => {
                            M(w, e.configPath, X)
                          },
                        },
                        e.configPath,
                      ),
                    ),
                    B.length > 0
                      ? (0, s.jsx)(et.H, {
                          content: B.map((e) =>
                            (0, s.jsx)(
                              ey,
                              {
                                environment: e,
                                errorLabel: ee,
                                sourceFolderName: (0, ev.Q0)(eS(e.configPath)),
                                onSelectEnvironment: () => {
                                  M(w, e.configPath, X)
                                },
                              },
                              e.configPath,
                            ),
                          ),
                          contentId: F,
                          expanded: U,
                          children: (0, s.jsx)(C.ic, {
                            control: (0, s.jsx)(p.$, {
                              "aria-controls": F,
                              "aria-expanded": U,
                              "aria-label": en,
                              color: "ghost",
                              size: "icon",
                              uniform: !0,
                              onClick: () => {
                                D(!U)
                              },
                              children: (0, s.jsx)(J.A, {
                                className: (0, V.A)(
                                  "icon-2xs text-tertiary transition-transform",
                                  U ? "rotate-0" : "-rotate-90",
                                ),
                              }),
                            }),
                            label: (0, s.jsx)(m.A, {
                              id: "settings.localEnvironments.workspaceSelect.inherited",
                              defaultMessage: "Inherited environments ({count})",
                              values: { count: B.length },
                            }),
                            size: "compact",
                          }),
                        })
                      : null,
                  ],
                })),
          (E[7] = H),
          (E[8] = L),
          (E[9] = R),
          (E[10] = F),
          (E[11] = P),
          (E[12] = N),
          (E[13] = M),
          (E[14] = X),
          (E[15] = T),
          (E[16] = A),
          (E[17] = U),
          (E[18] = W),
          (E[19] = w),
          (E[20] = i),
          (E[21] = u),
          (E[22] = f),
          (E[23] = v),
          (E[24] = h))
      } else ((i = E[20]), (u = E[21]), (f = E[22]), (v = E[23]), (h = E[24]))
      return (
        E[62] !== i || E[63] !== u || E[64] !== f
          ? ((j = (0, s.jsxs)(i, { children: [u, f] })), (E[62] = i), (E[63] = u), (E[64] = f), (E[65] = j))
          : (j = E[65]),
        E[66] !== v || E[67] !== h || E[68] !== j
          ? ((y = (0, s.jsx)("div", { "aria-label": v, role: h, children: j })),
            (E[66] = v),
            (E[67] = h),
            (E[68] = j),
            (E[69] = y))
          : (y = E[69]),
        y
      )
    }
    function ey(e) {
      let t,
        n,
        a,
        i,
        r,
        o,
        c,
        u,
        p = (0, l.c)(23),
        { environment: g, errorLabel: f, sourceFolderName: v, onSelectEnvironment: x } = e,
        h = (0, d.A)()
      if (
        p[0] !== g.configPath ||
        p[1] !== g.environment ||
        p[2] !== g.type ||
        p[3] !== f ||
        p[4] !== h ||
        p[5] !== v
      ) {
        t = (0, ev.Q0)(g.configPath)
        let e = "success" === g.type && g.environment?.name != null && g.environment.name.length > 0,
          s = e ? g.environment.name : t,
          l = "error" === g.type
        n = l || (e && t !== s) ? t : null
        let r = (a = l ? { name: t, style: "text-danger", label: f } : { name: s, label: s }).name
        ;((i =
          null == v
            ? h.formatMessage(
                {
                  id: "settings.localEnvironments.workspaceSelect.viewAction",
                  defaultMessage: "View {environmentName}",
                },
                { environmentName: r },
              )
            : h.formatMessage(
                {
                  id: "settings.localEnvironments.workspaceSelect.viewInheritedAction",
                  defaultMessage: "View {environmentName} from {sourceFolderName}",
                },
                { environmentName: r, sourceFolderName: v },
              )),
          (p[0] = g.configPath),
          (p[1] = g.environment),
          (p[2] = g.type),
          (p[3] = f),
          (p[4] = h),
          (p[5] = v),
          (p[6] = t),
          (p[7] = n),
          (p[8] = a),
          (p[9] = i))
      } else ((t = p[6]), (n = p[7]), (a = p[8]), (i = p[9]))
      let j = i
      return (
        p[10] !== t || p[11] !== n || p[12] !== v
          ? ((r =
              null == v
                ? n
                : (0, s.jsx)(m.A, {
                    id: "settings.localEnvironments.workspaceSelect.inheritedSource",
                    defaultMessage: "From {sourceFolderName} \xb7 {fileName}",
                    values: { fileName: t, sourceFolderName: v },
                  })),
            (p[10] = t),
            (p[11] = n),
            (p[12] = v),
            (p[13] = r))
          : (r = p[13]),
        p[14] !== a.label || p[15] !== a.style
          ? ((o = (0, s.jsx)("span", { className: a.style, children: a.label })),
            (p[14] = a.label),
            (p[15] = a.style),
            (p[16] = o))
          : (o = p[16]),
        p[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, s.jsx)(em.bF, {
              className: "-rotate-90 text-tertiary",
              "aria-hidden": !1,
              asset16: ei.K,
              legacyIcon: J.A,
              legacyClassName: "icon-2xs",
            })),
            (p[17] = c))
          : (c = p[17]),
        p[18] !== x || p[19] !== r || p[20] !== o || p[21] !== j
          ? ((u = (0, s.jsx)(C.kG, { ariaLabel: j, description: r, label: o, onClick: x, trailing: c })),
            (p[18] = x),
            (p[19] = r),
            (p[20] = o),
            (p[21] = j),
            (p[22] = u))
          : (u = p[22]),
        u
      )
    }
    function eS(e) {
      let t = (0, ev.Fd)(e),
        n = ec().posix.dirname(t),
        s = ec().posix.dirname(n)
      return "environments" !== ec().posix.basename(n) || ".codex" !== ec().posix.basename(s)
        ? t
        : ec().posix.dirname(s)
    }
    function eE(e) {
      let t,
        n,
        y,
        k,
        w,
        _,
        D,
        F,
        W,
        H,
        V,
        B,
        J,
        Z,
        q,
        K,
        G,
        Y,
        ee,
        et,
        es,
        el,
        ea,
        ei,
        er,
        eo,
        ec,
        ed = (0, l.c)(146),
        { settingsHostId: em } = e,
        eu = (0, r.gh)(A.u),
        ep = (0, L.Zj)("375130565"),
        eg = (0, d.A)(),
        [ef] = (0, u.ok)(),
        ev = (0, u.zy)(),
        ej = (0, u.Zp)(),
        eb = null != (0, u.RQ)(Q.FO)
      ed[0] !== eb || ed[1] !== ev || ed[2] !== ef
        ? ((t = eb ? (0, Q.pN)(ef, ev.state) : null), (ed[0] = eb), (ed[1] = ev), (ed[2] = ef), (ed[3] = t))
        : (t = ed[3])
      let ey = t,
        eS = ey?.hostId ?? em,
        { error: eE, isFetching: eN, isLoading: eM, refetch: eP } = (0, r._U)(v.$B, o.Q2Y.LOCAL_PROJECTS),
        { error: eC, isFetching: e_, isLoading: eI, refetch: ez } = (0, r._U)(v.$B, o.Q2Y.REMOTE_PROJECTS),
        e$ = (0, r.Ul)(T.bh),
        eR = (0, M.j)(e$, eS),
        eT = eR.flatMap(eA)
      ed[4] !== eE || ed[5] !== eN || ed[6] !== eM || ed[7] !== eC || ed[8] !== e_ || ed[9] !== eI || ed[10] !== eS
        ? ((n = eS === R.fI ? { loading: eM, fetching: eN, error: eE } : { loading: eI, fetching: e_, error: eC }),
          (ed[4] = eE),
          (ed[5] = eN),
          (ed[6] = eM),
          (ed[7] = eC),
          (ed[8] = e_),
          (ed[9] = eI),
          (ed[10] = eS),
          (ed[11] = n))
        : (n = ed[11])
      let eL = n
      ed[12] !== ey?.workspaceRoot || ed[13] !== ef
        ? ((y = ey?.workspaceRoot ?? ef.get("workspaceRoot")),
          (ed[12] = ey?.workspaceRoot),
          (ed[13] = ef),
          (ed[14] = y))
        : (y = ed[14])
      let [eO, eU] = (0, c.useState)(y)
      if (ed[15] !== ey?.projectId || ed[16] !== ef) {
        let e = ef.get("projectId")
        ;((k = c.useState),
          (w = ey?.projectId ?? (null == e ? null : (0, o.Np8)(e))),
          (ed[15] = ey?.projectId),
          (ed[16] = ef),
          (ed[17] = k),
          (ed[18] = w))
      } else ((k = ed[17]), (w = ed[18]))
      let [eD, eF] = k(w)
      ed[19] !== ey?.configPath || ed[20] !== ef
        ? ((_ = ey?.configPath ?? ef.get("configPath")), (ed[19] = ey?.configPath), (ed[20] = ef), (ed[21] = _))
        : (_ = ed[21])
      let [eX, eW] = (0, c.useState)(_)
      ed[22] !== ey || ed[23] !== ef
        ? ((D = null != ey || "edit" === ef.get("mode")), (ed[22] = ey), (ed[23] = ef), (ed[24] = D))
        : (D = ed[24])
      let [eH, eQ] = (0, c.useState)(D),
        eV = (0, c.useId)(),
        [eB, eJ] = (0, c.useState)(!1),
        [eZ, eq] = (0, c.useState)(!1),
        [eK, eG] = (0, c.useState)(null)
      ;(0, $.iv)(eV, eH && (eB || eZ))
      let [eY, e0] = (0, c.useState)(0),
        e1 = eO ?? null,
        e2 = null != e1 && (null != ey || eT.includes(e1) || null != eX) ? e1 : null,
        e3 = null != e2 ? (eR.find((e) => e.projectId === eD || (null == eD && e.path === e2)) ?? null) : null,
        e5 = null == e2
      ed[25] !== eu || ed[26] !== eS
        ? ((F = () => {
            eS !== R.fI ? (0, E.vd)({ hostId: eS }) : (0, E.T6)(eu, { openInNewChat: !1 })
          }),
          (ed[25] = eu),
          (ed[26] = eS),
          (ed[27] = F))
        : (F = ed[27])
      let e4 = F
      ed[28] !== eP || ed[29] !== ez || ed[30] !== eS
        ? ((W = () => {
            eS === R.fI ? eP() : ez()
          }),
          (ed[28] = eP),
          (ed[29] = ez),
          (ed[30] = eS),
          (ed[31] = W))
        : (W = ed[31])
      let e6 = W
      ed[32] !== eJ || ed[33] !== eQ || ed[34] !== eW
        ? ((H = () => {
            ;(eJ(!1), eF(null), eU(null), eW(null), eQ(!1))
          }),
          (ed[32] = eJ),
          (ed[33] = eQ),
          (ed[34] = eW),
          (ed[35] = H))
        : (H = ed[35])
      let e7 = H
      ed[36] !== ey || ed[37] !== ej || ed[38] !== eJ || ed[39] !== eQ
        ? ((V = () => {
            ;(eJ(!1), null != ey) ? ej(ey.returnTo, { replace: !0 }) : eQ(!1)
          }),
          (ed[36] = ey),
          (ed[37] = ej),
          (ed[38] = eJ),
          (ed[39] = eQ),
          (ed[40] = V))
        : (V = ed[40])
      let e8 = V
      ed[41] !== eB || ed[42] !== eZ || ed[43] !== eG
        ? ((B = (e) => {
            if (!eZ) {
              if (eB) return void eG(() => e)
              e()
            }
          }),
          (ed[41] = eB),
          (ed[42] = eZ),
          (ed[43] = eG),
          (ed[44] = B))
        : (B = ed[44])
      let e9 = B
      ed[45] !== eQ || ed[46] !== eW
        ? ((J = (e, t, n) => {
            ;(eF(n ?? null), eU(e), eW(t), eQ(!1))
          }),
          (ed[45] = eQ),
          (ed[46] = eW),
          (ed[47] = J))
        : (J = ed[47])
      let te = J
      ed[48] !== eQ || ed[49] !== eW
        ? ((Z = (e, t, n) => {
            ;(eF(n ?? null), eU(e), eW(t), eQ(!0))
          }),
          (ed[48] = eQ),
          (ed[49] = eW),
          (ed[50] = Z))
        : (Z = ed[50])
      let tt = Z,
        {
          data: tn,
          isLoading: ts,
          isFetching: tl,
          error: ta,
          refetch: ti,
        } = (0, r._U)(x.Ly, { hostId: eS, workspaceRoot: e2 }),
        tr = null != tn && !ts && !tl && null == ta
      ed[51] !== tr || ed[52] !== tn
        ? ((q = tr ? (0, O.Dz)(tn) : null), (ed[51] = tr), (ed[52] = tn), (ed[53] = q))
        : (q = ed[53])
      let to = q,
        tc = null != ey && null == ey.configPath && tr && null != e2 ? (0, O.JT)(tn, e2) : null,
        td = ey?.configPath ?? tc ?? (null == ey ? to : null)
      eH && null == eX && null != td && eW(td)
      let tm = eX ?? td,
        tu = null != e2 && null != tm,
        tp = tm ?? ""
      ;(ed[54] !== eS || ed[55] !== tp
        ? ((K = { configPath: tp, hostId: eS }), (ed[54] = eS), (ed[55] = tp), (ed[56] = K))
        : (K = ed[56]),
        ed[57] !== tu ? ((G = { enabled: tu }), (ed[57] = tu), (ed[58] = G)) : (G = ed[58]))
      let { data: tg, isLoading: tf, error: tv, refetch: tx } = (0, r._U)(h.R, K, G),
        th = tg?.environment?.type === "success" ? tg.environment.environment : null,
        tj = tg?.environment?.type === "error",
        tb = null != tv,
        ty = null != ta || null != tv
      ed[59] !== tx || ed[60] !== ti || ed[61] !== tm
        ? ((Y = () => {
            null == tm ? ti() : Promise.all([ti(), tx()])
          }),
          (ed[59] = tx),
          (ed[60] = ti),
          (ed[61] = tm),
          (ed[62] = Y))
        : (Y = ed[62])
      let tS = Y
      ed[63] !== tx || ed[64] !== ti || ed[65] !== eJ
        ? ((ee = async () => {
            ti()
            let e = await tx()
            null != e.data && null == e.error && (eJ(!1), e0(ek))
          }),
          (ed[63] = tx),
          (ed[64] = ti),
          (ed[65] = eJ),
          (ed[66] = ee))
        : (ee = ed[66])
      let tE = ee
      ed[67] !== tx || ed[68] !== eQ || ed[69] !== eW
        ? ((et = async () => {
            let e = await tx()
            e.isSuccess && (eW(e.data.configPath), eQ(!0))
          }),
          (ed[67] = tx),
          (ed[68] = eQ),
          (ed[69] = eW),
          (ed[70] = et))
        : (et = ed[70])
      let tk = et,
        tA = ts || (tl && null == tm) || (tu && tf)
      if (eb && null == ey) {
        let e
        return (
          ed[71] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(u.C5, { to: "/settings/local-environments", replace: !0 })), (ed[71] = e))
            : (e = ed[71]),
          e
        )
      }
      if (e5) {
        let e, t
        return (
          ed[72] !== ep
            ? ((e = ep ? (0, s.jsx)(U.x, { selectedTab: "environments" }) : null), (ed[72] = ep), (ed[73] = e))
            : (e = ed[73]),
          ed[74] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, s.jsx)(X, {})), (ed[74] = t)) : (t = ed[74]),
          (0, s.jsx)(ew, {
            stickyControls: e,
            subtitle: t,
            children: (0, s.jsx)(eh, {
              groups: eR,
              hasError: null != eL.error,
              hostId: eS,
              isLoading: eL.loading || (null != eL.error && eL.fetching),
              workspaceRoots: eT,
              onAddWorkspace: e4,
              onCreateEnvironment: tt,
              onRetry: e6,
              onSelectEnvironment: te,
            }),
          })
        )
      }
      let tw = S(e2, e3)
      ed[75] !== ey || ed[76] !== e7 || ed[77] !== e8 || ed[78] !== eH || ed[79] !== e9 || ed[80] !== tw
        ? ((es =
            null != ey
              ? (0, s.jsxs)(p.$, {
                  color: "ghost",
                  size: "toolbar",
                  onClick: () => e9(e8),
                  children: [
                    (0, s.jsx)(g.I, { "aria-hidden": !1, asset: a.z }),
                    (0, s.jsx)(m.A, { id: "settings.localEnvironments.breadcrumb.back", defaultMessage: "Back" }),
                  ],
                })
              : (0, s.jsx)(f.V, {
                  ancestors: [
                    {
                      id: "environments",
                      label: (0, s.jsx)(m.A, {
                        id: "settings.localEnvironments.breadcrumb.root",
                        defaultMessage: "Environments",
                      }),
                      onClick: () => e9(e7),
                    },
                    ...(eH ? [{ id: "workspace", label: tw, onClick: () => e9(e8) }] : []),
                  ],
                  current: eH
                    ? (0, s.jsx)(m.A, { id: "settings.localEnvironments.breadcrumb.edit", defaultMessage: "edit" })
                    : tw,
                })),
          (ed[75] = ey),
          (ed[76] = e7),
          (ed[77] = e8),
          (ed[78] = eH),
          (ed[79] = e9),
          (ed[80] = tw),
          (ed[81] = es))
        : (es = ed[81])
      let tN = es
      if (tA) {
        let e, t
        return (
          ed[82] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(P.j, {
                children: (0, s.jsx)(m.A, {
                  id: "settings.localEnvironments.loading.body",
                  defaultMessage: "Fetching your project configuration\u2026",
                }),
              })),
              (ed[82] = e))
            : (e = ed[82]),
          ed[83] !== tN
            ? ((t = (0, s.jsx)(ew, { backSlot: tN, children: e })), (ed[83] = tN), (ed[84] = t))
            : (t = ed[84]),
          t
        )
      }
      if (!tg || null == e2) {
        let e, t, n, l, a
        return (
          ed[85] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(N.X.Header, {
                title: (0, s.jsx)(m.A, {
                  id: "settings.localEnvironments.unavailable.title",
                  defaultMessage: "Local environments unavailable",
                }),
              })),
              (ed[85] = e))
            : (e = ed[85]),
          ed[86] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)(m.A, {
                id: "settings.localEnvironments.unavailable.body",
                defaultMessage: "We could not load local environment settings for this project",
              })),
              (ed[86] = t))
            : (t = ed[86]),
          ed[87] !== tS || ed[88] !== ty
            ? ((n = ty
                ? (0, s.jsx)(p.$, {
                    color: "secondary",
                    size: "toolbar",
                    type: "button",
                    onClick: tS,
                    children: (0, s.jsx)(m.A, { ...b.y.retry }),
                  })
                : null),
              (ed[87] = tS),
              (ed[88] = ty),
              (ed[89] = n))
            : (n = ed[89]),
          ed[90] !== n
            ? ((l = (0, s.jsxs)(N.X, {
                children: [
                  e,
                  (0, s.jsx)(N.X.Content, {
                    children: (0, s.jsx)(I.t, { children: (0, s.jsx)(C.ic, { label: t, control: n }) }),
                  }),
                ],
              })),
              (ed[90] = n),
              (ed[91] = l))
            : (l = ed[91]),
          ed[92] !== tN || ed[93] !== l
            ? ((a = (0, s.jsx)(ew, { backSlot: tN, children: l })), (ed[92] = tN), (ed[93] = l), (ed[94] = a))
            : (a = ed[94]),
          a
        )
      }
      ed[95] !== tg.configPath || ed[96] !== tg.exists || ed[97] !== tk || ed[98] !== eQ || ed[99] !== eW
        ? ((el = () => {
            tg.exists ? tk() : (eW(tg.configPath), eQ(!0))
          }),
          (ed[95] = tg.configPath),
          (ed[96] = tg.exists),
          (ed[97] = tk),
          (ed[98] = eQ),
          (ed[99] = eW),
          (ed[100] = el))
        : (el = ed[100])
      let tM = el
      if (eH) {
        let e, t, n, l, a
        ed[101] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(m.A, {
              id: "settings.localEnvironments.edit.title",
              defaultMessage: "Edit local environment",
            })),
            (ed[101] = e))
          : (e = ed[101])
        let i = `${eS}:${tg.configPath}:${eY}`
        return (
          ed[102] !== tg.configPath ||
          ed[103] !== tg.revision ||
          ed[104] !== tE ||
          ed[105] !== e8 ||
          ed[106] !== tS ||
          ed[107] !== tj ||
          ed[108] !== tb ||
          ed[109] !== th ||
          ed[110] !== e2 ||
          ed[111] !== eS ||
          ed[112] !== e3 ||
          ed[113] !== eJ ||
          ed[114] !== eq ||
          ed[115] !== i
            ? ((t = (0, s.jsx)(
                j.I,
                {
                  hostId: eS,
                  workspaceRoot: e2,
                  resolvedProject: e3,
                  configPath: tg.configPath,
                  expectedRevision: tg.revision,
                  initialEnvironment: th,
                  hasParseError: tj,
                  hasReadError: tb,
                  onDirtyChange: eJ,
                  onDiscardConflict: tE,
                  onRetryRead: tS,
                  onSavingChange: eq,
                  onSaved: e8,
                },
                i,
              )),
              (ed[102] = tg.configPath),
              (ed[103] = tg.revision),
              (ed[104] = tE),
              (ed[105] = e8),
              (ed[106] = tS),
              (ed[107] = tj),
              (ed[108] = tb),
              (ed[109] = th),
              (ed[110] = e2),
              (ed[111] = eS),
              (ed[112] = e3),
              (ed[113] = eJ),
              (ed[114] = eq),
              (ed[115] = i),
              (ed[116] = t))
            : (t = ed[116]),
          ed[117] !== eG ? ((n = () => eG(null)), (ed[117] = eG), (ed[118] = n)) : (n = ed[118]),
          ed[119] !== eK || ed[120] !== n
            ? ((l = (0, s.jsx)(z.W, { pendingNavigation: eK, onClearPendingNavigation: n })),
              (ed[119] = eK),
              (ed[120] = n),
              (ed[121] = l))
            : (l = ed[121]),
          ed[122] !== tN || ed[123] !== t || ed[124] !== l
            ? ((a = (0, s.jsxs)(ew, { backSlot: tN, title: e, children: [t, l] })),
              (ed[122] = tN),
              (ed[123] = t),
              (ed[124] = l),
              (ed[125] = a))
            : (a = ed[125]),
          a
        )
      }
      ed[126] !== tg.exists || ed[127] !== eg
        ? ((ea = tg.exists
            ? eg.formatMessage({
                id: "settings.localEnvironments.environment.editLabel",
                defaultMessage: "Edit local environment",
              })
            : void 0),
          (ed[126] = tg.exists),
          (ed[127] = eg),
          (ed[128] = ea))
        : (ea = ed[128])
      let tP = tg.exists ? "secondary" : "primary"
      ;(ed[129] !== tg.exists
        ? ((ei = tg.exists
            ? (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)(g.I, { "aria-hidden": !1, asset: i.h }),
                  (0, s.jsx)(m.A, { ...ex.editEnvironment }),
                ],
              })
            : (0, s.jsx)(m.A, { ...ex.createEnvironment })),
          (ed[129] = tg.exists),
          (ed[130] = ei))
        : (ei = ed[130]),
        ed[131] !== tM || ed[132] !== ea || ed[133] !== tP || ed[134] !== ei
          ? ((er = (0, s.jsx)(p.$, { "aria-label": ea, color: tP, size: "toolbar", onClick: tM, children: ei })),
            (ed[131] = tM),
            (ed[132] = ea),
            (ed[133] = tP),
            (ed[134] = ei),
            (ed[135] = er))
          : (er = ed[135]))
      let tC = th?.name
      return (
        ed[136] !== tg.exists || ed[137] !== tj || ed[138] !== tb || ed[139] !== th
          ? ((eo = (0, s.jsx)(en, {
              configExists: tg.exists,
              initialEnvironment: th,
              hasParseError: tj,
              hasReadError: tb,
            })),
            (ed[136] = tg.exists),
            (ed[137] = tj),
            (ed[138] = tb),
            (ed[139] = th),
            (ed[140] = eo))
          : (eo = ed[140]),
        ed[141] !== tN || ed[142] !== er || ed[143] !== tC || ed[144] !== eo
          ? ((ec = (0, s.jsx)(ew, { action: er, backSlot: tN, title: tC, children: eo })),
            (ed[141] = tN),
            (ed[142] = er),
            (ed[143] = tC),
            (ed[144] = eo),
            (ed[145] = ec))
          : (ec = ed[145]),
        ec
      )
    }
    function ek(e) {
      return e + 1
    }
    function eA(e) {
      return "local" === e.projectKind ? (0, k.l_)(e) : [e.path]
    }
    function ew(e) {
      let t,
        n,
        a = (0, l.c)(10),
        { action: i, backSlot: r, stickyControls: o, subtitle: c, title: d, children: m } = e,
        u = (0, L.Zj)("375130565")
      return (
        a[0] !== u || a[1] !== d
          ? ((t = void 0 === d ? (0, s.jsx)(_.s, { slug: u ? "worktrees" : "local-environments" }) : d),
            (a[0] = u),
            (a[1] = d),
            (a[2] = t))
          : (t = a[2]),
        a[3] !== i || a[4] !== r || a[5] !== m || a[6] !== o || a[7] !== c || a[8] !== t
          ? ((n = (0, s.jsx)(w.P, { action: i, title: t, subtitle: c, backSlot: r, stickyControls: o, children: m })),
            (a[3] = i),
            (a[4] = r),
            (a[5] = m),
            (a[6] = o),
            (a[7] = c),
            (a[8] = t),
            (a[9] = n))
          : (n = a[9]),
        n
      )
    }
  },
  qUPv(e, t, n) {
    var s = n("alUj"),
      l = n("niyd"),
      a = n("Uokk"),
      i = n("ygO2"),
      r = n("fUne"),
      o = n("mUDD")
    function c(e) {
      let t,
        n,
        c,
        d,
        m,
        u,
        p,
        g,
        f,
        v,
        x,
        h = (0, l.c)(22),
        { open: j, onKeepEditing: b, onDiscard: y, onCloseAutoFocus: S } = e
      return (
        h[0] !== S ? ((t = { onCloseAutoFocus: S }), (h[0] = S), (h[1] = t)) : (t = h[1]),
        h[2] !== b
          ? ((n = (e) => {
              e || b()
            }),
            (h[2] = b),
            (h[3] = n))
          : (n = h[3]),
        h[4] !== y
          ? ((c = (e) => {
              ;(e.preventDefault(), y())
            }),
            (h[4] = y),
            (h[5] = c))
          : (c = h[5]),
        h[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(r.L3, {
              children: (0, s.jsx)(a.A, {
                id: "settings.unsavedChanges.discardTitle",
                defaultMessage: "Discard changes?",
              }),
            })),
            (h[6] = d))
          : (d = h[6]),
        h[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, s.jsx)(o.OO, {
              children: (0, s.jsx)(o.c7, {
                title: d,
                subtitle: (0, s.jsx)(r.rr, {
                  children: (0, s.jsx)(a.A, {
                    id: "settings.unsavedChanges.discardDescription",
                    defaultMessage: "You have unsaved changes. If you leave now, your changes will be lost.",
                  }),
                }),
              }),
            })),
            (h[7] = m))
          : (m = h[7]),
        h[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(a.A, { id: "settings.unsavedChanges.keepEditing", defaultMessage: "Keep editing" })),
            (h[8] = u))
          : (u = h[8]),
        h[9] !== b
          ? ((p = (0, s.jsx)(i.$, { color: "secondary", type: "button", onClick: b, children: u })),
            (h[9] = b),
            (h[10] = p))
          : (p = h[10]),
        h[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, s.jsx)(i.$, {
              color: "danger",
              type: "submit",
              children: (0, s.jsx)(a.A, { id: "settings.unsavedChanges.discard", defaultMessage: "Discard changes" }),
            })),
            (h[11] = g))
          : (g = h[11]),
        h[12] !== p
          ? ((f = (0, s.jsx)(o.OO, { children: (0, s.jsxs)(o.Es, { children: [p, g] }) })), (h[12] = p), (h[13] = f))
          : (f = h[13]),
        h[14] !== c || h[15] !== f
          ? ((v = (0, s.jsxs)(o.R4, { as: "form", onSubmit: c, children: [m, f] })),
            (h[14] = c),
            (h[15] = f),
            (h[16] = v))
          : (v = h[16]),
        h[17] !== j || h[18] !== t || h[19] !== v || h[20] !== n
          ? ((x = (0, s.jsx)(r.lG, {
              open: j,
              contentProps: t,
              showDialogClose: !1,
              size: "compact",
              onOpenChange: n,
              children: v,
            })),
            (h[17] = j),
            (h[18] = t),
            (h[19] = v),
            (h[20] = n),
            (h[21] = x))
          : (x = h[21]),
        x
      )
    }
    n.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            n,
            a = (0, l.c)(7),
            { pendingNavigation: i, onClearPendingNavigation: r } = e,
            o = null != i
          return (
            a[0] !== r || a[1] !== i
              ? ((t = () => {
                  ;(r(), i?.())
                }),
                (a[0] = r),
                (a[1] = i),
                (a[2] = t))
              : (t = a[2]),
            a[3] !== r || a[4] !== o || a[5] !== t
              ? ((n = (0, s.jsx)(c, { open: o, onKeepEditing: r, onDiscard: t })),
                (a[3] = r),
                (a[4] = o),
                (a[5] = t),
                (a[6] = n))
              : (n = a[6]),
            n
          )
        },
        u: c,
      },
    )
  },
}
//# sourceMappingURL=754281.d4807a5f33.js.map
