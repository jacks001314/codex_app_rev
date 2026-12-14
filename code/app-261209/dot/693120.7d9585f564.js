export const __rspack_esm_ids = [693120]
export const __webpack_modules__ = {
  zjpG(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      s = a("on57"),
      r = a("Uokk")
    a.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            a,
            l,
            o = (0, n.c)(5),
            { className: c } = e
          return (
            o[0] !== c ? ((t = (0, s.A)("last:hidden", c)), (o[0] = c), (o[1] = t)) : (t = o[1]),
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, i.jsx)(r.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (o[2] = a))
              : (a = o[2]),
            o[3] !== t
              ? ((l = (0, i.jsx)("span", { "aria-hidden": !0, className: t, children: a })), (o[3] = t), (o[4] = l))
              : (l = o[4]),
            l
          )
        },
      },
    )
  },
  SdvF(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      s = a("on57")
    let r = {
      blue: "bg-chart-blue",
      purple: "bg-chart-purple",
      green: "bg-chart-green",
      yellow: "bg-chart-yellow",
      orange: "bg-chart-orange",
      red: "bg-chart-red",
    }
    a.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            a,
            l = (0, n.c)(4),
            { color: o } = e,
            c = (o && r[o]) ?? "bg-text-tertiary"
          return (
            l[0] !== c ? ((t = (0, s.A)("size-2 shrink-0 rounded-full", c)), (l[0] = c), (l[1] = t)) : (t = l[1]),
            l[2] !== t
              ? ((a = (0, i.jsx)("span", { "aria-hidden": "true", className: t })), (l[2] = t), (l[3] = a))
              : (a = l[3]),
            a
          )
        },
      },
    )
  },
  Tk44(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      s = a("Uokk"),
      r = a("To5n"),
      l = a("ygO2"),
      o = a("FrrB"),
      c = a("RNul"),
      d = a("DV3c"),
      u = a("uwcW")
    function m(e) {
      return (0, i.jsx)(r.N_, { className: "underline", to: "/archive", children: e }, "archivedChats")
    }
    a.d(
      t,
      {},
      {
        HX: function () {
          let e,
            t = (0, n.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(d.x.Item, {
                  className: "select-none",
                  role: "status",
                  tone: "muted",
                  children: (0, i.jsx)(d.x.ItemLabel, {
                    children: (0, i.jsx)(s.A, {
                      id: "restricted.aeonMessaging.activity.empty",
                      defaultMessage: "No recent activity",
                    }),
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
        Ib: function () {
          let e,
            t = (0, n.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(d.x.Item, {
                  className: "select-none",
                  role: "status",
                  tone: "muted",
                  children: (0, i.jsx)(d.x.ItemLabel, {
                    children: (0, i.jsx)(u.q, {
                      children: (0, i.jsx)(s.A, {
                        id: "restricted.aeonMessaging.activity.loading",
                        defaultMessage: "Loading activity",
                      }),
                    }),
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
        Sd: function (e) {
          let t,
            a,
            r,
            c,
            d = (0, n.c)(12),
            { state: u, isRetrying: p, onRetry: f } = e,
            h = void 0 !== p && p
          d[0] !== u
            ? ((t = (0, i.jsx)(s.A, {
                id: "orbit.activity.detail.feedback.title",
                defaultMessage:
                  "{state, select, archived {Couldn\u2019t load this archived chat} missing {This chat is no longer available} empty {No messages yet} other {Couldn\u2019t load this chat}}",
                values: { state: u },
              })),
              (d[0] = u),
              (d[1] = t))
            : (t = d[1])
          let y = t
          d[2] !== u
            ? ((a = (0, i.jsx)(s.A, {
                id: "orbit.activity.detail.feedback.descriptionWithArchivedSettings",
                defaultMessage:
                  "{state, select, archived {We couldn\u2019t retrieve its messages. View <archivedChats>archived chats</archivedChats>} missing {It may have been deleted or you may no longer have access} empty {This chat doesn\u2019t have any messages to display} other {Check your connection and try again}}",
                values: { state: u, archivedChats: m },
              })),
              (d[2] = u),
              (d[3] = a))
            : (a = d[3])
          let g = a
          d[4] !== h || d[5] !== f || d[6] !== u
            ? ((r =
                "empty" !== u && f
                  ? (0, i.jsx)(l.$, {
                      loading: h,
                      disabled: h,
                      onClick: f,
                      children: (0, i.jsx)(s.A, {
                        id: "orbit.activity.detail.feedback.retry",
                        defaultMessage: "Try again",
                      }),
                    })
                  : null),
              (d[4] = h),
              (d[5] = f),
              (d[6] = u),
              (d[7] = r))
            : (r = d[7])
          let x = r
          return (
            d[8] !== x || d[9] !== g || d[10] !== y
              ? ((c = (0, i.jsx)("div", {
                  className: "flex min-h-0 flex-1",
                  role: "status",
                  children: (0, i.jsx)(o.A, { className: "flex-1", title: y, description: g, actions: x }),
                })),
                (d[8] = x),
                (d[9] = g),
                (d[10] = y),
                (d[11] = c))
              : (c = d[11]),
            c
          )
        },
        oi: function (e) {
          let t,
            a,
            r,
            l,
            o = (0, n.c)(14),
            { isRetrying: u, onRetry: m } = e,
            p = void 0 !== u && u,
            f = m ? d.x.ItemButton : d.x.Item
          return (
            o[0] !== p
              ? ((t = p
                  ? (0, i.jsx)(d.x.ItemLeading, { "aria-hidden": !0, children: (0, i.jsx)(c.y, { as: "span" }) })
                  : null),
                (o[0] = p),
                (o[1] = t))
              : (t = o[1]),
            o[2] !== p
              ? ((a = (0, i.jsx)(d.x.ItemLabel, {
                  children: p
                    ? (0, i.jsx)(s.A, {
                        id: "restricted.aeonMessaging.activity.retrying",
                        defaultMessage: "Retrying activity\u2026",
                      })
                    : (0, i.jsx)(s.A, {
                        id: "restricted.aeonMessaging.activity.error",
                        defaultMessage: "Couldn\u2019t load activity",
                      }),
                })),
                (o[2] = p),
                (o[3] = a))
              : (a = o[3]),
            o[4] !== p || o[5] !== m
              ? ((r =
                  !p && m
                    ? (0, i.jsx)(d.x.ItemMeta, {
                        children: (0, i.jsx)(s.A, {
                          id: "restricted.aeonMessaging.activity.retry",
                          defaultMessage: "Try again",
                        }),
                      })
                    : null),
                (o[4] = p),
                (o[5] = m),
                (o[6] = r))
              : (r = o[6]),
            o[7] !== f || o[8] !== p || o[9] !== m || o[10] !== t || o[11] !== a || o[12] !== r
              ? ((l = (0, i.jsx)("div", {
                  role: "status",
                  children: (0, i.jsxs)(f, { className: "select-none", disabled: p, onClick: m, children: [t, a, r] }),
                })),
                (o[7] = f),
                (o[8] = p),
                (o[9] = m),
                (o[10] = t),
                (o[11] = a),
                (o[12] = r),
                (o[13] = l))
              : (l = o[13]),
            l
          )
        },
        t1: function (e) {
          let t,
            a,
            r = (0, n.c)(6),
            { animateContentResize: l, children: o, title: c } = e,
            u = void 0 !== l && l
          return (
            r[0] !== c
              ? ((t =
                  c ??
                  (0, i.jsx)(s.A, {
                    id: "restricted.aeonMessaging.activityHeading",
                    defaultMessage: "Recent activity",
                  })),
                (r[0] = c),
                (r[1] = t))
              : (t = r[1]),
            r[2] !== u || r[3] !== o || r[4] !== t
              ? ((a = (0, i.jsx)(d.x.Section, {
                  animateContentResize: u,
                  sectionKey: "orbit-activity",
                  divider: !1,
                  mode: "accordion",
                  headingLevel: 3,
                  landmark: !1,
                  title: t,
                  children: o,
                })),
                (r[2] = u),
                (r[3] = o),
                (r[4] = t),
                (r[5] = a))
              : (a = r[5]),
            a
          )
        },
      },
    )
  },
  uwcW(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      s = a("X3K1")
    a.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            a,
            r,
            l = (0, n.c)(5),
            { children: o } = e
          return (
            l[0] !== o
              ? ((t = (0, i.jsx)("span", { className: "opacity-0", children: o })), (l[0] = o), (l[1] = t))
              : (t = l[1]),
            l[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, i.jsx)("span", {
                  className: "absolute inset-0 flex items-center",
                  "aria-hidden": !0,
                  children: (0, i.jsx)(s.X, { className: "w-full", as: "span", size: "sm" }),
                })),
                (l[2] = a))
              : (a = l[2]),
            l[3] !== t
              ? ((r = (0, i.jsxs)("span", { className: "relative inline-block", children: [t, a] })),
                (l[3] = t),
                (l[4] = r))
              : (r = l[4]),
            r
          )
        },
      },
    )
  },
  ZMV9(e, t, a) {
    a.d(t, { TeamActivityPage: () => e0 })
    var i = a("alUj"),
      n = a("niyd"),
      s = a("RqCy"),
      r = a("PGrW"),
      l = a("AApV"),
      o = a("Uokk"),
      c = a("H5Qk"),
      d = a("To5n"),
      u = a("SPnB"),
      m = a("ygO2"),
      p = a("bVeK"),
      f = a("FrrB"),
      h = a("McR2"),
      y = a("Tk44"),
      g = a("liTb"),
      x = a("GzOO"),
      v = a("iNGw"),
      b = a.n(v),
      j = a("VsZQ"),
      w = a("ZZgR"),
      N = a("oo8q"),
      k = a("vmPg"),
      _ = a("wD9O"),
      A = a("ibLK"),
      M = a("Fx3v")
    a("Lhpx")
    var S = a("nzx4"),
      C = a("IlKt"),
      z = a("YJkW")
    let I =
      "flex min-w-0 items-center gap-1.5 rounded-xl p-[var(--app-menu-item-padding,var(--padding-row-y)_var(--padding-row-x))] text-sm hover:bg-secondary-ghost-hover focus-visible:bg-secondary-ghost-hover"
    function L(e) {
      let t,
        a,
        s,
        r,
        c,
        d,
        u,
        m,
        f,
        h,
        y,
        g,
        x,
        v,
        b,
        j,
        M,
        L,
        R,
        E,
        F,
        B,
        H,
        G,
        D,
        O,
        q,
        U,
        $,
        K,
        Q,
        X,
        W,
        V,
        Z,
        J,
        Y,
        ee,
        et = (0, n.c)(96)
      et[0] !== e
        ? (({ value: d, label: a, children: t, onSelect: s, alignToParentBottom: c, ...r } = e),
          (et[0] = e),
          (et[1] = t),
          (et[2] = a),
          (et[3] = s),
          (et[4] = r),
          (et[5] = c),
          (et[6] = d))
        : ((t = et[1]), (a = et[2]), (s = et[3]), (r = et[4]), (c = et[5]), (d = et[6]))
      let ea = void 0 !== c && c,
        ei = "rtl" === (0, N.useDirection)(),
        en = (0, A.U)(null),
        es = (0, _.dz)(),
        [er, el] = (0, l.useState)(!1),
        [eo, ec] = (0, l.useState)(!1)
      et[7] !== d ? ((u = (e) => e.value === d), (et[7] = d), (et[8] = u)) : (u = et[8])
      let ed = (0, k.wo)(u),
        eu = (0, l.useRef)(ed),
        em = (0, l.useRef)(null),
        [ep, ef] = (0, l.useState)(null),
        eh = en || ea,
        ey = eh ? ep : null,
        [eg, ex] = (0, l.useState)(null),
        ev = (0, l.useRef)(void 0),
        eb = (0, l.useRef)(null),
        ej = (0, l.useRef)(!1)
      et[9] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = function () {
            let e = ev.current
            return ((ev.current = void 0), "function" == typeof e ? e() : clearTimeout(e))
          }),
          (et[9] = m))
        : (m = et[9])
      let ew = m
      et[10] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = function () {
            ;(ew(), eb.current?.(), (eb.current = null))
          }),
          (et[10] = f))
        : (f = et[10])
      let eN = f
      et[11] === Symbol.for("react.memo_cache_sentinel")
        ? ((h = function (e) {
            ;(eN(), e || ((ej.current = !1), ec(!1), ef(null)), el(e))
          }),
          (et[11] = h))
        : (h = et[11])
      let ek = h
      et[12] === Symbol.for("react.memo_cache_sentinel")
        ? ((y = function (e) {
            ;(e?.querySelector("[cmdk-input]") ?? e?.querySelector("[cmdk-root]") ?? e)?.focus()
          }),
          (et[12] = y))
        : (y = et[12])
      let e_ = y
      et[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = function () {
            ;(ek(!1),
              (0, C.AS)(em.current?.closest('[data-slot="popover-content"]')),
              e_(em.current?.closest("[cmdk-root]")))
          }),
          (et[13] = g))
        : (g = et[13])
      let eA = g
      et[14] !== eg
        ? ((x = function () {
            if (eg?.contains(document.activeElement)) return eN()
            ek(!1)
          }),
          (et[14] = eg),
          (et[15] = x))
        : (x = et[15])
      let eM = x
      et[16] !== eM
        ? ((v = function () {
            ;(ew(), (ev.current = setTimeout(eM, 150)))
          }),
          (et[16] = eM),
          (et[17] = v))
        : (v = et[17])
      let eS = v
      et[18] !== eg
        ? ((b = function () {
            ;((ej.current = !0), ek(!0), e_(eg))
          }),
          (et[18] = eg),
          (et[19] = b))
        : (b = et[19])
      let eC = b
      et[20] !== eM || et[21] !== eg || et[22] !== eS
        ? ((j = function (e) {
            eS()
            let t = em.current?.closest("[cmdk-root]"),
              a = eg?.dataset.side,
              i = "left" === a || "right" === a
            "mouse" === e.pointerType &&
              eg &&
              t &&
              i &&
              (eb.current = (0, z.A)({
                sourceElement: e.currentTarget,
                destinationElement: eg,
                destinationSide: a,
                pointer: { x: e.clientX, y: e.clientY },
                onEnterDestination: eN,
                onMoveInsideTriangle: (e, a) => {
                  ;(a.target instanceof Node && t.contains(a.target) && a.stopPropagation(), eS())
                },
                onMoveOutsideTriangle: eM,
              }))
          }),
          (et[20] = eM),
          (et[21] = eg),
          (et[22] = eS),
          (et[23] = j))
        : (j = et[23])
      let ez = j
      et[24] !== eg
        ? ((M = () => {
            if (eg?.contains(document.activeElement)) return eA()
            ek(!1)
          }),
          (et[24] = eg),
          (et[25] = M))
        : (M = et[25])
      let eI = (0, l.useEffectEvent)(M)
      et[26] !== eC || et[27] !== ei
        ? ((L = (e) => {
            ;("Tab" === e.key && ek(!1),
              e.key === (ei ? "ArrowLeft" : "ArrowRight") &&
                e.target instanceof HTMLElement &&
                e.target.matches("[cmdk-root],[cmdk-input],[cmdk-item]") &&
                !P(e) &&
                (e.preventDefault(), eC()))
          }),
          (et[26] = eC),
          (et[27] = ei),
          (et[28] = L))
        : (L = et[28])
      let eL = (0, l.useEffectEvent)(L)
      ;(et[29] === Symbol.for("react.memo_cache_sentinel")
        ? ((R = () => eN), (E = []), (et[29] = R), (et[30] = E))
        : ((R = et[29]), (E = et[30])),
        (0, l.useEffect)(R, E),
        et[31] !== en || et[32] !== eg || et[33] !== eh || et[34] !== ei || et[35] !== es
          ? ((F = () => {
              let e = em.current
              if (!eg || !eh || !e) return
              let t = e.closest('[data-slot="popover-content"]')
              if (t)
                return (
                  en && !ej.current && ((ej.current = !0), e_(eg)),
                  (0, C.dP)(e, t, eg, (0, C._F)(ef), { pane: en, windowZoom: es, gap: 5, rtl: ei })
                )
            }),
            (B = [eg, eh, en, es, ei]),
            (et[31] = en),
            (et[32] = eg),
            (et[33] = eh),
            (et[34] = ei),
            (et[35] = es),
            (et[36] = F),
            (et[37] = B))
          : ((F = et[36]), (B = et[37])),
        (0, l.useLayoutEffect)(F, B),
        et[38] !== eI || et[39] !== eL || et[40] !== er || et[41] !== r.disabled || et[42] !== ed
          ? ((H = () => {
              if ((er && (r.disabled || (eu.current && !ed)) && eI(), (eu.current = ed), ed && !r.disabled)) {
                let e = em.current?.closest("[cmdk-root]")
                return (e?.addEventListener("keydown", eL), () => e?.removeEventListener("keydown", eL))
              }
            }),
            (et[38] = eI),
            (et[39] = eL),
            (et[40] = er),
            (et[41] = r.disabled),
            (et[42] = ed),
            (et[43] = H))
          : (H = et[43]),
        et[44] !== er || et[45] !== r.disabled || et[46] !== ed
          ? ((G = [ed, er, r.disabled]), (et[44] = er), (et[45] = r.disabled), (et[46] = ed), (et[47] = G))
          : (G = et[47]),
        (0, l.useEffect)(H, G),
        et[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((D = (0, i.jsx)(S.dT, { virtualRef: em })), (et[48] = D))
          : (D = et[48]))
      let eT = ei ? p.z_d : p.uM3
      et[49] !== en || et[50] !== er || et[51] !== r.disabled
        ? ((O = (e) => {
            ;(eN(),
              "mouse" === e.pointerType &&
                (r.disabled || en || er || (ev.current = (0, C.LH)(e.currentTarget, () => ek(!0), ew))))
          }),
          (et[49] = en),
          (et[50] = er),
          (et[51] = r.disabled),
          (et[52] = O))
        : (O = et[52])
      let eP = en || !er ? ew : ez
      et[53] !== r
        ? ((q = (e) => {
            ;(r.onPointerDown?.(e), ec("touch" === e.pointerType))
          }),
          (et[53] = r),
          (et[54] = q))
        : (q = et[54])
      let eR = en || eo ? eC : (s ?? eC)
      et[55] !== a ||
      et[56] !== er ||
      et[57] !== r ||
      et[58] !== eT ||
      et[59] !== O ||
      et[60] !== eP ||
      et[61] !== q ||
      et[62] !== eR ||
      et[63] !== d
        ? ((U = (0, i.jsx)(w.G.Item, {
            ...r,
            ref: em,
            "aria-haspopup": "listbox",
            "aria-expanded": er,
            value: d,
            RightIcon: eT,
            onPointerEnter: O,
            onPointerLeave: eP,
            onPointerDown: q,
            onSelect: eR,
            children: a,
          })),
          (et[55] = a),
          (et[56] = er),
          (et[57] = r),
          (et[58] = eT),
          (et[59] = O),
          (et[60] = eP),
          (et[61] = q),
          (et[62] = eR),
          (et[63] = d),
          (et[64] = U))
        : (U = et[64])
      let eE = ei ? "left" : "right",
        eF = ey?.align ?? (ea ? "end" : "start"),
        eB = ey?.alignOffset,
        eH = ey?.sideOffset,
        eG = en ? "always" : "partial",
        eD = en ? ey?.align : void 0
      et[65] !== en || et[66] !== ey
        ? (($ = en ? (0, C.zA)(ey) : void 0), (et[65] = en), (et[66] = ey), (et[67] = $))
        : ($ = et[67])
      let eO = en ? void 0 : eS
      return (
        et[68] === Symbol.for("react.memo_cache_sentinel")
          ? ((K = (e) => {
              ;(e.preventDefault(), ej.current && e.target instanceof HTMLElement && e_(e.target))
            }),
            (et[68] = K))
          : (K = et[68]),
        et[69] === Symbol.for("react.memo_cache_sentinel")
          ? ((Q = (e) => {
              e.target instanceof Node && em.current?.closest("[cmdk-root]")?.contains(e.target) && e.preventDefault()
            }),
            (X = () => {
              ej.current = !0
            }),
            (W = () => {
              ej.current || e_(em.current?.closest("[cmdk-root]"))
            }),
            (V = (e) => {
              ;(e.preventDefault(), e.stopPropagation(), eA())
            }),
            (et[69] = Q),
            (et[70] = X),
            (et[71] = W),
            (et[72] = V))
          : ((Q = et[69]), (X = et[70]), (W = et[71]), (V = et[72])),
        et[73] !== ei
          ? ((Z = (e) => {
              ;(e.stopPropagation(),
                e.key !== (ei ? "ArrowRight" : "ArrowLeft") || P(e.nativeEvent) || (e.preventDefault(), eA()))
            }),
            (et[73] = ei),
            (et[74] = Z))
          : (Z = et[74]),
        et[75] !== en || et[76] !== s || et[77] !== eo || et[78] !== d
          ? ((J =
              (en || eo) &&
              (0, i.jsxs)("div", {
                className: "flex items-center justify-between",
                children: [
                  (0, i.jsxs)("button", {
                    type: "button",
                    className: I,
                    onClick: eA,
                    children: [(0, i.jsx)(p.z_d, { className: "rtl:-scale-x-100" }), (0, i.jsx)(o.A, { ...C.o9 })],
                  }),
                  s &&
                    (0, i.jsx)("button", {
                      type: "button",
                      className: I,
                      onClick: () => s(d),
                      children: (0, i.jsx)(o.A, { id: "combobox.submenu.select", defaultMessage: "Select" }),
                    }),
                ],
              })),
            (et[75] = en),
            (et[76] = s),
            (et[77] = eo),
            (et[78] = d),
            (et[79] = J))
          : (J = et[79]),
        et[80] !== t ||
        et[81] !== eE ||
        et[82] !== eF ||
        et[83] !== eB ||
        et[84] !== eH ||
        et[85] !== eG ||
        et[86] !== eD ||
        et[87] !== $ ||
        et[88] !== eO ||
        et[89] !== Z ||
        et[90] !== J
          ? ((Y = (0, i.jsxs)(S.hl, {
              ref: ex,
              className:
                "[&_[cmdk-root]]:outline-none [&:not(:focus-within)_[cmdk-item][aria-selected=true]:not(:hover)]:bg-transparent!",
              side: eE,
              align: eF,
              alignOffset: eB,
              sideOffset: eH,
              sticky: eG,
              "data-compact-menu-align": eD,
              style: $,
              size: "panel",
              variant: "menu",
              disablePadding: !0,
              onPointerEnter: eN,
              onPointerLeave: eO,
              onOpenAutoFocus: K,
              onCloseAutoFocus: T,
              onFocusOutside: Q,
              onPointerDownCapture: X,
              onFocusCapture: W,
              onEscapeKeyDown: V,
              onKeyDown: Z,
              children: [J, t],
            })),
            (et[80] = t),
            (et[81] = eE),
            (et[82] = eF),
            (et[83] = eB),
            (et[84] = eH),
            (et[85] = eG),
            (et[86] = eD),
            (et[87] = $),
            (et[88] = eO),
            (et[89] = Z),
            (et[90] = J),
            (et[91] = Y))
          : (Y = et[91]),
        et[92] !== er || et[93] !== U || et[94] !== Y
          ? ((ee = (0, i.jsxs)(S.AM, { open: er, onOpenChange: ek, children: [D, U, Y] })),
            (et[92] = er),
            (et[93] = U),
            (et[94] = Y),
            (et[95] = ee))
          : (ee = et[95]),
        ee
      )
    }
    function T(e) {
      return e.preventDefault()
    }
    function P(e) {
      let t = (0, M.r)(e)
      if (e.isComposing || 229 === e.keyCode || t) return !0
      let a = e.target
      if (!(a instanceof HTMLInputElement) || !a.value) return !1
      let i = "rtl" === getComputedStyle(a).direction ? "ArrowLeft" : "ArrowRight",
        n = e.key === i ? a.value.length : 0
      return a.selectionStart !== n || a.selectionEnd !== n
    }
    var R = a("MrQ5"),
      E = a("SdvF"),
      F = a("aNYY"),
      B = a("kzhd"),
      H = a("vQh4"),
      G = a("imTH"),
      D = a("uQ1J"),
      O = a("vXFM")
    let q = (0, c.zR)({
      id: "dotHub.activity.status",
      defaultMessage:
        "{status, select, needs_attention {Needs attention} in_progress {In progress} failed {Failed} other {Completed}}",
    })
    var U = a("kjzf"),
      $ = a("fo2r"),
      K = a("meUz"),
      Q = a("Kwur"),
      X = a("OWtl"),
      W = a("eShZ"),
      V = a("TjnS")
    function Z(e, t) {
      return ["team-activity-labels", e, t]
    }
    function J({ accountId: e, userId: t, dotIds: a, tagIds: i }) {
      return ["team-activity", e, t, JSON.stringify([a, i])]
    }
    function Y(e, t) {
      return !t.length || e.some(({ id: e }) => t.includes(e))
    }
    let ee = (0, s.A4)(
        X.u,
        (e) => null,
        (e, { scope: t, set: a }) => {
          let { accountId: i, userId: n, dotIds: s } = e,
            r = (e) => !s.length || s.includes(e),
            l = J(e),
            o = t.queryClient,
            c = new Map()
          function d() {
            for (let e of c.values()) e.abort()
            c.clear()
          }
          function u(t, a) {
            let i = (e) => e.dot.id === t.tbo_id && e.id === t.topic_id,
              n = o.setQueriesData({ queryKey: l }, (n) => {
                if (n?.pages.some((e) => e.data.some(i)))
                  return {
                    ...n,
                    pages: n.pages.map((n) => ({
                      ...n,
                      data: n.data.flatMap((n) =>
                        i(n)
                          ? void 0 === a
                            ? [{ ...n, ...(0, F.q6)(n, t) }]
                            : a
                              ? (0, F.jO)(n, a) > 0
                                ? [n]
                                : Y(a.tags ?? [], e.tagIds)
                                  ? [a]
                                  : []
                              : []
                          : [n],
                      ),
                    })),
                  }
              })
            !a ||
              !Y(a.tags ?? [], e.tagIds) ||
              n.some(([, e]) => null != e) ||
              o.setQueryData(
                [...l, (0, F.tL)(a.status)],
                (e) => e && { ...e, pages: e.pages.map((e, t) => (0 === t ? { ...e, data: [a, ...e.data] } : e)) },
              )
          }
          a({ cancel: d })
          let m = null,
            p = t.watch(({ get: e }) => {
              let t = e(H.mK),
                a = m
              for (let [e, i] of ((m = t), Object.entries(a ?? {}))) {
                if ("available" !== i.status || "shared" !== i.profile.scope || !r(e)) continue
                let a = t?.[e]
                if (a?.status !== "available" || (0, V.bH)(a.profile) !== (0, V.bH)(i.profile)) {
                  ;(d(), o.resetQueries({ queryKey: l }))
                  return
                }
              }
            }),
            f = t.watch(({ get: e }) => {
              if (!e(F.Xr) || !e(F.s)) return void o.cancelQueries({ queryKey: l })
              let t = (0, F.Dv)(i, n),
                { refresh: a, stop: s } = (0, F.z2)(o, () => [{ queryKey: l }]),
                p = t.onMessage((e) => {
                  let t = F.zw.safeParse(e)
                  if (!t.success || !r(t.data.payload.tbo_id)) return
                  let s = t.data.payload,
                    p = m?.[s.tbo_id]
                  if (p && ("available" !== p.status || "shared" !== p.profile.scope)) return
                  let f = JSON.stringify([s.tbo_id, s.topic_id])
                  ;(u(s), c.get(f)?.abort())
                  let h = new AbortController()
                  c.set(f, h)
                  let y = setTimeout(
                    () =>
                      void (async function (e, t, s) {
                        try {
                          let e = await Q.Request.safeGet("/tbo/{tbo_id}/activity/topics/{topic_id}", {
                            parameters: { path: { tbo_id: t.tbo_id, topic_id: t.topic_id } },
                            expectedIdentity: { accountId: i, userId: n },
                            additionalHeaders: { [K.zBc]: i },
                            expectedErrorStatuses: [403, 404],
                            signal: s,
                          }).catch((e) => {
                            if (W.FetchError.hasStatus(e, 404)) return null
                            throw e
                          })
                          if ((await Promise.allSettled((0, F.XF)(o, [{ queryKey: l }])), s.aborted)) return
                          u(t, e)
                        } catch (e) {
                          if (s.aborted) return
                          if ((0, B.BB)(e)) {
                            ;(d(), o.resetQueries({ queryKey: Z(i, n) }), o.resetQueries({ queryKey: l }))
                            return
                          }
                          a()
                        }
                        c.delete(e)
                      })(f, s, h.signal),
                    250,
                  )
                  h.signal.addEventListener("abort", () => clearTimeout(y), { once: !0 })
                }),
                f = t.onPotentialMissedMessages(() => {
                  ;(d(), a())
                }),
                h = t.retainSubscription()
              return () => {
                ;(d(), s(), p(), f(), h())
              }
            })
          return () => {
            ;(p(), f())
          }
        },
        { autoDispose: !0 },
      ),
      et = (0, s.RD)(X.u, ({ get: e }) => {
        let t = e(u.chatGptAuthenticatedAccountId$),
          a = e(u.chatGptAuthenticatedUserId$),
          i = Object.entries(e(H.mK) ?? {})
            .filter(([, e]) => "available" !== e.status || "shared" === e.profile.scope)
            .map(([e, t]) => [e, t.status])
            .sort(([e], [t]) => e.localeCompare(t))
        return {
          queryKey: [...Z(t, a), i],
          queryFn:
            null != t && null != a
              ? async ({ signal: e }) => {
                  let { filters: i } = await Q.Request.safeGet("/tbo/activity/filters", {
                      additionalHeaders: { [K.zBc]: t },
                      expectedIdentity: { accountId: t, userId: a },
                      signal: e,
                    }),
                    n = i.find(({ filter: e }) => "dot" === e.id),
                    s = i.find(({ filter: e }) => "tag" === e.id)
                  return { dotIds: n?.values.map(({ id: e }) => e), tags: s?.values ?? [] }
                }
              : U.hT,
          refetchOnWindowFocus: "always",
          retry: !1,
          gcTime: 0,
        }
      }),
      ea = (0, $.N3)(X.u, ({ status: e, dotIds: t, tagIds: a }, { get: i }) => {
        let n = i(u.chatGptAuthenticatedAccountId$),
          s = i(u.chatGptAuthenticatedUserId$),
          r = null != n && null != s ? { accountId: n, userId: s, dotIds: t, tagIds: a } : null,
          l = r ? [...J(r), e] : ["team-activity", null, e],
          o = r && i(ee, r),
          c = JSON.stringify([
            { field: "status", operator: "is", values: [e] },
            ...(t.length ? [{ field: "dot", operator: "is", values: t }] : []),
            ...(a.length ? [{ field: "tag", operator: "is", values: a }] : []),
          ])
        return {
          queryKey: l,
          enabled: !!r && i(F.Xr) && i(F.s),
          initialPageParam: null,
          getNextPageParam: (e) => e.next_cursor,
          select: ({ pages: e }) => ({ rows: e.flatMap((e) => e.data), totalCount: e[0]?.total_count }),
          queryFn: r
            ? (e) =>
                (async function (e, t, { client: a, queryKey: i, pageParam: n, signal: s }, r) {
                  let l,
                    { accountId: o, userId: c } = e,
                    d = n
                  for (let u = 1; ; u++)
                    try {
                      let e = await Q.Request.safeGet("/tbo/activity/topics", {
                        parameters: { query: { filters: t, sort: "date", limit: 25, cursor: d } },
                        additionalHeaders: { [K.zBc]: o },
                        expectedIdentity: { accountId: o, userId: c },
                        expectedErrorStatuses: [400, 403, 404],
                        signal: s,
                      })
                      if (
                        (s.throwIfAborted(),
                        null == d && (l = e.total_count),
                        e.data.length || null == e.next_cursor || u >= 3)
                      )
                        return { ...e, total_count: l }
                      d = e.next_cursor
                    } catch (t) {
                      if ((s.throwIfAborted(), null != d && W.FetchError.hasStatus(t, 400))) {
                        if (null != n) (r?.(), a.resetQueries({ queryKey: J(e) }))
                        else if (u < 3) {
                          d = null
                          continue
                        }
                      } else if ((0, B.BB)(t)) {
                        r?.()
                        let e = { queryKey: ["team-activity", o, c] }
                        a.resetQueries({ queryKey: Z(o, c) })
                        let t = a.getQueryCache().find({ queryKey: i, exact: !0 })
                        ;(a.cancelQueries({ ...e, predicate: (e) => e !== t }),
                          a.setQueriesData(e, { pages: [{ data: [], next_cursor: null }], pageParams: [null] }))
                      }
                      throw t
                    }
                })(r, c, e, o?.cancel)
            : U.hT,
          gcTime: 0,
          retry: !1,
        }
      })
    var ei = a("xgEB")
    let en = (0, a("xvF4").a)({
      name: "circle-exclamationmark-fill-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        visualBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM8 9.3c-0.425 0-0.775 0.325-0.8125 0.7375l0 0.0875 0 0.075c0.0375 0.4125 0.3875 0.7375 0.8125 0.7375 0.45 0 0.8125-0.3625 0.8125-0.8125 0-0.425-0.3125-0.775-0.725-0.8125l-0.0875-0.0125zM8 5.0625c-0.2875 0-0.525 0.2375-0.525 0.525v2.1625c0 0.2875 0.2375 0.525 0.525 0.525 0.2875 0 0.525-0.2375 0.525-0.525v-2.1625c0-0.2875-0.2375-0.525-0.525-0.525z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var es = a("KbGk"),
      er = a("cmtx"),
      el = a("HOLv")
    let eo = {
      needs_attention: (0, i.jsx)(el.I, { asset: en, className: "text-orange" }),
      in_progress: (0, i.jsx)(el.I, { asset: es.i, className: "text-blue" }),
      failed: (0, i.jsx)(el.I, { asset: er.w, className: "text-danger" }),
      complete: (0, i.jsx)(el.I, { asset: ei.U, className: "text-green" }),
    }
    function ec({ status: e }) {
      return eo["completed" === e ? "complete" : e]
    }
    function ed(e) {
      let t,
        a,
        s,
        r,
        l = (0, n.c)(10),
        { status: o, iconOnly: c } = e
      l[0] !== o ? ((t = (0, i.jsx)(ec, { status: o })), (l[0] = o), (l[1] = t)) : (t = l[1])
      let d = void 0 !== c && c ? "sr-only" : void 0
      return (
        l[2] !== o ? ((a = (0, i.jsx)(eu, { status: o })), (l[2] = o), (l[3] = a)) : (a = l[3]),
        l[4] !== d || l[5] !== a
          ? ((s = (0, i.jsx)("span", { className: d, children: a })), (l[4] = d), (l[5] = a), (l[6] = s))
          : (s = l[6]),
        l[7] !== t || l[8] !== s
          ? ((r = (0, i.jsxs)("span", { className: "inline-flex items-center gap-2", children: [t, s] })),
            (l[7] = t),
            (l[8] = s),
            (l[9] = r))
          : (r = l[9]),
        r
      )
    }
    function eu(e) {
      let t,
        a = (0, n.c)(2),
        { status: s } = e
      return (
        a[0] !== s ? ((t = (0, i.jsx)(o.A, { ...q, values: { status: s } })), (a[0] = s), (a[1] = t)) : (t = a[1]),
        t
      )
    }
    function em(e, t) {
      return e.includes(t) ? e.filter((e) => e !== t) : [...e, t]
    }
    function ep(e) {
      let t,
        a,
        o,
        c,
        d,
        u,
        f,
        h,
        y,
        g,
        x,
        v,
        N,
        k,
        _,
        A,
        M,
        S,
        C,
        z,
        I,
        L,
        T,
        P = (0, n.c)(58),
        { triggerRef: R, selected: U, onChange: $ } = e,
        K = (0, j.A)(),
        [Q, X] = (0, l.useState)(!1),
        { dotIds: W, statuses: V, tagIds: Z } = U,
        J = W.length > 0 || V.length > 0 || Z.length > 0,
        Y = (0, r.No)((0, s.yv)(Q || W.length > 0 ? O.M1 : null)),
        ee = (0, s.Ss)(Q && null == Y ? G.RU : null),
        ea = (0, s.Ss)(Q || Z.length ? et : null),
        ei = ea?.refetch
      ;(P[0] !== ei
        ? ((t = () => {
            if (!ei) return
            let e = () => void ei({ cancelRefetch: !1 })
            return (window.addEventListener("focus", e), () => window.removeEventListener("focus", e))
          }),
          (a = [ei]),
          (P[0] = ei),
          (P[1] = t),
          (P[2] = a))
        : ((t = P[1]), (a = P[2])),
        (0, l.useEffect)(t, a))
      let en = (0, r.No)((0, s.yv)(Q || Z.length ? H.mK : null))
      P[3] !== ea ? ((o = ea?.data?.dotIds && new Set(ea.data.dotIds)), (P[3] = ea), (P[4] = o)) : (o = P[4])
      let es = o
      P[5] !== es || P[6] !== ea?.error || P[7] !== en
        ? ((c = (e) => {
            let t = e.slice(0, e.lastIndexOf(":")),
              a = en?.[t]
            return (!a || "available" === a.status) && (!es || es.has(t)) && !(0, B.BB)(ea?.error)
          }),
          (P[5] = es),
          (P[6] = ea?.error),
          (P[7] = en),
          (P[8] = c))
        : (c = P[8])
      let er = c
      ;(P[9] !== ea?.data?.tags ? ((d = ea?.data?.tags ?? []), (P[9] = ea?.data?.tags), (P[10] = d)) : (d = P[10]),
        P[11] !== er
          ? ((u = (e) => {
              let { id: t } = e
              return er(t)
            }),
            (P[11] = er),
            (P[12] = u))
          : (u = P[12]))
      let el = d.filter(u)
      ;(P[13] !== er || P[14] !== $ || P[15] !== U || P[16] !== Z
        ? ((f = () => {
            let e = Z.filter(er)
            e.length !== Z.length && $({ ...U, tagIds: e })
          }),
          (P[13] = er),
          (P[14] = $),
          (P[15] = U),
          (P[16] = Z),
          (P[17] = f))
        : (f = P[17]),
        (0, l.useLayoutEffect)(f),
        P[18] !== K.locale
          ? ((h = (e) => {
              let { label: t } = e
              return t.toLocaleLowerCase(K.locale)
            }),
            (P[18] = K.locale),
            (P[19] = h))
          : (h = P[19]))
      let eo = b()(el, h),
        ed = el.map((e) => {
          let { id: t, label: a, color: n, dot_name: s } = e
          return {
            id: t,
            title: a,
            dotName: s ?? void 0,
            subtitle: eo[a.toLocaleLowerCase(K.locale)] > 1 ? (s ?? void 0) : void 0,
            icon: (0, i.jsx)(E.f, { color: n }),
            checked: Z.includes(t),
            onSelect: () => $({ ...U, tagIds: em(Z, t) }),
          }
        })
      P[20] !== K || P[21] !== $ || P[22] !== U || P[23] !== V
        ? ((y = (e) => ({
            id: e,
            title: K.formatMessage(q, { status: e }),
            icon: (0, i.jsx)(ec, { status: e }),
            checked: V.includes(e),
            onSelect: () => $({ ...U, statuses: em(V, e) }),
          })),
          (P[20] = K),
          (P[21] = $),
          (P[22] = U),
          (P[23] = V),
          (P[24] = y))
        : (y = P[24])
      let eu = F.YX.map(y)
      ;(P[25] !== Y ? ((g = Y ?? []), (P[25] = Y), (P[26] = g)) : (g = P[26]),
        P[27] !== W || P[28] !== K || P[29] !== $ || P[30] !== U
          ? ((x = (e) => ({
              id: e.id,
              checked: W.includes(e.id),
              onSelect: () => $({ ...U, dotIds: em(W, e.id) }),
              ...(0, D.k)(e, K, "size-4"),
            })),
            (P[27] = W),
            (P[28] = K),
            (P[29] = $),
            (P[30] = U),
            (P[31] = x))
          : (x = P[31]),
        P[32] !== K.locale
          ? ((v = (e, t) => e.title.localeCompare(t.title, K.locale)), (P[32] = K.locale), (P[33] = v))
          : (v = P[33]))
      let ep = g.map(x).sort(v)
      ;(P[34] === Symbol.for("react.memo_cache_sentinel") ? ((N = (0, i.jsx)(p.TlE, {})), (P[34] = N)) : (N = P[34]),
        P[35] === Symbol.for("react.memo_cache_sentinel") ? ((k = (0, i.jsx)(p.MrJ, {})), (P[35] = k)) : (k = P[35]),
        P[36] !== ee ? ((_ = ee?.isError ? () => void ee.refetch() : void 0), (P[36] = ee), (P[37] = _)) : (_ = P[37]),
        P[38] === Symbol.for("react.memo_cache_sentinel") ? ((A = (0, i.jsx)(p._su, {})), (P[38] = A)) : (A = P[38]),
        P[39] !== ea ? ((M = ea?.isError ? () => void ea.refetch() : void 0), (P[39] = ea), (P[40] = M)) : (M = P[40]))
      let ey = [
          {
            id: "status",
            title: K.formatMessage({ id: "dotHub.activity.filterStatus", defaultMessage: "Status" }),
            icon: N,
            options: eu,
          },
          {
            id: "dots",
            title: K.formatMessage({ id: "dotHub.activity.filterDots", defaultMessage: "{dots}" }, { dots: "Dots" }),
            icon: k,
            options: ep,
            loading: ee?.isLoading,
            retry: _,
          },
          {
            id: "labels",
            title: K.formatMessage({ id: "dotHub.activity.filterLabels", defaultMessage: "Tags" }),
            icon: A,
            options: ed,
            loading: ea?.isLoading,
            retry: M,
          },
        ],
        ex = ey.flatMap(eh),
        eb = ex.map(ef)
      P[41] !== K
        ? ((S = K.formatMessage({ id: "dotHub.activity.filter", defaultMessage: "Filter" })), (P[41] = K), (P[42] = S))
        : (S = P[42])
      let ej = S,
        ew = eb.length
          ? K.formatMessage(
              { id: "dotHub.activity.filteredBy", defaultMessage: "Filtered by {names}" },
              { names: K.formatList(eb, { type: "unit" }) },
            )
          : ej
      return (
        P[43] !== J || P[44] !== $
          ? ((C = J
              ? function () {
                  ;($({ dotIds: [], statuses: [], tagIds: [] }), X(!1))
                }
              : void 0),
            (P[43] = J),
            (P[44] = $),
            (P[45] = C))
          : (C = P[45]),
        P[46] !== ea || P[47] !== Z.length
          ? ((z = (e) => {
              ;(e && Z.length > 0 && ea?.refetch(), X(e))
            }),
            (P[46] = ea),
            (P[47] = Z.length),
            (P[48] = z))
          : (z = P[48]),
        P[49] === Symbol.for("react.memo_cache_sentinel") ? ((I = (0, i.jsx)(p.uG0, {})), (P[49] = I)) : (I = P[49]),
        P[50] !== ej || P[51] !== ew || P[52] !== R
          ? ((L = (0, i.jsxs)(m.$, {
              ref: R,
              size: "toolbarLabel",
              color: "outlineGhost",
              radius: "full",
              "aria-label": ew,
              children: [I, ej],
            })),
            (P[50] = ej),
            (P[51] = ew),
            (P[52] = R),
            (P[53] = L))
          : (L = P[53]),
        P[54] !== ex || P[55] !== C || P[56] !== R
          ? ((T = (0, i.jsx)(eg, { applied: ex, onClear: C, triggerRef: R })),
            (P[54] = ex),
            (P[55] = C),
            (P[56] = R),
            (P[57] = T))
          : (T = P[57]),
        (0, i.jsxs)("div", {
          className: "flex shrink-0 items-start gap-2 px-3 pt-2.5 pb-0.5",
          children: [
            (0, i.jsx)(w.A, {
              align: "start",
              contentWidth: "menuWide",
              scrollContent: !1,
              open: Q,
              onOpenChange: z,
              triggerButton: L,
              children: (0, i.jsx)(ev, { groups: ey, label: ew, onClear: C }),
            }),
            T,
          ],
        })
      )
    }
    function ef(e) {
      let { option: t } = e
      return eM(t)
    }
    function eh(e) {
      return e.options.filter(ey).map((t) => ({ group: e, option: t }))
    }
    function ey(e) {
      return e.checked
    }
    function eg(e) {
      let t,
        a,
        s,
        r,
        l,
        c,
        d = (0, n.c)(14),
        { applied: u, onClear: p, triggerRef: f } = e
      return p
        ? (d[0] !== u || d[1] !== f
            ? ((t = u.map((e) => {
                let { group: t, option: a } = e
                return (0, i.jsx)(
                  ex,
                  {
                    group: t,
                    option: a,
                    onRemove: () => {
                      ;(a.onSelect(), f.current?.focus())
                    },
                  },
                  t.id + ":" + a.id,
                )
              })),
              (d[0] = u),
              (d[1] = f),
              (d[2] = t))
            : (t = d[2]),
          d[3] !== t
            ? ((a = (0, i.jsx)("div", {
                className: "flex max-h-28 min-w-0 flex-1 flex-wrap gap-2 overflow-y-auto py-1",
                children: t,
              })),
              (d[3] = t),
              (d[4] = a))
            : (a = d[4]),
          d[5] !== p || d[6] !== f
            ? ((s = () => {
                ;(p(), f.current?.focus())
              }),
              (d[5] = p),
              (d[6] = f),
              (d[7] = s))
            : (s = d[7]),
          d[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, i.jsx)(o.A, { id: "dotHub.activity.clearAll", defaultMessage: "Clear" })), (d[8] = r))
            : (r = d[8]),
          d[9] !== s
            ? ((l = (0, i.jsx)(m.$, { size: "compact", color: "ghost", className: "my-1", onClick: s, children: r })),
              (d[9] = s),
              (d[10] = l))
            : (l = d[10]),
          d[11] !== a || d[12] !== l
            ? ((c = (0, i.jsxs)(i.Fragment, { children: [a, l] })), (d[11] = a), (d[12] = l), (d[13] = c))
            : (c = d[13]),
          c)
        : null
    }
    function ex(e) {
      let t,
        a,
        s,
        r,
        l,
        o,
        c,
        d = (0, n.c)(18),
        { group: u, option: f, onRemove: h } = e,
        y = (0, j.A)()
      d[0] !== f ? ((t = eM(f)), (d[0] = f), (d[1] = t)) : (t = d[1])
      let g = t
      return (
        d[2] !== u.icon || d[3] !== u.title
          ? ((a = (0, i.jsxs)("span", {
              className: "flex shrink-0 items-center gap-1 px-1.5 text-secondary @max-sm/activity:sr-only",
              children: [u.icon, u.title],
            })),
            (d[2] = u.icon),
            (d[3] = u.title),
            (d[4] = a))
          : (a = d[4]),
        d[5] !== g
          ? ((s = (0, i.jsx)("bdi", {
              className: "truncate px-2 @sm/activity:border-s @sm/activity:border-default",
              title: g,
              children: g,
            })),
            (d[5] = g),
            (d[6] = s))
          : (s = d[6]),
        d[7] !== y || d[8] !== g
          ? ((r = y.formatMessage(
              { id: "dotHub.activity.removeFilter", defaultMessage: "Remove {name} filter" },
              { name: g },
            )),
            (d[7] = y),
            (d[8] = g),
            (d[9] = r))
          : (r = d[9]),
        d[10] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, i.jsx)(p.Gmf, {})), (d[10] = l)) : (l = d[10]),
        d[11] !== h || d[12] !== r
          ? ((o = (0, i.jsx)(m.$, {
              size: "compact",
              color: "ghost",
              uniform: !0,
              "aria-label": r,
              onClick: h,
              children: l,
            })),
            (d[11] = h),
            (d[12] = r),
            (d[13] = o))
          : (o = d[13]),
        d[14] !== a || d[15] !== s || d[16] !== o
          ? ((c = (0, i.jsxs)("div", {
              className: "flex h-6 max-w-full min-w-0 items-center rounded-md border border-default text-xs",
              children: [a, s, o],
            })),
            (d[14] = a),
            (d[15] = s),
            (d[16] = o),
            (d[17] = c))
          : (c = d[17]),
        c
      )
    }
    function ev(e) {
      let t,
        a,
        s,
        r,
        c,
        d,
        u = (0, n.c)(17),
        { groups: m, label: f, onClear: h } = e,
        y = (0, j.A)(),
        [g, x] = (0, l.useState)("")
      u[0] !== y.locale || u[1] !== g
        ? ((t = g.trim().toLocaleLowerCase(y.locale)), (u[0] = y.locale), (u[1] = g), (u[2] = t))
        : (t = u[2])
      let v = t
      return (
        u[3] !== y
          ? ((a = y.formatMessage({ id: "dotHub.activity.searchFilters", defaultMessage: "Search filters\u2026" })),
            (u[3] = y),
            (u[4] = a))
          : (a = u[4]),
        u[5] !== g || u[6] !== a
          ? ((s = (0, i.jsx)(w.G.Input, { value: g, onValueChange: x, placeholder: a })),
            (u[5] = g),
            (u[6] = a),
            (u[7] = s))
          : (s = u[7]),
        u[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, i.jsx)(R.ms.Separator, {})), (u[8] = r))
          : (r = u[8]),
        u[9] !== m || u[10] !== h || u[11] !== v
          ? ((c = v
              ? (0, i.jsx)(eN, { groups: m, query: v })
              : (0, i.jsxs)(w.G.List, {
                  children: [
                    m.map(eb),
                    h &&
                      (0, i.jsxs)(i.Fragment, {
                        children: [
                          (0, i.jsx)(R.ms.Separator, {}),
                          (0, i.jsx)(w.G.Action, {
                            LeftIcon: p.Gmf,
                            onClick: h,
                            children: (0, i.jsx)(o.A, {
                              id: "dotHub.activity.clearFilters",
                              defaultMessage: "Clear filters",
                            }),
                          }),
                        ],
                      }),
                  ],
                })),
            (u[9] = m),
            (u[10] = h),
            (u[11] = v),
            (u[12] = c))
          : (c = u[12]),
        u[13] !== f || u[14] !== s || u[15] !== c
          ? ((d = (0, i.jsxs)(w.G.Root, { label: f, scrollable: !0, children: [s, r, c] })),
            (u[13] = f),
            (u[14] = s),
            (u[15] = c),
            (u[16] = d))
          : (d = u[16]),
        d
      )
    }
    function eb(e) {
      return (0, i.jsx)(ej, { group: e }, e.id)
    }
    function ej(e) {
      let t,
        a,
        s,
        r,
        l,
        o,
        c = (0, n.c)(17),
        { group: d } = e
      if (!d.options.length && !d.loading && !d.retry) return null
      c[0] !== d.options ? ((t = d.options.filter(ew)), (c[0] = d.options), (c[1] = t)) : (t = c[1])
      let u = t.length
      return (
        c[2] !== u
          ? ((a =
              u > 0 &&
              (0, i.jsx)("span", {
                "aria-hidden": "true",
                className: "text-xs text-secondary tabular-nums",
                children: u,
              })),
            (c[2] = u),
            (c[3] = a))
          : (a = c[3]),
        c[4] !== d.title || c[5] !== a
          ? ((s = (0, i.jsxs)("span", {
              className: "flex items-center justify-between gap-2",
              children: [d.title, a],
            })),
            (c[4] = d.title),
            (c[5] = a),
            (c[6] = s))
          : (s = c[6]),
        c[7] !== d ? ((r = (0, i.jsx)(eN, { groups: [d], query: "" })), (c[7] = d), (c[8] = r)) : (r = c[8]),
        c[9] !== d.title || c[10] !== r
          ? ((l = (0, i.jsx)(w.G.Root, { label: d.title, tabIndex: 0, scrollable: !0, children: r })),
            (c[9] = d.title),
            (c[10] = r),
            (c[11] = l))
          : (l = c[11]),
        c[12] !== d.icon || c[13] !== d.id || c[14] !== s || c[15] !== l
          ? ((o = (0, i.jsx)(L, { value: d.id, icon: d.icon, label: s, children: l })),
            (c[12] = d.icon),
            (c[13] = d.id),
            (c[14] = s),
            (c[15] = l),
            (c[16] = o))
          : (o = c[16]),
        o
      )
    }
    function ew(e) {
      return e.checked
    }
    function eN(e) {
      let t,
        a,
        s,
        r,
        l,
        c,
        d,
        u,
        m,
        p,
        f,
        h = (0, n.c)(32),
        { groups: y, query: g } = e,
        x = (0, j.A)()
      if (h[0] !== y || h[1] !== x || h[2] !== g) {
        let e, i, n
        ;(h[11] !== x || h[12] !== g
          ? ((e = (e) =>
              e.options.filter(
                (e) =>
                  e.title.toLocaleLowerCase(x.locale).includes(g) || e.dotName?.toLocaleLowerCase(x.locale).includes(g),
              )),
            (h[11] = x),
            (h[12] = g),
            (h[13] = e))
          : (e = h[13]),
          (r = y.flatMap(e)),
          h[14] !== y ? ((i = y.some(eA)), (h[14] = y), (h[15] = i)) : (i = h[15]),
          (s = i),
          h[16] !== y ? ((n = y.filter(e_)), (h[16] = y), (h[17] = n)) : (n = h[17]),
          (a = n),
          (t = w.G.List),
          (l = !0),
          (c = !0),
          (d = "[--combobox-list-max-height:min(50vh,20rem)]"),
          (u = r.map(eS)),
          (h[0] = y),
          (h[1] = x),
          (h[2] = g),
          (h[3] = t),
          (h[4] = a),
          (h[5] = s),
          (h[6] = r),
          (h[7] = l),
          (h[8] = c),
          (h[9] = d),
          (h[10] = u))
      } else ((t = h[3]), (a = h[4]), (s = h[5]), (r = h[6]), (l = h[7]), (c = h[8]), (d = h[9]), (u = h[10]))
      return (
        h[18] !== a
          ? ((m =
              a.length > 0 &&
              (0, i.jsx)(w.G.Action, {
                onClick: () => a.forEach(ek),
                children: (0, i.jsx)(o.A, {
                  id: "dotHub.activity.retryFilters",
                  defaultMessage: "Couldn\u2019t load filters. Retry",
                }),
              })),
            (h[18] = a),
            (h[19] = m))
          : (m = h[19]),
        h[20] !== a.length || h[21] !== s || h[22] !== r
          ? ((p =
              !a.length &&
              (s || !r.length) &&
              (0, i.jsx)(R.ms.Message, {
                compact: !0,
                role: "status",
                children: s
                  ? (0, i.jsx)(o.A, { id: "dotHub.activity.loadingFilters", defaultMessage: "Loading\u2026" })
                  : (0, i.jsx)(o.A, { id: "dotHub.activity.noFilterMatches", defaultMessage: "No matches" }),
              })),
            (h[20] = a.length),
            (h[21] = s),
            (h[22] = r),
            (h[23] = p))
          : (p = h[23]),
        h[24] !== t || h[25] !== l || h[26] !== c || h[27] !== d || h[28] !== u || h[29] !== m || h[30] !== p
          ? ((f = (0, i.jsxs)(t, { scrollable: l, "aria-multiselectable": c, className: d, children: [u, m, p] })),
            (h[24] = t),
            (h[25] = l),
            (h[26] = c),
            (h[27] = d),
            (h[28] = u),
            (h[29] = m),
            (h[30] = p),
            (h[31] = f))
          : (f = h[31]),
        f
      )
    }
    function ek(e) {
      return e.retry?.()
    }
    function e_(e) {
      return e.retry
    }
    function eA(e) {
      return e.loading
    }
    function eM({ title: e, subtitle: t }) {
      return t ? `${e} (${t})` : e
    }
    function eS(e) {
      return (0, i.jsx)(
        w.G.Item,
        {
          value: e.id,
          icon: e.icon,
          "aria-label": e.subtitle ? eM(e) : void 0,
          "aria-checked": e.checked,
          rightIcon: e.checked && (0, i.jsx)(p.ALZ, {}),
          tooltipText: eM(e),
          tooltipOpenWhen: "trigger-overflows",
          onSelect: e.onSelect,
          children: e.subtitle
            ? (0, i.jsxs)("span", {
                className: "flex min-w-0 items-baseline gap-2",
                children: [
                  (0, i.jsx)("span", { className: "truncate", dir: "auto", children: e.title }),
                  (0, i.jsx)("span", {
                    className: "max-w-[45%] shrink-0 truncate text-xs text-secondary",
                    dir: "auto",
                    children: e.subtitle,
                  }),
                ],
              })
            : e.title,
        },
        e.id,
      )
    }
    var eC = a("HFi9"),
      ez = a.n(eC),
      eI = a("i5ac"),
      eL = a.n(eI)
    let eT = (0, s.Q8)(
      X.u,
      (e, t, { get: a }) => {
        let i = [...new Set(t.dotIds)].sort(),
          n = [...new Set(t.tagIds)].sort(),
          s = F.YX.filter((e) => !t.statuses.length || t.statuses.includes(e))
        return e.derived$(null, () => {
          var e
          let t = a(H.mK),
            r = s.map((e) => ({ status: e, query: a(ea, { status: e, dotIds: i, tagIds: n }) }))
          if (r.some(({ query: e }) => (0, B.BB)(e.error)))
            return {
              groups: [],
              footer: {
                isRetrying: r.some(({ query: e }) => e.isFetching),
                retry: () => {
                  for (let { query: e } of r) e.refetch()
                },
              },
            }
          let l =
              ((e = r.flatMap(({ query: e }) =>
                (e.data?.rows ?? []).flatMap((e) => {
                  let a = t?.[e.dot.id]
                  if (a && "available" !== a.status) return []
                  let i = (0, F.qC)(e)
                  return [
                    {
                      key: JSON.stringify([e.dot.id, e.id]),
                      group: (0, F.tL)(i.status),
                      dot: a?.profile ?? e.dot,
                      topic: i,
                      tags: e.tags ?? [],
                    },
                  ]
                }),
              )).sort((e, t) => (0, F.N_)(e.topic, t.topic)),
              ez()(eL()(e, "key"), "group")),
            o = []
          for (let { status: e, query: t } of r) {
            let a = l[e] ?? []
            if (a.length || t.isPending || t.isError || t.hasNextPage) {
              let i = () => t.fetchNextPage({ cancelRefetch: !1 })
              function c() {
                t.isFetchNextPageError ? i() : t.refetch()
              }
              o.push({
                status: e,
                rows: a,
                count: !n.length && t.hasNextPage ? Math.max(a.length, t.data?.totalCount ?? 0) : a.length,
                isPending: t.isPending,
                isRetrying: t.isError && t.isFetching,
                retry: t.isError ? c : void 0,
                isFetchingNextPage: t.isFetching,
                fetchNextPage: t.hasNextPage ? i : void 0,
              })
            }
          }
          return { groups: o }
        })
      },
      { autoDispose: !0 },
    )
    var eP = a("on57"),
      eR = a("Ro2M"),
      eE = a("aqd9"),
      eF = a("xs0e"),
      eB = a("zkPp"),
      eH = a("LhhH"),
      eG = a("DNTV"),
      eD = a("nsuH")
    let eO = { size: "compact", color: "outlineGhost", radius: "full" }
    function eq(e) {
      let t,
        a,
        s,
        r,
        o,
        c,
        d,
        u,
        p,
        f,
        h,
        y,
        g = (0, n.c)(48),
        { tags: x, tagIds: v, onLabel: b } = e,
        w = (0, j.A)(),
        [N, k] = (0, l.useState)(1)
      g[0] !== x.length
        ? ((t = (e, t) => {
            let a = Array.from(t.children, eQ),
              i = parseFloat(getComputedStyle(t).columnGap)
            k(
              (function (e, t, a, i, n) {
                let s = 0,
                  r = 1
                for (let [l, o] of e.entries()) (s += o + (l ? i : 0)) + (l + 1 < t ? i + a : 0) <= n && (r = l + 1)
                return r
              })(a.slice(0, -1), x.length, a.at(-1) ?? 0, i, e.contentRect.width),
            )
          }),
          (g[0] = x.length),
          (g[1] = t))
        : (t = g[1])
      let _ = (0, eD.wY)(t)
      if (g[2] !== v || g[3] !== x) {
        let e
        ;(g[5] !== v ? ((e = (e) => v.includes(e.id)), (g[5] = v), (g[6] = e)) : (e = g[6]),
          (a = x.find(e)),
          (g[2] = v),
          (g[3] = x),
          (g[4] = a))
      } else a = g[4]
      let A = a
      g[7] !== A || g[8] !== x
        ? ((s = A && A !== x[0] ? [A, ...x.filter((e) => e !== A)] : x), (g[7] = A), (g[8] = x), (g[9] = s))
        : (s = g[9])
      let M = s
      if (
        g[10] !== w ||
        g[11] !== N ||
        g[12] !== _ ||
        g[13] !== b ||
        g[14] !== M ||
        g[15] !== v ||
        g[16] !== x.length
      ) {
        let e,
          t = M.slice(0, 5),
          a = M.slice(N)
        g[24] !== w
          ? ((e = (e) =>
              (0, i.jsxs)(i.Fragment, {
                children: [
                  (0, i.jsx)("span", { className: "flex -space-x-0.5", children: e.slice(0, 2).map(eK) }),
                  w.formatMessage(
                    {
                      id: "dotHub.activity.labelOverflow",
                      defaultMessage: "{count, plural, one {+# tag} other {+# tags}}",
                    },
                    { count: e.length },
                  ),
                ],
              })),
            (g[24] = w),
            (g[25] = e))
          : (e = g[25])
        let n = e
        if (
          ((f = "grid min-w-0 grid-cols-[minmax(0,1fr)]"),
          (r =
            x.length > 1 &&
            (0, i.jsxs)(
              "span",
              {
                ref: _,
                "aria-hidden": "true",
                className: "invisible relative flex h-0 min-w-0 gap-1 overflow-hidden",
                children: [
                  t.map(eU),
                  (0, i.jsx)("span", {
                    className: (0, eG.C)({ ...eO, className: x.length <= 5 ? "absolute w-max" : void 0 }),
                    children: n(M.slice(1)),
                  }),
                ],
              },
              JSON.stringify([x.length, ...t.map(e$)]),
            )),
          (o = "group"),
          g[26] !== w
            ? ((c = w.formatMessage({ id: "dotHub.activity.rowLabels", defaultMessage: "Tags" })),
              (g[26] = w),
              (g[27] = c))
            : (c = g[27]),
          (d = "flex min-w-0 items-center gap-1 @sm/activity-list:justify-end"),
          g[28] !== w || g[29] !== N || g[30] !== b || g[31] !== M || g[32] !== v)
        ) {
          let e
          ;(g[34] !== w || g[35] !== b || g[36] !== v
            ? ((e = (e) =>
                (0, l.createElement)(m.$, {
                  ...eO,
                  key: e.id,
                  className: "pointer-events-auto max-w-44 min-w-0",
                  allowShrink: !0,
                  color: v.includes(e.id) ? "outlineActive" : eO.color,
                  "aria-pressed": v.includes(e.id),
                  "aria-label": w.formatMessage(
                    { id: "dotHub.activity.filterByLabel", defaultMessage: "Filter by {label}" },
                    { label: e.label },
                  ),
                  title: e.label,
                  onClick: () => b(e.id),
                  children: [
                    (0, i.jsx)(E.f, { color: e.color }),
                    (0, i.jsx)("span", { className: "truncate", dir: "auto", children: e.label }),
                  ],
                })),
              (g[34] = w),
              (g[35] = b),
              (g[36] = v),
              (g[37] = e))
            : (e = g[37]),
            (u = M.slice(0, N).map(e)),
            (g[28] = w),
            (g[29] = N),
            (g[30] = b),
            (g[31] = M),
            (g[32] = v),
            (g[33] = u))
        } else u = g[33]
        ;((p =
          a.length > 0 &&
          (0, i.jsx)(R.Ab, {
            align: "end",
            triggerButton: (0, i.jsx)(m.$, {
              ...eO,
              className: "pointer-events-auto",
              "aria-label": w.formatMessage(
                {
                  id: "dotHub.activity.moreLabels",
                  defaultMessage: "{count, plural, one {# more tag} other {# more tags}}",
                },
                { count: a.length },
              ),
              children: n(a),
            }),
            children: a.map((e) =>
              (0, i.jsx)(
                R.ms.Item,
                {
                  leftIcon: (0, i.jsx)(E.f, { color: e.color }),
                  isActive: v.includes(e.id),
                  onSelect: () => b(e.id),
                  children: e.label,
                },
                e.id,
              ),
            ),
          })),
          (g[10] = w),
          (g[11] = N),
          (g[12] = _),
          (g[13] = b),
          (g[14] = M),
          (g[15] = v),
          (g[16] = x.length),
          (g[17] = r),
          (g[18] = o),
          (g[19] = c),
          (g[20] = d),
          (g[21] = u),
          (g[22] = p),
          (g[23] = f))
      } else ((r = g[17]), (o = g[18]), (c = g[19]), (d = g[20]), (u = g[21]), (p = g[22]), (f = g[23]))
      return (
        g[38] !== o || g[39] !== c || g[40] !== d || g[41] !== u || g[42] !== p
          ? ((h = (0, i.jsxs)("span", { role: o, "aria-label": c, className: d, children: [u, p] })),
            (g[38] = o),
            (g[39] = c),
            (g[40] = d),
            (g[41] = u),
            (g[42] = p),
            (g[43] = h))
          : (h = g[43]),
        g[44] !== r || g[45] !== h || g[46] !== f
          ? ((y = (0, i.jsxs)("span", { className: f, children: [r, h] })),
            (g[44] = r),
            (g[45] = h),
            (g[46] = f),
            (g[47] = y))
          : (y = g[47]),
        y
      )
    }
    function eU(e) {
      return (0, i.jsxs)(
        "span",
        {
          className: (0, eG.C)({ ...eO, className: "max-w-44" }),
          children: [(0, i.jsx)(E.f, { color: e.color }), e.label],
        },
        e.id,
      )
    }
    function e$(e) {
      return e.label
    }
    function eK(e) {
      return (0, i.jsx)(E.f, { color: e.color }, e.id)
    }
    function eQ(e) {
      return e.getBoundingClientRect().width
    }
    let eX = [
      { title: "w-48", preview: "w-80" },
      { title: "w-32", preview: "w-60" },
      { title: "w-56", preview: "w-96" },
      { title: "w-40", preview: "w-72" },
      { title: "w-36", preview: "w-52" },
    ]
    function eW(e) {
      let t,
        a,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        p,
        f,
        h,
        y,
        g,
        x,
        v,
        b = (0, n.c)(51),
        { row: w, tagIds: N, onLabel: k, onSelect: _ } = e,
        { dot: A, topic: M, tags: S } = w,
        C = (0, j.A)()
      if (b[0] !== A || b[1] !== C)
        ((t =
          "created_at" in A
            ? (0, D.k)(A, C, "size-5")
            : {
                title: A.display_name,
                icon: (0, i.jsx)(eH.e, { name: A.display_name, alt: "", src: A.avatar_url, size: "response" }),
              }),
          (b[0] = A),
          (b[1] = C),
          (b[2] = t))
      else t = b[2]
      let { title: z, icon: I } = t,
        L = (0, l.useId)(),
        T = (0, l.useId)(),
        P = (0, l.useId)(),
        R = M.title,
        E = M.description && T
      b[3] !== P || b[4] !== L || b[5] !== E
        ? ((a = [L, P, E].filter(Boolean)), (b[3] = P), (b[4] = L), (b[5] = E), (b[6] = a))
        : (a = b[6])
      let F = a.join(" ")
      return (
        b[7] !== _ || b[8] !== w ? ((s = () => _(w)), (b[7] = _), (b[8] = w), (b[9] = s)) : (s = b[9]),
        b[10] !== M.status
          ? ((r = (0, i.jsx)(ed, { status: M.status, iconOnly: !0 })), (b[10] = M.status), (b[11] = r))
          : (r = b[11]),
        b[12] !== L || b[13] !== r
          ? ((o = (0, i.jsx)("span", { id: L, className: "flex @sm/activity-list:ms-5", children: r })),
            (b[12] = L),
            (b[13] = r),
            (b[14] = o))
          : (o = b[14]),
        b[15] !== M.title
          ? ((c = (0, i.jsx)("span", {
              className: "max-w-full shrink-0 truncate font-medium",
              dir: "auto",
              title: M.title,
              children: M.title,
            })),
            (b[15] = M.title),
            (b[16] = c))
          : (c = b[16]),
        b[17] !== T || b[18] !== M.description
          ? ((d =
              M.description &&
              (0, i.jsx)("span", {
                id: T,
                dir: "auto",
                className: "truncate text-tertiary @max-sm/activity-list:sr-only",
                children: M.description,
              })),
            (b[17] = T),
            (b[18] = M.description),
            (b[19] = d))
          : (d = b[19]),
        b[20] !== d || b[21] !== c
          ? ((u = (0, i.jsxs)("span", {
              className: "flex min-w-0 items-baseline gap-2 text-sm leading-6",
              children: [c, d],
            })),
            (b[20] = d),
            (b[21] = c),
            (b[22] = u))
          : (u = b[22]),
        b[23] !== k || b[24] !== N || b[25] !== S
          ? ((m = S.length > 0 && (0, i.jsx)(eq, { tags: S, tagIds: N, onLabel: k })),
            (b[23] = k),
            (b[24] = N),
            (b[25] = S),
            (b[26] = m))
          : (m = b[26]),
        b[27] !== m
          ? ((p = (0, i.jsx)("span", {
              className:
                "col-span-2 col-start-2 row-start-2 min-w-0 empty:hidden @sm/activity-list:col-auto @sm/activity-list:row-auto @sm/activity-list:max-w-[42cqi] @sm/activity-list:empty:block",
              children: m,
            })),
            (b[27] = m),
            (b[28] = p))
          : (p = b[28]),
        b[29] !== z
          ? ((f = (0, i.jsx)("span", { className: "sr-only", children: z })), (b[29] = z), (b[30] = f))
          : (f = b[30]),
        b[31] !== I || b[32] !== f || b[33] !== z
          ? ((h = (0, i.jsxs)("span", { className: "flex", title: z, children: [I, f] })),
            (b[31] = I),
            (b[32] = f),
            (b[33] = z),
            (b[34] = h))
          : (h = b[34]),
        b[35] !== M.last_meaningful_update_time
          ? ((y = (0, i.jsx)(eJ, { timestamp: M.last_meaningful_update_time })),
            (b[35] = M.last_meaningful_update_time),
            (b[36] = y))
          : (y = b[36]),
        b[37] !== P || b[38] !== h || b[39] !== y
          ? ((g = (0, i.jsxs)("span", {
              id: P,
              className: "flex items-center gap-2 text-xs text-codex-description",
              children: [h, y],
            })),
            (b[37] = P),
            (b[38] = h),
            (b[39] = y),
            (b[40] = g))
          : (g = b[40]),
        b[41] !== u || b[42] !== p || b[43] !== g || b[44] !== o
          ? ((x = (0, i.jsxs)("div", {
              className:
                "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 @sm/activity-list:grid-cols-[auto_minmax(0,1fr)_auto_auto]",
              children: [o, u, p, g],
            })),
            (b[41] = u),
            (b[42] = p),
            (b[43] = g),
            (b[44] = o),
            (b[45] = x))
          : (x = b[45]),
        b[46] !== x || b[47] !== F || b[48] !== s || b[49] !== M.title
          ? ((v = (0, i.jsx)(eB.fy, {
              title: null,
              hasInteractiveContent: !0,
              density: "compact",
              showDivider: !1,
              className: "select-none",
              isSelected: !1,
              ariaLabel: R,
              ariaDescribedBy: F,
              onSelect: s,
              children: x,
            })),
            (b[46] = x),
            (b[47] = F),
            (b[48] = s),
            (b[49] = M.title),
            (b[50] = v))
          : (v = b[50]),
        v
      )
    }
    function eV(e) {
      let t,
        a,
        s,
        r,
        l,
        c,
        d,
        u,
        m = (0, n.c)(17),
        { compact: p } = e
      if (m[0] !== p) {
        let e = p ? eX.slice(0, 2) : eX
        ;((l = "status"),
          m[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((c = (0, i.jsx)("span", {
                className: "sr-only",
                children: (0, i.jsx)(o.A, {
                  id: "restricted.aeonMessaging.activity.loading",
                  defaultMessage: "Loading activity",
                }),
              })),
              (m[7] = c))
            : (c = m[7]),
          (t = !0),
          (a = eE.d),
          (s = "motion-safe:animate-pulse"),
          (r = e.map(eZ)),
          (m[0] = p),
          (m[1] = t),
          (m[2] = a),
          (m[3] = s),
          (m[4] = r),
          (m[5] = l),
          (m[6] = c))
      } else ((t = m[1]), (a = m[2]), (s = m[3]), (r = m[4]), (l = m[5]), (c = m[6]))
      return (
        m[8] !== t || m[9] !== a || m[10] !== s || m[11] !== r
          ? ((d = (0, i.jsx)("div", { "aria-hidden": t, ref: a, className: s, children: r })),
            (m[8] = t),
            (m[9] = a),
            (m[10] = s),
            (m[11] = r),
            (m[12] = d))
          : (d = m[12]),
        m[13] !== l || m[14] !== c || m[15] !== d
          ? ((u = (0, i.jsxs)("div", { role: l, children: [c, d] })),
            (m[13] = l),
            (m[14] = c),
            (m[15] = d),
            (m[16] = u))
          : (u = m[16]),
        u
      )
    }
    function eZ(e) {
      let { title: t, preview: a } = e
      return (0, i.jsxs)(
        "div",
        {
          className: "flex h-11 items-center gap-3 px-3",
          children: [
            (0, i.jsx)("span", { className: "size-4 shrink-0 rounded-full bg-text/10 @sm/activity-list:ms-5" }),
            (0, i.jsxs)("div", {
              className: "flex min-w-0 flex-1 items-center gap-2",
              children: [
                (0, i.jsx)("span", { className: (0, eP.A)("h-3 max-w-full rounded-full bg-text/10", t) }),
                (0, i.jsx)("span", {
                  className: (0, eP.A)("h-3 rounded-full bg-text/5 @max-sm/activity-list:hidden", a),
                }),
              ],
            }),
            (0, i.jsx)("span", { className: "size-5 shrink-0 rounded-full bg-text/10" }),
            (0, i.jsx)("span", {
              className: "flex w-12 shrink-0 justify-end",
              children: (0, i.jsx)("span", { className: "h-3 w-8 rounded-full bg-text/5" }),
            }),
          ],
        },
        t,
      )
    }
    function eJ(e) {
      let t,
        a,
        l = (0, n.c)(7),
        { timestamp: o } = e,
        d = Date.parse(o),
        u = (0, r.L7)((0, s.WT)(eR.xd, d + 864e5))
      return (
        l[0] !== u || l[1] !== o || l[2] !== d
          ? ((t = u
              ? (0, i.jsx)(c.XU, { value: d, month: "short", day: "numeric" })
              : (0, i.jsx)(eF.A, { dateString: o, dayBasis: "elapsed" })),
            (l[0] = u),
            (l[1] = o),
            (l[2] = d),
            (l[3] = t))
          : (t = l[3]),
        l[4] !== t || l[5] !== o
          ? ((a = (0, i.jsx)("time", {
              dateTime: o,
              className: "min-w-12 text-end whitespace-nowrap tabular-nums",
              children: t,
            })),
            (l[4] = t),
            (l[5] = o),
            (l[6] = a))
          : (a = l[6]),
        a
      )
    }
    let eY = { dotIds: [], statuses: [], tagIds: [] }
    function e0() {
      let e,
        t,
        a = (0, n.c)(5),
        l = (0, r.L7)((0, s.yv)(u.chatGptAuthenticatedAccountId$)),
        o = (0, r.L7)((0, s.yv)(u.chatGptAuthenticatedUserId$))
      return (
        a[0] !== l || a[1] !== o ? ((e = JSON.stringify([l, o])), (a[0] = l), (a[1] = o), (a[2] = e)) : (e = a[2]),
        a[3] !== e ? ((t = (0, i.jsx)(e1, {}, e)), (a[3] = e), (a[4] = t)) : (t = a[4]),
        t
      )
    }
    function e1() {
      let e,
        t,
        a,
        c,
        u,
        m,
        p,
        f,
        h,
        y,
        x,
        v,
        b,
        j,
        w,
        N,
        k,
        _ = (0, n.c)(62),
        A = (0, l.useId)(),
        [M, S] = (0, l.useState)(eY),
        C = M.dotIds.length > 0 || M.statuses.length > 0 || M.tagIds.length > 0,
        z = (0, d.zy)(),
        I = (0, d.Zp)()
      _[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = ["completed"]), (_[0] = e)) : (e = _[0])
      let L = (0, l.useState)(e)
      _[1] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (_[1] = t)) : (t = _[1])
      let T = (0, l.useState)(t),
        P = (0, l.useRef)(null),
        [R, E] = C ? T : L,
        F = (0, s.WT)(eT, M),
        { groups: B, footer: H } = (0, r.L7)(F)
      _[2] !== M ? ((a = JSON.stringify(M)), (_[2] = M), (_[3] = a)) : (a = _[3])
      let G = a,
        D = !H && 0 === B.length
      if (
        _[4] !== R ||
        _[5] !== G ||
        _[6] !== M ||
        _[7] !== B ||
        _[8] !== A ||
        _[9] !== z ||
        _[10] !== I ||
        _[11] !== E
      ) {
        let e, t, a, n, s, r
        ;((v = B.filter(e5)),
          _[21] !== z || _[22] !== I
            ? ((e = function (e) {
                let { dot: t, topic: a } = e,
                  i = { teamDotReturnLocation: z, teamActivityTopic: { dotId: t.id, id: a.id } }
                I((0, g.xP)(t.id), { state: i })
              }),
              (_[21] = z),
              (_[22] = I),
              (_[23] = e))
            : (e = _[23]))
        let l = e
        _[24] !== E
          ? ((t = function (e) {
              E((t) => (t.includes(e) ? t.filter((t) => t !== e) : [...t, e]))
            }),
            (_[24] = E),
            (_[25] = t))
          : (t = _[25])
        let d = t
        ;(_[26] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = function () {
              ;(S(eY), P.current?.focus())
            }),
            (_[26] = a))
          : (a = _[26]),
          (c = a),
          _[27] !== M
            ? ((n = function (e) {
                let { tagIds: t } = M
                S({ ...M, tagIds: 1 === t.length && t[0] === e ? [] : [e] })
              }),
              (_[27] = M),
              (_[28] = n))
            : (n = _[28]))
        let b = n
        ;((f = "@container/activity flex h-full min-h-0 min-w-0 flex-1 flex-col"),
          (h = A),
          _[29] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, i.jsx)(o.A, { id: "dotHub.activity.list", defaultMessage: "Team activity" })), (_[29] = s))
            : (s = _[29]),
          _[30] !== A
            ? ((y = (0, i.jsx)("h1", { id: A, className: "sr-only", children: s })), (_[30] = A), (_[31] = y))
            : (y = _[31]),
          _[32] !== M
            ? ((x = (0, i.jsx)(ep, { triggerRef: P, selected: M, onChange: S })), (_[32] = M), (_[33] = x))
            : (x = _[33]),
          (u = G),
          (m =
            "@container/activity-list flex min-h-0 flex-1 scroll-py-3 flex-col gap-1 overflow-y-auto overscroll-y-contain px-2 pt-2 pb-6"),
          _[34] !== R || _[35] !== b || _[36] !== M.tagIds || _[37] !== l || _[38] !== d
            ? ((r = (e) =>
                (0, i.jsx)(
                  e4,
                  { group: e, open: !R.includes(e.status), onToggle: d, tagIds: M.tagIds, onLabel: b, onSelect: l },
                  e.status,
                )),
              (_[34] = R),
              (_[35] = b),
              (_[36] = M.tagIds),
              (_[37] = l),
              (_[38] = d),
              (_[39] = r))
            : (r = _[39]),
          (p = v.map(r)),
          (_[4] = R),
          (_[5] = G),
          (_[6] = M),
          (_[7] = B),
          (_[8] = A),
          (_[9] = z),
          (_[10] = I),
          (_[11] = E),
          (_[12] = c),
          (_[13] = u),
          (_[14] = m),
          (_[15] = p),
          (_[16] = f),
          (_[17] = h),
          (_[18] = y),
          (_[19] = x),
          (_[20] = v))
      } else
        ((c = _[12]),
          (u = _[13]),
          (m = _[14]),
          (p = _[15]),
          (f = _[16]),
          (h = _[17]),
          (y = _[18]),
          (x = _[19]),
          (v = _[20]))
      return (
        _[40] !== B || _[41] !== v
          ? ((b = B.some(e2) && (0, i.jsx)(eV, { compact: v.length > 0 })), (_[40] = B), (_[41] = v), (_[42] = b))
          : (b = _[42]),
        _[43] !== H ? ((j = H && (0, i.jsx)(e6, { ...H })), (_[43] = H), (_[44] = j)) : (j = _[44]),
        _[45] !== c || _[46] !== D || _[47] !== C
          ? ((w =
              D &&
              (0, i.jsx)("div", {
                role: "status",
                className: "my-auto shrink-0 select-none",
                children: (0, i.jsx)(e3, { onClear: C ? c : void 0 }),
              })),
            (_[45] = c),
            (_[46] = D),
            (_[47] = C),
            (_[48] = w))
          : (w = _[48]),
        _[49] !== b || _[50] !== j || _[51] !== w || _[52] !== u || _[53] !== m || _[54] !== p
          ? ((N = (0, i.jsxs)("div", { className: m, children: [p, b, j, w] }, u)),
            (_[49] = b),
            (_[50] = j),
            (_[51] = w),
            (_[52] = u),
            (_[53] = m),
            (_[54] = p),
            (_[55] = N))
          : (N = _[55]),
        _[56] !== N || _[57] !== f || _[58] !== h || _[59] !== y || _[60] !== x
          ? ((k = (0, i.jsxs)("section", { className: f, "aria-labelledby": h, children: [y, x, N] })),
            (_[56] = N),
            (_[57] = f),
            (_[58] = h),
            (_[59] = y),
            (_[60] = x),
            (_[61] = k))
          : (k = _[61]),
        k
      )
    }
    function e2(e) {
      return e.isPending
    }
    function e5(e) {
      return !e.isPending || e.rows.length > 0
    }
    function e3(e) {
      let t,
        a,
        s,
        r = (0, n.c)(7),
        { onClear: l } = e
      if (l) {
        let e, t, a
        return (
          r[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(o.A, { id: "dotHub.activity.noMatches", defaultMessage: "No matching activities" })),
              (r[0] = e))
            : (e = r[0]),
          r[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(o.A, { id: "dotHub.activity.clearFilters", defaultMessage: "Clear filters" })),
              (r[1] = t))
            : (t = r[1]),
          r[2] !== l
            ? ((a = (0, i.jsx)(f.A, {
                title: e,
                actions: (0, i.jsx)(m.$, { color: "secondary", onClick: l, children: t }),
              })),
              (r[2] = l),
              (r[3] = a))
            : (a = r[3]),
          a
        )
      }
      return (
        r[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)("img", { alt: "", className: "size-12", src: (0, h.tX)("headphones").src })), (r[4] = t))
          : (t = r[4]),
        r[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, i.jsx)("img", { alt: "", className: "z-10 size-16", src: (0, h.tX)("balancing-ball").src })),
            (r[5] = a))
          : (a = r[5]),
        r[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)(f.A, {
              illustration: (0, i.jsxs)("div", {
                className: "flex items-end -space-x-3",
                children: [t, a, (0, i.jsx)("img", { alt: "", className: "size-12", src: (0, h.tX)("beanie").src })],
              }),
              title: (0, i.jsx)(o.A, { id: "dotHub.activity.empty", defaultMessage: "No recent activity" }),
              description: (0, i.jsx)(o.A, {
                id: "dotHub.activity.emptyDescription",
                defaultMessage: "Tasks from your team\u2019s Dots will appear here.",
              }),
            })),
            (r[6] = s))
          : (s = r[6]),
        s
      )
    }
    function e4(e) {
      let t,
        a,
        s,
        r,
        d,
        u,
        f,
        h,
        y,
        g = (0, n.c)(39),
        { group: x, open: v, onToggle: b, tagIds: j, onLabel: w, onSelect: N } = e,
        { status: k, rows: _, isPending: A, retry: M, fetchNextPage: S } = x,
        C = (0, l.useId)()
      ;(g[0] !== b || g[1] !== k ? ((t = () => b(k)), (g[0] = b), (g[1] = k), (g[2] = t)) : (t = g[2]),
        g[3] !== v
          ? ((a = v
              ? (0, i.jsx)(p.Aq_, { className: "text-tertiary" })
              : (0, i.jsx)(p.uM3, { className: "text-tertiary rtl:rotate-180" })),
            (g[3] = v),
            (g[4] = a))
          : (a = g[4]),
        g[5] !== k ? ((s = (0, i.jsx)(eu, { status: k })), (g[5] = k), (g[6] = s)) : (s = g[6]),
        g[7] !== S || g[8] !== x.count || g[9] !== A || g[10] !== M || g[11] !== _ || g[12] !== j
          ? ((r =
              !A &&
              (!M || _.length > 0) &&
              (j.length && S
                ? x.count > 0 &&
                  (0, i.jsx)(o.A, {
                    id: "dotHub.activity.loadedLabelMatches",
                    defaultMessage: "{count, number}+",
                    values: { count: x.count },
                  })
                : (0, i.jsx)(c.Gr, { value: x.count }))),
            (g[7] = S),
            (g[8] = x.count),
            (g[9] = A),
            (g[10] = M),
            (g[11] = _),
            (g[12] = j),
            (g[13] = r))
          : (r = g[13]),
        g[14] !== r
          ? ((d = (0, i.jsx)("span", { className: "ms-1 font-normal text-secondary tabular-nums", children: r })),
            (g[14] = r),
            (g[15] = d))
          : (d = g[15]),
        g[16] !== C || g[17] !== v || g[18] !== t || g[19] !== a || g[20] !== s || g[21] !== d
          ? ((u = (0, i.jsx)("h2", {
              children: (0, i.jsxs)(m.$, {
                color: "secondary",
                size: "dialog",
                radius: "large",
                className: "w-full justify-start",
                "aria-expanded": v,
                "aria-controls": C,
                onClick: t,
                children: [a, s, d],
              }),
            })),
            (g[16] = C),
            (g[17] = v),
            (g[18] = t),
            (g[19] = a),
            (g[20] = s),
            (g[21] = d),
            (g[22] = u))
          : (u = g[22]))
      let z = !v
      return (
        g[23] !== S ||
        g[24] !== x ||
        g[25] !== w ||
        g[26] !== N ||
        g[27] !== v ||
        g[28] !== M ||
        g[29] !== _ ||
        g[30] !== j
          ? ((f =
              v &&
              (0, i.jsxs)(i.Fragment, {
                children: [
                  _.map((e) => (0, i.jsx)(eW, { row: e, tagIds: j, onLabel: w, onSelect: N }, e.key)),
                  (0, i.jsx)(e6, { ...x, fetchNextPage: M ? void 0 : S }),
                ],
              })),
            (g[23] = S),
            (g[24] = x),
            (g[25] = w),
            (g[26] = N),
            (g[27] = v),
            (g[28] = M),
            (g[29] = _),
            (g[30] = j),
            (g[31] = f))
          : (f = g[31]),
        g[32] !== C || g[33] !== z || g[34] !== f
          ? ((h = (0, i.jsx)("div", { id: C, hidden: z, children: f })),
            (g[32] = C),
            (g[33] = z),
            (g[34] = f),
            (g[35] = h))
          : (h = g[35]),
        g[36] !== u || g[37] !== h
          ? ((y = (0, i.jsxs)("section", { className: "shrink-0", children: [u, h] })),
            (g[36] = u),
            (g[37] = h),
            (g[38] = y))
          : (y = g[38]),
        y
      )
    }
    function e6(e) {
      let t,
        a,
        s,
        r = (0, n.c)(9),
        { isRetrying: l, retry: o, fetchNextPage: c, isFetchingNextPage: d } = e
      return (
        r[0] !== l || r[1] !== o
          ? ((t = o && (0, i.jsx)(y.oi, { isRetrying: l, onRetry: o })), (r[0] = l), (r[1] = o), (r[2] = t))
          : (t = r[2]),
        r[3] !== c || r[4] !== d
          ? ((a =
              c &&
              (0, i.jsx)(x.l, {
                alignment: "nested",
                children: (0, i.jsx)(x.z, { alignment: "nested", loading: d, onClick: () => void c() }),
              })),
            (r[3] = c),
            (r[4] = d),
            (r[5] = a))
          : (a = r[5]),
        r[6] !== t || r[7] !== a
          ? ((s = (0, i.jsxs)(i.Fragment, { children: [t, a] })), (r[6] = t), (r[7] = a), (r[8] = s))
          : (s = r[8]),
        s
      )
    }
  },
  hrBt(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      s = a("on57"),
      r = a("fo2r"),
      l = a("bVeK"),
      o = a("eGPX")
    a.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            a,
            c = (0, n.c)(5),
            { expanded: d } = e,
            u = !(0, r.Ul)(o.x) && "transition-transform",
            m = d
              ? "rotate-0 opacity-0 group-hover/summary-panel-item:opacity-100 group-focus-visible/summary-panel-item:opacity-100 [@media(hover:none)]:opacity-100"
              : "-rotate-90"
          return (
            c[0] !== u || c[1] !== m ? ((t = (0, s.A)(u, m)), (c[0] = u), (c[1] = m), (c[2] = t)) : (t = c[2]),
            c[3] !== t ? ((a = (0, i.jsx)(l.Aq_, { className: t })), (c[3] = t), (c[4] = a)) : (a = c[4]),
            a
          )
        },
      },
    )
  },
  MIZk(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      s = a("JyQW"),
      r = a("on57"),
      l = a("AApV"),
      o = a("Uokk"),
      c = a("ygO2"),
      d = a("ZtSy"),
      u = a("bVeK"),
      m = a("IZV1"),
      p = a("hrBt")
    let f =
        "group group/summary-panel-item relative isolate flex min-h-token-button-composer group-data-[summary-panel-density=compact]/summary-panel:min-h-7 w-full min-w-0 items-center data-[multiline=true]:items-start gap-token-button-composer-gap group-data-[summary-row-density=comfortable]/summary-row-density:gap-2 rounded-sm border-0 bg-transparent px-0 py-1 text-start group-data-[summary-panel-variant=dynamic-isle]/summary-panel:min-h-min group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row group-data-[variant=card]/summary-card:min-h-10 group-data-[variant=card]/summary-card:gap-3 group-data-[variant=card]/summary-card:rounded-none group-data-[variant=card]/summary-card:px-3 group-data-[variant=card]/summary-card:py-2 group-data-[variant=card]/summary-card:after:pointer-events-none group-data-[variant=card]/summary-card:after:absolute group-data-[variant=card]/summary-card:after:end-0 group-data-[variant=card]/summary-card:after:start-10 group-data-[variant=card]/summary-card:after:top-full group-data-[variant=card]/summary-card:after:h-px group-data-[variant=card]/summary-card:after:bg-border",
      h =
        "cursor-interaction before:absolute before:inset-y-0 before:-inset-x-2 before:-z-10 before:rounded-sm before:content-[''] hover:before:bg-secondary-ghost-hover group-data-[variant=card]/summary-card:before:inset-x-0 group-data-[variant=card]/summary-card:before:rounded-none",
      y = { background: h, foreground: "cursor-interaction hover:text-default" },
      g =
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
      x =
        "icon-sm flex items-center justify-center browser:group-data-[summary-panel-variant=dynamic-isle]/summary-panel:size-4 [&_svg]:size-full",
      v = {
        "conversation-summary": "text-text/40",
        critical: "text-chart-red",
        default: "text-default",
        muted: "text-secondary",
        tertiary: "text-tertiary",
      },
      b = {
        intrinsic: null,
        custom:
          "w-[18px] group-data-[summary-row-density=comfortable]/summary-row-density:w-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:w-4",
        glyph:
          "w-[18px] group-data-[summary-row-density=comfortable]/summary-row-density:w-4 browser:group-data-[summary-panel-variant=dynamic-isle]/summary-panel:w-4",
        preview:
          "icon-sm overflow-hidden rounded-sm browser:group-data-[summary-panel-variant=dynamic-isle]/summary-panel:size-4 browser:group-data-[summary-panel-variant=dynamic-isle]/summary-panel:[&>svg]:size-full",
        status:
          "w-[18px] group-data-[summary-row-density=comfortable]/summary-row-density:w-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:w-4",
        thumbnail: null,
      },
      j = {
        intrinsic: null,
        custom: null,
        glyph:
          "icon-sm browser:group-data-[summary-panel-variant=dynamic-isle]/summary-panel:size-4 [&>*]:size-full [&_svg]:size-full",
        preview: null,
        status: "icon-xs [&>*]:size-full [&_svg]:size-full",
        thumbnail: "relative size-12 overflow-hidden rounded-xl bg-surface-secondary text-default",
      },
      w = { critical: "text-chart-red", default: "text-default", muted: "text-tertiary" },
      N = {
        "action-preview":
          "min-w-token-button-composer justify-end overflow-hidden text-sm group-focus-within/summary-panel-item:w-token-button-composer group-hover/summary-panel-item:w-token-button-composer group-has-[[aria-expanded=true]]/summary-panel-item:w-token-button-composer",
        icon: "icon-xs [&>*]:size-full [&_svg]:size-full",
        "section-status":
          "-me-1 w-5 justify-center empty:hidden group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=default]/summary-panel:me-0",
        text: "text-sm",
        thumbnail: "relative size-10 justify-center overflow-hidden rounded-xl bg-surface-secondary",
      }
    function k(e) {
      let t,
        a,
        s,
        l,
        o,
        c,
        d,
        u,
        m,
        p,
        f = (0, n.c)(22)
      f[0] !== e
        ? (({ children: t, className: a, tone: l, truncate: o, variant: c, visibility: d, ...s } = e),
          (f[0] = e),
          (f[1] = t),
          (f[2] = a),
          (f[3] = s),
          (f[4] = l),
          (f[5] = o),
          (f[6] = c),
          (f[7] = d))
        : ((t = f[1]), (a = f[2]), (s = f[3]), (l = f[4]), (o = f[5]), (c = f[6]), (d = f[7]))
      let h = void 0 !== o && o,
        y = void 0 === c ? "text" : c,
        g = void 0 === d ? "always" : d,
        x = h ? "max-w-1/2 min-w-0 shrink" : "shrink-0",
        v = w[void 0 === l ? "muted" : l],
        b = N[y],
        j =
          "interaction" === g &&
          "opacity-0 group-focus-visible/summary-panel-item:opacity-100 group-focus-within/summary-panel-item:opacity-100 group-hover/summary-panel-item:opacity-100 group-aria-expanded/summary-panel-item:opacity-100",
        k =
          "rest" === g &&
          "group-focus-within/summary-panel-item:opacity-0 group-hover/summary-panel-item:opacity-0 group-has-[[aria-expanded=true]]/summary-panel-item:opacity-0"
      return (
        f[8] !== a || f[9] !== x || f[10] !== v || f[11] !== b || f[12] !== j || f[13] !== k
          ? ((u = (0, r.A)(
              "flex items-center group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
              x,
              v,
              b,
              j,
              k,
              a,
            )),
            (f[8] = a),
            (f[9] = x),
            (f[10] = v),
            (f[11] = b),
            (f[12] = j),
            (f[13] = k),
            (f[14] = u))
          : (u = f[14]),
        f[15] !== t || f[16] !== h
          ? ((m = h ? (0, i.jsx)("span", { className: "text-fade-truncate", children: t }) : t),
            (f[15] = t),
            (f[16] = h),
            (f[17] = m))
          : (m = f[17]),
        f[18] !== s || f[19] !== u || f[20] !== m
          ? ((p = (0, i.jsx)("span", {
              ...s,
              className: u,
              "data-slot": "thread-summary-panel-item-meta",
              children: m,
            })),
            (f[18] = s),
            (f[19] = u),
            (f[20] = m),
            (f[21] = p))
          : (p = f[21]),
        p
      )
    }
    function _(e) {
      let t,
        a,
        l,
        o,
        d,
        u,
        m,
        p,
        f,
        h,
        y,
        v,
        b = (0, n.c)(24)
      b[0] !== e
        ? (({
            children: t,
            className: a,
            color: m,
            disableTooltip: l,
            label: o,
            shortcut: u,
            tooltipContent: p,
            ...d
          } = e),
          (b[0] = e),
          (b[1] = t),
          (b[2] = a),
          (b[3] = l),
          (b[4] = o),
          (b[5] = d),
          (b[6] = u),
          (b[7] = m),
          (b[8] = p))
        : ((t = b[1]), (a = b[2]), (l = b[3]), (o = b[4]), (d = b[5]), (u = b[6]), (m = b[7]), (p = b[8]))
      let j = void 0 === m ? "ghost" : m,
        w = void 0 === p ? o : p
      return (
        b[9] !== a ? ((f = (0, r.A)("size-6", g, a)), (b[9] = a), (b[10] = f)) : (f = b[10]),
        b[11] !== t ? ((h = (0, i.jsx)("span", { className: x, children: t })), (b[11] = t), (b[12] = h)) : (h = b[12]),
        b[13] !== j || b[14] !== o || b[15] !== d || b[16] !== f || b[17] !== h
          ? ((y = (0, i.jsx)(c.$, {
              ...d,
              "aria-label": o,
              className: f,
              color: j,
              "data-slot": "thread-summary-panel-icon-button",
              focusRing: "inset",
              size: "icon",
              uniform: !0,
              children: h,
            })),
            (b[13] = j),
            (b[14] = o),
            (b[15] = d),
            (b[16] = f),
            (b[17] = h),
            (b[18] = y))
          : (y = b[18]),
        b[19] !== l || b[20] !== u || b[21] !== y || b[22] !== w
          ? ((v = (0, i.jsx)(s.m, { disabled: l, content: w, shortcut: u, openDelay: 250, children: y })),
            (b[19] = l),
            (b[20] = u),
            (b[21] = y),
            (b[22] = w),
            (b[23] = v))
          : (v = b[23]),
        v
      )
    }
    a.d(
      t,
      {},
      {
        Ck: function (e) {
          let t,
            a,
            s,
            c,
            d,
            m,
            p,
            h,
            x,
            b,
            j,
            w,
            N,
            k,
            _,
            A,
            M = (0, n.c)(36)
          M[0] !== e
            ? (({
                children: t,
                className: a,
                disabled: d,
                interaction: m,
                multiline: p,
                ref: c,
                showChevron: h,
                tone: x,
                type: b,
                unread: j,
                ...s
              } = e),
              (M[0] = e),
              (M[1] = t),
              (M[2] = a),
              (M[3] = s),
              (M[4] = c),
              (M[5] = d),
              (M[6] = m),
              (M[7] = p),
              (M[8] = h),
              (M[9] = x),
              (M[10] = b),
              (M[11] = j))
            : ((t = M[1]),
              (a = M[2]),
              (s = M[3]),
              (c = M[4]),
              (d = M[5]),
              (m = M[6]),
              (p = M[7]),
              (h = M[8]),
              (x = M[9]),
              (b = M[10]),
              (j = M[11]))
          let S = void 0 !== d && d,
            C = void 0 === m ? "background" : m,
            z = void 0 !== p && p,
            I = void 0 === h || h,
            L = void 0 === x ? "default" : x,
            T = void 0 === b ? "button" : b,
            P = void 0 !== j && j,
            R = (0, l.useId)()
          M[12] !== s || M[13] !== P || M[14] !== R
            ? ((w = P ? [s["aria-describedby"], R].filter(Boolean).join(" ") : s["aria-describedby"]),
              (M[12] = s),
              (M[13] = P),
              (M[14] = R),
              (M[15] = w))
            : (w = M[15])
          let E = w,
            F = !S && y[C],
            B = v[L]
          M[16] !== a || M[17] !== B || M[18] !== F
            ? ((N = (0, r.A)(f, F, g, "disabled:cursor-not-allowed disabled:not-aria-busy:text-tertiary", B, a)),
              (M[16] = a),
              (M[17] = B),
              (M[18] = F),
              (M[19] = N))
            : (N = M[19])
          let H = z || void 0
          return (
            M[20] !== P || M[21] !== R
              ? ((k = P
                  ? (0, i.jsxs)(i.Fragment, {
                      children: [
                        (0, i.jsx)("span", {
                          "aria-hidden": !0,
                          className: "h-1.5 w-1.5 shrink-0 rounded-full bg-accent",
                        }),
                        (0, i.jsx)("span", {
                          id: R,
                          className: "sr-only",
                          children: (0, i.jsx)(o.A, { id: "sidebar.navItem.unread", defaultMessage: "Unread updates" }),
                        }),
                      ],
                    })
                  : null),
                (M[20] = P),
                (M[21] = R),
                (M[22] = k))
              : (k = M[22]),
            M[23] !== I
              ? ((_ =
                  I &&
                  (0, i.jsx)(u.uM3, {
                    className: "hidden text-tertiary group-data-[variant=card]/summary-card:block",
                  })),
                (M[23] = I),
                (M[24] = _))
              : (_ = M[24]),
            M[25] !== t ||
            M[26] !== E ||
            M[27] !== S ||
            M[28] !== s ||
            M[29] !== c ||
            M[30] !== N ||
            M[31] !== H ||
            M[32] !== k ||
            M[33] !== _ ||
            M[34] !== T
              ? ((A = (0, i.jsxs)("button", {
                  ...s,
                  "aria-describedby": E,
                  className: N,
                  "data-slot": "thread-summary-panel-item-button",
                  "data-multiline": H,
                  disabled: S,
                  ref: c,
                  type: T,
                  children: [t, k, _],
                })),
                (M[25] = t),
                (M[26] = E),
                (M[27] = S),
                (M[28] = s),
                (M[29] = c),
                (M[30] = N),
                (M[31] = H),
                (M[32] = k),
                (M[33] = _),
                (M[34] = T),
                (M[35] = A))
              : (A = M[35]),
            A
          )
        },
        DZ: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c = (0, n.c)(10)
          return (
            c[0] !== e
              ? (({ children: t, className: a, ...s } = e), (c[0] = e), (c[1] = t), (c[2] = a), (c[3] = s))
              : ((t = c[1]), (a = c[2]), (s = c[3])),
            c[4] !== a ? ((l = (0, r.A)("ms-auto flex items-center gap-0.5", a)), (c[4] = a), (c[5] = l)) : (l = c[5]),
            c[6] !== t || c[7] !== s || c[8] !== l
              ? ((o = (0, i.jsx)("span", {
                  ...s,
                  className: l,
                  "data-slot": "thread-summary-panel-section-actions",
                  children: t,
                })),
                (c[6] = t),
                (c[7] = s),
                (c[8] = l),
                (c[9] = o))
              : (o = c[9]),
            o
          )
        },
        I: function (e) {
          let t,
            a,
            l,
            o,
            c,
            d,
            u,
            m,
            p = (0, n.c)(17)
          return (
            p[0] !== e
              ? (({ children: t, className: a, label: l, ...o } = e),
                (p[0] = e),
                (p[1] = t),
                (p[2] = a),
                (p[3] = l),
                (p[4] = o))
              : ((t = p[1]), (a = p[2]), (l = p[3]), (o = p[4])),
            p[5] !== a
              ? ((c = (0, r.A)(
                  "-me-2 size-token-button-composer flex cursor-interaction items-center justify-center rounded-sm text-tertiary hover:text-default",
                  g,
                  a,
                )),
                (p[5] = a),
                (p[6] = c))
              : (c = p[6]),
            p[7] !== t ? ((d = (0, i.jsx)("span", { className: x, children: t })), (p[7] = t), (p[8] = d)) : (d = p[8]),
            p[9] !== l || p[10] !== o || p[11] !== c || p[12] !== d
              ? ((u = (0, i.jsx)("a", {
                  ...o,
                  "aria-label": l,
                  className: c,
                  "data-slot": "thread-summary-panel-item-action-link",
                  children: d,
                })),
                (p[9] = l),
                (p[10] = o),
                (p[11] = c),
                (p[12] = d),
                (p[13] = u))
              : (u = p[13]),
            p[14] !== l || p[15] !== u
              ? ((m = (0, i.jsx)(s.m, { content: l, openDelay: 250, children: u })),
                (p[14] = l),
                (p[15] = u),
                (p[16] = m))
              : (m = p[16]),
            m
          )
        },
        Je: k,
        MW: _,
        Qw: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c,
            d,
            u,
            f,
            h,
            y,
            g = (0, n.c)(22)
          g[0] !== e
            ? (({ children: t, className: a, description: s, expanded: l, truncate: c, ...o } = e),
              (g[0] = e),
              (g[1] = t),
              (g[2] = a),
              (g[3] = s),
              (g[4] = l),
              (g[5] = o),
              (g[6] = c))
            : ((t = g[1]), (a = g[2]), (s = g[3]), (l = g[4]), (o = g[5]), (c = g[6]))
          let x = void 0 === c || c
          ;(g[7] !== a
            ? ((d = (0, r.A)(
                "min-w-0 flex-1 text-sm group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
                a,
              )),
              (g[7] = a),
              (g[8] = d))
            : (d = g[8]),
            g[9] !== t || g[10] !== x
              ? ((u = x ? (0, i.jsx)(m.E, { animateOnGroupHover: !0, children: t }) : t),
                (g[9] = t),
                (g[10] = x),
                (g[11] = u))
              : (u = g[11]),
            g[12] !== o || g[13] !== d || g[14] !== u
              ? ((f = (0, i.jsx)("span", {
                  ...o,
                  className: d,
                  "data-slot": "thread-summary-panel-item-label",
                  children: u,
                })),
                (g[12] = o),
                (g[13] = d),
                (g[14] = u),
                (g[15] = f))
              : (f = g[15]))
          let v = f
          g[16] !== l || g[17] !== v
            ? ((h =
                null == l
                  ? v
                  : (0, i.jsxs)("span", {
                      className: "flex min-w-0 items-center gap-1",
                      children: [v, (0, i.jsx)(p.d, { expanded: l })],
                    })),
              (g[16] = l),
              (g[17] = v),
              (g[18] = h))
            : (h = g[18])
          let b = h
          return (
            g[19] !== s || g[20] !== b
              ? ((y =
                  null == s
                    ? b
                    : (0, i.jsxs)("span", {
                        className:
                          "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:gap-0",
                        children: [
                          b,
                          (0, i.jsx)(k, {
                            children: (0, i.jsx)("span", { className: "text-fade-truncate", children: s }),
                          }),
                        ],
                      })),
                (g[19] = s),
                (g[20] = b),
                (g[21] = y))
              : (y = g[21]),
            y
          )
        },
        T5: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c,
            d = (0, n.c)(12)
          d[0] !== e
            ? (({ children: t, className: a, type: l, ...s } = e),
              (d[0] = e),
              (d[1] = t),
              (d[2] = a),
              (d[3] = s),
              (d[4] = l))
            : ((t = d[1]), (a = d[2]), (s = d[3]), (l = d[4]))
          let u = void 0 === l ? "button" : l
          return (
            d[5] !== a
              ? ((o = (0, r.A)(
                  "flex size-4 cursor-interaction items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring [&>img]:size-4 [&>svg]:size-4",
                  a,
                )),
                (d[5] = a),
                (d[6] = o))
              : (o = d[6]),
            d[7] !== t || d[8] !== s || d[9] !== o || d[10] !== u
              ? ((c = (0, i.jsx)("button", {
                  ...s,
                  className: o,
                  "data-slot": "thread-summary-panel-item-avatar-button",
                  type: u,
                  children: t,
                })),
                (d[7] = t),
                (d[8] = s),
                (d[9] = o),
                (d[10] = u),
                (d[11] = c))
              : (c = d[11]),
            c
          )
        },
        X6: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c,
            d = (0, n.c)(12)
          return (
            d[0] !== e
              ? (({ children: t, className: a, density: s, ...l } = e),
                (d[0] = e),
                (d[1] = t),
                (d[2] = a),
                (d[3] = s),
                (d[4] = l))
              : ((t = d[1]), (a = d[2]), (s = d[3]), (l = d[4])),
            d[5] !== a
              ? ((o = (0, r.A)(
                  "relative z-10 flex min-w-0 flex-col gap-0.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:gap-0 group-data-[variant=card]/summary-card:mx-0 group-data-[variant=card]/summary-card:gap-0 group-data-[variant=card]/summary-card:px-0",
                  "group/summary-row-density",
                  a,
                )),
                (d[5] = a),
                (d[6] = o))
              : (o = d[6]),
            d[7] !== t || d[8] !== s || d[9] !== l || d[10] !== o
              ? ((c = (0, i.jsx)("div", {
                  ...l,
                  className: o,
                  "data-slot": "thread-summary-panel-item-group",
                  "data-summary-row-density": s,
                  children: t,
                })),
                (d[7] = t),
                (d[8] = s),
                (d[9] = l),
                (d[10] = o),
                (d[11] = c))
              : (c = d[11]),
            c
          )
        },
        _W: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c = (0, n.c)(10)
          return (
            c[0] !== e
              ? (({ children: t, className: a, ...s } = e), (c[0] = e), (c[1] = t), (c[2] = a), (c[3] = s))
              : ((t = c[1]), (a = c[2]), (s = c[3])),
            c[4] !== a
              ? ((l = (0, r.A)(
                  "flex shrink-0 items-center gap-token-button-composer-gap [&_img]:size-4 [&_svg]:size-4",
                  a,
                )),
                (c[4] = a),
                (c[5] = l))
              : (l = c[5]),
            c[6] !== t || c[7] !== s || c[8] !== l
              ? ((o = (0, i.jsx)("span", {
                  ...s,
                  className: l,
                  "data-slot": "thread-summary-panel-item-avatar-group",
                  children: t,
                })),
                (c[6] = t),
                (c[7] = s),
                (c[8] = l),
                (c[9] = o))
              : (o = c[9]),
            o
          )
        },
        s7: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c,
            d,
            m,
            p,
            y,
            g,
            x,
            b = (0, n.c)(26)
          b[0] !== e
            ? (({
                children: t,
                className: a,
                disabled: o,
                interactive: c,
                multiline: d,
                ref: l,
                showChevron: m,
                tone: p,
                ...s
              } = e),
              (b[0] = e),
              (b[1] = t),
              (b[2] = a),
              (b[3] = s),
              (b[4] = l),
              (b[5] = o),
              (b[6] = c),
              (b[7] = d),
              (b[8] = m),
              (b[9] = p))
            : ((t = b[1]),
              (a = b[2]),
              (s = b[3]),
              (l = b[4]),
              (o = b[5]),
              (c = b[6]),
              (d = b[7]),
              (m = b[8]),
              (p = b[9]))
          let j = void 0 !== o && o,
            w = void 0 !== c && c,
            N = void 0 !== d && d,
            k = void 0 === m || m,
            _ = j || void 0,
            A = v[void 0 === p ? "default" : p],
            M = !j && w && h,
            S = j && "cursor-not-allowed text-tertiary"
          b[10] !== a || b[11] !== A || b[12] !== M || b[13] !== S
            ? ((y = (0, r.A)(f, A, M, S, a)), (b[10] = a), (b[11] = A), (b[12] = M), (b[13] = S), (b[14] = y))
            : (y = b[14])
          let C = N || void 0
          return (
            b[15] !== w || b[16] !== k
              ? ((g =
                  w &&
                  k &&
                  (0, i.jsx)(u.uM3, {
                    className: "hidden text-tertiary group-data-[variant=card]/summary-card:block",
                  })),
                (b[15] = w),
                (b[16] = k),
                (b[17] = g))
              : (g = b[17]),
            b[18] !== t || b[19] !== s || b[20] !== l || b[21] !== y || b[22] !== C || b[23] !== g || b[24] !== _
              ? ((x = (0, i.jsxs)("div", {
                  ...s,
                  "aria-disabled": _,
                  className: y,
                  "data-slot": "thread-summary-panel-item",
                  "data-multiline": C,
                  ref: l,
                  children: [t, g],
                })),
                (b[18] = t),
                (b[19] = s),
                (b[20] = l),
                (b[21] = y),
                (b[22] = C),
                (b[23] = g),
                (b[24] = _),
                (b[25] = x))
              : (x = b[25]),
            x
          )
        },
        sW: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c,
            d,
            u = (0, n.c)(15)
          u[0] !== e
            ? (({ children: t, className: a, variant: l, ...s } = e),
              (u[0] = e),
              (u[1] = t),
              (u[2] = a),
              (u[3] = s),
              (u[4] = l))
            : ((t = u[1]), (a = u[2]), (s = u[3]), (l = u[4]))
          let m = void 0 === l ? "glyph" : l,
            p = j[m],
            f = b[m]
          return (
            u[5] !== a || u[6] !== f
              ? ((o = (0, r.A)(
                  "me-2 flex shrink-0 items-center justify-center group-data-[multiline=true]/summary-panel-item:h-lh group-data-[summary-row-density=comfortable]/summary-row-density:me-0 group-data-[variant=card]/summary-card:me-0 group-data-[variant=card]/summary-card:w-4",
                  "in-data-[nested-summary-items]:ms-6",
                  f,
                  a,
                )),
                (u[5] = a),
                (u[6] = f),
                (u[7] = o))
              : (o = u[7]),
            u[8] !== t || u[9] !== p
              ? ((c =
                  null == p
                    ? t
                    : (0, i.jsx)("span", {
                        className: (0, r.A)("flex shrink-0 items-center justify-center", p),
                        children: t,
                      })),
                (u[8] = t),
                (u[9] = p),
                (u[10] = c))
              : (c = u[10]),
            u[11] !== s || u[12] !== o || u[13] !== c
              ? ((d = (0, i.jsx)("span", {
                  ...s,
                  className: o,
                  "data-slot": "thread-summary-panel-item-leading",
                  children: c,
                })),
                (u[11] = s),
                (u[12] = o),
                (u[13] = c),
                (u[14] = d))
              : (d = u[14]),
            d
          )
        },
        uj: function (e) {
          let t,
            a = (0, n.c)(2)
          return (
            a[0] !== e ? ((t = (0, i.jsx)(_, { className: "-me-1.5", ...e })), (a[0] = e), (a[1] = t)) : (t = a[1]),
            t
          )
        },
        uq: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c = (0, n.c)(10)
          c[0] !== e
            ? (({ className: t, tone: s, ...a } = e), (c[0] = e), (c[1] = t), (c[2] = a), (c[3] = s))
            : ((t = c[1]), (a = c[2]), (s = c[3]))
          let u = v[void 0 === s ? "default" : s]
          return (
            c[4] !== t || c[5] !== u
              ? ((l = (0, r.A)(f, h, g, u, "no-underline", t)), (c[4] = t), (c[5] = u), (c[6] = l))
              : (l = c[6]),
            c[7] !== a || c[8] !== l
              ? ((o = (0, i.jsx)(d.G, { ...a, className: l, "data-slot": "thread-summary-panel-item-link" })),
                (c[7] = a),
                (c[8] = l),
                (c[9] = o))
              : (o = c[9]),
            o
          )
        },
        ye: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c,
            d = (0, n.c)(12)
          d[0] !== e
            ? (({ children: t, className: a, type: l, ...s } = e),
              (d[0] = e),
              (d[1] = t),
              (d[2] = a),
              (d[3] = s),
              (d[4] = l))
            : ((t = d[1]), (a = d[2]), (s = d[3]), (l = d[4]))
          let u = void 0 === l ? "button" : l
          return (
            d[5] !== a
              ? ((o = (0, r.A)(
                  "flex min-w-0 flex-1 self-stretch cursor-interaction items-center gap-token-button-composer-gap group-data-[summary-row-density=comfortable]/summary-row-density:gap-2 group-data-[variant=card]/summary-card:gap-3 border-0 bg-transparent p-0 text-start text-inherit disabled:cursor-not-allowed after:absolute after:inset-y-0 after:-inset-x-2 after:-z-10 after:content-[''] group-data-[variant=card]/summary-card:after:inset-x-0",
                  g,
                  a,
                )),
                (d[5] = a),
                (d[6] = o))
              : (o = d[6]),
            d[7] !== t || d[8] !== s || d[9] !== o || d[10] !== u
              ? ((c = (0, i.jsx)("button", {
                  ...s,
                  className: o,
                  "data-slot": "thread-summary-panel-item-trigger",
                  type: u,
                  children: t,
                })),
                (d[7] = t),
                (d[8] = s),
                (d[9] = o),
                (d[10] = u),
                (d[11] = c))
              : (c = d[11]),
            c
          )
        },
        zQ: function (e) {
          let t,
            a,
            s,
            l,
            o,
            c,
            d,
            u,
            m,
            p,
            f,
            h,
            y,
            g,
            x = (0, n.c)(28)
          x[0] !== e
            ? (({
                align: d,
                placement: u,
                children: t,
                className: a,
                visibility: m,
                onClick: s,
                onKeyDown: l,
                onPointerDown: o,
                ...c
              } = e),
              (x[0] = e),
              (x[1] = t),
              (x[2] = a),
              (x[3] = s),
              (x[4] = l),
              (x[5] = o),
              (x[6] = c),
              (x[7] = d),
              (x[8] = u),
              (x[9] = m))
            : ((t = x[1]),
              (a = x[2]),
              (s = x[3]),
              (l = x[4]),
              (o = x[5]),
              (c = x[6]),
              (d = x[7]),
              (u = x[8]),
              (m = x[9]))
          let v = void 0 === d ? "content" : d,
            b = void 0 === u ? "inline" : u,
            j = void 0 === m ? "always" : m
          return (
            x[10] !== v || x[11] !== a || x[12] !== b || x[13] !== j
              ? ((p = (0, r.A)(
                  "flex h-5 shrink-0 items-center",
                  {
                    "-me-1.5": "section-actions" === v,
                    "me-2 w-15 justify-center": "preview" === v,
                    "absolute inset-y-0 end-0 my-auto": "overlay" === b,
                  },
                  "interaction" === j && [
                    "pointer-events-none opacity-0 group-focus-within/summary-panel-item:pointer-events-auto group-focus-within/summary-panel-item:opacity-100 group-hover/summary-panel-item:pointer-events-auto group-hover/summary-panel-item:opacity-100 has-[[aria-expanded=true]]:pointer-events-auto has-[[aria-expanded=true]]:opacity-100",
                    "inline" === b && "pointer-coarse:pointer-events-auto pointer-coarse:opacity-100",
                  ],
                  a,
                )),
                (x[10] = v),
                (x[11] = a),
                (x[12] = b),
                (x[13] = j),
                (x[14] = p))
              : (p = x[14]),
            x[15] !== s
              ? ((f = (e) => {
                  ;(e.stopPropagation(), s?.(e))
                }),
                (x[15] = s),
                (x[16] = f))
              : (f = x[16]),
            x[17] !== l
              ? ((h = (e) => {
                  ;(e.stopPropagation(), l?.(e))
                }),
                (x[17] = l),
                (x[18] = h))
              : (h = x[18]),
            x[19] !== o
              ? ((y = (e) => {
                  ;(e.stopPropagation(), o?.(e))
                }),
                (x[19] = o),
                (x[20] = y))
              : (y = x[20]),
            x[21] !== t || x[22] !== c || x[23] !== p || x[24] !== f || x[25] !== h || x[26] !== y
              ? ((g = (0, i.jsx)("span", {
                  ...c,
                  className: p,
                  "data-slot": "thread-summary-panel-item-actions",
                  role: "presentation",
                  onClick: f,
                  onKeyDown: h,
                  onPointerDown: y,
                  children: t,
                })),
                (x[21] = t),
                (x[22] = c),
                (x[23] = p),
                (x[24] = f),
                (x[25] = h),
                (x[26] = y),
                (x[27] = g))
              : (g = x[27]),
            g
          )
        },
      },
    )
  },
  Nwje(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      s = a("on57"),
      r = a("gLTP"),
      l = a("RmvK"),
      o = a("nucZ"),
      c = a("V9Lw"),
      d = a.n(c),
      u = a("fo2r"),
      m = a("AApV"),
      p = a("tSEg"),
      f = a("eGPX"),
      h = a("V8uZ"),
      y = a("m5G2"),
      g = a("Nwp9"),
      x = a("hrBt"),
      v = a("ZAU2")
    let b = { height: 0, opacity: 0, marginTop: 0 },
      j = { height: "auto", opacity: 1, marginTop: 2 },
      w = (0, g.Kn)((e) => `thread-summary-panel-section-expanded-${e}`, null),
      N = (0, u.bD)(p.GD, (e) => "pending")
    function k(e) {
      let t,
        a,
        s,
        r,
        c,
        d = (0, n.c)(19),
        { className: u, animateContentResize: p, children: f, collapsible: g, sectionContentClassName: x } = e,
        v = void 0 === g || g,
        w = (0, l.tF)(),
        [N, k] = (0, m.useState)(null),
        _ = !w,
        A = !w,
        M = !!v && b
      d[0] !== v ? ((t = v ? j : {}), (d[0] = v), (d[1] = t)) : (t = d[1])
      let S = p ? (N ?? "auto") : "auto"
      d[2] !== t || d[3] !== S ? ((a = { ...t, height: S }), (d[2] = t), (d[3] = S), (d[4] = a)) : (a = d[4])
      let C = v ? b : void 0
      return (
        d[5] !== p
          ? ((s = p
              ? (e) =>
                  (0, y.J)({
                    axis: "height",
                    target: e,
                    onChange: (e) => {
                      let { height: t } = e
                      return k(t)
                    },
                  })
              : void 0),
            (d[5] = p),
            (d[6] = s))
          : (s = d[6]),
        d[7] !== f || d[8] !== x || d[9] !== s
          ? ((r = (0, i.jsx)("div", { ref: s, className: x, children: f })),
            (d[7] = f),
            (d[8] = x),
            (d[9] = s),
            (d[10] = r))
          : (r = d[10]),
        d[11] !== u || d[12] !== r || d[13] !== _ || d[14] !== A || d[15] !== M || d[16] !== a || d[17] !== C
          ? ((c = (0, i.jsx)(o.P.div, {
              className: u,
              "aria-hidden": _,
              inert: A,
              initial: M,
              animate: a,
              exit: C,
              transition: h.X7,
              children: r,
            })),
            (d[11] = u),
            (d[12] = r),
            (d[13] = _),
            (d[14] = A),
            (d[15] = M),
            (d[16] = a),
            (d[17] = C),
            (d[18] = c))
          : (c = d[18]),
        c
      )
    }
    function _(e) {
      let t,
        a,
        r,
        l,
        o,
        c,
        d,
        u = (0, n.c)(31),
        {
          inset: m,
          surface: p,
          mode: f,
          headingLevel: h,
          headingId: y,
          after: g,
          children: v,
          isExpanded: b,
          onToggle: j,
          titleSuffix: w,
          collapsedSummary: N,
        } = e
      u[0] !== v
        ? ((t = (0, i.jsx)("span", { className: "truncate", children: v })), (u[0] = v), (u[1] = t))
        : (t = u[1])
      let k = b ? null : w
      ;(u[2] !== b ? ((a = (0, i.jsx)(x.d, { expanded: b })), (u[2] = b), (u[3] = a)) : (a = u[3]),
        u[4] !== N || u[5] !== b
          ? ((r =
              b || null == N
                ? null
                : (0, i.jsx)("span", { className: "ms-auto flex min-w-0 items-center", children: N })),
            (u[4] = N),
            (u[5] = b),
            (u[6] = r))
          : (r = u[6]),
        u[7] !== b || u[8] !== j || u[9] !== t || u[10] !== k || u[11] !== a || u[12] !== r
          ? ((l = (0, i.jsxs)("button", {
              "aria-expanded": b,
              className:
                "group/summary-panel-item -ms-[3.5px] inline-flex min-w-0 flex-1 cursor-interaction items-center gap-1 rounded-xl py-0.5 ps-[3.5px] pe-1 text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
              onClick: j,
              type: "button",
              children: [t, k, a, r],
            })),
            (u[7] = b),
            (u[8] = j),
            (u[9] = t),
            (u[10] = k),
            (u[11] = a),
            (u[12] = r),
            (u[13] = l))
          : (l = u[13]))
      let _ = l,
        A = 2 === h ? "h2" : "h3",
        M = _
      if ("heading" === f) {
        let e
        ;(u[14] !== A || u[15] !== v
          ? ((e = (0, i.jsx)(A, { className: "min-w-0 truncate select-none", children: v })),
            (u[14] = A),
            (u[15] = v),
            (u[16] = e))
          : (e = u[16]),
          (M = e))
      } else if (y) {
        let e
        ;(u[17] !== A || u[18] !== y || u[19] !== _
          ? ((e = (0, i.jsx)(A, { id: y, className: "flex min-w-0 flex-1", children: _ })),
            (u[17] = A),
            (u[18] = y),
            (u[19] = _),
            (u[20] = e))
          : (e = u[20]),
          (M = e))
      }
      let S =
          "panel" === p
            ? "bg-[var(--app-shell-panel-background,var(--color-surface))] before:bg-[var(--app-shell-panel-background,var(--color-surface))]"
            : "bg-surface-elevated-secondary before:bg-surface-elevated-secondary",
        C =
          m &&
          "ps-5 pe-3.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:ps-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:ps-5"
      return (
        u[21] !== S || u[22] !== C
          ? ((o = (0, s.$)(
              "sticky top-2 z-10 flex h-7 w-full min-w-0 items-center justify-start gap-2 pb-0.5 text-sm font-normal text-secondary before:pointer-events-none before:absolute before:inset-x-0 before:-top-2 before:h-2 before:content-[''] group-data-[summary-panel-variant=dynamic-isle]/summary-panel:h-6 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:h-7 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:pb-0 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
              S,
              C,
            )),
            (u[21] = S),
            (u[22] = C),
            (u[23] = o))
          : (o = u[23]),
        u[24] !== g || u[25] !== f
          ? ((c =
              null != g
                ? (0, i.jsx)("div", {
                    className: (0, s.$)("relative flex", "heading" === f ? "min-w-0 flex-1" : "shrink-0"),
                    children: g,
                  })
                : null),
            (u[24] = g),
            (u[25] = f),
            (u[26] = c))
          : (c = u[26]),
        u[27] !== M || u[28] !== o || u[29] !== c
          ? ((d = (0, i.jsxs)("header", { className: o, children: [M, c] })),
            (u[27] = M),
            (u[28] = o),
            (u[29] = c),
            (u[30] = d))
          : (d = u[30]),
        d
      )
    }
    a.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            a,
            l,
            o,
            c,
            h,
            y,
            g,
            x,
            b,
            j,
            A,
            M,
            S,
            C,
            z,
            I,
            L = (0, n.c)(93),
            {
              autoCollapse: T,
              animateContentResize: P,
              sectionKey: R,
              analyticsControl: E,
              after: F,
              children: B,
              mode: H,
              headingLevel: G,
              landmark: D,
              ref: O,
              defaultCollapsed: q,
              inset: U,
              divider: $,
              surface: K,
              spacing: Q,
              persistExpansion: X,
              title: W,
              titleSuffix: V,
              collapsedSummary: Z,
            } = e,
            J = void 0 !== P && P,
            Y = void 0 === H ? "accordion" : H,
            ee = void 0 === D || D,
            et = void 0 !== q && q,
            ea = void 0 === U || U,
            ei = void 0 === K ? "elevated" : K,
            en = void 0 === Q ? "section" : Q,
            es = void 0 === X || X,
            er = (0, u.gh)(p.GD),
            el = (0, m.useId)(),
            eo = "accordion" === Y && null != G ? el : void 0,
            { analytics: ec } = (0, m.useContext)(v.G),
            ed = (0, u._U)(N, R),
            eu = (0, u._U)(w, R),
            [em, ep] = (0, m.useState)(!et),
            ef = null != T && "canceled" !== ed,
            eh = (!0 !== T || "collapsed" !== ed) && (es ? (eu ?? !et) : em),
            ey = (0, u.Ul)(f.x),
            eg = ea
              ? "px-5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:px-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:px-5"
              : "px-2"
          L[0] !== eg
            ? ((t = (0, s.$)(
                "flex flex-col gap-0.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:gap-0",
                eg,
              )),
              (L[0] = eg),
              (L[1] = t))
            : (t = L[1])
          let ex = t
          if (
            L[2] !== J ||
            L[3] !== ea ||
            L[4] !== eh ||
            L[5] !== Y ||
            L[6] !== es ||
            L[7] !== er ||
            L[8] !== R ||
            L[9] !== en
          ) {
            let e
            ;((a = (0, s.$)(
              "relative z-0",
              ("headerless" !== Y || J) && ("standalone" === en ? "overflow-clip" : "overflow-hidden"),
              !ea && "-mx-2",
            )),
              L[14] !== es || L[15] !== er || L[16] !== R
                ? ((e = (e) => {
                    es ? er.set(w, R, e) : ep(e)
                  }),
                  (L[14] = es),
                  (L[15] = er),
                  (L[16] = R),
                  (L[17] = e))
                : (e = L[17]),
              (l = e),
              (o = "headerless" === Y || "heading" === Y || eh),
              (c = (0, s.$)(a, "mt-0.5")),
              (L[2] = J),
              (L[3] = ea),
              (L[4] = eh),
              (L[5] = Y),
              (L[6] = es),
              (L[7] = er),
              (L[8] = R),
              (L[9] = en),
              (L[10] = a),
              (L[11] = l),
              (L[12] = o),
              (L[13] = c))
          } else ((a = L[10]), (l = L[11]), (o = L[12]), (c = L[13]))
          ;(L[18] !== B || L[19] !== ex
            ? ((h = (0, i.jsx)("div", { className: ex, children: B })), (L[18] = B), (L[19] = ex), (L[20] = h))
            : (h = L[20]),
            L[21] !== c || L[22] !== h
              ? ((y = (0, i.jsx)("div", { className: c, children: h })), (L[21] = c), (L[22] = h), (L[23] = y))
              : (y = L[23]))
          let ev = y
          ;(L[24] !== l
            ? ((g = () => ({ collapse: () => l(!1), expand: () => l(!0) })), (L[24] = l), (L[25] = g))
            : (g = L[25]),
            (0, m.useImperativeHandle)(O, g),
            L[26] !== T || L[27] !== ed || L[28] !== ef || L[29] !== er || L[30] !== R
              ? ((x = () => {
                  if (!ef) return
                  if (!T) {
                    "collapsed" === ed && er.set(N, R, "pending")
                    return
                  }
                  if ("pending" !== ed) return
                  let e = window.setTimeout(() => {
                    er.set(N, R, "collapsed")
                  }, 3e4)
                  return () => window.clearTimeout(e)
                }),
                (b = [T, ed, ef, er, R]),
                (L[26] = T),
                (L[27] = ed),
                (L[28] = ef),
                (L[29] = er),
                (L[30] = R),
                (L[31] = x),
                (L[32] = b))
              : ((x = L[31]), (b = L[32])),
            (0, m.useEffect)(x, b),
            L[33] !== J || L[34] !== B || L[35] !== ev || L[36] !== a || L[37] !== ex || L[38] !== o || L[39] !== ey
              ? ((j = ey
                  ? o && ev
                  : (0, i.jsx)(r.N, {
                      initial: !1,
                      children:
                        o &&
                        (0, i.jsx)(
                          k,
                          { className: a, animateContentResize: J, sectionContentClassName: ex, children: B },
                          "content",
                        ),
                    })),
                (L[33] = J),
                (L[34] = B),
                (L[35] = ev),
                (L[36] = a),
                (L[37] = ex),
                (L[38] = o),
                (L[39] = ey),
                (L[40] = j))
              : (j = L[40]))
          let eb = j
          if ("card" === Y || "plain" === Y) {
            let e,
              t,
              a,
              n,
              r,
              l = "card" === Y ? "gap-1" : "gap-2"
            ;(L[41] !== l
              ? ((e = (0, s.$)(
                  "flex min-w-0 flex-col group-data-[summary-panel-variant=dynamic-isle]/summary-panel:py-4",
                  l,
                )),
                (L[41] = l),
                (L[42] = e))
              : (e = L[42]),
              L[43] !== F || L[44] !== Y || L[45] !== W
                ? ((t =
                    null != W || null != F
                      ? (0, i.jsxs)("header", {
                          className: (0, s.$)(
                            "flex min-w-0 items-center justify-between gap-2 text-sm text-secondary select-none group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
                            "card" === Y && "px-1",
                          ),
                          children: [
                            null != W ? (0, i.jsx)("h3", { className: "truncate", children: W }) : null,
                            d()(F) ? F({ isExpanded: !0 }) : F,
                          ],
                        })
                      : null),
                  (L[43] = F),
                  (L[44] = Y),
                  (L[45] = W),
                  (L[46] = t))
                : (t = L[46]))
            let o =
                "card" === Y
                  ? "group/summary-card overflow-hidden rounded-2xl border border-default"
                  : "flex min-w-0 flex-col",
              c = "card" === Y ? "card" : void 0
            return (
              L[47] !== J || L[48] !== B || L[49] !== ey
                ? ((a =
                    J && !ey
                      ? (0, i.jsx)(k, {
                          className: "overflow-hidden",
                          animateContentResize: !0,
                          collapsible: !1,
                          sectionContentClassName: "",
                          children: B,
                        })
                      : B),
                  (L[47] = J),
                  (L[48] = B),
                  (L[49] = ey),
                  (L[50] = a))
                : (a = L[50]),
              L[51] !== o || L[52] !== c || L[53] !== a
                ? ((n = (0, i.jsx)("div", { className: o, "data-variant": c, children: a })),
                  (L[51] = o),
                  (L[52] = c),
                  (L[53] = a),
                  (L[54] = n))
                : (n = L[54]),
              L[55] !== e || L[56] !== t || L[57] !== n
                ? ((r = (0, i.jsxs)("section", { className: e, children: [t, n] })),
                  (L[55] = e),
                  (L[56] = t),
                  (L[57] = n),
                  (L[58] = r))
                : (r = L[58]),
              r
            )
          }
          L[59] !== F ||
          L[60] !== ec ||
          L[61] !== E ||
          L[62] !== Z ||
          L[63] !== eo ||
          L[64] !== G ||
          L[65] !== ea ||
          L[66] !== eh ||
          L[67] !== Y ||
          L[68] !== l ||
          L[69] !== ei ||
          L[70] !== W ||
          L[71] !== V
            ? ((A =
                "headerless" !== Y
                  ? (0, i.jsx)(_, {
                      headingLevel: G,
                      headingId: eo,
                      inset: ea,
                      surface: ei,
                      after: d()(F) ? F({ isExpanded: eh }) : F,
                      mode: Y,
                      isExpanded: eh,
                      onToggle: () => {
                        ;(E && (0, v.X)(ec, E), l(!eh))
                      },
                      titleSuffix: V,
                      collapsedSummary: Z,
                      children: W,
                    })
                  : null),
              (L[59] = F),
              (L[60] = ec),
              (L[61] = E),
              (L[62] = Z),
              (L[63] = eo),
              (L[64] = G),
              (L[65] = ea),
              (L[66] = eh),
              (L[67] = Y),
              (L[68] = l),
              (L[69] = ei),
              (L[70] = W),
              (L[71] = V),
              (L[72] = A))
            : (A = L[72])
          let ej = "heading" === Y && null == B ? null : eb
          L[73] !== A || L[74] !== ej
            ? ((M = (0, i.jsxs)(i.Fragment, { children: [A, ej] })), (L[73] = A), (L[74] = ej), (L[75] = M))
            : (M = L[75])
          let ew = M,
            eN =
              "nested" === en
                ? "pt-3"
                : "pb-2 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:py-2 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:first:pt-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:first:pt-2 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:last:pb-4",
            ek =
              (void 0 === $ || $) &&
              "after:absolute after:bottom-0 after:border-b-hairline after:border-default after:content-[''] last:after:hidden",
            e_ = ea
              ? "after:inset-x-5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:after:inset-x-4"
              : "after:inset-x-0",
            eA = "accordion" !== Y || eh || "standalone" === en ? "last:pb-0" : "last:pb-0.5"
          return (
            L[76] !== eN || L[77] !== ek || L[78] !== e_ || L[79] !== eA
              ? ((S = (0, s.$)("relative z-0 flex flex-col", eN, ek, e_, eA)),
                (L[76] = eN),
                (L[77] = ek),
                (L[78] = e_),
                (L[79] = eA),
                (L[80] = S))
              : (S = L[80]),
            L[81] !== ef || L[82] !== er || L[83] !== R
              ? ((C = ef
                  ? () => {
                      er.set(N, R, "canceled")
                    }
                  : void 0),
                (L[81] = ef),
                (L[82] = er),
                (L[83] = R),
                (L[84] = C))
              : (C = L[84]),
            L[85] !== ew || L[86] !== eo || L[87] !== ee
              ? ((z = eo ? (0, i.jsx)("section", { "aria-labelledby": ee ? eo : void 0, children: ew }) : ew),
                (L[85] = ew),
                (L[86] = eo),
                (L[87] = ee),
                (L[88] = z))
              : (z = L[88]),
            L[89] !== S || L[90] !== C || L[91] !== z
              ? ((I = (0, i.jsx)("section", { role: "presentation", className: S, onClick: C, children: z })),
                (L[89] = S),
                (L[90] = C),
                (L[91] = z),
                (L[92] = I))
              : (I = L[92]),
            I
          )
        },
      },
    )
  },
  ZAU2(e, t, a) {
    var i = a("iRMi"),
      n = a("AApV"),
      s = a("yGJW")
    let r = (0, n.createContext)({ fullWidth: !1, isVisible: !0, isAnimating: !1, placement: "floating" })
    a.d(
      t,
      {},
      {
        G: r,
        X: function (e, t) {
          e &&
            (0, s.yy)(e.scope, i.CodexThreadSummaryPanelInteraction, {
              control: t,
              layout: e.layout,
              routeKind: e.scope.value.routeKind,
            })
        },
      },
    )
  },
  xgEB(e, t, a) {
    let i = (0, a("xvF4").a)({
      name: "circle-checkmark-fill-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        visualBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM10.55 5.6625c-0.2375-0.1625-0.5625-0.1-0.725 0.1375l-2.5125 3.7625-1.1875-1.275c-0.2-0.2125-0.5375-0.225-0.75-0.025-0.2125 0.2-0.225 0.5375-0.025 0.75l1.425 1.5125c0.3375 0.375 0.9375 0.325 1.2125-0.0875l2.7125-4.05c0.1625-0.2375 0.1-0.5625-0.15-0.725z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { U: i })
  },
  KbGk(e, t, a) {
    let i = (0, a("xvF4").a)({
      name: "circle-half-fill-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        visualBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.3125 4.15c1.9875 0.1625 3.55 1.825 3.55 3.85 0 2.0875-1.675 3.8-3.75 3.8625-0.35 0.0125-0.6375-0.2875-0.6375-0.625v-6.475c0-0.3375 0.2875-0.625 0.6375-0.6125l0.2 0z" fill="currentColor"/> <path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM8 2.525c-3.025 0-5.475 2.45-5.475 5.475 0 3.025 2.45 5.475 5.475 5.475 3.025 0 5.475-2.45 5.475-5.475 0-3.025-2.45-5.475-5.475-5.475z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { i: i })
  },
  cmtx(e, t, a) {
    let i = (0, a("xvF4").a)({
      name: "circle-xmark-fill-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        visualBounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM10.375 5.625c-0.2-0.2-0.5375-0.2-0.7375 0l-1.6375 1.625-1.6375-1.625c-0.2-0.2-0.5375-0.2-0.7375 0-0.2 0.2-0.2 0.5375 0 0.7375l1.625 1.6375-1.625 1.6375c-0.2 0.2-0.2 0.5375 0 0.7375 0.2 0.2 0.5375 0.2 0.7375 0l1.6375-1.6375 1.6375 1.6375c0.2 0.2 0.5375 0.2 0.7375 0 0.2-0.2 0.2-0.5375 0-0.7375l-1.6375-1.6375 1.6375-1.6375c0.2-0.2 0.2-0.5375 0-0.7375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { w: i })
  },
  duD4(e, t, a) {
    function i(e, [t, a]) {
      return Math.min(a, Math.max(t, e))
    }
    ;((0, Object.defineProperty)(i, "name", { value: "clamp", configurable: !0 }), a.d(t, {}, { q: i }))
  },
}
//# sourceMappingURL=693120.7d9585f564.js.map
