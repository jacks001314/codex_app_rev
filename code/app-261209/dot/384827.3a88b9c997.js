export const __rspack_esm_ids = [384827]
export const __webpack_modules__ = {
  SgPg(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("JIuM"),
      r = a("LhhH"),
      l = a("ISnp")
    a.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            a = (0, i.c)(10),
            {
              avatarUrl: o,
              colorKey: d,
              fadeIn: c,
              initialsAppearance: u,
              loading: m,
              loadingFallback: p,
              muted: f,
              name: g,
              size: h,
            } = e,
            y = void 0 === h ? "md" : h,
            { isProfileVisible: x } = (0, l.D)(),
            { src: v, isError: b } = (0, s._w)(x ? o : null),
            w = x && (m || (null != o && null == v && !b)) ? p : void 0
          return (
            a[0] !== d ||
            a[1] !== c ||
            a[2] !== u ||
            a[3] !== p ||
            a[4] !== f ||
            a[5] !== g ||
            a[6] !== y ||
            a[7] !== v ||
            a[8] !== w
              ? ((t = (0, n.jsx)(r.e, {
                  alt: "",
                  colorKey: d,
                  fadeIn: c,
                  initialsAppearance: u,
                  fallback: w,
                  loadingFallback: p,
                  muted: f,
                  name: g,
                  size: y,
                  src: v,
                })),
                (a[0] = d),
                (a[1] = c),
                (a[2] = u),
                (a[3] = p),
                (a[4] = f),
                (a[5] = g),
                (a[6] = y),
                (a[7] = v),
                (a[8] = w),
                (a[9] = t))
              : (t = a[9]),
            t
          )
        },
      },
    )
  },
  dMTK(e, t, a) {
    function n(e, t) {
      return (
        (Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) - Date.UTC(t.getFullYear(), t.getMonth(), t.getDate())) /
        864e5
      )
    }
    function i(e, t) {
      let a = e.formatRelativeTime(t, "day", { numeric: "auto" })
      return e.locale.startsWith("en") ? a.charAt(0).toUpperCase() + a.slice(1) : a
    }
    a.d(
      t,
      {},
      {
        AR: function (e, t = Date.now()) {
          let a = null,
            n = !1
          return e.map((e) => {
            if (null == e) return ((a = null), (n = !0), null)
            let i = null
            for (let s of e)
              (s.breaksPreviousAdjacency && (a = null),
                null == i &&
                  (function ({ current: e, previous: t, isFirstUserTurn: a, nowMs: n }) {
                    return (
                      !1 !== e.opensExchange &&
                      null != e.sentAtMs &&
                      !!Number.isFinite(e.sentAtMs) &&
                      ((!!a && n - e.sentAtMs > 36e5) ||
                        (t?.role === "assistant" &&
                          null != t.sentAtMs &&
                          Number.isFinite(t.sentAtMs) &&
                          e.sentAtMs - t.sentAtMs > ("user" === e.role ? 36e5 : 6e5)))
                    )
                  })({ current: s, previous: a, isFirstUserTurn: "user" === s.role && !n, nowMs: t }) &&
                  (i = s.sentAtMs),
                (n = n || "user" === s.role),
                (a = s))
            return i
          })
        },
        a7: function (e, t, a) {
          let s = Math.max(n(a, t), 0),
            r = s >= 7
          return {
            date:
              s <= 1
                ? i(e, -s)
                : r
                  ? s <= 365
                    ? e.formatDate(t, { weekday: "short", month: "short", day: "numeric" })
                    : e.formatDate(t, { month: "short", day: "numeric", year: "numeric" })
                  : e.formatDate(t, { weekday: "long" }),
            time: e.formatTime(t, { hour: "numeric", minute: "2-digit" }),
            includeAt: r,
          }
        },
        f$: n,
        gE: i,
        mF: function (e) {
          return new Date(e.getFullYear(), e.getMonth(), e.getDate()).getTime()
        },
      },
    )
  },
  aEel(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("JyQW"),
      r = a("on57"),
      l = a("AApV"),
      o = a("To5n"),
      d = a("TjgH")
    let c = { outline: "border border-default bg-transparent", filled: "bg-surface-secondary", plain: "" },
      u = {
        stacked: { gap: "", content: "flex-col", heading: "", description: "" },
        inline: {
          gap: "gap-2",
          content: "items-center gap-3",
          heading: "w-28 shrink-0 sm:w-48",
          description: "min-w-0 flex-1 truncate text-start",
        },
      }
    function m(e) {
      let t,
        a,
        r,
        l,
        o,
        d,
        c,
        u,
        m = (0, i.c)(18)
      ;(m[0] !== e
        ? (({ disabled: t, onClick: a, onKeyDown: r, tooltip: o, ...l } = e),
          (m[0] = e),
          (m[1] = t),
          (m[2] = a),
          (m[3] = r),
          (m[4] = l),
          (m[5] = o))
        : ((t = m[1]), (a = m[2]), (r = m[3]), (l = m[4]), (o = m[5])),
        m[6] !== t || m[7] !== a || m[8] !== r
          ? ((d = t ? {} : { onClick: a, onKeyDown: r }), (m[6] = t), (m[7] = a), (m[8] = r), (m[9] = d))
          : (d = m[9]))
      let p = d
      m[10] !== t || m[11] !== p || m[12] !== a || m[13] !== l
        ? ((c =
            null != a || t
              ? (0, n.jsx)("div", {
                  ...l,
                  "aria-disabled": t || void 0,
                  role: "button",
                  tabIndex: 0,
                  onClick: p.onClick,
                  onKeyDown: p.onKeyDown,
                })
              : (0, n.jsx)("div", { ...l, tabIndex: -1 })),
          (m[10] = t),
          (m[11] = p),
          (m[12] = a),
          (m[13] = l),
          (m[14] = c))
        : (c = m[14])
      let f = c
      return (
        m[15] !== f || m[16] !== o
          ? ((u = null == o ? f : (0, n.jsx)(s.m, { content: o, children: f })), (m[15] = f), (m[16] = o), (m[17] = u))
          : (u = m[17]),
        u
      )
    }
    function p(e) {
      let t,
        a,
        s,
        d,
        p,
        g,
        h,
        y,
        x,
        v,
        b,
        w,
        _,
        C,
        I,
        N,
        j,
        A,
        S,
        M,
        k,
        D = (0, i.c)(101),
        {
          ref: T,
          icon: q,
          title: P,
          description: E,
          contentClassName: z,
          descriptionClassName: U,
          descriptionPlacement: O,
          badges: $,
          actions: R,
          actionsPlacement: B,
          trailing: F,
          disabled: L,
          onClick: W,
          tooltip: K,
          to: G,
          linkState: Q,
          iconContainer: Y,
          iconContainerVariant: H,
          iconPlacement: J,
          isHighlighted: V,
          presentation: Z,
          className: X,
        } = e,
        ee = void 0 !== L && L,
        et = void 0 === Y || Y,
        ea = void 0 === H ? "filled" : H,
        en = void 0 === J ? "outside" : J,
        ei = void 0 !== V && V,
        es = void 0 === Z ? "card" : Z,
        er = (0, l.useId)()
      D[0] !== W
        ? ((t = (e) => {
            W &&
              e.target === e.currentTarget &&
              ("Enter" === e.key || " " === e.key) &&
              (e.preventDefault(), e.currentTarget.click())
          }),
          (D[0] = W),
          (D[1] = t))
        : (t = D[1])
      let el = t,
        eo = "row" === es || "directory-row" === es,
        ed = "compact-row" === es,
        ec = (ed || "center" === (void 0 === B ? "top" : B)) && !!R,
        eu = u[void 0 === O ? "stacked" : O]
      if (
        D[2] !== R ||
        D[3] !== $ ||
        D[4] !== X ||
        D[5] !== z ||
        D[6] !== E ||
        D[7] !== U ||
        D[8] !== ee ||
        D[9] !== el ||
        D[10] !== ec ||
        D[11] !== q ||
        D[12] !== et ||
        D[13] !== ea ||
        D[14] !== en ||
        D[15] !== ed ||
        D[16] !== ei ||
        D[17] !== eo ||
        D[18] !== eu.content ||
        D[19] !== eu.description ||
        D[20] !== eu.gap ||
        D[21] !== eu.heading ||
        D[22] !== Q ||
        D[23] !== W ||
        D[24] !== es ||
        D[25] !== T ||
        D[26] !== P ||
        D[27] !== er ||
        D[28] !== G ||
        D[29] !== K
      ) {
        let e,
          t,
          i,
          l = ed
            ? {
                gap: "gap-4",
                icon: "size-13 rounded-2xl",
                actions: "max-w-1/2",
                title: "min-w-0 text-lg leading-6 wrap-break-word",
                description: "truncate text-suggestion-description",
                clamp: "",
              }
            : {
                gap: "gap-3",
                icon: eo ? "size-9 rounded-lg" : "size-10 rounded-lg",
                actions: "",
                title: "truncate",
                description: "text-sm leading-relaxed",
                clamp: "line-clamp-3",
              },
          u = null != G && "pointer-events-auto relative z-10"
        s = R
          ? (0, n.jsx)("div", { className: (0, r.A)("flex shrink-0 items-center", l.actions, u), children: R })
          : null
        let A = null
        ;(q &&
          (A = et
            ? (0, n.jsx)("span", {
                className: (0, r.A)("flex shrink-0 items-center justify-center", l.icon, c[ea]),
                children: ed
                  ? (0, n.jsx)("span", { className: "flex size-8 items-center justify-center", children: q })
                  : q,
              })
            : (0, n.jsx)("span", { className: "shrink-0", children: q })),
          D[46] !== el || D[47] !== W || D[48] !== G
            ? ((e = null == G ? { onClick: W, onKeyDown: el } : {}),
              (D[46] = el),
              (D[47] = W),
              (D[48] = G),
              (D[49] = e))
            : (e = D[49]))
        let S = e
        ;((a = m),
          (v = T),
          (b = null == G && ee),
          (w = K),
          D[50] !== X || D[51] !== ei || D[52] !== eo || D[53] !== W || D[54] !== es || D[55] !== G
            ? ((_ = (0, r.A)(
                "flex flex-col gap-2.5",
                null != G && "relative",
                {
                  catalog: "h-full min-h-40 rounded-2xl border border-default p-5 hover:bg-secondary-ghost-hover",
                  featured: "h-full rounded-xl bg-surface-secondary px-7 py-8 hover:bg-secondary-ghost-hover",
                  ranked: "min-h-24 rounded-xl px-3 py-4 hover:bg-secondary-ghost-hover",
                  related: "min-h-24 rounded-xl bg-surface px-3 py-4 hover:bg-secondary-ghost-hover",
                  row: "rounded-[var(--radius-token-row)]",
                  "compact-row": "min-h-14 w-full min-w-0 justify-center",
                  "directory-row": "rounded-2xl",
                  card: "border-border/40 rounded-2xl border p-2 hover:bg-text/5",
                }[es],
                eo &&
                  "min-h-[var(--height-token-row)] w-full min-w-0 justify-center px-[var(--padding-row-x)] py-[var(--padding-row-y)]",
                { "hover:bg-secondary-ghost-hover": eo && W, "bg-text/5": ei },
                W &&
                  "cursor-interaction outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset focus-visible:ring-offset-0",
                X,
              )),
              (D[50] = X),
              (D[51] = ei),
              (D[52] = eo),
              (D[53] = W),
              (D[54] = es),
              (D[55] = G),
              (D[56] = _))
            : (_ = D[56]),
          (C = ei ? "true" : void 0),
          (I = S.onClick),
          (N = S.onKeyDown),
          D[57] !== ee || D[58] !== Q || D[59] !== W || D[60] !== er || D[61] !== G
            ? ((j =
                null == G || ee
                  ? null
                  : (0, n.jsx)(o.N_, {
                      className:
                        "absolute inset-0 cursor-interaction rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:ring-inset",
                      "aria-labelledby": er,
                      to: G,
                      state: Q,
                      onClick: W,
                      onAuxClick: (e) => {
                        1 === e.button && W?.(e)
                      },
                    })),
              (D[57] = ee),
              (D[58] = Q),
              (D[59] = W),
              (D[60] = er),
              (D[61] = G),
              (D[62] = j))
            : (j = D[62]),
          (y = (0, r.A)(
            "flex",
            l.gap,
            null != G && "pointer-events-none",
            "catalog" === es ? "items-start" : "items-center",
            eu.gap,
          )),
          (x = "outside" === en ? A : null),
          (h = (0, r.A)("flex min-w-0 flex-1", ec && ["items-center", l.gap])),
          D[63] !== z || D[64] !== eu.content
            ? ((d = (0, r.A)("flex min-w-0 flex-1 justify-center gap-0.5", eu.content, z)),
              (D[63] = z),
              (D[64] = eu.content),
              (D[65] = d))
            : (d = D[65]))
        let M = ec || "inline" === en ? null : "justify-between"
        D[66] !== eu.heading || D[67] !== M
          ? ((t = (0, r.A)("flex min-w-0 items-center gap-2", eu.heading, M)),
            (D[66] = eu.heading),
            (D[67] = M),
            (D[68] = t))
          : (t = D[68])
        let k = "inline" === en ? A : null
        D[69] !== u || D[70] !== $
          ? ((i = $?.length
              ? (0, n.jsx)("div", { className: (0, r.A)("flex shrink-0 items-center gap-1", u), children: $.map(f) })
              : null),
            (D[69] = u),
            (D[70] = $),
            (D[71] = i))
          : (i = D[71])
        let O = (0, n.jsxs)("div", {
            className: "flex min-w-0 items-center gap-2",
            children: [
              (0, n.jsx)("div", {
                id: er,
                className: (0, r.A)(
                  "text-default",
                  l.title,
                  eo ? "text-[length:var(--detail-row-font-size,var(--text-base))]" : "font-medium",
                  "catalog" === es && "text-base font-semibold",
                ),
                children: P,
              }),
              i,
            ],
          }),
          B = ec ? null : s
        ;(D[72] !== t || D[73] !== k || D[74] !== O || D[75] !== B
          ? ((p = (0, n.jsxs)("div", { className: t, children: [k, O, B] })),
            (D[72] = t),
            (D[73] = k),
            (D[74] = O),
            (D[75] = B),
            (D[76] = p))
          : (p = D[76]),
          (g = E
            ? (0, n.jsx)("div", {
                className: (0, r.A)("text-secondary", l.description, eu.description, U ?? l.clamp),
                children: E,
              })
            : null),
          (D[2] = R),
          (D[3] = $),
          (D[4] = X),
          (D[5] = z),
          (D[6] = E),
          (D[7] = U),
          (D[8] = ee),
          (D[9] = el),
          (D[10] = ec),
          (D[11] = q),
          (D[12] = et),
          (D[13] = ea),
          (D[14] = en),
          (D[15] = ed),
          (D[16] = ei),
          (D[17] = eo),
          (D[18] = eu.content),
          (D[19] = eu.description),
          (D[20] = eu.gap),
          (D[21] = eu.heading),
          (D[22] = Q),
          (D[23] = W),
          (D[24] = es),
          (D[25] = T),
          (D[26] = P),
          (D[27] = er),
          (D[28] = G),
          (D[29] = K),
          (D[30] = a),
          (D[31] = s),
          (D[32] = d),
          (D[33] = p),
          (D[34] = g),
          (D[35] = h),
          (D[36] = y),
          (D[37] = x),
          (D[38] = v),
          (D[39] = b),
          (D[40] = w),
          (D[41] = _),
          (D[42] = C),
          (D[43] = I),
          (D[44] = N),
          (D[45] = j))
      } else
        ((a = D[30]),
          (s = D[31]),
          (d = D[32]),
          (p = D[33]),
          (g = D[34]),
          (h = D[35]),
          (y = D[36]),
          (x = D[37]),
          (v = D[38]),
          (b = D[39]),
          (w = D[40]),
          (_ = D[41]),
          (C = D[42]),
          (I = D[43]),
          (N = D[44]),
          (j = D[45]))
      D[77] !== d || D[78] !== p || D[79] !== g
        ? ((A = (0, n.jsxs)("div", { className: d, children: [p, g] })),
          (D[77] = d),
          (D[78] = p),
          (D[79] = g),
          (D[80] = A))
        : (A = D[80])
      let em = ec ? s : null
      return (
        D[81] !== h || D[82] !== A || D[83] !== em
          ? ((S = (0, n.jsxs)("div", { className: h, children: [A, em] })),
            (D[81] = h),
            (D[82] = A),
            (D[83] = em),
            (D[84] = S))
          : (S = D[84]),
        D[85] !== y || D[86] !== x || D[87] !== S || D[88] !== F
          ? ((M = (0, n.jsxs)("div", { className: y, children: [x, S, F] })),
            (D[85] = y),
            (D[86] = x),
            (D[87] = S),
            (D[88] = F),
            (D[89] = M))
          : (M = D[89]),
        D[90] !== a ||
        D[91] !== v ||
        D[92] !== b ||
        D[93] !== w ||
        D[94] !== _ ||
        D[95] !== C ||
        D[96] !== I ||
        D[97] !== N ||
        D[98] !== j ||
        D[99] !== M
          ? ((k = (0, n.jsxs)(a, {
              ref: v,
              disabled: b,
              tooltip: w,
              className: _,
              "data-search-result-active": C,
              onClick: I,
              onKeyDown: N,
              children: [j, M],
            })),
            (D[90] = a),
            (D[91] = v),
            (D[92] = b),
            (D[93] = w),
            (D[94] = _),
            (D[95] = C),
            (D[96] = I),
            (D[97] = N),
            (D[98] = j),
            (D[99] = M),
            (D[100] = k))
          : (k = D[100]),
        k
      )
    }
    function f(e, t) {
      return "string" == typeof e
        ? (0, n.jsx)(d.E, { variant: "outline", children: e }, e)
        : (0, n.jsx)("span", { className: "flex items-center", children: e }, t)
    }
    a.d(
      t,
      {},
      {
        D: p,
        i: function (e) {
          let t,
            a,
            s,
            r,
            l,
            o,
            d = (0, i.c)(12)
          ;(d[0] !== e
            ? (({ icon: t, iconBadge: a, ...s } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = s))
            : ((t = d[1]), (a = d[2]), (s = d[3])),
            d[4] !== t
              ? ((r = (0, n.jsx)("span", {
                  className:
                    "flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-default bg-surface",
                  children: t,
                })),
                (d[4] = t),
                (d[5] = r))
              : (r = d[5]))
          let c = r
          return (
            d[6] !== c || d[7] !== a
              ? ((l = a
                  ? (0, n.jsxs)("span", {
                      className: "relative flex",
                      children: [
                        c,
                        (0, n.jsx)("span", {
                          className: "absolute -right-1.5 -bottom-1.5 rounded-full bg-surface ring-1 ring-surface",
                          children: a,
                        }),
                      ],
                    })
                  : c),
                (d[6] = c),
                (d[7] = a),
                (d[8] = l))
              : (l = d[8]),
            d[9] !== s || d[10] !== l
              ? ((o = (0, n.jsx)(p, {
                  descriptionClassName: "line-clamp-1 text-codex-description",
                  ...s,
                  className: "group justify-center border-none text-base select-none",
                  actionsPlacement: "center",
                  iconContainer: !1,
                  icon: l,
                })),
                (d[9] = s),
                (d[10] = l),
                (d[11] = o))
              : (o = d[11]),
            o
          )
        },
      },
    )
  },
  Ciev(e, t, a) {
    a.d(t, { g: () => g })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("JyQW"),
      r = a("on57"),
      l = a("nucZ"),
      o = a("AApV"),
      d = a("ho10"),
      c = a("VsZQ"),
      u = a("Uokk"),
      m = a("T1PX"),
      p = a("V8uZ"),
      f = { cutStart: "cutStart-lekgbQ", xs: "xs-WSZoFg", sm: "sm-IrZY0n", md: "md-dATMy6", inline: "inline-ZFCOHN" }
    function g(e) {
      let t,
        a,
        g,
        x,
        v,
        b,
        w,
        _,
        C,
        I,
        N,
        j,
        A,
        S,
        M,
        k,
        D,
        T = (0, i.c)(66),
        {
          deferInitialFit: q,
          interactive: P,
          layout: E,
          maskOverlap: z,
          overflowSideOffset: U,
          people: O,
          totalCount: $,
          placeholder: R,
          size: B,
        } = e,
        F = void 0 !== q && q,
        L = void 0 === P || P,
        W = void 0 === E ? "fit" : E,
        K = void 0 !== z && z,
        G = void 0 === B ? "md" : B,
        Q = (0, c.A)(),
        Y = (0, m.I)(),
        H = void 0 === $ ? O.length : $,
        J = "fit" === W
      T[0] !== J || T[1] !== O ? ((t = J ? O.slice(0, 4) : O), (T[0] = J), (T[1] = O), (T[2] = t)) : (t = T[2])
      let V = t,
        [Z, X] = (0, o.useState)(V.length),
        ee = J ? Z : V.length,
        [et, ea] = (0, o.useState)(null),
        en = L ? "button" : "span",
        ei = null == H ? null : H - Math.min(ee, V.length)
      T[3] !== V.length || T[4] !== F || T[5] !== H
        ? ((a = (e) => {
            let t = e?.firstElementChild,
              a = e?.lastElementChild
            if (null == e || !(t instanceof HTMLElement) || !(a instanceof HTMLElement)) return
            a.style.minWidth = ""
            let n = 0,
              i = null == H || H > V.length,
              s = () => {
                ;((n = Math.max(n, a.offsetWidth)), (a.style.minWidth = `${n}px`))
                let s = Number.parseFloat(getComputedStyle(a).paddingInlineStart),
                  r = n - s
                t.style.paddingInlineEnd = i ? `${r}px` : ""
                let l = !i && t.clientWidth <= e.clientWidth,
                  o = l ? e.clientWidth : e.clientWidth - r,
                  d = "rtl" === getComputedStyle(e).direction,
                  c = 0,
                  u = 0
                for (let e of t.querySelectorAll("[data-facepile-avatar]")) {
                  if (!(e instanceof HTMLElement)) continue
                  let a = d ? t.clientWidth - e.offsetLeft : e.offsetLeft + e.offsetWidth
                  ;(l || a <= o) && ((c += 1), (u = a))
                }
                ;((a.style.insetInlineStart = `${Math.max(0, u - s)}px`), X(c))
              },
              r = F,
              l = new ResizeObserver(() => {
                r ? ((r = !1), (0, d.flushSync)(s)) : s()
              })
            return (l.observe(e), l.observe(t), l.observe(a), F || s(), () => l.disconnect())
          }),
          (T[3] = V.length),
          (T[4] = F),
          (T[5] = H),
          (T[6] = a))
        : (a = T[6])
      let es = a,
        er = J ? es : void 0,
        el = f[G]
      T[7] !== J || T[8] !== G || T[9] !== el
        ? ((g = (0, r.A)(
            "relative inline-flex min-w-0 items-center select-none",
            el,
            J ? ["overflow-hidden", "md" === G ? "max-w-32" : "max-w-28"] : f.inline,
          )),
          (T[7] = J),
          (T[8] = G),
          (T[9] = el),
          (T[10] = g))
        : (g = T[10])
      let eo = K || void 0
      ;(T[11] !== V || T[12] !== K || T[13] !== R || T[14] !== Y || T[15] !== ee
        ? ((x =
            0 === V.length && null != R
              ? (0, n.jsx)("span", {
                  className: "pointer-events-auto relative inline-flex shrink-0",
                  "data-facepile-avatar": !0,
                  children: R,
                })
              : V.map((e, t) =>
                  (0, n.jsx)(
                    l.P.span,
                    {
                      className: (0, r.A)(
                        "pointer-events-auto relative inline-flex shrink-0",
                        K && t > 0 && f.cutStart,
                      ),
                      "data-facepile-avatar": !0,
                      initial: null == R && { opacity: Y ? 1 : 0.9 },
                      animate: 0 === t ? "first" : "rest",
                      variants: { first: { opacity: Y ? 1 : [0.9, 1] }, rest: { opacity: 1 } },
                      transition: { type: "tween", duration: 0.15 * !Y, ease: p.Wu },
                      style: { visibility: t < ee ? void 0 : "hidden", zIndex: V.length - t },
                      "aria-hidden": t >= ee || void 0,
                      inert: t >= ee,
                      children: e.avatar,
                    },
                    e.id,
                  ),
                )),
          (T[11] = V),
          (T[12] = K),
          (T[13] = R),
          (T[14] = Y),
          (T[15] = ee),
          (T[16] = x))
        : (x = T[16]),
        T[17] !== x
          ? ((v = (0, n.jsx)("span", {
              className:
                "pointer-events-none relative isolate z-10 flex shrink-0 items-center -space-x-(--facepile-overlap)",
              children: x,
            })),
            (T[17] = x),
            (T[18] = v))
          : (v = T[18]))
      let ed = 0 !== ei && null != et
      ;(T[19] === Symbol.for("react.memo_cache_sentinel")
        ? ((b = (e) => ea(e ? "hover" : null)), (T[19] = b))
        : (b = T[19]),
        T[20] !== L
          ? ((w = L
              ? (e) => {
                  ;(e.preventDefault(), e.stopPropagation(), ea(y))
                }
              : void 0),
            (T[20] = L),
            (T[21] = w))
          : (w = T[21]))
      let ec = L ? 0 : void 0
      ;(T[22] !== O || T[23] !== ee ? ((_ = O.slice(ee).map(h)), (T[22] = O), (T[23] = ee), (T[24] = _)) : (_ = T[24]),
        T[25] !== ec || T[26] !== _
          ? ((C = (0, n.jsx)("div", {
              className: "flex max-h-64 flex-col gap-2 overflow-y-auto p-2",
              tabIndex: ec,
              children: _,
            })),
            (T[25] = ec),
            (T[26] = _),
            (T[27] = C))
          : (C = T[27]))
      let eu = L ? "button" : void 0
      ;(T[28] !== J || T[29] !== ei || T[30] !== G
        ? ((I = (0, r.A)(
            "pointer-events-auto z-0 cursor-interaction items-center justify-center rounded-full border border-default bg-surface text-secondary",
            J || 0 !== ei ? "inline-flex" : "hidden",
            J
              ? ["absolute", "md" === G ? "ps-1.5 pe-1" : "ps-1 pe-0.5"]
              : "-my-px ms-px shrink-0 self-stretch px-1 leading-none",
            "xs" === G && ["min-w-5 text-2xs", J && "h-5"],
            "sm" === G && ["min-w-6 text-xs", J && "h-6"],
            "md" === G && ["min-w-7 text-xs", J && "h-7"],
          )),
          (T[28] = J),
          (T[29] = ei),
          (T[30] = G),
          (T[31] = I))
        : (I = T[31]),
        T[32] !== L
          ? ((N = (e) => {
              L && ("Enter" === e.key || " " === e.key) && e.stopPropagation()
            }),
            (T[32] = L),
            (T[33] = N))
          : (N = T[33]),
        T[34] !== ei || T[35] !== Q
          ? ((j =
              null == ei
                ? Q.formatMessage({
                    id: "collaboratorFacepile.moreCollaborators",
                    defaultMessage: "More collaborators",
                  })
                : Q.formatMessage(
                    {
                      id: "collaboratorFacepile.morePeople",
                      defaultMessage: "{count, plural, one {# more person} other {# more people}}",
                    },
                    { count: ei },
                  )),
            (T[34] = ei),
            (T[35] = Q),
            (T[36] = j))
          : (j = T[36]))
      let em = 0 !== ei ? void 0 : "hidden"
      T[37] !== em ? ((A = { visibility: em }), (T[37] = em), (T[38] = A)) : (A = T[38])
      let ep = 0 === ei || void 0,
        ef = L && 0 !== ei ? 0 : void 0
      return (
        T[39] !== ei || T[40] !== H
          ? ((S =
              null == ei
                ? (0, n.jsx)(u.A, { id: "collaboratorFacepile.unknownOverflow", defaultMessage: "\u2026" })
                : (0, n.jsx)(u.A, {
                    id: "collaboratorFacepile.overflow",
                    defaultMessage: "+{count}",
                    values: { count: ei || H },
                  })),
            (T[39] = ei),
            (T[40] = H),
            (T[41] = S))
          : (S = T[41]),
        T[42] !== en ||
        T[43] !== eu ||
        T[44] !== I ||
        T[45] !== N ||
        T[46] !== j ||
        T[47] !== A ||
        T[48] !== ep ||
        T[49] !== ef ||
        T[50] !== S
          ? ((M = (0, n.jsx)(en, {
              type: eu,
              className: I,
              onKeyDown: N,
              "aria-label": j,
              style: A,
              "aria-hidden": ep,
              tabIndex: ef,
              children: S,
            })),
            (T[42] = en),
            (T[43] = eu),
            (T[44] = I),
            (T[45] = N),
            (T[46] = j),
            (T[47] = A),
            (T[48] = ep),
            (T[49] = ef),
            (T[50] = S),
            (T[51] = M))
          : (M = T[51]),
        T[52] !== L || T[53] !== U || T[54] !== ed || T[55] !== w || T[56] !== C || T[57] !== M
          ? ((k = (0, n.jsx)(s.m, {
              open: ed,
              onOpenChange: b,
              interactive: L,
              onClick: w,
              side: "bottom",
              sideOffset: U,
              align: "end",
              content: C,
              children: M,
            })),
            (T[52] = L),
            (T[53] = U),
            (T[54] = ed),
            (T[55] = w),
            (T[56] = C),
            (T[57] = M),
            (T[58] = k))
          : (k = T[58]),
        T[59] !== W || T[60] !== g || T[61] !== eo || T[62] !== v || T[63] !== k || T[64] !== er
          ? ((D = (0, n.jsxs)(
              "span",
              { ref: er, className: g, "data-facepile": !0, "data-mask-avatar-overlap": eo, children: [v, k] },
              W,
            )),
            (T[59] = W),
            (T[60] = g),
            (T[61] = eo),
            (T[62] = v),
            (T[63] = k),
            (T[64] = er),
            (T[65] = D))
          : (D = T[65]),
        D
      )
    }
    function h(e) {
      return (0, n.jsxs)(
        "div",
        {
          className: "flex items-center gap-2",
          children: [e.avatar, (0, n.jsx)("span", { className: "text-sm text-default", children: e.label })],
        },
        e.id,
      )
    }
    function y(e) {
      return "click" === e ? null : "click"
    }
  },
  BrP7(e, t, a) {
    a.d(t, { t: () => N })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("s3Uq"),
      r = a("on57"),
      l = a("HgnK"),
      o = a("nucZ"),
      d = a("AApV"),
      c = a("UxN3"),
      u = a("L8Yo"),
      m = a("Fx3v"),
      p = a("hZax"),
      f = a("v2mk"),
      g = a("ygO2")
    let h = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function y(e) {
      let t,
        a,
        s,
        l,
        o,
        d,
        c,
        u,
        m,
        p,
        f,
        y,
        x = (0, i.c)(26)
      x[0] !== e
        ? (({ children: t, icon: a, size: l, surface: o, labelVisibility: d, ...s } = e),
          (x[0] = e),
          (x[1] = t),
          (x[2] = a),
          (x[3] = s),
          (x[4] = l),
          (x[5] = o),
          (x[6] = d))
        : ((t = x[1]), (a = x[2]), (s = x[3]), (l = x[4]), (o = x[5]), (d = x[6]))
      let v = void 0 === o ? "elevated" : o,
        b = void 0 === d ? "visible" : d,
        w = "large" === l && "visible" === b && "pb-1.5"
      x[7] !== w ? ((c = (0, r.A)("group/labeled-icon flex-col gap-1.5", w)), (x[7] = w), (x[8] = c)) : (c = x[8])
      let _ = "elevated" === v ? "border shadow-xs" : "border-hairline",
        C = h[l]
      ;(x[9] !== _ || x[10] !== C.icon
        ? ((u = (0, r.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            _,
            C.icon,
          )),
          (x[9] = _),
          (x[10] = C.icon),
          (x[11] = u))
        : (u = x[11]),
        x[12] !== a || x[13] !== u
          ? ((m = (0, n.jsx)("span", { className: u, children: a })), (x[12] = a), (x[13] = u), (x[14] = m))
          : (m = x[14]))
      let I = "hidden" === b ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        N = "visible" === b && h[l].caption
      return (
        x[15] !== N || x[16] !== I ? ((p = (0, r.A)(I, N)), (x[15] = N), (x[16] = I), (x[17] = p)) : (p = x[17]),
        x[18] !== t || x[19] !== p
          ? ((f = (0, n.jsx)("span", { className: p, children: t })), (x[18] = t), (x[19] = p), (x[20] = f))
          : (f = x[20]),
        x[21] !== s || x[22] !== f || x[23] !== c || x[24] !== m
          ? ((y = (0, n.jsxs)(g.$, {
              ...s,
              className: c,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [m, f],
            })),
            (x[21] = s),
            (x[22] = f),
            (x[23] = c),
            (x[24] = m),
            (x[25] = y))
          : (y = x[25]),
        y
      )
    }
    let x = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      v = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${x} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      b = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      w = {
        ...v,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${b} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      _ = {
        ...v,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      C = {
        ...v,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      I = {
        text: {
          ...v,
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
        toolbar: v,
        settings: { ...v, tabButtonClassName: `${x} button-toolbar` },
        search: {
          ...v,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ...v,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ...v,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${v.tabButtonClassName} ring-inset`,
        },
        pill: {
          ...v,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ...v, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: w,
        searchFilter: {
          ...w,
          tabButtonClassName: `${b} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...C, tabButtonClassName: `${C.tabButtonClassName} px-4` },
        sectionFilter: {
          ...w,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${b} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...w,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${b} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ...v,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: C,
        directory: {
          ...v,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: _,
        segmentedPillMuted: {
          ..._,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ..._,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ...v,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ...v, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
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
        a,
        l,
        o = (0, i.c)(45),
        {
          tabs: h,
          selectedKey: x,
          onSelect: v,
          onTabClick: b,
          onTabHover: w,
          onTabLeave: _,
          className: C,
          fill: N,
          scrollable: S,
          tabListRef: M,
          variant: k,
          ariaLabel: D,
          ariaLabelledBy: T,
          activationMode: q,
          animateSelection: P,
          dividerBefore: E,
        } = e,
        z = void 0 !== N && N,
        U = void 0 !== S && S,
        O = void 0 === k ? "segmented" : k,
        $ = void 0 === q ? "automatic" : q,
        R = void 0 !== P && P,
        B = (0, d.useId)(),
        F = I[O]
      o[0] !== O ? ((t = (0, f.E)(O, "inset", "choice")), (o[0] = O), (o[1] = t)) : (t = o[1])
      let L = t,
        W = (0, p.Zj)(!L && "icon" !== O && "text-secondary" === F.unselectedTextClassName && "2200939124")
      o[2] !== R || o[3] !== O
        ? ((a = R && (0, f.E)(O, "segmentedPill", "segmentedPillMuted")), (o[2] = R), (o[3] = O), (o[4] = a))
        : (a = o[4])
      let K = a,
        G = K ? "text-default font-medium" : F.selectedClassName
      if (
        o[5] !== $ ||
        o[6] !== K ||
        o[7] !== D ||
        o[8] !== T ||
        o[9] !== C ||
        o[10] !== E ||
        o[11] !== z ||
        o[12] !== v ||
        o[13] !== b ||
        o[14] !== w ||
        o[15] !== _ ||
        o[16] !== F.closeButtonClassName ||
        o[17] !== F.itemClassName ||
        o[18] !== F.listClassName ||
        o[19] !== F.segmentedEdges ||
        o[20] !== F.selectionIndicator ||
        o[21] !== F.tabButtonClassName ||
        o[22] !== F.textSizeClassName ||
        o[23] !== F.unselectedClassName ||
        o[24] !== F.unselectedTextClassName ||
        o[25] !== U ||
        o[26] !== G ||
        o[27] !== x ||
        o[28] !== B ||
        o[29] !== M ||
        o[30] !== h ||
        o[31] !== W ||
        o[32] !== L ||
        o[33] !== O
      ) {
        let e,
          t,
          a = (0, r.A)(W ? "text-tertiary" : F.unselectedTextClassName, F.unselectedClassName),
          i = L ? g.$ : "button"
        ;(o[35] !== C || o[36] !== z || o[37] !== F.listClassName || o[38] !== U
          ? ((e = (0, r.A)(F.listClassName, { "w-full": z, "hide-scrollbar overflow-x-auto overflow-y-hidden": U }, C)),
            (o[35] = C),
            (o[36] = z),
            (o[37] = F.listClassName),
            (o[38] = U),
            (o[39] = e))
          : (e = o[39]),
          o[40] !== $ || o[41] !== v || o[42] !== U || o[43] !== h
            ? ((t = (e) => {
                let t
                if ((0, m.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let a = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  n = a.findIndex((t) => t === e.target)
                if (n < 0 || 0 === a.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let i = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? a.length - 1
                      : (n + (e.key === (i ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + a.length) % a.length),
                  a[t]?.focus(),
                  U && a[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let s = h[t]
                null != s && "automatic" === $ && v(s.key, e.timeStamp)
              }),
              (o[40] = $),
              (o[41] = v),
              (o[42] = U),
              (o[43] = h),
              (o[44] = t))
            : (t = o[44]),
          (l = (0, n.jsx)("div", {
            ref: M,
            role: "tablist",
            tabIndex: -1,
            "aria-label": D,
            "aria-labelledby": T,
            className: e,
            onWheel: U ? j : void 0,
            onKeyDown: t,
            children: h.map((e, t) => {
              let l,
                o,
                d = e.key === x,
                m = d ? G : a,
                p = 0 === t,
                f = t === h.length - 1,
                g = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": d,
                  tabIndex: d || (null == x && p) ? 0 : -1,
                  onPointerEnter: null == w ? void 0 : () => w(e.key),
                  onPointerLeave: _,
                  onClick: (t) => {
                    ;((d && "manual" !== $) || v(e.key, t.timeStamp), b?.(e.key))
                  },
                }
              return (
                "inset" === O
                  ? ((l = d ? "segmentedInsetSelected" : "ghost"), (o = "compact"))
                  : "choice" === O && ((l = d ? "choiceSelected" : "outlineGhost"), (o = "dialogAction")),
                (0, n.jsxs)(
                  "div",
                  {
                    className: (0, r.A)("relative flex min-w-0 items-center", F.itemClassName, {
                      "flex-1": z,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      p || e.key !== E
                        ? null
                        : (0, n.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === O
                        ? (0, n.jsx)(y, { ...g, icon: e.icon, size: "large", children: e.name })
                        : (0, n.jsxs)(i, {
                            ...g,
                            className: (0, r.A)(
                              { "min-w-0 flex-1 justify-center": z, "relative isolate": K },
                              !L && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                F.textSizeClassName ?? "text-sm",
                                F.tabButtonClassName,
                                "browse" === O && (e.iconOnly && !z ? "w-9 justify-center" : "px-4"),
                                U && "ring-inset",
                                F.segmentedEdges && p && "rounded-l-md",
                                F.segmentedEdges && f && "rounded-r-md",
                                "browse" === O && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", d && "ring-1 ring-border-strong"]
                                  : m,
                              ],
                            ),
                            color: l,
                            radius: "choice" === O ? "full" : void 0,
                            size: o,
                            children: [
                              K && d ? (0, n.jsx)(A, { layoutId: B }) : null,
                              null != e.icon
                                ? (0, n.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || z
                                ? (0, n.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === F.selectionIndicator && d
                        ? (0, n.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, n.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, r.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              F.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, n.jsx)(c.bF, {
                              "aria-hidden": !1,
                              asset16: s.Q,
                              legacyIcon: u.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      F.segmentedEdges && !f
                        ? (0, n.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (o[5] = $),
          (o[6] = K),
          (o[7] = D),
          (o[8] = T),
          (o[9] = C),
          (o[10] = E),
          (o[11] = z),
          (o[12] = v),
          (o[13] = b),
          (o[14] = w),
          (o[15] = _),
          (o[16] = F.closeButtonClassName),
          (o[17] = F.itemClassName),
          (o[18] = F.listClassName),
          (o[19] = F.segmentedEdges),
          (o[20] = F.selectionIndicator),
          (o[21] = F.tabButtonClassName),
          (o[22] = F.textSizeClassName),
          (o[23] = F.unselectedClassName),
          (o[24] = F.unselectedTextClassName),
          (o[25] = U),
          (o[26] = G),
          (o[27] = x),
          (o[28] = B),
          (o[29] = M),
          (o[30] = h),
          (o[31] = W),
          (o[32] = L),
          (o[33] = O),
          (o[34] = l))
      } else l = o[34]
      return l
    }
    function j(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function A(e) {
      let t,
        a,
        s = (0, i.c)(5),
        { layoutId: r } = e,
        d = 0.25 * !(0, l.I)()
      return (
        s[0] !== d ? ((t = { type: "spring", duration: d, bounce: 0 }), (s[0] = d), (s[1] = t)) : (t = s[1]),
        s[2] !== r || s[3] !== t
          ? ((a = (0, n.jsx)(o.P.span, {
              "aria-hidden": !0,
              layoutId: r,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (s[2] = r),
            (s[3] = t),
            (s[4] = a))
          : (a = s[4]),
        a
      )
    }
  },
  aNYY(e, t, a) {
    var n = a("RqCy"),
      i = a("kjzf"),
      s = a("c7eY"),
      r = a.n(s),
      l = a("i5ac"),
      o = a.n(l),
      d = a("fo2r"),
      c = a("meUz"),
      u = a("WzCE"),
      m = a("ASxG"),
      p = a("fDv2"),
      f = a("SPnB"),
      g = a("Ro2M"),
      h = a("BCjz"),
      y = a("Kwur"),
      x = a("dMTK"),
      v = a("ReGc"),
      b = a("OWtl"),
      w = a("tSEg"),
      _ = a("JYRT"),
      C = a("OMIV"),
      I = a("O666"),
      N = a("Nwp9"),
      j = a("eShZ"),
      A = a("kzhd"),
      S = a("TjnS"),
      M = a("TYK1"),
      k = a("mRSS")
    let D = (0, N.m3)(
        "dot-activity-sort-preferences",
        {},
        { coerceStoredValue: (e) => m.g1P(m.YjP(), m.zMY()).safeParse(e).data ?? {} },
      ),
      T = (0, n.Ee)(b.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(f.chatGptAuthenticatedAccountId$),
            a = t(f.chatGptAuthenticatedUserId$),
            n = t(v.a).data?.chatGptApiBaseUrl ?? "https://chatgpt.com"
          return null == e || null == a ? null : JSON.stringify([e, a, n])
        }),
      ),
      q = (0, n.Q8)(w.GD, (e, t, { get: a }) => {
        let n = a(I.H$, {
            layer: "3923245465",
            parameter: "default_sort_by_status",
            defaultValue: !0,
            disableExposureLog: !0,
          }),
          i = a(I.$Q, "3923245465")
        return e.derived$(null, () => ({ byStatus: n, layer: i }))
      }),
      P = (0, n.Q8)(w.GD, (e, { showingTopics: t }, { get: a }) =>
        e.derived$(null, () => {
          if (!a(C.JW, "1975332831")) return null
          let e = a(T)
          if (null == e) return null
          let n = a(D)[e]
          if (null != n) return n ? "status" : "date"
          let { byStatus: i, layer: s } = a(q, e)
          return (t && a(J) && s?.get("default_sort_by_status", !0), i ? "status" : "date")
        }),
      ),
      E = ["needs_attention", "in_progress", "completed"]
    function z(e) {
      return "failed" === e ? "needs_attention" : "complete" === e ? "completed" : e
    }
    function U(e) {
      return e.automation_ids ?? (null == e.automation_id ? [] : [e.automation_id])
    }
    function O(e, t) {
      let a = t.filter((e) => "hide_scheduled" !== e)
      return 0 === a.length || a.includes(z(e))
    }
    let $ = m.vkY(
        (e) => {
          switch (e) {
            case "active":
              return "in_progress"
            case "inactive":
              return "complete"
            case "blocked":
              return "needs_attention"
            default:
              return e
          }
        },
        m.k5n(["in_progress", "complete", "needs_attention", "failed"]),
      ),
      R = p.w$({ offset: !0 })
    function B(e, t) {
      return (0, u.$)(R.parse(e.last_meaningful_update_time), R.parse(t.last_meaningful_update_time))
    }
    function F(e, t) {
      let a = B(t, e)
      return 0 !== a || e.id === t.id ? a : e.id > t.id ? -1 : 1
    }
    function L(e, t) {
      return E.indexOf(z(e.status)) - E.indexOf(z(t.status)) || F(e, t)
    }
    let W = m.Ikc({
        type: m.euz("calpico-dot-activity-topic-updated"),
        payload: m.Ikc({
          tbo_id: m.YjP(),
          topic_id: m.YjP(),
          status: $,
          is_shimmering: m.zMY().optional(),
          last_meaningful_update_time: R,
        }),
      }),
      K = (0, d.bD)(b.u, (e) => new Map(), void 0, { autoDispose: !0 }),
      G = (0, d.i1)(b.u, ({ tboId: e, topic: t }, { get: a }) => {
        let n = a(f.chatGptAuthenticatedAccountId$),
          i = a(f.chatGptAuthenticatedUserId$)
        if (null != t && null != n && null != i) return ey(t, a(K, { accountId: n, userId: i, tboId: e }).get(t.id))
      }),
      Q = (0, d.un)(b.u, ({ get: e }) => e(k.Th) && e(C.JW, "2072018207")),
      Y = (0, d.un)(
        b.u,
        ({ get: e }) => e(Q) && e(C.JW, "1362445632") && (e(C.JW, "3386841044") || e(C.JW, "3900559664")),
      ),
      H = (0, d.un)(b.u, ({ get: e }) => e(Y) && e(C.JW, "454631974")),
      J = (0, d.SZ)(b.u, !1, ({ set: e }) => {
        let t = () => e(!document.hidden)
        return (
          document.addEventListener("visibilitychange", t),
          t(),
          () => document.removeEventListener("visibilitychange", t)
        )
      })
    function V(e, t) {
      return (0, h.uy)(
        "calpico-chatgpt-messaging",
        () =>
          y.Request.safeGet("/celsius/ws/user", {
            additionalHeaders: { [c.zBc]: e },
            expectedIdentity: { accountId: e, userId: t },
          }).then((e) => e.websocket_url),
        JSON.stringify([e, t]),
      )
    }
    function Z(e, t) {
      return t.flatMap((t) =>
        e
          .getQueryCache()
          .findAll(t)
          .flatMap((e) => ("idle" !== e.state.fetchStatus && null != e.promise ? [e.promise] : [])),
      )
    }
    function X(e, t, a) {
      let n,
        i = new Set(),
        s = !0,
        r = async () => {
          if (!s) return
          let n = t([...i]),
            l = Z(e, n)
          if (l.length) return (await Promise.allSettled(l), r())
          ;(i.clear(),
            a?.(),
            s && (await Promise.allSettled(n.map((t) => e.invalidateQueries(t, { cancelRefetch: !1 })))))
        },
        l = () => {
          s &&
            null == n &&
            i.size &&
            (n = setTimeout(() => {
              r().finally(() => {
                ;((n = void 0), l())
              })
            }, 250))
        }
      return {
        refresh: (e) => {
          ;(i.add(e), l())
        },
        stop: () => {
          ;((s = !1), clearTimeout(n))
        },
      }
    }
    let ee = (0, d.A4)(
        b.u,
        (e) => void 0,
        (e, { get: t, scope: a }) => {
          let n,
            i = t(Q) && t(J),
            s = t(f.chatGptAuthenticatedAccountId$),
            r = t(f.chatGptAuthenticatedUserId$)
          if (!i || null == e || null == s || null == r) return
          let l = { accountId: s, userId: r, tboId: e },
            o = ["dot-activity", s, r, e],
            d = { queryKey: ["dot-activity-automation", s, r, e], type: "active" },
            c = !0,
            { refresh: u, stop: m } = X(
              a.queryClient,
              (e) => [
                {
                  queryKey: o,
                  predicate: (t) =>
                    e.some(
                      (e) =>
                        null == e ||
                        (function (e, t) {
                          if ("page-sources" === e.queryKey[4]) {
                            let { data: a } = e.state
                            return null == a || ("object" == typeof a && "id" in a && a.id === t)
                          }
                          return "topics" === e.queryKey[4] || e.queryKey[5] === t
                        })(t, e),
                    ),
                },
                d,
              ],
              () => {
                let e = n
                ;((n = void 0),
                  e?.size &&
                    a.set(K, l, (t) => {
                      let a = new Map([...t].filter(([t, a]) => e.get(t) !== a))
                      return a.size === t.size ? t : a
                    }))
              },
            ),
            p = () => {
              if (!c) return
              n = a.resolve(K, l).latest()
              let e = a.queryClient.getQueryCache()
              ;(n?.size ||
                e.find({
                  queryKey: o,
                  exact: !1,
                  predicate: ({ state: e }) => "pending" !== e.status || "idle" !== e.fetchStatus,
                }) ||
                e.find({ ...d, exact: !1 })) &&
                u()
            },
            g = V(s, r),
            h = [
              g.onMessage((t) => {
                let n = W.safeParse(t)
                if (!c || !n.success || n.data.payload.tbo_id !== e) return
                let i = n.data.payload,
                  s = ea(a, e, i.topic_id),
                  r = a.get(et, e)
                ;(a.set(K, l, (e) => {
                  let t = e.get(i.topic_id)
                  if (null != t && B(t, i) > 0) return e
                  let a = (t?.topicAccess === r ? t.topic : void 0) ?? (s && z(s.status) !== z(i.status) ? s : void 0)
                  return new Map(e).set(i.topic_id, { ...i, ...(a ? { topic: a, topicAccess: r } : {}) })
                }),
                  u(i.topic_id))
              }),
              g.onSubscribed(p),
              g.onDisconnect(p),
              g.onPotentialMissedMessages(p),
              g.retainSubscription(),
            ]
          return () => {
            for (let e of ((c = !1), m(), h)) e()
            ;(a.set(K, l, (e) => (0 === e.size ? e : new Map())), a.queryClient.cancelQueries({ queryKey: o }))
          }
        },
        { autoDispose: !0 },
      ),
      et = (0, d.i1)(b.u, (e, { get: t }) => {
        if (null == e) return null
        let a = t(M.jC, e, { enabled: !1 }).data
        return a?.scope !== "shared" ? null : (0, S.bH)(a) ? "owner" : "viewer"
      })
    function ea(e, t, a) {
      let n = e.get(f.chatGptAuthenticatedAccountId$),
        i = e.get(f.chatGptAuthenticatedUserId$)
      if (null == n || null == i) return
      let s = e.get(et, t),
        r = e.get(K, { accountId: n, userId: i, tboId: t }).get(a),
        l = o()(
          e.queryClient
            .getQueriesData({
              queryKey: ["dot-activity", n, i, t, "topics"],
              predicate: ({ queryKey: e }) => ("owner" === e[5] || "viewer" === e[5] ? e[5] : null) === s,
            })
            .flatMap(([, e]) => e?.pages.flatMap((e) => e.data) ?? [])
            .map(eg)
            .sort(F),
          "id",
        ),
        d =
          l.find(({ id: e }) => e === a) ??
          eh(l).find(({ id: e }) => e === a) ??
          (r?.topicAccess === s ? r.topic : void 0)
      return d && ey(d, r)
    }
    let en = (0, d.N3)(
      b.u,
      ({ tboId: e, filters: t = [], sort: a = "date", latestOnly: n = !1 }, { get: s, scope: r }) => {
        let l = s(Q) && s(J),
          d = s(f.chatGptAuthenticatedAccountId$),
          u = s(f.chatGptAuthenticatedUserId$)
        s(ee, e)
        let m = null != d && null != u && null != e ? { accountId: d, userId: u, tboId: e } : null,
          p = null == m ? null : s(K, m),
          g = s(et, e),
          h = [...new Set(t)].sort(),
          x = h.filter((e) => "hide_scheduled" !== e),
          v = h.includes("hide_scheduled"),
          b = "status" === a && x.includes("needs_attention") && x.includes("in_progress"),
          w = [
            "dot-activity",
            d,
            u,
            e,
            "topics",
            ...(g ? [g] : []),
            ...(h.length > 0 ? [h] : []),
            ...(n ? ["latest"] : []),
            ...("status" === a ? ["status"] : []),
          ]
        return {
          queryKey: w,
          enabled: l && null != m,
          initialPageParam: null,
          getNextPageParam: (e) => e.next_cursor,
          select: (e) => {
            let t = b && ei(e.pages),
              n = o()(
                [
                  ...e.pages.flatMap((e) => e.data.map(eg)),
                  ...(x.length > 0
                    ? [...(p?.values() ?? [])].flatMap((e) => (e.topic && e.topicAccess === g ? [e.topic] : []))
                    : []),
                ]
                  .map((e) => ey(e, p?.get(e.id)))
                  .sort(F),
                "id",
              ).filter(
                (e) =>
                  (!h.includes("hide_scheduled") || !(U(e).length > 0)) &&
                  O(e.status, h) &&
                  (!t || "in_progress" !== e.status),
              )
            return eh("status" === a ? n.sort(L) : n)
          },
          queryFn:
            null == m
              ? i.hT
              : async ({ pageParam: t, signal: i }) => {
                  try {
                    let e = t,
                      s = 0
                    for (;;) {
                      let l = Date.now(),
                        o = await y.Request.safeGet("/tbo/{tbo_id}/activity/topics", {
                          parameters: {
                            path: { tbo_id: m.tboId },
                            query: {
                              cursor: e,
                              limit: n ? 1 : 25,
                              include_computer_use: !0,
                              ...(x.length > 0 ? { filter: x } : {}),
                              ...(v ? { scheduled: !1 } : {}),
                              ...("status" === a ? { sort: a } : {}),
                            },
                          },
                          additionalHeaders: { [c.zBc]: m.accountId },
                          expectedIdentity: { accountId: m.accountId, userId: m.userId },
                          signal: i,
                        })
                      if (
                        (i.throwIfAborted(), n && 0 === o.data.length && null != o.next_cursor && o.next_cursor !== e)
                      ) {
                        e = o.next_cursor
                        continue
                      }
                      s += 1
                      let d = r.queryClient.getQueryData(w),
                        u = new Map(
                          d?.pages
                            .flatMap((e) => e.data)
                            .sort(B)
                            .map((e) => [e.id, e]),
                        ),
                        p = (e) => {
                          let t = u.get(e.id)
                          return null != t && B(t, e) > 0
                            ? t
                            : e.scheduled_next_run_at
                              ? { ...e, scheduleReadAt: l }
                              : e
                        },
                        f = o.data.map(p)
                      if (!v || f.some((e) => 0 === U(e).length) || null == o.next_cursor || s >= 5) {
                        if (null == t && x.length > 0) {
                          let e = b && ei([o]),
                            t = new Map(
                              [...r.get(K, m)].filter(
                                ([t, a]) =>
                                  O(a.status, x) && (!e || "in_progress" !== a.status) && !f.some((e) => e.id === t),
                              ),
                            ),
                            a = await (async function (e, t, a) {
                              let n = [],
                                i = null
                              for (; t.size > 0;) {
                                let s = await y.Request.safeGet("/tbo/{tbo_id}/activity/topics", {
                                  parameters: {
                                    path: { tbo_id: e.tboId },
                                    query: { cursor: i, limit: 100, include_computer_use: !0 },
                                  },
                                  additionalHeaders: { [c.zBc]: e.accountId },
                                  expectedIdentity: { accountId: e.accountId, userId: e.userId },
                                  signal: a,
                                })
                                for (let e of (a.throwIfAborted(), s.data)) t.delete(e.id) && n.push(e)
                                if (null == s.next_cursor) break
                                i = s.next_cursor
                              }
                              return n
                            })(m, t, i)
                          return (
                            t.size > 0 &&
                              r.set(K, m, (e) => {
                                let a = new Map(e)
                                for (let [e, n] of t) a.get(e) === n && a.delete(e)
                                return a.size === e.size ? e : a
                              }),
                            { ...o, data: [...f, ...a.map(p)] }
                          )
                        }
                        return { ...o, data: f }
                      }
                      e = o.next_cursor
                    }
                  } catch (t) {
                    if (!i.aborted && (0, A.BB)(t)) {
                      let t = r.queryClient.getQueryCache().find({ queryKey: w, exact: !0 }),
                        a = ["dot-activity", d, u, e, "topics"]
                      ;(await r.queryClient.cancelQueries({ queryKey: a, predicate: (e) => e !== t }),
                        r.set(K, m, (e) => (0 === e.size ? e : new Map())),
                        eu(r, a))
                    }
                    throw t
                  }
                },
          staleTime: 1 / 0,
          refetchOnMount: !0,
          retry: !1,
          refetchOnWindowFocus: !1,
          refetchOnReconnect: !1,
        }
      },
    )
    function ei(e) {
      return e.at(-1)?.next_cursor != null && !e.some((e) => e.data.some((e) => "in_progress" === $.parse(e.status)))
    }
    let es = m
        .aig()
        .int()
        .transform((e) => Math.min(100, Math.max(1, e)))
        .optional()
        .catch(void 0),
      er = (0, d.un)(b.u, ({ get: e }) => {
        let t = e(_.X, "3094377597")?.value,
          a = es.parse(t?.max_activity_items)
        return { initialLimit: a ?? 3, firstPageSize: a ?? 20, pageSize: es.parse(t?.page_activity_items) ?? 5 }
      }),
      el = (0, d.N3)(
        b.u,
        (
          { tboId: e, topicId: t, includeSources: a, automationId: n, fullHistory: s, widenFirstPage: l },
          { get: o, scope: d },
        ) => {
          let m = o(Q) && o(J),
            p = o(f.chatGptAuthenticatedAccountId$),
            g = o(f.chatGptAuthenticatedUserId$)
          o(ee, e)
          let h = o(et, e),
            x = s ? { firstPageSize: 50, pageSize: 50 } : o(er),
            v = l ? Math.max(20, x.firstPageSize) : x.firstPageSize,
            b = a && o(H),
            w = [
              "dot-activity",
              p,
              g,
              e,
              "items",
              t,
              ...(h ? [h] : []),
              ...(a ? ["message-sources"] : []),
              ...(b ? ["external-messages"] : []),
              ...(s ? ["full-history"] : []),
              ...(null != n ? ["automation", n] : []),
            ]
          return {
            queryKey: w,
            enabled: m && null != p && null != g,
            initialPageParam: null,
            getNextPageParam: (e) => e.next_cursor,
            select: (e) => ({
              needsWiderPage: e.pages[0]?.next_cursor != null && (e.pages[0].requestedSize ?? v) < v,
              metadata: e.pages[0]?.metadata,
              originSlackPermalink: e.pages[0]?.origin_slack_permalink,
              hasVisibleMessages: e.pages[0]?.has_visible_messages === !0,
              schedule: e.pages[0]?.scheduled_cadence_detail_label === void 0 ? void 0 : e.pages[0],
              items: r()([...eo(e).values()], [(e) => Date.parse(e.created_at), "id"], ["desc", "asc"]),
            }),
            queryFn:
              null == p || null == g
                ? i.hT
                : async ({ pageParam: n, signal: i }) => {
                    try {
                      let s = Date.now(),
                        r = await y.Request.safeGet("/tbo/{tbo_id}/activity/topics/{topic_id}/items", {
                          parameters: {
                            path: { tbo_id: e, topic_id: t },
                            query: {
                              cursor: n,
                              limit: null == n ? v : x.pageSize,
                              ...(a && { include_message_sources: !0 }),
                            },
                          },
                          additionalHeaders: {
                            [c.zBc]: p,
                            ...(b && null == n && { "Orbit-Activity-Include-External": "true" }),
                          },
                          expectedIdentity: { accountId: p, userId: g },
                          signal: i,
                        })
                      i.throwIfAborted()
                      let l = eo(d.queryClient.getQueryData(w))
                      return {
                        ...r,
                        ...(null == n && { scheduleReadAt: s, requestedSize: v }),
                        data: r.data.map((e) => {
                          let t = l.get(e.id)
                          return null != t && (0, u.$)(t.updated_at, e.updated_at) > 0 ? t : e
                        }),
                      }
                    } catch (e) {
                      throw (!i.aborted && (0, A.BB)(e) && eu(d, w), e)
                    }
                  },
            staleTime: 1 / 0,
            refetchOnMount: "always",
            retry: !1,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
          }
        },
      )
    function eo(e) {
      let t = new Map()
      for (let a of e?.pages.flatMap((e) => e.data) ?? []) {
        let e = t.get(a.id)
        ;(null == e || (0, u.$)(a.updated_at, e.updated_at) > 0) && t.set(a.id, a)
      }
      return t
    }
    let ed = (0, d.bD)(b.u, (e) => 0, void 0, { autoDispose: !0 }),
      ec = (0, d.A4)(
        b.u,
        (e) => void 0,
        ({ filters: e, ...t }, { get: a, scope: n }) => {
          if (!a(Q) || !a(J)) return
          let i = a(f.chatGptAuthenticatedAccountId$),
            s = a(f.chatGptAuthenticatedUserId$),
            r = a(el, t)
          if (null == i || null == s || r.isPending) return
          let l = r.data?.schedule,
            o = null == l ? a(en, { tboId: t.tboId, filters: e }) : void 0,
            d = l ?? o?.data?.find(({ id: e }) => e === t.topicId)
          if (
            !d?.scheduled_next_run_at ||
            !d.scheduled_cadence_detail_label?.trim() ||
            "condition_watch" === d.timing_mode
          )
            return
          let c = Date.parse(d.scheduled_next_run_at) + 6e4,
            u = o ?? r,
            m = { accountId: i, userId: s, ...t, ...(o && { filters: e ?? [] }) }
          Number.isFinite(c) &&
            a(ed, m) !== c &&
            (d.scheduleReadAt ?? 0) < c &&
            !u.isFetching &&
            a(g.xd, c) &&
            (n.set(ed, m, c), u.refetch({ cancelRefetch: !1 }))
        },
        { autoDispose: !0 },
      )
    function eu(e, t) {
      e.queryClient.setQueriesData({ queryKey: t }, { pages: [{ data: [], next_cursor: null }], pageParams: [null] })
    }
    let em = (0, d.vU)(b.u, (e) => ({
        queryKey: [
          "dot-activity-automation",
          e?.accountId,
          e?.userId,
          e?.tboId,
          e?.editor ? { automationId: e.automationId, editor: e.editor } : e?.automationId,
        ],
        queryFn:
          null == e
            ? i.hT
            : ({ signal: t }) =>
                y.Request.safeGet("/tbo/{tbo_id}/automations/{automation_id}", {
                  parameters: {
                    path: { tbo_id: encodeURIComponent(e.tboId), automation_id: encodeURIComponent(e.automationId) },
                  },
                  cache: "no-store",
                  additionalHeaders: { [c.zBc]: e.accountId },
                  expectedIdentity: { accountId: e.accountId, userId: e.userId },
                  signal: t,
                }),
        staleTime: 0,
        retry: !1,
        ...(e?.editor ? { gcTime: 0, refetchOnWindowFocus: !1 } : {}),
      })),
      ep = (0, d.aP)(b.u, ({ scope: e }) => ({
        mutationFn: ({ accountId: e, userId: t, tboId: a, automationId: n, isEnabled: i }) =>
          y.Request.safePost("/tbo/{tbo_id}/automations/set_status", {
            parameters: { path: { tbo_id: a } },
            requestBody: { jawbone_id: n, is_enabled: i },
            additionalHeaders: { [c.zBc]: e },
            expectedIdentity: { accountId: e, userId: t },
            retry: !1,
          }),
        onSuccess: (t, a) => ef(e, a, t),
      }))
    async function ef(e, { accountId: t, userId: a, tboId: n, automationId: i }, s) {
      let r = { accountId: t, userId: a, tboId: n, automationId: i }
      ;(await e.query.cancel(em, r),
        e.query.setData(em, r, s),
        e.queryClient.invalidateQueries({ queryKey: ["dot-activity", t, a, n] }),
        (0, g.Rp)(e, t))
    }
    function eg(e) {
      return { ...e, status: $.parse(e.status), last_meaningful_update_time: R.parse(e.last_meaningful_update_time) }
    }
    function eh(e) {
      if (!e.some((e) => e.computer_use_outcomes)) return e
      let t = new Map()
      for (let a of e) {
        let e = a.computer_use_outcomes ? `computer-use:${(0, x.mF)(new Date(a.last_meaningful_update_time))}` : a.id,
          n = t.get(e)
        n ? n.push(a) : t.set(e, [a])
      }
      return Array.from(t, ([e, t]) => {
        let [a] = t
        return a.computer_use_outcomes
          ? (t.reverse(),
            {
              ...a,
              id: e,
              description: t.map((e) => e.description).join(" "),
              computer_use_outcomes: t.flatMap((e) => e.computer_use_outcomes ?? []),
            })
          : a
      })
    }
    function ey(e, t) {
      return null != t && B(t, e) >= 0
        ? {
            ...e,
            status: t.status,
            ...(null == t.is_shimmering ? {} : { is_shimmering: t.is_shimmering }),
            last_meaningful_update_time: t.last_meaningful_update_time,
          }
        : e
    }
    a.d(
      t,
      {},
      {
        $_: ee,
        $j: el,
        Dv: V,
        Eu: em,
        Lr: ep,
        Lt: U,
        N_: F,
        PD: G,
        Rn: Y,
        Sw: ea,
        WE: async function (e, t) {
          let { error: a, isFetchNextPageError: n, fetchNextPage: i, refetch: s } = e.get(en, t)
          a instanceof j.FetchError && 400 === a.responseStatus
            ? await e.queryClient.resetQueries({ queryKey: e.query.getOptions(en, t).queryKey, exact: !0 })
            : n
              ? await i({ cancelRefetch: !1 })
              : await s()
        },
        XF: Z,
        Xr: Q,
        YX: E,
        Yw: H,
        dF: er,
        jO: B,
        k3: L,
        o2: function (e, t) {
          let a = e.get(T)
          null != a && e.set(D, (e) => ({ ...e, [a]: t }))
        },
        pM: ec,
        q6: ey,
        qC: eg,
        rg: P,
        s: J,
        tL: z,
        ws: ef,
        xF: en,
        xj: async function (e, { tboId: t, topicId: a }) {
          let n = e.get(f.chatGptAuthenticatedAccountId$),
            i = e.get(f.chatGptAuthenticatedUserId$)
          if (null == n || null == i) throw Error("Activity deletion requires an authenticated account")
          await y.Request.safeDelete("/tbo/{tbo_id}/activity/topics/{topic_id}", {
            parameters: { path: { tbo_id: t, topic_id: a } },
            additionalHeaders: { [c.zBc]: n },
            expectedIdentity: { accountId: n, userId: i },
            expectedErrorStatuses: [409],
            retry: !1,
          })
          let s = ["dot-activity", n, i, t],
            r = { queryKey: [...s, "topics"] },
            l = { queryKey: [...s, "items", a] },
            o = e.queryClient
          ;(await Promise.all([o.cancelQueries(r), o.cancelQueries(l)]),
            e.set(K, { accountId: n, userId: i, tboId: t }, (e) => {
              let t = new Map(e)
              return (t.delete(a), t)
            }),
            o.setQueriesData(r, (e) =>
              null == e
                ? void 0
                : { ...e, pages: e.pages.map((e) => ({ ...e, data: e.data.filter(({ id: e }) => e !== a) })) },
            ),
            o.removeQueries(l),
            o.invalidateQueries(r),
            (0, g.Rp)(e, n))
        },
        z2: X,
        zw: W,
      },
    )
  },
  TooM(e, t, a) {
    a.r(t)
    var n = a("fo2r"),
      i = a("meUz"),
      s = a("E8Sp"),
      r = a("Bbed"),
      l = a("X6Vn"),
      o = a("SGsN"),
      d = a("eA5w"),
      c = a("svjy"),
      u = a("IIBl"),
      m = a("Fpgh"),
      p = a("TjnS"),
      f = a("imTH"),
      g = a("KMKJ"),
      h = a("liTb"),
      y = a("Io1r"),
      x = a("OWtl"),
      v = a("vnSu"),
      b = a("pTJN"),
      w = a("nvO1"),
      _ = a("WFY2"),
      C = a("vJKD"),
      I = a("BCL9"),
      N = a("oY2M"),
      j = a("gFPA"),
      A = a("TL1G")
    let S = (0, r._)(
        async () =>
          (
            await Promise.all([a.e(700756), a.e(667577), a.e(90304), a.e(486107), a.e(486317), a.e(644462)]).then(() =>
              a("SuOR"),
            )
          ).AdditionalDotDialog,
      ),
      M = (0, n.un)(x.u, ({ get: e }) => e(C.kE) ?? e(N.Er))
    function k(e, t, a = e.get(s.gM).prepareNavigation) {
      let n = e.get(I.ln)
      if (null == n) return
      let r = e.get(C.CN)
      if (r?.status === "creating" || r?.status === "unknown") {
        let e = r.teamSetup ? (0, h.fk)(r.clientThreadId) : (0, h.Oz)(r.clientThreadId)
        a(e)?.()
        return
      }
      let l = (0, N.ur)(e, n),
        o = r?.status === "rejected" && r.teamSetup && r.draft?.initialTeam?.id === t?.id ? r : null,
        d = l ?? (o?.retrySameAttempt ? o.clientThreadId : (0, i.xa2)()),
        c = a((0, h.fk)(d), { replace: null != o })
      null != c &&
        (null != l
          ? D(e, l)
          : e.set(C.EA, n, {
              status: "drafting",
              clientThreadId: d,
              teamSetup: !0,
              draft: { ...(o?.draft ?? I.LS), initialTeam: t },
            }),
        c())
    }
    function D(e, t) {
      let a = e.get(I.ln),
        n = e.get(C.CN)
      if (null == a || n?.clientThreadId === t) return
      let i = (0, N.lf)(a),
        s = e.get(N.dw, t)
      if (null != s) {
        ;(null != s.job && e.get(N.og, i) === t && e.set(N.og, i, null),
          e.set(C.EA, a, { status: "accepted", clientThreadId: t, teamSetup: !0, orbitId: s.orbitId }))
        return
      }
      let r = (0, A.m)(a, t)
      if (r) {
        ;((0, N.S0)(e, a, t, r, ""),
          e.set(C.EA, a, { status: "accepted", clientThreadId: t, teamSetup: !0, orbitId: r }))
        return
      }
      "" === r || e.get(N.og, i) === t
        ? e.set(C.EA, a, { status: "unknown", clientThreadId: t, teamSetup: !0 })
        : n?.status !== "creating" &&
          n?.status !== "unknown" &&
          e.set(C.EA, a, { status: "drafting", clientThreadId: t, teamSetup: !0, draft: I.LS })
    }
    async function T(e, t, n = e.get(I.ME)) {
      let r = "requestKey" in t ? void 0 : t,
        { requestKey: f, sharedProfile: x } = "requestKey" in t ? t : {},
        v = () => (r ? e.get(I.jL, r.requestedScope) === n : e.get(I.ME) === n && e.get(y.WQ) && e.get(p.Te))
      if (null == n || !v()) return
      let b = e.get(C.EA, n)
      if (null != b && "accepted" !== b.status && "rejected" !== b.status) return
      if (null != f && b?.status === "accepted" && b.requestKey === f) return b.orbitId
      let w = () => {
          if (!v()) throw Error("Additional Dot creation is no longer available")
        },
        N = b?.status === "rejected" && b.requestKey === f ? b.clientThreadId : (0, i.xa2)(),
        A = null != r,
        M = A ? e.get(s.gM).prepareNavigation((0, h.Oz)(N)) : null
      if (A && null == M) return
      let k = { clientThreadId: N, requestKey: f },
        D = { ...k, status: "creating", draft: r, accountKey: JSON.stringify([n.accountId, n.userId]) }
      if ((e.set(C.EA, n, D), null != M && (M(), (0, l.Oo)(e, S)), e.get(C.EA, n) !== D)) return
      if (!v()) return void e.set(C.EA, n, { ...k, status: "rejected", draft: r })
      let q = await (0, m.c)(e, {
        clientThreadId: N,
        hostId: (0, d.Y)(),
        createAdditional: !0,
        dotScope: "shared",
        shouldInitialize: !0,
        firstJobOnboarding: !1,
        displayName: x?.name ?? r?.name,
        description: r?.description,
        avatar: r?.avatar,
        assertRequestCurrent: w,
      }).catch(
        (e) => (
          _.v.warning("Additional Dot creation could not be confirmed", { safe: {}, sensitive: { error: e } }),
          { status: "unknown" }
        ),
      )
      if (e.get(C.EA, n) !== D) return
      if (
        ("accepted" === q.status && r?.connectionRequests?.length && (0, j.N)(e, n, q.orbitId, r.connectionRequests),
        e.get(C.CN) !== D || "unknown" === q.status)
      )
        return void e.set(C.EA, n, {
          ...k,
          status: "unknown",
          requestAppNames: "unknown" === q.status ? r?.connectionRequests?.map(({ displayName: e }) => e) : void 0,
        })
      if ("rejected" === q.status)
        return void e.set(C.EA, n, {
          ...k,
          status: "rejected",
          draft: r,
          nameRejected: null != r && (0, u.ym)(q.error),
        })
      try {
        if (r && (r.instructions || r.connections.length > 0 || r.recipients.length > 0 || r.plugins.length > 0)) {
          let { applyAdditionalDotSettings: t } = await a.e(238250).then(() => a("mCpc"))
          await t(e, q.orbitId, r, n, w)
        }
      } catch (t) {
        if (e.get(I.ME) === n) {
          let a = e.get(c.g),
            n =
              t instanceof I.p2
                ? a.formatMessage(
                    {
                      id: "sharedDot.creation.incompleteConnectionSetup",
                      defaultMessage:
                        "{sharing, select, pending {Your {dot} was created but hasn\u2019t been shared. Open its profile to finish setting up {connectors}, then share it.} other {Your {dot} was created. Open its profile to finish setting up {connectors}.}}",
                      description:
                        "Setup warning after creating an agent. When sharing is pending, no invitations were sent. connectors lists connections that failed to save. Keep dot, the product name for the agent, untranslated.",
                    },
                    {
                      dot: "dot",
                      connectors: a.formatList(t.connectionLabels),
                      sharing: r?.recipients.length ? "pending" : "none",
                    },
                  )
                : ((t instanceof I.d$
                    ? e
                        .get(c.g)
                        .formatMessage(
                          {
                            id: "orbit.additionalCreation.sharingIncomplete",
                            defaultMessage:
                              "Your {dot} was created, but some people couldn\u2019t be added. Open its profile to manage sharing.",
                            description:
                              "Some invitations failed after the agent was created. Keep dot, the product name for the agent, untranslated.",
                          },
                          { dot: "dot" },
                        )
                    : (0, g.x)(t)) ??
                  a.formatMessage(
                    {
                      id: "orbit.additionalCreation.settingsFailed",
                      defaultMessage: "Your {dot} was created. Check its profile to finish setup",
                      description:
                        "Some selected settings could not be confirmed after creating the user's agent. Keep dot untranslated.",
                    },
                    { dot: "dot" },
                  ))
          e.get(o.Id).warning(n)
        }
        _.v.warning("Could not finish additional Dot setup", { safe: {}, sensitive: { error: t } })
      }
      let P = r?.plugins.filter(({ connectorId: e }) => null != e).map(({ id: e }) => e)
      return (
        e.set(C.EA, n, {
          ...k,
          ...(null != P ? { pluginSetup: { ...n, dotId: q.orbitId, pluginIds: P } } : {}),
          status: "accepted",
          orbitId: q.orbitId,
        }),
        q.orbitId
      )
    }
    a.d(
      t,
      {},
      {
        confirmDotHubProfile: async function (e, t, a) {
          let n,
            i = e.get(I.ln),
            s = e.get(C.CN)
          if (null == i || s?.status !== "drafting" || s.clientThreadId !== t || !a.name.trim()) return
          let r = { ...s.draft, ...a },
            l = (0, N.lf)(i),
            o = { status: "creating", clientThreadId: t, teamSetup: !0, accountKey: l, draft: r }
          ;(e.set(C.EA, i, o), e.set(N.og, l, t))
          let c = () => {
              if (e.get(I.ln) !== i || e.get(C.EA, i) !== o)
                throw new DOMException("Dot creation account changed", "AbortError")
            },
            p = await (0, A.q)(i, t, () =>
              (0, m.c)(e, {
                clientThreadId: t,
                hostId: (0, d.Y)(),
                createAdditional: !0,
                dotScope: "shared",
                initialTeamId: r.initialTeam?.id,
                shouldInitialize: !1,
                firstJobOnboarding: !0,
                displayName: r.name,
                avatar: r.avatar,
                assertRequestCurrent: c,
              }),
            ).catch(
              (e) => (
                _.v.warning("Team Dot creation could not be confirmed", { safe: {}, sensitive: { error: e } }),
                { status: "unknown" }
              ),
            )
          ;("accepted" === p.status &&
            e.get(I.ln) === i &&
            (r.initialTeam && (0, w.$p)(e, i.accountId),
            null == e.get(N.dw, t) && null == e.get(N.U9, t) && (0, N.S0)(e, i, t, p.orbitId, r.name),
            (0, v.RS)(e, p.orbitId)),
            ("rejected" === p.status || "not-sent" === p.status) && e.get(N.og, l) === t && e.set(N.og, l, null),
            e.get(C.EA, i) === o &&
              ((n =
                "accepted" === p.status
                  ? {
                      status: "accepted",
                      clientThreadId: t,
                      teamSetup: !0,
                      orbitId: p.orbitId,
                      setup: { name: r.name.trim(), catalogUpdatedAt: e.get(f.RU, { enabled: !1 }).dataUpdatedAt },
                      avatar: "object" == typeof r.avatar ? (r.avatar ?? void 0) : void 0,
                    }
                  : "rejected" === p.status || "not-sent" === p.status
                    ? {
                        status: "rejected",
                        clientThreadId: t,
                        teamSetup: !0,
                        draft: r,
                        nameRejected: "rejected" === p.status && (0, u.ym)(p.error),
                        retrySameAttempt: "not-sent" === p.status,
                      }
                    : { status: "unknown", clientThreadId: t, teamSetup: !0 }),
              e.set(C.EA, i, n)))
        },
        directoryJobDraft$: M,
        openAdditionalDotCreation: function (e, t) {
          let a = e.get(I.jL, t)
          if (null == a) return !1
          let n = e.get(C.CN)
          if (null != n && "accepted" !== n.status && "rejected" !== n.status)
            return e.get(s.gM).navigate(n.teamSetup ? (0, h.fk)(n.clientThreadId) : (0, h.Oz)(n.clientThreadId))
          let i = JSON.stringify([a.accountId, a.userId]),
            r = e.get(b.h8, i)
          return (
            "creating" === r.step ||
              "unknown" === r.step ||
              "accepted" === r.step ||
              ("complete" === r.step && r.managedCreation && r.isReplayingDotOnboarding),
            (0, l.qf)(e, S, {
              identity: a,
              requestedScope: t,
              initialDraft: n?.status === "rejected" && n.draft?.requestedScope === t ? n.draft : void 0,
              onConfirm: (t) => void T(e, t, a),
            }),
            !0
          )
        },
        openDotHubCreatePage: k,
        resumeDotHubDraft: D,
        startAdditionalDotCreation: T,
        startAnotherDot: function (e, t) {
          let a = e.get(I.ln)
          if (!a || e.get(C.CN)?.clientThreadId !== t) return
          let n = (0, N.lf)(a)
          ;(e.get(N.og, n) === t && e.set(N.og, n, null), e.set(C.EA, a, null), k(e))
        },
      },
    )
  },
  gFPA(e, t, a) {
    var n = a("RqCy"),
      i = a("SPnB"),
      s = a("OWtl")
    let r = (0, n.OP)(s.u, (e, t) => e.signal$(null, new Map())),
      l = (0, n.Q8)(s.u, (e, t, { get: a }) =>
        e.derived$(null, () => {
          let e = a(i.chatGptAuthenticatedAccountId$),
            n = a(i.chatGptAuthenticatedUserId$)
          if (null != e && null != n) return a(r, { accountId: e, userId: n }).get(t)
        }),
      )
    a.d(
      t,
      {},
      {
        N: function (e, { accountId: t, userId: a }, n, i) {
          e.resolve(r, { accountId: t, userId: a }).set((e) => {
            let t = new Map(e)
            return (0 === i.length ? t.delete(n) : t.set(n, i), t)
          })
        },
        T: l,
      },
    )
  },
  Fpgh(e, t, a) {
    var n = a("meUz"),
      i = a("SPnB"),
      s = a("Kwur"),
      r = a("svjy"),
      l = a("sLlu"),
      o = a("V3rO"),
      d = a("amW0"),
      c = a("vnSu"),
      u = a("WFY2"),
      m = a("eShZ"),
      p = a("vQh4"),
      f = a("imTH"),
      g = a("REfd"),
      h = a("Te26"),
      y = a("OS61"),
      x = a("wufW"),
      v = a("jiwy"),
      b = a("CLxC")
    function w(e) {
      return (
        e instanceof m.FetchError &&
        409 === e.responseStatus &&
        ("cloud_aeon_deletion_pending" === e.errorCode ||
          (null == e.errorCode && /deletion is still in progress/i.test(e.message)))
      )
    }
    a.d(
      t,
      {},
      {
        c: async function (
          e,
          {
            clientThreadId: t,
            hostId: _,
            createAdditional: C = !1,
            replayPrimaryOnboarding: I = !1,
            dotScope: N,
            initialTeamId: j,
            managedCreation: A = !1,
            displayName: S = "",
            shouldInitialize: M = !0,
            firstJobOnboarding: k = !1,
            description: D,
            avatar: T,
            assertRequestCurrent: q,
            retryPendingDeletion: P = !1,
            primaryReplacement: E,
          },
        ) {
          let z,
            U,
            O,
            $ = (0, b.S)(e, { clientThreadId: t }, "profile_request"),
            R = e.get(i.chatGptAuthenticatedAccountId$),
            B = e.get(i.chatGptAuthenticatedUserId$),
            F = e.get(i.o8)
          if (null == R || null == B)
            return (
              $.finish("failure", "create_rejected"),
              {
                status: "rejected",
                retryPendingDeletion: P,
                error: Error(
                  e
                    .get(r.g)
                    .formatMessage(
                      {
                        id: "orbit.creation.signInRequired.productName",
                        defaultMessage: "Creating your {dot} requires a signed-in account",
                        description:
                          "Error when creating the user's agent requires signing in. dot is a common noun for the agent and must remain untranslated.",
                      },
                      { dot: "dot" },
                    ),
                ),
              }
            )
          let L = { accountId: R, userId: F ?? B },
            W = () =>
              e.get(i.chatGptAuthenticatedAccountId$) === R &&
              e.get(i.o8) === F &&
              e.get(i.chatGptAuthenticatedUserId$) === B
          try {
            ;(0, v.qo)(e)
          } catch (e) {
            return ($.finish("failure", "create_rejected"), { status: "rejected", error: e, retryPendingDeletion: P })
          }
          let K = (0, p.nf)(e),
            G = {
              hostId: _,
              title: e.get(r.g).formatMessage(d.z),
              prompt: "",
              hideUserMessage: !0,
              status: "creating",
              submittedAtMs: Date.now(),
            }
          if (((0, o.gI)(e, t, G), P && !E))
            try {
              await s.Request.safePost("/tbo/deletion-recovery", {
                expectedIdentity: L,
                retry: "never",
                signal: AbortSignal.timeout(3e4),
              })
            } catch (a) {
              return (
                $.finish("failure", "create_rejected"),
                (0, o.gI)(e, t, { ...G, status: "failed" }),
                { status: "rejected", error: a, retryPendingDeletion: !0 }
              )
            }
          let Q = $.stage("client.create"),
            Y = E ? null : Date.now() + 12e4,
            H = e.query.snapshot(f.RU),
            J = !1,
            V = () => {
              if (A && I && 1) throw Error("Test primary Dot creation is no longer available")
              if (A && !e.get(f.m6)) throw Error("Managed Dot creation is no longer available")
              if (((J = !1), E)) {
                E.signal.throwIfAborted()
                let t = e.get(i.kf)
                if (!A || C || I || "loaded" !== t.status || "personal" !== t.structure)
                  throw Error("Managed primary replacement is no longer available")
              }
              ;(q?.(), O?.(), (J = !0))
            }
          try {
            let i
            if (!W())
              throw Error(
                e
                  .get(r.g)
                  .formatMessage(
                    {
                      id: "orbit.creation.accountChanged.productName",
                      defaultMessage: "Your account changed while creating your {dot}",
                      description:
                        "Error when the signed-in identity changes while creating the user's agent. dot is a common noun for the agent and must remain untranslated.",
                    },
                    { dot: "dot" },
                  ),
              )
            if ("object" != typeof T) i = { avatar: T }
            else if (k && "shared" === N && null == T) {
              let { starterAvatar: e } = await Promise.all([a.e(432225), a.e(708297)]).then(() => a("jyMg"))
              i = e()
            } else if (null == T) i = { avatar_type: "default", avatar_manifest: { schema_version: 1, tint: "gray" } }
            else {
              let { assertCharacterWriteAllowed: t } = await a.e(843027).then(() => a("IwrG")),
                { CharacterSave: n } = await Promise.all([a.e(432225), a.e(968688)]).then(() => a("o6Sz"))
              q?.()
              let s = () => k || e.get(h.Gb)
              O = () => {
                null != T.state && t(T.state, s())
              }
              let r = new n(e.queryClient, { allowNewCharacterFormats: s })
              i = await r.prepareAvatar(T, {
                additionalHeaders: { "ChatGPT-Account-Id": R },
                expectedIdentity: L,
                signal: AbortSignal.timeout(6e4),
                assertRequestCurrent: () => {
                  ;(q?.(), O?.())
                },
              })
            }
            for (;;)
              try {
                ;(V(),
                  (z = await s.Request.safePost("/tbo", {
                    requestBody: {
                      display_name: S,
                      description: D,
                      ...i,
                      create_thread: !0,
                      should_initialize: M,
                      ...(k && !M ? { onboarding_mode: "first_job" } : {}),
                      force_first_creation: I || void 0,
                      ...("shared" === N ? { scope: N, initial_team_id: j } : { create_additional: C || void 0 }),
                      ...(A
                        ? {
                            create_additional: C,
                            ...(E ? { replaces_managed_primary_id: E.predecessor } : {}),
                            creation_request_id: t.slice(n.r5j.length),
                          }
                        : {}),
                    },
                    expectedIdentity: L,
                    assertRequestCurrent: V,
                    retry: A && !E ? "except-rate-limit" : "never",
                    signal: AbortSignal.timeout(54e4),
                  })))
                break
              } catch (t) {
                if (!w(t) || (E && "cloud_aeon_deletion_pending" !== t.errorCode)) throw t
                null == Y && ((Y = Date.now() + 42e4), E?.onDeletionPending())
                let e = Math.max(1e3, (t.retryAtMs ?? Date.now() + 5e3) - Date.now())
                if (
                  Date.now() + e > Y ||
                  (await new Promise((t) => {
                    let a = E?.signal
                    if (a?.aborted) return void t()
                    let n = () => {
                        ;(clearTimeout(i), a?.removeEventListener("abort", n), t())
                      },
                      i = setTimeout(n, e)
                    a?.addEventListener("abort", n, { once: !0 })
                  }),
                  !W() || E?.signal.aborted || (E && Date.now() >= Y))
                )
                  throw t
              }
            if (null == z.root_thread_id) throw Error("Creating your dot did not return its root thread")
            ;((U = z.root_thread_id),
              $.identify({
                profileId: z.id,
                threadId: z.root_thread_id,
                roomId: "shared" === N ? void 0 : (z.messaging_room_id ?? void 0),
              }),
              Q("success"))
          } catch (n) {
            let a =
              n instanceof m.FetchError &&
              409 === n.responseStatus &&
              ((!n.errorCode?.startsWith("cloud_aeon_") && /primary (?:dot|aeon) selection changed/i.test(n.message)) ||
                "cloud_aeon_recovery_required" === n.errorCode ||
                (null == n.errorCode &&
                  [
                    "Your existing dot must be recovered or deleted before creating another",
                    "Your dot is being migrated",
                    "Create one dot with a root thread for this account",
                  ].some((e) => n.message.includes(e))))
            if (
              !J ||
              (n instanceof m.FetchError &&
                null != n.responseStatus &&
                (([400, 401, 403, 404, 422, 429].includes(n.responseStatus) &&
                  !n.errorCode?.startsWith("cloud_aeon_")) ||
                  a ||
                  (503 === n.responseStatus &&
                    ("cloud_aeon_onboarding_config_unavailable" === n.errorCode ||
                      "cloud_aeon_creation_state_unavailable" === n.errorCode)) ||
                  w(n)))
            )
              return (
                Q("failure", "create_rejected"),
                $.finish("failure", "create_rejected"),
                (0, o.gI)(e, t, { ...G, status: "failed" }),
                { status: "rejected", error: n, retryPendingDeletion: a || w(n) }
              )
            return (
              Q("unknown", "create_unknown"),
              (0, o.gI)(e, t, { ...G, status: "outcome-unknown", requestId: t }),
              u.v.warning("Orbit creation could not be confirmed", { safe: {}, sensitive: { error: n } }),
              { status: "unknown" }
            )
          }
          if (
            (!A && !k && (C || "shared" === N) && W() && (0, c.RS)(e, z.id),
            "shared" !== N && null == z.messaging_room_id)
          )
            try {
              let e = await s.Request.safePost("/tbo/{tbo_id}/messaging-room", {
                parameters: { path: { tbo_id: z.id } },
                expectedIdentity: L,
                retry: "never",
              })
              if (null == e.messaging_room_id) throw Error("Orbit messaging room is unavailable")
              ;((z = { ...z, ...e, root_thread_id: U }), $.identify({ roomId: e.messaging_room_id }))
            } catch (a) {
              return (
                $.finish("unknown", "create_unknown"),
                (0, o.gI)(e, t, { ...G, status: "outcome-unknown", requestId: t }),
                (0, l.y)(e.queryClient, H.queryKey),
                u.v.warning("Orbit messaging room could not be confirmed", { safe: {}, sensitive: { error: a } }),
                { status: "unknown" }
              )
            }
          if (!W())
            return (
              $.finish("cancelled", "account_changed"),
              (0, o.gI)(e, t, { ...G, status: "outcome-unknown", requestId: t }),
              { status: "unknown" }
            )
          if ("shared" === N)
            return (
              (0, o.gI)(e, t, null),
              H.invalidate(),
              $.finish("success"),
              { status: "accepted", orbitId: z.id, threadId: null }
            )
          let Z = (0, n.JXB)(U)
          ;(0, l.y)(e.queryClient, H.queryKey)
          try {
            ;((0, o.Bb)(e, { clientThreadId: t, conversationId: Z, hostId: _ }),
              (0, g.q)(e, Z, z, { read: K }),
              "disabled" !== e.get(y.x) &&
                e.queryClient.prefetchQuery({ ...e.query.getOptions(x.OG, Z), staleTime: 0 }),
              (0, o.gI)(e, t, null))
          } catch (e) {
            u.v.warning("Failed to load the created Orbit", { safe: { threadId: Z }, sensitive: { error: e } })
          }
          return { status: "accepted", orbitId: z.id, threadId: Z }
        },
      },
    )
  },
  KMKJ(e, t, a) {
    var n = a("LH8k"),
      i = a("eShZ")
    let s = "dot_resource_access_denied"
    a.d(
      t,
      {},
      {
        O: s,
        x: function (e) {
          let t = e instanceof i.FetchError ? (0, n.d)(e) : null
          return t?.type === s ? t.message : null
        },
      },
    )
  },
  anyD(e, t, a) {
    var n = a("i5ac"),
      i = a.n(n),
      s = a("fo2r"),
      r = a("meUz"),
      l = a("Kwur"),
      o = a("OWtl"),
      d = a("rvFo")
    let c = (0, s.N3)(o.u, ({ dotId: e, identity: t }) => ({
      queryKey: ["shared-dot-shares-roster", t.accountId, t.userId, e],
      initialPageParam: "",
      queryFn: ({ pageParam: a, signal: n }) =>
        l.Request.safeGet("/tbo/{tbo_id}/shares", {
          parameters: { path: { tbo_id: e }, query: { limit: 25, cursor: a || void 0 } },
          additionalHeaders: { [r.zBc]: t.accountId },
          expectedIdentity: t,
          signal: n,
        }),
      getNextPageParam: (e) => e.next_cursor ?? void 0,
      staleTime: d.D.ONE_MINUTE,
      retry: !1,
    }))
    a.d(
      t,
      {},
      {
        D: function (e, t, a) {
          return ["shared-dot-recipient-search", e, t, a]
        },
        dotSharingRoster$: c,
        l: function (e) {
          return i()(
            e.flatMap(({ shares: e, owner: t }) =>
              e.filter(
                ({ recipient: e }) =>
                  "principal" !== e.recipient_type ||
                  e.principal_type !== t.principal_type ||
                  e.principal_id !== t.principal_id,
              ),
            ),
            "share_id",
          )
        },
      },
    )
  },
  CLxC(e, t, a) {
    var n = a("fo2r"),
      i = a("PFjh")
    a("fVOX")
    var s = a("E8Sp"),
      r = a("SPnB"),
      l = a("B3N0"),
      o = a("OWtl"),
      d = a("tSEg"),
      c = a("WFY2")
    let u = (0, n.T1)(o.u, (e) => new Set())
    function m(e, t) {
      return [...e.get(u, void 0)].find((a) => a.matches(e, t))
    }
    class p {
      scope
      identity
      boundary
      views
      deadlineAt = Date.now() + 6e5
      startupAttemptId = crypto.randomUUID()
      accountId
      userId
      recordedOutcomes = new Set()
      timeout
      stopWatching
      finished = !1
      constructor(e, t, a, n = { count: 0, observed: !1 }) {
        ;((this.scope = e),
          (this.identity = t),
          (this.boundary = a),
          (this.views = n),
          (this.accountId = e.get(r.chatGptAuthenticatedAccountId$)),
          (this.userId = e.get(r.chatGptAuthenticatedUserId$)),
          (this.timeout = setTimeout(() => this.finish("timeout", "deadline"), 6e5)),
          window.addEventListener("pagehide", this.pageHidden),
          this.emit("client.entry", "started"),
          (this.stopWatching = e.watch(({ get: e }) => {
            ;(e(r.chatGptAuthenticatedAccountId$) !== this.accountId ||
              e(r.chatGptAuthenticatedUserId$) !== this.userId) &&
              this.finish("cancelled", "account_changed")
            let t = e(s.gM).pathname,
              a = "idle" !== e(s.hu)
            !this.views.observed ||
              0 !== this.views.count ||
              a ||
              this.isStartupRoute(t) ||
              this.finish("cancelled", "view_closed")
          })))
      }
      matches(e, t) {
        return (
          this.accountId === e.get(r.chatGptAuthenticatedAccountId$) &&
          this.userId === e.get(r.chatGptAuthenticatedUserId$) &&
          ((null != t.clientThreadId && t.clientThreadId === this.identity.clientThreadId) ||
            (null != t.threadId && t.threadId === this.identity.threadId))
        )
      }
      identify(e) {
        for (let t of ["clientThreadId", "threadId", "profileId", "roomId"]) null != e[t] && (this.identity[t] = e[t])
      }
      stage(e) {
        this.finished || this.emit(e, "started")
        let t = !1
        return (a, n = "none") => {
          t || this.finished || ((t = !0), this.emit(e, a, n))
        }
      }
      record(e, t = "success", a = "none") {
        let n = `${e}:${t}:${a}`
        this.finished || this.recordedOutcomes.has(n) || (this.recordedOutcomes.add(n), this.emit(e, t, a))
      }
      observeView() {
        return (
          (this.views.observed = !0),
          this.views.count++,
          () => {
            ;(this.views.count--,
              queueMicrotask(() => {
                let e = m(this.scope, this.identity)
                e?.views.count !== 0 ||
                  "idle" !== this.scope.get(s.hu) ||
                  e.isStartupRoute(this.scope.get(s.gM).pathname) ||
                  e.finish("cancelled", "view_closed")
              }))
          }
        )
      }
      finish(e, t = "none") {
        if (this.finished) return
        this.finished = !0
        let a = "success" === e && Date.now() >= this.deadlineAt
        ;(clearTimeout(this.timeout),
          this.stopWatching?.(),
          window.removeEventListener("pagehide", this.pageHidden),
          this.emit("client.ready", a ? "timeout" : e, a ? "deadline" : t))
      }
      pageHidden = () => this.finish("cancelled", "page_hidden")
      isStartupRoute(e) {
        if (null == e) return !1
        let t = this.scope.get(l.PY, (0, d.VJ)({ pathname: e, routeTemplate: e }))
        if (null != this.identity.profileId && t.orbitId === this.identity.profileId) return !0
        let a = (0, d.n1)(t)
        return null != a && (a === this.identity.clientThreadId || a === this.identity.threadId)
      }
      emit(e, t, a = "none") {
        let n = {
            stage: e,
            outcome: t,
            reason: a,
            flow: "room_mount" === this.boundary ? "reopen" : "create",
            boundary: this.boundary,
          },
          s = {
            event: "orbit.startup.stage",
            ...n,
            startupAttemptId: this.startupAttemptId,
            threadId: this.identity.threadId,
            roomId: this.identity.roomId,
          }
        ;(f(() => {
          ;(0, i.dj)(this.scope).count("codex_orbit", "startup_stage", n)
        }),
          f(() =>
            c.v.info("Orbit startup stage", {
              safe: s,
              sensitive: { clientThreadId: this.identity.clientThreadId, profileId: this.identity.profileId },
            }),
          ))
      }
    }
    function f(e) {
      try {
        e()
      } catch {}
    }
    a.d(
      t,
      {},
      {
        S: function (e, t, a) {
          let n = e.get(u, void 0),
            i = m(e, t)
          if (null != i && (!i.finished || "draft_mount" === a)) return (i.identify(t), i)
          for (null != i && n.delete(i); n.size >= 32;) {
            let e = n.values().next().value
            if (null == e) break
            ;(e.finish("cancelled", "capacity"), n.delete(e))
          }
          let s = new p(e, t, a, "room_mount" === a ? void 0 : i?.views)
          return (n.add(s), s)
        },
        z: m,
      },
    )
  },
  pgP8(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      s = a("JyQW"),
      r = a("fo2r"),
      l = a("VsZQ"),
      o = a("OWtl"),
      d = a("ifdJ"),
      c = a("vnSu")
    a.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            a,
            u,
            m,
            p = (0, i.c)(14),
            { profile: f, unpinnedClassName: g } = e,
            h = (0, r.gh)(o.u),
            y = (0, l.A)(),
            x = (0, r._U)(c.yW, f.id)
          if (f.is_primary || f.is_workspace_admin_dot) return null
          p[0] !== f.id || p[1] !== h
            ? ((t = () => (0, c.S9)(h, f.id)), (p[0] = f.id), (p[1] = h), (p[2] = t))
            : (t = p[2])
          let v = t
          p[3] !== y || p[4] !== x
            ? ((a = x
                ? y.formatMessage({ id: "multiDotSidebar.hub.unpin", defaultMessage: "Unpin from Home" })
                : y.formatMessage({ id: "multiDotSidebar.hub.pin", defaultMessage: "Pin to Home" })),
              (p[3] = y),
              (p[4] = x),
              (p[5] = a))
            : (a = p[5])
          let b = a,
            w = x ? void 0 : g
          return (
            p[6] !== b || p[7] !== x || p[8] !== w || p[9] !== v
              ? ((u = (0, n.jsx)(d.z, { isPinned: x, ariaLabel: b, className: w, onPin: v, onUnpin: v })),
                (p[6] = b),
                (p[7] = x),
                (p[8] = w),
                (p[9] = v),
                (p[10] = u))
              : (u = p[10]),
            p[11] !== b || p[12] !== u
              ? ((m = (0, n.jsx)(s.m, { content: b, children: u })), (p[11] = b), (p[12] = u), (p[13] = m))
              : (m = p[13]),
            m
          )
        },
      },
    )
  },
  OxWl(e, t, a) {
    a.d(t, { TeamDotsPage: () => eU })
    var n = a("alUj"),
      i = a("niyd"),
      s = a("RqCy"),
      r = a("glxu"),
      l = a("cntB"),
      o = a("fo2r"),
      d = a("PGrW"),
      c = a("WzCE"),
      u = a("AApV"),
      m = a("VsZQ"),
      p = a("Uokk"),
      f = a("To5n"),
      g = a("ChYf"),
      h = a("MCtJ"),
      y = a("IDNd"),
      x = a("MeAu"),
      v = a("RU3e"),
      b = a("ygO2"),
      w = a("aEel"),
      _ = a("tWaO"),
      C = a("bVeK"),
      I = a("Bbed"),
      N = a("okCa"),
      j = a("BrP7"),
      A = a("KIKs"),
      S = a("yC2B"),
      M = a("Aof8"),
      k = a("aNYY"),
      D = a("TooM"),
      T = a("BCL9"),
      q = a("jTFC"),
      P = a("kzhd"),
      E = a("imTH"),
      z = a("SbnN"),
      U = a("liTb"),
      O = a("uQ1J"),
      $ = a("OWtl"),
      R = a("meUz"),
      B = a("H5Qk"),
      F = a("rmk3"),
      L = a("f38C"),
      W = a("eA5w"),
      K = a("cZ0W"),
      G = a("TjnS"),
      Q = a("ZNB4"),
      Y = a("TQyJ"),
      H = a("QEW4"),
      J = a("Ttv2"),
      V = a("vnSu")
    let Z = {
      id: "pause-orbit",
      icon: C.Ov7,
      enabled: !1,
      message: (0, B.zR)({ id: "teamDots.directory.pause", defaultMessage: "Pause" }),
    }
    function X(e) {
      let t,
        a,
        s,
        r,
        l,
        d,
        c,
        p,
        f,
        g = (0, i.c)(50),
        { profile: h, title: y } = e,
        x = (0, o.gh)($.u),
        v = (0, m.A)(),
        b = (0, o.Ul)(G.Te),
        w = (0, o._U)(V.yW, h.id)
      g[0] !== h ? ((t = (0, G.bH)(h)), (g[0] = h), (g[1] = t)) : (t = g[1])
      let _ = t,
        I = h.active_root_thread_id
      g[2] !== _ || g[3] !== h || g[4] !== I
        ? ((a = null != I && _ && !(0, G.QU)(h)), (g[2] = _), (g[3] = h), (g[4] = I), (g[5] = a))
        : (a = g[5])
      let N = a,
        [j, A] = (0, u.useState)(!1),
        [S, M] = (0, u.useState)()
      if (
        (j && !b && A(!1),
        g[6] !== _ ||
          g[7] !== N ||
          g[8] !== S ||
          g[9] !== w ||
          g[10] !== h.id ||
          g[11] !== h.is_primary ||
          g[12] !== h.is_workspace_admin_dot ||
          g[13] !== x ||
          g[14] !== b)
      ) {
        if (((s = []), S)) {
          if (!h.is_primary && !h.is_workspace_admin_dot) {
            let e,
              t,
              a,
              n = w ? "unpin-dot" : "pin-dot",
              i = w ? C.ASU : C.P0k
            if (
              (g[16] !== w
                ? ((e = w
                    ? (0, B.zR)({ id: "teamDots.directory.unpin", defaultMessage: "Unpin" })
                    : (0, B.zR)({ id: "teamDots.directory.pin", defaultMessage: "Pin" })),
                  (g[16] = w),
                  (g[17] = e))
                : (e = g[17]),
              g[18] !== h.id || g[19] !== x
                ? ((t = () => (0, V.S9)(x, h.id)), (g[18] = h.id), (g[19] = x), (g[20] = t))
                : (t = g[20]),
              g[21] !== n || g[22] !== i || g[23] !== e || g[24] !== t
                ? ((a = { id: n, icon: i, message: e, onSelect: t }),
                  (g[21] = n),
                  (g[22] = i),
                  (g[23] = e),
                  (g[24] = t),
                  (g[25] = a))
                : (a = g[25]),
              s.push(a),
              b || _)
            ) {
              let e
              ;(g[26] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = { id: "pin-separator", type: "separator" }), (g[26] = e))
                : (e = g[26]),
                s.push(e))
            }
          }
          if (b) {
            let e
            ;(g[27] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, H.as)({ onShare: () => A(!0) })), (g[27] = e))
              : (e = g[27]),
              s.push(...e))
          }
          let e = _ ? S.management : null
          ;(e && s.push(e.rename), N && s.push(S.pauseResume ?? Z))
          let t = [e?.customize, b ? S.leave : void 0, e?.remove].filter(et)
          t.length && s.push((0, J.D7)(t))
        }
        ;((g[6] = _),
          (g[7] = N),
          (g[8] = S),
          (g[9] = w),
          (g[10] = h.id),
          (g[11] = h.is_primary),
          (g[12] = h.is_workspace_admin_dot),
          (g[13] = x),
          (g[14] = b),
          (g[15] = s))
      } else s = g[15]
      g[28] !== N || g[29] !== h || g[30] !== x || g[31] !== b || g[32] !== I
        ? ((r = function (e) {
            if (!e) return void M(void 0)
            let t = Symbol(),
              a = b ? (0, Q.Sh)(x, h) : void 0
            M({ request: t, management: (0, J.mA)(x, h), leave: a })
            let n = (e) => {
              M((a) => (a?.request === t ? { ...a, ...e } : a))
            }
            ;(N &&
              (0, K.$J)(x, (0, R.JXB)(I), (0, W.Y)())
                .catch(ee)
                .then((e) => n({ pauseResume: e })),
              b && null == a && (0, Q.xx)(x, h).then((e) => n({ leave: e })))
          }),
          (g[28] = N),
          (g[29] = h),
          (g[30] = x),
          (g[31] = b),
          (g[32] = I),
          (g[33] = r))
        : (r = g[33])
      let k = r
      return (
        g[34] !== v || g[35] !== y
          ? ((l = v.formatMessage(
              { id: "teamDots.directory.actions", defaultMessage: "Actions for {name}" },
              { name: y },
            )),
            (g[34] = v),
            (g[35] = y),
            (g[36] = l))
          : (l = g[36]),
        g[37] !== l
          ? ((d = (0, n.jsx)(L.p, {
              label: l,
              className: "[--color-text-toolbar-action:var(--color-text)]",
              size: "toolbar",
              variant: "ghost",
            })),
            (g[37] = l),
            (g[38] = d))
          : (d = g[38]),
        g[39] !== k || g[40] !== s || g[41] !== d
          ? ((c = (0, n.jsx)(F.t, {
              align: "end",
              contentWidth: "icon",
              disableNative: !0,
              trigger: "click",
              items: s,
              onOpenChange: k,
              children: d,
            })),
            (g[39] = k),
            (g[40] = s),
            (g[41] = d),
            (g[42] = c))
          : (c = g[42]),
        g[43] !== h || g[44] !== b || g[45] !== j
          ? ((p = j && b && (0, n.jsx)(Y.A, { profile: h, onClose: () => A(!1) })),
            (g[43] = h),
            (g[44] = b),
            (g[45] = j),
            (g[46] = p))
          : (p = g[46]),
        g[47] !== c || g[48] !== p
          ? ((f = (0, n.jsxs)(n.Fragment, { children: [c, p] })), (g[47] = c), (g[48] = p), (g[49] = f))
          : (f = g[49]),
        f
      )
    }
    function ee() {
      return null
    }
    function et(e) {
      return null != e
    }
    var ea = a("pgP8"),
      en = a("D0rr"),
      ei = a("OMIV"),
      es = a("kjzf"),
      er = a("CpsU"),
      el = a.n(er),
      eo = a("SZCv"),
      ed = a.n(eo),
      ec = a("ASxG"),
      eu = a("fDv2"),
      em = a("CWeU"),
      ep = a("Kwur"),
      ef = a("IYFr"),
      eg = a("OHD8"),
      eh = a("vXFM")
    let ey = ec.Ikc({
        items: ec.YOg(
          ec.gMt("status", [
            ec.Ikc({
              status: ec.euz("ok"),
              dot_id: ec.YjP(),
              room_id: ec.YjP(),
              last_active_at: eu.w$({ offset: !0 }).nullable(),
              unread_count: ec
                .aig()
                .int()
                .nonnegative()
                .transform((e) => Math.min(e, 10)),
              notification_setting: ec.k5n(["active", "muted"]),
            }),
            ec.Ikc({ status: ec.k5n(["no_room", "unavailable"]), dot_id: ec.YjP() }),
          ]),
        ),
      }),
      ex = (0, o.T1)($.u, (e) => ({ pending: null }), { autoDispose: !0 }),
      ev = (0, o.un)(
        $.u,
        ({ get: e }) => {
          let t = e(em.tE),
            a = e(em.hp),
            n = e(eh.M1)
          return null != t && null != a && n?.length
            ? { accountId: t, userId: a, dotIds: [...new Set(n.map((e) => e.id))].sort() }
            : null
        },
        { isEqual: ed() },
      ),
      eb = (0, o.vU)(
        $.u,
        (e, { get: t }) => {
          let a = null == e ? null : t(ex, e)
          return {
            queryKey: ["team-dot-activity", e],
            enabled: !1,
            retry: !1,
            queryFn:
              null == e || null == a
                ? es.hT
                : async ({ client: t, queryKey: n, signal: i }) => {
                    let s = a.pending
                    a.pending = null
                    let r = t.getQueryData(n),
                      l = s instanceof Set && null != r,
                      o = l ? [...s] : e.dotIds,
                      d = await Promise.all(
                        el()(o, 50).map(async (t) => {
                          let a = () =>
                              ep.Request.safeRequest("post", "/messaging/dots/activity", {
                                expectedIdentity: { accountId: e.accountId, userId: e.userId },
                                additionalHeaders: { [R.zBc]: e.accountId },
                                requestBody: { dot_ids: t },
                                signal: i,
                              }),
                            n = await a().catch((e) => {
                              if (!(e instanceof Error) || !(0, eg.$)(e)) throw e
                              return (i.throwIfAborted(), a())
                            })
                          return ey.parse(n).items
                        }),
                      )
                    return { ...(l ? r : void 0), ...Object.fromEntries(d.flat().map((e) => [e.dot_id, e])) }
                  },
          }
        },
        { autoDispose: !0 },
      )
    var ew = a("JyQW"),
      e_ = a("SgPg"),
      eC = a("Ciev"),
      eI = a("anyD")
    function eN() {
      let e,
        t = (0, i.c)(4),
        a = (0, o.Ul)(G.Te),
        n = (0, o.Ul)(em.tE),
        s = (0, o.Ul)(em.hp)
      return (
        t[0] !== n || t[1] !== a || t[2] !== s
          ? ((e = a && n && s ? { accountId: n, userId: s } : null), (t[0] = n), (t[1] = a), (t[2] = s), (t[3] = e))
          : (e = t[3]),
        e
      )
    }
    function ej(e) {
      let t = []
      for (let a of (0, eI.l)(e)) {
        let { recipient: e } = a
        "active" === a.status &&
          "role-chatgpt-orbit-owner" === a.role_id &&
          "principal" === e.recipient_type &&
          "user" === e.principal_type &&
          t.push({
            id: e.principal_id,
            name: a.recipient_display_name ?? a.recipient_email ?? null,
            avatarUrl: a.recipient_avatar_url,
          })
      }
      return t
    }
    function eA(e) {
      let t,
        a,
        s,
        r,
        d,
        c,
        p,
        f,
        g = (0, i.c)(28),
        { profile: h, title: y } = e,
        x = (0, m.A)(),
        v = (0, u.useRef)(null),
        w = (0, l.W)(v),
        _ = eN(),
        [C, I] = (0, u.useState)(!1)
      ;(g[0] !== _ ? ((t = _ ?? { accountId: "", userId: "" }), (g[0] = _), (g[1] = t)) : (t = g[1]),
        g[2] !== h.id || g[3] !== t
          ? ((a = { dotId: h.id, identity: t }), (g[2] = h.id), (g[3] = t), (g[4] = a))
          : (a = g[4]))
      let N = (0, o._U)(w && _ ? eI.dotSharingRoster$ : null, a)
      if (g[5] !== x || g[6] !== N?.data?.pages || g[7] !== N?.error) {
        let e
        ;(g[11] !== N?.data?.pages || g[12] !== N?.error
          ? ((e = (0, P.BB)(N?.error) ? [] : (N?.data?.pages ?? [])),
            (g[11] = N?.data?.pages),
            (g[12] = N?.error),
            (g[13] = e))
          : (e = g[13]),
          (r = (s = ej(e)).slice(0, 4).map(eM)),
          (d = x.formatList(r.map(eS).filter(Boolean))),
          (g[5] = x),
          (g[6] = N?.data?.pages),
          (g[7] = N?.error),
          (g[8] = s),
          (g[9] = r),
          (g[10] = d))
      } else ((s = g[8]), (r = g[9]), (d = g[10]))
      let j = d
      return (
        g[14] !== x || g[15] !== s || g[16] !== j || g[17] !== r || g[18] !== N?.hasNextPage || g[19] !== y
          ? ((c =
              r.length > 0 &&
              (0, n.jsx)(ew.m, {
                content: j,
                children: (0, n.jsx)(b.$, {
                  size: "toolbar",
                  color: "ghost",
                  className: "max-w-full px-1!",
                  "aria-label": x.formatMessage(
                    { id: "teamDots.directory.share", defaultMessage: "Share {name}" },
                    { name: y },
                  ),
                  "aria-description": j,
                  "aria-haspopup": "dialog",
                  onClick: () => I(!0),
                  children: (0, n.jsx)("span", {
                    className: "inline-flex min-w-0",
                    "aria-hidden": !0,
                    inert: !0,
                    children: (0, n.jsx)(eC.g, {
                      people: r,
                      totalCount: N?.hasNextPage ? null : s.length,
                      size: "sm",
                      interactive: !1,
                      maskOverlap: !0,
                    }),
                  }),
                }),
              })),
            (g[14] = x),
            (g[15] = s),
            (g[16] = j),
            (g[17] = r),
            (g[18] = N?.hasNextPage),
            (g[19] = y),
            (g[20] = c))
          : (c = g[20]),
        g[21] !== _ || g[22] !== h || g[23] !== C
          ? ((p = C && _ && (0, n.jsx)(Y.A, { profile: h, onClose: () => I(!1) })),
            (g[21] = _),
            (g[22] = h),
            (g[23] = C),
            (g[24] = p))
          : (p = g[24]),
        g[25] !== c || g[26] !== p
          ? ((f = (0, n.jsxs)("div", { ref: v, className: "flex min-h-7 min-w-0 items-center", children: [c, p] })),
            (g[25] = c),
            (g[26] = p),
            (g[27] = f))
          : (f = g[27]),
        f
      )
    }
    function eS(e) {
      return e.label
    }
    function eM(e) {
      return {
        id: e.id,
        label: e.name ?? "",
        avatar: (0, n.jsx)(e_.T, { avatarUrl: e.avatarUrl, colorKey: e.id, name: e.name, size: "sm" }),
      }
    }
    var ek = a("uZdX"),
      eD = a("ufxj"),
      eT = "row-RWelVW",
      eq = "onHover-L8lfuo"
    let eP = (0, I._)(
        async () => (await Promise.all([a.e(854102), a.e(133510), a.e(693120)]).then(() => a("ZMV9"))).TeamActivityPage,
        { fallback: (0, n.jsx)(M.u, { fillParent: !0 }) },
      ),
      eE = (0, s.Ee)($.u, (e, { get: t }) => e.derived$(null, () => (t(V.Oe) && t(v.$O) ? t(en.Cw) : null))),
      ez = (0, o.i1)($.u, (e, { get: t }) => {
        let a = t(eh.Ur)[e],
          n = t(eb, t(ev)).data
        return a.map((e) => {
          let a = n?.[e.id],
            i = a?.status === "ok" ? a : null
          return {
            profile: e,
            lastActiveAt: a?.status === "no_room" ? null : i?.last_active_at,
            newlyShared: t(en.KV, e.id),
            unread: i?.notification_setting === "active" ? i.unread_count : null,
          }
        })
      })
    function eU() {
      let e,
        t,
        a,
        s,
        r,
        l,
        d,
        c,
        y,
        v,
        b,
        w,
        _,
        C,
        I,
        N = (0, i.c)(47),
        A = (0, o.gh)($.u),
        S = (0, m.A)(),
        [q, U] = (0, f.ok)(),
        O = (0, o.Ul)(eh.ie),
        R = (0, o._U)(ei.dx, z.L)
      N[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = { name: "orbit.navigation" }), (N[0] = e)) : (e = N[0])
      let B = (0, o._U)(g.G, e),
        F = (0, o.Ul)(!!O && !!B.isCapable && k.Xr)
      N[1] !== F || N[2] !== q
        ? ((t = F && "activities" === q.get("tab")), (N[1] = F), (N[2] = q), (N[3] = t))
        : (t = N[3])
      let L = t,
        W = (0, o.Ul)(O && B.isCapable && !L ? E.RU : null),
        K = (0, o.Ul)(!!L || eh.QO) || (F && W?.isSuccess === !0),
        G = K && !L ? ez : null,
        Q = (0, o.Ul)(G ? T.ln : null),
        Y = (0, o.Ul)(G ? ev : null),
        H = (0, o._U)(G, "mine"),
        J = (0, o._U)("managed" === q.get("view") ? null : G, "shared")
      N[4] !== W ? ((a = W?.isError && !(0, P.BB)(W.error)), (N[4] = W), (N[5] = a)) : (a = N[5])
      let V = a
      ;(N[6] !== Y || N[7] !== A
        ? ((s = () => {
            if (null != Y) {
              let e, t, a, n, i, s, r, l, o, d, c, u, m
              return (
                (n = A.get(ex, Y)),
                (i = !1),
                (s = !1),
                (r = () => {
                  ;((t = void 0),
                    (s = !0),
                    A.get(eb, Y)
                      .refetch({ cancelRefetch: !1 })
                      .finally(() => {
                        ;((s = !1), l())
                      }))
                }),
                (l = () => {
                  i ||
                    s ||
                    null != t ||
                    null == n.pending ||
                    "hidden" === document.visibilityState ||
                    (t = setTimeout(r, 300))
                }),
                (o = (e) => {
                  ;(null == e
                    ? (n.pending = "all")
                    : null == n.pending
                      ? (n.pending = new Set([e]))
                      : "all" !== n.pending && n.pending.add(e),
                    l())
                }),
                (d = () => {
                  if ("all" === n.pending) return void l()
                  let e = A.query.getData(eb, Y)
                  if (null == e) {
                    s || o()
                    return
                  }
                  for (let t of Object.values(e)) "ok" === t.status && o(t.dot_id)
                }),
                (c = () => {
                  ;(clearTimeout(a),
                    i ||
                      !0 === e ||
                      "hidden" === document.visibilityState ||
                      (a = setTimeout(() => {
                        ;(d(), c())
                      }, 6e4)))
                }),
                (u = () => {
                  ;("hidden" === document.visibilityState ? (clearTimeout(t), (t = void 0)) : d(), c())
                }),
                (m = (0, ef.m)({
                  ...{
                    onSubscribedChange: (t) => {
                      ;((e = t), c())
                    },
                    onUpdate: (e) => {
                      if ("resync" === e.type) return void d()
                      if (!("roomId" in e) || "typing" === e.type) return
                      let t = Object.values(A.query.getData(eb, Y) ?? {}).find(
                        (t) => "ok" === t.status && t.room_id === e.roomId,
                      )
                      null != t && o(t.dot_id)
                    },
                  },
                  accountId: Y.accountId,
                  userId: Y.userId,
                })),
                document.addEventListener("visibilitychange", u),
                window.addEventListener("focus", d),
                (n.pending = "all"),
                "hidden" !== document.visibilityState && (clearTimeout(t), r()),
                c(),
                () => {
                  ;((i = !0),
                    clearTimeout(t),
                    clearTimeout(a),
                    (n.pending = null),
                    document.removeEventListener("visibilitychange", u),
                    window.removeEventListener("focus", d),
                    m())
                }
              )
            }
          }),
          (r = [Y, A]),
          (N[6] = Y),
          (N[7] = A),
          (N[8] = s),
          (N[9] = r))
        : ((s = N[8]), (r = N[9])),
        (0, u.useEffect)(s, r))
      let Z = F && W?.isLoading
      if (!K && !Z) {
        if ((!O && R) || (O && (B.isLoading || W?.isLoading))) {
          let e
          return (
            N[10] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(M.u, { delay: !1 })), (N[10] = e))
              : (e = N[10]),
            e
          )
        }
        if (!V) {
          let e
          return (
            N[11] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(f.C5, { to: "/", replace: !0 })), (N[11] = e))
              : (e = N[11]),
            e
          )
        }
      }
      N[12] !== F || N[13] !== S || N[14] !== q || N[15] !== U || N[16] !== L
        ? ((l = F
            ? (0, n.jsx)(j.t, {
                variant: "compactSegmentedPill",
                scrollable: !0,
                ariaLabel: S.formatMessage(ek.tt),
                selectedKey: L ? "activities" : "dots",
                tabs: [
                  { key: "dots", name: (0, n.jsx)(p.A, { id: "teamDots.directory.dotsTab", defaultMessage: "Dots" }) },
                  {
                    key: "activities",
                    name: (0, n.jsx)(p.A, { id: "teamDots.directory.activitiesTab", defaultMessage: "Activity" }),
                  },
                ],
                onSelect: (e) => {
                  let t = new URLSearchParams(q)
                  ;("activities" === e ? (t.delete("view"), t.set("tab", "activities")) : t.delete("tab"), U(t))
                },
              })
            : null),
          (N[12] = F),
          (N[13] = S),
          (N[14] = q),
          (N[15] = U),
          (N[16] = L),
          (N[17] = l))
        : (l = N[17])
      let X = l,
        ee = L ? "header" : void 0
      ;(N[18] !== X
        ? ((d =
            X &&
            (0, n.jsx)(h.FL, { desktopPlacement: "titlebar", children: (0, n.jsx)(x.oE, { inset: !1, children: X }) })),
          (N[18] = X),
          (N[19] = d))
        : (d = N[19]),
        N[20] !== L ? ((c = L && (0, n.jsx)(eP, {})), (N[20] = L), (N[21] = c)) : (c = N[21]),
        N[22] !== Z ? ((y = Z && (0, n.jsx)(M.u, { delay: !1 })), (N[22] = Z), (N[23] = y)) : (y = N[23]))
      let et = L || Z
      return (
        N[24] !== H ? ((v = H ?? []), (N[24] = H), (N[25] = v)) : (v = N[25]),
        N[26] !== J ? ((b = J ?? []), (N[26] = J), (N[27] = b)) : (b = N[27]),
        N[28] !== Q || N[29] !== A
          ? ((w = null != Q ? () => (0, D.openDotHubCreatePage)(A) : void 0), (N[28] = Q), (N[29] = A), (N[30] = w))
          : (w = N[30]),
        N[31] !== K || N[32] !== W || N[33] !== V
          ? ((_ = !K && V ? () => void W.refetch() : void 0), (N[31] = K), (N[32] = W), (N[33] = V), (N[34] = _))
          : (_ = N[34]),
        N[35] !== et || N[36] !== v || N[37] !== b || N[38] !== w || N[39] !== _
          ? ((C = (0, n.jsx)(eO, { hidden: et, mine: v, shared: b, onCreate: w, onRetry: _ })),
            (N[35] = et),
            (N[36] = v),
            (N[37] = b),
            (N[38] = w),
            (N[39] = _),
            (N[40] = C))
          : (C = N[40]),
        N[41] !== C || N[42] !== ee || N[43] !== d || N[44] !== c || N[45] !== y
          ? ((I = (0, n.jsxs)(h.bn, {
              contentInset: "when-present",
              divider: ee,
              hideContentFade: !0,
              children: [d, c, y, C],
            })),
            (N[41] = C),
            (N[42] = ee),
            (N[43] = d),
            (N[44] = c),
            (N[45] = y),
            (N[46] = I))
          : (I = N[46]),
        I
      )
    }
    function eO(e) {
      let t,
        a,
        s,
        l,
        o,
        d,
        c,
        g,
        h = (0, i.c)(28),
        { hidden: y, mine: x, shared: v, onCreate: w, onRetry: _ } = e,
        I = (0, m.A)(),
        [j, A] = (0, f.ok)(),
        M = "managed" === j.get("view") ? "managed" : "all",
        k = (0, u.useRef)(null),
        D = (0, u.useId)(),
        T = (0, u.useId)(),
        q = (0, u.useRef)(null),
        [P, E] = (0, u.useState)("")
      if (y) return null
      h[0] !== I
        ? ((t = I.formatMessage({ id: "teamDots.directory.search", defaultMessage: "Search" })), (h[0] = I), (h[1] = t))
        : (t = h[1])
      let z = t
      h[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = function () {
            ;(E(""), q.current?.focus())
          }),
          (h[2] = a))
        : (a = h[2])
      let U = a
      return (
        h[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)("h1", {
              className: "shrink-0 text-heading-lg leading-8 font-medium tracking-tight text-default",
              children: (0, n.jsx)(p.A, { id: "teamDots.directory.heading", defaultMessage: "Team dots" }),
            })),
            (h[3] = s))
          : (s = h[3]),
        h[4] !== I || h[5] !== _ || h[6] !== P || h[7] !== D || h[8] !== z
          ? ((l =
              !_ &&
              (0, n.jsx)(N.s, {
                id: D,
                inputRef: q,
                inputRole: "searchbox",
                clearLabel: I.formatMessage({
                  id: "teamDots.directory.clearField",
                  defaultMessage: "Clear search field",
                }),
                label: z,
                placeholder: z,
                variant: "toolbar-compact",
                toolbarIconTone: "tertiary",
                className:
                  "ms-auto min-w-0 basis-60 @max-[541px]/directory:order-last @max-[541px]/directory:basis-full",
                searchQuery: P,
                onSearchQueryChange: E,
                onKeyDown: (e) => {
                  "Escape" === e.key &&
                    P &&
                    !e.nativeEvent.isComposing &&
                    (e.preventDefault(), e.stopPropagation(), U())
                },
              })),
            (h[4] = I),
            (h[5] = _),
            (h[6] = P),
            (h[7] = D),
            (h[8] = z),
            (h[9] = l))
          : (l = h[9]),
        h[10] !== w
          ? ((o =
              w &&
              (0, n.jsxs)(b.$, {
                onClick: w,
                radius: "full",
                size: "pageAction",
                children: [
                  (0, n.jsx)(C.xFs, {}),
                  (0, n.jsx)(p.A, { id: "teamDots.directory.create", defaultMessage: "Create" }),
                ],
              })),
            (h[10] = w),
            (h[11] = o))
          : (o = h[11]),
        h[12] !== l || h[13] !== o
          ? ((d = (0, n.jsxs)("div", {
              className: "flex min-h-8 items-center justify-between gap-3 @max-[541px]/directory:flex-wrap",
              children: [s, l, o],
            })),
            (h[12] = l),
            (h[13] = o),
            (h[14] = d))
          : (d = h[14]),
        h[15] !== I ||
        h[16] !== x ||
        h[17] !== _ ||
        h[18] !== T ||
        h[19] !== j ||
        h[20] !== P ||
        h[21] !== A ||
        h[22] !== v ||
        h[23] !== M
          ? ((c =
              null != _
                ? (0, n.jsxs)("div", {
                    role: "alert",
                    className: "flex items-center gap-2 text-sm text-secondary",
                    children: [
                      (0, n.jsx)(p.A, {
                        id: "teamDots.directory.loadError",
                        defaultMessage: "Couldn\u2019t load team dots",
                      }),
                      (0, n.jsx)(b.$, {
                        size: "toolbar",
                        onClick: _,
                        children: (0, n.jsx)(p.A, { id: "teamDots.directory.retry", defaultMessage: "Retry" }),
                      }),
                    ],
                  })
                : (0, n.jsxs)(r.bL, {
                    dir: (0, S.b)(I.locale),
                    value: M,
                    onValueChange: (e) => {
                      let t = new URLSearchParams(j)
                      ;("managed" === e ? t.set("view", e) : t.delete("view"),
                        A(t, { replace: !0 }),
                        k.current && (k.current.scrollTop = 0))
                    },
                    children: [
                      (0, n.jsx)(r.B8, {
                        className: "mt-5.5 mb-5 flex flex-wrap items-center gap-1",
                        "aria-label": I.formatMessage({
                          id: "teamDots.directory.views",
                          defaultMessage: "Team dot views",
                        }),
                        children: ["all", "managed"].map((e) =>
                          (0, n.jsx)(
                            r.l9,
                            {
                              value: e,
                              "aria-controls": T,
                              className:
                                "flex h-9 cursor-interaction items-center rounded-full border border-transparent px-3 text-sm leading-normal font-medium text-tertiary select-none hover:bg-secondary-ghost-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset aria-selected:bg-secondary-ghost-hover aria-selected:text-default",
                              children: I.formatMessage(ek.CK[e]),
                            },
                            e,
                          ),
                        ),
                      }),
                      (0, n.jsx)(r.UC, {
                        id: T,
                        value: M,
                        tabIndex: -1,
                        children: (0, n.jsx)(e$, {
                          view: M,
                          term: P.trim().toLowerCase(),
                          onClearSearch: U,
                          groups: "managed" === M ? [x] : [x, v],
                        }),
                      }),
                    ],
                  })),
            (h[15] = I),
            (h[16] = x),
            (h[17] = _),
            (h[18] = T),
            (h[19] = j),
            (h[20] = P),
            (h[21] = A),
            (h[22] = v),
            (h[23] = M),
            (h[24] = c))
          : (c = h[24]),
        h[25] !== d || h[26] !== c
          ? ((g = (0, n.jsx)("div", {
              ref: k,
              className: "@container/directory min-h-0 flex-1 overflow-y-auto overscroll-y-contain pt-13.5 pb-9",
              children: (0, n.jsxs)("div", {
                className: "mx-auto w-full max-w-[1436px] px-[clamp(16px,4%,48px)]",
                children: [d, c],
              }),
            })),
            (h[25] = d),
            (h[26] = c),
            (h[27] = g))
          : (g = h[27]),
        g
      )
    }
    function e$(e) {
      let t,
        a,
        r,
        l,
        c,
        g,
        h,
        x,
        v,
        _,
        C,
        I,
        N = (0, i.c)(30),
        { term: j, onClearSearch: S, view: M, groups: k } = e,
        T = (0, A.wv)(),
        E = (0, m.A)(),
        z = (0, f.zy)()
      N[0] !== z ? ((t = { teamDotReturnLocation: z }), (N[0] = z), (N[1] = t)) : (t = N[1])
      let R = t,
        B = new Intl.Collator(E.locale, { numeric: !0, sensitivity: "base" }),
        F =
          ((_ = (0, i.c)(3)),
          (C = (0, o.gh)($.u)),
          (I = eN()),
          _[0] !== I || _[1] !== C
            ? ((v = (e, t) => {
                if (!I) return !1
                let a = C.query.snapshot(eI.dotSharingRoster$, { dotId: e, identity: I })
                return (
                  !(0, P.BB)(C.queryClient.getQueryState(a.queryKey)?.error) &&
                  ej(a.getData()?.pages ?? []).some((e) => e.name?.toLowerCase().includes(t))
                )
              }),
              (_[0] = I),
              (_[1] = C),
              (_[2] = v))
            : (v = _[2]),
          v),
        L = k.flatMap((e) =>
          e
            .map((e) => {
              let { title: t, icon: a } = (0, O.k)(e.profile, E, "size-10 shrink-0")
              return { ...e, title: t, icon: a, subtitle: (0, n.jsx)(eF, { row: e, now: T }) }
            })
            .filter((e) => {
              let { title: t, profile: a } = e
              return !j || `${t} ${a.description ?? ""}`.toLowerCase().includes(j) || F(a.id, j)
            })
            .sort((e, t) => B.compare(e.title, t.title)),
        ),
        W = (0, u.use)(y.Gc),
        K = (0, d.No)((0, s.yv)(W ? eE : null))
      ;(N[2] !== K || N[3] !== L
        ? ((a = () => {
            if (null != K) {
              let e = L.filter(eB).map(eR)
              e.length && (0, en.a3)(K, e)
            }
          }),
          (r = [K, L]),
          (N[2] = K),
          (N[3] = L),
          (N[4] = a),
          (N[5] = r))
        : ((a = N[4]), (r = N[5])),
        (0, u.useEffect)(a, r))
      let G = (0, o.Ul)(D.directoryJobDraft$)
      N[6] !== G || N[7] !== L
        ? ((l = G?.identityConfirmed
            ? L.find((e) => {
                let { profile: t } = e
                return t.id === G.orbitId
              })
            : void 0),
          (N[6] = G),
          (N[7] = L),
          (N[8] = l))
        : (l = N[8])
      let Q = l
      N[9] !== G || N[10] !== Q || N[11] !== j
        ? ((c = G && (null != Q || G.name.toLowerCase().includes(j))),
          (N[9] = G),
          (N[10] = Q),
          (N[11] = j),
          (N[12] = c))
        : (c = N[12])
      let Y = c
      if (j && !L.length && !Y) {
        let e, t, a
        return (
          N[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)("div", {
                role: "status",
                className: "text-base font-medium",
                children: (0, n.jsx)(p.A, { id: "teamDots.directory.noMatches", defaultMessage: "No matching dots" }),
              })),
              (N[13] = e))
            : (e = N[13]),
          N[14] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)(p.A, { id: "teamDots.directory.clearSearch", defaultMessage: "Clear search" })),
              (N[14] = t))
            : (t = N[14]),
          N[15] !== S
            ? ((a = (0, n.jsxs)("div", {
                className: "flex flex-col items-center gap-3 py-12",
                children: [
                  e,
                  (0, n.jsx)(b.$, { color: "outline", size: "toolbar", radius: "full", onClick: S, children: t }),
                ],
              })),
              (N[15] = S),
              (N[16] = a))
            : (a = N[16]),
          a
        )
      }
      return (
        N[17] !== E || N[18] !== M
          ? ((g = E.formatMessage(ek.CK[M])), (N[17] = E), (N[18] = M), (N[19] = g))
          : (g = N[19]),
        N[20] !== G || N[21] !== Q || N[22] !== R || N[23] !== Y || N[24] !== L || N[25] !== M
          ? ((h =
              L.length > 0 || Y
                ? (0, n.jsxs)("div", {
                    className: "-mx-3 flex flex-col",
                    children: [
                      Y &&
                        (0, n.jsx)(w.D, {
                          presentation: "row",
                          iconContainer: !1,
                          className: eT,
                          descriptionClassName: "truncate text-[12px]! leading-4! text-tertiary!",
                          to: (0, U.fk)(G.clientThreadId),
                          linkState: R,
                          title: (0, n.jsxs)(n.Fragment, {
                            children: [
                              (0, n.jsx)("span", {
                                "aria-hidden": "true",
                                children: Q?.profile.display_name ?? G.name,
                              }),
                              (0, n.jsx)("span", {
                                className: "sr-only",
                                children: (0, n.jsx)(p.A, {
                                  id: "teamDots.directory.draftLink",
                                  defaultMessage: "{name} (Draft)",
                                  values: { name: Q?.profile.display_name ?? G.name },
                                }),
                              }),
                            ],
                          }),
                          description: (0, n.jsx)("span", {
                            "aria-hidden": "true",
                            children: (0, n.jsx)(p.A, { id: "teamDots.directory.draft", defaultMessage: "Draft" }),
                          }),
                          icon:
                            Q?.icon ??
                            (G.customPortrait
                              ? (0, n.jsx)("img", { className: "size-10", alt: "", src: G.customPortrait })
                              : (0, n.jsx)(q.Xm, {
                                  className: "size-10",
                                  avatar: G.avatar ?? null,
                                  useSavedAvatar: !1,
                                })),
                        }),
                      L.filter((e) => {
                        let { profile: t } = e
                        return !Y || t.id !== G.orbitId
                      }).map((e) => {
                        let { profile: t, subtitle: a, newlyShared: i, title: s, icon: r } = e
                        return (0, n.jsx)(
                          w.D,
                          {
                            presentation: "row",
                            iconContainer: !1,
                            className: eT,
                            descriptionClassName: "truncate text-[12px]! leading-4! text-tertiary!",
                            to: (0, U.xP)(t.id),
                            linkState: R,
                            title: (0, n.jsxs)("div", {
                              className: "flex min-w-0 items-center gap-2 text-base leading-5 font-normal",
                              children: [
                                (0, n.jsx)("span", { className: "truncate", children: s }),
                                " ",
                                i && (0, n.jsx)(eD.b, {}),
                              ],
                            }),
                            actionsPlacement: "center",
                            description: a,
                            icon: r,
                            actions: (0, n.jsxs)("div", {
                              className: "actions-QmjEu3",
                              role: "group",
                              "aria-label": s,
                              children: [
                                (0, n.jsx)(eA, { profile: t, title: s }),
                                (0, n.jsxs)("div", {
                                  className: "flex items-center justify-end gap-1",
                                  children: [
                                    (0, n.jsx)(ea.q, { profile: t, unpinnedClassName: eq }),
                                    (0, n.jsx)("div", {
                                      className: eq,
                                      children: (0, n.jsx)(X, { profile: t, title: s }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          },
                          t.id,
                        )
                      }),
                    ],
                  })
                : (0, n.jsx)("p", {
                    className: "px-2 text-sm text-secondary",
                    children:
                      "managed" === M
                        ? (0, n.jsx)(p.A, {
                            id: "teamDots.directory.noManaged",
                            defaultMessage: "You don\u2019t manage any team dots yet",
                          })
                        : (0, n.jsx)(p.A, { id: "teamDots.directory.empty", defaultMessage: "No team dots yet" }),
                  })),
            (N[20] = G),
            (N[21] = Q),
            (N[22] = R),
            (N[23] = Y),
            (N[24] = L),
            (N[25] = M),
            (N[26] = h))
          : (h = N[26]),
        N[27] !== g || N[28] !== h
          ? ((x = (0, n.jsx)("section", {
              className: "@container/page-grid flex flex-col",
              "aria-label": g,
              children: h,
            })),
            (N[27] = g),
            (N[28] = h),
            (N[29] = x))
          : (x = N[29]),
        x
      )
    }
    function eR(e) {
      return e.profile.id
    }
    function eB(e) {
      return e.newlyShared
    }
    function eF(e) {
      let t,
        a,
        s,
        r,
        d = (0, i.c)(11),
        { row: f, now: g } = e,
        h = (0, m.A)(),
        x = (0, u.useRef)(null)
      d[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { margin: "200px" }), (d[0] = t)) : (t = d[0])
      let v = (0, l.W)(x, t),
        b = (0, u.use)(y.Gc),
        w = (0, o.Ul)(k.Xr),
        {
          data: C,
          error: I,
          hasNextPage: N,
        } = (0, o._U)(w && b && v ? k.xF : null, { tboId: f.profile.id, latestOnly: !0 }) ?? {}
      d[1] !== C || d[2] !== I ? ((a = (0, P.BB)(I) ? void 0 : C), (d[1] = C), (d[2] = I), (d[3] = a)) : (a = d[3])
      let j = a,
        A = j?.[0]?.last_meaningful_update_time,
        S = f.lastActiveAt
      return (
        null != A && (null == S || (0, c.$)(A, S) > 0) ? (S = A) : w && null == S && (null == j || N) && (S = void 0),
        d[4] !== h || d[5] !== S || d[6] !== g || d[7] !== f.unread
          ? ((s = (function (e, t, a, i) {
              let s
              if (
                (null != e &&
                  e > 0 &&
                  (s = (0, n.jsx)(
                    "span",
                    {
                      className: "font-[450] text-info",
                      children:
                        e >= 10
                          ? a.formatMessage(
                              { id: "teamDots.directory.unreadAtLeast", defaultMessage: "{count, number}+ unread" },
                              { count: 10 },
                            )
                          : a.formatMessage(
                              { id: "teamDots.directory.unreadCount", defaultMessage: "{count, number} unread" },
                              { count: e },
                            ),
                    },
                    "unread",
                  )),
                null != t && Number.isFinite(Date.parse(t)))
              ) {
                let e = Math.floor((i.getTime() - Date.parse(t)) / 864e5),
                  r =
                    e > 0
                      ? a.formatRelativeTime(-e, "day", { style: "narrow" })
                      : (0, _.H)(a, t, i, "elapsed", "relative"),
                  l = (0, n.jsx)(
                    "time",
                    {
                      dateTime: t,
                      children: (0, n.jsx)(p.A, {
                        id: "teamDots.directory.lastActive",
                        defaultMessage: "Last active {time}",
                        values: { time: r },
                      }),
                    },
                    "activity",
                  )
                return s
                  ? (0, n.jsx)(p.A, {
                      id: "teamDots.directory.unreadAndActive",
                      defaultMessage: "{unread} \xb7 {activity}",
                      values: { unread: s, activity: l },
                    })
                  : l
              }
              return (
                s ||
                (null === t
                  ? (0, n.jsx)(p.A, { id: "teamDots.directory.noActivityYet", defaultMessage: "No activity yet" })
                  : null)
              )
            })(f.unread, S, h, g)),
            (d[4] = h),
            (d[5] = S),
            (d[6] = g),
            (d[7] = f.unread),
            (d[8] = s))
          : (s = d[8]),
        d[9] !== s
          ? ((r = (0, n.jsx)("span", { ref: x, className: "block h-lh truncate", children: s })),
            (d[9] = s),
            (d[10] = r))
          : (r = d[10]),
        r
      )
    }
  },
}
//# sourceMappingURL=384827.3a88b9c997.js.map
