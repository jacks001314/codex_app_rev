export const __rspack_esm_ids = [687929]
export const __webpack_modules__ = {
  Uj87(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("VsZQ"),
      i = a("Uokk"),
      o = a("fd5U"),
      l = a("MrQ5"),
      d = a("bVeK")
    let c = {
      connected: "bg-green",
      connecting: "bg-orange",
      restarting: "bg-orange",
      offline: "bg-orange",
      disconnected: "bg-codex-description",
      unknown: "bg-codex-description",
      error: "bg-red",
    }
    function u(e) {
      let t,
        a,
        s,
        i = (0, r.c)(8),
        { status: l, isTaskAccessBlocked: c, children: u } = e,
        m = void 0 !== c && c
      return (
        i[0] !== m || i[1] !== l ? ((t = p(l, m)), (i[0] = m), (i[1] = l), (i[2] = t)) : (t = i[2]),
        i[3] !== u ? ((a = u ?? (0, n.jsx)(d.zYJ, {})), (i[3] = u), (i[4] = a)) : (a = i[4]),
        i[5] !== t || i[6] !== a
          ? ((s = (0, n.jsx)(o.o, { color: t, children: a })), (i[5] = t), (i[6] = a), (i[7] = s))
          : (s = i[7]),
        s
      )
    }
    function m(e) {
      let t,
        a,
        s,
        o,
        l = (0, r.c)(11),
        { status: d, isTaskAccessBlocked: c, children: u } = e,
        m = void 0 !== c && c
      l[0] !== m || l[1] !== d ? ((t = p(d, m)), (l[0] = m), (l[1] = d), (l[2] = t)) : (t = l[2])
      let h = `size-2 shrink-0 rounded-full ${t}`
      return (
        l[3] !== h
          ? ((a = (0, n.jsx)("span", { "aria-hidden": !0, className: h })), (l[3] = h), (l[4] = a))
          : (a = l[4]),
        l[5] !== u || l[6] !== d
          ? ((s =
              u ??
              (0, n.jsx)(i.A, {
                id: "composer.newTask.computerStatusTooltip",
                defaultMessage:
                  "{status, select, connected {Ready to use} connecting {Connecting\u2026} restarting {Restarting\u2026} disconnected {Disconnected} offline {Offline} error {Connection failed} other {Couldn\u2019t check status}}",
                values: { status: d },
              })),
            (l[5] = u),
            (l[6] = d),
            (l[7] = s))
          : (s = l[7]),
        l[8] !== a || l[9] !== s
          ? ((o = (0, n.jsxs)("span", { className: "flex items-center gap-2", children: [a, s] })),
            (l[8] = a),
            (l[9] = s),
            (l[10] = o))
          : (o = l[10]),
        o
      )
    }
    function p(e, t) {
      return t ? c.error : c[e]
    }
    a.d(
      t,
      {},
      {
        Gp: u,
        MJ: function (e) {
          let t,
            a,
            i,
            o,
            d,
            c,
            p,
            h,
            y,
            f,
            g = (0, r.c)(24)
          g[0] !== e
            ? (({ connectionType: t, status: o, isTaskAccessBlocked: d, tooltipText: c, leftIcon: a, ...i } = e),
              (g[0] = e),
              (g[1] = t),
              (g[2] = a),
              (g[3] = i),
              (g[4] = o),
              (g[5] = d),
              (g[6] = c))
            : ((t = g[1]), (a = g[2]), (i = g[3]), (o = g[4]), (d = g[5]), (c = g[6]))
          let v = void 0 !== d && d,
            x = (0, s.A)()
          g[7] !== t || g[8] !== x || g[9] !== o
            ? ((p = x.formatMessage(
                {
                  id: "composer.newTask.computerConnectionRouteStatus",
                  defaultMessage:
                    "{connectionType, select, ssh {SSH} wsl {WSL} environmentService {Environment service} other {Remote control}}, {status, select, connected {Connected} connecting {Connecting} restarting {Restarting} disconnected {Disconnected} offline {Offline} error {Connection failed} other {Couldn\u2019t check status}}",
                },
                { connectionType: t, status: o },
              )),
              (g[7] = t),
              (g[8] = x),
              (g[9] = o),
              (g[10] = p))
            : (p = g[10])
          let b = p,
            _ = "string" == typeof c ? c : b
          return (
            g[11] !== v || g[12] !== o || g[13] !== c
              ? ((h = v && null != c ? c : (0, n.jsx)(m, { status: o, isTaskAccessBlocked: v, children: c })),
                (g[11] = v),
                (g[12] = o),
                (g[13] = c),
                (g[14] = h))
              : (h = g[14]),
            g[15] !== v || g[16] !== a || g[17] !== o
              ? ((y = (0, n.jsx)(u, { status: o, isTaskAccessBlocked: v, children: a })),
                (g[15] = v),
                (g[16] = a),
                (g[17] = o),
                (g[18] = y))
              : (y = g[18]),
            g[19] !== i || g[20] !== _ || g[21] !== h || g[22] !== y
              ? ((f = (0, n.jsx)(l.ms.Item, {
                  ...i,
                  variant: "detail",
                  tooltipColor: "default",
                  "aria-description": _,
                  tooltipText: h,
                  leftIcon: y,
                })),
                (g[19] = i),
                (g[20] = _),
                (g[21] = h),
                (g[22] = y),
                (g[23] = f))
              : (f = g[23]),
            f
          )
        },
        vb: m,
      },
    )
  },
  zjpG(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      i = a("Uokk")
    a.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            a,
            o,
            l = (0, r.c)(5),
            { className: d } = e
          return (
            l[0] !== d ? ((t = (0, s.A)("last:hidden", d)), (l[0] = d), (l[1] = t)) : (t = l[1]),
            l[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, n.jsx)(i.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (l[2] = a))
              : (a = l[2]),
            l[3] !== t
              ? ((o = (0, n.jsx)("span", { "aria-hidden": !0, className: t, children: a })), (l[3] = t), (l[4] = o))
              : (o = l[4]),
            o
          )
        },
      },
    )
  },
  KMKJ(e, t, a) {
    var n = a("LH8k"),
      r = a("eShZ")
    let s = "dot_resource_access_denied"
    a.d(
      t,
      {},
      {
        O: s,
        x: function (e) {
          let t = e instanceof r.FetchError ? (0, n.d)(e) : null
          return t?.type === s ? t.message : null
        },
      },
    )
  },
  ZoAJ(e, t, a) {
    a.d(
      t,
      {},
      {
        e: function (e) {
          return void 0 !== e.add_device_blocked_reason
            ? e.add_device_blocked_reason
            : !0 === e.local_computer_access_disabled_by_admin
              ? "admin_disabled"
              : null === e.local_computer_access_disabled_by_admin
                ? "check_unavailable"
                : null
        },
      },
    )
  },
  MCPV(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("fd5U"),
      i = a("DV3c"),
      o = a("SFmV")
    a.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            a,
            l,
            d,
            c = (0, r.c)(26),
            {
              leading: u,
              leadingThumbnail: m,
              badge: p,
              compact: h,
              hideStatus: y,
              label: f,
              status: g,
              statusRole: v,
              labelId: x,
              statusId: b,
              actions: _,
              onClick: j,
              renderTrigger: w,
            } = e,
            k = void 0 !== m && m,
            N = void 0 !== h && h,
            I = void 0 !== y && y,
            A = void 0 === v ? "status" : v
          ;(c[0] !== p || c[1] !== u || c[2] !== k
            ? ((t = k
                ? (0, n.jsx)(o.M, { children: u })
                : (0, n.jsx)(i.x.ItemLeading, {
                    variant: "custom",
                    children: (0, n.jsx)(s.o, {
                      badgeEnabled: null != p,
                      color: "offline" === p ? "bg-text-tertiary" : "bg-green",
                      borderColor: "border-surface",
                      position: "bottom-right",
                      children: u,
                    }),
                  })),
              (c[0] = p),
              (c[1] = u),
              (c[2] = k),
              (c[3] = t))
            : (t = c[3]),
            c[4] !== N || c[5] !== I || c[6] !== f || c[7] !== x || c[8] !== g || c[9] !== b || c[10] !== A
              ? ((a = N
                  ? (0, n.jsx)(i.x.ItemLabel, {
                      truncate: !1,
                      children: (0, n.jsxs)("span", {
                        className: "flex min-w-0 flex-col gap-0.5 wrap-anywhere whitespace-normal",
                        children: [
                          (0, n.jsx)("span", { id: x, children: f }),
                          null != g &&
                            (0, n.jsx)("span", {
                              id: b,
                              role: A,
                              className: I ? "sr-only" : "text-xs text-tertiary",
                              children: g,
                            }),
                        ],
                      }),
                    })
                  : (0, n.jsx)(i.x.ItemLabel, {
                      id: x,
                      description: null == g ? null : (0, n.jsx)("span", { id: b, role: A, children: g }),
                      children: f,
                    })),
                (c[4] = N),
                (c[5] = I),
                (c[6] = f),
                (c[7] = x),
                (c[8] = g),
                (c[9] = b),
                (c[10] = A),
                (c[11] = a))
              : (a = c[11]),
            c[12] !== t || c[13] !== a
              ? ((l = (0, n.jsxs)(n.Fragment, { children: [t, a] })), (c[12] = t), (c[13] = a), (c[14] = l))
              : (l = c[14]))
          let C = l,
            M = null != j || null != w,
            S = C
          if (M) {
            let e, t
            c[15] !== C || c[16] !== j
              ? ((e = (0, n.jsx)(i.x.ItemTrigger, { onClick: j, children: C })), (c[15] = C), (c[16] = j), (c[17] = e))
              : (e = c[17])
            let a = e
            ;(c[18] !== w || c[19] !== a ? ((t = w?.(a) ?? a), (c[18] = w), (c[19] = a), (c[20] = t)) : (t = c[20]),
              (S = t))
          }
          let D = !k
          return (
            c[21] !== _ || c[22] !== M || c[23] !== S || c[24] !== D
              ? ((d = (0, n.jsxs)(i.x.Item, {
                  className: "select-none",
                  interactive: M,
                  showChevron: D,
                  children: [S, _],
                })),
                (c[21] = _),
                (c[22] = M),
                (c[23] = S),
                (c[24] = D),
                (c[25] = d))
              : (d = c[25]),
            d
          )
        },
      },
    )
  },
  P29V(e, t, a) {
    a.d(t, { r: () => O })
    var n = a("alUj"),
      r = a("niyd")
    let s = (0, a("xvF4").a)({
      name: "laptop-light-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 1.38623, y: 5.099609, width: 29.22168, height: 21.958984 },
        visualBounds: { x: 1.38623, y: 5.099609, width: 29.22168, height: 21.958984 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.38623, y: 5.099609, width: 29.22168, height: 21.958984 },
        center: { x: 15.99707, y: 16.079101 },
        insets: { top: 5.099609, right: 1.39209, bottom: 4.941407, left: 1.38623 },
        anchors: {
          frame: { x: 16, y: 16 },
          ink: { x: 15.99707, y: 16.079101 },
          foreground: { x: 15.99707, y: 16.079101 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M25 5.1c2.15 0 3.9 1.75 3.9 3.9v11.425c0.95 0 1.7 0.775 1.7 1.725v1.6c0 1.825-1.475 3.3-3.3 3.3h-22.6c-1.825 0-3.325-1.475-3.325-3.3v-1.6c0-0.95 0.775-1.725 1.725-1.725h0v-11.425c0-2.15 1.75-3.9 3.9-3.9h18zM3.175 23.75c0 0.825 0.7 1.5 1.525 1.5h22.6c0.825 0 1.5-0.675 1.5-1.5v-1.525h-25.625v1.525zM7 6.9c-1.15 0-2.1 0.95-2.1 2.1v11.425h22.2v-11.425c0-1.15-0.95-2.1-2.1-2.1h-18z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var i = a("nucZ"),
      o = a("fo2r"),
      l = a("VsZQ"),
      d = a("Uokk"),
      c = a("H5Qk"),
      u = a("AOHi"),
      m = a("ygO2"),
      p = a("fUne"),
      h = a("mUDD"),
      y = a("HOLv"),
      f = a("T1PX"),
      g = a("Glt2"),
      v = a("Te26")
    function x(e) {
      let t,
        a,
        s = (0, r.c)(3),
        { className: i } = e
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)("path", {
              d: "M35 0C54.33 0 70 15.67 70 35C70 54.33 54.33 70 35 70C15.67 70 0 54.33 0 35C0 15.67 15.67 0 35 0ZM35 21.1533C27.3527 21.1533 21.1533 27.3527 21.1533 35C21.1533 42.6473 27.3527 48.8467 35 48.8467C42.6473 48.8467 48.8467 42.6473 48.8467 35C48.8467 27.3527 42.6473 21.1533 35 21.1533Z",
              fill: "currentColor",
            })),
            (s[0] = t))
          : (t = s[0]),
        s[1] !== i
          ? ((a = (0, n.jsx)("svg", { className: i, viewBox: "0 0 70 70", focusable: "false", children: t })),
            (s[1] = i),
            (s[2] = a))
          : (a = s[2]),
        a
      )
    }
    var b = a("OMIV"),
      _ = a("V8uZ"),
      j = a("McR2"),
      w = a("ceT1"),
      k = a("on57"),
      N = a("AApV"),
      I = a("taWv"),
      A = a("eGPX"),
      C = a("yP7T"),
      M = a("zHp1"),
      S = a("Yn57"),
      D = a("Bp0S")
    let z = (0, I.Qt)()
    function q(e) {
      let t = (0, r.c)(3),
        { artwork: a, size: s } = e,
        i = "image" === a.kind && a.src === S,
        l = { 16: "size-4", 20: "size-5", 32: "size-8" }[void 0 === s ? 32 : s],
        d = (0, o.Ul)(A.x)
      if ("snapshot" === a.kind) return (0, n.jsx)(T, { artwork: a, className: l })
      if ("pet" === a.kind) {
        let e,
          r = a.working ? "running" : "idle"
        return (
          t[0] !== d || t[1] !== r
            ? ((e = d ? (0, w._s)(r, !0).frames[0] : void 0), (t[0] = d), (t[1] = r), (t[2] = e))
            : (e = t[2]),
          (0, n.jsx)(D.L, { className: l, source: a, bounds: a.contentBounds, state: r, lookFrame: e })
        )
      }
      return "generated" === a.kind
        ? (0, n.jsx)(C.B, { className: l, seed: a.seed, "aria-hidden": !0 })
        : (0, n.jsx)("img", {
            className: (0, k.A)(
              "object-contain",
              l,
              i && "brightness-75",
              a.monochrome && "rounded-full brightness-0 dark:invert",
            ),
            src: a.src,
            alt: "",
            "aria-hidden": !0,
            draggable: !1,
          })
    }
    function T(e) {
      let t,
        a,
        s,
        i,
        o,
        l,
        d = (0, r.c)(17),
        { artwork: c, className: u } = e,
        m = null == c.inlineSrc
      d[0] !== m ? ((t = { enabled: m }), (d[0] = m), (d[1] = t)) : (t = d[1])
      let { src: p, isError: h } = (0, M.vM)(c.assetPointer, z, t),
        y = c.inlineSrc ?? p,
        [f, g] = (0, N.useState)(null),
        [v, x] = (0, N.useState)(null)
      d[2] !== u ? ((a = (0, k.A)("object-contain", u)), (d[2] = u), (d[3] = a)) : (a = d[3])
      let b = (null == c.inlineSrc && h) || (null != y && y === v) ? c.fallbackSrc : (f ?? c.fallbackSrc)
      return (
        d[4] !== f
          ? ((s = () => {
              ;(x(f), g(null))
            }),
            (d[4] = f),
            (d[5] = s))
          : (s = d[5]),
        d[6] !== a || d[7] !== b || d[8] !== s
          ? ((i = (0, n.jsx)("img", { className: a, src: b, alt: "", "aria-hidden": !0, draggable: !1, onError: s })),
            (d[6] = a),
            (d[7] = b),
            (d[8] = s),
            (d[9] = i))
          : (i = d[9]),
        d[10] !== v || d[11] !== f || d[12] !== y
          ? ((o =
              null != y && y !== f && y !== v
                ? (0, n.jsx)("img", {
                    src: y,
                    alt: "",
                    "aria-hidden": !0,
                    hidden: !0,
                    onLoad: () => g(y),
                    onError: () => x(y),
                  })
                : null),
            (d[10] = v),
            (d[11] = f),
            (d[12] = y),
            (d[13] = o))
          : (o = d[13]),
        d[14] !== i || d[15] !== o
          ? ((l = (0, n.jsxs)(n.Fragment, { children: [i, o] })), (d[14] = i), (d[15] = o), (d[16] = l))
          : (l = d[16]),
        l
      )
    }
    var U = a("q3j5"),
      R = a("TYK1"),
      B = a("co8k")
    function O(e) {
      let t,
        a,
        s,
        i,
        o,
        d = (0, r.c)(33),
        {
          conversationId: c,
          computerName: m,
          renderConfirmation: h,
          dotColor: y,
          connected: f,
          state: g,
          onStateChange: v,
          onChange: x,
          connectDisabled: b,
          onSuccess: _,
          triggerContent: j,
          contentProps: w,
        } = e,
        k = void 0 !== b && b,
        N = (0, l.A)(),
        I = g?.phase === "pending"
      d[0] !== k || d[1] !== N || d[2] !== x || d[3] !== v || d[4] !== _ || d[5] !== g
        ? ((t = async function () {
            if (g?.phase !== "confirm" || (g.connected && k)) return
            let e = g.connected
            v({ phase: "pending", connected: e })
            try {
              await x(e)
            } catch (t) {
              v({
                phase: "failed",
                connected: e,
                error: (0, u.LH)(
                  t,
                  N.formatMessage({
                    id: "restricted.aeon.desktopConnection.changeUnconfirmed",
                    defaultMessage: "Close this window to check your computer\u2019s access, then try again if needed",
                  }),
                ),
              })
              return
            }
            ;(v(null), _?.(e))
          }),
          (d[0] = k),
          (d[1] = N),
          (d[2] = x),
          (d[3] = v),
          (d[4] = _),
          (d[5] = g),
          (d[6] = t))
        : (t = d[6])
      let A = t
      d[7] !== A || d[8] !== h || d[9] !== g?.phase
        ? ((a = g?.phase === "confirm" ? h?.(() => void A()) : void 0),
          (d[7] = A),
          (d[8] = h),
          (d[9] = g?.phase),
          (d[10] = a))
        : (a = d[10])
      let C = a,
        M = null != g
      d[11] !== f || d[12] !== v || d[13] !== I
        ? ((s = (e) => {
            I || v(e ? { phase: "confirm", connected: f } : null)
          }),
          (d[11] = f),
          (d[12] = v),
          (d[13] = I),
          (d[14] = s))
        : (s = d[14])
      let S = null != C,
        D = C ? "default" : "narrow",
        z = C ? "default" : "centeredText"
      return (
        d[15] !== m ||
        d[16] !== C ||
        d[17] !== k ||
        d[18] !== c ||
        d[19] !== y ||
        d[20] !== A ||
        d[21] !== v ||
        d[22] !== g
          ? ((i =
              C ??
              (null != g &&
                (0, n.jsx)(E, {
                  conversationId: c,
                  computerName: m,
                  dotColor: y,
                  state: g,
                  disabled: k && g.connected,
                  onClose: () => v(null),
                  onConfirm: () => void A(),
                }))),
            (d[15] = m),
            (d[16] = C),
            (d[17] = k),
            (d[18] = c),
            (d[19] = y),
            (d[20] = A),
            (d[21] = v),
            (d[22] = g),
            (d[23] = i))
          : (i = d[23]),
        d[24] !== w ||
        d[25] !== M ||
        d[26] !== s ||
        d[27] !== S ||
        d[28] !== D ||
        d[29] !== z ||
        d[30] !== i ||
        d[31] !== j
          ? ((o = (0, n.jsx)(p.lG, {
              open: M,
              contentProps: w,
              onOpenChange: s,
              triggerContent: j,
              showDialogClose: S,
              size: D,
              variant: z,
              children: i,
            })),
            (d[24] = w),
            (d[25] = M),
            (d[26] = s),
            (d[27] = S),
            (d[28] = D),
            (d[29] = z),
            (d[30] = i),
            (d[31] = j),
            (d[32] = o))
          : (o = d[32]),
        o
      )
    }
    function E(e) {
      let t,
        a,
        l,
        c,
        u,
        j,
        w,
        k,
        N,
        I,
        A,
        C,
        M,
        S,
        D,
        z,
        q,
        T,
        O,
        E,
        F,
        L,
        G,
        Q,
        W,
        Z = (0, r.c)(86),
        { conversationId: H, computerName: X, dotColor: J, state: Y, disabled: ee, onClose: et, onConfirm: ea } = e,
        en = void 0 !== ee && ee,
        { data: er } = (0, o._U)(R.cloudAeonByThreadId$, H),
        es = (0, o.Ul)(v.Gb),
        ei = (0, o._U)(b.JW, B.T1),
        eo = (0, f.I)(),
        el = "confirm" === Y.phase,
        ed = "pending" === Y.phase,
        ec = Y.connected || "failed" === Y.phase ? 0 : 1,
        eu = +!!Y.connected,
        em = ed ? eu : ec,
        ep = 0.15 * !eo,
        eh = ed && !eo ? 2 : 0,
        ey = ed && Y.connected && !eo
      ;(Z[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = [0, 1, 2, 3, 4]), (Z[0] = t)) : (t = Z[0]),
        Z[1] !== ep || Z[2] !== ec || Z[3] !== em || Z[4] !== Y.connected || Z[5] !== eh
          ? ((a = (0, n.jsx)("div", {
              className: "flex items-center gap-1",
              children: t.map((e) =>
                (0, n.jsx)(
                  "span",
                  {
                    className: "relative h-0.5 w-1.5 bg-text/15",
                    children: (0, n.jsx)(i.P.span, {
                      className: "absolute inset-0 bg-current",
                      initial: { opacity: ec },
                      animate: { opacity: em },
                      transition: { duration: ep, delay: (Y.connected ? e + 1 : 5 - e) * eh, ease: _.Wu },
                    }),
                  },
                  e,
                ),
              ),
            })),
            (Z[1] = ep),
            (Z[2] = ec),
            (Z[3] = em),
            (Z[4] = Y.connected),
            (Z[5] = eh),
            (Z[6] = a))
          : (a = Z[6]),
        Z[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(y.I, { asset: s, className: "text-text/15" })), (Z[7] = l))
          : (l = Z[7]),
        Z[8] !== ec ? ((c = { opacity: ec }), (Z[8] = ec), (Z[9] = c)) : (c = Z[9]),
        Z[10] !== em ? ((u = { opacity: em }), (Z[10] = em), (Z[11] = u)) : (u = Z[11]))
      let ef = (Y.connected ? 5 : 2) * eh
      ;(Z[12] !== ep || Z[13] !== ef
        ? ((j = { duration: ep, delay: ef, ease: _.Wu }), (Z[12] = ep), (Z[13] = ef), (Z[14] = j))
        : (j = Z[14]),
        Z[15] !== ey ? ((w = ey ? [1, 1, 0, 0] : 1), (Z[15] = ey), (Z[16] = w)) : (w = Z[16]),
        Z[17] !== w ? ((k = { opacity: w }), (Z[17] = w), (Z[18] = k)) : (k = Z[18]),
        Z[19] !== ey || Z[20] !== eh
          ? ((N = ey ? { delay: 5 * eh, duration: 2, times: [0, 0.5, 0.5, 1], repeat: 1 / 0 } : { duration: 0 }),
            (Z[19] = ey),
            (Z[20] = eh),
            (Z[21] = N))
          : (N = Z[21]),
        Z[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, n.jsx)(y.I, { asset: s })), (Z[22] = I))
          : (I = Z[22]),
        Z[23] !== k || Z[24] !== N
          ? ((A = (0, n.jsx)(i.P.span, { className: "flex", animate: k, transition: N, children: I })),
            (Z[23] = k),
            (Z[24] = N),
            (Z[25] = A))
          : (A = Z[25]),
        Z[26] !== A || Z[27] !== c || Z[28] !== u || Z[29] !== j
          ? ((C = (0, n.jsxs)("span", {
              className: "relative flex",
              children: [
                l,
                (0, n.jsx)(i.P.span, {
                  className: "absolute inset-0",
                  initial: c,
                  animate: u,
                  transition: j,
                  children: A,
                }),
              ],
            })),
            (Z[26] = A),
            (Z[27] = c),
            (Z[28] = u),
            (Z[29] = j),
            (Z[30] = C))
          : (C = Z[30]),
        Z[31] !== C || Z[32] !== a
          ? ((M = (0, n.jsxs)(n.Fragment, { children: [a, C] })), (Z[31] = C), (Z[32] = a), (Z[33] = M))
          : (M = Z[33]))
      let eg = M
      ;(Z[34] !== ea
        ? ((S = (e) => {
            ;(e.preventDefault(), ea())
          }),
          (Z[34] = ea),
          (Z[35] = S))
        : (S = Z[35]),
        Z[36] !== eg || Z[37] !== H || Z[38] !== es || Z[39] !== J || Z[40] !== Y.connected || Z[41] !== Y.phase
          ? ((D = (0, n.jsx)(h.OO, {
              className: "items-center",
              children:
                null == J
                  ? (0, n.jsx)(K, { conversationId: H, children: eg }, `${Y.phase}-${Y.connected}`)
                  : (0, n.jsxs)(
                      "div",
                      {
                        className: "flex items-center gap-1",
                        style: { color: J },
                        "aria-hidden": !0,
                        children: [
                          es
                            ? (0, n.jsx)(g.U, { className: "size-8", active: !1 })
                            : (0, n.jsx)(x, { className: "size-8" }),
                          eg,
                        ],
                      },
                      `${Y.phase}-${Y.connected}`,
                    ),
            })),
            (Z[36] = eg),
            (Z[37] = H),
            (Z[38] = es),
            (Z[39] = J),
            (Z[40] = Y.connected),
            (Z[41] = Y.phase),
            (Z[42] = D))
          : (D = Z[42]))
      let ev = "failed" === Y.phase ? "alert" : "status",
        ex = V[Y.phase],
        eb = !!X
      ;(Z[43] !== X || Z[44] !== Y.connected || Z[45] !== eb
        ? ((z = { connected: Y.connected, hasComputerName: eb, computerName: X }),
          (Z[43] = X),
          (Z[44] = Y.connected),
          (Z[45] = eb),
          (Z[46] = z))
        : (z = Z[46]),
        Z[47] !== ex || Z[48] !== z
          ? ((q = (0, n.jsx)(p.L3, { children: (0, n.jsx)(d.A, { ...ex, values: z }) })),
            (Z[47] = ex),
            (Z[48] = z),
            (Z[49] = q))
          : (q = Z[49]))
      let e_ = "failed" === Y.phase && Y.error
      return (
        Z[50] !== X || Z[51] !== el || Z[52] !== ei || Z[53] !== er?.display_name || Z[54] !== Y.connected
          ? ((T =
              el &&
              Y.connected &&
              ei &&
              (0, n.jsx)(d.A, {
                id: "restricted.aeon.desktopConnection.confirmAdditionalDescription.dot",
                defaultMessage:
                  "Allow {hasOrbitName, select, true {{orbitName}} other {your {dot}}} to access files and work on {hasComputerName, select, true {<computer>{computerName}</computer>} other {this computer}}. This access applies anywhere you can message {hasOrbitName, select, true {{orbitName}} other {your {dot}}}",
                values: {
                  dot: "dot",
                  orbitName: er?.display_name,
                  hasOrbitName: !(0, U.x)(er?.display_name),
                  hasComputerName: !!X,
                  computerName: X,
                  computer: $,
                },
              })),
            (Z[50] = X),
            (Z[51] = el),
            (Z[52] = ei),
            (Z[53] = er?.display_name),
            (Z[54] = Y.connected),
            (Z[55] = T))
          : (T = Z[55]),
        Z[56] !== X || Z[57] !== el || Z[58] !== ei || Z[59] !== er?.display_name || Z[60] !== Y.connected
          ? ((O =
              el &&
              (!Y.connected || !ei) &&
              (0, n.jsx)(d.A, {
                id: "restricted.aeon.desktopConnection.confirmReplacementDescription.dot",
                defaultMessage:
                  "{connected, select, true {Allow {hasOrbitName, select, true {{orbitName}} other {your dot}} to access files and work on {hasComputerName, select, true {<computer>{computerName}</computer>} other {this computer}}. Any other desktop connected to {hasOrbitName, select, true {{orbitName}} other {your dot}} will be disconnected. This access applies anywhere you can message {hasOrbitName, select, true {{orbitName}} other {your dot}}} other {{hasOrbitName, select, true {{orbitName}} other {Your dot}} will no longer be able to access files or work on {hasComputerName, select, true {<computer>{computerName}</computer>} other {this computer}}}}",
                values: {
                  connected: Y.connected,
                  orbitName: er?.display_name,
                  hasOrbitName: !(0, U.x)(er?.display_name),
                  hasComputerName: !!X,
                  computerName: X,
                  computer: P,
                },
              })),
            (Z[56] = X),
            (Z[57] = el),
            (Z[58] = ei),
            (Z[59] = er?.display_name),
            (Z[60] = Y.connected),
            (Z[61] = O))
          : (O = Z[61]),
        Z[62] !== ed
          ? ((E =
              ed &&
              (0, n.jsx)(d.A, {
                id: "restricted.aeon.desktopConnection.progressDescription",
                defaultMessage: "This may take a few seconds",
              })),
            (Z[62] = ed),
            (Z[63] = E))
          : (E = Z[63]),
        Z[64] !== e_ || Z[65] !== T || Z[66] !== O || Z[67] !== E
          ? ((F = (0, n.jsxs)(p.rr, { className: "wrap-anywhere select-text", children: [e_, T, O, E] })),
            (Z[64] = e_),
            (Z[65] = T),
            (Z[66] = O),
            (Z[67] = E),
            (Z[68] = F))
          : (F = Z[68]),
        Z[69] !== q || Z[70] !== F
          ? ((L = (0, n.jsx)(h.c7, { titleSize: "base", subtitleSize: "sm", title: q, subtitle: F })),
            (Z[69] = q),
            (Z[70] = F),
            (Z[71] = L))
          : (L = Z[71]),
        Z[72] !== ev || Z[73] !== L
          ? ((G = (0, n.jsx)(h.OO, { spacing: "large", children: (0, n.jsx)("div", { role: ev, children: L }) })),
            (Z[72] = ev),
            (Z[73] = L),
            (Z[74] = G))
          : (G = Z[74]),
        Z[75] !== el || Z[76] !== en || Z[77] !== et || Z[78] !== ed || Z[79] !== Y.connected
          ? ((Q =
              !ed &&
              (0, n.jsx)(h.OO, {
                spacing: "large",
                children: (0, n.jsxs)(h.Es, {
                  children: [
                    el &&
                      (0, n.jsx)(m.$, {
                        className: "flex-1 justify-center",
                        color: "outlineGhost",
                        size: "dialogAction",
                        radius: "full",
                        autoFocus: !0,
                        onClick: et,
                        children: (0, n.jsx)(d.A, {
                          id: "restricted.aeon.desktopConnection.cancel",
                          defaultMessage: "Cancel",
                        }),
                      }),
                    (0, n.jsx)(m.$, {
                      className: "flex-1 justify-center",
                      color: "primary",
                      size: "dialogAction",
                      radius: "full",
                      type: el ? "submit" : "button",
                      autoFocus: !el,
                      disabled: el && en,
                      onClick: el ? void 0 : et,
                      children: el
                        ? (0, n.jsx)(d.A, {
                            id: "restricted.aeon.desktopConnection.confirmConnection",
                            defaultMessage: "{connected, select, true {Allow access} other {Revoke access}}",
                            values: { connected: Y.connected },
                          })
                        : (0, n.jsx)(d.A, { id: "restricted.aeon.desktopConnection.close", defaultMessage: "Close" }),
                    }),
                  ],
                }),
              })),
            (Z[75] = el),
            (Z[76] = en),
            (Z[77] = et),
            (Z[78] = ed),
            (Z[79] = Y.connected),
            (Z[80] = Q))
          : (Q = Z[80]),
        Z[81] !== S || Z[82] !== D || Z[83] !== G || Z[84] !== Q
          ? ((W = (0, n.jsxs)(h.R4, {
              as: "form",
              className: "items-center text-center select-none",
              size: "viewport",
              onSubmit: S,
              children: [D, G, Q],
            })),
            (Z[81] = S),
            (Z[82] = D),
            (Z[83] = G),
            (Z[84] = Q),
            (Z[85] = W))
          : (W = Z[85]),
        W
      )
    }
    function P(e) {
      return (0, n.jsx)("bdi", { className: "inline-block max-w-full align-bottom", children: e }, "computer")
    }
    function $(e) {
      return (0, n.jsx)("bdi", { className: "inline-block max-w-full align-bottom", children: e }, "computer")
    }
    function K(e) {
      let t,
        a,
        s,
        i,
        l = (0, r.c)(10),
        { conversationId: d, children: c } = e,
        u = (0, o._U)(j.i1, d)
      return (
        l[0] !== u ? ((t = (0, j.ut)(u)), (l[0] = u), (l[1] = t)) : (t = l[1]),
        l[2] !== t ? ((a = { color: t }), (l[2] = t), (l[3] = a)) : (a = l[3]),
        l[4] !== u ? ((s = (0, n.jsx)(q, { artwork: u })), (l[4] = u), (l[5] = s)) : (s = l[5]),
        l[6] !== c || l[7] !== a || l[8] !== s
          ? ((i = (0, n.jsxs)("div", {
              className: "flex items-center gap-1",
              style: a,
              "aria-hidden": !0,
              children: [s, c],
            })),
            (l[6] = c),
            (l[7] = a),
            (l[8] = s),
            (l[9] = i))
          : (i = l[9]),
        i
      )
    }
    let V = (0, c.YK)({
      confirm: {
        id: "restricted.aeon.desktopConnection.confirmConnectionTitle",
        defaultMessage:
          "{connected, select, true {Allow access to this computer?} other {Revoke access to your computer?}}",
      },
      pending: {
        id: "restricted.aeon.desktopConnection.progressTitleWithComputer",
        defaultMessage:
          "{connected, select, true {{hasComputerName, select, true {Connecting {computerName}} other {Connecting this computer}}} other {{hasComputerName, select, true {Disconnecting {computerName}} other {Disconnecting this computer}}}}",
      },
      failed: {
        id: "restricted.aeon.desktopConnection.failureTitle",
        defaultMessage:
          "{connected, select, true {Couldn\u2019t finish connecting} other {Couldn\u2019t finish disconnecting}}",
      },
    })
  },
  co8k(e, t, a) {
    a.d(t, {
      aj: () => k,
      T1: () => N,
      iq: () => I,
      JF: () => E,
      zl: () => M,
      MQ: () => q,
      Un: () => B,
      ih: () => T,
      Bq: () => D,
      e2: () => S,
      Xh: () => U,
      ok: () => O,
    })
    var n = a("fo2r"),
      r = a("Biv6"),
      s = a("SPnB"),
      i = a("pio6"),
      o = a("Kwur"),
      l = a("TrP8"),
      d = a("svjy"),
      c = a("OWtl"),
      u = a("OMIV"),
      m = a("Hrc4"),
      p = a("MtDh"),
      h = a("kzhd"),
      y = a("TjnS"),
      f = a("TYK1"),
      g = a("ZoAJ"),
      v = a("PFjh")
    a("fVOX")
    var x = a("WFY2"),
      b = a("eShZ")
    class _ {
      scope
      operation
      conversationId
      environmentId
      constructor(e, t, a, n) {
        ;((this.scope = e), (this.operation = t), (this.conversationId = a), (this.environmentId = n))
      }
      async measure(e, t, a) {
        let n,
          r = performance.now(),
          s = "success"
        this.record(e, "started")
        try {
          let e = await t()
          return ((s = a?.(e) ?? "success"), e)
        } catch (e) {
          throw (
            (s = e instanceof Error && "AbortError" === e.name ? "cancelled" : "error"),
            (n = e instanceof b.FetchError ? e.status : void 0),
            e
          )
        } finally {
          let t = performance.now() - r
          this.record(e, s, t, n)
        }
      }
      record(e, t, a, n) {
        try {
          let r = this.scope.get(v.T$),
            s = { operation: this.operation, stage: e }
          if (
            (null == a
              ? r.count("orbit_computers", "stage_started", s)
              : (r.count("orbit_computers", "stage_completed", { ...s, outcome: t }),
                r.hist("orbit_computers", "stage_duration_ms", { ...s, outcome: t }, a)),
            "list" === this.operation && ("success" === t || "started" === t))
          )
            return
          let i = {
            event: "orbit.computer.stage",
            operation: this.operation,
            stage: e,
            outcome: t,
            durationMs: a,
            httpStatus: n,
          }
          x.v.info("Orbit computer stage", {
            safe: i,
            sensitive: { conversationId: this.conversationId, environmentId: this.environmentId },
          })
        } catch {}
      }
    }
    function j(e) {
      return "user" === e.kind && null != e.environment_id
    }
    function w(e, t) {
      return t?.installationId != null && "app_connection" === e.computer_type && e.installation_id === t.installationId
    }
    let k = "codex_aeon_executors_testing_allowlist",
      N = "2798301859",
      I = "3033049454"
    async function A(e, t, a) {
      let n = await e.query.getOrFetch(f.cloudAeonByThreadId$, t)
      if (!(0, f.h2)(n, t)) return null
      let r = new _(e, "list", t),
        s = await r.measure("request", () =>
          o.Request.safeGet("/tbo/{tbo_id}/computers", {
            parameters: { path: { tbo_id: n.id }, query: { expected_thread_id: t } },
            signal: a,
          }),
        )
      return s.thread_id === t ? { dotId: n.id, computers: s } : null
    }
    function C(e, t) {
      if (e?.enabled !== !0 || t?.local_computer_access_disabled_by_admin !== !1 || null != (0, g.e)(t)) return !1
      let a = t.computers.find((t) => j(t) && t.environment_id === e.environmentId)
      return a?.kind !== "user" || (null != a.is_attached && (!e.ready || "offline" === a.status))
    }
    let M = (0, n.vU)(c.u, (e, { get: t, scope: a }) => {
      let n = t(s.chatGptAuthenticatedAccountId$),
        o = t(s.chatGptAuthenticatedUserId$),
        { data: l } = t(i.cH),
        d = t(u.JW, I),
        c = ["orbit-computers", n, o, e, l?.environmentId, l?.ready, ...(d ? [t(r.hU, e), t(r.SG, e), t(r.VY, e)] : [])]
      return {
        enabled: null != n && null != o,
        queryKey: c,
        queryFn: async ({ signal: t }) => {
          let n = await A(a, e, t),
            r = n?.computers ?? null
          return (
            t.aborted ||
              null == r ||
              (function (e, t, a) {
                try {
                  let n = e.get(v.T$)
                  for (let e of t.computers) {
                    if ("user" !== e.kind) continue
                    let r = e.is_attached ? "attached" : "detached"
                    n.count("orbit_computers", "availability_observed", {
                      status: e.status,
                      attachment: null == e.is_attached ? "unknown" : r,
                    })
                    let s =
                      a?.thread_id === t.thread_id
                        ? a.computers.find((t) => t.environment_id === e.environment_id)
                        : void 0
                    if (e.is_attached && s?.kind === "user" && s.is_attached && s.status !== e.status) {
                      let a = {
                        event: "orbit.computer.availability_changed",
                        from_status: s.status,
                        to_status: e.status,
                      }
                      ;(n.count("orbit_computers", "availability_changed", {
                        from_status: s.status,
                        to_status: e.status,
                      }),
                        x.v.info("Orbit computer availability changed", {
                          safe: a,
                          sensitive: { conversationId: t.thread_id, environmentId: e.environment_id },
                        }))
                    }
                  }
                } catch {}
              })(a, r, a.queryClient.getQueryData(c)),
            r
          )
        },
        staleTime: 0,
        refetchOnMount: !0,
      }
    })
    async function S(e, t) {
      let a = (0, l.sb)()
      if (null == a) throw Error("Local computer is unavailable")
      ;(await a.setDisplayName(t),
        e.queryClient.invalidateQueries({
          queryKey: ["orbit-computers", e.get(s.chatGptAuthenticatedAccountId$), e.get(s.chatGptAuthenticatedUserId$)],
        }))
    }
    async function D(e, t) {
      let a = (0, l.sb)()
      if (null == a) throw Error("Local computer is unavailable")
      try {
        await a.registerThisMacSeparately(t)
      } finally {
        e.query.invalidate(i.cH)
      }
    }
    let z = (0, n.i1)(c.u, ({ conversationId: e, selection: t }, { get: a }) => {
        let n,
          r,
          { data: s, isError: o, isPending: l } = a(i.cH),
          { data: c, isError: u, isLoading: m } = a(M, e),
          p = s?.environmentId,
          h = c?.local_computer_access_disabled_by_admin,
          y = c?.computers.filter(j),
          f = y ?? [],
          v = f.find((e) => e.environment_id === p) ?? f.find((e) => w(e, s)),
          x = "local" === t ? v : (f.find((e) => e.is_attached) ?? v ?? f[0]),
          b = null == x || x === v,
          _ = b && null != c && (null == x || x.environment_id !== p),
          k = _ ? void 0 : (x?.is_attached ?? void 0),
          N = m || (l && (b || !k)),
          I = (b && o) || u || null == x || null == k
        return (
          (n = N
            ? "loading"
            : I
              ? "unknown"
              : (b && s?.ready === !1) || "offline" === x.status
                ? "offline"
                : "connected" === x.status
                  ? "connected"
                  : "unknown"),
          b &&
            (null != c || u) &&
            !0 !== h &&
            ("unknown" === n || "offline" === n) &&
            (r = !u && C(s, c) && (_ || "offline" === n) ? "reconnect" : "refresh"),
          {
            registrationMissing: _,
            recovery: r,
            localEnvironmentId: p,
            separableInstallationId: s?.canRegisterSeparately === !0 ? s.installationId : null,
            environmentId: _ ? void 0 : (x?.environment_id ?? p),
            computerName: x?.display_name ?? null,
            computers: u ? void 0 : y,
            attached: k,
            canDelete: !u && !_ && x?.can_delete === !0,
            connectionStatus: n,
            addDeviceBlockedReason: null == c ? void 0 : (0, g.e)(c),
            disabled:
              N ||
              I ||
              (!k && ("connected" !== n || !0 === h || null === h)) ||
              !(k ? x.can_disconnect : x.can_connect),
            error:
              (b ? s?.error : null) ??
              (u && null == c
                ? a(d.g).formatMessage(
                    {
                      id: "restricted.aeon.desktopConnection.environmentsUnavailable.productName",
                      defaultMessage: "Could not load your {dot}\u2019s computers",
                      description:
                        "Error when the agent's existing computers cannot be loaded before changing its desktop connection. dot is a common noun for the agent and must remain untranslated.",
                    },
                    { dot: "dot" },
                  )
                : null),
          }
        )
      }),
      q = (0, n.i1)(c.u, (e, { get: t }) => t(z, { conversationId: e, selection: "local" })),
      T = (0, n.i1)(c.u, (e, { get: t }) => t(z, { conversationId: e, selection: "attached" })),
      U = (0, n.c4)(c.u, (e, { get: t, scope: a }) => {
        let n = t(s.chatGptAuthenticatedAccountId$),
          r = t(s.o8)
        return {
          mutationKey: ["orbit-reconnect-local-computer", n, r, e],
          networkMode: "always",
          mutationFn: async () => {
            let t = (0, l.sb)(),
              o = () => a.get(s.chatGptAuthenticatedAccountId$) === n && a.get(s.o8) === r
            if (null != t && null != n && null != r && o())
              try {
                let s = await A(a, e),
                  i = await t.getState()
                if (null == s || !o() || !C(i, s.computers)) return
                let l = await (0, h.pd)(e, void 0, n),
                  d = a.query.getData(f.cloudAeonByThreadId$, e)
                o() &&
                  l?.status === "active" &&
                  d?.status === "active" &&
                  (0, y.nI)(l, s.dotId, e) &&
                  (0, y.nI)(d, s.dotId, e) &&
                  (await t.reconnect(n, r))
              } finally {
                if ((o() && (await a.get(i.cH).refetch()), o())) {
                  let t = a.get(M, e)
                  ;(t.isFetching && (await t.refetch({ cancelRefetch: !1 })),
                    o() && (await a.get(M, e).refetch({ cancelRefetch: !1, throwOnError: !0 })))
                }
              }
          },
          retry: !1,
        }
      })
    function R(e) {
      return !0 === e.is_attached && !0 === e.can_disconnect
    }
    let B = (0, n.i1)(c.u, (e, { get: t }) => {
      let { data: a } = t(i.cH),
        { data: n, isError: r } = t(M, e),
        s = null != (0, l.sb)() && a?.environmentId == null
      if (s && (a?.installationId == null || r)) return
      let o = t(u.JW, N)
      return n?.computers.flatMap((e) =>
        j(e) &&
        (o || e.is_attached) &&
        e.environment_id !== a?.environmentId &&
        !w(e, a) &&
        (!s || ("app_connection" === e.computer_type && null != e.installation_id && R(e)))
          ? [
              {
                environmentId: e.environment_id,
                computerName: e.display_name,
                computerType: e.computer_type,
                attached: e.is_attached ?? void 0,
                canUseForTasks: e.can_use_for_tasks,
                revokeOnly: s,
                canDelete: !r && !0 === e.can_delete,
                connectionStatus: r ? "unknown" : e.status,
                disabled: r || !R(e),
                addDeviceBlockedReason: (0, g.e)(n),
              },
            ]
          : [],
      )
    })
    async function O(e, t, a, n) {
      let r = e.get(u.JW, N),
        i = new _(e, n ? "connect" : "disconnect", t, a)
      await i.measure("operation", async () => {
        let l = ["orbit-computers", e.get(s.chatGptAuthenticatedAccountId$), e.get(s.chatGptAuthenticatedUserId$), t],
          c = await i.measure("resolve_orbit", () => e.query.getOrFetch(f.cloudAeonByThreadId$, t))
        if (!(0, f.h2)(c, t))
          throw Error(
            e
              .get(d.g)
              .formatMessage(
                {
                  id: "restricted.aeon.desktopConnection.environmentsUnavailable.productName",
                  defaultMessage: "Could not load your {dot}\u2019s computers",
                  description:
                    "Error when the agent's existing computers cannot be loaded before changing its desktop connection. dot is a common noun for the agent and must remain untranslated.",
                },
                { dot: "dot" },
              ),
          )
        await e.queryClient.cancelQueries({ queryKey: l })
        try {
          await (0, p._P)(t, async () => {
            let s = (0, p.VJ)(t)
            return (
              await i.measure("request", () =>
                n
                  ? o.Request.safePost(
                      r
                        ? "/tbo/{tbo_id}/computers/{environment_id}/connect"
                        : "/tbo/{tbo_id}/computers/{environment_id}/connect-and-replace",
                      {
                        parameters: { path: { tbo_id: c.id, environment_id: a }, query: { expected_thread_id: t } },
                        retry: !1,
                      },
                    )
                  : o.Request.safePost("/tbo/{tbo_id}/computers/{environment_id}/disconnect", {
                      parameters: { path: { tbo_id: c.id, environment_id: a }, query: { expected_thread_id: t } },
                      retry: !1,
                    }),
              ),
              await e.queryClient.cancelQueries({ queryKey: l }),
              e.queryClient.setQueriesData({ queryKey: l }, (e) =>
                null == e
                  ? e
                  : {
                      ...e,
                      computers: e.computers.map((e) =>
                        "user" !== e.kind
                          ? e
                          : e.environment_id === a
                            ? { ...e, is_attached: n }
                            : n && !r
                              ? { ...e, is_attached: !1 }
                              : e,
                      ),
                    },
              ),
              s &&
              (await i.measure(
                "reconcile",
                () => (0, m.oS)(e, t),
                (e) => (null == e ? "unconfirmed" : "success"),
              )) !== !1
                ? null
                : void 0
            )
          })
        } catch (t) {
          throw (await e.queryClient.invalidateQueries({ queryKey: l }), t)
        }
        e.queryClient.invalidateQueries({ queryKey: l })
      })
    }
    async function E(e, t) {
      let a = e.get(s.chatGptAuthenticatedAccountId$),
        n = e.get(s.chatGptAuthenticatedUserId$),
        r = [
          ["orbit-computers", a, n],
          ["personal-orbit-computers", a, n],
        ]
      await Promise.all(r.map((t) => e.queryClient.cancelQueries({ queryKey: t })))
      try {
        if (!(0, s.MI)(e, { accountId: a, userId: n }))
          throw Error("The signed-in identity changed before computer deletion")
        for (let a of (await o.Request.safeDelete("/computers/{environment_id}", {
          parameters: { path: { environment_id: t } },
          retry: !1,
        }),
        await Promise.all(r.map((t) => e.queryClient.cancelQueries({ queryKey: t }))),
        r))
          e.queryClient.setQueriesData({ queryKey: a }, (e) =>
            null == e
              ? e
              : {
                  ...e,
                  primary_computer_installation_id: e.computers.some(
                    (a) =>
                      "user" === a.kind &&
                      a.environment_id === t &&
                      null != a.installation_id &&
                      a.installation_id === e.primary_computer_installation_id,
                  )
                    ? null
                    : e.primary_computer_installation_id,
                  applied_primary_environment_id:
                    e.applied_primary_environment_id === t ? null : e.applied_primary_environment_id,
                  computers: e.computers.filter((e) => e.environment_id !== t),
                },
          )
      } finally {
        for (let t of r) e.queryClient.invalidateQueries({ queryKey: t })
        e.queryClient.invalidateQueries({ queryKey: ["browser-environments", a, n] })
      }
    }
  },
  aaKh(e, t, a) {
    var n = a("meUz"),
      r = a("Kwur"),
      s = a("rvFo"),
      i = a("ZoAJ")
    a.d(
      t,
      {},
      {
        V: function (e, t, a, o, l = !0) {
          return {
            enabled: l,
            queryKey: ["shared-dot-devices", e, t, a, o],
            staleTime: s.D.ONE_MINUTE,
            refetchOnMount: !0,
            queryFn: ({ signal: s }) =>
              r.Request.safeGet("/tbo/{tbo_id}/computers", {
                expectedIdentity: { accountId: e, userId: t },
                additionalHeaders: { [n.zBc]: e },
                signal: s,
                parameters: { path: { tbo_id: a }, query: { include_cloud: !1, include_shareable_computers: o } },
              }),
            select: (e) => ({
              addDeviceBlockedReason: (0, i.e)(e),
              shareEligibilityEnabled: !0 === e.share_eligibility_enabled,
              devices: e.computers.filter((e) => "user" === e.kind && null != e.environment_id),
            }),
            retry: !1,
          }
        },
        d: function (e, t, a) {
          return ["shared-dot-computer-eligibility", e, t, a]
        },
      },
    )
  },
  a61m(e, t, a) {
    a.d(t, { M: () => O })
    var n = a("alUj"),
      r = a("niyd"),
      s = a("V6y6"),
      i = a("Qj3r"),
      o = a("KUdL"),
      l = a.n(o),
      d = a("fo2r"),
      c = a("meUz"),
      u = a("AApV"),
      m = a("H5Qk"),
      p = a("VsZQ"),
      h = a("Uokk"),
      y = a("h6fL"),
      f = a("AOHi"),
      g = a("Kwur"),
      v = a("Uj87"),
      x = a("MM0V"),
      b = a("MrQ5")
    a("Lhpx")
    var _ = a("bVeK"),
      j = a("TjnS"),
      w = a("OWtl"),
      k = a("ZEx5"),
      N = a("DV3c"),
      I = a("rvFo"),
      A = a("MCPV"),
      C = a("P29V"),
      M = a("ygO2"),
      S = a("fUne"),
      D = a("mUDD")
    function z(e) {
      let t,
        a,
        s,
        i,
        o,
        l,
        d,
        c,
        u,
        m,
        p = (0, r.c)(20),
        { computerName: y, dotName: f, onCancel: g, onShare: v } = e,
        b = !!f
      return (
        p[0] !== y || p[1] !== f || p[2] !== b
          ? ((t = (0, n.jsx)(D.c7, {
              className: "pe-7",
              titleSize: "lg",
              title: (0, n.jsx)(S.L3, {
                className: "wrap-anywhere",
                children: (0, n.jsx)(h.A, {
                  id: "sharedDot.devices.connect.title",
                  defaultMessage: "Connect {computer} to {hasName, select, true {{name}} other {this {dot}}}?",
                  values: { computer: y, hasName: b, name: f, dot: "dot" },
                }),
              }),
            })),
            (p[0] = y),
            (p[1] = f),
            (p[2] = b),
            (p[3] = t))
          : (t = p[3]),
        p[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)("p", {
              children: (0, n.jsx)(h.A, {
                id: "sharedDot.devices.connect.description",
                defaultMessage:
                  "This {dot} will be able to read, change, or delete files and run commands on this computer. Those commands may also access systems you\u2019re signed in to.",
                values: { dot: "dot" },
              }),
            })),
            (p[4] = a))
          : (a = p[4]),
        p[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(S.rr, {
              asChild: !0,
              children: (0, n.jsxs)("div", {
                className: "space-y-3 text-sm leading-5 text-secondary",
                children: [
                  a,
                  (0, n.jsx)(x.l, {
                    variant: "settings",
                    type: "warning",
                    layout: "verticalIcon",
                    Icon: _.Ko7,
                    content: (0, n.jsx)(h.A, {
                      id: "sharedDot.devices.connect.sharedAccessIncludingFuture",
                      defaultMessage:
                        "Anyone this {dot} is shared with can ask it to access files and other resources on this computer. Anyone added to the {dot} later automatically gets the same access.",
                      values: { dot: "dot" },
                    }),
                  }),
                ],
              }),
            })),
            (p[5] = s))
          : (s = p[5]),
        p[6] !== t
          ? ((i = (0, n.jsxs)(D.OO, { className: "gap-4", children: [t, s] })), (p[6] = t), (p[7] = i))
          : (i = p[7]),
        p[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, n.jsx)(h.A, { id: "restricted.aeon.desktopConnection.cancel", defaultMessage: "Cancel" })),
            (p[8] = o))
          : (o = p[8]),
        p[9] !== g
          ? ((l = (0, n.jsx)(M.$, {
              className: "min-w-0 flex-1 justify-center self-stretch whitespace-normal!",
              color: "outline",
              size: "dialog",
              type: "button",
              autoFocus: !0,
              onClick: g,
              children: o,
            })),
            (p[9] = g),
            (p[10] = l))
          : (l = p[10]),
        p[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, n.jsx)(h.A, { id: "sharedDot.devices.connect.confirm", defaultMessage: "Connect" })), (p[11] = d))
          : (d = p[11]),
        p[12] !== v
          ? ((c = (0, n.jsx)(M.$, {
              className: "min-w-0 flex-1 justify-center self-stretch whitespace-normal!",
              color: "dangerSolid",
              size: "dialog",
              type: "button",
              onClick: v,
              children: d,
            })),
            (p[12] = v),
            (p[13] = c))
          : (c = p[13]),
        p[14] !== l || p[15] !== c
          ? ((u = (0, n.jsx)(D.OO, { children: (0, n.jsxs)(D.Es, { children: [l, c] }) })),
            (p[14] = l),
            (p[15] = c),
            (p[16] = u))
          : (u = p[16]),
        p[17] !== u || p[18] !== i
          ? ((m = (0, n.jsxs)(D.R4, { size: "viewport", children: [i, u] })), (p[17] = u), (p[18] = i), (p[19] = m))
          : (m = p[19]),
        m
      )
    }
    var q = a("aaKh"),
      T = a("anyD")
    let U = {
        dot_is_shared: (0, m.zR)({
          id: "sharedDot.devices.sharingBlocksDevicesBody",
          defaultMessage:
            "You can\u2019t connect additional devices to a shared {dot}. To add a device, unshare the {dot} by removing the people and teams it\u2019s shared with.",
        }),
        admin_disabled: (0, m.zR)({
          id: "sharedDot.devices.adminDisabled",
          defaultMessage: "Your workspace admin has disabled local computer access.",
        }),
        check_unavailable: (0, m.zR)({
          id: "sharedDot.devices.checkUnavailable",
          defaultMessage: "Couldn\u2019t check whether you can add a device. Try again.",
        }),
      },
      R = (0, m.zR)({ id: "sharedDot.devices.unavailable", defaultMessage: "This computer can no longer be shared." }),
      B = new Map([...Object.entries(U), ["Computer not found", R], ["User computer not found", R]])
    function O(e) {
      let t,
        a = (0, r.c)(6),
        { profile: s, conversationId: i, settingsRow: o } = e,
        { accountId: l, userId: d } = (0, y.As)()
      if (a[0] !== l || a[1] !== i || a[2] !== s || a[3] !== o || a[4] !== d) {
        let e = (0, j.bH)(s)
        ;((t =
          null != l && null != d
            ? (0, n.jsx)(
                E,
                { canManage: e, accountId: l, userId: d, profile: s, conversationId: i, settingsRow: o },
                JSON.stringify([l, d, s.id, e]),
              )
            : null),
          (a[0] = l),
          (a[1] = i),
          (a[2] = s),
          (a[3] = o),
          (a[4] = d),
          (a[5] = t))
      } else t = a[5]
      return t
    }
    function E(e) {
      let t,
        a,
        o,
        m,
        y,
        j,
        M,
        S,
        D,
        R,
        O,
        E,
        F = (0, r.c)(42),
        { canManage: L, accountId: G, userId: Q, profile: W, conversationId: Z, settingsRow: H } = e,
        X = (0, d.gh)(w.u),
        J = (0, p.A)(),
        Y = H ?? A.Q,
        [ee, et] = (0, u.useState)(0),
        [ea, en] = (0, u.useState)(!1),
        er = (0, s.jE)(),
        [es, ei] = (0, u.useState)(null),
        eo = { expectedIdentity: { accountId: G, userId: Q }, additionalHeaders: { [c.zBc]: G } }
      F[0] !== G || F[1] !== W.id || F[2] !== Q
        ? ((t = ["shared-dot-devices", G, Q, W.id]), (F[0] = G), (F[1] = W.id), (F[2] = Q), (F[3] = t))
        : (t = F[3])
      let el = t
      F[4] !== G || F[5] !== W.id || F[6] !== Q
        ? ((a = (0, q.V)(G, Q, W.id, !1)), (F[4] = G), (F[5] = W.id), (F[6] = Q), (F[7] = a))
        : (a = F[7])
      let ed = (0, i.I)(a)
      F[8] !== G || F[9] !== L || F[10] !== W.id || F[11] !== Q
        ? ((o = (0, q.V)(G, Q, W.id, !0, L)), (F[8] = G), (F[9] = L), (F[10] = W.id), (F[11] = Q), (F[12] = o))
        : (o = F[12])
      let ec = (0, i.I)(o),
        eu = L ? ec.data?.addDeviceBlockedReason : null
      F[13] !== L || F[14] !== ec
        ? ((m = L ? (ec.data?.devices ?? []) : []), (F[13] = L), (F[14] = ec), (F[15] = m))
        : (m = F[15])
      let em = m,
        ep = l()(em.filter(V), K),
        eh = ea && ec.data?.shareEligibilityEnabled ? ep.map($) : [],
        ey = (0, q.d)(G, Q, W.id),
        { data: ef, isSuccess: eg } = (0, i.I)({
          queryKey: [...ey, eh],
          enabled: eh.length > 0,
          staleTime: I.D.ONE_MINUTE,
          queryFn: (e) => {
            let { signal: t } = e
            return g.Request.safePost("/tbo/{tbo_id}/computers/eligibility", {
              ...eo,
              parameters: { path: { tbo_id: W.id } },
              requestBody: { environment_ids: eh },
              retry: !1,
              signal: t,
            })
          },
          retry: !1,
        }),
        ev = eg ? ef.blocked_reasons : void 0
      F[16] !== ed.data?.devices ? ((y = ed.data?.devices ?? []), (F[16] = ed.data?.devices), (F[17] = y)) : (y = F[17])
      let ex = new Map(y.map(P))
      for (let e of em) null != e.share_id && ex.set(e.environment_id, e)
      F[18] === Symbol.for("react.memo_cache_sentinel")
        ? ((j = function (e) {
            ei({ device: e, state: { phase: "confirm", connected: null == e.share_id } })
          }),
          (F[18] = j))
        : (j = F[18])
      let eb = j
      if (null == es && null == eu && 0 === ex.size && 0 === ep.length && !ed.isError && !(L && ec.isError)) return null
      F[19] !== eu
        ? ((M =
            null != eu &&
            (0, n.jsx)(x.l, {
              variant: "settings",
              type: "warning",
              role: "alert",
              title: (0, n.jsx)(h.A, {
                id: "sharedDot.devices.sharingBlocksDevicesTitle",
                defaultMessage: "Device connections are unavailable",
              }),
              content: (0, n.jsx)(h.A, { ...U[eu], values: { dot: "dot" } }),
            })),
          (F[19] = eu),
          (F[20] = M))
        : (M = F[20])
      let e_ = M
      F[21] !== er || F[22] !== L || F[23] !== el || F[24] !== ec || F[25] !== ed.isError
        ? ((S =
            (ed.isError || (L && ec.isError)) &&
            (0, n.jsx)(N.x.ItemButton, {
              tone: "tertiary",
              showChevron: !1,
              onClick: () => void er.invalidateQueries({ queryKey: el }),
              children: (0, n.jsx)(h.A, {
                id: "sharedDot.devices.retry",
                defaultMessage: "Couldn\u2019t load devices. Try again.",
              }),
            })),
          (F[21] = er),
          (F[22] = L),
          (F[23] = el),
          (F[24] = ec),
          (F[25] = ed.isError),
          (F[26] = S))
        : (S = F[26])
      let ej = [...ex.values()].map((e) =>
          (0, n.jsx)(
            Y,
            {
              compact: !0,
              leading: (0, n.jsx)(_.gkn, {}),
              label: e.display_name,
              badge: "unknown" === e.status ? void 0 : e.status,
              status: (0, n.jsx)(h.A, {
                id: "sharedDot.devices.access",
                defaultMessage: "{enabled, select, true {Shared with this dot} other {Sharing paused}}",
                values: { enabled: e.can_use_for_tasks },
              }),
              actions:
                L &&
                null != e.share_id &&
                e.can_disconnect &&
                (0, n.jsx)(b.Ab, {
                  side: "bottom",
                  align: "end",
                  triggerButton: (0, n.jsx)(N.x.IconButton, {
                    label: J.formatMessage({
                      id: "orbit.desktopConnection.options",
                      defaultMessage: "Computer options",
                    }),
                    children: (0, n.jsx)(_.l0Y, {}),
                  }),
                  children: (0, n.jsx)(b.ms.Item, {
                    tone: "destructive",
                    onSelect: () => eb(e),
                    children: (0, n.jsx)(h.A, {
                      id: "orbit.desktopConnection.revoke",
                      defaultMessage: "Revoke access",
                    }),
                  }),
                }),
            },
            e.environment_id,
          ),
        ),
        ew =
          null != es &&
          (0, n.jsx)(C.r, {
            conversationId: Z,
            computerName: es.device.display_name,
            connected: es.state.connected,
            state: es.state,
            renderConfirmation: es.state.connected
              ? (e) =>
                  (0, n.jsx)(z, {
                    computerName: es.device.display_name,
                    dotName: W.display_name,
                    onCancel: () => ei(null),
                    onShare: e,
                  })
              : void 0,
            onStateChange: (e) => ei(null == e ? null : { ...es, state: e }),
            onChange: async () => {
              let { environment_id: e, share_id: t } = es.device,
                a =
                  null == t
                    ? g.Request.safePost("/executors/{environment_id}/shares", {
                        ...eo,
                        retry: !1,
                        parameters: { path: { environment_id: e } },
                        requestBody: { recipient: { recipient_type: "dot", dot_id: W.id } },
                      }).catch((e) => {
                        let t = e instanceof Error ? (0, f.UP)(e) : null,
                          a = null == t ? void 0 : B.get(t)
                        if (null != a) throw Error(J.formatMessage(a, { dot: "dot" }), { cause: e })
                        throw e
                      })
                    : g.Request.safeDelete("/executors/{environment_id}/shares/{share_id}", {
                        ...eo,
                        retry: !1,
                        parameters: { path: { environment_id: e, share_id: t } },
                      }),
                n = async () => {
                  ;(er.invalidateQueries({ queryKey: ey }),
                    er.invalidateQueries({ queryKey: (0, T.D)(G, Q, W.id) }),
                    await Promise.allSettled([
                      er.invalidateQueries({ queryKey: el, refetchType: "all" }),
                      X.query.invalidate(
                        T.dotSharingRoster$,
                        { dotId: W.id, identity: { accountId: G, userId: Q } },
                        { refetchType: "all" },
                      ),
                    ]))
                }
              await a.then(
                () =>
                  (async function (e) {
                    let t
                    try {
                      await Promise.race([
                        e,
                        new Promise((e) => {
                          t = setTimeout(() => e(void 0), 2e3)
                        }),
                      ])
                    } finally {
                      clearTimeout(t)
                    }
                  })(n()),
                (e) => {
                  throw (n(), e)
                },
              )
            },
          })
      F[27] !== ej || F[28] !== ew || F[29] !== S
        ? ((D = (0, n.jsxs)(n.Fragment, { children: [S, ej, ew] })),
          (F[27] = ej),
          (F[28] = ew),
          (F[29] = S),
          (F[30] = D))
        : (D = F[30])
      let ek = D,
        eN =
          null == eu && ep.length > 0
            ? (0, n.jsx)(b.Ab, {
                side: "bottom",
                align: "end",
                onOpenChange: en,
                contentWidth: null == H ? "panel" : void 0,
                contentRef: (e) => {
                  null != e && et(parseFloat(getComputedStyle(e).paddingInlineStart))
                },
                triggerButton: (0, n.jsx)(N.x.IconButton, {
                  label: J.formatMessage({ id: "sharedDot.devices.add", defaultMessage: "Share a computer" }),
                  children: (0, n.jsx)(_.xFs, {}),
                }),
                children: (0, n.jsx)(b.ms.Section, {
                  size: "up-to-seven-rows",
                  children: ep.map((e) =>
                    (0, n.jsx)(
                      v.MJ,
                      {
                        connectionType: "environmentService",
                        status: e.status,
                        disabled: ev?.[e.environment_id] != null,
                        tooltipText: ev?.[e.environment_id],
                        tooltipSideOffset: ee + 5,
                        onSelect: () => eb(e),
                        children: e.display_name,
                      },
                      e.environment_id,
                    ),
                  ),
                }),
              })
            : null,
        eI = null == H ? "heading" : "plain"
      return (
        F[31] !== H
          ? ((R =
              null == H
                ? (0, n.jsx)(h.A, { id: "orbit.profile.devices", defaultMessage: "Devices" })
                : (0, n.jsx)("span", {
                    className: "text-base font-medium text-default",
                    children: (0, n.jsx)(h.A, {
                      id: "dotConfig.connectedDevices",
                      defaultMessage: "Connected devices",
                    }),
                  })),
            (F[31] = H),
            (F[32] = R))
          : (R = F[32]),
        F[33] !== ek || F[34] !== H || F[35] !== e_
          ? ((O =
              null == H
                ? (0, n.jsxs)(n.Fragment, { children: [e_, ek] })
                : (0, n.jsxs)("div", {
                    className: "flex flex-col gap-3",
                    children: [
                      (0, n.jsx)("p", {
                        className: "text-sm text-secondary",
                        children: (0, n.jsx)(h.A, {
                          id: "dotConfig.connectedDevices.accessNote",
                          defaultMessage:
                            "This {dot} can access files and run tasks on computers shared with it. This access applies anywhere you can message this {dot}.",
                          values: { dot: "dot" },
                        }),
                      }),
                      e_,
                      (0, n.jsx)(k.t, { className: "empty:hidden", children: ek }),
                    ],
                  })),
            (F[33] = ek),
            (F[34] = H),
            (F[35] = e_),
            (F[36] = O))
          : (O = F[36]),
        F[37] !== eN || F[38] !== eI || F[39] !== R || F[40] !== O
          ? ((E = (0, n.jsx)(N.x.Section, {
              sectionKey: "orbit-devices",
              mode: eI,
              divider: !1,
              title: R,
              after: eN,
              children: O,
            })),
            (F[37] = eN),
            (F[38] = eI),
            (F[39] = R),
            (F[40] = O),
            (F[41] = E))
          : (E = F[41]),
        E
      )
    }
    function P(e) {
      return [e.environment_id, e]
    }
    function $(e) {
      return e.environment_id
    }
    function K(e) {
      return "connected" !== e.status
    }
    function V(e) {
      return e.can_connect && null == e.share_id
    }
  },
  HFb4(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("fkqc"),
      i = a("wBBm"),
      o = a("zoXj"),
      l = a("aIId"),
      d = a("fo2r"),
      c = a("meUz"),
      u = a("AApV"),
      m = a("Uokk"),
      p = a("VsZQ"),
      h = a("SPnB"),
      y = a("h6fL"),
      f = a("SgPg"),
      g = a("Kwur"),
      v = a("OAko"),
      x = a("MM0V"),
      b = a("bVeK"),
      _ = a("RNul"),
      j = a("SGsN"),
      w = a("q3j5"),
      k = a("kzhd"),
      N = a("TjnS"),
      I = a("KMKJ"),
      A = a("liTb"),
      C = a("cuPz"),
      M = a("OWtl"),
      S = a("qCmE"),
      D = a("akkX"),
      z = a("pLRu"),
      q = a("ZXAL"),
      T = a("wuZu"),
      U = a("IZAr"),
      R = a("jnsB"),
      B = a("glqn"),
      O = a("FGv0"),
      E = a("DV3c"),
      P = a("rvFo"),
      $ = a("vw1R"),
      K = a("aaKh"),
      V = a("a61m"),
      F = a("lckR"),
      L = a("w1uk"),
      G = a("SoCf"),
      Q = a("anyD")
    function W(e) {
      let t,
        a,
        s,
        i,
        o,
        l,
        p,
        h,
        f,
        g,
        x,
        b = (0, r.c)(50),
        { initialQuery: _, profile: j, onClose: I } = e,
        [A, C] = (0, u.useState)(!1),
        M = (0, y.As)()
      b[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { preview: !1 }), (b[0] = t)) : (t = b[0])
      let { data: S, isLoading: D } = (0, v.YL)(void 0, t),
        z = S?.account_user_id,
        T = null != M.accountId && null != M.userId && S?.id === M.accountId && null != z,
        U = M.accountId ?? "",
        B = M.userId ?? ""
      b[1] !== U || b[2] !== B ? ((a = { accountId: U, userId: B }), (b[1] = U), (b[2] = B), (b[3] = a)) : (a = b[3])
      let O = a
      b[4] !== O || b[5] !== j.id
        ? ((s = { dotId: j.id, identity: O }), (b[4] = O), (b[5] = j.id), (b[6] = s))
        : (s = b[6])
      let E = (0, d._U)(T ? Q.dotSharingRoster$ : null, s)
      b[7] !== E?.data || b[8] !== E?.error
        ? ((i = (0, k.BB)(E?.error) ? void 0 : E?.data?.pages[0]), (b[7] = E?.data), (b[8] = E?.error), (b[9] = i))
        : (i = b[9])
      let P = i
      b[10] !== P || b[11] !== j
        ? ((o = (0, N.bH)(j) && P?.caller_permissions.includes("chatgpt.orbit.manage") === !0),
          (b[10] = P),
          (b[11] = j),
          (b[12] = o))
        : (o = b[12])
      let $ = o
      if (A && $ && j.active_root_thread_id) {
        let e, t, a, r
        return (
          b[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(m.A, { id: "sharedDot.sharing.computerAccess", defaultMessage: "Computer access" })),
              (b[13] = e))
            : (e = b[13]),
          b[14] !== j.active_root_thread_id
            ? ((t = (0, c.JXB)(j.active_root_thread_id)), (b[14] = j.active_root_thread_id), (b[15] = t))
            : (t = b[15]),
          b[16] !== j || b[17] !== t
            ? ((a = (0, n.jsx)(V.M, { profile: j, conversationId: t })), (b[16] = j), (b[17] = t), (b[18] = a))
            : (a = b[18]),
          b[19] !== I || b[20] !== a
            ? ((r = (0, n.jsx)(q.Ic, {
                onClose: I,
                closeButtonStyle: "dialog",
                variant: "sectioned",
                title: e,
                children: a,
              })),
              (b[19] = I),
              (b[20] = a),
              (b[21] = r))
            : (r = b[21]),
          r
        )
      }
      ;(b[22] !== $ || b[23] !== P
        ? ((l =
            null != P &&
            !$ &&
            (0, n.jsx)("span", {
              className: "flex-1 ps-1 text-sm text-codex-description select-none",
              children: (0, n.jsx)(m.A, {
                id: "sharedDot.sharing.onlyManagersCanChangeAccess",
                defaultMessage: "Only managers can change access",
              }),
            })),
          (b[22] = $),
          (b[23] = P),
          (b[24] = l))
        : (l = b[24]),
        b[25] !== j.id ? ((p = (0, n.jsx)(Z, { dotId: j.id })), (b[25] = j.id), (b[26] = p)) : (p = b[26]),
        b[27] !== l || b[28] !== p
          ? ((h = (0, n.jsxs)(n.Fragment, { children: [l, p] })), (b[27] = l), (b[28] = p), (b[29] = h))
          : (h = b[29]))
      let K = (0, w.x)(j.display_name) ? "Dot" : j.display_name
      return (
        b[30] !== K
          ? ((f = (0, n.jsx)(m.A, {
              id: "sharedDot.sharing.title",
              defaultMessage: "Share {name}",
              values: { name: K },
            })),
            (b[30] = K),
            (b[31] = f))
          : (f = b[31]),
        b[32] !== S ||
        b[33] !== z ||
        b[34] !== M.accountId ||
        b[35] !== M.isLoading ||
        b[36] !== M.userId ||
        b[37] !== $ ||
        b[38] !== T ||
        b[39] !== O ||
        b[40] !== _ ||
        b[41] !== D ||
        b[42] !== j ||
        b[43] !== E
          ? ((g =
              T && null != E
                ? (0, n.jsx)(
                    H,
                    {
                      onDevices: () => C(!0),
                      initialQuery: _,
                      account: S,
                      accountUserId: z,
                      identity: O,
                      profile: j,
                      roster: E,
                      canManage: $,
                    },
                    `${M.accountId}:${M.userId}:${z}:${j.id}`,
                  )
                : (0, n.jsx)(R.DN, { isLoading: M.isLoading || D })),
            (b[32] = S),
            (b[33] = z),
            (b[34] = M.accountId),
            (b[35] = M.isLoading),
            (b[36] = M.userId),
            (b[37] = $),
            (b[38] = T),
            (b[39] = O),
            (b[40] = _),
            (b[41] = D),
            (b[42] = j),
            (b[43] = E),
            (b[44] = g))
          : (g = b[44]),
        b[45] !== I || b[46] !== h || b[47] !== f || b[48] !== g
          ? ((x = (0, n.jsx)(q.Ic, { onClose: I, closeButtonStyle: "dialog", footer: h, title: f, children: g })),
            (b[45] = I),
            (b[46] = h),
            (b[47] = f),
            (b[48] = g),
            (b[49] = x))
          : (x = b[49]),
        x
      )
    }
    function Z(e) {
      let t,
        a,
        i,
        o,
        l,
        u = (0, r.c)(9),
        { dotId: p } = e,
        h = (0, d.gh)(M.u)
      u[0] !== p || u[1] !== h
        ? ((t = async function () {
            let e = new URL((0, A.xP)(p), c.WaA)
            ;(await (0, O.y2)(e.href))
              ? (0, D.o)(h)
              : h
                  .get(j.Id)
                  .danger(
                    (0, n.jsx)(m.A, {
                      id: "sharedDot.sharing.copyFailed",
                      defaultMessage: "Couldn\u2019t copy the Dot link. Try again.",
                    }),
                    { errorAnalytics: { toastId: "sharedDot.sharing.copyFailed" } },
                  )
          }),
          (u[0] = p),
          (u[1] = h),
          (u[2] = t))
        : (t = u[2])
      let y = t
      return (
        u[3] !== y ? ((a = () => void y()), (u[3] = y), (u[4] = a)) : (a = u[4]),
        u[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, n.jsx)(b.ibM, {})),
            (o = (0, n.jsx)(m.A, { id: "sharedDot.sharing.copyLink", defaultMessage: "Copy link" })),
            (u[5] = i),
            (u[6] = o))
          : ((i = u[5]), (o = u[6])),
        u[7] !== a
          ? ((l = (0, n.jsxs)(s.$, {
              color: "secondary",
              variant: "outline",
              size: "xl",
              type: "button",
              onClick: a,
              children: [i, o],
            })),
            (u[7] = a),
            (u[8] = l))
          : (l = u[8]),
        l
      )
    }
    function H(e) {
      let t,
        a,
        s,
        y,
        f,
        v,
        b,
        j,
        w,
        N,
        I,
        A,
        S,
        D,
        z,
        q,
        T,
        B,
        O,
        V,
        L = (0, r.c)(145),
        {
          onDevices: W,
          initialQuery: Z,
          account: H,
          accountUserId: J,
          roster: en,
          canManage: er,
          identity: es,
          profile: ei,
        } = e,
        eo = (0, d.gh)(M.u),
        el = (0, p.A)(),
        ed = (0, d.Ul)(h.chatGptAuthenticatedAccountId$),
        ec = (0, d.Ul)(h.chatGptAuthenticatedUserId$),
        eu = (0, d.Ul)(h.Kw)
      L[0] !== es || L[1] !== ei.id
        ? ((t = { dotId: ei.id, identity: es }), (L[0] = es), (L[1] = ei.id), (L[2] = t))
        : (t = L[2])
      let em = t,
        {
          data: ep,
          error: eh,
          isLoading: ey,
          isFetchNextPageError: ef,
          isFetchingNextPage: eg,
          hasNextPage: ev,
          fetchNextPage: ex,
          refetch: eb,
        } = en,
        [e_, ej] = (0, u.useState)(et)
      L[3] !== es.accountId ||
      L[4] !== es.userId ||
      L[5] !== ei.id ||
      L[6] !== ei.service_account_account_user_id ||
      L[7] !== eo.query ||
      L[8] !== eo.queryClient
        ? ((a = function () {
            if (null != ei.service_account_account_user_id) {
              let e = eo.query.snapshot(C.N6, {
                accountId: es.accountId,
                dotId: ei.id,
                serviceAccountId: ei.service_account_account_user_id,
              })
              e.cancel().then(() => e.invalidate())
            }
            ;(eo.queryClient.invalidateQueries({ queryKey: (0, K.d)(es.accountId, es.userId, ei.id) }),
              eo.queryClient.invalidateQueries({ queryKey: (0, K.V)(es.accountId, es.userId, ei.id, !0).queryKey }))
          }),
          (L[3] = es.accountId),
          (L[4] = es.userId),
          (L[5] = ei.id),
          (L[6] = ei.service_account_account_user_id),
          (L[7] = eo.query),
          (L[8] = eo.queryClient),
          (L[9] = a))
        : (a = L[9])
      let ew = a
      L[10] !== ew || L[11] !== eo.query || L[12] !== em
        ? ((s = function (e, t) {
            t.size > 0 && ej((e) => new Map([...e, ...t]))
            let a = new Set(e.map(ee))
            ;(eo.query.setData(Q.dotSharingRoster$, em, (t) =>
              null == t
                ? t
                : {
                    ...t,
                    pages: t.pages.map((n, r) => {
                      let s = n.shares.filter((e) => !a.has(e.share_id))
                      return { ...n, shares: r === t.pages.length - 1 ? [...s, ...e] : s }
                    }),
                  },
            ),
              ew())
          }),
          (L[10] = ew),
          (L[11] = eo.query),
          (L[12] = em),
          (L[13] = s))
        : (s = L[13])
      let ek = s
      ;(L[14] !== es || L[15] !== ei.id
        ? ((y = (e) => {
            let { shareId: t, role: a } = e
            return g.Request.safePatch("/tbo/{tbo_id}/shares/{share_id}", {
              parameters: { path: { tbo_id: ei.id, share_id: t } },
              requestBody: { role_id: a },
              additionalHeaders: { [c.zBc]: es.accountId },
              expectedIdentity: es,
              retry: !1,
            })
          }),
          (L[14] = es),
          (L[15] = ei.id),
          (L[16] = y))
        : (y = L[16]),
        L[17] !== eb || L[18] !== eo.query || L[19] !== em
          ? ((f = (e, t) => {
              ;(eo.query.setData(Q.dotSharingRoster$, em, (e) =>
                null == e
                  ? e
                  : {
                      ...e,
                      pages: e.pages.map((e) => ({
                        ...e,
                        shares: e.shares.map((e) => (e.share_id === t.shareId ? { ...e, role_id: t.role } : e)),
                      })),
                    },
              ),
                eb())
            }),
            (L[17] = eb),
            (L[18] = eo.query),
            (L[19] = em),
            (L[20] = f))
          : (f = L[20]),
        L[21] !== y || L[22] !== f
          ? ((v = { retry: !1, mutationFn: y, onSuccess: f }), (L[21] = y), (L[22] = f), (L[23] = v))
          : (v = L[23]))
      let { mutate: eN, isPending: eI, error: eA, variables: eC } = (0, i.n)(v)
      ;(L[24] !== es || L[25] !== ei.id
        ? ((b = (e) =>
            g.Request.safeDelete("/tbo/{tbo_id}/shares/{share_id}", {
              parameters: { path: { tbo_id: ei.id, share_id: e } },
              additionalHeaders: { [c.zBc]: es.accountId },
              expectedIdentity: es,
              retry: !1,
            })),
          (L[24] = es),
          (L[25] = ei.id),
          (L[26] = b))
        : (b = L[26]),
        L[27] !== ew || L[28] !== eo.query || L[29] !== em
          ? ((j = (e, t) => {
              ;(eo.query.setData(Q.dotSharingRoster$, em, (e) =>
                null == e
                  ? e
                  : { ...e, pages: e.pages.map((e) => ({ ...e, shares: e.shares.filter((e) => e.share_id !== t) })) },
              ),
                ew())
            }),
            (L[27] = ew),
            (L[28] = eo.query),
            (L[29] = em),
            (L[30] = j))
          : (j = L[30]),
        L[31] !== b || L[32] !== j
          ? ((w = { retry: !1, mutationFn: b, onSuccess: j }), (L[31] = b), (L[32] = j), (L[33] = w))
          : (w = L[33]))
      let { mutate: eM, isPending: eS, error: eD, variables: ez } = (0, i.n)(w)
      L[34] !== H.plan_type || L[35] !== ep?.pages || L[36] !== eh
        ? ((N = (0, $.o)(H.plan_type) && !(0, k.BB)(eh) ? (ep?.pages ?? []) : []),
          (L[34] = H.plan_type),
          (L[35] = ep?.pages),
          (L[36] = eh),
          (L[37] = N))
        : (N = L[37])
      let eq = N
      if (L[38] !== e_ || L[39] !== es || L[40] !== eq) {
        let e
        ;(L[42] !== e_ || L[43] !== es
          ? ((e = (e) => {
              let { shares: t } = e,
                a = Array.from(
                  new Set(
                    t.flatMap((e) => {
                      let { recipient: t } = e
                      return "principal" !== t.recipient_type || "group" !== t.principal_type || e_.has(t.principal_id)
                        ? []
                        : [t.principal_id]
                    }),
                  ),
                )
              return 0 === a.length
                ? []
                : [
                    (0, o.j)({
                      queryKey: ["shared-dot-share-groups", es.accountId, es.userId, a],
                      queryFn: (e) => {
                        let { signal: t } = e
                        return g.Request.safeGet("/accounts/{account_id}/groups", {
                          parameters: {
                            path: { account_id: es.accountId },
                            query: { selected_ids: a, limit: a.length, include_member_counts: !0, include_total: !1 },
                          },
                          additionalHeaders: { [c.zBc]: es.accountId },
                          expectedIdentity: es,
                          retry: !1,
                          signal: t,
                        })
                      },
                      retry: !1,
                      staleTime: P.D.ONE_MINUTE,
                    }),
                  ]
            }),
            (L[42] = e_),
            (L[43] = es),
            (L[44] = e))
          : (e = L[44]),
          (I = eq.flatMap(e)),
          (L[38] = e_),
          (L[39] = es),
          (L[40] = eq),
          (L[41] = I))
      } else I = L[41]
      L[45] !== I ? ((A = { queries: I }), (L[45] = I), (L[46] = A)) : (A = L[46])
      let eT = (0, l.E)(A),
        eU = ep?.pages[0]
      if (null == ep || null == eU || (0, k.BB)(eh)) {
        let e, t
        return (
          L[47] !== eb ? ((e = () => void eb()), (L[47] = eb), (L[48] = e)) : (e = L[48]),
          L[49] !== ey || L[50] !== e
            ? ((t = (0, n.jsx)(R.DN, { isLoading: ey, onRetry: e })), (L[49] = ey), (L[50] = e), (L[51] = t))
            : (t = L[51]),
          t
        )
      }
      if (
        L[52] !== H ||
        L[53] !== J ||
        L[54] !== ek ||
        L[55] !== e_ ||
        L[56] !== er ||
        L[57] !== eN ||
        L[58] !== eC?.shareId ||
        L[59] !== eI ||
        L[60] !== ed ||
        L[61] !== eu ||
        L[62] !== ec ||
        L[63] !== ep.pages ||
        L[64] !== eU.allowed_roles ||
        L[65] !== eU.sharing_disabled_reason ||
        L[66] !== eT ||
        L[67] !== es ||
        L[68] !== Z ||
        L[69] !== el ||
        L[70] !== W ||
        L[71] !== ei ||
        L[72] !== eb ||
        L[73] !== eM ||
        L[74] !== eD ||
        L[75] !== ez ||
        L[76] !== eS ||
        L[77] !== eA
      ) {
        let e,
          t,
          a,
          r,
          s,
          i,
          o = (0, Q.l)(ep.pages)
        L[83] !== ep.pages ? ((e = new Set(ep.pages.flatMap(Y))), (L[83] = ep.pages), (L[84] = e)) : (e = L[84])
        let l = e
        ;(L[85] !== J ? ((t = [J]), (L[85] = J), (L[86] = t)) : (t = L[86]),
          L[87] !== ed || L[88] !== eu || L[89] !== ec || L[90] !== es.accountId || L[91] !== es.userId || L[92] !== t
            ? ((a = new Set(t)),
              ed === es.accountId && ec === es.userId && null != eu && a.add(eu),
              (L[87] = ed),
              (L[88] = eu),
              (L[89] = ec),
              (L[90] = es.accountId),
              (L[91] = es.userId),
              (L[92] = t),
              (L[93] = a))
            : (a = L[93]),
          L[94] !== eU.allowed_roles || L[95] !== el
            ? ((r = (0, G.P)(eU.allowed_roles, el)), (L[94] = eU.allowed_roles), (L[95] = el), (L[96] = r))
            : (r = L[96]))
        let d = r
        L[97] !== e_ || L[98] !== eT
          ? ((s = new Map([...e_, ...eT.flatMap(X)])), (L[97] = e_), (L[98] = eT), (L[99] = s))
          : (s = L[99])
        let c = s
        ;(L[100] !== er || L[101] !== eU.sharing_disabled_reason || L[102] !== W || L[103] !== ei.active_root_thread_id
          ? ((q =
              er &&
              "devices_connected" === eU.sharing_disabled_reason &&
              (0, n.jsx)(x.l, {
                variant: "settings",
                type: "warning",
                role: "alert",
                title: (0, n.jsx)(m.A, {
                  id: "sharedDot.sharing.computerBlocksInvitesTitle",
                  defaultMessage: "Sharing is unavailable",
                }),
                content: (0, n.jsx)(m.A, {
                  id: "sharedDot.sharing.computerBlocksInvitesBody",
                  defaultMessage:
                    "Sharing a {dot} with connected devices isn\u2019t supported yet. To invite people or teams, first revoke computer access in <devices>Devices</devices>.",
                  values: {
                    dot: "dot",
                    devices: (e) =>
                      ei.active_root_thread_id
                        ? (0, n.jsx)(
                            "button",
                            { type: "button", className: "underline", onClick: W, children: e },
                            "devices",
                          )
                        : e,
                  },
                }),
              })),
            (L[100] = er),
            (L[101] = eU.sharing_disabled_reason),
            (L[102] = W),
            (L[103] = ei.active_root_thread_id),
            (L[104] = q))
          : (q = L[104]),
          L[105] !== H ||
          L[106] !== ek ||
          L[107] !== er ||
          L[108] !== ep.pages ||
          L[109] !== eU.sharing_disabled_reason ||
          L[110] !== es ||
          L[111] !== Z ||
          L[112] !== ei ||
          L[113] !== eb ||
          L[114] !== a
            ? ((T =
                (!er || null == eU.sharing_disabled_reason) &&
                (0, n.jsx)(
                  F.c,
                  {
                    canManage: er,
                    initialQuery: er ? Z : void 0,
                    account: H,
                    identity: es,
                    profile: ei,
                    pages: ep.pages,
                    selfAccountUserIds: a,
                    onShared: ek,
                    onShareError: () => void eb(),
                  },
                  er ? "manager" : "teammate",
                )),
              (L[105] = H),
              (L[106] = ek),
              (L[107] = er),
              (L[108] = ep.pages),
              (L[109] = eU.sharing_disabled_reason),
              (L[110] = es),
              (L[111] = Z),
              (L[112] = ei),
              (L[113] = eb),
              (L[114] = a),
              (L[115] = T))
            : (T = L[115]),
          (S = U.p),
          L[116] === Symbol.for("react.memo_cache_sentinel")
            ? ((D = (0, n.jsx)("span", {
                className: "text-tertiary",
                children: (0, n.jsx)(m.A, { id: "sharedDot.sharing.collaborators", defaultMessage: "Collaborators" }),
              })),
              (L[116] = D))
            : (D = L[116]),
          L[117] !== er ||
          L[118] !== eN ||
          L[119] !== eC?.shareId ||
          L[120] !== eI ||
          L[121] !== c ||
          L[122] !== l ||
          L[123] !== eM ||
          L[124] !== eD ||
          L[125] !== ez ||
          L[126] !== eS ||
          L[127] !== eA ||
          L[128] !== d ||
          L[129] !== a
            ? ((i = (e) => {
                var t, r
                return (0, n.jsx)(
                  ea,
                  {
                    share: e,
                    isSelf:
                      ((t = e),
                      (r = a),
                      "principal" === t.recipient.recipient_type &&
                        "user" === t.recipient.principal_type &&
                        r.has(t.recipient.principal_id)),
                    isProtected: l.has(e.share_id),
                    groupMemberCounts: c,
                    roleOptions: d,
                    disabled: !er || eI || eS,
                    error: (eC?.shareId === e.share_id && eA) || (ez === e.share_id && eD) || null,
                    onRoleChange: (t) => eN({ shareId: e.share_id, role: t }),
                    onRemoveAccess: () => eM(e.share_id),
                  },
                  e.share_id,
                )
              }),
              (L[117] = er),
              (L[118] = eN),
              (L[119] = eC?.shareId),
              (L[120] = eI),
              (L[121] = c),
              (L[122] = l),
              (L[123] = eM),
              (L[124] = eD),
              (L[125] = ez),
              (L[126] = eS),
              (L[127] = eA),
              (L[128] = d),
              (L[129] = a),
              (L[130] = i))
            : (i = L[130]),
          (z = o.map(i)),
          (L[52] = H),
          (L[53] = J),
          (L[54] = ek),
          (L[55] = e_),
          (L[56] = er),
          (L[57] = eN),
          (L[58] = eC?.shareId),
          (L[59] = eI),
          (L[60] = ed),
          (L[61] = eu),
          (L[62] = ec),
          (L[63] = ep.pages),
          (L[64] = eU.allowed_roles),
          (L[65] = eU.sharing_disabled_reason),
          (L[66] = eT),
          (L[67] = es),
          (L[68] = Z),
          (L[69] = el),
          (L[70] = W),
          (L[71] = ei),
          (L[72] = eb),
          (L[73] = eM),
          (L[74] = eD),
          (L[75] = ez),
          (L[76] = eS),
          (L[77] = eA),
          (L[78] = S),
          (L[79] = D),
          (L[80] = z),
          (L[81] = q),
          (L[82] = T))
      } else ((S = L[78]), (D = L[79]), (z = L[80]), (q = L[81]), (T = L[82]))
      return (
        L[131] !== ex || L[132] !== ev || L[133] !== ef || L[134] !== eg
          ? ((B = ev
              ? (0, n.jsxs)(E.x.ItemButton, {
                  showChevron: !1,
                  disabled: eg,
                  onClick: () => void ex(),
                  children: [
                    (0, n.jsx)(E.x.ItemLabel, {
                      children: ef
                        ? (0, n.jsx)(m.A, {
                            id: "sharedDot.profile.moreAccessRetry",
                            defaultMessage: "Couldn\u2019t load more. Try again",
                          })
                        : (0, n.jsx)(m.A, { id: "sharedDot.profile.showMoreAccess", defaultMessage: "Show more" }),
                    }),
                    eg ? (0, n.jsx)(_.y, { as: "span" }) : null,
                  ],
                })
              : null),
            (L[131] = ex),
            (L[132] = ev),
            (L[133] = ef),
            (L[134] = eg),
            (L[135] = B))
          : (B = L[135]),
        L[136] !== S || L[137] !== D || L[138] !== z || L[139] !== B
          ? ((O = (0, n.jsxs)(S, { title: D, children: [z, B] })),
            (L[136] = S),
            (L[137] = D),
            (L[138] = z),
            (L[139] = B),
            (L[140] = O))
          : (O = L[140]),
        L[141] !== q || L[142] !== T || L[143] !== O
          ? ((V = (0, n.jsxs)(n.Fragment, { children: [q, T, O] })),
            (L[141] = q),
            (L[142] = T),
            (L[143] = O),
            (L[144] = V))
          : (V = L[144]),
        V
      )
    }
    function X(e) {
      let { data: t } = e
      return (t?.items ?? []).map(J)
    }
    function J(e) {
      let { id: t, num_members: a } = e
      return [t, a]
    }
    function Y(e) {
      return e.protected_share_ids ?? []
    }
    function ee(e) {
      return e.share_id
    }
    function et() {
      return new Map()
    }
    function ea(e) {
      let t,
        a,
        s,
        i,
        o,
        l,
        d = (0, r.c)(45),
        {
          share: c,
          isSelf: u,
          isProtected: h,
          groupMemberCounts: y,
          roleOptions: g,
          disabled: v,
          error: x,
          onRoleChange: b,
          onRemoveAccess: _,
        } = e,
        j = (0, p.A)(),
        { recipient: w } = c
      if ("principal" !== w.recipient_type || null == w.principal_type) return null
      if ("workspace" === w.principal_type) {
        let e, t
        return (
          d[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(m.A, {
                id: "sharedDot.sharing.entireWorkspace",
                defaultMessage: "Everyone in this workspace",
              })),
              (d[0] = e))
            : (e = d[0]),
          d[1] !== c.role_id
            ? ((t = (0, n.jsx)(T.h, {
                label: e,
                trailingContent: (0, n.jsx)("span", {
                  className: "text-sm text-codex-description",
                  children: (0, n.jsx)(L.b, { roleId: c.role_id }),
                }),
              })),
              (d[1] = c.role_id),
              (d[2] = t))
            : (t = d[2]),
          t
        )
      }
      let k = "group" === w.principal_type,
        N = c.recipient_display_name ?? c.recipient_email ?? null,
        A = N
      if (null == A) {
        let e
        ;(d[3] !== j || d[4] !== k
          ? ((e = k
              ? j.formatMessage({ id: "sharedDot.profile.unnamedGroup", defaultMessage: "Group" })
              : j.formatMessage({ id: "sharedDot.profile.unnamedPerson", defaultMessage: "Person" })),
            (d[3] = j),
            (d[4] = k),
            (d[5] = e))
          : (e = d[5]),
          (A = e))
      }
      d[6] !== j || d[7] !== c.role_id
        ? ((t = (0, G.P)([c.role_id], j)[0]?.value), (d[6] = j), (d[7] = c.role_id), (d[8] = t))
        : (t = d[8])
      let C = t
      d[9] !== c.share_id ? ((a = c.share_id.startsWith("creator:")), (d[9] = c.share_id), (d[10] = a)) : (a = d[10])
      let M = a
      if (u) {
        let e
        ;(d[11] !== j || d[12] !== A
          ? ((e = j.formatMessage(
              { id: "sharedDot.profile.selfWithName", defaultMessage: "{name} (You)" },
              { name: A },
            )),
            (d[11] = j),
            (d[12] = A),
            (d[13] = e))
          : (e = d[13]),
          (A = e))
      } else if (M) {
        let e
        ;(d[14] !== j || d[15] !== A
          ? ((e = j.formatMessage(
              { id: "sharedDot.sharing.creatorWithName", defaultMessage: "{name} (Creator)" },
              { name: A },
            )),
            (d[14] = j),
            (d[15] = A),
            (d[16] = e))
          : (e = d[16]),
          (A = e))
      }
      let D = null == c.recipient_display_name ? void 0 : c.recipient_email
      if (k) {
        let e
        ;(d[17] !== y || d[18] !== j || d[19] !== w.principal_id
          ? ((e = (0, z.D)(j, y.get(w.principal_id))), (d[17] = y), (d[18] = j), (d[19] = w.principal_id), (d[20] = e))
          : (e = d[20]),
          (D = e))
      }
      return (
        d[21] !== j || d[22] !== k || d[23] !== N || d[24] !== w.principal_id || d[25] !== c.recipient_avatar_url
          ? ((s = k
              ? (0, n.jsx)("span", {
                  role: "img",
                  "aria-label": j.formatMessage({ id: "sharedDot.profile.groupAvatarLabel", defaultMessage: "Group" }),
                  children: (0, n.jsx)(S.K, { groupId: w.principal_id }),
                })
              : (0, n.jsx)(f.T, { avatarUrl: c.recipient_avatar_url, colorKey: w.principal_id, name: N })),
            (d[21] = j),
            (d[22] = k),
            (d[23] = N),
            (d[24] = w.principal_id),
            (d[25] = c.recipient_avatar_url),
            (d[26] = s))
          : (s = d[26]),
        d[27] !== C ||
        d[28] !== v ||
        d[29] !== M ||
        d[30] !== h ||
        d[31] !== u ||
        d[32] !== _ ||
        d[33] !== b ||
        d[34] !== g ||
        d[35] !== c.role_id
          ? ((i =
              u || M || null == C
                ? (0, n.jsx)("span", {
                    className: "text-sm text-codex-description",
                    children: (0, n.jsx)(L.b, { roleId: c.role_id }),
                  })
                : (0, n.jsx)(B.e, {
                    opticallyAlign: "end",
                    variant: "inline",
                    options: g,
                    value: C,
                    disabled: v,
                    renderLabel: en,
                    removeDisabledReason: h
                      ? (0, n.jsx)(m.A, {
                          id: "sharedDot.profile.teamMemberRequiresAccess",
                          defaultMessage: "You can\u2019t remove access while the {dot} is on the team.",
                          values: { dot: "dot" },
                        })
                      : null,
                    removeLabel: (0, n.jsx)(m.A, {
                      id: "sharedDot.profile.removeAccess",
                      defaultMessage: "Remove access",
                    }),
                    onChange: (e) => {
                      e !== C && b(e)
                    },
                    onRemoveAccess: _,
                  })),
            (d[27] = C),
            (d[28] = v),
            (d[29] = M),
            (d[30] = h),
            (d[31] = u),
            (d[32] = _),
            (d[33] = b),
            (d[34] = g),
            (d[35] = c.role_id),
            (d[36] = i))
          : (i = d[36]),
        d[37] !== x
          ? ((o = x
              ? (0, n.jsx)("p", {
                  className: "text-sm text-danger",
                  role: "alert",
                  children:
                    (0, I.x)(x) ??
                    (0, n.jsx)(m.A, {
                      id: "sharedDot.profile.roleChangeFailed",
                      defaultMessage: "Couldn\u2019t update access. Try again",
                    }),
                })
              : null),
            (d[37] = x),
            (d[38] = o))
          : (o = d[38]),
        d[39] !== A || d[40] !== D || d[41] !== s || d[42] !== i || d[43] !== o
          ? ((l = (0, n.jsx)(T.h, {
              avatar: s,
              label: A,
              secondaryLabel: D,
              wrapLabel: !0,
              trailingContent: i,
              children: o,
            })),
            (d[39] = A),
            (d[40] = D),
            (d[41] = s),
            (d[42] = i),
            (d[43] = o),
            (d[44] = l))
          : (l = d[44]),
        l
      )
    }
    function en(e) {
      return (0, n.jsx)(L.b, { roleId: e })
    }
    a.d(
      t,
      {},
      {
        SharedDotShareDialog: function (e) {
          let t,
            a = (0, r.c)(2)
          return (
            a[0] !== e
              ? ((t = "shared" === e.profile.scope ? (0, n.jsx)(W, { ...e }) : null), (a[0] = e), (a[1] = t))
              : (t = a[1]),
            t
          )
        },
      },
    )
  },
  SFmV(e, t, a) {
    var n = a("alUj"),
      r = a("niyd")
    a.d(
      t,
      {},
      {
        M: function (e) {
          let t,
            a = (0, r.c)(2),
            { children: s } = e
          return (
            a[0] !== s
              ? ((t = (0, n.jsx)("div", {
                  className:
                    "relative flex h-9 w-12 shrink-0 items-center justify-center overflow-hidden rounded-md bg-surface-secondary text-secondary shadow-sm dark:bg-surface-tertiary",
                  children: s,
                })),
                (a[0] = s),
                (a[1] = t))
              : (t = a[1]),
            t
          )
        },
      },
    )
  },
  YYxE(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("fkqc"),
      i = a("Pqk8"),
      o = a("bVeK")
    function l(e) {
      return !e.hidden
    }
    function d(e) {
      return null != e.description
    }
    a.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            a,
            c,
            u,
            m,
            p,
            h,
            y,
            f,
            g,
            v,
            x,
            b,
            _,
            j,
            w,
            k = (0, r.c)(58),
            {
              disabled: N,
              iconVariant: I,
              footer: A,
              options: C,
              value: M,
              renderLabel: S,
              onChange: D,
              onOpen: z,
            } = e,
            q = void 0 !== N && N,
            T = void 0 === I ? "plain" : I
          if (k[0] !== C || k[1] !== M) {
            let e
            ;(k[3] !== M ? ((e = (e) => e.value === M), (k[3] = M), (k[4] = e)) : (e = k[4]),
              (t = C.find(e)),
              (k[0] = C),
              (k[1] = M),
              (k[2] = t))
          } else t = k[2]
          let U = t
          ;(k[5] !== T || k[6] !== U?.icon
            ? ((a =
                "thumbnail" === T
                  ? (0, n.jsx)("span", {
                      className:
                        "flex size-7 shrink-0 items-center justify-center rounded-lg bg-secondary-soft text-default group-not-disabled/share-access:group-hover/share-access:bg-transparent group-focus-visible/share-access:bg-transparent group-aria-expanded/share-access:bg-transparent",
                      children: U?.icon,
                    })
                  : U?.icon),
              (k[5] = T),
              (k[6] = U?.icon),
              (k[7] = a))
            : (a = k[7]),
            k[8] !== S || k[9] !== M ? ((c = S(M)), (k[8] = S), (k[9] = M), (k[10] = c)) : (c = k[10]),
            k[11] !== c
              ? ((u = (0, n.jsx)("span", { className: "truncate leading-normal text-default", children: c })),
                (k[11] = c),
                (k[12] = u))
              : (u = k[12]),
            k[13] !== a || k[14] !== u
              ? ((m = (0, n.jsxs)(n.Fragment, { children: [a, u] })), (k[13] = a), (k[14] = u), (k[15] = m))
              : (m = k[15]))
          let R = m
          k[16] !== R || k[17] !== T
            ? ((p =
                "thumbnail" === T
                  ? (0, n.jsx)("span", { className: "flex min-w-0 items-center gap-3 text-sm", children: R })
                  : R),
              (k[16] = R),
              (k[17] = T),
              (k[18] = p))
            : (p = k[18])
          let B = p
          if (null == D) {
            let e
            return (
              k[19] !== B
                ? ((e = (0, n.jsx)("div", { className: "flex min-h-9 min-w-0 items-center gap-2", children: B })),
                  (k[19] = B),
                  (k[20] = e))
                : (e = k[20]),
              e
            )
          }
          k[21] !== A || k[22] !== C
            ? ((h = null != A || C.some(d)), (k[21] = A), (k[22] = C), (k[23] = h))
            : (h = k[23])
          let O = h
          k[24] !== O
            ? ((y = O ? { width: 420, variant: "descriptive" } : { width: "auto", variant: "default" }),
              (k[24] = O),
              (k[25] = y))
            : (y = k[25])
          let E = y
          k[26] !== T
            ? ((f = "thumbnail" === T ? { group: "group/share-access", size: "xl", align: "start" } : { size: "3xl" }),
              (k[26] = T),
              (k[27] = f))
            : (f = k[27])
          let P = f
          ;(k[28] === Symbol.for("react.memo_cache_sentinel")
            ? ((g = (0, n.jsx)(o.Aq_, {})), (k[28] = g))
            : (g = k[28]),
            k[29] !== q || k[30] !== P.align || k[31] !== P.group || k[32] !== P.size || k[33] !== B
              ? ((v = (0, n.jsxs)(s.$, {
                  className: P.group,
                  color: "secondary",
                  variant: "ghost",
                  size: P.size,
                  iconSize: "sm",
                  pill: !1,
                  gutterSize: "sm",
                  opticallyAlign: P.align,
                  disabled: q,
                  children: [B, g],
                })),
                (k[29] = q),
                (k[30] = P.align),
                (k[31] = P.group),
                (k[32] = P.size),
                (k[33] = B),
                (k[34] = v))
              : (v = k[34]),
            k[35] !== q || k[36] !== v
              ? ((x = (0, n.jsx)(i.W1.Trigger, { disabled: q, children: v })), (k[35] = q), (k[36] = v), (k[37] = x))
              : (x = k[37]))
          let $ = E.width,
            K = E.variant
          if (k[38] !== q || k[39] !== C || k[40] !== S) {
            let e
            ;(k[42] !== q || k[43] !== S
              ? ((e = (e) =>
                  (0, n.jsxs)(
                    i.W1.RadioItem,
                    {
                      indicatorVariant: "checkmark",
                      value: e.value,
                      disabled: q || e.disabled,
                      children: [
                        e.icon,
                        (0, n.jsxs)("span", {
                          className: "flex min-w-0 flex-1 flex-col wrap-anywhere",
                          children: [
                            (0, n.jsx)("span", { children: S(e.value) }),
                            null == e.description ? null : (0, n.jsx)(i.W1.Description, { children: e.description }),
                          ],
                        }),
                      ],
                    },
                    e.value,
                  )),
                (k[42] = q),
                (k[43] = S),
                (k[44] = e))
              : (e = k[44]),
              (b = C.filter(l).map(e)),
              (k[38] = q),
              (k[39] = C),
              (k[40] = S),
              (k[41] = b))
          } else b = k[41]
          return (
            k[45] !== D || k[46] !== b || k[47] !== M
              ? ((_ = (0, n.jsx)(i.W1.RadioGroup, { value: M, onChange: D, children: b })),
                (k[45] = D),
                (k[46] = b),
                (k[47] = M),
                (k[48] = _))
              : (_ = k[48]),
            k[49] !== A || k[50] !== E.variant || k[51] !== E.width || k[52] !== _
              ? ((j = (0, n.jsxs)(i.W1.Content, { align: "start", width: $, variant: K, children: [_, A] })),
                (k[49] = A),
                (k[50] = E.variant),
                (k[51] = E.width),
                (k[52] = _),
                (k[53] = j))
              : (j = k[53]),
            k[54] !== z || k[55] !== x || k[56] !== j
              ? ((w = (0, n.jsxs)(i.W1, { onOpen: z, children: [x, j] })),
                (k[54] = z),
                (k[55] = x),
                (k[56] = j),
                (k[57] = w))
              : (w = k[57]),
            w
          )
        },
      },
    )
  },
  yz5L(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("Uokk"),
      i = a("X3K1"),
      o = a("wuZu")
    a.d(
      t,
      {},
      {
        A: function (e) {
          let t,
            a,
            l,
            d,
            c,
            u,
            m,
            p = (0, r.c)(12),
            { layout: h } = e,
            y = void 0 === h ? "collaborators" : h,
            f = "access-and-owner" === y ? "flex flex-col gap-3" : "flex flex-col gap-2"
          ;(p[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)("span", {
                className: "sr-only",
                children: (0, n.jsx)(s.A, {
                  id: "shareDialog.loading",
                  defaultMessage: "Loading sharing settings\u2026",
                }),
              })),
              (p[0] = t))
            : (t = p[0]),
            p[1] !== y
              ? ((a =
                  "access-and-owner" === y
                    ? (0, n.jsxs)("div", {
                        className: "flex h-10 items-center gap-3",
                        "aria-hidden": !0,
                        children: [
                          (0, n.jsx)("div", {
                            className: "size-7 shrink-0 overflow-hidden rounded-lg",
                            children: (0, n.jsx)(i.X, { size: "fill" }),
                          }),
                          (0, n.jsx)(i.X, { className: "w-36", size: "md" }),
                        ],
                      })
                    : null),
                (p[1] = y),
                (p[2] = a))
              : (a = p[2]),
            p[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((l = (0, n.jsx)("div", {
                  className: "size-7 overflow-hidden rounded-full",
                  children: (0, n.jsx)(i.X, { size: "fill" }),
                })),
                (p[3] = l))
              : (l = p[3]),
            p[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, n.jsx)("span", {
                  className: "flex h-lh items-center",
                  children: (0, n.jsx)(i.X, { className: "w-36", size: "md" }),
                })),
                (p[4] = d))
              : (d = p[4]),
            p[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = (0, n.jsx)("span", {
                  className: "flex h-lh items-center",
                  children: (0, n.jsx)(i.X, { className: "w-36", size: "md" }),
                })),
                (p[5] = c))
              : (c = p[5]))
          let g = "owner" === y ? "me-4 w-12" : "w-12"
          return (
            p[6] !== g
              ? ((u = (0, n.jsx)("div", {
                  "aria-hidden": !0,
                  children: (0, n.jsx)(o.h, {
                    avatar: l,
                    label: d,
                    secondaryLabel: c,
                    trailingContent: (0, n.jsx)(i.X, { className: g, size: "md" }),
                  }),
                })),
                (p[6] = g),
                (p[7] = u))
              : (u = p[7]),
            p[8] !== f || p[9] !== a || p[10] !== u
              ? ((m = (0, n.jsxs)("div", { className: f, role: "status", "aria-busy": "true", children: [t, a, u] })),
                (p[8] = f),
                (p[9] = a),
                (p[10] = u),
                (p[11] = m))
              : (m = p[11]),
            m
          )
        },
      },
    )
  },
  jnsB(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("LPKZ"),
      i = a.n(s),
      o = a("Uokk"),
      l = a("MM0V"),
      d = a("X3K1"),
      c = a("YYxE"),
      u = a("yz5L")
    function m() {
      return (0, n.jsx)(o.A, { id: "shareDialog.loadingLinkAccess", defaultMessage: "Loading link access\u2026" })
    }
    a.d(
      t,
      { Az: () => u.A },
      {
        DN: function (e) {
          let t,
            a = (0, r.c)(3),
            { isLoading: s, onRetry: i } = e
          return (
            a[0] !== s || a[1] !== i
              ? ((t = s
                  ? (0, n.jsx)(u.A, {})
                  : (0, n.jsx)(l.l, {
                      type: "error",
                      role: "alert",
                      content: (0, n.jsx)(o.A, {
                        id: "shareDialog.loadError",
                        defaultMessage: "Could not load sharing permissions",
                      }),
                      primaryCtaText:
                        null == i ? void 0 : (0, n.jsx)(o.A, { id: "shareDialog.retry", defaultMessage: "Retry" }),
                      onPrimaryCtaClick: i,
                    })),
                (a[0] = s),
                (a[1] = i),
                (a[2] = t))
              : (t = a[2]),
            t
          )
        },
        gE: function () {
          let e,
            t = (0, r.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)("div", {
                  className: "flex items-center justify-between gap-3",
                  children: (0, n.jsx)(c.d, {
                    disabled: !0,
                    iconVariant: "thumbnail",
                    options: [{ value: "loading", icon: (0, n.jsx)(d.X, { as: "span", size: "fill" }) }],
                    value: "loading",
                    renderLabel: m,
                    onChange: i(),
                  }),
                })),
                (t[0] = e))
              : (e = t[0]),
            e
          )
        },
      },
    )
  },
  hrBt(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      i = a("fo2r"),
      o = a("bVeK"),
      l = a("eGPX")
    a.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            a,
            d = (0, r.c)(5),
            { expanded: c } = e,
            u = !(0, i.Ul)(l.x) && "transition-transform",
            m = c
              ? "rotate-0 opacity-0 group-hover/summary-panel-item:opacity-100 group-focus-visible/summary-panel-item:opacity-100 [@media(hover:none)]:opacity-100"
              : "-rotate-90"
          return (
            d[0] !== u || d[1] !== m ? ((t = (0, s.A)(u, m)), (d[0] = u), (d[1] = m), (d[2] = t)) : (t = d[2]),
            d[3] !== t ? ((a = (0, n.jsx)(o.Aq_, { className: t })), (d[3] = t), (d[4] = a)) : (a = d[4]),
            a
          )
        },
      },
    )
  },
  MIZk(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("JyQW"),
      i = a("on57"),
      o = a("AApV"),
      l = a("Uokk"),
      d = a("ygO2"),
      c = a("ZtSy"),
      u = a("bVeK"),
      m = a("IZV1"),
      p = a("hrBt")
    let h =
        "group group/summary-panel-item relative isolate flex min-h-token-button-composer group-data-[summary-panel-density=compact]/summary-panel:min-h-7 w-full min-w-0 items-center data-[multiline=true]:items-start gap-token-button-composer-gap group-data-[summary-row-density=comfortable]/summary-row-density:gap-2 rounded-sm border-0 bg-transparent px-0 py-1 text-start group-data-[summary-panel-variant=dynamic-isle]/summary-panel:min-h-min group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row group-data-[variant=card]/summary-card:min-h-10 group-data-[variant=card]/summary-card:gap-3 group-data-[variant=card]/summary-card:rounded-none group-data-[variant=card]/summary-card:px-3 group-data-[variant=card]/summary-card:py-2 group-data-[variant=card]/summary-card:after:pointer-events-none group-data-[variant=card]/summary-card:after:absolute group-data-[variant=card]/summary-card:after:end-0 group-data-[variant=card]/summary-card:after:start-10 group-data-[variant=card]/summary-card:after:top-full group-data-[variant=card]/summary-card:after:h-px group-data-[variant=card]/summary-card:after:bg-border",
      y =
        "cursor-interaction before:absolute before:inset-y-0 before:-inset-x-2 before:-z-10 before:rounded-sm before:content-[''] hover:before:bg-secondary-ghost-hover group-data-[variant=card]/summary-card:before:inset-x-0 group-data-[variant=card]/summary-card:before:rounded-none",
      f = { background: y, foreground: "cursor-interaction hover:text-default" },
      g =
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
      v =
        "icon-sm flex items-center justify-center browser:group-data-[summary-panel-variant=dynamic-isle]/summary-panel:size-4 [&_svg]:size-full",
      x = {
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
      _ = {
        intrinsic: null,
        custom: null,
        glyph:
          "icon-sm browser:group-data-[summary-panel-variant=dynamic-isle]/summary-panel:size-4 [&>*]:size-full [&_svg]:size-full",
        preview: null,
        status: "icon-xs [&>*]:size-full [&_svg]:size-full",
        thumbnail: "relative size-12 overflow-hidden rounded-xl bg-surface-secondary text-default",
      },
      j = { critical: "text-chart-red", default: "text-default", muted: "text-tertiary" },
      w = {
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
        o,
        l,
        d,
        c,
        u,
        m,
        p,
        h = (0, r.c)(22)
      h[0] !== e
        ? (({ children: t, className: a, tone: o, truncate: l, variant: d, visibility: c, ...s } = e),
          (h[0] = e),
          (h[1] = t),
          (h[2] = a),
          (h[3] = s),
          (h[4] = o),
          (h[5] = l),
          (h[6] = d),
          (h[7] = c))
        : ((t = h[1]), (a = h[2]), (s = h[3]), (o = h[4]), (l = h[5]), (d = h[6]), (c = h[7]))
      let y = void 0 !== l && l,
        f = void 0 === d ? "text" : d,
        g = void 0 === c ? "always" : c,
        v = y ? "max-w-1/2 min-w-0 shrink" : "shrink-0",
        x = j[void 0 === o ? "muted" : o],
        b = w[f],
        _ =
          "interaction" === g &&
          "opacity-0 group-focus-visible/summary-panel-item:opacity-100 group-focus-within/summary-panel-item:opacity-100 group-hover/summary-panel-item:opacity-100 group-aria-expanded/summary-panel-item:opacity-100",
        k =
          "rest" === g &&
          "group-focus-within/summary-panel-item:opacity-0 group-hover/summary-panel-item:opacity-0 group-has-[[aria-expanded=true]]/summary-panel-item:opacity-0"
      return (
        h[8] !== a || h[9] !== v || h[10] !== x || h[11] !== b || h[12] !== _ || h[13] !== k
          ? ((u = (0, i.A)(
              "flex items-center group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
              v,
              x,
              b,
              _,
              k,
              a,
            )),
            (h[8] = a),
            (h[9] = v),
            (h[10] = x),
            (h[11] = b),
            (h[12] = _),
            (h[13] = k),
            (h[14] = u))
          : (u = h[14]),
        h[15] !== t || h[16] !== y
          ? ((m = y ? (0, n.jsx)("span", { className: "text-fade-truncate", children: t }) : t),
            (h[15] = t),
            (h[16] = y),
            (h[17] = m))
          : (m = h[17]),
        h[18] !== s || h[19] !== u || h[20] !== m
          ? ((p = (0, n.jsx)("span", {
              ...s,
              className: u,
              "data-slot": "thread-summary-panel-item-meta",
              children: m,
            })),
            (h[18] = s),
            (h[19] = u),
            (h[20] = m),
            (h[21] = p))
          : (p = h[21]),
        p
      )
    }
    function N(e) {
      let t,
        a,
        o,
        l,
        c,
        u,
        m,
        p,
        h,
        y,
        f,
        x,
        b = (0, r.c)(24)
      b[0] !== e
        ? (({
            children: t,
            className: a,
            color: m,
            disableTooltip: o,
            label: l,
            shortcut: u,
            tooltipContent: p,
            ...c
          } = e),
          (b[0] = e),
          (b[1] = t),
          (b[2] = a),
          (b[3] = o),
          (b[4] = l),
          (b[5] = c),
          (b[6] = u),
          (b[7] = m),
          (b[8] = p))
        : ((t = b[1]), (a = b[2]), (o = b[3]), (l = b[4]), (c = b[5]), (u = b[6]), (m = b[7]), (p = b[8]))
      let _ = void 0 === m ? "ghost" : m,
        j = void 0 === p ? l : p
      return (
        b[9] !== a ? ((h = (0, i.A)("size-6", g, a)), (b[9] = a), (b[10] = h)) : (h = b[10]),
        b[11] !== t ? ((y = (0, n.jsx)("span", { className: v, children: t })), (b[11] = t), (b[12] = y)) : (y = b[12]),
        b[13] !== _ || b[14] !== l || b[15] !== c || b[16] !== h || b[17] !== y
          ? ((f = (0, n.jsx)(d.$, {
              ...c,
              "aria-label": l,
              className: h,
              color: _,
              "data-slot": "thread-summary-panel-icon-button",
              focusRing: "inset",
              size: "icon",
              uniform: !0,
              children: y,
            })),
            (b[13] = _),
            (b[14] = l),
            (b[15] = c),
            (b[16] = h),
            (b[17] = y),
            (b[18] = f))
          : (f = b[18]),
        b[19] !== o || b[20] !== u || b[21] !== f || b[22] !== j
          ? ((x = (0, n.jsx)(s.m, { disabled: o, content: j, shortcut: u, openDelay: 250, children: f })),
            (b[19] = o),
            (b[20] = u),
            (b[21] = f),
            (b[22] = j),
            (b[23] = x))
          : (x = b[23]),
        x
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
            d,
            c,
            m,
            p,
            y,
            v,
            b,
            _,
            j,
            w,
            k,
            N,
            I,
            A = (0, r.c)(36)
          A[0] !== e
            ? (({
                children: t,
                className: a,
                disabled: c,
                interaction: m,
                multiline: p,
                ref: d,
                showChevron: y,
                tone: v,
                type: b,
                unread: _,
                ...s
              } = e),
              (A[0] = e),
              (A[1] = t),
              (A[2] = a),
              (A[3] = s),
              (A[4] = d),
              (A[5] = c),
              (A[6] = m),
              (A[7] = p),
              (A[8] = y),
              (A[9] = v),
              (A[10] = b),
              (A[11] = _))
            : ((t = A[1]),
              (a = A[2]),
              (s = A[3]),
              (d = A[4]),
              (c = A[5]),
              (m = A[6]),
              (p = A[7]),
              (y = A[8]),
              (v = A[9]),
              (b = A[10]),
              (_ = A[11]))
          let C = void 0 !== c && c,
            M = void 0 === m ? "background" : m,
            S = void 0 !== p && p,
            D = void 0 === y || y,
            z = void 0 === v ? "default" : v,
            q = void 0 === b ? "button" : b,
            T = void 0 !== _ && _,
            U = (0, o.useId)()
          A[12] !== s || A[13] !== T || A[14] !== U
            ? ((j = T ? [s["aria-describedby"], U].filter(Boolean).join(" ") : s["aria-describedby"]),
              (A[12] = s),
              (A[13] = T),
              (A[14] = U),
              (A[15] = j))
            : (j = A[15])
          let R = j,
            B = !C && f[M],
            O = x[z]
          A[16] !== a || A[17] !== O || A[18] !== B
            ? ((w = (0, i.A)(h, B, g, "disabled:cursor-not-allowed disabled:not-aria-busy:text-tertiary", O, a)),
              (A[16] = a),
              (A[17] = O),
              (A[18] = B),
              (A[19] = w))
            : (w = A[19])
          let E = S || void 0
          return (
            A[20] !== T || A[21] !== U
              ? ((k = T
                  ? (0, n.jsxs)(n.Fragment, {
                      children: [
                        (0, n.jsx)("span", {
                          "aria-hidden": !0,
                          className: "h-1.5 w-1.5 shrink-0 rounded-full bg-accent",
                        }),
                        (0, n.jsx)("span", {
                          id: U,
                          className: "sr-only",
                          children: (0, n.jsx)(l.A, { id: "sidebar.navItem.unread", defaultMessage: "Unread updates" }),
                        }),
                      ],
                    })
                  : null),
                (A[20] = T),
                (A[21] = U),
                (A[22] = k))
              : (k = A[22]),
            A[23] !== D
              ? ((N =
                  D &&
                  (0, n.jsx)(u.uM3, {
                    className: "hidden text-tertiary group-data-[variant=card]/summary-card:block",
                  })),
                (A[23] = D),
                (A[24] = N))
              : (N = A[24]),
            A[25] !== t ||
            A[26] !== R ||
            A[27] !== C ||
            A[28] !== s ||
            A[29] !== d ||
            A[30] !== w ||
            A[31] !== E ||
            A[32] !== k ||
            A[33] !== N ||
            A[34] !== q
              ? ((I = (0, n.jsxs)("button", {
                  ...s,
                  "aria-describedby": R,
                  className: w,
                  "data-slot": "thread-summary-panel-item-button",
                  "data-multiline": E,
                  disabled: C,
                  ref: d,
                  type: q,
                  children: [t, k, N],
                })),
                (A[25] = t),
                (A[26] = R),
                (A[27] = C),
                (A[28] = s),
                (A[29] = d),
                (A[30] = w),
                (A[31] = E),
                (A[32] = k),
                (A[33] = N),
                (A[34] = q),
                (A[35] = I))
              : (I = A[35]),
            I
          )
        },
        DZ: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d = (0, r.c)(10)
          return (
            d[0] !== e
              ? (({ children: t, className: a, ...s } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = s))
              : ((t = d[1]), (a = d[2]), (s = d[3])),
            d[4] !== a ? ((o = (0, i.A)("ms-auto flex items-center gap-0.5", a)), (d[4] = a), (d[5] = o)) : (o = d[5]),
            d[6] !== t || d[7] !== s || d[8] !== o
              ? ((l = (0, n.jsx)("span", {
                  ...s,
                  className: o,
                  "data-slot": "thread-summary-panel-section-actions",
                  children: t,
                })),
                (d[6] = t),
                (d[7] = s),
                (d[8] = o),
                (d[9] = l))
              : (l = d[9]),
            l
          )
        },
        I: function (e) {
          let t,
            a,
            o,
            l,
            d,
            c,
            u,
            m,
            p = (0, r.c)(17)
          return (
            p[0] !== e
              ? (({ children: t, className: a, label: o, ...l } = e),
                (p[0] = e),
                (p[1] = t),
                (p[2] = a),
                (p[3] = o),
                (p[4] = l))
              : ((t = p[1]), (a = p[2]), (o = p[3]), (l = p[4])),
            p[5] !== a
              ? ((d = (0, i.A)(
                  "-me-2 size-token-button-composer flex cursor-interaction items-center justify-center rounded-sm text-tertiary hover:text-default",
                  g,
                  a,
                )),
                (p[5] = a),
                (p[6] = d))
              : (d = p[6]),
            p[7] !== t ? ((c = (0, n.jsx)("span", { className: v, children: t })), (p[7] = t), (p[8] = c)) : (c = p[8]),
            p[9] !== o || p[10] !== l || p[11] !== d || p[12] !== c
              ? ((u = (0, n.jsx)("a", {
                  ...l,
                  "aria-label": o,
                  className: d,
                  "data-slot": "thread-summary-panel-item-action-link",
                  children: c,
                })),
                (p[9] = o),
                (p[10] = l),
                (p[11] = d),
                (p[12] = c),
                (p[13] = u))
              : (u = p[13]),
            p[14] !== o || p[15] !== u
              ? ((m = (0, n.jsx)(s.m, { content: o, openDelay: 250, children: u })),
                (p[14] = o),
                (p[15] = u),
                (p[16] = m))
              : (m = p[16]),
            m
          )
        },
        Je: k,
        MW: N,
        Qw: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d,
            c,
            u,
            h,
            y,
            f,
            g = (0, r.c)(22)
          g[0] !== e
            ? (({ children: t, className: a, description: s, expanded: o, truncate: d, ...l } = e),
              (g[0] = e),
              (g[1] = t),
              (g[2] = a),
              (g[3] = s),
              (g[4] = o),
              (g[5] = l),
              (g[6] = d))
            : ((t = g[1]), (a = g[2]), (s = g[3]), (o = g[4]), (l = g[5]), (d = g[6]))
          let v = void 0 === d || d
          ;(g[7] !== a
            ? ((c = (0, i.A)(
                "min-w-0 flex-1 text-sm group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
                a,
              )),
              (g[7] = a),
              (g[8] = c))
            : (c = g[8]),
            g[9] !== t || g[10] !== v
              ? ((u = v ? (0, n.jsx)(m.E, { animateOnGroupHover: !0, children: t }) : t),
                (g[9] = t),
                (g[10] = v),
                (g[11] = u))
              : (u = g[11]),
            g[12] !== l || g[13] !== c || g[14] !== u
              ? ((h = (0, n.jsx)("span", {
                  ...l,
                  className: c,
                  "data-slot": "thread-summary-panel-item-label",
                  children: u,
                })),
                (g[12] = l),
                (g[13] = c),
                (g[14] = u),
                (g[15] = h))
              : (h = g[15]))
          let x = h
          g[16] !== o || g[17] !== x
            ? ((y =
                null == o
                  ? x
                  : (0, n.jsxs)("span", {
                      className: "flex min-w-0 items-center gap-1",
                      children: [x, (0, n.jsx)(p.d, { expanded: o })],
                    })),
              (g[16] = o),
              (g[17] = x),
              (g[18] = y))
            : (y = g[18])
          let b = y
          return (
            g[19] !== s || g[20] !== b
              ? ((f =
                  null == s
                    ? b
                    : (0, n.jsxs)("span", {
                        className:
                          "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:gap-0",
                        children: [
                          b,
                          (0, n.jsx)(k, {
                            children: (0, n.jsx)("span", { className: "text-fade-truncate", children: s }),
                          }),
                        ],
                      })),
                (g[19] = s),
                (g[20] = b),
                (g[21] = f))
              : (f = g[21]),
            f
          )
        },
        T5: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d,
            c = (0, r.c)(12)
          c[0] !== e
            ? (({ children: t, className: a, type: o, ...s } = e),
              (c[0] = e),
              (c[1] = t),
              (c[2] = a),
              (c[3] = s),
              (c[4] = o))
            : ((t = c[1]), (a = c[2]), (s = c[3]), (o = c[4]))
          let u = void 0 === o ? "button" : o
          return (
            c[5] !== a
              ? ((l = (0, i.A)(
                  "flex size-4 cursor-interaction items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring [&>img]:size-4 [&>svg]:size-4",
                  a,
                )),
                (c[5] = a),
                (c[6] = l))
              : (l = c[6]),
            c[7] !== t || c[8] !== s || c[9] !== l || c[10] !== u
              ? ((d = (0, n.jsx)("button", {
                  ...s,
                  className: l,
                  "data-slot": "thread-summary-panel-item-avatar-button",
                  type: u,
                  children: t,
                })),
                (c[7] = t),
                (c[8] = s),
                (c[9] = l),
                (c[10] = u),
                (c[11] = d))
              : (d = c[11]),
            d
          )
        },
        X6: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d,
            c = (0, r.c)(12)
          return (
            c[0] !== e
              ? (({ children: t, className: a, density: s, ...o } = e),
                (c[0] = e),
                (c[1] = t),
                (c[2] = a),
                (c[3] = s),
                (c[4] = o))
              : ((t = c[1]), (a = c[2]), (s = c[3]), (o = c[4])),
            c[5] !== a
              ? ((l = (0, i.A)(
                  "relative z-10 flex min-w-0 flex-col gap-0.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:gap-0 group-data-[variant=card]/summary-card:mx-0 group-data-[variant=card]/summary-card:gap-0 group-data-[variant=card]/summary-card:px-0",
                  "group/summary-row-density",
                  a,
                )),
                (c[5] = a),
                (c[6] = l))
              : (l = c[6]),
            c[7] !== t || c[8] !== s || c[9] !== o || c[10] !== l
              ? ((d = (0, n.jsx)("div", {
                  ...o,
                  className: l,
                  "data-slot": "thread-summary-panel-item-group",
                  "data-summary-row-density": s,
                  children: t,
                })),
                (c[7] = t),
                (c[8] = s),
                (c[9] = o),
                (c[10] = l),
                (c[11] = d))
              : (d = c[11]),
            d
          )
        },
        _W: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d = (0, r.c)(10)
          return (
            d[0] !== e
              ? (({ children: t, className: a, ...s } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = s))
              : ((t = d[1]), (a = d[2]), (s = d[3])),
            d[4] !== a
              ? ((o = (0, i.A)(
                  "flex shrink-0 items-center gap-token-button-composer-gap [&_img]:size-4 [&_svg]:size-4",
                  a,
                )),
                (d[4] = a),
                (d[5] = o))
              : (o = d[5]),
            d[6] !== t || d[7] !== s || d[8] !== o
              ? ((l = (0, n.jsx)("span", {
                  ...s,
                  className: o,
                  "data-slot": "thread-summary-panel-item-avatar-group",
                  children: t,
                })),
                (d[6] = t),
                (d[7] = s),
                (d[8] = o),
                (d[9] = l))
              : (l = d[9]),
            l
          )
        },
        s7: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d,
            c,
            m,
            p,
            f,
            g,
            v,
            b = (0, r.c)(26)
          b[0] !== e
            ? (({
                children: t,
                className: a,
                disabled: l,
                interactive: d,
                multiline: c,
                ref: o,
                showChevron: m,
                tone: p,
                ...s
              } = e),
              (b[0] = e),
              (b[1] = t),
              (b[2] = a),
              (b[3] = s),
              (b[4] = o),
              (b[5] = l),
              (b[6] = d),
              (b[7] = c),
              (b[8] = m),
              (b[9] = p))
            : ((t = b[1]),
              (a = b[2]),
              (s = b[3]),
              (o = b[4]),
              (l = b[5]),
              (d = b[6]),
              (c = b[7]),
              (m = b[8]),
              (p = b[9]))
          let _ = void 0 !== l && l,
            j = void 0 !== d && d,
            w = void 0 !== c && c,
            k = void 0 === m || m,
            N = _ || void 0,
            I = x[void 0 === p ? "default" : p],
            A = !_ && j && y,
            C = _ && "cursor-not-allowed text-tertiary"
          b[10] !== a || b[11] !== I || b[12] !== A || b[13] !== C
            ? ((f = (0, i.A)(h, I, A, C, a)), (b[10] = a), (b[11] = I), (b[12] = A), (b[13] = C), (b[14] = f))
            : (f = b[14])
          let M = w || void 0
          return (
            b[15] !== j || b[16] !== k
              ? ((g =
                  j &&
                  k &&
                  (0, n.jsx)(u.uM3, {
                    className: "hidden text-tertiary group-data-[variant=card]/summary-card:block",
                  })),
                (b[15] = j),
                (b[16] = k),
                (b[17] = g))
              : (g = b[17]),
            b[18] !== t || b[19] !== s || b[20] !== o || b[21] !== f || b[22] !== M || b[23] !== g || b[24] !== N
              ? ((v = (0, n.jsxs)("div", {
                  ...s,
                  "aria-disabled": N,
                  className: f,
                  "data-slot": "thread-summary-panel-item",
                  "data-multiline": M,
                  ref: o,
                  children: [t, g],
                })),
                (b[18] = t),
                (b[19] = s),
                (b[20] = o),
                (b[21] = f),
                (b[22] = M),
                (b[23] = g),
                (b[24] = N),
                (b[25] = v))
              : (v = b[25]),
            v
          )
        },
        sW: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d,
            c,
            u = (0, r.c)(15)
          u[0] !== e
            ? (({ children: t, className: a, variant: o, ...s } = e),
              (u[0] = e),
              (u[1] = t),
              (u[2] = a),
              (u[3] = s),
              (u[4] = o))
            : ((t = u[1]), (a = u[2]), (s = u[3]), (o = u[4]))
          let m = void 0 === o ? "glyph" : o,
            p = _[m],
            h = b[m]
          return (
            u[5] !== a || u[6] !== h
              ? ((l = (0, i.A)(
                  "me-2 flex shrink-0 items-center justify-center group-data-[multiline=true]/summary-panel-item:h-lh group-data-[summary-row-density=comfortable]/summary-row-density:me-0 group-data-[variant=card]/summary-card:me-0 group-data-[variant=card]/summary-card:w-4",
                  "in-data-[nested-summary-items]:ms-6",
                  h,
                  a,
                )),
                (u[5] = a),
                (u[6] = h),
                (u[7] = l))
              : (l = u[7]),
            u[8] !== t || u[9] !== p
              ? ((d =
                  null == p
                    ? t
                    : (0, n.jsx)("span", {
                        className: (0, i.A)("flex shrink-0 items-center justify-center", p),
                        children: t,
                      })),
                (u[8] = t),
                (u[9] = p),
                (u[10] = d))
              : (d = u[10]),
            u[11] !== s || u[12] !== l || u[13] !== d
              ? ((c = (0, n.jsx)("span", {
                  ...s,
                  className: l,
                  "data-slot": "thread-summary-panel-item-leading",
                  children: d,
                })),
                (u[11] = s),
                (u[12] = l),
                (u[13] = d),
                (u[14] = c))
              : (c = u[14]),
            c
          )
        },
        uj: function (e) {
          let t,
            a = (0, r.c)(2)
          return (
            a[0] !== e ? ((t = (0, n.jsx)(N, { className: "-me-1.5", ...e })), (a[0] = e), (a[1] = t)) : (t = a[1]),
            t
          )
        },
        uq: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d = (0, r.c)(10)
          d[0] !== e
            ? (({ className: t, tone: s, ...a } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = s))
            : ((t = d[1]), (a = d[2]), (s = d[3]))
          let u = x[void 0 === s ? "default" : s]
          return (
            d[4] !== t || d[5] !== u
              ? ((o = (0, i.A)(h, y, g, u, "no-underline", t)), (d[4] = t), (d[5] = u), (d[6] = o))
              : (o = d[6]),
            d[7] !== a || d[8] !== o
              ? ((l = (0, n.jsx)(c.G, { ...a, className: o, "data-slot": "thread-summary-panel-item-link" })),
                (d[7] = a),
                (d[8] = o),
                (d[9] = l))
              : (l = d[9]),
            l
          )
        },
        ye: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d,
            c = (0, r.c)(12)
          c[0] !== e
            ? (({ children: t, className: a, type: o, ...s } = e),
              (c[0] = e),
              (c[1] = t),
              (c[2] = a),
              (c[3] = s),
              (c[4] = o))
            : ((t = c[1]), (a = c[2]), (s = c[3]), (o = c[4]))
          let u = void 0 === o ? "button" : o
          return (
            c[5] !== a
              ? ((l = (0, i.A)(
                  "flex min-w-0 flex-1 self-stretch cursor-interaction items-center gap-token-button-composer-gap group-data-[summary-row-density=comfortable]/summary-row-density:gap-2 group-data-[variant=card]/summary-card:gap-3 border-0 bg-transparent p-0 text-start text-inherit disabled:cursor-not-allowed after:absolute after:inset-y-0 after:-inset-x-2 after:-z-10 after:content-[''] group-data-[variant=card]/summary-card:after:inset-x-0",
                  g,
                  a,
                )),
                (c[5] = a),
                (c[6] = l))
              : (l = c[6]),
            c[7] !== t || c[8] !== s || c[9] !== l || c[10] !== u
              ? ((d = (0, n.jsx)("button", {
                  ...s,
                  className: l,
                  "data-slot": "thread-summary-panel-item-trigger",
                  type: u,
                  children: t,
                })),
                (c[7] = t),
                (c[8] = s),
                (c[9] = l),
                (c[10] = u),
                (c[11] = d))
              : (d = c[11]),
            d
          )
        },
        zQ: function (e) {
          let t,
            a,
            s,
            o,
            l,
            d,
            c,
            u,
            m,
            p,
            h,
            y,
            f,
            g,
            v = (0, r.c)(28)
          v[0] !== e
            ? (({
                align: c,
                placement: u,
                children: t,
                className: a,
                visibility: m,
                onClick: s,
                onKeyDown: o,
                onPointerDown: l,
                ...d
              } = e),
              (v[0] = e),
              (v[1] = t),
              (v[2] = a),
              (v[3] = s),
              (v[4] = o),
              (v[5] = l),
              (v[6] = d),
              (v[7] = c),
              (v[8] = u),
              (v[9] = m))
            : ((t = v[1]),
              (a = v[2]),
              (s = v[3]),
              (o = v[4]),
              (l = v[5]),
              (d = v[6]),
              (c = v[7]),
              (u = v[8]),
              (m = v[9]))
          let x = void 0 === c ? "content" : c,
            b = void 0 === u ? "inline" : u,
            _ = void 0 === m ? "always" : m
          return (
            v[10] !== x || v[11] !== a || v[12] !== b || v[13] !== _
              ? ((p = (0, i.A)(
                  "flex h-5 shrink-0 items-center",
                  {
                    "-me-1.5": "section-actions" === x,
                    "me-2 w-15 justify-center": "preview" === x,
                    "absolute inset-y-0 end-0 my-auto": "overlay" === b,
                  },
                  "interaction" === _ && [
                    "pointer-events-none opacity-0 group-focus-within/summary-panel-item:pointer-events-auto group-focus-within/summary-panel-item:opacity-100 group-hover/summary-panel-item:pointer-events-auto group-hover/summary-panel-item:opacity-100 has-[[aria-expanded=true]]:pointer-events-auto has-[[aria-expanded=true]]:opacity-100",
                    "inline" === b && "pointer-coarse:pointer-events-auto pointer-coarse:opacity-100",
                  ],
                  a,
                )),
                (v[10] = x),
                (v[11] = a),
                (v[12] = b),
                (v[13] = _),
                (v[14] = p))
              : (p = v[14]),
            v[15] !== s
              ? ((h = (e) => {
                  ;(e.stopPropagation(), s?.(e))
                }),
                (v[15] = s),
                (v[16] = h))
              : (h = v[16]),
            v[17] !== o
              ? ((y = (e) => {
                  ;(e.stopPropagation(), o?.(e))
                }),
                (v[17] = o),
                (v[18] = y))
              : (y = v[18]),
            v[19] !== l
              ? ((f = (e) => {
                  ;(e.stopPropagation(), l?.(e))
                }),
                (v[19] = l),
                (v[20] = f))
              : (f = v[20]),
            v[21] !== t || v[22] !== d || v[23] !== p || v[24] !== h || v[25] !== y || v[26] !== f
              ? ((g = (0, n.jsx)("span", {
                  ...d,
                  className: p,
                  "data-slot": "thread-summary-panel-item-actions",
                  role: "presentation",
                  onClick: h,
                  onKeyDown: y,
                  onPointerDown: f,
                  children: t,
                })),
                (v[21] = t),
                (v[22] = d),
                (v[23] = p),
                (v[24] = h),
                (v[25] = y),
                (v[26] = f),
                (v[27] = g))
              : (g = v[27]),
            g
          )
        },
      },
    )
  },
  Nwje(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      i = a("gLTP"),
      o = a("RmvK"),
      l = a("nucZ"),
      d = a("V9Lw"),
      c = a.n(d),
      u = a("fo2r"),
      m = a("AApV"),
      p = a("tSEg"),
      h = a("eGPX"),
      y = a("V8uZ"),
      f = a("m5G2"),
      g = a("Nwp9"),
      v = a("hrBt"),
      x = a("ZAU2")
    let b = { height: 0, opacity: 0, marginTop: 0 },
      _ = { height: "auto", opacity: 1, marginTop: 2 },
      j = (0, g.Kn)((e) => `thread-summary-panel-section-expanded-${e}`, null),
      w = (0, u.bD)(p.GD, (e) => "pending")
    function k(e) {
      let t,
        a,
        s,
        i,
        d,
        c = (0, r.c)(19),
        { className: u, animateContentResize: p, children: h, collapsible: g, sectionContentClassName: v } = e,
        x = void 0 === g || g,
        j = (0, o.tF)(),
        [w, k] = (0, m.useState)(null),
        N = !j,
        I = !j,
        A = !!x && b
      c[0] !== x ? ((t = x ? _ : {}), (c[0] = x), (c[1] = t)) : (t = c[1])
      let C = p ? (w ?? "auto") : "auto"
      c[2] !== t || c[3] !== C ? ((a = { ...t, height: C }), (c[2] = t), (c[3] = C), (c[4] = a)) : (a = c[4])
      let M = x ? b : void 0
      return (
        c[5] !== p
          ? ((s = p
              ? (e) =>
                  (0, f.J)({
                    axis: "height",
                    target: e,
                    onChange: (e) => {
                      let { height: t } = e
                      return k(t)
                    },
                  })
              : void 0),
            (c[5] = p),
            (c[6] = s))
          : (s = c[6]),
        c[7] !== h || c[8] !== v || c[9] !== s
          ? ((i = (0, n.jsx)("div", { ref: s, className: v, children: h })),
            (c[7] = h),
            (c[8] = v),
            (c[9] = s),
            (c[10] = i))
          : (i = c[10]),
        c[11] !== u || c[12] !== i || c[13] !== N || c[14] !== I || c[15] !== A || c[16] !== a || c[17] !== M
          ? ((d = (0, n.jsx)(l.P.div, {
              className: u,
              "aria-hidden": N,
              inert: I,
              initial: A,
              animate: a,
              exit: M,
              transition: y.X7,
              children: i,
            })),
            (c[11] = u),
            (c[12] = i),
            (c[13] = N),
            (c[14] = I),
            (c[15] = A),
            (c[16] = a),
            (c[17] = M),
            (c[18] = d))
          : (d = c[18]),
        d
      )
    }
    function N(e) {
      let t,
        a,
        i,
        o,
        l,
        d,
        c,
        u = (0, r.c)(31),
        {
          inset: m,
          surface: p,
          mode: h,
          headingLevel: y,
          headingId: f,
          after: g,
          children: x,
          isExpanded: b,
          onToggle: _,
          titleSuffix: j,
          collapsedSummary: w,
        } = e
      u[0] !== x
        ? ((t = (0, n.jsx)("span", { className: "truncate", children: x })), (u[0] = x), (u[1] = t))
        : (t = u[1])
      let k = b ? null : j
      ;(u[2] !== b ? ((a = (0, n.jsx)(v.d, { expanded: b })), (u[2] = b), (u[3] = a)) : (a = u[3]),
        u[4] !== w || u[5] !== b
          ? ((i =
              b || null == w
                ? null
                : (0, n.jsx)("span", { className: "ms-auto flex min-w-0 items-center", children: w })),
            (u[4] = w),
            (u[5] = b),
            (u[6] = i))
          : (i = u[6]),
        u[7] !== b || u[8] !== _ || u[9] !== t || u[10] !== k || u[11] !== a || u[12] !== i
          ? ((o = (0, n.jsxs)("button", {
              "aria-expanded": b,
              className:
                "group/summary-panel-item -ms-[3.5px] inline-flex min-w-0 flex-1 cursor-interaction items-center gap-1 rounded-xl py-0.5 ps-[3.5px] pe-1 text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
              onClick: _,
              type: "button",
              children: [t, k, a, i],
            })),
            (u[7] = b),
            (u[8] = _),
            (u[9] = t),
            (u[10] = k),
            (u[11] = a),
            (u[12] = i),
            (u[13] = o))
          : (o = u[13]))
      let N = o,
        I = 2 === y ? "h2" : "h3",
        A = N
      if ("heading" === h) {
        let e
        ;(u[14] !== I || u[15] !== x
          ? ((e = (0, n.jsx)(I, { className: "min-w-0 truncate select-none", children: x })),
            (u[14] = I),
            (u[15] = x),
            (u[16] = e))
          : (e = u[16]),
          (A = e))
      } else if (f) {
        let e
        ;(u[17] !== I || u[18] !== f || u[19] !== N
          ? ((e = (0, n.jsx)(I, { id: f, className: "flex min-w-0 flex-1", children: N })),
            (u[17] = I),
            (u[18] = f),
            (u[19] = N),
            (u[20] = e))
          : (e = u[20]),
          (A = e))
      }
      let C =
          "panel" === p
            ? "bg-[var(--app-shell-panel-background,var(--color-surface))] before:bg-[var(--app-shell-panel-background,var(--color-surface))]"
            : "bg-surface-elevated-secondary before:bg-surface-elevated-secondary",
        M =
          m &&
          "ps-5 pe-3.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:ps-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:ps-5"
      return (
        u[21] !== C || u[22] !== M
          ? ((l = (0, s.$)(
              "sticky top-2 z-10 flex h-7 w-full min-w-0 items-center justify-start gap-2 pb-0.5 text-sm font-normal text-secondary before:pointer-events-none before:absolute before:inset-x-0 before:-top-2 before:h-2 before:content-[''] group-data-[summary-panel-variant=dynamic-isle]/summary-panel:h-6 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:h-7 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:pb-0 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
              C,
              M,
            )),
            (u[21] = C),
            (u[22] = M),
            (u[23] = l))
          : (l = u[23]),
        u[24] !== g || u[25] !== h
          ? ((d =
              null != g
                ? (0, n.jsx)("div", {
                    className: (0, s.$)("relative flex", "heading" === h ? "min-w-0 flex-1" : "shrink-0"),
                    children: g,
                  })
                : null),
            (u[24] = g),
            (u[25] = h),
            (u[26] = d))
          : (d = u[26]),
        u[27] !== A || u[28] !== l || u[29] !== d
          ? ((c = (0, n.jsxs)("header", { className: l, children: [A, d] })),
            (u[27] = A),
            (u[28] = l),
            (u[29] = d),
            (u[30] = c))
          : (c = u[30]),
        c
      )
    }
    a.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            a,
            o,
            l,
            d,
            y,
            f,
            g,
            v,
            b,
            _,
            I,
            A,
            C,
            M,
            S,
            D,
            z = (0, r.c)(93),
            {
              autoCollapse: q,
              animateContentResize: T,
              sectionKey: U,
              analyticsControl: R,
              after: B,
              children: O,
              mode: E,
              headingLevel: P,
              landmark: $,
              ref: K,
              defaultCollapsed: V,
              inset: F,
              divider: L,
              surface: G,
              spacing: Q,
              persistExpansion: W,
              title: Z,
              titleSuffix: H,
              collapsedSummary: X,
            } = e,
            J = void 0 !== T && T,
            Y = void 0 === E ? "accordion" : E,
            ee = void 0 === $ || $,
            et = void 0 !== V && V,
            ea = void 0 === F || F,
            en = void 0 === G ? "elevated" : G,
            er = void 0 === Q ? "section" : Q,
            es = void 0 === W || W,
            ei = (0, u.gh)(p.GD),
            eo = (0, m.useId)(),
            el = "accordion" === Y && null != P ? eo : void 0,
            { analytics: ed } = (0, m.useContext)(x.G),
            ec = (0, u._U)(w, U),
            eu = (0, u._U)(j, U),
            [em, ep] = (0, m.useState)(!et),
            eh = null != q && "canceled" !== ec,
            ey = (!0 !== q || "collapsed" !== ec) && (es ? (eu ?? !et) : em),
            ef = (0, u.Ul)(h.x),
            eg = ea
              ? "px-5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:px-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:px-5"
              : "px-2"
          z[0] !== eg
            ? ((t = (0, s.$)(
                "flex flex-col gap-0.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:gap-0",
                eg,
              )),
              (z[0] = eg),
              (z[1] = t))
            : (t = z[1])
          let ev = t
          if (
            z[2] !== J ||
            z[3] !== ea ||
            z[4] !== ey ||
            z[5] !== Y ||
            z[6] !== es ||
            z[7] !== ei ||
            z[8] !== U ||
            z[9] !== er
          ) {
            let e
            ;((a = (0, s.$)(
              "relative z-0",
              ("headerless" !== Y || J) && ("standalone" === er ? "overflow-clip" : "overflow-hidden"),
              !ea && "-mx-2",
            )),
              z[14] !== es || z[15] !== ei || z[16] !== U
                ? ((e = (e) => {
                    es ? ei.set(j, U, e) : ep(e)
                  }),
                  (z[14] = es),
                  (z[15] = ei),
                  (z[16] = U),
                  (z[17] = e))
                : (e = z[17]),
              (o = e),
              (l = "headerless" === Y || "heading" === Y || ey),
              (d = (0, s.$)(a, "mt-0.5")),
              (z[2] = J),
              (z[3] = ea),
              (z[4] = ey),
              (z[5] = Y),
              (z[6] = es),
              (z[7] = ei),
              (z[8] = U),
              (z[9] = er),
              (z[10] = a),
              (z[11] = o),
              (z[12] = l),
              (z[13] = d))
          } else ((a = z[10]), (o = z[11]), (l = z[12]), (d = z[13]))
          ;(z[18] !== O || z[19] !== ev
            ? ((y = (0, n.jsx)("div", { className: ev, children: O })), (z[18] = O), (z[19] = ev), (z[20] = y))
            : (y = z[20]),
            z[21] !== d || z[22] !== y
              ? ((f = (0, n.jsx)("div", { className: d, children: y })), (z[21] = d), (z[22] = y), (z[23] = f))
              : (f = z[23]))
          let ex = f
          ;(z[24] !== o
            ? ((g = () => ({ collapse: () => o(!1), expand: () => o(!0) })), (z[24] = o), (z[25] = g))
            : (g = z[25]),
            (0, m.useImperativeHandle)(K, g),
            z[26] !== q || z[27] !== ec || z[28] !== eh || z[29] !== ei || z[30] !== U
              ? ((v = () => {
                  if (!eh) return
                  if (!q) {
                    "collapsed" === ec && ei.set(w, U, "pending")
                    return
                  }
                  if ("pending" !== ec) return
                  let e = window.setTimeout(() => {
                    ei.set(w, U, "collapsed")
                  }, 3e4)
                  return () => window.clearTimeout(e)
                }),
                (b = [q, ec, eh, ei, U]),
                (z[26] = q),
                (z[27] = ec),
                (z[28] = eh),
                (z[29] = ei),
                (z[30] = U),
                (z[31] = v),
                (z[32] = b))
              : ((v = z[31]), (b = z[32])),
            (0, m.useEffect)(v, b),
            z[33] !== J || z[34] !== O || z[35] !== ex || z[36] !== a || z[37] !== ev || z[38] !== l || z[39] !== ef
              ? ((_ = ef
                  ? l && ex
                  : (0, n.jsx)(i.N, {
                      initial: !1,
                      children:
                        l &&
                        (0, n.jsx)(
                          k,
                          { className: a, animateContentResize: J, sectionContentClassName: ev, children: O },
                          "content",
                        ),
                    })),
                (z[33] = J),
                (z[34] = O),
                (z[35] = ex),
                (z[36] = a),
                (z[37] = ev),
                (z[38] = l),
                (z[39] = ef),
                (z[40] = _))
              : (_ = z[40]))
          let eb = _
          if ("card" === Y || "plain" === Y) {
            let e,
              t,
              a,
              r,
              i,
              o = "card" === Y ? "gap-1" : "gap-2"
            ;(z[41] !== o
              ? ((e = (0, s.$)(
                  "flex min-w-0 flex-col group-data-[summary-panel-variant=dynamic-isle]/summary-panel:py-4",
                  o,
                )),
                (z[41] = o),
                (z[42] = e))
              : (e = z[42]),
              z[43] !== B || z[44] !== Y || z[45] !== Z
                ? ((t =
                    null != Z || null != B
                      ? (0, n.jsxs)("header", {
                          className: (0, s.$)(
                            "flex min-w-0 items-center justify-between gap-2 text-sm text-secondary select-none group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
                            "card" === Y && "px-1",
                          ),
                          children: [
                            null != Z ? (0, n.jsx)("h3", { className: "truncate", children: Z }) : null,
                            c()(B) ? B({ isExpanded: !0 }) : B,
                          ],
                        })
                      : null),
                  (z[43] = B),
                  (z[44] = Y),
                  (z[45] = Z),
                  (z[46] = t))
                : (t = z[46]))
            let l =
                "card" === Y
                  ? "group/summary-card overflow-hidden rounded-2xl border border-default"
                  : "flex min-w-0 flex-col",
              d = "card" === Y ? "card" : void 0
            return (
              z[47] !== J || z[48] !== O || z[49] !== ef
                ? ((a =
                    J && !ef
                      ? (0, n.jsx)(k, {
                          className: "overflow-hidden",
                          animateContentResize: !0,
                          collapsible: !1,
                          sectionContentClassName: "",
                          children: O,
                        })
                      : O),
                  (z[47] = J),
                  (z[48] = O),
                  (z[49] = ef),
                  (z[50] = a))
                : (a = z[50]),
              z[51] !== l || z[52] !== d || z[53] !== a
                ? ((r = (0, n.jsx)("div", { className: l, "data-variant": d, children: a })),
                  (z[51] = l),
                  (z[52] = d),
                  (z[53] = a),
                  (z[54] = r))
                : (r = z[54]),
              z[55] !== e || z[56] !== t || z[57] !== r
                ? ((i = (0, n.jsxs)("section", { className: e, children: [t, r] })),
                  (z[55] = e),
                  (z[56] = t),
                  (z[57] = r),
                  (z[58] = i))
                : (i = z[58]),
              i
            )
          }
          z[59] !== B ||
          z[60] !== ed ||
          z[61] !== R ||
          z[62] !== X ||
          z[63] !== el ||
          z[64] !== P ||
          z[65] !== ea ||
          z[66] !== ey ||
          z[67] !== Y ||
          z[68] !== o ||
          z[69] !== en ||
          z[70] !== Z ||
          z[71] !== H
            ? ((I =
                "headerless" !== Y
                  ? (0, n.jsx)(N, {
                      headingLevel: P,
                      headingId: el,
                      inset: ea,
                      surface: en,
                      after: c()(B) ? B({ isExpanded: ey }) : B,
                      mode: Y,
                      isExpanded: ey,
                      onToggle: () => {
                        ;(R && (0, x.X)(ed, R), o(!ey))
                      },
                      titleSuffix: H,
                      collapsedSummary: X,
                      children: Z,
                    })
                  : null),
              (z[59] = B),
              (z[60] = ed),
              (z[61] = R),
              (z[62] = X),
              (z[63] = el),
              (z[64] = P),
              (z[65] = ea),
              (z[66] = ey),
              (z[67] = Y),
              (z[68] = o),
              (z[69] = en),
              (z[70] = Z),
              (z[71] = H),
              (z[72] = I))
            : (I = z[72])
          let e_ = "heading" === Y && null == O ? null : eb
          z[73] !== I || z[74] !== e_
            ? ((A = (0, n.jsxs)(n.Fragment, { children: [I, e_] })), (z[73] = I), (z[74] = e_), (z[75] = A))
            : (A = z[75])
          let ej = A,
            ew =
              "nested" === er
                ? "pt-3"
                : "pb-2 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:py-2 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:first:pt-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:first:pt-2 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:last:pb-4",
            ek =
              (void 0 === L || L) &&
              "after:absolute after:bottom-0 after:border-b-hairline after:border-default after:content-[''] last:after:hidden",
            eN = ea
              ? "after:inset-x-5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:after:inset-x-4"
              : "after:inset-x-0",
            eI = "accordion" !== Y || ey || "standalone" === er ? "last:pb-0" : "last:pb-0.5"
          return (
            z[76] !== ew || z[77] !== ek || z[78] !== eN || z[79] !== eI
              ? ((C = (0, s.$)("relative z-0 flex flex-col", ew, ek, eN, eI)),
                (z[76] = ew),
                (z[77] = ek),
                (z[78] = eN),
                (z[79] = eI),
                (z[80] = C))
              : (C = z[80]),
            z[81] !== eh || z[82] !== ei || z[83] !== U
              ? ((M = eh
                  ? () => {
                      ei.set(w, U, "canceled")
                    }
                  : void 0),
                (z[81] = eh),
                (z[82] = ei),
                (z[83] = U),
                (z[84] = M))
              : (M = z[84]),
            z[85] !== ej || z[86] !== el || z[87] !== ee
              ? ((S = el ? (0, n.jsx)("section", { "aria-labelledby": ee ? el : void 0, children: ej }) : ej),
                (z[85] = ej),
                (z[86] = el),
                (z[87] = ee),
                (z[88] = S))
              : (S = z[88]),
            z[89] !== C || z[90] !== M || z[91] !== S
              ? ((D = (0, n.jsx)("section", { role: "presentation", className: C, onClick: M, children: S })),
                (z[89] = C),
                (z[90] = M),
                (z[91] = S),
                (z[92] = D))
              : (D = z[92]),
            D
          )
        },
      },
    )
  },
  ZAU2(e, t, a) {
    var n = a("iRMi"),
      r = a("AApV"),
      s = a("yGJW")
    let i = (0, r.createContext)({ fullWidth: !1, isVisible: !0, isAnimating: !1, placement: "floating" })
    a.d(
      t,
      {},
      {
        G: i,
        X: function (e, t) {
          e &&
            (0, s.yy)(e.scope, n.CodexThreadSummaryPanelInteraction, {
              control: t,
              layout: e.layout,
              routeKind: e.scope.value.routeKind,
            })
        },
      },
    )
  },
  duD4(e, t, a) {
    function n(e, [t, a]) {
      return Math.min(a, Math.max(t, e))
    }
    ;((0, Object.defineProperty)(n, "name", { value: "clamp", configurable: !0 }), a.d(t, {}, { q: n }))
  },
}
//# sourceMappingURL=687929.29b44e9761.js.map
