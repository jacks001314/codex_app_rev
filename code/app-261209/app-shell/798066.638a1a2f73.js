export const __rspack_esm_ids = [798066]
export const __webpack_modules__ = {
  PhRx(e, i) {
    i.A = {
      Material: "Material-oi9n4Q",
      material: "Material-oi9n4Q",
      CompactMaterial: "CompactMaterial-e5RwST",
      compactMaterial: "CompactMaterial-e5RwST",
      ActivityBacking: "ActivityBacking-pBBBtQ",
      activityBacking: "ActivityBacking-pBBBtQ",
      QuickChatMaterial: "QuickChatMaterial-fCbz16",
      quickChatMaterial: "QuickChatMaterial-fCbz16",
      QuickChatAttachmentRow: "QuickChatAttachmentRow-fv2o4U",
      quickChatAttachmentRow: "QuickChatAttachmentRow-fv2o4U",
      Control: "Control-XSnUJw",
      control: "Control-XSnUJw",
      ActivityText: "ActivityText-nxFm_p",
      activityText: "ActivityText-nxFm_p",
      "activity-shimmer": "activity-shimmer-K09nKA",
      activityShimmer: "activity-shimmer-K09nKA",
    }
  },
  sfaI(e, i, a) {
    a.d(i, { z: () => l })
    var t = a("alUj"),
      o = a("on57"),
      s = a("OdeM"),
      r = a("AApV")
    let n = (0, r.createContext)(null),
      l = ({
        onChange: e,
        children: i,
        className: a,
        direction: l = "row",
        variant: c = "default",
        disabled: d = !1,
        __isWidget: u,
        ...p
      }) => {
        let m = (0, r.useMemo)(() => ({ disabled: d, direction: l, variant: c }), [d, l, c])
        return (0, t.jsx)(n, {
          value: m,
          children: (0, t.jsx)(s.Root, {
            className: (0, o.A)("RadioGroup-fkMQdw", a),
            "data-direction": l,
            "data-variant": c,
            orientation: "list" === c ? "vertical" : void 0,
            "data-w-component": u ? "radio-group" : void 0,
            onValueChange: e,
            disabled: d,
            ...p,
            children: i,
          }),
        })
      }
    l.Item = ({ value: e, disabled: i = !1, id: a, required: l, children: c, className: d, block: u = !1, ...p }) => {
      let { disabled: m, variant: h } = (() => {
          let e = (0, r.use)(n)
          if (!e) throw Error("RadioGroup components must be wrapped in <RadioGroup />")
          return e
        })(),
        g = m || i,
        v = (0, r.useId)(),
        y = a ?? `${e}-${v}`
      return (0, t.jsx)("div", {
        className: "RadioOptionWrapper-aW73V1",
        "data-variant": h,
        ...p,
        children: (0, t.jsxs)("label", {
          htmlFor: y,
          className: (0, o.A)("RadioLabel-chizhP", d),
          "data-disabled": g ? "" : void 0,
          "data-block": u ? "" : void 0,
          "data-variant": h,
          onMouseDown: (e) => {
            !e.defaultPrevented && e.detail > 1 && e.preventDefault()
          },
          children: [
            (0, t.jsx)("div", {
              className: "RadioIndicatorWrapper-i_xgPq",
              children: (0, t.jsx)(s.Item, {
                id: y,
                value: e,
                disabled: g,
                required: l,
                className: "RadioItem-rLIJpS",
                children: (0, t.jsx)(s.Indicator, { className: "RadioIndicator-kXNlsn" }),
              }),
            }),
            c,
          ],
        }),
      })
    }
  },
  Fpzh(e, i, a) {
    var t = a("meUz")
    let o = {
      damping: t.IYj.damping,
      mass: t.IYj.mass,
      stiffness: t.IYj.stiffness,
      type: "spring",
      velocity: t.IYj.initialVelocity,
    }
    a.d(i, {}, { K: o })
  },
  hV6B(e, i, a) {
    var t = a("alUj"),
      o = a("niyd"),
      s = a("on57"),
      r = a("nucZ"),
      n = a("meUz"),
      l = a("Pxmh"),
      c = a("ygO2"),
      d = a("ddyq"),
      u = a("Fpzh"),
      p = a("hNFe"),
      m = a("PhRx")
    let h = r.P.create(g)
    function g(e) {
      let i,
        a,
        r,
        n,
        l,
        c,
        d,
        u = (0, o.c)(15)
      u[0] !== e
        ? (({ className: i, nativeSurfaceId: a, tone: n, variant: l, ...r } = e),
          (u[0] = e),
          (u[1] = i),
          (u[2] = a),
          (u[3] = r),
          (u[4] = n),
          (u[5] = l))
        : ((i = u[1]), (a = u[2]), (r = u[3]), (n = u[4]), (l = u[5]))
      let p = l ?? a,
        h = ("quick-chat" === l || "quick-chat-stash" === l) && m.A.QuickChatMaterial
      return (
        u[6] !== i || u[7] !== h
          ? ((c = (0, s.A)(m.A.Material, h, i)), (u[6] = i), (u[7] = h), (u[8] = c))
          : (c = u[8]),
        u[9] !== p || u[10] !== a || u[11] !== r || u[12] !== c || u[13] !== n
          ? ((d = (0, t.jsx)("div", {
              ...r,
              className: c,
              "data-avatar-overlay-compact-tone": n,
              "data-avatar-overlay-material": "css",
              "data-avatar-overlay-material-variant": p,
              "data-avatar-overlay-native-surface-id": a,
            })),
            (u[9] = p),
            (u[10] = a),
            (u[11] = r),
            (u[12] = c),
            (u[13] = n),
            (u[14] = d))
          : (d = u[14]),
        d
      )
    }
    a.d(
      i,
      {},
      {
        D0: function (e) {
          let i,
            a,
            s,
            r,
            l,
            c,
            d,
            u = (0, o.c)(12),
            { notificationCount: p } = e,
            h = n.TeN["1"],
            v = n.TeN["2"]
          u[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, n.dw8)({ height: n.YMX, left: 0, top: 0, width: n.pFD }, h)), (u[0] = i))
            : (i = u[0])
          let y = i
          u[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (0, n.dw8)({ height: n.YMX, left: 0, top: 0, width: n.pFD }, v)), (u[1] = a))
            : (a = u[1])
          let f = a
          return (
            u[2] !== p ? ((s = (0, n.pmn)(p)), (u[2] = p), (u[3] = s)) : (s = u[3]),
            u[4] !== s ? ((r = { height: s }), (u[4] = s), (u[5] = r)) : (r = u[5]),
            u[6] !== p
              ? ((l =
                  p > 2
                    ? (0, t.jsx)(g, {
                        className: m.A.ActivityBacking,
                        "data-avatar-overlay-stacked-behind-primary": !0,
                        nativeSurfaceId: "activity-tertiary",
                        style: f,
                        variant: "activity",
                      })
                    : null),
                (u[6] = p),
                (u[7] = l))
              : (l = u[7]),
            u[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = (0, t.jsx)(g, {
                  className: m.A.ActivityBacking,
                  "data-avatar-overlay-stacked-behind-primary": !0,
                  nativeSurfaceId: "activity-secondary",
                  style: y,
                  variant: "activity",
                })),
                (u[8] = c))
              : (c = u[8]),
            u[9] !== r || u[10] !== l
              ? ((d = (0, t.jsxs)("div", {
                  "aria-hidden": "true",
                  className: "absolute top-0 right-0 left-0",
                  "data-avatar-overlay-measure": "notification-tray-row",
                  style: r,
                  children: [l, c],
                })),
                (u[9] = r),
                (u[10] = l),
                (u[11] = d))
              : (d = u[11]),
            d
          )
        },
        NS: function (e) {
          let i,
            a,
            r,
            n,
            l = (0, o.c)(8)
          return (
            l[0] !== e ? (({ className: i, ...a } = e), (l[0] = e), (l[1] = i), (l[2] = a)) : ((i = l[1]), (a = l[2])),
            l[3] !== i ? ((r = (0, s.A)(m.A.Control, i)), (l[3] = i), (l[4] = r)) : (r = l[4]),
            l[5] !== a || l[6] !== r
              ? ((n = (0, t.jsx)(c.$, { ...a, className: r, "data-avatar-overlay-material": "css" })),
                (l[5] = a),
                (l[6] = r),
                (l[7] = n))
              : (n = l[7]),
            n
          )
        },
        mD: function (e) {
          let i,
            a,
            n,
            c,
            m,
            g,
            v,
            y,
            f,
            b,
            w,
            x,
            k,
            M,
            A,
            j,
            C,
            N,
            z,
            S = (0, o.c)(78),
            {
              children: I,
              className: U,
              animatesCssEntry: B,
              cssHeight: q,
              cssWidth: O,
              foregroundTransition: T,
              hidesForegroundImmediately: F,
              hidesMaterialForHiddenStart: P,
              isStackedBehindPrimary: R,
              retainsForeground: D,
              nativeSurfaceId: G,
              publishesLayoutMeasurement: K,
              rendersMaterial: _,
              onContextMenu: E,
              onBlurCapture: Q,
              onFocusCapture: Y,
              onPointerEnter: W,
              onPointerLeave: V,
              onPointerMove: $,
              onMaterialUpdate: L,
              onUpdate: H,
              overflowContent: X,
              prefersReducedMotion: J,
              presentedHeight: Z,
              contentX: ee,
              swipeX: ei,
              contentY: ea,
              attachmentContent: et,
              prominence: eo,
            } = e,
            es = void 0 === B || B,
            er = void 0 !== F && F,
            en = void 0 !== P && P,
            el = void 0 !== R && R,
            ec = void 0 !== D && D,
            ed = void 0 === _ || _,
            eu = void 0 !== J && J,
            ep = (0, l.Y)()
          S[0] !== ep ? ((i = (0, d.t)(ep)), (S[0] = ep), (S[1] = i)) : (i = S[1])
          let em = i,
            eh = null != q || null != Z
          if (S[2] !== eh || S[3] !== er || S[4] !== el || S[5] !== ec) {
            ;((n = eh
              ? { outer: "h-full rounded-[inherit]", inner: "relative h-full overflow-clip rounded-[inherit]" }
              : { outer: "flow-root" }),
              (a = r.P.div))
            let e = el && !ec ? 0 : 1
            ;(S[10] !== e ? ((c = { opacity: e }), (S[10] = e), (S[11] = c)) : (c = S[11]),
              (m = (0, s.A)(n.outer, er && el && "invisible")),
              (S[2] = eh),
              (S[3] = er),
              (S[4] = el),
              (S[5] = ec),
              (S[6] = a),
              (S[7] = n),
              (S[8] = c),
              (S[9] = m))
          } else ((a = S[6]), (n = S[7]), (c = S[8]), (m = S[9]))
          ;(S[12] !== T ? ((g = T ?? { duration: 0.18, ease: "easeOut" }), (S[12] = T), (S[13] = g)) : (g = S[13]),
            S[14] !== ee || S[15] !== ea
              ? ((v = { x: ee, y: ea }), (S[14] = ee), (S[15] = ea), (S[16] = v))
              : (v = S[16]),
            S[17] !== I || S[18] !== v || S[19] !== em
              ? ((y = (0, t.jsx)(r.P.div, {
                  className: "flow-root",
                  "data-avatar-overlay-activity-content": !0,
                  style: v,
                  transformTemplate: em,
                  children: I,
                })),
                (S[17] = I),
                (S[18] = v),
                (S[19] = em),
                (S[20] = y))
              : (y = S[20]),
            S[21] !== et || S[22] !== n.inner || S[23] !== y
              ? ((f = (0, t.jsxs)("div", { className: n.inner, children: [et, y] })),
                (S[21] = et),
                (S[22] = n.inner),
                (S[23] = y),
                (S[24] = f))
              : (f = S[24]),
            S[25] !== a || S[26] !== X || S[27] !== c || S[28] !== m || S[29] !== g || S[30] !== f
              ? ((b = (0, t.jsxs)(a, {
                  animate: c,
                  className: m,
                  "data-avatar-overlay-foreground": !0,
                  initial: !1,
                  transition: g,
                  children: [f, X],
                })),
                (S[25] = a),
                (S[26] = X),
                (S[27] = c),
                (S[28] = m),
                (S[29] = g),
                (S[30] = f),
                (S[31] = b))
              : (b = S[31]))
          let eg = b
          S[32] !== H || S[33] !== ei
            ? ((w = null == ei ? {} : { region: "activity-pill", onUpdate: H }), (S[32] = H), (S[33] = ei), (S[34] = w))
            : (w = S[34])
          let ev = w,
            ey = null == q ? O : void 0
          ;(S[35] !== q || S[36] !== ey
            ? ((x = { opacity: 1, height: q, width: ey }), (S[35] = q), (S[36] = ey), (S[37] = x))
            : (x = S[37]),
            S[38] !== es ? ((k = !!es && { opacity: 0 }), (S[38] = es), (S[39] = k)) : (k = S[39]))
          let ef = void 0 === K || K ? "notification-tray-row" : void 0
          return (
            S[40] !== O || S[41] !== eh || S[42] !== Z
              ? ((M = eh ? { height: Z, width: O } : void 0), (S[40] = O), (S[41] = eh), (S[42] = Z), (S[43] = M))
              : (M = S[43]),
            S[44] !== eu ? ((A = eu ? { duration: 0 } : u.K), (S[44] = eu), (S[45] = A)) : (A = S[45]),
            S[46] !== A
              ? ((j = { duration: 0.18, ease: "easeOut", height: A }), (S[46] = A), (S[47] = j))
              : (j = S[47]),
            S[48] !== L || S[49] !== H
              ? ((C = (e) => {
                  ;(L?.(e), H?.())
                }),
                (S[48] = L),
                (S[49] = H),
                (S[50] = C))
              : (C = S[50]),
            S[51] !== U ||
            S[52] !== eg ||
            S[53] !== eh ||
            S[54] !== er ||
            S[55] !== en ||
            S[56] !== el ||
            S[57] !== G ||
            S[58] !== eo ||
            S[59] !== ed ||
            S[60] !== ev ||
            S[61] !== ei ||
            S[62] !== em
              ? ((N = ed
                  ? (0, t.jsx)(h, {
                      style: { x: ei },
                      transformTemplate: em,
                      "data-avatar-overlay-hit-region": ev.region,
                      onUpdate: ev.onUpdate,
                      className: (0, s.A)(U, { "h-full": eh, invisible: er && en && el }),
                      "data-avatar-overlay-stacked-behind-primary": el || void 0,
                      nativeSurfaceId: G ?? (0, p.F)(eo),
                      variant: "activity",
                      children: eg,
                    })
                  : (0, t.jsx)("div", { className: (0, s.A)(U, eh && "h-full"), children: eg })),
                (S[51] = U),
                (S[52] = eg),
                (S[53] = eh),
                (S[54] = er),
                (S[55] = en),
                (S[56] = el),
                (S[57] = G),
                (S[58] = eo),
                (S[59] = ed),
                (S[60] = ev),
                (S[61] = ei),
                (S[62] = em),
                (S[63] = N))
              : (N = S[63]),
            S[64] !== Q ||
            S[65] !== E ||
            S[66] !== Y ||
            S[67] !== W ||
            S[68] !== V ||
            S[69] !== $ ||
            S[70] !== x ||
            S[71] !== k ||
            S[72] !== ef ||
            S[73] !== M ||
            S[74] !== j ||
            S[75] !== C ||
            S[76] !== N
              ? ((z = (0, t.jsx)(r.P.div, {
                  animate: x,
                  initial: k,
                  className: "group relative z-10 w-full text-start no-drag",
                  "data-avatar-overlay-measure": ef,
                  role: "listitem",
                  style: M,
                  transition: j,
                  onContextMenu: E,
                  onBlurCapture: Q,
                  onFocusCapture: Y,
                  onPointerEnter: W,
                  onPointerLeave: V,
                  onPointerMove: $,
                  onUpdate: C,
                  children: N,
                })),
                (S[64] = Q),
                (S[65] = E),
                (S[66] = Y),
                (S[67] = W),
                (S[68] = V),
                (S[69] = $),
                (S[70] = x),
                (S[71] = k),
                (S[72] = ef),
                (S[73] = M),
                (S[74] = j),
                (S[75] = C),
                (S[76] = N),
                (S[77] = z))
              : (z = S[77]),
            z
          )
        },
        oS: function (e) {
          let i,
            a,
            r,
            n,
            l,
            c,
            d,
            u,
            p,
            h,
            g,
            v,
            y,
            f = (0, o.c)(27)
          f[0] !== e
            ? (({
                className: i,
                as: n,
                hasInlineSubtitle: l,
                hasWaitingRequest: c,
                isExpanded: d,
                isLoading: u,
                isOverflowContent: p,
                notificationKind: a,
                truncate: h,
                variant: g,
                ...r
              } = e),
              (f[0] = e),
              (f[1] = i),
              (f[2] = a),
              (f[3] = r),
              (f[4] = n),
              (f[5] = l),
              (f[6] = c),
              (f[7] = d),
              (f[8] = u),
              (f[9] = p),
              (f[10] = h),
              (f[11] = g))
            : ((i = f[1]),
              (a = f[2]),
              (r = f[3]),
              (n = f[4]),
              (l = f[5]),
              (c = f[6]),
              (d = f[7]),
              (u = f[8]),
              (p = f[9]),
              (h = f[10]),
              (g = f[11]))
          let b = void 0 === n ? "span" : n,
            w = void 0 !== l && l,
            x = void 0 !== c && c,
            k = void 0 !== d && d,
            M = void 0 !== u && u,
            A = void 0 !== p && p,
            j = void 0 !== h && h,
            C = void 0 === g ? "subtitle" : g,
            N = M && "loading-shimmer-pure-text"
          f[12] !== i || f[13] !== N
            ? ((v = (0, s.A)(m.A.ActivityText, N, i)), (f[12] = i), (f[13] = N), (f[14] = v))
            : (v = f[14])
          let z = (x && k) || void 0,
            S = w || void 0,
            I = M || void 0,
            U = A ? "true" : void 0,
            B = j && M ? "truncate" : void 0,
            q = x || void 0
          return (
            f[15] !== b ||
            f[16] !== a ||
            f[17] !== r ||
            f[18] !== v ||
            f[19] !== z ||
            f[20] !== S ||
            f[21] !== I ||
            f[22] !== U ||
            f[23] !== B ||
            f[24] !== q ||
            f[25] !== C
              ? ((y = (0, t.jsx)(b, {
                  ...r,
                  className: v,
                  "data-avatar-overlay-activity-text": C,
                  "data-avatar-overlay-expanded-waiting-request": z,
                  "data-avatar-overlay-inline-subtitle": S,
                  "data-avatar-overlay-loading": I,
                  "data-avatar-overlay-notification-kind": a,
                  "data-avatar-overlay-overflow-content": U,
                  "data-avatar-overlay-shimmer-overflow": B,
                  "data-avatar-overlay-waiting-request": q,
                })),
                (f[15] = b),
                (f[16] = a),
                (f[17] = r),
                (f[18] = v),
                (f[19] = z),
                (f[20] = S),
                (f[21] = I),
                (f[22] = U),
                (f[23] = B),
                (f[24] = q),
                (f[25] = C),
                (f[26] = y))
              : (y = f[26]),
            y
          )
        },
        sR: function (e) {
          let i,
            a,
            r,
            n,
            l,
            c,
            d,
            u,
            p = (0, o.c)(16)
          p[0] !== e
            ? (({ children: i, className: a, nativeSurfaceId: r, size: l, tone: c, ...n } = e),
              (p[0] = e),
              (p[1] = i),
              (p[2] = a),
              (p[3] = r),
              (p[4] = n),
              (p[5] = l),
              (p[6] = c))
            : ((i = p[1]), (a = p[2]), (r = p[3]), (n = p[4]), (l = p[5]), (c = p[6]))
          let h = void 0 === c ? "neutral" : c
          p[7] !== a ? ((d = (0, s.A)(m.A.CompactMaterial, a)), (p[7] = a), (p[8] = d)) : (d = p[8])
          let v = "small" === l ? "compact-small" : "compact-micro"
          return (
            p[9] !== i || p[10] !== r || p[11] !== n || p[12] !== d || p[13] !== v || p[14] !== h
              ? ((u = (0, t.jsx)(g, { ...n, className: d, nativeSurfaceId: r, tone: h, variant: v, children: i })),
                (p[9] = i),
                (p[10] = r),
                (p[11] = n),
                (p[12] = d),
                (p[13] = v),
                (p[14] = h),
                (p[15] = u))
              : (u = p[15]),
            u
          )
        },
        yl: g,
      },
    )
  },
  hNFe(e, i, a) {
    a.d(
      i,
      {},
      {
        F: function (e) {
          return "primary" === e ? "activity-primary" : "activity-secondary"
        },
        W: ["activity-primary", "activity-secondary", "activity-tertiary"],
      },
    )
  },
  Q7xf(e, i, a) {
    var t = a("alUj"),
      o = a("niyd"),
      s = a("on57"),
      r = a("ygO2")
    a.d(
      i,
      {},
      {
        w: function (e) {
          let i,
            a,
            n,
            l,
            c,
            d = (0, o.c)(10)
          d[0] !== e
            ? (({ className: i, securityWarning: n, ...a } = e), (d[0] = e), (d[1] = i), (d[2] = a), (d[3] = n))
            : ((i = d[1]), (a = d[2]), (n = d[3]))
          let u =
            void 0 !== n && n
              ? "w-[104px] gap-1.5 px-2 text-xs font-medium whitespace-nowrap text-danger"
              : "w-7 text-default"
          return (
            d[4] !== i || d[5] !== u
              ? ((l = (0, s.A)(
                  "h-7 shrink-0 justify-center overflow-hidden hover:bg-text/5 focus-visible:bg-text/5 aria-expanded:bg-text/5",
                  "rounded-full",
                  u,
                  i,
                )),
                (d[4] = i),
                (d[5] = u),
                (d[6] = l))
              : (l = d[6]),
            d[7] !== a || d[8] !== l
              ? ((c = (0, t.jsx)(r.$, { ...a, className: l, unstyled: !0, focusRing: "inset" })),
                (d[7] = a),
                (d[8] = l),
                (d[9] = c))
              : (c = d[9]),
            c
          )
        },
      },
    )
  },
  k5xr(e, i, a) {
    a.d(i, { z: () => C })
    var t = a("FP11"),
      o = a("UseN"),
      s = a("KxGG"),
      r = a("F13K"),
      n = a("MSmu"),
      l = a("hAdX"),
      c = a("LrxE"),
      d = a("c2O3"),
      u = a("PxbF"),
      p = a("J5s5"),
      m = a("xvF4")
    let h = (0, m.a)({
        name: "keyboard-light-16",
        canvas: {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          frame: { x: 0, y: 0, width: 16, height: 16 },
          inkBounds: { x: 0.808105, y: 2.474609, width: 14.383789, height: 11.050781 },
          visualBounds: { x: 0.808105, y: 2.474609, width: 14.383789, height: 11.050781 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 0.808105, y: 2.474609, width: 14.383789, height: 11.050781 },
          center: { x: 8, y: 8 },
          insets: { top: 2.474609, right: 0.808106, bottom: 2.47461, left: 0.808105 },
          anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M11.3375 10.1375c0.2875 0 0.525 0.2375 0.525 0.525 0 0.3-0.2375 0.525-0.525 0.525h-6.675c-0.2875 0-0.525-0.225-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h6.675z" fill="currentColor"/> <path d="M5.225 7.425c0.3875 0 0.7125 0.325 0.7125 0.725 0 0.3875-0.325 0.7125-0.7125 0.7125-0.4 0-0.725-0.325-0.725-0.7125 0-0.4 0.325-0.725 0.725-0.725z" fill="currentColor"/> <path d="M7.9125 7.425c0.3875 0 0.7125 0.325 0.7125 0.725 0 0.3875-0.325 0.7125-0.7125 0.7125-0.4 0-0.725-0.325-0.725-0.7125 0-0.4 0.325-0.725 0.725-0.725z" fill="currentColor"/> <path d="M10.575 7.425c0.4 0 0.7125 0.325 0.7125 0.725 0 0.3875-0.3125 0.7125-0.7125 0.7125-0.4 0-0.7125-0.325-0.7125-0.7125 0-0.4 0.3125-0.725 0.7125-0.725z" fill="currentColor"/> <path d="M4.0875 4.75c0.4 0 0.725 0.325 0.725 0.7125 0 0.4-0.325 0.725-0.725 0.725-0.3875 0-0.7125-0.325-0.7125-0.725 0-0.3875 0.325-0.7125 0.7125-0.7125z" fill="currentColor"/> <path d="M6.775 4.75c0.4 0 0.725 0.325 0.725 0.7125 0 0.4-0.325 0.725-0.725 0.725-0.3875 0-0.7125-0.325-0.7125-0.725 0-0.3875 0.325-0.7125 0.7125-0.7125z" fill="currentColor"/> <path d="M9.45 4.75c0.3875 0 0.7125 0.325 0.7125 0.7125 0 0.4-0.325 0.725-0.7125 0.725-0.4 0-0.725-0.325-0.725-0.725 0-0.3875 0.325-0.7125 0.725-0.7125z" fill="currentColor"/> <path d="M12.1125 4.75c0.4 0 0.7125 0.325 0.7125 0.7125 0 0.4-0.3125 0.725-0.7125 0.725-0.4 0-0.7125-0.325-0.7125-0.725 0-0.3875 0.3125-0.7125 0.7125-0.7125z" fill="currentColor"/> <path d="M12.8 2.475c1.325 0 2.3875 1.075 2.3875 2.3875v6.275c0 1.3125-1.0625 2.3875-2.3875 2.3875h-9.6c-1.325 0-2.3875-1.075-2.3875-2.3875v-6.275c0-1.3125 1.0625-2.3875 2.3875-2.3875h9.6zM3.2 3.525c-0.7375 0-1.3375 0.6-1.3375 1.3375v6.275c0 0.7375 0.6 1.3375 1.3375 1.3375h9.6c0.7375 0 1.3375-0.6 1.3375-1.3375v-6.275c0-0.7375-0.6-1.3375-1.3375-1.3375h-9.6z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      g = (0, m.a)({
        name: "keyboard-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.001465, y: 3.084961, width: 17.99707, height: 13.830078 },
          visualBounds: { x: 1.001465, y: 3.084961, width: 17.99707, height: 13.830078 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.001465, y: 3.084961, width: 17.99707, height: 13.830078 },
          center: { x: 10, y: 10 },
          insets: { top: 3.084961, right: 1.001465, bottom: 3.084961, left: 1.001465 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M14.17188 12.67188c0.35937 0 0.65625 0.29687 0.65625 0.65625 0 0.375-0.29688 0.67187-0.65625 0.67187h-8.34375c-0.35938 0-0.65625-0.29687-0.65625-0.67187 0-0.35938 0.29687-0.65625 0.65625-0.65625h8.34375z" fill="currentColor"/> <path d="M6.60938 9.17188c0.48437 0 0.89062 0.40625 0.89062 0.90625 0 0.5-0.40625 0.90625-0.89062 0.90625-0.5 0-0.90625-0.40625-0.90625-0.90625 0-0.5 0.40625-0.90625 0.90625-0.90625z" fill="currentColor"/> <path d="M9.96875 9.17188c0.5 0 0.90625 0.40625 0.90625 0.90625 0 0.5-0.40625 0.90625-0.90625 0.90625-0.5 0-0.90625-0.40625-0.90625-0.90625 0-0.5 0.40625-0.90625 0.90625-0.90625z" fill="currentColor"/> <path d="M13.29688 9.17188c0.5 0 0.90625 0.40625 0.90625 0.90625 0 0.5-0.40625 0.90625-0.90625 0.90625-0.5 0-0.90625-0.40625-0.90625-0.90625 0-0.5 0.40625-0.90625 0.90625-0.90625z" fill="currentColor"/> <path d="M5.1875 5.8125c0.5 0 0.90625 0.40625 0.90625 0.90625 0 0.5-0.40625 0.90625-0.90625 0.90625-0.5 0-0.90625-0.40625-0.90625-0.90625 0-0.5 0.40625-0.90625 0.90625-0.90625z" fill="currentColor"/> <path d="M8.54688 5.8125c0.5 0 0.90625 0.40625 0.90625 0.90625 0 0.5-0.40625 0.90625-0.90625 0.90625-0.5 0-0.90625-0.40625-0.90625-0.90625 0-0.5 0.40625-0.90625 0.90625-0.90625z" fill="currentColor"/> <path d="M11.89063 5.8125c0.48437 0 0.89062 0.40625 0.89062 0.90625 0 0.5-0.40625 0.90625-0.89062 0.90625-0.5 0-0.90625-0.40625-0.90625-0.90625 0-0.5 0.40625-0.90625 0.90625-0.90625z" fill="currentColor"/> <path d="M15.21875 5.8125c0.5 0 0.90625 0.40625 0.90625 0.90625 0 0.5-0.40625 0.90625-0.90625 0.90625-0.5 0-0.90625-0.40625-0.90625-0.90625 0-0.5 0.40625-0.90625 0.90625-0.90625z" fill="currentColor"/> <path d="M16 3.07813c1.65625 0 3 1.34375 3 3v7.84375c0 1.65625-1.34375 3-3 3h-12c-1.65625 0-3-1.34375-3-3v-7.84375c0-1.65625 1.34375-3 3-3h12zM4 4.42188c-0.92187 0-1.67187 0.73437-1.67187 1.65625v7.84375c0 0.92187 0.75 1.65625 1.67187 1.65625h12c0.92188 0 1.67188-0.73438 1.67188-1.65625v-7.84375c0-0.92188-0.75-1.65625-1.67188-1.65625h-12z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var v = a("xaXz"),
      y = a("mUEc")
    let f = (0, m.a)({
      name: "location-arrow-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.291588, y: 1.327148, width: 13.307045, height: 13.353516 },
        visualBounds: { x: 1.291588, y: 1.327148, width: 13.307045, height: 13.353516 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.291588, y: 1.327148, width: 13.307045, height: 13.353516 },
        center: { x: 7.945111, y: 8.003906 },
        insets: { top: 1.327148, right: 1.401367, bottom: 1.319336, left: 1.291588 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.945111, y: 8.003906 }, foreground: { x: 7.945111, y: 8.003906 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M14.5125 3.5c0.425-1.3-0.825-2.525-2.125-2.075l-9.9875 3.475c-1.4125 0.5-1.5 2.4625-0.125 3.075l3.7 1.675c0.125 0.05 0.225 0.15 0.2875 0.275l1.925 3.8375c0.6625 1.325 2.6 1.1875 3.0625-0.225l3.2625-10.0375zM12.7375 2.4125c0.475-0.1625 0.9375 0.2875 0.775 0.7625l-3.2625 10.0375c-0.175 0.5125-0.8875 0.5625-1.125 0.0875l-1.9125-3.8375c-0.175-0.35-0.4625-0.6125-0.8125-0.775l-3.7-1.6625c-0.5-0.225-0.475-0.95 0.05-1.1375l9.9875-3.475z" fill="currentColor"/>',
      ],
    })
    var b = a("x1y5"),
      w = a("x0RC"),
      x = a("fczJ"),
      k = a("YTzq"),
      M = a("Qqfq"),
      A = a("NIF3"),
      j = a("Gbg7")
    let C = {
      geolocation: { 16: f, 20: b.p },
      "geolocation-approximate": { 16: f, 20: b.p },
      camera: { 16: A.D, 20: j.g },
      microphone: { 16: w.y, 20: x.v },
      notifications: { 16: t.P, 20: o.E },
      midi: { 16: k.r, 20: M.I },
      "clipboard-read": { 16: s.k, 20: r.h },
      "clipboard-write": { 16: s.k, 20: r.h },
      "persistent-storage": { 16: n.M, 20: l.v },
      "storage-access": { 16: n.M, 20: l.v },
      "top-level-storage-access": { 16: n.M, 20: l.v },
      "file-system-access": { 16: n.M, 20: l.v },
      "hand-tracking": { 16: u.F, 20: p.s },
      "keyboard-lock": { 16: h, 20: g },
      "local-network-access": { 16: c.b, 20: d.U },
      "local-network": { 16: c.b, 20: d.U },
      "loopback-network": { 16: v.g, 20: y.D },
      "window-management": { 16: v.g, 20: y.D },
    }
  },
  i4l3(e, i, a) {
    a.d(i, { W: () => B, PermissionPromptView: () => q })
    var t = a("alUj"),
      o = a("niyd"),
      s = a("sfaI"),
      r = a("JyQW"),
      n = a("JPJ8"),
      l = a("on57"),
      c = a("meUz"),
      d = a("AApV"),
      u = a("VsZQ"),
      p = a("Uokk"),
      m = a("H5Qk"),
      h = a("wD9O"),
      g = a("r8HE"),
      v = a("FvYa"),
      y = a("ygO2"),
      f = a("fUne"),
      b = a("HOLv"),
      w = a("bVeK"),
      x = a("nzx4"),
      k = a("RNul"),
      M = a("w31X"),
      A = a("TL6G"),
      j = a("Q7xf"),
      C = a("pHtC"),
      N = a("k5xr")
    function z(e) {
      let i,
        a,
        s = (0, o.c)(4),
        { permissions: r } = e
      return (
        s[0] !== r ? ((i = r.map(S)), (s[0] = r), (s[1] = i)) : (i = s[1]),
        s[2] !== i
          ? ((a = (0, t.jsx)("ul", { className: "flex flex-col gap-1 text-sm", children: i })), (s[2] = i), (s[3] = a))
          : (a = s[3]),
        a
      )
    }
    function S(e, i) {
      let a = I[e.name]
      return (
        "camera" === e.name && e.panTiltZoom
          ? (a = I["camera-pan-tilt-zoom"])
          : "midi" === e.name && e.sysex && (a = I["midi-sysex"]),
        (0, t.jsxs)(
          "li",
          {
            className: "flex items-start gap-2",
            children: [
              (0, t.jsx)(b.I, { className: "shrink-0", asset: N.z[e.name]?.[20] ?? C.u, "aria-hidden": "true" }),
              (0, t.jsxs)("div", {
                children: [
                  null == a
                    ? (0, t.jsx)(p.A, {
                        id: "browser.permission.capability.unknown",
                        defaultMessage: "Use {permission}",
                        values: { permission: (0, t.jsx)("bdi", { children: e.name }) },
                      })
                    : (0, t.jsx)(p.A, { ...a }),
                  e.allowWithoutUserGesture
                    ? (0, t.jsx)("p", {
                        children: (0, t.jsx)(p.A, {
                          id: "browser.permission.noGesture",
                          defaultMessage: "Includes fullscreen without a user action",
                        }),
                      })
                    : null,
                  !1 === e.willBeSanitized
                    ? (0, t.jsx)("p", {
                        children: (0, t.jsx)(p.A, {
                          id: "browser.permission.unsanitized",
                          defaultMessage: "Includes unfiltered clipboard content",
                        }),
                      })
                    : null,
                  !1 === e.hasUserGesture
                    ? (0, t.jsx)("p", {
                        children: (0, t.jsx)(p.A, {
                          id: "browser.permission.clipboardNoGesture",
                          defaultMessage: "Clipboard access without a user action",
                        }),
                      })
                    : null,
                  null != e.requestedOrigin
                    ? (0, t.jsx)("p", {
                        children: (0, t.jsx)(p.A, {
                          id: "browser.permission.storageOrigin",
                          defaultMessage: "Storage for: {origin}",
                          values: {
                            origin: (0, t.jsx)("bdi", {
                              className: "break-all select-text",
                              children: e.requestedOrigin,
                            }),
                          },
                        }),
                      })
                    : null,
                ],
              }),
            ],
          },
          i,
        )
      )
    }
    let I = (0, m.YK)({
        "camera-pan-tilt-zoom": {
          id: "browser.permission.capability.cameraPanTiltZoom",
          defaultMessage: "Use & move your camera",
        },
        "midi-sysex": {
          id: "browser.permission.capability.midiSysex",
          defaultMessage: "Control and reprogram your MIDI devices",
        },
        geolocation: { id: "browser.permission.capability.geolocation", defaultMessage: "Know your location" },
        "geolocation-approximate": {
          id: "browser.permission.capability.geolocation-approximate",
          defaultMessage: "Know your approximate location",
        },
        camera: { id: "browser.permission.capability.camera", defaultMessage: "Use your cameras" },
        microphone: { id: "browser.permission.capability.microphone", defaultMessage: "Use your microphones" },
        notifications: { id: "browser.permission.capability.notifications", defaultMessage: "Show notifications" },
        midi: { id: "browser.permission.capability.midi", defaultMessage: "Use your MIDI devices" },
        "clipboard-read": {
          id: "browser.permission.capability.clipboard-read",
          defaultMessage: "See text and images copied to the clipboard",
        },
        "clipboard-write": {
          id: "browser.permission.capability.clipboard-write",
          defaultMessage: "Copy text and images to the clipboard",
        },
        "persistent-storage": {
          id: "browser.permission.capability.persistent-storage",
          defaultMessage: "Store files on this device",
        },
        "storage-access": {
          id: "browser.permission.capability.storage-access",
          defaultMessage: "Access cookies and site data",
        },
        "top-level-storage-access": {
          id: "browser.permission.capability.top-level-storage-access",
          defaultMessage: "Access cookies and site data for another site",
        },
        ar: {
          id: "browser.permission.capability.ar",
          defaultMessage: "Create a 3D map of your surroundings and track camera position",
        },
        vr: { id: "browser.permission.capability.vr", defaultMessage: "Use virtual reality devices and data" },
        "captured-surface-control": {
          id: "browser.permission.capability.captured-surface-control",
          defaultMessage: "Scroll and zoom the contents of your shared tab",
        },
        "disk-quota": { id: "browser.permission.capability.disk-quota", defaultMessage: "Store files on this device" },
        "file-system-access": {
          id: "browser.permission.capability.file-system-access",
          defaultMessage: "Edit files on this device",
        },
        "hand-tracking": { id: "browser.permission.capability.hand-tracking", defaultMessage: "Track your hands" },
        "identity-provider": {
          id: "browser.permission.capability.identity-provider",
          defaultMessage: "Use your accounts to log in to websites",
        },
        "idle-detection": {
          id: "browser.permission.capability.idle-detection",
          defaultMessage: "Know when you\u2019re actively using this device",
        },
        "keyboard-lock": {
          id: "browser.permission.capability.keyboard-lock",
          defaultMessage: "Override some keys on your keyboard, like Esc",
        },
        "local-fonts": {
          id: "browser.permission.capability.local-fonts",
          defaultMessage: "Use the fonts on your computer so you can create high-fidelity content",
        },
        "local-network-access": {
          id: "browser.permission.capability.local-network-access",
          defaultMessage: "Access other devices on your local network",
        },
        "local-network": {
          id: "browser.permission.capability.local-network",
          defaultMessage: "Access other devices on your local network",
        },
        "loopback-network": {
          id: "browser.permission.capability.loopback-network",
          defaultMessage: "Access other apps and services on this device",
        },
        "multiple-downloads": {
          id: "browser.permission.capability.multiple-downloads",
          defaultMessage: "Download multiple files",
        },
        "pointer-lock": { id: "browser.permission.capability.pointer-lock", defaultMessage: "Lock and use your mouse" },
        "protected-media-identifier": {
          id: "browser.permission.capability.protected-media-identifier",
          defaultMessage: "Know your unique device identifier",
        },
        "register-protocol-handler": {
          id: "browser.permission.capability.register-protocol-handler",
          defaultMessage: "Open links for a protocol",
        },
        sensors: { id: "browser.permission.capability.sensors", defaultMessage: "Use your motion sensors" },
        "web-app-installation": {
          id: "browser.permission.capability.web-app-installation",
          defaultMessage: "Be able to install web apps",
        },
        "window-management": {
          id: "browser.permission.capability.window-management",
          defaultMessage: "Manage windows on all your displays",
        },
        fullscreen: { id: "browser.permission.capability.fullscreen", defaultMessage: "Enter fullscreen" },
        "speaker-selection": {
          id: "browser.permission.capability.speaker-selection",
          defaultMessage: "Select audio output devices",
        },
        accelerometer: { id: "browser.permission.capability.accelerometer", defaultMessage: "Use your accelerometer" },
        gyroscope: { id: "browser.permission.capability.gyroscope", defaultMessage: "Use your gyroscope" },
        magnetometer: { id: "browser.permission.capability.magnetometer", defaultMessage: "Use your magnetometer" },
        "ambient-light-sensor": {
          id: "browser.permission.capability.ambient-light-sensor",
          defaultMessage: "Use your ambient light sensor",
        },
        "payment-handler": { id: "browser.permission.capability.payment-handler", defaultMessage: "Handle payments" },
        nfc: { id: "browser.permission.capability.nfc", defaultMessage: "Use your NFC devices" },
        "display-capture": {
          id: "browser.permission.capability.display-capture",
          defaultMessage: "Capture your screen",
        },
        "background-sync": {
          id: "browser.permission.capability.background-sync",
          defaultMessage: "Sync data in the background",
        },
        "periodic-background-sync": {
          id: "browser.permission.capability.periodic-background-sync",
          defaultMessage: "Periodically sync data in the background",
        },
        push: { id: "browser.permission.capability.push", defaultMessage: "Receive push messages" },
        "screen-wake-lock": {
          id: "browser.permission.capability.screen-wake-lock",
          defaultMessage: "Keep the screen awake",
        },
      }),
      U = {
        browser: {
          Title: x.eO,
          actions: ["allow", "allow-this-time", "deny"],
          className: "flex-col gap-2",
          size: "dialog",
        },
        composer: {
          Title: "h2",
          actions: ["allow", "deny", "allow-this-time"],
          className: "flex-wrap justify-end gap-2",
          size: "composer",
        },
        dialog: {
          Title: f.L3,
          actions: ["allow-this-time", "allow", "deny"],
          className: "flex-col gap-3",
          size: "formAction",
        },
      }
    function B(e) {
      let i,
        a,
        s,
        r,
        n,
        l,
        c,
        d,
        u = (0, o.c)(20)
      ;(u[0] !== e
        ? (({ prompt: s, browserHost: i, ...a } = e), (u[0] = e), (u[1] = i), (u[2] = a), (u[3] = s))
        : ((i = u[1]), (a = u[2]), (s = u[3])),
        u[4] !== s.browserTabId || u[5] !== s.conversationId || u[6] !== s.id || u[7] !== s.mountGeneration
          ? ((r = {
              id: s.id,
              browserTabId: s.browserTabId,
              conversationId: s.conversationId,
              mountGeneration: s.mountGeneration,
            }),
            (u[4] = s.browserTabId),
            (u[5] = s.conversationId),
            (u[6] = s.id),
            (u[7] = s.mountGeneration),
            (u[8] = r))
          : (r = u[8]))
      let p = r
      return (
        u[9] !== a ? ((n = { kind: "browser", ...a }), (u[9] = a), (u[10] = n)) : (n = u[10]),
        u[11] !== i || u[12] !== p
          ? ((l = (e) => i.respondToPermissionPrompt(p, e)),
            (c = () => i.openPermissionSystemSettings(p)),
            (u[11] = i),
            (u[12] = p),
            (u[13] = l),
            (u[14] = c))
          : ((l = u[13]), (c = u[14])),
        u[15] !== s || u[16] !== n || u[17] !== l || u[18] !== c
          ? ((d = (0, t.jsx)(q, { prompt: s, placement: n, onRespond: l, onOpenSystemSettings: c })),
            (u[15] = s),
            (u[16] = n),
            (u[17] = l),
            (u[18] = c),
            (u[19] = d))
          : (d = u[19]),
        d
      )
    }
    function q(e) {
      let i,
        a,
        m,
        C,
        S,
        I,
        B,
        q,
        _,
        E,
        Q,
        Y,
        W,
        V,
        $,
        L,
        H,
        X,
        J,
        Z,
        ee,
        ei,
        ea,
        et,
        eo,
        es,
        er,
        en,
        el,
        ec,
        ed,
        eu = (0, o.c)(149),
        { prompt: ep, placement: em, onRespond: eh, onOpenSystemSettings: eg } = e,
        ev = "browser" === em.kind ? null : em.app,
        ey = "composer" === em.kind,
        ef = (0, u.A)(),
        eb = (0, h.dz)(),
        ew = (0, d.useId)(),
        ex = (0, d.useId)(),
        ek = (0, d.useId)(),
        eM = (0, d.useRef)(1 / 0),
        [eA, ej] = (0, d.useState)(null != ev || "normal" === ep.presentation),
        [eC, eN] = (0, d.useState)(ep.geolocation?.initialAccuracy),
        [ez, eS] = (0, d.useState)(null),
        eI = null != ez,
        [eU, eB] = (0, d.useState)(!1),
        eq = ep.requestingOrigin !== ep.embeddingOrigin,
        eO = null != ev && "ask" === ep.variant,
        eT = eO && "dialog" === em.kind,
        eF = U[em.kind],
        eP = eO ? eF : U.browser,
        eR = ["previously-granted", "previously-denied", "administrator-granted", "administrator-denied"].includes(
          ep.variant,
        )
          ? ["dismiss", ...eP.actions]
          : eP.actions,
        eD = eO ? "outline" : "secondary",
        eG = eT && !ep.availableActions.includes("allow-this-time") ? "allow" : "allow-this-time"
      eu[0] !== eg || eu[1] !== eh || eu[2] !== eI
        ? ((i = async (e) => {
            if (!eI) {
              if ("settings" === e || "dismiss" !== e.action) {
                let e = performance.now(),
                  i = e < eM.current
                if (((eM.current = e + 500), i)) return
              }
              ;(eS("settings" === e ? e : e.action), eB(!1))
              try {
                "settings" === e ? eB(!(await eg())) : eB(!(await eh(e)))
              } catch {
                eB(!0)
              }
              eS(null)
            }
          }),
          (eu[0] = eg),
          (eu[1] = eh),
          (eu[2] = eI),
          (eu[3] = i))
        : (i = eu[3])
      let eK = i
      eu[4] !== ep.availableActions
        ? ((a = ep.availableActions.includes("dismiss")), (eu[4] = ep.availableActions), (eu[5] = a))
        : (a = eu[5])
      let e_ = a
      eu[6] !== e_ || eu[7] !== eK
        ? ((m = () => {
            e_ && eK({ action: "dismiss" })
          }),
          (eu[6] = e_),
          (eu[7] = eK),
          (eu[8] = m))
        : (m = eu[8])
      let eE = m
      eu[9] !== eE
        ? ((C = (e) => {
            e ? ej(!0) : eE()
          }),
          (eu[9] = eE),
          (eu[10] = C))
        : (C = eu[10])
      let eQ = C
      ;(eu[11] !== eA
        ? ((S = () => {
            if (eA)
              return (
                (eM.current = performance.now() + 500),
                A.O1.subscribe("electron-window-focus-changed", (e) => {
                  let { isFocused: i } = e
                  eM.current = i ? performance.now() + 500 : 1 / 0
                })
              )
          }),
          (I = [eA]),
          (eu[11] = eA),
          (eu[12] = S),
          (eu[13] = I))
        : ((S = eu[12]), (I = eu[13])),
        (0, d.useLayoutEffect)(S, I),
        eu[14] !== ev || eu[15] !== eq || eu[16] !== ep.requestingOrigin
          ? ((B = null == ev || eq ? ep.requestingOrigin.replace(/^https:\/\//, "") : ev.name),
            (eu[14] = ev),
            (eu[15] = eq),
            (eu[16] = ep.requestingOrigin),
            (eu[17] = B))
          : (B = eu[17]),
        eu[18] !== B
          ? ((q = (0, t.jsx)("bdi", { className: "wrap-anywhere select-text", children: B })),
            (eu[18] = B),
            (eu[19] = q))
          : (q = eu[19]))
      let eY = q
      eu[20] !== ev || eu[21] !== ey || eu[22] !== eO || eu[23] !== eq
        ? ((_ =
            eO &&
            !eq &&
            (0, t.jsx)(v.R, {
              ...ev.icon,
              alt: "",
              className: ey ? "size-5 shrink-0" : "size-8 shrink-0",
              fallback: (0, t.jsx)(M.A, { "aria-hidden": !0 }),
            })),
          (eu[20] = ev),
          (eu[21] = ey),
          (eu[22] = eO),
          (eu[23] = eq),
          (eu[24] = _))
        : (_ = eu[24])
      let eW = _
      eu[25] !== ev?.name || eu[26] !== eq || eu[27] !== ep.embeddingOrigin
        ? ((E =
            eq &&
            (0, t.jsx)(p.A, {
              id: "browser.permission.embeddedIn",
              defaultMessage: "Embedded in {origin}",
              values: {
                origin: (0, t.jsx)("bdi", {
                  className: "break-all select-text",
                  children: ev?.name ?? ep.embeddingOrigin.replace(/^https:\/\//, ""),
                }),
              },
            })),
          (eu[25] = ev?.name),
          (eu[26] = eq),
          (eu[27] = ep.embeddingOrigin),
          (eu[28] = E))
        : (E = eu[28])
      let eV = E
      if (
        eu[29] !== e_ ||
        eu[30] !== ek ||
        eu[31] !== eE ||
        eu[32] !== eV ||
        eu[33] !== ey ||
        eu[34] !== ef ||
        eu[35] !== eO ||
        eu[36] !== eq ||
        eu[37] !== eF.Title ||
        eu[38] !== eW ||
        eu[39] !== eT ||
        eu[40] !== eI ||
        eu[41] !== ep.permissions ||
        eu[42] !== ep.variant ||
        eu[43] !== eY ||
        eu[44] !== ex
      ) {
        let e,
          i = eT
            ? (function (e) {
                let [i] = e
                if (
                  1 === e.length &&
                  !i.panTiltZoom &&
                  !i.allowWithoutUserGesture &&
                  !1 !== i.willBeSanitized &&
                  !1 !== i.hasUserGesture &&
                  null == i.requestedOrigin
                )
                  return c.qfz.options.find((e) => c.A47[e].feature === i.name)
              })(ep.permissions)
            : void 0,
          a = { permission: i ?? "other", site: eY },
          o = eT ? "flex flex-col items-center gap-2 text-document leading-5 text-secondary" : "flex flex-col gap-3",
          s = null == i && (0, t.jsx)(z, { permissions: ep.permissions }),
          r =
            eO &&
            (0, t.jsx)("p", {
              className: ey ? "text-size-chat-sm text-secondary" : void 0,
              children: ef.formatMessage(K.explanation, a),
            })
        eu[47] !== ek || eu[48] !== o || eu[49] !== s || eu[50] !== r
          ? ((e = (0, t.jsxs)("div", { id: ek, className: o, children: [s, r] })),
            (eu[47] = ek),
            (eu[48] = o),
            (eu[49] = s),
            (eu[50] = r),
            (eu[51] = e))
          : (e = eu[51])
        let n = e,
          d = eT ? "gap-6 p-8" : "gap-3",
          u = !eT && !ey
        ;(eu[52] !== ey || eu[53] !== d || eu[54] !== u
          ? ((Q = (0, l.A)("flex flex-col", d, { "p-4 pb-3": ey, "p-3": u })),
            (eu[52] = ey),
            (eu[53] = d),
            (eu[54] = u),
            (eu[55] = Q))
          : (Q = eu[55]),
          (Y = eT
            ? (0, t.jsxs)("div", {
                className: (0, l.A)("flex flex-col items-center gap-3", eq && "pt-4"),
                children: [
                  eW,
                  (0, t.jsxs)("div", {
                    className: "flex flex-col gap-1 text-center",
                    children: [
                      (0, t.jsx)(eF.Title, {
                        id: ex,
                        className: "text-heading-lg leading-7 font-semibold",
                        children: ef.formatMessage(K.question, a),
                      }),
                      n,
                    ],
                  }),
                  eV,
                ],
              })
            : (0, t.jsxs)(t.Fragment, {
                children: [
                  (0, t.jsxs)("div", {
                    className: "flex items-start justify-between gap-2",
                    children: [
                      (0, t.jsxs)(eF.Title, {
                        id: ex,
                        className: "flex min-w-0 items-center gap-2",
                        children: [eW, (0, t.jsx)("span", { children: ef.formatMessage(K[ep.variant], { site: eY }) })],
                      }),
                      e_ &&
                        (0, t.jsx)(y.$, {
                          "aria-label": ef.formatMessage({
                            id: "browser.permission.close",
                            defaultMessage: "Close permission request",
                          }),
                          color: "ghostSecondary",
                          size: "compact",
                          uniform: !0,
                          disabled: eI,
                          onClick: eE,
                          children: (0, t.jsx)(w.Gmf, {}),
                        }),
                    ],
                  }),
                  eV,
                  n,
                ],
              })),
          (eu[29] = e_),
          (eu[30] = ek),
          (eu[31] = eE),
          (eu[32] = eV),
          (eu[33] = ey),
          (eu[34] = ef),
          (eu[35] = eO),
          (eu[36] = eq),
          (eu[37] = eF.Title),
          (eu[38] = eW),
          (eu[39] = eT),
          (eu[40] = eI),
          (eu[41] = ep.permissions),
          (eu[42] = ep.variant),
          (eu[43] = eY),
          (eu[44] = ex),
          (eu[45] = Q),
          (eu[46] = Y))
      } else ((Q = eu[45]), (Y = eu[46]))
      ;(eu[56] !== ep.variant
        ? ((W = "os-prompt" === ep.variant ? (0, t.jsx)(k.y, {}) : null), (eu[56] = ep.variant), (eu[57] = W))
        : (W = eu[57]),
        eu[58] !== eC || eu[59] !== ef || eu[60] !== eI || eu[61] !== ep.availableActions || eu[62] !== ep.geolocation
          ? ((V =
              null != ep.geolocation && ep.availableActions.some(G)
                ? (0, t.jsx)(s.z, {
                    value: eC,
                    onChange: eN,
                    disabled: eI,
                    "aria-label": ef.formatMessage({
                      id: "browser.permission.accuracy",
                      defaultMessage: "Location accuracy",
                    }),
                    children: ep.geolocation.availableAccuracies.map(D),
                  })
                : null),
            (eu[58] = eC),
            (eu[59] = ef),
            (eu[60] = eI),
            (eu[61] = ep.availableActions),
            (eu[62] = ep.geolocation),
            (eu[63] = V))
          : (V = eu[63]),
        eu[64] !== eU
          ? (($ = eU
              ? (0, t.jsx)("p", {
                  role: "alert",
                  className: "text-sm text-danger",
                  children: (0, t.jsx)(p.A, {
                    id: "browser.permission.error",
                    defaultMessage: "Couldn\u2019t send your choice. Try again",
                  }),
                })
              : null),
            (eu[64] = eU),
            (eu[65] = $))
          : ($ = eu[65]))
      let e$ = ey && "-mx-4 border-t border-default px-4 pt-3"
      ;(eu[66] !== eP.className || eu[67] !== e$
        ? ((L = (0, l.A)("flex", eP.className, e$)), (eu[66] = eP.className), (eu[67] = e$), (eu[68] = L))
        : (L = eu[68]),
        eu[69] !== ep.availableActions
          ? ((H = (e) => ep.availableActions.includes(e)), (eu[69] = ep.availableActions), (eu[70] = H))
          : (H = eu[70]),
        eu[71] !== eC ||
        eu[72] !== eP.size ||
        eu[73] !== ey ||
        eu[74] !== eO ||
        eu[75] !== eT ||
        eu[76] !== eI ||
        eu[77] !== ez ||
        eu[78] !== eG ||
        eu[79] !== ep ||
        eu[80] !== eD ||
        eu[81] !== eK
          ? ((X = (e) =>
              (0, t.jsx)(
                y.$,
                {
                  className: (0, l.A)("justify-center", {
                    "min-h-11.5! w-full text-document!": eT,
                    "me-auto": ey && eO && "allow" === e,
                  }),
                  color: eO && e === eG ? "primary" : eD,
                  size: eP.size,
                  disabled: eI,
                  loading: ez === e,
                  onClick: () =>
                    void eK(
                      "allow" === e || "allow-this-time" === e ? { action: e, geolocationAccuracy: eC } : { action: e },
                    ),
                  children: (0, t.jsx)(p.A, {
                    ...(function (e, i, a) {
                      if ("dismiss" === i)
                        return "previously-granted" === e.variant
                          ? K.continueAllowing
                          : "previously-denied" === e.variant
                            ? K.continueNotAllowing
                            : K.ok
                      if ("deny" === i && "previously-granted" === e.variant) return K.stopAllowing
                      if (a || e.availableActions.includes("allow-this-time")) {
                        if ("allow" === i) return a ? K.alwaysAllow : K.allowWhileVisiting
                        if ("deny" === i) return K.neverAllow
                      }
                      return "deny" === i && "ask" === e.variant ? K.block : K[i]
                    })(ep, e, eO),
                  }),
                },
                e,
              )),
            (eu[71] = eC),
            (eu[72] = eP.size),
            (eu[73] = ey),
            (eu[74] = eO),
            (eu[75] = eT),
            (eu[76] = eI),
            (eu[77] = ez),
            (eu[78] = eG),
            (eu[79] = ep),
            (eu[80] = eD),
            (eu[81] = eK),
            (eu[82] = X))
          : (X = eu[82]))
      let eL = eR.filter(H).map(X)
      ;(eu[83] !== eI || eu[84] !== ez || eu[85] !== ep.variant || eu[86] !== eK
        ? ((J =
            "os-system-settings" === ep.variant
              ? (0, t.jsx)(y.$, {
                  className: "justify-center",
                  color: "secondary",
                  size: "dialog",
                  disabled: eI,
                  loading: "settings" === ez,
                  onClick: () => void eK("settings"),
                  children: (0, t.jsx)(p.A, {
                    id: "browser.permission.settings",
                    defaultMessage: "Open system settings",
                  }),
                })
              : null),
          (eu[83] = eI),
          (eu[84] = ez),
          (eu[85] = ep.variant),
          (eu[86] = eK),
          (eu[87] = J))
        : (J = eu[87]),
        eu[88] !== L || eu[89] !== eL || eu[90] !== J
          ? ((Z = (0, t.jsxs)("div", { className: L, children: [eL, J] })),
            (eu[88] = L),
            (eu[89] = eL),
            (eu[90] = J),
            (eu[91] = Z))
          : (Z = eu[91]),
        eu[92] !== Q || eu[93] !== Y || eu[94] !== W || eu[95] !== V || eu[96] !== $ || eu[97] !== Z
          ? ((ee = (0, t.jsxs)("div", { className: Q, children: [Y, W, V, $, Z] })),
            (eu[92] = Q),
            (eu[93] = Y),
            (eu[94] = W),
            (eu[95] = V),
            (eu[96] = $),
            (eu[97] = Z),
            (eu[98] = ee))
          : (ee = eu[98]))
      let eH = ee
      eu[99] !== ek || eu[100] !== ex
        ? ((ei = { "aria-labelledby": ex, "aria-describedby": ek, onKeyDown: R }),
          (eu[99] = ek),
          (eu[100] = ex),
          (eu[101] = ei))
        : (ei = eu[101])
      let eX = ei
      if (ey) {
        let e
        return (
          eu[102] !== eH || eu[103] !== eX
            ? ((e = (0, t.jsx)(g.A, { role: "group", tabIndex: -1, ...eX, children: eH })),
              (eu[102] = eH),
              (eu[103] = eX),
              (eu[104] = e))
            : (e = eu[104]),
          e
        )
      }
      eu[105] === Symbol.for("react.memo_cache_sentinel")
        ? ((ea = (e) => {
            ;(e.preventDefault(), (eM.current = performance.now() + 500))
          }),
          (eu[105] = ea))
        : (ea = eu[105])
      let eJ = ea
      if ("dialog" === em.kind) {
        let e,
          i,
          { portalContainer: a } = em,
          o = eT ? "form" : "opaque",
          s = a ? "absolute! bg-media-background/10! backdrop-blur-none!" : void 0,
          r = eT && e_
        return (
          eu[106] !== eX ? ((e = { ...eX, onOpenAutoFocus: eJ }), (eu[106] = eX), (eu[107] = e)) : (e = eu[107]),
          eu[108] !== eH ||
          eu[109] !== eQ ||
          eu[110] !== a ||
          eu[111] !== o ||
          eu[112] !== s ||
          eu[113] !== r ||
          eu[114] !== e
            ? ((i = (0, t.jsx)(f.lG, {
                open: !0,
                portalContainer: a,
                variant: o,
                overlayClassName: s,
                contentClassName:
                  "w-[370px]! max-w-[calc(100%-2rem)]! max-h-[calc(100%-2rem)]! overflow-y-auto! rounded-[28px]!",
                size: "compact",
                showDialogClose: r,
                dialogCloseClassName: "text-default!",
                onOpenChange: eQ,
                contentProps: e,
                children: eH,
              })),
              (eu[108] = eH),
              (eu[109] = eQ),
              (eu[110] = a),
              (eu[111] = o),
              (eu[112] = s),
              (eu[113] = r),
              (eu[114] = e),
              (eu[115] = i))
            : (i = eu[115]),
          i
        )
      }
      let { anchorRef: eZ, inAddressBar: e0 } = em,
        e1 = e0 ? j.w : y.$
      eu[116] !== ef || eu[117] !== ep.requestingOrigin
        ? ((et = ef.formatMessage(
            { id: "browser.permission.openForSite", defaultMessage: "Website permission request from {site}" },
            { site: ep.requestingOrigin },
          )),
          (eu[116] = ef),
          (eu[117] = ep.requestingOrigin),
          (eu[118] = et))
        : (et = eu[118])
      let e5 = et
      eu[119] !== eA || eu[120] !== eQ
        ? ((eo = (e) => {
            ;(e.stopPropagation(), eQ(!eA))
          }),
          (eu[119] = eA),
          (eu[120] = eQ),
          (eu[121] = eo))
        : (eo = eu[121])
      let e2 = 1 === ep.permissions.length ? (N.z[ep.permissions[0].name]?.[16] ?? n.R) : n.R
      ;(eu[122] !== e2
        ? ((es = (0, t.jsx)(b.I, { className: "shrink-0", asset: e2 })), (eu[122] = e2), (eu[123] = es))
        : (es = eu[123]),
        eu[124] !== e1 || eu[125] !== ew || eu[126] !== eA || eu[127] !== eo || eu[128] !== es || eu[129] !== e5
          ? ((er = (0, t.jsx)(e1, {
              "aria-label": e5,
              "aria-controls": ew,
              "aria-expanded": eA,
              "aria-haspopup": "dialog",
              color: "ghostSecondary",
              size: "compact",
              "data-browser-sidebar-skip-address-commit": "true",
              onPointerDown: P,
              onClick: eo,
              children: es,
            })),
            (eu[124] = e1),
            (eu[125] = ew),
            (eu[126] = eA),
            (eu[127] = eo),
            (eu[128] = es),
            (eu[129] = e5),
            (eu[130] = er))
          : (er = eu[130]),
        eu[131] !== eA || eu[132] !== er || eu[133] !== e5
          ? ((en = (0, t.jsx)(r.m, { content: e5, side: "bottom", disabled: eA, children: er })),
            (eu[131] = eA),
            (eu[132] = er),
            (eu[133] = e5),
            (eu[134] = en))
          : (en = eu[134]))
      let e6 = en
      eu[135] !== eZ || eu[136] !== e6
        ? ((el =
            null != eZ
              ? (0, t.jsxs)(t.Fragment, { children: [(0, t.jsx)(x.dT, { virtualRef: eZ }), e6] })
              : (0, t.jsx)(x.dT, { asChild: !0, children: e6 })),
          (eu[135] = eZ),
          (eu[136] = e6),
          (eu[137] = el))
        : (el = eu[137])
      let e3 = null != eZ ? "center" : "start",
        e7 = null != eZ ? -8 * eb : 4
      return (
        eu[138] !== eH || eu[139] !== ew || eu[140] !== eX || eu[141] !== e3 || eu[142] !== e7
          ? ((ec = (0, t.jsx)(x.hl, {
              id: ew,
              ...eX,
              onOpenAutoFocus: eJ,
              className: "select-none no-drag",
              side: "bottom",
              align: e3,
              sideOffset: e7,
              opaque: !0,
              onClick: F,
              onCloseAutoFocus: T,
              onInteractOutside: O,
              children: eH,
            })),
            (eu[138] = eH),
            (eu[139] = ew),
            (eu[140] = eX),
            (eu[141] = e3),
            (eu[142] = e7),
            (eu[143] = ec))
          : (ec = eu[143]),
        eu[144] !== eA || eu[145] !== eQ || eu[146] !== el || eu[147] !== ec
          ? ((ed = (0, t.jsxs)(x.AM, { open: eA, onOpenChange: eQ, children: [el, ec] })),
            (eu[144] = eA),
            (eu[145] = eQ),
            (eu[146] = el),
            (eu[147] = ec),
            (eu[148] = ed))
          : (ed = eu[148]),
        ed
      )
    }
    function O(e) {
      return e.preventDefault()
    }
    function T(e) {
      return e.preventDefault()
    }
    function F(e) {
      return e.stopPropagation()
    }
    function P(e) {
      return e.stopPropagation()
    }
    function R(e) {
      e.repeat && ("Enter" === e.key || " " === e.key) && e.preventDefault()
    }
    function D(e) {
      return (0, t.jsx)(s.z.Item, { value: e, children: (0, t.jsx)(p.A, { ...K[e] }) }, e)
    }
    function G(e) {
      return "allow" === e || "allow-this-time" === e
    }
    let K = (0, m.YK)({
      question: {
        id: "mcpApp.permission.question",
        defaultMessage: `{permission, select,
      camera {Allow {site} to use your camera?}
      microphone {Allow {site} to use your microphone?}
      geolocation {Allow {site} to access your location?}
      clipboardWrite {Allow {site} to copy to your clipboard?}
      localNetwork {Allow {site} to access your local network?}
      loopbackNetwork {Allow {site} to connect to apps on your device?}
      other {Allow {site} the following access?}
    }`,
      },
      explanation: {
        id: "mcpApp.permission.explanation",
        defaultMessage: `{permission, select,
      camera {{site} can take photos and record video. }
      microphone {{site} can record audio. }
      geolocation {{site} can see your current location. }
      clipboardWrite {{site} can copy text and images to your clipboard. }
      localNetwork {{site} can connect to devices and services on your local network. }
      loopbackNetwork {{site} can connect to apps and services running on your device. }
      other {}
    }You can change access in Settings.`,
      },
      ask: { id: "browser.permission.askSite", defaultMessage: "{site} wants to" },
      "previously-granted": {
        id: "browser.permission.previouslyGrantedSite",
        defaultMessage: "You previously allowed {site} to",
      },
      "previously-denied": {
        id: "browser.permission.previouslyDeniedSite",
        defaultMessage: "You previously blocked these permissions for {site}",
      },
      "administrator-granted": {
        id: "browser.permission.administratorGrantedSite",
        defaultMessage: "Your administrator allows {site} to",
      },
      "administrator-denied": {
        id: "browser.permission.administratorDeniedSite",
        defaultMessage: "Your administrator blocks these permissions for {site}",
      },
      "os-prompt": {
        id: "browser.permission.osPromptSite",
        defaultMessage: "Continue in the system permission dialog to let {site}",
      },
      "os-system-settings": {
        id: "browser.permission.osSettingsSite",
        defaultMessage: "Your system settings block these permissions for {site}",
      },
      allow: { id: "browser.permission.allow", defaultMessage: "Allow" },
      "allow-this-time": { id: "browser.permission.allowThisTime", defaultMessage: "Allow this time" },
      deny: { id: "browser.permission.deny", defaultMessage: "Don\u2019t allow" },
      block: { id: "browser.permission.block", defaultMessage: "Block" },
      alwaysAllow: { id: "mcpApp.permission.alwaysAllow", defaultMessage: "Always allow" },
      allowWhileVisiting: {
        id: "browser.permission.allowWhileVisiting",
        defaultMessage: "Allow while visiting the site",
      },
      neverAllow: { id: "browser.permission.neverAllow", defaultMessage: "Never allow" },
      continueAllowing: { id: "browser.permission.continueAllowing", defaultMessage: "Continue allowing" },
      stopAllowing: { id: "browser.permission.stopAllowing", defaultMessage: "Stop allowing" },
      continueNotAllowing: { id: "browser.permission.continueNotAllowing", defaultMessage: "Continue not allowing" },
      ok: { id: "browser.permission.acknowledge", defaultMessage: "OK" },
      approximate: { id: "browser.permission.approximate", defaultMessage: "Approximate location" },
      precise: { id: "browser.permission.precise", defaultMessage: "Precise location" },
    })
  },
  IHfm(e, i, a) {
    let t = (0, a("AApV").createContext)(!1)
    a.d(i, {}, { r: t })
  },
  TEkT(e, i, a) {
    var t = a("alUj"),
      o = a("niyd"),
      s = a("on57")
    a.d(
      i,
      {},
      {
        l: function (e) {
          let i,
            a,
            r,
            n,
            l,
            c,
            d,
            u,
            p = (0, o.c)(16)
          p[0] !== e
            ? (({ ref: n, className: a, children: i, variant: l, embedded: c, ...r } = e),
              (p[0] = e),
              (p[1] = i),
              (p[2] = a),
              (p[3] = r),
              (p[4] = n),
              (p[5] = l),
              (p[6] = c))
            : ((i = p[1]), (a = p[2]), (r = p[3]), (n = p[4]), (l = p[5]), (c = p[6]))
          let m = void 0 === l ? "approval" : l,
            h = void 0 !== c && c
          return (
            p[7] !== a || p[8] !== h || p[9] !== m
              ? ((d = (0, s.A)(
                  "flex flex-col overflow-hidden text-default focus:outline-none",
                  !h &&
                    ("announcement" === m
                      ? "rounded-(--composer-radius) bg-surface-elevated shadow-card inset-ring-1 inset-ring-border-primary-outline"
                      : [
                          "rounded-3xl border border-default",
                          "connection" === m ? "bg-surface-elevated" : "bg-surface-elevated-secondary",
                        ]),
                  a,
                )),
                (p[7] = a),
                (p[8] = h),
                (p[9] = m),
                (p[10] = d))
              : (d = p[10]),
            p[11] !== i || p[12] !== r || p[13] !== n || p[14] !== d
              ? ((u = (0, t.jsx)("div", { ref: n, "data-composer-request-card": "", className: d, ...r, children: i })),
                (p[11] = i),
                (p[12] = r),
                (p[13] = n),
                (p[14] = d),
                (p[15] = u))
              : (u = p[15]),
            u
          )
        },
      },
    )
  },
  r8HE(e, i, a) {
    var t = a("alUj"),
      o = a("niyd"),
      s = a("on57"),
      r = a("AApV"),
      n = a("hV6B"),
      l = a("CSxw"),
      c = a("IHfm"),
      d = a("TEkT"),
      u = a("Z2qG")
    a.d(
      i,
      { $: () => u.$ },
      {
        A: function (e) {
          let i,
            a,
            u,
            p,
            m,
            h,
            g,
            v = (0, o.c)(21)
          v[0] !== e
            ? (({ ref: m, className: a, children: i, variant: h, embedded: u, ...p } = e),
              (v[0] = e),
              (v[1] = i),
              (v[2] = a),
              (v[3] = u),
              (v[4] = p),
              (v[5] = m),
              (v[6] = h))
            : ((i = v[1]), (a = v[2]), (u = v[3]), (p = v[4]), (m = v[5]), (h = v[6]))
          let y = void 0 === h ? "approval" : h,
            f = (0, r.useContext)(c.r),
            b = u ?? f
          if ((0, l.NN)() && !b) {
            let e, o
            return (
              v[7] !== a
                ? ((e = (0, s.A)(
                    "overflow-x-hidden overflow-y-auto overscroll-contain text-default focus:outline-none",
                    a,
                  )),
                  (v[7] = a),
                  (v[8] = e))
                : (e = v[8]),
              v[9] !== i || v[10] !== p || v[11] !== m || v[12] !== e
                ? ((o = (0, t.jsx)(n.yl, { ...p, ref: m, className: e, variant: "transcript-card", children: i })),
                  (v[9] = i),
                  (v[10] = p),
                  (v[11] = m),
                  (v[12] = e),
                  (v[13] = o))
                : (o = v[13]),
              o
            )
          }
          return (
            v[14] !== i || v[15] !== a || v[16] !== b || v[17] !== p || v[18] !== m || v[19] !== y
              ? ((g = (0, t.jsx)(d.l, { ref: m, className: a, variant: y, embedded: b, ...p, children: i })),
                (v[14] = i),
                (v[15] = a),
                (v[16] = b),
                (v[17] = p),
                (v[18] = m),
                (v[19] = y),
                (v[20] = g))
              : (g = v[20]),
            g
          )
        },
      },
    )
  },
  Z2qG(e, i, a) {
    var t = a("alUj"),
      o = a("niyd"),
      s = a("on57")
    a.d(
      i,
      {},
      {
        $: function (e) {
          let i,
            a,
            r = (0, o.c)(5),
            { variant: n, children: l } = e,
            c = "primary" === n ? "text-primary-solid" : "text-default group-hover:bg-text/15"
          return (
            r[0] !== c
              ? ((i = (0, s.A)(
                  "inline-flex h-4 min-w-4 items-center justify-center rounded-md border-0 bg-current/10 px-1.5 py-0 font-sans text-xs leading-4 text-current shadow-none",
                  c,
                )),
                (r[0] = c),
                (r[1] = i))
              : (i = r[1]),
            r[2] !== l || r[3] !== i
              ? ((a = (0, t.jsx)("kbd", { "aria-hidden": !0, className: i, children: l })),
                (r[2] = l),
                (r[3] = i),
                (r[4] = a))
              : (a = r[4]),
            a
          )
        },
      },
    )
  },
  ddyq(e, i, a) {
    var t = a("gUEK")
    a.d(
      i,
      {},
      {
        t: function (e) {
          return (i, a) =>
            a.replace(
              /translate([XY])\((-?[\d.]+(?:e[+-]?\d+)?)px\)/g,
              (i, a, o) => `translate${a}(${(0, t.K)(Number(o), e)}px)`,
            )
        },
      },
    )
  },
  F13K(e, i, a) {
    let t = (0, a("xvF4").a)({
      name: "clipboard-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 3.293457, y: 2.175781, width: 13.413086, height: 15.878906 },
        visualBounds: { x: 3.293457, y: 2.175781, width: 13.413086, height: 15.878906 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.293457, y: 2.175781, width: 13.413086, height: 15.878906 },
        center: { x: 10, y: 10.115234 },
        insets: { top: 2.175781, right: 3.293457, bottom: 1.945313, left: 3.293457 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10.115234 }, foreground: { x: 10, y: 10.115234 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.5 2.1875c0.09375 0 0.20313 0.01563 0.32813 0.0625l0.125 0.04688 0.15625 0.10937c0.09375 0.0625 0.17187 0.15625 0.25 0.25l0.09375 0.15625 0.04687 0.125c0.04688 0.10938 0.0625 0.23438 0.07813 0.32813 0 0.04687 0 0.09375 0 0.14062 0.34375 0.03125 0.64062 0.0625 0.90625 0.15625 0.96875 0.32813 1.71875 1.07813 2.04687 2.04688 0.1875 0.53125 0.17188 1.17187 0.17188 2.125v5.5c0 0.71875 0 1.29687-0.03125 1.76562-0.04688 0.46875-0.125 0.89063-0.32813 1.26563-0.3125 0.625-0.8125 1.125-1.42187 1.4375-0.39063 0.1875-0.79688 0.28125-1.28125 0.3125-0.46875 0.04687-1.04688 0.04687-1.76563 0.04687h-3.75c-0.71875 0-1.29687 0-1.76562-0.04687-0.48438-0.03125-0.89063-0.125-1.28125-0.3125-0.60938-0.3125-1.10938-0.8125-1.42188-1.4375-0.20312-0.375-0.28125-0.79688-0.32812-1.26563-0.03125-0.46875-0.03125-1.04687-0.03125-1.76562v-5.5c0-0.95313-0.01563-1.59375 0.17187-2.125 0.32813-0.96875 1.07813-1.71875 2.04688-2.04688 0.26562-0.09375 0.5625-0.125 0.90625-0.15625 0-0.04687 0-0.09375 0-0.14062 0.01562-0.125 0.04687-0.29688 0.125-0.45313l0.09375-0.15625c0.10937-0.15625 0.25-0.26562 0.40625-0.35937l0.125-0.04688c0.125-0.04687 0.23437-0.0625 0.32812-0.0625 0.125-0.01562 0.25-0.01562 0.39063-0.01562h4.21875c0.14062 0 0.26562 0 0.39062 0.01562zM13.57813 5.03125c-0.01563 0.125-0.04688 0.28125-0.125 0.45313-0.10938 0.21875-0.28125 0.39062-0.5 0.5-0.17188 0.07812-0.32813 0.10937-0.45313 0.125-0.125 0-0.25 0-0.39062 0h-4.21875c-0.14063 0-0.26563 0-0.39063 0-0.125-0.01563-0.28125-0.04688-0.45312-0.125-0.21875-0.10938-0.39063-0.28125-0.5-0.5-0.07813-0.17188-0.10938-0.32813-0.125-0.45313 0-0.09375 0-0.1875 0-0.28125-0.21875 0.01563-0.35938 0.03125-0.48438 0.07813-0.57812 0.1875-1.01562 0.64062-1.21875 1.20312-0.09375 0.28125-0.09375 0.64063-0.09375 1.70313v5.5c0 0.73437 0 1.25 0.03125 1.65625 0.03125 0.39062 0.09375 0.60937 0.17188 0.78125 0.1875 0.35937 0.48437 0.65625 0.85937 0.84375 0.15625 0.07812 0.39063 0.14062 0.78125 0.17187 0.39063 0.03125 0.90625 0.03125 1.65625 0.03125h3.75c0.75 0 1.26563 0 1.65625-0.03125 0.39063-0.03125 0.625-0.09375 0.79688-0.17187 0.35937-0.1875 0.65625-0.48438 0.84375-0.84375 0.07812-0.17188 0.14062-0.39063 0.17187-0.78125 0.03125-0.40625 0.03125-0.92188 0.03125-1.65625v-5.5c0-1.0625 0-1.42188-0.09375-1.70313-0.20312-0.5625-0.64062-1.01562-1.21875-1.20312-0.125-0.04688-0.26562-0.0625-0.48437-0.07813 0 0.09375 0 0.1875 0 0.28125zM7.75 4.78125c0.03125 0 0.07813 0 0.14063 0h4.21875c0.0625 0 0.10937 0 0.14062 0v-1.28125h-4.5v1.28125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(i, {}, { h: t })
  },
  x1y5(e, i, a) {
    let t = (0, a("xvF4").a)({
      name: "location-arrow-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.635288, y: 1.680664, width: 16.537563, height: 16.597656 },
        visualBounds: { x: 1.635288, y: 1.680664, width: 16.537563, height: 16.597656 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.635288, y: 1.680664, width: 16.537563, height: 16.597656 },
        center: { x: 9.904069, y: 9.979492 },
        insets: { top: 1.680664, right: 1.827149, bottom: 1.72168, left: 1.635288 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.904069, y: 9.979492 },
          foreground: { x: 9.904069, y: 9.979492 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M18.0625 4.48438c0.54688-1.6875-1.0625-3.26563-2.71875-2.6875l-12.28125 4.28125c-1.8125 0.64062-1.92187 3.17187-0.17187 3.95312l4.5 2.03125c0.17187 0.07813 0.3125 0.20313 0.39062 0.375l2.32813 4.65625c0.85937 1.70313 3.34375 1.53125 3.9375-0.28125l4.01562-12.32812zM15.78125 3.0625c0.625-0.21875 1.21875 0.375 1.01563 1l-4.01563 12.32813c-0.21875 0.6875-1.15625 0.75-1.48437 0.10937l-2.32813-4.65625c-0.21875-0.45312-0.57812-0.79687-1.03125-1l-4.5-2.01562c-0.65625-0.29688-0.625-1.25 0.0625-1.5l12.28125-4.26563z" fill="currentColor"/>',
      ],
    })
    a.d(i, {}, { p: t })
  },
  NIF3(e, i, a) {
    let t = (0, a("xvF4").a)({
      name: "video-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.474609, y: 3.141113, width: 13.383789, height: 9.716797 },
        visualBounds: { x: 1.474609, y: 3.141113, width: 13.383789, height: 9.716797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.474609, y: 3.141113, width: 13.383789, height: 9.716797 },
        center: { x: 8.166504, y: 7.999512 },
        insets: { top: 3.141113, right: 1.141602, bottom: 3.14209, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.166504, y: 7.999512 }, foreground: { x: 8.166504, y: 7.999512 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.6625 3.1375c1.4 0 2.525 1.1375 2.525 2.525v0.325l1.8875-1.375c0.7375-0.55 1.7875-0.0125 1.7875 0.9v4.975c0 0.9125-1.05 1.45-1.7875 0.9l-1.8875-1.375v0.325c0 1.3875-1.125 2.525-2.525 2.525h-4.6625c-1.4 0-2.525-1.1375-2.525-2.525v-4.675c0-1.3875 1.125-2.525 2.525-2.525h4.6625zM4 4.1875c-0.8125 0-1.475 0.6625-1.475 1.475v4.675c0 0.8125 0.6625 1.475 1.475 1.475h4.6625c0.825 0 1.475-0.6625 1.475-1.475v-4.675c0-0.8125-0.65-1.475-1.475-1.475h-4.6625zM13.6875 5.4625l-2.5 1.825v1.425l2.5 1.8375c0.0125 0.0125 0.025 0.0125 0.0375 0.0125 0.0125 0 0.025 0 0.0375-0.0125 0.025 0 0.025-0.0125 0.0375-0.025 0-0.0125 0.0125-0.025 0.0125-0.0375v-4.975c0-0.0125-0.0125-0.025-0.0125-0.0375-0.0125-0.0125-0.0125-0.0125-0.0375-0.025-0.0125-0.0125-0.025-0.0125-0.0375-0.0125-0.0125 0-0.025 0.0125-0.0375 0.025z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(i, {}, { D: t })
  },
  Gbg7(e, i, a) {
    let t = (0, a("xvF4").a)({
      name: "video-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 3.918457, width: 16.74707, height: 12.163086 },
        visualBounds: { x: 1.834961, y: 3.918457, width: 16.74707, height: 12.163086 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.834961, y: 3.918457, width: 16.74707, height: 12.163086 },
        center: { x: 10.208496, y: 10 },
        insets: { top: 3.918457, right: 1.417969, bottom: 3.918457, left: 1.834961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10.208496, y: 10 }, foreground: { x: 10.208496, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.82813 3.92188c1.75 0 3.17187 1.40625 3.17187 3.15625v0.39062l2.40625-1.78125c0.90625-0.65625 2.17188-0.01562 2.17188 1.10938v6.40625c0 1.10937-1.26563 1.76562-2.17188 1.09375l-2.40625-1.76563v0.39063c0 1.75-1.42187 3.15625-3.17187 3.15625h-5.82813c-1.75 0-3.17187-1.40625-3.17187-3.15625v-5.84375c0-1.75 1.42187-3.15625 3.17187-3.15625h5.82813zM5 5.25c-1.01562 0-1.82812 0.8125-1.82812 1.82813v5.84375c0 1.01562 0.8125 1.82812 1.82812 1.82812h5.82813c1.01562 0 1.84375-0.8125 1.84375-1.82812v-5.84375c0-1.01563-0.82813-1.82813-1.84375-1.82813h-5.82813zM17.20313 6.76563c0 0 0 0 0 0l-3.20313 2.34375v1.78125l3.20313 2.34375c0 0 0 0 0 0l0.01562 0c0 0 0 0 0.01563 0 0 0 0.01562-0.01563 0.01562-0.01563l0 0c0 0 0-0.01562 0-0.01562v-6.40625c0-0.01563 0-0.01563 0-0.01563l0 0c0 0-0.01562-0.01562-0.01562-0.01562-0.01563 0-0.01563 0-0.01563 0l-0.01562 0z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(i, {}, { g: t })
  },
}
//# sourceMappingURL=798066.638a1a2f73.js.map
