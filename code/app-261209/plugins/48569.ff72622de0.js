export const __rspack_esm_ids = [48569]
export const __webpack_modules__ = {
  RmHA(e, t, l) {
    var n = l("alUj")
    ;(l("AApV"),
      (t.A = (e) =>
        (0, n.jsx)("svg", {
          preserveAspectRatio: "none",
          overflow: "visible",
          style: { display: "block" },
          width: 16,
          height: 16.0014,
          viewBox: "0 0 16 16.0014",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, n.jsx)("g", {
            id: "crossed-lg",
            children: (0, n.jsx)("path", {
              id: "vector",
              d: "M11.4039 3.80424C11.6226 3.58553 11.9774 3.58553 12.1961 3.80424C12.4148 4.02296 12.4148 4.37779 12.1961 4.5965L8.79219 8.00071L12.1961 11.4049L12.268 11.4932C12.4112 11.7106 12.3874 12.0059 12.1961 12.1972C12.0048 12.3885 11.7095 12.4123 11.4922 12.2691L11.4039 12.1972L8 8.79297L4.59609 12.1972C4.3774 12.4159 4.0226 12.4159 3.80391 12.1972C3.58521 11.9785 3.58521 11.6236 3.80391 11.4049L7.20781 8.00071L3.80391 4.5965L3.73203 4.50821C3.58875 4.29086 3.61265 3.99552 3.80391 3.80424C3.99517 3.61297 4.29048 3.58907 4.50781 3.73236L4.59609 3.80424L8 7.20845L11.4039 3.80424Z",
              fill: "currentColor",
            }),
          }),
        })))
  },
  NcBa(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("on57"),
      i = l("AApV")
    let s = { small: "-ms-1 size-5", medium: "-ms-1.5 size-6" }
    l.d(
      t,
      {},
      {
        v: function (e) {
          let t,
            l,
            o,
            u,
            c,
            d,
            g,
            p = (0, a.c)(19),
            { ariaLabel: h, children: m, size: f, surface: y } = e,
            x = void 0 === f ? "small" : f,
            b = void 0 === y ? "default" : y
          if (p[0] !== h || p[1] !== m || p[2] !== x || p[3] !== b) {
            d = Symbol.for("react.early_return_sentinel")
            e: {
              let e,
                a = i.Children.toArray(m)
              if (0 === a.length) {
                d = null
                break e
              }
              ;((t = null == h || void 0),
                (l = h),
                (o = "flex shrink-0 items-center"),
                (u = null == h ? void 0 : "img"),
                p[10] !== x || p[11] !== b
                  ? ((e = (e) =>
                      (0, n.jsx)("span", {
                        className: (0, r.A)(
                          "flex items-center justify-center overflow-hidden rounded-md first:ms-0",
                          "transparent" !== b && "ring-1 ring-inset",
                          "white" === b
                            ? "bg-brand-logo-background text-brand-logo-foreground ring-brand-logo-foreground/10"
                            : "text-default",
                          { "bg-surface ring-border": "default" === b, "bg-transparent": "transparent" === b },
                          s[x],
                        ),
                        children: e,
                      })),
                    (p[10] = x),
                    (p[11] = b),
                    (p[12] = e))
                  : (e = p[12]),
                (c = i.Children.map(a, e)))
            }
            ;((p[0] = h),
              (p[1] = m),
              (p[2] = x),
              (p[3] = b),
              (p[4] = t),
              (p[5] = l),
              (p[6] = o),
              (p[7] = u),
              (p[8] = c),
              (p[9] = d))
          } else ((t = p[4]), (l = p[5]), (o = p[6]), (u = p[7]), (c = p[8]), (d = p[9]))
          return d !== Symbol.for("react.early_return_sentinel")
            ? d
            : (p[13] !== t || p[14] !== l || p[15] !== o || p[16] !== u || p[17] !== c
                ? ((g = (0, n.jsx)("span", { "aria-hidden": t, "aria-label": l, className: o, role: u, children: c })),
                  (p[13] = t),
                  (p[14] = l),
                  (p[15] = o),
                  (p[16] = u),
                  (p[17] = c),
                  (p[18] = g))
                : (g = p[18]),
              g)
        },
      },
    )
  },
  VKqT(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("on57"),
      i = l("ygO2"),
      s = l("kPwM")
    l.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            l,
            o,
            u,
            c,
            d,
            g = (0, a.c)(15)
          g[0] !== e
            ? (({ appearance: t, className: l, uniform: u, ...o } = e),
              (g[0] = e),
              (g[1] = t),
              (g[2] = l),
              (g[3] = o),
              (g[4] = u))
            : ((t = g[1]), (l = g[2]), (o = g[3]), (u = g[4]))
          let p = "accent" === t ? "upgrade" : o.color
          g[5] !== t || g[6] !== l || g[7] !== u
            ? ((c = (0, r.A)(
                null != t && [
                  "gap-1 rounded-full",
                  "dismiss" === t || u ? s.A.dismissButton : s.A.action,
                  "primary" === t && s.A.primary,
                  "secondary" === t && s.A.secondary,
                ],
                l,
              )),
              (g[5] = t),
              (g[6] = l),
              (g[7] = u),
              (g[8] = c))
            : (c = g[8])
          let h = null != t && "accent" !== t
          return (
            g[9] !== o || g[10] !== p || g[11] !== c || g[12] !== h || g[13] !== u
              ? ((d = (0, n.jsx)(i.$, { ...o, color: p, className: c, unstyled: h, uniform: u })),
                (g[9] = o),
                (g[10] = p),
                (g[11] = c),
                (g[12] = h),
                (g[13] = u),
                (g[14] = d))
              : (d = g[14]),
            d
          )
        },
      },
    )
  },
  vfr2(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("oo8q"),
      i = l("nucZ"),
      s = l("AApV"),
      o = l("T1PX"),
      u = l("V8uZ"),
      c = l("ygO2"),
      d = l("MrQ5"),
      g = l("bVeK")
    let p = i.P.create(c.$)
    function h(e) {
      let { options: t } = e
      return t.length > 0
    }
    l.d(
      t,
      {},
      {
        j: function (e) {
          let t,
            l,
            c,
            m,
            f,
            y,
            x,
            b,
            _ = (0, a.c)(33),
            { label: w, triggerLabel: I, value: k, defaultValue: v, plugins: P, onChange: j } = e,
            A = (0, o.I)(),
            C = null != I,
            S = 0.15 * !A
          _[0] !== S ? ((t = { duration: S, ease: u.Wu }), (_[0] = S), (_[1] = t)) : (t = _[1])
          let E = t,
            U = +("rtl" !== (0, r.useDirection)()),
            N = !A
          _[2] !== C || _[3] !== U || _[4] !== A || _[5] !== E || _[6] !== I
            ? ((l =
                C &&
                (0, n.jsx)(i.P.span, {
                  className: "max-w-32 shrink-0 truncate ps-2 text-sm",
                  layout: !A && "position",
                  layoutAnchor: { x: U, y: 0.5 },
                  layoutDependency: C,
                  initial: !A && { opacity: 0 },
                  animate: { opacity: 1 },
                  transition: { duration: E.duration, ease: "easeIn" },
                  children: I,
                })),
              (_[2] = C),
              (_[3] = U),
              (_[4] = A),
              (_[5] = E),
              (_[6] = I),
              (_[7] = l))
            : (l = _[7])
          let T = !A && "position"
          if (
            (_[8] !== v || _[9] !== k
              ? ((c = k === v ? (0, n.jsx)(g.uG0, {}) : (0, n.jsx)(g.$51, {})), (_[8] = v), (_[9] = k), (_[10] = c))
              : (c = _[10]),
            _[11] !== C || _[12] !== T || _[13] !== c
              ? ((m = (0, n.jsx)(i.P.span, {
                  className: "grid size-token-button-composer shrink-0 place-items-center",
                  layout: T,
                  layoutDependency: C,
                  children: c,
                })),
                (_[11] = C),
                (_[12] = T),
                (_[13] = c),
                (_[14] = m))
              : (m = _[14]),
            _[15] !== C || _[16] !== w || _[17] !== N || _[18] !== l || _[19] !== m || _[20] !== E
              ? ((f = (0, n.jsxs)(p, {
                  "aria-label": w,
                  color: "ghost",
                  layout: N,
                  layoutDependency: C,
                  radius: "full",
                  size: "composerDictation",
                  transition: E,
                  children: [l, m],
                })),
                (_[15] = C),
                (_[16] = w),
                (_[17] = N),
                (_[18] = l),
                (_[19] = m),
                (_[20] = E),
                (_[21] = f))
              : (f = _[21]),
            _[22] !== j || _[23] !== P)
          ) {
            let e
            ;(_[25] !== j
              ? ((e = (e, t) => {
                  let { id: l, title: a, options: r } = e
                  return (0, n.jsxs)(
                    s.Fragment,
                    {
                      children: [
                        t > 0 && (0, n.jsx)(d.ms.Separator, {}),
                        null != a && (0, n.jsx)(d.ms.SectionLabel, { children: a }),
                        r.map((e) =>
                          (0, n.jsx)(
                            d.ms.RadioItem,
                            { value: e.value, icon: e.icon, onSelect: () => j(e.value), children: e.label },
                            e.value,
                          ),
                        ),
                      ],
                    },
                    l,
                  )
                }),
                (_[25] = j),
                (_[26] = e))
              : (e = _[26]),
              (y = P.filter(h).map(e)),
              (_[22] = j),
              (_[23] = P),
              (_[24] = y))
          } else y = _[24]
          return (
            _[27] !== y || _[28] !== k
              ? ((x = (0, n.jsx)(d.ms.RadioGroup, { value: k, children: y })), (_[27] = y), (_[28] = k), (_[29] = x))
              : (x = _[29]),
            _[30] !== x || _[31] !== f
              ? ((b = (0, n.jsx)(d.Ab, { align: "end", contentWidth: "menu", triggerButton: f, children: x })),
                (_[30] = x),
                (_[31] = f),
                (_[32] = b))
              : (b = _[32]),
            b
          )
        },
      },
    )
  },
  AyL4(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("JyQW"),
      i = l("on57"),
      s = l("RmHA"),
      o = l("TjgH"),
      u = l("MM0V"),
      c = l("VKqT"),
      d = l("bVeK"),
      g = l("kPwM")
    function p(e) {
      let t,
        l,
        r,
        o,
        u,
        p = (0, a.c)(21),
        { action: h, buttonRef: m, kind: f, variant: y } = e,
        x = void 0 === y ? "default" : y,
        b = h.icon,
        _ = "beacon" === x && "dismiss" === f,
        w = _ || (null != b && null == h.label)
      "beacon" === x && (t = "primary" === f ? "primary" : w ? "dismiss" : "secondary")
      let I = h.ariaLabel,
        k =
          "beacon" !== x &&
          (w
            ? "border-transparent text-codex-description hover:text-default"
            : "px-3 [@container_(max-width:400px)]:flex-1 [@container_(max-width:400px)]:justify-center")
      p[0] !== k ? ((l = (0, i.A)(k)), (p[0] = k), (p[1] = l)) : (l = p[1])
      let v = "primary" === f ? "primary" : "ghost"
      return (
        p[2] !== _
          ? ((r = _
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsx)(d.pgK, { className: g.A.desktopDismiss }),
                    (0, n.jsx)("span", {
                      className: g.A.mobileDismiss,
                      "aria-hidden": "true",
                      children: (0, n.jsx)(s.A, {}),
                    }),
                  ],
                })
              : null),
            (p[2] = _),
            (p[3] = r))
          : (r = p[3]),
        p[4] !== b || p[5] !== _ || p[6] !== x
          ? ((o = b && !_ ? (0, n.jsx)(b, { className: "beacon" === x ? void 0 : "icon-xs" }) : null),
            (p[4] = b),
            (p[5] = _),
            (p[6] = x),
            (p[7] = o))
          : (o = p[7]),
        p[8] !== h.ariaLabel ||
        p[9] !== h.disabled ||
        p[10] !== h.label ||
        p[11] !== h.loading ||
        p[12] !== h.onClick ||
        p[13] !== t ||
        p[14] !== m ||
        p[15] !== w ||
        p[16] !== l ||
        p[17] !== v ||
        p[18] !== r ||
        p[19] !== o
          ? ((u = (0, n.jsxs)(c.f, {
              ref: m,
              "aria-label": I,
              className: l,
              appearance: t,
              color: v,
              disabled: h.disabled,
              loading: h.loading,
              onClick: h.onClick,
              size: "composerSm",
              radius: "full",
              uniform: w,
              children: [r, o, h.label],
            })),
            (p[8] = h.ariaLabel),
            (p[9] = h.disabled),
            (p[10] = h.label),
            (p[11] = h.loading),
            (p[12] = h.onClick),
            (p[13] = t),
            (p[14] = m),
            (p[15] = w),
            (p[16] = l),
            (p[17] = v),
            (p[18] = r),
            (p[19] = o),
            (p[20] = u))
          : (u = p[20]),
        u
      )
    }
    l.d(
      t,
      {},
      {
        p: function (e) {
          let t,
            l,
            i = (0, a.c)(5),
            { children: s, tooltipSuffix: o } = e,
            u = o ? `${s} ${o}` : s
          return (
            i[0] !== s
              ? ((t = (0, n.jsx)("button", {
                  type: "button",
                  className: "block w-full text-start",
                  children: (0, n.jsx)("span", {
                    className: "line-clamp-2",
                    "data-tooltip-enablement-target": !0,
                    children: s,
                  }),
                })),
                (i[0] = s),
                (i[1] = t))
              : (t = i[1]),
            i[2] !== u || i[3] !== t
              ? ((l = (0, n.jsx)(r.m, {
                  preventDismissOnFastClick: !0,
                  enabledWhen: "target-overflows",
                  content: u,
                  children: t,
                })),
                (i[2] = u),
                (i[3] = t),
                (i[4] = l))
              : (l = i[4]),
            l
          )
        },
        w: function (e) {
          let t,
            l,
            r,
            s,
            c,
            d,
            h,
            m,
            f,
            y,
            x,
            b,
            _,
            w,
            I,
            k,
            v = (0, a.c)(61),
            {
              actionsPlacement: P,
              ariaLive: j,
              attachedToComposer: A,
              additionalActions: C,
              badge: S,
              density: E,
              description: U,
              dismissAction: N,
              leadingVisual: T,
              primaryAction: M,
              primaryActionRef: L,
              role: R,
              secondaryAction: O,
              title: D,
              variant: q,
            } = e,
            F = void 0 === P ? "aside" : P,
            G = void 0 !== A && A,
            B = void 0 === q ? "default" : q,
            z = "beacon" === B && !G && "aside" === F,
            V = null != C || null != M || null != O || (null != N && "beacon" !== B),
            K = z
              ? void 0
              : "self-center [@container_(max-width:400px)]:w-full [@container_(max-width:400px)]:self-stretch [@container_(max-width:400px)]:justify-center"
          if (
            v[0] !== F ||
            v[1] !== C ||
            v[2] !== N ||
            v[3] !== V ||
            v[4] !== M ||
            v[5] !== L ||
            v[6] !== O ||
            v[7] !== K ||
            v[8] !== z ||
            v[9] !== B
          ) {
            let e = {
                aside: K,
                body: "mt-3 w-full justify-end",
                bodyOnNarrow: "justify-start [@container_(max-width:400px)]:mt-3",
              }[F],
              a = (t) =>
                (0, n.jsxs)("div", {
                  className: (0, i.A)(
                    z ? g.A.actions : "flex items-center gap-2",
                    !z && "beacon" === B && "min-w-0 flex-wrap",
                    e,
                    t,
                  ),
                  children: [
                    O ? (0, n.jsx)(p, { action: O, kind: "secondary", variant: B }) : null,
                    M ? (0, n.jsx)(p, { action: M, buttonRef: L, kind: "primary", variant: B }) : null,
                    N && "beacon" !== B ? (0, n.jsx)(p, { action: N, kind: "dismiss" }) : null,
                    C,
                  ],
                })
            ;((l = V && "body" === F ? a() : null),
              (r = V && "bodyOnNarrow" === F ? a("hidden [@container_(max-width:400px)]:flex") : null),
              (t = V && "aside" === F ? a() : null),
              (s = V && "bodyOnNarrow" === F ? a("[@container_(max-width:400px)]:hidden") : null),
              (v[0] = F),
              (v[1] = C),
              (v[2] = N),
              (v[3] = V),
              (v[4] = M),
              (v[5] = L),
              (v[6] = O),
              (v[7] = K),
              (v[8] = z),
              (v[9] = B),
              (v[10] = t),
              (v[11] = l),
              (v[12] = r),
              (v[13] = s))
          } else ((t = v[10]), (l = v[11]), (r = v[12]), (s = v[13]))
          let Y = s,
            H = z ? "beacon" : "default",
            Q = "beacon" === B
          v[14] !== N || v[15] !== B
            ? ((c =
                "beacon" === B && null != N
                  ? (0, n.jsx)(p, { action: N, kind: "dismiss", variant: "beacon" })
                  : void 0),
              (v[14] = N),
              (v[15] = B),
              (v[16] = c))
            : (c = v[16])
          let W = z ? g.A.body : "flex min-w-0 items-center gap-2 [@container_(max-width:400px)]:items-start",
            $ = z && !T && g.A.noVisual
          ;(v[17] !== $ || v[18] !== W ? ((d = (0, i.A)(W, $)), (v[17] = $), (v[18] = W), (v[19] = d)) : (d = v[19]),
            v[20] !== F || v[21] !== T || v[22] !== z
              ? ((h = T
                  ? (0, n.jsx)("div", {
                      className: (0, i.A)(
                        z ? g.A.visual : "flex size-12 shrink-0 items-center justify-center self-center text-secondary",
                        "bodyOnNarrow" === F && "[@container_(max-width:400px)]:self-start",
                      ),
                      children: T,
                    })
                  : null),
                (v[20] = F),
                (v[21] = T),
                (v[22] = z),
                (v[23] = h))
              : (h = v[23]))
          let X = z ? g.A.copy : "min-w-0 flex-1"
          ;(v[24] !== z || v[25] !== B
            ? ((m = z
                ? g.A.title
                : (0, i.A)("min-w-0 text-default", "beacon" === B ? "text-sm font-bold" : "text-base font-medium")),
              (v[24] = z),
              (v[25] = B),
              (v[26] = m))
            : (m = v[26]),
            v[27] !== m || v[28] !== D
              ? ((f = (0, n.jsx)("div", { className: m, children: D })), (v[27] = m), (v[28] = D), (v[29] = f))
              : (f = v[29]),
            v[30] !== S
              ? ((y = S ? (0, n.jsx)(o.E, { variant: "outline", children: S }) : null), (v[30] = S), (v[31] = y))
              : (y = v[31]),
            v[32] !== f || v[33] !== y
              ? ((x = (0, n.jsxs)("div", { className: "flex flex-wrap items-center gap-2", children: [f, y] })),
                (v[32] = f),
                (v[33] = y),
                (v[34] = x))
              : (x = v[34]),
            v[35] !== z || v[36] !== B
              ? ((b = z
                  ? g.A.description
                  : (0, i.A)("text-sm text-pretty text-secondary", "beacon" === B ? "leading-5" : "leading-tight")),
                (v[35] = z),
                (v[36] = B),
                (v[37] = b))
              : (b = v[37]),
            v[38] !== U || v[39] !== b
              ? ((_ = (0, n.jsx)("div", { className: b, children: U })), (v[38] = U), (v[39] = b), (v[40] = _))
              : (_ = v[40]),
            v[41] !== l || v[42] !== r || v[43] !== X || v[44] !== x || v[45] !== _
              ? ((w = (0, n.jsxs)("div", { className: X, children: [x, _, l, r] })),
                (v[41] = l),
                (v[42] = r),
                (v[43] = X),
                (v[44] = x),
                (v[45] = _),
                (v[46] = w))
              : (w = v[46]),
            v[47] !== d || v[48] !== h || v[49] !== w
              ? ((I = (0, n.jsxs)("div", { className: d, children: [h, w] })),
                (v[47] = d),
                (v[48] = h),
                (v[49] = w),
                (v[50] = I))
              : (I = v[50]))
          let J = t ?? Y ?? void 0
          return (
            v[51] !== j ||
            v[52] !== G ||
            v[53] !== E ||
            v[54] !== R ||
            v[55] !== I ||
            v[56] !== J ||
            v[57] !== H ||
            v[58] !== Q ||
            v[59] !== c
              ? ((k = (0, n.jsx)(u.l, {
                  ariaLive: j,
                  role: R,
                  variant: H,
                  attachedToComposer: G,
                  density: E,
                  stackOnNarrow: !0,
                  wrapCtas: Q,
                  trailingAction: c,
                  content: I,
                  customCtas: J,
                })),
                (v[51] = j),
                (v[52] = G),
                (v[53] = E),
                (v[54] = R),
                (v[55] = I),
                (v[56] = J),
                (v[57] = H),
                (v[58] = Q),
                (v[59] = c),
                (v[60] = k))
              : (k = v[60]),
            k
          )
        },
      },
    )
  },
  UtcH(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("MdJ0"),
      i = l("on57"),
      s = l("AApV"),
      o = l("VsZQ"),
      u = l("HOLv"),
      c = l("ygO2")
    l.d(
      t,
      {},
      {
        V: function (e) {
          let t,
            l,
            d,
            g,
            p,
            h = (0, a.c)(17),
            { ancestors: m, current: f, textSm: y } = e,
            x = (0, o.A)()
          h[0] !== x
            ? ((t = x.formatMessage({ id: "toolbarBreadcrumb.label", defaultMessage: "Breadcrumb" })),
              (h[0] = x),
              (h[1] = t))
            : (t = h[1])
          let b = y ? "text-sm" : "text-base"
          if (
            (h[2] !== b
              ? ((l = (0, i.$)("flex min-w-0 items-center gap-1 text-codex-description", b)), (h[2] = b), (h[3] = l))
              : (l = h[3]),
            h[4] !== m || h[5] !== y)
          ) {
            let e
            ;(h[7] !== y
              ? ((e = (e, t) => {
                  let { id: l, ...a } = e,
                    o =
                      "content" in a
                        ? a.content
                        : (0, n.jsx)("span", { className: "min-w-0 truncate", children: a.label }),
                    d = o
                  if (!("content" in a)) {
                    let { label: e, ...t } = a,
                      l = { className: (0, i.$)("min-w-0", y && "text-sm"), color: "ghost", size: "toolbar" }
                    d =
                      null != t.to
                        ? (0, n.jsx)(c.z, { ...t, ...l, children: o })
                        : (0, n.jsx)(c.$, { ...l, onClick: t.onClick, children: o })
                  }
                  return (0, n.jsxs)(
                    s.Fragment,
                    { children: [t > 0 ? (0, n.jsx)(u.I, { className: "shrink-0", asset: r.q }) : null, d] },
                    l,
                  )
                }),
                (h[7] = y),
                (h[8] = e))
              : (e = h[8]),
              (d = m.map(e)),
              (h[4] = m),
              (h[5] = y),
              (h[6] = d))
          } else d = h[6]
          return (
            h[9] !== m.length || h[10] !== f
              ? ((g =
                  null != f
                    ? (0, n.jsxs)(n.Fragment, {
                        children: [
                          m.length > 0 ? (0, n.jsx)(u.I, { className: "shrink-0", asset: r.q }) : null,
                          (0, n.jsx)("span", {
                            "aria-current": "page",
                            className:
                              "flex h-token-button-composer min-w-0 flex-auto items-center truncate px-2 text-default",
                            children: f,
                          }),
                        ],
                      })
                    : null),
                (h[9] = m.length),
                (h[10] = f),
                (h[11] = g))
              : (g = h[11]),
            h[12] !== t || h[13] !== l || h[14] !== d || h[15] !== g
              ? ((p = (0, n.jsxs)("nav", { "aria-label": t, className: l, children: [d, g] })),
                (h[12] = t),
                (h[13] = l),
                (h[14] = d),
                (h[15] = g),
                (h[16] = p))
              : (p = h[16]),
            p
          )
        },
      },
    )
  },
  ltay(e, t, l) {
    var n = l("kjzf"),
      a = l("fo2r"),
      r = l("GaA7"),
      i = l("q77y"),
      s = l("OWtl"),
      o = l("rvFo"),
      u = l("Igx9")
    let c = (0, a.vU)(s.u, (e) => {
      let t = r.appServices?.externalAgentImport
      return {
        queryKey: [u.Tt, e],
        queryFn:
          null == t
            ? n.hT
            : ({ signal: l }) => (0, i.P)(t.readImportedConnectors({ hostId: e, providers: ["claude-cowork"] }), l),
        retry: !1,
        staleTime: o.D.FIVE_MINUTES,
      }
    })
    function d(e) {
      return null != e.logoUrl || null != e.logoUrlDark
    }
    l.d(
      t,
      {},
      {
        M: c,
        p: function ({ apps: e, candidates: t }) {
          let l = new Map(),
            n = new Map()
          for (let t of e) {
            l.set(t.id, t)
            let e = t.name.trim().toLowerCase(),
              a = n.get(e)
            ;(null == a || (!d(a) && d(t))) && n.set(e, t)
          }
          for (let e of t)
            if (null != e.codexAppId) {
              let t = l.get(e.codexAppId)
              null != t && n.set(e.name.trim().toLowerCase(), t)
            }
          let a = new Map()
          for (let { codexAppId: e, name: r } of t) {
            let t = (null == e ? void 0 : l.get(e)) ?? n.get(r.trim().toLowerCase())
            null == t || a.has(t.id) || a.set(t.id, t)
          }
          return [...a.values()]
        },
      },
    )
  },
  U2Lm(e, t, l) {
    var n = l("hOO0"),
      a = l("C3Kr"),
      r = l("ueue"),
      i = l("ltay")
    function s(e, t) {
      return (
        (0, r._s)(t.marketplaceName) &&
        (null != t.canonicalAppId ? (0, n.$)(t.canonicalAppId) === (0, n.$)(e.id) : (0, a.Y)(e, t.plugin))
      )
    }
    l.d(
      t,
      {},
      {
        R: function ({ candidates: e, directoryApps: t, plugins: l, runtimeApps: n, useCanonicalAppIds: o = !1 }) {
          let u = [],
            c = [],
            d = new Map(n.map((e) => [e.id, e])),
            g = new Set()
          for (let n of (0, i.p)({ apps: t, candidates: e })) {
            let e = l.filter((e) => (o ? s(n, e) : (0, r._s)(e.marketplaceName) && (0, a.Y)(n, e.plugin))),
              t = e[0]
            if (null == t || e.some((e) => e.plugin.installed)) {
              d.get(n.id)?.isAccessible || u.push(n)
              continue
            }
            g.has(t.plugin.id) || (g.add(t.plugin.id), c.push({ app: n, plugin: t }))
          }
          return { appsRequiringConnection: u, importedPlugins: c }
        },
        k: s,
      },
    )
  },
  agQ0(e, t, l) {
    l.d(t, { u: () => E })
    var n = l("fo2r"),
      a = l("HUHI"),
      r = l("OiCI"),
      i = l("Epxj"),
      s = l("Gg2s"),
      o = l("OWtl"),
      u = l("kfGJ"),
      c = l("oeej"),
      d = l("ltay"),
      g = l("CpsU"),
      p = l.n(g),
      h = l("i5ac"),
      m = l.n(h),
      f = l("hOO0"),
      y = l("OFP1"),
      x = l("ygu7"),
      b = l("EEop"),
      _ = l("Buqh"),
      w = l("mq2k"),
      I = l("ueue"),
      k = l("ndjw"),
      v = l("rvFo"),
      P = l("U2Lm")
    let j = (0, n.i1)(o.u, ({ hostId: e, apps: t }, { get: l }) => {
        let n,
          a = (0, i.hE)(e),
          s = l(r.tT),
          o = !!a || l(w.Y, e)
        if (null == o || (a && null == s) || (!a && e === u.fI && l(y.$S).authLoading))
          return { status: "loading", data: void 0 }
        let c = []
        if (!a) {
          let t = l(k.FM, { hostId: e }),
            a = l(k.lE, { hostId: e })
          c.push(t, a)
          let r = C(c)
          if (null != r) return r
          n = (0, I.vZ)({ hostId: e, workspaceRoots: t.data?.roots, codexHome: a.data?.codexHome })
        }
        let d = l(i.qF, { accountId: a ? s : null, hostId: e, roots: n }),
          g = a ? null : l(_.M, e)
        ;(c.push(d), null != g && c.push(g))
        let p = C(c)
        if (null != p) return p
        let h = m()([...(d.data ?? []), ...(g?.data?.plugins ?? [])], ({ plugin: e }) => e.id),
          x = t.filter((e) => !h.some((t) => (0, P.k)(e, t))),
          b =
            o && null != s && x.length > 0 ? l(A, { hostId: e, appIds: x.map((e) => (0, f.$)(e.id)), roots: n }) : null
        if (null != b) {
          let e = C([b])
          if (null != e) return e
        }
        let v = new Map(h.map((e) => [e.plugin.id, e]))
        for (let e of b?.data ?? []) {
          let t = v.get(e.plugin.id)
          v.set(
            e.plugin.id,
            t?.plugin.installed
              ? {
                  ...e,
                  plugin: {
                    ...e.plugin,
                    installed: !0,
                    installedAt: t.plugin.installedAt,
                    enabled: t.plugin.enabled,
                    installPolicy: t.plugin.installPolicy,
                    installPolicySource: t.plugin.installPolicySource,
                    localVersion: t.plugin.localVersion,
                    remotePluginId: e.plugin.remotePluginId ?? t.plugin.remotePluginId,
                  },
                }
              : e,
          )
        }
        return {
          status: "ready",
          data: { plugins: Array.from(v.values()), isFetching: c.some((e) => e.isFetching) || b?.isFetching === !0 },
        }
      }),
      A = (0, n.vU)(o.u, ({ hostId: e, appIds: t, roots: l }, { get: n, scope: a }) => {
        let i = n(r.tT)
        return {
          queryKey: ["plugins", "imported-details", e, i, t, l],
          queryFn: async ({ signal: n }) => {
            let r = []
            for (let s of p()(t, 4)) {
              n.throwIfAborted()
              let t = await Promise.all(
                s.map(async (t) => {
                  let { plugin_id: r } = await a.queryClient.fetchQuery((0, x.cO)(t, i))
                  if (null == r) return null
                  n.throwIfAborted()
                  let s = await a.queryClient.fetchQuery({
                    ...a.query.getOptions(b.Pc, (0, b.N$)({ hostId: e, pluginId: r, remotePluginId: r, roots: l })),
                    retry: !1,
                  })
                  return { ...(0, I.qA)(s), canonicalAppId: t }
                }),
              )
              r.push(...t.filter((e) => null != e))
            }
            return (n.throwIfAborted(), r)
          },
          retry: !1,
          staleTime: v.D.ONE_MINUTE,
        }
      })
    function C(e) {
      return e.some((e) => null != e.error)
        ? {
            status: "error",
            data: void 0,
            retry: () => {
              for (let t of e) t.refetch()
            },
          }
        : e.some((e) => null == e.data)
          ? { status: "loading", data: void 0 }
          : null
    }
    let S = (0, n.vU)(o.u, (e, { get: t, scope: l }) => (0, a.bK)(l, e, void 0)),
      E = (0, n.i1)(o.u, (e, { get: t }) => {
        let l = e === u.fI,
          n = l ? t(d.M, e) : null,
          r = t(c.Vh, e),
          o = l ? n?.data?.connectors : [],
          g = r.data
        if (null == g || (null == o && (n?.error != null || 0 === g.length)))
          return n?.error != null || null != r.error
            ? {
                data: void 0,
                status: "error",
                retry: () => {
                  ;(n?.refetch(), r.refetch())
                },
              }
            : { data: void 0, status: "loading" }
        let p = [...(o ?? []), ...g]
        if (0 === p.length)
          return {
            data: { kind: "complete", setup: { appsRequiringConnection: [], importedPlugins: [] } },
            status: "ready",
          }
        let h = t(s.u9, e),
          m = h.data
        if (null == m)
          return null != h.error
            ? {
                data: void 0,
                status: "error",
                retry: () => {
                  h.refetch()
                },
              }
            : { data: void 0, status: "loading" }
        if (!m.some((e) => "apps" === e.name && e.enabled))
          return {
            data: { kind: "complete", setup: { appsRequiringConnection: [], importedPlugins: [] } },
            status: "ready",
          }
        let f = t(S, e),
          y = f.data
        if (null == y)
          return null != f.error
            ? {
                data: void 0,
                status: "error",
                retry: () => {
                  f.refetch()
                },
              }
            : { data: void 0, status: "loading" }
        let x = (0, d.p)({ apps: y, candidates: p })
        if (0 === x.length)
          return {
            data: { kind: "complete", setup: { appsRequiringConnection: [], importedPlugins: [] } },
            status: "ready",
          }
        let b = t(a.lb, e),
          _ = b.data
        if (null == _)
          return null != b.error
            ? {
                data: void 0,
                status: "error",
                retry: () => {
                  b.refetch()
                },
              }
            : { data: void 0, status: "loading" }
        if (m.find((e) => "plugins" === e.name)?.enabled === !1) {
          let e = new Map(_.map((e) => [e.id, e]))
          return {
            data: {
              kind: "complete",
              setup: { appsRequiringConnection: x.filter((t) => !e.get(t.id)?.isAccessible), importedPlugins: [] },
            },
            status: "ready",
          }
        }
        if (e === u.fI || (0, i.hE)(e)) {
          let l = t(j, { hostId: e, apps: x })
          return "ready" !== l.status
            ? l
            : {
                status: "ready",
                data: {
                  kind: "targeted-plugins",
                  ...l.data,
                  setup: (0, P.R)({
                    candidates: p,
                    directoryApps: y,
                    plugins: l.data.plugins,
                    runtimeApps: _,
                    useCanonicalAppIds: !0,
                  }),
                },
              }
        }
        return {
          data: { candidates: p, directoryApps: y, kind: "plugin-directory", runtimeApps: _, setup: null },
          status: "ready",
        }
      })
  },
  qE8B(e, t, l) {
    function n(e) {
      return "Enter" === e.key && (e.metaKey || e.ctrlKey)
    }
    l.d(
      t,
      {},
      {
        I: n,
        V: function (e) {
          n(e) && (e.preventDefault(), e.currentTarget.form?.requestSubmit())
        },
      },
    )
  },
  y6w9(e, t, l) {
    let n = (0, l("AApV").createContext)(null)
    l.d(t, {}, { n: n })
  },
  DzH2(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("bTvG"),
      i = l("iRMi"),
      s = l("fo2r"),
      o = l("Haiv"),
      u = l("SqAt"),
      c = l("Uokk"),
      d = l("To5n"),
      g = l("Q8aV"),
      p = l("Sqyk"),
      h = l("gBBC"),
      m = l("OWtl"),
      f = l("ndjw"),
      y = l("JXcQ"),
      x = l("LJmc"),
      b = l("jEyg"),
      _ = l("JZ8t"),
      w = l("R4kT"),
      I = l("nMfq"),
      k = l("i6ck"),
      v = l("v70x"),
      P = l("H7Ld"),
      j = l("ugfi")
    function A() {}
    l.d(
      t,
      {},
      {
        J: function (e) {
          let t,
            l,
            C,
            S,
            E,
            U,
            N,
            T,
            M,
            L,
            R,
            O,
            D = (0, a.c)(57),
            { manageTo: q, menuVariant: F, hostId: G, isDisabledByAdmin: B, plugin: z, onManage: V } = e,
            K = (0, s.gh)(m.u),
            Y = (0, d.Zp)(),
            H = (0, g.p8)(),
            { source: Q, searchQueryNormalized: W } = (0, v.JW)()
          D[0] !== G ? ((t = { hostId: G }), (D[0] = G), (D[1] = t)) : (t = D[1])
          let { pendingUninstallPluginId: $, uninstallPlugin: X } = (0, j.XV)(t)
          D[2] !== z.plugin ? ((l = (0, I._)(z.plugin)), (D[2] = z.plugin), (D[3] = l)) : (l = D[3])
          let J = l
          D[4] !== z ? ((C = (0, o.V)(z)), (D[4] = z), (D[5] = C)) : (C = D[5])
          let Z = C,
            ee = $ === z.plugin.id,
            et = z.plugin.remotePluginId ?? z.plugin.shareContext?.remotePluginId,
            el = (0, s._U)(_.V, G)
          D[6] !== el || D[7] !== G || D[8] !== z
            ? ((S = el ? (0, b.$W)(z, G) : null), (D[6] = el), (D[7] = G), (D[8] = z), (D[9] = S))
            : (S = D[9])
          let en = S
          D[10] !== G || D[11] !== z.requiresLocalExecutor
            ? ((E = (0, w.b)(G, z.requiresLocalExecutor)), (D[10] = G), (D[11] = z.requiresLocalExecutor), (D[12] = E))
            : (E = D[12])
          let ea = E
          D[13] !== ea || D[14] !== et
            ? ((U = ea && null != et ? (0, b.y4)(et) : null), (D[13] = ea), (D[14] = et), (D[15] = U))
            : (U = D[15])
          let er = U ?? en,
            ei = er ?? q
          return (
            D[16] !== er || D[17] !== Y || D[18] !== V
              ? ((N = null == er ? V : () => void Y(er)), (D[16] = er), (D[17] = Y), (D[18] = V), (D[19] = N))
              : (N = D[19]),
            D[20] !== B || D[21] !== ea || D[22] !== z || D[23] !== Z || D[24] !== K || D[25] !== Q || D[26] !== H
              ? ((T =
                  !z.plugin.enabled || B || ea
                    ? void 0
                    : () => {
                        ;((0, v.zy)(K, {
                          plugin: z.plugin,
                          source: Q,
                          surface: i.CodexPluginMarketplaceSurface.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                          target: i.CodexPluginClickTarget.CODEX_PLUGIN_CLICK_TARGET_TRY_IN_TASK,
                        }),
                          H({
                            activeProject: (0, h.QO)(K.get(f.Gt)),
                            ...(0, P.D3)({
                              defaultPrompt: (0, P.Dy)(z.plugin.interface?.defaultPrompt),
                              pluginDisplayName: Z,
                              plugin: z,
                            }),
                            startInSidebar: !0,
                          }))
                      }),
                (D[20] = B),
                (D[21] = ea),
                (D[22] = z),
                (D[23] = Z),
                (D[24] = K),
                (D[25] = Q),
                (D[26] = H),
                (D[27] = T))
              : (T = D[27]),
            D[28] !== z || D[29] !== Z || D[30] !== K || D[31] !== W || D[32] !== Q || D[33] !== X
              ? ((M = () => {
                  X({
                    marketplaceAnalytics: {
                      chatgpt: (0, p.F)(
                        K,
                        W
                          ? r.do.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY_SEARCH
                          : r.do.CHATGPT_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                      ),
                      plugin: z.plugin,
                      source: Q,
                      surface: i.CodexPluginMarketplaceSurface.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                    },
                    marketplaceName: z.marketplaceName,
                    pluginDisplayName: Z,
                    pluginId: z.plugin.id,
                    pluginName: z.plugin.name,
                    requestPluginId: (0, u.RQ)(z),
                  }).catch(A)
                }),
                (D[28] = z),
                (D[29] = Z),
                (D[30] = K),
                (D[31] = W),
                (D[32] = Q),
                (D[33] = X),
                (D[34] = M))
              : (M = D[34]),
            D[35] !== J || D[36] !== z.plugin.installPolicySource
              ? ((L = J
                  ? (0, n.jsx)(k.k, { source: z.plugin.installPolicySource })
                  : (0, n.jsx)(c.A, { id: "plugins.card.uninstallMenuItem", defaultMessage: "Uninstall" })),
                (D[35] = J),
                (D[36] = z.plugin.installPolicySource),
                (D[37] = L))
              : (L = D[37]),
            D[38] !== F ||
            D[39] !== z.canonicalAppId ||
            D[40] !== z.ownership ||
            D[41] !== z.plugin.shareContext ||
            D[42] !== z.plugin.source.type ||
            D[43] !== z.servicePlugin ||
            D[44] !== Z ||
            D[45] !== et
              ? ((R =
                  "remote" === z.plugin.source.type && null != et
                    ? (0, n.jsx)(y.B, {
                        variant: F,
                        pluginId: et,
                        canonicalAppId: z.canonicalAppId,
                        pluginDisplayName: Z,
                        ownership: z.ownership ?? null,
                        shareContext: z.plugin.shareContext,
                        isWorkspacePlugin:
                          null != z.servicePlugin
                            ? "WORKSPACE" === z.servicePlugin.scope
                            : null != z.plugin.shareContext,
                        shareUrl: z.servicePlugin?.share_url ?? z.plugin.shareContext?.shareUrl ?? null,
                        sourceGizmoId:
                          z.servicePlugin?.scope === "WORKSPACE" ? (z.servicePlugin.source_gizmo_id ?? void 0) : void 0,
                      })
                    : null),
                (D[38] = F),
                (D[39] = z.canonicalAppId),
                (D[40] = z.ownership),
                (D[41] = z.plugin.shareContext),
                (D[42] = z.plugin.source.type),
                (D[43] = z.servicePlugin),
                (D[44] = Z),
                (D[45] = et),
                (D[46] = R))
              : (R = D[46]),
            D[47] !== J ||
            D[48] !== ee ||
            D[49] !== F ||
            D[50] !== M ||
            D[51] !== L ||
            D[52] !== R ||
            D[53] !== ei ||
            D[54] !== N ||
            D[55] !== T
              ? ((O = (0, n.jsx)(x.W, {
                  menuVariant: F,
                  isUninstallDisabled: J,
                  isUninstalling: ee,
                  manageTo: ei,
                  onManage: N,
                  onTryInChat: T,
                  onUninstall: M,
                  uninstallMenuLabel: L,
                  children: R,
                })),
                (D[47] = J),
                (D[48] = ee),
                (D[49] = F),
                (D[50] = M),
                (D[51] = L),
                (D[52] = R),
                (D[53] = ei),
                (D[54] = N),
                (D[55] = T),
                (D[56] = O))
              : (O = D[56]),
            O
          )
        },
      },
    )
  },
  VoXp(e, t, l) {
    var n = l("niyd"),
      a = l("fo2r"),
      r = l("OFP1"),
      i = l("PlGU"),
      s = l("h6fL"),
      o = l("g2p6"),
      u = l("OAko"),
      c = l("hZax"),
      d = l("OMIV")
    l.d(
      t,
      {},
      {
        M: function () {
          let e,
            t,
            l,
            g = (0, n.c)(7),
            { accountId: p } = (0, s.As)()
          g[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = { preview: !1 }), (g[0] = e)) : (e = g[0])
          let { data: h } = (0, u.YL)(void 0, e),
            { data: m } = (0, a.Ul)(o.s6),
            f = (0, c.Zj)("1355972088"),
            y = (0, c.Zj)("2401070674"),
            x = (0, a._U)(d.Ye, "1355972088"),
            b = (0, a._U)(d.Ye, "2401070674"),
            _ = h?.structure === "workspace",
            w = null != p && h?.id === p,
            I = (0, i.R)(h),
            k = w && _ && f
          g[1] !== k ? ((t = { enabled: k }), (g[1] = k), (g[2] = t)) : (t = g[2])
          let { data: v } = (0, a._U)(r.Jk, p ?? "", t),
            P = (e, t) => !_ || !t || I || v?.permissions?.includes(e) === !0,
            j = w ? p : null,
            A = w && P("chatgpt.workspace_plugins.upload", f),
            C =
              w &&
              h?.is_fedramp_compliant_workspace !== !0 &&
              null != m &&
              !m.lockdownModeEnabled &&
              (!_ || I || (x && (!f || b))) &&
              P("chatgpt.workspace.connector.mcp.create", f && y)
          return (
            g[3] !== j || g[4] !== A || g[5] !== C
              ? ((l = { accountId: j, canUploadArchive: A, canCreateMcpApp: C }),
                (g[3] = j),
                (g[4] = A),
                (g[5] = C),
                (g[6] = l))
              : (l = g[6]),
            l
          )
        },
      },
    )
  },
  JXcQ(e, t, l) {
    l.d(t, { B: () => L })
    var n = l("alUj"),
      a = l("niyd"),
      r = l("wBBm"),
      i = l("fo2r"),
      s = l("Uokk"),
      o = l("PlGU"),
      u = l("h6fL"),
      c = l("OAko"),
      d = l("ygO2"),
      g = l("MrQ5"),
      p = l("bVeK"),
      h = l("YjEp"),
      m = l("jaeI"),
      f = l("OWtl"),
      y = l("hZax"),
      x = l("meUz"),
      b = l("OiCI"),
      _ = l("SPnB"),
      w = l("Kwur"),
      I = l("X6Vn"),
      k = l("SGsN"),
      v = l("svjy"),
      P = l("ErV6"),
      j = l("fuoI"),
      A = l("JzMC"),
      C = l("OMIV"),
      S = l("nvO1"),
      E = l("sMz9"),
      U = l("kK7d"),
      N = l("YuLS")
    async function T(e, t, n, a, r) {
      if (!M(e, t, n)) return
      let i = e.get(v.g)
      try {
        let s, o, u
        ;(((0, C.ie)(e, "2325605103") && null != t.canonicalAppId) || t.pluginId.startsWith("plugin_asdk_app_")) &&
          (o = w.Request.safeGet("/sites/mcp/plugins/{plugin_id}/sharing-info", {
            additionalHeaders: { "ChatGPT-Account-Id": n, "x-openai-use-sheep": "1" },
            parameters: { path: { plugin_id: t.pluginId } },
            expectedErrorStatuses: [403, 404],
          }).then(
            (e) => {
              s = e.project_id
            },
            () => {},
          ))
        let c = { accountId: n, pluginId: t.pluginId },
          d = a
        if (null != r) {
          if (
            ((0, j.n)(e, r.input),
            (d = (await e.get(h.Tx, c).refetch({ throwOnError: !0 })).data),
            (0, j.n)(e, r.input),
            !(0, h.VU)(d) || (0, P.Gy)(r.preview.baseline, d))
          )
            throw Error("Plugin sharing changed before review")
        } else null == d && (d = await e.query.getOrFetch(h.Tx, c))
        if (null == d) return
        if (null == d.principals) throw Error("Plugin share principals are unavailable")
        e.get(S.rN, n) && (await e.query.fetch(S.IB, n))
        let { PluginShareDialog: g } = await Promise.all([l.e(704837), l.e(239343), l.e(757714)]).then(() => l("dgqS"))
        if (!M(e, t, n)) return
        ;(null != r && (0, j.n)(e, r.input),
          (0, I.qf)(e, g, {
            enforceAccessPermissions: !0,
            siteSharingReady: o,
            getSiteProjectId: () => (M(e, t, n) ? s : void 0),
            pluginDisplayName: t.pluginDisplayName,
            canShareToWorkspace: d.can_share_to_workspace ?? null,
            initialCanPublishToWorkspace: d.can_publish_to_workspace,
            initialDiscoverability: d.discoverability,
            originalAudienceDraft: r?.preview.draft,
            sourceGizmoId: t.sourceGizmoId,
            initialSharePrincipals: d.principals.map((e) => ({ ...e, role: e.role ?? "reader" })),
            onCopyLink: async () =>
              M(e, t, n)
                ? {
                    didCopy: await (0, E.lW)(
                      (0, N.T9)(
                        t.shareUrl ?? new URL(`/plugins/${encodeURIComponent(t.pluginId)}?open_in_app`, x.WaA).href,
                      ),
                    ),
                  }
                : (e
                    .get(k.Id)
                    .danger(
                      i.formatMessage({
                        id: "plugins.detail.copyShareLinkError",
                        defaultMessage: "Couldn't copy share link",
                        description: "Error shown when copying a plugin share link fails",
                      }),
                      { errorAnalytics: { toastId: "plugins.detail.copyShareLinkError" } },
                    ),
                  { didCopy: !1 }),
            onSaveShareTargets: async (l, a) => {
              let s = a ?? (l.some((e) => "workspace" === e.principal_type) ? "UNLISTED" : "PRIVATE"),
                o = !1,
                u = !1
              try {
                if (!M(e, t, n)) throw Error("The plugin sharing account changed")
                if (null != r) {
                  ;(0, j.n)(e, r.input)
                  let t = await (0, h.p5)(c)
                  if (
                    ((0, j.n)(e, r.input),
                    e.query.setData(h.Tx, c, t),
                    (o = null == t || !(0, h.VU)(t) || (0, P.Gy)(r.preview.baseline, t)) || null == t)
                  )
                    throw Error("Plugin sharing changed during review")
                  if ((u = (0, P.sA)(r.preview.baseline.principals, l, r.input.userId)))
                    throw Error("Your own plugin access cannot be changed here")
                  if (
                    ((0, P.Sv)(r.preview.baseline.principals, l, r.input.userId) && !0 !== t.can_share_to_workspace) ||
                    (s !== r.preview.baseline.discoverability &&
                      ("LISTED" === s || "LISTED" === r.preview.baseline.discoverability) &&
                      !0 !== t.can_publish_to_workspace)
                  )
                    throw ((o = !0), Error("Plugin sharing permissions changed during review"))
                }
                let a = await U.CodexRequest.safePut("/ps/plugins/{plugin_id}/shares", {
                  surface: "plugin_management",
                  additionalHeaders: { "ChatGPT-Account-Id": n },
                  expectedIdentity:
                    null == t.originalAudienceUserId ? void 0 : { accountId: n, userId: t.originalAudienceUserId },
                  assertRequestCurrent:
                    null == t.originalAudienceUserId
                      ? void 0
                      : () => {
                          if (!M(e, t, n)) throw Error("The plugin sharing account changed")
                        },
                  retry: null == t.originalAudienceUserId ? void 0 : "never",
                  parameters: { path: { plugin_id: t.pluginId } },
                  requestBody: { targets: l, discoverability: s },
                  expectedErrorStatuses: [400, 403, 404, 409, 422],
                })
                return (
                  await (0, A.Zi)(e.queryClient),
                  e.query.setData(h.Tx, { accountId: n, pluginId: t.pluginId }, { ...d, ...a }),
                  { principals: a.principals.map((e) => ({ ...e, role: e.role ?? "reader" })) }
                )
              } catch (l) {
                let t
                throw (
                  (t = u
                    ? i.formatMessage({
                        id: "plugins.migration.selfShareChanged",
                        defaultMessage:
                          "Your own plugin access can't be changed here. Remove or undo that change to continue",
                        description:
                          "Error when the reviewed GPT audience would add or change the current user's own plugin access, which the sharing endpoint does not allow",
                      })
                    : o
                      ? i.formatMessage({
                          id: "plugins.migration.sharingChanged",
                          defaultMessage: "Plugin access changed. Close this dialog and review the audience again",
                          description:
                            "Error preventing an original-audience draft from replacing plugin access that changed after it was loaded",
                        })
                      : i.formatMessage({
                          id: "plugins.management.shareFailed",
                          defaultMessage: "Couldn't save plugin sharing. Try again",
                          description: "Error after changing plugin sharing permissions fails",
                        })),
                  e.get(k.Id).danger(t, { errorAnalytics: { toastId: "plugins.management.shareFailed" } }),
                  l
                )
              }
            },
          }),
          (u = e.watch((e) => {
            ;(0, I.oY)(e, g) ? M(e, t, n) || ((0, I.Oo)(e, g), u?.()) : u?.()
          })))
      } catch {
        M(e, t, n) &&
          e
            .get(k.Id)
            .danger(
              i.formatMessage({
                id: "plugins.detail.loadSharingError",
                defaultMessage: "Couldn't load plugin sharing",
                description: "Error shown when plugin sharing settings cannot load",
              }),
              { errorAnalytics: { toastId: "plugins.detail.loadSharingError" } },
            )
      }
    }
    function M(e, t, l) {
      return (
        e.get(b.tT) === l &&
        (null == t.originalAudienceUserId ||
          (e.get(_.chatGptAuthenticatedAccountId$) === l &&
            e.get(_.chatGptAuthenticatedUserId$) === t.originalAudienceUserId))
      )
    }
    function L(e) {
      let t,
        x,
        b,
        _,
        w,
        P,
        A,
        C,
        S,
        E,
        U,
        N,
        L,
        R = (0, a.c)(48)
      R[0] !== e
        ? (({ isWorkspacePlugin: t, ownership: x, shareContext: _, variant: P, sharesRetryPluginId: w, ...b } = e),
          (R[0] = e),
          (R[1] = t),
          (R[2] = x),
          (R[3] = b),
          (R[4] = _),
          (R[5] = w),
          (R[6] = P))
        : ((t = R[1]), (x = R[2]), (b = R[3]), (_ = R[4]), (w = R[5]), (P = R[6]))
      let O = void 0 === P ? "default" : P,
        D = (0, i.gh)(f.u),
        { accountId: q, userId: F } = (0, u.As)()
      R[7] === Symbol.for("react.memo_cache_sentinel") ? ((A = { preview: !1 }), (R[7] = A)) : (A = R[7])
      let { data: G } = (0, c.YL)(void 0, A),
        B = (0, y.Zj)("782250190"),
        z = (0, y.Zj)("2160578039")
      R[8] !== G || R[9] !== q ? ((C = (0, m.o_)(G, q)), (R[8] = G), (R[9] = q), (R[10] = C)) : (C = R[10])
      let V = C,
        K =
          x?.creatorAccountUserId != null
            ? x.creatorAccountUserId === ("USER" === x.scope ? F : G?.account_user_id)
            : _?.creatorAccountUserId != null &&
              (_.creatorAccountUserId === G?.account_user_id || _.creatorAccountUserId === F),
        Y = z && null != b.sourceGizmoId && x?.scope === "WORKSPACE" && x.workspaceId === q && (K || (0, o.R)(G)),
        H = (0, y.Zj)(!!Y && "695603346")
      R[11] !== q || R[12] !== b.pluginId
        ? ((S = { accountId: q, pluginId: b.pluginId }), (R[11] = q), (R[12] = b.pluginId), (R[13] = S))
        : (S = R[13])
      let Q = V && void 0 === w
      R[14] !== Q ? ((E = { enabled: Q }), (R[14] = Q), (R[15] = E)) : (E = R[15])
      let { data: W, isError: $, refetch: X } = (0, i._U)(h.Tx, S, E)
      R[16] !== B || R[17] !== K || R[18] !== V || R[19] !== t || R[20] !== W
        ? ((U =
            V &&
            null != W &&
            (K || (0, h.VU)(W)) &&
            (B || (t && "LISTED" === W.discoverability)) &&
            (!0 === W.can_share_to_workspace || (t && W.can_publish_to_workspace))),
          (R[16] = B),
          (R[17] = K),
          (R[18] = V),
          (R[19] = t),
          (R[20] = W),
          (R[21] = U))
        : (U = R[21])
      let J = U
      R[22] !== q || R[23] !== J || R[24] !== H || R[25] !== b || R[26] !== D || R[27] !== W || R[28] !== F
        ? ((N = {
            mutationFn: async () => {
              J &&
                null != W &&
                null != q &&
                (await (async function (e, t, n, a) {
                  let r
                  if (null == t.sourceGizmoId || null == t.originalAudienceUserId) return T(e, t, n, a)
                  let i = {
                      accountId: n,
                      userId: t.originalAudienceUserId,
                      pluginId: t.pluginId,
                      sourceGizmoId: t.sourceGizmoId,
                    },
                    { PluginMigrationShareDialog: s } = await l
                      .e(622462)
                      .then(() => l("lXDU"))
                      .catch((t) => {
                        throw (
                          e
                            .get(k.Id)
                            .danger(
                              e
                                .get(v.g)
                                .formatMessage({
                                  id: "plugins.detail.loadSharingError",
                                  defaultMessage: "Couldn't load plugin sharing",
                                  description: "Error shown when plugin sharing settings cannot load",
                                }),
                              { errorAnalytics: { toastId: "plugins.detail.loadSharingError" } },
                            ),
                          t
                        )
                      })
                  if (!M(e, t, n)) return
                  let o = !1,
                    u = {
                      ...i,
                      onAlreadyShared: async (l) => {
                        if (o) return
                        ;(0, I.Oo)(e, s)
                        let r = e.query.getData(h.Tx, { accountId: n, pluginId: t.pluginId }) ?? a
                        await T(
                          e,
                          t,
                          n,
                          null == r
                            ? void 0
                            : { ...r, principals: l.baseline.principals, discoverability: l.baseline.discoverability },
                        )
                      },
                      onStartOver: () => {
                        o || ((0, I.Oo)(e, s), T(e, t, n))
                      },
                      onReview: (l) => {
                        o || ((0, I.Oo)(e, s), T(e, t, n, a, { preview: l, input: i }))
                      },
                    },
                    c = () => {
                      o = !0
                    }
                  ;((0, I.qf)(e, s, { ...u, checkingAudience: !0 }, { onDispose: c }),
                    (r = e.watch((e) => {
                      ;(0, I.oY)(e, s) ? M(e, t, n) || ((0, I.Oo)(e, s), r?.()) : r?.()
                    })))
                  let d = await e.query.fetch(j.g, i).catch(() => null)
                  if (!o && M(e, t, n)) {
                    if (d?.matchesCurrentAudience) return u.onAlreadyShared(d)
                    ;((0, I.qf)(e, s, u, { onDispose: c }), (o = !1))
                  }
                })(D, H && null != F ? { ...b, originalAudienceUserId: F } : b, q, W))
            },
          }),
          (R[22] = q),
          (R[23] = J),
          (R[24] = H),
          (R[25] = b),
          (R[26] = D),
          (R[27] = W),
          (R[28] = F),
          (R[29] = N))
        : (N = R[29])
      let { mutate: Z, isPending: ee } = (0, r.n)(N)
      if (!V) return null
      if ("banner" === O) {
        let e
        if ($) {
          let e, t, l
          return (
            R[30] !== X ? ((e = () => void X()), (R[30] = X), (R[31] = e)) : (e = R[31]),
            R[32] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, n.jsx)(s.A, {
                  id: "plugins.management.retry",
                  defaultMessage: "Couldn't load controls. Retry",
                })),
                (R[32] = t))
              : (t = R[32]),
            R[33] !== e
              ? ((l = (0, n.jsx)(d.$, { color: "secondary", size: "dialog", onClick: e, children: t })),
                (R[33] = e),
                (R[34] = l))
              : (l = R[34]),
            l
          )
        }
        return (
          R[35] !== J || R[36] !== ee || R[37] !== Z
            ? ((e = J
                ? (0, n.jsx)(d.$, {
                    color: "secondary",
                    size: "dialog",
                    disabled: ee,
                    loading: ee,
                    onClick: () => Z(),
                    children: (0, n.jsx)(s.A, { id: "plugins.migration.shareButton", defaultMessage: "Share plugin" }),
                  })
                : null),
              (R[35] = J),
              (R[36] = ee),
              (R[37] = Z),
              (R[38] = e))
            : (e = R[38]),
          e
        )
      }
      let et = "sidebar" === O ? p.T7p : p._Ui
      if ($) {
        let e
        return (
          R[39] !== b.pluginId || R[40] !== X || R[41] !== w
            ? ((e =
                w === b.pluginId
                  ? null
                  : (0, n.jsx)(g.ms.Item, {
                      onSelect: (e) => {
                        ;(e.preventDefault(), X())
                      },
                      children: (0, n.jsx)(s.A, {
                        id: "plugins.management.retry",
                        defaultMessage: "Couldn't load controls. Retry",
                      }),
                    })),
              (R[39] = b.pluginId),
              (R[40] = X),
              (R[41] = w),
              (R[42] = e))
            : (e = R[42]),
          e
        )
      }
      return (
        R[43] !== et || R[44] !== J || R[45] !== ee || R[46] !== Z
          ? ((L = J
              ? (0, n.jsx)(g.ms.Item, {
                  leftIcon: (0, n.jsx)(et, {}),
                  disabled: ee,
                  onSelect: () => Z(),
                  children: (0, n.jsx)(s.A, { id: "plugins.management.shareMenuItem", defaultMessage: "Share" }),
                })
              : null),
            (R[43] = et),
            (R[44] = J),
            (R[45] = ee),
            (R[46] = Z),
            (R[47] = L))
          : (L = R[47]),
        L
      )
    }
  },
  m0u5(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("meUz"),
      i = l("Uokk"),
      s = l("To5n"),
      o = l("UtcH")
    l("G5p6")
    var u = l("sPQc")
    l.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            l,
            c,
            d,
            g,
            p,
            h,
            m,
            f,
            y,
            x,
            b,
            _,
            w = (0, a.c)(40),
            { editorParentHref: I, hostId: k, pluginTitle: v } = e,
            { search: P } = (0, s.zy)()
          w[0] !== I || w[1] !== v || w[2] !== P
            ? ((t = null == I && null != v && "settings" === new URLSearchParams(P).get("breadcrumb")),
              (w[0] = I),
              (w[1] = v),
              (w[2] = P),
              (w[3] = t))
            : (t = w[3])
          let j = t
          if (w[4] !== I || w[5] !== k || w[6] !== j || w[7] !== P) {
            let e,
              t = (0, r.EDN)(P)
            ;("local" !== k && t.set("hostId", k),
              (d =
                null == (c = j || null != I ? null : t.get("category"))
                  ? null
                  : (0, n.jsx)(u.E, { categorySlug: c, hostId: k })),
              (g = { pathname: "/plugins", search: t.toString() }),
              t.delete("category"))
            let a = new URLSearchParams()
            ;(t.has("hostId") && a.set("hostId", k),
              (l = o.V),
              (m = !0),
              w[15] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(i.A, { id: "plugins.detail.breadcrumb.root", defaultMessage: "Plugins" })),
                  (w[15] = e))
                : (e = w[15]))
            let s = t.toString()
            ;(w[16] !== s
              ? ((p = { id: "plugins", label: e, to: { pathname: "/plugins", search: s } }), (w[16] = s), (w[17] = p))
              : (p = w[17]),
              (h = j
                ? [
                    {
                      id: "plugin-settings",
                      label: (0, n.jsx)(i.A, { id: "plugins.detail.breadcrumb.settings", defaultMessage: "Settings" }),
                      to: { pathname: "/settings/plugins-settings", search: a.toString() },
                    },
                  ]
                : []),
              (w[4] = I),
              (w[5] = k),
              (w[6] = j),
              (w[7] = P),
              (w[8] = l),
              (w[9] = c),
              (w[10] = d),
              (w[11] = g),
              (w[12] = p),
              (w[13] = h),
              (w[14] = m))
          } else ((l = w[8]), (c = w[9]), (d = w[10]), (g = w[11]), (p = w[12]), (h = w[13]), (m = w[14]))
          return (
            w[18] !== c || w[19] !== d || w[20] !== g || w[21] !== v
              ? ((f = null == c || null == v ? [] : [{ id: "plugin-category", label: d, to: g }]),
                (w[18] = c),
                (w[19] = d),
                (w[20] = g),
                (w[21] = v),
                (w[22] = f))
              : (f = w[22]),
            w[23] !== I || w[24] !== v
              ? ((y = null == I ? [] : [{ id: "plugin-detail", label: v, to: I }]),
                (w[23] = I),
                (w[24] = v),
                (w[25] = y))
              : (y = w[25]),
            w[26] !== p || w[27] !== h || w[28] !== f || w[29] !== y
              ? ((x = [p, ...h, ...f, ...y]), (w[26] = p), (w[27] = h), (w[28] = f), (w[29] = y), (w[30] = x))
              : (x = w[30]),
            w[31] !== d || w[32] !== I || w[33] !== v
              ? ((b =
                  null == I
                    ? (v ?? d)
                    : (0, n.jsx)(i.A, { id: "plugins.editor.breadcrumb.edit", defaultMessage: "Edit" })),
                (w[31] = d),
                (w[32] = I),
                (w[33] = v),
                (w[34] = b))
              : (b = w[34]),
            w[35] !== l || w[36] !== m || w[37] !== x || w[38] !== b
              ? ((_ = (0, n.jsx)(l, { textSm: m, ancestors: x, current: b })),
                (w[35] = l),
                (w[36] = m),
                (w[37] = x),
                (w[38] = b),
                (w[39] = _))
              : (_ = w[39]),
            _
          )
        },
      },
    )
  },
  R4kT(e, t, l) {
    var n = l("G5p6")
    l.d(
      t,
      {},
      {
        b: function (e, t) {
          return (0, n.I)(e) && !0 === t
        },
      },
    )
  },
  Sqyk(e, t, l) {
    var n = l("lSdY"),
      a = l("T8X0"),
      r = l("qixt")
    l.d(
      t,
      {},
      {
        F: function (e, t) {
          if (!e.get(r.e2)) return
          let l = e.get(a.uI)
          if (null != l)
            return {
              productExperience:
                "chat" === l ? n.b.CHATGPT_PRODUCT_EXPERIENCE_CHAT : n.b.CHATGPT_PRODUCT_EXPERIENCE_WORK,
              surface: t,
            }
        },
      },
    )
  },
  YuLS(e, t, l) {
    function n(e) {
      return e
    }
    l.d(
      t,
      {},
      {
        Ab: function ({ pluginShareUrl: e, shareContext: t, savedShareUrl: l, configuredShareUrl: a }) {
          let r = e ?? t?.shareUrl ?? l ?? a
          return null == r ? null : n(r)
        },
        JI: async function ({ pluginPath: e, remotePluginId: t, savePluginShare: l }) {
          let a = await l(
            null == t ? { pluginPath: e, discoverability: "PRIVATE" } : { pluginPath: e, remotePluginId: t },
          )
          return { ...a, shareUrl: n(a.shareUrl) }
        },
        T9: n,
        VZ: function ({ initialShare: e, saveShare: t }) {
          let l = e,
            n = null,
            a = async () =>
              l?.shareUrl != null
                ? { ...l, shareUrl: l.shareUrl }
                : (null == n &&
                    (n = t(l?.remotePluginId ?? null)
                      .then((e) => {
                        let t = {
                          canPublishToWorkspace: !0 === e.canPublishToWorkspace,
                          remotePluginId: e.remotePluginId,
                          sharePrincipals: l?.sharePrincipals ?? null,
                          shareUrl: e.shareUrl,
                        }
                        return ((l = t), t)
                      })
                      .finally(() => {
                        n = null
                      })),
                  n)
          return {
            getCurrentShare: () => l,
            getOrCreateShare: a,
            saveShareTargets: async (e, t) => {
              let n = await a(),
                r = await t(n.remotePluginId, e)
              return ((l = { ...n, sharePrincipals: r }), r)
            },
          }
        },
      },
    )
  },
  sPQc(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("Wyro"),
      i = l.n(r),
      s = l("fo2r"),
      o = l("Uokk"),
      u = l("OiCI"),
      c = l("SlNh"),
      d = l("eo3l"),
      g = l("Buqh")
    function p(e) {
      let t,
        l,
        r,
        i = (0, a.c)(7),
        { categorySlug: u, hostId: d } = e
      i[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (i[0] = t)) : (t = i[0])
      let { data: p } = (0, s._U)(g.M, d, t)
      i[1] !== u || i[2] !== p
        ? ((l =
            null == p
              ? void 0
              : (0, c.jq)(p.plugins).find((e) => {
                  let { value: t } = e
                  return u === `plugins-marketplace-${encodeURIComponent(t)}`
                })),
          (i[1] = u),
          (i[2] = p),
          (i[3] = l))
        : (l = i[3])
      let h = l
      if (null == h) {
        let e
        return (
          i[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(o.A, { id: "plugins.category.marketplace", defaultMessage: "Marketplace" })), (i[4] = e))
            : (e = i[4]),
          e
        )
      }
      let m = null == h.subLabel ? h.label : `${h.label} \xb7 ${h.subLabel}`
      return (i[5] !== m ? ((r = (0, n.jsx)(n.Fragment, { children: m })), (i[5] = m), (i[6] = r)) : (r = i[6]), r)
    }
    l.d(
      t,
      {},
      {
        E: function (e) {
          let t,
            l,
            r,
            c = (0, a.c)(17),
            { categorySlug: g, hostId: h } = e,
            m = (0, s.Ul)(u.vh)
          c[0] !== m || c[1] !== g || c[2] !== h
            ? ((t = { accountId: m, categorySlug: g, hostId: h }), (c[0] = m), (c[1] = g), (c[2] = h), (c[3] = t))
            : (t = c[3])
          let { data: f } = (0, s._U)(d.z, t)
          if ("plugins-created-by-you" === g) {
            let e
            return (
              c[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, {
                    id: "skills.appsPage.section.createdByYou",
                    defaultMessage: "Created by you",
                  })),
                  (c[4] = e))
                : (e = c[4]),
              e
            )
          }
          if ("plugins-shared-with-you" === g) {
            let e
            return (
              c[5] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, {
                    id: "skills.appsPage.section.sharedWithYou",
                    defaultMessage: "Shared with you",
                  })),
                  (c[5] = e))
                : (e = c[5]),
              e
            )
          }
          if (g.startsWith("plugins-marketplace-")) {
            let e
            return (
              c[6] !== g || c[7] !== h
                ? ((e = (0, n.jsx)(p, { categorySlug: g, hostId: h })), (c[6] = g), (c[7] = h), (c[8] = e))
                : (e = c[8]),
              e
            )
          }
          if (null != f) {
            let e
            return (
              c[9] !== f.title
                ? ((e = (0, n.jsx)(n.Fragment, { children: f.title })), (c[9] = f.title), (c[10] = e))
                : (e = c[10]),
              e
            )
          }
          if ("featured" === g) {
            let e
            return (
              c[11] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, { id: "plugins.category.popular", defaultMessage: "Popular" })), (c[11] = e))
                : (e = c[11]),
              e
            )
          }
          if ("education-and-research" === g) {
            let e
            return (
              c[12] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(o.A, { id: "plugins.category.education", defaultMessage: "Education" })),
                  (c[12] = e))
                : (e = c[12]),
              e
            )
          }
          return (
            c[13] !== g ? ((l = i()(g)), (c[13] = g), (c[14] = l)) : (l = c[14]),
            c[15] !== l ? ((r = (0, n.jsx)(n.Fragment, { children: l })), (c[15] = l), (c[16] = r)) : (r = c[16]),
            r
          )
        },
        O: function (e) {
          let t,
            l,
            r = (0, a.c)(6),
            { categorySlug: i, hostId: o } = e,
            c = (0, s.Ul)(u.vh)
          r[0] !== c || r[1] !== i || r[2] !== o
            ? ((t = { accountId: c, categorySlug: i, hostId: o }), (r[0] = c), (r[1] = i), (r[2] = o), (r[3] = t))
            : (t = r[3])
          let { data: g } = (0, s._U)(d.z, t),
            p = g?.description
          return (r[4] !== p ? ((l = (0, n.jsx)(n.Fragment, { children: p })), (r[4] = p), (r[5] = l)) : (l = r[5]), l)
        },
      },
    )
  },
  eo3l(e, t, l) {
    var n = l("kjzf"),
      a = l("i5ac"),
      r = l.n(a),
      i = l("fo2r"),
      s = l("OiCI"),
      o = l("IVVU"),
      u = l("C0re"),
      c = l("WzdM"),
      d = l("SlNh"),
      g = l("ueue"),
      p = l("OWtl"),
      h = l("ndjw"),
      m = l("G5p6"),
      f = l("rvFo"),
      y = l("kK7d"),
      x = l("aFrt"),
      b = l("bJEQ"),
      _ = l("d4xq"),
      w = l("Epxj"),
      I = l("Buqh")
    let k = (0, i.vU)(p.u, ({ accountId: e, categorySlug: t, hostId: l }) => ({
        queryKey: [...g.qw, "category-metadata", l, t, "local" === l ? e : null],
        queryFn: n.hT,
        gcTime: 1 / 0,
        staleTime: f.D.ONE_MINUTE,
      })),
      v = (0, i.N3)(p.u, ({ categorySlug: e, hostId: t, searchQuery: l = "", visibility: n }, { get: a, scope: i }) => {
        let g = { ...n, hiddenPluginIds: [...n.hiddenPluginIds, ...a(o.qk)] },
          p = l.trim(),
          v = (0, m.I)(t),
          P = v ? a(s.vh) : null,
          j = a(_.qk, t),
          A = v ? void 0 : a(h.FM, { hostId: t }).data?.roots,
          C = v ? void 0 : a(I.M, t).data,
          S = v || null != A ? a(w.qF, { accountId: P, hostId: t, roots: A, productContext: "catalog" }).data : void 0,
          E = null == C ? void 0 : (0, x.Mp)(C.plugins, g),
          U =
            null == C || null == E
              ? void 0
              : (0, d.ck)({ featuredPluginIds: C.featuredPluginIds, plugins: E }).find(
                  ({ section: t }) => t.id === `plugins-${e}`,
                )?.plugins,
          N = (0, x.tY)([...(S ?? []), ...(E ?? [])]),
          T = new Set(g.hiddenPluginIds)
        return {
          enabled: !v || null != P,
          getNextPageParam: (e) => e.pagination.next_page_token ?? void 0,
          initialPageParam: null,
          queryFn: async ({ pageParam: l, signal: n }) => {
            if (!v && !(await (0, _.HF)(i, t, j)))
              return { plugins: [], pagination: { limit: 50, next_page_token: null } }
            let a = await y.CodexRequest.safeGet("/ps/plugin-categories/{category_slug}/plugins", {
              surface: "plugin_directory",
              parameters: {
                path: { category_slug: e },
                query: { scope: "GLOBAL", q: p || void 0, limit: 50, pageToken: l ?? void 0 },
              },
              additionalHeaders: (0, c.Ac)(),
              signal: (0, b.w)(n),
            })
            return (
              void 0 !== a.category && i.query.setData(k, { accountId: P, categorySlug: e, hostId: t }, a.category),
              a
            )
          },
          queryKey: (0, u.cV)(
            t,
            "category",
            e,
            ...(0 === p.length ? [] : ["search", p]),
            ...(null == P ? [] : [P]),
            ...(0, _.vJ)(j),
          ),
          retry: !1,
          select: (e) => {
            if (null == S || (!v && null == C)) return
            let t = e.pages.flatMap((e) =>
              e.plugins.flatMap((e) => {
                let t = N.get(e.id) ?? null
                return T.has(e.id) || (null != t && T.has(t.plugin.id)) ? [] : (0, x.vH)(e, t)
              }),
            )
            return r()(
              [
                ...t.slice(0, 14),
                ...(null == U ? [] : (0 === p.length ? U : (0, d.cu)({ plugins: U, query: p })).map(x.w8)),
                ...t.slice(14),
              ],
              ({ id: e, remotePluginId: t }) => t ?? e,
            )
          },
          staleTime: f.D.ONE_MINUTE,
        }
      })
    l.d(t, {}, { w: v, z: k })
  },
  fuoI(e, t, l) {
    var n = l("fo2r"),
      a = l("OiCI"),
      r = l("SPnB"),
      i = l("Kwur"),
      s = l("OWtl"),
      o = l("ErV6"),
      u = l("YjEp")
    let c = (0, n.vU)(s.u, (e, { get: t, scope: l }) => ({
      queryKey: ["plugins", "migration-sharing", e],
      enabled:
        t(a.tT) === e.accountId &&
        t(r.chatGptAuthenticatedAccountId$) === e.accountId &&
        t(r.chatGptAuthenticatedUserId$) === e.userId,
      queryFn: async ({ signal: t }) => {
        let n = () => {
          ;(t.throwIfAborted(), d(l, e))
        }
        n()
        let a = {
            additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
            expectedIdentity: { accountId: e.accountId, userId: e.userId },
            expectedErrorStatuses: [401, 403, 404, 409],
            retry: "never",
            assertRequestCurrent: n,
            signal: t,
          },
          [r, s, c] = await Promise.all([
            i.Request.safeGet("/gizmos/{gizmo_id}/migrate/plugin/sharing", {
              ...a,
              parameters: { path: { gizmo_id: e.sourceGizmoId } },
            }),
            i.Request.safeGet("/gizmos/{gizmo_id_or_short_url}", {
              ...a,
              parameters: { path: { gizmo_id_or_short_url: e.sourceGizmoId } },
            }).catch(() => (n(), null)),
            l.query.getOrFetch(u.Tx, { accountId: e.accountId, pluginId: e.pluginId }),
          ])
        if ((n(), null == c)) throw Error("Plugin sharing is unavailable")
        return (0, o.OV)(e, r, s, c)
      },
      retry: !1,
      staleTime: 0,
      refetchOnMount: "always",
      refetchOnWindowFocus: !1,
    }))
    function d(e, t) {
      if (
        e.get(a.tT) !== t.accountId ||
        e.get(r.chatGptAuthenticatedAccountId$) !== t.accountId ||
        e.get(r.chatGptAuthenticatedUserId$) !== t.userId
      )
        throw new DOMException("Plugin sharing account changed", "AbortError")
    }
    l.d(t, {}, { g: c, n: d })
  },
  ErV6(e, t, l) {
    let n = { reader: 0, editor: 1, owner: 2 }
    function a(e, t) {
      return `${e}:${"user" === e ? t.split("__", 1)[0] : t}`
    }
    l.d(
      t,
      {},
      {
        Gy: function (e, t) {
          if (t?.principals == null || t.discoverability !== e.discoverability) return !0
          let l = new Set(e.principals.map((e) => `${a(e.principal_type, e.principal_id)}:${e.role}`)),
            n = new Set(t.principals.map((e) => `${a(e.principal_type, e.principal_id)}:${e.role}`))
          return l.size !== n.size || [...l].some((e) => !n.has(e))
        },
        HF: a,
        OV: function (e, t, l, r) {
          if (
            t.gizmo_id !== e.sourceGizmoId ||
            t.plugin_id !== e.pluginId ||
            (null != l &&
              (l.gizmo.id !== e.sourceGizmoId ||
                l.gizmo.migrated_plugin_id !== e.pluginId ||
                l.gizmo.workspace_id !== e.accountId))
          )
            throw Error("The GPT migration destination changed")
          let i = new Map((r.principals ?? []).map((e) => [a(e.principal_type, e.principal_id), e.name]))
          for (let e of l?.gizmo.sharing?.subjects ?? [])
            if (1 === e.type) {
              let t = e.user_name || e.user_email
              t && i.set(a("user", e.user_id), t)
            } else 2 === e.type && i.set(a("group", e.group_id), e.group_name)
          let s = t.current_principals.map((e) => ({
              ...e,
              name: i.get(a(e.principal_type, e.principal_id)) || e.principal_id,
            })),
            o = new Map()
          for (let e of [...s, ...t.principals_to_add]) {
            let t = a(e.principal_type, e.principal_id),
              l = o.get(t)
            ;(null != l && n[l.role] >= n[e.role]) || o.set(t, { ...e, name: i.get(t) || e.principal_id })
          }
          let u = new Set(s.filter((e) => "owner" === e.role).map((e) => a(e.principal_type, e.principal_id)))
          null != l && u.add(a("user", l.gizmo.author.user_id))
          let c = (t.source_sharing.recipients ?? []).filter(
            (e) =>
              ("user" === e.type || "group" === e.type) &&
              null != e.id &&
              e.capabilities.can_read &&
              !u.has(a(e.type, e.id)),
          )
          return {
            matchesCurrentAudience: (function (e, t) {
              let l,
                { mode: r, recipients: i } = t.source_sharing
              switch (r) {
                case "private":
                case "user":
                case "group":
                  l = "PRIVATE"
                  break
                case "workspace_link":
                  l = "UNLISTED"
                  break
                case "workspace":
                  l = "LISTED"
                  break
                case "email":
                case "link":
                case "marketplace":
                  return !1
              }
              if (null == i || t.skipped_recipients.length > 0 || t.current_discoverability !== l) return !1
              let s = new Set([
                  a("user", e.userId),
                  ...t.current_principals
                    .filter((e) => "owner" === e.role)
                    .map((e) => a(e.principal_type, e.principal_id)),
                ]),
                o = new Map(),
                u = a("workspace", e.accountId)
              for (let t of i) {
                let n = null == t.id ? null : a(t.type, t.id)
                if (null != n && s.has(n)) continue
                let { can_read: r, can_write: i, can_view_config: u } = t.capabilities,
                  c = Object.keys(t.capabilities).filter((e) => t.capabilities[e])
                if (0 === c.length) continue
                if (
                  null == n ||
                  !r ||
                  (i && !u) ||
                  c.some((e) => !["can_read", "can_write", "can_view_config"].includes(e)) ||
                  !["user", "group", "workspace"].includes(t.type)
                )
                  return !1
                let d = i ? "editor" : "reader"
                if ("workspace" === t.type) {
                  if (t.id !== e.accountId || "PRIVATE" === l) return !1
                  if ("LISTED" === l) {
                    if ("reader" !== d) return !1
                    continue
                  }
                }
                "editor" !== o.get(n) && o.set(n, d)
              }
              let c = new Map()
              for (let e of t.current_principals) {
                let t = a(e.principal_type, e.principal_id)
                if (s.has(t) || ("LISTED" === l && t === u && "reader" === e.role)) continue
                let r = c.get(t)
                ;(null == r || n[e.role] > n[r]) && c.set(t, e.role)
              }
              return o.size === c.size && [...o].every(([e, t]) => c.get(e) === t)
            })(e, t),
            draft: { principals: [...o.values()], discoverability: t.discoverability },
            baseline: { principals: s, discoverability: t.current_discoverability },
            sourceSharing: {
              workspace: "workspace" === t.source_sharing.mode || "workspace_link" === t.source_sharing.mode,
              users: c.filter((e) => "user" === e.type).length,
              groups: c.filter((e) => "group" === e.type).length,
              editors: c.filter((e) => e.capabilities.can_write).length,
              skippedRecipients: t.skipped_recipients.length,
              chatOnlyRecipients: (t.source_sharing.recipients ?? []).filter(
                (e) => e.capabilities.can_read && !e.capabilities.can_write && !e.capabilities.can_view_config,
              ).length,
            },
          }
        },
        Sv: function (e, t, l) {
          let n = new Set(
              e.filter((e) => "owner" !== e.role).map((e) => `${a(e.principal_type, e.principal_id)}:${e.role}`),
            ),
            r = new Set(t.map((e) => `${a(e.principal_type, e.principal_id)}:${e.role}`))
          if (null != l) {
            let n = a("user", l)
            if (!t.some((e) => a(e.principal_type, e.principal_id) === n)) {
              let t = e.find((e) => "owner" !== e.role && a(e.principal_type, e.principal_id) === n)
              null != t && r.add(`${n}:${t.role}`)
            }
          }
          return n.size !== r.size || [...n].some((e) => !r.has(e))
        },
        sA: function (e, t, l) {
          if (null == l) return !1
          let n = a("user", l),
            r = new Set(e.filter((e) => a(e.principal_type, e.principal_id) === n).map((e) => e.role))
          return t.some((e) => a(e.principal_type, e.principal_id) === n && !r.has(e.role))
        },
      },
    )
  },
  xhdJ(e, t, l) {
    l.d(t, { E: () => O })
    var n = l("alUj"),
      a = l("niyd"),
      r = l("fo2r"),
      i = l("AApV"),
      s = l("VsZQ"),
      o = l("To5n"),
      u = l("oYYx"),
      c = l("oo2L"),
      d = l("HUHI"),
      g = l("OiCI"),
      p = l("Bbed"),
      h = l("SGsN"),
      m = l("QSWi"),
      f = l("VoXp"),
      y = l("k7G6"),
      x = l("v70x"),
      b = l("ueue"),
      _ = l("B81s"),
      w = l("sLlu"),
      I = l("kx7U"),
      k = l("OWtl"),
      v = l("JzMC"),
      P = l("fnPc"),
      j = l("G5p6"),
      A = l("khOd"),
      C = l("xAYF"),
      S = l("emkC"),
      E = l("oom3"),
      U = l("bPa2"),
      N = l("v2mk"),
      T = l("bVeK"),
      M = l("IXY8")
    function L(e) {
      let t,
        l,
        r,
        i = (0, a.c)(7),
        o = (0, s.A)()
      i[0] !== o
        ? ((t = o.formatMessage({ id: "skills.appsPage.hostDropdown.local", defaultMessage: "Local" })),
          (i[0] = o),
          (i[1] = t))
        : (t = i[1])
      let u = t
      return (
        i[2] !== o
          ? ((l = o.formatMessage({ id: "skills.appsPage.hostDropdown.chatgpt", defaultMessage: "ChatGPT" })),
            (i[2] = o),
            (i[3] = l))
          : (l = i[3]),
        i[4] !== e || i[5] !== u
          ? ((r = (0, n.jsx)("div", {
              className: "max-w-56 min-w-0 max-md:not-in-data-wrap-actions:hidden",
              children: (0, n.jsx)(M.r, { ...e, contentWidth: "menuBounded", localLabel: u, localIcon: T.gkn }),
            })),
            (i[4] = e),
            (i[5] = u),
            (i[6] = r))
          : (r = i[6]),
        r
      )
    }
    let R = (0, p._)(
      async () =>
        (await Promise.all([l.e(772881), l.e(819365), l.e(813718)]).then(() => l("wmRG"))).HostedPluginCreateDialog,
    )
    function O(e) {
      let t,
        l = (0, a.c)(3),
        { browseTab: i } = e,
        s = (0, r.Ul)(g.tT)
      return (
        l[0] !== s || l[1] !== i
          ? ((t = (0, n.jsx)(D, { accountId: s, browseTab: i }, s)), (l[0] = s), (l[1] = i), (l[2] = t))
          : (t = l[2]),
        t
      )
    }
    function D(e) {
      let t,
        l,
        p,
        T,
        M,
        O,
        D,
        q,
        F,
        G,
        B,
        z,
        V,
        K = (0, a.c)(69),
        { accountId: Y, browseTab: H } = e,
        Q = (0, r.gh)(k.u),
        W = (0, r.Ul)(A.GB),
        $ = (0, s.A)(),
        X = (0, o.zy)(),
        J = (0, o.Zp)()
      K[0] !== X.search || K[1] !== X.state
        ? ((t = (0, E.qC)(X.state, X.search)), (K[0] = X.search), (K[1] = X.state), (K[2] = t))
        : (t = K[2])
      let Z = t,
        ee = (0, r._U)(C.Mi, X.key),
        et = ee?.selectedHostId ?? Z.initialHostId ?? "local"
      K[3] !== et || K[4] !== X.key
        ? ((l = { historyKey: X.key, initialHostId: et }), (K[3] = et), (K[4] = X.key), (K[5] = l))
        : (l = K[5])
      let el = (0, r._U)(C.ff, l),
        en = (0, r.Ul)(I.u8),
        ea = (0, u.g)(en),
        er = (0, r.Ul)(_.$D)
      K[6] !== ea || K[7] !== er || K[8] !== el
        ? ((p = (0, C.GB)(el, ea, er)),
          (T = (0, j.I)(p)),
          (K[6] = ea),
          (K[7] = er),
          (K[8] = el),
          (K[9] = p),
          (K[10] = T))
        : ((p = K[9]), (T = K[10]))
      let ei = T,
        { accountId: es, canUploadArchive: eo, canCreateMcpApp: eu } = (0, f.M)(),
        ec = "local" === p && null != Y && es === Y,
        [ed, eg] = (0, i.useState)(null),
        ep = ec && ed?.accountId === Y && ("archive" === ed.mode ? eo : eu)
      null == ed || ep || eg(null)
      let eh = (0, r._U)(C.yb, X.key),
        [em, ef] = (0, i.useState)(!1)
      if (K[11] !== X.search || K[12] !== ee?.searchQuery || K[13] !== ee?.selectedPluginDirectoryTab || K[14] !== Z) {
        let e,
          t = new URLSearchParams(X.search),
          l = t.get("directory"),
          n = t.get(E.$v)
        ;((O = (0, N.E)(l, "workspace", "personal")
          ? l
          : (0, N.E)(n, "workspace", "openai", "personal")
            ? n
            : (ee?.selectedPluginDirectoryTab ?? "openai")),
          K[18] !== X.search || K[19] !== ee?.searchQuery || K[20] !== Z
            ? ((e = (0, E.a5)(X.search) ?? Z.initialSearchQuery ?? ee?.searchQuery ?? ""),
              (K[18] = X.search),
              (K[19] = ee?.searchQuery),
              (K[20] = Z),
              (K[21] = e))
            : (e = K[21]),
          (M = e),
          (D = (0, x.kx)({
            categoryKey: t.get("category"),
            directoryTab: O,
            isGlobalSearch: M.trim().length > 0 && !t.has("category") && !t.has("directory"),
            searchQuery: M.trim().toLowerCase(),
          })),
          (K[11] = X.search),
          (K[12] = ee?.searchQuery),
          (K[13] = ee?.selectedPluginDirectoryTab),
          (K[14] = Z),
          (K[15] = M),
          (K[16] = O),
          (K[17] = D))
      } else ((M = K[15]), (O = K[16]), (D = K[17]))
      let ey = D
      K[22] !== $ || K[23] !== X.key || K[24] !== Q
        ? ((q = async () => {
            ;(ef(!0),
              await (async () => {
                try {
                  ;(await Promise.all([
                    (0, w.y)(Q.queryClient, b.qw),
                    (0, w.y)(Q.queryClient, U.Gm),
                    (0, w.y)(Q.queryClient, d.Xr),
                  ]),
                    Q.set(C.yb, X.key, !1))
                } catch {
                  Q.get(h.Id).danger(
                    $.formatMessage({
                      id: "skills.page.refreshFailed",
                      defaultMessage: "Failed to refresh skills and apps",
                    }),
                    { errorAnalytics: { toastId: "skills.page.refreshFailed" } },
                  )
                }
              })().finally(() => {
                ef(!1)
              }))
          }),
          (K[22] = $),
          (K[23] = X.key),
          (K[24] = Q),
          (K[25] = q))
        : (q = K[25])
      let ex = q
      K[26] !== X.key || K[27] !== J || K[28] !== Q || K[29] !== M || K[30] !== p || K[31] !== O
        ? ((F = () => {
            ;((0, P.aY)(Q, p),
              Q.set(C.Mi, X.key, {
                browseScrollTop: null,
                searchQuery: M,
                selectedHostId: p,
                selectedPluginDirectoryTab: O,
              }),
              J("/settings/plugins-settings", {
                state: { initialHostId: p, initialTab: "plugins", returnToPreviousHistoryEntry: !0 },
              }))
          }),
          (K[26] = X.key),
          (K[27] = J),
          (K[28] = Q),
          (K[29] = M),
          (K[30] = p),
          (K[31] = O),
          (K[32] = F))
        : (F = K[32])
      let eb = F
      K[33] !== $ || K[34] !== Q
        ? ((G = async () => {
            try {
              await (0, v.Zi)(Q.queryClient)
            } catch {
              Q.get(h.Id).danger(
                $.formatMessage({
                  id: "plugins.create.refreshFailed",
                  defaultMessage: "Plugin list couldn't refresh. Try refreshing the page",
                }),
                { errorAnalytics: { toastId: "plugins.create.refreshFailed" } },
              )
            }
          }),
          (K[33] = $),
          (K[34] = Q),
          (K[35] = G))
        : (G = K[35])
      let e_ = G
      K[36] !== Y || K[37] !== H || K[38] !== eu || K[39] !== ec || K[40] !== eo
        ? ((B =
            ec && "plugins" === H
              ? {
                  canUploadArchive: eo,
                  canCreateMcpApp: eu,
                  onCreate: (e) => {
                    null != Y && eg({ accountId: Y, mode: e })
                  },
                }
              : void 0),
          (K[36] = Y),
          (K[37] = H),
          (K[38] = eu),
          (K[39] = ec),
          (K[40] = eo),
          (K[41] = B))
        : (B = K[41])
      let ew = B
      return (
        K[42] !== Y ||
        K[43] !== H ||
        K[44] !== eu ||
        K[45] !== eo ||
        K[46] !== ea ||
        K[47] !== ed ||
        K[48] !== W ||
        K[49] !== eb ||
        K[50] !== ex ||
        K[51] !== ew ||
        K[52] !== et ||
        K[53] !== ei ||
        K[54] !== em ||
        K[55] !== er ||
        K[56] !== X ||
        K[57] !== J ||
        K[58] !== eh ||
        K[59] !== e_ ||
        K[60] !== Q ||
        K[61] !== p ||
        K[62] !== ep
          ? ((z = (e) =>
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsx)(S.d, {
                    currentBrowseTab: H,
                    hostSelector:
                      null != ea && ea.length > 0
                        ? (0, n.jsx)(L, {
                            connectedRemoteConnections: ea,
                            includeLocalHost: er,
                            selectedHostId: p,
                            onSelectHost: (e) => {
                              if (W) {
                                let t = new URLSearchParams(X.search)
                                ;("local" === e ? t.delete("hostId") : t.set("hostId", e),
                                  J(
                                    { ...X, search: t.toString() },
                                    { replace: !0, state: { ...X.state, initialHostId: e } },
                                  ))
                                return
                              }
                              Q.set(C.ff, { historyKey: X.key, initialHostId: et }, e)
                            },
                          })
                        : void 0,
                    isRefreshDisabled: em,
                    isRefreshingPage: em,
                    needsSkillsRefresh: eh,
                    showRefreshAction: !ei,
                    onManage: W ? eb : void 0,
                    onRefreshPage: () => {
                      ex()
                    },
                    ...e,
                    hostedCreateAction: ew,
                    onAddMarketplace: ei ? void 0 : e.onAddMarketplace,
                  }),
                  ep
                    ? (0, n.jsx)(
                        R,
                        {
                          accountId: ed.accountId,
                          initialMode: ed.mode,
                          canUploadArchive: eo,
                          canCreateMcpApp: eu,
                          onClose: () => eg(null),
                          onArchiveCreated: async (e) => {
                            Q.get(g.tT) !== Y || (await e_(), Q.get(g.tT) === Y && (eg(null), (0, y.Uz)(e, J)))
                          },
                          onAppCreated: async (e) => {
                            Q.get(g.tT) === Y && (Q.queryClient.setQueryData((0, c.rJ)(e.id).queryKey, e), e_())
                          },
                          onAppConnected: async () => {
                            Q.get(g.tT) === Y && (await e_())
                          },
                        },
                        `${Y}:${ed.mode}`,
                      )
                    : null,
                ],
              })),
            (K[42] = Y),
            (K[43] = H),
            (K[44] = eu),
            (K[45] = eo),
            (K[46] = ea),
            (K[47] = ed),
            (K[48] = W),
            (K[49] = eb),
            (K[50] = ex),
            (K[51] = ew),
            (K[52] = et),
            (K[53] = ei),
            (K[54] = em),
            (K[55] = er),
            (K[56] = X),
            (K[57] = J),
            (K[58] = eh),
            (K[59] = e_),
            (K[60] = Q),
            (K[61] = p),
            (K[62] = ep),
            (K[63] = z))
          : (z = K[63]),
        K[64] !== H || K[65] !== ey.source || K[66] !== p || K[67] !== z
          ? ((V = (0, n.jsx)(m.o, { mode: "browse", currentBrowseTab: H, hostId: p, source: ey.source, children: z })),
            (K[64] = H),
            (K[65] = ey.source),
            (K[66] = p),
            (K[67] = z),
            (K[68] = V))
          : (V = K[68]),
        V
      )
    }
  },
  DNvf(e, t, l) {
    l.d(t, { p: () => t2 })
    var n = l("alUj"),
      a = l("niyd"),
      r = l("RqCy"),
      i = l("H4Iv"),
      s = l("on57"),
      o = l("skEM"),
      u = l.n(o),
      c = l("fo2r"),
      d = l("PGrW"),
      g = l("AApV"),
      p = l("VsZQ"),
      h = l("Uokk"),
      m = l("To5n"),
      f = l("oYYx"),
      y = l("OHD8k"),
      x = l("SPnB"),
      b = l("iRMi"),
      _ = l("usf5"),
      w = l("oSZg"),
      I = l("Ot7V"),
      k = l("AyL4"),
      v = l("L8Yo"),
      P = l("yGJW"),
      j = l("GaA7"),
      A = l("OWtl"),
      C = l("hZax"),
      S = l("Nwp9"),
      E = l("rvFo")
    let U = (0, S.m3)("browserExtensionInstallBannerDismissed", !1),
      N = (0, c.RD)(A.u, () => ({
        enabled: j.appServices?.chromiumBrowser != null,
        queryKey: ["chromium-browser-extension-install-banner"],
        queryFn: async () => {
          let e = j.appServices?.chromiumBrowser
          if (null == e) throw Error("Chromium browser service is unavailable")
          return e.getExtensionInstallBanner()
        },
        refetchOnMount: "always",
        refetchOnWindowFocus: "always",
        retry: !1,
        staleTime: E.D.ONE_MINUTE,
      }))
    function T(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u,
        c,
        d,
        g,
        m,
        f = (0, a.c)(27)
      f[0] !== e ? ((t = void 0 === e ? {} : e), (f[0] = e), (f[1] = t)) : (t = f[1])
      let { banner: y, onDismiss: x, onInstall: b } = t,
        _ = (0, p.A)()
      if (null == y) {
        let e
        return (
          f[2] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, n.jsx)(M, {})), (f[2] = e)) : (e = f[2]),
          e
        )
      }
      return (
        f[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(h.A, {
              id: "skills.browserExtensionInstallBanner.title",
              defaultMessage: "Use ChatGPT while you browse",
            })),
            (f[3] = l))
          : (l = f[3]),
        f[4] !== y.displayName
          ? ((r = (0, n.jsx)(h.A, {
              id: "skills.browserExtensionInstallBanner.description",
              defaultMessage: "Install the {browserName} extension to bring ChatGPT into your browser.",
              values: { browserName: y.displayName },
            })),
            (f[4] = y.displayName),
            (f[5] = r))
          : (r = f[5]),
        f[6] !== y.browserFamily ? ((i = (0, w.$)(y.browserFamily)), (f[6] = y.browserFamily), (f[7] = i)) : (i = f[7]),
        f[8] !== i
          ? ((s = (0, n.jsx)("img", { className: "size-6", alt: "", "aria-hidden": !0, src: i })),
            (f[8] = i),
            (f[9] = s))
          : (s = f[9]),
        f[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(h.A, { id: "skills.browserExtensionInstallBanner.install", defaultMessage: "Install" })),
            (f[10] = o))
          : (o = f[10]),
        f[11] !== y.browserFamily || f[12] !== y.installUrl || f[13] !== b
          ? ((u = {
              label: o,
              onClick: (e) => {
                b?.()
                let t = j.appServices?.chromiumBrowser?.openUrl({ browserFamily: y.browserFamily, url: y.installUrl })
                null != t
                  ? t.catch(() => {
                      ;(0, I.PQ)({
                        event: e,
                        href: y.installUrl,
                        initiator: "open_in_browser_bridge",
                        useExternalBrowser: !0,
                      })
                    })
                  : (0, I.PQ)({
                      event: e,
                      href: y.installUrl,
                      initiator: "open_in_browser_bridge",
                      useExternalBrowser: !0,
                    })
              },
            }),
            (f[11] = y.browserFamily),
            (f[12] = y.installUrl),
            (f[13] = b),
            (f[14] = u))
          : (u = f[14]),
        f[15] !== _
          ? ((c = _.formatMessage({
              id: "skills.browserExtensionInstallBanner.dismiss",
              defaultMessage: "Dismiss browser extension installation banner",
            })),
            (f[15] = _),
            (f[16] = c))
          : (c = f[16]),
        f[17] !== x
          ? ((d = () => {
              x?.()
            }),
            (f[17] = x),
            (f[18] = d))
          : (d = f[18]),
        f[19] !== c || f[20] !== d
          ? ((g = { ariaLabel: c, icon: v.A, onClick: d }), (f[19] = c), (f[20] = d), (f[21] = g))
          : (g = f[21]),
        f[22] !== g || f[23] !== r || f[24] !== s || f[25] !== u
          ? ((m = (0, n.jsx)(k.w, { title: l, description: r, leadingVisual: s, primaryAction: u, dismissAction: g })),
            (f[22] = g),
            (f[23] = r),
            (f[24] = s),
            (f[25] = u),
            (f[26] = m))
          : (m = f[26]),
        m
      )
    }
    function M() {
      let e,
        t,
        l,
        r,
        i,
        s,
        o,
        u = (0, a.c)(20),
        d = (0, c.gh)(A.u),
        p = (0, C.AS)(),
        h = (0, g.useRef)(!1),
        m = (0, _.l)(),
        f = (0, c.Ul)(U),
        y = m && !1 === f
      u[0] !== y ? ((e = { enabled: y }), (u[0] = y), (u[1] = e)) : (e = u[1])
      let { data: x } = (0, c.Ul)(N, e)
      u[2] !== x || u[3] !== m || u[4] !== f || u[5] !== p
        ? ((t = m && !1 === f && null != x && (0, C.hW)(p, "3595907841").get("show_banner", !1)),
          (u[2] = x),
          (u[3] = m),
          (u[4] = f),
          (u[5] = p),
          (u[6] = t))
        : (t = u[6])
      let w = t
      return (u[7] !== x || u[8] !== d || u[9] !== w
        ? ((l = () => {
            w &&
              null != x &&
              !h.current &&
              ((h.current = !0),
              (0, P.yy)(d, b.CodexBrowserExtensionInstallBannerViewed, { browserFamily: x.browserFamily }))
          }),
          (r = [x, d, w]),
          (u[7] = x),
          (u[8] = d),
          (u[9] = w),
          (u[10] = l),
          (u[11] = r))
        : ((l = u[10]), (r = u[11])),
      (0, g.useEffect)(l, r),
      w && null != x)
        ? (u[12] !== x.browserFamily || u[13] !== d
            ? ((i = () => {
                ;(0, P.yy)(d, b.CodexBrowserExtensionInstallBannerInstallClicked, { browserFamily: x.browserFamily })
              }),
              (s = () => {
                ;((0, P.yy)(d, b.CodexBrowserExtensionInstallBannerDismissed, { browserFamily: x.browserFamily }),
                  d.set(U, !0))
              }),
              (u[12] = x.browserFamily),
              (u[13] = d),
              (u[14] = i),
              (u[15] = s))
            : ((i = u[14]), (s = u[15])),
          u[16] !== x || u[17] !== i || u[18] !== s
            ? ((o = (0, n.jsx)(T, { banner: x, onInstall: i, onDismiss: s })),
              (u[16] = x),
              (u[17] = i),
              (u[18] = s),
              (u[19] = o))
            : (o = u[19]),
          o)
        : null
    }
    var L = l("HOLv"),
      R = l("BB37"),
      O = l("YhpF"),
      D = l("BrP7"),
      q = l("UtcH"),
      F = l("GKsW"),
      G = l("fUne"),
      B = l("mUDD"),
      z = l("RNul")
    function V(e) {
      let t,
        l,
        r,
        i,
        s = (0, a.c)(5),
        { open: o } = e
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = { "aria-describedby": void 0, onEscapeKeyDown: K }), (s[0] = t))
          : (t = s[0]),
        s[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(z.y, { className: "icon-lg" })), (s[1] = l))
          : (l = s[1]),
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, n.jsx)(B.R4, {
              children: (0, n.jsxs)("div", {
                className: "flex items-center justify-center gap-3 py-8 text-center select-none",
                role: "status",
                children: [
                  l,
                  (0, n.jsx)(G.L3, {
                    children: (0, n.jsx)(h.A, {
                      id: "browser.adminConsoleOAuthRedirect.status",
                      defaultMessage: "Redirecting to admin console\u2026",
                    }),
                  }),
                ],
              }),
            })),
            (s[2] = r))
          : (r = s[2]),
        s[3] !== o
          ? ((i = (0, n.jsx)(G.lG, {
              open: o,
              shouldIgnoreClickOutside: !0,
              showDialogClose: !1,
              size: "compact",
              contentProps: t,
              children: r,
            })),
            (s[3] = o),
            (s[4] = i))
          : (i = s[4]),
        i
      )
    }
    function K(e) {
      return e.preventDefault()
    }
    var Y = l("y6w9"),
      H = l("ASxG")
    let Q = H.Ikc({ category_ids: H.YOg(H.YjP()) }).catch({ category_ids: [] })
    function W(e) {
      return Q.parse(e).category_ids
    }
    var $ = l("mfKi"),
      X = l("V6y6"),
      J = l("oxjR"),
      Z = l("HUHI"),
      ee = l("yxN2"),
      et = l("OiCI"),
      el = l("ygO2"),
      en = l("YXt9"),
      ea = l("U2Lm"),
      er = l("agQ0"),
      ei = l("T1PX"),
      es = l("SaEY"),
      eo = l("Yewb"),
      eu = l("C3Kr"),
      ec = l("FL7x"),
      ed = l("jEyg"),
      eg = l("v70x"),
      ep = l("IVVU"),
      eh = l("dqiw"),
      em = l("SlNh"),
      ef = l("ueue"),
      ey = l("ecE5"),
      ex = l("WFY2")
    let eb = "plugins-imported-connectors"
    function e_(e) {
      let t,
        l,
        i,
        s,
        o,
        u,
        g,
        p,
        f,
        y,
        x,
        w,
        I,
        k,
        v,
        P,
        j,
        S,
        E,
        U = (0, a.c)(71),
        { hostId: N } = e,
        T = (0, c.gh)(A.u),
        M = (0, d.L7)((0, r.yv)(ep.wl)),
        L = (0, _.l)(),
        R = (0, m.zy)(),
        O = (0, m.Zp)(),
        D = (0, eg.JW)()
      U[0] !== R || U[1] !== T || U[2] !== O || U[3] !== D
        ? ((t = (0, ec.n)(T, R, O, D)), (U[0] = R), (U[1] = T), (U[2] = O), (U[3] = D), (U[4] = t))
        : (t = U[4])
      let q = t,
        F = (0, X.jE)(),
        G = (0, ei.I)(),
        { value: B } = (0, C.Fj)("1349514884"),
        { hiddenPluginIds: z } = (0, ep.I4)(B),
        { installPlugin: V, status: K } = (0, eo.XY)()
      U[5] !== N ? ((l = { hostId: N, oauthReferrer: "connector_settings" }), (U[5] = N), (U[6] = l)) : (l = U[6])
      let {
          clearConnectingApp: Y,
          connectingApp: H,
          connectingOptions: Q,
          handleAppConnected: W,
          handleAppConnectOAuthStarted: e_,
          handleConnectApp: eI,
          handleExternalConnectStarted: ek,
        } = (0, ee.t)(l),
        { data: ev } = (0, c._U)(er.u, N),
        eP = ev?.kind === "plugin-directory"
      U[7] !== eP ? ((i = { enabled: eP }), (U[7] = eP), (U[8] = i)) : (i = U[8])
      let { availablePlugins: ej, errorMessage: eA, isLoading: eC } = (0, ef.Z_)(N, void 0, i)
      if (null == ev || null != eA || eC) return null
      U[9] !== ej ||
      U[10] !== ev.candidates ||
      U[11] !== ev.directoryApps ||
      U[12] !== ev.kind ||
      U[13] !== ev.runtimeApps ||
      U[14] !== ev.setup
        ? ((s =
            "plugin-directory" === ev.kind
              ? (0, ea.R)({
                  candidates: ev.candidates,
                  directoryApps: ev.directoryApps,
                  plugins: ej,
                  runtimeApps: ev.runtimeApps,
                })
              : ev.setup),
          (U[9] = ej),
          (U[10] = ev.candidates),
          (U[11] = ev.directoryApps),
          (U[12] = ev.kind),
          (U[13] = ev.runtimeApps),
          (U[14] = ev.setup),
          (U[15] = s))
        : (s = U[15])
      let eS = s,
        eE = "targeted-plugins" === ev.kind ? ev.plugins : null
      ;(U[16] !== eS.appsRequiringConnection || U[17] !== eE
        ? ((o = (e) =>
            e.plugin.installed &&
            (0, ef._s)(e.marketplaceName) &&
            eS.appsRequiringConnection.some((t) => (null == eE ? (0, eu.Y)(t, e.plugin) : (0, ea.k)(t, e)))),
          (U[16] = eS.appsRequiringConnection),
          (U[17] = eE),
          (U[18] = o))
        : (o = U[18]),
        U[19] !== M
          ? ((u = (e) => {
              let { plugin: t } = e
              return !M || !(0, es.Ei)(t)
            }),
            (U[19] = M),
            (U[20] = u))
          : (u = U[20]))
      let eU = (0, em.nH)([...eS.importedPlugins.map(ew), ...(eE ?? ej).filter(o)], z, L).filter(u)
      if (0 === eU.length) return null
      U[21] !== N || U[22] !== R.search
        ? ((g = (e) => (0, ed.CL)(e, { hostId: N, browseSearch: R.search })),
          (U[21] = N),
          (U[22] = R.search),
          (U[23] = g))
        : (g = U[23])
      let eN = g
      return (
        U[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, n.jsx)(h.A, { id: "plugins.importedConnectors.title", defaultMessage: "Imported plugins" })),
            (U[24] = p))
          : (p = U[24]),
        U[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, n.jsx)(h.A, { id: "plugins.importedConnectors.finishSetup", defaultMessage: "Finish setup" })),
            (U[25] = f))
          : (f = U[25]),
        U[26] !== N || U[27] !== V
          ? ((y = (e) => {
              V(e, {
                hostId: N,
                marketplaceAnalytics: {
                  source: b.CodexPluginSource.CODEX_PLUGIN_SOURCE_EXTERNAL_AGENT_IMPORT,
                  surface: b.CodexPluginMarketplaceSurface.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                },
                source: b.CodexPluginSource.CODEX_PLUGIN_SOURCE_EXTERNAL_AGENT_IMPORT,
                sourceSectionId: eb,
              })
            }),
            (U[26] = N),
            (U[27] = V),
            (U[28] = y))
          : (y = U[28]),
        U[29] !== eN || U[30] !== q
          ? ((x = (e, t) =>
              q(
                eN(e),
                e.displayName ?? e.plugin.name,
                { pluginId: e.plugin.id, remotePluginId: (0, eg.pX)(e.plugin) },
                t,
              )),
            (U[29] = eN),
            (U[30] = q),
            (U[31] = x))
          : (x = U[31]),
        U[32] !== eI || U[33] !== eS.appsRequiringConnection || U[34] !== T || U[35] !== eE
          ? ((w = (e, t) =>
              (0, n.jsx)(el.$, {
                color: "outline",
                disabled: t,
                onClick: (t) => {
                  t.stopPropagation()
                  let l = eS.appsRequiringConnection.find((t) =>
                    null == eE ? (0, eu.Y)(t, e.plugin) : (0, ea.k)(t, e),
                  )
                  null != l &&
                    ((0, eg.v6)(T, {
                      action: $.CodexPluginActionType.CODEX_PLUGIN_ACTION_TYPE_OPEN_CONNECTOR_SETUP,
                      connectorId: l.id,
                      plugin: e.plugin,
                      result: $.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_INITIATED,
                      source: b.CodexPluginSource.CODEX_PLUGIN_SOURCE_EXTERNAL_AGENT_IMPORT,
                      surface: b.CodexPluginMarketplaceSurface.CODEX_PLUGIN_MARKETPLACE_SURFACE_DIRECTORY,
                    }),
                    eI(l))
                },
                size: "toolbar",
                children: (0, n.jsx)(h.A, {
                  id: "plugins.importedConnectors.connectApp",
                  defaultMessage: "Connect app",
                }),
              })),
            (U[32] = eI),
            (U[33] = eS.appsRequiringConnection),
            (U[34] = T),
            (U[35] = eE),
            (U[36] = w))
          : (w = U[36]),
        U[37] !== eN ||
        U[38] !== N ||
        U[39] !== G ||
        U[40] !== K ||
        U[41] !== y ||
        U[42] !== x ||
        U[43] !== w ||
        U[44] !== eU
          ? ((I = (0, n.jsx)(eh.S, {
              errorMessage: null,
              hostId: N,
              isLoading: !1,
              presentation: "cards",
              pluginInstallationStatus: K,
              plugins: eU,
              reducedMotion: G,
              installButtonLabel: f,
              onInstallPlugin: y,
              getPluginDetailTo: eN,
              onOpenPluginDetails: x,
              renderInstalledAction: w,
            })),
            (U[37] = eN),
            (U[38] = N),
            (U[39] = G),
            (U[40] = K),
            (U[41] = y),
            (U[42] = x),
            (U[43] = w),
            (U[44] = eU),
            (U[45] = I))
          : (I = U[45]),
        U[46] !== Y
          ? ((k = (e) => {
              e || Y()
            }),
            (U[46] = Y),
            (U[47] = k))
          : (k = U[47]),
        U[48] !== Q || U[49] !== e_
          ? ((v = (e) => e_({ ...e, appConnectOptions: Q })), (U[48] = Q), (U[49] = e_), (U[50] = v))
          : (v = U[50]),
        U[51] !== H || U[52] !== ek
          ? ((P = () => {
              null != H && ek(H)
            }),
            (U[51] = H),
            (U[52] = ek),
            (U[53] = P))
          : (P = U[53]),
        U[54] !== H || U[55] !== W || U[56] !== N || U[57] !== F || U[58] !== T
          ? ((j = async () => {
              null != H && W(H.id)
              try {
                await (0, J.U)({
                  hostId: N,
                  queryClient: F,
                  refreshAppsList: () => (0, Z.N8)({ scope: T, accountId: (0, et.RS)(T), hostId: N, queryClient: F }),
                })
              } catch (e) {
                ex.v.error("Failed to refresh apps after directory app connect", { safe: {}, sensitive: { error: e } })
              }
            }),
            (U[54] = H),
            (U[55] = W),
            (U[56] = N),
            (U[57] = F),
            (U[58] = T),
            (U[59] = j))
          : (j = U[59]),
        U[60] !== H || U[61] !== Q || U[62] !== N || U[63] !== k || U[64] !== v || U[65] !== P || U[66] !== j
          ? ((S = (0, n.jsx)(ey.Z, {
              app: H,
              appConnectOptions: Q,
              hostId: N,
              onOpenChange: k,
              onOAuthStarted: v,
              onExternalConnectStarted: P,
              onConnected: j,
            })),
            (U[60] = H),
            (U[61] = Q),
            (U[62] = N),
            (U[63] = k),
            (U[64] = v),
            (U[65] = P),
            (U[66] = j),
            (U[67] = S))
          : (S = U[67]),
        U[68] !== I || U[69] !== S
          ? ((E = (0, n.jsxs)(en.L, { id: eb, title: p, children: [I, S] })), (U[68] = I), (U[69] = S), (U[70] = E))
          : (E = U[70]),
        E
      )
    }
    function ew(e) {
      let { plugin: t } = e
      return t
    }
    var eI = l("m0u5"),
      ek = l("B81s"),
      ev = l("kx7U"),
      eP = l("kfGJ"),
      ej = l("khOd"),
      eA = l("pasN"),
      eC = l("wCJm"),
      eS = l("xYsj"),
      eE = l("xAYF"),
      eU = l("oom3"),
      eN = l("o0Ns"),
      eT = l("UR81"),
      eM = l("GEsy"),
      eL = l("sPQc"),
      eR = l("IIEq"),
      eO = l("jWaO"),
      eD = l("yrds"),
      eq = l("Vyeu"),
      eF = l("ndjw"),
      eG = l("eo3l"),
      eB = l("ATjW"),
      ez = l("YTCn"),
      eV = l("DGyA"),
      eK = l("X3VU"),
      eY = l("vatK"),
      eH = l("Wqgd")
    function eQ(e) {
      let t,
        l = (0, a.c)(25),
        {
          categoryId: r,
          error: i,
          hasNextPage: s,
          hostId: o,
          isFetchingNextPage: u,
          isRefetching: c,
          isLoading: d,
          onLoadNextPage: g,
          plugins: p,
          trackCardImpressions: h,
        } = e,
        m = void 0 !== s && s,
        f = void 0 !== u && u,
        y = void 0 !== c && c,
        x = void 0 !== h && h
      if (null != i && (null == p || 0 === p.length)) {
        let e
        ;(l[0] !== i ? ((e = (0, n.jsx)(eH.Q, { error: i })), (l[0] = i), (l[1] = e)) : (e = l[1]), (t = e))
      } else if (d) t = eK.D
      else if (null == p) t = null
      else if (0 !== p.length || m) {
        let e, a, s, u, c
        if (l[2] !== r || l[3] !== o || l[4] !== p || l[5] !== x) {
          let t
          ;(l[7] !== r || l[8] !== o || l[9] !== x
            ? ((t = (e, t) =>
                (0, n.jsx)(
                  ez.m,
                  {
                    hostId: o,
                    impressionPlacement: x ? { kind: "category", position: t } : void 0,
                    placementForAnalytics: null == r ? void 0 : { categoryId: r, kind: "category", position: t },
                    plugin: e,
                  },
                  e.id,
                )),
              (l[7] = r),
              (l[8] = o),
              (l[9] = x),
              (l[10] = t))
            : (t = l[10]),
            (e = p.map(t)),
            (l[2] = r),
            (l[3] = o),
            (l[4] = p),
            (l[5] = x),
            (l[6] = e))
        } else e = l[6]
        ;(l[11] !== e ? ((a = (0, n.jsx)(eB.G, { children: e })), (l[11] = e), (l[12] = a)) : (a = l[12]),
          l[13] !== i
            ? ((s = null != i ? (0, n.jsx)(eH.Q, { error: i }) : null), (l[13] = i), (l[14] = s))
            : (s = l[14]),
          l[15] !== i || l[16] !== m || l[17] !== f || l[18] !== y || l[19] !== g
            ? ((u =
                null == i && null != g
                  ? (0, n.jsx)(eY.v, { hasNextPage: m, isFetchingNextPage: f, isRefetching: y, onLoadNextPage: g })
                  : null),
              (l[15] = i),
              (l[16] = m),
              (l[17] = f),
              (l[18] = y),
              (l[19] = g),
              (l[20] = u))
            : (u = l[20]),
          l[21] !== a || l[22] !== s || l[23] !== u
            ? ((c = (0, n.jsxs)(n.Fragment, { children: [a, s, u] })),
              (l[21] = a),
              (l[22] = s),
              (l[23] = u),
              (l[24] = c))
            : (c = l[24]),
          (t = c))
      } else t = eV.C
      return t
    }
    var eW = l("Epxj"),
      e$ = l("Buqh")
    function eX(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u,
        d,
        g,
        p,
        h,
        m,
        f,
        y,
        x,
        b,
        w = (0, a.c)(56),
        { categorySlug: I, hideAdminDisabled: k, hostId: v, requestQuery: P, searchQuery: j } = e,
        S = void 0 !== k && k,
        E = void 0 === P ? "" : P,
        U = (0, c.gh)(A.u),
        N = (void 0 === j ? "" : j).trim(),
        { directoryTab: T } = (0, eg.JW)()
      w[0] !== v ? ((t = { hostId: v }), (w[0] = v), (w[1] = t)) : (t = w[1])
      !0 !== w[2] ? ((l = { enabled: !0 }), (w[2] = !0), (w[3] = l)) : (l = w[3])
      let { data: M, error: L, isLoading: R } = (0, c._U)(eF.FM, t, l)
      !0 !== w[4] ? ((r = { enabled: !0 }), (w[4] = !0), (w[5] = r)) : (r = w[5])
      let { error: O, isLoading: D } = (0, c._U)(e$.M, v, r),
        q = M?.roots
      w[6] !== v || w[7] !== q
        ? ((i = { hostId: v, roots: q, productContext: "catalog" }), (w[6] = v), (w[7] = q), (w[8] = i))
        : (i = w[8])
      let { error: F, isLoading: G } = (0, eW.Kj)(i),
        B = (0, _.l)()
      w[9] !== v || !0 !== w[10]
        ? ((s = { enabled: !0, hostId: v }), (w[9] = v), (w[10] = !0), (w[11] = s))
        : (s = w[11])
      let z = s,
        V = (0, eR.H)(z)
      w[12] !== V || w[13] !== v
        ? ((o = { computerUseAvailability: V, hostId: v }), (w[12] = V), (w[13] = v), (w[14] = o))
        : (o = w[14])
      let K = (0, eq.l)(o),
        Y = (0, eO.J)(z),
        H = (0, eD.I)(z)
      w[15] !== V || w[16] !== K || w[17] !== Y || w[18] !== H
        ? ((u = (0, ef.XQ)({ computer: V, messages: K, externalBrowser: Y, inAppBrowser: H })),
          (w[15] = V),
          (w[16] = K),
          (w[17] = Y),
          (w[18] = H),
          (w[19] = u))
        : (u = w[19])
      let Q = u,
        { value: $ } = (0, C.Fj)("1349514884"),
        { value: X } = (0, C.Fj)("2817990312")
      w[20] !== I || w[21] !== X || w[22] !== T
        ? ((d = (0, eg.rp)({ canonicalCategoryIds: W(X), directoryTab: T, selectedCategoryTitle: I })),
          (w[20] = I),
          (w[21] = X),
          (w[22] = T),
          (w[23] = d))
        : (d = w[23])
      let J = d
      w[24] !== $ ? ((g = (0, ep.I4)($)), (w[24] = $), (w[25] = g)) : (g = w[25])
      let { hiddenPluginIds: Z } = g
      ;(w[26] !== Q.filters || w[27] !== B || w[28] !== Z
        ? ((p = { browserExtensionUnificationEnabled: B, hiddenPluginIds: Z, ...Q.filters }),
          (w[26] = Q.filters),
          (w[27] = B),
          (w[28] = Z),
          (w[29] = p))
        : (p = w[29]),
        w[30] !== I || w[31] !== v || w[32] !== E || w[33] !== p
          ? ((h = { categorySlug: I, hostId: v, searchQuery: E, visibility: p }),
            (w[30] = I),
            (w[31] = v),
            (w[32] = E),
            (w[33] = p),
            (w[34] = h))
          : (h = w[34]))
      let ee = N === E
      w[35] !== ee ? ((m = { enabled: ee }), (w[35] = ee), (w[36] = m)) : (m = w[36])
      let {
        data: et,
        error: el,
        fetchNextPage: en,
        hasNextPage: ea,
        isFetchNextPageError: er,
        isFetchingNextPage: ei,
        isLoading: es,
      } = (0, c._U)(eG.w, h, m)
      w[37] !== et || w[38] !== S
        ? ((f = S ? et?.filter(eJ) : et), (w[37] = et), (w[38] = S), (w[39] = f))
        : (f = w[39])
      let eo = f,
        eu = el ?? O ?? F ?? L,
        ec = N !== E || es || D || G || R || Q.isLoading,
        ed = null != eo && eo.length > 0,
        eh = N.length > 0 && !ec && null == eu && null != eo,
        em = N.toLowerCase()
      ;(w[40] !== U || w[41] !== ed || w[42] !== eh || w[43] !== em
        ? ((y = { scope: U, hasResults: ed, isReady: eh, searchQuery: em }),
          (w[40] = U),
          (w[41] = ed),
          (w[42] = eh),
          (w[43] = em),
          (w[44] = y))
        : (y = w[44]),
        (0, eg.u_)(y))
      let ey = ea && !er
      return (
        w[45] !== en
          ? ((x = () => {
              en()
            }),
            (w[45] = en),
            (w[46] = x))
          : (x = w[46]),
        w[47] !== J ||
        w[48] !== eu ||
        w[49] !== v ||
        w[50] !== ei ||
        w[51] !== ec ||
        w[52] !== eo ||
        w[53] !== ey ||
        w[54] !== x
          ? ((b = (0, n.jsx)(eQ, {
              categoryId: J,
              error: eu,
              hasNextPage: ey,
              hostId: v,
              isFetchingNextPage: ei,
              isLoading: ec,
              onLoadNextPage: x,
              plugins: eo,
              trackCardImpressions: !0,
            })),
            (w[47] = J),
            (w[48] = eu),
            (w[49] = v),
            (w[50] = ei),
            (w[51] = ec),
            (w[52] = eo),
            (w[53] = ey),
            (w[54] = x),
            (w[55] = b))
          : (b = w[55]),
        b
      )
    }
    function eJ(e) {
      return "DISABLED_BY_ADMIN" !== e.status
    }
    var eZ = l("HFi9"),
      e0 = l.n(eZ),
      e1 = l("i5ac"),
      e2 = l.n(e1),
      e3 = l("TCNE"),
      e4 = l("v2mk"),
      e5 = l("n06F"),
      e6 = l("tKuF"),
      e7 = l("FvYa"),
      e8 = l("NcBa"),
      e9 = l("w31X")
    function te(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u,
        c = (0, a.c)(17),
        { state: d, to: g, plugins: p } = e
      if (c[0] !== p || c[1] !== d || c[2] !== g) {
        let e = p.filter(tn).slice(0, 3)
        ;((t = m.N_),
          (l =
            "mt-4 flex min-h-[var(--height-token-row)] w-full cursor-interaction items-center gap-3 rounded-[var(--radius-token-row)] px-[var(--padding-row-x)] py-[var(--padding-row-y)] text-start text-sm leading-relaxed font-normal text-codex-description outline-hidden hover:text-default focus-visible:text-default"),
          (r = g),
          (i = d),
          (s =
            e.length > 0
              ? (0, n.jsx)("span", {
                  className: "ms-0.5 shrink-0",
                  children: (0, n.jsx)(e8.v, { size: "medium", children: e.map(tl) }),
                })
              : null),
          (c[0] = p),
          (c[1] = d),
          (c[2] = g),
          (c[3] = t),
          (c[4] = l),
          (c[5] = r),
          (c[6] = i),
          (c[7] = s))
      } else ((t = c[3]), (l = c[4]), (r = c[5]), (i = c[6]), (s = c[7]))
      return (
        c[8] !== p
          ? ((o = (0, n.jsx)("span", {
              children:
                0 === p.length
                  ? (0, n.jsx)(h.A, { id: "plugins.store.section.seeMore", defaultMessage: "See more" })
                  : (0, n.jsx)(h.A, {
                      id: "plugins.store.section.seeMoreDescription",
                      defaultMessage: "See {pluginNames}{hasMore, select, true {, and more} other { and more}}",
                      values: { pluginNames: p.slice(0, 2).map(tt).join(", "), hasMore: p.length > 1 },
                    }),
            })),
            (c[8] = p),
            (c[9] = o))
          : (o = c[9]),
        c[10] !== t || c[11] !== l || c[12] !== r || c[13] !== i || c[14] !== s || c[15] !== o
          ? ((u = (0, n.jsxs)(t, { className: l, to: r, state: i, children: [s, o] })),
            (c[10] = t),
            (c[11] = l),
            (c[12] = r),
            (c[13] = i),
            (c[14] = s),
            (c[15] = o),
            (c[16] = u))
          : (u = c[16]),
        u
      )
    }
    function tt(e) {
      return e.displayName
    }
    function tl(e) {
      return (0, n.jsx)(
        e7.R,
        {
          alt: "",
          className: "size-full",
          knownAppId: e.name,
          logoDarkUrl: e.logoDarkPath,
          logoUrl: e.logoPath,
          fallback: (0, n.jsx)(e9.A, { className: "text-secondary" }),
        },
        e.id,
      )
    }
    function tn(e) {
      return null != e.logoPath || null != e.logoDarkPath || (null != e.name && null != (0, e6.N6)(e.name))
    }
    function ta(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u = (0, a.c)(29),
        { hostId: c, id: d, plugins: g, title: p, titleUrl: h, seeMoreUrl: f, trackPlacement: y, attribution: x } = e,
        b = (0, m.zy)()
      u[0] !== c || u[1] !== b.state
        ? ((t = { ...b.state, initialHostId: c, initialTab: "plugins" }), (u[0] = c), (u[1] = b.state), (u[2] = t))
        : (t = u[2])
      let _ = t
      if (
        (u[3] !== _ || u[4] !== p || u[5] !== h
          ? ((l = null == h ? p : (0, n.jsx)(e5.n, { to: h, state: _, children: p })),
            (u[3] = _),
            (u[4] = p),
            (u[5] = h),
            (u[6] = l))
          : (l = u[6]),
        u[7] !== x || u[8] !== c || u[9] !== d || u[10] !== g || u[11] !== y)
      ) {
        let e
        ;(u[13] !== x || u[14] !== c || u[15] !== d || u[16] !== y
          ? ((e = (e, t) =>
              (0, n.jsx)(
                ez.m,
                {
                  hostId: c,
                  impressionPlacement:
                    y && null != e.homeImpressionPlacement ? { kind: "home", ...e.homeImpressionPlacement } : void 0,
                  placementForAnalytics: y ? { kind: "home", position: t, sectionId: d } : void 0,
                  plugin: e,
                  attribution: x,
                },
                e.id,
              )),
            (u[13] = x),
            (u[14] = c),
            (u[15] = d),
            (u[16] = y),
            (u[17] = e))
          : (e = u[17]),
          (r = g.slice(0, 6).map(e)),
          (u[7] = x),
          (u[8] = c),
          (u[9] = d),
          (u[10] = g),
          (u[11] = y),
          (u[12] = r))
      } else r = u[12]
      return (
        u[18] !== r ? ((i = (0, n.jsx)(eB.G, { children: r })), (u[18] = r), (u[19] = i)) : (i = u[19]),
        u[20] !== g || u[21] !== f || u[22] !== _
          ? ((s = null != f && g.length > 6 ? (0, n.jsx)(te, { to: f, state: _, plugins: g.slice(6) }) : null),
            (u[20] = g),
            (u[21] = f),
            (u[22] = _),
            (u[23] = s))
          : (s = u[23]),
        u[24] !== d || u[25] !== l || u[26] !== i || u[27] !== s
          ? ((o = (0, n.jsxs)(e3.Z, { id: d, title: l, children: [i, s] })),
            (u[24] = d),
            (u[25] = l),
            (u[26] = i),
            (u[27] = s),
            (u[28] = o))
          : (o = u[28]),
        o
      )
    }
    var tr = l("C0re"),
      ti = l("WzdM"),
      ts = l("G5p6"),
      to = l("kK7d"),
      tu = l("Sa9p"),
      tc = l("aFrt"),
      td = l("bJEQ"),
      tg = l("d4xq")
    let tp = (0, c.vU)(A.u, ({ hostId: e, source: t }, { get: l, scope: n }) => {
      let a = l(tg.qk, e),
        r = l(ep.wl)
      return {
        enabled: !0,
        queryFn: async ({ signal: l }) => {
          if (!(await (0, tg.HF)(n, e, a))) return { plugins: [], pagination: { limit: 9, next_page_token: null } }
          let i = (0, td.w)(l),
            s = (e) => {
              let l = { limit: 9, pageToken: e }
              return "user" === t
                ? to.CodexRequest.safeGet("/ps/plugins/list", {
                    surface: "plugin_directory",
                    parameters: { query: { scope: "USER", ...l } },
                    additionalHeaders: (0, ti.Ac)(),
                    signal: i,
                  })
                : to.CodexRequest.safeGet("/ps/plugins/workspace/created", {
                    surface: "plugin_directory",
                    parameters: { query: l },
                    additionalHeaders: (0, ti.Ac)(),
                    signal: i,
                  })
            },
            o = await s()
          return r && o.pagination.next_page_token && !o.plugins.some(ep.zN)
            ? s(o.pagination.next_page_token).catch(() => o)
            : o
        },
        queryKey: (0, tr.cV)(
          e,
          "personal-category",
          "created",
          "preview",
          t,
          ...(r ? ["enabled"] : []),
          ...(0, tg.vJ)(a),
        ),
        retry: !1,
        staleTime: E.D.ONE_MINUTE,
      }
    })
    function th(e) {
      let t,
        l,
        n,
        i,
        s,
        o,
        u,
        g,
        p,
        h,
        m,
        f,
        y,
        x,
        b,
        w,
        I,
        k,
        v = (0, a.c)(42),
        { excludeTeamPlugins: P, hostId: j, isWorkspaceAccount: A } = e,
        C = void 0 !== P && P,
        S = void 0 === j ? "local" : j
      v[0] !== S ? ((t = (0, ts.I)(S)), (v[0] = S), (v[1] = t)) : (t = v[1])
      let E = t
      v[2] !== S ? ((l = { hostId: S }), (v[2] = S), (v[3] = l)) : (l = v[3])
      let U = !E
      v[4] !== U ? ((n = { enabled: U }), (v[4] = U), (v[5] = n)) : (n = v[5])
      let { data: N, isLoading: T } = (0, c._U)(eF.FM, l, n)
      v[6] !== S ? ((i = { hostId: S }), (v[6] = S), (v[7] = i)) : (i = v[7])
      let M = !E
      v[8] !== M ? ((s = { enabled: M }), (v[8] = M), (v[9] = s)) : (s = v[9])
      let { isLoading: L } = (0, c._U)(eF.lE, i, s)
      v[10] !== S ? ((o = { hostId: S }), (v[10] = S), (v[11] = o)) : (o = v[11])
      let R = !E
      v[12] !== R ? ((u = { enabled: R }), (v[12] = R), (v[13] = u)) : (u = v[13])
      let { data: O, error: D, isLoading: q } = (0, c._U)(eF.d7, o, u),
        F = !E
      v[14] !== F ? ((g = { enabled: F }), (v[14] = F), (v[15] = g)) : (g = v[15])
      let { data: G, error: B, isLoading: z } = (0, c._U)(e$.M, S, g),
        V = N?.roots
      v[16] !== S || v[17] !== V
        ? ((p = { hostId: S, roots: V, productContext: "catalog" }), (v[16] = S), (v[17] = V), (v[18] = p))
        : (p = v[18])
      let { data: K, error: Y, isLoading: H } = (0, eW.Kj)(p)
      v[19] !== S ? ((h = { hostId: S, source: "user" }), (v[19] = S), (v[20] = h)) : (h = v[20])
      let { data: Q, error: W, isLoading: $ } = (0, c._U)(tp, h)
      ;(v[21] !== S ? ((m = { hostId: S, source: "workspace-created" }), (v[21] = S), (v[22] = m)) : (m = v[22]),
        v[23] !== A ? ((f = { enabled: A }), (v[23] = A), (v[24] = f)) : (f = v[24]))
      let { data: X, error: J, isLoading: Z } = (0, c._U)(tp, m, f)
      v[25] !== A ? ((y = { enabled: A }), (v[25] = A), (v[26] = y)) : (y = v[26])
      let {
          data: ee,
          error: et,
          fetchNextPage: el,
          hasNextPage: en,
          isFetchingNextPage: ea,
          isRefetching: er,
          isLoading: ei,
        } = (0, c._U)(tu.U, S, y),
        es = (0, _.l)(),
        eo = !E
      v[27] !== S || v[28] !== eo
        ? ((x = { enabled: eo, hostId: S }), (v[27] = S), (v[28] = eo), (v[29] = x))
        : (x = v[29])
      let eu = x,
        ec = (0, eR.H)(eu)
      v[30] !== ec || v[31] !== S
        ? ((b = { computerUseAvailability: ec, hostId: S }), (v[30] = ec), (v[31] = S), (v[32] = b))
        : (b = v[32])
      let ed = (0, ef.XQ)({
          computer: ec,
          messages: (0, eq.l)(b),
          externalBrowser: (0, eO.J)(eu),
          inAppBrowser: (0, eD.I)(eu),
        }),
        { hiddenPluginIds: eg } = (0, c.Ul)(ep.Lq),
        eh = (0, d.L7)((0, r.yv)(ep.wl)),
        ey =
          (E || null != O ? null : D) ??
          (E ? null : B) ??
          Y ??
          (null == Q ? W : null) ??
          (A && null == X ? J : null) ??
          (A && null == ee ? et : null) ??
          null,
        ex = (!E && (T || L || q || z || ed.isLoading)) || H || $ || (A && (Z || ei))
      if (null != ey || ex || (!E && null == G) || null == K || null == Q || (A && (null == X || null == ee)))
        return { error: ey, isLoading: ex, sections: void 0 }
      v[33] !== E || v[34] !== G?.plugins
        ? ((w = E ? [] : (G?.plugins ?? [])), (v[33] = E), (v[34] = G?.plugins), (v[35] = w))
        : (w = v[35])
      let { createdPlugins: eb, marketplacePlugins: e_ } = (0, tc.fn)({
        homeDirectory: O?.homeDirectory,
        plugins: w,
        visibility: { browserExtensionUnificationEnabled: es, hiddenPluginIds: eg, ...ed.filters },
      })
      v[36] !== eh ? ((I = (e) => !eh || (0, ep.zN)(e)), (v[36] = eh), (v[37] = I)) : (I = v[37])
      let ew = I
      v[38] !== X?.plugins ? ((k = X?.plugins ?? []), (v[38] = X?.plugins), (v[39] = k)) : (k = v[39])
      let eI = (0, tc.RE)({
          createdByCurrentUser: !0,
          hiddenPluginIds: eg,
          installedPlugins: K,
          localPlugins: eb,
          remotePlugins: [...k, ...Q.plugins],
        }).filter(ew),
        ek = (0, tc.RE)({
          hiddenPluginIds: eg,
          installedPlugins: K,
          localPlugins: [],
          remotePlugins: ee?.filter((e) => !C || (e.teams?.length ?? 0) === 0) ?? [],
        }).filter(ew),
        ev = [],
        eP = eh && (null != Q.pagination.next_page_token || X?.pagination.next_page_token != null)
      if (
        ((eI.length > 0 || eP) &&
          ev.push({ id: "plugins-created-by-you", kind: "created", plugins: eI, hasNextPage: eP }),
        A && (ek.length > 0 || en || null != et))
      ) {
        let e
        ;(v[40] !== el
          ? ((e = () => {
              el({ cancelRefetch: !1 })
            }),
            (v[40] = el),
            (v[41] = e))
          : (e = v[41]),
          ev.push({
            id: "plugins-shared-with-you",
            kind: "shared",
            plugins: ek,
            error: et,
            hasNextPage: en,
            isFetchingNextPage: ea,
            isRefetching: er,
            onLoadNextPage: e,
          }))
      }
      for (let e of (0, em.jq)(e_)) {
        let t = (0, em.cu)({ marketplaceFilterValue: e.value, plugins: e_, query: "" }).map(tc.w8).filter(ew)
        t.length > 0 &&
          ev.push({
            id: `plugins-marketplace-${encodeURIComponent(e.value)}`,
            kind: "marketplace",
            plugins: t,
            title: null == e.subLabel ? e.label : `${e.label} \xb7 ${e.subLabel}`,
          })
      }
      return { error: null, isLoading: !1, sections: ev }
    }
    var tm = l("PwKw"),
      tf = l("gYdj")
    let ty = (0, c.N3)(A.u, (e, { get: t, scope: l }) => {
      let n = t(tg.qk, e),
        a = null != t(tf.Tt)
      return {
        enabled: !0,
        getNextPageParam: (e) => e.pagination.next_page_token ?? void 0,
        initialPageParam: null,
        queryFn: async ({ pageParam: t, signal: a }) =>
          (0, ts.I)(e) || (await (0, tg.HF)(l, e, n))
            ? to.CodexRequest.safeGet("/ps/plugins/list", {
                surface: "plugin_directory",
                parameters: { query: { scope: "WORKSPACE", limit: 50, pageToken: t ?? void 0 } },
                additionalHeaders: (0, ti.Ac)(),
                signal: (0, td.w)(a),
              })
            : { plugins: [], pagination: { limit: 50, next_page_token: null } },
        queryKey: (0, tr.cV)(e, "workspace", ...(0, tg.vJ)(n)),
        retry: !1,
        select: (e) => {
          let t = e.pages.flatMap((e) => e.plugins)
          if (a) return t
          let l = new Set(t.flatMap((e) => (null == e.template_plugin_id ? [] : [e.template_plugin_id])))
          return t.filter((e) => !e.is_template || !l.has(e.id))
        },
        staleTime: E.D.ONE_MINUTE,
      }
    })
    function tx(e) {
      var t, l, n, i
      let s,
        o,
        u,
        g,
        p,
        h,
        m,
        f,
        y,
        x,
        b = (0, a.c)(29),
        { enabled: _, hostId: w } = e,
        I = void 0 === _ || _,
        k = void 0 === w ? "local" : w
      b[0] !== k ? ((u = (0, ts.I)(k)), (b[0] = k), (b[1] = u)) : (u = b[1])
      let v = u
      b[2] !== k ? ((g = { hostId: k }), (b[2] = k), (b[3] = g)) : (g = b[3])
      let P = I && !v
      b[4] !== P ? ((p = { enabled: P }), (b[4] = P), (b[5] = p)) : (p = b[5])
      let { data: j, isLoading: A } = (0, c._U)(eF.FM, g, p),
        C = j?.roots
      b[6] !== I || b[7] !== k || b[8] !== C
        ? ((h = { enabled: I, hostId: k, roots: C, productContext: "catalog" }),
          (b[6] = I),
          (b[7] = k),
          (b[8] = C),
          (b[9] = h))
        : (h = b[9])
      let { data: S, error: E, isLoading: U } = (0, eW.Kj)(h)
      b[10] !== I ? ((m = { enabled: I }), (b[10] = I), (b[11] = m)) : (m = b[11])
      let {
          data: N,
          error: T,
          fetchNextPage: M,
          hasNextPage: L,
          isFetchingNextPage: R,
          isFetchNextPageError: O,
          isLoading: D,
        } = (0, c._U)(ty, k, m),
        { hiddenPluginIds: q } = (0, c.Ul)(ep.Lq),
        F = (0, d.L7)((0, r.yv)(ep.wl)),
        G = I && (A || U || D),
        B = I ? (E ?? (null == N ? T : null)) : null
      b[12] !== I || b[13] !== B || b[14] !== q || b[15] !== F || b[16] !== S || b[17] !== G || b[18] !== N
        ? ((f =
            I && !G && null == B && null != N && null != S
              ? ((t = N),
                (l = S),
                (n = q),
                (i = F),
                (s = (0, tc.tY)(l)),
                (o = new Set(n)),
                t.flatMap((e) => {
                  let t = s.get(e.id) ?? null
                  return (i && !(0, ep.zN)(e)) || o.has(e.id) || (null != t && o.has(t.plugin.id))
                    ? []
                    : [(0, tc.uq)(e, t)]
                }))
              : void 0),
          (b[12] = I),
          (b[13] = B),
          (b[14] = q),
          (b[15] = F),
          (b[16] = S),
          (b[17] = G),
          (b[18] = N),
          (b[19] = f))
        : (f = b[19])
      let z = B ?? (I && F && O ? T : null),
        V = I && L && !O
      return (
        b[20] !== M
          ? ((y = () => {
              M()
            }),
            (b[20] = M),
            (b[21] = y))
          : (y = b[21]),
        b[22] !== R || b[23] !== G || b[24] !== f || b[25] !== z || b[26] !== V || b[27] !== y
          ? ((x = { plugins: f, error: z, isLoading: G, hasNextPage: V, isFetchingNextPage: R, onLoadNextPage: y }),
            (b[22] = R),
            (b[23] = G),
            (b[24] = f),
            (b[25] = z),
            (b[26] = V),
            (b[27] = y),
            (b[28] = x))
          : (x = b[28]),
        x
      )
    }
    function tb(e) {
      let t,
        l,
        i,
        s,
        o,
        u,
        c = (0, a.c)(37),
        { hostId: g, workspaceTitle: p, personalTitle: h, hasTeams: f } = e,
        y = (0, m.zy)(),
        x = (0, d.L7)((0, r.yv)(ep.wl)),
        b = null != p
      c[0] !== g ? ((t = { hostId: g }), (c[0] = g), (c[1] = t)) : (t = c[1])
      let { categories: _, error: w, isLoading: I } = (0, tm.DA)(t)
      c[2] !== g || c[3] !== b ? ((l = { hostId: g, enabled: b }), (c[2] = g), (c[3] = b), (c[4] = l)) : (l = c[4])
      let k = tx(l)
      c[5] !== f || c[6] !== g || c[7] !== b
        ? ((i = { hostId: g, isWorkspaceAccount: b, excludeTeamPlugins: f }),
          (c[5] = f),
          (c[6] = g),
          (c[7] = b),
          (c[8] = i))
        : (i = c[8])
      let v = th(i)
      if (I) return eK.D
      if (
        c[9] !== _ ||
        c[10] !== f ||
        c[11] !== x ||
        c[12] !== g ||
        c[13] !== y ||
        c[14] !== v ||
        c[15] !== h ||
        c[16] !== w ||
        c[17] !== k ||
        c[18] !== p
      ) {
        let e, t, l
        c[21] !== _ ? ((e = _ ?? []), (c[21] = _), (c[22] = e)) : (e = c[22])
        let a = (function ({
          categories: e,
          workspace: { plugins: t = [], isLoading: l, ...n },
          personal: { sections: a = [], isLoading: r },
          workspaceTitle: i,
          personalTitle: s,
          hasTeams: o,
          location: { pathname: u, search: c, hash: d },
        }) {
          function g(e, t) {
            let l = new URLSearchParams(c)
            return (l.set(eU.$v, e), null != t && l.set("category", t), { pathname: u, hash: d, search: l.toString() })
          }
          let {
            popular: p = [],
            remaining: h = [],
            other: m = [],
          } = e0()(e, ({ id: e }) =>
            (0, e4.E)(e, "featured", "plugins-featured")
              ? "popular"
              : (0, e4.E)(e, "other", "plugins-other")
                ? "other"
                : "remaining",
          )
          function f({ id: e, plugins: t, title: l, urlSlug: n }) {
            let a = null
            if (null != n) {
              let e = new URLSearchParams(c)
              ;(e.set("category", n), (a = { pathname: u, hash: d, search: e.toString() }))
            }
            return { id: e, plugins: t, title: l ?? n, titleUrl: a, trackPlacement: !0 }
          }
          let y =
              null != i && (l || t.length > 0 || n.hasNextPage)
                ? {
                    id: "plugins-workspace",
                    isLoading: l,
                    pagination: null == n.error ? n : void 0,
                    title: i,
                    plugins: t,
                    attribution: "workspace",
                    titleUrl: g("workspace"),
                  }
                : null,
            x = []
          if (null != s) {
            o && x.push("teams")
            let e = e2()(
                a.flatMap((e) => ("marketplace" === e.kind ? [] : e.plugins)),
                (e) => e.remotePluginId ?? e.id,
              ),
              t = a.find((e) => "shared" === e.kind)
            for (let l of ((r || e.length > 0 || a.some((e) => "marketplace" !== e.kind && e.hasNextPage)) &&
              x.push({
                id: "plugins-personal",
                isLoading: r,
                pagination: t?.error == null ? t : void 0,
                title: s,
                plugins: e,
                titleUrl: g("personal"),
              }),
            a))
              "marketplace" === l.kind &&
                x.push({
                  id: l.id,
                  title: l.title,
                  plugins: l.plugins,
                  titleUrl: null,
                  seeMoreUrl: g("personal", l.id),
                })
          }
          return [...p.map(f), ...(null == y ? [] : [y]), ...h.map(f), ...m.map(f), ...x]
        })({ categories: e, workspace: k, personal: v, workspaceTitle: p, personalTitle: h, hasTeams: f, location: y })
        c[23] !== f || c[24] !== x || c[25] !== v || c[26] !== w || c[27] !== k
          ? ((t = w ?? k.error ?? v.error ?? (x && !f ? v.sections?.find(t_)?.error : null)),
            (c[23] = f),
            (c[24] = x),
            (c[25] = v),
            (c[26] = w),
            (c[27] = k),
            (c[28] = t))
          : (t = c[28])
        let r = t
        ;(c[29] !== r
          ? ((s = null != r ? (0, n.jsx)(eH.Q, { error: r }) : null), (c[29] = r), (c[30] = s))
          : (s = c[30]),
          c[31] !== x || c[32] !== g
            ? ((l = (e) => {
                if ("teams" === e)
                  return (0, n.jsx)(eN.W, { hostId: g, hideAdminDisabled: x, showEmptyState: !x }, "teams")
                let t = e.isLoading ? eK.D : null
                return (
                  !e.isLoading &&
                    0 === e.plugins.length &&
                    e.pagination?.hasNextPage &&
                    (t = (0, n.jsx)(eY.v, { ...e.pagination })),
                  null != t
                    ? (0, n.jsx)(e3.Z, { id: e.id, title: e.title, children: t }, e.id)
                    : (0, n.jsx)(ta, { hostId: g, ...e }, e.id)
                )
              }),
              (c[31] = x),
              (c[32] = g),
              (c[33] = l))
            : (l = c[33]),
          (o = a.map(l)),
          (c[9] = _),
          (c[10] = f),
          (c[11] = x),
          (c[12] = g),
          (c[13] = y),
          (c[14] = v),
          (c[15] = h),
          (c[16] = w),
          (c[17] = k),
          (c[18] = p),
          (c[19] = s),
          (c[20] = o))
      } else ((s = c[19]), (o = c[20]))
      return (
        c[34] !== s || c[35] !== o
          ? ((u = (0, n.jsxs)(n.Fragment, { children: [s, o] })), (c[34] = s), (c[35] = o), (c[36] = u))
          : (u = c[36]),
        u
      )
    }
    function t_(e) {
      return "shared" === e.kind
    }
    function tw(e) {
      let t,
        l,
        r,
        i = (0, a.c)(17),
        { excludeTeamPlugins: s, hostId: o, isWorkspaceAccount: u } = e,
        c = void 0 !== s && s,
        d = (0, p.A)(),
        g = (0, m.zy)()
      i[0] !== c || i[1] !== o || i[2] !== u
        ? ((t = { excludeTeamPlugins: c, hostId: o, isWorkspaceAccount: u }),
          (i[0] = c),
          (i[1] = o),
          (i[2] = u),
          (i[3] = t))
        : (t = i[3])
      let { error: h, isLoading: f, sections: y } = th(t)
      if (f) return eK.D
      if (null != h) {
        let e
        return (i[4] !== h ? ((e = (0, n.jsx)(eH.Q, { error: h })), (i[4] = h), (i[5] = e)) : (e = i[5]), e)
      }
      if (null == y) return null
      if (0 === y.length) return eV.C
      if (i[6] !== o || i[7] !== d || i[8] !== g || i[9] !== y) {
        let e
        ;(i[11] !== o || i[12] !== d || i[13] !== g
          ? ((e = (e) => {
              let t,
                l = new URLSearchParams(g.search)
              l.set("category", e.id)
              let a = `?${l.toString()}`,
                r = { pathname: g.pathname, hash: g.hash, search: a }
              return (
                (t =
                  "created" === e.kind
                    ? d.formatMessage({ id: "skills.appsPage.section.createdByYou", defaultMessage: "Created by you" })
                    : "shared" === e.kind
                      ? d.formatMessage({
                          id: "skills.appsPage.section.sharedWithYou",
                          defaultMessage: "Shared with you",
                        })
                      : e.title),
                (0, n.jsxs)(
                  e3.Z,
                  {
                    id: e.id,
                    title: t,
                    children: [
                      (0, n.jsx)(eB.G, {
                        children: e.plugins.slice(0, 6).map((e) => (0, n.jsx)(ez.m, { hostId: o, plugin: e }, e.id)),
                      }),
                      "shared" === e.kind && e.plugins.length < 9 && null != e.error
                        ? (0, n.jsx)(eH.Q, { error: e.error })
                        : null,
                      "shared" === e.kind && e.plugins.length < 9 && null == e.error
                        ? (0, n.jsx)(eY.v, {
                            hasNextPage: e.hasNextPage,
                            isFetchingNextPage: e.isFetchingNextPage,
                            isRefetching: e.isRefetching,
                            onLoadNextPage: e.onLoadNextPage,
                          })
                        : null,
                      e.plugins.length > 6 || ("marketplace" !== e.kind && e.hasNextPage)
                        ? (0, n.jsx)(te, {
                            to: r,
                            state: { ...g.state, initialHostId: o, initialTab: "plugins" },
                            plugins: e.plugins.slice(6),
                          })
                        : null,
                    ],
                  },
                  e.id,
                )
              )
            }),
            (i[11] = o),
            (i[12] = d),
            (i[13] = g),
            (i[14] = e))
          : (e = i[14]),
          (l = y.map(e)),
          (i[6] = o),
          (i[7] = d),
          (i[8] = g),
          (i[9] = y),
          (i[10] = l))
      } else l = i[10]
      return (i[15] !== l ? ((r = (0, n.jsx)(n.Fragment, { children: l })), (i[15] = l), (i[16] = r)) : (r = i[16]), r)
    }
    function tI(e) {
      let t,
        l,
        r,
        i = (0, a.c)(13),
        { hostId: s } = e,
        { pathname: o, search: u, hash: c } = (0, m.zy)()
      i[0] !== s ? ((t = { hostId: s }), (i[0] = s), (i[1] = t)) : (t = i[1])
      let { categories: d, error: g, isLoading: p } = (0, tm.DA)(t)
      if (p) {
        let e
        return (
          i[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(e3.Z, {
                id: "plugins-featured",
                title: (0, n.jsx)("div", {
                  "aria-hidden": !0,
                  className: "h-3 w-20 rounded bg-text/10 motion-safe:animate-pulse",
                }),
                children: eK.D,
              })),
              (i[2] = e))
            : (e = i[2]),
          e
        )
      }
      if (null != g) {
        let e
        return (i[3] !== g ? ((e = (0, n.jsx)(eH.Q, { error: g })), (i[3] = g), (i[4] = e)) : (e = i[4]), e)
      }
      return (
        i[5] !== c || i[6] !== d || i[7] !== s || i[8] !== o || i[9] !== u
          ? ((l = d?.map((e) => {
              let { id: t, plugins: l, title: a, urlSlug: r } = e,
                i = null
              if (null != r) {
                let e = new URLSearchParams(u)
                ;(e.set("category", r), (i = { pathname: o, hash: c, search: e.toString() }))
              }
              return (0, n.jsx)(ta, { hostId: s, id: t, plugins: l, title: a ?? r, titleUrl: i, trackPlacement: !0 }, t)
            })),
            (i[5] = c),
            (i[6] = d),
            (i[7] = s),
            (i[8] = o),
            (i[9] = u),
            (i[10] = l))
          : (l = i[10]),
        i[11] !== l ? ((r = (0, n.jsx)(n.Fragment, { children: l })), (i[11] = l), (i[12] = r)) : (r = i[12]),
        r
      )
    }
    function tk(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u = (0, a.c)(21),
        { hostId: c } = e
      u[0] !== c ? ((t = { hostId: c }), (u[0] = c), (u[1] = t)) : (t = u[1])
      let { plugins: d, error: g, isLoading: p, hasNextPage: h, isFetchingNextPage: m, onLoadNextPage: f } = tx(t)
      if (p) return eK.D
      if (null != g && (null == d || 0 === d.length)) {
        let e
        return (u[2] !== g ? ((e = (0, n.jsx)(eH.Q, { error: g })), (u[2] = g), (u[3] = e)) : (e = u[3]), e)
      }
      if (null == d) return null
      if (0 === d.length && !h) return eV.C
      if (u[4] !== c || u[5] !== d) {
        let e
        ;(u[7] !== c
          ? ((e = (e) => (0, n.jsx)(ez.m, { hostId: c, plugin: e, attribution: "workspace" }, e.id)),
            (u[7] = c),
            (u[8] = e))
          : (e = u[8]),
          (l = d.map(e)),
          (u[4] = c),
          (u[5] = d),
          (u[6] = l))
      } else l = u[6]
      return (
        u[9] !== l ? ((r = (0, n.jsx)(eB.G, { children: l })), (u[9] = l), (u[10] = r)) : (r = u[10]),
        u[11] !== g ? ((i = null != g ? (0, n.jsx)(eH.Q, { error: g }) : null), (u[11] = g), (u[12] = i)) : (i = u[12]),
        u[13] !== h || u[14] !== m || u[15] !== f
          ? ((s = (0, n.jsx)(eY.v, { hasNextPage: h, isFetchingNextPage: m, onLoadNextPage: f })),
            (u[13] = h),
            (u[14] = m),
            (u[15] = f),
            (u[16] = s))
          : (s = u[16]),
        u[17] !== r || u[18] !== i || u[19] !== s
          ? ((o = (0, n.jsxs)(n.Fragment, { children: [r, i, s] })), (u[17] = r), (u[18] = i), (u[19] = s), (u[20] = o))
          : (o = u[20]),
        o
      )
    }
    function tv(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u,
        d,
        g,
        p,
        h,
        m,
        f,
        y,
        x,
        b,
        w,
        I = (0, a.c)(48),
        {
          categoryId: k,
          excludeTeamPlugins: v,
          hostId: P,
          isWorkspaceAccount: j,
          searchQuery: A,
          hideAdminDisabled: S,
        } = e,
        E = void 0 !== v && v,
        U = void 0 !== S && S,
        N = "plugins-created-by-you" === k,
        T = "plugins-shared-with-you" === k,
        M = !T,
        L = N || (T && j),
        R = M || L
      ;((0, c.Ul)(et.vh),
        I[0] !== P ? ((t = { hostId: P }), (I[0] = P), (I[1] = t)) : (t = I[1]),
        I[2] !== R ? ((l = { enabled: R }), (I[2] = R), (I[3] = l)) : (l = I[3]))
      let { data: O, error: D, isLoading: q } = (0, c._U)(eF.FM, t, l)
      ;(I[4] !== P ? ((r = { hostId: P }), (I[4] = P), (I[5] = r)) : (r = I[5]),
        I[6] !== M ? ((i = { enabled: M }), (I[6] = M), (I[7] = i)) : (i = I[7]))
      let { isLoading: F } = (0, c._U)(eF.lE, r, i)
      ;(I[8] !== P ? ((s = { hostId: P }), (I[8] = P), (I[9] = s)) : (s = I[9]),
        I[10] !== M ? ((o = { enabled: M }), (I[10] = M), (I[11] = o)) : (o = I[11]))
      let { data: G, error: B, isLoading: z } = (0, c._U)(eF.d7, s, o)
      I[12] !== M ? ((u = { enabled: M }), (I[12] = M), (I[13] = u)) : (u = I[13])
      let { data: V, error: K, isLoading: Y } = (0, c._U)(e$.M, P, u),
        H = O?.roots
      ;(I[14] !== P || null !== I[15] || I[16] !== H
        ? ((d = { accountId: null, hostId: P, roots: H, productContext: "catalog" }),
          (I[14] = P),
          (I[15] = null),
          (I[16] = H),
          (I[17] = d))
        : (d = I[17]),
        I[18] !== L ? ((g = { enabled: L }), (I[18] = L), (I[19] = g)) : (g = I[19]))
      let { data: Q, error: W, isLoading: $ } = (0, c._U)(eW.qF, d, g)
      ;(I[20] !== P || I[21] !== j
        ? ((p = { hostId: P, isWorkspaceAccount: j }), (I[20] = P), (I[21] = j), (I[22] = p))
        : (p = I[22]),
        I[23] !== N ? ((h = { enabled: N }), (I[23] = N), (I[24] = h)) : (h = I[24]))
      let {
          data: X,
          error: J,
          fetchNextPage: Z,
          hasNextPage: ee,
          isFetchNextPageError: el,
          isFetchingNextPage: en,
          isRefetching: ea,
          isLoading: er,
        } = (0, c._U)(tu.i, p, h),
        ei = T && j
      I[25] !== ei ? ((m = { enabled: ei }), (I[25] = ei), (I[26] = m)) : (m = I[26])
      let {
          data: es,
          error: eo,
          fetchNextPage: eu,
          hasNextPage: ec,
          isFetchNextPageError: ed,
          isFetchingNextPage: eg,
          isRefetching: eh,
          isLoading: ey,
        } = (0, c._U)(tu.U, P, m),
        ex = (0, _.l)()
      I[27] !== P || I[28] !== M
        ? ((f = { enabled: M, hostId: P }), (I[27] = P), (I[28] = M), (I[29] = f))
        : (f = I[29])
      let eb = f,
        e_ = (0, eR.H)(eb)
      I[30] !== e_ || I[31] !== P
        ? ((y = { computerUseAvailability: e_, hostId: P }), (I[30] = e_), (I[31] = P), (I[32] = y))
        : (y = I[32])
      let ew = (0, ef.XQ)({
          computer: e_,
          messages: (0, eq.l)(y),
          externalBrowser: (0, eO.J)(eb),
          inAppBrowser: (0, eD.I)(eb),
        }),
        { value: eI } = (0, C.Fj)("1349514884"),
        { hiddenPluginIds: ek } = (0, ep.I4)(eI),
        ev =
          T || null == V
            ? void 0
            : (0, tc.fn)({
                homeDirectory: G?.homeDirectory,
                plugins: V?.plugins ?? [],
                visibility: { browserExtensionUnificationEnabled: ex, hiddenPluginIds: ek, ...ew.filters },
              }),
        eP =
          N || T || null == ev
            ? void 0
            : (0, em.jq)(ev.marketplacePlugins).find((e) => {
                let { value: t } = e
                return k === `plugins-marketplace-${encodeURIComponent(t)}`
              })
      if (N)
        null != X &&
          null != Q &&
          null != ev &&
          (x = (0, tc.RE)({
            createdByCurrentUser: !0,
            hiddenPluginIds: ek,
            installedPlugins: Q,
            localPlugins: ev.createdPlugins,
            remotePlugins: X,
          }))
      else if (T)
        if (j) {
          if (null != es && null != Q) {
            let e
            ;(I[34] !== E ? ((e = (e) => !E || (e.teams?.length ?? 0) === 0), (I[34] = E), (I[35] = e)) : (e = I[35]),
              (x = (0, tc.RE)({
                hiddenPluginIds: ek,
                installedPlugins: Q,
                localPlugins: [],
                remotePlugins: es.filter(e),
              })))
          }
        } else {
          let e
          ;(I[33] === Symbol.for("react.memo_cache_sentinel") ? ((e = []), (I[33] = e)) : (e = I[33]), (x = e))
        }
      else
        null != ev &&
          (x =
            null == eP
              ? []
              : (0, em.cu)({ marketplaceFilterValue: eP.value, plugins: ev.marketplacePlugins, query: "" }).map(tc.w8))
      let ej = (void 0 === A ? "" : A).trim().toLocaleLowerCase()
      ;(U || ej) &&
        (x = x?.filter(
          (e) =>
            (!U || "DISABLED_BY_ADMIN" !== e.status) &&
            (0 === ej.length ||
              [e.displayName, e.description, ...e.keywords].some((e) => e?.toLocaleLowerCase().includes(ej))),
        ))
      let eA = N ? J : eo,
        eC =
          (L ? eA : null) ?? (R ? D : null) ?? (M && null == G ? B : null) ?? (M ? K : null) ?? (L ? W : null) ?? null,
        eS = (L && (N ? er : ey)) || (R && q) || (L && $) || (M && (F || z || Y || ew.isLoading)),
        eE = L && (N ? ee && !el : ec && !ed),
        eU = L && (N ? en : eg),
        eN = N ? Z : eu,
        eT = L && (N ? ea : eh)
      return (
        I[36] !== eN || I[37] !== L
          ? ((b = L
              ? () => {
                  eN({ cancelRefetch: !1 })
                }
              : void 0),
            (I[36] = eN),
            (I[37] = L),
            (I[38] = b))
          : (b = I[38]),
        I[39] !== eC ||
        I[40] !== eE ||
        I[41] !== P ||
        I[42] !== eU ||
        I[43] !== eS ||
        I[44] !== x ||
        I[45] !== eT ||
        I[46] !== b
          ? ((w = (0, n.jsx)(eQ, {
              error: eC,
              hasNextPage: eE,
              hostId: P,
              isFetchingNextPage: eU,
              isRefetching: eT,
              isLoading: eS,
              onLoadNextPage: b,
              plugins: x,
            })),
            (I[39] = eC),
            (I[40] = eE),
            (I[41] = P),
            (I[42] = eU),
            (I[43] = eS),
            (I[44] = x),
            (I[45] = eT),
            (I[46] = b),
            (I[47] = w))
          : (w = I[47]),
        w
      )
    }
    var tP = l("lT8x")
    function tj() {
      let e,
        t,
        l = (0, a.c)(4),
        n = (0, c.gh)(A.u),
        { pathname: r, search: i } = (0, m.zy)(),
        s = (0, c.uO)(tP.G, `${r}${i}`)
      return (
        l[0] !== s || l[1] !== n
          ? ((e = () => s.observe(n)), (t = [s, n]), (l[0] = s), (l[1] = n), (l[2] = e), (l[3] = t))
          : ((e = l[2]), (t = l[3])),
        (0, g.useEffect)(e, t),
        null
      )
    }
    var tA = l("xhdJ"),
      tC = l("okCa")
    function tS(e) {
      let t,
        l,
        r = (0, a.c)(7),
        { search: i } = e,
        [s, o] = (0, g.useOptimistic)(i.searchQuery),
        u = s.trim().length > 0 ? i.statusIndicator : void 0
      return (
        r[0] !== i
          ? ((t = (e) => {
              ;(0, g.startTransition)(() => (o(e), i.onSearchQueryChange(e)))
            }),
            (r[0] = i),
            (r[1] = t))
          : (t = r[1]),
        r[2] !== i || r[3] !== s || r[4] !== u || r[5] !== t
          ? ((l = (0, n.jsx)(tC.s, {
              ...i,
              className: "min-w-0 flex-1",
              searchQuery: s,
              statusIndicator: u,
              onSearchQueryChange: t,
            })),
            (r[2] = i),
            (r[3] = s),
            (r[4] = u),
            (r[5] = t),
            (r[6] = l))
          : (l = r[6]),
        l
      )
    }
    var tE = l("kjQz"),
      tU = l("dJBt")
    let tN = {
        [b.CodexPluginDirectoryEntrypoint.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_DIRECT]: "direct",
        [b.CodexPluginDirectoryEntrypoint.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_SETTINGS]: "settings",
        [b.CodexPluginDirectoryEntrypoint.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_SIDEBAR]: "sidebar",
        [b.CodexPluginDirectoryEntrypoint.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_OTHER]: "other",
        [b.CodexPluginDirectoryEntrypoint.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_UNSPECIFIED]: "other",
        [b.CodexPluginDirectoryEntrypoint.UNRECOGNIZED]: "other",
      },
      tT = {
        [b.CodexPluginPageName.CODEX_PLUGIN_PAGE_NAME_CATEGORY]: "category",
        [b.CodexPluginPageName.CODEX_PLUGIN_PAGE_NAME_DIRECTORY]: "directory",
        [b.CodexPluginPageName.CODEX_PLUGIN_PAGE_NAME_PERSONAL]: "personal",
        [b.CodexPluginPageName.CODEX_PLUGIN_PAGE_NAME_SEARCH]: "search",
        [b.CodexPluginPageName.CODEX_PLUGIN_PAGE_NAME_WORKSPACE]: "workspace",
      }
    function tM(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u = (0, a.c)(13),
        {
          directoryEntrypoint: c,
          errorMessage: d,
          isPageLoading: p,
          isPluginDataLoading: h,
          pageName: m,
          routeKey: f,
        } = e,
        y = (0, g.useRef)(!1),
        x = (0, g.useRef)(null)
      u[0] !== c || u[1] !== m || u[2] !== f
        ? ((t = () => ({
            attributes: { telemetryOwner: "desktop_client", definitionVersion: 1, entrypoint: tN[c], pageKind: tT[m] },
            routeKey: f,
            startedAtMs: performance.timeOrigin + performance.now(),
          })),
          (u[0] = c),
          (u[1] = m),
          (u[2] = f),
          (u[3] = t))
        : (t = u[3])
      let [b] = (0, g.useState)(t)
      return (u[4] !== b
        ? ((l = () => {
            y.current = !0
            let e =
              x.current ??
              tE.y.start("plugins_page_load", b.attributes, {
                timeoutMs: 3e4,
                buildReport: tL,
                key: b.routeKey,
                startedAtMs: b.startedAtMs,
                traceAttributes: {
                  "plugins.entrypoint": b.attributes.entrypoint,
                  "plugins.page_kind": b.attributes.pageKind,
                },
              })
            return (
              (x.current = e),
              e.mark("page_committed"),
              () => {
                ;((y.current = !1),
                  queueMicrotask(() => {
                    !y.current && e.isRecording() && e.abort("navigation_away")
                  }))
              }
            )
          }),
          (r = [b]),
          (u[4] = b),
          (u[5] = l),
          (u[6] = r))
        : ((l = u[5]), (r = u[6])),
      (0, g.useEffect)(l, r),
      u[7] !== d || u[8] !== h
        ? ((i = () => {
            h || null != d || x.current?.mark("plugin_data_ready")
          }),
          (s = [d, h]),
          (u[7] = d),
          (u[8] = h),
          (u[9] = i),
          (u[10] = s))
        : ((i = u[9]), (s = u[10])),
      (0, g.useEffect)(i, s),
      p)
        ? null
        : (u[11] !== d
            ? ((o = (0, n.jsx)(tU.X, {
                onPaint: () => {
                  let e = x.current
                  null != e &&
                    e.isRecording() &&
                    (null == d ? (e.mark("content_visible"), e.end()) : e.fail("plugin_list_failed"))
                },
              })),
              (u[11] = d),
              (u[12] = o))
            : (o = u[12]),
          o)
    }
    function tL(e) {
      let { entrypoint: t, pageKind: l } = e
      return { structured: { pluginPageEntrypoint: t, pluginPageKind: l } }
    }
    function tR(e) {
      let t,
        l,
        r = (0, a.c)(7),
        { hostId: i } = e,
        { entrypoint: s, routeKey: o } = (0, eg.JW)()
      r[0] !== i ? ((t = { hostId: i }), (r[0] = i), (r[1] = t)) : (t = r[1])
      let { categories: u, error: c, isLoading: d } = (0, tm.DA)(t),
        g = d || (null == u && null == c),
        p = c?.message ?? null
      return (
        r[2] !== s || r[3] !== g || r[4] !== o || r[5] !== p
          ? ((l = (0, n.jsx)(tM, {
              directoryEntrypoint: s,
              errorMessage: p,
              isPageLoading: g,
              isPluginDataLoading: g,
              pageName: b.CodexPluginPageName.CODEX_PLUGIN_PAGE_NAME_DIRECTORY,
              routeKey: o,
            })),
            (r[2] = s),
            (r[3] = g),
            (r[4] = o),
            (r[5] = p),
            (r[6] = l))
          : (l = r[6]),
        l
      )
    }
    var tO = l("h6fL"),
      tD = l("FrrB"),
      tq = l("zLIa"),
      tF = l("SGsN"),
      tG = l("qE8B"),
      tB = l("VDGE")
    function tz(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u,
        d,
        m,
        f,
        y,
        x,
        b,
        _,
        w,
        I,
        k,
        v,
        P,
        j,
        C,
        S = (0, a.c)(58),
        { initialSuggestion: E, onClose: U } = e,
        N = (0, c.gh)(A.u),
        T = (0, p.A)(),
        [M, L] = (0, g.useState)(!1),
        [R, O] = (0, g.useState)(!1)
      S[0] !== E ? ((t = () => E.trim().slice(0, 2e3)), (S[0] = E), (S[1] = t)) : (t = S[1])
      let [D, q] = (0, g.useState)(t),
        [F, z] = (0, g.useState)(null)
      S[2] !== D ? ((l = D.trim()), (S[2] = D), (S[3] = l)) : (l = S[3])
      let V = l
      S[4] !== T || S[5] !== R || S[6] !== U || S[7] !== N || S[8] !== D || S[9] !== V.length
        ? ((r = async (e) => {
            ;(e.preventDefault(),
              0 === V.length ||
                R ||
                (O(!0),
                z(null),
                await (async () => {
                  try {
                    ;(await to.CodexRequest.safePost("/plugins/user-suggestions", {
                      requestBody: { suggestion: D.trim() },
                    }),
                      U(),
                      N.get(tF.Id).success(
                        T.formatMessage({
                          id: "skills.appsPage.pluginRequest.success",
                          defaultMessage: "Suggestion sent to OpenAI",
                        }),
                      ))
                  } catch (e) {
                    z(e instanceof tB.fk && 429 === e.status ? "rate-limited" : "failed")
                  }
                })().finally(() => {
                  O(!1)
                })))
          }),
          (S[4] = T),
          (S[5] = R),
          (S[6] = U),
          (S[7] = N),
          (S[8] = D),
          (S[9] = V.length),
          (S[10] = r))
        : (r = S[10])
      let K = r
      S[11] !== R || S[12] !== U
        ? ((i = (e) => {
            e || R || U()
          }),
          (S[11] = R),
          (S[12] = U),
          (S[13] = i))
        : (i = S[13])
      let Y = !R
      ;(S[14] !== K ? ((s = (e) => void K(e)), (S[14] = K), (S[15] = s)) : (s = S[15]),
        S[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(G.L3, {
              className: "contents",
              children: (0, n.jsx)(h.A, {
                id: "skills.appsPage.pluginRequest.title",
                defaultMessage: "Suggest a plugin to OpenAI",
              }),
            })),
            (S[16] = o))
          : (o = S[16]),
        S[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, n.jsx)(B.OO, {
              children: (0, n.jsx)(B.c7, {
                title: o,
                subtitle: (0, n.jsx)(G.rr, {
                  className: "contents",
                  children: (0, n.jsx)(h.A, {
                    id: "skills.appsPage.pluginRequest.description",
                    defaultMessage: "Tell us which plugin you\u2019d like and what you\u2019d use it for",
                  }),
                }),
              }),
            })),
            (S[17] = u))
          : (u = S[17]))
      let H = null == F ? void 0 : "plugin-request-error",
        Q = null != F
      ;(S[18] !== T
        ? ((d = T.formatMessage({
            id: "skills.appsPage.pluginRequest.fieldAriaLabel",
            defaultMessage: "Plugin suggestion",
          })),
          (S[18] = T),
          (S[19] = d))
        : (d = S[19]),
        S[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (e) => {
              ;(q(e.target.value), z(null))
            }),
            (S[20] = m))
          : (m = S[20]),
        S[21] !== M
          ? ((f = (e) => {
              if (!M) {
                let t = e.currentTarget.value.length
                ;(e.currentTarget.setSelectionRange(t, t), L(!0))
              }
            }),
            (S[21] = M),
            (S[22] = f))
          : (f = S[22]),
        S[23] !== T
          ? ((y = T.formatMessage({
              id: "skills.appsPage.pluginRequest.placeholder",
              defaultMessage: "Describe your plugin",
            })),
            (S[23] = T),
            (S[24] = y))
          : (y = S[24]),
        S[25] !== R || S[26] !== D || S[27] !== Q || S[28] !== d || S[29] !== f || S[30] !== y || S[31] !== H
          ? ((x = (0, n.jsx)(tq.TM, {
              id: "plugin-request-suggestion",
              rows: 4,
              "aria-describedby": H,
              "aria-invalid": Q,
              "aria-label": d,
              autoFocus: !0,
              disabled: R,
              maxLength: 2e3,
              onChange: m,
              onFocus: f,
              onKeyDown: tV,
              placeholder: y,
              value: D,
            })),
            (S[25] = R),
            (S[26] = D),
            (S[27] = Q),
            (S[28] = d),
            (S[29] = f),
            (S[30] = y),
            (S[31] = H),
            (S[32] = x))
          : (x = S[32]),
        S[33] !== F
          ? ((b =
              null != F
                ? (0, n.jsx)("div", {
                    id: "plugin-request-error",
                    className: "text-sm text-danger",
                    role: "alert",
                    children:
                      "rate-limited" === F
                        ? (0, n.jsx)(h.A, {
                            id: "skills.appsPage.pluginRequest.rateLimited",
                            defaultMessage: "You\u2019ve submitted several requests. Try again in a minute",
                          })
                        : (0, n.jsx)(h.A, {
                            id: "skills.appsPage.pluginRequest.failed",
                            defaultMessage: "Couldn\u2019t submit your request. Try again",
                          }),
                  })
                : null),
            (S[33] = F),
            (S[34] = b))
          : (b = S[34]),
        S[35] !== x || S[36] !== b
          ? ((_ = (0, n.jsxs)(B.OO, { className: "gap-2", children: [x, b] })), (S[35] = x), (S[36] = b), (S[37] = _))
          : (_ = S[37]),
        S[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, n.jsx)(h.A, { id: "skills.appsPage.pluginRequest.cancel", defaultMessage: "Cancel" })),
            (S[38] = w))
          : (w = S[38]),
        S[39] !== R || S[40] !== U
          ? ((I = (0, n.jsx)(el.$, { color: "outline", disabled: R, onClick: U, children: w })),
            (S[39] = R),
            (S[40] = U),
            (S[41] = I))
          : (I = S[41]))
      let W = 0 === V.length
      return (
        S[42] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, n.jsx)(h.A, { id: "skills.appsPage.pluginRequest.submit", defaultMessage: "Send suggestion" })),
            (S[42] = k))
          : (k = S[42]),
        S[43] !== R || S[44] !== W
          ? ((v = (0, n.jsx)(el.$, { disabled: W, loading: R, type: "submit", children: k })),
            (S[43] = R),
            (S[44] = W),
            (S[45] = v))
          : (v = S[45]),
        S[46] !== I || S[47] !== v
          ? ((P = (0, n.jsx)(B.OO, { children: (0, n.jsxs)(B.Es, { children: [I, v] }) })),
            (S[46] = I),
            (S[47] = v),
            (S[48] = P))
          : (P = S[48]),
        S[49] !== _ || S[50] !== P || S[51] !== s
          ? ((j = (0, n.jsxs)(B.R4, { as: "form", onSubmit: s, children: [u, _, P] })),
            (S[49] = _),
            (S[50] = P),
            (S[51] = s),
            (S[52] = j))
          : (j = S[52]),
        S[53] !== R || S[54] !== j || S[55] !== i || S[56] !== Y
          ? ((C = (0, n.jsx)(G.lG, {
              open: !0,
              onOpenChange: i,
              shouldIgnoreClickOutside: R,
              showDialogClose: Y,
              size: "compact",
              children: j,
            })),
            (S[53] = R),
            (S[54] = j),
            (S[55] = i),
            (S[56] = Y),
            (S[57] = C))
          : (C = S[57]),
        C
      )
    }
    function tV(e) {
      ;(0, tG.I)(e) && !e.nativeEvent.isComposing && (e.preventDefault(), e.currentTarget.form?.requestSubmit())
    }
    var tK = l("H5Qk")
    let tY = (0, tK.YK)({
      open: { id: "skills.appsPage.pluginRequest.open", defaultMessage: "Suggest a plugin to OpenAI" },
    })
    var tH = l("v5LP")
    function tQ(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u,
        d,
        p,
        m = (0, a.c)(44),
        { hideAdminDisabled: f, hostId: y, requestQuery: x, searchQuery: b } = e,
        _ = void 0 !== f && f,
        w = (0, c.gh)(A.u),
        { authMethod: I } = (0, tO.As)(),
        k = (0, C.Zj)("603443661") && "chatgpt" === I,
        [v, P] = (0, g.useState)(!1)
      m[0] !== y || m[1] !== x || m[2] !== b
        ? ((t = { hostId: y, requestQuery: x, searchTerm: b }), (m[0] = y), (m[1] = x), (m[2] = b), (m[3] = t))
        : (t = m[3])
      let {
        data: j,
        error: S,
        fetchNextPage: E,
        hasNextPage: U,
        isFetchNextPageError: N,
        isFetchingNextPage: T,
        isLoading: M,
      } = (0, tH.W)(t)
      m[4] !== j || m[5] !== _ ? ((l = _ ? j?.filter(tW) : j), (m[4] = j), (m[5] = _), (m[6] = l)) : (l = m[6])
      let L = l,
        R = null != L && L.length > 0,
        O = !M && null == S && null != L
      if (
        (m[7] !== b ? ((r = b.trim().toLowerCase()), (m[7] = b), (m[8] = r)) : (r = m[8]),
        m[9] !== w || m[10] !== R || m[11] !== O || m[12] !== r
          ? ((i = { scope: w, hasResults: R, isReady: O, searchQuery: r }),
            (m[9] = w),
            (m[10] = R),
            (m[11] = O),
            (m[12] = r),
            (m[13] = i))
          : (i = m[13]),
        (0, eg.u_)(i),
        M)
      )
        return eK.D
      if (null != S && (null == L || 0 === L.length)) {
        let e
        return (m[14] !== S ? ((e = (0, n.jsx)(eH.Q, { error: S })), (m[14] = S), (m[15] = e)) : (e = m[15]), e)
      }
      if (null == L) return null
      if (0 === L.length && (!U || N)) {
        let e, t, l, a, r
        return (
          m[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(h.A, { id: "skills.appsPage.empty.plugins", defaultMessage: "No plugins found" })),
              (m[16] = e))
            : (e = m[16]),
          m[17] !== k
            ? ((t = k
                ? (0, n.jsx)(el.$, {
                    color: "outline",
                    size: "medium",
                    onClick: () => P(!0),
                    children: (0, n.jsx)(h.A, { ...tY.open }),
                  })
                : null),
              (m[17] = k),
              (m[18] = t))
            : (t = m[18]),
          m[19] !== t ? ((l = (0, n.jsx)(tD.A, { title: e, actions: t })), (m[19] = t), (m[20] = l)) : (l = m[20]),
          m[21] !== k || m[22] !== v || m[23] !== b
            ? ((a = k && v ? (0, n.jsx)(tz, { initialSuggestion: b, onClose: () => P(!1) }) : null),
              (m[21] = k),
              (m[22] = v),
              (m[23] = b),
              (m[24] = a))
            : (a = m[24]),
          m[25] !== l || m[26] !== a
            ? ((r = (0, n.jsxs)(n.Fragment, { children: [l, a] })), (m[25] = l), (m[26] = a), (m[27] = r))
            : (r = m[27]),
          r
        )
      }
      if (m[28] !== y || m[29] !== L) {
        let e
        ;(m[31] !== y
          ? ((e = (e) => (0, n.jsx)(ez.m, { hostId: y, plugin: e, attribution: "search" }, e.id)),
            (m[31] = y),
            (m[32] = e))
          : (e = m[32]),
          (s = L.map(e)),
          (m[28] = y),
          (m[29] = L),
          (m[30] = s))
      } else s = m[30]
      m[33] !== s ? ((o = (0, n.jsx)(eB.G, { children: s })), (m[33] = s), (m[34] = o)) : (o = m[34])
      let D = U && !N
      return (
        m[35] !== E
          ? ((u = () => {
              E()
            }),
            (m[35] = E),
            (m[36] = u))
          : (u = m[36]),
        m[37] !== T || m[38] !== D || m[39] !== u
          ? ((d = (0, n.jsx)(eY.v, { hasNextPage: D, isFetchingNextPage: T, onLoadNextPage: u })),
            (m[37] = T),
            (m[38] = D),
            (m[39] = u),
            (m[40] = d))
          : (d = m[40]),
        m[41] !== d || m[42] !== o
          ? ((p = (0, n.jsxs)(n.Fragment, { children: [o, d] })), (m[41] = d), (m[42] = o), (m[43] = p))
          : (p = m[43]),
        p
      )
    }
    function tW(e) {
      return "DISABLED_BY_ADMIN" !== e.status
    }
    var t$ = l("KahS")
    function tX(e) {
      let t,
        l,
        r,
        i = (0, a.c)(5),
        { hostId: s } = e
      return (i[0] !== s ? ((t = (0, tr.AE)(s, "search")), (i[0] = s), (i[1] = t)) : (t = i[1]),
      i[2] !== t ? ((l = { queryKey: t }), (i[2] = t), (i[3] = l)) : (l = i[3]),
      0 === (0, t$.C)(l))
        ? null
        : (i[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, n.jsx)(z.y, { className: "icon-xs text-secondary" })), (i[4] = r))
            : (r = i[4]),
          r)
    }
    var tJ = l("OAko")
    let tZ = (0, tK.YK)({ directoryTab: { id: "plugins.directoryTabs.teams", defaultMessage: "Teams" } })
    var t0 = l("nvO1")
    function t1(e) {
      return (e.teams?.length ?? 0) > 0
    }
    function t2(e) {
      let t,
        l,
        o,
        b,
        _,
        w,
        I,
        k,
        v,
        P,
        j,
        S,
        E,
        U,
        N,
        M,
        D,
        G,
        B,
        z,
        K,
        H,
        Q,
        $,
        X,
        J,
        Z,
        ee,
        et,
        el,
        en,
        ea,
        er,
        ei,
        es = (0, a.c)(135),
        { browseTabs: eo } = e,
        eu = (0, c.gh)(A.u),
        ec = (0, p.A)(),
        ed = (0, c.Ul)(x.e0),
        eh = (0, c.Ul)(eA.lP),
        em = (0, g.useContext)(Y.n),
        ef = em?.PageLayout ?? O.l,
        ey = (0, c.Ul)(ej.GB),
        ex = (0, m.zy)(),
        eb = (0, m.Zp)()
      es[0] !== ex.search || es[1] !== ex.state
        ? ((t = (0, eU.qC)(ex.state, ex.search)), (es[0] = ex.search), (es[1] = ex.state), (es[2] = t))
        : (t = es[2])
      let ew = t,
        eN = (0, c._U)(eE.Mi, ex.key),
        eR = eN?.selectedHostId ?? ew.initialHostId ?? eP.fI
      es[3] !== ex.key || es[4] !== eR
        ? ((l = { historyKey: ex.key, initialHostId: eR }), (es[3] = ex.key), (es[4] = eR), (es[5] = l))
        : (l = es[5])
      let eO = (0, c._U)(eE.ff, l),
        eD = (0, c.Ul)(ev.u8),
        eq = (0, f.g)(eD),
        eF = (0, c.Ul)(ek.$D)
      es[6] !== eq || es[7] !== eF || es[8] !== eO
        ? ((o = (0, eE.GB)(eO, eq, eF)), (es[6] = eq), (es[7] = eF), (es[8] = eO), (es[9] = o))
        : (o = es[9])
      let eG = o
      es[10] !== eG ? ((b = { hostId: eG }), (es[10] = eG), (es[11] = b)) : (b = es[11])
      let eB = (function (e) {
          let t,
            l,
            r = (0, a.c)(18),
            { hostId: i } = e,
            { data: s } = (0, tJ.YL)(),
            o = (0, c._U)(t0.IB, s?.id ?? "", { enabled: s?.structure === "workspace" })?.data,
            u = s?.structure === "workspace" && (o?.length ?? 0) > 0,
            d = (0, c._U)(tu.U, i, { enabled: u })?.data
          r[0] !== u || r[1] !== i
            ? ((t = { enabled: u, hostId: i, roots: void 0, resolveActiveRoots: !0, productContext: "catalog" }),
              (r[0] = u),
              (r[1] = i),
              (r[2] = t))
            : (t = r[2])
          let { data: g } = (0, eW.Kj)(t),
            { value: p } = (0, C.Fj)("1349514884")
          if (r[3] !== s || r[4] !== u || r[5] !== i || r[6] !== g || r[7] !== p || r[8] !== d) {
            let e,
              t,
              { hiddenPluginIds: a } = (0, ep.I4)(p)
            if (
              (r[10] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = {
                    id: "openai",
                    label: (0, n.jsx)(h.A, { id: "skills.appsPage.directoryTabs.public", defaultMessage: "Public" }),
                  }),
                  (r[10] = e))
                : (e = r[10]),
              (l = [e]),
              s?.structure === "workspace")
            ) {
              let e, t
              ;(r[11] !== s || r[12] !== i
                ? ((e =
                    (i === eP.fI ? s.name?.trim() : null) ||
                    (0, n.jsx)(h.A, { id: "skills.appsPage.directoryTabs.workspace", defaultMessage: "Workspace" })),
                  (r[11] = s),
                  (r[12] = i),
                  (r[13] = e))
                : (e = r[13]),
                r[14] !== e ? ((t = { id: "workspace", label: e }), (r[14] = e), (r[15] = t)) : (t = r[15]),
                l.push(t))
            }
            if (
              u &&
              null != d &&
              null != g &&
              (0, tc.RE)({
                hiddenPluginIds: a,
                installedPlugins: g,
                localPlugins: [],
                remotePlugins: d.slice(0, 50).filter(t1),
              }).length > 0
            ) {
              let e
              ;(r[16] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = { id: "teams", label: (0, n.jsx)(h.A, { ...tZ.directoryTab }) }), (r[16] = e))
                : (e = r[16]),
                l.push(e))
            }
            ;(r[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = {
                  id: "personal",
                  label: (0, n.jsx)(h.A, { id: "skills.appsPage.directoryTabs.personal", defaultMessage: "Personal" }),
                }),
                (r[17] = t))
              : (t = r[17]),
              l.push(t),
              (r[3] = s),
              (r[4] = u),
              (r[5] = i),
              (r[6] = g),
              (r[7] = p),
              (r[8] = d),
              (r[9] = l))
          } else l = r[9]
          return l
        })(b),
        ez = eB.some(t6),
        eK = new URLSearchParams(ex.search),
        eY = eK.get(eU.$v),
        eH = eB.find((e) => {
          let { id: t } = e
          return t === eY
        }),
        eQ = eH?.id ?? "openai",
        e$ = !ey && !eK.has("category"),
        eX = e$ ? (0, eU.q0)(eK.get("filter"), ez) : "all",
        eJ = "all" === eX ? eQ : "personal",
        eZ = "teams" === eJ ? "workspace" : eJ,
        {
          categoryKey: e0,
          entrypoint: e1,
          pageName: e2,
          searchQuery: e3,
          searchQueryNormalized: e4,
          source: e5,
        } = (0, eg.JW)({ directoryTab: eZ })
      es[12] !== e3 ? ((_ = e3.trim()), (es[12] = e3), (es[13] = _)) : (_ = es[13])
      let e6 = "" !== _,
        e7 = "teams" === eQ ? "" : e3.trim(),
        e8 = (0, eM.o)(
          e7,
          (function (e) {
            switch (u()(e)) {
              case 0:
                return 0
              case 1:
                return 800
              case 2:
                return 400
              default:
                return 200
            }
          })(e7),
        ),
        e9 = e7 && e8,
        { value: te } = (0, C.Fj)("2817990312"),
        tt = (0, eg.rp)({ canonicalCategoryIds: W(te), directoryTab: eZ, selectedCategoryTitle: e0 })
      ;(es[14] !== tt || es[15] !== e1 || es[16] !== e2 || es[17] !== eu || es[18] !== e4 || es[19] !== e5
        ? ((w = { scope: eu, categoryId: tt, enabled: !0, entrypoint: e1, pageName: e2, searchQuery: e4, source: e5 }),
          (es[14] = tt),
          (es[15] = e1),
          (es[16] = e2),
          (es[17] = eu),
          (es[18] = e4),
          (es[19] = e5),
          (es[20] = w))
        : (w = es[20]),
        (0, eg.xo)(w))
      let tl =
          "all" === eX && "openai" === eQ && !e6 && !eK.has("category") && !eK.has("directory") && !eK.has("search"),
        tn = "all" !== eX || null != e0 || e6,
        ta = (0, d.L7)((0, r.yv)(ep.wl))
      es[21] !== eB || es[22] !== eG || es[23] !== eQ
        ? ((I = { hostId: eG, directoryTabs: eB, selectedDirectoryTab: eQ }),
          (es[21] = eB),
          (es[22] = eG),
          (es[23] = eQ),
          (es[24] = I))
        : (I = es[24])
      let tr = I
      es[25] !== eG || es[26] !== ex.state
        ? ((k = { ...ex.state, initialHostId: eG, initialTab: "plugins" }),
          (es[25] = eG),
          (es[26] = ex.state),
          (es[27] = k))
        : (k = es[27])
      let ti = k
      es[28] !== ti || es[29] !== ex.hash || es[30] !== ex.pathname || es[31] !== eb
        ? ((v = function (e) {
            eb({ pathname: ex.pathname, search: e.toString(), hash: ex.hash }, { state: ti })
          }),
          (es[28] = ti),
          (es[29] = ex.hash),
          (es[30] = ex.pathname),
          (es[31] = eb),
          (es[32] = v))
        : (v = es[32])
      let ts = v
      if (null != e0) {
        let e
        ;(es[33] !== eG || es[34] !== e0
          ? ((e = (0, n.jsx)(eL.O, { categorySlug: e0, hostId: eG })), (es[33] = eG), (es[34] = e0), (es[35] = e))
          : (e = es[35]),
          (P = e))
      } else if ("codex" === eh) {
        let e
        ;(es[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(h.A, {
              id: "skills.appsPage.browseIntro.codexSubtitle",
              defaultMessage: "Connect plugins to let Codex work across your tools",
            })),
            (es[36] = e))
          : (e = es[36]),
          (P = e))
      } else {
        let e
        ;(es[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(h.A, {
              id: "skills.appsPage.browseIntro.subtitle",
              defaultMessage: "Connect plugins to let ChatGPT work across your tools",
            })),
            (es[37] = e))
          : (e = es[37]),
          (P = e))
      }
      ;(es[38] !== ex.search || es[39] !== ts
        ? ((j = (e) => {
            let t = new URLSearchParams(ex.search)
            ;(t.set(eU.$v, e), ts(t))
          }),
          (es[38] = ex.search),
          (es[39] = ts),
          (es[40] = j))
        : (j = es[40]),
        es[41] !== tr || es[42] !== j
          ? ((S = (0, n.jsx)(ln, { ...tr, onSelect: j })), (es[41] = tr), (es[42] = j), (es[43] = S))
          : (S = es[43]))
      let to = S,
        td = ey && !tn
      es[44] !== eo || es[45] !== to || es[46] !== ed || es[47] !== td
        ? ((E = (function ({
            hasHeaderDirectoryTabs: e,
            showClinicianNotice: t,
            browseTabs: l,
            directoryNavigation: a,
          }) {
            let r = t
                ? (0, n.jsxs)("p", {
                    className: (0, s.A)(
                      "flex min-w-0 items-center gap-2 text-sm leading-relaxed text-secondary",
                      !e && "px-2",
                    ),
                    children: [
                      (0, n.jsx)(L.I, { asset: i.q, className: "shrink-0 text-tertiary" }),
                      (0, n.jsx)(h.A, {
                        id: "plugins.store.clinicianPrivacyNotice",
                        defaultMessage: "Plugins may share data. Use in compliance with data privacy obligations",
                      }),
                    ],
                  })
                : null,
              o = l
            return (
              e &&
                (o = r
                  ? (0, n.jsxs)("div", { className: "flex w-full min-w-0 flex-col gap-5 pt-3", children: [r, a] })
                  : a),
              { navigation: o, contentNotice: !e && r }
            )
          })({
            hasHeaderDirectoryTabs: td,
            showClinicianNotice: (0, eT.vg)(ed),
            browseTabs: eo,
            directoryNavigation: to,
          })),
          (es[44] = eo),
          (es[45] = to),
          (es[46] = ed),
          (es[47] = td),
          (es[48] = E))
        : (E = es[48])
      let tg = E,
        tp = !ey && "openai" === eQ,
        th = e$ && "openai" !== eQ ? eH : void 0,
        tm = null != e0 || null != th,
        tf = ey ? "plugin-search" : "toolbar-compact"
      if (
        es[49] !== ti ||
        es[50] !== th ||
        es[51] !== eG ||
        es[52] !== tm ||
        es[53] !== ex.hash ||
        es[54] !== ex.pathname ||
        es[55] !== ex.search
      ) {
        let e = new URLSearchParams(ex.search)
        ;(e.delete(eU.$v),
          e.delete("search"),
          (U = R.P),
          (N = "flex h-full w-full flex-1 flex-col gap-8"),
          (M = tm
            ? (0, n.jsx)(y.G.Header, {
                desktopPlacement: "titlebar",
                children: (0, n.jsx)(y.G.HeaderToolbar, {
                  inset: "primary-title",
                  children:
                    null != th
                      ? (0, n.jsx)(q.V, {
                          textSm: !0,
                          ancestors: [
                            {
                              id: "plugins",
                              label: (0, n.jsx)(h.A, {
                                id: "plugins.detail.breadcrumb.root",
                                defaultMessage: "Plugins",
                              }),
                              to: { pathname: ex.pathname, search: e.toString(), hash: ex.hash },
                              state: ti,
                            },
                          ],
                          current: th.label,
                        })
                      : (0, n.jsx)(eI.W, { hostId: eG }),
                }),
              })
            : null),
          (es[49] = ti),
          (es[50] = th),
          (es[51] = eG),
          (es[52] = tm),
          (es[53] = ex.hash),
          (es[54] = ex.pathname),
          (es[55] = ex.search),
          (es[56] = U),
          (es[57] = N),
          (es[58] = M))
      } else ((U = es[56]), (N = es[57]), (M = es[58]))
      ;(es[59] === Symbol.for("react.memo_cache_sentinel")
        ? ((D = (0, n.jsx)(V, { open: !1 })), (G = (0, n.jsx)(tj, {})), (es[59] = D), (es[60] = G))
        : ((D = es[59]), (G = es[60])),
        es[61] !== ec
          ? ((B = ec.formatMessage({ id: "skills.appsPage.browseIntro.title", defaultMessage: "Plugins" })),
            (es[61] = ec),
            (es[62] = B))
          : (B = es[62]),
        es[63] !== B
          ? ((z = (0, n.jsx)(n.Fragment, { children: (0, n.jsx)(F.Q, { title: B }) })), (es[63] = B), (es[64] = z))
          : (z = es[64]),
        es[65] !== eG || es[66] !== tl
          ? ((K = tl ? (0, n.jsx)(tR, { hostId: eG }) : null), (es[65] = eG), (es[66] = tl), (es[67] = K))
          : (K = es[67]))
      let ty = ey ? "pt-2" : void 0
      es[68] === Symbol.for("react.memo_cache_sentinel")
        ? ((H = (0, n.jsx)(tA.E, { browseTab: "plugins" })), (es[68] = H))
        : (H = es[68])
      let tx = tm || e6 ? void 0 : tg.navigation
      es[69] !== eX || es[70] !== eG || es[71] !== e$ || es[72] !== ez || es[73] !== ex.search || es[74] !== ts
        ? ((Q = e$
            ? (0, n.jsx)(eC.d, {
                browseTab: "plugins",
                hostId: eG,
                children: (0, n.jsx)(eS.I, {
                  value: eX,
                  showShared: ez,
                  onChange: (e) => {
                    let t = new URLSearchParams(ex.search)
                    ;(t.delete(eU.$v),
                      t.delete("directory"),
                      "all" === e ? t.delete("filter") : t.set("filter", e),
                      ts(t))
                  },
                }),
              })
            : void 0),
          (es[69] = eX),
          (es[70] = eG),
          (es[71] = e$),
          (es[72] = ez),
          (es[73] = ex.search),
          (es[74] = ts),
          (es[75] = Q))
        : (Q = es[75])
      let t_ = null != eo && null == e0 ? void 0 : P
      es[76] !== th?.label || es[77] !== eG || es[78] !== e0
        ? (($ =
            null != e0
              ? (0, n.jsx)(eL.E, { categorySlug: e0, hostId: eG })
              : (th?.label ?? (0, n.jsx)(h.A, { id: "skills.appsPage.browseIntro.title", defaultMessage: "Plugins" }))),
          (es[76] = th?.label),
          (es[77] = eG),
          (es[78] = e0),
          (es[79] = $))
        : ($ = es[79])
      let tw = em?.compact ? "default" : tf
      return (
        es[80] !== ec
          ? ((X = ec.formatMessage({ id: "skills.appsPage.search.plugins.label", defaultMessage: "Search plugins" })),
            (es[80] = ec),
            (es[81] = X))
          : (X = es[81]),
        es[82] !== ti ||
        es[83] !== ex.hash ||
        es[84] !== ex.pathname ||
        es[85] !== ex.search ||
        es[86] !== eb ||
        es[87] !== e3 ||
        es[88] !== eQ
          ? ((J = (e) => {
              let t = new URLSearchParams(ex.search)
              0 === e.length ? t.delete("search") : ("openai" !== eQ && t.delete("category"), t.set("search", e))
              let l = t.toString()
              return eb(
                { hash: ex.hash, pathname: ex.pathname, search: 0 === l.length ? "" : `?${l}` },
                { replace: e3.trim().length > 0, state: ti },
              )
            }),
            (es[82] = ti),
            (es[83] = ex.hash),
            (es[84] = ex.pathname),
            (es[85] = ex.search),
            (es[86] = eb),
            (es[87] = e3),
            (es[88] = eQ),
            (es[89] = J))
          : (J = es[89]),
        es[90] !== ec
          ? ((Z = ec.formatMessage({ id: "skills.appsPage.search.plugins", defaultMessage: "Search plugins" })),
            (es[90] = ec),
            (es[91] = Z))
          : (Z = es[91]),
        es[92] !== eG ? ((ee = (0, n.jsx)(tX, { hostId: eG })), (es[92] = eG), (es[93] = ee)) : (ee = es[93]),
        es[94] !== e3 || es[95] !== tw || es[96] !== X || es[97] !== J || es[98] !== Z || es[99] !== ee
          ? ((et = (0, n.jsx)(tS, {
              search: {
                variant: tw,
                autoFocus: !0,
                id: "plugins-store-page-search",
                label: X,
                onSearchQueryChange: J,
                placeholder: Z,
                searchQuery: e3,
                statusIndicator: ee,
              },
            })),
            (es[94] = e3),
            (es[95] = tw),
            (es[96] = X),
            (es[97] = J),
            (es[98] = Z),
            (es[99] = ee),
            (es[100] = et))
          : (et = es[100]),
        es[101] === Symbol.for("react.memo_cache_sentinel")
          ? ((el = (0, n.jsx)(n.Fragment, { children: (0, n.jsx)(T, {}) })), (es[101] = el))
          : (el = es[101]),
        es[102] !== tr ||
        es[103] !== eB ||
        es[104] !== eX ||
        es[105] !== tn ||
        es[106] !== ta ||
        es[107] !== eG ||
        es[108] !== tl ||
        es[109] !== e9 ||
        es[110] !== e3 ||
        es[111] !== e0 ||
        es[112] !== eQ ||
        es[113] !== tp
          ? ((en = tn
              ? (0, n.jsx)(t7, { ...tr, filter: eX, categorySlug: e0, searchQuery: e3, requestQuery: e9 })
              : (0, n.jsxs)("div", {
                  className: "contents",
                  children: [
                    tl ? (0, n.jsx)(e_, { hostId: eG }) : null,
                    tp
                      ? (0, n.jsx)(tb, {
                          hostId: eG,
                          workspaceTitle: eB.find(t5)?.label,
                          personalTitle: eB.find(t4)?.label,
                          hasTeams: eB.some(t3),
                        })
                      : (0, n.jsx)(le, { ...tr }),
                    ta && "openai" === eQ
                      ? (0, n.jsx)("div", { className: "hidden only:block", children: eV.C })
                      : null,
                  ],
                })),
            (es[102] = tr),
            (es[103] = eB),
            (es[104] = eX),
            (es[105] = tn),
            (es[106] = ta),
            (es[107] = eG),
            (es[108] = tl),
            (es[109] = e9),
            (es[110] = e3),
            (es[111] = e0),
            (es[112] = eQ),
            (es[113] = tp),
            (es[114] = en))
          : (en = es[114]),
        es[115] !== tg.contentNotice || es[116] !== en
          ? ((ea = (0, n.jsxs)("div", {
              className: "-mx-2 flex min-h-0 flex-1 flex-col gap-8",
              children: [tg.contentNotice, el, en],
            })),
            (es[115] = tg.contentNotice),
            (es[116] = en),
            (es[117] = ea))
          : (ea = es[117]),
        es[118] !== ef ||
        es[119] !== ey ||
        es[120] !== ty ||
        es[121] !== tx ||
        es[122] !== Q ||
        es[123] !== t_ ||
        es[124] !== $ ||
        es[125] !== et ||
        es[126] !== ea
          ? ((er = (0, n.jsx)(ef, {
              contentClassName: ty,
              wrapActionsAtNarrowWidth: ey,
              headerAction: H,
              navigation: tx,
              pageActions: Q,
              subtitle: t_,
              title: $,
              searchContent: et,
              children: ea,
            })),
            (es[118] = ef),
            (es[119] = ey),
            (es[120] = ty),
            (es[121] = tx),
            (es[122] = Q),
            (es[123] = t_),
            (es[124] = $),
            (es[125] = et),
            (es[126] = ea),
            (es[127] = er))
          : (er = es[127]),
        es[128] !== U || es[129] !== N || es[130] !== M || es[131] !== z || es[132] !== K || es[133] !== er
          ? ((ei = (0, n.jsxs)(U, { className: N, children: [M, D, G, null, z, K, er] })),
            (es[128] = U),
            (es[129] = N),
            (es[130] = M),
            (es[131] = z),
            (es[132] = K),
            (es[133] = er),
            (es[134] = ei))
          : (ei = es[134]),
        ei
      )
    }
    function t3(e) {
      let { id: t } = e
      return "teams" === t
    }
    function t4(e) {
      let { id: t } = e
      return "personal" === t
    }
    function t5(e) {
      let { id: t } = e
      return "workspace" === t
    }
    function t6(e) {
      let { id: t } = e
      return "workspace" === t
    }
    function t7(e) {
      let t,
        l,
        i,
        s = (0, a.c)(24),
        {
          hostId: o,
          directoryTabs: u,
          selectedDirectoryTab: c,
          filter: g,
          categorySlug: p,
          searchQuery: h,
          requestQuery: m,
        } = e,
        f = (0, d.L7)((0, r.yv)(ep.wl))
      s[0] !== f || s[1] !== o || s[2] !== h
        ? ((t = { hostId: o, searchQuery: h, hideAdminDisabled: f }), (s[0] = f), (s[1] = o), (s[2] = h), (s[3] = t))
        : (t = s[3])
      let y = t
      s[4] !== u ? ((l = u.some(t9)), (s[4] = u), (s[5] = l)) : (l = s[5])
      let x = l
      if ("all" !== g) {
        let e,
          t = "created" === g ? "plugins-created-by-you" : "plugins-shared-with-you"
        return (
          s[6] !== x || s[7] !== y || s[8] !== t
            ? ((e = (0, n.jsx)(tv, { ...y, categoryId: t, isWorkspaceAccount: x })),
              (s[6] = x),
              (s[7] = y),
              (s[8] = t),
              (s[9] = e))
            : (e = s[9]),
          e
        )
      }
      if (null != p && "openai" === c) {
        let e
        return (
          s[10] !== p || s[11] !== m || s[12] !== y
            ? ((e = (0, n.jsx)(eX, { ...y, categorySlug: p, requestQuery: m })),
              (s[10] = p),
              (s[11] = m),
              (s[12] = y),
              (s[13] = e))
            : (e = s[13]),
          e
        )
      }
      if (null != p && "" === h.trim()) {
        let e
        return (
          s[14] !== p || s[15] !== u || s[16] !== x || s[17] !== y || s[18] !== c
            ? ((e =
                "personal" === c
                  ? (0, n.jsx)(tv, { ...y, categoryId: p, excludeTeamPlugins: u.some(t8), isWorkspaceAccount: x })
                  : (0, n.jsx)(eX, { ...y, categorySlug: p })),
              (s[14] = p),
              (s[15] = u),
              (s[16] = x),
              (s[17] = y),
              (s[18] = c),
              (s[19] = e))
            : (e = s[19]),
          e
        )
      }
      return (
        s[20] !== m || s[21] !== y || s[22] !== c
          ? ((i = "teams" === c ? (0, n.jsx)(eN.W, { ...y }) : (0, n.jsx)(tQ, { ...y, requestQuery: m })),
            (s[20] = m),
            (s[21] = y),
            (s[22] = c),
            (s[23] = i))
          : (i = s[23]),
        i
      )
    }
    function t8(e) {
      let { id: t } = e
      return "teams" === t
    }
    function t9(e) {
      let { id: t } = e
      return "workspace" === t
    }
    function le(e) {
      let t = (0, a.c)(15),
        { hostId: l, directoryTabs: i, selectedDirectoryTab: s } = e,
        o = (0, d.L7)((0, r.yv)(ep.wl))
      switch (s) {
        case "openai": {
          let e
          return (t[0] !== l ? ((e = (0, n.jsx)(tI, { hostId: l })), (t[0] = l), (t[1] = e)) : (e = t[1]), e)
        }
        case "workspace": {
          let e
          return (t[2] !== l ? ((e = (0, n.jsx)(tk, { hostId: l })), (t[2] = l), (t[3] = e)) : (e = t[3]), e)
        }
        case "teams": {
          let e
          return (
            t[4] !== o || t[5] !== l
              ? ((e = (0, n.jsx)(eN.W, { hostId: l, hideAdminDisabled: o })), (t[4] = o), (t[5] = l), (t[6] = e))
              : (e = t[6]),
            e
          )
        }
        case "personal": {
          let e, a, r
          return (
            t[7] !== i ? ((e = i.some(ll)), (t[7] = i), (t[8] = e)) : (e = t[8]),
            t[9] !== i ? ((a = i.some(lt)), (t[9] = i), (t[10] = a)) : (a = t[10]),
            t[11] !== l || t[12] !== e || t[13] !== a
              ? ((r = (0, n.jsx)(tw, { excludeTeamPlugins: e, hostId: l, isWorkspaceAccount: a })),
                (t[11] = l),
                (t[12] = e),
                (t[13] = a),
                (t[14] = r))
              : (r = t[14]),
            r
          )
        }
      }
    }
    function lt(e) {
      let { id: t } = e
      return "workspace" === t
    }
    function ll(e) {
      let { id: t } = e
      return "teams" === t
    }
    function ln(e) {
      let t,
        l,
        r,
        i,
        s,
        o,
        u,
        d,
        g,
        h,
        m = (0, a.c)(40),
        { hostId: f, directoryTabs: y, selectedDirectoryTab: x, onSelect: b } = e,
        _ = (0, c.gh)(A.u),
        w = (0, p.A)()
      m[0] !== y ? ((t = y.some(lo)), (m[0] = y), (m[1] = t)) : (t = m[1])
      let I = t
      ;(m[2] !== y ? ((l = y.some(ls)), (m[2] = y), (m[3] = l)) : (l = m[3]),
        m[4] !== f || m[5] !== I || m[6] !== l
          ? ((r = { excludeTeamPlugins: l, hostId: f, isWorkspaceAccount: I }),
            (m[4] = f),
            (m[5] = I),
            (m[6] = l),
            (m[7] = r))
          : (r = m[7]))
      let { sections: k } = th(r)
      if (m[8] !== y || m[9] !== f || m[10] !== w || m[11] !== I || m[12] !== k?.length || m[13] !== _ || m[14] !== x) {
        let e
        m[21] !== k?.length || m[22] !== x
          ? ((e = (e) => {
              let { id: t } = e
              return "personal" !== t || "personal" === x || k?.length !== 0
            }),
            (m[21] = k?.length),
            (m[22] = x),
            (m[23] = e))
          : (e = m[23])
        let t = y.filter(e)
        ;((i = D.t),
          (s = "browse"),
          (o = !0),
          m[24] !== w
            ? ((u = w.formatMessage({
                id: "skills.appsPage.directoryTabs.ariaLabel",
                defaultMessage: "Plugin directory",
              })),
              (m[24] = w),
              (m[25] = u))
            : (u = m[25]),
          m[26] !== f || m[27] !== I || m[28] !== _ || m[29] !== x
            ? ((d = (e) => {
                let t
                if (e !== x) {
                  switch (e) {
                    case "openai":
                      t = (0, tm.xG)(_, f, "plugin_directory")
                      break
                    case "workspace":
                      t = (async function (e, t) {
                        await e.query.getOrFetch(ty, t)
                      })(_, f)
                      break
                    case "personal":
                      t = (async function (e, t, l) {
                        await Promise.all([
                          e.query.getOrFetch(tp, { hostId: t, source: "user" }),
                          ...((0, ts.I)(t) ? [] : [e.query.getOrFetch(eF.d7, { hostId: t }), (0, e$.d)(e, t)]),
                          ...(l
                            ? [
                                e.query.getOrFetch(tp, { hostId: t, source: "workspace-created" }),
                                e.query.getOrFetch(tu.U, t),
                              ]
                            : []),
                        ])
                      })(_, f, I)
                      break
                    case "teams":
                      t = _.query.getOrFetch(tu.U, f).then(li)
                  }
                  t.catch(lr)
                }
              }),
              (m[26] = f),
              (m[27] = I),
              (m[28] = _),
              (m[29] = x),
              (m[30] = d))
            : (d = m[30]),
          (g = t.map(la)),
          (m[8] = y),
          (m[9] = f),
          (m[10] = w),
          (m[11] = I),
          (m[12] = k?.length),
          (m[13] = _),
          (m[14] = x),
          (m[15] = i),
          (m[16] = s),
          (m[17] = o),
          (m[18] = u),
          (m[19] = d),
          (m[20] = g))
      } else ((i = m[15]), (s = m[16]), (o = m[17]), (u = m[18]), (d = m[19]), (g = m[20]))
      return (
        m[31] !== i ||
        m[32] !== b ||
        m[33] !== x ||
        m[34] !== s ||
        m[35] !== o ||
        m[36] !== u ||
        m[37] !== d ||
        m[38] !== g
          ? ((h = (0, n.jsx)(i, {
              variant: s,
              scrollable: o,
              ariaLabel: u,
              onTabHover: d,
              tabs: g,
              selectedKey: x,
              onSelect: b,
            })),
            (m[31] = i),
            (m[32] = b),
            (m[33] = x),
            (m[34] = s),
            (m[35] = o),
            (m[36] = u),
            (m[37] = d),
            (m[38] = g),
            (m[39] = h))
          : (h = m[39]),
        h
      )
    }
    function la(e) {
      let { id: t, label: l } = e
      return { key: t, name: l }
    }
    function lr() {}
    function li() {}
    function ls(e) {
      let { id: t } = e
      return "teams" === t
    }
    function lo(e) {
      let { id: t } = e
      return "workspace" === t
    }
  },
  v5LP(e, t, l) {
    var n = l("niyd"),
      a = l("uyaO"),
      r = l("kjzf"),
      i = l("V6y6"),
      s = l("JOAf"),
      o = l("i5ac"),
      u = l.n(o),
      c = l("fo2r"),
      d = l("meUz"),
      g = l("D4ZO"),
      p = l("CjTC"),
      h = l("Dgwo"),
      m = l("Biv6"),
      f = l("OiCI"),
      y = l("h6fL"),
      x = l("usf5"),
      b = l("AjOy"),
      _ = l("v5GM"),
      w = l("IVVU"),
      I = l("C0re"),
      k = l("WzdM"),
      v = l("SlNh"),
      P = l("ueue"),
      j = l("OWtl"),
      A = l("ndjw"),
      C = l("kfGJ"),
      S = l("rvFo"),
      E = l("kK7d"),
      U = l("EEop"),
      N = l("aFrt"),
      T = l("bJEQ"),
      M = l("gYdj"),
      L = l("Epxj"),
      R = l("Buqh")
    let O = { openai: "global", workspace: "workspace", personal: "personal" },
      D = { global: "GLOBAL", workspace: "WORKSPACE", personal: "USER" },
      q = ({
        appScope: e,
        accountId: t,
        enabled: l,
        hostId: n,
        hostedCatalog: i,
        limit: s,
        queryClient: o,
        roots: u,
        scope: c,
        searchTerm: d,
        expectedIdentity: g,
        productContext: p,
      }) =>
        (0, a.L)({
          enabled: l,
          getNextPageParam: (e) => e.nextCursor ?? void 0,
          initialPageParam: null,
          placeholderData: i ? (e, l) => (null != t && l?.queryKey.at(-1) === t ? e : void 0) : r.rX,
          queryFn: async ({ pageParam: l, signal: a }) => {
            if (i) {
              let e = await E.CodexRequest.safeGet("/ps/plugins/search", {
                surface: "plugin_directory",
                parameters: { query: { q: d, scope: null == c ? void 0 : D[c], limit: s, pageToken: l ?? void 0 } },
                additionalHeaders: { ...(0, k.Ac)(p), ...(null == t ? {} : { "ChatGPT-Account-ID": t }) },
                expectedIdentity: g,
                signal: (0, T.w)(a),
              })
              return {
                nextCursor: e.pagination.next_page_token,
                plugins: e.plugins.map((e) => ({ plugin: (0, L.YU)(e), pluginServicePlugin: e })),
              }
            }
            let r = await (0, h.V)(e, n).sendRequest(
                "plugin/search",
                { searchTerm: d, scope: c, ...(null == u || 0 === u.length ? {} : { cwds: u }), cursor: l, limit: s },
                { timeoutMs: 3e4 },
              ),
              m = await (0, P.RR)({
                hostId: n,
                plugins: (0, P.z0)(
                  r.data.map(({ marketplaceName: e, marketplacePath: t, plugin: l }) => ({
                    interface: null,
                    name: e,
                    path: t,
                    plugins: [l],
                  })),
                ),
                queryClient: o,
                signal: (0, T.w)(a),
              })
            return { nextCursor: r.nextCursor, plugins: m.map((e) => ({ plugin: e, pluginServicePlugin: null })) }
          },
          queryKey: [
            ...(0, I.AE)(n, "search"),
            c,
            d,
            s,
            ...(u ?? []),
            ...(null == g ? [] : [g.userId]),
            ...(null == p ? [] : [p]),
            ...(null == t ? [] : [t]),
          ],
          retry: !1,
          select: (e) => e.pages.flatMap((e) => e.plugins),
          staleTime: S.D.ONE_MINUTE,
        })
    function F(e) {
      return null == e.templatePluginId ? [] : [e.templatePluginId]
    }
    function G(e) {
      let { plugin: t } = e,
        l = (0, p.p)(t.plugin)
      return null == t.isTemplate && null != l ? [l] : []
    }
    function B(e) {
      let { plugin: t } = e
      return t
    }
    function z(e) {
      let { plugin: t } = e
      return (0, g.hy)(t)
    }
    l.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            l,
            a,
            r,
            o,
            h,
            I,
            k,
            P,
            S,
            E,
            T,
            D,
            V = (0, n.c)(43),
            { directoryTab: K, hostId: Y, keepPreviousResults: H, requestQuery: Q, searchTerm: W } = e,
            $ = void 0 === Y ? C.fI : Y,
            X = (0, c.gh)(j.u),
            J = W.trim(),
            Z = (0, i.jE)(),
            ee = (0, L.hE)($),
            et = (0, y.tn)(ee ? C.fI : $),
            el = (0, c.Ul)(f.Sk),
            en = (0, c._U)(m.B0, $),
            ea = ee
              ? null != el
              : ((0, b.L)(et?.authMethod ?? null) || et?.authMethod === "apikey") &&
                null != en &&
                ("0.0.0" === en || (0, d.rT6)(en, "0.147.0-alpha.6") >= 0),
            er = !ee && !ea,
            ei = er && J.length > 0
          V[0] !== ei ? ((t = { enabled: ei }), (V[0] = ei), (V[1] = t)) : (t = V[1])
          let { data: es, error: eo, isLoading: eu } = (0, c._U)(R.M, $, t)
          V[2] !== $ ? ((l = { hostId: $ }), (V[2] = $), (V[3] = l)) : (l = V[3])
          let ec = !ee
          V[4] !== ec ? ((a = { enabled: ec }), (V[4] = ec), (V[5] = a)) : (a = V[5])
          let { data: ed, error: eg, isLoading: ep } = (0, c._U)(A.FM, l, a),
            eh = ed?.roots
          V[6] !== $ || V[7] !== eh
            ? ((r = { hostId: $, roots: eh, productContext: "catalog" }), (V[6] = $), (V[7] = eh), (V[8] = r))
            : (r = V[8])
          let { data: em, error: ef, isLoading: ey } = (0, L.Kj)(r),
            ex = (0, x.l)(),
            { hiddenPluginIds: eb } = (0, c.Ul)(w.Lq),
            e_ = (0, c.Ul)(w.Ml)
          V[9] !== e_ || V[10] !== em
            ? ((o = null == e_ ? em : em?.filter((e) => e.marketplaceName !== e_)),
              (V[9] = e_),
              (V[10] = em),
              (V[11] = o))
            : (o = V[11])
          let ew = o,
            eI = (0, c.Ul)(M.RD),
            ek = (0, c.Ul)(M.Tt),
            ev = eI || (null != ek && (ee ? el === ek : $ === C.fI)),
            eP = J !== Q,
            ej = ea && J.length > 0 && !eP,
            {
              data: eA,
              error: eC,
              fetchNextPage: eS,
              hasNextPage: eE,
              isFetchNextPageError: eU,
              isFetchingNextPage: eN,
              isLoading: eT,
              isPlaceholderData: eM,
            } = (0, s.q)(
              q({
                appScope: X,
                accountId: ee ? el : null,
                enabled: ej,
                hostId: $,
                hostedCatalog: ee,
                limit: 50,
                queryClient: Z,
                roots: ee ? void 0 : ed?.roots,
                scope: null == K ? void 0 : O[K],
                searchTerm: Q,
              }),
            ),
            eL = (0, c.Ul)(f.tT),
            eR = er
              ? (0, v.cu)({ plugins: u()([...(ew ?? []), ...(es?.plugins ?? [])], z), query: J })
              : (eA ?? []).map(B),
            eO = $ === C.fI && ea && !eM && (0, b.L)(et?.authMethod ?? null) && J.length > 0
          ;(V[12] !== eA ? ((h = eA ?? []), (V[12] = eA), (V[13] = h)) : (h = V[13]),
            V[14] !== h ? ((I = h.flatMap(G)), (V[14] = h), (V[15] = I)) : (I = V[15]))
          let eD = I,
            eq = eO && null != eL && eD.length > 0
          V[16] !== eO ? ((k = { enabled: eO }), (V[16] = eO), (V[17] = k)) : (k = V[17])
          let { data: eF, error: eG, isLoading: eB } = (0, c._U)(U.hq, eD, k),
            ez = (ee ? null : eg) ?? ef ?? (er ? eo : eC) ?? (eq ? eG : null),
            eV = !(void 0 === H || H) && ea && (eP || eM),
            eK =
              J.length > 0 &&
              (eV || (eq && eB) || (er && eu) || (!ee && (ep || ey)) || (ea && ((eP && null == eA) || eT)))
          V[18] !== eS || V[19] !== eE || V[20] !== ej
            ? ((P = async () => {
                ej && eE && (await eS())
              }),
              (V[18] = eS),
              (V[19] = eE),
              (V[20] = ej),
              (V[21] = P))
            : (P = V[21])
          let eY = P
          if (
            0 === J.length ||
            eK ||
            (eq && null != eG) ||
            (null == ew && (!ee || null != ef)) ||
            (ej && null == eA && null == eC)
          ) {
            let e,
              t = eV ? null : ez
            return (
              V[22] !== eY || V[23] !== eU || V[24] !== eN || V[25] !== eK || V[26] !== t
                ? ((e = {
                    data: void 0,
                    error: t,
                    fetchNextPage: eY,
                    hasNextPage: !1,
                    isFetchNextPageError: eU,
                    isFetchingNextPage: eN,
                    isLoading: eK,
                  }),
                  (V[22] = eY),
                  (V[23] = eU),
                  (V[24] = eN),
                  (V[25] = eK),
                  (V[26] = t),
                  (V[27] = e))
                : (e = V[27]),
              e
            )
          }
          let eH = new Map()
          for (let e of (V[28] !== ew ? ((S = ew ?? []), (V[28] = ew), (V[29] = S)) : (S = V[29]), S))
            eH.set((0, g.hy)(e.plugin), e)
          let eQ = new Map()
          for (let { plugin: e, pluginServicePlugin: t } of (V[30] !== eA || V[31] !== er
            ? ((E = er ? [] : (eA ?? [])), (V[30] = eA), (V[31] = er), (V[32] = E))
            : (E = V[32]),
          E))
            null != t && eQ.set((0, g.hy)(e.plugin), t)
          V[33] !== eO || V[34] !== eF
            ? ((T = (e) => {
                let t = (0, p.p)(e.plugin),
                  l = eO && null != t ? eF?.get(t) : null
                return {
                  ...e,
                  isTemplate: e.isTemplate ?? l?.isTemplate,
                  templatePluginId: e.templatePluginId ?? l?.templatePluginId,
                }
              }),
              (V[33] = eO),
              (V[34] = eF),
              (V[35] = T))
            : (T = V[35])
          let eW = eR.map(T),
            e$ = new Set(eW.flatMap(F)),
            eX = (0, v.nH)(
              eW.filter((e) => {
                let t = (0, p.p)(e.plugin)
                return (
                  e.marketplaceName !== e_ &&
                  !eb.includes((0, g.hy)(e.plugin)) &&
                  (!eq || null != e.isTemplate || null == t || eF?.has(t)) &&
                  !(!ev && e.isTemplate && null != t && e$.has(t))
                )
              }),
              eb,
              ex,
            ).map((e) => {
              let t = (0, g.hy)(e.plugin),
                l = eH.get(t) ?? null,
                n = eQ.get(t),
                a = (0, _.M)(e.plugin.remotePluginId ?? e.plugin.shareContext?.remotePluginId ?? e.plugin.id),
                [r, i] = [e.logoPath, e.logoDarkPath].map((e) => (e === a ? null : e))
              return {
                ...(null == n ? (0, N.w8)(e) : (0, N.uq)(n, l)),
                enabled: l?.plugin.enabled ?? e.plugin.enabled,
                installed: l?.plugin.installed ?? e.plugin.installed,
                ...(null == l ? {} : { installedPlugin: l }),
                logoDarkPath: i ?? l?.logoDarkPath ?? e.logoDarkPath,
                logoPath: r ?? l?.logoPath ?? e.logoPath,
                ...(ee && null == ew ? { installed: void 0, installedPlugin: void 0 } : {}),
              }
            }),
            eJ = ej && eE
          return (
            V[36] !== eX || V[37] !== ez || V[38] !== eY || V[39] !== eU || V[40] !== eN || V[41] !== eJ
              ? ((D = {
                  data: eX,
                  error: ez,
                  fetchNextPage: eY,
                  hasNextPage: eJ,
                  isFetchNextPageError: eU,
                  isFetchingNextPage: eN,
                  isLoading: !1,
                }),
                (V[36] = eX),
                (V[37] = ez),
                (V[38] = eY),
                (V[39] = eU),
                (V[40] = eN),
                (V[41] = eJ),
                (V[42] = D))
              : (D = V[42]),
            D
          )
        },
        z: async function ({
          appScope: e,
          identity: t,
          searchTerm: l,
          limit: n,
          maxPages: a,
          productContext: r,
          signal: i,
        }) {
          let { queryClient: s } = e,
            o = await (0, d._qC)(
              s.fetchInfiniteQuery({
                ...q({
                  appScope: e,
                  accountId: t.accountId,
                  expectedIdentity: t,
                  productContext: r,
                  enabled: !0,
                  hostId: L.h4,
                  hostedCatalog: !0,
                  limit: n,
                  queryClient: s,
                  roots: void 0,
                  scope: void 0,
                  searchTerm: l,
                }),
                pages: a,
              }),
              i,
            )
          return {
            complete: o.pages.at(-1)?.nextCursor == null,
            plugins: o.pages.flatMap((e) =>
              e.plugins.flatMap(({ pluginServicePlugin: e }) => (null == e ? [] : [(0, k._P)(e)])),
            ),
          }
        },
      },
    )
  },
  IXY8(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("JyQW"),
      i = l("TDVu"),
      s = l("AApV"),
      o = l("VsZQ"),
      u = l("Uokk"),
      c = l("ygO2"),
      d = l("MrQ5"),
      g = l("bVeK"),
      p = l("XLec"),
      h = l("KxVC"),
      m = l("kfGJ"),
      f = l("QyE3")
    function y() {
      let e,
        t = (0, a.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)("span", {
              "aria-hidden": !0,
              className: "block size-2 shrink-0 rounded-full bg-green-500",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    l.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            l,
            x,
            b,
            _,
            w,
            I,
            k,
            v,
            P = (0, a.c)(36),
            {
              connectedRemoteConnections: j,
              disabled: A,
              includeLocalHost: C,
              onSelectHost: S,
              selectedHostId: E,
              align: U,
              contentWidth: N,
              localIcon: T,
              localLabel: M,
              showConnectedIndicator: L,
              triggerVariant: R,
            } = e,
            O = void 0 !== A && A,
            D = void 0 === C || C,
            q = void 0 === T ? p.A : T,
            F = void 0 !== L && L,
            G = void 0 === R ? "selected-host" : R,
            B = (0, o.A)(),
            [z, V] = (0, s.useState)(!1)
          P[0] !== j || P[1] !== E
            ? ((t = j.find((e) => e.hostId === E) ?? null), (P[0] = j), (P[1] = E), (P[2] = t))
            : (t = P[2])
          let K = t
          P[3] !== B || P[4] !== M
            ? ((l = M ?? B.formatMessage({ id: "settings.hostDropdown.local", defaultMessage: "Local" })),
              (P[3] = B),
              (P[4] = M),
              (P[5] = l))
            : (l = P[5])
          let Y = l,
            H = K?.displayName ?? Y
          ;(P[6] !== D || P[7] !== Y
            ? ((x = D ? [{ hostId: m.fI, displayName: Y }] : []), (P[6] = D), (P[7] = Y), (P[8] = x))
            : (x = P[8]),
            P[9] !== j || P[10] !== x ? ((b = [...x, ...j]), (P[9] = j), (P[10] = x), (P[11] = b)) : (b = P[11]))
          let Q = b
          P[12] !== B
            ? ((_ = B.formatMessage({ id: "settings.hostDropdown.filter", defaultMessage: "Filter settings by host" })),
              (P[12] = B),
              (P[13] = _))
            : (_ = P[13])
          let W = _
          P[14] !== q ||
          P[15] !== O ||
          P[16] !== W ||
          P[17] !== z ||
          P[18] !== H ||
          P[19] !== K ||
          P[20] !== F ||
          P[21] !== G
            ? ((w =
                "filter" === G
                  ? (0, n.jsx)(r.m, {
                      content: W,
                      disabled: O || z,
                      children: (0, n.jsx)(c.$, {
                        className: "sidebar-icon-button sidebar-hover-icon-button-tint",
                        "aria-label": W,
                        color: "ghostMuted",
                        disabled: O,
                        size: "compact",
                        uniform: !0,
                        children: (0, n.jsx)(g.uG0, {}),
                      }),
                    })
                  : (0, n.jsxs)(f.vg, {
                      disabled: O,
                      chevronClassName: O ? "hidden" : void 0,
                      children: [
                        null != K
                          ? (0, n.jsx)(h.z, { className: "icon-xs shrink-0", hostId: K.hostId })
                          : (0, n.jsx)(q, { className: "icon-xs shrink-0 text-default" }),
                        (0, n.jsx)("span", { className: "truncate text-start text-default", children: H }),
                        null != K && F ? (0, n.jsx)(y, {}) : null,
                      ],
                    })),
              (P[14] = q),
              (P[15] = O),
              (P[16] = W),
              (P[17] = z),
              (P[18] = H),
              (P[19] = K),
              (P[20] = F),
              (P[21] = G),
              (P[22] = w))
            : (w = P[22])
          let $ = w
          if (O) return $
          let X = U ?? "end",
            J = N ?? "menuWide"
          return (
            P[23] === Symbol.for("react.memo_cache_sentinel")
              ? ((I = (0, n.jsx)(d.ms.Title, {
                  children: (0, n.jsx)(u.A, { id: "settings.hostDropdown.title", defaultMessage: "Host" }),
                })),
                (P[23] = I))
              : (I = P[23]),
            P[24] !== q || P[25] !== Q || P[26] !== S || P[27] !== E || P[28] !== F
              ? ((k = (0, n.jsx)(d.ms.Section, {
                  className: "max-h-40 overflow-y-auto",
                  children: Q.map((e) =>
                    (0, n.jsx)(
                      d.ms.Item,
                      {
                        rightIconAsset: e.hostId === E ? i.G : void 0,
                        onSelect: () => {
                          S(e.hostId)
                        },
                        children: (0, n.jsxs)("span", {
                          className: "flex min-w-0 items-center gap-2",
                          children: [
                            e.hostId === m.fI
                              ? (0, n.jsx)(q, { className: "icon-xs shrink-0" })
                              : (0, n.jsx)(h.z, { className: "icon-xs shrink-0", hostId: e.hostId }),
                            (0, n.jsx)("span", { className: "truncate", children: e.displayName }),
                            e.hostId !== m.fI && F ? (0, n.jsx)(y, {}) : null,
                          ],
                        }),
                      },
                      e.hostId,
                    ),
                  ),
                })),
                (P[24] = q),
                (P[25] = Q),
                (P[26] = S),
                (P[27] = E),
                (P[28] = F),
                (P[29] = k))
              : (k = P[29]),
            P[30] !== z || P[31] !== X || P[32] !== J || P[33] !== k || P[34] !== $
              ? ((v = (0, n.jsxs)(d.Ab, {
                  open: z,
                  onOpenChange: V,
                  align: X,
                  contentWidth: J,
                  triggerButton: $,
                  children: [I, k],
                })),
                (P[30] = z),
                (P[31] = X),
                (P[32] = J),
                (P[33] = k),
                (P[34] = $),
                (P[35] = v))
              : (v = P[35]),
            v
          )
        },
      },
    )
  },
  wCJm(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("Uokk"),
      i = l("ygO2"),
      s = l("bVeK"),
      o = l("C0re"),
      u = l("CV1W")
    l.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            l,
            c,
            d,
            g,
            p,
            h,
            m,
            f,
            y,
            x,
            b = (0, a.c)(22),
            { browseTab: _, hostId: w, children: I } = e
          if (b[0] !== _ || b[1] !== w) {
            let e = new URLSearchParams()
            ;(null == w || (0, o.hE)(w) || (e.set("hostId", w), "skills" === _ && e.set("tab", "skills")),
              (d = "flex items-center gap-1.5"),
              (t = i.z),
              b[6] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, u.i4)()), (b[6] = l)) : (l = b[6]),
              (c = e.toString()),
              (b[0] = _),
              (b[1] = w),
              (b[2] = t),
              (b[3] = l),
              (b[4] = c),
              (b[5] = d))
          } else ((t = b[2]), (l = b[3]), (c = b[4]), (d = b[5]))
          return (
            b[7] !== l || b[8] !== c
              ? ((g = { pathname: l, search: c }), (b[7] = l), (b[8] = c), (b[9] = g))
              : (g = b[9]),
            b[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((p = { returnToPreviousHistoryEntry: !0 }), (b[10] = p))
              : (p = b[10]),
            b[11] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, n.jsx)(r.A, { id: "skills.directory.manage", defaultMessage: "Manage" })),
                (m = (0, n.jsx)(s.$XR, {})),
                (b[11] = h),
                (b[12] = m))
              : ((h = b[11]), (m = b[12])),
            b[13] !== t || b[14] !== g
              ? ((f = (0, n.jsxs)(t, {
                  to: g,
                  state: p,
                  color: "ghost",
                  radius: "full",
                  size: "toolbar",
                  children: [h, m],
                })),
                (b[13] = t),
                (b[14] = g),
                (b[15] = f))
              : (f = b[15]),
            b[16] !== I
              ? ((y =
                  null == I
                    ? null
                    : (0, n.jsxs)(n.Fragment, {
                        children: [(0, n.jsx)("div", { className: "h-4 w-px bg-border" }), I],
                      })),
                (b[16] = I),
                (b[17] = y))
              : (y = b[17]),
            b[18] !== d || b[19] !== f || b[20] !== y
              ? ((x = (0, n.jsxs)("div", { className: d, children: [f, y] })),
                (b[18] = d),
                (b[19] = f),
                (b[20] = y),
                (b[21] = x))
              : (x = b[21]),
            x
          )
        },
      },
    )
  },
  xYsj(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("H5Qk"),
      i = l("VsZQ"),
      s = l("Uokk"),
      o = l("vfr2")
    let u = (0, r.YK)({
      all: { id: "skills.directoryFilter.all", defaultMessage: "All" },
      created: { id: "skills.directoryFilter.created", defaultMessage: "Created by you" },
      shared: { id: "skills.directoryFilter.shared", defaultMessage: "Shared with you" },
    })
    function c(e) {
      return { value: e, label: (0, n.jsx)(s.A, { ...u[e] }) }
    }
    l.d(
      t,
      {},
      {
        I: function (e) {
          let t,
            l,
            r,
            s,
            u = (0, a.c)(10),
            { value: d, showShared: g, onChange: p } = e,
            h = (0, i.A)()
          return (
            u[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = ["all", "created", "shared"]), (u[0] = t))
              : (t = u[0]),
            u[1] !== g
              ? ((l = [{ id: "ownership", options: t.filter((e) => "shared" !== e || g).map(c) }]),
                (u[1] = g),
                (u[2] = l))
              : (l = u[2]),
            u[3] !== h
              ? ((r = h.formatMessage({ id: "skills.directoryFilter.label", defaultMessage: "Filter by ownership" })),
                (u[3] = h),
                (u[4] = r))
              : (r = u[4]),
            u[5] !== p || u[6] !== l || u[7] !== r || u[8] !== d
              ? ((s = (0, n.jsx)(o.j, { value: d, defaultValue: "all", onChange: p, plugins: l, label: r })),
                (u[5] = p),
                (u[6] = l),
                (u[7] = r),
                (u[8] = d),
                (u[9] = s))
              : (s = u[9]),
            s
          )
        },
      },
    )
  },
  g5cM(e, t, l) {
    var n = l("alUj"),
      a = l("niyd"),
      r = l("fo2r"),
      i = l("VsZQ"),
      s = l("Uokk"),
      o = l("To5n"),
      u = l("bq7F"),
      c = l("BrP7"),
      d = l("kfGJ")
    function g(e) {
      let t,
        l,
        r,
        u,
        d,
        g,
        p,
        h,
        m,
        f = (0, a.c)(24),
        y = (0, i.A)(),
        x = (0, o.Zp)()
      ;(f[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = {
            key: "plugins",
            name: (0, n.jsx)(s.A, { id: "skills.appsPage.browseTabs.plugins", defaultMessage: "Plugins" }),
          }),
          (f[0] = t))
        : (t = f[0]),
        f[1] !== y || f[2] !== e.currentBrowseTab || f[3] !== e.hasUnreadSkillsSuggestions
          ? ((l =
              "skills" !== e.currentBrowseTab && e.hasUnreadSkillsSuggestions
                ? y.formatMessage({
                    id: "skills.appsPage.browseTabs.skillsWithNewSuggestions",
                    defaultMessage: "Skills, new suggestions",
                  })
                : void 0),
            (f[1] = y),
            (f[2] = e.currentBrowseTab),
            (f[3] = e.hasUnreadSkillsSuggestions),
            (f[4] = l))
          : (l = f[4]),
        f[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, n.jsx)(s.A, { id: "skills.appsPage.skillsFilter.all", defaultMessage: "Skills" })), (f[5] = r))
          : (r = f[5]),
        f[6] !== e.currentBrowseTab || f[7] !== e.hasUnreadSkillsSuggestions
          ? ((u =
              "skills" !== e.currentBrowseTab && e.hasUnreadSkillsSuggestions
                ? (0, n.jsx)("span", { "aria-hidden": !0, className: "ms-px size-1.5 shrink-0 rounded-full bg-accent" })
                : null),
            (f[6] = e.currentBrowseTab),
            (f[7] = e.hasUnreadSkillsSuggestions),
            (f[8] = u))
          : (u = f[8]),
        f[9] !== u
          ? ((d = (0, n.jsxs)("span", { className: "inline-flex items-center gap-1", children: [r, u] })),
            (f[9] = u),
            (f[10] = d))
          : (d = f[10]),
        f[11] !== l || f[12] !== d
          ? ((g = [t, { key: "skills", ariaLabel: l, name: d }]), (f[11] = l), (f[12] = d), (f[13] = g))
          : (g = f[13]))
      let b = g
      return (
        f[14] !== y
          ? ((p = y.formatMessage({ id: "skills.appsPage.browseToggle", defaultMessage: "Browse plugins or skills" })),
            (f[14] = y),
            (f[15] = p))
          : (p = f[15]),
        f[16] !== x || f[17] !== e
          ? ((h = (t) => {
              "browseTabRoutes" in e ? x(e.browseTabRoutes[t]) : e.onBrowseTabSelect(t)
            }),
            (f[16] = x),
            (f[17] = e),
            (f[18] = h))
          : (h = f[18]),
        f[19] !== e.currentBrowseTab || f[20] !== p || f[21] !== h || f[22] !== b
          ? ((m = (0, n.jsx)(c.t, {
              variant: "browse",
              scrollable: !0,
              ariaLabel: p,
              selectedKey: e.currentBrowseTab,
              tabs: b,
              onSelect: h,
            })),
            (f[19] = e.currentBrowseTab),
            (f[20] = p),
            (f[21] = h),
            (f[22] = b),
            (f[23] = m))
          : (m = f[23]),
        m
      )
    }
    l.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            l,
            i,
            s,
            o = (0, a.c)(8)
          o[0] !== e ? (({ hostId: t, ...l } = e), (o[0] = e), (o[1] = t), (o[2] = l)) : ((t = o[1]), (l = o[2]))
          let c = t === d.fI
          o[3] !== c ? ((i = { enabled: c }), (o[3] = c), (o[4] = i)) : (i = o[4])
          let p = (0, r.Ul)(u.$g, i),
            h = (0, r.Ul)(u.cx),
            m = t === d.fI && null != p && h.unreadSkillsSuggestions.length > 0
          return (
            o[5] !== l || o[6] !== m
              ? ((s = (0, n.jsx)(g, { ...l, hasUnreadSkillsSuggestions: m })), (o[5] = l), (o[6] = m), (o[7] = s))
              : (s = o[7]),
            s
          )
        },
        J: g,
      },
    )
  },
  Umiv(e, t, l) {
    var n = l("niyd"),
      a = l("Qj3r"),
      r = l("fo2r"),
      i = l("HJEB"),
      s = l("Dgwo"),
      o = l("OiCI"),
      u = l("SPnB"),
      c = l("uNQ5"),
      d = l("WzdM"),
      g = l("Epxj"),
      p = l("OWtl"),
      h = l("W2xS"),
      m = l("bnxy"),
      f = l("rvFo"),
      y = l("kK7d"),
      x = l("eShZ")
    let b = (0, r.vU)(p.u, (e, { get: t, scope: l }) => {
      let n = t(o.tT),
        a = t(u.chatGptAuthenticatedUserId$)
      return {
        queryKey: ["hosted-plugin-skill-preview", n, a, e],
        enabled: (0, g.hE)(e.hostId) && null != e.skill && null != n && null != a,
        queryFn: async ({ client: t, queryKey: r, signal: i }) => {
          let s
          if (
            null == e.skill ||
            null == n ||
            null == a ||
            l.get(o.tT) !== n ||
            l.get(u.chatGptAuthenticatedUserId$) !== a
          )
            throw Error("Plugin identity changed before loading skill contents")
          try {
            s = await y.CodexRequest.safeGet("/ps/plugins/{plugin_id}/skills/{skill_name}", {
              surface: "skill_details",
              parameters: {
                path: { plugin_id: e.skill.remotePluginId, skill_name: e.skill.skillName },
                query: { includeDownloadUrls: !1 },
              },
              additionalHeaders: (0, d.Ac)(),
              expectedErrorStatuses: [401, 403, 404],
              signal: i,
            })
          } catch (e) {
            throw (x.FetchError.hasStatus(e, 401, 403, 404) && t.setQueryData(r, null), e)
          }
          if ((i.throwIfAborted(), l.get(o.tT) !== n || l.get(u.chatGptAuthenticatedUserId$) !== a))
            throw Error("Plugin identity changed while loading skill contents")
          return { contents: s.skill_md_contents ?? "", includedFiles: s.included_files }
        },
        retry: !1,
        staleTime: f.D.FIVE_MINUTES,
      }
    })
    function _(e) {
      return e
        .replace(/^#+\s*/, "")
        .replace(/\s*#+\s*$/, "")
        .replace(/[\\`*_~]/g, "")
        .replace(/^\$/, "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase()
    }
    l.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            l,
            o,
            u,
            d,
            y,
            x,
            w,
            I,
            k,
            v = (0, n.c)(38),
            { hostId: P, path: j, remotePluginSkill: A, remotePluginVersion: C, expectedTitle: S, enabled: E } = e,
            U = void 0 === E || E,
            N = (0, r.gh)(p.u),
            T = U && null != j,
            M = U && null == j && null != A
          v[0] !== P ? ((t = (0, g.hE)(P)), (v[0] = P), (v[1] = t)) : (t = v[1])
          let L = t,
            R = j ?? ""
          ;(v[2] !== P || v[3] !== R
            ? ((l = (0, c.Pk)({ path: R, hostId: P })), (v[2] = P), (v[3] = R), (v[4] = l))
            : (l = v[4]),
            v[5] !== T || v[6] !== l
              ? ((o = { ...l, enabled: T, networkMode: "always", staleTime: f.D.FIVE_MINUTES }),
                (v[5] = T),
                (v[6] = l),
                (v[7] = o))
              : (o = v[7]))
          let O = (0, a.I)(o),
            D = A?.remoteMarketplaceName,
            q = A?.remotePluginId,
            F = A?.skillName
          ;(v[8] !== P || v[9] !== D || v[10] !== q || v[11] !== F
            ? ((u = ["plugin-skill-markdown", P, D, q, F]),
              (v[8] = P),
              (v[9] = D),
              (v[10] = q),
              (v[11] = F),
              (v[12] = u))
            : (u = v[12]),
            v[13] !== P || v[14] !== A || v[15] !== N
              ? ((d = async () => {
                  if (null == A) throw Error("remote plugin skill markdown query requires a skill")
                  return (0, s.V)(N, P).sendRequest("plugin/skill/read", A)
                }),
                (v[13] = P),
                (v[14] = A),
                (v[15] = N),
                (v[16] = d))
              : (d = v[16]))
          let G = M && !L
          v[17] !== d || v[18] !== G || v[19] !== u
            ? ((y = { queryKey: u, queryFn: d, enabled: G, networkMode: "always", staleTime: f.D.FIVE_MINUTES }),
              (v[17] = d),
              (v[18] = G),
              (v[19] = u),
              (v[20] = y))
            : (y = v[20])
          let B = (0, a.I)(y),
            z = A ?? null,
            V = C ?? null
          v[21] !== P || v[22] !== z || v[23] !== V
            ? ((x = { hostId: P, skill: z, version: V }), (v[21] = P), (v[22] = z), (v[23] = V), (v[24] = x))
            : (x = v[24])
          let K = M && L
          v[25] !== K ? ((w = { enabled: K }), (v[25] = K), (v[26] = w)) : (w = v[26])
          let { data: Y, error: H, isPending: Q, refetch: W } = (0, r._U)(b, x, w),
            { data: $, error: X, isFetching: J } = B,
            Z = B.refetch
          ;(L && (($ = Y ?? void 0), (X = H), (Z = W), (J = M && Q)),
            null != j && (({ data: $, error: X, isFetching: J } = O), (Z = O.refetch)))
          let ee = $?.contents ?? void 0,
            et = ee ?? ""
          if (v[27] !== S || v[28] !== j || v[29] !== et) {
            let e = et.replace(/\r\n/g, "\n")
            ;((I = (function (e, { path: t, expectedTitle: l }) {
              let n = (function ({ path: e, expectedTitle: t }) {
                let l = new Set()
                t && l.add(_(t))
                let n = (function (e) {
                  if (!e) return null
                  let t = (0, m.Fd)(e).replace(/\/+$/, "").split("/").filter(Boolean),
                    l = t[t.length - 1]
                  if (!l) return null
                  if ("skill.md" === l.toLowerCase() && t.length > 1) return (0, i.l)(t[t.length - 2])
                  let n = l.replace(/\.[^/.]+$/, "")
                  return n ? (0, i.l)(n) : null
                })(e)
                return (n && l.add(_(n)), Array.from(l))
              })({ path: t, expectedTitle: l })
              if (0 === n.length) return e
              let a = e.split("\n"),
                r = 0
              for (; r < a.length && "" === a[r].trim();) r += 1
              if (r >= a.length) return e
              let s = a[r].trim()
              if (!/^#\s+/.test(s) || !n.includes(_(s))) return e
              for (r += 1; r < a.length && "" === a[r].trim();) r += 1
              return a.slice(r).join("\n")
            })((0, h.B)(e), { path: j, expectedTitle: S })),
              (v[27] = S),
              (v[28] = j),
              (v[29] = et),
              (v[30] = I))
          } else I = v[30]
          let el = I,
            en = X ? (X.message ?? X) : null,
            ea = L && null == j ? Y?.includedFiles : void 0,
            er = J && null == $
          return (
            v[31] !== en || v[32] !== ee || v[33] !== el || v[34] !== Z || v[35] !== ea || v[36] !== er
              ? ((k = { contents: ee, includedFiles: ea, markdown: el, isFetching: er, error: en, refetch: Z }),
                (v[31] = en),
                (v[32] = ee),
                (v[33] = el),
                (v[34] = Z),
                (v[35] = ea),
                (v[36] = er),
                (v[37] = k))
              : (k = v[37]),
            k
          )
        },
      },
    )
  },
}
//# sourceMappingURL=48569.ff72622de0.js.map
