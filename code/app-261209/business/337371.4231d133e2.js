export const __rspack_esm_ids = [337371]
export const __webpack_modules__ = {
  zJJi(e, t, i) {
    e.exports = i.p + "assets/onboarding-hero-desktop.35cee6f42c.png"
  },
  AVh7(e, t, i) {
    e.exports = i.p + "assets/onboarding-hero-mobile.a43143365f.png"
  },
  Lx2J(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("on57"),
      l = i("Lhpx"),
      a = i("XQvi")
    i.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            i,
            o,
            u,
            c,
            d,
            f,
            h,
            p = (0, n.c)(16)
          p[0] !== e
            ? (({ className: t, density: o, padded: u, variant: c, width: d, ...i } = e),
              (p[0] = e),
              (p[1] = t),
              (p[2] = i),
              (p[3] = o),
              (p[4] = u),
              (p[5] = c),
              (p[6] = d))
            : ((t = p[1]), (i = p[2]), (o = p[3]), (u = p[4]), (c = p[5]), (d = p[6]))
          let m = void 0 === o ? "default" : o,
            g = void 0 === u || u,
            b = void 0 === c ? "default" : c
          return (
            p[7] !== t || p[8] !== m || p[9] !== g || p[10] !== b || p[11] !== d
              ? ((f = (0, r.A)(
                  "flex flex-col overflow-hidden",
                  "search" === b &&
                    "select-none rounded-2xl border border-default bg-surface-elevated-secondary p-3 shadow-lg",
                  "floating" === b
                    ? ["select-none", (0, l.MX)("menu")]
                    : "default" === b && [
                        "border-default bg-surface-elevated-secondary relative w-full rounded-[var(--radius-suggestion-menu,var(--radius-2xl))] border-(length:--suggestion-menu-border-width,1px) shadow-(--suggestion-menu-shadow,none) text-sm",
                        g && a.A.suggestionMenu,
                      ],
                  (0, l.xk)(d),
                  "compact" === m && a.A.compactSuggestionMenu,
                  t,
                )),
                (p[7] = t),
                (p[8] = m),
                (p[9] = g),
                (p[10] = b),
                (p[11] = d),
                (p[12] = f))
              : (f = p[12]),
            p[13] !== i || p[14] !== f
              ? ((h = (0, s.jsx)("div", { className: f, ...i })), (p[13] = i), (p[14] = f), (p[15] = h))
              : (h = p[15]),
            h
          )
        },
        t: function (e) {
          let t,
            i,
            l,
            a,
            o,
            u,
            c = (0, n.c)(12)
          c[0] !== e
            ? (({ className: t, highlighted: i, variant: a, ...l } = e),
              (c[0] = e),
              (c[1] = t),
              (c[2] = i),
              (c[3] = l),
              (c[4] = a))
            : ((t = c[1]), (i = c[2]), (l = c[3]), (a = c[4]))
          let d =
              "search" === (void 0 === a ? "default" : a)
                ? "min-h-9 gap-1.5 rounded-[10px] px-2.5 py-1.5 text-[13px] leading-[18px] font-[510] tracking-[-0.08px] hover:bg-secondary-ghost-hover"
                : "min-h-[var(--app-menu-item-height,0px)] rounded-[var(--suggestion-menu-item-radius,var(--radius-xl))] p-[var(--suggestion-menu-item-padding,var(--app-menu-item-padding,var(--padding-row-y)_var(--padding-row-x)))] text-sm",
            f = i ? "bg-secondary-ghost-hover opacity-100" : "menu-row-opacity"
          return (
            c[5] !== t || c[6] !== d || c[7] !== f
              ? ((o = (0, r.A)(
                  "text-default outline-hidden focus:bg-secondary-ghost-hover cursor-interaction flex w-full shrink-0 items-center overflow-hidden text-start",
                  d,
                  "[content-visibility:auto] [contain-intrinsic-block-size:auto_1lh]",
                  f,
                  t,
                )),
                (c[5] = t),
                (c[6] = d),
                (c[7] = f),
                (c[8] = o))
              : (o = c[8]),
            c[9] !== l || c[10] !== o
              ? ((u = (0, s.jsx)("button", { className: o, type: "button", ...l })),
                (c[9] = l),
                (c[10] = o),
                (c[11] = u))
              : (u = c[11]),
            u
          )
        },
      },
    )
  },
  oBzA(e, t, i) {
    i.d(t, { d: () => W })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("V6y6"),
      l = i("Qj3r"),
      a = i("AApV"),
      o = i("Uokk"),
      u = i("h6fL"),
      c = i("fo2r"),
      d = i("SPnB"),
      f = i("g2p6"),
      h = i("fUne"),
      p = i("uXTt"),
      m = i("OWtl"),
      g = i("WFY2"),
      b = i("zmHi"),
      v = i("FMe2"),
      y = i("h5tZ"),
      x = i("mUDD"),
      w = i("HOLv"),
      _ = i("RNul"),
      j = i("zJJi"),
      A = i("AVh7"),
      S = i("ty20")
    function C(e) {
      let t,
        i,
        r = (0, n.c)(9),
        { businessName: l, loading: a, pending: u, error: c, onContinue: d } = e,
        f = void 0 !== a && a,
        p = void 0 !== u && u,
        m = f ? "full" : "viewport"
      return (
        r[0] !== l || r[1] !== c || r[2] !== f || r[3] !== d || r[4] !== p
          ? ((t = f
              ? (0, s.jsxs)("div", {
                  className:
                    "flex h-full flex-col items-center justify-center gap-6 bg-surface-card p-8 text-center text-default select-none",
                  children: [
                    (0, s.jsx)(h.L3, {
                      className: "text-heading-lg font-semibold",
                      children: (0, s.jsx)(o.A, {
                        id: "businessProfiles.claimOnboarding.loadingTitle",
                        defaultMessage: "Claim profile",
                      }),
                    }),
                    (0, s.jsx)(_.y, {}),
                  ],
                })
              : (0, s.jsxs)("div", {
                  className: "flex flex-col gap-4 text-default select-none",
                  children: [
                    (0, s.jsxs)("picture", {
                      children: [
                        (0, s.jsx)("source", { media: "(max-width: 639px)", srcSet: A }),
                        (0, s.jsx)("img", { alt: "", className: "aspect-2/1 w-full object-cover", src: j }),
                      ],
                    }),
                    (0, s.jsxs)("div", {
                      className: "flex flex-col gap-6 px-6 pb-6 sm:px-8 sm:pb-10",
                      children: [
                        (0, s.jsx)(h.L3, {
                          className: "text-center text-heading-md leading-7 font-semibold sm:text-heading-lg",
                          children: (0, s.jsx)(o.A, {
                            id: "businessProfiles.claimOnboarding.title",
                            defaultMessage: "Claim {businessName} in ChatGPT",
                            values: { businessName: l },
                          }),
                        }),
                        (0, s.jsxs)("ul", {
                          className: "flex flex-col gap-4",
                          children: [
                            (0, s.jsxs)("li", {
                              className: "flex items-start gap-3",
                              children: [
                                (0, s.jsx)(w.I, { asset: b.w, className: "shrink-0" }),
                                (0, s.jsxs)("div", {
                                  className: "flex flex-col gap-0.5 text-base leading-5",
                                  children: [
                                    (0, s.jsx)("p", {
                                      className: "font-semibold",
                                      children: (0, s.jsx)(o.A, {
                                        id: "businessProfiles.claimOnboarding.engagementTitle",
                                        defaultMessage: "See how your business shows up",
                                      }),
                                    }),
                                    (0, s.jsx)("p", {
                                      className: "text-secondary",
                                      children: (0, s.jsx)(o.A, {
                                        id: "businessProfiles.claimOnboarding.engagementDescription",
                                        defaultMessage:
                                          "Track how often your business is mentioned in ChatGPT conversations.",
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, s.jsxs)("li", {
                              className: "flex items-start gap-3",
                              children: [
                                (0, s.jsx)(w.I, { asset: v.T, className: "shrink-0" }),
                                (0, s.jsxs)("div", {
                                  className: "flex flex-col gap-0.5 text-base leading-5",
                                  children: [
                                    (0, s.jsx)("p", {
                                      className: "font-semibold",
                                      children: (0, s.jsx)(o.A, {
                                        id: "businessProfiles.claimOnboarding.discoverTitle",
                                        defaultMessage: "Show customers what you offer",
                                      }),
                                    }),
                                    (0, s.jsx)("p", {
                                      className: "text-secondary",
                                      children: (0, s.jsx)(o.A, {
                                        id: "businessProfiles.claimOnboarding.discoverDescription",
                                        defaultMessage:
                                          "Add your latest products and keep your business info up to date.",
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, s.jsxs)("li", {
                              className: "flex items-start gap-3",
                              children: [
                                (0, s.jsx)(w.I, { asset: y.G, className: "shrink-0" }),
                                (0, s.jsxs)("div", {
                                  className: "flex flex-col gap-0.5 text-base leading-5",
                                  children: [
                                    (0, s.jsx)("p", {
                                      className: "font-semibold",
                                      children: (0, s.jsx)(o.A, {
                                        id: "businessProfiles.claimOnboarding.agentTitle",
                                        defaultMessage: "Help customers make decisions",
                                      }),
                                    }),
                                    (0, s.jsx)("p", {
                                      className: "text-secondary",
                                      children: (0, s.jsx)(o.A, {
                                        id: "businessProfiles.claimOnboarding.agentDescription",
                                        defaultMessage:
                                          "Let your business agent answer their questions with context you control.",
                                      }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, s.jsx)(h.rr, {
                          className: "text-center text-sm text-secondary",
                          children: (0, s.jsx)(o.A, {
                            id: "businessProfiles.claimOnboarding.verificationNotice",
                            defaultMessage:
                              "You\u2019ll need to verify that you\u2019re authorized to represent {businessName}.",
                            values: { businessName: l },
                          }),
                        }),
                        c,
                        (0, s.jsx)(S.d, {
                          loading: p,
                          className: "w-full",
                          size: "formAction",
                          color: "primary",
                          onClick: d,
                          children: (0, s.jsx)(o.A, {
                            id: "businessProfiles.claimOnboarding.getStarted",
                            defaultMessage: "Get started",
                          }),
                        }),
                      ],
                    }),
                  ],
                })),
            (r[0] = l),
            (r[1] = c),
            (r[2] = f),
            (r[3] = d),
            (r[4] = p),
            (r[5] = t))
          : (t = r[5]),
        r[6] !== m || r[7] !== t
          ? ((i = (0, s.jsx)(x.R4, { size: m, variant: "chatgpt", children: t })), (r[6] = m), (r[7] = t), (r[8] = i))
          : (i = r[8]),
        i
      )
    }
    var I = i("R8Ag")
    let k = "oai/apps/hasSeenBusinessProfileClaimOnboarding"
    function E(e) {
      try {
        g.v.warning("Business profile claim onboarding unavailable", { safe: { reason: e } })
      } catch {}
    }
    function P(e) {
      let t,
        i = (0, n.c)(12)
      if ("onClaim" in e) {
        let t, n, r
        return (
          i[0] !== e
            ? ((t = (t) => {
                t || e.onClose()
              }),
              (i[0] = e),
              (i[1] = t))
            : (t = i[1]),
          i[2] !== e.businessName || i[3] !== e.error || i[4] !== e.onClaim || i[5] !== e.pending
            ? ((n = (0, s.jsx)(C, {
                businessName: e.businessName,
                pending: e.pending,
                error: e.error,
                onContinue: e.onClaim,
              })),
              (i[2] = e.businessName),
              (i[3] = e.error),
              (i[4] = e.onClaim),
              (i[5] = e.pending),
              (i[6] = n))
            : (n = i[6]),
          i[7] !== t || i[8] !== n
            ? ((r = (0, s.jsx)(h.lG, {
                open: !0,
                size: "edgeToEdgeSheet",
                variant: "promotional",
                onOpenChange: t,
                children: n,
              })),
              (i[7] = t),
              (i[8] = n),
              (i[9] = r))
            : (r = i[9]),
          r
        )
      }
      return (i[10] !== e ? ((t = (0, s.jsx)(N, { ...e })), (i[10] = e), (i[11] = t)) : (t = i[11]), t)
    }
    function N(e) {
      let t,
        i,
        r,
        l,
        a = (0, n.c)(9)
      ;(a[0] !== e ? (({ required: i, ...t } = e), (a[0] = e), (a[1] = t), (a[2] = i)) : ((t = a[1]), (i = a[2])),
        a[3] !== i ? ((r = { enabled: i }), (a[3] = i), (a[4] = r)) : (r = a[4]))
      let o = (0, c.Ul)(d.o8, r)
      return (
        a[5] !== t || a[6] !== o || a[7] !== i
          ? ((l = i ? (0, s.jsx)(D, { ...t }, String(o)) : (0, s.jsx)(s.Fragment, { children: t.children })),
            (a[5] = t),
            (a[6] = o),
            (a[7] = i),
            (a[8] = l))
          : (l = a[8]),
        l
      )
    }
    function D(e) {
      let t,
        i,
        r,
        l,
        o,
        g,
        b,
        v,
        y,
        x,
        w,
        _,
        j,
        A,
        S,
        P,
        N,
        D,
        M,
        T,
        F,
        R,
        W,
        L,
        B = (0, n.c)(63),
        { businessName: z, children: O, onClose: U, telemetryJourney: $ } = e,
        q = (0, c.gh)(m.u),
        { accountId: K } = (0, u.As)(),
        J = (0, c.Ul)(f.Sk),
        H = (0, c.Ul)(d.o8),
        V = null != K && J === K && null != H
      B[0] !== V ? ((t = { enabled: V }), (B[0] = V), (B[1] = t)) : (t = B[1])
      let { data: G, isError: Q } = (0, c.Ul)(f.s6, t),
        [Z, X] = (0, a.useState)(!1),
        [Y, ee] = (0, a.useState)(null)
      !Z && Q && null == Y && ee("settings_read")
      let et = !V || null == G,
        ei = (0, a.useRef)(null),
        es = (0, a.useRef)(null),
        en = (0, a.useRef)(!1),
        er = null != Y || (V && (Z || (Q && null == G) || G?.seenAnnouncements?.[k] != null))
      ;(B[2] !== er || B[3] !== et || B[4] !== q || B[5] !== $
        ? ((i = () => (er ? void 0 : (0, I.fY)(q, $, et ? "entry" : "onboarding"))),
          (r = [q, $, et, er]),
          (B[2] = er),
          (B[3] = et),
          (B[4] = q),
          (B[5] = $),
          (B[6] = i),
          (B[7] = r))
        : ((i = B[6]), (r = B[7])),
        (0, a.useEffect)(i, r),
        B[8] !== Y || B[9] !== q || B[10] !== $
          ? ((l = () => {
              if (null != Y) {
                let e = (0, I.x$)(q, $, "entry", "load")
                ;(0, I.BR)(q, $, e, "failed", "settings_timeout" === Y ? "timeout" : "unavailable")
              }
            }),
            (o = [q, $, Y]),
            (B[8] = Y),
            (B[9] = q),
            (B[10] = $),
            (B[11] = l),
            (B[12] = o))
          : ((l = B[11]), (o = B[12])),
        (0, a.useEffect)(l, o),
        B[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = () => () => ei.current?.abort()), (b = []), (B[13] = g), (B[14] = b))
          : ((g = B[13]), (b = B[14])),
        (0, a.useEffect)(g, b),
        B[15] !== Y
          ? ((v = () => {
              null != Y && "render" !== Y && E(Y)
            }),
            (y = [Y]),
            (B[15] = Y),
            (B[16] = v),
            (B[17] = y))
          : ((v = B[16]), (y = B[17])),
        (0, a.useEffect)(v, y),
        B[18] !== Y || B[19] !== Z || B[20] !== et
          ? ((x = () => {
              if (Z || null != Y || !et) return
              let e = setTimeout(() => {
                ee("settings_timeout")
              }, 3e3)
              return () => clearTimeout(e)
            }),
            (w = [Y, Z, et]),
            (B[18] = Y),
            (B[19] = Z),
            (B[20] = et),
            (B[21] = x),
            (B[22] = w))
          : ((x = B[21]), (w = B[22])),
        (0, a.useEffect)(x, w),
        B[23] !== U || B[24] !== q || B[25] !== $
          ? ((_ = () => {
              ;((0, I.wj)(q, $), (en.current = !0), ei.current?.abort(), U())
            }),
            (B[23] = U),
            (B[24] = q),
            (B[25] = $),
            (B[26] = _))
          : (_ = B[26]))
      let el = _
      B[27] !== K || B[28] !== V || B[29] !== H || B[30] !== q || B[31] !== G || B[32] !== $
        ? ((j = async () => {
            if (!V || !G || null != ei.current) return
            let e = new AbortController()
            ei.current = e
            let t = (0, I.x$)(q, $, "onboarding", "continue")
            ;(X(!0), (0, I.BR)(q, $, t, "succeeded"))
            try {
              ;(await (0, f.hs)(q, K, k, { userId: H, signal: e.signal })) || E("acknowledgement_unpersisted")
            } catch {
              e.signal.aborted || E("acknowledgement_write")
            }
          }),
          (B[27] = K),
          (B[28] = V),
          (B[29] = H),
          (B[30] = q),
          (B[31] = G),
          (B[32] = $),
          (B[33] = j))
        : (j = B[33])
      let ea = j
      if (er) {
        let e
        return (
          B[34] !== O ? ((e = (0, s.jsx)(s.Fragment, { children: O })), (B[34] = O), (B[35] = e)) : (e = B[35]),
          e
        )
      }
      ;(B[36] !== O ? ((A = (0, s.jsx)(s.Fragment, { children: O })), (B[36] = O), (B[37] = A)) : (A = B[37]),
        B[38] === Symbol.for("react.memo_cache_sentinel") ? ((S = () => ee("render")), (B[38] = S)) : (S = B[38]))
      let eo = et ? void 0 : "edgeToEdgeSheet",
        eu = et ? void 0 : "promotional"
      return (
        B[39] !== et ? ((P = et ? { "aria-describedby": void 0 } : {}), (B[39] = et), (B[40] = P)) : (P = B[40]),
        B[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((N = () => {
              es.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
            }),
            (D = (e) => {
              ;(e.preventDefault(), en.current && es.current?.isConnected && es.current.focus({ preventScroll: !0 }))
            }),
            (B[41] = N),
            (B[42] = D))
          : ((N = B[41]), (D = B[42])),
        B[43] !== P ? ((M = { ...P, onOpenAutoFocus: N, onCloseAutoFocus: D }), (B[43] = P), (B[44] = M)) : (M = B[44]),
        B[45] !== el
          ? ((T = (e) => {
              e || el()
            }),
            (B[45] = el),
            (B[46] = T))
          : (T = B[46]),
        B[47] !== ea ? ((F = () => void ea()), (B[47] = ea), (B[48] = F)) : (F = B[48]),
        B[49] !== z || B[50] !== et || B[51] !== F
          ? ((R = (0, s.jsx)(C, { businessName: z, loading: et, onContinue: F })),
            (B[49] = z),
            (B[50] = et),
            (B[51] = F),
            (B[52] = R))
          : (R = B[52]),
        B[53] !== et || B[54] !== eo || B[55] !== eu || B[56] !== M || B[57] !== T || B[58] !== R
          ? ((W = (0, s.jsx)(h.lG, {
              open: !0,
              size: eo,
              variant: eu,
              unstyledContent: et,
              viewportSized: et,
              closeButtonSize: "large",
              contentProps: M,
              onOpenChange: T,
              children: R,
            })),
            (B[53] = et),
            (B[54] = eo),
            (B[55] = eu),
            (B[56] = M),
            (B[57] = T),
            (B[58] = R),
            (B[59] = W))
          : (W = B[59]),
        B[60] !== A || B[61] !== W
          ? ((L = (0, s.jsx)(p.t, { name: "BusinessProfileClaimOnboarding", fallback: A, onError: S, children: W })),
            (B[60] = A),
            (B[61] = W),
            (B[62] = L))
          : (L = B[62]),
        L
      )
    }
    var M = i("Fo5J"),
      T = i("c4T0"),
      F = i("bY2S"),
      R = i("sXew")
    function W(e) {
      let t,
        i,
        r = (0, n.c)(5),
        l = e.accountId,
        a = e.userId,
        o = e.interestType
      r[0] !== e.target ? ((t = JSON.stringify(e.target)), (r[0] = e.target), (r[1] = t)) : (t = r[1])
      let u = `${l}:${a}:${o}:${t}`
      return (
        r[2] !== e || r[3] !== u ? ((i = (0, s.jsx)(L, { ...e }, u)), (r[2] = e), (r[3] = u), (r[4] = i)) : (i = r[4]),
        i
      )
    }
    function L(e) {
      let t,
        i,
        c,
        d,
        f,
        h,
        p,
        m,
        g,
        b,
        v,
        y,
        x,
        w,
        _ = (0, n.c)(80),
        {
          accountId: j,
          userId: A,
          interestType: S,
          funnelJourneyId: C,
          target: I,
          joinTarget: k,
          businessName: E,
          required: N,
          dispute: D,
          verifyAccess: W,
          fallback: L,
          preview: B,
          onClose: z,
          onDone: O,
          onBack: U,
          onAdmitted: $,
          onCheckFailed: q,
          children: K,
        } = e,
        J = void 0 === O ? z : O,
        H = void 0 === U ? z : U,
        V = (0, a.useId)(),
        { email: G } = (0, u.As)(),
        [Q, Z] = (0, a.useState)(!1),
        [X, Y] = (0, a.useState)(!1),
        [ee, et] = (0, a.useState)(),
        ei = (0, a.useRef)(!0),
        es = (0, a.useRef)(!1)
      ;(_[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => (
            (ei.current = !0),
            () => {
              ei.current = !1
            }
          )),
          (i = []),
          (_[0] = t),
          (_[1] = i))
        : ((t = _[0]), (i = _[1])),
        (0, a.useEffect)(t, i))
      let en = (0, r.jE)()
      _[2] !== j || _[3] !== V || _[4] !== S || _[5] !== I || _[6] !== A
        ? ((c = ["business-profile-entry", j, A, S, I, V]),
          (_[2] = j),
          (_[3] = V),
          (_[4] = S),
          (_[5] = I),
          (_[6] = A),
          (_[7] = c))
        : (c = _[7])
      let er = c
      _[8] !== j || _[9] !== S || _[10] !== N || _[11] !== I || _[12] !== A || _[13] !== W
        ? ((d = async (e) => {
            let { signal: t } = e
            return (await W?.(), t.throwIfAborted(), N ? (0, R.En)({ accountId: j, userId: A }, S, t, I) : "continue")
          }),
          (_[8] = j),
          (_[9] = S),
          (_[10] = N),
          (_[11] = I),
          (_[12] = A),
          (_[13] = W),
          (_[14] = d))
        : (d = _[14])
      let el = (N && !Q) || null != W
      _[15] !== er || _[16] !== d || _[17] !== el
        ? ((f = {
            queryKey: er,
            queryFn: d,
            enabled: el,
            staleTime: 1 / 0,
            gcTime: 0,
            retry: !1,
            refetchOnMount: !1,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
          }),
          (_[15] = er),
          (_[16] = d),
          (_[17] = el),
          (_[18] = f))
        : (f = _[18])
      let { data: ea, isError: eo, isFetching: eu, refetch: ec } = (0, l.I)(f),
        ed = D || "creation" === S,
        ef = (0, a.useRef)(!1)
      ;(_[19] !== ed || _[20] !== ea || _[21] !== $ || _[22] !== N
        ? ((p = () => {
            ed && N && !ef.current && "continue" === ea && ((ef.current = !0), $?.())
          }),
          (h = [ed, N, ea, $]),
          (_[19] = ed),
          (_[20] = ea),
          (_[21] = $),
          (_[22] = N),
          (_[23] = h),
          (_[24] = p))
        : ((h = _[23]), (p = _[24])),
        (0, a.useEffect)(p, h),
        _[25] !== eo || _[26] !== q
          ? ((m = () => {
              eo && q?.()
            }),
            (g = [eo, q]),
            (_[25] = eo),
            (_[26] = q),
            (_[27] = m),
            (_[28] = g))
          : ((m = _[27]), (g = _[28])),
        (0, a.useEffect)(m, g),
        _[29] !== $
          ? ((b = function () {
              ;(et(void 0), Z(!0), $?.())
            }),
            (_[29] = $),
            (_[30] = b))
          : (b = _[30]))
      let eh = b
      _[31] !== eh || _[32] !== en || _[33] !== er || _[34] !== ec
        ? ((v = async function () {
            if (es.current) return
            ;((es.current = !0), Y(!0))
            let e = en.getQueryData(er) ?? (await ec({ cancelRefetch: !1 })).data
            ;((es.current = !1), ei.current && (Y(!1), "continue" === e ? eh() : e && et(e)))
          }),
          (_[31] = eh),
          (_[32] = en),
          (_[33] = er),
          (_[34] = ec),
          (_[35] = v))
        : (v = _[35])
      let ep = v
      if (Q || (ed && "continue" === ea)) {
        let e
        return (
          _[36] !== K ? ((e = (0, s.jsx)(s.Fragment, { children: K })), (_[36] = K), (_[37] = e)) : (e = _[37]),
          e
        )
      }
      if (!N && (null == W || "continue" === ea)) {
        let e
        return (
          _[38] !== K ? ((e = (0, s.jsx)(s.Fragment, { children: K })), (_[38] = K), (_[39] = e)) : (e = _[39]),
          e
        )
      }
      if (!N || (ed && !ea)) {
        let e, t
        return (
          _[40] !== eo || _[41] !== H || _[42] !== q || _[43] !== ec
            ? ((e = eo && null == q && (0, s.jsx)(T.W, { onBack: H, onRetry: () => void ec() })),
              (_[40] = eo),
              (_[41] = H),
              (_[42] = q),
              (_[43] = ec),
              (_[44] = e))
            : (e = _[44]),
          _[45] !== L || _[46] !== e
            ? ((t = (0, s.jsxs)(s.Fragment, { children: [L, e] })), (_[45] = L), (_[46] = e), (_[47] = t))
            : (t = _[47]),
          t
        )
      }
      let em = ee ?? (ed && "continue" !== ea ? ea : void 0)
      if (em) {
        let e, t, i
        _[48] !== k || _[49] !== I ? ((e = JSON.stringify(I ?? k)), (_[48] = k), (_[49] = I), (_[50] = e)) : (e = _[50])
        let n = I ?? k,
          r = null == I && null != k
        return (
          _[51] !== E || _[52] !== S
            ? ((t = "creation" === S ? (0, M.Gk)((0, M.vm)(E)) : void 0), (_[51] = E), (_[52] = S), (_[53] = t))
            : (t = _[53]),
          _[54] !== j ||
          _[55] !== E ||
          _[56] !== G ||
          _[57] !== C ||
          _[58] !== S ||
          _[59] !== H ||
          _[60] !== J ||
          _[61] !== B ||
          _[62] !== eh ||
          _[63] !== em ||
          _[64] !== e ||
          _[65] !== n ||
          _[66] !== r ||
          _[67] !== t ||
          _[68] !== A
            ? ((i = (0, s.jsx)(
                F.$,
                {
                  accountId: j,
                  userId: A,
                  email: G,
                  interestType: S,
                  funnelJourneyId: C,
                  businessName: E,
                  target: n,
                  attributionOnly: r,
                  preview: B,
                  pageManager: t,
                  initialStatus: em,
                  onBack: H,
                  onDone: J,
                  onContinue: eh,
                },
                e,
              )),
              (_[54] = j),
              (_[55] = E),
              (_[56] = G),
              (_[57] = C),
              (_[58] = S),
              (_[59] = H),
              (_[60] = J),
              (_[61] = B),
              (_[62] = eh),
              (_[63] = em),
              (_[64] = e),
              (_[65] = n),
              (_[66] = r),
              (_[67] = t),
              (_[68] = A),
              (_[69] = i))
            : (i = _[69]),
          i
        )
      }
      _[70] !== ep ? ((y = () => void ep()), (_[70] = ep), (_[71] = y)) : (y = _[71])
      let eg = X || ("claim" === S && eu)
      return (
        _[72] !== eo
          ? ((x = eo
              ? (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-danger",
                  children: (0, s.jsx)(o.A, {
                    id: "businessProfiles.entry.retryClaim",
                    defaultMessage: "Couldn\u2019t check access. Try again.",
                  }),
                })
              : void 0),
            (_[72] = eo),
            (_[73] = x))
          : (x = _[73]),
        _[74] !== E || _[75] !== H || _[76] !== y || _[77] !== eg || _[78] !== x
          ? ((w = (0, s.jsx)(P, { businessName: E, onClose: H, onClaim: y, pending: eg, error: x })),
            (_[74] = E),
            (_[75] = H),
            (_[76] = y),
            (_[77] = eg),
            (_[78] = x),
            (_[79] = w))
          : (w = _[79]),
        w
      )
    }
  },
  M7Ig(e, t, i) {
    i.d(t, { BusinessProfilesSearchView: () => st })
    var s = i("alUj"),
      n = i("niyd"),
      r = i("zGRL"),
      l = i("fo2r"),
      a = i("AApV"),
      o = i("ho10"),
      u = i("VsZQ"),
      c = i("Uokk"),
      d = i("To5n"),
      f = i("SPnB"),
      h = i("gBBO"),
      p = i("h6fL"),
      m = i("rCC2"),
      g = i("g2p6"),
      b = i("ygO2"),
      v = i("bVeK"),
      y = i("okCa"),
      x = i("YhpF"),
      w = i("RNul"),
      _ = i("Lx2J"),
      j = i("ibLK"),
      A = i("OWtl"),
      S = i("OMIV"),
      C = i("v2mk"),
      I = i("WFY2"),
      k = i("iC84"),
      E = i("jUt5"),
      P = i("rR1h"),
      N = i("zmHi"),
      D = i("FMe2"),
      M = i("h5tZ"),
      T = i("fUne"),
      F = i("mUDD"),
      R = i("HOLv"),
      W = i("zJJi"),
      L = i("AVh7")
    function B(e) {
      let t,
        i,
        r,
        l,
        a,
        o,
        u,
        d,
        f,
        h,
        p,
        m,
        g,
        v,
        y,
        x,
        w,
        _,
        j = (0, n.c)(31),
        { creationEnabled: A, open: S, onClose: C, onContinue: I, onReturnFocus: k } = e,
        E = void 0 !== A && A
      ;(j[0] !== k
        ? ((t = {
            "aria-describedby": void 0,
            onCloseAutoFocus: (e) => {
              ;(e.preventDefault(), k())
            },
          }),
          (j[0] = k),
          (j[1] = t))
        : (t = j[1]),
        j[2] !== C
          ? ((i = (e) => {
              e || C()
            }),
            (j[2] = C),
            (j[3] = i))
          : (i = j[3]),
        j[4] !== E || j[5] !== I
          ? ((r = (e) => {
              ;(e.preventDefault(), E && I())
            }),
            (j[4] = E),
            (j[5] = I),
            (j[6] = r))
          : (r = j[6]),
        j[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsxs)("picture", {
              children: [
                (0, s.jsx)("source", { media: "(max-width: 639px)", srcSet: L }),
                (0, s.jsx)("img", { alt: "", className: "aspect-2/1 w-full object-cover", src: W }),
              ],
            })),
            (j[7] = l))
          : (l = j[7]),
        j[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(T.L3, {
              className: "text-center text-heading-md leading-7 font-semibold sm:text-heading-lg",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creationOnboarding.addBusiness.title",
                defaultMessage: "Add your business to ChatGPT",
              }),
            })),
            (j[8] = a))
          : (a = j[8]),
        j[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(R.I, { asset: N.w, className: "shrink-0" })), (j[9] = o))
          : (o = j[9]),
        j[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)("h3", {
              className: "font-medium sm:text-onboarding-label sm:font-semibold",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creationOnboarding.mentions.title",
                defaultMessage: "See how your business shows up",
              }),
            })),
            (j[10] = u))
          : (u = j[10]),
        j[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsxs)("li", {
              className: "flex items-start gap-3",
              children: [
                o,
                (0, s.jsxs)("div", {
                  className: "flex min-w-0 flex-col gap-0.5 text-base leading-5.25",
                  children: [
                    u,
                    (0, s.jsx)("p", {
                      className: "text-secondary",
                      children: (0, s.jsx)(c.A, {
                        id: "businessProfiles.creationOnboarding.mentions.description",
                        defaultMessage: "Track how often your business is mentioned in ChatGPT conversations.",
                      }),
                    }),
                  ],
                }),
              ],
            })),
            (j[11] = d))
          : (d = j[11]),
        j[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, s.jsx)(R.I, { asset: D.T, className: "shrink-0" })), (j[12] = f))
          : (f = j[12]),
        j[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, s.jsx)("h3", {
              className: "font-medium sm:text-onboarding-label sm:font-semibold",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creationOnboarding.offerings.title",
                defaultMessage: "Show customers what you offer",
              }),
            })),
            (j[13] = h))
          : (h = j[13]),
        j[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, s.jsxs)("li", {
              className: "flex items-start gap-3",
              children: [
                f,
                (0, s.jsxs)("div", {
                  className: "flex min-w-0 flex-col gap-0.5 text-base leading-5.25",
                  children: [
                    h,
                    (0, s.jsx)("p", {
                      className: "text-secondary",
                      children: (0, s.jsx)(c.A, {
                        id: "businessProfiles.creationOnboarding.offerings.description",
                        defaultMessage: "Add your latest products and keep your business info up to date.",
                      }),
                    }),
                  ],
                }),
              ],
            })),
            (j[14] = p))
          : (p = j[14]),
        j[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, s.jsx)(R.I, { asset: M.G, className: "shrink-0" })), (j[15] = m))
          : (m = j[15]),
        j[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, s.jsx)("h3", {
              className: "font-medium sm:text-onboarding-label sm:font-semibold",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creationOnboarding.agent.title",
                defaultMessage: "Help customers make decisions",
              }),
            })),
            (j[16] = g))
          : (g = j[16]),
        j[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, s.jsxs)("div", {
              className: "flex flex-col gap-6 sm:gap-4",
              children: [
                a,
                (0, s.jsxs)("ul", {
                  className: "flex flex-col gap-4",
                  children: [
                    d,
                    p,
                    (0, s.jsxs)("li", {
                      className: "flex items-start gap-3",
                      children: [
                        m,
                        (0, s.jsxs)("div", {
                          className: "flex min-w-0 flex-col gap-0.5 text-base leading-5.25",
                          children: [
                            g,
                            (0, s.jsx)("p", {
                              className: "text-secondary",
                              children: (0, s.jsx)(c.A, {
                                id: "businessProfiles.creationOnboarding.agent.description",
                                defaultMessage:
                                  "Let your business agent answer their questions with context you control.",
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            })),
            (j[17] = v))
          : (v = j[17]))
      let P = !E
      return (
        j[18] !== E
          ? ((y = E
              ? (0, s.jsx)(c.A, {
                  id: "businessProfiles.creationOnboarding.continue.label",
                  defaultMessage: "Get started",
                })
              : (0, s.jsx)(c.A, {
                  id: "businessProfiles.creationOnboarding.comingSoon.label",
                  defaultMessage: "Coming soon",
                })),
            (j[18] = E),
            (j[19] = y))
          : (y = j[19]),
        j[20] !== P || j[21] !== y
          ? ((x = (0, s.jsxs)("div", {
              className: "flex flex-col text-default select-none",
              children: [
                l,
                (0, s.jsxs)("div", {
                  className: "flex flex-col gap-6 p-6 sm:px-8 sm:pt-4 sm:pb-10",
                  children: [
                    v,
                    (0, s.jsx)(b.$, {
                      className: "w-full",
                      disabled: P,
                      type: "submit",
                      size: "formAction",
                      color: "primary",
                      children: y,
                    }),
                  ],
                }),
              ],
            })),
            (j[20] = P),
            (j[21] = y),
            (j[22] = x))
          : (x = j[22]),
        j[23] !== x || j[24] !== r
          ? ((w = (0, s.jsx)(F.R4, { as: "form", size: "viewport", variant: "chatgpt", onSubmit: r, children: x })),
            (j[23] = x),
            (j[24] = r),
            (j[25] = w))
          : (w = j[25]),
        j[26] !== S || j[27] !== w || j[28] !== t || j[29] !== i
          ? ((_ = (0, s.jsx)(T.lG, {
              open: S,
              size: "responsiveSheet",
              variant: "promotional",
              closeButtonSize: "large",
              contentProps: t,
              onOpenChange: i,
              children: w,
            })),
            (j[26] = S),
            (j[27] = w),
            (j[28] = t),
            (j[29] = i),
            (j[30] = _))
          : (_ = j[30]),
        _
      )
    }
    var z = i("oBzA"),
      O = i("OAFn"),
      U = i("Fo5J"),
      $ = i("hZax"),
      q = i("Oklx")
    let K = (0, l.un)(A.u, ({ get: e }) => !1)
    function J(e) {
      let t,
        i = (0, n.c)(3),
        { children: r } = e,
        o = (0, l.Ul)(K),
        u = (0, a.useContext)($.j3),
        c = o ?? (!!u && void 0),
        [d, f] = (0, a.useState)(c)
      return (
        !1 !== d && null != c && c !== d && f(c),
        i[0] !== r || i[1] !== d
          ? ((t = null == d ? (0, s.jsx)(q.bk, {}) : r(d)), (i[0] = r), (i[1] = d), (i[2] = t))
          : (t = i[2]),
        t
      )
    }
    var H = i("cteK"),
      V = i("v7Fs"),
      G = i("Hekr"),
      Q = i("V6y6"),
      Z = i("Qj3r"),
      X = i("kjzf"),
      Y = i("aIId"),
      ee = i("on57"),
      et = i("SZCv"),
      ei = i.n(et),
      es = i("SGsN"),
      en = i("ZEx5"),
      er = i("OHD8"),
      el = i("bIvi"),
      ea = i("eShZ"),
      eo = i("uKVr"),
      eu = i("HTR2"),
      ec = i("ty20"),
      ed = i("x5X9"),
      ef = i("T70E"),
      eh = i("py8O"),
      ep = i("nBtg"),
      em = i("VMws"),
      eg = i("GYJ9"),
      eb = i("oFFd"),
      ev = i("v7Di"),
      ey = i("cvkI"),
      ex = i("RER9"),
      ew = i("ntZH"),
      e_ = i("EsVX"),
      ej = i("kArL"),
      eA = i("bKwc"),
      eS = i("iFvj"),
      eC = i("oZQC"),
      eI = i("AW7I"),
      ek = i("fi0l"),
      eE = i("nhlW"),
      eP = i("AE0M"),
      eN = i("bY2S"),
      eD = i("sXew"),
      eM = i("b2Ns"),
      eT = i("OwXb"),
      eF = i("LwFr")
    function eR(e) {
      let t = e.normalize("NFKC").toLowerCase().replace(/\s/gu, "")
      return t.replace(/\p{P}/gu, "") || t
    }
    var eW = i("mO5k"),
      eL = i("Cr32"),
      eB = i("Nx5n"),
      ez = i("QS9J"),
      eO = i("sfaI"),
      eU = i("LQE8"),
      e$ = i("XcNx"),
      eq = i("T1PX"),
      eK = i("UF7O"),
      eJ = i("aSrT"),
      eH = i("YHga"),
      eV = i("Ls9F"),
      eG = i("uAf3"),
      eQ = i("l4He")
    function eZ(e) {
      if (null != e) return (0, ez.E)(e, eU.i)
    }
    function eX(e) {
      let t,
        i,
        r,
        l,
        o,
        d,
        f,
        h,
        m,
        g,
        b,
        v,
        y,
        x,
        w,
        _,
        j,
        A,
        S,
        C,
        I = (0, n.c)(47),
        {
          initialWorkspaceId: k,
          sourceCreationId: E,
          acquisitionJourneyId: P,
          accountId: N,
          matches: D,
          preparedProfile: M,
          matchedAddress: F,
          selectionQueryKey: R,
          onClose: W,
          onCloseAfterApproval: L,
          onWaitlistDone: B,
          onContinueCreation: O,
          onClaimApproved: U,
          shopifyLocalCreationSessionId: $,
        } = e,
        q = (0, u.A)(),
        K = (0, eq.I)(),
        J = (0, p.As)(),
        H = 1 === D.length ? D[0] : void 0,
        [V, G] = (0, a.useState)(D[0]?.id ?? ""),
        [Q, ee] = (0, a.useState)()
      ;(I[0] !== $ ? ((t = null == $ ? [] : [$]), (I[0] = $), (I[1] = t)) : (t = I[1]),
        I[2] !== N || I[3] !== J.userId || I[4] !== Q || I[5] !== q.locale || I[6] !== V || I[7] !== t
          ? ((i = ["creation-chooser-claim", N, J.userId, q.locale, V, Q, ...t]),
            (I[2] = N),
            (I[3] = J.userId),
            (I[4] = Q),
            (I[5] = q.locale),
            (I[6] = V),
            (I[7] = t),
            (I[8] = i))
          : (i = I[8]))
      let et = i,
        { isPending: ei } = (0, Y.E)({ queries: Q ? [{ queryKey: et, queryFn: X.hT, gcTime: 0 }] : [] })[0] ?? {}
      I[9] !== V ? ((r = (e) => e.id === V), (I[9] = V), (I[10] = r)) : (r = I[10])
      let es = D.find(r)
      I[11] !== F
        ? ((l = function (e) {
            return e?.address || (e?.hasExactAddress ? F : void 0)
          }),
          (I[11] = F),
          (I[12] = l))
        : (l = I[12])
      let en = l,
        er = es?.profile,
        el = es?.place,
        eo =
          null != el ||
          (null != er &&
            !er.can_manage &&
            null == er.ownership.current_request &&
            ("claim" === er.ownership.available_action || "dispute" === er.ownership.available_action)),
        {
          data: eu,
          error: ec,
          isLoading: ed,
        } = (0, Z.I)({
          queryKey: ["business-profile-creation-match-details", N, J.userId, es?.id, q.locale],
          enabled:
            (null != el ||
              (er?.business_type === "local" && (null == R || "dispute" === er.ownership.available_action))) &&
            J.accountId === N &&
            null != J.userId,
          retry: !1,
          staleTime: 1 / 0,
          gcTime: 0,
          queryFn: async (e) => {
            let { signal: t } = e
            if (null != el)
              return (0, eV.KQ)(el.entity_lookup_id, {
                accountId: N,
                locale: q.locale,
                signal: AbortSignal.any([t, AbortSignal.timeout(3e3)]),
              })
            if (null == er) return null
            let i = await (0, eH.V)({
              profileId: er.business_profile_id,
              expectedAction: er.ownership.available_action,
              accountId: N,
              signal: t,
            })
            return (t.throwIfAborted(), null == i)
              ? null
              : (0, eV.KQ)(i.entity_lookup_id, { accountId: N, locale: q.locale, signal: t })
          },
        }),
        ef = null
      I[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = function () {
            ee(void 0)
          }),
          (I[13] = o))
        : (o = I[13])
      let eh = o,
        ep = null == Q ? void 0 : eh,
        eg = eu ?? void 0
      ;(null != R || null != Q) &&
        null != es &&
        (ef = (0, s.jsx)(eS.CanonicalProfileClaim, {
          initialWorkspaceId: k,
          sourceCreationId: E,
          acquisitionJourneyId: P,
          accountId: N,
          entryAdmitted: eo,
          shopifyLocalCreationSessionId: $,
          telemetryEntryPoint: "creation_duplicate",
          ...(es.place ? { place: es.place } : { profileId: es.profile.business_profile_id, preparedProfile: M }),
          onCreationClaimUnavailable: null != es.place ? (e) => O("unavailable", e) : void 0,
          onCreationClaimApproved: U,
          onWaitlistDone: B,
          onCloseAfterApproval: L,
          replaceOnAgentCompletion: !0,
          onBackToMatchPicker: ep,
          allowCreationDispute: !0,
          selectionQueryKey: R ?? et,
          showLoadingDialog: !1,
          waitingForPlaceDetails: null != el && ed,
          publicDetails: eg,
          readRegisteredPlace:
            null != el && ea.FetchError.hasStatus(ec, 404)
              ? (e) => (0, eV.KQ)(el.entity_lookup_id, { accountId: N, locale: q.locale, signal: e })
              : void 0,
          onClose: W,
        }))
      let eb = er ? (0, eK.sX)(er, eg) : el && (0, eK.qn)(el, eg)
      ;(I[14] === Symbol.for("react.memo_cache_sentinel")
        ? ((d = (0, e$.x)({ browser: !0 })), (I[14] = d))
        : (d = I[14]),
        I[15] !== W ? ((f = () => W()), (I[15] = W), (I[16] = f)) : (f = I[16]),
        I[17] !== P
          ? ((h = (0, s.jsx)(em.IN, { flow: "create", screen: "existing_profile_match", journeyId: P })),
            (I[17] = P),
            (I[18] = h))
          : (h = I[18]),
        I[19] !== q ? ((m = q.formatMessage(eQ.W.chatNavigation)), (I[19] = q), (I[20] = m)) : (m = I[20]),
        I[21] !== W ? ((g = () => W()), (I[21] = W), (I[22] = g)) : (g = I[22]),
        I[23] !== H
          ? ((b = (0, s.jsx)(T.L3, {
              className: "text-heading-app leading-tight font-normal",
              children: H
                ? (0, s.jsx)(c.A, {
                    id: "businessProfiles.creation.match.choiceTitle",
                    defaultMessage: "Is this your business?",
                  })
                : (0, s.jsx)(c.A, {
                    id: "businessProfiles.creation.match.addressChoices",
                    defaultMessage: "Is one of these businesses yours?",
                  }),
            })),
            (I[23] = H),
            (I[24] = b))
          : (b = I[24]),
        I[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, s.jsx)("p", {
              role: "status",
              className: "text-sm text-secondary",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creation.match.found",
                defaultMessage: "We found an existing business with matching info.",
              }),
            })),
            (I[25] = v))
          : (v = I[25]))
      let ev = null != Q
      ;(I[26] !== q
        ? ((y = q.formatMessage({
            id: "businessProfiles.creation.match.choiceLabel",
            defaultMessage: "Existing business",
          })),
          (I[26] = q),
          (I[27] = y))
        : (y = I[27]),
        I[28] !== en || I[29] !== D || I[30] !== H
          ? ((x = H
              ? (0, s.jsx)(eO.z.Item, {
                  value: H.id,
                  block: !0,
                  children: (0, s.jsxs)("span", {
                    className: "flex min-w-0 flex-col text-base",
                    children: [
                      (0, s.jsx)(c.A, {
                        id: "businessProfiles.creation.match.yes",
                        defaultMessage: "Yes, this is my business",
                      }),
                      (0, s.jsx)("span", {
                        className: "text-sm text-secondary",
                        children:
                          H.profile?.ownership.available_action === "dispute"
                            ? (0, s.jsx)(c.A, {
                                id: "businessProfiles.creation.match.disputeDescription",
                                defaultMessage: "Request access to this claimed business",
                              })
                            : (0, s.jsx)(c.A, {
                                id: "businessProfiles.creation.match.yesDescription",
                                defaultMessage: "Switch to claiming this existing business",
                              }),
                      }),
                    ],
                  }),
                })
              : D.map((e) =>
                  (0, s.jsx)(
                    eO.z.Item,
                    {
                      value: e.id,
                      block: !0,
                      children: (0, s.jsxs)("span", {
                        className: "flex min-w-0 flex-col text-base",
                        children: [
                          (0, s.jsx)("bdi", { children: e.name }),
                          (0, s.jsx)("bdi", { className: "text-sm text-secondary", children: en(e) }),
                        ],
                      }),
                    },
                    e.id,
                  ),
                )),
            (I[28] = en),
            (I[29] = D),
            (I[30] = H),
            (I[31] = x))
          : (x = I[31]),
        I[32] !== H
          ? ((w = H
              ? (0, s.jsx)(c.A, {
                  id: "businessProfiles.creation.match.no",
                  defaultMessage: "No, this isn\u2019t my business",
                })
              : (0, s.jsx)(c.A, {
                  id: "businessProfiles.creation.match.none",
                  defaultMessage: "None of these are mine",
                })),
            (I[32] = H),
            (I[33] = w))
          : (w = I[33]),
        I[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, s.jsx)("span", {
              className: "text-sm text-secondary",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creation.match.noDescription",
                defaultMessage: "Continue manually creating a new business",
              }),
            })),
            (I[34] = _))
          : (_ = I[34]),
        I[35] !== w
          ? ((j = (0, s.jsx)(eO.z.Item, {
              value: "no",
              block: !0,
              children: (0, s.jsxs)("span", { className: "flex min-w-0 flex-col text-base", children: [w, _] }),
            })),
            (I[35] = w),
            (I[36] = j))
          : (j = I[36]),
        I[37] !== V || I[38] !== ev || I[39] !== y || I[40] !== x || I[41] !== j
          ? ((A = (0, s.jsxs)(eO.z, {
              value: V,
              onChange: G,
              disabled: ev,
              variant: "list",
              className: "rounded-2xl border border-default",
              "aria-label": y,
              children: [x, j],
            })),
            (I[37] = V),
            (I[38] = ev),
            (I[39] = y),
            (I[40] = x),
            (I[41] = j),
            (I[42] = A))
          : (A = I[42]))
      let ey = !V,
        ex = null != Q
      ;(I[43] === Symbol.for("react.memo_cache_sentinel")
        ? ((S = (0, s.jsx)(c.A, { id: "businessProfiles.creation.match.continue", defaultMessage: "Continue" })),
          (I[43] = S))
        : (S = I[43]),
        I[44] !== ey || I[45] !== ex
          ? ((C = (0, s.jsx)(eE.C, {
              type: "submit",
              disabled: ey,
              pending: ex,
              disabledAppearance: "unchanged",
              size: "formAction",
              radius: "full",
              className: "self-start",
              children: S,
            })),
            (I[44] = ey),
            (I[45] = ex),
            (I[46] = C))
          : (C = I[46]))
      let ew = (0, s.jsxs)(eG.d, {
        modal: !d,
        personaActive: !1,
        closeDisabled: !1,
        onClose: f,
        children: [
          h,
          (0, s.jsx)("div", {
            className: "relative h-full overflow-y-auto bg-surface text-base text-default",
            children: (0, s.jsx)(eG.Y, {
              backLabel: m,
              onBack: g,
              busy: !1,
              contentFirstOnMobile: !0,
              preview:
                eb &&
                (0, s.jsx)(eJ.PV, {
                  business: eb,
                  children: (0, s.jsx)(eS.g, {
                    business: { ...eb, address: eb.address || eu?.address || en(es) },
                    details: eg,
                    claimLayout: !0,
                    verified: er?.is_verified ?? !1,
                  }),
                }),
              content: (0, s.jsxs)("form", {
                ref: K ? void 0 : eZ,
                className: "flex w-full max-w-125 flex-col gap-6",
                onSubmit: (e) => {
                  ;(e.preventDefault(),
                    null == Q && ("no" === V ? O("declined") : null != es && ee(crypto.randomUUID())))
                },
                children: [b, v, A, C],
              }),
            }),
          }),
        ],
      })
      return null == ef
        ? ew
        : (0, s.jsxs)(
            z.d,
            {
              accountId: N,
              userId: J.userId,
              interestType: "claim",
              funnelJourneyId: P,
              joinTarget: (0, eD.Lg)(el, er?.business_profile_id),
              target: (0, eD.Lg)(el, er?.ownership.available_action === "claim" ? er.business_profile_id : void 0, $),
              businessName: eb?.name ?? "",
              preview:
                eb &&
                (0, s.jsx)(eJ.PV, {
                  business: eb,
                  children: (0, s.jsx)(eS.g, { business: eb, verified: !1, claimLayout: !0 }),
                }),
              dispute: er?.ownership.available_action === "dispute",
              onDone: B,
              required: eo,
              fallback: ew,
              onBack: ep,
              onClose: () => W(),
              children: [ei ? ew : null, ef],
            },
            es?.id,
          )
    }
    var eY = i("MOLT"),
      e0 = i("jiu1"),
      e1 = i("jBnF"),
      e5 = i("bWvL"),
      e2 = i("zvk9"),
      e3 = i("I2Eu")
    function e7(e) {
      let t,
        i,
        r,
        o,
        d,
        f,
        h,
        p,
        m,
        g,
        v,
        y,
        x,
        w,
        _,
        j,
        S,
        I,
        k,
        E,
        P,
        N = (0, n.c)(84),
        { accountId: D, session: M, accepted: T, onAccepted: F, onUploadingChange: R } = e,
        W = (0, l.gh)(A.u),
        L = (0, u.A)(),
        B = (0, a.useRef)(null),
        [z] = (0, a.useState)(e1.T_),
        [O, U] = (0, a.useState)(null),
        [$, q] = (0, a.useState)(null),
        [K, J] = (0, a.useState)(0),
        [H, V] = (0, a.useState)(!1),
        [G, Q] = (0, a.useState)(null),
        [Z, X] = (0, a.useState)(tn)
      N[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = function (e) {
            X((t) => (t.has(e) ? t : new Set([...t, e])))
          }),
          (N[0] = t))
        : (t = N[0])
      let Y = t
      N[1] !== M
        ? ((i = () =>
            (0, e2.t)(async (e) => {
              null != e.reservation && (await M.abandonMedia(e.reservation.upload_id))
            })),
          (N[1] = M),
          (N[2] = i))
        : (i = N[2])
      let [ee] = (0, a.useState)(i)
      N[3] !== R ? ((r = () => R(!1)), (N[3] = R), (N[4] = r)) : (r = N[4])
      let et = (0, a.useEffectEvent)(r)
      if (
        (N[5] !== ee || N[6] !== et
          ? ((o = () => () => {
              ;(B.current?.abort(), (B.current = null), ee.discard(), et())
            }),
            (N[5] = ee),
            (N[6] = et),
            (N[7] = o))
          : (o = N[7]),
        N[8] !== ee ? ((d = [ee]), (N[8] = ee), (N[9] = d)) : (d = N[9]),
        (0, a.useEffect)(o, d),
        N[10] !== T.details.media?.gallery_upload_ids || N[11] !== T.media_previews?.gallery || N[12] !== L)
      ) {
        let e,
          t = new Map(T.media_previews?.gallery?.map(ts))
        ;(N[14] !== T.details.media?.gallery_upload_ids
          ? ((e = T.details.media?.gallery_upload_ids ?? []),
            (N[14] = T.details.media?.gallery_upload_ids),
            (N[15] = e))
          : (e = N[15]),
          (f = e.map(
            (e, i) =>
              t.get(e) ?? {
                id: e,
                url: "",
                alt: L.formatMessage(
                  {
                    id: "businessProfiles.creation.gallery.photoAtPosition",
                    defaultMessage: "Photo {position, number}",
                  },
                  { position: i + 1 },
                ),
                source: "owner",
              },
          )),
          (N[10] = T.details.media?.gallery_upload_ids),
          (N[11] = T.media_previews?.gallery),
          (N[12] = L),
          (N[13] = f))
      } else f = N[13]
      let ei = f
      N[16] !== L
        ? ((h = L.formatMessage({ id: "businessProfiles.photos.title", defaultMessage: "Photos" })),
          (N[16] = L),
          (N[17] = h))
        : (h = N[17])
      let es = h
      N[18] !== D || N[19] !== ee || N[20] !== F || N[21] !== R || N[22] !== W || N[23] !== z || N[24] !== M
        ? ((p = async function (e) {
            if (null != B.current) return !1
            let t = new AbortController()
            ;((B.current = t), U(e), V(!1), Q(null))
            let i = null,
              s = !1
            R(!0)
            let n = new Set(e.photos.map(ti)),
              r = !1,
              l = !1,
              a = async function () {
                ;(q("selecting"),
                  await z(async () => {
                    if ((t.signal.throwIfAborted(), null == e.expectedRevision))
                      throw Error("Gallery selection is unavailable")
                    ;((e.selectionStarted = !0), ee.submission(n, "pending"))
                    let i = await M.selectMedia({ gallery_upload_ids: e.photos.map(tt) }, e.expectedRevision, t.signal)
                    ;(ee.submission(n, "saved"),
                      t.signal.throwIfAborted(),
                      (e.selectionStarted = !1),
                      (e.expectedRevision = (0, e3.z8)(i)?.accepted_revision ?? null),
                      F(i))
                  }))
              }
            try {
              let o = e.selectionStarted
              o && (await a())
              let u = e.photos.length
              if (null != e.batch) {
                let l = e.batch
                ;(J((0, e5.mP)(l)),
                  q("uploading"),
                  await (0, e5.sb)(l, {
                    signal: t.signal,
                    cleanup: ee,
                    onProgress: () => {
                      B.current !== t || t.signal.aborted || J((0, e5.mP)(l))
                    },
                    onFailure: (e) => {
                      e instanceof e1.jf
                        ? (i = "name" === e.kind ? "filename" : "invalid")
                        : e instanceof eY.jF
                          ? (i = "conversion")
                          : (s = !0)
                    },
                    upload: (e, i) =>
                      (0, e1.DN)({
                        scope: W,
                        accountId: D,
                        transport: M.mediaTransport,
                        upload: e,
                        signal: t.signal,
                        isCurrent: () => B.current === t,
                        serializeRequest: z,
                        onPrepared: te,
                        onProgress: i,
                      }),
                  }),
                  t.signal.throwIfAborted(),
                  (r = l.items.some(e9)),
                  (e.photos = [...l.photos, ...l.items.flatMap(e8)]),
                  (n = new Set(e.photos.map(e4))))
              }
              ;((null == e.batch ? !o : e.photos.length > u) && (await a()),
                Q(r && !s ? i : null),
                U(r ? e : null),
                q(r ? "failed" : null),
                R(r),
                (l = !r))
            } catch {
              ;(e.selectionStarted && ee.submission(n, "unknown"), B.current !== t || t.signal.aborted || q("failed"))
            }
            return (B.current === t && (B.current = null), l)
          }),
          (N[18] = D),
          (N[19] = ee),
          (N[20] = F),
          (N[21] = R),
          (N[22] = W),
          (N[23] = z),
          (N[24] = M),
          (N[25] = p))
        : (p = N[25])
      let en = p
      N[26] !== F || N[27] !== R || N[28] !== M
        ? ((m = async function () {
            if (null != B.current) return
            let e = new AbortController()
            ;((B.current = e), q("refreshing"), R(!0))
            try {
              let t = await M.read(e.signal)
              e.signal.throwIfAborted()
              let i = (0, e3.z8)(t)
              if (null == i) q("refreshFailed")
              else {
                F(t)
                let e = i.details.media?.gallery_upload_ids?.length ?? 0,
                  s = i.media_previews?.gallery?.length ?? 0
                q(s < e ? "refreshFailed" : null)
              }
            } catch {
              e.signal.aborted || q("refreshFailed")
            }
            B.current === e && ((B.current = null), R(!1))
          }),
          (N[26] = F),
          (N[27] = R),
          (N[28] = M),
          (N[29] = m))
        : (m = N[29])
      let er = m
      N[30] !== ee || N[31] !== F || N[32] !== R || N[33] !== O || N[34] !== M
        ? ((g = async function () {
            B.current?.abort()
            let e = new AbortController()
            B.current = e
            try {
              if (O?.selectionStarted) {
                q("selecting")
                let t = await M.read(e.signal)
                e.signal.throwIfAborted()
                let i = (0, e3.z8)(t)
                if (null == i) {
                  ;(q("failed"), (B.current = null))
                  return
                }
                let s = new Set(i.details.media?.gallery_upload_ids ?? [])
                ;(ee.submission(s, "saved"),
                  ee.submission(new Set(O.photos.filter((e) => !s.has(e.id)).map(e6)), "rejected"),
                  F(t))
              }
              ;(ee.discard(), U(null), Q(null), q(null), R(!1))
            } catch {
              B.current !== e || e.signal.aborted || q("failed")
            }
            B.current === e && (B.current = null)
          }),
          (N[30] = ee),
          (N[31] = F),
          (N[32] = R),
          (N[33] = O),
          (N[34] = M),
          (N[35] = g))
        : (g = N[35])
      let el = g,
        ea = null != O || "refreshing" === $,
        eo = ea || ei.length >= 50
      ;(N[36] !== T.accepted_revision || N[37] !== ea || N[38] !== ei || N[39] !== en
        ? ((v = (e) => {
            if (0 !== e.length && !ea) {
              if (ei.length + e.length > 50) return void V(!0)
              en({
                photos: ei,
                selectionStarted: !1,
                expectedRevision: T.accepted_revision ?? null,
                batch: (0, e5.qL)(ei, e),
              })
            }
          }),
          (N[36] = T.accepted_revision),
          (N[37] = ea),
          (N[38] = ei),
          (N[39] = en),
          (N[40] = v))
        : (v = N[40]),
        N[41] !== T.accepted_revision || N[42] !== en
          ? ((y = (e) => en({ photos: e, selectionStarted: !1, expectedRevision: T.accepted_revision ?? null })),
            (N[41] = T.accepted_revision),
            (N[42] = en),
            (N[43] = y))
          : (y = N[43]))
      let eu = "uploading" === $ ? O?.batch?.items : void 0
      return (
        N[44] !== ea || N[45] !== es || N[46] !== ei || N[47] !== eo || N[48] !== v || N[49] !== y || N[50] !== eu
          ? ((x = (0, s.jsx)(e0.w, {
              surface: "creation",
              profileId: "",
              photos: ei,
              onPreviewFailure: Y,
              label: es,
              disabled: ea,
              uploadDisabled: eo,
              canClear: !0,
              onFiles: v,
              onChange: y,
              uploadingItems: eu,
            })),
            (N[44] = ea),
            (N[45] = es),
            (N[46] = ei),
            (N[47] = eo),
            (N[48] = v),
            (N[49] = y),
            (N[50] = eu),
            (N[51] = x))
          : (x = N[51]),
        N[52] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, s.jsx)("p", {
              className: "sr-only text-sm text-secondary sm:not-sr-only",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creation.gallery.guidance",
                defaultMessage: "600 \xd7 600 px recommended. JPG, JPEG, and PNG supported.",
              }),
            })),
            (N[52] = w))
          : (w = N[52]),
        N[53] !== ea || N[54] !== Z || N[55] !== O || N[56] !== $ || N[57] !== ei || N[58] !== er
          ? ((_ =
              null == O && ei.some((e) => "" === e.url || Z.has(e.url))
                ? (0, s.jsxs)("div", {
                    children: [
                      "refreshFailed" === $
                        ? (0, s.jsx)("p", {
                            role: "alert",
                            className: "text-sm text-danger",
                            children: (0, s.jsx)(c.A, {
                              id: "businessProfiles.creation.gallery.previewRefreshFailed",
                              defaultMessage: "We couldn\u2019t refresh the previews. Your photos are still selected",
                            }),
                          })
                        : null,
                      (0, s.jsx)(b.$, {
                        type: "button",
                        color: "outlineGhost",
                        disabled: ea,
                        onClick: () => void er(),
                        children: (0, s.jsx)(c.A, {
                          id: "businessProfiles.creation.gallery.refreshPreviews",
                          defaultMessage: "Refresh previews",
                        }),
                      }),
                    ],
                  })
                : null),
            (N[53] = ea),
            (N[54] = Z),
            (N[55] = O),
            (N[56] = $),
            (N[57] = ei),
            (N[58] = er),
            (N[59] = _))
          : (_ = N[59]),
        N[60] !== $
          ? ((j =
              "selecting" === $
                ? (0, s.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(c.A, {
                      id: "businessProfiles.creation.gallery.saving",
                      defaultMessage: "Saving photos\u2026",
                    }),
                  })
                : null),
            (N[60] = $),
            (N[61] = j))
          : (j = N[61]),
        N[62] !== $ || N[63] !== K
          ? ((S =
              "uploading" === $
                ? (0, s.jsx)("p", {
                    role: "status",
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(c.A, {
                      id: "businessProfiles.creation.gallery.progress",
                      defaultMessage: "Uploading photos\u2026 {progress, number}%",
                      values: { progress: Math.round(K) },
                    }),
                  })
                : null),
            (N[62] = $),
            (N[63] = K),
            (N[64] = S))
          : (S = N[64]),
        N[65] !== $ || N[66] !== G
          ? ((I =
              "failed" === $
                ? (0, s.jsx)("p", {
                    role: "alert",
                    className: "text-sm text-danger",
                    children:
                      null == G
                        ? (0, s.jsx)(c.A, {
                            id: "businessProfiles.creation.gallery.failed",
                            defaultMessage: "We couldn\u2019t save these photos. Try again or discard this change",
                          })
                        : (0, s.jsx)(e0.d, { kind: G }),
                  })
                : null),
            (N[65] = $),
            (N[66] = G),
            (N[67] = I))
          : (I = N[67]),
        N[68] !== H
          ? ((k = H
              ? (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children: (0, s.jsx)(c.A, {
                    id: "businessProfiles.photos.limit",
                    defaultMessage: "You can add up to {maximum, number} photos",
                    values: { maximum: 50 },
                  }),
                })
              : null),
            (N[68] = H),
            (N[69] = k))
          : (k = N[69]),
        N[70] !== el || N[71] !== O || N[72] !== $ || N[73] !== en || N[74] !== G
          ? ((E = (0, C.E)($, "failed", "uploading")
              ? (0, s.jsxs)("div", {
                  className: "flex gap-2",
                  children: [
                    "failed" === $ && null != O && null == G
                      ? (0, s.jsx)(b.$, {
                          type: "button",
                          color: "outlineGhost",
                          onClick: () => void en(O),
                          children: (0, s.jsx)(c.A, {
                            id: "businessProfiles.photos.retryUpload",
                            defaultMessage: "Try again",
                          }),
                        })
                      : null,
                    (0, s.jsx)(b.$, {
                      type: "button",
                      color: "outlineGhost",
                      onClick: () => void el(),
                      children: (0, s.jsx)(c.A, {
                        id: "businessProfiles.creation.gallery.discard",
                        defaultMessage: "Discard change",
                      }),
                    }),
                  ],
                })
              : null),
            (N[70] = el),
            (N[71] = O),
            (N[72] = $),
            (N[73] = en),
            (N[74] = G),
            (N[75] = E))
          : (E = N[75]),
        N[76] !== x || N[77] !== _ || N[78] !== j || N[79] !== S || N[80] !== I || N[81] !== k || N[82] !== E
          ? ((P = (0, s.jsxs)("div", {
              className: "@container/creation-gallery flex flex-col gap-2",
              children: [x, w, _, j, S, I, k, E],
            })),
            (N[76] = x),
            (N[77] = _),
            (N[78] = j),
            (N[79] = S),
            (N[80] = I),
            (N[81] = k),
            (N[82] = E),
            (N[83] = P))
          : (P = N[83]),
        P
      )
    }
    function e6(e) {
      return e.id
    }
    function e4(e) {
      return e.id
    }
    function e8(e) {
      return null == e.photo ? [] : [e.photo]
    }
    function e9(e) {
      return null == e.photo
    }
    function te() {}
    function tt(e) {
      return e.id
    }
    function ti(e) {
      return e.id
    }
    function ts(e) {
      return [e.id, e]
    }
    function tn() {
      return new Set()
    }
    var tr = i("awoV"),
      tl = i("NZod"),
      ta = i("NXhR"),
      to = i.p + "assets/interaction-service.355ecd37e1.webp",
      tu = i.p + "assets/interaction-store.7b6c9b651a.webp",
      tc = i.p + "assets/interaction-website.05bf7c53b7.webp",
      td = i("JB4k")
    let tf = { local_business: tl.K, ecommerce: tr.j },
      th = { local_business: tu, ecommerce: tc, service: to }
    function tp(e) {
      let t,
        i,
        r,
        l,
        a,
        o = (0, n.c)(12),
        { type: u } = e,
        d = tf[u]
      return (
        o[0] !== d ? ((t = (0, s.jsx)(R.I, { asset: d })), (o[0] = d), (o[1] = t)) : (t = o[1]),
        o[2] !== u
          ? ((i = (0, s.jsx)("span", {
              className: "text-base",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creation.type.option.label",
                defaultMessage:
                  "{type, select, local_business {At a physical location} ecommerce {Through a website} other {Through a service}}",
                values: { type: u },
              }),
            })),
            (o[2] = u),
            (o[3] = i))
          : (i = o[3]),
        o[4] !== u
          ? ((r = (0, s.jsx)("span", {
              className: "text-sm text-secondary",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creation.type.option.description",
                defaultMessage:
                  "{type, select, local_business {Customers visit a store, restaurant, office, or other location.} ecommerce {Customers buy from your website or marketplace.} other {You visit customers or provide services remotely.}}",
                values: { type: u },
              }),
            })),
            (o[4] = u),
            (o[5] = r))
          : (r = o[5]),
        o[6] !== i || o[7] !== r
          ? ((l = (0, s.jsxs)("span", { className: "flex min-w-0 flex-1 flex-col", children: [i, r] })),
            (o[6] = i),
            (o[7] = r),
            (o[8] = l))
          : (l = o[8]),
        o[9] !== t || o[10] !== l
          ? ((a = (0, s.jsxs)(s.Fragment, { children: [t, l] })), (o[9] = t), (o[10] = l), (o[11] = a))
          : (a = o[11]),
        a
      )
    }
    function tm(e) {
      let t,
        i,
        r,
        l,
        o,
        u,
        d,
        f,
        h = (0, n.c)(28),
        {
          selected: p,
          hasInferredMixedSelection: m,
          disabled: g,
          pending: b,
          onChange: v,
          onContinue: y,
          onBack: x,
        } = e,
        w = (0, a.useId)(),
        _ = p.length > 0,
        j = g || !_
      ;(h[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, s.jsx)(c.A, { ...eQ.W.continue })), (h[0] = t))
        : (t = h[0]),
        h[1] !== y || h[2] !== b || h[3] !== j
          ? ((i = (0, s.jsx)(ec.d, {
              type: "button",
              size: "formAction",
              className: "w-full",
              disabled: j,
              loading: b,
              onClick: y,
              children: t,
            })),
            (h[1] = y),
            (h[2] = b),
            (h[3] = j),
            (h[4] = i))
          : (i = h[4]))
      let A = i
      h[5] !== A || h[6] !== _
        ? ((r = _
            ? (0, s.jsx)(td.k, { order: 0, children: A })
            : (0, s.jsx)("div", { className: "invisible", "aria-hidden": !0, inert: !0, children: A })),
          (h[5] = A),
          (h[6] = _),
          (h[7] = r))
        : (r = h[7])
      let S = r
      return (
        h[8] !== g || h[9] !== w || h[10] !== v || h[11] !== p
          ? ((l = P.n8.options.map((e) =>
              (0, s.jsxs)(
                "label",
                {
                  htmlFor: w + e,
                  className:
                    "relative flex cursor-interaction items-center gap-4 py-4 ps-4 pe-5 [&:not(:last-child)]:mb-px [&:not(:last-child)]:after:-bottom-px [&:not(:last-child)]:after:ms-8.5",
                  children: [
                    (0, s.jsx)(ta.S, {
                      id: w + e,
                      variant: "choice",
                      className: "size-4.5!",
                      checked: p.includes(e),
                      disabled: g,
                      onCheckedChange: (t) => v(t ? [...p, e] : p.filter((t) => t !== e)),
                    }),
                    (0, s.jsxs)("span", {
                      className: "flex min-w-0 flex-1 flex-col",
                      children: [
                        (0, s.jsx)("span", {
                          className: "text-base leading-6.5",
                          children: (0, s.jsx)(c.A, {
                            id: "businessProfiles.creation.interaction.option.label",
                            defaultMessage:
                              "{type, select, local_business {At a physical store} ecommerce {Through an online site} other {Through a service}}",
                            values: { type: e },
                          }),
                        }),
                        (0, s.jsx)("span", {
                          className: "text-sm leading-5 text-secondary",
                          children: (0, s.jsx)(c.A, {
                            id: "businessProfiles.creation.interaction.option.description",
                            defaultMessage:
                              "{type, select, local_business {Customers visit your store, restaurant, or office.} ecommerce {Customers shop, sign up, or use your product online.} other {You serve customers at their location or remotely.}}",
                            values: { type: e },
                          }),
                        }),
                      ],
                    }),
                    (0, s.jsx)("img", { src: th[e], alt: "", width: 64, height: 64, className: "size-16 shrink-0" }),
                  ],
                },
                e,
              ),
            )),
            (h[8] = g),
            (h[9] = w),
            (h[10] = v),
            (h[11] = p),
            (h[12] = l))
          : (l = h[12]),
        h[13] !== l
          ? ((o = (0, s.jsx)(en.t, { variant: "outlined", className: "pb-1", children: l })), (h[13] = l), (h[14] = o))
          : (o = h[14]),
        h[15] !== g || h[16] !== m || h[17] !== v
          ? ((u =
              m &&
              (0, s.jsxs)("div", {
                className: "flex flex-col items-start gap-2",
                children: [
                  (0, s.jsx)("p", {
                    className: "text-sm text-secondary",
                    children: (0, s.jsx)(c.A, {
                      id: "businessProfiles.creation.interaction.keepSavedHours",
                      defaultMessage: "Continue to keep your saved store or service hours.",
                    }),
                  }),
                  (0, s.jsx)(ec.d, {
                    type: "button",
                    color: "outlineGhost",
                    size: "formAction",
                    disabled: g,
                    onClick: () => v(["ecommerce"]),
                    children: (0, s.jsx)(c.A, {
                      id: "businessProfiles.creation.interaction.websiteOnly",
                      defaultMessage: "Use website only and remove saved hours",
                    }),
                  }),
                ],
              })),
            (h[15] = g),
            (h[16] = m),
            (h[17] = v),
            (h[18] = u))
          : (u = h[18]),
        h[19] !== S || h[20] !== g || h[21] !== x || h[22] !== b
          ? ((d =
              null == x
                ? S
                : (0, s.jsxs)("div", {
                    className: "flex flex-wrap items-start gap-2",
                    children: [
                      (0, s.jsx)(ec.d, {
                        type: "button",
                        color: "outlineGhost",
                        size: "formAction",
                        disabled: g || b,
                        onClick: x,
                        children: (0, s.jsx)(c.A, { ...eQ.W.back }),
                      }),
                      (0, s.jsx)("div", { className: "min-w-0 flex-1 basis-36", children: S }),
                    ],
                  })),
            (h[19] = S),
            (h[20] = g),
            (h[21] = x),
            (h[22] = b),
            (h[23] = d))
          : (d = h[23]),
        h[24] !== o || h[25] !== u || h[26] !== d
          ? ((f = (0, s.jsxs)(s.Fragment, { children: [o, u, d] })), (h[24] = o), (h[25] = u), (h[26] = d), (h[27] = f))
          : (f = h[27]),
        f
      )
    }
    var tg = i("Cauy"),
      tb = i("FXwt")
    function tv(e, t, i, s) {
      return {
        queryKey: ["business-profiles", e, "creation-phone-channels", t, i],
        queryFn: i && s ? ({ signal: e }) => s(i, e) : X.hT,
        retry: !1,
        staleTime: 1 / 0,
        gcTime: 0,
      }
    }
    var ty = i("qHOU"),
      tx = i("DUzD"),
      tw = i("Ha7K"),
      t_ = i("HqVX"),
      tj = i("S0c4"),
      tA = i("C64k")
    function tS(e, t) {
      if (!t.length || (null != e.values.hours && !e.hoursAreSuggested)) return e
      let i = (function (e, t) {
        let i = tA.p.map((e) => ({ day: e, closed: !0, intervals: [] })),
          s = new Set()
        for (let t of e) {
          let e = /^(.+?)\s+(?:closed|(\d\d:\d\d)\s*[-\u2013]\s*(\d\d:\d\d))$/i.exec(t.trim())
          if (!e) return
          let [, n, r, l] = e
          for (let e of n.split(",")) {
            let t = e.split("-"),
              n = tC(t[0]),
              a = tC(t[1] ?? t[0])
            if (t.length > 2 || n < 0 || a < 0) return
            let o = ((a - n + i.length) % i.length) + 1
            for (let e = 0; e < o; e++) {
              let t = (n + e) % i.length,
                a = i[t]
              if (r) {
                if (s.has(t)) return
                ;((a.closed = !1),
                  a.intervals.some((e) => e.opens === r && e.closes === l) || a.intervals.push({ opens: r, closes: l }))
              } else {
                if (a.intervals.length) return
                s.add(t)
              }
            }
          }
        }
        let n = { days: i, time_zone: t }
        return (0, tA.V)(n, t).length ? void 0 : n
      })(t, (0, ep.Cd)(e.values.hours ?? null)?.time_zone ?? Intl.DateTimeFormat().resolvedOptions().timeZone)
      return i
        ? { ...e, values: { ...e.values, hours: JSON.stringify(i) }, hoursAreSuggested: "ecommerce" === e.businessType }
        : e
    }
    function tC(e) {
      let t = e.trim().toLowerCase()
      return tA.p.findIndex((e) => t === e || t === e.slice(0, 2))
    }
    let tI = new Map([
        ["avenue", "ave"],
        ["boulevard", "blvd"],
        ["circle", "cir"],
        ["court", "ct"],
        ["drive", "dr"],
        ["lane", "ln"],
        ["parkway", "pkwy"],
        ["place", "pl"],
        ["road", "rd"],
        ["street", "st"],
        ["terrace", "ter"],
        ["trail", "trl"],
      ]),
      tk = new Set(tI.values()),
      tE = new Map([
        ["north", "n"],
        ["south", "s"],
        ["east", "e"],
        ["west", "w"],
        ["northeast", "ne"],
        ["northwest", "nw"],
        ["southeast", "se"],
        ["southwest", "sw"],
      ]),
      tP = new Set(tE.values()),
      tN = /(?:^| )(?:(?<label>suite|ste|unit)[.:]? #? *|# *)(?<id>[a-z]|(?=[a-z0-9-]*[0-9])[a-z0-9]+(?:-[a-z0-9]+)*)$/
    function tD(e, t) {
      if (!e || !t || !(0, e3.wZ)(e, "website", t)) return
      if ("website_import_proof_id" in e && void 0 !== e.website_import_proof_id)
        return e.website_import_proof_id ?? void 0
      let i = e.shopify_verification
      if (i?.status === "verified" && (0, e3.wZ)(e, "website", i.website)) return i.id
      let s = e.website_verification
      if (
        s?.status === "verified" &&
        (!s.test_override || !0 === s.website_import_allowed) &&
        (0, e3.wZ)(e, "website", s.website)
      )
        return s.challenge_id
    }
    async function tM(e, t, i, s) {
      let n,
        r = e.values.website,
        l = tD(t, r)
      if (!r || !l) return
      try {
        n = await i.importWebsiteOnce(l, t, s)
      } catch (t) {
        if ((s?.throwIfAborted(), i.throwIfAborted(), t instanceof DOMException && "AbortError" === t.name)) throw t
        return e
      }
      ;(s?.throwIfAborted(), i.throwIfAborted())
      let a = (0, U.Ah)(e, !0),
        o =
          a && null == e.savedEcommerceHours && !(t.accepted_fields.includes("hours") && null != t.details.values.hours)
      if (void 0 === n)
        return o
          ? (function (e, t, i) {
              let s = e.websitePrefill,
                n = s?.cachedServiceHours
              if (!s || !n || n.sessionId !== t.session_id || n.proofId !== i || !(0, e3.wZ)(t, "website", s.website))
                return
              let r = tS(e, n.schedule)
              if (r !== e)
                return {
                  ...r,
                  websitePrefill: {
                    ...s,
                    cachedServiceHours: void 0,
                    previous: { ...s.previous, hours: e.values.hours ?? null },
                    hoursWereSuggested: e.hoursAreSuggested,
                  },
                }
            })(e, t, l)
          : void 0
      if (!n || !(0, e3.wZ)(t, "website", n.contact.website)) return e
      let u = n.address ?? void 0
      if ("local_business" === e.businessType && tF(u, t, e.values.address ?? null)) return e
      let c = o
          ? tS(e, n.hours)
          : (function (e, t) {
              if ("local_business" !== e.businessType || !t) return e
              let i = { ...e.values },
                s = (0, ep.oR)(i.address ?? null, ep.Tq)
              return (
                !t.address ||
                  (null != i.address &&
                    (s?.country_code !== "US" || s.line1 || s.line2 || s.city || s.region || s.postal_code)) ||
                  (i.address = JSON.stringify({
                    line1: t.address,
                    line2: "",
                    city: "",
                    region: "",
                    postal_code: "",
                    country_code: "",
                  })),
                tS({ ...e, values: i }, t.hours)
              )
            })(e, n),
        d = { ...c.values }
      for (let e of ["phone", "email"]) {
        let i = n.contact[e]
        if (null == d[e] && i && !t.accepted_fields.includes(e)) {
          let t = (0, U.Re)(e, i)
          t_.i0[e].safeParse(t).success && (d[e] = t)
        }
      }
      let f = Object.fromEntries(
        ["phone", "email", "address", "hours"].filter((t) => d[t] !== e.values[t]).map((t) => [t, e.values[t] ?? null]),
      )
      return {
        ...c,
        values: d,
        websitePrefill: {
          website: r,
          importedAddress: u,
          previous: f,
          hoursWereSuggested: e.hoursAreSuggested,
          cachedServiceHours:
            "ecommerce" === e.businessType && !a && n.hours.length
              ? { sessionId: t.session_id, proofId: l, schedule: n.hours }
              : void 0,
        },
      }
    }
    function tT(e, t) {
      let i = e.websitePrefill
      if (!i) return e
      let s = { ...e.values },
        n = e.hoursAreSuggested
      for (let e of ["phone", "email", "address", "hours"])
        e in i.previous &&
          !(0, e3.wZ)(t, e, s[e] ?? null) &&
          ((s[e] = i.previous[e] ?? null), "hours" === e && (n = i.hoursWereSuggested))
      return { ...e, values: s, hoursAreSuggested: n, websitePrefill: void 0 }
    }
    function tF(e, t, i) {
      var s, n, r
      let l,
        a,
        o,
        u = (0, ep.oR)(i, ep.Tq)
      if (!u?.city) return !1
      let c = "US" === u.country_code,
        d = t?.details.values.address
      if (d) {
        if ((0, e3.wZ)(t, "address", i)) return !1
        let e = (0, ep.oR)(d, ep.Tq)
        if (
          !e ||
          !["line1", "line2", "city", "region", "postal_code", "country_code"].every((t) => tR(t, e[t], u[t], c))
        )
          return !0
      }
      return e
        ? ((s = e),
          (n = u),
          (r = c),
          (l = s.split(",").map(tz)),
          (a = tz(n.line1)),
          (o = tz(n.line2)),
          ![["region", "postal_code"], ["region"], ["postal_code"], []].some((e) => {
            let t = ["city", ...e, "country_code"],
              i = l.length - t.length
            return (
              i > 0 &&
              t.every((e, t) => tR(e, l[i + t], n[e], r)) &&
              (function (e, t, i, s) {
                let n = i ? ` ${i}` : ""
                if (e.endsWith(n) && tR("line1", e.slice(0, e.length - n.length), t, s)) return !0
                let r = s ? tW(i) : void 0,
                  l = r ? tN.exec(e) : null
                return l?.groups?.label != null && l.groups.id === r && tR("line1", e.slice(0, l.index), t, s)
              })(l.slice(0, i).join(" "), a, o, r)
            )
          }))
        : !d
    }
    function tR(e, t, i, s) {
      let n = tz(t),
        r = tz(i)
      if (s && "region" === e) return ((0, tj.q)(n) ?? n) === ((0, tj.q)(r) ?? r)
      if (s && "postal_code" === e)
        return (function (e, t) {
          let [i, s] = e.length < t.length ? [e, t] : [t, e]
          return e === t || (5 === i.length && /^[0-9]{5}-[0-9]{4}$/.test(s) && s.startsWith(i))
        })(n, r)
      if (s && "line1" === e) return tL(n) === tL(r)
      if (s && "line2" === e && n !== r) {
        let e = tW(n)
        return null != e && e === tW(r)
      }
      return n === r
    }
    function tW(e) {
      let t = tN.exec(e)
      return t?.index === 0 ? t.groups?.id : void 0
    }
    function tL(e) {
      let t = e.split(" ")
      if (t.length < 3 || !/^[0-9]+[a-z]?(?:-[0-9]+[a-z]?)?$/.test(t[0])) return e
      let i = t.length - 1,
        s = tB(t[i]),
        n = s ? i - 1 : i,
        r = t[n].replace(/\.$/, ""),
        l = tI.get(r) ?? (tk.has(r) ? r : void 0)
      if (n < 2 || !l) return e
      ;((t[n] = l), s && (t[i] = s))
      let a = tB(t[1])
      return (n > 2 && a && !tB(t[2]) && (t[1] = a), t.join(" "))
    }
    function tB(e) {
      let t = e.replace(/\.$/, "").replace(/^([ns])\.([ew])$/, "$1$2")
      return tE.get(t) ?? (tP.has(t) ? t : void 0)
    }
    function tz(e) {
      return e
        .trim()
        .replace(/[,\s]+/g, " ")
        .toLowerCase()
    }
    var tO = i("Fpmo")
    function tU(e) {
      let t,
        i,
        r,
        l,
        a,
        o,
        u,
        d = (0, n.c)(34),
        {
          domain: f,
          tagEnabled: h,
          fileEnabled: p,
          preparing: m,
          businessName: g,
          website: b,
          session: v,
          onDns: y,
          returnToMethods: x,
          cloudflareEnabled: w,
          outerBack: _,
          shopifyAction: j,
          request: A,
          onComplete: S,
        } = e
      d[0] !== p || d[1] !== v || d[2] !== h || d[3] !== b
        ? ((t = (function ({ session: e, website: t, tagEnabled: i, fileEnabled: s }) {
            let n = e && "html_file_verification" in e ? e.html_file_verification : void 0,
              r = URL.parse(t)?.href
            if (s && n?.status === "verified" && (0, e3.wZ)(e, "website", t) && r === URL.parse(n.website)?.href)
              return { savedFile: n, initialProof: tq(n) }
            let l = e?.meta_tag_verification
            return { savedFile: n, initialProof: i && l && r === URL.parse(l.website)?.href ? t$(l) : void 0 }
          })({ session: v, website: b, tagEnabled: h, fileEnabled: p })),
          (d[0] = p),
          (d[1] = v),
          (d[2] = h),
          (d[3] = b),
          (d[4] = t))
        : (t = d[4])
      let { savedFile: C, initialProof: I } = t
      d[5] !== p || d[6] !== C || d[7] !== b
        ? ((i = function () {
            let e = URL.parse(b)?.href
            return p &&
              C?.status === "pending" &&
              !C.checks_exhausted &&
              Date.parse(C.expires_at) > Date.now() &&
              null != e &&
              URL.parse(C.website)?.href === e
              ? C
              : void 0
          }),
          (d[5] = p),
          (d[6] = C),
          (d[7] = b),
          (d[8] = i))
        : (i = d[8])
      let k = i
      return (
        d[9] !== k ? ((r = () => null != k()), (d[9] = k), (d[10] = r)) : (r = d[10]),
        d[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(c.A, { ...eQ.W.websiteVerifiedDescription })), (d[11] = l))
          : (l = d[11]),
        d[12] !== A || d[13] !== k || d[14] !== b
          ? ((a = async (e, t) => {
              let i = "file" === e ? k() : void 0
              if (i) {
                let e = await A({ action: "download_session_website_html_file", challenge_id: i.challenge_id })
                if (!e.html_file_download) throw Error("The verification file could not be downloaded")
                return tq(i, e.html_file_download)
              }
              let s = await A({
                  action: "tag" === e ? "start_session_website_meta_tag" : "start_session_website_html_file",
                  session_value: b,
                  idempotency_key: t,
                }),
                n = tK(e, s)
              if ("tag" === n.kind || "verified" === n.status) return n
              let r =
                  s.html_file_download ??
                  (await A({ action: "download_session_website_html_file", challenge_id: n.challengeId }))
                    .html_file_download,
                l = s.session?.html_file_verification
              if (!l || !r) throw Error("The verification file could not be downloaded")
              return tq(l, r)
            }),
            (d[12] = A),
            (d[13] = k),
            (d[14] = b),
            (d[15] = a))
          : (a = d[15]),
        d[16] !== A
          ? ((o = async (e) => {
              let t = await A({
                  action: "tag" === e.kind ? "check_session_website_meta_tag" : "check_session_website_html_file",
                  challenge_id: e.challengeId,
                }),
                i = { ...tK(e.kind, t), issue: t.proof_issue }
              if (i.challengeId !== e.challengeId) throw Error("The website challenge changed")
              return "file" === e.kind && "file" === i.kind ? { ...i, download: e.download } : i
            }),
            (d[16] = A),
            (d[17] = o))
          : (o = d[17]),
        d[18] !== g ||
        d[19] !== w ||
        d[20] !== f ||
        d[21] !== p ||
        d[22] !== I ||
        d[23] !== S ||
        d[24] !== y ||
        d[25] !== _ ||
        d[26] !== m ||
        d[27] !== x ||
        d[28] !== j ||
        d[29] !== r ||
        d[30] !== a ||
        d[31] !== o ||
        d[32] !== h
          ? ((u = (0, s.jsx)(tO.vJ, {
              dialogTitle: !0,
              domain: f,
              businessName: g,
              tagEnabled: h,
              fileEnabled: p,
              preparing: m,
              initialProof: I,
              hasReusablePendingFile: r,
              returnToMethods: x,
              cloudflareEnabled: w,
              outerBack: _,
              shopifyAction: j,
              onDns: y,
              verifiedDescription: l,
              onStart: a,
              onCheck: o,
              onContinue: S,
            })),
            (d[18] = g),
            (d[19] = w),
            (d[20] = f),
            (d[21] = p),
            (d[22] = I),
            (d[23] = S),
            (d[24] = y),
            (d[25] = _),
            (d[26] = m),
            (d[27] = x),
            (d[28] = j),
            (d[29] = r),
            (d[30] = a),
            (d[31] = o),
            (d[32] = h),
            (d[33] = u))
          : (u = d[33]),
        u
      )
    }
    function t$(e) {
      return {
        kind: "tag",
        challengeId: e.challenge_id,
        status: e.status,
        expiresAt: e.expires_at,
        showExpiration: !0,
        checkAvailableAt: e.check_available_at,
        checksExhausted: e.checks_exhausted,
        website: e.website,
        tag: e.tag,
      }
    }
    function tq(e, t) {
      return {
        kind: "file",
        challengeId: e.challenge_id,
        status: e.status,
        expiresAt: e.expires_at,
        showExpiration: !0,
        checkAvailableAt: e.check_available_at,
        checksExhausted: e.checks_exhausted,
        download: t ? { ...t, file_url: e.file_url } : void 0,
      }
    }
    function tK(e, t) {
      if ("tag" === e && t.session?.meta_tag_verification) return t$(t.session.meta_tag_verification)
      if ("file" === e && t.session?.html_file_verification) return tq(t.session.html_file_verification)
      throw Error("The draft did not return the website proof")
    }
    var tJ = i("ReGc")
    function tH(e) {
      let t,
        i = (0, n.c)(3),
        { environmentRules: r, children: l } = e
      return null == r
        ? l
        : (i[0] !== l || i[1] !== r
            ? ((t = (0, s.jsx)(tV, { environmentRules: r, children: l })), (i[0] = l), (i[1] = r), (i[2] = t))
            : (t = i[2]),
          t)
    }
    function tV(e) {
      let { environmentRules: t, children: i } = e,
        { data: s } = (0, l.Ul)(tJ.a)
      return !(function (e) {
        if (null == e) return !1
        try {
          let { hostname: t } = new URL(e, void 0)
          return "chatgpt.com" === t || t.endsWith(".chatgpt.com")
        } catch {
          return !1
        }
      })(s?.chatGptApiBaseUrl)
        ? t
        : i
    }
    var tG = i("z2PK")
    function tQ(e) {
      let t,
        i,
        r = (0, n.c)(5),
        { website: l } = e
      r[0] !== l ? ((t = l?.trim()), (r[0] = l), (r[1] = t)) : (t = r[1])
      let a = t
      if (a) {
        let e
        return (
          r[2] !== a
            ? ((e = (0, s.jsx)(c.A, {
                id: "businessProfiles.verification.shopify.description.website",
                defaultMessage: "Sign in to Shopify to verify {website}",
                values: { website: (0, s.jsx)("bdi", { children: a }) },
              })),
              (r[2] = a),
              (r[3] = e))
            : (e = r[3]),
          e
        )
      }
      return (
        r[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, s.jsx)(c.A, {
              id: "businessProfiles.verification.shopify.description.business",
              defaultMessage: "Sign in to Shopify to verify your business",
            })),
            (r[4] = i))
          : (i = r[4]),
        i
      )
    }
    function tZ(e) {
      let t,
        i,
        r,
        o,
        d,
        f,
        h,
        m,
        g,
        b,
        v,
        y,
        x,
        w,
        _,
        j,
        S,
        C,
        I,
        k,
        E,
        P,
        N,
        D,
        M,
        T,
        F,
        R,
        W,
        L,
        B,
        z,
        O,
        U,
        $,
        q,
        K,
        J,
        H,
        V,
        X,
        Y,
        ee,
        et,
        ei,
        es,
        en = (0, n.c)(152)
      en[0] !== e
        ? (({
            queryKey: d,
            acceptedSession: t,
            shopifyAppFunnel: m,
            onDiscover: r,
            onStartShopify: o,
            onCancelShopify: i,
            renderStep: f,
            renderWebsiteProof: h,
            preparing: g,
            ...b
          } = e),
          (en[0] = e),
          (en[1] = t),
          (en[2] = i),
          (en[3] = r),
          (en[4] = o),
          (en[5] = d),
          (en[6] = f),
          (en[7] = h),
          (en[8] = m),
          (en[9] = g),
          (en[10] = b))
        : ((t = en[1]),
          (i = en[2]),
          (r = en[3]),
          (o = en[4]),
          (d = en[5]),
          (f = en[6]),
          (h = en[7]),
          (m = en[8]),
          (g = en[9]),
          (b = en[10]))
      let er = void 0 !== g && g,
        el = (0, l.gh)(A.u),
        { userId: ea, accountId: eo, isLoading: eu } = (0, p.As)(),
        ed = (0, u.A)(),
        ef = (0, Q.jE)(),
        { website: eh, busy: ep, onBack: em } = b,
        [eg, eb] = (0, a.useState)("shopify")
      en[11] !== eh || en[12] !== b.verification
        ? ((v = () => ((0, e3.uN)(b.verification, eh) ? "existing" : null)),
          (en[11] = eh),
          (en[12] = b.verification),
          (en[13] = v))
        : (v = en[13])
      let [ev, ey] = (0, a.useState)(v),
        ex = "object" == typeof ev ? ev : null,
        ew = null != ev,
        [e_, ej] = (0, a.useState)(null),
        [eA, eS] = (0, a.useState)(!1),
        [eC, eI] = (0, a.useState)(null),
        ek = (0, a.useRef)(null)
      ;(en[14] === Symbol.for("react.memo_cache_sentinel")
        ? ((y = () => () => ek.current?.abort()), (x = []), (en[14] = y), (en[15] = x))
        : ((y = en[14]), (x = en[15])),
        (0, a.useEffect)(y, x),
        en[16] !== t || en[17] !== eh
          ? ((w = (0, e3.LO)(t, eh)), (en[16] = t), (en[17] = eh), (en[18] = w))
          : (w = en[18]))
      let eE = w,
        eP = eE?.id === eC ? null : eE
      ;(en[19] !== r
        ? ((_ = (e) => {
            let { signal: t } = e
            return r(t)
          }),
          (en[19] = r),
          (en[20] = _))
        : (_ = en[20]),
        en[21] !== t || en[22] !== eP || en[23] !== er || en[24] !== h || en[25] !== eh || en[26] !== e_
          ? ((j = null == eP && !e_ && !er && !(h && (0, e3.wZ)(t, "website", eh))),
            (en[21] = t),
            (en[22] = eP),
            (en[23] = er),
            (en[24] = h),
            (en[25] = eh),
            (en[26] = e_),
            (en[27] = j))
          : (j = en[27]),
        en[28] !== d || en[29] !== _ || en[30] !== j
          ? ((S = {
              queryKey: d,
              queryFn: _,
              enabled: j,
              retry: !1,
              staleTime: 1 / 0,
              gcTime: 3e5,
              refetchOnWindowFocus: !1,
              refetchOnReconnect: !1,
            }),
            (en[28] = d),
            (en[29] = _),
            (en[30] = j),
            (en[31] = S))
          : (S = en[31]))
      let { data: eN, isError: eD, isFetching: eM, refetch: eT } = (0, Z.I)(S),
        eF = eN?.website_discovery
      en[32] !== eF || en[33] !== eh
        ? ((C = (0, G.eQ)(eF, eh)), (en[32] = eF), (en[33] = eh), (en[34] = C))
        : (C = en[34])
      let eR = C,
        eW = null != eP || null != eR,
        eL = ep || null != e_,
        eB = ((eM && !h) || "shopify" === e_) && null == eP && !ew
      en[35] !== eW ||
      en[36] !== eN ||
      en[37] !== eD ||
      en[38] !== eM ||
      en[39] !== eB ||
      en[40] !== ex?.screen ||
      en[41] !== ew
        ? (eB ||
            eM ||
            ex?.screen === "dns" ||
            (eW && !ew
              ? (I = "shopify_offered")
              : !eW && eD
                ? (I = "discovery_failed")
                : eW || null == eN || (I = "dns_only")),
          (en[35] = eW),
          (en[36] = eN),
          (en[37] = eD),
          (en[38] = eM),
          (en[39] = eB),
          (en[40] = ex?.screen),
          (en[41] = ew),
          (en[42] = I))
        : (I = en[42])
      let ez = !eB && (!eW || ew || (null != h && null == eP)),
        eU = ez && null != h && (null == ev || "picker" === ev || ex?.screen === "methods"),
        e$ = ez && !eU,
        eq = m?.id,
        eK = m?.websiteEdited ?? !1,
        eJ = (0, a.useRef)(void 0)
      ;(en[43] !== eq || en[44] !== I || en[45] !== el || en[46] !== eK
        ? ((k = () => {
            if (null != I && eJ.current !== I)
              return (0, tx.RB)(el, eq, { stage: "verification_options_seen", outcome: I, websiteEdited: eK }, () => {
                eJ.current = I
              })
          }),
          (en[43] = eq),
          (en[44] = I),
          (en[45] = el),
          (en[46] = eK),
          (en[47] = k))
        : (k = en[47]),
        en[48] !== eq || en[49] !== I || en[50] !== el || en[51] !== eK
          ? ((E = [el, eq, I, eK]), (en[48] = eq), (en[49] = I), (en[50] = el), (en[51] = eK), (en[52] = E))
          : (E = en[52]),
        (0, a.useEffect)(k, E))
      let eH = (0, a.useRef)(!1)
      ;(en[53] !== eo ||
      en[54] !== eq ||
      en[55] !== eu ||
      en[56] !== el ||
      en[57] !== e$ ||
      en[58] !== ea ||
      en[59] !== eK
        ? ((P = () => {
            if (!e$) {
              eH.current = !1
              return
            }
            if (!eH.current && !eu && null != ea && null != eo)
              return (0, tx.RB)(
                el,
                eq,
                { stage: "dns_screen_seen", method: "dns", websiteEdited: eK },
                () => {
                  eH.current = !0
                },
                { expectedUserId: ea, expectedAccountId: eo },
              )
          }),
          (N = [el, eq, e$, eK, eu, ea, eo]),
          (en[53] = eo),
          (en[54] = eq),
          (en[55] = eu),
          (en[56] = el),
          (en[57] = e$),
          (en[58] = ea),
          (en[59] = eK),
          (en[60] = P),
          (en[61] = N))
        : ((P = en[60]), (N = en[61])),
        (0, a.useEffect)(P, N),
        en[62] !== eq ||
        en[63] !== ep ||
        en[64] !== em ||
        en[65] !== i ||
        en[66] !== r ||
        en[67] !== o ||
        en[68] !== eP ||
        en[69] !== ef ||
        en[70] !== d ||
        en[71] !== eT ||
        en[72] !== h ||
        en[73] !== el ||
        en[74] !== eh ||
        en[75] !== b
          ? ((D = async function (e) {
              if (null != ek.current || ep) return
              let t = null != eP && Date.parse(eP.expires_at) > Date.now() ? eP : null
              null != eP && null == t && eI(eP.id)
              let s = new AbortController()
              ;((ek.current = s), ej(e), eS(!1))
              let n = "shopify" === e
              return (
                n && (0, tx.Q1)(el, eq, { stage: "verification_attempted", method: "shopify" }),
                (async function () {
                  if ("shopify" !== e)
                    (null != t && (await i(t.id, s.signal)),
                      s.signal.throwIfAborted(),
                      "back" === e
                        ? em()
                        : h
                          ? ey("picker")
                          : ((0, e3.uN)(b.verification, eh) || (await b.onStart()),
                            s.signal.throwIfAborted(),
                            ey("existing")))
                  else if (null != t) await o(t.id, s.signal)
                  else {
                    let e = ef.getQueryData(d),
                      t =
                        null != e &&
                        e.website_discovery?.expires_at != null &&
                        t1(e.website_discovery.website, eh) &&
                        Date.parse(e.website_discovery.expires_at) > Date.now()
                          ? e
                          : await r(s.signal)
                    ;(s.signal.throwIfAborted(),
                      tY(t.website_discovery) && ((t = await r(s.signal)), s.signal.throwIfAborted()),
                      ef.setQueryData(d, t))
                    let i = (0, G.eQ)(t.website_discovery, eh)
                    if (null == i || tY(t.website_discovery))
                      return void (0, tx.Q1)(el, eq, {
                        stage: "verification_result",
                        method: "shopify",
                        outcome: "no_longer_available",
                      })
                    await o(i.id, s.signal)
                  }
                })()
                  .catch(() => {
                    s.signal.aborted ||
                      (n &&
                        (0, tx.Q1)(el, eq, {
                          stage: "verification_result",
                          method: "shopify",
                          outcome: "start_failed",
                        }),
                      eS(!0),
                      eT())
                  })
                  .finally(() => {
                    ;(ek.current === s && (ek.current = null), s.signal.aborted || ej(null))
                  })
              )
            }),
            (en[62] = eq),
            (en[63] = ep),
            (en[64] = em),
            (en[65] = i),
            (en[66] = r),
            (en[67] = o),
            (en[68] = eP),
            (en[69] = ef),
            (en[70] = d),
            (en[71] = eT),
            (en[72] = h),
            (en[73] = el),
            (en[74] = eh),
            (en[75] = b),
            (en[76] = D))
          : (D = en[76]))
      let eV = D
      if (eB) {
        let e
        return (en[77] !== f ? ((e = f(void 0, { loadingWebsite: !0 })), (en[77] = f), (en[78] = e)) : (e = en[78]), e)
      }
      en[79] !== eT
        ? ((M = function () {
            ;(ey(null), eT())
          }),
          (en[79] = eT),
          (en[80] = M))
        : (M = en[80])
      let eG = M
      en[81] === Symbol.for("react.memo_cache_sentinel")
        ? ((T = (0, s.jsx)(c.A, {
            id: "businessProfiles.creation.website.shopify.start",
            defaultMessage: "Verify with Shopify",
          })),
          (en[81] = T))
        : (T = en[81])
      let eZ = T
      if (ez) {
        let e,
          i,
          n = eW ? eG : em
        if (h) {
          let e
          ;(en[82] !== ex?.method
            ? ((e = () => ey({ screen: "methods", method: ex?.method ?? "manual" })),
              (en[82] = ex?.method),
              (en[83] = e))
            : (e = en[83]),
            (n = e))
        }
        en[84] !== t?.session_id ||
        en[85] !== n ||
        en[86] !== eG ||
        en[87] !== eV ||
        en[88] !== eL ||
        en[89] !== eR ||
        en[90] !== eA ||
        en[91] !== ex?.method ||
        en[92] !== em ||
        en[93] !== eP ||
        en[94] !== h ||
        en[95] !== e$ ||
        en[96] !== b
          ? ((e = e$
              ? (0, s.jsx)(tX, {
                  ...b,
                  sessionId: t?.session_id,
                  cloudflare: ex?.method === "cloudflare",
                  onCheck: (e) => b.onCheck(e, ex?.method ?? "manual"),
                  onBack: n,
                })
              : h?.({
                  onDns: (e) => ey({ screen: "dns", method: e }),
                  onBack: eP ? eG : em,
                  shopifyAction:
                    !eP && (eR || eA)
                      ? (0, s.jsxs)(s.Fragment, {
                          children: [
                            eR &&
                              (0, s.jsx)(ec.d, {
                                type: "button",
                                size: "formAction",
                                disabled: eL,
                                onClick: () => void eV("shopify"),
                                children: eZ,
                              }),
                            eA &&
                              (0, s.jsx)("p", {
                                role: "alert",
                                className: "text-sm text-danger",
                                children: (0, s.jsx)(c.A, { ...eQ.W.error }),
                              }),
                          ],
                        })
                      : void 0,
                  returnToMethods: ex?.method,
                })),
            (en[84] = t?.session_id),
            (en[85] = n),
            (en[86] = eG),
            (en[87] = eV),
            (en[88] = eL),
            (en[89] = eR),
            (en[90] = eA),
            (en[91] = ex?.method),
            (en[92] = em),
            (en[93] = eP),
            (en[94] = h),
            (en[95] = e$),
            (en[96] = b),
            (en[97] = e))
          : (e = en[97])
        let r = e,
          l = e$ ? "website-dns" : "website-proof"
        return (
          en[98] !== r || en[99] !== f || en[100] !== l
            ? ((i = f(r, { stepKey: l })), (en[98] = r), (en[99] = f), (en[100] = l), (en[101] = i))
            : (i = en[101]),
          i
        )
      }
      ;(en[102] === Symbol.for("react.memo_cache_sentinel")
        ? ((F = (e) => {
            ;(eb(e), eS(!1))
          }),
          (en[102] = F))
        : (F = en[102]),
        en[103] !== ed
          ? ((R = ed.formatMessage({
              id: "businessProfiles.creation.website.methods.label",
              defaultMessage: "Verification method",
            })),
            (en[103] = ed),
            (en[104] = R))
          : (R = en[104]),
        en[105] === Symbol.for("react.memo_cache_sentinel")
          ? ((W = (0, s.jsx)(c.A, {
              id: "businessProfiles.creation.website.methods.shopify",
              defaultMessage: "Shopify",
            })),
            (en[105] = W))
          : (W = en[105]),
        en[106] !== eh
          ? ((L = (0, s.jsxs)("span", {
              className: "flex min-w-0 flex-col text-base",
              children: [
                W,
                (0, s.jsx)("span", { className: "text-sm text-secondary", children: (0, s.jsx)(tQ, { website: eh }) }),
              ],
            })),
            (en[106] = eh),
            (en[107] = L))
          : (L = en[107]),
        en[108] !== eL || en[109] !== L
          ? ((B = (0, s.jsx)(eO.z.Item, { value: "shopify", disabled: eL, block: !0, children: L })),
            (en[108] = eL),
            (en[109] = L),
            (en[110] = B))
          : (B = en[110]),
        en[111] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = (0, s.jsx)(c.A, {
              id: "businessProfiles.creation.website.methods.website",
              defaultMessage: "Website domain",
            })),
            (en[111] = z))
          : (z = en[111]),
        en[112] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (0, s.jsxs)("span", {
              className: "flex min-w-0 flex-col text-base",
              children: [
                z,
                (0, s.jsx)("span", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(c.A, {
                    id: "businessProfiles.creation.website.methods.website.description",
                    defaultMessage: "Add a DNS TXT record for your website",
                  }),
                }),
              ],
            })),
            (en[112] = O))
          : (O = en[112]),
        en[113] !== eL
          ? ((U = (0, s.jsx)(eO.z.Item, { value: "website", disabled: eL, block: !0, children: O })),
            (en[113] = eL),
            (en[114] = U))
          : (U = en[114]),
        en[115] !== eg || en[116] !== R || en[117] !== B || en[118] !== U
          ? (($ = (0, s.jsxs)(eO.z, {
              value: eg,
              onChange: F,
              variant: "list",
              className: "rounded-2xl border border-default",
              "aria-label": R,
              children: [B, U],
            })),
            (en[115] = eg),
            (en[116] = R),
            (en[117] = B),
            (en[118] = U),
            (en[119] = $))
          : ($ = en[119]),
        en[120] !== eA
          ? ((q =
              eA &&
              (0, s.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, s.jsx)(c.A, { ...eQ.W.error }),
              })),
            (en[120] = eA),
            (en[121] = q))
          : (q = en[121]))
      let eX = "back" === e_
      ;(en[122] !== eV ? ((K = () => void eV("back")), (en[122] = eV), (en[123] = K)) : (K = en[123]),
        en[124] === Symbol.for("react.memo_cache_sentinel")
          ? ((J = (0, s.jsx)(c.A, { ...eQ.W.back })), (en[124] = J))
          : (J = en[124]),
        en[125] !== eL || en[126] !== eX || en[127] !== K
          ? ((H = (0, s.jsx)(ec.d, {
              type: "button",
              color: "outlineGhost",
              size: "formAction",
              disabled: eL,
              loading: eX,
              onClick: K,
              children: J,
            })),
            (en[125] = eL),
            (en[126] = eX),
            (en[127] = K),
            (en[128] = H))
          : (H = en[128]))
      let eY = "website" === e_ || "shopify" === e_
      return (
        en[129] !== eV || en[130] !== eg
          ? ((V = () => void eV(eg)), (en[129] = eV), (en[130] = eg), (en[131] = V))
          : (V = en[131]),
        en[132] !== eg
          ? ((X = "shopify" === eg ? eZ : (0, s.jsx)(c.A, { ...eQ.W.continue })), (en[132] = eg), (en[133] = X))
          : (X = en[133]),
        en[134] !== eL || en[135] !== eY || en[136] !== V || en[137] !== X
          ? ((Y = (0, s.jsx)(ec.d, {
              type: "button",
              size: "formAction",
              disabled: eL,
              loading: eY,
              onClick: V,
              children: X,
            })),
            (en[134] = eL),
            (en[135] = eY),
            (en[136] = V),
            (en[137] = X),
            (en[138] = Y))
          : (Y = en[138]),
        en[139] !== H || en[140] !== Y
          ? ((ee = (0, s.jsxs)("div", { className: "flex flex-wrap gap-2", children: [H, Y] })),
            (en[139] = H),
            (en[140] = Y),
            (en[141] = ee))
          : (ee = en[141]),
        en[142] !== $ || en[143] !== q || en[144] !== ee
          ? ((et = (0, s.jsxs)("div", {
              className: "flex flex-col gap-6 wrap-anywhere select-none",
              children: [$, q, ee],
            })),
            (en[142] = $),
            (en[143] = q),
            (en[144] = ee),
            (en[145] = et))
          : (et = en[145]),
        en[146] !== eh
          ? ((ei = (0, s.jsx)("p", {
              className: "wrap-anywhere text-secondary",
              children: (0, s.jsx)(c.A, {
                id: "businessProfiles.creation.website.methods",
                defaultMessage: "Choose how to verify ownership of {website}",
                values: { website: (0, s.jsx)("bdi", { children: eh }, "website") },
              }),
            })),
            (en[146] = eh),
            (en[147] = ei))
          : (ei = en[147]),
        en[148] !== f || en[149] !== et || en[150] !== ei
          ? ((es = f(et, { stepKey: "website-verification", description: ei })),
            (en[148] = f),
            (en[149] = et),
            (en[150] = ei),
            (en[151] = es))
          : (es = en[151]),
        es
      )
    }
    function tX(e) {
      let t,
        i,
        r,
        l,
        o,
        u,
        d,
        f = (0, n.c)(28),
        { sessionId: h, cloudflare: p, website: m, verification: g, busy: b, onStart: v, onCheck: y, onBack: x } = e,
        w = void 0 !== p && p,
        [_, j] = (0, a.useState)(),
        A = null != g && t1(g.website, m) ? g : null,
        S = A?.test_override,
        C = S && !0
      f[0] !== w || f[1] !== A || f[2] !== v || f[3] !== h || f[4] !== S || f[5] !== m
        ? ((t =
            w && h && !S
              ? {
                  scopeKey: JSON.stringify([h, m]),
                  resolveTarget: async () => {
                    let e = A?.status !== "pending" || A.checks_exhausted ? await v() : A.challenge_id
                    return e ? { journey: "create", business_profile_id: h, challenge_id: e } : void 0
                  },
                }
              : void 0),
          (f[0] = w),
          (f[1] = A),
          (f[2] = v),
          (f[3] = h),
          (f[4] = S),
          (f[5] = m),
          (f[6] = t))
        : (t = f[6])
      let I = C ? null : A,
        k = A?.hostname
      return (
        f[7] !== S
          ? ((i = S
              ? (0, s.jsx)("p", {
                  role: "status",
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(tH, {
                    environmentRules: null,
                    children: (0, s.jsx)(c.A, {
                      id: "businessProfiles.creation.website.testOverride.realWebsiteRequired",
                      defaultMessage:
                        "This DNS test checks a real record. Clear the DNS override and verify the business\u2019s actual website before submitting a profile.",
                    }),
                  }),
                })
              : null),
            (f[7] = S),
            (f[8] = i))
          : (i = f[8]),
        f[9] !== v
          ? ((r = async () => {
              await v()
            }),
            (f[9] = v),
            (f[10] = r))
          : (r = f[10]),
        f[11] !== A || f[12] !== y
          ? ((l = A ? async () => (await y(A.challenge_id), { pendingChallengeId: A.challenge_id }) : void 0),
            (f[11] = A),
            (f[12] = y),
            (f[13] = l))
          : (l = f[13]),
        f[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(c.A, { ...eQ.W.back })), (f[14] = o))
          : (o = f[14]),
        f[15] !== b || f[16] !== x
          ? ((u = (0, s.jsx)(tG.U, { type: "button", color: "outlineGhost", disabled: b, onClick: x, children: o })),
            (f[15] = b),
            (f[16] = x),
            (f[17] = u))
          : (u = f[17]),
        f[18] !== b ||
        f[19] !== _ ||
        f[20] !== t ||
        f[21] !== I ||
        f[22] !== k ||
        f[23] !== i ||
        f[24] !== r ||
        f[25] !== l ||
        f[26] !== u
          ? ((d = (0, s.jsx)(tG.B, {
              provider: t,
              lastCheck: _,
              onChecked: j,
              challenge: I,
              domain: k,
              busy: b,
              headingRef: t0,
              beforeRecord: i,
              onStart: r,
              onCheck: l,
              secondaryAction: u,
            })),
            (f[18] = b),
            (f[19] = _),
            (f[20] = t),
            (f[21] = I),
            (f[22] = k),
            (f[23] = i),
            (f[24] = r),
            (f[25] = l),
            (f[26] = u),
            (f[27] = d))
          : (d = f[27]),
        d
      )
    }
    function tY(e) {
      return e?.expires_at != null && Date.parse(e.expires_at) <= Date.now()
    }
    function t0(e) {
      e?.focus({ preventScroll: !0 })
    }
    function t1(e, t) {
      try {
        return new URL(e).href === new URL(t).href
      } catch {
        return !1
      }
    }
    let t5 = (e, t) =>
        (0, H.A6)({
          signal: t.getAbortSignal?.() ?? new AbortController().signal,
          timeoutMs: 12e3,
          isTransient: t8,
          lookup: (i) => i((i) => (0, eI.readProfileClaimPreparation)(e, { ...t, getAbortSignal: () => i })),
        }),
      t2 = {
        phone: ["phone", "email"],
        images: [],
        website: ["website"],
        category: ["category", "description"],
        hours: ["hours"],
        address: ["address"],
        delivery: ["delivery_policy"],
        returns: ["returns_policy"],
      }
    function t3(e, t) {
      if (!t?.trim() || (0, e3.wZ)(e, "website", t)) return !1
      let i = URL.parse((0, U.DX)(t))
      if (!i) return !1
      let s = e?.shopify_verification ?? e?.website_verification
      if (s) return URL.parse(s.website)?.href === i.href
      let n = (0, eP.i)(i.href),
        r = e && "html_file_verification" in e ? e.html_file_verification : void 0
      return (
        (n?.tagEnabled === !0 && URL.parse(e?.meta_tag_verification?.website ?? "")?.hostname === i.hostname) ||
        (n?.fileEnabled === !0 && URL.parse(r?.website ?? "")?.href === i.href)
      )
    }
    function t7(e) {
      window.location.assign(e)
    }
    function t6({
      acquisitionJourneyId: e,
      accountId: t,
      contactVerificationEnabled: i = !1,
      smartCreation: n = !1,
      name: r,
      onCancel: f,
      onSaveAndExit: h,
      onKeepWorkspaceDraft: m,
      onNavigationDiscard: g,
      onReview: y,
      onWorkspaceSelected: x,
      initialDraft: w,
      initialStep: _ = "type",
      initialDuplicateSubmission: j = !1,
      initialLocalFailure: S = null,
      checkLocalAdmission: C = !0,
      submitting: I = !1,
      startReplacement: k,
      waitForNameScreening: E,
      allowNavigation: P,
      navigateToShopify: N = t7,
      temporarySession: D,
      initialSession: M,
      onExpired: T,
      onSessionDeadline: F,
      onWebsiteContinue: R,
    }) {
      let W = (0, l.gh)(A.u),
        L = (0, d.Zp)(),
        B = (0, u.A)(),
        { userId: z, accountId: $, email: q, isLoading: K } = (0, p.As)(),
        J = { accountId: t ?? $, userId: z },
        [et, er] = (0, a.useState)(),
        [ez, eO] = (0, a.useState)(),
        eU = (0, Q.jE)(),
        [e$] = (0, a.useState)(() => (null == t ? null : (0, ty.YH)(t)))
      ;(0, a.useEffect)(() => e$?.attach(), [e$])
      let [eq, eK] = (0, a.useState)(),
        [eJ, eH] = (0, a.useState)(),
        [eV, eG] = (0, a.useState)(),
        eZ = eV ?? M,
        [eY, e0] = (0, a.useState)(),
        [e1, e5] = (0, a.useState)(() =>
          null == w
            ? (0, U.vm)(r, i)
            : { ...w, contactVerificationRequired: (null == w.profileId && i) || w.contactVerificationRequired },
        ),
        e2 = e1.values.website ?? "",
        e6 = e2.trim(),
        [e4, e8] = (0, a.useState)(() => n && !1),
        [e9] = (0, a.useState)(() => {
          let e = (0, e3.my)(M, e1)
          return (
            null != D &&
            "phone" === _ &&
            M?.contact_verifications.some(
              (t) => t.field === e && "verified" !== t.status && t.target === i5(t.field),
            ) === !0
          )
        }),
        [te, tt] = (0, a.useState)(() => {
          if (!n || j) return
          if ("category" === _) {
            if (null != e1.interactionTypes || null == e1.businessType) return
            let e = (0, U.Cu)(e1)
            for (let [t, i] of e.entries()) {
              if ("category" === i) return e[t + 1]
              if ("type" !== i && (!(0, U.J5)(i, e1) || (null != D && !t4(i, e1, M)))) return i
            }
          }
          let e = (M?.details.values ?? e1.values).category
          if (!(
            (e1.values.category && ("website" === _ || e)) ||
            e9 ||
            "type" === _ ||
            ("website" === _ &&
              (M?.website_verification != null || M?.shopify_verification != null || t3(M, e1.values.website)))
          ))
            return (0, U.J5)("website", e1) ? (0, U.B)(e1, _, !0) : "website"
        }),
        [ti, ts] = (0, a.useState)(() =>
          e4 ? "address" : ((0, e3.Ti)(e1, M, _, n) ?? (null == te ? (0, U.B)(e1, _, n) : "category")),
        ),
        tn = e1.interactionTypes ?? (null == e1.businessType ? [] : [e1.businessType])
      "hours" === ti &&
        (0, U.Ah)(e1, n) &&
        null == e1.values.hours &&
        e5({
          ...e1,
          hoursAreSuggested: null == e1.savedEcommerceHours,
          values: { ...e1.values, hours: e1.savedEcommerceHours ?? (0, U.CW)() },
        })
      let tr = 1 === tn.length && "service" === tn[0],
        tl = "ecommerce" === e1.businessType && null == e1.interactionTypes && null != e1.savedEcommerceHours,
        ta = tn.includes("local_business") ? "local_business" : "ecommerce",
        [to, tu] = (0, a.useState)(!1),
        [tc, td] = (0, a.useState)(!1),
        tf = e1.shopifyAppFunnel?.id
      ;(0, a.useEffect)(() => (0, tx.RB)(W, tf, { stage: "creation_seen" }), [W, tf])
      let th = (0, a.useId)(),
        [t_, tj] = (0, a.useState)(!1),
        [tA, tS] = (0, a.useState)(null),
        [tC, tI] = (0, a.useState)(!1),
        tk = (0, l.Ul)(eB.n),
        [tE, tP] = (0, a.useState)(),
        tN = tk ? tE : void 0,
        [tD, tR] = (0, a.useState)(),
        tW = tN?.claimAttempt != null,
        tL = tC || tW,
        tB =
          ("website" === ti && "ecommerce" === e1.businessType) ||
          ("address" === ti && "local_business" === e1.businessType)
            ? ti
            : void 0,
        tz = null != t && ("address" === tB ? null != z : "website" === tB && null != D),
        tO = I || t_ || tW || null != tA,
        t$ = (0, a.useRef)(null)
      ;(0, a.useEffect)(() => () => t$.current?.abort(), [])
      let [tq, tK] = (0, a.useState)(!1),
        [tJ, tH] = (0, a.useState)(j ? "alreadySubmitted" : S),
        tV =
          "alreadySubmitted" === tJ || "localAlreadySubmitted" === tJ || "localSubmissionInProgress" === tJ
            ? eQ.W[tJ]
            : null,
        tG = null == tV ? tJ : null
      ;(0, a.useEffect)(() => {
        if (null != tV)
          return W.get(es.Id).danger(B.formatMessage(tV), {
            id: tV.id,
            variant: "dangerSolid",
            errorAnalytics: { toastId: tV.id },
          }).close
      }, [tV, B, W])
      let [tQ, tX] = (0, a.useState)(),
        [tY, t0] = (0, a.useState)(null),
        t1 = (0, a.useRef)(!1),
        ie = (0, a.useRef)(0)
      ;(0, a.useEffect)(() => {
        let e = (e) => {
          e.persisted && (ie.current = 0)
        }
        return (window.addEventListener("pageshow", e), () => window.removeEventListener("pageshow", e))
      }, [])
      let it =
          "error" === tJ
            ? (0, s.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, s.jsx)(c.A, { ...eQ.W.error }),
              })
            : null,
        ii = (0, e3.my)(eZ, e1),
        is = n && "address" === ti && e4,
        [ir, il] = (0, a.useState)(() =>
          null != D &&
          ("website" === ti || (is && e1.values.address && (0, e3.wZ)(M, "address", e1.values.address))) &&
          !j &&
          t3(M, e1.values.website)
            ? "verifying"
            : "idle",
        ),
        [ia, io] = (0, a.useState)(n)
      if (
        (!n && e1.websitePrefill && e5(tT(e1, eZ)),
        (0, a.useEffect)(() => {
          if (n || !D) return
          let e = D.pending()
          e?.draft.websitePrefill && D.savePending(tT(e.draft, eZ), e.step)
        }, [eZ, n, D]),
        ia !== n)
      ) {
        io(n)
        let e = null != D && t3(eZ, e1.values.website),
          t = (0, e3.Ti)(e1, eZ, ti, n)
        function iu(t) {
          ;(ts(t), "website" === t && il(e ? "verifying" : "idle"))
        }
        !n && "address" === ti && e4 && ("idle" !== ir || e)
          ? (ts("website"), e8(!1), "idle" === ir && il("verifying"))
          : null != t
            ? iu(t)
            : n ||
              "category" !== ti ||
              (iu((0, e3.Ky)(e1, eZ, null == e1.interactionTypes && "category" !== _ ? te : ti)), tt(void 0))
      }
      let [ic, id] = (0, a.useState)(e9 && "phone" === ti),
        [ih, ip] = (0, a.useState)(),
        im =
          null != D && "phone" === ti && ic
            ? eZ?.contact_verifications.find(
                (e) => e.field === ii && e.target === i5(e.field) && "pending" === e.status,
              )
            : void 0,
        { field: ig, target: ib, challenge_id: iv } = im ?? {},
        iy = (e) => e.field === ig && e.target === ib && e.challenge_id === iv,
        ix = eZ?.session_id,
        iw = "email" === ig && null != ih && ib === ih.target && iv === ih.challenge_id,
        i_ = (0, Z.I)({
          queryKey: ["business-profiles", t, "creation-contact-delivery", ix, ig, ib, iv, eZ?.accepted_revision],
          queryFn: null == D || null == im ? X.hT : ({ signal: e }) => D.read(e),
          enabled: null != im && !iw && !tO && null == tY,
          retry: !1,
          refetchOnWindowFocus: !1,
          refetchOnReconnect: !1,
          staleTime: 0,
          gcTime: 0,
          refetchInterval: (e) =>
            !!(
              null != im &&
              "error" !== e.state.status &&
              e.state.dataUpdateCount < 30 &&
              (0, e3.z8)(e.state.data)?.contact_verifications.some((e) => iy(e) && "pending" === e.status)
            ) && 1e3,
        }),
        ij = (0, e3.z8)(i_.data),
        iA = null != im && null != ij && ij.session_id === ix && ij.contact_verifications.some(iy) ? ij : eZ,
        iS = iA?.shopify_local_creation_admitted === !0,
        iC = "local_business" === e1.businessType && iS && iA.session_id === tN?.sessionId ? iA.session_id : void 0,
        iI = ["creation-duplicate-claim", t, z, B.locale, tN?.claimAttempt, ...(null == iC ? [] : [iC])],
        [ik] = (0, Y.E)({ queries: tW ? [{ queryKey: iI, queryFn: X.hT, gcTime: 0 }] : [] }),
        iE = "address" === tB && null != iA ? (0, e3.Qj)(iA.session_id, e1.name, e1.values.address ?? "") : void 0,
        iP = tk && null != tD && tD.key === iE ? tD.match : void 0,
        iN = (0, U.Cu)(e1, n),
        iD = n ? "category" : "website",
        iM = ("category" === ti ? te : void 0) ?? iN[iN.indexOf(ti) + 1] ?? "type",
        iT = (0, el.K)(() => ({ draft: e1, smartCreation: n, step: ti, steps: iN, firstDetailStep: iD, nextStep: iM })),
        iF = ti === iN.at(-1),
        iR = (0, U.Gk)(e1, (0, U.l4)(e1, n)),
        iW = e1.values.category,
        iL = !!iW && (null != D ? (0, e3.wZ)(iA, "category", iW) : w?.profileId != null && iW === w.values.category),
        iB = (n || "local_business" === e1.businessType) && (0, U.XB)(e1)
      function iz(e) {
        return (null != R && !iB && "website" === e && !e6) || (0, U.J5)(e, e1, iL)
      }
      let [iO, iU] = (0, a.useState)(!1),
        i$ = iz(ti) && !iO,
        iq = {
          queryKey: ["business-profile-creation-entry", th, J.accountId, z, "creation_local"],
          queryFn: ({ signal: e }) => (0, eD.En)(J, "creation_local", e),
          retry: !1,
          staleTime: 1 / 0,
          gcTime: 0,
        },
        iK = JSON.stringify([J.accountId, z, e1.businessType]),
        iJ = C && null == M && w?.profileId == null,
        iH = iJ && ez !== iK,
        iV = null != E && (!iH || "type" === ti),
        iG = null != h && null == E && !iH
      ;(0, Z.I)({ ...iq, staleTime: 1 / 0, enabled: !1 })
      let iQ = eq?.business_profile_id,
        iZ = null != D ? iA?.contact_verifications : eq?.contact_verifications,
        [iX, iY] = (0, a.useState)(),
        i0 = null == iX ? iZ : [iX],
        i1 =
          iX?.field ??
          t2.phone.find((e) => {
            let t = e1.values[e]?.trim()
            return t && !(null != D ? (0, e3.wZ)(iA, e, t) : (0, U.mL)(eq, e, t))
          })
      function i5(e) {
        return (0, U.Re)(e, e1.values[e] ?? "")
      }
      function i2(e) {
        return i0?.find((t) => t.field === e && t.target === i5(e))
      }
      let i3 = ic ? i1 : void 0,
        i7 = "phone" === i3,
        i6 = (0, Z.I)(
          tv(t, iA?.session_id ?? iQ, "phone" === ti && i7 ? i5("phone") : null, (D ?? e$)?.getPhoneDeliveryChannels),
        )
      function i4(e) {
        D?.throwIfAborted()
        let t = (0, e3.z8)(e)
        if (null == t) throw Error("Creation session is unavailable")
        let i =
          null == t.media_previews &&
          t.session_id === iA?.session_id &&
          t.details.media?.gallery_upload_ids?.length &&
          ei()(t.details.media.gallery_upload_ids, iA.details.media?.gallery_upload_ids) &&
          null != iA.media_previews
            ? { ...t, media_previews: iA.media_previews }
            : t
        return (eG(i), e5((e) => ({ ...e, ...(0, U.gZ)(i) })), F?.(i.expires_at), i)
      }
      function i8(e) {
        if ((0, tw.er)(e)) return void tK(!0)
        if ((0, ej.$)(e)) return void (0, eA.H)(W)
        let t = (0, tb.k)(e) ?? (0, e3.y5)(e)
        "expired" === t ? T?.() : tH(t)
      }
      function i9(e) {
        if ((t$.current && (t$.current.abort(), (t$.current = null), tj(!1), tI(!1)), e5(e), !iH)) {
          let t = n && "category" === _ && "category" === ti && null == e1.interactionTypes
          D?.savePending(e, t ? ti : (te ?? ti))
        }
      }
      function se(e) {
        if (null != D) return void i4(e)
        if ((e$?.throwIfAborted(), null == e.creation)) throw Error("The draft was not saved")
        let t = e.creation,
          i = t.contact_verifications?.find((e) => "phone" === e.field)?.resend_available_at
        ;(eH((e) =>
          null != i
            ? { profileId: t.business_profile_id, resendAvailableAt: i }
            : e?.profileId === t.business_profile_id
              ? e
              : void 0,
        ),
          eK(t),
          e5((t) => ({ ...t, profileId: e.creation?.business_profile_id })))
      }
      function st(e, t) {
        return ("email" === e && tX(void 0), "phone" === e && e0({ target: i5("phone"), channel: t }), null != D)
          ? (tj(!0),
            D.send(e, e1.values[e] ?? "", t)
              .then((t) => {
                ;(se(t),
                  "email" === e &&
                    ip(
                      (0, e3.z8)(t)?.contact_verifications.find(
                        (e) => "email" === e.field && "pending" === e.status && e.target === i5("email"),
                      ),
                    ))
              })
              .catch((e) => {
                throw (i8(e), e)
              })
              .finally(() => tj(!1)))
          : null == e$
            ? Promise.reject(Error("Contact verification is unavailable"))
            : (tj(!0),
              e$
                .save(e1, void 0, n)
                .then((i) => {
                  if ((se(i), null == i.creation)) throw Error("The draft was not saved")
                  return e$.send(i.creation.business_profile_id, e, t)
                })
                .then(se)
                .catch(async (e) => {
                  if ((0, tw.er)(e) || (0, eT.Wn)(e)) throw (i8(e), e)
                  if ((0, ej.$)(e)) throw ((0, eA.H)(W), e)
                  throw (null != e1.profileId && se(await e$.read(e1.profileId)), e)
                })
                .finally(() => tj(!1)))
      }
      function si(e, t = e1, i = e) {
        ;(tH(null), "category" === ti && tt(void 0), iU(!1), ts(e), iH || D?.savePending(t, i))
      }
      function ss(e = e1) {
        let t = iT(),
          i = t.nextStep,
          s = e.values.category
        !t.smartCreation || (s && ("phone" !== t.step || null == D || (0, e3.wZ)(iA, "category", s)))
          ? si(i, e)
          : (tt(i), si("category", e, i))
      }
      function sn(e, t, i, s) {
        let n = void 0 === i.workspaceId && t.workspace_selection_made ? (t.workspace_id ?? null) : i.workspaceId,
          r = e.start(null, { replacedSessionId: t.session_id, name: i.name, workspaceId: n })
        return (e.savePending(i, s), r)
      }
      function sr(e) {
        let t = e === e1.businessType && (!n || e === ta) && tn.length > 0 ? e1.interactionTypes : void 0,
          i = {
            ...(e === e1.businessType ? e1 : tT(e1, iA)),
            businessType: e,
            interactionTypes: n && !tl ? tn : t,
            skippedPolicyFields: tr ? e1.skippedPolicyFields : void 0,
          }
        ;(e8(!1),
          tH(null),
          tS(e),
          (async function (e) {
            e5(e)
            let t = e.businessType,
              i = null == D && w?.profileId != null ? w.businessType : iA?.details.business_type
            if ("local_business" === t && (n ? i !== t : iJ)) {
              let e = await eU.fetchQuery(iq)
              if ("continue" !== e) return void er(e)
            }
            if (
              (iT().smartCreation &&
                null != e.interactionTypes &&
                iA?.details.business_type === t &&
                D?.rememberDnsInteractionTypes(iA.session_id, e.interactionTypes),
              iJ)
            )
              return void ts(iT().firstDetailStep)
            if (null == D) return void si(iT().firstDetailStep, e)
            let s = E?.() ?? k?.(t) ?? D.start(D.isNameFirst() ? null : t, { workspaceId: e.workspaceId })
            null == E && D.savePending(e, "type")
            let r = i4(await s)
            ;(D.isNameFirst() &&
              null != r.details.business_type &&
              r.details.business_type !== t &&
              (r = i4(await sn(D, r, e, "type"))),
              (0, eT.y1)() &&
                void 0 !== e.workspaceId &&
                (!r.workspace_selection_made || r.workspace_id !== e.workspaceId) &&
                (r = i4(await D.setWorkspace(e.workspaceId, e.name))),
              (0, e3.wZ)(r, "name", e.name) || i4(await D.accept("name", e.name)),
              null == r.details.business_type && i4(await D.start(t)))
            let l = iT().firstDetailStep
            ;(ts(l), D.savePending(e, l))
          })(i)
            .catch(i8)
            .finally(() => tS(null)))
      }
      async function sl(e, t) {
        let i = e1.values.email ?? ""
        ;(0, V.g)(e, (0, U.Re)("email", i), t) &&
          (await st("email", "sms").catch((e) => {
            ;(0, ej.$)(e) || (tX({ target: i, error: e }), i8(e))
          }))
      }
      async function sa(e, t) {
        se(e)
        let i = (t) =>
            null != D
              ? (0, e3.wZ)((0, e3.z8)(e), t, e1.values[t] ?? null)
              : (0, U.mL)(e.creation, t, e1.values[t] ?? ""),
          s = i(t)
        return (
          s &&
            (tH(null),
            "phone" === ti && ["phone", "email"].every((e) => !e1.values[e]?.trim() || i(e)) && (id(!1), ss())),
          s &&
            "phone" === t &&
            e1.values.email?.trim() &&
            !i("email") &&
            (iY(i2("phone")),
            await sl("email", (0, e3.z8)(e)?.contact_verifications ?? e.creation?.contact_verifications).finally(() =>
              iY(void 0),
            )),
          s
        )
      }
      function so(i, s, n, r) {
        K ||
          (null != t && $ !== t) ||
          (0, em.mn)(W, J, {
            flow: "create",
            screen: i,
            journeyId: e,
            businessType: e1.businessType,
            method: s,
            action: n,
            verificationAttemptId: r,
          })
      }
      function su(e, t) {
        let i = "phone" === e ? "phone_code" : "email_code"
        return (
          so(i, e, "verification_started"),
          t().then(
            (t) => (so(i, e, t ? "verification_passed" : "verification_failed"), t),
            (t) => {
              throw ((t instanceof DOMException && "AbortError" === t.name) || so(i, e, "verification_failed"), t)
            },
          )
        )
      }
      function sc(e, t, i) {
        let s = e1.skippedPolicyFields?.filter((t) => t !== e),
          n = e1.shopifyAppFunnel
        if (null != n && "website" === e) {
          let e = URL.parse((0, U.DX)(e2)),
            i = URL.parse((0, U.DX)(t))
          n = {
            ...n,
            websiteEdited: !0 === n.websiteEdited || (null != i && e?.hostname !== i.hostname),
            method: e?.href === i?.href ? n.method : void 0,
          }
        }
        let r = e1,
          l = e1.websitePrefill
        if (l && ("phone" === e || "email" === e || "hours" === e || "address" === e)) {
          let t = { ...l.previous }
          ;(delete t[e], (r = { ...e1, websitePrefill: { ...l, previous: t } }))
        }
        ;(i9(
          "name" === e
            ? { ...e1, name: t }
            : {
                ...r,
                values: { ...r.values, [e]: t },
                skippedPolicyFields: null == i ? s : [...(s ?? []), i],
                hoursAreSuggested: "hours" === e ? void 0 : r.hoursAreSuggested,
                confirmedEcommerceHours: "hours" === e ? void 0 : r.confirmedEcommerceHours,
                shopifyAppFunnel: n,
              },
        ),
          tH(null),
          id(!1),
          il("idle"))
      }
      function sd(e, t) {
        null == t || sc(e, "clear" === t.operation ? "" : (t.value ?? ""))
      }
      function sf() {
        if (!iO) {
          if ((t$.current?.abort(), "idle" !== ir)) return void il("idle")
          if (ic) {
            ;(eG(iA), id(!1))
            return
          }
          si(iN[Math.max(0, iN.indexOf(ti) - 1)] ?? "type")
        }
      }
      async function sh(e = !0) {
        if (tO) return !1
        ;(tj(!0), tH(null))
        try {
          if (null != D) {
            let e = iA?.shopify_verification
            ;(e?.status === "pending" && i4(await D.cancelShopify(e.id)), D.clear())
          } else if (null != e1.profileId) {
            let e = await e$?.cancel(e1.profileId)
            if (e?.creation?.status !== "cancelled") return (tH("error"), tj(!1), !1)
            eU.invalidateQueries({ queryKey: ["business-profiles", t, "creations"] })
          }
        } catch {
          return (tH("error"), tj(!1), !1)
        }
        return (tj(!1), (t1.current = !0), e && f(), !0)
      }
      function sp() {
        let e = null != et && null != e1.interactionTypes
        ;(null == ez || e || D?.clear(), (t1.current = !0))
      }
      function sm() {
        ;(sp(), L("/"))
      }
      function sg() {
        ;(null != et && sp(), (t1.current = !0))
      }
      function sb(e) {
        if (null != et) {
          ;(sp(), f())
          return
        }
        iV ? (D?.clear(), f()) : tO || (e && tH(null), t0(e ? "save" : "discard"))
      }
      function sv(e, t) {
        let i = e?.website_verification
        return (0, e3.wZ)(e, "website", t) && !(i?.test_override && (0, e3.wZ)(e, "website", i.website) && 1)
      }
      async function sy(e, t = iA, i = e1) {
        let s = (0, U.DX)(i.values.website ?? ""),
          n = i.websitePrefill,
          r = n && URL.parse(s)?.href !== URL.parse((0, U.DX)(n.website))?.href ? tT(i, t) : i,
          l = { ...r, values: { ...r.values, website: s } }
        null != i.shopifyAppFunnel && (l.shopifyAppFunnel = { ...i.shopifyAppFunnel, method: (0, tx.EL)(t, s) })
        let a = l
        if (iT().smartCreation && D && t) {
          let i = await tM(l, t, D, e)
          a = iT().smartCreation ? (i ?? l) : tT(l, t)
        }
        ;(e?.throwIfAborted(), D?.throwIfAborted(), il("idle"), e5(a), e8(!1), ss(a))
      }
      function sx(e, i) {
        return ["business-profiles", t, z, "creation-website-discovery", e?.session_id, e?.accepted_revision, i]
      }
      async function sw(e = "all") {
        if (I || t_ || ("all" === e && tW) || null != t$.current) return
        if (!i$) return void tH("invalid")
        ;(tH(null), null == iP && tR(void 0), tj(!0), tI(sj(e) && !!e6))
        let s = new AbortController()
        ;((t$.current = s),
          await (async function (e, s) {
            let r,
              l,
              a = null != t && null != z,
              o = iH && a
            if (n && o && "category" === ti) return void si(iM)
            if (o && "website" === ti && "local_business" === e1.businessType && (null == D || !e6)) {
              ;(e8(!0), si("address"))
              return
            }
            if ("address" === tB && ("skip" !== e || null != iP) && a && e1.values.address) {
              let i = D ?? (0, e3.vC)(t, z)
              if (
                await (async function (e, i, s, n) {
                  tI(!0)
                  let r = iA?.details.business_type === "local_business" ? iA.session_id : void 0,
                    l = iH ? void 0 : r,
                    a = AbortSignal.any([s, AbortSignal.timeout(8e3)]),
                    o = Promise.allSettled([
                      n || null != iP
                        ? (async function (e, i, s, n) {
                            if (null != iP) return { ...iP, claimAttempt: crypto.randomUUID() }
                            if (!tk) return
                            let r = await e.checkDuplicate("address", i, s, e1, null == n)
                            if (null == r) return
                            let l = await Promise.allSettled(
                              r.targetIds.map((e) =>
                                (0, eI.readProfileClaimPreparation)(e, { accountId: t, getAbortSignal: () => s }),
                              ),
                            )
                            s.throwIfAborted()
                            let a = l.flatMap((e) =>
                              "fulfilled" === e.status &&
                              ((0, eI.canSuggestProfileClaim)(e.value, !0) ||
                                ("local" === e.value.business_type &&
                                  (e.value.can_manage || null != e.value.ownership.current_request)))
                                ? [e.value]
                                : [],
                            )
                            if (a.length > 0 || r.places.length > 0) {
                              let { matches: e, openDirectly: t } = (function (e, t, i, s, n) {
                                let r = [
                                    ...t.map((e) => ({
                                      id: e.business_profile_id,
                                      name: e.display_name,
                                      address: e.display_address,
                                      hasExactAddress: s.includes(e.business_profile_id),
                                      profile: e,
                                    })),
                                    ...i.map((e) => ({
                                      id: e.entity_lookup_id,
                                      name: e.display_name,
                                      hasExactAddress: s.includes(e.entity_lookup_id),
                                      place: e,
                                    })),
                                  ],
                                  l = eR(e),
                                  a = r.filter((e) => "" !== l && eR(e.name) === l)
                                if (n && 1 === a.length && a[0].hasExactAddress && !a[0].profile?.can_manage)
                                  return { matches: a, openDirectly: !0 }
                                let o = new eF.A(r, {
                                  keys: [{ name: "name", getFn: (e) => e.name.normalize("NFKC") }],
                                  useTokenSearch: !0,
                                  tokenize: /[\p{L}\p{M}\p{N}_]+|\p{S}/gu,
                                  ignoreDiacritics: !0,
                                  includeScore: !0,
                                })
                                  .search(e.normalize("NFKC"))
                                  .map(({ item: e, score: t }) => {
                                    let i = eR(e.name).length
                                    return {
                                      item: e,
                                      distance: (t ?? 1) + Math.abs(i - l.length) / Math.max(1, i, l.length),
                                    }
                                  })
                                return (
                                  o.sort((e, t) => e.distance - t.distance),
                                  {
                                    matches: [...new Set([...a, ...o.map(({ item: e }) => e), ...r])].slice(0, 5),
                                    openDirectly: !1,
                                  }
                                )
                              })(
                                e1.name,
                                a,
                                r.places,
                                r.exactAddressIds,
                                l.every((e) => "fulfilled" === e.status),
                              )
                              return {
                                claimAttempt: t ? crypto.randomUUID() : void 0,
                                matches: e,
                                sessionId: n,
                                decline: r.decline,
                              }
                            }
                          })(e, i, null == l ? s : a, l)
                        : void 0,
                    ]),
                    u = !1
                  try {
                    await e.checkLocalSubmission(e1.name, i, a, e1.profileId ?? r)
                  } catch (t) {
                    if ((s.throwIfAborted(), e.throwIfAborted(), !(0, ew.O)(t))) {
                      if (
                        null != (0, tb.k)(t) ||
                        (t instanceof Error && "AbortError" === t.name) ||
                        ea.FetchError.hasStatus(t, 401, 403, 429)
                      )
                        throw t
                      u = !0
                    }
                  }
                  let [c] = await o
                  if ((s.throwIfAborted(), e.throwIfAborted(), "fulfilled" === c.status && null != c.value))
                    return (
                      u
                        ? tH("error")
                        : (null == D ||
                            iA?.workspace_id == null ||
                            l !== iA.session_id ||
                            (0, e3.wZ)(iA, "address", i) ||
                            (i4(await D.accept("address", i)), s.throwIfAborted()),
                          tP(c.value)),
                      !0
                    )
                  if (null == l && "rejected" === c.status && ea.FetchError.hasStatus(c.reason, 401, 403, 429))
                    throw c.reason
                  return (tI(!1), !1)
                })(i, e1.values.address, s, "all" === e)
              )
                return
            }
            o && null != tB && null == D && eO(iK)
            let u = "website" === ti || ("address" === ti && e4 && !!e6),
              c = iA,
              d = !1,
              f = e1
            function h() {
              if ("address" !== ti) return
              s.throwIfAborted()
              let e = (f = iT().draft).websitePrefill
              e &&
                tF(e.importedAddress, c, f.values.address ?? null) &&
                (e5((f = tT(f, c))), iH || D?.savePending(f, ti))
            }
            if (u && null != R) {
              ;(h(), await R(f, s))
              return
            }
            if (null == D) h()
            else {
              if (
                ((c = await (async function (e, t, s, n) {
                  let r = t
                  if (
                    (s &&
                      null == r &&
                      i &&
                      ((r = i4(await (k?.(null) ?? e.start(null, { name: e1.name })))),
                      n.throwIfAborted(),
                      (0, e3.wZ)(r, "name", e1.name) || (r = i4(await e.accept("name", e1.name)))),
                    n.throwIfAborted(),
                    eG(r),
                    null == e1.businessType)
                  )
                    throw Error("A business type is required")
                  if (
                    ((null == r || r.details.business_type !== e1.businessType) &&
                      (r?.details.business_type != null && e.isNameFirst()
                        ? ((r = i4(await sn(e, r, e1, ti))), n.throwIfAborted())
                        : (r = i4(await (null == r && null != k ? k(e1.businessType) : e.start(e1.businessType))))),
                    !(0, e3.wZ)(r, "name", e1.name))
                  )
                    try {
                      r = i4(await e.accept("name", e1.name))
                    } catch (e) {
                      throw (si("type"), e)
                    }
                  return (
                    null == r.details.business_type && ((r = i4(await e.start(e1.businessType))), n.throwIfAborted()),
                    r
                  )
                })(D, c, o, s)),
                s.throwIfAborted(),
                o &&
                  ("website" === ti &&
                    "local_business" === e1.businessType &&
                    (s.throwIfAborted(), D.savePending(e1, "website")),
                  eO(iK)),
                sj(e) && e1.values.website?.trim())
              ) {
                let e = e1.values.website
                tI(!0)
                let i = (t) => D.checkDuplicate("website", e, t, e1),
                  n = !1
                try {
                  let e = await (0, H.A6)({
                    signal: s,
                    timeoutMs: 12e3,
                    isTransient: t8,
                    lookup: async (e) => {
                      let s = (await e(i))?.targetIds[0]
                      if (null == s || !W.get(eB.n)) return null
                      n = !0
                      let r = (0, eC.t)()
                        ? void 0
                        : await e((e) =>
                            (0, eI.readProfileClaimPreparation)(s, { accountId: t, getAbortSignal: () => e }),
                          )
                      return { profileId: r?.business_profile_id ?? s, preparedProfile: r }
                    },
                  })
                  if ((s.throwIfAborted(), null != e && W.get(eB.n)))
                    return void tP({
                      profileId: e.profileId,
                      preparedProfile: e.preparedProfile,
                      sessionId: c.session_id,
                      claimAttempt: crypto.randomUUID(),
                    })
                } catch (e) {
                  if (
                    (s.throwIfAborted(),
                    D.throwIfAborted(),
                    n
                      ? W.get(eB.n)
                      : (0, tw.Ml)(e) ||
                        (e instanceof Error && "AbortError" === e.name) ||
                        ea.FetchError.hasStatus(e, 401, 403))
                  )
                    throw e
                }
              }
              if ("phone" === ti) {
                for (let e of t2.phone)
                  e1.values[e]?.trim() || (0, e3.wZ)(c, e, null) || (c = i4(await D.accept(e, null)))
                let e = (0, e3.my)(c, e1)
                if (null != e) {
                  ;(await sl(e, c?.contact_verifications), id(!0))
                  return
                }
                id(!1)
              }
              for (let e of (h(),
              "address" === ti &&
                c.accepted_revision &&
                (c = await (async function (e, t, i) {
                  let s = e1.values.address ?? null,
                    n = (0, ep.oR)(s, ep.Tq.strict())
                  if (null == n) return t
                  let r = (0, e3.wZ)(t, "address", s) ? t.details.coordinates : null,
                    l = await (0, ex.WZ)(eU, n, null != r)
                  if (
                    (i.throwIfAborted(),
                    e.throwIfAborted(),
                    null == l ||
                      (l.latitude === r?.latitude && l.longitude === r?.longitude) ||
                      !l.featureId ||
                      l.featureId.length > 512)
                  )
                    return t
                  let a = {
                      proposed_location: {
                        ...{
                          address: n,
                          latitude: l.latitude,
                          longitude: l.longitude,
                          expected_revision: t.accepted_revision,
                        },
                        source: "mapbox",
                        feature_id: l.featureId,
                      },
                    },
                    o = i4(
                      await e.accept("address", JSON.stringify({ ...n, ...a })).catch(async (t) => {
                        throw ((0, e3.$B)(t) && i4(await e.read(i)), t)
                      }),
                    )
                  if ((i.throwIfAborted(), !(0, e3.wZ)(o, "address", s)))
                    throw Error("The creation address was not accepted")
                  return o
                })(D, c, s)),
              "type" === ti || "phone" === ti
                ? []
                : iT().smartCreation && ("website" === ti || "address" === ti) && e1.values.category
                  ? [...t2.category, ...t2[ti]]
                  : t2[ti])) {
                if ("website" === e && e6) continue
                let t = e1.values[e] || null
                if (!(0, e3.wZ)(c, e, t)) {
                  try {
                    c = i4(await ("website" === e ? D.accept(e, null) : D.accept(e, t)))
                  } catch (t) {
                    throw (
                      "category" !== ti &&
                        ("category" === e || "description" === e) &&
                        ea.FetchError.hasStatus(t, 400, 422) &&
                        (tt(ti), si("category", f, ti)),
                      t
                    )
                  }
                  d = !0
                }
              }
              if (u && e6 && !sv(c, e2)) {
                let e = (0, U.DX)(e2)
                if (
                  !(function (e, i) {
                    var s
                    if (t9(e, i) || (0, eP.i)(i)) return !0
                    let { status: n, data: r, isInvalidated: l } = eU.getQueryState(sx(e, i)) ?? {},
                      a = (0, e3.z8)(r),
                      o = (0, G.eQ)(r?.website_discovery, i)
                    return !!(
                      t &&
                      z &&
                      e.accepted_revision &&
                      "success" === n &&
                      !l &&
                      a?.session_id === e.session_id &&
                      a.accepted_revision === e.accepted_revision &&
                      null != (s = o?.expires_at) &&
                      Date.parse(s) > Date.now()
                    )
                  })(c, e)
                ) {
                  il("preparing")
                  let t = await D.prepareWebsite(e, s, c).catch((e) => {
                    throw (s.aborted || s_("request_failed"), e)
                  })
                  ;(s.throwIfAborted(), D.throwIfAborted())
                  let i = (0, e3.z8)(t)
                  if ((null != i && i4(t), sv(i, e))) return sy(s, i, f)
                  if (!(0, G.eQ)(t.website_discovery, e) && !t9(i, e))
                    throw (s_("unavailable"), Error("Website verification is unavailable"))
                  eU.setQueryData(sx(i ?? c, e), t)
                }
                il("verifying")
                return
              }
            }
            let p = "phone" === ti && e1.contactVerificationRequired
            if (null == D && p) {
              if (null == e$) throw Error("Contact verification is unavailable")
              let e = await e$.save(e1, void 0, iT().smartCreation)
              se(e)
              let { business_profile_id: t, contact_verifications: i } = (r = e.creation) ?? {}
              f = { ...e1, profileId: t }
              let s = t2.phone.find(
                (e) => e1.values[e]?.trim() && !i?.some((t) => t.field === e && "verified" === t.status),
              )
              if (s) {
                ;(await sl(s, i), id(!0))
                return
              }
              id(!1)
            }
            let m = iT()
            if (m.step !== ti) return
            if ("hours" === ti && "ecommerce" === e1.businessType) {
              let e = { confirmedEcommerceHours: !0, hoursAreSuggested: void 0 }
              ;((f = { ...f, ...e }), e5((t) => ({ ...t, ...e })))
            }
            if (ti !== m.steps.at(-1))
              return u
                ? void (await sy(s, c, f))
                : void !(function (e) {
                    if ("phone" === ti) return ss()
                    let t = iT()
                    t.step === ti && si(t.nextStep, e)
                  })(f)
            if ((0, U.fC)(f, m.smartCreation)) return void si("hours")
            if (null != D) {
              if ((d || "images" === ti || (c = i4(await D.read(s))), iT().step !== ti)) return
              if (
                "returns" === ti &&
                !iT().steps.includes("hours") &&
                c?.details.values.hours != null &&
                ((c = i4(await D.accept("hours", null))),
                s.throwIfAborted(),
                null != c.details.values.hours || !c.accepted_revision)
              )
                throw Error("The creation hours were not cleared")
              let e = iT()
              if (e.step !== ti) return
              if (e.steps.at(-1) !== ti) return void si(e.nextStep)
              l = m.steps.find((e) => !t4(e, e1, c))
            }
            let g = l ?? m.steps.find((e) => !iz(e))
            if (null != g) {
              ;(si(g), tH("invalid"))
              return
            }
            if (null == D && null != e$ && !p && null != e1.profileId) {
              let e = await e$.save(f, void 0, iT().smartCreation)
              ;(se(e), (r = e.creation), (f = (0, U.fo)(f, e.creation)))
            }
            iT().step === ti &&
              y(
                (function (e, t) {
                  if (null == t) return { ...e, hoursAreSuggested: void 0 }
                  let i = e.shopifyAppFunnel
                  return {
                    ...(0, U.j9)(t),
                    interactionTypes: e.interactionTypes,
                    skippedPolicyFields: e.skippedPolicyFields,
                    confirmedEcommerceHours: e.confirmedEcommerceHours,
                    contactVerificationRequired: !0,
                    ...(null == i
                      ? {}
                      : { shopifyAppFunnel: { ...i, method: (0, tx.EL)(t, t.details.values.website) } }),
                  }
                })(f, c),
                c?.accepted_revision,
                r,
                c,
              )
          })(e, s.signal)
            .catch((e) => {
              s.signal.aborted || (il((e) => ("preparing" === e ? "idle" : e)), i8(e), s.abort())
            })
            .finally(() => {
              t$.current === s && ((t$.current = null), tI(!1), tj(!1))
            }))
      }
      function s_(e) {
        ;(0, tx.Q1)(W, tf, {
          stage: "verification_options_failed",
          outcome: e,
          websiteEdited: e1.shopifyAppFunnel?.websiteEdited ?? !1,
        })
      }
      function sj(e) {
        return "all" === e && tz && "website" === tB
      }
      let sA = { address: "address", hours: "hours", delivery: "delivery_policy", returns: "returns_policy" },
        sS = iR.fields.find((e) => e.field_key === sA[ti]),
        sC = null == i3 ? void 0 : i2(i3),
        sI = (0, eW.W)(sC?.status),
        sk = "email" === i3,
        sE = eQ.W[is && "verifying" === ir ? "website" : ti]
      ;("website" === ti && n && "verifying" !== ir && null != D && (sE = eQ.W.smartWebsite),
        "cloudflare-verified" === ir && (sE = ed.e.websiteVerified))
      let sP = (0, ep.PQ)(e1.values.phone),
        sN = i7 && "delivery_pending" === sI,
        sD = eY?.target === i5("phone") ? eY.channel : D?.pendingPhoneDelivery(e1.values.phone ?? ""),
        sM =
          "ecommerce" !== e1.businessType || ("delivery" !== ti && "returns" !== ti) || e1.values[t2[ti][0]]?.trim()
            ? null
            : ti,
        sT =
          n &&
          (("website" === ti && !iB && !e6) ||
            ("phone" === ti &&
              "ecommerce" === e1.businessType &&
              !e1.values.phone?.trim() &&
              !e1.values.email?.trim())),
        sF = iF && "images" !== ti ? eQ.W.submit : eQ.W.continue
      if (((sT || "delivery" === sM) && (sF = eQ.W.skip), tq))
        return (0, s.jsxs)(s.Fragment, {
          children: [
            (0, s.jsx)(em.IN, {
              flow: "create",
              screen: "protected_website",
              journeyId: e,
              businessType: e1.businessType,
            }),
            (0, s.jsx)(eS.ProtectedProfileClaimSupport, {
              businessName: e1.name,
              businessProfileId: iQ ?? e1.profileId,
              websiteUrl: e1.values.website,
              email: q ?? null,
              onClose: f,
            }),
          ],
        })
      let sR = e1.profileId
      ;(null != eq && (sR = eq.workspace_selection_made ? eq.business_profile_id : void 0),
        iA?.workspace_selection_made && (sR = iA.session_id))
      let sW = (function () {
          if (null == tN || null == t) return null
          let i = (e) => {
              ;("address" === ti &&
                tW &&
                null != iE &&
                tR({ key: iE, match: e ? { sessionId: tN.sessionId, profileId: e } : tN }),
                tP(void 0))
            },
            n = () => D?.clear(tN.sessionId),
            r = {
              initialWorkspaceId: e1.workspaceId,
              sourceCreationId: sR,
              acquisitionJourneyId: e,
              accountId: t,
              shopifyLocalCreationSessionId: iC,
              onCloseAfterApproval: f,
              onWaitlistDone: sm,
              onClose: i,
            }
          if ("profileId" in tN)
            return (0, s.jsx)(
              eu.U,
              {
                claim: !0,
                profileId: tN.profileId,
                onClose: i,
                children: (0, s.jsx)(eS.CanonicalProfileClaim, {
                  ...r,
                  profileId: tN.profileId,
                  preparedProfile: tN.preparedProfile,
                  readProfile: "website" === ti && (0, eC.t)() ? t5 : void 0,
                  selectionQueryKey: iI,
                  showLoadingDialog: !1,
                  telemetryEntryPoint: "creation_duplicate",
                  onCreationClaimApproved: n,
                  replaceOnAgentCompletion: !0,
                }),
              },
              tN.claimAttempt,
            )
          let l = (0, ep.oR)(e1.values.address ?? null, ep.Tq)
          return (0, s.jsx)(
            eX,
            {
              ...r,
              matches: tN.matches,
              matchedAddress: l ? (0, ep.dT)(l) : void 0,
              preparedProfile: tW && null == iP ? tN.matches[0]?.profile : void 0,
              selectionQueryKey: tW ? iI : void 0,
              onClaimApproved: n,
              onContinueCreation: (e, t) => {
                null != iP && null != t
                  ? tP({ sessionId: tN.sessionId, profileId: t, claimAttempt: crypto.randomUUID() })
                  : (tP(void 0), "unavailable" === e && null != iP)
                    ? tH("error")
                    : ("declined" === e && tN.decline(), sw("skip"))
              },
            },
            tN.claimAttempt,
          )
        })(),
        {
          screenKey: sL,
          funnelScreen: sB,
          title: sz,
        } = null == i3
          ? {
              screenKey: ti,
              funnelScreen: {
                type: "business_type",
                website: "website",
                images: "photos",
                category: "category",
                hours: "hours",
                address: "address",
                phone: "phone",
                delivery: "delivery_policy",
                returns: "returns_policy",
              }[ti],
              title: sE,
            }
          : eW.P[i3][sI],
        sO = {
          "website-dns": "website_dns",
          "website-proof": "website_options",
          "website-verified": "website_dns",
          "website-verification": "website_options",
        },
        sU = i0?.find((e) => e.field === i1),
        s$ = sU?.resend_available_at
      function sq() {
        ;(t$.current?.abort(),
          (t$.current = null),
          (0, o.flushSync)(() => {
            ;(tI(!1), il("idle"), tj(!1), tP(void 0))
          }))
      }
      let sK = e1.media?.gallery_upload_ids?.length ?? 0,
        sJ = tO || (null != D && !e1.name.trim()),
        sH = iO || (tO && !iV),
        sV = (0, eT.y1)() && null != t && null == e1.profileId && !tO && !j && null == S && !D?.hasPendingSubmission(),
        sG = "type" === ti ? (0, s.jsx)(ev.wK, { inDialog: !0 }) : null,
        sQ = sV && void 0 !== e1.workspaceId,
        sZ = null
      "type" === ti &&
        (sZ = n
          ? (0, s.jsx)(tm, {
              selected: tn,
              hasInferredMixedSelection: tl,
              disabled: sJ,
              pending: t_ || null != tA,
              onChange: (e) => i9({ ...e1, interactionTypes: e, confirmedEcommerceHours: void 0 }),
              onContinue: () => sr(ta),
              onBack: sQ ? () => td(!0) : void 0,
            })
          : (0, s.jsx)(en.t, {
              variant: "outlined",
              dividers: !1,
              children: ["local_business", "ecommerce"].map((e) =>
                (0, s.jsx)(
                  ec.d,
                  {
                    type: "button",
                    unstyled: !0,
                    focusRing: "native",
                    disabledAppearance: "unchanged",
                    loading: tA === e,
                    disabled: sJ,
                    className:
                      "relative flex w-full items-center gap-4 px-4 py-4 text-start after:pointer-events-none after:absolute after:start-14 after:end-4 after:bottom-0 after:h-px after:bg-border-subtle last:after:hidden hover:bg-secondary-ghost-hover disabled:cursor-default disabled:opacity-50 [&>span]:w-full",
                    onClick: () => {
                      sr(e)
                    },
                    children: (0, s.jsxs)("span", {
                      className: "flex w-full items-center gap-4",
                      children: [(0, s.jsx)(tp, { type: e }), (0, s.jsx)(v.uM3, {})],
                    }),
                  },
                  e,
                ),
              ),
            }))
      let sX = (e = !1) =>
          (0, s.jsx)(eb.L, {
            discardCreation: !0,
            busy: sH,
            dirty: !iV && !e,
            onDiscard: () => sh(!1),
            onNavigationDiscard: g,
            onLeaveWithoutConfirmation: e || null != et ? sg : void 0,
            errorMessage: it,
            allowNavigation: () => t1.current || !!P?.(),
            allowDocumentUnload: () => {
              let e = ie.current
              return ((ie.current = 0), Date.now() < e)
            },
            blockSearchChanges: !0,
          }),
        sY =
          null != tY
            ? (0, s.jsx)(O.C, {
                kind: tY,
                businessName: e1.name,
                busy: tO,
                confirming: "discard" === tY && tO,
                onClose: () => t0(null),
                onConfirm:
                  "save" === tY
                    ? function () {
                        if (!tO && null != h) {
                          if (!D?.saveForExit(iA)) return void tH("error")
                          ;((t1.current = !0), h())
                        }
                      }
                    : () => void sh(),
                onSecondaryAction: "save" === tY ? () => void sh() : void 0,
                errorMessage: it,
              })
            : null,
        s0 =
          null != tG
            ? (0, s.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, s.jsx)(c.A, { ...eQ.W[tG] }),
              })
            : null
      function s1(e) {
        return { ...iR, fields: iR.fields.filter(({ field_key: t }) => e.includes(t)) }
      }
      function s5(i, { stepKey: r, description: l, loadingWebsite: a = !1 } = {}) {
        var u
        let d,
          f,
          h = "website-dns" === r || "website-proof" === r,
          p = iG && h
        return (0, s.jsxs)(tg.t, {
          manager: iR,
          stepKey: r ?? sL,
          showHeading: !h,
          description: l,
          busy: sH,
          pendingVerification: sN,
          title:
            sk && "code" === sI
              ? (0, s.jsx)(ek.k, { step: sI, destination: e1.values.email ?? void 0 })
              : (0, s.jsx)(c.A, {
                  ...("type" === ti && n ? eQ.W.smartType : sz),
                  values: {
                    name: (0, s.jsx)("bdi", { children: e1.name }, "name"),
                    target: (0, s.jsx)(
                      "bdi",
                      { className: "wrap-anywhere", children: sk ? e1.values.email : sP },
                      "target",
                    ),
                    phone: (0, s.jsx)(
                      "bdi",
                      { className: sz === eQ.W.code ? "block whitespace-nowrap" : "whitespace-nowrap", children: sP },
                      "phone",
                    ),
                  },
                }),
          onCancel: () => sb(p),
          exitLabel: p
            ? B.formatMessage("website-dns" === r ? eQ.W.leaveDnsVerification : eQ.W.leaveWebsiteVerification)
            : void 0,
          showPreview: "type" !== ti,
          hideEmptyPolicyRows: tr,
          footer: sG,
          children: [
            (0, s.jsx)(em.IN, {
              flow: "create",
              screen: a || null != sW ? null : ((r && sO[r]) ?? sB),
              journeyId: e,
              businessType: "type" === ti ? void 0 : e1.businessType,
              method: "website-dns" === r ? "dns" : i3,
            }),
            sX(p),
            "type" === ti && null != D && null == E && (iS || !D.isNameFirst())
              ? (0, s.jsx)(eo.c, {
                  draftOnly: !0,
                  manager: { ...iR, fields: iR.fields.filter((e) => "name" === e.field_key) },
                  drafts: {},
                  onDraftChange: sd,
                })
              : null,
            "type" === ti && D?.isNameFirst() && !iS && null != tJ
              ? (0, s.jsx)(b.$, {
                  color: "secondary",
                  disabled: tO,
                  onClick: () => {
                    sh()
                  },
                  children: (0, s.jsx)(c.A, { ...eQ.W.changeName }),
                })
              : null,
            sZ,
            null != sZ &&
              sQ &&
              !n &&
              (0, s.jsx)(b.$, {
                color: "outlineGhost",
                size: "formAction",
                className: "self-start",
                onClick: () => td(!0),
                children: (0, s.jsx)(c.A, { ...eQ.W.back }),
              }),
            "type" === ti && s0,
            i,
            "type" !== ti && null != i3
              ? (function (e) {
                  let { phone_delivery_channels: t, whatsapp_available: i } = i6.data ?? {}
                  return (0, s.jsx)(
                    eL.a,
                    {
                      field: e,
                      showInstructions: !1,
                      phoneChannels: t,
                      whatsappAvailable: i,
                      loadingPhoneChannels: i6.isLoading,
                      target: e1.values[e] ?? "",
                      resendAvailableAt: s$ ?? ("phone" === e && eJ?.profileId === iQ ? eJ?.resendAvailableAt : void 0),
                      verification: sC,
                      busy: tO,
                      initialSendError: "email" === e && tQ?.target === e1.values.email ? tQ?.error : void 0,
                      onSend: (t) => st(e, t),
                      onBack: sf,
                      retryChannel: sD,
                      onVerify: (t) =>
                        (function (e, t) {
                          let i = i2(e)?.challenge_id
                          if (null == i) return Promise.resolve(!1)
                          if (null != D)
                            return (
                              tj(!0),
                              su(e, () =>
                                D.verify(e, i, t)
                                  .then((t) => sa(t, e))
                                  .catch(async (t) => {
                                    if ((i8(t), "expired" !== (0, e3.y5)(t) && (await sa(await D.read(), e)))) return !0
                                    throw t
                                  }),
                              ).finally(() => tj(!1))
                            )
                          let s = e1.profileId
                          return null == e$ || null == s
                            ? Promise.resolve(!1)
                            : (tj(!0),
                              su(e, () =>
                                e$
                                  .verify(s, e, i, t)
                                  .then((t) => sa(t, e))
                                  .catch(async (t) => {
                                    if (await sa(await e$.read(s), e)) return !0
                                    throw t
                                  }),
                              ).finally(() => tj(!1)))
                        })(e, t),
                      onCheck: () =>
                        null != D
                          ? (tj(!0),
                            D.read()
                              .then(se)
                              .catch((e) => {
                                throw (i8(e), e)
                              })
                              .finally(() => tj(!1)))
                          : null == e$ || null == e1.profileId
                            ? Promise.resolve()
                            : (tj(!0),
                              e$
                                .read(e1.profileId)
                                .then(se)
                                .finally(() => tj(!1))),
                    },
                    `${e}:${e1.values[e]}:${sU?.challenge_id ?? "new"}:${s$ ?? ""}`,
                  )
                })(i3)
              : null,
            "type" !== ti && null == i && null == i3
              ? ((d = tL || a),
                (0, s.jsxs)("form", {
                  id: th,
                  noValidate: !0,
                  className: "flex flex-1 flex-col gap-6 sm:flex-none",
                  onSubmit: (e) => {
                    ;(e.preventDefault(), a || sw())
                  },
                  children: [
                    (0, s.jsx)("fieldset", {
                      disabled: tO && !("website" === ti && d),
                      className: "m-0 flex min-w-0 flex-col gap-6 border-0 p-0",
                      children:
                        ((u = d),
                        "website" === ti || "phone" === ti
                          ? (0, s.jsx)(ef.Z, {
                              draftOnly: !0,
                              manager: s1(t2[ti]),
                              drafts: {},
                              onDraftChange: sd,
                              websiteReadOnly: u,
                              websiteRequired: iB,
                              websiteError:
                                "website" === ti && e6 && !i$ ? (0, s.jsx)(c.A, { ...eh.f.invalidWebsite }) : void 0,
                            })
                          : "category" === ti
                            ? (0, s.jsx)(eo.c, {
                                draftOnly: !0,
                                manager: s1(t2[ti]),
                                drafts: {},
                                onDraftChange: sd,
                                creationSuggestions: { accountId: t, scope: th, draft: e1 },
                              })
                            : "images" === ti
                              ? null == t || null == D || null == iA
                                ? null
                                : (0, s.jsx)(
                                    e7,
                                    { accountId: t, session: D, accepted: iA, onAccepted: i4, onUploadingChange: iU },
                                    `${t}:${iA.session_id}`,
                                  )
                              : null == sS
                                ? null
                                : "hours" === ti
                                  ? (0, s.jsx)(eg.O, {
                                      draftOnly: !0,
                                      profileId: "",
                                      field: sS,
                                      timezone: iR.timezone,
                                      draft: void 0,
                                      onDraftChange: (e) => sd("hours", e),
                                    })
                                  : "address" === ti
                                    ? (0, s.jsx)(ey.g, {
                                        draftOnly: !0,
                                        profileId: "",
                                        field: sS,
                                        draft: void 0,
                                        onDraftChange: (e) => sd("address", e),
                                      })
                                    : "delivery" === ti || "returns" === ti
                                      ? (0, s.jsx)(e_.B, {
                                          draftOnly: !0,
                                          profileId: "",
                                          field: sS,
                                          currency: iR.policy_currency,
                                          draft: void 0,
                                          onDraftChange: (e) => sd(sS.field_key, e),
                                        })
                                      : null),
                    }),
                    s0,
                    ((f = tO || a),
                    (0, s.jsxs)("div", {
                      className: (0, ee.A)("flex flex-wrap items-start gap-2", {
                        "sticky bottom-0 mt-auto bg-surface-card pt-6 sm:static sm:mt-0 sm:pt-0": "category" !== ti,
                        "max-sm:gap-3 max-sm:[&_button]:min-h-[54px]": "images" === ti,
                      }),
                      children: [
                        "images" === ti &&
                          sK < 3 &&
                          (0, s.jsx)(b.$, {
                            type: "button",
                            color: "outlineGhost",
                            size: "formAction",
                            disabled: f || iO,
                            onClick: (e) =>
                              void (async function (e) {
                                if (null != D && iA?.accepted_revision != null && !iO && !tO) {
                                  if (sK > 0 && sK < 3) {
                                    tj(!0)
                                    try {
                                      let e = await D.selectMedia(
                                        { gallery_upload_ids: [] },
                                        iA.accepted_revision,
                                        new AbortController().signal,
                                      )
                                      ;(0, o.flushSync)(() => {
                                        ;(i4(e), tj(!1))
                                      })
                                    } catch (e) {
                                      ;(tj(!1), i8(e))
                                      return
                                    }
                                  }
                                  e?.requestSubmit()
                                }
                              })(e.currentTarget.form),
                            children: (0, s.jsx)(c.A, { ...eQ.W.skip }),
                          }),
                        (0, s.jsx)(b.$, {
                          type: "button",
                          color: "outlineGhost",
                          size: "formAction",
                          disabled: iO || I || (t_ && !tC && !a),
                          onClick: (e) => {
                            d
                              ? (sq(),
                                e.currentTarget.form
                                  ?.querySelector(
                                    "address" === ti ? 'input[name="business-address-search"]' : `#business-${ti}`,
                                  )
                                  ?.focus())
                              : sf()
                          },
                          children: (0, s.jsx)(c.A, { ...eQ.W.back }),
                        }),
                        (0, s.jsx)(eE.C, {
                          form: th,
                          type: null == sM ? "submit" : "button",
                          size: "formAction",
                          onClick: (e) => {
                            if (null != sM) {
                              e.preventDefault()
                              let t = e.currentTarget.form,
                                i = t2[sM][0]
                              ;((0, o.flushSync)(() => {
                                sc(i, JSON.stringify({ version: 1, [sM]: "none" }), tr ? i : void 0)
                              }),
                                t?.requestSubmit())
                            } else
                              sT &&
                                (e.preventDefault(),
                                (async function (e) {
                                  let t = eq
                                  if (null == D && null != e1.profileId && !t) {
                                    if (null == e$) return
                                    tj(!0)
                                    try {
                                      t = (await e$.read(e1.profileId)).creation
                                    } catch (e) {
                                      ;(i8(e), tj(!1))
                                      return
                                    }
                                    if (null == t) {
                                      ;(tH("error"), tj(!1))
                                      return
                                    }
                                  }
                                  let i = iA?.details ?? t?.details,
                                    s = i?.business_type === e1.businessType ? i.values : void 0
                                  function n(e) {
                                    let i = s?.[e]
                                    return null == i ? null : null != D || (0, U.mL)(t, e, i) ? i : null
                                  }
                                  ;((0, o.flushSync)(() => {
                                    ;(tj(!1),
                                      i9({
                                        ...e1,
                                        values: {
                                          ...e1.values,
                                          ...("website" === ti
                                            ? { website: s?.website ?? null }
                                            : { phone: n("phone"), email: n("email") }),
                                        },
                                      }))
                                  }),
                                    e?.requestSubmit())
                                })(e.currentTarget.form))
                          },
                          disabled: f || (!sT && null == sM && !i$) || ("images" === ti && 0 === sK),
                          disabledAppearance: d ? "unchanged" : "dimmed",
                          pending: f,
                          sizingLabels: tz ? B.formatMessage(sF) : void 0,
                          "aria-busy": f,
                          "aria-label": B.formatMessage(sF),
                          children: (0, s.jsx)(c.A, { ...sF }),
                        }),
                      ],
                    })),
                  ],
                }))
              : null,
            sY,
          ],
        })
      }
      async function s2(e, t = !0) {
        if (D?.hasPendingSubmission()) throw Error("Creation submission is pending")
        let i = { ...e1, workspaceId: e }
        if (t && null != D) {
          await E?.()
          try {
            i4(await D.setWorkspace(e, e1.name))
          } catch (t) {
            throw (null != e && (0, eT.Wn)(t) && (i9(i), tH("workspaceUnavailable")), t)
          }
        }
        ;(e5(i), D?.savePending(i, ti), x?.(e), td(!1), tH(null))
      }
      let s3 =
        (function () {
          let e = (0, U.DX)(e2)
          if ("website" !== ti && !is) return null
          let t =
            "cloudflare-verified" === ir && null != D && iA?.website_verification?.status === "verified" && sv(iA, e)
              ? s5(
                  (0, s.jsxs)("div", {
                    className: "flex flex-col items-start gap-2",
                    children: [
                      tG &&
                        (0, s.jsx)("p", {
                          role: "alert",
                          className: "text-sm text-danger",
                          children: (0, s.jsx)(c.A, { ...eQ.W[tG] }),
                        }),
                      (0, s.jsx)(ec.d, {
                        type: "button",
                        size: "formAction",
                        disabled: tO,
                        onClick: () => {
                          ;(tj(!0),
                            tH(null),
                            D.read()
                              .then((t) => {
                                let i = i4(t),
                                  s = i.website_verification
                                return s?.status === "verified" &&
                                  s.challenge_id === iA.website_verification?.challenge_id &&
                                  sv(i, e)
                                  ? sy(void 0, i)
                                  : void il("verifying")
                              })
                              .catch(i8)
                              .finally(() => tj(!1)))
                        },
                        children: (0, s.jsx)(c.A, { ...eQ.W.continue }),
                      }),
                    ],
                  }),
                  {
                    stepKey: "website-verified",
                    description: (0, s.jsx)("p", {
                      role: "status",
                      className: "text-sm text-secondary",
                      children: (0, s.jsx)(c.A, { ...eQ.W.websiteVerifiedDescription }),
                    }),
                  },
                )
              : null
          if (null != t) return t
          let i = tC || "verifying" === ir ? (0, eP.i)(e) : null,
            n =
              "website" === ti &&
              tC &&
              "idle" === ir &&
              null == R &&
              null != iA &&
              null != i &&
              !sv(iA, e) &&
              !t3(iA, e)
          return null != D && ("verifying" === ir || n)
            ? (0, s.jsx)(
                tZ,
                {
                  queryKey: sx(iA, e),
                  preparing: n,
                  acceptedSession: iA,
                  shopifyAppFunnel: e1.shopifyAppFunnel,
                  renderStep: s5,
                  renderWebsiteProof: i
                    ? ({ onBack: t, ...r }) =>
                        (0, s.jsx)(tU, {
                          ...i,
                          preparing: n,
                          businessName: e1.name,
                          website: e,
                          session: iA,
                          ...r,
                          cloudflareEnabled: (0, eP.w)() && !iA?.website_verification?.test_override,
                          outerBack: (0, s.jsx)(b.$, {
                            type: "button",
                            color: "outlineGhost",
                            size: "formAction",
                            onClick: n ? sq : t,
                            children: (0, s.jsx)(c.A, { ...eQ.W.back }),
                          }),
                          request: (e) => (
                            tj(!0),
                            D.websiteProof(e)
                              .then((e) => (null != e.session && i4(e), e))
                              .catch((e) => {
                                throw (i8(e), e)
                              })
                              .finally(() => tj(!1))
                          ),
                          onComplete: (t) => (
                            tj(!0),
                            D.read()
                              .then((i) => {
                                let s =
                                    "tag" === t.kind
                                      ? i.session?.meta_tag_verification
                                      : i.session?.html_file_verification,
                                  n = (0, e3.z8)(i)
                                if (s?.challenge_id !== t.challengeId || "verified" !== s.status || !sv(n, e))
                                  throw Error("The website verification changed")
                                return (i4(i), sy(void 0, n))
                              })
                              .catch((e) => {
                                throw (i8(e), e)
                              })
                              .finally(() => tj(!1))
                          ),
                        })
                    : void 0,
                  website: e,
                  verification: iA?.website_verification,
                  busy: tO,
                  onDiscover: (t) =>
                    D.discoverWebsite(e, t).catch((e) => {
                      throw (((0, tw.er)(e) || "expired" === (0, e3.y5)(e)) && i8(e), e)
                    }),
                  onStartShopify: async (t, i) => {
                    if (null == iA) throw Error("Creation session is unavailable")
                    return (
                      tj(!0),
                      so("website_options", "shopify", "verification_started"),
                      (async () => {
                        D.preserveWebsiteHandoff(e1)
                        let s = await D.startShopify(t, i),
                          n = (0, G.i_)(s, iA.session_id, e)
                        ;(i4(s), D.preserveWebsiteHandoff(e1), i.throwIfAborted(), D.throwIfAborted())
                        let r = new URL(n).searchParams.get("flow_id")
                        ;(null != r &&
                          so("website_options", "shopify", "verification_redirect_requested", (0, tx.N0)(r)),
                          (ie.current = Date.now() + 3e4))
                        try {
                          N(n)
                        } catch (e) {
                          throw ((ie.current = 0), e)
                        }
                      })()
                        .catch(async (e) => {
                          if (!i.aborted) {
                            so("website_options", "shopify", "verification_failed")
                            try {
                              i4(await D.read(i))
                            } catch {}
                            i8(e)
                          }
                          throw e
                        })
                        .finally(() => tj(!1))
                    )
                  },
                  onCancelShopify: (e, t) => (
                    tj(!0),
                    D.cancelShopify(e, t)
                      .then((e) => {
                        i4(e)
                      })
                      .catch((e) => {
                        throw (i8(e), e)
                      })
                      .finally(() => tj(!1))
                  ),
                  onStart: async () => (
                    tj(!0),
                    (async function () {
                      if (null == D) throw Error("Website verification is unavailable")
                      let e = (0, U.DX)(e2),
                        t = iA?.website_verification,
                        i = await D.startWebsite(e, t?.checks_exhausted ? t.challenge_id : void 0),
                        s = (0, e3.z8)(i),
                        n = sv(s, e)
                      if (!n && !(0, e3.uN)(s?.website_verification, e))
                        throw Error("Website verification is unavailable")
                      ;(se(i), n && (await sy(void 0, s)))
                      let r = s?.website_verification
                      return n || r?.status !== "pending" || r.test_override || r.checks_exhausted
                        ? void 0
                        : r.challenge_id
                    })()
                      .catch((e) => {
                        throw (i8(e), e)
                      })
                      .finally(() => tj(!1))
                  ),
                  onCheck: (e, t) => {
                    ;(tj(!0),
                      so("website_dns", "dns", "verification_started"),
                      (0, tx.Q1)(W, tf, { stage: "verification_attempted", method: "dns" }))
                    let i = (t) => {
                      let i = (0, e3.z8)(t)?.website_verification
                      if (i?.challenge_id !== e) throw Error("DNS challenge changed")
                      let s = i4(t)
                      return {
                        verified:
                          "verified" === i.status && (0, e3.wZ)(s, "website", i.website) && sv(s, e2) ? s : void 0,
                        checksExhausted: !0 === i.checks_exhausted,
                      }
                    }
                    return D.checkWebsite(e)
                      .then(i)
                      .catch(async (e) => {
                        try {
                          let e = i(await D.read())
                          if (null != e.verified || e.checksExhausted) return e
                        } catch {}
                        throw e
                      })
                      .then(
                        ({ verified: e, checksExhausted: i }) => {
                          if (
                            ((0, tx.Q1)(W, tf, {
                              stage: "verification_result",
                              method: "dns",
                              outcome: null == e ? "failed" : "passed",
                            }),
                            so(
                              "website_dns",
                              "dns",
                              null != e
                                ? "verification_passed"
                                : i
                                  ? "verification_failed"
                                  : "verification_unconfirmed",
                            ),
                            null != e)
                          )
                            return "cloudflare" === t ? void il("cloudflare-verified") : sy(void 0, e)
                        },
                        (e) => {
                          throw (
                            (e instanceof DOMException && "AbortError" === e.name) ||
                              (so("website_dns", "dns", "verification_failed"),
                              (0, tx.Q1)(W, tf, {
                                stage: "verification_result",
                                method: "dns",
                                outcome: "request_failed",
                              })),
                            e
                          )
                        },
                      )
                      .catch((e) => {
                        throw (i8(e), e)
                      })
                      .finally(() => tj(!1))
                  },
                  onBack: sf,
                },
                `${iA?.session_id}:${e}`,
              )
            : null
        })() ??
        (null == e1.workspaceId ||
        ("workspaceUnavailable" !== tJ && ((0, eT.y1)() || null != sR)) ||
        I ||
        D?.hasPendingStart() ||
        D?.hasPendingSubmission()
          ? sV && "type" === ti && (void 0 === e1.workspaceId || tc)
            ? (0, s.jsxs)(s.Fragment, {
                children: [
                  sX(),
                  (0, s.jsx)(eM.n, {
                    acquisition: "create",
                    accountId: t,
                    businessName: e1.name,
                    onBack: () => sb(!1),
                    onPrevious: tc ? () => td(!1) : void 0,
                    onSelect: s2,
                  }),
                  sY,
                ],
              })
            : null
          : (0, s.jsx)(O.C, {
              kind: "workspaceUnavailable",
              workspaceSurface: "create",
              busy: tO,
              errorMessage: to && (0, s.jsx)("p", { role: "alert", children: (0, s.jsx)(c.A, { ...eQ.W.error }) }),
              onClose: () => {
                if (t && z) {
                  let e = D ?? (0, e3.vC)(t, z)
                  ;(e.pending(), e.savePending(e1, ti))
                }
                ;((t1.current = !0), (m ?? h ?? f)())
              },
              onConfirm: () => {
                ;(tu(!1),
                  tj(!0),
                  s2(null, iA?.workspace_id != null)
                    .catch(() => tu(!0))
                    .finally(() => tj(!1)))
              },
            }))
      return null != s3
        ? s3
        : (0, s.jsxs)(s.Fragment, {
            children: [
              null == et && (null == sW || ik?.isPending) ? s5(void 0, { loadingWebsite: "preparing" === ir }) : null,
              sW,
              null != et &&
                (0, s.jsxs)(s.Fragment, {
                  children: [
                    sX(),
                    (0, s.jsx)(eN.$, {
                      ...J,
                      interestType: "creation_local",
                      smartCreation: n,
                      funnelJourneyId: e,
                      businessName: e1.name,
                      pageManager: (0, U.Gk)(e1),
                      email: q,
                      initialStatus: et,
                      onBack: () => er(void 0),
                      onDone: sm,
                      onContinue: () => {
                        ;(eU.setQueryData(iq.queryKey, "continue"), er(void 0), sr("local_business"))
                      },
                    }),
                  ],
                }),
            ],
          })
    }
    function t4(e, t, i) {
      return "type" === e
        ? (0, e3.wZ)(i, "name", t.name) && i?.details.business_type === t.businessType
        : t2[e].every((e) => (0, e3.wZ)(i, e, t.values[e] ?? null))
    }
    function t8(e) {
      return e instanceof Error && "AbortError" !== e.name && (0, er.$)(e)
    }
    function t9(e, t) {
      return (0, e3.uN)(e?.website_verification, t) || null != (0, e3.LO)(e, t)
    }
    var ie = i("wlzZ"),
      it = i("dfl0"),
      ii = i("FTY8"),
      is = i("f0dk"),
      ir = i("LhV4"),
      il = i("u9lE"),
      ia = i("lc7p"),
      io = i("mRB3"),
      iu = i("EnWC")
    function ic(e) {
      let t,
        i,
        r,
        l = (0, n.c)(17),
        {
          draft: a,
          workspaceOffer: o,
          status: u,
          onComplete: d,
          onCancelSubmission: f,
          onCheckStatus: h,
          onExit: p,
          busy: m,
        } = e
      return (
        l[0] !== m || l[1] !== a || l[2] !== f || l[3] !== u || l[4] !== o
          ? ((t =
              "under_review" === u
                ? (0, s.jsxs)(td.k, {
                    order: 1,
                    children: [
                      (0, s.jsx)(il.hp, {
                        receivedTitle: (0, s.jsx)(c.A, {
                          id: "businessProfiles.creation.pending.received.title",
                          defaultMessage: "Submission received",
                        }),
                        receivedDescription:
                          null == f
                            ? (0, s.jsx)(c.A, {
                                id: "businessProfiles.creation.pending.received.description",
                                defaultMessage: "We received your submission for {name}.",
                                values: { name: a.name },
                              })
                            : (0, s.jsx)(il.Vj, { kind: "submission", name: a.name, onWithdraw: f, disabled: m }),
                        reviewTitle: (0, s.jsx)(c.A, { ...eQ.W.reviewInProgressTitle }),
                        reviewDescription: (0, s.jsx)(c.A, { ...eQ.W.reviewInProgressDescription }),
                        decisionTitle: (0, s.jsx)(c.A, {
                          id: "businessProfiles.creation.pending.decision.title",
                          defaultMessage: "Decision reached",
                        }),
                        decisionDescription: (0, s.jsx)(c.A, {
                          id: "businessProfiles.creation.pending.decision.privateDescription",
                          defaultMessage:
                            "We\u2019ll update your verification status here. Your profile stays private.",
                        }),
                      }),
                      o,
                    ],
                  })
                : null),
            (l[0] = m),
            (l[1] = a),
            (l[2] = f),
            (l[3] = u),
            (l[4] = o),
            (l[5] = t))
          : (t = l[5]),
        l[6] !== m || l[7] !== a || l[8] !== h || l[9] !== d || l[10] !== p || l[11] !== u || l[12] !== o
          ? ((i =
              "approved" === u && null != d
                ? (0, s.jsxs)(il.Um, {
                    manageLabel: (0, s.jsx)(c.A, { ...eQ.W.manage }),
                    onManage: () => d(),
                    children: [
                      (0, s.jsx)(il.xK, {
                        onClick: () => d("ecommerce" === a.businessType ? "products" : "edit/hours"),
                        label: (0, s.jsx)(c.A, {
                          id: "businessProfiles.creation.approved.next.label",
                          defaultMessage: "{online, select, yes {Add products} other {Confirm business hours}}",
                          values: { online: "ecommerce" === a.businessType ? "yes" : "no" },
                        }),
                        description: (0, s.jsx)(c.A, {
                          id: "businessProfiles.creation.approved.next.description",
                          defaultMessage:
                            "{online, select, yes {Show customers what you sell} other {Show customers what to expect}}",
                          values: { online: "ecommerce" === a.businessType ? "yes" : "no" },
                        }),
                      }),
                      (0, s.jsx)(il.xK, {
                        onClick: () => d("edit/about"),
                        label: (0, s.jsx)(c.A, {
                          id: "businessProfiles.creation.approved.about.label",
                          defaultMessage: "Edit your business description",
                        }),
                        description: (0, s.jsx)(c.A, {
                          id: "businessProfiles.creation.approved.about.description",
                          defaultMessage: "Tell customers what makes {name} unique",
                          values: { name: a.name },
                        }),
                      }),
                      o,
                    ],
                  })
                : (0, s.jsxs)(td.k, {
                    className: "flex flex-wrap gap-2",
                    order: 3,
                    children: [
                      "approved" === u
                        ? (0, s.jsx)(b.$, {
                            type: "button",
                            size: "formAction",
                            radius: "full",
                            onClick: p,
                            children: (0, s.jsx)(c.A, { ...eQ.W.backToChat }),
                          })
                        : null,
                      "under_review" === u &&
                        (0, s.jsx)(b.$, {
                          type: "button",
                          size: "formAction",
                          radius: "full",
                          disabled: m,
                          onClick: p,
                          children: (0, s.jsx)(c.A, {
                            id: "businessProfiles.creation.receipt.done",
                            defaultMessage: "Done",
                          }),
                        }),
                      "under_review" === u && null != h
                        ? (0, s.jsx)(b.$, {
                            type: "button",
                            color: "secondary",
                            size: "formAction",
                            radius: "full",
                            disabled: m,
                            onClick: h,
                            children: (0, s.jsx)(c.A, { ...eQ.W.checkStatus }),
                          })
                        : null,
                    ],
                  })),
            (l[6] = m),
            (l[7] = a),
            (l[8] = h),
            (l[9] = d),
            (l[10] = p),
            (l[11] = u),
            (l[12] = o),
            (l[13] = i))
          : (i = l[13]),
        l[14] !== t || l[15] !== i
          ? ((r = (0, s.jsxs)(s.Fragment, { children: [t, i] })), (l[14] = t), (l[15] = i), (l[16] = r))
          : (r = l[16]),
        r
      )
    }
    var id = i("VFbM"),
      ih = i("K5Tp")
    function ip(e) {
      let t,
        i,
        o,
        u,
        f,
        h,
        p,
        g,
        b,
        v,
        y,
        x,
        _,
        j,
        S,
        C,
        I,
        k,
        E,
        P,
        N,
        D,
        M,
        T,
        F,
        R,
        W,
        L,
        B,
        z,
        $,
        q,
        K,
        J,
        H = (0, n.c)(131),
        {
          smartCreation: V,
          acquisitionJourneyId: G,
          accountId: Y,
          contactVerificationEnabled: ee,
          userId: et,
          profileId: es,
          draft: en,
          confirmedWorkspaceId: er,
          skippedPolicyFields: el,
          onKeepWorkspaceDraft: ea,
          onPersist: eo,
          onCancel: eu,
          onEdit: ed,
          onComplete: ef,
          completedCreation: eh,
          shopifyRouting: ep,
          onPublishedCreation: eg,
        } = e,
        ev = void 0 !== V && V,
        ey = (0, l.gh)(A.u),
        [ex, ew] = (0, a.useState)(!1)
      H[0] !== ex || H[1] !== en
        ? ((t = null != en && ex ? { ...en, workspaceId: null } : en), (H[0] = ex), (H[1] = en), (H[2] = t))
        : (t = H[2])
      let e_ = t,
        eC = (0, Q.jE)(),
        [ek, eE] = (0, a.useState)(eh),
        [eP, eN] = (0, a.useState)(null),
        eD = (0, d.Zp)(),
        [eM, eF] = (0, d.ok)()
      H[3] !== Y ? ((i = () => (0, ty.YH)(Y)), (H[3] = Y), (H[4] = i)) : (i = H[4])
      let [eR] = (0, a.useState)(i)
      ;(H[5] !== eR
        ? ((o = () => eR.attach()), (u = [eR]), (H[5] = eR), (H[6] = o), (H[7] = u))
        : ((o = H[6]), (u = H[7])),
        (0, a.useEffect)(o, u))
      let [eB, ez] = (0, a.useState)(),
        eO = e_?.profileId,
        eU = eB?.creation?.business_profile_id,
        e$ = (0, a.useRef)(es ?? eO),
        eq = (0, a.useRef)(!1),
        eK = es ?? eU ?? eO,
        [eJ, eH] = (0, a.useState)(!1),
        [eV, eG] = (0, a.useState)(!1),
        [eZ] = (0, a.useState)(null == e_ ? es : null),
        [eX, eY] = (0, a.useState)(),
        [e0, e1] = (0, a.useState)(!1),
        [e5, e2] = (0, a.useState)(!1),
        [e7, e6] = (0, a.useState)(!1),
        [e4, e8] = (0, a.useState)(null),
        [e9, te] = (0, a.useState)(null),
        tt = null != ep && null != eg,
        ti = (0, a.useRef)(null),
        [ts, tn] = (0, a.useState)(!1),
        [tr, tl] = (0, a.useState)(!1),
        ta = eP ?? e_,
        to = ta?.workspaceId != null && ("workspaceUnavailable" === e4 || (null == eK && !e7 && !(0, eT.y1)())),
        tu = null != e_ && null == (0, U.Rw)(e_, void 0, ee)
      H[8] !== eJ || H[9] !== e9 || H[10] !== tt || H[11] !== eX
        ? ((f = (e) => {
            if (eJ || null != e9) return !1
            let t = e.state.data?.creation
            return (
              (!eX || null == (0, ty.Z0)(t)) &&
              !!(
                tt &&
                null != t &&
                !0 !== t.published &&
                t.canonical_target?.disposition !== "existing_profile" &&
                "error" !== e.state.status &&
                !0 !== t.is_draft &&
                ["pending", "under_review", "approved"].includes(t.status)
              ) &&
              5e3
            )
          }),
          (H[8] = eJ),
          (H[9] = e9),
          (H[10] = tt),
          (H[11] = eX),
          (H[12] = f))
        : (f = H[12])
      let {
          data: tc,
          isError: td,
          isFetchedAfterMount: tf,
          refetch: th,
        } = (0, Z.I)({
          queryKey: ["business-profiles", Y, "creation", et, eK ?? eR.submissionKey],
          queryFn:
            (to && null == eP) || (null == eK && !tu)
              ? X.hT
              : async (e) => {
                  var t, i, s, n, r
                  let l,
                    { signal: a, queryKey: o } = e
                  if (null != e_ && null == eB) {
                    return null == eK
                      ? t4(e_)
                      : ((t = e_),
                        null != (i = await eR.read(eK, a)).creation &&
                        (!0 !== i.creation.is_draft || "pending" !== i.creation.status)
                          ? (t3(i, !0), i)
                          : null != (0, U.Rw)(t, i.creation, ee)
                            ? i
                            : t4((0, U.fo)(t, i.creation)))
                  }
                  if (null == eK) throw Error("A business profile is required")
                  let u = eC.getQueryData(o)?.creation,
                    c =
                      (tt && u?.business_profile_id === eK) || (eZ === eK && null == eX)
                        ? await eR.readSavedStatus(eK, a)
                        : await eR.read(eK, a)
                  if (
                    ((c =
                      ((s = c),
                      (n = u),
                      (r = eK),
                      (l = s.creation),
                      (l?.business_profile_id === r &&
                      null == l.media_previews &&
                      l.details.media?.gallery_upload_ids?.length
                        ? n?.business_profile_id === r &&
                          ei()(l.details.media.gallery_upload_ids, n.details.media?.gallery_upload_ids) &&
                          null != n.media_previews
                          ? { ...s, creation: { ...l, media_previews: n.media_previews } }
                          : null
                        : s) ?? (await eR.read(eK, a)))),
                    null != eZ && c.creation?.business_profile_id !== eK)
                  )
                    throw Error("Business profile verification response did not match")
                  return c
                },
          initialData: eU === eK ? eB : void 0,
          enabled: null == ek || tt,
          ...(null == eZ ? {} : { refetchOnMount: !0, retryOnMount: !0 }),
          retry: !1,
          staleTime: 0,
          refetchOnWindowFocus: !1,
          refetchOnReconnect: !1,
          refetchInterval: f,
        }),
        tp = tc?.creation ?? eB?.creation,
        tm = tp?.business_profile_id,
        tx = tp?.is_draft === !0
      H[13] !== tp ? ((h = iy(tp, "pending")), (H[13] = tp), (H[14] = h)) : (h = H[14])
      let t_ = h
      H[15] !== tp ? ((p = iy(tp, "under_review")), (H[15] = tp), (H[16] = p)) : (p = H[16])
      let tj = p
      H[17] !== tp ? ((g = iy(tp, "cancelled")), (H[17] = tp), (H[18] = g)) : (g = H[18])
      let tA = g
      H[19] !== tp ? ((b = iy(tp, "approved")), (H[19] = tp), (H[20] = b)) : (b = H[20])
      let tS = b
      H[21] !== tp ? ((v = iy(tp, "rejected")), (H[21] = tp), (H[22] = v)) : (v = H[22])
      let tC = v,
        tI = tC || tA
      H[23] !== Y ||
      H[24] !== G ||
      H[25] !== tp?.details.business_type ||
      H[26] !== e_?.businessType ||
      H[27] !== ey ||
      H[28] !== et
        ? ((y = () => {
            ;(0, em.mn)(
              ey,
              { userId: et, accountId: Y },
              {
                flow: "create",
                screen: "rejected",
                action: "verification_failed",
                journeyId: G,
                businessType: tp?.details.business_type ?? e_?.businessType,
              },
            )
          }),
          (H[23] = Y),
          (H[24] = G),
          (H[25] = tp?.details.business_type),
          (H[26] = e_?.businessType),
          (H[27] = ey),
          (H[28] = et),
          (H[29] = y))
        : (y = H[29])
      let tk = (0, ih.D)(Y, y)
      ;(H[30] !== tc?.creation?.business_profile_id ||
      H[31] !== eK ||
      H[32] !== td ||
      H[33] !== tf ||
      !1 !== H[34] ||
      H[35] !== tk
        ? ((x = () => {}),
          (H[30] = tc?.creation?.business_profile_id),
          (H[31] = eK),
          (H[32] = td),
          (H[33] = tf),
          (H[34] = !1),
          (H[35] = tk),
          (H[36] = x))
        : (x = H[36]),
        H[37] !== tc || H[38] !== eK || H[39] !== td || H[40] !== tf || !1 !== H[41] || H[42] !== tk
          ? ((_ = [!1, eK, tc, tf, td, tk]),
            (H[37] = tc),
            (H[38] = eK),
            (H[39] = td),
            (H[40] = tf),
            (H[41] = !1),
            (H[42] = tk),
            (H[43] = _))
          : (_ = H[43]),
        (0, a.useEffect)(x, _),
        H[44] !== eM ? ((j = eM.get("created")), (H[44] = eM), (H[45] = j)) : (j = H[45]))
      let tE = "1" === j
      H[46] !== tp || H[47] !== eK || H[48] !== td || H[49] !== tf || H[50] !== tE || H[51] !== ek
        ? ((S =
            ek ??
            (tE && tf && !td && null != tp && tp.business_profile_id === eK && null != (0, io.jp)(tp) ? tp : void 0)),
          (H[46] = tp),
          (H[47] = eK),
          (H[48] = td),
          (H[49] = tf),
          (H[50] = tE),
          (H[51] = ek),
          (H[52] = S))
        : (S = H[52])
      let tP = S
      H[53] !== eh || H[54] !== tE || H[55] !== eM || H[56] !== ek
        ? ((C = null != ek && null == eh && (!tE || eM.get("creation") !== ek.business_profile_id)),
          (H[53] = eh),
          (H[54] = tE),
          (H[55] = eM),
          (H[56] = ek),
          (H[57] = C))
        : (C = H[57])
      let tN = C,
        tD = null != eZ && null == eX && null == ek,
        tM = tp ?? tP
      if (
        (H[58] !== eJ ||
        H[59] !== e9 ||
        H[60] !== eK ||
        H[61] !== eg ||
        H[62] !== tD ||
        H[63] !== tr ||
        H[64] !== tM ||
        H[65] !== eR ||
        H[66] !== ep
          ? ((I = () => {
              if (
                null == eg ||
                null == ep ||
                tr ||
                tD ||
                eJ ||
                null != e9 ||
                tM?.published !== !0 ||
                !0 === tM.is_draft ||
                tM.business_profile_id !== eK ||
                "cancelled" === tM.status ||
                "rejected" === tM.status ||
                tM.canonical_target?.disposition === "existing_profile" ||
                ti.current === eK
              )
                return
              let e = !0
              return (
                Promise.resolve().then(() => {
                  if (!e) return
                  ;((ti.current = eK), tn(!0))
                  let t = () => {
                    if ((eR.throwIfAborted(), e$.current !== eK))
                      throw new DOMException("Creation changed", "AbortError")
                  }
                  Promise.resolve()
                    .then(() => (t(), eg(tM, ep, t)))
                    .catch(() => {
                      try {
                        t()
                      } catch {
                        return
                      }
                      ;((ti.current = null), tl(!0))
                    })
                    .finally(() => {
                      try {
                        eR.throwIfAborted()
                      } catch {
                        return
                      }
                      tn(!1)
                    })
                }),
                () => {
                  e = !1
                }
              )
            }),
            (k = [eJ, e9, eK, eg, tD, tr, tM, eR, ep]),
            (H[58] = eJ),
            (H[59] = e9),
            (H[60] = eK),
            (H[61] = eg),
            (H[62] = tD),
            (H[63] = tr),
            (H[64] = tM),
            (H[65] = eR),
            (H[66] = ep),
            (H[67] = I),
            (H[68] = k))
          : ((I = H[67]), (k = H[68])),
        (0, a.useEffect)(I, k),
        H[69] !== tr || H[70] !== ts)
      ) {
        if (((E = ts ? (0, s.jsx)("div", { role: "status", children: (0, s.jsx)(w.y, {}) }) : null), tr)) {
          let e, t
          ;(H[72] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("p", { children: (0, s.jsx)(c.A, { ...eQ.W.error }) })), (H[72] = e))
            : (e = H[72]),
            H[73] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)(ec.d, { onClick: () => tl(!1), children: (0, s.jsx)(c.A, { ...eQ.W.retry }) })),
                (H[73] = t))
              : (t = H[73]),
            (E = (0, s.jsxs)("div", { role: "alert", className: "flex flex-col items-start gap-3", children: [e, t] })))
        }
        ;((H[69] = tr), (H[70] = ts), (H[71] = E))
      } else E = H[71]
      let tT = tC ? (tp.rejection_reason ?? "unknown") : "unknown"
      H[74] === Symbol.for("react.memo_cache_sentinel")
        ? ((P = ["persona_declined", "persona_failed", "persona_expired", "content_rejected"]), (H[74] = P))
        : (P = H[74])
      let tF = P.includes(tT),
        tR = !tD && tS ? tp.business_profile_id : null
      ;(H[75] !== Y || H[76] !== tR || H[77] !== eC
        ? ((N = () => {
            null != tR &&
              eC.invalidateQueries({
                queryKey: ["business-profiles", Y],
                predicate: (e) => "creation" !== e.queryKey[2] || e.queryKey[4] !== tR,
              })
          }),
          (D = [Y, tR, eC]),
          (H[75] = Y),
          (H[76] = tR),
          (H[77] = eC),
          (H[78] = N),
          (H[79] = D))
        : ((N = H[78]), (D = H[79])),
        (0, a.useEffect)(N, D),
        H[80] !== Y || H[81] !== er || H[82] !== tD || H[83] !== tM || H[84] !== et
          ? ((M = function (e) {
              return tD ||
                tM?.status !== "approved" ||
                !0 === tM.is_draft ||
                tM.canonical_target?.disposition === "existing_profile" ||
                (tM.workspace_selection_made && null == tM.workspace_id) ||
                (!(0, eT.y1)() && null == tM.workspace_id)
                ? e
                : (0, s.jsx)(
                    ia.BusinessProfileWorkspaceAdoptionRecovery,
                    {
                      accountId: Y,
                      userId: et,
                      profileId: tM.business_profile_id,
                      inlineReceipt: {
                        acquisition: "create",
                        confirmedWorkspaceId: er,
                        businessName: tM.details.name,
                        actions: e,
                        onBlockExit: eG,
                      },
                    },
                    JSON.stringify([Y, et, tM.business_profile_id]),
                  )
            }),
            (H[80] = Y),
            (H[81] = er),
            (H[82] = tD),
            (H[83] = tM),
            (H[84] = et),
            (H[85] = M))
          : (M = H[85]))
      let tW = M,
        tL = (function (e, t, i, s) {
          if (null == e) return t ?? null
          let n = (0, U.QB)(e)
          return {
            ...(0, U.fo)(
              t ?? {
                ...(0, U.j9)(e),
                profileId: e.business_profile_id,
                ...(void 0 !== n ? { workspaceId: n } : {}),
                contactVerificationRequired: e.contact_verification_required,
                skippedPolicyFields: i,
                shopifyRouting: s,
              },
              e,
            ),
            ...(0, U.gZ)(e),
          }
        })(tp, ta, el, ep),
        tB = tL?.businessType,
        tz = null != tL && (0, U.l4)(tL, ev),
        tO = null == tp || tx
      H[86] !== tp ? ((T = (0, ty.Z0)(tp)), (H[86] = tp), (H[87] = T)) : (T = H[87])
      let tU = T,
        t$ = !0 === eX && null != tU
      H[88] !== tp || H[89] !== t$ ? ((F = t$ && (0, ty.b)(tp)), (H[88] = tp), (H[89] = t$), (H[90] = F)) : (F = H[90])
      let tq = F
      null == eX && tf && !td && null != eZ && tm === eZ && eY(null != tU)
      let tK = t$ && !0 === tU,
        tJ = t$ ? tK : tO || t_,
        tH = t$ ? !tK : tj,
        tV = (0, U.rm)(tL, tp, ee),
        tG = null == tL ? void 0 : (0, U.Rw)(tL, tp, ee),
        tQ = tJ ? tG : void 0,
        tZ = "phone" === tQ ? (0, U.Re)("phone", tL?.values.phone ?? "") : null,
        tX = (0, Z.I)(tv(Y, tm ?? eK ?? void 0, tZ, eR.getPhoneDeliveryChannels)),
        tY = tp?.contact_verifications?.find(
          (e) => e.field === tG && e.target === (0, U.Re)(e.field, tL?.values[e.field] ?? ""),
        ),
        t0 = tJ && e5,
        t1 = eJ || t0 || eV,
        t5 = null != ta && (null == tp || (tx && t_)) && null == tG,
        t2 = function () {
          return e$.current ?? eK
        },
        t3 = function (e, t) {
          if ((eR.throwIfAborted(), t2(), ez(e), null == e.creation)) return
          let i = e.creation.business_profile_id
          ;((e$.current = i),
            eC.setQueryData(["business-profiles", Y, "creation", et, i], e),
            eC.invalidateQueries({ queryKey: ["business-profiles", Y, "creations", et] }),
            void 0 !== t && t && null != (0, io.jp)(e.creation)
              ? ((eq.current = !0), eE(e.creation), eo(i, !0))
              : eo(i))
        }
      H[91] === Symbol.for("react.memo_cache_sentinel")
        ? ((R = function (e) {
            ;(null != (0, tb.k)(e) || (0, tw.xp)(e)) && e6(!1)
            let t = iw(e)
            return (e8(t), t)
          }),
          (H[91] = R))
        : (R = H[91])
      let t7 = R
      function t4(e, t) {
        return (
          e6(!0),
          eH(!0),
          e8(null),
          eR
            .launchLegacy(e, e$.current ?? e.profileId, "defer_persona", ev, t)
            .then((e) => {
              if (null == e.creation) throw Error("The business profile was not created")
              return (t3(e, !0), e)
            })
            .catch((t) => {
              if ((0, ej.$)(t)) throw (e6(!1), (0, eA.H)(ey), ed(e, (0, U.Cu)(e, ev).at(-1) ?? "category"), t)
              throw (t7(t), t)
            })
            .finally(() => eH(!1))
        )
      }
      let t8 = function (e, t) {
          ;(eN(e), t4(e, t).catch(iv))
        },
        t9 = async function () {
          let e = t2()
          if (null != e) {
            if (!tO) {
              let t = await eR.resume(e, "status")
              if ((eR.throwIfAborted(), tq)) return void eC.setQueryData(["business-profiles", Y, "creation", et, e], t)
            }
            await th({ throwOnError: !0 })
          }
        },
        ii = function () {
          ;(eH(!0),
            e8(null),
            t9()
              .catch((e) => e8(tq ? "legacyStatus" : iw(e)))
              .finally(() => eH(!1)))
        },
        ip = async function () {
          if (null == tL) throw Error("A business draft is required")
          let e = await eR.save(tL, t2(), ev)
          if ((t3(e), null == e.creation)) throw Error("The draft was not saved")
          return e.creation.business_profile_id
        },
        i_ = function (e, t) {
          let i = tp?.contact_verifications?.find((t) => t.field === e),
            s = t2()
          if (null == s || i?.challenge_id == null) return Promise.resolve(!1)
          let n = {
            flow: "create",
            screen: "phone" === e ? "phone_code" : "email_code",
            journeyId: G,
            businessType: tB,
            method: e,
          }
          return (
            (0, em.mn)(ey, { accountId: Y, userId: et }, { ...n, action: "verification_started" }),
            eH(!0),
            eR
              .verify(s, e, i.challenge_id, t)
              .then(async (t) => {
                t3(t)
                let r = t.creation?.contact_verifications ?? [],
                  l = r.some((t) => t.field === e && "verified" === t.status),
                  a = r.some((t) => t.field === e && t.target === i.target && "verified" === t.status)
                return (
                  (0, em.mn)(
                    ey,
                    { accountId: Y, userId: et },
                    {
                      ...n,
                      action: a ? "verification_passed" : l ? "verification_unconfirmed" : "verification_failed",
                    },
                  ),
                  l &&
                    null != tL &&
                    null == (0, U.Rw)(tL, t.creation, ee) &&
                    (await t4({ ...tL, profileId: s }).catch(ib)),
                  l
                )
              })
              .catch(async (e) => {
                throw (
                  (e instanceof DOMException && "AbortError" === e.name) ||
                    (0, em.mn)(ey, { accountId: Y, userId: et }, { ...n, action: "verification_failed" }),
                  t3(await eR.read(s)),
                  e
                )
              })
              .finally(() => eH(!1))
          )
        },
        ij = function () {
          return t1
            ? Promise.resolve(!1)
            : (eH(!0),
              e8(null),
              eR
                .recoverPendingSubmission()
                .then(async (e) => {
                  let t = e?.creation?.business_profile_id
                  if (null != e && null == t) throw Error("The pending submission could not be recovered")
                  if (null != t) {
                    if (!iy((await eR.cancel(t)).creation, "cancelled"))
                      throw Error("The pending submission was not cancelled")
                    eC.invalidateQueries({ queryKey: ["business-profiles", Y], refetchType: "none" })
                  }
                  return (eR.throwIfAborted(), (eq.current = !0), !0)
                })
                .catch((e) => (e8(iw(e)), !1))
                .finally(() => eH(!1)))
        },
        iA = function () {
          if (t1 || null == tL) return
          if ("discard" === e9)
            return void ij().then((e) => {
              e && eu()
            })
          let e = t2()
          null != e &&
            (eH(!0),
            e8(null),
            eC
              .cancelQueries({ queryKey: ["business-profiles", Y, "creation", et, e] })
              .then(() => eR.cancel(e))
              .then((e) => {
                ;(t3(e), iy(e.creation, "cancelled") && eu())
              })
              .catch(() => e8("error"))
              .finally(() => {
                ;(eH(!1), te(null))
              }))
        }
      if (to && null != ta) {
        let e
        return (
          H[92] !== Y || H[93] !== eu || H[94] !== ea || H[95] !== ta || H[96] !== et
            ? ((e = () => {
                let e = (0, e3.vC)(Y, et)
                ;(e.pending(), e.savePending(ta, "review"), (ea ?? eu)())
              }),
              (H[92] = Y),
              (H[93] = eu),
              (H[94] = ea),
              (H[95] = ta),
              (H[96] = et),
              (H[97] = e))
            : (e = H[97]),
          (0, s.jsx)(O.C, {
            kind: "workspaceUnavailable",
            workspaceSurface: "create",
            busy: eJ,
            onClose: e,
            onConfirm: () => {
              null != eP ? t8({ ...eP, workspaceId: null }) : (ew(!0), e8(null))
            },
          })
        )
      }
      if ("domainProtected" === e4)
        return (0, s.jsxs)(s.Fragment, {
          children: [
            (0, s.jsx)(em.IN, { flow: "create", screen: "protected_website", journeyId: G, businessType: tB }),
            (0, s.jsx)(eS.ProtectedProfileClaimSupport, {
              businessName: tL?.name ?? "",
              businessProfileId: tm,
              websiteUrl: tL?.values.website,
              email: null,
              onClose: eu,
            }),
          ],
        })
      if (null != tP && !tN) {
        var iS
        let e, t
        return (
          (t = "approved" !== (e = tm === (iS = tP).business_profile_id && tS ? tp : iS).status),
          (0, s.jsxs)(tg.t, {
            manager: (0, U.Gk)(
              {
                ...(0, U.j9)(iS),
                skippedPolicyFields: tL?.skippedPolicyFields ?? el,
                confirmedEcommerceHours: null != iS.details.values.hours,
              },
              ev && null != iS.details.values.hours,
            ),
            stepKey: "complete",
            title: null,
            outcome: !0,
            isDraft: t,
            busy: eV,
            onCancel: eu,
            header: (0, s.jsx)(is.UM, {
              title: (0, s.jsx)(is.Cm, { completion: "creation", name: iS.details.name }),
              description:
                t &&
                (0, s.jsx)(c.A, {
                  id: "businessProfiles.creation.completed.draftVerificationDescription",
                  defaultMessage:
                    "It\u2019s saved as a draft for now. Go to your business overview to continue verification or check its status.",
                }),
            }),
            children: [
              (0, s.jsx)(em.IN, {
                flow: "create",
                screen: t ? "saved_draft" : "approved",
                journeyId: G,
                businessType: iS.details.business_type,
              }),
              E,
              tW(
                (0, s.jsx)(is.Um, {
                  marketingEmailChoice: t ? null : (0, s.jsx)(ir.O, {}),
                  profileId: iS.business_profile_id,
                  pendingCreation: t,
                  agentCompletion: tt || "ecommerce" !== iS.details.business_type ? void 0 : "creation",
                  onManageProfile: (e, ...t) => ef(iS.business_profile_id, e, ...t),
                  children: (0, s.jsx)(ix, {
                    workspaceId: e.workspace_id ?? tL?.workspaceId,
                    profileId: e.business_profile_id,
                    approved: !t,
                  }),
                }),
              ),
            ],
          })
        )
      }
      let iC = "legacyStatus" === e4
      if (null == tL || tD || iC || (tE && !tf)) {
        let e, t
        return (
          (e = null == tL ? (0, s.jsx)(w.y, {}) : (0, s.jsx)(it.p2, {})),
          (t = (0, s.jsxs)("div", {
            className: "m-auto flex flex-col items-center gap-4",
            children: [
              (0, s.jsx)(em.IN, {
                flow: "create",
                screen: td ? "restore_failed" : null,
                journeyId: G,
                businessType: tB,
              }),
              td || iC ? (0, s.jsx)(id.j, { onRetry: iC ? ii : () => void th({ cancelRefetch: !1 }) }) : e,
              td && null == tL
                ? (0, s.jsx)(ec.d, {
                    size: "formAction",
                    color: "outlineGhost",
                    onClick: eu,
                    children: (0, s.jsx)(c.A, { ...eQ.W.backToChat }),
                  })
                : null,
            ],
          })),
          null == tL
            ? (0, s.jsx)("div", { className: "flex min-h-dvh items-center justify-center", children: t })
            : (0, s.jsx)(tg.t, {
                manager: (0, U.Gk)(tL, tz),
                stepKey: "loading",
                title: null,
                showHeading: !1,
                outcome: !0,
                onCancel: eu,
                children: t,
              })
        )
      }
      let iI = (function (e) {
        let t = {
            smartCreation: ev,
            acquisitionJourneyId: G,
            accountId: Y,
            contactVerificationEnabled: tV,
            name: e.name,
            initialDraft: e,
            onCancel: eu,
          },
          i = "localAlreadySubmitted" === e4 || "localSubmissionInProgress" === e4 ? e4 : null,
          n = "alreadySubmitted" === e4
        if (null != i || n || (tx && null == ta)) {
          let e = "phone"
          return (
            null != i ? (e = "address") : n && (e = "returns"),
            (0, s.jsx)(
              t6,
              {
                ...t,
                initialStep: e,
                initialDuplicateSubmission: n,
                initialLocalFailure: i,
                onReview: (e, t, i) => {
                  t8(e, i)
                },
              },
              i ?? e,
            )
          )
        }
        return (t5 || tN) && !e0 && null == e4 && !td
          ? (0, s.jsx)(t6, {
              ...t,
              initialStep: (0, U.Cu)(e, ev).at(-1),
              submitting: !0,
              allowNavigation: () => eq.current,
              onReview: (e, t, i) => {
                t4(e, i).catch(ig)
              },
            })
          : null
      })(tL)
      if (null != iI) return iI
      let ik = (0, U.Gk)(tL, tz),
        iE =
          tj && tp.canonical_target?.disposition === "existing_profile"
            ? tp.canonical_target.target_business_profile_id
            : null,
        iP = null != iE,
        iN = (0, U.QB)(tp, tL.workspaceId),
        iD = tp?.workspace_selection_made ? tp.business_profile_id : void 0,
        iM = t1 || (e7 && !tx),
        iT = () => ed({ ...tL, profileId: t2() }, (0, U.Cu)(tL, ev).at(-1) ?? "category"),
        iF = (tH && !iP) || tS,
        iR = tJ && !iP && null == tG,
        iW = null == tp ? "review_details" : "saved_draft"
      null != tQ
        ? (iW = eW.P[tQ][(0, eW.W)(tY?.status)].funnelScreen)
        : t5
          ? (iW = "submit_failed")
          : iP
            ? (iW = "existing_profile_match")
            : tj || tS || tI
              ? (iW = tp.status)
              : iR && (iW = "persona_verification")
      let iL = function (e) {
          ;(0, em.mn)(
            ey,
            { accountId: Y, userId: et },
            {
              flow: "create",
              screen: "persona_verification",
              journeyId: G,
              businessType: tB,
              method: "persona",
              action: e,
            },
          )
        },
        iB = iP ? "matched_existing" : (tp?.status ?? "verify")
      tS &&
        (ik.profile = {
          ...ik.profile,
          business_profile_id: tp.business_profile_id,
          relationship: "owner",
          can_manage: !0,
        })
      let {
        title: iz,
        description: iO,
        leading: iU,
      } = (function (e) {
        let t = { name: (0, s.jsx)("bdi", { children: e }) }
        if (iP)
          return {
            title: (0, s.jsx)(c.A, { ...eQ.W.matchedTitle, values: t }),
            description: (0, s.jsx)("p", { children: (0, s.jsx)(c.A, { ...eQ.W.matchedDescription }) }),
          }
        if (tS)
          return {
            title: (0, s.jsx)(c.A, { ...eQ.W.approvedTitle, values: t }),
            description: (0, s.jsx)("p", {
              className: "text-secondary",
              children: (0, s.jsx)(c.A, { ...eQ.W.approvedDescription }),
            }),
            leading: (0, s.jsx)(il.EQ, {}),
          }
        if (tI)
          return {
            title: tC
              ? (0, s.jsx)(c.A, { ...eQ.W.outcomeTitle, values: { reason: tT } })
              : (0, s.jsx)(c.A, { ...eQ.W.cancelledTitle, values: t }),
            description: (0, s.jsx)("p", {
              className: "text-secondary",
              children: tF
                ? (0, s.jsx)(c.A, { ...eQ.W.outcomeDescription, values: { reason: tT } })
                : (0, s.jsx)(c.A, { ...eQ.W.rejectedDescription }),
            }),
          }
        let i = t5 ? eQ.W.submitFailureTitle : eQ.W.verifyTitle
        return (
          tH && (i = eQ.W.pendingTitle),
          {
            title: (0, s.jsx)(c.A, { ...i, values: t }),
            description:
              tJ && !t5
                ? (0, s.jsxs)("div", {
                    className: "flex flex-col gap-3",
                    children: [
                      (0, s.jsx)("p", {
                        className: "text-secondary",
                        children: (0, s.jsx)(c.A, { ...eQ.W.verifyDescription }),
                      }),
                      iR &&
                        (0, s.jsx)("p", {
                          className: "text-sm text-secondary",
                          children: (0, s.jsx)(c.A, { ...eQ.W.privateDescription }),
                        }),
                    ],
                  })
                : void 0,
          }
        )
      })(tL.name)
      H[98] !== e4
        ? ((W = null == e4 ? void 0 : (0, s.jsx)(c.A, { ...eQ.W[e4] })), (H[98] = e4), (H[99] = W))
        : (W = H[99])
      let i$ = W,
        iq = null != e4 || (td && !t$)
      return (
        H[100] !== t1 || H[101] !== tp || H[102] !== eu
          ? ((L = () => {
              t1 || (null == tp ? te("discard") : eu())
            }),
            (H[100] = t1),
            (H[101] = tp),
            (H[102] = eu),
            (H[103] = L))
          : (L = H[103]),
        H[104] === Symbol.for("react.memo_cache_sentinel") ? ((B = () => eq.current), (H[104] = B)) : (B = H[104]),
        H[105] !== ee || H[106] !== tL || H[107] !== tF || H[108] !== eu || H[109] !== ed || H[110] !== tI
          ? ((z = tI
              ? (0, s.jsxs)(s.Fragment, {
                  children: [
                    tF
                      ? (0, s.jsx)("p", {
                          className: "text-secondary",
                          children: (0, s.jsx)(c.A, { ...eQ.W.rejectedDescription }),
                        })
                      : null,
                    (0, s.jsx)(ec.d, {
                      size: "formAction",
                      onClick: () =>
                        ed(
                          {
                            ...tL,
                            profileId: void 0,
                            media: void 0,
                            mediaPreviews: void 0,
                            mediaPolicy: void 0,
                            contactVerificationRequired: ee,
                          },
                          "category",
                        ),
                      children: (0, s.jsx)(c.A, { ...eQ.W.reviewAgain }),
                    }),
                    (0, s.jsx)(ec.d, {
                      size: "formAction",
                      color: "secondary",
                      onClick: eu,
                      children: (0, s.jsx)(c.A, { ...eQ.W.backToChat }),
                    }),
                  ],
                })
              : null),
            (H[105] = ee),
            (H[106] = tL),
            (H[107] = tF),
            (H[108] = eu),
            (H[109] = ed),
            (H[110] = tI),
            (H[111] = z))
          : (z = H[111]),
        H[112] !== tS ||
        H[113] !== eJ ||
        H[114] !== ii ||
        H[115] !== tp ||
        H[116] !== t0 ||
        H[117] !== t5 ||
        H[118] !== t$ ||
        H[119] !== iq ||
        H[120] !== tj ||
        H[121] !== tJ
          ? (($ =
              null == tp || t5 || tS || t$ || tj || !iq || t0
                ? null
                : (0, s.jsx)(ec.d, {
                    size: "formAction",
                    color: "ghostActive",
                    className: tJ ? "self-start" : void 0,
                    disabled: eJ,
                    onClick: ii,
                    children: (0, s.jsx)(c.A, { ...eQ.W.retry }),
                  })),
            (H[112] = tS),
            (H[113] = eJ),
            (H[114] = ii),
            (H[115] = tp),
            (H[116] = t0),
            (H[117] = t5),
            (H[118] = t$),
            (H[119] = iq),
            (H[120] = tj),
            (H[121] = tJ),
            (H[122] = $))
          : ($ = H[122]),
        H[123] !== i$ || H[124] !== iq
          ? ((q = iq
              ? (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children: i$ ?? (0, s.jsx)(c.A, { ...eQ.W.error }),
                })
              : null),
            (H[123] = i$),
            (H[124] = iq),
            (H[125] = q))
          : (q = H[125]),
        H[126] !== t1 || H[127] !== i$ || H[128] !== iA || H[129] !== e9
          ? ((K =
              null != e9
                ? (0, s.jsx)(O.C, { kind: e9, busy: t1, onConfirm: iA, onClose: () => te(null), errorMessage: i$ })
                : null),
            (H[126] = t1),
            (H[127] = i$),
            (H[128] = iA),
            (H[129] = e9),
            (H[130] = K))
          : (K = H[130]),
        (0, s.jsxs)(tg.t, {
          manager: ik,
          stepKey: tx ? "draft" : iB,
          isDraft: !tS,
          outcome: iF,
          busy: t1,
          personaActive: t0,
          contentLayout: iR ? "summary" : "form",
          title: iz,
          description: iO,
          leading: iU,
          onCancel: L,
          children: [
            (0, s.jsx)(em.IN, {
              flow: "create",
              screen: e5 ? null : iW,
              journeyId: G,
              businessType: tL.businessType,
              method: "persona_verification" === iW ? "persona" : tQ,
            }),
            (0, s.jsx)(eb.L, {
              discardCreation: !0,
              dirty: null == tp,
              busy: t1,
              onDiscard: ij,
              allowNavigation: B,
              errorMessage: i$,
            }),
            tJ
              ? (0, s.jsxs)(s.Fragment, {
                  children: [
                    iR
                      ? null
                      : (0, s.jsx)("p", {
                          className: "text-sm text-secondary",
                          children: (0, s.jsx)(c.A, { ...eQ.W.privateDescription }),
                        }),
                    null != tQ
                      ? (function (e, t) {
                          let { challenge_id: i, resend_available_at: n } = tY ?? {},
                            { phone_delivery_channels: r, whatsapp_available: l } = tX.data ?? {}
                          return (0, s.jsx)(
                            eL.a,
                            {
                              field: e,
                              target: t.values[e] ?? "",
                              verification: tY,
                              phoneChannels: r,
                              whatsappAvailable: l,
                              loadingPhoneChannels: tX.isLoading,
                              onBack: tO ? iT : void 0,
                              backDisabled: iM,
                              busy: eJ,
                              onSend: (t) => (
                                eH(!0),
                                e8(null),
                                (tO ? ip() : Promise.resolve(t2()))
                                  .then((i) => {
                                    if (null == i) throw Error("A business draft is required")
                                    return eR.send(i, e, t)
                                  })
                                  .then(t3)
                                  .catch(async (e) => {
                                    if ((0, tw.er)(e)) throw (e8("domainProtected"), e)
                                    throw (null != e$.current && t3(await eR.read(e$.current)), e)
                                  })
                                  .finally(() => eH(!1))
                              ),
                              onVerify: (t) => i_(e, t),
                              onCheck: () =>
                                null == eK
                                  ? Promise.resolve()
                                  : (eH(!0),
                                    eR
                                      .read(eK)
                                      .then(t3)
                                      .finally(() => eH(!1))),
                            },
                            `${e}:${t.values[e]}:${i ?? "new"}:${n ?? ""}`,
                          )
                        })(tQ, tL)
                      : null,
                    (0, s.jsxs)("div", {
                      className: "flex flex-wrap items-center gap-2",
                      children: [
                        tO
                          ? null
                          : (0, s.jsx)(ec.d, {
                              size: "formAction",
                              color: "secondary",
                              disabled: t1,
                              onClick: () => te("cancel"),
                              children: (0, s.jsx)(c.A, { ...eQ.W.cancelSubmission }),
                            }),
                        tO && null == tG
                          ? (0, s.jsx)(ec.d, {
                              size: "formAction",
                              color: "outlineGhost",
                              disabled: iM,
                              onClick: iT,
                              children: (0, s.jsx)(c.A, { ...eQ.W.back }),
                            })
                          : null,
                        t5
                          ? (0, s.jsx)(ec.d, {
                              size: "formAction",
                              loading: e0,
                              disabled: t1,
                              onClick: () => {
                                ;(e1(!0),
                                  t4(tL)
                                    .catch(im)
                                    .finally(() => e1(!1)))
                              },
                              children: (0, s.jsx)(c.A, { ...eQ.W.retry }),
                            })
                          : null,
                        t5 || null != tG
                          ? null
                          : (0, s.jsx)(
                              iu.W,
                              {
                                workspaceId: iN,
                                sourceCreationId: iD,
                                findMatch:
                                  null != eK && t_ && !tx && null == tp.inquiry_id
                                    ? (e) => eR.findVerificationMatch(eK, e)
                                    : void 0,
                                variant: "onboarding",
                                size: "formAction",
                                verificationUrl: "",
                                disabled: eJ || "personaConfiguration" === e4,
                                onLaunch: function (e) {
                                  return null == tL || t1 || null != tQ
                                    ? Promise.resolve(!1)
                                    : (e6(!0),
                                      eH(!0),
                                      e8(null),
                                      (tO && tV
                                        ? ip().then((e) => eR.launch(e, !0))
                                        : eR.launchLegacy(tL, t2(), void 0, ev)
                                      )
                                        .then(async (t) =>
                                          (t3(t), null == t.launch_url)
                                            ? (iy(t.creation, "pending") &&
                                                !1 !== t.creation.persona_requires_action &&
                                                e8("error"),
                                              !1)
                                            : (await e(t.launch_url), !0),
                                        )
                                        .catch(async (e) => {
                                          if ((0, ej.$)(e)) return (e6(!1), (0, eA.H)(ey), !1)
                                          if ("error" !== t7(e)) return !1
                                          throw (null != e$.current && t3(await eR.read(e$.current)), e)
                                        })
                                        .finally(() => eH(!1)))
                                },
                                onOpened: () => iL("persona_opened"),
                                onActiveChange: e2,
                                onComplete: (e) => {
                                  iL("persona_sdk_completed")
                                  let t = e$.current
                                  null != t &&
                                    eC.setQueryData(["business-profiles", Y, "creation", et, t], (t) =>
                                      t?.creation == null
                                        ? t
                                        : { ...t, creation: eR.submittedPersonaCreation(t.creation, e) },
                                    )
                                },
                              },
                              `${Y}:${eK}`,
                            ),
                      ],
                    }),
                  ],
                })
              : null,
            iP
              ? (0, s.jsx)(s.Fragment, {
                  children: (0, s.jsx)(ec.d, {
                    size: "formAction",
                    ref: (0, m.t)(ey, "hub_create_match"),
                    onClick: (e) => {
                      let t = (0, r.rv)(e.currentTarget, { originalJourneyId: G, creationProfileId: tm })
                      eF(
                        (e) => {
                          let t = new URLSearchParams(e)
                          return (t.set("claim", iE), t)
                        },
                        {
                          state: {
                            ...(0, eI.prepareCreationClaimNavigation)(eC, Y, et, iE, {
                              workspaceId: iN,
                              sourceCreationId: iD,
                            }),
                            ...(0, ie._l)("hub_create", Y, et, iE),
                            ...(0, r.C1)({ accountId: Y, userId: et }, iE, t ?? G),
                          },
                        },
                      )
                    },
                    children: (0, s.jsx)(c.A, { ...eQ.W.matchedContinue }),
                  }),
                })
              : null,
            E,
            null != tp && iF
              ? ((J = tp.business_profile_id),
                tW(
                  (0, s.jsx)(ic, {
                    workspaceOffer: (0, s.jsx)(ix, { workspaceId: iN, profileId: J, approved: tS }),
                    draft: tL,
                    busy: t1,
                    ...(tS
                      ? { status: "approved", onExit: eu, onComplete: (e) => ef(J, e) }
                      : {
                          status: "under_review",
                          onExit: () => {
                            let e = (0, e3.vC)(Y, et)
                            ;(e.pending()?.draft.profileId === J && e.clear(), eD("/"))
                          },
                          onCancelSubmission: () => te("cancel"),
                          onCheckStatus: t$ && !tq ? void 0 : ii,
                        }),
                  }),
                ))
              : null,
            z,
            $,
            q,
            K,
          ],
        })
      )
    }
    function im() {}
    function ig() {}
    function ib() {}
    function iv() {}
    function iy(e, t) {
      return e?.status === t
    }
    function ix(e) {
      let t,
        i = (0, n.c)(2),
        { workspaceId: r, profileId: l, approved: a } = e
      if (null != r) return null
      let o = a ? l : void 0
      return (
        i[0] !== o
          ? ((t = (0, s.jsx)(ii.D, { placement: "creation", profileId: o })), (i[0] = o), (i[1] = t))
          : (t = i[1]),
        t
      )
    }
    function iw(e) {
      if ((0, eT.Wn)(e)) return "workspaceUnavailable"
      if ((0, tw.er)(e)) return "domainProtected"
      if ((0, tw.Ml)(e)) return "alreadySubmitted"
      let t = (0, tb.k)(e)
      if (null != t) return t
      if (!(e instanceof ea.FetchError)) return "error"
      if (422 === e.status && "business_profile_persona_account_identity_required" === e.errorCode)
        return "accountIdentityRequired"
      if (503 === e.status) {
        if ("business_profile_persona_temporarily_unavailable" === e.errorCode) return "personaUnavailable"
        if ("business_profile_persona_configuration_error" === e.errorCode) return "personaConfiguration"
      }
      return "error"
    }
    var i_ = i("m6S6")
    function ij(e) {
      let t,
        i,
        o,
        u,
        d,
        f,
        h,
        p,
        g,
        v,
        y,
        x,
        w,
        _,
        j,
        C,
        I,
        k,
        E,
        P,
        N,
        D,
        M,
        R,
        W = (0, n.c)(174),
        {
          smartCreation: L,
          acquisitionJourneyId: B,
          accountId: z,
          userId: $,
          resumeDraftId: K,
          name: J,
          initialDraft: H,
          fallbackDraft: V,
          resumedAppFunnelId: G,
          shopifyReturnId: X,
          shopifyLocalCreationSessionId: Y,
          initialStep: ee,
          onPublishedCreation: et,
          onCancel: ei,
          onSaveAndExit: es,
          onNavigationDiscard: en,
          onStartDenied: er,
          onPersist: eo,
          onComplete: eu,
        } = e,
        ec = void 0 !== L && L,
        ed = void 0 === ee ? "type" : ee,
        ef = void 0 === es ? ei : es,
        eh = void 0 === er ? ei : er,
        ep = (0, l.gh)(A.u),
        eg = (0, l._U)(S.JW, "4046009702"),
        ev = (0, Q.jE)()
      W[0] !== ec ? ((t = () => ec), (W[0] = ec), (W[1] = t)) : (t = W[1])
      let ey = (0, el.K)(t),
        [ex] = (0, a.useState)(r.pE)
      W[2] !== z || W[3] !== B || W[4] !== V || W[5] !== H || W[6] !== K || W[7] !== X || W[8] !== $
        ? ((i = () => (0, e3.vC)(z, $, (0, tx.L7)((H ?? V)?.shopifyAppFunnel?.id) ?? B, K, X)),
          (W[2] = z),
          (W[3] = B),
          (W[4] = V),
          (W[5] = H),
          (W[6] = K),
          (W[7] = X),
          (W[8] = $),
          (W[9] = i))
        : (i = W[9])
      let [ew] = (0, a.useState)(i)
      ;(W[10] !== ew
        ? ((o = () => ew.attach()), (u = [ew]), (W[10] = ew), (W[11] = o), (W[12] = u))
        : ((o = W[11]), (u = W[12])),
        (0, a.useEffect)(o, u))
      let [e_, eC] = (0, a.useState)(0)
      W[13] !== H || W[14] !== ew
        ? ((d = () => null == H && ew.hasRestorableAttempt()), (W[13] = H), (W[14] = ew), (W[15] = d))
        : (d = W[15])
      let [eI] = (0, a.useState)(d),
        [ek, eP] = (0, a.useState)(),
        [eN, eD] = (0, a.useState)(null),
        [eM, eT] = (0, a.useState)(null),
        [eF, eR] = (0, a.useState)(),
        [eW, eL] = (0, a.useState)(!1),
        [ez, eO] = (0, a.useState)(!1),
        eU = (0, a.useRef)(!1),
        [e$, eq] = (0, a.useState)(!1),
        eK = (0, a.useRef)(null),
        [eJ, eH] = (0, a.useState)(null),
        [eV, eG] = (0, a.useState)(null)
      W[16] !== V || W[17] !== J
        ? ((f = function (e) {
            return e ?? V ?? (0, U.vm)(J, !0)
          }),
          (W[16] = V),
          (W[17] = J),
          (W[18] = f))
        : (f = W[18])
      let eZ = f
      W[19] !== eZ || W[20] !== J || W[21] !== eg || W[22] !== H || W[23] !== ew || W[24] !== Y
        ? ((h = () =>
            eg && null == Y && J.trim() && null == H && !ew.hasPendingSession() && null == ew.pending()
              ? eZ()
              : void 0),
          (W[19] = eZ),
          (W[20] = J),
          (W[21] = eg),
          (W[22] = H),
          (W[23] = ew),
          (W[24] = Y),
          (W[25] = h))
        : (h = W[25])
      let [eX] = (0, a.useState)(h),
        eY = null != H && "type" === ed && null == H.businessType,
        e0 = (0, a.useRef)(eY)
      W[26] !== H?.name || W[27] !== ew
        ? ((p = function (e) {
            let t = e0.current
            return (
              (e0.current = !1),
              ew.start(e, { name: H?.name, replaceDraft: t }).catch((e) => {
                throw ((0, ej.$)(e) && (e0.current = t), e)
              })
            )
          }),
          (W[26] = H?.name),
          (W[27] = ew),
          (W[28] = p))
        : (p = W[28])
      let e1 = p
      ;(W[29] !== K ? ((g = null == K ? [] : [K]), (W[29] = K), (W[30] = g)) : (g = W[30]),
        W[31] !== Y ? ((v = null == Y ? [] : [Y]), (W[31] = Y), (W[32] = v)) : (v = W[32]),
        W[33] !== z || W[34] !== e_ || W[35] !== g || W[36] !== v || W[37] !== $
          ? ((y = ["business-profiles", z, "temporary-creation", $, e_, ...g, ...v]),
            (W[33] = z),
            (W[34] = e_),
            (W[35] = g),
            (W[36] = v),
            (W[37] = $),
            (W[38] = y))
          : (y = W[38]))
      let e5 = {
          queryKey: y,
          queryFn: async (e) => {
            var t, i, s, n, r, l, a, o, u, c, d, f
            let h,
              p,
              m,
              g,
              b,
              v,
              y,
              x,
              w,
              _,
              j,
              A,
              S,
              { signal: C } = e
            if (0 === e_ && null != H && null == Y)
              return {
                draft: {
                  ...H,
                  profileId: void 0,
                  media: void 0,
                  mediaPreviews: void 0,
                  mediaPolicy: void 0,
                  contactVerificationRequired: !0,
                },
                step: ed,
              }
            let I = ew.hasRecoverableSubmission(),
              k = !1,
              E = !1,
              P = 0 !== e_ || I ? void 0 : Y
            if (
              (null != P
                ? (e0.current =
                    null ==
                      (x = await ew.restoreShopifyLocalCreation(P, C).catch((e) => {
                        if ((C.throwIfAborted(), !ea.FetchError.hasStatus(e, 403, 404, 410))) throw e
                      })) && ew.hasPendingSession())
                : (x = await ew.restore({ reopenedDraft: 0 === e_ && !I }).catch((e) => {
                    let t = (0, tb.k)(e)
                    if (null != t) (eH(t), (w = "address"))
                    else if ((0, tw.DR)(e)) eG("submissionInProgress")
                    else if ((0, tw.Ml)(e)) E = !0
                    else if ((0, e3.$B)(e)) k = !0
                    else throw e
                    return ew.read()
                  })),
              C.throwIfAborted(),
              null == x && null == P && eg && eI)
            ) {
              let e = eZ(ew.pending()?.draft),
                t = ew.start(null, { name: e.name })
              ;(ew.savePending(e, "type"), (x = await t))
            }
            let N = x?.name_first_session
            if (null != N && !0 !== N.shopify_local_creation_admitted) {
              let e = ew.pending()?.draft.name ?? (N.details.name || J)
              ;(0, e3.wZ)(N, "name", e) || (x = await ew.accept("name", e))
            }
            ew.throwIfAborted()
            let D = null != P && null == x ? null : ew.pending(),
              { step: M, draft: T, lookupWasOnPhone: F } = D ?? {},
              R = (0, e3.z8)(x),
              W = x?.creation,
              L = null == D ? R?.website_verification : null,
              B =
                null == R
                  ? eZ(T)
                  : ((p = !0 === (i = R).shopify_local_creation_admitted),
                    (m = null != P && p ? V : void 0),
                    (g = T ?? {}),
                    (v =
                      ((b = "review" === M ? {} : g).hoursAreSuggested ||
                        ((s = i),
                        (h = (n = b).websitePrefill),
                        "ecommerce" === s.details.business_type &&
                          "ecommerce" === n.businessType &&
                          null != h &&
                          ("hours" in h.previous || (!0 === h.hoursWereSuggested && !1 === n.hoursAreSuggested)))) &&
                      i.accepted_fields.includes("hours")),
                    (y = i.details.values),
                    {
                      ...iC(i),
                      name: b.name ?? (i.details.name || (p ? J : "")),
                      workspaceId: (0, U.QB)(i, b.workspaceId),
                      interactionTypes: ew.restoreInteractionTypes(D),
                      skippedPolicyFields: g.skippedPolicyFields,
                      websitePrefill: b.websitePrefill,
                      values: {
                        ...y,
                        ...((r = y.website),
                        (l = L),
                        (a = m),
                        null == r && a?.values.website != null
                          ? { website: a.values.website }
                          : null != l && ("pending" === l.status || null == r)
                            ? { website: l.website }
                            : void 0),
                        ...b.values,
                        ...(v ? { hours: y.hours } : {}),
                      },
                      hoursAreSuggested: b.hoursAreSuggested && !v,
                      shopifyRouting: g.shopifyRouting ?? m?.shopifyRouting,
                      shopifyAppFunnel: g.shopifyAppFunnel ?? m?.shopifyAppFunnel,
                    }),
              z = ey()
            if (
              ((B = (function (e) {
                let t = e.shopifyAppFunnel?.id,
                  i = I || E || null != W || R?.shopify_verification?.status === "pending" ? e : (0, U.Tu)(e, G)
                if (null != i.shopifyAppFunnel && null != R) {
                  let e = (0, tx.EL)(R, i.values.website)
                  return (
                    "shopify" === e &&
                      i.shopifyAppFunnel.id === t &&
                      i.shopifyAppFunnel.method !== e &&
                      (0, tx.Q1)(ep, i.shopifyAppFunnel.id, {
                        stage: "verification_result",
                        method: e,
                        outcome: "passed",
                      }),
                    { ...i, shopifyAppFunnel: { ...i.shopifyAppFunnel, method: e } }
                  )
                }
                return i
              })(
                ((o = B),
                (u = R),
                (c = z),
                (B =
                  u?.details.values.hours != null &&
                  (0, e3.wZ)(u, "hours", o.values.hours ?? null) &&
                  (0, U.l4)({ ...o, confirmedEcommerceHours: !0 }, c)
                    ? { ...o, confirmedEcommerceHours: !0 }
                    : o)),
              )),
              E)
            )
              return (ew.savePending(B, "returns"), eG("alreadySubmitted"), { response: x, draft: B, step: "returns" })
            let O =
              ((j = (0, e3.my)(R, B)),
              F &&
                "local_business" === B.businessType &&
                ep.get(eB.n) &&
                !R?.contact_verifications.some(
                  (e) =>
                    e.field === j &&
                    ("pending" === e.status || "sent" === e.status) &&
                    null != e.expires_at &&
                    Date.parse(e.expires_at) > Date.now() &&
                    e.target === (0, U.Re)(e.field, B.values[e.field] ?? ""),
                ))
            B.websitePrefill && !tD(R, B.websitePrefill.website) && (B = tT(B, R))
            let $ = tD(R, B.values.website),
              q =
                ((A = R?.website_verification),
                A?.test_override === !0 &&
                  A.challenge_id === $ &&
                  "address" === M &&
                  !O &&
                  iI(B, R) &&
                  ew.dnsAfterAddress())
            if (
              ey() &&
              R &&
              !I &&
              !k &&
              !w &&
              !W &&
              (($ && R.shopify_verification?.id === $ && (!D || "website" === D.step)) || q)
            ) {
              let e,
                t = await tM(B, R, ew, C)
              t &&
                ey() &&
                ((d = B = t),
                (f = R),
                (e = (0, U.Cu)(d, !0)),
                (_ = d.values.category ? e[e.indexOf(iI(d, f) ? "address" : "website") + 1] : "category"))
            }
            ey() || (B = tT(B, R))
            let K = w ?? _ ?? (O ? "address" : M) ?? (null != L ? "website" : void 0),
              Q =
                ((S = (t = B).values.category),
                ("hours" === K && "local_business" === t.businessType && S && null != R && (0, e3.wZ)(R, "category", S),
                "review" !== K || (0, U.J5)("website", t))
                  ? ((0, e3.Ti)(t, R, K, z) ?? (0, U.B)(t, K, z))
                  : "website")
            return (
              (null != x || eI) && ew.savePending(B, Q),
              x?.creation != null && tA(x),
              { response: x, draft: B, step: Q, revisionChanged: k }
            )
          },
          retry: !1,
          staleTime: 1 / 0,
          gcTime: 0,
          refetchOnWindowFocus: !1,
          refetchOnReconnect: !1,
        },
        e2 = (0, Z.I)(e5)
      W[39] !== e2.error ? ((x = (0, ej.$)(e2.error)), (W[39] = e2.error), (W[40] = x)) : (x = W[40])
      let e7 = x
      W[41] !== eh || W[42] !== ep
        ? ((w = () => {
            ;((0, eA.H)(ep), eh())
          }),
          (W[41] = eh),
          (W[42] = ep),
          (W[43] = w))
        : (w = W[43])
      let e6 = (0, a.useEffectEvent)(w)
      ;(W[44] !== e7 || W[45] !== e6
        ? ((_ = () => {
            e7 && e6()
          }),
          (W[44] = e7),
          (W[45] = e6),
          (W[46] = _))
        : (_ = W[46]),
        W[47] !== e7 ? ((j = [e7]), (W[47] = e7), (W[48] = j)) : (j = W[48]),
        (0, a.useEffect)(_, j),
        W[49] !== e2.data ? ((C = e2.data ?? {}), (W[49] = e2.data), (W[50] = C)) : (C = W[50]))
      let { response: e4, step: e8, draft: e9, revisionChanged: te } = C,
        tt = (0, e3.z8)(e4),
        ti = eF?.creation ?? e4?.creation
      W[51] !== e2.error || W[52] !== e2.isError
        ? ((I = e2.isError ? (0, e3.y5)(e2.error) : null), (W[51] = e2.error), (W[52] = e2.isError), (W[53] = I))
        : (I = W[53])
      let ts = I,
        tn = "expired" === eV || "expired" === ts,
        [tr, tl] = (0, a.useState)(),
        ta = null == ti ? (tr ?? tt?.expires_at) : void 0,
        [to, tu] = (0, a.useState)()
      ;((0, a.useEffect)(() => {
        if (null == ta) return
        let e = window.setTimeout(
          () => {
            ew.hasPendingStart() || tu(ta)
          },
          Math.max(0, Date.parse(ta) - Date.now()),
        )
        return () => window.clearTimeout(e)
      }, [ta, ew]),
        W[54] !== eM ? ((k = eM ?? {}), (W[54] = eM), (W[55] = k)) : (k = W[55]))
      let { draft: tc, step: td, acceptedSession: tf } = k,
        th = tc ?? e9,
        tp =
          eN ??
          (null == eM && "review" === e8 && null != th
            ? { draft: th, acceptedRevision: e4?.session?.accepted_revision, acceptedSession: tt }
            : null),
        tm = tp?.draft,
        tv = tm ?? th,
        ty = (0, tx.L7)((tv ?? V)?.shopifyAppFunnel?.id),
        t_ = ty ?? B,
        tj = null == eJ && (null != eV || (null == eN && te))
      function tA(e) {
        ew.throwIfAborted()
        let t = e.creation
        if (null == t) return
        let i = t.business_profile_id,
          { id: s, method: n } = ew.pending()?.draft.shopifyAppFunnel ?? {},
          r = (0, tx.L7)(s) ?? ty
        if (!t.is_draft && "cancelled" !== t.status && "rejected" !== t.status) {
          let e = !0 === t.published ? "published" : "unpublished"
          ;(0, tx.Q1)(ep, s, {
            stage: "creation_submitted",
            method: n,
            disposition: t.canonical_target?.disposition === "existing_profile" ? "existing_profile" : e,
          })
        }
        if (
          (ev.setQueryData(["business-profiles", z, "creation", $, i], e),
          ev.invalidateQueries({ queryKey: ["business-profiles", z, "creations", $] }),
          (eU.current = !0),
          null == (0, io.jp)(t))
        ) {
          let e = ew.pending()
          ;(ew.clear(),
            e?.draft.shopifyRouting != null && ew.savePending({ ...e.draft, profileId: i }, "review"),
            null == r ? eo(i) : eo(i, void 0, r))
          return
        }
        null == r &&
          ex.recordProfile({ accountId: z, userId: $ }, ew.acquisitionJourneyId() ?? B, i, (e) => (0, m.c)(ep, e))
      }
      let tS = function (e) {
        return eW
          ? Promise.resolve()
          : (eH(null),
            eG(null),
            eL(!0),
            ew
              .submit(e)
              .then((e) => {
                ;(tA(e), eR(e))
              })
              .catch(async (e) => {
                if ((0, tw.er)(e)) return void eO(!0)
                if ((0, e3.$B)(e))
                  try {
                    let e = await ew.read()
                    if ((ew.throwIfAborted(), null == e.session)) return void eG("error")
                    let t = e.session,
                      {
                        shopifyAppFunnel: i,
                        shopifyRouting: s,
                        interactionTypes: n,
                        skippedPolicyFields: r,
                      } = ew.pending()?.draft ?? {},
                      l = {
                        ...iC(t),
                        interactionTypes: n,
                        skippedPolicyFields: r,
                        shopifyRouting: s,
                        shopifyAppFunnel:
                          null == i ? void 0 : { ...i, method: (0, tx.EL)(t, t.details.values.website) },
                      }
                    ;(ev.setQueryData(e5.queryKey, { response: e, draft: l, step: "review", revisionChanged: !0 }),
                      ew.savePending(l, "review"),
                      eD({ draft: l, acceptedRevision: t.accepted_revision, acceptedSession: t }),
                      eG("reviewChanged"))
                  } catch (e) {
                    eG((0, e3.y5)(e))
                  }
                else {
                  let t = (0, tb.k)(e)
                  if (null != t) {
                    let e = ew.pending()
                    ;(null != e && ew.savePending(e.draft, "address"), eH(t))
                  } else {
                    let t = (0, e3.y5)(e),
                      i = ew.pending()
                    ;("alreadySubmitted" === t && null != i && ew.savePending(i.draft, "returns"), eG(t))
                  }
                }
              })
              .finally(() => eL(!1)))
      }
      W[56] !== eW || W[57] !== ei || W[58] !== ew
        ? ((E = function (e) {
            return !eW && (ew.hasPendingSubmission() || ew.clear(), (eU.current = !0), (void 0 === e || e) && ei(), !0)
          }),
          (W[56] = eW),
          (W[57] = ei),
          (W[58] = ew),
          (W[59] = E))
        : (E = W[59])
      let tC = E
      if (e7) return (0, s.jsx)(s.Fragment, {})
      if (ez || (0, tw.er)(e2.error)) {
        let e = tv ?? ew.pending()?.draft ?? V
        return (0, s.jsxs)(s.Fragment, {
          children: [
            (0, s.jsx)(em.IN, {
              flow: "create",
              screen: "protected_website",
              journeyId: t_,
              businessType: e?.businessType,
            }),
            (0, s.jsx)(eS.ProtectedProfileClaimSupport, {
              businessName: e?.name ?? J,
              businessProfileId: ti?.business_profile_id,
              websiteUrl: e?.values.website,
              email: null,
              onClose: ei,
            }),
          ],
        })
      }
      if (null != ti) {
        let e, t, i, n, r, l
        return (
          W[60] !== ti ? ((e = null != (0, io.jp)(ti) ? ti : void 0), (W[60] = ti), (W[61] = e)) : (e = W[61]),
          W[62] !== ew ? ((t = ew.pending()?.draft.shopifyRouting), (W[62] = ew), (W[63] = t)) : (t = W[63]),
          W[64] !== eo || W[65] !== ty
            ? ((i = null == ty ? eo : (e, t) => eo(e, t, ty)), (W[64] = eo), (W[65] = ty), (W[66] = i))
            : (i = W[66]),
          W[67] !== ei || W[68] !== ew
            ? ((n = () => {
                ;(ew.clear(), ei())
              }),
              (W[67] = ei),
              (W[68] = ew),
              (W[69] = n))
            : (n = W[69]),
          W[70] !== eu || W[71] !== ew
            ? ((r = (e, t, ...i) => {
                ;(ew.pending()?.draft.shopifyRouting == null && ew.clear(), eu(e, t, ...i))
              }),
              (W[70] = eu),
              (W[71] = ew),
              (W[72] = r))
            : (r = W[72]),
          W[73] !== ew || W[74] !== tl
            ? ((l = (e, t) => {
                ;(ew.clear(),
                  ew.savePending({ ...e, profileId: void 0 }, t),
                  eR(void 0),
                  tl(void 0),
                  eT({ draft: { ...e, profileId: void 0 }, step: t }),
                  eC(iS))
              }),
              (W[73] = ew),
              (W[74] = tl),
              (W[75] = l))
            : (l = W[75]),
          (0, s.jsx)(ip, {
            confirmedWorkspaceId: null != eN ? ek : void 0,
            smartCreation: ec,
            acquisitionJourneyId: t_,
            accountId: z,
            userId: $,
            profileId: ti.business_profile_id,
            completedCreation: e,
            draft: null,
            skippedPolicyFields: tm?.skippedPolicyFields ?? ew.pending()?.draft.skippedPolicyFields,
            shopifyRouting: t,
            onPublishedCreation: et,
            contactVerificationEnabled: !0,
            onPersist: i,
            onCancel: n,
            onComplete: r,
            onEdit: l,
          })
        )
      }
      if (tn || (null != ta && to === ta)) {
        let e, t, i, n, r, l, a, o, u, d
        W[76] !== tn || W[77] !== ew
          ? ((e = function () {
              return tn || !ew.hasRecoverableSubmission()
            }),
            (W[76] = tn),
            (W[77] = ew),
            (W[78] = e))
          : (e = W[78])
        let f = e,
          h = f()
        W[79] !== h
          ? ((t = h
              ? {
                  title: (0, s.jsx)(c.A, {
                    id: "businessProfiles.creation.lostDraft.title",
                    defaultMessage: "Something went wrong",
                  }),
                  description: (0, s.jsx)(c.A, {
                    id: "businessProfiles.creation.lostDraft.description",
                    defaultMessage:
                      "Your progress wasn\u2019t saved. We\u2019re sorry, but you\u2019ll need to start over to submit your business for review.",
                  }),
                  action: (0, s.jsx)(c.A, {
                    id: "businessProfiles.creation.lostDraft.restart",
                    defaultMessage: "Start over",
                  }),
                }
              : {
                  title: (0, s.jsx)(c.A, { ...eQ.W.sessionExpired }),
                  description: (0, s.jsx)(c.A, { ...eQ.W.reloadHelp }),
                  action: (0, s.jsx)(c.A, { ...eQ.W.reloadPage }),
                }),
            (W[79] = h),
            (W[80] = t))
          : (t = W[80])
        let p = t
        return (
          W[81] !== p.title
            ? ((i = (0, s.jsx)(F.c7, { title: (0, s.jsx)(T.L3, { children: p.title }) })),
              (W[81] = p.title),
              (W[82] = i))
            : (i = W[82]),
          W[83] !== p.description
            ? ((n = (0, s.jsx)(T.rr, { children: p.description })), (W[83] = p.description), (W[84] = n))
            : (n = W[84]),
          W[85] !== i || W[86] !== n
            ? ((r = (0, s.jsxs)(F.OO, { children: [i, n] })), (W[85] = i), (W[86] = n), (W[87] = r))
            : (r = W[87]),
          W[88] !== J || W[89] !== ew || W[90] !== f
            ? ((l = () => {
                if (f()) {
                  let e = ew.pending()?.draft.name || J
                  ;(ew.clear(void 0, { restartingExpiredDraft: !0 }), ew.savePending((0, U.vm)(e, !0), "type"))
                }
                window.location.reload()
              }),
              (W[88] = J),
              (W[89] = ew),
              (W[90] = f),
              (W[91] = l))
            : (l = W[91]),
          W[92] !== p.action || W[93] !== l
            ? ((a = (0, s.jsx)(b.$, { onClick: l, children: p.action })), (W[92] = p.action), (W[93] = l), (W[94] = a))
            : (a = W[94]),
          W[95] !== h || W[96] !== ew || W[97] !== f
            ? ((o =
                h &&
                (0, s.jsx)(b.z, {
                  to: "/",
                  color: "secondary",
                  onClick: () => {
                    f() && ew.clear()
                  },
                  children: (0, s.jsx)(c.A, { ...eQ.W.backToChat }),
                })),
              (W[95] = h),
              (W[96] = ew),
              (W[97] = f),
              (W[98] = o))
            : (o = W[98]),
          W[99] !== a || W[100] !== o
            ? ((u = (0, s.jsxs)(F.Es, { children: [a, o] })), (W[99] = a), (W[100] = o), (W[101] = u))
            : (u = W[101]),
          W[102] !== r || W[103] !== u
            ? ((d = (0, s.jsxs)(F.R4, { children: [r, u] })), (W[102] = r), (W[103] = u), (W[104] = d))
            : (d = W[104]),
          (0, s.jsxs)(T.lG, {
            open: !0,
            showDialogClose: !1,
            shouldIgnoreClickOutside: !0,
            children: [
              (0, s.jsx)(em.IN, {
                flow: "create",
                screen: "session_expired",
                journeyId: t_,
                businessType: tv?.businessType,
              }),
              d,
            ],
          })
        )
      }
      if (null != tm && tj && "alreadySubmitted" !== eV) {
        var tI
        let e, t, i, n, r
        return (
          (tI = tm),
          (t = (e = (0, U.fC)(tI, ec)) ? "hours" : ((0, U.Cu)(tI, ec).at(-1) ?? "category")),
          (i = () => {
            ;(ew.savePending(tI, t),
              eT({ draft: tI, step: t, acceptedSession: tp?.acceptedSession }),
              eD(null),
              eG(null))
          }),
          (n = (0, U.l4)(tI, ec)),
          (r = !ew.hasPendingSubmission() && (e || ("returns" === t && !n && null != tI.values.hours))),
          (0, s.jsxs)(tg.t, {
            manager: (0, U.Gk)(tI, n),
            stepKey: "verify",
            contentLayout: "summary",
            cancelButtonRef: eK,
            busy: eW,
            title: (0, s.jsx)(c.A, { ...eQ.W.submitFailureTitle }),
            onCancel: () => {
              eW || (ew.hasPendingSubmission() ? tC() : eq(!0))
            },
            children: [
              (0, s.jsx)(em.IN, {
                flow: "create",
                screen: "submit_failed",
                journeyId: t_,
                businessType: tI.businessType,
              }),
              (0, s.jsx)(eb.L, {
                discardCreation: !0,
                dirty: eW || !ew.hasPendingSubmission(),
                busy: eW,
                blockSearchChanges: !0,
                allowNavigation: () => eU.current,
                onDiscard: () => tC(!1),
                onNavigationDiscard: en,
              }),
              (0, s.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, s.jsx)(c.A, { ...eQ.W[eV ?? "reviewChanged"] }),
              }),
              (0, s.jsxs)("div", {
                className: "flex flex-wrap items-center gap-2",
                children: [
                  (0, s.jsx)(b.$, {
                    color: "outlineGhost",
                    size: "formAction",
                    disabled: eW || ew.hasPendingSubmission(),
                    onClick: i,
                    children: (0, s.jsx)(c.A, { ...eQ.W.back }),
                  }),
                  (0, s.jsx)(eE.C, {
                    size: "formAction",
                    pending: eW,
                    disabled: eW || "personaConfiguration" === eV,
                    onClick: r ? i : () => void tS(tp?.acceptedRevision),
                    children: (0, s.jsx)(c.A, { ...eQ.W.retry }),
                  }),
                ],
              }),
              e$
                ? (0, s.jsx)(O.C, {
                    kind: "discard",
                    busy: eW,
                    onClose: () => eq(!1),
                    onConfirm: () => tC(),
                    contentProps: {
                      onCloseAutoFocus: (e) => {
                        null != eK.current && (e.preventDefault(), eK.current.focus({ preventScroll: !0 }))
                      },
                    },
                  })
                : null,
            ],
          })
        )
      }
      let tk = 0 === e_ && e2.isPending ? eX : void 0,
        tE = tv ?? tk
      if ("workspaceUnavailable" === ts && ew.hasPendingStart()) {
        let e, t
        return (
          W[105] !== eZ || W[106] !== ew
            ? ((e = () => {
                let e = ew.pending()
                ;(ew.clear(), ew.savePending({ ...eZ(e?.draft), workspaceId: null }, e?.step ?? "type"), eC(iA))
              }),
              (W[105] = eZ),
              (W[106] = ew),
              (W[107] = e))
            : (e = W[107]),
          W[108] !== eW || W[109] !== ef || W[110] !== e
            ? ((t = (0, s.jsx)(O.C, {
                kind: "workspaceUnavailable",
                workspaceSurface: "create",
                busy: eW,
                onClose: ef,
                onConfirm: e,
              })),
              (W[108] = eW),
              (W[109] = ef),
              (W[110] = e),
              (W[111] = t))
            : (t = W[111]),
          t
        )
      }
      if (null == tE) {
        let e, t, i, n, r, l, a, o, u, d
        if (!e2.isError) {
          let e, t, i
          return (
            W[112] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(c.A, { ...i_.v.business })), (W[112] = e))
              : (e = W[112]),
            W[113] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)(q.Bz, { variant: "form" })), (W[113] = t))
              : (t = W[113]),
            W[114] !== ei
              ? ((i = (0, s.jsx)(tg.t, { manager: null, stepKey: "loading", title: e, onCancel: ei, children: t })),
                (W[114] = ei),
                (W[115] = i))
              : (i = W[115]),
            i
          )
        }
        let f = "personaConfiguration" === ts ? eQ.W.personaConfiguration : eQ.W.error
        W[116] !== ew
          ? ((e = ew.isNameFirst() && !ew.hasPendingSubmission()), (W[116] = ew), (W[117] = e))
          : (e = W[117])
        let h = e,
          p = h ? eQ.W.changeName : eQ.W.backToChat
        ;(W[118] !== t_
          ? ((t = (0, s.jsx)(em.IN, { flow: "create", screen: "restore_failed", journeyId: t_ })),
            (W[118] = t_),
            (W[119] = t))
          : (t = W[119]),
          W[120] !== f
            ? ((i = (0, s.jsx)("p", { role: "alert", children: (0, s.jsx)(c.A, { ...f }) })),
              (W[120] = f),
              (W[121] = i))
            : (i = W[121]))
        let m = "personaConfiguration" === ts
        return (
          W[122] !== e2 ? ((n = () => void e2.refetch()), (W[122] = e2), (W[123] = n)) : (n = W[123]),
          W[124] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, s.jsx)(c.A, { ...eQ.W.retry })), (W[124] = r))
            : (r = W[124]),
          W[125] !== m || W[126] !== n
            ? ((l = (0, s.jsx)(b.$, { disabled: m, onClick: n, children: r })),
              (W[125] = m),
              (W[126] = n),
              (W[127] = l))
            : (l = W[127]),
          W[128] !== h || W[129] !== ei || W[130] !== ew
            ? ((a = () => {
                ;(h && ew.clear(), ei())
              }),
              (W[128] = h),
              (W[129] = ei),
              (W[130] = ew),
              (W[131] = a))
            : (a = W[131]),
          W[132] !== p ? ((o = (0, s.jsx)(c.A, { ...p })), (W[132] = p), (W[133] = o)) : (o = W[133]),
          W[134] !== a || W[135] !== o
            ? ((u = (0, s.jsx)(b.$, { color: "secondary", onClick: a, children: o })),
              (W[134] = a),
              (W[135] = o),
              (W[136] = u))
            : (u = W[136]),
          W[137] !== t || W[138] !== i || W[139] !== l || W[140] !== u
            ? ((d = (0, s.jsxs)("div", {
                className: "mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-5 py-8",
                children: [t, i, l, u],
              })),
              (W[137] = t),
              (W[138] = i),
              (W[139] = l),
              (W[140] = u),
              (W[141] = d))
            : (d = W[141]),
          d
        )
      }
      let tP = "alreadySubmitted" === eV ? "duplicate" : (eJ ?? e_),
        tN = "alreadySubmitted" === eV,
        tF = eY && tt?.shopify_local_creation_admitted !== !0 ? e1 : void 0,
        tR = null == tk ? void 0 : async () => (await ev.ensureQueryData(e5)).response
      W[142] === Symbol.for("react.memo_cache_sentinel") ? ((P = () => eU.current), (W[142] = P)) : (P = W[142])
      let tW = !eI && (null == H || eY) && null == eM
      W[143] !== td || W[144] !== tE || W[145] !== eJ || W[146] !== e8 || W[147] !== tm || W[148] !== ec
        ? ((N = null != eJ ? "address" : (td ?? (null != tm || "review" === e8 ? (0, U.Cu)(tE, ec).at(-1) : e8))),
          (W[143] = td),
          (W[144] = tE),
          (W[145] = eJ),
          (W[146] = e8),
          (W[147] = tm),
          (W[148] = ec),
          (W[149] = N))
        : (N = W[149])
      let tL = tf ?? tp?.acceptedSession ?? tt
      return (
        W[150] === Symbol.for("react.memo_cache_sentinel") ? ((D = () => eG("expired")), (W[150] = D)) : (D = W[150]),
        W[151] !== ew || W[152] !== tS
          ? ((M = (e, t, i, s) => {
              ;(ew.savePending(e, "review"), eD({ draft: e, acceptedRevision: t, acceptedSession: s }), eT(null), tS(t))
            }),
            (W[151] = ew),
            (W[152] = tS),
            (W[153] = M))
          : (M = W[153]),
        W[154] !== z ||
        W[155] !== eW ||
        W[156] !== tE ||
        W[157] !== t_ ||
        W[158] !== eJ ||
        W[159] !== ei ||
        W[160] !== en ||
        W[161] !== ef ||
        W[162] !== ew ||
        W[163] !== tl ||
        W[164] !== ec ||
        W[165] !== tP ||
        W[166] !== tN ||
        W[167] !== tF ||
        W[168] !== tR ||
        W[169] !== tW ||
        W[170] !== N ||
        W[171] !== tL ||
        W[172] !== M
          ? ((R = (0, s.jsx)(
              t6,
              {
                onWorkspaceSelected: eP,
                smartCreation: ec,
                acquisitionJourneyId: t_,
                initialDuplicateSubmission: tN,
                initialLocalFailure: eJ,
                accountId: z,
                contactVerificationEnabled: !0,
                name: tE.name,
                submitting: eW,
                startReplacement: tF,
                waitForNameScreening: tR,
                allowNavigation: P,
                initialDraft: tE,
                checkLocalAdmission: tW,
                initialStep: N,
                temporarySession: ew,
                initialSession: tL,
                onSessionDeadline: tl,
                onExpired: D,
                onCancel: ei,
                onSaveAndExit: ef,
                onNavigationDiscard: en,
                onReview: M,
              },
              tP,
            )),
            (W[154] = z),
            (W[155] = eW),
            (W[156] = tE),
            (W[157] = t_),
            (W[158] = eJ),
            (W[159] = ei),
            (W[160] = en),
            (W[161] = ef),
            (W[162] = ew),
            (W[163] = tl),
            (W[164] = ec),
            (W[165] = tP),
            (W[166] = tN),
            (W[167] = tF),
            (W[168] = tR),
            (W[169] = tW),
            (W[170] = N),
            (W[171] = tL),
            (W[172] = M),
            (W[173] = R))
          : (R = W[173]),
        R
      )
    }
    function iA(e) {
      return e + 1
    }
    function iS(e) {
      return e + 1
    }
    function iC(e) {
      return {
        ...(0, U.j9)(e),
        savedEcommerceHours: "ecommerce" === e.details.business_type ? (e.details.values.hours ?? void 0) : void 0,
        contactVerificationRequired: !0,
      }
    }
    function iI(e, t) {
      return "local_business" === e.businessType && !!e.values.address && (0, e3.wZ)(t, "address", e.values.address)
    }
    function ik(e) {
      let t,
        i,
        r = (0, n.c)(13),
        l =
          e.creationPrefill?.resumeProfileId != null && e.creationPrefill.resumeProfileId !== e.profileId
            ? void 0
            : e.creationPrefill
      r[0] !== l ||
      r[1] !== e.accountId ||
      r[2] !== e.newEntry ||
      r[3] !== e.profileId ||
      r[4] !== e.recheckPrivateAccess ||
      r[5] !== e.resumeDraftId ||
      r[6] !== e.userId
        ? ((t = () => {
            if (null == e.recheckPrivateAccess) return !1
            let t = (0, e3.vC)(e.accountId, e.userId, void 0, e.resumeDraftId)
            if (!t.hasRestorableAttempt()) return !1
            let i = t.pending(),
              s = i?.draft.shopifyRouting
            return (
              !e.newEntry ||
              null != e.profileId ||
              t.hasRecoverableSubmission() ||
              (null != l &&
                ((s?.shopGid === l.shopify_shop_gid && s.shopDomain === l.myshopify_domain) ||
                  (i?.step === "review" && null == i.draft.profileId)))
            )
          }),
          (r[0] = l),
          (r[1] = e.accountId),
          (r[2] = e.newEntry),
          (r[3] = e.profileId),
          (r[4] = e.recheckPrivateAccess),
          (r[5] = e.resumeDraftId),
          (r[6] = e.userId),
          (r[7] = t))
        : (t = r[7])
      let [o] = (0, a.useState)(t),
        u = null == e.recheckPrivateAccess ? "authorized" : "public"
      return (
        r[8] !== l || r[9] !== e || r[10] !== o || r[11] !== u
          ? ((i = (0, s.jsx)(iE, { ...e, creationPrefill: l, protectedRecovery: o }, u)),
            (r[8] = l),
            (r[9] = e),
            (r[10] = o),
            (r[11] = u),
            (r[12] = i))
          : (i = r[12]),
        i
      )
    }
    function iE(e) {
      let t,
        i,
        r,
        o,
        u,
        c,
        d,
        f,
        h,
        p,
        m,
        g,
        b,
        v,
        y,
        x,
        w,
        _,
        j,
        A,
        I,
        k,
        E,
        P,
        N = (0, n.c)(151),
        {
          acquisitionJourneyId: D,
          accountId: M,
          userId: T,
          resumeDraftId: F,
          name: R,
          profileId: W,
          newEntry: L,
          entryAdmitted: B,
          entryFallback: $,
          onWaitlistDone: q,
          recheckPrivateAccess: K,
          creationPrefill: H,
          onPublishedCreation: V,
          onCancel: G,
          onNavigationDiscard: Q,
          onPersist: Z,
          onRestart: X,
          onComplete: Y,
          protectedRecovery: ee,
        } = e,
        et = void 0 !== L && L,
        ei = (0, l._U)(S.JW, "4046009702")
      N[0] !== M || N[1] !== F || N[2] !== T
        ? ((t = () => (0, e3.vC)(M, T, void 0, F)), (N[0] = M), (N[1] = F), (N[2] = T), (N[3] = t))
        : (t = N[3])
      let es = t
      N[4] !== es || N[5] !== ee || N[6] !== K
        ? ((o = es()),
          (r = ee && null != K),
          (i = null == K ? o.pending() : null),
          (u = null == K && o.hasPendingSession()),
          (N[4] = es),
          (N[5] = ee),
          (N[6] = K),
          (N[7] = i),
          (N[8] = r),
          (N[9] = o),
          (N[10] = u))
        : ((i = N[7]), (r = N[8]), (o = N[9]), (u = N[10]))
      let en = u,
        er = en || null != i,
        el = i?.step,
        ea = i?.draft.profileId,
        eo = H?.shopify_local_creation_session_id
      N[11] !== es
        ? ((c = function () {
            let e = es(),
              t = e.pending()
            return e.hasRecoverableSubmission() || (t?.step === "review" && null == t.draft.profileId)
          }),
          (N[11] = es),
          (N[12] = c))
        : (c = N[12])
      let eu = c
      N[13] !== H ||
      N[14] !== er ||
      N[15] !== W ||
      N[16] !== eo ||
      N[17] !== eu ||
      N[18] !== i ||
      N[19] !== ea ||
      N[20] !== K ||
      N[21] !== o
        ? ((d = () => {
            if (null == H || null != K) return "incoming"
            if (null != eo && null == W)
              return eu() ? "existing" : o.isCurrentSession(eo) ? "matching" : er ? "confirm" : "incoming"
            let e = i?.draft.shopifyRouting
            return e?.shopGid === H.shopify_shop_gid && e.shopDomain === H.myshopify_domain && (null == W || ea === W)
              ? "matching"
              : eu()
                ? "existing"
                : (null == W || H.resumeProfileId !== W || er) && (null != W || er)
                  ? "confirm"
                  : "incoming"
          }),
          (N[13] = H),
          (N[14] = er),
          (N[15] = W),
          (N[16] = eo),
          (N[17] = eu),
          (N[18] = i),
          (N[19] = ea),
          (N[20] = K),
          (N[21] = o),
          (N[22] = d))
        : (d = N[22])
      let [ec, ed] = (0, a.useState)(d)
      N[23] !== H || N[24] !== W || N[25] !== et || N[26] !== i || N[27] !== ec
        ? ((f =
            (0, C.E)(ec, "matching", "existing") || (!et && null == H && null == W && i?.draft.workspaceId != null)),
          (N[23] = H),
          (N[24] = W),
          (N[25] = et),
          (N[26] = i),
          (N[27] = ec),
          (N[28] = f))
        : (f = N[28])
      let ef = f,
        eh = "existing" === ec ? null : W,
        ep = null != H && "existing" === ec,
        em = ef ? i?.draft : void 0,
        eg = em?.name,
        eb = "matching" === ec ? H?.appFunnelId : void 0,
        ev = ef && "review" !== el ? el : void 0,
        ey = ef && "review" === el && !en,
        [ex, ew] = (0, a.useState)(null),
        [e_, ej] = (0, a.useState)()
      N[29] !== ey || N[30] !== eb || N[31] !== em
        ? ((h = ey && null != em ? (0, U.Tu)(em, eb) : null), (N[29] = ey), (N[30] = eb), (N[31] = em), (N[32] = h))
        : (h = N[32])
      let [eA, eS] = (0, a.useState)(h),
        [eC, eI] = (0, a.useState)(ey ? (ea ?? null) : null)
      N[33] !== ei || N[34] !== H || N[35] !== R || N[36] !== em || N[37] !== ec
        ? ((p =
            em ??
            (null == H || "incoming" !== ec
              ? void 0
              : {
                  ...(0, U.vm)(R, ei),
                  values: { website: H.website },
                  shopifyAppFunnel: null == H.appFunnelId ? void 0 : { id: H.appFunnelId },
                  shopifyRouting: { shopGid: H.shopify_shop_gid, shopDomain: H.myshopify_domain },
                })),
          (N[33] = ei),
          (N[34] = H),
          (N[35] = R),
          (N[36] = em),
          (N[37] = ec),
          (N[38] = p))
        : (p = N[38])
      let ek = p,
        eE =
          (null != eh && i?.draft.profileId === eh ? i.draft.shopifyAppFunnel?.id : void 0) ??
          eb ??
          ek?.shopifyAppFunnel?.id
      N[39] !== eE ? ((m = (0, tx.L7)(eE)), (N[39] = eE), (N[40] = m)) : (m = N[40])
      let eP = m
      N[41] !== D || N[42] !== ef || N[43] !== o || N[44] !== eP
        ? ((g = eP ?? (ef ? o.acquisitionJourneyId() : void 0) ?? D),
          (N[41] = D),
          (N[42] = ef),
          (N[43] = o),
          (N[44] = eP),
          (N[45] = g))
        : (g = N[45])
      let eN = g
      N[46] !== Z || N[47] !== eP
        ? ((b = (e, t) => {
            null == eP ? Z(e, t) : Z(e, t, eP)
          }),
          (N[46] = Z),
          (N[47] = eP),
          (N[48] = b))
        : (b = N[48])
      let eD = b
      N[49] !== er ||
      N[50] !== en ||
      N[51] !== et ||
      N[52] !== ea ||
      N[53] !== el ||
      N[54] !== ee ||
      N[55] !== ef ||
      N[56] !== o ||
      N[57] !== ec
        ? ((v =
            (!et || ef) &&
            !(ee && "matching" === ec) &&
            er &&
            (!en || o.hasPendingStart()) &&
            null == ea &&
            "review" !== el),
          (N[49] = er),
          (N[50] = en),
          (N[51] = et),
          (N[52] = ea),
          (N[53] = el),
          (N[54] = ee),
          (N[55] = ef),
          (N[56] = o),
          (N[57] = ec),
          (N[58] = v))
        : (v = N[58])
      let eM = v
      N[59] !== ex ||
      N[60] !== et ||
      N[61] !== eh ||
      N[62] !== r ||
      N[63] !== eM ||
      N[64] !== eA ||
      N[65] !== o ||
      N[66] !== ec
        ? ((y =
            ((et && "incoming" === ec) || eM) &&
            !r &&
            null == eh &&
            null == ex &&
            null == eA &&
            !o.hasRecoverableSubmission()),
          (N[59] = ex),
          (N[60] = et),
          (N[61] = eh),
          (N[62] = r),
          (N[63] = eM),
          (N[64] = eA),
          (N[65] = o),
          (N[66] = ec),
          (N[67] = y))
        : (y = N[67])
      let eT = y
      N[68] !== ei ||
      N[69] !== H?.resumeProfileId ||
      N[70] !== H?.shop_name ||
      N[71] !== es ||
      N[72] !== W ||
      N[73] !== eo ||
      N[74] !== X
        ? ((x = function () {
            let e = null != W && H?.resumeProfileId === W ? W : void 0
            ;(((ei || null != eo) && null == e) || es().clear(), ew(null), eS(null), eI(null), ed("incoming"))
            let t = H?.shop_name ?? ""
            null != e ? X(t, !0, e) : X(t, !0)
          }),
          (N[68] = ei),
          (N[69] = H?.resumeProfileId),
          (N[70] = H?.shop_name),
          (N[71] = es),
          (N[72] = W),
          (N[73] = eo),
          (N[74] = X),
          (N[75] = x))
        : (x = N[75])
      let eF = x
      N[76] !== es
        ? ((w = function () {
            let e = es(),
              t = e.pending()
            ;(t?.step !== "review" || e.hasPendingSession() || (eS(t.draft), eI(t.draft.profileId ?? null)),
              ed("existing"))
          }),
          (N[76] = es),
          (N[77] = w))
        : (w = N[77])
      let eR = w
      N[78] !== es || N[79] !== ep || N[80] !== eu || N[81] !== G || N[82] !== eF
        ? ((_ = function () {
            let e = es(),
              t = e.pending()
            !ep || e.hasRecoverableSubmission() || e.hasPendingSession() || (null != t && null == t.draft.profileId)
              ? G(ep || eu())
              : eF()
          }),
          (N[78] = es),
          (N[79] = ep),
          (N[80] = eu),
          (N[81] = G),
          (N[82] = eF),
          (N[83] = _))
        : (_ = N[83])
      let eW = _
      N[84] !== es || N[85] !== ep || N[86] !== G || N[87] !== eF
        ? ((j = function () {
            ep && !es().hasRecoverableSubmission() ? eF() : G(ep)
          }),
          (N[84] = es),
          (N[85] = ep),
          (N[86] = G),
          (N[87] = eF),
          (N[88] = j))
        : (j = N[88])
      let eL = j
      N[89] !== M ||
      N[90] !== D ||
      N[91] !== eT ||
      N[92] !== eW ||
      N[93] !== e_ ||
      N[94] !== ei ||
      N[95] !== H ||
      N[96] !== es ||
      N[97] !== eL ||
      N[98] !== ex ||
      N[99] !== ek ||
      N[100] !== en ||
      N[101] !== ep ||
      N[102] !== eo ||
      N[103] !== eN ||
      N[104] !== eR ||
      N[105] !== eC ||
      N[106] !== R ||
      N[107] !== eu ||
      N[108] !== et ||
      N[109] !== G ||
      N[110] !== Y ||
      N[111] !== Q ||
      N[112] !== Z ||
      N[113] !== V ||
      N[114] !== X ||
      N[115] !== i ||
      N[116] !== eD ||
      N[117] !== eh ||
      N[118] !== r ||
      N[119] !== F ||
      N[120] !== ey ||
      N[121] !== ef ||
      N[122] !== eb ||
      N[123] !== eA ||
      N[124] !== eg ||
      N[125] !== ev ||
      N[126] !== o ||
      N[127] !== ec ||
      N[128] !== eF ||
      N[129] !== T
        ? ((A = function (e) {
            if ("confirm" === ec)
              return (0, s.jsx)(O.C, {
                kind: "discard",
                busy: !1,
                onClose: eR,
                onConfirm: () => {
                  eu() ? eR() : eF()
                },
              })
            let t = null != eh && i?.draft.profileId === eh ? i.draft.shopifyRouting : void 0,
              n = r || "incoming" !== ec ? void 0 : eo
            if (
              (ei || null != n || o.hasRecoverableSubmission() || (ef && en)) &&
              !ey &&
              null == eh &&
              ex?.draft.profileId == null
            )
              return (0, s.jsx)(
                ij,
                {
                  smartCreation: e,
                  acquisitionJourneyId: D,
                  accountId: M,
                  userId: T,
                  resumeDraftId: F,
                  name: eg ?? (ep ? "" : R),
                  initialDraft:
                    ex?.draft ??
                    (et && !r && !ef && o.hasRestorableAttempt() && !o.hasRecoverableSubmission()
                      ? (ek ?? (0, U.vm)(R, !0))
                      : void 0),
                  fallbackDraft: ek,
                  resumedAppFunnelId: eb,
                  shopifyReturnId: "incoming" === ec ? H?.shopifyReturnId : void 0,
                  shopifyLocalCreationSessionId: n,
                  initialStep: ex?.step,
                  onStartDenied: () => G(!0),
                  onPublishedCreation: V,
                  onCancel: eW,
                  onSaveAndExit: () => G(!0, "hub"),
                  onNavigationDiscard: Q,
                  onPersist: Z,
                  onComplete: Y,
                },
                JSON.stringify([M, T, ec, F, n]),
              )
            let l = null != eA && (null == eh || eh === eC)
            if (null != eh || null != eA) {
              let i = (l ? eA?.shopifyRouting : void 0) ?? t,
                n = null != eh && H?.resumeProfileId === eh ? H : void 0,
                r = null == n ? void 0 : { shopGid: n.shopify_shop_gid, shopDomain: n.myshopify_domain },
                a =
                  null != n && null == i && null != V
                    ? async (e, t, i) => {
                        i()
                        let s = URL.parse((0, U.DX)(n.website)),
                          r = URL.parse((0, U.DX)(e.details.values.website ?? ""))
                        if (
                          e.business_profile_id !== eh ||
                          null == s ||
                          null == r ||
                          !["http:", "https:"].includes(r.protocol) ||
                          r.hostname.replace(/\.$/, "") !== s.hostname.replace(/\.$/, "")
                        )
                          throw Error("Shopify creation website changed")
                        await V(e, t, i)
                      }
                    : V
              return (0, s.jsx)(
                ip,
                {
                  confirmedWorkspaceId: l ? e_ : void 0,
                  smartCreation: e,
                  acquisitionJourneyId: eN,
                  accountId: M,
                  contactVerificationEnabled: ei,
                  userId: T,
                  profileId: eh,
                  draft: l ? eA : null,
                  shopifyRouting: i ?? r,
                  onPublishedCreation: a,
                  onPersist: (e, t) => {
                    if (l && eA?.shopifyRouting != null) {
                      let t = es()
                      ;(t.pending(), t.savePending({ ...eA, profileId: e }, "review"))
                    }
                    ;(l && eI(e), eD(e, t))
                  },
                  onKeepWorkspaceDraft: () => G(!0, "hub"),
                  onCancel: eW,
                  onComplete: Y,
                  onEdit: (e, t) => {
                    ;(ew({ draft: e, step: t }), eS(null), X(e.name))
                  },
                },
                l ? "local" : eh,
              )
            }
            return (0, s.jsx)(
              t6,
              {
                onWorkspaceSelected: ej,
                smartCreation: e,
                acquisitionJourneyId: eN,
                checkLocalAdmission: eT,
                accountId: M,
                contactVerificationEnabled: ei,
                name: eg ?? R,
                initialDraft: ex?.draft ?? (null == ek ? void 0 : (0, U.Tu)(ek, eb)),
                initialStep: ex?.step ?? ev,
                onKeepWorkspaceDraft: () => G(!0, "hub"),
                onCancel: eL,
                onNavigationDiscard: Q,
                onReview: (e) => {
                  if (null != e.shopifyRouting) {
                    let t = es()
                    ;(t.pending(), t.savePending(e, "review"))
                  }
                  eS(e)
                },
              },
              ec,
            )
          }),
          (N[89] = M),
          (N[90] = D),
          (N[91] = eT),
          (N[92] = eW),
          (N[93] = e_),
          (N[94] = ei),
          (N[95] = H),
          (N[96] = es),
          (N[97] = eL),
          (N[98] = ex),
          (N[99] = ek),
          (N[100] = en),
          (N[101] = ep),
          (N[102] = eo),
          (N[103] = eN),
          (N[104] = eR),
          (N[105] = eC),
          (N[106] = R),
          (N[107] = eu),
          (N[108] = et),
          (N[109] = G),
          (N[110] = Y),
          (N[111] = Q),
          (N[112] = Z),
          (N[113] = V),
          (N[114] = X),
          (N[115] = i),
          (N[116] = eD),
          (N[117] = eh),
          (N[118] = r),
          (N[119] = F),
          (N[120] = ey),
          (N[121] = ef),
          (N[122] = eb),
          (N[123] = eA),
          (N[124] = eg),
          (N[125] = ev),
          (N[126] = o),
          (N[127] = ec),
          (N[128] = eF),
          (N[129] = T),
          (N[130] = A))
        : (A = N[130])
      let eB = A,
        ez = "confirm" === ec ? "incoming" : ec,
        eO = eM ? (i?.draft.name ?? R) : R,
        eU = eT && !(void 0 !== B && B),
        e$ = r ? K : void 0
      return (
        N[131] !== G ? ((I = () => G(!0)), (N[131] = G), (N[132] = I)) : (I = N[132]),
        N[133] !== M || N[134] !== T
          ? ((k = JSON.stringify([M, T])), (N[133] = M), (N[134] = T), (N[135] = k))
          : (k = N[135]),
        N[136] !== eB || N[137] !== k
          ? ((E = (0, s.jsx)(J, { children: eB }, k)), (N[136] = eB), (N[137] = k), (N[138] = E))
          : (E = N[138]),
        N[139] !== M ||
        N[140] !== $ ||
        N[141] !== eN ||
        N[142] !== q ||
        N[143] !== ez ||
        N[144] !== eO ||
        N[145] !== eU ||
        N[146] !== e$ ||
        N[147] !== I ||
        N[148] !== E ||
        N[149] !== T
          ? ((P = (0, s.jsx)(
              z.d,
              {
                accountId: M,
                userId: T,
                interestType: "creation",
                funnelJourneyId: eN,
                businessName: eO,
                fallback: $,
                required: eU,
                onDone: q,
                verifyAccess: e$,
                onClose: I,
                children: E,
              },
              ez,
            )),
            (N[139] = M),
            (N[140] = $),
            (N[141] = eN),
            (N[142] = q),
            (N[143] = ez),
            (N[144] = eO),
            (N[145] = eU),
            (N[146] = e$),
            (N[147] = I),
            (N[148] = E),
            (N[149] = T),
            (N[150] = P))
          : (P = N[150]),
        P
      )
    }
    var iP = i("nlaw"),
      iN = i("aXWg"),
      iD = i("Qg7S"),
      iM = i("i4z1")
    let iT = "oai/apps/hasSeenBusinessProfileCreationOnboarding",
      iF = new WeakMap()
    function iR({ accountId: e, userId: t }) {
      return "business-hub:welcome:" + JSON.stringify([e, t])
    }
    function iW(e, t) {
      let i = iR(t)
      if (iF.get(e.node)?.has(i)) return !0
      try {
        return "1" === localStorage.getItem(i)
      } catch {
        return !1
      }
    }
    function iL(e) {
      let t,
        i,
        r,
        o,
        u,
        c,
        f,
        h = (0, n.c)(22),
        { accountId: p, userId: m, eligible: b, onShown: v, onReturnFocus: y } = e,
        x = (0, l.gh)(A.u),
        [w, _] = (0, a.useState)(!1),
        j = (0, l.Ul)(S.M9),
        C = (0, l.Ul)(iN.s),
        I = (0, l.Ul)(S.RS),
        [k] = (0, d.ok)()
      h[0] !== k ? ((t = (0, iM.Bl)(k)), (h[0] = k), (h[1] = t)) : (t = h[1])
      let E = !t,
        P = (0, a.useRef)(!1)
      if (
        (h[2] !== p || h[3] !== E || h[4] !== j || h[5] !== b || h[6] !== I || h[7] !== x || h[8] !== m || h[9] !== C
          ? ((i = () => {
              if (!b || !j || I || !C || P.current) return
              let e = () => {
                if (P.current || "Ready" !== j.loadingStatus) return
                if (iW(x, { accountId: p, userId: m })) {
                  P.current = !0
                  return
                }
                let { user: e } = j.getContext()
                e.userID !== m ||
                  e.custom?.account_id !== p ||
                  !(0, iD.z)(j) ||
                  ((P.current = !0),
                  (E && (0, iP.Y3)(p, m).length > 0) ||
                    (j.getLayer("3470806807").get("show_on_first_visit", !1) && _(!0)))
              }
              if ((e(), !P.current)) return (j.on("values_updated", e), () => j.off("values_updated", e))
            }),
            (r = [p, E, j, b, I, x, m, C]),
            (h[2] = p),
            (h[3] = E),
            (h[4] = j),
            (h[5] = b),
            (h[6] = I),
            (h[7] = x),
            (h[8] = m),
            (h[9] = C),
            (h[10] = i),
            (h[11] = r))
          : ((i = h[10]), (r = h[11])),
        (0, a.useLayoutEffect)(i, r),
        h[12] !== p || h[13] !== v || h[14] !== w || h[15] !== x || h[16] !== m
          ? ((o = () => {
              if (!(!w || iW(x, { accountId: p, userId: m }))) {
                let e = iR({ accountId: p, userId: m }),
                  t = iF.get(x.node) ?? new Set()
                ;(t.add(e), iF.set(x.node, t))
                try {
                  localStorage.setItem(e, "1")
                } catch {}
                ;(v?.(), (0, g.hs)(x, p, iT, { userId: m }).catch(iB))
              }
            }),
            (u = [p, v, w, x, m]),
            (h[12] = p),
            (h[13] = v),
            (h[14] = w),
            (h[15] = x),
            (h[16] = m),
            (h[17] = o),
            (h[18] = u))
          : ((o = h[17]), (u = h[18])),
        (0, a.useEffect)(o, u),
        !w)
      )
        return null
      h[19] === Symbol.for("react.memo_cache_sentinel") ? ((c = () => _(!1)), (h[19] = c)) : (c = h[19])
      let N = c
      return (
        h[20] !== y
          ? ((f = (0, s.jsx)(B, { creationEnabled: !0, open: !0, onClose: N, onContinue: N, onReturnFocus: y })),
            (h[20] = y),
            (h[21] = f))
          : (f = h[21]),
        f
      )
    }
    function iB() {
      return I.v.warning("Business Hub welcome acknowledgement failed")
    }
    var iz = i("Gnfq"),
      iO = i("meUz"),
      iU = i("Kwur")
    function i$(e) {
      return null != e.businessProfileId ? "profile:" + e.businessProfileId : "local:" + e.place.entity_lookup_id
    }
    let iq = {
      async search({ query: e, accountId: t, signal: i }) {
        i.throwIfAborted()
        let s = await iU.Request.safeGet("/chat/frontend/v1/business-profiles/search", {
          additionalHeaders: { "x-openai-use-sheep": "1", "ChatGPT-Account-ID": t, [iO.zBc]: t },
          signal: i,
          parameters: { query: { query: e, limit: 16, include_local: !0 } },
        })
        return (
          i.throwIfAborted(),
          (function (e, t, i) {
            let s = (e) => e.trim().replace(/\s+/g, " ").toLowerCase(),
              n = s(e),
              r = t.filter((e) => s(e.name) === n),
              l = t.filter((e) => s(e.name) !== n),
              a = new Set(t.map((e) => e.businessProfileId)),
              o = i.filter((e) => null == e.businessProfileId || !a.has(e.businessProfileId)),
              u = [...r]
            for (let e = 0; e < Math.max(l.length, o.length); e++) {
              let t = l[e],
                i = o[e]
              ;(null != t && u.push(t), null != i && u.push(i))
            }
            let c = new Set()
            return u
              .filter((e) => {
                let t = i$(e)
                return !c.has(t) && (c.add(t), !0)
              })
              .slice(0, 16)
          })(
            e,
            s.results.map((e) => {
              let t = s.local_results?.find((t) => t.business_profile_id === e.business_profile_id)
              return {
                canonicalId: e.canonical_id,
                businessProfileId: e.business_profile_id,
                name: e.display_name,
                kind: e.kind,
                scope: e.scope,
                businessType: "local_business" === e.business_type ? "local" : (e.business_type ?? void 0),
                address: e.display_address ?? void 0,
                website: e.website_url ?? t?.website_url ?? void 0,
                logoUrl: e.logo_url ?? void 0,
                protectionPlace:
                  null == t ? void 0 : { entity_lookup_id: t.entity_lookup_id, entity_key: t.entity_key },
              }
            }),
            (s.local_results ?? []).map((e) => {
              let t = {
                name: e.display_name,
                businessType: "ecommerce" === e.business_type ? "ecommerce" : "local",
                address: e.display_address ?? void 0,
                website: e.website_url ?? void 0,
                logoUrl: e.logo_url ?? void 0,
              }
              return null != e.business_profile_id
                ? {
                    ...t,
                    businessProfileId: e.business_profile_id,
                    protectionPlace: { entity_lookup_id: e.entity_lookup_id, entity_key: e.entity_key },
                  }
                : { ...t, place: e }
            }),
          )
        )
      },
    }
    var iK = i("SFAW"),
      iJ = i("NAwl")
    let iH = iJ.H - iJ.so,
      { desktop: iV, mobile: iG } = iJ.fK,
      iQ = {
        "--desktop-icon-width": `${((iV.iconSize * iK.fp) / iV.width) * 100}%`,
        "--mobile-icon-width": `${((iG.iconSize * iK.fp) / iG.width) * 100}%`,
      },
      iZ = [
        "corner-shop",
        "wooden-pull-along-duck",
        "adjustable-wrench",
        "woven-market-basket",
        "bookshop-finds",
        "shopping-cart",
      ].map((e, t) => {
        let i = (0, iJ.cr)(t, iH, iV),
          s = (0, iJ.cr)(t, iH, iG),
          n = iK.kK.indexOf(e),
          r = Math.floor(n / 7)
        return {
          key: e,
          style: {
            "--desktop-x": `${(i.x / iV.width) * 100}%`,
            "--desktop-y": `${(i.y / iV.height) * 100}%`,
            "--mobile-x": `${(s.x / iG.width) * 100}%`,
            "--mobile-y": `${(s.y / iG.height) * 100}%`,
            backgroundImage: `url(${iK.jJ})`,
            backgroundSize: `700% ${100 * iK.fV}%`,
            backgroundPosition: `${((n % 7) / 6) * 100}% ${(r / (iK.fV - 1)) * 100}%`,
            transform: `translate(-50%, -50%) rotate(${-i.rotation}rad)`,
          },
        }
      })
    function iX() {
      let e,
        t,
        r,
        l,
        o,
        u = (0, n.c)(8),
        c = (0, a.useRef)(null),
        d = (0, a.useRef)(null),
        [f, h] = (0, a.useState)("loading"),
        [p, m] = (0, a.useState)(!1)
      ;(u[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((e = () => {
            let e,
              t = c.current,
              s = d.current
            if (!t || !s) return
            let n = window.matchMedia("(prefers-reduced-motion: reduce)"),
              r = !1,
              l = !1,
              a = !1,
              o = !1,
              u = function () {
                return o && !document.hidden && !n.matches && !l
              },
              f = function () {
                ;((l = !0), e?.dispose(), (e = void 0), r || (h("fallback"), m(!1)))
              },
              p = function () {
                ;((a = !0),
                  Promise.all([i.e(910996), i.e(406151)])
                    .then(() => i("ItwM"))
                    .then(({ createArtworkRenderer: e }) => e)
                    .then((t) => {
                      s &&
                        !r &&
                        u() &&
                        (e = t(
                          s,
                          () => {
                            r || h("ready")
                          },
                          f,
                        )).setPlaying(u())
                    })
                    .catch(f)
                    .finally(() => {
                      a = !1
                    }))
              },
              g = function () {
                let t = u()
                ;(m(t), e?.setPlaying(t), !t || e || a || p())
              },
              b = new IntersectionObserver((e) => {
                let [t] = e
                ;((o = t?.isIntersecting ?? !1), g())
              })
            return (
              b.observe(t),
              document.addEventListener("visibilitychange", g),
              n.addEventListener("change", g),
              () => {
                ;((r = !0),
                  b.disconnect(),
                  document.removeEventListener("visibilitychange", g),
                  n.removeEventListener("change", g),
                  e?.dispose())
              }
            )
          }),
          (t = []),
          (u[0] = e),
          (u[1] = t))
        : ((e = u[0]), (t = u[1])),
        (0, a.useEffect)(e, t))
      let g = "ready" === f,
        b = "fallback" === f
      return (
        u[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)("div", { className: "staticArc-a9ikAv", style: iQ, children: iZ.map(iY) })),
            (l = (0, s.jsx)("canvas", { ref: d, className: "animatedArc-frWWcS" })),
            (u[2] = r),
            (u[3] = l))
          : ((r = u[2]), (l = u[3])),
        u[4] !== p || u[5] !== g || u[6] !== b
          ? ((o = (0, s.jsxs)("div", {
              ref: c,
              className: "artwork-JC7Ncc",
              "aria-hidden": !0,
              "data-ready": g,
              "data-fallback": b,
              "data-playing": p,
              children: [r, l],
            })),
            (u[4] = p),
            (u[5] = g),
            (u[6] = b),
            (u[7] = o))
          : (o = u[7]),
        o
      )
    }
    function iY(e) {
      let { key: t, style: i } = e
      return (0, s.jsx)("span", { style: i }, t)
    }
    var i0 = i("iTWO")
    let i1 = (0, i("xvF4").a)({
      name: "multicolor-verified-checkmark-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.789063, y: 1.332031, width: 12.421387, height: 13.335938 },
        visualBounds: { x: 1.789063, y: 1.332031, width: 12.421387, height: 13.335938 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#00B1FF",
            bounds: { x: 1.789063, y: 1.332031, width: 12.421387, height: 13.335938 },
            wideGamut: "color(display-p3 0.0000 0.6941 1.0000)",
          },
          { role: "fixed", color: "#FFFFFF", bounds: { x: 5.279785, y: 5.384766, width: 5.358887, height: 5.230957 } },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.789063, y: 1.332031, width: 12.421387, height: 13.335938 },
        center: { x: 7.999757, y: 8 },
        insets: { top: 1.332031, right: 1.78955, bottom: 1.332031, left: 1.789063 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999757, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.333333c1.233333 0 2.316667 0.691667 2.866667 1.708334 1.15-0.033334 2.291666 0.55 2.908333 1.625 0.616667 1.075 0.558333 2.35-0.05 3.333333 0.608333 0.983333 0.666667 2.258333 0.05 3.333333-0.616667 1.075-1.758333 1.658334-2.916667 1.625-0.541666 1.016667-1.625 1.708334-2.858333 1.708334-1.241667 0-2.316667-0.691667-2.866667-1.708334-1.15 0.033334-2.291666-0.55-2.908333-1.625-0.616667-1.075-0.558333-2.35 0.05-3.333333-0.608333-0.983333-0.666667-2.258333-0.05-3.333333 0.616667-1.075 1.758333-1.658334 2.908333-1.625 0.55-1.016667 1.633334-1.708334 2.866667-1.708334z" fill="#00B1FF"/> <path d="M9.408333 5.691667c0.2-0.308334 0.608334-0.4 0.916667-0.2 0.316667 0.191666 0.408333 0.608333 0.208333 0.916666l-2.35 3.708334c-0.025 0.041666-0.066666 0.108333-0.108333 0.166666-0.05 0.058334-0.141667 0.166667-0.3 0.25-0.183333 0.091667-0.391667 0.108334-0.591667 0.05-0.166666-0.05-0.283333-0.141666-0.333333-0.191666-0.058333-0.05-0.108333-0.108334-0.141667-0.141667l-1.25-1.358333c-0.25-0.275-0.233333-0.7 0.033334-0.941667 0.275-0.25 0.7-0.233333 0.941666 0.033333l0.908334 0.983334 2.066666-3.275z" fill="white"/>',
      ],
    })
    var i5 = i("YgBJ"),
      i2 = i("GEsy"),
      i3 = "suggestions-nrhhAz",
      i7 = "menu-F6kN1t"
    function i6(e) {
      let t,
        i,
        r,
        o,
        d,
        f,
        h,
        p,
        g,
        v,
        y,
        x,
        w,
        j,
        S = (0, n.c)(54),
        { query: C, configuration: I, onSelect: k, createAction: E, open: P, observeHubFunnel: N } = e,
        D = void 0 !== N && N,
        M = (0, l.gh)(A.u)
      S[0] !== M
        ? ((t = function (e) {
            return null == e.ownership
              ? (0, m.t)(M, "hub_search_result")
              : "unclaimed" === e.ownership
                ? (0, m.t)(M, "hub_search")
                : void 0
          }),
          (S[0] = M),
          (S[1] = t))
        : (t = S[1])
      let T = t,
        F = (0, u.A)(),
        { adapter: W, accountId: L } = I,
        [B] = (0, a.useState)(i4)
      S[2] !== L || S[3] !== C
        ? ((i = ["business-profile-name-search", L, C]), (S[2] = L), (S[3] = C), (S[4] = i))
        : (i = S[4])
      let z = i,
        O = (0, i2.o)(z, 250),
        U = z !== O,
        $ = I.revision ?? 0
      ;(S[5] !== z || S[6] !== $ ? ((r = [...z, $]), (S[5] = z), (S[6] = $), (S[7] = r)) : (r = S[7]),
        S[8] !== L || S[9] !== W || S[10] !== C
          ? ((o = async (e) => {
              let { signal: t } = e,
                i = await W.search({ query: C, accountId: L, signal: t }),
                s = new Set()
              return i.filter((e) => {
                let t = i$(e)
                return !s.has(t) && (s.add(t), !0)
              })
            }),
            (S[8] = L),
            (S[9] = W),
            (S[10] = C),
            (S[11] = o))
          : (o = S[11]),
        S[12] !== C || S[13] !== U ? ((d = !!C.trim() && !U), (S[12] = C), (S[13] = U), (S[14] = d)) : (d = S[14]),
        S[15] !== r || S[16] !== o || S[17] !== d
          ? ((f = {
              queryKey: r,
              queryFn: o,
              enabled: d,
              staleTime: 0,
              gcTime: 0,
              retry: !1,
              refetchOnWindowFocus: !1,
            }),
            (S[15] = r),
            (S[16] = o),
            (S[17] = d),
            (S[18] = f))
          : (f = S[18]))
      let { data: q, isFetching: K, isError: J, refetch: H } = (0, Z.I)(f, B),
        V = U || K,
        G = !V && !J && null != q,
        Q = q?.length === 0 ? "hub_directory_no_results" : "hub_directory_results"
      if (!C.trim()) return null
      let X = !P
      S[19] !== G || S[20] !== D || S[21] !== P || S[22] !== Q
        ? ((h = D && (0, s.jsx)(em.IN, { flow: "hub", screen: P && G ? Q : null })),
          (S[19] = G),
          (S[20] = D),
          (S[21] = P),
          (S[22] = Q),
          (S[23] = h))
        : (h = S[23])
      let Y =
        !V && (J || (null != q && q.length > 0)) ? "sr-only" : "px-2.5 py-1.5 text-[13px] leading-[18px] text-secondary"
      ;(S[24] !== V
        ? ((p = V
            ? (0, s.jsx)(c.A, {
                id: "businessProfiles.search.results.loading",
                defaultMessage: "Searching businesses\u2026",
              })
            : null),
          (S[24] = V),
          (S[25] = p))
        : (p = S[25]),
        S[26] !== G || S[27] !== q
          ? ((g = G
              ? (0, s.jsx)(c.A, {
                  id: "businessProfiles.search.results.count",
                  defaultMessage:
                    "{count, plural, =0 {No matching business} one {# matching business} other {# matching businesses}}",
                  values: { count: q.length },
                })
              : null),
            (S[26] = G),
            (S[27] = q),
            (S[28] = g))
          : (g = S[28]),
        S[29] !== Y || S[30] !== p || S[31] !== g
          ? ((v = (0, s.jsxs)("p", { role: "status", className: Y, children: [p, g] })),
            (S[29] = Y),
            (S[30] = p),
            (S[31] = g),
            (S[32] = v))
          : (v = S[32]),
        S[33] !== J || S[34] !== V || S[35] !== H
          ? ((y =
              !V && J
                ? (0, s.jsxs)("div", {
                    className: "flex min-h-30 flex-col items-center justify-center gap-3 px-2.5 py-3 text-center",
                    children: [
                      (0, s.jsx)("p", {
                        role: "alert",
                        className: "text-sm",
                        children: (0, s.jsx)(c.A, {
                          id: "businessProfiles.search.results.loadError",
                          defaultMessage: "Something went wrong",
                        }),
                      }),
                      (0, s.jsxs)(b.$, {
                        type: "button",
                        color: "outlineGhost",
                        size: "dialog",
                        onClick: () => void H(),
                        children: [
                          (0, s.jsx)(R.I, { asset: i0.E, "aria-hidden": "true" }),
                          (0, s.jsx)(c.A, { id: "businessProfiles.search.results.retry", defaultMessage: "Try again" }),
                        ],
                      }),
                    ],
                  })
                : null),
            (S[33] = J),
            (S[34] = V),
            (S[35] = H),
            (S[36] = y))
          : (y = S[36]),
        S[37] !== G || S[38] !== F || S[39] !== k || S[40] !== q || S[41] !== H || S[42] !== T
          ? ((x =
              G && q.length > 0
                ? (0, s.jsx)("ul", {
                    className: "results-Yrnd1r",
                    "aria-label": F.formatMessage({
                      id: "businessProfiles.search.results.label",
                      defaultMessage: "Matching businesses",
                    }),
                    children: q.map((e) =>
                      (0, s.jsxs)(
                        "li",
                        {
                          children: [
                            "unavailable" === e.ownership
                              ? (0, s.jsx)("div", {
                                  className:
                                    "flex min-h-9 items-center gap-1.5 px-2.5 py-1.5 text-[13px] leading-[18px]",
                                  children: (0, s.jsx)(i8, { profile: e }),
                                })
                              : (0, s.jsx)(_.t, {
                                  highlighted: !1,
                                  variant: "search",
                                  type: "button",
                                  ref: T(e),
                                  "data-business-profile-result": e.canonicalId ?? i$(e),
                                  "data-business-profile-option": !0,
                                  onClick: (t) => k?.(e, t.currentTarget),
                                  children: (0, s.jsx)(i8, { profile: e }),
                                }),
                            "unavailable" === e.ownership
                              ? (0, s.jsxs)("div", {
                                  className: "flex flex-col items-start gap-2 px-2.5 pb-1.5",
                                  children: [
                                    (0, s.jsx)("p", {
                                      className: "text-sm text-secondary",
                                      children: (0, s.jsx)(c.A, {
                                        id: "businessProfiles.search.results.unavailable",
                                        defaultMessage:
                                          "This profile is no longer available. Refresh the results to try again.",
                                      }),
                                    }),
                                    (0, s.jsx)(b.$, {
                                      type: "button",
                                      color: "secondary",
                                      onClick: () => void H(),
                                      children: (0, s.jsx)(c.A, {
                                        id: "businessProfiles.search.results.refresh",
                                        defaultMessage: "Refresh results",
                                      }),
                                    }),
                                  ],
                                })
                              : null,
                          ],
                        },
                        i$(e),
                      ),
                    ),
                  })
                : null),
            (S[37] = G),
            (S[38] = F),
            (S[39] = k),
            (S[40] = q),
            (S[41] = H),
            (S[42] = T),
            (S[43] = x))
          : (x = S[43]))
      let ee = G ? E : null
      return (
        S[44] !== v || S[45] !== y || S[46] !== x || S[47] !== ee
          ? ((w = (0, s.jsxs)(_.W, { className: i7, variant: "search", children: [v, y, x, ee] })),
            (S[44] = v),
            (S[45] = y),
            (S[46] = x),
            (S[47] = ee),
            (S[48] = w))
          : (w = S[48]),
        S[49] !== V || S[50] !== h || S[51] !== w || S[52] !== X
          ? ((j = (0, s.jsxs)("section", { className: i3, hidden: X, "aria-busy": V, children: [h, w] })),
            (S[49] = V),
            (S[50] = h),
            (S[51] = w),
            (S[52] = X),
            (S[53] = j))
          : (j = S[53]),
        j
      )
    }
    function i4() {
      return new i5.E()
    }
    function i8(e) {
      let t,
        i,
        r,
        l,
        a,
        o,
        c,
        d,
        f = (0, n.c)(24),
        { profile: h } = e,
        p = (0, u.A)()
      f[0] !== h.address || f[1] !== h.businessType || f[2] !== h.website
        ? ((t =
            "ecommerce" === h.businessType
              ? h.website?.trim() || h.address?.trim()
              : h.address?.trim() || h.website?.trim()),
          (f[0] = h.address),
          (f[1] = h.businessType),
          (f[2] = h.website),
          (f[3] = t))
        : (t = f[3])
      let m = t
      ;(f[4] !== h.name
        ? ((i = (0, s.jsx)("bdi", { className: "min-w-0 break-words", children: h.name })), (f[4] = h.name), (f[5] = i))
        : (i = f[5]),
        f[6] !== p || f[7] !== h.ownership
          ? ((r = (0, C.E)(h.ownership, "manageable", "claimed")
              ? (0, s.jsx)(R.I, {
                  asset: i1,
                  className: "shrink-0",
                  label: p.formatMessage({
                    id: "businessProfiles.search.results.claimedBadge",
                    defaultMessage: "Claimed",
                  }),
                })
              : null),
            (f[6] = p),
            (f[7] = h.ownership),
            (f[8] = r))
          : (r = f[8]),
        f[9] !== i || f[10] !== r
          ? ((l = (0, s.jsxs)("span", { className: "flex min-w-0 items-center gap-1 font-normal", children: [i, r] })),
            (f[9] = i),
            (f[10] = r),
            (f[11] = l))
          : (l = f[11]),
        f[12] !== m || f[13] !== h.address
          ? ((a = m
              ? (0, s.jsx)("span", {
                  className: (0, ee.A)(
                    "font-normal tracking-[-0.08px] text-tertiary",
                    h.address?.trim() ? "break-words" : "truncate",
                  ),
                  title: m,
                  children: (0, s.jsx)("bdi", { children: m }),
                })
              : null),
            (f[12] = m),
            (f[13] = h.address),
            (f[14] = a))
          : (a = f[14]),
        f[15] !== l || f[16] !== a
          ? ((o = (0, s.jsxs)("span", { className: "flex min-w-0 flex-1 flex-col gap-0.5", children: [l, a] })),
            (f[15] = l),
            (f[16] = a),
            (f[17] = o))
          : (o = f[17]))
      let g = "local" === h.businessType
      return (
        f[18] !== h.logoUrl || f[19] !== g
          ? ((c = (0, s.jsx)(i9, { src: h.logoUrl, cover: g }, h.logoUrl)),
            (f[18] = h.logoUrl),
            (f[19] = g),
            (f[20] = c))
          : (c = f[20]),
        f[21] !== o || f[22] !== c
          ? ((d = (0, s.jsxs)(s.Fragment, { children: [o, c] })), (f[21] = o), (f[22] = c), (f[23] = d))
          : (d = f[23]),
        d
      )
    }
    function i9(e) {
      let t,
        i,
        r = (0, n.c)(6),
        { src: l, cover: o } = e,
        [u, c] = (0, a.useState)(!1)
      return (
        r[0] !== o || r[1] !== u || r[2] !== l
          ? ((t =
              l && !u
                ? (0, s.jsx)("img", {
                    alt: "",
                    className: (0, ee.A)("size-full rounded-full", o ? "object-cover" : "object-contain"),
                    src: l,
                    onError: () => c(!0),
                  })
                : null),
            (r[0] = o),
            (r[1] = u),
            (r[2] = l),
            (r[3] = t))
          : (t = r[3]),
        r[4] !== t
          ? ((i = (0, s.jsx)("span", { className: "size-6 shrink-0", children: t })), (r[4] = t), (r[5] = i))
          : (i = r[5]),
        i
      )
    }
    var se = i("VUft")
    function st(e) {
      let t,
        i,
        r,
        a = (0, n.c)(19),
        { accountId: o, userId: u } = (0, p.As)(),
        c = null != o && null != u,
        d = (0, l._U)(S.JW, k.lX),
        f = (0, l._U)(S.JW, k.eA)
      a[0] !== o || a[1] !== c || a[2] !== e.search || a[3] !== e.useCanonicalSearch
        ? ((t = e.search ?? (e.useCanonicalSearch && c ? { adapter: iq, accountId: o } : void 0)),
          (a[0] = o),
          (a[1] = c),
          (a[2] = e.search),
          (a[3] = e.useCanonicalSearch),
          (a[4] = t))
        : (t = a[4])
      let h = t,
        m = `${o}:${u}:${e.search?.accountId}`,
        g = null == e.recheckPrivateAccess
      return (
        a[5] !== o || a[6] !== f || a[7] !== c || a[8] !== e || a[9] !== d || a[10] !== u
          ? ((i = (t, i) =>
              (0, s.jsx)(si, {
                ...e,
                search: t,
                onSelect: (t, s) => {
                  ;(null != t.businessProfileId && e.onSearchNavigation?.(t.businessProfileId), i(t, s))
                },
                accountId: o,
                userId: u,
                searchEnabled: d,
                creationEnabled: c,
                observeHubFunnel: c,
                canResumeCreation: null == e.recheckPrivateAccess && f,
              })),
            (a[5] = o),
            (a[6] = f),
            (a[7] = c),
            (a[8] = e),
            (a[9] = d),
            (a[10] = u),
            (a[11] = i))
          : (i = a[11]),
        a[12] !== o || a[13] !== e.businesses || a[14] !== h || a[15] !== m || a[16] !== g || a[17] !== i
          ? ((r = (0, s.jsx)(
              eS.F,
              { accountId: o, search: h, allowPreparedNavigation: g, businesses: e.businesses, children: i },
              m,
            )),
            (a[12] = o),
            (a[13] = e.businesses),
            (a[14] = h),
            (a[15] = m),
            (a[16] = g),
            (a[17] = i),
            (a[18] = r))
          : (r = a[18]),
        r
      )
    }
    function si(e) {
      let t,
        i,
        k,
        N,
        D,
        M,
        T,
        F,
        R,
        W,
        L,
        O,
        U,
        $,
        q,
        K,
        J,
        H,
        V,
        G,
        Q,
        Z,
        X = (0, n.c)(75),
        {
          welcomeEligible: Y,
          onWelcomeShown: ee,
          canGoBack: et,
          onSearchNavigation: ei,
          checkingDraftLimit: es,
          draftLimitReached: en,
          search: er,
          onSelect: el,
          useCanonicalSearch: ea,
          accountId: eo,
          userId: eu,
          searchEnabled: ec,
          creationEnabled: ed,
          observeHubFunnel: ef,
          canResumeCreation: eh,
          recheckPrivateAccess: ep,
        } = e,
        eg = void 0 !== en && en,
        eb = void 0 !== ea && ea,
        ey = void 0 !== ef && ef,
        ex = void 0 === eh ? ed : eh,
        ew = (0, l.gh)(A.u),
        e_ = (0, u.A)(),
        ej = (0, a.useId)(),
        eA = null != eo && null != eu
      X[0] !== ed ? ((t = { enabled: ed }), (X[0] = ed), (X[1] = t)) : (t = X[1])
      let eS = (0, l.Ul)(g.Sk, t)
      X[2] !== ed ? ((i = { enabled: ed }), (X[2] = ed), (X[3] = i)) : (i = X[3])
      let eC = (0, l.Ul)(f.o8, i),
        eI = null != eo && eS === eo && null != eC,
        ek = ed && eI
      X[4] !== ek ? ((k = { enabled: ek }), (X[4] = ek), (X[5] = k)) : (k = X[5])
      let { data: eE, isError: eP } = (0, l.Ul)(g.s6, k),
        eN = (0, d.zy)(),
        eD = eN.pathname + eN.search,
        [eM, eT] = (0, a.useState)()
      null != eM && eM !== eD && eT(void 0)
      let [eF, eR] = (0, a.useState)(!1)
      X[6] !== eD
        ? ((N = () => {
            ;(eR(!0), eT(eD))
          }),
          (X[6] = eD),
          (X[7] = N))
        : (N = X[7])
      let eW = (0, a.useEffectEvent)(N),
        eL = ed && (!eI || null == eE) && !eP && !eF
      ;(X[8] !== eW || X[9] !== eL
        ? ((D = () => {
            if (!eL) return
            let e = setTimeout(eW, 3e3)
            return () => clearTimeout(e)
          }),
          (X[8] = eW),
          (X[9] = eL),
          (X[10] = D))
        : (D = X[10]),
        X[11] !== eL ? ((M = [eL]), (X[11] = eL), (X[12] = M)) : (M = X[12]),
        (0, a.useEffect)(D, M))
      let eB = (0, d.Zp)(),
        ez = (0, p.As)(),
        eO = (0, a.useRef)(ez)
      ;(X[13] !== ez
        ? ((T = () => {
            eO.current = ez
          }),
          (F = [ez]),
          (X[13] = ez),
          (X[14] = T),
          (X[15] = F))
        : ((T = X[14]), (F = X[15])),
        (0, a.useLayoutEffect)(T, F))
      let eU = (0, a.useRef)(null)
      ;(X[16] === Symbol.for("react.memo_cache_sentinel")
        ? ((R = () => () => eU.current?.abort()), (W = []), (X[16] = R), (X[17] = W))
        : ((R = X[16]), (W = X[17])),
        (0, a.useEffect)(R, W),
        X[18] !== eo || X[19] !== eN.state || X[20] !== eu
          ? ((L = (0, P.T_)(eN.state, eo, eu)), (X[18] = eo), (X[19] = eN.state), (X[20] = eu), (X[21] = L))
          : (L = X[21]))
      let e$ = L,
        eq = eN.state
      X[22] !== eo || X[23] !== eA || X[24] !== eu
        ? ((O = async (e, t, i) => {
            if (!eA || !0 !== e.published) throw Error("The business profile is not published")
            eU.current?.abort()
            let s = new AbortController()
            eU.current = s
            let n = AbortSignal.any([s.signal, AbortSignal.timeout(3e4)]),
              r = () => {
                ;(n.throwIfAborted(), i())
                let e = eO.current
                if (e.isLoading || "chatgpt" !== e.authMethod || !(0, h.s)(e, { accountId: eo, userId: eu }))
                  throw new DOMException("Creation account changed", "AbortError")
              }
            await (0, se.Ip)({
              actor: { accountId: eo, userId: eu, getAbortSignal: () => n, assertCurrentActor: r },
              businessProfileId: e.business_profile_id,
              routing: { ...t, testOverride: !1 },
              idempotencyKey: crypto.randomUUID(),
            })
              .then((i) => {
                ;(r(), window.location.assign(i))
                let s = (0, e3.vC)(eo, eu),
                  n = s.pending()
                n?.draft.shopifyRouting?.shopGid === t.shopGid &&
                  n.draft.shopifyRouting.shopDomain === t.shopDomain &&
                  (null == n.draft.profileId || n.draft.profileId === e.business_profile_id) &&
                  s.clear()
              })
              .finally(() => {
                eU.current === s && (eU.current = null)
              })
          }),
          (X[22] = eo),
          (X[23] = eA),
          (X[24] = eu),
          (X[25] = O))
        : (O = X[25])
      let eK = O
      X[26] !== e_
        ? ((U = e_.formatMessage({ id: "businessProfiles.search.input.label", defaultMessage: "Search business" })),
          (X[26] = e_),
          (X[27] = U))
        : (U = X[27])
      let eJ = U,
        [eH, eV] = (0, d.ok)()
      X[28] !== e$ || X[29] !== eH
        ? (($ = "1" === eH.get("create") && null != e$), (X[28] = e$), (X[29] = eH), (X[30] = $))
        : ($ = X[30])
      let eG = $,
        [eQ, eZ] = (0, a.useState)(e$?.shop_name ?? ""),
        [eX] = (0, a.useState)(r.pE),
        [eY, e0] = (0, a.useState)(),
        [e1, e5] = (0, a.useState)(null),
        [e2, e7] = (0, a.useState)(null),
        [e6, e4] = (0, a.useState)(!1),
        [e8, e9] = (0, a.useState)(!1),
        te = null != eE && !eP && eE.seenAnnouncements?.[iT] == null,
        [tt, ti] = (0, a.useState)(!1),
        ts = (0, j.U)("(max-width: 639px)"),
        tn = (0, j.U)("(width < 375px)"),
        tr = (0, a.useRef)(null),
        tl = (0, a.useRef)(null)
      ;(X[31] === Symbol.for("react.memo_cache_sentinel")
        ? ((q = () => () => tl.current?.abort()), (K = []), (X[31] = q), (X[32] = K))
        : ((q = X[31]), (K = X[32])),
        (0, a.useEffect)(q, K))
      let ta = (0, l._U)(S.JW, "4046009702")
      X[33] !== e1 || X[34] !== eH
        ? ((J = null == e1 ? eH.get("creation") : e1.profileId), (X[33] = e1), (X[34] = eH), (X[35] = J))
        : (J = X[35])
      let to = J,
        tu =
          e1?.draftId ??
          (null == e1 && null == to && "1" === eH.get("creation_session")
            ? (eH.get("creation_draft") ?? void 0)
            : void 0)
      X[36] !== eq || X[37] !== ei || X[38] !== eH || X[39] !== eV || X[40] !== ta
        ? ((H = function () {
            ei?.(null)
            let e = new URLSearchParams(eH)
            ;(e.delete("claim"),
              e.delete("creation"),
              e.delete("created"),
              e.delete("creation_draft"),
              e.set("create", "1"),
              ta && e.set("creation_session", "1"),
              eV(e, { replace: !0, state: eq }))
          }),
          (X[36] = eq),
          (X[37] = ei),
          (X[38] = eH),
          (X[39] = eV),
          (X[40] = ta),
          (X[41] = H))
        : (H = X[41])
      let tc = H
      X[42] !== eo || X[43] !== e$ || X[44] !== tc || X[45] !== eA || X[46] !== ta || X[47] !== eu
        ? ((V = function (e, t) {
            let i
            ;("admitted" === t &&
              ta &&
              null == e$ &&
              eA &&
              (0, e3.vC)(eo, eu).hasRestorableAttempt() &&
              (i = (0, iP.eN)()),
              e5({ name: e, profileId: null, mode: t, draftId: i }),
              tc())
          }),
          (X[42] = eo),
          (X[43] = e$),
          (X[44] = tc),
          (X[45] = eA),
          (X[46] = ta),
          (X[47] = eu),
          (X[48] = V))
        : (V = X[48])
      let td = V
      X[49] !== eo || X[50] !== td || X[51] !== eI || X[52] !== te || X[53] !== eC || X[54] !== ew
        ? ((G = function (e) {
            ;(e7(null), ti(!1), eI && te && !iW(ew, { accountId: eo, userId: eC })) ? e9(!0) : td(e, "admitted")
          }),
          (X[49] = eo),
          (X[50] = td),
          (X[51] = eI),
          (X[52] = te),
          (X[53] = eC),
          (X[54] = ew),
          (X[55] = G))
        : (G = X[55])
      let tf = G
      X[56] !== eo || X[57] !== eX || X[58] !== to || X[59] !== eu
        ? ((Q = eo && eu && to ? eX.journeyForProfile({ accountId: eo, userId: eu }, to) : void 0),
          (X[56] = eo),
          (X[57] = eX),
          (X[58] = to),
          (X[59] = eu),
          (X[60] = Q))
        : (Q = X[60])
      let th = Q,
        tp = eo && eu && (e1 || "1" === eH.get("creation_session")) ? (0, e3.vC)(eo, eu, void 0, tu) : void 0,
        tm = e1 ? (eY ?? th) : th
      tp && (null == e1 || tp.hasRecoverableSubmission()) && (tm = tp.acquisitionJourneyId())
      let tg = (void 0 !== es && es) || eL,
        tb = !eg && !tg
      X[61] !== eo ||
      X[62] !== td ||
      X[63] !== tb ||
      X[64] !== tg ||
      X[65] !== e6 ||
      X[66] !== ed ||
      X[67] !== ej ||
      X[68] !== eg ||
      X[69] !== eA ||
      X[70] !== eQ ||
      X[71] !== e2 ||
      X[72] !== ew ||
      X[73] !== eu
        ? ((Z = ed
            ? (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsxs)(_.t, {
                    highlighted: !1,
                    "data-business-profile-option": !0,
                    ref: tb ? (0, m.t)(ew, "hub_create") : void 0,
                    type: "button",
                    className: "disabled:cursor-default disabled:opacity-50 disabled:hover:bg-transparent",
                    disabled: !tb || null != e2,
                    "aria-busy": tg || null != e2,
                    "aria-describedby": eg ? ej : void 0,
                    onClick: (e) => {
                      ;(e0((0, r.rv)(e.currentTarget)), e4(!1))
                      let t = eQ.trim()
                      eA && (0, e3.vC)(eo, eu).hasRecoverableSubmission() ? (ti(!1), td(t, "recovery")) : e7(t)
                    },
                    variant: "search",
                    children: [
                      (0, s.jsx)("span", {
                        className: "min-w-0 flex-1 truncate",
                        children: (0, s.jsx)(c.A, {
                          id: "businessProfiles.search.createOption",
                          defaultMessage: "Create \u2018{name}\u2019",
                          values: { name: (0, s.jsx)("bdi", { children: eQ.trim() }) },
                        }),
                      }),
                      null != e2 ? (0, s.jsx)(w.y, { as: "span", className: "icon-sm" }) : (0, s.jsx)(v.sqn, {}),
                    ],
                  }),
                  e6 &&
                    (0, s.jsx)("p", {
                      role: "alert",
                      className: "px-2.5 pb-2 text-sm text-danger",
                      children: (0, s.jsx)(c.A, {
                        id: "businessProfiles.entry.checkFailed",
                        defaultMessage: "Couldn\u2019t check access. Try again",
                      }),
                    }),
                  eg &&
                    (0, s.jsx)("p", {
                      id: ej,
                      className: "px-2.5 pb-2 text-[13px] leading-[18px] text-secondary",
                      children: (0, s.jsx)(c.A, {
                        id: "businessProfiles.search.pendingCreationLimitHelp",
                        defaultMessage: "You\u2019ve reached your limit of 3 pending profiles in this workspace.",
                      }),
                    }),
                ],
              })
            : null),
          (X[61] = eo),
          (X[62] = td),
          (X[63] = tb),
          (X[64] = tg),
          (X[65] = e6),
          (X[66] = ed),
          (X[67] = ej),
          (X[68] = eg),
          (X[69] = eA),
          (X[70] = eQ),
          (X[71] = e2),
          (X[72] = ew),
          (X[73] = eu),
          (X[74] = Z))
        : (Z = X[74])
      let tv = Z
      function ty(e) {
        let t,
          i = void 0 !== e && e,
          n = ey && !i && !eH.has("claim")
        t =
          ec && er
            ? tn
              ? e_.formatMessage({
                  id: "businessProfiles.search.input.shortPlaceholder",
                  defaultMessage: "Search by name, URL, address",
                })
              : e_.formatMessage({
                  id: "businessProfiles.search.input.placeholder",
                  defaultMessage: "Search by name, website, or address",
                })
            : e_.formatMessage({
                id: "businessProfiles.search.input.createPlaceholder",
                defaultMessage: "Business name",
              })
        let r = (0, s.jsxs)(x.d, {
          contentClassName: "pb-0!",
          balanceScrollbarGutter: !0,
          bannerPlacement: "edge",
          banner: et
            ? (0, s.jsx)("div", {
                className: "flex p-3",
                children: (0, s.jsx)(b.$, {
                  color: "ghostActive",
                  size: "pageAction",
                  "aria-label": e_.formatMessage({
                    id: "businessProfiles.search.backToBusinesses.accessibleLabel",
                    defaultMessage: "ChatGPT, back to businesses",
                  }),
                  onClick: () => {
                    let e = new URLSearchParams(eH)
                    ;(e.delete("create"),
                      e.delete("claim"),
                      e.delete("creation_session"),
                      e.delete("creation_draft"),
                      eV(e))
                  },
                  children: (0, s.jsx)(E.M, { variant: "createEntry" }),
                }),
              })
            : null,
          children: [
            n && (ec || ed) && (0, s.jsx)(em.IN, { flow: "hub", screen: "hub_directory_search" }),
            (0, s.jsx)("div", {
              className: "stage-UZymPJ",
              children: (0, s.jsxs)("div", {
                className: "mx-auto flex w-full max-w-lg min-w-0 flex-col gap-6",
                children: [
                  !eH.has("claim") && (0, s.jsx)(iX, {}),
                  (0, s.jsx)("h1", {
                    className:
                      "text-center text-[22px] leading-7 font-normal tracking-[-0.26px] text-balance text-default md:text-heading-app md:leading-8.5 md:tracking-[0.38px]",
                    children: (0, s.jsx)(c.A, {
                      id: "businessProfiles.search.title",
                      defaultMessage: "Reach new customers and grow your business with ChatGPT",
                    }),
                  }),
                  ec || ed
                    ? (0, s.jsx)("form", {
                        role: "search",
                        onFocusCapture: () => ti(!0),
                        onMouseDown: ss,
                        onBlurCapture: (e) => {
                          e.currentTarget.contains(e.relatedTarget) || ti(!1)
                        },
                        onKeyDown: (e) => {
                          if ((0, C.E)(e.key, "ArrowDown", "ArrowUp")) {
                            let t = e.target === tr.current
                            t && !tt && (0, o.flushSync)(() => ti(!0))
                            let i = Array.from(
                                e.currentTarget.querySelectorAll("[data-business-profile-option]:not(:disabled)"),
                              ),
                              s = i.findIndex((t) => t === e.target),
                              n = i[s + ("ArrowDown" === e.key ? 1 : -1)]
                            ;(t && (n = "ArrowDown" === e.key ? i[0] : i.at(-1)),
                              n
                                ? (e.preventDefault(), n.focus())
                                : 0 === s && "ArrowUp" === e.key && (e.preventDefault(), tr.current?.focus()))
                          }
                          "Escape" === e.key && tt && (e7(null), e.preventDefault(), tr.current?.focus(), ti(!1))
                        },
                        onSubmit: (e) => {
                          ;(e.preventDefault(), eQ.trim() && (tr.current?.focus(), ti(!0)))
                        },
                        children: (0, s.jsxs)("div", {
                          className: "relative",
                          children: [
                            (0, s.jsx)(y.s, {
                              id: "business-profile-search",
                              inputRef: tr,
                              inputRole: "searchbox",
                              disabled: i,
                              label: eJ,
                              placeholder: t,
                              searchQuery: eQ,
                              variant: "discovery",
                              isClearable: !1,
                              className: "shadow-[0_4px_16px_rgba(0,0,0,0.05)]",
                              onSearchQueryChange: (e) => {
                                ;(eT(eD), e4(!1), e7(null), eZ(e), ti(!0))
                              },
                            }),
                            !i && ec && er
                              ? (0, s.jsx)(
                                  i6,
                                  {
                                    query: eQ,
                                    configuration: er,
                                    observeHubFunnel: n && null == e2 && !e8,
                                    onSelect:
                                      null == e2
                                        ? el
                                        : (e, t) => {
                                            ;(e7(null), el?.(e, t))
                                          },
                                    open: null != e2 || tt,
                                    createAction: tv,
                                  },
                                  er.accountId,
                                )
                              : null,
                            !i && ed && (!ec || (!er && !eb)) && eQ.trim() && (null != e2 || tt)
                              ? (0, s.jsx)("div", {
                                  className: i3,
                                  children: (0, s.jsx)(_.W, { className: i7, variant: "search", children: tv }),
                                })
                              : null,
                          ],
                        }),
                      })
                    : (0, s.jsx)("p", {
                        className: "text-center text-sm text-secondary",
                        children: (0, s.jsx)(c.A, {
                          id: "businessProfiles.search.comingSoon",
                          defaultMessage: "Business search and profile creation are coming soon",
                        }),
                      }),
                ],
              }),
            }),
            (0, s.jsx)("div", {
              className: "shrink-0 pb-5",
              children: (0, s.jsx)(ev.wK, {
                compact: e8 || "ads_manager" === eH.get("source") || (ts && tt && "" !== eQ.trim()),
              }),
            }),
            !i &&
              null != e2 &&
              eA &&
              (0, s.jsx)(z.d, {
                accountId: eo,
                userId: eu,
                interestType: "creation",
                funnelJourneyId: eY,
                businessName: e2,
                required: !0,
                onClose: () => e7(null),
                onDone: () => void eB("/"),
                onAdmitted: () => tf(e2),
                onCheckFailed: () => {
                  ;(e7(null), e4(!0))
                },
                children: null,
              }),
            null != Y &&
              eI &&
              !i &&
              null == e2 &&
              !e8 &&
              "" === eQ.trim() &&
              null == eM &&
              (0, s.jsx)(
                iL,
                {
                  accountId: eo,
                  userId: eC,
                  eligible: Y && te,
                  onShown: ee,
                  onReturnFocus: () => tr.current?.focus({ preventScroll: !0 }),
                },
                JSON.stringify([eD, eC]),
              ),
            !i &&
              e8 &&
              eA &&
              (0, s.jsxs)(s.Fragment, {
                children: [
                  (0, s.jsx)(em.IN, { flow: "create", screen: "create_onboarding", journeyId: eY }),
                  (0, s.jsx)(B, {
                    creationEnabled: ed,
                    open: e8,
                    onClose: () => e9(!1),
                    onContinue: () => {
                      if (ed) {
                        if (eI) {
                          tl.current?.abort()
                          let e = new AbortController()
                          ;((tl.current = e),
                            (0, g.hs)(ew, eo, iT, { userId: eC, signal: e.signal }).catch(() => {
                              e.signal.aborted ||
                                I.v.warning("Business profile creation onboarding acknowledgement failed")
                            }))
                        }
                        ;(e9(!1), td(eQ.trim(), "admitted"))
                      }
                    },
                    onReturnFocus: () => tr.current?.focus({ preventScroll: !0 }),
                  }),
                ],
              }),
          ],
        })
        return (0, s.jsx)("div", { className: "h-full min-h-0 flex-1 bg-surface-card", children: r })
      }
      return (
        (function () {
          var e
          if (
            ed &&
            eA &&
            (null != e1 ||
              (null != to && ex) ||
              (eG && null == to) ||
              ("1" === eH.get("creation_session") &&
                ex &&
                null != (e = tp) &&
                (ta ? e.hasRestorableAttempt() : e.hasRecoverableSubmission())))
          ) {
            let e = (0, e3.vC)(eo, eu, void 0, tu)
            return (0, s.jsx)(
              ik,
              {
                acquisitionJourneyId: tm,
                accountId: eo,
                userId: eu,
                resumeDraftId: tu,
                name: e1?.name ?? e$?.shop_name ?? "",
                profileId: to,
                newEntry: (null != e1 ? "recovery" !== e1.mode : eG) && null == to,
                entryAdmitted: e1?.mode === "admitted",
                entryFallback: ty(!0),
                onWaitlistDone: () => void eB("/"),
                recheckPrivateAccess: ep,
                creationPrefill: e$,
                onPublishedCreation: eK,
                onCancel: (t, i) => {
                  eU.current?.abort()
                  let s = null == ep ? e.pending() : null
                  ;((void 0 !== t && t) ||
                    s?.draft.shopifyRouting == null ||
                    (null != s.draft.profileId && s.draft.profileId !== to) ||
                    e.clear(),
                    (0, o.flushSync)(() => e5(null)))
                  let n = new URLSearchParams(eH)
                  ;(n.delete("creation"),
                    n.delete("created"),
                    n.delete("claim"),
                    "hub" === (void 0 === i ? "search" : i)
                      ? (n.delete("create"), n.delete("select"), n.delete("section"), n.delete("flow_id"))
                      : n.set("create", "1"),
                    n.delete("creation_session"),
                    n.delete("creation_draft"))
                  let r = eN.state
                  ;(eV(n, {
                    replace: !0,
                    state:
                      null != r && "object" == typeof r && !Array.isArray(r) && "shopifyCreationPrefill" in r
                        ? { ...r, shopifyCreationPrefill: void 0 }
                        : r,
                  }),
                    tr.current?.focus({ preventScroll: !0 }))
                },
                onNavigationDiscard: () => e5(null),
                onPersist: (e, t, i) => {
                  ;(eX.recordProfile({ accountId: eo, userId: eu }, i ?? tm, e, (e) => {
                    null == i && (0, m.c)(ew, e)
                  }),
                    e5((t) => (null == t ? null : { ...t, profileId: e })))
                  let s = new URLSearchParams(eH)
                  ;(s.set("create", "1"),
                    s.set("creation", e),
                    t && s.set("created", "1"),
                    s.delete("creation_session"),
                    s.delete("creation_draft"),
                    eV(s, { replace: !0, state: eq }))
                },
                onRestart: (e, t, i) => {
                  let s = void 0 !== t && t
                  if (
                    (e5({
                      name: e,
                      profileId: null != i && i === to && e$?.resumeProfileId === i ? i : null,
                      mode: s ? "fresh" : "admitted",
                    }),
                    !s)
                  ) {
                    let e = new URLSearchParams(eH)
                    ;(e.delete("creation"), e.delete("created"), eV(e, { replace: !0, state: eq }))
                  }
                },
                onComplete: (e, t, i) => {
                  eB((0, iz.X3)(e, t, i), { replace: null != i })
                },
              },
              e$?.shopify_shop_gid ?? "discovery",
            )
          }
          return null
        })() ?? ty()
      )
    }
    function ss(e) {
      e.target instanceof Element && null != e.target.closest("button") && e.preventDefault()
    }
  },
  SFAW(e, t, i) {
    i.d(t, { fp: () => n, jJ: () => s, kK: () => r, fV: () => l })
    let s = i.p + "assets/creation-icons.635b73eb08.webp",
      n = 192 / 184,
      r = [
        "adjustable-wrench",
        "blue-shopping-basket",
        "bookshop-finds",
        "brown-grocery-bag",
        "butter-croissant",
        "claw-hammer",
        "cordless-drill",
        "corner-shop",
        "fitness-dumbbell",
        "fresh-flower-bouquet",
        "gardening-gloves-saffron",
        "ice-cream-cone",
        "margherita-pizza",
        "nail-studio-polish",
        "noodle-bowl",
        "paint-roller",
        "pet-shop-treats",
        "price-tag",
        "salon-hair-dryer",
        "sewing-machine",
        "shopping-cart",
        "thank-you-shopping-bag",
        "to-go-coffee",
        "wooden-pull-along-duck",
        "wooden-stacking-toy",
        "woven-market-basket",
      ],
      l = Math.ceil(r.length / 7)
  },
  NAwl(e, t, i) {
    let s = Math.PI / 180,
      n = 2 * Math.PI,
      r = [3, 3, 1, 2, 1, 2],
      l = [1, -1, -1, 1]
    function a(e, t) {
      return ((e % t) + t) % t
    }
    i.d(
      t,
      {},
      {
        H: -120.3515874585339 * s,
        _g: a,
        cr: function (e, t, i) {
          let o = t + (e * n) / 18,
            u = Math.sin(o),
            c = a(o + Math.PI / 2, n),
            d = r[e % r.length],
            f = l[(Math.floor(e / 6) + e) % l.length],
            h = (1 + ((e + 2) % 3)) * c
          return {
            x: i.width / 2 + 508.7755778831807 * Math.cos(o) * i.pathScale,
            y: (99.22442211681931 + (1 + u) * 508.7755778831807 * 0.7) * i.pathScale,
            rotation: d * f * c + (8 + ((2 * e + 7) % 9)) * s * (Math.sin(h) + 0.5 * (1 - Math.cos(h))),
            visible: u < 0,
            sequence: e - 18 * Math.floor(o / n),
          }
        },
        fK: {
          desktop: { width: 512, height: 220, iconSize: 64, pathScale: 512 / 788.923 },
          mobile: { width: 393, height: 180, iconSize: 52, pathScale: 393 / 714.545 },
        },
        kS: 508.7755778831807,
        so: 15 * s,
      },
    )
  },
  bY2S(e, t, i) {
    var s = i("alUj"),
      n = i("niyd"),
      r = i("Lghe"),
      l = i("Qj3r"),
      a = i("fo2r"),
      o = i("AApV"),
      u = i("VsZQ"),
      c = i("Uokk"),
      d = i("h6fL"),
      f = i("JIuM"),
      h = i("tvcH"),
      p = i("LhhH"),
      m = i("ygO2"),
      g = i("fUne"),
      b = i("RNul"),
      v = i("ibLK"),
      y = i("yGJW"),
      x = i("IPsH"),
      w = i("OWtl"),
      _ = i("ISnp"),
      j = i("v2mk"),
      A = i("l4He"),
      S = i("VMws"),
      C = i("g2zx"),
      I = i("uAf3"),
      k = i("sXew")
    let E = {
      claim: "CODEX_BUSINESS_PROFILE_WAITLIST_INTEREST_TYPE_CLAIM",
      creation: "CODEX_BUSINESS_PROFILE_WAITLIST_INTEREST_TYPE_CREATION",
      creation_local: "CODEX_BUSINESS_PROFILE_WAITLIST_INTEREST_TYPE_CREATION_LOCAL",
    }
    function P(e) {
      return e.preventDefault()
    }
    function N(e) {
      return e.preventDefault()
    }
    function D() {
      return null
    }
    function M(e, t, i) {
      try {
        ;(0, y.yy)(e, r.Op, { interestType: E[t], eventKind: i })
      } catch {}
    }
    i.d(
      t,
      {},
      {
        $: function (e) {
          let t,
            i,
            r,
            y,
            E,
            T,
            F,
            R,
            W,
            L,
            B,
            z,
            O,
            U,
            $,
            q,
            K,
            J,
            H,
            V,
            G,
            Q,
            Z,
            X,
            Y,
            ee,
            et,
            ei,
            es,
            en,
            er,
            el,
            ea,
            eo,
            eu,
            ec,
            ed,
            ef,
            eh,
            ep,
            em,
            eg,
            eb = (0, n.c)(146),
            {
              accountId: ev,
              userId: ey,
              email: ex,
              businessName: ew,
              interestType: e_,
              funnelJourneyId: ej,
              target: eA,
              attributionOnly: eS,
              initialStatus: eC,
              pageManager: eI,
              smartCreation: ek,
              preview: eE,
              onContinue: eP,
              onBack: eN,
              onDone: eD,
            } = e,
            eM = void 0 !== eS && eS,
            eT = (0, a.gh)(w.u),
            eF = (0, u.A)(),
            eR = (0, v.U)("(max-width: 767px)")
          eb[0] !== ev || eb[1] !== ey
            ? ((t = { accountId: ev, userId: ey }), (eb[0] = ev), (eb[1] = ey), (eb[2] = t))
            : (t = eb[2])
          let eW = t,
            { data: eL } = (0, a._U)(h.km, eW),
            { profilePictureUrlAtLogin: eB } = (0, d.As)(),
            { isProfileVisible: ez } = (0, _.D)()
          eb[3] !== eW || eb[4] !== ez
            ? ((i = (0, x.m)({ ...eW, enabled: ez })), (eb[3] = eW), (eb[4] = ez), (eb[5] = i))
            : (i = eb[5])
          let { data: eO } = (0, l.I)(i)
          eb[6] !== ex || eb[7] !== eL?.email
            ? ((r = eL?.email?.trim() || ex), (eb[6] = ex), (eb[7] = eL?.email), (eb[8] = r))
            : (r = eb[8])
          let eU = r
          eb[9] !== ez || eb[10] !== eO || eb[11] !== eB || eb[12] !== eL
            ? ((y = (ez && eO?.profile_details.profile_picture_url?.trim()) || (null == eL ? eB : eL.picture)),
              (eb[9] = ez),
              (eb[10] = eO),
              (eb[11] = eB),
              (eb[12] = eL),
              (eb[13] = y))
            : (y = eb[13])
          let e$ = (0, f.Dv)(y),
            [eq, eK] = (0, o.useState)(eC),
            [eJ, eH] = (0, o.useState)(!1),
            [eV, eG] = (0, o.useState)(!1),
            [eQ, eZ] = (0, o.useState)(null),
            eX = (0, o.useRef)(null),
            eY = (0, o.useRef)(!1)
          ;(eb[14] !== eC || eb[15] !== e_ || eb[16] !== eT
            ? ((E = () => {
                let e = () => {
                  eY.current ||
                    "visible" !== document.visibilityState ||
                    ((eY.current = !0),
                    M(
                      eT,
                      e_,
                      "on_waitlist" === eC
                        ? "CODEX_BUSINESS_PROFILE_WAITLIST_EVENT_KIND_ALREADY_ON_WAITLIST_VIEWED"
                        : "CODEX_BUSINESS_PROFILE_WAITLIST_EVENT_KIND_INVITATION_VIEWED",
                    ))
                }
                return (
                  e(),
                  document.addEventListener("visibilitychange", e),
                  () => document.removeEventListener("visibilitychange", e)
                )
              }),
              (T = [eT, e_, eC]),
              (eb[14] = eC),
              (eb[15] = e_),
              (eb[16] = eT),
              (eb[17] = E),
              (eb[18] = T))
            : ((E = eb[17]), (T = eb[18])),
            (0, o.useEffect)(E, T),
            eb[19] === Symbol.for("react.memo_cache_sentinel")
              ? ((F = () => () => eX.current?.abort()), (eb[19] = F))
              : (F = eb[19]),
            eb[20] !== ev || eb[21] !== e_ || eb[22] !== ey
              ? ((R = [ev, ey, e_]), (eb[20] = ev), (eb[21] = e_), (eb[22] = ey), (eb[23] = R))
              : (R = eb[23]),
            (0, o.useEffect)(F, R))
          let e0 = "join_waitlist" !== eq,
            e1 = void 0 !== ek && ek && !e0,
            e5 = eR && !e0 ? A.W.backToChat : A.W.chatNavigation
          if (eb[24] !== eV || eb[25] !== ej || eb[26] !== e_ || eb[27] !== eq) {
            let e
            ;((L = eV ? "waitlist_join_error" : "waitlist_invitation"),
              "on_waitlist" === eq
                ? (L = "waitlist_already_joined")
                : "joined_here" === eq && (L = "waitlist_join_confirmation"),
              eb[31] !== ej || eb[32] !== e_
                ? ((e = { flow: "waitlist", journeyId: ej, interestType: e_ }),
                  (eb[31] = ej),
                  (eb[32] = e_),
                  (eb[33] = e))
                : (e = eb[33]),
              (W = e),
              (B = null != ej || (0, j.E)(L, "waitlist_join_confirmation", "waitlist_join_error")),
              (eb[24] = eV),
              (eb[25] = ej),
              (eb[26] = e_),
              (eb[27] = eq),
              (eb[28] = W),
              (eb[29] = L),
              (eb[30] = B))
          } else ((W = eb[28]), (L = eb[29]), (B = eb[30]))
          let e2 = B
          ;(eb[34] !== eQ
            ? ((z = () => {
                eQ?.focus({ preventScroll: !0 })
              }),
              (eb[34] = eQ),
              (eb[35] = z))
            : (z = eb[35]),
            eb[36] !== e0 || eb[37] !== eQ
              ? ((O = [eQ, e0]), (eb[36] = e0), (eb[37] = eQ), (eb[38] = O))
              : (O = eb[38]),
            (0, o.useLayoutEffect)(z, O),
            eb[39] !== eW || eb[40] !== W || eb[41] !== eT || eb[42] !== L
              ? ((U = function (e) {
                  ;((0, S.mn)(eT, eW, { ...W, screen: L, action: "closed" }), e())
                }),
                (eb[39] = eW),
                (eb[40] = W),
                (eb[41] = eT),
                (eb[42] = L),
                (eb[43] = U))
              : (U = eb[43]))
          let e3 = U
          eb[44] !== ev ||
          eb[45] !== eW ||
          eb[46] !== eM ||
          eb[47] !== e3 ||
          eb[48] !== W ||
          eb[49] !== e_ ||
          eb[50] !== e0 ||
          eb[51] !== eP ||
          eb[52] !== eD ||
          eb[53] !== eT ||
          eb[54] !== L ||
          eb[55] !== eA ||
          eb[56] !== ey
            ? (($ = async function () {
                if (null != eX.current) return
                if (e0) return void e3(eD)
                let e = new AbortController()
                ;((eX.current = e),
                  eH(!0),
                  eG(!1),
                  M(eT, e_, "CODEX_BUSINESS_PROFILE_WAITLIST_EVENT_KIND_JOIN_CLICKED"))
                let t = await (0, k.It)({ accountId: ev, userId: ey }, e_, e.signal, eA, eM).catch(D)
                e.signal.aborted ||
                  ((eX.current = null),
                  eH(!1),
                  "continue" === t
                    ? eP()
                    : "on_waitlist" === t
                      ? (eK("joined_here"), (0, S.mn)(eT, eW, { ...W, screen: L, action: "join_succeeded" }))
                      : (eG(!0), (0, S.mn)(eT, eW, { ...W, screen: L, action: "join_failed" })))
              }),
              (eb[44] = ev),
              (eb[45] = eW),
              (eb[46] = eM),
              (eb[47] = e3),
              (eb[48] = W),
              (eb[49] = e_),
              (eb[50] = e0),
              (eb[51] = eP),
              (eb[52] = eD),
              (eb[53] = eT),
              (eb[54] = L),
              (eb[55] = eA),
              (eb[56] = ey),
              (eb[57] = $))
            : ($ = eb[57])
          let e7 = $
          eb[58] !== ew || eb[59] !== e_ || eb[60] !== e0
            ? ((q = e0
                ? (0, s.jsx)(c.A, {
                    id: "businessProfiles.waitlist.joined.title",
                    defaultMessage: "You\u2019re on the waitlist",
                  })
                : (0, s.jsx)(c.A, {
                    id: "businessProfiles.waitlist.optIn.title",
                    defaultMessage:
                      "{interestType, select, claim {Join the waitlist to claim {name}} other {Join the waitlist to create {name}}}",
                    values: { interestType: e_, name: ew },
                  })),
              (eb[58] = ew),
              (eb[59] = e_),
              (eb[60] = e0),
              (eb[61] = q))
            : (q = eb[61])
          let e6 = q
          eb[62] !== ew || eb[63] !== e_ || eb[64] !== e0
            ? ((K = e0
                ? (0, s.jsx)(c.A, {
                    id: "businessProfiles.waitlist.joined.description",
                    defaultMessage:
                      "{interestType, select, claim {We\u2019ll email you when you can continue claiming {name} in ChatGPT.} other {We\u2019ll email you when you can continue creating {name} in ChatGPT.}}",
                    values: { interestType: e_, name: ew },
                  })
                : (0, s.jsx)(c.A, {
                    id: "businessProfiles.waitlist.optIn.description",
                    defaultMessage:
                      "We\u2019re gradually opening access to more businesses. Join the waitlist and we\u2019ll email you when you can continue.",
                  })),
              (eb[62] = ew),
              (eb[63] = e_),
              (eb[64] = e0),
              (eb[65] = K))
            : (K = eb[65])
          let e4 = K,
            e8 = eL?.name || eU || null
          ;(eb[66] !== e$ || eb[67] !== e8
            ? ((J = (0, s.jsx)(p.e, { alt: "", name: e8, src: e$, size: "sm" })),
              (eb[66] = e$),
              (eb[67] = e8),
              (eb[68] = J))
            : (J = eb[68]),
            eb[69] !== eU
              ? ((H = eU
                  ? (0, s.jsx)("span", { className: "break-all", children: eU })
                  : (0, s.jsx)(c.A, {
                      id: "businessProfiles.waitlist.currentAccount",
                      defaultMessage: "Current account",
                    })),
                (eb[69] = eU),
                (eb[70] = H))
              : (H = eb[70]),
            eb[71] !== J || eb[72] !== H
              ? ((V = (0, s.jsxs)("div", {
                  className:
                    "flex w-fit max-w-full items-center gap-2 rounded-xl border border-default p-4 text-sm font-semibold",
                  children: [J, H],
                })),
                (eb[71] = J),
                (eb[72] = H),
                (eb[73] = V))
              : (V = eb[73]))
          let e9 = V
          eb[74] !== eV
            ? ((G =
                eV &&
                (0, s.jsx)("p", {
                  role: "alert",
                  className: "text-danger",
                  children: (0, s.jsx)(c.A, {
                    id: "businessProfiles.waitlist.join.error",
                    defaultMessage: "Couldn\u2019t join the waitlist. Try again",
                  }),
                })),
              (eb[74] = eV),
              (eb[75] = G))
            : (G = eb[75])
          let te = G
          eb[76] !== eJ
            ? ((Q =
                eJ &&
                (0, s.jsx)("span", {
                  "aria-hidden": !0,
                  className: "absolute inset-0 flex items-center justify-center",
                  children: (0, s.jsx)(b.y, { as: "span", className: "icon-sm" }),
                })),
              (eb[76] = eJ),
              (eb[77] = Q))
            : (Q = eb[77])
          let tt = eJ ? "opacity-0" : void 0
          ;(eb[78] !== e0
            ? ((Z = e0
                ? (0, s.jsx)(c.A, { ...A.W.backToChat })
                : (0, s.jsx)(c.A, { id: "businessProfiles.waitlist.join", defaultMessage: "Join waitlist" })),
              (eb[78] = e0),
              (eb[79] = Z))
            : (Z = eb[79]),
            eb[80] !== tt || eb[81] !== Z
              ? ((X = (0, s.jsx)("span", { className: tt, children: Z })), (eb[80] = tt), (eb[81] = Z), (eb[82] = X))
              : (X = eb[82]),
            eb[83] !== eJ || eb[84] !== Q || eb[85] !== X
              ? ((Y = (0, s.jsxs)(m.$, {
                  type: "submit",
                  color: "primary",
                  size: "beaconAction",
                  className: "relative",
                  "aria-disabled": eJ,
                  "aria-busy": eJ,
                  children: [Q, X],
                })),
                (eb[83] = eJ),
                (eb[84] = Q),
                (eb[85] = X),
                (eb[86] = Y))
              : (Y = eb[86]))
          let ti = Y
          ;(eb[87] !== e3 || eb[88] !== e0 || eb[89] !== eN || eb[90] !== eD
            ? ((ee = () => e3(e0 ? eD : eN)), (eb[87] = e3), (eb[88] = e0), (eb[89] = eN), (eb[90] = eD), (eb[91] = ee))
            : (ee = eb[91]),
            eb[92] !== eJ
              ? ((et = {
                  onEscapeKeyDown: (e) => {
                    eJ && e.preventDefault()
                  },
                  onOpenAutoFocus: N,
                  onCloseAutoFocus: P,
                }),
                (eb[92] = eJ),
                (eb[93] = et))
              : (et = eb[93]))
          let ts = e2 ? L : null
          ;(eb[94] !== W || eb[95] !== ts
            ? ((ei = (0, s.jsx)(S.IN, { ...W, screen: ts })), (eb[94] = W), (eb[95] = ts), (eb[96] = ei))
            : (ei = eb[96]),
            eb[97] !== e1 || eb[98] !== e5 || eb[99] !== eF
              ? ((es = eF.formatMessage(e1 ? A.W.back : e5)),
                (eb[97] = e1),
                (eb[98] = e5),
                (eb[99] = eF),
                (eb[100] = es))
              : (es = eb[100]))
          let tn = e1 || (eR && !e0)
          return (
            eb[101] !== e1 || eb[102] !== e3 || eb[103] !== eN || eb[104] !== eD
              ? ((en = () => e3(e1 ? eN : eD)),
                (eb[101] = e1),
                (eb[102] = e3),
                (eb[103] = eN),
                (eb[104] = eD),
                (eb[105] = en))
              : (en = eb[105]),
            eb[106] !== eF ? ((er = eF.formatMessage(A.W.preview)), (eb[106] = eF), (eb[107] = er)) : (er = eb[107]),
            eb[108] !== eI || eb[109] !== eE
              ? ((el = eI
                  ? (0, s.jsx)(C.G, { manager: eI, isDraft: !0, isCreationPreview: !0, compactBottomPadding: !0 })
                  : eE),
                (eb[108] = eI),
                (eb[109] = eE),
                (eb[110] = el))
              : (el = eb[110]),
            eb[111] !== el
              ? ((ea = (0, s.jsx)("div", {
                  className: "w-full max-w-sm overflow-hidden rounded-3xl bg-surface",
                  children: el,
                })),
                (eb[111] = el),
                (eb[112] = ea))
              : (ea = eb[112]),
            eb[113] !== e7
              ? ((eo = (e) => {
                  ;(e.preventDefault(), e.stopPropagation(), e7())
                }),
                (eb[113] = e7),
                (eb[114] = eo))
              : (eo = eb[114]),
            eb[115] !== e6
              ? ((eu = (0, s.jsx)(g.L3, {
                  asChild: !0,
                  "aria-live": "polite",
                  children: (0, s.jsx)("h1", {
                    ref: eZ,
                    tabIndex: -1,
                    className: "text-heading-app leading-tight font-normal outline-none",
                    children: e6,
                  }),
                })),
                (eb[115] = e6),
                (eb[116] = eu))
              : (eu = eb[116]),
            eb[117] !== e4
              ? ((ec = (0, s.jsx)("p", { className: "text-sm text-secondary", children: e4 })),
                (eb[117] = e4),
                (eb[118] = ec))
              : (ec = eb[118]),
            eb[119] !== eu || eb[120] !== ec
              ? ((ed = (0, s.jsxs)("div", { className: "flex flex-col gap-1.5", children: [eu, ec] })),
                (eb[119] = eu),
                (eb[120] = ec),
                (eb[121] = ed))
              : (ed = eb[121]),
            eb[122] !== ti
              ? ((ef = (0, s.jsx)("div", { className: "flex flex-wrap items-center gap-2", children: ti })),
                (eb[122] = ti),
                (eb[123] = ef))
              : (ef = eb[123]),
            eb[124] !== e9 || eb[125] !== te || eb[126] !== eo || eb[127] !== ed || eb[128] !== ef
              ? ((eh = (0, s.jsxs)("form", {
                  className: "flex w-full max-w-125 flex-col gap-6",
                  onSubmit: eo,
                  children: [ed, e9, te, ef],
                })),
                (eb[124] = e9),
                (eb[125] = te),
                (eb[126] = eo),
                (eb[127] = ed),
                (eb[128] = ef),
                (eb[129] = eh))
              : (eh = eb[129]),
            eb[130] !== eJ ||
            eb[131] !== es ||
            eb[132] !== tn ||
            eb[133] !== en ||
            eb[134] !== er ||
            eb[135] !== ea ||
            eb[136] !== eh
              ? ((ep = (0, s.jsx)(I.Y, {
                  backLabel: es,
                  showBackLabel: tn,
                  onBack: en,
                  busy: eJ,
                  contentFirstOnMobile: !0,
                  previewLabel: er,
                  preview: ea,
                  content: eh,
                })),
                (eb[130] = eJ),
                (eb[131] = es),
                (eb[132] = tn),
                (eb[133] = en),
                (eb[134] = er),
                (eb[135] = ea),
                (eb[136] = eh),
                (eb[137] = ep))
              : (ep = eb[137]),
            eb[138] !== ei || eb[139] !== ep
              ? ((em = (0, s.jsxs)("main", {
                  className: "relative h-full overflow-y-auto bg-surface text-base text-default",
                  children: [ei, ep],
                })),
                (eb[138] = ei),
                (eb[139] = ep),
                (eb[140] = em))
              : (em = eb[140]),
            eb[141] !== eJ || eb[142] !== ee || eb[143] !== et || eb[144] !== em
              ? ((eg = (0, s.jsx)(I.d, {
                  modal: !0,
                  personaActive: !1,
                  closeDisabled: eJ,
                  onClose: ee,
                  contentProps: et,
                  children: em,
                })),
                (eb[141] = eJ),
                (eb[142] = ee),
                (eb[143] = et),
                (eb[144] = em),
                (eb[145] = eg))
              : (eg = eb[145]),
            eg
          )
        },
      },
    )
  },
  GEsy(e, t, i) {
    var s = i("niyd"),
      n = i("AApV")
    i.d(
      t,
      {},
      {
        o: function (e, t) {
          let i,
            r,
            l = (0, s.c)(4),
            [a, o] = (0, n.useState)(e)
          return (
            l[0] !== t || l[1] !== e
              ? ((i = () => {
                  let i = window.setTimeout(() => o(e), t)
                  return () => window.clearTimeout(i)
                }),
                (r = [e, t]),
                (l[0] = t),
                (l[1] = e),
                (l[2] = i),
                (l[3] = r))
              : ((i = l[2]), (r = l[3])),
            (0, n.useEffect)(i, r),
            a
          )
        },
      },
    )
  },
  iTWO(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "arrow-rotate-clockwise-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.641846, y: 1.641113, width: 12.716797, height: 12.716797 },
        visualBounds: { x: 1.641846, y: 1.641113, width: 12.716797, height: 12.716797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.641846, y: 1.641113, width: 12.716797, height: 12.716797 },
        center: { x: 8.000244, y: 7.999512 },
        insets: { top: 1.641113, right: 1.641357, bottom: 1.64209, left: 1.641846 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000244, y: 7.999512 }, foreground: { x: 8.000244, y: 7.999512 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.6375c2.225 0 4.175 1.1375 5.3125 2.8625v-1.3625c0-0.2875 0.225-0.525 0.525-0.525 0.2875 0 0.525 0.2375 0.525 0.525v2.9125c0 0.3-0.2375 0.525-0.525 0.525h-2.6c-0.2875 0-0.525-0.225-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h1.4625c-0.8875-1.6875-2.6625-2.8375-4.7-2.8375-2.9375 0-5.3125 2.375-5.3125 5.3125 0 2.925 2.375 5.3125 5.3125 5.3125 2.525 0 4.6375-1.7625 5.175-4.1375 0.0625-0.275 0.35-0.45 0.625-0.3875 0.2875 0.0625 0.4625 0.3375 0.4 0.625-0.6375 2.8375-3.175 4.95-6.2 4.95-3.5125 0-6.3625-2.85-6.3625-6.3625 0-3.5125 2.85-6.3625 6.3625-6.3625z" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { E: s })
  },
  zmHi(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "bar-chart-regular-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2, y: 2, width: 20, height: 20 },
        visualBounds: { x: 2, y: 2, width: 20, height: 20 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2, y: 2, width: 20, height: 20 },
        center: { x: 12, y: 12 },
        insets: { top: 2, right: 2, bottom: 2, left: 2 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.5 2.00625c1.36875 0 2.49375 1.10625 2.49375 2.49375v1.96875h3.50625c1.3875 0 2.49375 1.125 2.49375 2.5125v9.99375c0 1.65-1.33125 3-3 3h-3.76875c-0.075 0.01875-0.15 0.01875-0.225 0.01875-0.075 0-0.15 0-0.225-0.01875h-5.55c-0.075 0.01875-0.15 0.01875-0.225 0.01875-0.075 0-0.15 0-0.225-0.01875h-3.76875c-1.66875 0-3-1.35-3-3v-5.49375c0-1.3875 1.10625-2.5125 2.49375-2.5125h3.4875v-6.46875c0-1.3875 1.125-2.49375 2.5125-2.49375h3zM15.99375 19.96875h3c0.5625 0 1.0125-0.45 1.0125-0.99375v-9.99375c0-0.28125-0.225-0.50625-0.50625-0.50625h-3.50625v11.49375zM10.5 3.99375c-0.28125 0-0.50625 0.225-0.50625 0.50625v15.46875h3.99375v-15.46875c0-0.28125-0.20625-0.50625-0.4875-0.50625h-3zM4.5 12.975c-0.28125 0-0.50625 0.225-0.50625 0.50625v5.49375c0 0.54375 0.45 0.99375 1.0125 0.99375h2.98125v-6.99375h-3.4875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { w: s })
  },
  FMe2(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "list-star-regular-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 1.287598, y: 2.386719, width: 20.712402, height: 19.241211 },
        visualBounds: { x: 1.287598, y: 2.386719, width: 20.712402, height: 19.241211 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.287598, y: 2.386719, width: 20.712402, height: 19.241211 },
        center: { x: 11.643799, y: 12.007325 },
        insets: { top: 2.386719, right: 2, bottom: 2.37207, left: 1.287598 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 11.643799, y: 12.007325 },
          foreground: { x: 11.643799, y: 12.007325 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.96875 12.9375c0.54375-0.7125 1.65-0.7125 2.19375 0l0.1125 0.16875 0.825 1.4625 1.63125 0.3375c1.06875 0.20625 1.48125 1.48125 0.75 2.26875l-1.14375 1.2375 0.20625 1.66875c0.1125 1.06875-0.975 1.875-1.95 1.425l-1.5375-0.7125-1.51875 0.7125c-0.975 0.45-2.0625-0.35625-1.95-1.425l0.20625-1.66875-1.14375-1.2375c-0.73125-0.7875-0.3-2.0625 0.75-2.26875l1.65-0.3375 0.825-1.4625 0.09375-0.16875zM5.64375 15.80625c-0.1875 0.3375-0.54375 0.58125-0.91875 0.675l-0.8625 0.16875 0.6 0.61875c0.2625 0.3 0.39375 0.69375 0.3375 1.10625l-0.09375 0.84375 0.7875-0.35625 0.13125-0.05625c0.28125-0.09375 0.6-0.09375 0.88125 0l0.13125 0.05625 0.7875 0.35625-0.09375-0.84375c-0.05625-0.4125 0.075-0.80625 0.35625-1.10625l0.58125-0.61875-0.84375-0.16875c-0.39375-0.09375-0.73125-0.3375-0.9375-0.675l-0.4125-0.75-0.43125 0.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M21 16.0125c0.54375 0 0.99375 0.45 0.99375 0.99375 0 0.5625-0.45 1.0125-0.99375 1.0125h-8.00625c-0.54375 0-0.99375-0.45-0.99375-1.0125 0-0.54375 0.45-0.99375 0.99375-0.99375h8.00625z" fill="currentColor"/> <path d="M4.96875 2.925c0.54375-0.7125 1.65-0.7125 2.19375 0l0.1125 0.16875 0.825 1.4625 1.63125 0.31875c1.06875 0.225 1.48125 1.5 0.75 2.2875l-1.14375 1.2375 0.20625 1.66875c0.1125 1.06875-0.975 1.85625-1.95 1.40625l-1.5375-0.69375-1.51875 0.69375c-0.975 0.45-2.0625-0.3375-1.95-1.40625l0.20625-1.66875-1.14375-1.2375c-0.73125-0.7875-0.3-2.0625 0.75-2.2875l1.65-0.31875 0.825-1.4625 0.09375-0.16875zM5.64375 5.775c-0.1875 0.35625-0.54375 0.6-0.91875 0.675l-0.8625 0.16875 0.6 0.6375c0.2625 0.3 0.39375 0.69375 0.3375 1.0875l-0.09375 0.8625 0.7875-0.35625 0.13125-0.05625c0.28125-0.09375 0.6-0.09375 0.88125 0l0.13125 0.05625 0.7875 0.35625-0.09375-0.8625c-0.05625-0.39375 0.075-0.7875 0.35625-1.0875l0.58125-0.6375-0.84375-0.16875c-0.39375-0.075-0.73125-0.31875-0.9375-0.675l-0.4125-0.75-0.43125 0.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M21 6c0.54375 0 0.99375 0.45 0.99375 0.99375 0 0.5625-0.45 1.0125-0.99375 1.0125h-8.00625c-0.54375 0-0.99375-0.45-0.99375-1.0125 0-0.54375 0.45-0.99375 0.99375-0.99375h8.00625z" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { T: s })
  },
  h5tZ(e, t, i) {
    let s = (0, i("xvF4").a)({
      name: "verified-checkmark-regular-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 1.578613, y: 1.578125, width: 20.84314, height: 20.876343 },
        visualBounds: { x: 1.578613, y: 1.578125, width: 20.84314, height: 20.876343 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.578613, y: 1.578125, width: 20.84314, height: 20.876343 },
        center: { x: 12.000183, y: 12.016297 },
        insets: { top: 1.578125, right: 1.578247, bottom: 1.545532, left: 1.578613 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 12.000183, y: 12.016297 },
          foreground: { x: 12.000183, y: 12.016297 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M14.56875 8.45625c0.3-0.45 0.91875-0.58125 1.3875-0.2625 0.45 0.3 0.58125 0.91875 0.2625 1.3875l-4.14375 6.1875c-0.45 0.675-1.40625 0.75-1.95 0.16875l-2.25-2.4c-0.375-0.4125-0.35625-1.05 0.05625-1.425 0.39375-0.375 1.03125-0.35625 1.40625 0.05625l1.59375 1.70625 3.6375-5.41875z" fill="currentColor"/> <path d="M9.88125 2.45625c1.1625-1.1625 3.075-1.1625 4.2375 0l1.06875 1.06875c0.1875 0.1875 0.45 0.3 0.7125 0.3h1.275c1.65 0 3 1.35 3 3v1.275c0 0.2625 0.1125 0.525 0.3 0.7125l1.06875 1.06875c1.1625 1.1625 1.1625 3.075 0 4.2375l-1.06875 1.06875c-0.1875 0.1875-0.3 0.45-0.3 0.7125v1.35c0 1.65-1.35 3-3 3h-1.29375c-0.225 0-0.45 0.075-0.61875 0.225l-0.075 0.05625-1.0875 1.06875c-1.1625 1.14375-3.0375 1.14375-4.2 0l-1.10625-1.0875c-0.1875-0.16875-0.43125-0.28125-0.675-0.28125l-1.35-0.01875c-1.63125-0.0375-2.94375-1.36875-2.94375-3v-1.3125c0-0.2625-0.1125-0.525-0.3-0.7125l-1.06875-1.06875c-1.1625-1.1625-1.1625-3.075 0-4.2375l1.06875-1.06875c0.1875-0.1875 0.3-0.45 0.3-0.7125v-1.275c0-1.65 1.35-3 3-3h1.275c0.2625 0 0.525-0.1125 0.7125-0.3l1.06875-1.06875zM12.7125 3.8625c-0.39375-0.375-1.03125-0.375-1.425 0l-1.06875 1.0875c-0.5625 0.5625-1.33125 0.88125-2.11875 0.88125h-1.275c-0.54375 0-0.99375 0.45-0.99375 0.99375v1.275c0 0.7875-0.31875 1.55625-0.88125 2.11875l-1.0875 1.06875c-0.375 0.39375-0.375 1.03125 0 1.425l1.0875 1.06875c0.5625 0.5625 0.88125 1.33125 0.88125 2.11875v1.3125c0 0.54375 0.43125 0.99375 0.975 0.99375l1.35 0.01875c0.75 0.01875 1.48125 0.31875 2.04375 0.8625l1.10625 1.0875c0.375 0.375 1.0125 0.375 1.3875 0l1.10625-1.06875 0.20625-0.20625c0.54375-0.4125 1.2-0.65625 1.875-0.65625h1.29375c0.54375 0 0.99375-0.45 0.99375-0.99375v-1.35c0-0.7875 0.31875-1.55625 0.88125-2.11875l1.0875-1.06875c0.375-0.39375 0.375-1.03125 0-1.425l-1.0875-1.06875c-0.5625-0.5625-0.88125-1.33125-0.88125-2.11875v-1.275c0-0.54375-0.45-0.99375-0.99375-0.99375h-1.275c-0.7875 0-1.55625-0.31875-2.11875-0.88125l-1.06875-1.0875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    i.d(t, {}, { G: s })
  },
  LwFr(e, t, i) {
    function s(e) {
      return Array.isArray ? Array.isArray(e) : "[object Array]" === c(e)
    }
    function n(e) {
      return null == e
        ? ""
        : (function (e) {
            if ("string" == typeof e) return e
            if ("bigint" == typeof e) return e.toString()
            let t = e + ""
            return "0" == t && 1 / e == -1 / 0 ? "-0" : t
          })(e)
    }
    function r(e) {
      return "string" == typeof e
    }
    function l(e) {
      return "number" == typeof e
    }
    function a(e) {
      return "object" == typeof e
    }
    function o(e) {
      return null != e
    }
    function u(e) {
      return !e.trim().length
    }
    function c(e) {
      return null == e ? (void 0 === e ? "[object Undefined]" : "[object Null]") : Object.prototype.toString.call(e)
    }
    let d = "Invalid doc index: must be a non-negative integer within the bounds of the docs array",
      f = Object.prototype.hasOwnProperty
    var h = class {
      constructor(e) {
        ;((this._keys = []), (this._keyMap = {}))
        let t = 0
        ;(e.forEach((e) => {
          let i = p(e)
          ;(this._keys.push(i), (this._keyMap[i.id] = i), (t += i.weight))
        }),
          this._keys.forEach((e) => {
            e.weight /= t
          }))
      }
      get(e) {
        return this._keyMap[e]
      }
      keys() {
        return this._keys
      }
      toJSON() {
        return JSON.stringify(this._keys)
      }
    }
    function p(e) {
      let t = null,
        i = null,
        n = null,
        l = 1,
        a = null
      if (r(e) || s(e)) ((n = e), (t = m(e)), (i = g(e)))
      else {
        if (!f.call(e, "name")) throw Error("Missing name property in key")
        let s = e.name
        if (((n = s), f.call(e, "weight") && void 0 !== e.weight && (l = e.weight) <= 0)) {
          let e
          throw Error(((e = g(s)), `Property 'weight' in key '${e}' must be a positive integer`))
        }
        ;((t = m(s)), (i = g(s)), (a = e.getFn ?? null))
      }
      return { path: t, id: i, weight: l, src: n, getFn: a }
    }
    function m(e) {
      return s(e) ? e : e.split(".")
    }
    function g(e) {
      return s(e) ? e.join(".") : e
    }
    let b = Object.freeze({
      isCaseSensitive: !1,
      ignoreDiacritics: !1,
      includeScore: !1,
      keys: [],
      shouldSort: !0,
      sortFn: (e, t) => (e.score === t.score ? (e.idx < t.idx ? -1 : 1) : e.score < t.score ? -1 : 1),
      includeMatches: !1,
      findAllMatches: !1,
      minMatchCharLength: 1,
      location: 0,
      threshold: 0.6,
      distance: 100,
      useExtendedSearch: !1,
      useTokenSearch: !1,
      tokenize: void 0,
      tokenMatch: "any",
      getFn: function (e, t) {
        let i = [],
          u = !1,
          d = (e, t, f, h) => {
            if (o(e))
              if (t[f]) {
                var p, m
                let g = e[t[f]]
                if (!o(g)) return
                if (
                  f === t.length - 1 &&
                  (r(g) ||
                    l(g) ||
                    !0 === (p = g) ||
                    !1 === p ||
                    (a((m = p)) && null !== m && "[object Boolean]" == c(p)) ||
                    "bigint" == typeof g)
                )
                  i.push(void 0 !== h ? { v: n(g), i: h } : n(g))
                else if (s(g)) {
                  u = !0
                  for (let e = 0, i = g.length; e < i; e += 1) d(g[e], t, f + 1, e)
                } else t.length && d(g, t, f + 1, h)
              } else i.push(void 0 !== h ? { v: e, i: h } : e)
          }
        return (d(e, r(t) ? t.split(".") : t, 0), u ? i : i[0])
      },
      ignoreLocation: !1,
      ignoreFieldNorm: !1,
      fieldNormWeight: 1,
    })
    var v = class {
      constructor({ getFn: e = b.getFn, fieldNormWeight: t = b.fieldNormWeight } = {}) {
        ;((this.norm = (function (e = 1, t = 3) {
          let i = new Map(),
            s = Math.pow(10, t)
          return {
            get(t) {
              let n = 0,
                r = !1
              for (let e = 0; e < t.length; e++) {
                var l
                ;((l = t.charCodeAt(e)) >= 9 && l <= 13) || 32 === l || 160 === l ? (r = !1) : r || (n++, (r = !0))
              }
              if ((0 === n && (n = 1), i.has(n))) return i.get(n)
              let a = Math.round(s / Math.pow(n, 0.5 * e)) / s
              return (i.set(n, a), a)
            },
            clear() {
              i.clear()
            },
          }
        })(t, 3)),
          (this.getFn = e),
          (this.isCreated = !1),
          (this.docs = []),
          (this.keys = []),
          (this._keysMap = {}),
          this.setIndexRecords())
      }
      setSources(e = []) {
        this.docs = e
      }
      setIndexRecords(e = []) {
        this.records = e
      }
      setKeys(e = []) {
        ;((this.keys = e),
          (this._keysMap = {}),
          e.forEach((e, t) => {
            this._keysMap[e.id] = t
          }))
      }
      create() {
        if (this.isCreated || !this.docs.length) return
        this.isCreated = !0
        let e = this.docs.length
        this.records = Array(e)
        let t = 0
        if (r(this.docs[0]))
          for (let i = 0; i < e; i++) {
            let e = this._createStringRecord(this.docs[i], i)
            e && (this.records[t++] = e)
          }
        else for (let i = 0; i < e; i++) this.records[t++] = this._createObjectRecord(this.docs[i], i)
        ;((this.records.length = t), this.norm.clear())
      }
      add(e, t) {
        if (!Number.isInteger(t) || t < 0) throw Error(d)
        if (r(e)) {
          let i = this._createStringRecord(e, t)
          return (i && this.records.push(i), i)
        }
        let i = this._createObjectRecord(e, t)
        return (this.records.push(i), i)
      }
      removeAt(e) {
        if (!Number.isInteger(e) || e < 0) throw Error(d)
        for (let t = 0, i = this.records.length; t < i; t += 1)
          if (this.records[t].i === e) {
            this.records.splice(t, 1)
            break
          }
        for (let t = 0, i = this.records.length; t < i; t += 1) this.records[t].i > e && (this.records[t].i -= 1)
      }
      removeAll(e) {
        let t = new Set()
        for (let i of e) Number.isInteger(i) && i >= 0 && t.add(i)
        if (0 === t.size) return
        this.records = this.records.filter((e) => !t.has(e.i))
        let i = Array.from(t).sort((e, t) => e - t)
        for (let e of this.records) {
          let t = 0,
            s = i.length
          for (; t < s;) {
            let n = (t + s) >>> 1
            i[n] < e.i ? (t = n + 1) : (s = n)
          }
          e.i -= t
        }
      }
      getValueForItemAtKeyId(e, t) {
        return e[this._keysMap[t]]
      }
      size() {
        return this.records.length
      }
      _createStringRecord(e, t) {
        return !o(e) || u(e) ? null : { v: e, i: t, n: this.norm.get(e) }
      }
      _createObjectRecord(e, t) {
        let i = { i: t, $: {} }
        for (let t = 0, l = this.keys.length; t < l; t++) {
          let l = this.keys[t],
            a = l.getFn ? l.getFn(e) : this.getFn(e, l.path)
          if (o(a)) {
            if (s(a)) {
              let e = []
              for (let t = 0, i = a.length; t < i; t += 1) {
                let i = a[t]
                if (o(i)) {
                  if (r(i)) {
                    if (!u(i)) {
                      let s = { v: i, i: t, n: this.norm.get(i) }
                      e.push(s)
                    }
                  } else if (o(i.v)) {
                    let t = r(i.v) ? i.v : n(i.v)
                    if (!u(t)) {
                      let s = { v: t, i: i.i, n: this.norm.get(t) }
                      e.push(s)
                    }
                  }
                }
              }
              i.$[t] = e
            } else if (r(a) && !u(a)) {
              let e = { v: a, n: this.norm.get(a) }
              i.$[t] = e
            }
          }
        }
        return i
      }
      toJSON() {
        return { keys: this.keys.map(({ getFn: e, ...t }) => t), records: this.records }
      }
    }
    function y(e, t, { getFn: i = b.getFn, fieldNormWeight: s = b.fieldNormWeight } = {}) {
      let n = new v({ getFn: i, fieldNormWeight: s })
      return (n.setKeys(e.map(p)), n.setSources(t), n.create(), n)
    }
    function x(e) {
      if (e.length <= 1) return e
      e.sort((e, t) => e[0] - t[0] || e[1] - t[1])
      let t = [e[0]]
      for (let i = 1, s = e.length; i < s; i += 1) {
        let s = t[t.length - 1],
          n = e[i]
        n[0] <= s[1] + 1 ? (s[1] = Math.max(s[1], n[1])) : t.push(n)
      }
      return t
    }
    let w = {
        ł: "l",
        Ł: "L",
        đ: "d",
        Đ: "D",
        "\xf8": "o",
        "\xd8": "O",
        ħ: "h",
        Ħ: "H",
        ŧ: "t",
        Ŧ: "T",
        ı: "i",
        "\xdf": "ss",
      },
      _ = RegExp("[" + Object.keys(w).join("") + "]", "g"),
      j =
        "function" == typeof String.prototype.normalize
          ? (e) =>
              e
                .normalize("NFD")
                .replace(
                  /[\u0300-\u036F\u0483-\u0489\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E4\u06E7\u06E8\u06EA-\u06ED\u0711\u0730-\u074A\u07A6-\u07B0\u07EB-\u07F3\u07FD\u0816-\u0819\u081B-\u0823\u0825-\u0827\u0829-\u082D\u0859-\u085B\u08D3-\u08E1\u08E3-\u0903\u093A-\u093C\u093E-\u094F\u0951-\u0957\u0962\u0963\u0981-\u0983\u09BC\u09BE-\u09C4\u09C7\u09C8\u09CB-\u09CD\u09D7\u09E2\u09E3\u09FE\u0A01-\u0A03\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A70\u0A71\u0A75\u0A81-\u0A83\u0ABC\u0ABE-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AE2\u0AE3\u0AFA-\u0AFF\u0B01-\u0B03\u0B3C\u0B3E-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B62\u0B63\u0B82\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD7\u0C00-\u0C04\u0C3E-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C62\u0C63\u0C81-\u0C83\u0CBC\u0CBE-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CE2\u0CE3\u0D00-\u0D03\u0D3B\u0D3C\u0D3E-\u0D44\u0D46-\u0D48\u0D4A-\u0D4D\u0D57\u0D62\u0D63\u0D82\u0D83\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DF2\u0DF3\u0E31\u0E34-\u0E3A\u0E47-\u0E4E\u0EB1\u0EB4-\u0EB9\u0EBB\u0EBC\u0EC8-\u0ECD\u0F18\u0F19\u0F35\u0F37\u0F39\u0F3E\u0F3F\u0F71-\u0F84\u0F86\u0F87\u0F8D-\u0F97\u0F99-\u0FBC\u0FC6\u102B-\u103E\u1056-\u1059\u105E-\u1060\u1062-\u1064\u1067-\u106D\u1071-\u1074\u1082-\u108D\u108F\u109A-\u109D\u135D-\u135F\u1712-\u1714\u1732-\u1734\u1752\u1753\u1772\u1773\u17B4-\u17D3\u17DD\u180B-\u180D\u1885\u1886\u18A9\u1920-\u192B\u1930-\u193B\u1A17-\u1A1B\u1A55-\u1A5E\u1A60-\u1A7C\u1A7F\u1AB0-\u1ABE\u1B00-\u1B04\u1B34-\u1B44\u1B6B-\u1B73\u1B80-\u1B82\u1BA1-\u1BAD\u1BE6-\u1BF3\u1C24-\u1C37\u1CD0-\u1CD2\u1CD4-\u1CE8\u1CED\u1CF2-\u1CF4\u1CF7-\u1CF9\u1DC0-\u1DF9\u1DFB-\u1DFF\u20D0-\u20F0\u2CEF-\u2CF1\u2D7F\u2DE0-\u2DFF\u302A-\u302F\u3099\u309A\uA66F-\uA672\uA674-\uA67D\uA69E\uA69F\uA6F0\uA6F1\uA802\uA806\uA80B\uA823-\uA827\uA880\uA881\uA8B4-\uA8C5\uA8E0-\uA8F1\uA8FF\uA926-\uA92D\uA947-\uA953\uA980-\uA983\uA9B3-\uA9C0\uA9E5\uAA29-\uAA36\uAA43\uAA4C\uAA4D\uAA7B-\uAA7D\uAAB0\uAAB2-\uAAB4\uAAB7\uAAB8\uAABE\uAABF\uAAC1\uAAEB-\uAAEF\uAAF5\uAAF6\uABE3-\uABEA\uABEC\uABED\uFB1E\uFE00-\uFE0F\uFE20-\uFE2F]/g,
                  "",
                )
                .replace(_, (e) => w[e])
          : (e) => e
    var A = class {
      constructor(
        e,
        {
          location: t = b.location,
          threshold: i = b.threshold,
          distance: s = b.distance,
          includeMatches: n = b.includeMatches,
          findAllMatches: r = b.findAllMatches,
          minMatchCharLength: l = b.minMatchCharLength,
          isCaseSensitive: a = b.isCaseSensitive,
          ignoreDiacritics: o = b.ignoreDiacritics,
          ignoreLocation: u = b.ignoreLocation,
        } = {},
      ) {
        if (
          ((this.options = {
            location: t,
            threshold: i,
            distance: s,
            includeMatches: n,
            findAllMatches: r,
            minMatchCharLength: l,
            isCaseSensitive: a,
            ignoreDiacritics: o,
            ignoreLocation: u,
          }),
          (e = a ? e : e.toLowerCase()),
          (e = o ? j(e) : e),
          (this.pattern = e),
          (this.chunks = []),
          !this.pattern.length)
        )
          return
        let c = (e, t) => {
            this.chunks.push({
              pattern: e,
              alphabet: (function (e) {
                let t = {}
                for (let i = 0, s = e.length; i < s; i += 1) {
                  let n = e.charAt(i)
                  t[n] = (t[n] || 0) | (1 << (s - i - 1))
                }
                return t
              })(e),
              startIndex: t,
            })
          },
          d = this.pattern.length
        if (d > 32) {
          let e = 0,
            t = d % 32,
            i = d - t
          for (; e < i;) (c(this.pattern.substr(e, 32), e), (e += 32))
          if (t) {
            let e = d - 32
            c(this.pattern.substr(e), e)
          }
        } else c(this.pattern, 0)
      }
      searchIn(e) {
        let { isCaseSensitive: t, ignoreDiacritics: i, includeMatches: s } = this.options
        if (((e = t ? e : e.toLowerCase()), (e = i ? j(e) : e), this.pattern === e)) {
          if (e.length < this.options.minMatchCharLength) return { isMatch: !1, score: 1 }
          let t = { isMatch: !0, score: 0 }
          return (s && (t.indices = [[0, e.length - 1]]), t)
        }
        let {
            location: n,
            distance: r,
            threshold: l,
            findAllMatches: a,
            minMatchCharLength: o,
            ignoreLocation: u,
          } = this.options,
          c = [],
          d = 0,
          f = !1
        this.chunks.forEach(({ pattern: t, alphabet: i, startIndex: h }) => {
          let {
            isMatch: p,
            score: m,
            indices: g,
          } = (function (
            e,
            t,
            i,
            {
              location: s = b.location,
              distance: n = b.distance,
              threshold: r = b.threshold,
              findAllMatches: l = b.findAllMatches,
              minMatchCharLength: a = b.minMatchCharLength,
              includeMatches: o = b.includeMatches,
              ignoreLocation: u = b.ignoreLocation,
            } = {},
          ) {
            let c
            if (t.length > 32) throw Error("Pattern length exceeds max of 32.")
            let d = t.length,
              f = e.length,
              h = Math.max(0, Math.min(s, f)),
              p = r,
              m = h,
              g = (e, t) => {
                let i = e / d
                if (u) return i
                let s = Math.abs(h - t)
                return n ? i + s / n : s ? 1 : i
              },
              v = a > 1 || o,
              y = v ? Array(f) : []
            for (; (c = e.indexOf(t, m)) > -1;)
              if (((p = Math.min(g(0, c), p)), (m = c + d), v)) {
                let e = 0
                for (; e < d;) ((y[c + e] = 1), (e += 1))
              }
            m = -1
            let x = [],
              w = 1,
              _ = 0,
              j = d + f,
              A = 1 << (d - 1)
            for (let t = 0; t < d; t += 1) {
              let s = 0,
                n = j
              for (; s < n;) (g(t, h + n) <= p ? (s = n) : (j = n), (n = Math.floor((j - s) / 2 + s)))
              j = n
              let r = Math.max(1, h - n + 1),
                a = l ? f : Math.min(h + n, f) + d,
                o = Array(a + 2)
              o[a + 1] = (1 << t) - 1
              for (let s = a; s >= r; s -= 1) {
                let n = s - 1,
                  l = i[e[n]]
                if (
                  ((o[s] = ((o[s + 1] << 1) | 1) & l),
                  t && (o[s] |= ((x[s + 1] | x[s]) << 1) | 1 | x[s + 1]),
                  o[s] & A && (w = g(t, n)) <= p)
                ) {
                  if (((p = w), (m = n), (_ = t), m <= h)) break
                  r = Math.max(1, 2 * h - m)
                }
              }
              if (g(t + 1, h) > p) break
              x = o
            }
            if (v && m >= 0) {
              let t = Math.min(f - 1, m + d - 1 + _)
              for (let s = m; s <= t; s += 1) i[e[s]] && (y[s] = 1)
            }
            let S = { isMatch: m >= 0, score: Math.max(0.001, w) }
            if (v) {
              let e = (function (e = [], t = b.minMatchCharLength) {
                let i = [],
                  s = -1,
                  n = -1,
                  r = 0
                for (let l = e.length; r < l; r += 1) {
                  let l = e[r]
                  l && -1 === s ? (s = r) : l || -1 === s || ((n = r - 1) - s + 1 >= t && i.push([s, n]), (s = -1))
                }
                return (e[r - 1] && r - s >= t && i.push([s, r - 1]), i)
              })(y, a)
              e.length ? o && (S.indices = e) : (S.isMatch = !1)
            }
            return S
          })(e, t, i, {
            location: n + h,
            distance: r,
            threshold: l,
            findAllMatches: a,
            minMatchCharLength: o,
            includeMatches: s,
            ignoreLocation: u,
          })
          ;(p && (f = !0), (d += m), p && g && c.push(...g))
        })
        let h = { isMatch: f, score: f ? d / this.chunks.length : 1 }
        return (f && s && (h.indices = x(c)), h)
      }
    }
    let S = new Set(["fuzzy", "include"]),
      C = [
        {
          type: "exact",
          multiRegex: /^="(.*)"$/,
          singleRegex: /^=(.*)$/,
          create: (e) => ({
            type: "exact",
            search(t) {
              let i = t === e
              return { isMatch: i, score: +!i, indices: [0, e.length - 1] }
            },
          }),
        },
        {
          type: "include",
          multiRegex: /^'"(.*)"$/,
          singleRegex: /^'(.*)$/,
          create: (e) => ({
            type: "include",
            search(t) {
              let i,
                s = 0,
                n = [],
                r = e.length
              for (; (i = t.indexOf(e, s)) > -1;) ((s = i + r), n.push([i, s - 1]))
              let l = !!n.length
              return { isMatch: l, score: +!l, indices: n }
            },
          }),
        },
        {
          type: "prefix-exact",
          multiRegex: /^\^"(.*)"$/,
          singleRegex: /^\^(.*)$/,
          create: (e) => ({
            type: "prefix-exact",
            search(t) {
              let i = t.startsWith(e)
              return { isMatch: i, score: +!i, indices: [0, e.length - 1] }
            },
          }),
        },
        {
          type: "inverse-prefix-exact",
          multiRegex: /^!\^"(.*)"$/,
          singleRegex: /^!\^(.*)$/,
          create: (e) => ({
            type: "inverse-prefix-exact",
            search(t) {
              let i = !t.startsWith(e)
              return { isMatch: i, score: +!i, indices: [0, t.length - 1] }
            },
          }),
        },
        {
          type: "inverse-suffix-exact",
          multiRegex: /^!"(.*)"\$$/,
          singleRegex: /^!(.*)\$$/,
          create: (e) => ({
            type: "inverse-suffix-exact",
            search(t) {
              let i = !t.endsWith(e)
              return { isMatch: i, score: +!i, indices: [0, t.length - 1] }
            },
          }),
        },
        {
          type: "suffix-exact",
          multiRegex: /^"(.*)"\$$/,
          singleRegex: /^(.*)\$$/,
          create: (e) => ({
            type: "suffix-exact",
            search(t) {
              let i = t.endsWith(e)
              return { isMatch: i, score: +!i, indices: [t.length - e.length, t.length - 1] }
            },
          }),
        },
        {
          type: "inverse-exact",
          multiRegex: /^!"(.*)"$/,
          singleRegex: /^!(.*)$/,
          create: (e) => ({
            type: "inverse-exact",
            search(t) {
              let i = -1 === t.indexOf(e)
              return { isMatch: i, score: +!i, indices: [0, t.length - 1] }
            },
          }),
        },
        {
          type: "fuzzy",
          multiRegex: /^"(.*)"$/,
          singleRegex: /^(.*)$/,
          create: (e, t = {}) => {
            let i = new A(e, {
              location: t.location ?? b.location,
              threshold: t.threshold ?? b.threshold,
              distance: t.distance ?? b.distance,
              includeMatches: t.includeMatches ?? b.includeMatches,
              findAllMatches: t.findAllMatches ?? b.findAllMatches,
              minMatchCharLength: t.minMatchCharLength ?? b.minMatchCharLength,
              isCaseSensitive: t.isCaseSensitive ?? b.isCaseSensitive,
              ignoreDiacritics: t.ignoreDiacritics ?? b.ignoreDiacritics,
              ignoreLocation: t.ignoreLocation ?? b.ignoreLocation,
            })
            return { type: "fuzzy", search: (e) => i.searchIn(e) }
          },
        },
      ],
      I = C.length
    function k(e, t) {
      let i = e.match(t)
      return i ? i[1] : null
    }
    var E = class {
      constructor(
        e,
        {
          isCaseSensitive: t = b.isCaseSensitive,
          ignoreDiacritics: i = b.ignoreDiacritics,
          includeMatches: s = b.includeMatches,
          minMatchCharLength: n = b.minMatchCharLength,
          ignoreLocation: r = b.ignoreLocation,
          findAllMatches: l = b.findAllMatches,
          location: a = b.location,
          threshold: o = b.threshold,
          distance: u = b.distance,
        } = {},
      ) {
        ;((this.query = null),
          (this.options = {
            isCaseSensitive: t,
            ignoreDiacritics: i,
            includeMatches: s,
            minMatchCharLength: n,
            findAllMatches: l,
            ignoreLocation: r,
            location: a,
            threshold: o,
            distance: u,
          }),
          (e = t ? e : e.toLowerCase()),
          (e = i ? j(e) : e),
          (this.pattern = e),
          (this.query = (function (e, t = {}) {
            return e
              .replace(/\\\|/g, "\0")
              .split("|")
              .map((e) => {
                let i = (function (e) {
                    let t = [],
                      i = e.length,
                      s = 0
                    for (; s < i;) {
                      for (; s < i && " " === e[s];) s++
                      if (s >= i) break
                      let n = s
                      for (; n < i && " " !== e[n] && '"' !== e[n];) n++
                      if (n < i && '"' === e[n]) {
                        for (n++; n < i;) {
                          if ('"' === e[n]) {
                            let t = n + 1
                            if (t >= i || " " === e[t]) {
                              n++
                              break
                            }
                            if ("$" === e[t] && (t + 1 >= i || " " === e[t + 1])) {
                              n += 2
                              break
                            }
                          }
                          n++
                        }
                        ;(t.push(e.substring(s, n)), (s = n))
                      } else {
                        for (; n < i && " " !== e[n];) n++
                        ;(t.push(e.substring(s, n)), (s = n))
                      }
                    }
                    return t
                  })(e.replace(/\u0000/g, "|").trim()).filter((e) => e && !!e.trim()),
                  s = []
                for (let e = 0, n = i.length; e < n; e += 1) {
                  let n = i[e],
                    r = !1,
                    l = -1
                  for (; !r && ++l < I;) {
                    let e = C[l],
                      i = k(n, e.multiRegex)
                    i && (s.push(e.create(i, t)), (r = !0))
                  }
                  if (!r)
                    for (l = -1; ++l < I;) {
                      let e = C[l],
                        i = k(n, e.singleRegex)
                      if (i) {
                        s.push(e.create(i, t))
                        break
                      }
                    }
                }
                return s
              })
          })(this.pattern, this.options)))
      }
      static condition(e, t) {
        return t.useExtendedSearch
      }
      searchIn(e) {
        let t = this.query
        if (!t) return { isMatch: !1, score: 1 }
        let { includeMatches: i, isCaseSensitive: s, ignoreDiacritics: n } = this.options
        ;((e = s ? e : e.toLowerCase()), (e = n ? j(e) : e))
        let r = 0,
          l = [],
          a = 0,
          o = !1
        for (let s = 0, n = t.length; s < n; s += 1) {
          let n = t[s]
          ;((l.length = 0), (r = 0), (o = !1))
          for (let t = 0, s = n.length; t < s; t += 1) {
            let s = n[t],
              { isMatch: u, indices: c, score: d } = s.search(e)
            if (u)
              ((r += 1),
                (a += d),
                s.type.startsWith("inverse") && (o = !0),
                i && (S.has(s.type) ? l.push(...c) : l.push(c)))
            else {
              ;((a = 0), (r = 0), (l.length = 0), (o = !1))
              break
            }
          }
          if (r) {
            let e = { isMatch: !0, score: a / r }
            return (o && (e.hasInverse = !0), i && (e.indices = x(l)), e)
          }
        }
        return { isMatch: !1, score: 1 }
      }
    }
    let P = []
    function N(...e) {
      P.push(...e)
    }
    function D(e, t) {
      for (let i = 0, s = P.length; i < s; i += 1) {
        let s = P[i]
        if (s.condition(e, t)) return new s(e, t)
      }
      return new A(e, t)
    }
    let M = "$and",
      T = "$path",
      F = (e) => !!(e[M] || e.$or),
      R = (e) => ({ [M]: Object.keys(e).map((t) => ({ [t]: e[t] })) })
    function W(e, t, { auto: i = !0 } = {}) {
      let n = (e) => {
        if (r(e)) {
          let s = { keyId: null, pattern: e }
          return (i && (s.searcher = D(e, t)), s)
        }
        let l = Object.keys(e),
          o = !!e[T]
        if (!o && l.length > 1 && !F(e)) return n(R(e))
        if (!s(e) && a(e) && !F(e)) {
          let s = o ? e[T] : l[0],
            n = o ? e.$val : e[s]
          if (!r(n)) throw Error(`Invalid value for key ${s}`)
          let a = { keyId: g(s), pattern: n }
          return (i && (a.searcher = D(n, t)), a)
        }
        let u = { children: [], operator: l[0] }
        return (
          l.forEach((t) => {
            let i = e[t]
            s(i) &&
              i.forEach((e) => {
                u.children.push(n(e))
              })
          }),
          u
        )
      }
      return (F(e) || (e = R(e)), n(e))
    }
    function L(e, { ignoreFieldNorm: t = b.ignoreFieldNorm }) {
      let i = 1
      return (
        e.forEach(({ key: e, norm: s, score: n }) => {
          let r = e ? e.weight : null
          i *= Math.pow(0 === n && r ? Number.EPSILON : n, (r || 1) * (t ? 1 : s))
        }),
        i
      )
    }
    var B = class {
      constructor(e, t) {
        ;((this.limit = e), (this.heap = []), (this.comparator = t))
      }
      get size() {
        return this.heap.length
      }
      insert(e) {
        this.size < this.limit
          ? (this.heap.push(e), this._bubbleUp(this.size - 1))
          : 0 > this.comparator(e, this.heap[0]) && ((this.heap[0] = e), this._sinkDown(0))
      }
      extractSorted() {
        return this.heap.sort(this.comparator)
      }
      _bubbleUp(e) {
        let t = this.heap
        for (; e > 0;) {
          let i = (e - 1) >> 1
          if (0 >= this.comparator(t[e], t[i])) break
          let s = t[e]
          ;((t[e] = t[i]), (t[i] = s), (e = i))
        }
      }
      _sinkDown(e) {
        let t = this.heap,
          i = t.length,
          s = e
        do {
          let n = 2 * (e = s) + 1,
            r = 2 * e + 2
          if (
            (n < i && this.comparator(t[n], t[s]) > 0 && (s = n),
            r < i && this.comparator(t[r], t[s]) > 0 && (s = r),
            s !== e)
          ) {
            let i = t[e]
            ;((t[e] = t[s]), (t[s] = i))
          }
        } while (s !== e)
      }
    }
    let z = /[\p{L}\p{M}\p{N}_]+/gu,
      O = new WeakSet()
    function U({ isCaseSensitive: e = !1, ignoreDiacritics: t = !1, tokenize: i } = {}) {
      let s = (function (e) {
        if ("function" == typeof e) {
          let t = !1
          return (i) => {
            let s = e(i)
            if (!t && ((t = !0), !Array.isArray(s) || s.some((e) => "string" != typeof e)))
              throw Error(
                `[Fuse] tokenize function must return string[]; received ${Array.isArray(s) ? "array containing non-strings" : typeof s}.`,
              )
            return s
          }
        }
        if (e instanceof RegExp)
          return (
            !e.global &&
              (O.has(e) ||
                (O.add(e),
                console.warn(
                  `[Fuse] tokenize regex ${e} lacks the global flag; only the first match per text will be returned. Add the 'g' flag.`,
                ))),
            (t) => t.match(e) || []
          )
        return (e) => e.match(z) || []
      })(i)
      return { tokenize: (i) => (e || (i = i.toLowerCase()), t && (i = j(i)), s(i)) }
    }
    var $ = class {
      static condition(e, t) {
        return t.useTokenSearch
      }
      constructor(e, t) {
        ;((this.options = t),
          (this.analyzer = U({
            isCaseSensitive: t.isCaseSensitive,
            ignoreDiacritics: t.ignoreDiacritics,
            tokenize: t.tokenize,
          })))
        let i = this.analyzer.tokenize(e),
          { df: s, fieldCount: n } = t._invertedIndex
        for (let e of ((this.termSearchers = []), (this.idfWeights = []), i)) {
          this.termSearchers.push(
            new A(e, {
              location: t.location,
              threshold: t.threshold,
              distance: t.distance,
              includeMatches: t.includeMatches,
              findAllMatches: t.findAllMatches,
              minMatchCharLength: t.minMatchCharLength,
              isCaseSensitive: t.isCaseSensitive,
              ignoreDiacritics: t.ignoreDiacritics,
              ignoreLocation: !0,
            }),
          )
          let i = s.get(e) || 0,
            r = Math.log(1 + (n - i + 0.5) / (i + 0.5))
          this.idfWeights.push(r)
        }
        ;((this.combineAll = "all" === t.tokenMatch),
          (this.numTerms = this.termSearchers.length),
          (this.useMask = this.numTerms <= 31))
      }
      searchIn(e) {
        if (!this.termSearchers.length) return { isMatch: !1, score: 1 }
        let t = [],
          i = 0,
          s = 0,
          n = 0,
          r = 0,
          l = this.combineAll && !this.useMask ? new Set() : null
        for (let a = 0; a < this.termSearchers.length; a++) {
          let o = this.termSearchers[a].searchIn(e),
            u = this.idfWeights[a]
          ;((s += u),
            o.isMatch &&
              (n++,
              (i += u * (1 - o.score)),
              o.indices && t.push(...o.indices),
              this.combineAll && (this.useMask ? (r |= 1 << a) : l.add(a))))
        }
        if (0 === n) return { isMatch: !1, score: 1 }
        let a = { isMatch: !0, score: Math.max(0.001, s > 0 ? 1 - i / s : 0) }
        return (
          this.options.includeMatches && t.length && (a.indices = x(t)),
          this.combineAll && (this.useMask ? (a.matchedMask = r) : (a.matchedTerms = l), (a.termCount = this.numTerms)),
          a
        )
      }
    }
    function q(e, t, i, s) {
      let n = s.tokenize(t)
      if (!n.length) return
      ;(e.fieldCount++, e.docFieldCount.set(i, (e.docFieldCount.get(i) || 0) + 1))
      let r = new Set(n),
        l = e.docTermFieldHits.get(i)
      for (let t of (l || ((l = new Map()), e.docTermFieldHits.set(i, l)), r))
        (l.set(t, (l.get(t) || 0) + 1), e.df.set(t, (e.df.get(t) || 0) + 1))
    }
    function K(e, t, i, s) {
      let { i: n, v: r, $: l } = t
      if (void 0 !== r) return void q(e, r, n, s)
      if (l)
        for (let t = 0; t < i; t++) {
          let i = l[t]
          if (i)
            if (Array.isArray(i)) for (let t of i) q(e, t.v, n, s)
            else q(e, i.v, n, s)
        }
    }
    function J(e, t) {
      if (0 === t.length) return
      let i = Array.from(new Set(t)).sort((e, t) => e - t)
      for (let t of i)
        !(function (e, t) {
          let i = e.docFieldCount.get(t)
          if (void 0 === i) return
          ;((e.fieldCount -= i), e.docFieldCount.delete(t))
          let s = e.docTermFieldHits.get(t)
          if (s) {
            for (let [t, i] of s) {
              let s = (e.df.get(t) || 0) - i
              s <= 0 ? e.df.delete(t) : e.df.set(t, s)
            }
            e.docTermFieldHits.delete(t)
          }
        })(e, t)
      let s = (e) => {
          let t = 0,
            s = i.length
          for (; t < s;) {
            let n = (t + s) >>> 1
            i[n] < e ? (t = n + 1) : (s = n)
          }
          return e - t
        },
        n = i[0],
        r = new Map()
      for (let [t, i] of e.docFieldCount) r.set(t > n ? s(t) : t, i)
      e.docFieldCount = r
      let l = new Map()
      for (let [t, i] of e.docTermFieldHits) l.set(t > n ? s(t) : t, i)
      e.docTermFieldHits = l
    }
    var H = class {
      constructor(e, t, i) {
        ;((this.options = { ...b, ...t }),
          this.options.useExtendedSearch,
          this.options.useTokenSearch,
          (this._keyStore = new h(this.options.keys)),
          (this._docs = e),
          (this._myIndex = null),
          (this._invertedIndex = null),
          this.setCollection(e, i),
          (this._lastQuery = null),
          (this._lastSearcher = null))
      }
      _getSearcher(e) {
        if (this._lastQuery === e) return this._lastSearcher
        let t = D(e, this._invertedIndex ? { ...this.options, _invertedIndex: this._invertedIndex } : this.options)
        return ((this._lastQuery = e), (this._lastSearcher = t), t)
      }
      setCollection(e, t) {
        if (((this._docs = e), t && !(t instanceof v))) throw Error("Incorrect 'index' type")
        if (
          ((this._myIndex =
            t ||
            y(this.options.keys, this._docs, {
              getFn: this.options.getFn,
              fieldNormWeight: this.options.fieldNormWeight,
            })),
          this.options.useTokenSearch)
        ) {
          let e = U({
            isCaseSensitive: this.options.isCaseSensitive,
            ignoreDiacritics: this.options.ignoreDiacritics,
            tokenize: this.options.tokenize,
          })
          this._invertedIndex = (function (e, t, i) {
            let s = { fieldCount: 0, df: new Map(), docFieldCount: new Map(), docTermFieldHits: new Map() }
            for (let n of e) K(s, n, t, i)
            return s
          })(this._myIndex.records, this._myIndex.keys.length, e)
        }
        this._invalidateSearcherCache()
      }
      add(e) {
        if (!o(e)) return
        this._docs.push(e)
        let t = this._myIndex.add(e, this._docs.length - 1)
        if (this._invertedIndex && t) {
          var i
          let e = U({
            isCaseSensitive: this.options.isCaseSensitive,
            ignoreDiacritics: this.options.ignoreDiacritics,
            tokenize: this.options.tokenize,
          })
          ;((i = this._invertedIndex), K(i, t, this._myIndex.keys.length, e))
        }
        this._invalidateSearcherCache()
      }
      remove(e = () => !1) {
        let t = [],
          i = []
        for (let s = 0, n = this._docs.length; s < n; s += 1) e(this._docs[s], s) && (t.push(this._docs[s]), i.push(s))
        if (i.length) {
          this._invertedIndex && J(this._invertedIndex, i)
          let e = new Set(i)
          ;((this._docs = this._docs.filter((t, i) => !e.has(i))),
            this._myIndex.removeAll(i),
            this._invalidateSearcherCache())
        }
        return t
      }
      removeAt(e) {
        if (!Number.isInteger(e) || e < 0 || e >= this._docs.length) throw Error(d)
        this._invertedIndex && J(this._invertedIndex, [e])
        let t = this._docs.splice(e, 1)[0]
        return (this._myIndex.removeAt(e), this._invalidateSearcherCache(), t)
      }
      _invalidateSearcherCache() {
        ;((this._lastQuery = null), (this._lastSearcher = null))
      }
      getIndex() {
        return this._myIndex
      }
      _normalizedKeys() {
        return this._myIndex.keys.map((e) => this._keyStore.get(e.id) || e)
      }
      search(e, t) {
        let i,
          { limit: s = -1 } = t || {},
          { includeMatches: n, includeScore: a, shouldSort: u, sortFn: c, ignoreFieldNorm: d } = this.options
        if (r(e) && !e.trim()) {
          let e = this._docs.map((e, t) => ({ item: e, refIndex: t }))
          return (l(s) && s > -1 && (e = e.slice(0, s)), e)
        }
        let f = u && l(s) && s > 0 && r(e),
          h = (e, t) => c(e, t) || e.idx - t.idx
        if (f) {
          let t = new B(s, h)
          ;(r(this._docs[0])
            ? this._searchStringList(e, { heap: t, ignoreFieldNorm: d })
            : this._searchObjectList(e, { heap: t, ignoreFieldNorm: d }),
            (i = t.extractSorted()))
        } else
          (!(function (e, { ignoreFieldNorm: t = b.ignoreFieldNorm }) {
            e.forEach((e) => {
              e.score = L(e.matches, { ignoreFieldNorm: t })
            })
          })(
            (i = r(e)
              ? r(this._docs[0])
                ? this._searchStringList(e)
                : this._searchObjectList(e)
              : this._searchLogical(e)),
            { ignoreFieldNorm: d },
          ),
            u && i.sort(r(e) ? h : c),
            l(s) && s > -1 && (i = i.slice(0, s)))
        return (function (e, t, { includeMatches: i = b.includeMatches, includeScore: s = b.includeScore } = {}) {
          return e.map((e) => {
            let n,
              { idx: r } = e,
              l = { item: t[r], refIndex: r }
            return (
              i &&
                ((n = []),
                e.matches.forEach((e) => {
                  if (!o(e.indices) || !e.indices.length) return
                  let t = { indices: e.indices, value: e.value }
                  ;(e.key && (t.key = e.key.id), e.idx > -1 && (t.refIndex = e.idx), n.push(t))
                }),
                (l.matches = n)),
              s && (l.score = e.score),
              l
            )
          })
        })(i, this._docs, { includeMatches: n, includeScore: a })
      }
      _searchStringList(e, { heap: t, ignoreFieldNorm: i } = {}) {
        let s = this._getSearcher(e),
          n = this.options.useTokenSearch && "all" === this.options.tokenMatch,
          { records: r } = this._myIndex,
          l = t ? null : []
        return (
          r.forEach(({ v: e, i: r, n: a }) => {
            if (!o(e)) return
            let u = s.searchIn(e)
            if (u.isMatch) {
              let s = { score: u.score, value: e, norm: a, indices: u.indices }
              n && ((s.matchedMask = u.matchedMask), (s.matchedTerms = u.matchedTerms), (s.termCount = u.termCount))
              let o = [s]
              if (!n || this._coversAllTokens(o)) {
                let s = { item: e, idx: r, matches: o }
                t ? ((s.score = L(s.matches, { ignoreFieldNorm: i })), t.insert(s)) : l.push(s)
              }
            }
          }),
          l
        )
      }
      _searchLogical(e) {
        let t = W(e, this.options),
          i = this._normalizedKeys(),
          s = (e, t, n) => {
            if (!("children" in e)) {
              let s,
                { keyId: r, searcher: l } = e
              return (null === r
                ? ((s = []),
                  i.forEach((e, i) => {
                    s.push(...this._findMatches({ key: e, value: t[i], searcher: l }))
                  }))
                : (s = this._findMatches({
                    key: this._keyStore.get(r),
                    value: this._myIndex.getValueForItemAtKeyId(t, r),
                    searcher: l,
                  })),
              s && s.length)
                ? [{ idx: n, item: t, matches: s }]
                : []
            }
            let { children: r, operator: l } = e,
              a = []
            for (let e = 0, i = r.length; e < i; e += 1) {
              let i = s(r[e], t, n)
              if (i.length) a.push(...i)
              else if (l === M) return []
            }
            return a
          },
          n = this._myIndex.records,
          r = new Map(),
          l = []
        return (
          n.forEach(({ $: e, i: i }) => {
            if (o(e)) {
              let n = s(t, e, i)
              n.length &&
                (r.has(i) || (r.set(i, { idx: i, item: e, matches: [] }), l.push(r.get(i))),
                n.forEach(({ matches: e }) => {
                  r.get(i).matches.push(...e)
                }))
            }
          }),
          l
        )
      }
      _searchObjectList(e, { heap: t, ignoreFieldNorm: i } = {}) {
        let s = this._getSearcher(e),
          n = this.options.useTokenSearch && "all" === this.options.tokenMatch,
          { records: r } = this._myIndex,
          l = this._normalizedKeys(),
          a = t ? null : []
        return (
          r.forEach(({ $: e, i: r }) => {
            if (!o(e)) return
            let u = [],
              c = !1,
              d = !1
            if (
              (l.forEach((t, i) => {
                let n = this._findMatches({ key: t, value: e[i], searcher: s })
                n.length ? (u.push(...n), n[0].hasInverse && (d = !0)) : (c = !0)
              }),
              (!d || !c) && u.length && (!n || this._coversAllTokens(u)))
            ) {
              let s = { idx: r, item: e, matches: u }
              t ? ((s.score = L(s.matches, { ignoreFieldNorm: i })), t.insert(s)) : a.push(s)
            }
          }),
          a
        )
      }
      _findMatches({ key: e, value: t, searcher: i }) {
        if (!o(t)) return []
        let n = []
        if (s(t))
          t.forEach(({ v: t, i: s, n: r }) => {
            if (!o(t)) return
            let l = i.searchIn(t)
            if (l.isMatch) {
              let i = {
                score: l.score,
                key: e,
                value: t,
                idx: s,
                norm: r,
                indices: l.indices,
                hasInverse: l.hasInverse,
              }
              ;(void 0 !== l.termCount &&
                ((i.matchedMask = l.matchedMask), (i.matchedTerms = l.matchedTerms), (i.termCount = l.termCount)),
                n.push(i))
            }
          })
        else {
          let { v: s, n: r } = t,
            l = i.searchIn(s)
          if (l.isMatch) {
            let t = { score: l.score, key: e, value: s, norm: r, indices: l.indices, hasInverse: l.hasInverse }
            ;(void 0 !== l.termCount &&
              ((t.matchedMask = l.matchedMask), (t.matchedTerms = l.matchedTerms), (t.termCount = l.termCount)),
              n.push(t))
          }
        }
        return n
      }
      _coversAllTokens(e) {
        let t = e.length ? e[0].termCount : void 0
        if (void 0 === t) return !0
        if (t <= 31) {
          let i = 0
          for (let t = 0; t < e.length; t++) i |= e[t].matchedMask || 0
          return i === 2 ** t - 1
        }
        let i = new Set()
        for (let t = 0; t < e.length; t++) {
          let s = e[t].matchedTerms
          if (s) for (let e of s) i.add(e)
        }
        return i.size === t
      }
    }
    ;((H.version = "7.5.0"),
      (H.createIndex = y),
      (H.parseIndex = function (e, { getFn: t = b.getFn, fieldNormWeight: i = b.fieldNormWeight } = {}) {
        let { keys: s, records: n } = e,
          r = new v({ getFn: t, fieldNormWeight: i })
        return (r.setKeys(s), r.setIndexRecords(n), r)
      }),
      (H.config = b),
      (H.match = function (e, t, i) {
        if (i && i.useTokenSearch)
          throw Error(
            "Fuse.match does not support useTokenSearch: token search requires corpus-level statistics (df, fieldCount) that a one-off string comparison does not have. Use new Fuse(...).search(...) instead.",
          )
        return D(e, { ...b, ...i }).searchIn(t)
      }),
      (H.parseQuery = W),
      N(E),
      N($),
      (H.use = function (...e) {
        e.forEach((e) => N(e))
      }),
      i.d(t, {}, { A: H }))
  },
}
//# sourceMappingURL=337371.4231d133e2.js.map
