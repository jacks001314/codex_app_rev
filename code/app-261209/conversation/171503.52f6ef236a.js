export const __rspack_esm_ids = [171503]
export const __webpack_modules__ = {
  zFqg() {},
  rGeA(e, t, n) {
    var a = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, a.jsxs)("svg", {
          width: 21,
          height: 21,
          viewBox: "0 0 21 21",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, a.jsx)("path", {
              d: "M10.6 9.70459C11.0142 9.70461 11.35 10.0404 11.35 10.4546V13.7876C11.35 14.2018 11.0142 14.5376 10.6 14.5376C10.1858 14.5376 9.84998 14.2018 9.84998 13.7876V10.4546C9.84998 10.0404 10.1858 9.70459 10.6 9.70459Z",
              fill: "currentColor",
            }),
            (0, a.jsx)("path", {
              d: "M10.6 6.2876C11.1292 6.28762 11.558 6.71732 11.558 7.24658C11.5578 7.77569 11.1291 8.20457 10.6 8.20459C10.0708 8.20459 9.64215 7.7757 9.64197 7.24658C9.64197 6.71731 10.0707 6.2876 10.6 6.2876Z",
              fill: "currentColor",
            }),
            (0, a.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M10.6 2.53955C14.9713 2.53955 18.515 6.08326 18.515 10.4546C18.515 14.8259 14.9713 18.3696 10.6 18.3696C6.22864 18.3696 2.68494 14.8259 2.68494 10.4546C2.68494 6.08326 6.22864 2.53955 10.6 2.53955ZM10.6 3.86963C6.96318 3.86963 4.01501 6.81779 4.01501 10.4546C4.01501 14.0914 6.96318 17.0396 10.6 17.0396C14.2368 17.0396 17.1849 14.0914 17.1849 10.4546C17.1849 6.81779 14.2368 3.86963 10.6 3.86963Z",
              fill: "currentColor",
            }),
          ],
        })))
  },
  qRqa(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("JyQW"),
      l = n("on57"),
      s = n("nucZ"),
      o = n("fo2r"),
      c = n("AApV"),
      d = n("gbrq"),
      u = n("ygO2"),
      f = n("bVeK"),
      h = n("RNul"),
      m = n("tSEg"),
      p = n("I7bK"),
      g = n("Wz6P")
    function v(e) {
      let t,
        n,
        s,
        o,
        c,
        d,
        h,
        m = (0, i.c)(29),
        {
          actions: p,
          children: g,
          footer: v,
          shellHeaderControlsSpacer: y,
          leading: w,
          navigation: b,
          renderSlots: j,
          placement: C,
          showHeader: S,
          variant: k,
          onKeyDown: M,
        } = e,
        A = void 0 === C ? "shell" : C,
        I = void 0 === S || S,
        R = void 0 === k ? "default" : k
      m[0] !== e.closeLabel || m[1] !== e.onClose || m[2] !== e.showCloseButton
        ? ((t =
            !1 === e.showCloseButton
              ? null
              : (0, a.jsx)(r.m, {
                  content: e.closeLabel,
                  openDelay: 250,
                  children: (0, a.jsx)(u.$, {
                    "aria-label": e.closeLabel,
                    color: "ghost",
                    size: "toolbar",
                    uniform: !0,
                    onClick: e.onClose,
                    children: (0, a.jsx)(f.pgK, {}),
                  }),
                })),
          (m[0] = e.closeLabel),
          (m[1] = e.onClose),
          (m[2] = e.showCloseButton),
          (m[3] = t))
        : (t = m[3])
      let D = t
      m[4] !== p || m[5] !== D || m[6] !== w || m[7] !== b || m[8] !== A || m[9] !== y || m[10] !== I || m[11] !== R
        ? ((n = I
            ? (0, a.jsx)(x, {
                actions: p,
                closeAction: D,
                shellHeaderControlsSpacer: y,
                leading: w,
                navigation: b,
                placement: A,
                variant: R,
              })
            : null),
          (m[4] = p),
          (m[5] = D),
          (m[6] = w),
          (m[7] = b),
          (m[8] = A),
          (m[9] = y),
          (m[10] = I),
          (m[11] = R),
          (m[12] = n))
        : (n = m[12])
      let L = n
      m[13] !== g
        ? ((s = (0, a.jsx)("div", { className: "flex min-h-0 flex-1 flex-col", children: g })),
          (m[13] = g),
          (m[14] = s))
        : (s = m[14])
      let U = s
      m[15] !== v || m[16] !== R
        ? ((o =
            null == v
              ? null
              : (0, a.jsx)("div", {
                  className:
                    "summary" === R
                      ? "pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface from-50% via-surface/50 via-75% to-transparent p-6"
                      : "shrink-0 border-t border-default p-panel",
                  children: "summary" === R ? (0, a.jsx)("div", { className: "pointer-events-auto", children: v }) : v,
                })),
          (m[15] = v),
          (m[16] = R),
          (m[17] = o))
        : (o = m[17])
      let N = o,
        _ = "summary" === R && "relative"
      return (
        m[18] !== _
          ? ((c = (0, l.A)("@container/app-shell-detail-panel flex h-full min-h-0 flex-col bg-surface", _)),
            (m[18] = _),
            (m[19] = c))
          : (c = m[19]),
        m[20] !== U || m[21] !== N || m[22] !== L || m[23] !== j
          ? ((d =
              null == j
                ? (0, a.jsxs)(a.Fragment, { children: [L, U, N] })
                : j({
                    headerRows: null == L ? [] : [{ id: "detail-panel-header", height: "content", content: L }],
                    content: (0, a.jsxs)("div", {
                      className: "relative flex h-full min-h-0 flex-col",
                      children: [U, N],
                    }),
                  })),
            (m[20] = U),
            (m[21] = N),
            (m[22] = L),
            (m[23] = j),
            (m[24] = d))
          : (d = m[24]),
        m[25] !== M || m[26] !== c || m[27] !== d
          ? ((h = (0, a.jsx)("div", { className: c, role: "presentation", onKeyDown: M, children: d })),
            (m[25] = M),
            (m[26] = c),
            (m[27] = d),
            (m[28] = h))
          : (h = m[28]),
        h
      )
    }
    function x(e) {
      let t,
        n,
        r,
        s,
        o,
        d,
        u,
        f = (0, i.c)(36),
        {
          actions: h,
          closeAction: m,
          shellHeaderControlsSpacer: g,
          leading: v,
          navigation: x,
          placement: w,
          variant: b,
        } = e,
        j = (0, c.useContext)(p.f$),
        C = "shell" === w ? j : null
      ;(f[0] !== C ? ((t = null == C ? null : (0, a.jsx)(y, {})), (f[0] = C), (f[1] = t)) : (t = f[1]),
        f[2] !== v || f[3] !== t
          ? ((n = (0, a.jsxs)(a.Fragment, { children: [t, v] })), (f[2] = v), (f[3] = t), (f[4] = n))
          : (n = f[4]))
      let S = n,
        k = "shell" === w && "draggable"
      if (null == x) {
        let e,
          t,
          n,
          i,
          r,
          s = "summary" === b ? "min-h-toolbar border-b border-default px-6 py-3" : "h-toolbar px-toolbar"
        f[5] !== k || f[6] !== s
          ? ((e = (0, l.A)("flex min-w-0 shrink-0 items-center gap-2", k, s)), (f[5] = k), (f[6] = s), (f[7] = e))
          : (e = f[7])
        let o = "summary" === b && "flex-1"
        return (
          f[8] !== o ? ((t = (0, l.A)("flex min-w-0 items-center", o)), (f[8] = o), (f[9] = t)) : (t = f[9]),
          f[10] !== S || f[11] !== t
            ? ((n = (0, a.jsx)("div", { className: t, children: S })), (f[10] = S), (f[11] = t), (f[12] = n))
            : (n = f[12]),
          f[13] !== h || f[14] !== m || f[15] !== g
            ? ((i = (0, a.jsxs)("div", {
                className: "ms-auto flex min-w-0 shrink-0 items-center gap-1.5",
                children: [h, m, g],
              })),
              (f[13] = h),
              (f[14] = m),
              (f[15] = g),
              (f[16] = i))
            : (i = f[16]),
          f[17] !== e || f[18] !== n || f[19] !== i
            ? ((r = (0, a.jsxs)("div", { className: e, children: [n, i] })),
              (f[17] = e),
              (f[18] = n),
              (f[19] = i),
              (f[20] = r))
            : (r = f[20]),
          r
        )
      }
      return (
        f[21] !== k
          ? ((r = (0, l.A)(
              "grid h-toolbar min-w-0 shrink-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 px-toolbar [@container_app-shell-detail-panel_(max-width:899px)]:grid-cols-[auto_minmax(0,1fr)_auto] [@container_app-shell-detail-panel_(max-width:899px)]:gap-1",
              k,
            )),
            (f[21] = k),
            (f[22] = r))
          : (r = f[22]),
        f[23] !== S
          ? ((s = (0, a.jsx)("div", { className: "flex min-w-0 items-center gap-2 justify-self-start", children: S })),
            (f[23] = S),
            (f[24] = s))
          : (s = f[24]),
        f[25] !== x
          ? ((o = (0, a.jsx)("div", {
              className:
                "min-w-0 justify-self-center [@container_app-shell-detail-panel_(max-width:899px)]:w-full [@container_app-shell-detail-panel_(max-width:899px)]:justify-self-stretch",
              children: x,
            })),
            (f[25] = x),
            (f[26] = o))
          : (o = f[26]),
        f[27] !== h || f[28] !== m || f[29] !== g
          ? ((d = (0, a.jsxs)("div", {
              className: "flex min-w-0 shrink-0 items-center justify-end gap-1 justify-self-end",
              children: [h, m, g],
            })),
            (f[27] = h),
            (f[28] = m),
            (f[29] = g),
            (f[30] = d))
          : (d = f[30]),
        f[31] !== r || f[32] !== s || f[33] !== o || f[34] !== d
          ? ((u = (0, a.jsxs)("div", { className: r, children: [s, o, d] })),
            (f[31] = r),
            (f[32] = s),
            (f[33] = o),
            (f[34] = d),
            (f[35] = u))
          : (u = f[35]),
        u
      )
    }
    function y() {
      let e,
        t = (0, i.c)(2),
        { titleBarLeftInset: n, isContentFullWidth: r } = (0, p.Fd)()
      return r
        ? (t[0] !== n
            ? ((e = (0, a.jsx)(s.P.div, {
                "aria-hidden": !0,
                className: "pointer-events-none h-full shrink-0",
                style: { width: n },
              })),
              (t[0] = n),
              (t[1] = e))
            : (e = t[1]),
          e)
        : null
    }
    n.d(
      t,
      {},
      {
        JR: v,
        Sn: function (e) {
          let t,
            n,
            r,
            l,
            s = (0, i.c)(16),
            { behavior: u, children: f, isOpen: h, onClose: p, paneWidth: v, presentation: x } = e,
            y = void 0 === u ? "controlled" : u,
            w = void 0 === h || h,
            b = (0, o.gh)(m.GD)
          s[0] !== p ? ((t = () => p?.()), (s[0] = p), (s[1] = t)) : (t = s[1])
          let j = (0, c.useEffectEvent)(t)
          return (
            s[2] !== y || s[3] !== j || s[4] !== w || s[5] !== b
              ? ((n = () => ("persistent" === y ? (0, d.BX)(b) : (0, d._S)(b, w, j))),
                (s[2] = y),
                (s[3] = j),
                (s[4] = w),
                (s[5] = b),
                (s[6] = n))
              : (n = s[6]),
            s[7] !== y || s[8] !== w || s[9] !== b
              ? ((r = [y, w, b]), (s[7] = y), (s[8] = w), (s[9] = b), (s[10] = r))
              : (r = s[10]),
            (0, c.useLayoutEffect)(n, r),
            s[11] !== f || s[12] !== w || s[13] !== v || s[14] !== x
              ? ((l = w
                  ? (0, a.jsx)(g.D, {
                      paneWidth: v,
                      presentation: x,
                      children: (0, a.jsx)("div", { className: "h-full", children: f }),
                    })
                  : null),
                (s[11] = f),
                (s[12] = w),
                (s[13] = v),
                (s[14] = x),
                (s[15] = l))
              : (l = s[15]),
            l
          )
        },
        vr: function (e) {
          let t,
            n,
            r,
            l,
            s,
            o = (0, i.c)(9)
          return (
            o[0] !== e
              ? (({ loadingLabel: t, ...n } = e), (o[0] = e), (o[1] = t), (o[2] = n))
              : ((t = o[1]), (n = o[2])),
            o[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, a.jsx)(h.y, { className: "icon-lg" })), (o[3] = r))
              : (r = o[3]),
            o[4] !== t
              ? ((l = (0, a.jsxs)("div", {
                  className: "flex h-full items-center justify-center",
                  role: "status",
                  children: [r, (0, a.jsx)("span", { className: "sr-only", children: t })],
                })),
                (o[4] = t),
                (o[5] = l))
              : (l = o[5]),
            o[6] !== n || o[7] !== l
              ? ((s = (0, a.jsx)(v, { ...n, children: l })), (o[6] = n), (o[7] = l), (o[8] = s))
              : (s = o[8]),
            s
          )
        },
      },
    )
  },
  Q2Qp(e, t, n) {
    var a = n("AApV")
    let i = (0, a.createContext)({ current: null }),
      r = (0, a.createContext)(null),
      l = (0, a.createContext)(null)
    n.d(t, {}, { Hi: r, Kf: i, x_: l })
  },
  Wz6P(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("dNkn"),
      l = n("QcW8")
    n.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            n,
            s,
            o = (0, i.c)(10),
            { children: c, paneWidth: d, presentation: u, reserveTitlebarInset: f } = e,
            h = void 0 !== f && f
          o[0] !== c || o[1] !== h
            ? ((t = h
                ? (0, a.jsx)("div", {
                    className: "h-full min-h-0 [--viewer-header-start-inset:var(--app-shell-titlebar-left-inset,0px)]",
                    children: c,
                  })
                : c),
              (o[0] = c),
              (o[1] = h),
              (o[2] = t))
            : (t = o[2])
          let m = t
          o[3] !== c || o[4] !== m || o[5] !== d
            ? ((n = null == c ? null : { content: m, paneWidth: d }), (o[3] = c), (o[4] = m), (o[5] = d), (o[6] = n))
            : (n = o[6])
          let p = n
          return (
            o[7] !== p || o[8] !== u
              ? ((s =
                  "over-tabs" === u
                    ? (0, a.jsx)(r.F, { signal: l.ih, value: p })
                    : (0, a.jsx)(r.F, { signal: l.k3, value: p })),
                (o[7] = p),
                (o[8] = u),
                (o[9] = s))
              : (s = o[9]),
            s
          )
        },
        H: function () {
          let e,
            t = (0, i.c)(1)
          return (
            t[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(r.F, { signal: l.k3, value: "tabs" })), (t[0] = e))
              : (e = t[0]),
            e
          )
        },
      },
    )
  },
  lixQ(e, t, n) {
    n.d(t, { X: () => f, l: () => h })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("fo2r"),
      l = n("AApV"),
      s = n("gbrq"),
      o = n("i7gm"),
      c = n("I7bK"),
      d = n("QcW8")
    function u(e, t) {
      let n = e.ownerDocument,
        a = n.activeElement
      if (!(a instanceof HTMLElement) || !e.contains(a)) return void t()
      let i = !1,
        r = () => {
          i = !0
        }
      ;(n.addEventListener("focusin", r, !0),
        t(),
        queueMicrotask(() => {
          ;(n.removeEventListener("focusin", r, !0),
            !i && a.isConnected && e.contains(a) && n.activeElement === n.body && a.focus({ preventScroll: !0 }))
        }))
    }
    function f(e) {
      let t,
        n,
        u = (0, i.c)(11),
        { children: f, target: h } = e,
        m = (0, l.useContext)(c.f$),
        p = m?.titlebarSlots?.[h],
        g = (0, r.Ul)("content" === h ? d.ih : null),
        v = (0, r.Ul)("content" === h ? s.SZ : null),
        x = (0, r.Ul)("content" === h ? s.yN : null),
        y = "content" === h && (!v || !x || null != g),
        w = "content" === h && (null != g || (v && !x))
      if (null == p) {
        let e
        return (u[0] !== f ? ((e = (0, a.jsx)(a.Fragment, { children: f })), (u[0] = f), (u[1] = e)) : (e = u[1]), e)
      }
      let b = w ? "hidden" : "contents",
        j = ("content" === h && !w) || void 0,
        C = y || void 0
      return (
        u[2] !== f || u[3] !== y || u[4] !== b || u[5] !== j || u[6] !== C
          ? ((t = (0, a.jsx)("div", {
              className: b,
              "data-app-shell-titlebar-strip": j,
              "aria-hidden": C,
              inert: y,
              children: f,
            })),
            (u[2] = f),
            (u[3] = y),
            (u[4] = b),
            (u[5] = j),
            (u[6] = C),
            (u[7] = t))
          : (t = u[7]),
        u[8] !== p || u[9] !== t
          ? ((n = (0, a.jsx)(o.s, { container: p, children: t })), (u[8] = p), (u[9] = t), (u[10] = n))
          : (n = u[10]),
        n
      )
    }
    function h(e) {
      let t,
        n,
        r,
        s = (0, i.c)(4),
        { container: o } = e,
        c = (0, l.useRef)(null)
      return (
        s[0] !== o
          ? ((t = () => {
              let e = c.current
              return (
                u(o, () => e?.appendChild(o)),
                () => {
                  o.parentNode === e && u(o, () => o.remove())
                }
              )
            }),
            (n = [o]),
            (s[0] = o),
            (s[1] = t),
            (s[2] = n))
          : ((t = s[1]), (n = s[2])),
        (0, l.useLayoutEffect)(t, n),
        s[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)("div", { ref: c, className: "min-w-0 flex-1" })), (s[3] = r))
          : (r = s[3]),
        r
      )
    }
  },
  b4XH(e, t, n) {
    var a = n("niyd"),
      i = n("fo2r"),
      r = n("AApV"),
      l = n("I7bK"),
      s = n("QcW8"),
      o = n("IDNd"),
      c = n("tSEg"),
      d = n("OxhE")
    let u = (0, i.vP)(c.GD, null),
      f = (0, i.i1)(c.GD, (e, { get: t }) => {
        let n = t(s.bW)
        return (null != n && null == n.titlebarTabId) || (t(u) ?? n?.titlebarTabId ?? null) !== e
          ? "toolbar"
          : null == n
            ? "route-titlebar"
            : "workspace-titlebar"
      })
    function h(e, t) {
      let n = (0, r.useContext)(l.f$),
        a = (0, r.useContext)(o.Gc),
        s =
          t &&
          a &&
          n?.hasPageSurface &&
          !n.hasCustomTitleBar &&
          !n.isContentFullWidth &&
          ("string" != typeof e || n.hasTitlebarHeader)
      return (0, i._U)(s ? f : null, e) ?? "toolbar"
    }
    function m() {
      return Symbol("viewer-preview")
    }
    n.d(
      t,
      {},
      {
        Im: h,
        WN: function (e) {
          let t = (0, r.useContext)(o.eX)
          return null != e && t === e
        },
        Z6: function (e) {
          let t,
            n,
            i = (0, a.c)(5),
            l = (0, r.useContext)(d.d),
            [s] = (0, r.useState)(m)
          return (
            i[0] !== e || i[1] !== s || i[2] !== l
              ? ((t = () => {
                  if (e && null != l)
                    return (
                      l.set(u, s),
                      () => {
                        l.get(u) === s && l.set(u, null)
                      }
                    )
                }),
                (n = [e, l, s]),
                (i[0] = e),
                (i[1] = s),
                (i[2] = l),
                (i[3] = t),
                (i[4] = n))
              : ((t = i[3]), (n = i[4])),
            (0, r.useLayoutEffect)(t, n),
            h(s, e && null != l)
          )
        },
      },
    )
  },
  Q7WN(e, t, n) {
    var a = n("gbzJ"),
      i = n("GaA7")
    n.d(
      t,
      {},
      {
        A: function () {
          return (0, a.iE)() && null != i.appServices.applicationMenu
        },
      },
    )
  },
  FHYD(e, t, n) {
    n.d(t, { $: () => m })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("on57"),
      l = n("AApV"),
      s = n("wD9O"),
      o = n("i7gm"),
      c = n("TNWb"),
      d = n("jZDY")
    let u = {
        left: { axis: "x", sign: -1, grow: "ArrowLeft", shrink: "ArrowRight" },
        right: { axis: "x", sign: 1, grow: "ArrowRight", shrink: "ArrowLeft" },
        top: { axis: "y", sign: -1, grow: "ArrowUp", shrink: "ArrowDown" },
        bottom: { axis: "y", sign: 1, grow: "ArrowDown", shrink: "ArrowUp" },
      },
      f = {
        left: { position: "z-40 bottom-0 left-0 w-4", offset: "-translate-x-2", outside: "after:right-1/2" },
        right: { position: "z-20 right-0 bottom-0 w-4", offset: "translate-x-2", outside: "after:left-1/2" },
        top: { position: "z-20 top-0 right-0 left-0 h-4", offset: "-translate-y-2", outside: "after:bottom-1/2" },
        bottom: { position: "z-20 right-0 bottom-0 left-0 h-4", offset: "translate-y-2", outside: "after:top-1/2" },
      },
      h = {
        x: {
          orientation: "vertical",
          cursor: "cursor-col-resize active:cursor-col-resize",
          padding: "py-2",
          after: "after:inset-y-0 after:start-1/2 after:-ms-px after:w-full",
          line: "m-auto h-full w-px",
          inset: "mx-auto my-(--radius-2xl-base) w-px",
          gradient: "bg-gradient-to-b from-transparent via-text/25 to-transparent",
        },
        y: {
          orientation: "horizontal",
          cursor: "cursor-row-resize active:cursor-row-resize",
          padding: "px-2",
          after: "after:inset-0 after:translate-y-1/2",
          line: "m-auto h-px w-full",
          inset: "mx-(--radius-2xl-base) my-auto h-px flex-1",
          gradient: "bg-gradient-to-r from-transparent via-text/25 to-transparent",
        },
      }
    function m(e) {
      let t,
        n,
        r,
        o,
        d,
        f,
        h,
        m,
        x,
        y,
        w = (0, i.c)(61),
        {
          allowPointerOverflow: b,
          ariaLabel: j,
          currentSize: C,
          edge: S,
          defaultSize: k,
          extendIntoToolbar: M,
          getCurrentSize: A,
          hitArea: I,
          indicator: R,
          indicatorVisibility: D,
          keyboardStep: L,
          maximumSize: U,
          minimumSize: N,
          observePointerResize: _,
          onResizeEnd: T,
          onResizingChange: E,
          pointerHoverDelay: P,
          layer: O,
          resizeFromCenter: F,
          setSize: G,
        } = e,
        z = void 0 !== b && b,
        B = void 0 === S ? "right" : S,
        q = void 0 === M || M,
        $ = void 0 === I ? "centered" : I,
        V = void 0 === R ? "gradient" : R,
        W = void 0 === D ? "hover" : D,
        K = void 0 === L ? 10 : L,
        Q = void 0 === O ? "local" : O,
        Z = void 0 !== F && F,
        H = (0, s.dz)(),
        [J, X] = (0, l.useState)(!1),
        Y = (0, l.useRef)(null),
        ee = (0, l.useRef)(void 0)
      ;(w[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => ee.current?.cancel()), (n = []), (w[0] = t), (w[1] = n))
        : ((t = w[0]), (n = w[1])),
        (0, l.useEffect)(t, n))
      let et = "x" === u[B].axis,
        en = null != j && null != N && null != U
      ;(w[2] !== z ||
      w[3] !== B ||
      w[4] !== J ||
      w[5] !== Q ||
      w[6] !== U ||
      w[7] !== N ||
      w[8] !== T ||
      w[9] !== E ||
      w[10] !== Z ||
      w[11] !== et ||
      w[12] !== G ||
      w[13] !== H
        ? ((r = () => {
            if (!J) return
            let e = (e) => ({ x: e.clientX / H, y: e.clientY / H }),
              t = (t) => {
                let n = Y.current
                if (null == n || n.pointerId !== t.pointerId) return
                t.preventDefault()
                let a = e(t)
                if (
                  ((et ? a.x !== n.startPointer.x : a.y !== n.startPointer.y) && (n.didMove = !0),
                  (n.lastSize = g(p(B, a, n, Z), z ? void 0 : N, z ? void 0 : U)),
                  G(n.lastSize),
                  null == n.firstMove || g(n.lastSize, N, U) === g(n.startSize, N, U))
                )
                  return
                let i = t.getCoalescedEvents?.().find((t) => g(p(B, e(t), n, Z), N, U) !== g(n.startSize, N, U))
                ;(n.firstMove(i?.timeStamp ?? t.timeStamp), (n.firstMove = void 0))
              },
              n = () => {
                let e = Y.current
                null != e &&
                  ((Y.current = null),
                  e.didMove && T?.(e.lastSize),
                  e.captureTarget.hasPointerCapture?.(e.pointerId) &&
                    e.captureTarget.releasePointerCapture(e.pointerId),
                  X(!1),
                  E?.(!1))
              },
              a = (t) => {
                let a = Y.current
                null != a &&
                  a.pointerId === t.pointerId &&
                  (t.preventDefault(),
                  a.didMove && ((a.lastSize = g(p(B, e(t), a, Z), z ? void 0 : N, z ? void 0 : U)), G(a.lastSize)),
                  null != ee.current &&
                    (null != a.firstMove || g(a.lastSize, N, U) === g(a.startSize, N, U)
                      ? ee.current.cancel()
                      : ee.current.end()),
                  n())
              },
              i = (e) => {
                Y.current?.pointerId === e.pointerId && (ee.current?.cancel(), n())
              },
              r = (e) => {
                e.target === Y.current?.captureTarget && i(e)
              },
              l =
                "document" === Q
                  ? (0, c.QZ)(() => {
                      ;(0, c.MH)() && (ee.current?.cancel(), n())
                    })
                  : void 0
            return (
              window.addEventListener("pointermove", t),
              window.addEventListener("pointerup", a),
              window.addEventListener("pointercancel", i),
              window.addEventListener("lostpointercapture", r),
              () => {
                ;(window.removeEventListener("pointermove", t),
                  window.removeEventListener("pointerup", a),
                  window.removeEventListener("pointercancel", i),
                  window.removeEventListener("lostpointercapture", r),
                  l?.())
              }
            )
          }),
          (o = [z, B, et, J, U, N, T, E, Q, Z, G, H]),
          (w[2] = z),
          (w[3] = B),
          (w[4] = J),
          (w[5] = Q),
          (w[6] = U),
          (w[7] = N),
          (w[8] = T),
          (w[9] = E),
          (w[10] = Z),
          (w[11] = et),
          (w[12] = G),
          (w[13] = H),
          (w[14] = r),
          (w[15] = o))
        : ((r = w[14]), (o = w[15])),
        (0, l.useEffect)(r, o),
        w[16] !== A || w[17] !== _ || w[18] !== E || w[19] !== H
          ? ((d = (e) => {
              if (0 !== e.button || null != Y.current) return
              ;(e.preventDefault(), e.currentTarget.setPointerCapture?.(e.pointerId))
              let t = A()
              if (
                (ee.current?.cancel(),
                (Y.current = {
                  captureTarget: e.currentTarget,
                  didMove: !1,
                  lastSize: t,
                  pointerId: e.pointerId,
                  startPointer: { x: e.clientX / H, y: e.clientY / H },
                  startSize: t,
                }),
                X(!0),
                E?.(!0),
                null != _)
              )
                try {
                  ;((ee.current = _(e.currentTarget)), (Y.current.firstMove = ee.current?.firstMove))
                } catch {
                  ee.current = void 0
                }
            }),
            (w[16] = A),
            (w[17] = _),
            (w[18] = E),
            (w[19] = H),
            (w[20] = d))
          : (d = w[20]))
      let ea = d
      w[21] !== k || w[22] !== U || w[23] !== N || w[24] !== T || w[25] !== E || w[26] !== G
        ? ((f = (e) => {
            if (2 !== e.detail) return
            ;(e.preventDefault(), ee.current?.cancel(), (Y.current = null), X(!1), E?.(!1))
            let t = g("function" == typeof k ? k() : k, N, U)
            ;(G(t), T?.(t))
          }),
          (w[21] = k),
          (w[22] = U),
          (w[23] = N),
          (w[24] = T),
          (w[25] = E),
          (w[26] = G),
          (w[27] = f))
        : (f = w[27])
      let ei = f
      w[28] !== B ||
      w[29] !== A ||
      w[30] !== K ||
      w[31] !== U ||
      w[32] !== N ||
      w[33] !== T ||
      w[34] !== Z ||
      w[35] !== G
        ? ((h = (e) => {
            let t = (function ({ currentSize: e, edge: t, key: n, keyboardStep: a, maximumSize: i, minimumSize: r }) {
              if ("Home" === n) return r ?? null
              if ("End" === n) return i ?? null
              let { grow: l, shrink: s } = u[t]
              return n !== l && n !== s ? null : g(n === l ? e + a : e - a, r, i)
            })({ currentSize: A(), edge: B, key: e.key, keyboardStep: Z ? 2 * K : K, maximumSize: U, minimumSize: N })
            null != t && (ee.current?.cancel(), e.preventDefault(), e.stopPropagation(), G(t), T?.(t))
          }),
          (w[28] = B),
          (w[29] = A),
          (w[30] = K),
          (w[31] = U),
          (w[32] = N),
          (w[33] = T),
          (w[34] = Z),
          (w[35] = G),
          (w[36] = h))
        : (h = w[36])
      let er = h
      return (
        w[37] !== C || w[38] !== A ? ((m = C ?? A()), (w[37] = C), (w[38] = A), (w[39] = m)) : (m = w[39]),
        w[40] !== U || w[41] !== N || w[42] !== m
          ? ((x = g(m, N, U)), (w[40] = U), (w[41] = N), (w[42] = m), (w[43] = x))
          : (x = w[43]),
        w[44] !== j ||
        w[45] !== B ||
        w[46] !== q ||
        w[47] !== ei ||
        w[48] !== er ||
        w[49] !== ea ||
        w[50] !== $ ||
        w[51] !== V ||
        w[52] !== W ||
        w[53] !== en ||
        w[54] !== J ||
        w[55] !== Q ||
        w[56] !== U ||
        w[57] !== N ||
        w[58] !== P ||
        w[59] !== x
          ? ((y = (0, a.jsx)(v, {
              ariaLabel: j,
              currentSize: x,
              edge: B,
              extendIntoToolbar: q,
              hitArea: $,
              indicator: V,
              indicatorVisibility: W,
              isKeyboardResizable: en,
              isResizing: J,
              maximumSize: U,
              minimumSize: N,
              layer: Q,
              onClick: ei,
              onKeyDown: er,
              onPointerDown: ea,
              pointerHoverDelay: P,
            })),
            (w[44] = j),
            (w[45] = B),
            (w[46] = q),
            (w[47] = ei),
            (w[48] = er),
            (w[49] = ea),
            (w[50] = $),
            (w[51] = V),
            (w[52] = W),
            (w[53] = en),
            (w[54] = J),
            (w[55] = Q),
            (w[56] = U),
            (w[57] = N),
            (w[58] = P),
            (w[59] = x),
            (w[60] = y))
          : (y = w[60]),
        y
      )
    }
    function p(e, t, n, a) {
      let { axis: i, sign: r } = u[e]
      return n.startSize + r * (a ? 2 : 1) * (t[i] - n.startPointer[i])
    }
    function g(e, t, n) {
      return Math.min(Math.max(e, t ?? -1 / 0), n ?? 1 / 0)
    }
    function v(e) {
      let t,
        n,
        c,
        m,
        p,
        g,
        v,
        y,
        w,
        b,
        j,
        C,
        S,
        k,
        M,
        A,
        I,
        R,
        D,
        L,
        U = (0, i.c)(81),
        {
          ariaLabel: N,
          currentSize: _,
          edge: T,
          extendIntoToolbar: E,
          hitArea: P,
          indicator: O,
          indicatorVisibility: F,
          isKeyboardResizable: G,
          isResizing: z,
          maximumSize: B,
          minimumSize: q,
          onClick: $,
          onKeyDown: V,
          onPointerDown: W,
          pointerHoverDelay: K,
          layer: Q,
        } = e,
        Z = `--panel-resizer-${(0, l.useId)()}`,
        H = (0, s.dz)(),
        J = (0, d.I)(),
        [X, Y] = (0, l.useState)(!1),
        [ee, et] = (0, l.useState)(!1),
        en = (0, l.useRef)(void 0)
      ;(U[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => window.clearTimeout(en.current)), (n = []), (U[0] = t), (U[1] = n))
        : ((t = U[0]), (n = U[1])),
        (0, l.useEffect)(t, n))
      let ea = null == K || ee,
        ei = h[u[T].axis],
        er = f[T],
        el = "outside" === P || "after" === P
      U[2] !== N || U[3] !== _ || U[4] !== G || U[5] !== B || U[6] !== q || U[7] !== V
        ? ((c = G ? { ariaLabel: N, minimumSize: q, maximumSize: B, currentSize: _, onKeyDown: V, tabIndex: 0 } : {}),
          (U[2] = N),
          (U[3] = _),
          (U[4] = G),
          (U[5] = B),
          (U[6] = q),
          (U[7] = V),
          (U[8] = c))
        : (c = U[8])
      let es = c
      U[9] !== X ||
      U[10] !== P ||
      U[11] !== ea ||
      U[12] !== z ||
      U[13] !== er.outside ||
      U[14] !== ei.after ||
      U[15] !== ei.cursor ||
      U[16] !== ei.padding
        ? ((m = (0, r.A)(
            "absolute inset-0 flex no-drag",
            z && "pointer-events-auto",
            "inside" === P && ei.padding,
            (ea || z) && ei.cursor,
            X && "ring-2 ring-ring ring-inset",
            "outside" === P && ["after:pointer-events-auto after:absolute after:inset-0", er.outside],
            "after" === P && ["after:pointer-events-auto after:absolute", ei.after],
          )),
          (U[9] = X),
          (U[10] = P),
          (U[11] = ea),
          (U[12] = z),
          (U[13] = er.outside),
          (U[14] = ei.after),
          (U[15] = ei.cursor),
          (U[16] = ei.padding),
          (U[17] = m))
        : (m = U[17])
      let eo = null != K && "motion-safe:transition-opacity motion-safe:duration-basic",
        ec = "inset-solid" === O ? ei.inset : ei.line,
        ed = "gradient" === O ? ei.gradient : "bg-border-strong"
      ;(U[18] !== X || U[19] !== F || U[20] !== ea || U[21] !== z || U[22] !== eo || U[23] !== ec || U[24] !== ed
        ? ((p = (0, r.A)(
            "sidebar-resize-handle-line pointer-events-none",
            eo,
            ec,
            ed,
            z || X
              ? "opacity-100"
              : [
                  "always" === F ? "opacity-50" : "opacity-0",
                  ea && "group-hover/panel-resizer:opacity-100 group-active/panel-resizer:opacity-100",
                ],
          )),
          (U[18] = X),
          (U[19] = F),
          (U[20] = ea),
          (U[21] = z),
          (U[22] = eo),
          (U[23] = ec),
          (U[24] = ed),
          (U[25] = p))
        : (p = U[25]),
        U[26] !== p ? ((g = (0, a.jsx)("div", { className: p })), (U[26] = p), (U[27] = g)) : (g = U[27]),
        U[28] !== m || U[29] !== g
          ? ((v = (0, a.jsx)("div", { "aria-hidden": "true", className: m, children: g })),
            (U[28] = m),
            (U[29] = g),
            (U[30] = v))
          : (v = U[30]))
      let eu = v,
        ef = el ? "pointer-events-none" : "pointer-events-auto"
      ;(U[31] !== ef
        ? ((y = (0, r.A)(
            "group/panel-resizer fixed z-30 touch-none overflow-visible no-drag select-none",
            ef,
            "overlay-rWTixT",
          )),
          (U[31] = ef),
          (U[32] = y))
        : (y = U[32]),
        U[33] !== Z || U[34] !== H
          ? ((w = { positionAnchor: Z, zoom: H }), (U[33] = Z), (U[34] = H), (U[35] = w))
          : (w = U[35]),
        U[36] !== eu || U[37] !== y || U[38] !== w
          ? ((b = (0, a.jsx)("div", { className: y, style: w, children: eu })),
            (U[36] = eu),
            (U[37] = y),
            (U[38] = w),
            (U[39] = b))
          : (b = U[39]))
      let eh = b,
        em = "document" === Q ? x : void 0,
        ep = es.ariaLabel,
        eg = ei.orientation,
        ev = es.maximumSize,
        ex = es.minimumSize,
        ey = es.currentSize,
        ew = el && "pointer-events-none",
        eb = "inside" !== P && er.offset
      ;(U[40] !== T || U[41] !== E || U[42] !== er.position || U[43] !== ew || U[44] !== eb
        ? ((j = (0, r.A)(
            "group/panel-resizer absolute flex touch-none select-none focus:outline-none",
            ew,
            er.position,
            eb,
            (function (e, t) {
              if ("x" === u[e].axis)
                return "titlebar" === t ? "extendsIntoTitlebar-AOn9Dr" : "right" === e && t ? "-top-toolbar" : "top-0"
            })(T, E),
          )),
          (U[40] = T),
          (U[41] = E),
          (U[42] = er.position),
          (U[43] = ew),
          (U[44] = eb),
          (U[45] = j))
        : (j = U[45]),
        U[46] === Symbol.for("react.memo_cache_sentinel") ? ((C = () => Y(!1)), (U[46] = C)) : (C = U[46]),
        U[47] !== ea || U[48] !== $
          ? ((S = (e) => {
              ;(ea || (e.nativeEvent instanceof PointerEvent && "mouse" !== e.nativeEvent.pointerType)) && $(e)
            }),
            (U[47] = ea),
            (U[48] = $),
            (U[49] = S))
          : (S = U[49]),
        U[50] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (e) => Y(e.currentTarget.matches(":focus-visible"))), (U[50] = k))
          : (k = U[50]),
        U[51] !== ea || U[52] !== W
          ? ((M = (e) => {
              ;(ea || "mouse" !== e.pointerType) && W(e)
            }),
            (U[51] = ea),
            (U[52] = W),
            (U[53] = M))
          : (M = U[53]),
        U[54] !== K
          ? ((A =
              null == K
                ? void 0
                : (e) => {
                    "mouse" === e.pointerType &&
                      (en.current = window.setTimeout(() => {
                        et(!0)
                      }, K))
                  }),
            (U[54] = K),
            (U[55] = A))
          : (A = U[55]),
        U[56] !== K
          ? ((I =
              null == K
                ? void 0
                : (e) => {
                    "mouse" === e.pointerType && (window.clearTimeout(en.current), et(!1))
                  }),
            (U[56] = K),
            (U[57] = I))
          : (I = U[57]))
      let ej = "local" === Q ? void 0 : Z
      return (
        U[58] !== ej ? ((R = { anchorName: ej }), (U[58] = ej), (U[59] = R)) : (R = U[59]),
        U[60] !== eu || U[61] !== J || U[62] !== Q || U[63] !== eh
          ? ((D = "document" === Q ? J && (0, a.jsx)(o.s, { container: document.body, children: eh }) : eu),
            (U[60] = eu),
            (U[61] = J),
            (U[62] = Q),
            (U[63] = eh),
            (U[64] = D))
          : (D = U[64]),
        U[65] !== es.ariaLabel ||
        U[66] !== es.currentSize ||
        U[67] !== es.maximumSize ||
        U[68] !== es.minimumSize ||
        U[69] !== es.onKeyDown ||
        U[70] !== es.tabIndex ||
        U[71] !== ei.orientation ||
        U[72] !== em ||
        U[73] !== j ||
        U[74] !== S ||
        U[75] !== M ||
        U[76] !== A ||
        U[77] !== I ||
        U[78] !== R ||
        U[79] !== D
          ? ((L = (0, a.jsx)("div", {
              ref: em,
              role: "separator",
              "aria-label": ep,
              "aria-orientation": eg,
              "aria-valuemax": ev,
              "aria-valuemin": ex,
              "aria-valuenow": ey,
              className: j,
              onBlur: C,
              onClick: S,
              onFocus: k,
              onKeyDown: es.onKeyDown,
              onPointerDown: M,
              onPointerEnter: A,
              onPointerLeave: I,
              tabIndex: es.tabIndex,
              style: R,
              children: D,
            })),
            (U[65] = es.ariaLabel),
            (U[66] = es.currentSize),
            (U[67] = es.maximumSize),
            (U[68] = es.minimumSize),
            (U[69] = es.onKeyDown),
            (U[70] = es.tabIndex),
            (U[71] = ei.orientation),
            (U[72] = em),
            (U[73] = j),
            (U[74] = S),
            (U[75] = M),
            (U[76] = A),
            (U[77] = I),
            (U[78] = R),
            (U[79] = D),
            (U[80] = L))
          : (L = U[80]),
        L
      )
    }
    function x(e) {
      if (null == e) return
      let t = () => {
          let t = (0, c.MH)() ? "hidden" : ""
          e.style.visibility !== t && (e.style.visibility = t)
        },
        n = (0, c.QZ)(t)
      return (
        t(),
        () => {
          ;(n(), (e.style.visibility = ""))
        }
      )
    }
  },
  juvz(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("GDku"),
      l = n("JyQW"),
      s = n("VsZQ"),
      o = n("Uokk"),
      c = n("MrQ5"),
      d = n("bVeK"),
      u = n("RNul"),
      f = n("UxN3"),
      h = n("bWX0"),
      m = n("MZ1a")
    function p(e) {
      return (0, a.jsx)("span", { className: "text-secondary", children: e })
    }
    function g(e) {
      return (0, a.jsx)("span", { className: "text-secondary", children: e })
    }
    function v(e) {
      return (0, a.jsx)("span", { className: "text-secondary", children: e })
    }
    n.d(
      t,
      {},
      {
        E: function (e) {
          let t,
            n,
            r,
            h,
            p,
            g,
            v,
            x = (0, i.c)(30),
            {
              DownloadButton: y,
              downloadItems: w,
              openItems: b,
              disabled: j,
              pending: C,
              open: S,
              onDownload: k,
              onOpenChange: M,
            } = e,
            A = void 0 !== C && C,
            I = (0, s.A)()
          x[0] !== I
            ? ((t = I.formatMessage({ id: "artifactViewer.download", defaultMessage: "Download" })),
              (x[0] = I),
              (x[1] = t))
            : (t = x[1])
          let R = t,
            D = null == b ? k : void 0,
            L = j || A
          ;(x[2] !== A
            ? ((n = (e) => {
                A && e.preventDefault()
              }),
              (x[2] = A),
              (x[3] = n))
            : (n = x[3]),
            x[4] !== D || x[5] !== R || x[6] !== A || x[7] !== L || x[8] !== n
              ? ((r = { "aria-label": R, "aria-busy": A, disabled: L, onClick: D, onPointerDown: n }),
                (x[4] = D),
                (x[5] = R),
                (x[6] = A),
                (x[7] = L),
                (x[8] = n),
                (x[9] = r))
              : (r = x[9]))
          let U = r
          x[10] !== y || x[11] !== U || x[12] !== D || x[13] !== R || x[14] !== M || x[15] !== S || x[16] !== A
            ? ((h = y
                ? (0, a.jsx)(y, { ...U, activate: D ?? (M && (() => M(!0))) })
                : (0, a.jsx)(l.m, {
                    content: R,
                    disabled: S,
                    children: (0, a.jsx)(m.DW, {
                      ...U,
                      uniform: !0,
                      variant: S ? "selected" : "default",
                      children: A
                        ? (0, a.jsx)(u.y, { className: "icon-xs" })
                        : (0, a.jsx)(f.b5, { icon: { 16: d.MxM, 20: d.vHO } }),
                    }),
                  })),
              (x[10] = y),
              (x[11] = U),
              (x[12] = D),
              (x[13] = R),
              (x[14] = M),
              (x[15] = S),
              (x[16] = A),
              (x[17] = h))
            : (h = x[17])
          let N = h
          return null != D
            ? N
            : (x[18] !== R
                ? ((p = (0, a.jsx)(c.ms.SectionLabel, { children: R })), (x[18] = R), (x[19] = p))
                : (p = x[19]),
              x[20] !== b
                ? ((g =
                    null == b
                      ? null
                      : (0, a.jsxs)(a.Fragment, {
                          children: [
                            (0, a.jsx)(c.ms.Separator, {}),
                            (0, a.jsx)(c.ms.SectionLabel, {
                              children: (0, a.jsx)(o.A, {
                                id: "artifactViewer.download.openIn",
                                defaultMessage: "Open in",
                              }),
                            }),
                            b,
                          ],
                        })),
                  (x[20] = b),
                  (x[21] = g))
                : (g = x[21]),
              x[22] !== N || x[23] !== j || x[24] !== w || x[25] !== M || x[26] !== S || x[27] !== p || x[28] !== g
                ? ((v = (0, a.jsxs)(m.OZ, {
                    align: "end",
                    contentWidth: "menu",
                    disabled: j,
                    open: S,
                    onOpenChange: M,
                    triggerButton: N,
                    children: [p, w, g],
                  })),
                  (x[22] = N),
                  (x[23] = j),
                  (x[24] = w),
                  (x[25] = M),
                  (x[26] = S),
                  (x[27] = p),
                  (x[28] = g),
                  (x[29] = v))
                : (v = x[29]),
              v)
        },
        n: function (e) {
          let t,
            n,
            l,
            s,
            d,
            u,
            f = (0, i.c)(17)
          if (
            (f[0] !== e ? (({ fileName: t, ...n } = e), (f[0] = e), (f[1] = t), (f[2] = n)) : ((t = f[1]), (n = f[2])),
            f[3] !== t)
          ) {
            let e = (0, h.Zo)(t)
            switch (e) {
              case "pptx": {
                let e
                ;(f[5] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, a.jsx)(o.A, {
                      id: "artifactViewer.download.powerPoint",
                      defaultMessage: "PowerPoint <secondary>(PPTX)</secondary>",
                      values: { secondary: v },
                    })),
                    (f[5] = e))
                  : (e = f[5]),
                  (l = e))
                break
              }
              case "xlsx": {
                let e
                ;(f[6] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, a.jsx)(o.A, {
                      id: "artifactViewer.download.excel",
                      defaultMessage: "Excel <secondary>(XLSX)</secondary>",
                      values: { secondary: g },
                    })),
                    (f[6] = e))
                  : (e = f[6]),
                  (l = e))
                break
              }
              case "docx": {
                let e
                ;(f[7] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, a.jsx)(o.A, {
                      id: "artifactViewer.download.word",
                      defaultMessage: "Word <secondary>(DOCX)</secondary>",
                      values: { secondary: p },
                    })),
                    (f[7] = e))
                  : (e = f[7]),
                  (l = e))
                break
              }
              case null: {
                let e
                ;(f[8] === Symbol.for("react.memo_cache_sentinel")
                  ? ((e = (0, a.jsx)(o.A, { id: "artifactViewer.download.original", defaultMessage: "Original file" })),
                    (f[8] = e))
                  : (e = f[8]),
                  (l = e))
                break
              }
              default:
                l = e.toUpperCase()
            }
            ;((f[3] = t), (f[4] = l))
          } else l = f[4]
          return (
            f[9] !== t ? ((s = (0, r.Ze)({ fileName: t })), (f[9] = t), (f[10] = s)) : (s = f[10]),
            f[11] !== s.category
              ? ((d = (0, a.jsx)(m.Sm, { fileType: s.category })), (f[11] = s.category), (f[12] = d))
              : (d = f[12]),
            f[13] !== l || f[14] !== n || f[15] !== d
              ? ((u = (0, a.jsx)(c.ms.Item, { ...n, leftIcon: d, children: l })),
                (f[13] = l),
                (f[14] = n),
                (f[15] = d),
                (f[16] = u))
              : (u = f[16]),
            u
          )
        },
      },
    )
  },
  dvDp(e, t, n) {
    var a = n("rxoR"),
      i = n("RxZZ"),
      r = n("OMIV")
    n.d(
      t,
      {},
      {
        $: function (e) {
          let t = (0, a.V)().githubLinkTarget
          return (0, i.g4)(e, t) ?? (e(r.JW, "2247892263") ? "code-review-tab" : (0, i.CN)(e, t))
        },
      },
    )
  },
  wHBU(e, t, n) {
    n.d(t, { C: () => A })
    var a = n("fo2r"),
      i = n("ZU27"),
      r = n("Ot7V"),
      l = n("SGsN"),
      s = n("svjy"),
      o = n("i8Vs"),
      c = n("OWtl")
    n("G5p6")
    var d = n("WwnD"),
      u = n("p45d"),
      f = n("rxoR"),
      h = n("SPnB"),
      m = n("nlNF"),
      p = n("fiy3"),
      g = n("tSEg"),
      v = n("RxZZ"),
      x = n("KH2l"),
      y = n("dvDp"),
      w = n("Jo4i"),
      b = n("Mhsw")
    function j(e, t, n, a, i = "task_link", r = "task_link" === i) {
      if (null == n || null == a || !e(x.Tm)) return { type: "unsupported" }
      if (
        r &&
        (0, v.vq)(e) &&
        (("client-local-thread" === t.routeKind && null == t.persistentWorkspace) || e(g.Rj) || !(0, b.i)(e, n, a))
      )
        return { type: "external", url: n, provider: a.provider }
      let l = (0, w.g)(e, "local", a, "task_pr" === i && !r)
      if ("loading" === l.status) return { type: "pending" }
      let { provider: s, pullRequest: c } = a,
        d = (0, p.g0)(n)
      if (null == d) return { type: "unsupported" }
      let u = d.url
      if ("unavailable" === l.status) {
        let e = "task_link" === i ? n : u
        return "account" !== l.reason
          ? { type: "external", url: e, provider: s }
          : { type: "unavailable", fallbackUrl: "gitlab.com" === c.hostname ? e : void 0 }
      }
      return { type: "open", provider: s, url: d.preserveDestination ? (0, o.UJ)(c, s) : u, destinationUrl: u }
    }
    var C = n("fJxb"),
      S = n("SAl8"),
      k = n("eY8z")
    let M = (0, a.vP)(c.u, 0)
    function A(
      e,
      {
        pullRequestUrl: t,
        normalizedTarget: n,
        onExternal: a,
        originHostId: c = "local",
        replaceTabId: p,
        source: g = "task_pr",
        respectLinkPreference: x = "task_link" === g,
      },
    ) {
      e.set(M, e.get(M) + 1)
      let w = void 0 === n && null != t ? (0, C.Q)(t) : (n ?? null),
        b = j(e.get, e.value, t, w, g, x)
      if ("pending" === b.type) {
        let n = e.get(M)
        return (
          !(async function (e, t, n, a, i, r = "task_link", l = "task_link" === r) {
            let s,
              o = (0, f.V)(),
              c = e.get(m.x2)?.key,
              d = e.get(h.chatGptAuthenticatedAccountId$),
              u = e.get(h.o8),
              p = (e) => (
                null == s &&
                  (0, v.vq)(e) &&
                  (s = {
                    provider: (0, v.CN)(e, o.gitHostingProvider),
                    linkTarget: (0, y.$)(e),
                    connectorId: (0, v.CN)(e, o.gitlabConnectorId),
                  }),
                a(e) ||
                  e(m.x2)?.key !== c ||
                  e(h.chatGptAuthenticatedAccountId$) !== d ||
                  e(h.o8) !== u ||
                  (null != s &&
                    ((0, v.CN)(e, o.gitHostingProvider) !== s.provider ||
                      (0, v.CN)(e, o.gitlabConnectorId) !== s.connectorId ||
                      (0, y.$)(e) !== s.linkTarget))
              ),
              g = p(e.get)
            try {
              if (
                (await e.when(({ get: a }) => (g = p(a)) || "pending" !== j(a, e.value, t, n, r, l).type),
                g || p(e.get))
              )
                return
              i(j(e.get, e.value, t, n, r, l))
              return
            } catch {
              if (g || p(e.get)) return
            }
            i({ type: "unavailable" })
          })(
            e,
            t,
            w,
            (e) => e(M) !== n,
            (t) => {
              I(t) ||
                "external" === t.type ||
                e
                  .get(l.Id)
                  .danger(
                    e
                      .get(s.g)
                      .formatMessage({
                        id: "thread.sidePanel.pullRequestTab.gitLabOpenFailed",
                        defaultMessage:
                          "Could not open this merge request. Check the selected GitLab connection and try again",
                        description: "Error after waiting for a GitLab connection to open an attached merge request",
                      }),
                    { errorAnalytics: { toastId: "thread.sidePanel.pullRequestTab.gitLabOpenFailed" } },
                  )
            },
            g,
            x,
          ),
          !0
        )
      }
      return I(
        "unavailable" === b.type && null != b.fallbackUrl
          ? { type: "external", url: b.fallbackUrl, provider: "gitlab" }
          : b,
      )
      function I(t) {
        if ("external" === t.type) {
          if (null != a) return (a(), !0)
          let n = (0, r.E0)({ href: t.url, initiator: "pull_request_link", hostId: c, originHostId: c }),
            i = (0, o.g0)(t.url)?.provider
          return (
            n && null != i && (0, S.X)(e, { type: "navigation", source: g, destination: i, provider: t.provider }),
            n
          )
        }
        if ("open" !== t.type) return !1
        let { url: n, destinationUrl: l } = t,
          s = `code-review:${n}`,
          f = e.get(i.It.tabById$, s)
        return (
          null != f && "url" in f.props && f.props.url === l && null == p
            ? (0, d.Mn)(e, f)
            : ((0, k.openCodeReviewTab)(e, { url: l, replaceTabId: p, tabId: s }),
              (0, S.X)(e, { type: "navigation", source: g, destination: "code_review", provider: t.provider })),
          "task_link" === g && "github" === t.provider && (0, u.E3)(e, s),
          !0
        )
      }
    }
  },
  rVF8(e, t, n) {
    let a = (0, n("H5Qk").YK)({
      review: { id: "codeReview.menu.review", defaultMessage: "Review with Codex" },
      pin: { id: "codeReview.menu.pin", defaultMessage: "Pin pull request" },
      unpin: { id: "codeReview.menu.unpin", defaultMessage: "Unpin pull request" },
      copy: { id: "codeReview.menu.copy", defaultMessage: "Copy link" },
      copySiteLink: { id: "codeReview.menu.copySiteLink", defaultMessage: "Copy {site} link" },
      draft: { id: "codeReview.menu.draft", defaultMessage: "Convert to draft" },
      ready: { id: "codeReview.menu.ready", defaultMessage: "Mark ready for review" },
      close: { id: "codeReview.menu.close", defaultMessage: "Close pull request" },
      reopen: { id: "codeReview.menu.reopen", defaultMessage: "Reopen pull request" },
      failed: { id: "codeReview.menu.failed", defaultMessage: "Couldn\u2019t complete the pull request action" },
    })
    n.d(t, {}, { b: a })
  },
  AWiL(e, t, n) {
    var a = n("fo2r"),
      i = n("NdHc"),
      r = n("koMX"),
      l = n("r8w8"),
      s = n("DJRx"),
      o = n("OWtl"),
      c = n("FgRz")
    let d = (0, a.i1)(o.u, (e, { get: t }) => {
      let n = { conversationId: e.conversationId, hostId: e.hostId, root: e.root },
        a = t(c.D0, n),
        o = t(c.f8, n),
        d = t(s.AQ),
        u = t(i.Ko, {
          enabled: !0,
          operationSource: "local_conversation_git_summary",
          lookup: { cwd: e.cwd, hostConfig: e.hostConfig },
          retainRepoWatch: d,
        }),
        f = u.data?.trim() ?? "",
        h = f || o?.trim() || "",
        m = t(r.gitOriginsQuery$, {
          params: { dirs: [e.cwd], hostId: e.hostConfig.id },
          source: "local_conversation_git_summary",
        })
      return {
        headBranch: f,
        fallbackHeadBranch: h,
        retainRepoWatch: d,
        isDetachedWorktree: u.isSuccess && 0 === f.length,
        repositoryOriginUrl: a?.originUrl,
        originUrl: a?.originUrl ?? (0, l.LL)(m.data?.origins, e.cwd)?.originUrl ?? null,
        areGitOriginsLoaded: m.isSuccess,
        areGitOriginsPlaceholderData: m.isPlaceholderData,
      }
    })
    n.d(t, {}, { N: d })
  },
  wi4b(e, t, n) {
    var a = n("tUUe")
    n.d(
      t,
      {},
      {
        O: function (e) {
          let { provider: t, request: n } = (0, a.$)(e),
            i = "pull_requests_page"
          switch (t) {
            case "github":
              return { request: n, provider: t, source: i }
            case "gitlab":
              return { request: n, provider: "gitlab-connector", source: i }
          }
        },
      },
    )
  },
  Mhsw(e, t, n) {
    var a = n("meUz"),
      i = n("rxoR"),
      r = n("koMX"),
      l = n("r8w8"),
      s = n("fiGE"),
      o = n("i8Vs"),
      c = n("nf3G"),
      d = n("RxZZ"),
      u = n("dvDp")
    n.d(
      t,
      {},
      {
        g: function (e, t, n) {
          if ((0, o.nv)(t) || (0, d.CN)(e.get, (0, i.V)().githubConnection)?.hostname === t) return !0
          let s = e.get(c.threadCwd$)
          if (null == s || n !== e.get(c.threadHostId$)) return !1
          let { data: u } = e.get(r.gitOriginsQuery$, {
              params: { dirs: [s], hostId: n },
              source: "pull_requests_page",
            }),
            f = (0, l.LL)(u?.origins, s)?.originUrl
          return null != f && (0, a.tN7)(f)?.host.toLowerCase() === t
        },
        i: function (e, t, n) {
          return "code-review-tab" === (0, u.$)(e) && (0, s.Ki)(t, n)
        },
      },
    )
  },
  fJxb(e, t, n) {
    var a = n("fiGE")
    n.d(
      t,
      { Q: () => a.QL },
      {
        k: function (e) {
          switch (e) {
            case "github":
              return "github.com"
            case "gitlab":
              return "gitlab.com"
          }
        },
      },
    )
  },
  h8aU(e, t, n) {
    n.d(
      t,
      {},
      {
        et: function (e, t) {
          return null == e || null == t ? null : (e.matches[t] ?? null)
        },
        rG: function (e, t) {
          let { query: n, routeContextId: a, stateDomain: i, result: r } = e
          return 0 === n.length || i !== t || null == r || r.domain !== t || r.contextId !== a ? null : r
        },
      },
    )
  },
  VKqT(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("on57"),
      l = n("ygO2"),
      s = n("kPwM")
    n.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            n,
            o,
            c,
            d,
            u,
            f = (0, i.c)(15)
          f[0] !== e
            ? (({ appearance: t, className: n, uniform: c, ...o } = e),
              (f[0] = e),
              (f[1] = t),
              (f[2] = n),
              (f[3] = o),
              (f[4] = c))
            : ((t = f[1]), (n = f[2]), (o = f[3]), (c = f[4]))
          let h = "accent" === t ? "upgrade" : o.color
          f[5] !== t || f[6] !== n || f[7] !== c
            ? ((d = (0, r.A)(
                null != t && [
                  "gap-1 rounded-full",
                  "dismiss" === t || c ? s.A.dismissButton : s.A.action,
                  "primary" === t && s.A.primary,
                  "secondary" === t && s.A.secondary,
                ],
                n,
              )),
              (f[5] = t),
              (f[6] = n),
              (f[7] = c),
              (f[8] = d))
            : (d = f[8])
          let m = null != t && "accent" !== t
          return (
            f[9] !== o || f[10] !== h || f[11] !== d || f[12] !== m || f[13] !== c
              ? ((u = (0, a.jsx)(l.$, { ...o, color: h, className: d, unstyled: m, uniform: c })),
                (f[9] = o),
                (f[10] = h),
                (f[11] = d),
                (f[12] = m),
                (f[13] = c),
                (f[14] = u))
              : (u = f[14]),
            u
          )
        },
      },
    )
  },
  zjpG(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("on57"),
      l = n("Uokk")
    n.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            n,
            s,
            o = (0, i.c)(5),
            { className: c } = e
          return (
            o[0] !== c ? ((t = (0, r.A)("last:hidden", c)), (o[0] = c), (o[1] = t)) : (t = o[1]),
            o[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, a.jsx)(l.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (o[2] = n))
              : (n = o[2]),
            o[3] !== t
              ? ((s = (0, a.jsx)("span", { "aria-hidden": !0, className: t, children: n })), (o[3] = t), (o[4] = s))
              : (s = o[4]),
            s
          )
        },
      },
    )
  },
  QtoG(e, t, n) {
    n.d(t, { EditorDiffPage: () => X, t: () => Y })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("JyQW"),
      l = n("bkQm"),
      s = n("gcwt"),
      o = n("HFi9"),
      c = n.n(o),
      d = n("fo2r"),
      u = n("meUz"),
      f = n("AApV"),
      h = n("VsZQ"),
      m = n("Uokk"),
      p = n("To5n"),
      g = n("Biv6"),
      v = n("pwjC"),
      x = n("ygO2"),
      y = n("HOLv"),
      w = n("EShr"),
      b = n("ge4b"),
      j = (e) =>
        (0, a.jsxs)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, a.jsx)("rect", {
              x: 3.5,
              y: 4.5,
              width: 17,
              height: 15,
              rx: 3,
              stroke: "currentColor",
              strokeWidth: 2,
            }),
            (0, a.jsx)("path", {
              d: "M6 8C6 7.44772 6.44772 7 7 7H10.25C10.8023 7 11.25 7.44772 11.25 8V16C11.25 16.5523 10.8023 17 10.25 17H7C6.44772 17 6 16.5523 6 16V8Z",
              fill: "#F84E63",
              fillOpacity: 0.5,
            }),
            (0, a.jsx)("path", {
              d: "M12.75 8C12.75 7.44772 13.1977 7 13.75 7H17C17.5523 7 18 7.44772 18 8V16C18 16.5523 17.5523 17 17 17H13.75C13.1977 17 12.75 16.5523 12.75 16V8Z",
              fill: "#36D958",
              fillOpacity: 0.5,
            }),
          ],
        }),
      C = (e) =>
        (0, a.jsxs)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, a.jsx)("rect", {
              x: 3.5,
              y: 4.5,
              width: 17,
              height: 15,
              rx: 3,
              stroke: "currentColor",
              strokeWidth: 2,
            }),
            (0, a.jsx)("path", {
              d: "M6 8C6 7.44772 6.44772 7 7 7H17C17.5523 7 18 7.44772 18 8V10.25C18 10.8023 17.5523 11.25 17 11.25H7C6.44772 11.25 6 10.8023 6 10.25V8Z",
              fill: "#F84E63",
              fillOpacity: 0.5,
            }),
            (0, a.jsx)("path", {
              d: "M6 13.75C6 13.1977 6.44772 12.75 7 12.75H17C17.5523 12.75 18 13.1977 18 13.75V16C18 16.5523 17.5523 17 17 17H7C6.44772 17 6 16.5523 6 16V13.75Z",
              fill: "#36D958",
              fillOpacity: 0.5,
            }),
          ],
        }),
      S = n("kW2F"),
      k = n("K0l0"),
      M = n("QpPI"),
      A = n("QaKP"),
      I = n("GRTq"),
      R = n("tSEg"),
      D = n("kfGJ"),
      L = n("GXT4"),
      U = n("ferM"),
      N = n("Fmrr"),
      _ = n("NxNN"),
      T = n("ZU27"),
      E = n("EpL9"),
      P = n("XXJV"),
      O = n("bnxy"),
      F = n("Qj3r"),
      G = n("zOE4"),
      z = n("SN64"),
      B = n("oHNx"),
      q = n("Q9a5"),
      $ = n("bWX0"),
      V = n("FbaP")
    function W(e) {
      let t,
        n = (0, i.c)(5),
        { source: r, fallback: l } = e,
        s = (0, V.a)(r)
      if (s.isLoading) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(G.LoadingPage, {})), (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      return (
        n[1] !== l || n[2] !== s.dataUrl || n[3] !== r
          ? ((t = s.dataUrl?.startsWith("data:image/")
              ? (0, a.jsx)("img", { className: "size-full object-contain", src: s.dataUrl, alt: r.path })
              : l),
            (n[1] = l),
            (n[2] = s.dataUrl),
            (n[3] = r),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
    function K(e) {
      let t,
        n,
        r,
        l,
        s,
        o,
        c = (0, i.c)(23),
        { cwd: d, hostConfig: u, path: h, oid: m, line: p, fallback: g } = e
      ;(c[0] !== d || c[1] !== u.id || c[2] !== m
        ? ((t = ["review-blob", u.id, d, m]), (c[0] = d), (c[1] = u.id), (c[2] = m), (c[3] = t))
        : (t = c[3]),
        c[4] !== d || c[5] !== u || c[6] !== m || c[7] !== h
          ? ((n = async () =>
              (await (0, z.m_)({ cwd: d, hostConfig: u, requests: [{ oid: m, path: h, fallbackToDisk: !1 }] }))[0]),
            (c[4] = d),
            (c[5] = u),
            (c[6] = m),
            (c[7] = h),
            (c[8] = n))
          : (n = c[8]),
        c[9] !== t || c[10] !== n
          ? ((r = { queryKey: t, staleTime: 1 / 0, networkMode: "always", queryFn: n }),
            (c[9] = t),
            (c[10] = n),
            (c[11] = r))
          : (r = c[11]))
      let { data: v, isPending: x } = (0, F.I)(r),
        y = (0, f.useRef)(void 0)
      if (x) {
        let e
        return (
          c[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(G.LoadingPage, {})), (c[12] = e))
            : (e = c[12]),
          e
        )
      }
      if (v?.type !== "success") return g
      c[13] !== v.lines ? ((l = v.lines.join("")), (c[13] = v.lines), (c[14] = l)) : (l = c[14])
      let w = m + h
      return (
        c[15] !== p
          ? ((s = (e) => {
              if (null == p || y.current === p) return
              let t = e.shadowRoot?.querySelector(`[data-line="${p}"]`)
              t && (t.scrollIntoView({ block: "center" }), (y.current = p))
            }),
            (c[15] = p),
            (c[16] = s))
          : (s = c[16]),
        c[17] !== p || c[18] !== h || c[19] !== l || c[20] !== w || c[21] !== s
          ? ((o = (0, a.jsx)(q.e, { path: h, contents: l, cacheKey: w, line: p, onPostRender: s })),
            (c[17] = p),
            (c[18] = h),
            (c[19] = l),
            (c[20] = w),
            (c[21] = s),
            (c[22] = o))
          : (o = c[22]),
        o
      )
    }
    let Q = (0, E.v)(
      "review-git-blob",
      function (e) {
        let t,
          n,
          r,
          l,
          s,
          o,
          c,
          d,
          u = (0, i.c)(22)
        ;(u[0] !== e
          ? (({ renderSlots: n, tabState: r, ...t } = e), (u[0] = e), (u[1] = t), (u[2] = n), (u[3] = r))
          : ((t = u[1]), (n = u[2]), (r = u[3])),
          u[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((l = (0, a.jsx)(m.A, {
                id: "codex.review.blobUnavailable",
                defaultMessage: "This file version can\u2019t be previewed",
              })),
              (u[4] = l))
            : (l = u[4]))
        let f = l
        ;(u[5] !== t.oid ? ((s = { oid: t.oid }), (u[5] = t.oid), (u[6] = s)) : (s = u[6]),
          u[7] !== t.cwd || u[8] !== t.hostConfig.id || u[9] !== t.path || u[10] !== s
            ? ((o = { kind: "git", cwd: t.cwd, hostId: t.hostConfig.id, path: t.path, ref: s }),
              (u[7] = t.cwd),
              (u[8] = t.hostConfig.id),
              (u[9] = t.path),
              (u[10] = s),
              (u[11] = o))
            : (o = u[11]))
        let h = o
        if ((0, $.ZH)(t.path)) {
          let e
          ;(u[12] !== h
            ? ((e = (0, a.jsx)(B._, { imagePreview: { before: null, after: h }, fallback: f, showMissingPreview: !0 })),
              (u[12] = h),
              (u[13] = e))
            : (e = u[13]),
            (c = e))
        } else if ("always" === (0, $.$A)(t.path)) {
          let e
          ;(u[14] !== h ? ((e = (0, a.jsx)(W, { source: h, fallback: f })), (u[14] = h), (u[15] = e)) : (e = u[15]),
            (c = e))
        } else if (t.binary) c = f
        else {
          let e
          ;(u[16] !== t || u[17] !== r.line
            ? ((e = (0, a.jsx)(K, { ...t, line: r.line, fallback: f })), (u[16] = t), (u[17] = r.line), (u[18] = e))
            : (e = u[18]),
            (c = e))
        }
        return (
          u[19] !== c || u[20] !== n
            ? ((d = n({ headerRows: [], content: c })), (u[19] = c), (u[20] = n), (u[21] = d))
            : (d = u[21]),
          d
        )
      },
      { open: Z, defaultState: () => ({ line: void 0 }), isAvailable: () => !0 },
    )
    function Z(e, t, n) {
      let a = "review-git-blob:" + JSON.stringify([t.hostConfig.id, t.cwd, t.path, t.oid])
      ;(T.It.openTab(e, Q, { id: a, title: (0, O.Q0)(t.path), props: t, revealAndFocus: !0 }),
        T.It.updateTabState(e, a, () => ({ line: n })),
        (0, P.yI)(e))
    }
    var H = n("JiBc"),
      J = n("JTv6")
    function X() {
      let e,
        t = (0, i.c)(5),
        n = (function () {
          let e,
            t = (0, i.c)(11),
            n = (0, h.A)(),
            a = (0, p.zy)()
          e: {
            let i,
              r,
              l = a.state
            if (l?.unifiedDiff && l.conversationId)
              try {
                let n,
                  a = l.conversationId ?? null
                ;(t[0] !== l.unifiedDiff || t[1] !== a
                  ? ((n = { diffContent: l.unifiedDiff, conversationId: a }),
                    (t[0] = l.unifiedDiff),
                    (t[1] = a),
                    (t[2] = n))
                  : (n = t[2]),
                  (e = n))
                break e
              } catch {
                let a, i
                ;(t[3] !== n
                  ? ((a = n.formatMessage({
                      id: "codex.diffView.failedToDecodeBase64Diff",
                      defaultMessage: "Couldn\u2019t load this diff",
                    })),
                    (t[3] = n),
                    (t[4] = a))
                  : (a = t[4]),
                  t[5] !== a ? ((i = { error: a }), (t[5] = a), (t[6] = i)) : (i = t[6]),
                  (e = i))
                break e
              }
            ;(t[7] !== n
              ? ((i = n.formatMessage({ id: "codex.diffView.noDiffData", defaultMessage: "No diff available" })),
                (t[7] = n),
                (t[8] = i))
              : (i = t[8]),
              t[9] !== i ? ((r = { error: i }), (t[9] = i), (t[10] = r)) : (r = t[10]),
              (e = r))
          }
          return e
        })()
      if ("error" in n) {
        let e
        return (
          t[0] !== n.error
            ? ((e = (0, a.jsx)("div", { className: "p-4 text-danger", children: n.error })),
              (t[0] = n.error),
              (t[1] = e))
            : (e = t[1]),
          e
        )
      }
      return (
        t[2] !== n.conversationId || t[3] !== n.diffContent
          ? ((e = (0, a.jsx)(Y, { diffContent: n.diffContent, conversationId: n.conversationId })),
            (t[2] = n.conversationId),
            (t[3] = n.diffContent),
            (t[4] = e))
          : (e = t[4]),
        e
      )
    }
    function Y(e) {
      let t,
        n,
        o,
        f,
        v,
        U,
        T,
        E,
        P,
        O,
        F,
        G,
        z,
        B,
        q,
        $,
        V,
        W,
        K,
        Q,
        Z,
        X,
        Y,
        er,
        el,
        eo,
        ec,
        ed,
        eu,
        ef,
        eh,
        em,
        ep,
        eg,
        ev,
        ex,
        ey = (0, i.c)(87),
        { diffContent: ew, conversationId: eb, revisionRoot: ej, review: eC } = e,
        eS = (0, d.gh)(R.GD),
        { comments: ek, modelComments: eM, setComments: eA } = (0, J._)(eb)
      ey[0] !== ew ? ((t = (0, H.F)(ew)), (ey[0] = ew), (ey[1] = t)) : (t = ey[1])
      let eI = t,
        eR = c()(eC?.readonlyComments, ea)
      ey[2] !== eI
        ? ((n = (function (e) {
            let t = 0,
              n = 0
            for (let a of e) ((t += a.additions), (n += a.deletions))
            let a = e.length,
              i = t > 0 || n > 0
            return { fileCount: a, linesAdded: t, linesDeleted: n, hasChanges: i }
          })(eI)),
          (ey[2] = eI),
          (ey[3] = n))
        : (n = ey[3])
      let eD = n,
        eL = (0, d.Ul)(_.aS),
        eU = (0, d.Ul)(_.Ev)
      ey[4] !== eb ? ((o = (0, u.JXB)(eb)), (ey[4] = eb), (ey[5] = o)) : (o = ey[5])
      let eN = (0, d._U)(g.Qk, o),
        e_ = (0, D.Qz)(eN ?? D.fI),
        eT = eC?.hostConfig ?? e_,
        eE = new Map(eC?.fileObjects.map(en)),
        eP = (0, h.A)()
      ey[6] !== eb ? ((f = (0, u.JXB)(eb)), (ey[6] = eb), (ey[7] = f)) : (f = ey[7])
      let eO = (0, d._U)(g.JN, f),
        eF = (0, d._U)(g.m8, eb),
        eG = (0, p.zy)(),
        ez = ej ?? (eG.state?.cwd || eO)
      ey[8] !== ez || ey[9] !== eF
        ? ((v = eF ?? (null == ez ? [] : [ez])), (ey[8] = ez), (ey[9] = eF), (ey[10] = v))
        : (v = ey[10])
      let eB = v,
        { fileCount: eq, linesAdded: e$, linesDeleted: eV } = eD
      ey[11] !== eI || ey[12] !== eq || ey[13] !== e$ || ey[14] !== eV || ey[15] !== eC
        ? ((U = eC
            ? !(0, N.CQ)({ fileCount: eq, totalChangedLines: e$ + eV, totalChangedBytes: eI.reduce(et, 0) })
            : eq <= 25 && e$ + eV <= 2e3),
          (ey[11] = eI),
          (ey[12] = eq),
          (ey[13] = e$),
          (ey[14] = eV),
          (ey[15] = eC),
          (ey[16] = U))
        : (U = ey[16])
      let eW = U,
        eK = (0, d.Ul)(eC ? I.RO : null),
        eQ = eC?.generatedPaths
      ey[17] !== eI || ey[18] !== eK || ey[19] !== eC || ey[20] !== eQ
        ? ((T = new Set(eQ)),
          (E = eC && (0, k.P)(eI, ee, T, T.size > 0 && !0 === eK)),
          (ey[17] = eI),
          (ey[18] = eK),
          (ey[19] = eC),
          (ey[20] = eQ),
          (ey[21] = T),
          (ey[22] = E))
        : ((T = ey[21]), (E = ey[22]))
      let eZ = E,
        eH = function (e, t) {
          let n = eE.get(e.metadata.name) ?? eE.get(e.newPath) ?? eE.get(e.oldPath),
            i = n ? { ...e, metadata: { ...e.metadata, prevObjectId: n.before, newObjectId: n.after } } : e,
            r = eC ? ei : es
          return (0, a.jsx)(
            r,
            {
              reviewId: eC?.id,
              diff: i,
              hunkSeparators: "line-info",
              viewType: eL,
              richPreviewEnabled: eU,
              stickyHeader: !0,
              diffViewWrap: !1,
              initialOpen: t && eW && "deleted" !== i.metadata.type,
              cwd: null != ez ? (0, u.DIv)(ez) : null,
              workspaceRoot: (0, M.Sj)({ cwd: ez ?? null, path: i.metadata.name, workspaceRoots: eB }),
              hostConfig: eT,
              conversationId: eb,
              enableComments: !0,
              comments: ek,
              modelComments: eM,
              readonlyComments: eC?.readonlyComments && [
                ...(eR[`left:${i.oldPath}`] ?? []).map((e) =>
                  i.oldPath === i.metadata.name ? e : { ...e, position: { ...e.position, path: i.metadata.name } },
                ),
                ...(eR[`right:${i.newPath}`] ?? []),
              ],
              onCommentsChange: eA,
              fullContentNextFallbackToDisk: null == ej,
              committedImageRevision: null == ej ? void 0 : null,
              committedMarkdown:
                null != ej
                  ? { cwd: (0, u.DIv)(ej), hostConfig: eT, oid: i.metadata.newObjectId ?? null, path: i.newPath }
                  : void 0,
            },
            JSON.stringify([eC?.id, i.metadata.name, eC && t]),
          )
        }
      ;(ey[23] !== eq
        ? ((P = (0, a.jsx)("span", {
            className: "text-default",
            children: (0, a.jsx)(m.A, {
              id: "codex.diffView.filesChanged",
              defaultMessage: "{fileCount, plural, one {# file changed} other {# files changed}}",
              values: { fileCount: eq },
            }),
          })),
          (ey[23] = eq),
          (ey[24] = P))
        : (P = ey[24]),
        ey[25] !== e$ || ey[26] !== eV
          ? ((O = (e$ > 0 || eV > 0) && (0, a.jsx)(b.S, { linesAdded: e$, linesRemoved: eV })),
            (ey[25] = e$),
            (ey[26] = eV),
            (ey[27] = O))
          : (O = ey[27]),
        ey[28] !== P || ey[29] !== O
          ? ((F = (0, a.jsxs)("div", { className: "flex items-center gap-2 text-sm", children: [P, O] })),
            (ey[28] = P),
            (ey[29] = O),
            (ey[30] = F))
          : (F = ey[30]),
        ey[31] !== T.size ? ((G = T.size > 0 && (0, a.jsx)(A.q, {})), (ey[31] = T.size), (ey[32] = G)) : (G = ey[32]),
        ey[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = (0, a.jsx)(C, { className: "icon-xs" })), (ey[33] = z))
          : (z = ey[33]),
        ey[34] !== eP
          ? ((B = eP.formatMessage({ id: "codex.diffView.switchToUnified", defaultMessage: "Switch to unified diff" })),
            (ey[34] = eP),
            (ey[35] = B))
          : (B = ey[35]),
        ey[36] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = (0, a.jsx)(m.A, { id: "codex.diffView.switchToUnified", defaultMessage: "Switch to unified diff" })),
            (ey[36] = q))
          : (q = ey[36]),
        ey[37] !== B
          ? (($ = { id: "unified", label: z, ariaLabel: B, tooltipContent: q }), (ey[37] = B), (ey[38] = $))
          : ($ = ey[38]),
        ey[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((V = (0, a.jsx)(j, { className: "icon-xs" })), (ey[39] = V))
          : (V = ey[39]),
        ey[40] !== eP
          ? ((W = eP.formatMessage({ id: "codex.diffView.switchToSplit", defaultMessage: "Switch to split diff" })),
            (ey[40] = eP),
            (ey[41] = W))
          : (W = ey[41]),
        ey[42] === Symbol.for("react.memo_cache_sentinel")
          ? ((K = (0, a.jsx)(m.A, { id: "codex.diffView.switchToSplit", defaultMessage: "Switch to split diff" })),
            (ey[42] = K))
          : (K = ey[42]),
        ey[43] !== W
          ? ((Q = { id: "split", label: V, ariaLabel: W, tooltipContent: K }), (ey[43] = W), (ey[44] = Q))
          : (Q = ey[44]),
        ey[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((Z = (0, a.jsx)(L.A, { "aria-hidden": "true" })), (ey[45] = Z))
          : (Z = ey[45]),
        ey[46] !== eP
          ? ((X = eP.formatMessage({ id: "codex.diffView.auto", defaultMessage: "Auto" })), (ey[46] = eP), (ey[47] = X))
          : (X = ey[47]),
        ey[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((Y = (0, a.jsx)(m.A, {
              id: "codex.diffView.autoDescription",
              defaultMessage: "Auto: split for additions and removals, inline for narrow panes or one-sided changes",
            })),
            (ey[48] = Y))
          : (Y = ey[48]),
        ey[49] !== X
          ? ((er = { id: "auto", label: Z, ariaLabel: X, tooltipContent: Y }), (ey[49] = X), (ey[50] = er))
          : (er = ey[50]),
        ey[51] !== $ || ey[52] !== Q || ey[53] !== er
          ? ((el = [$, Q, er]), (ey[51] = $), (ey[52] = Q), (ey[53] = er), (ey[54] = el))
          : (el = ey[54]),
        ey[55] !== eS ? ((eo = (e) => eS.set(_.aS, e)), (ey[55] = eS), (ey[56] = eo)) : (eo = ey[56]),
        ey[57] !== eL || ey[58] !== el || ey[59] !== eo
          ? ((ec = (0, a.jsx)(w.T, { options: el, selectedId: eL, onSelect: eo, size: "toolbar" })),
            (ey[57] = eL),
            (ey[58] = el),
            (ey[59] = eo),
            (ey[60] = ec))
          : (ec = ey[60]),
        ey[61] === Symbol.for("react.memo_cache_sentinel")
          ? ((ed = (0, a.jsx)(m.A, { id: "codex.diffView.richPreviewToggle", defaultMessage: "Toggle rich preview" })),
            (ey[61] = ed))
          : (ed = ey[61]),
        ey[62] !== eP
          ? ((eu = eP.formatMessage({ id: "codex.diffView.richPreviewToggle", defaultMessage: "Toggle rich preview" })),
            (ey[62] = eP),
            (ey[63] = eu))
          : (eu = ey[63]))
      let eJ = eU ? "ghostActive" : "ghost"
      ;(ey[64] !== eU || ey[65] !== eS
        ? ((ef = () => eS.set(_.Ev, !eU)), (ey[64] = eU), (ey[65] = eS), (ey[66] = ef))
        : (ef = ey[66]),
        ey[67] !== eU
          ? ((eh = eU
              ? (0, a.jsx)(y.I, { className: "text-codex-description", "aria-hidden": !1, asset: s.A })
              : (0, a.jsx)(y.I, { className: "text-codex-description", "aria-hidden": !1, asset: l.i })),
            (ey[67] = eU),
            (ey[68] = eh))
          : (eh = ey[68]),
        ey[69] !== eU || ey[70] !== eu || ey[71] !== eJ || ey[72] !== ef || ey[73] !== eh
          ? ((em = (0, a.jsx)(r.m, {
              content: ed,
              children: (0, a.jsx)(x.$, {
                "aria-label": eu,
                "aria-pressed": eU,
                color: eJ,
                size: "icon",
                onClick: ef,
                children: eh,
              }),
            })),
            (ey[69] = eU),
            (ey[70] = eu),
            (ey[71] = eJ),
            (ey[72] = ef),
            (ey[73] = eh),
            (ey[74] = em))
          : (em = ey[74]),
        ey[75] !== G || ey[76] !== ec || ey[77] !== em
          ? ((ep = (0, a.jsxs)("div", { className: "flex items-center gap-1", children: [G, ec, em] })),
            (ey[75] = G),
            (ey[76] = ec),
            (ey[77] = em),
            (ey[78] = ep))
          : (ep = ey[78]),
        ey[79] !== F || ey[80] !== ep
          ? ((eg = (0, a.jsxs)("div", {
              className: "flex items-center justify-between py-2 ps-6 pe-2",
              children: [F, ep],
            })),
            (ey[79] = F),
            (ey[80] = ep),
            (ey[81] = eg))
          : (eg = ey[81]))
      let eX = eZ ? (0, a.jsx)(S.x, { list: eZ, children: eH }) : eI.map((e) => eH(e, !0))
      return (
        ey[82] !== eX
          ? ((ev = (0, a.jsx)("div", {
              className: "flex flex-col gap-1 overflow-y-auto p-[var(--padding-panel)] pt-0",
              children: eX,
            })),
            (ey[82] = eX),
            (ey[83] = ev))
          : (ev = ey[83]),
        ey[84] !== eg || ey[85] !== ev
          ? ((ex = (0, a.jsxs)("div", { className: "flex h-full flex-col", children: [eg, ev] })),
            (ey[84] = eg),
            (ey[85] = ev),
            (ey[86] = ex))
          : (ex = ey[86]),
        ex
      )
    }
    function ee(e) {
      return e.metadata.name
    }
    function et(e, t) {
      return e + (0, N.wn)(t.metadata).changedBytes
    }
    function en(e) {
      return [e.path, e]
    }
    function ea(e) {
      let { position: t } = e
      return `${t.side}:${t.path}`
    }
    function ei(e) {
      let t,
        n,
        r,
        l,
        s,
        o,
        c,
        u,
        f,
        h,
        m = (0, i.c)(40),
        p = (0, d.gh)(R.GD),
        { diff: g, cwd: x, hostConfig: y, conversationId: w, reviewId: b } = e,
        j = w ?? null,
        C = g.metadata.name
      ;(m[0] !== g.metadata.prevObjectId || m[1] !== b
        ? ((t = JSON.stringify([b, "left", g.metadata.prevObjectId])),
          (m[0] = g.metadata.prevObjectId),
          (m[1] = b),
          (m[2] = t))
        : (t = m[2]),
        m[3] !== g.metadata.name || m[4] !== j || m[5] !== t
          ? ((n = { conversationId: j, path: C, pullRequestReviewKey: t }),
            (m[3] = g.metadata.name),
            (m[4] = j),
            (m[5] = t),
            (m[6] = n))
          : (n = m[6]))
      let S = n
      ;(m[7] !== g.metadata.newObjectId || m[8] !== b
        ? ((r = JSON.stringify([b, "right", g.metadata.newObjectId])),
          (m[7] = g.metadata.newObjectId),
          (m[8] = b),
          (m[9] = r))
        : (r = m[9]),
        m[10] !== S || m[11] !== r
          ? ((l = { ...S, pullRequestReviewKey: r }), (m[10] = S), (m[11] = r), (m[12] = l))
          : (l = m[12]))
      let k = l,
        M = (0, d._U)(v.OQ, S),
        A = (0, d._U)(v.OQ, k)
      return (
        m[13] !== M || m[14] !== A ? ((s = [...M, ...A]), (m[13] = M), (m[14] = A), (m[15] = s)) : (s = m[15]),
        m[16] !== S || m[17] !== e.readonlyComments || m[18] !== k
          ? ((o = e.readonlyComments?.map((e) => ({
              ...e,
              localPullRequestReviewKey: ("left" === e.position.side ? S : k).pullRequestReviewKey,
            }))),
            (m[16] = S),
            (m[17] = e.readonlyComments),
            (m[18] = k),
            (m[19] = o))
          : (o = m[19]),
        m[20] === Symbol.for("react.memo_cache_sentinel") ? ((c = []), (m[20] = c)) : (c = m[20]),
        m[21] !== S || m[22] !== k || m[23] !== p
          ? ((u = (e) => {
              ;((0, v.vd)(p, S, e.filter(el)), (0, v.vd)(p, k, e.filter(er)))
            }),
            (m[21] = S),
            (m[22] = k),
            (m[23] = p),
            (m[24] = u))
          : (u = m[24]),
        m[25] !== x ||
        m[26] !== g.isBinary ||
        m[27] !== g.metadata.newObjectId ||
        m[28] !== g.metadata.prevObjectId ||
        m[29] !== g.newPath ||
        m[30] !== g.oldPath ||
        m[31] !== y ||
        m[32] !== p
          ? ((f = (e, t) => {
              let n = "deletions" === e,
                a = n ? g.metadata.prevObjectId : g.metadata.newObjectId
              x &&
                y &&
                a &&
                !/^0+$/.test(a) &&
                Z(p, { cwd: x, hostConfig: y, oid: a, path: n ? g.oldPath : g.newPath, binary: g.isBinary }, t)
            }),
            (m[25] = x),
            (m[26] = g.isBinary),
            (m[27] = g.metadata.newObjectId),
            (m[28] = g.metadata.prevObjectId),
            (m[29] = g.newPath),
            (m[30] = g.oldPath),
            (m[31] = y),
            (m[32] = p),
            (m[33] = f))
          : (f = m[33]),
        m[34] !== e || m[35] !== f || m[36] !== s || m[37] !== o || m[38] !== u
          ? ((h = (0, a.jsx)(es, {
              ...e,
              workspaceRoot: null,
              comments: s,
              readonlyComments: o,
              modelComments: c,
              onCommentsChange: u,
              onOpenRevision: f,
            })),
            (m[34] = e),
            (m[35] = f),
            (m[36] = s),
            (m[37] = o),
            (m[38] = u),
            (m[39] = h))
          : (h = m[39]),
        h
      )
    }
    function er(e) {
      return "right" === e.position.side
    }
    function el(e) {
      return "left" === e.position.side
    }
    function es(e) {
      let t,
        n,
        r,
        l = (0, i.c)(6)
      l[0] !== e ? (({ initialOpen: t, ...n } = e), (l[0] = e), (l[1] = t), (l[2] = n)) : ((t = l[1]), (n = l[2]))
      let [s, o] = (0, f.useState)(t)
      return (
        l[3] !== s || l[4] !== n
          ? ((r = (0, a.jsx)(U.x, { ...n, open: s, onOpenChange: o })), (l[3] = s), (l[4] = n), (l[5] = r))
          : (r = l[5]),
        r
      )
    }
  },
  Q9a5(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("UdoL"),
      l = n("eLzw"),
      s = n("uNhY")
    n.d(
      t,
      {},
      {
        e: function (e) {
          let t,
            n,
            o,
            c,
            d,
            u = (0, i.c)(13),
            { path: f, contents: h, cacheKey: m, line: p, onPostRender: g } = e
          return (
            u[0] !== m || u[1] !== h || u[2] !== f
              ? ((t = { name: f, contents: h, cacheKey: m }), (u[0] = m), (u[1] = h), (u[2] = f), (u[3] = t))
              : (t = u[3]),
            u[4] !== p ? ((n = p ? { start: p, end: p } : null), (u[4] = p), (u[5] = n)) : (n = u[5]),
            u[6] === Symbol.for("react.memo_cache_sentinel") ? ((o = (0, s.S)()), (u[6] = o)) : (o = u[6]),
            u[7] !== g
              ? ((c = { preferredHighlighter: o, disableFileHeader: !0, onPostRender: g }), (u[7] = g), (u[8] = c))
              : (c = u[8]),
            u[9] !== t || u[10] !== n || u[11] !== c
              ? ((d = (0, a.jsx)("div", {
                  className: "h-full overflow-auto",
                  children: (0, a.jsx)(l.U, { children: (0, a.jsx)(r.Z, { file: t, selectedLines: n, options: c }) }),
                })),
                (u[9] = t),
                (u[10] = n),
                (u[11] = c),
                (u[12] = d))
              : (d = u[12]),
            d
          )
        },
      },
    )
  },
  S434(e, t, n) {
    var a = n("fo2r"),
      i = n("OWtl"),
      r = n("rvFo"),
      l = n("qhKf"),
      s = n("ffuC"),
      o = n("J43j")
    let c = (0, a.vU)(
      i.u,
      ({ cwd: e, hostConfig: t, operationSource: n, preserveRemoteRefs: a = !1, query: i }, { get: c }) => {
        let d = c(s.RO, { cwd: e ?? null, hostConfig: t, operationSource: n, watchForGitInit: void 0 }).data
        return (0, l.pE)(
          "search-branches",
          d,
          null == d ? null : { root: d.root, operationSource: n, preserveRemoteRefs: a, query: i, limit: 20 },
          (0, o.WK)(t),
          t,
          { staleTime: r.D.FIVE_SECONDS },
        )
      },
      {
        key: function ({ cwd: e, hostConfig: t, operationSource: n, preserveRemoteRefs: a = !1, query: i }) {
          return JSON.stringify({ cwd: e ?? null, hostConfig: t, operationSource: n, preserveRemoteRefs: a, query: i })
        },
      },
    )
    n.d(t, {}, { E: c })
  },
  ho65(e, t, n) {
    let a = (0, n("x9AG").F)({
      method: "default-branch",
      getParams: (e) => ({ operationSource: e.operationSource, root: e.root }),
      getOptions: (e) => ({
        liveQuery: { method: "default-branch", params: { operationSource: e.operationSource, root: e.root } },
        select: (e) => e.branch,
        staleTime: 1 / 0,
      }),
    }).fromTarget$
    n.d(t, {}, { W: a })
  },
  KDSd(e, t, n) {
    var a = n("niyd"),
      i = n("wBBm"),
      r = n("fo2r"),
      l = n("meUz"),
      s = n("VsZQ"),
      o = n("SGsN")
    n("K9oJ")
    var c = n("J43j"),
      d = n("sLlu"),
      u = n("OWtl"),
      f = n("gx4u"),
      h = n("iQgv")
    n.d(
      t,
      {},
      {
        c: function (e) {
          let t,
            n,
            m,
            p,
            g,
            v,
            x,
            y,
            w = (0, a.c)(31),
            { cwd: b, hostConfig: j, onErrorMessage: C, showErrorToast: S } = e,
            k = void 0 !== S && S,
            M = (0, r.gh)(u.u),
            A = (0, d.B)(),
            I = (0, s.A)()
          w[0] !== j ? ((t = (0, c.WK)(j)), (w[0] = j), (w[1] = t)) : (t = w[1])
          let R = t,
            D = b ?? ""
          ;(w[2] !== R || w[3] !== D
            ? ((n = ["git", "init-repo", R, D]), (w[2] = R), (w[3] = D), (w[4] = n))
            : (n = w[4]),
            w[5] !== b || w[6] !== j
              ? ((m = async () => {
                  if (null == b) throw Error("Missing git context")
                  await (0, h.V)("git").request({
                    method: "git-init-repo",
                    params: { cwd: (0, l.DIv)(b), hostConfig: j, operationSource: "review_model" },
                  })
                }),
                (w[5] = b),
                (w[6] = j),
                (w[7] = m))
              : (m = w[7]),
            w[8] !== b || w[9] !== R || w[10] !== I || w[11] !== A || w[12] !== M
              ? ((p = async () => {
                  M.get(o.Id).success(
                    I.formatMessage({
                      id: "codex.review.noDiff.gitInit.success",
                      defaultMessage: "Git repository created",
                    }),
                  )
                  let e = [A((0, f.I)("git-origins"))]
                  ;(null != b && e.push(A(["git", "metadata", R, b])), await Promise.all(e))
                }),
                (w[8] = b),
                (w[9] = R),
                (w[10] = I),
                (w[11] = A),
                (w[12] = M),
                (w[13] = p))
              : (p = w[13]),
            w[14] !== I || w[15] !== C || w[16] !== M || w[17] !== k
              ? ((g = (e) => {
                  let t = e instanceof Error ? e.message : String(e)
                  ;(k &&
                    M.get(o.Id).danger(
                      I.formatMessage(
                        { id: "codex.review.noDiff.gitInit.error", defaultMessage: "Git init failed: {message}" },
                        { message: t },
                      ),
                      { errorAnalytics: { toastId: "codex.review.noDiff.gitInit.error" } },
                    ),
                    C?.(t))
                }),
                (w[14] = I),
                (w[15] = C),
                (w[16] = M),
                (w[17] = k),
                (w[18] = g))
              : (g = w[18]),
            w[19] !== n || w[20] !== m || w[21] !== p || w[22] !== g
              ? ((v = { mutationKey: n, mutationFn: m, onSuccess: p, onError: g }),
                (w[19] = n),
                (w[20] = m),
                (w[21] = p),
                (w[22] = g),
                (w[23] = v))
              : (v = w[23]))
          let L = (0, i.n)(v)
          w[24] !== b || w[25] !== L
            ? ((x = async () => {
                if (null != b && !L.isPending)
                  try {
                    await L.mutateAsync()
                  } catch {
                    return
                  }
              }),
              (w[24] = b),
              (w[25] = L),
              (w[26] = x))
            : (x = w[26])
          let U = x,
            N = null != b
          return (
            w[27] !== U || w[28] !== L.isPending || w[29] !== N
              ? ((y = { canCreateGitRepository: N, createGitRepository: U, isCreatingGitRepository: L.isPending }),
                (w[27] = U),
                (w[28] = L.isPending),
                (w[29] = N),
                (w[30] = y))
              : (y = w[30]),
            y
          )
        },
      },
    )
  },
  zhXP(e, t, n) {
    var a = n("niyd"),
      i = n("qhKf")
    function r(e) {
      return e.branches
    }
    function l(e) {
      return { method: "recent-branches", params: e }
    }
    n.d(
      t,
      {},
      {
        _: function (e, t, n, s) {
          let o,
            c,
            d = (0, a.c)(4)
          return (
            d[0] !== n
              ? ((o = (e) => {
                  let { root: t } = e
                  return { operationSource: n, root: t, limit: 100 }
                }),
                (d[0] = n),
                (d[1] = o))
              : (o = d[1]),
            d[2] !== s
              ? ((c = { liveQuery: l, select: r, staleTime: 1 / 0, ...s }), (d[2] = s), (d[3] = c))
              : (c = d[3]),
            (0, i.wd)(e, t, "recent-branches", o, n, c)
          )
        },
      },
    )
  },
  BNGb(e, t, n) {
    var a = n("niyd"),
      i = n("fo2r"),
      r = n("ho65")
    n.d(
      t,
      {},
      {
        N: function (e, t, n, l) {
          let s,
            o,
            c = (0, a.c)(8),
            d = l?.enabled ?? !0
          c[0] !== e || c[1] !== t
            ? ((s = null == e ? null : { cwd: e, hostConfig: t }), (c[0] = e), (c[1] = t), (c[2] = s))
            : (s = c[2])
          let u = l?.retainRepoWatch
          return (
            c[3] !== n || c[4] !== d || c[5] !== s || c[6] !== u
              ? ((o = { enabled: d, operationSource: n, lookup: s, retainRepoWatch: u }),
                (c[3] = n),
                (c[4] = d),
                (c[5] = s),
                (c[6] = u),
                (c[7] = o))
              : (o = c[7]),
            (0, i._U)(r.W, o)
          )
        },
      },
    )
  },
  BAVI(e, t, n) {
    var a = n("niyd"),
      i = n("meUz"),
      r = n("qhKf")
    n.d(
      t,
      {},
      {
        C: function (e, t, n, l) {
          let s,
            o,
            c,
            d,
            u,
            f,
            h,
            m = (0, a.c)(17)
          m[0] !== l ? ((s = void 0 === l ? {} : l), (m[0] = l), (m[1] = s)) : (s = m[1])
          let p = s,
            g = e ?? ""
          ;(m[2] !== g ? ((o = (0, i.DIv)(g)), (m[2] = g), (m[3] = o)) : (o = m[3]),
            m[4] !== t.id ? ((c = (0, i.F0m)(t.id)), (m[4] = t.id), (m[5] = c)) : (c = m[5]),
            m[6] !== n || m[7] !== o || m[8] !== c
              ? ((d = { cwd: o, includeUntrackedFiles: c, operationSource: n }),
                (m[6] = n),
                (m[7] = o),
                (m[8] = c),
                (m[9] = d))
              : (d = m[9]))
          let v = d
          m[10] !== v ? ((u = { ...v, includeUntrackedFiles: !0 }), (m[10] = v), (m[11] = u)) : (u = m[11])
          let x = u
          return (
            m[12] !== x ? ((f = { method: "status-summary", params: x }), (m[12] = x), (m[13] = f)) : (f = m[13]),
            m[14] !== p || m[15] !== f
              ? ((h = { liveQuery: f, staleTime: 1 / 0, ...p }), (m[14] = p), (m[15] = f), (m[16] = h))
              : (h = m[16]),
            (0, r.wd)(e, t, "status-summary", v, n, h)
          )
        },
      },
    )
  },
  OQrI(e, t, n) {
    var a = n("RqCy"),
      i = n("nlNF"),
      r = n("OWtl"),
      l = n("tSEg"),
      s = n("V3rO")
    let o = (0, a.Es)(r.u, (e) => e.signal$(null, null))
    n.d(
      t,
      {},
      {
        S: function (e, t, n) {
          e.set(o, {
            ...n,
            target: t,
            thread: e.getOwnValue(s.l7),
            route: e.getOwnValue(l.GD),
            navigationVisit: e.get(i.Jw),
          })
        },
        W: o,
      },
    )
  },
  SJAD(e, t, n) {
    n.d(t, { h: () => j })
    var a = n("alUj"),
      i = n("RqCy"),
      r = n("PGrW"),
      l = n("AApV"),
      s = n("Uokk"),
      o = n("MrQ5"),
      c = n("bVeK"),
      d = n("NdHc"),
      u = n("gAOF"),
      f = n("TDnS"),
      h = n("J4Cr"),
      m = n("niyd"),
      p = n("twD6"),
      g = n("nqf5"),
      v = n("wgve"),
      x = n("RxfH")
    function y(e) {
      let t,
        n,
        r,
        l,
        d,
        u,
        f,
        h,
        y,
        w,
        b,
        j,
        C,
        S = (0, m.c)(32),
        { branchState: k, commitBlockedReason: M, onSwitchBranch: A, pushBlockedReason: I } = e,
        R = (0, i.gh)(v.N),
        D = null != M
      ;(S[0] !== M ? ((t = null != M ? (0, a.jsx)(g.Wi, { reason: M }) : void 0), (S[0] = M), (S[1] = t)) : (t = S[1]),
        S[2] !== R ? ((n = () => (0, x.BO)(R)), (S[2] = R), (S[3] = n)) : (n = S[3]),
        S[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)(s.A, { id: "localConversation.gitActions.commit", defaultMessage: "Commit" })), (S[4] = r))
          : (r = S[4]),
        S[5] !== D || S[6] !== t || S[7] !== n
          ? ((l = (0, a.jsx)(o.ms.Item, { leftIconAsset: p.F, disabled: D, tooltipText: t, onSelect: n, children: r })),
            (S[5] = D),
            (S[6] = t),
            (S[7] = n),
            (S[8] = l))
          : (l = S[8]))
      let L = null != I
      ;(S[9] !== I
        ? ((d = null != I ? (0, a.jsx)(g.dz, { reason: I }) : void 0), (S[9] = I), (S[10] = d))
        : (d = S[10]),
        S[11] !== R ? ((u = () => (0, x.Wv)(R)), (S[11] = R), (S[12] = u)) : (u = S[12]),
        S[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)(s.A, { id: "localConversation.gitActions.push", defaultMessage: "Push" })), (S[13] = f))
          : (f = S[13]),
        S[14] !== L || S[15] !== d || S[16] !== u
          ? ((h = (0, a.jsx)(o.ms.Item, { LeftIcon: c.jBK, disabled: L, tooltipText: d, onSelect: u, children: f })),
            (S[14] = L),
            (S[15] = d),
            (S[16] = u),
            (S[17] = h))
          : (h = S[17]),
        S[18] !== k?.isDetached || S[19] !== R
          ? ((y = k?.isDetached
              ? (0, a.jsx)(o.ms.Item, {
                  LeftIcon: c.uH1,
                  onSelect: () => (0, x.Ue)(R),
                  children: (0, a.jsx)(s.A, {
                    id: "localConversation.gitActions.createBranch",
                    defaultMessage: "Create branch",
                  }),
                })
              : null),
            (S[18] = k?.isDetached),
            (S[19] = R),
            (S[20] = y))
          : (y = S[20]))
      let U = !k?.branch && !k?.isDetached
      return (
        S[21] !== A
          ? ((w = (e) => {
              ;(e.preventDefault(), A())
            }),
            (S[21] = A),
            (S[22] = w))
          : (w = S[22]),
        S[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, a.jsx)(s.A, { id: "composer.footer.branchSwitch.tooltip", defaultMessage: "Switch branch" })),
            (S[23] = b))
          : (b = S[23]),
        S[24] !== U || S[25] !== w
          ? ((j = (0, a.jsx)(o.ms.Item, { LeftIcon: c.uH1, disabled: U, onSelect: w, children: b })),
            (S[24] = U),
            (S[25] = w),
            (S[26] = j))
          : (j = S[26]),
        S[27] !== h || S[28] !== y || S[29] !== j || S[30] !== l
          ? ((C = (0, a.jsxs)(a.Fragment, { children: [l, h, y, j] })),
            (S[27] = h),
            (S[28] = y),
            (S[29] = j),
            (S[30] = l),
            (S[31] = C))
          : (C = S[31]),
        C
      )
    }
    var w = n("iFi7"),
      b = n("aTgD")
    function j({
      menuId: e,
      children: t,
      readyItems: n,
      renderTrigger: m,
      getPlacement: p,
      side: g,
      openOnHover: C,
      onOpenChange: S,
    }) {
      let k = (0, i.gh)(v.N),
        M = (0, r.L7)((0, i.yv)(x.ni)),
        A = (0, r.L7)((0, i.yv)(x.wQ)),
        I = `${e}-branches`,
        R = (0, r.L7)((0, i.WT)(u.o, e)),
        D = (0, r.L7)((0, i.WT)(u.o, I)),
        L = (t) => {
          k.set(u.D, (n) => (t ? e : n === e ? null : n))
        },
        U = (e) => {
          k.set(u.D, (t) => (e ? I : t === I ? null : t))
        },
        [N, _] = (0, l.useState)(!1),
        T = (0, l.useRef)(null),
        E = (0, r.No)((0, i.yv)(R ? x.nT : null)),
        P = (0, r.No)((0, i.WT)(R ? f.vd : null, M)),
        { data: O } =
          (0, i.S2)(R ? d.ND : null, {
            enabled: R,
            lookup: { cwd: M.cwd, hostConfig: M.hostConfig },
            operationSource: "local_conversation_git_actions",
          }) ?? {},
        F = m((e) => {
          T.current = e
        }, null != A)
      return (0, a.jsxs)(a.Fragment, {
        children: [
          (0, a.jsxs)(o.Ab, {
            getPlacement: p,
            open: R,
            onOpenChange: (e) => {
              ;(L(e), e && _(!0), S?.(e))
            },
            onCloseAutoFocus: (t) => {
              let n = k.get(u.D)
              null != n && n !== e && t.preventDefault()
            },
            openOnHover: C,
            side: g,
            triggerButton: D ? null : F,
            children: [
              null == A
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)(y, {
                        branchState: O,
                        commitBlockedReason: E ?? null,
                        pushBlockedReason: P ?? null,
                        onSwitchBranch: () => {
                          ;(L(!1), U(!0), S?.(!0))
                        },
                      }),
                      n,
                    ],
                  })
                : (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)(o.ms.Item, { disabled: !0, children: (0, a.jsx)(b.Z, { phase: A.phase }) }),
                      (0, a.jsx)(o.ms.Item, {
                        LeftIcon: c.EjW,
                        onSelect: () => (0, h.wL)((0, h.Je)(k.value.target)),
                        children: (0, a.jsx)(s.A, {
                          id: "localConversation.gitActions.cancelWorkflow",
                          defaultMessage: "Cancel",
                        }),
                      }),
                    ],
                  }),
              t,
            ],
          }),
          N
            ? (0, a.jsx)(w.Q, {
                cwd: M.cwd,
                gitRoot: M.root,
                hostConfig: M.hostConfig,
                localConversationId: M.conversationId,
                shouldShow: !0,
                renderWhileLoading: !0,
                open: D,
                side: g,
                getPlacement: p,
                onCloseAutoFocus: (e) => {
                  ;(e.preventDefault(), null == k.get(u.D) && T.current?.focus())
                },
                onOpenChange: (e) => {
                  ;(U(e), S?.(e))
                },
                renderControl: () => (D ? F : null),
              })
            : null,
        ],
      })
    }
  },
  pLkQ(e, t, n) {
    function a(e) {
      return e?.type === "success" ? Math.max(e.stagedCount, e.unstagedCount) + (e.untrackedCount ?? 0) : 0
    }
    n.d(
      t,
      {},
      {
        b: function ({ disabled: e, hasNoCommits: t, statusSummary: n }) {
          return { branchSelectionDisabled: e, createAndCheckoutDisabled: t || e, uncommittedFileCount: a(n) }
        },
        x: a,
      },
    )
  },
  iFi7(e, t, n) {
    n.d(t, { Q: () => J })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("RqCy"),
      l = n("nGRg"),
      s = n("PGrW"),
      o = n("meUz"),
      c = n("AApV"),
      d = n("VsZQ"),
      u = n("Uokk"),
      f = n("Biv6"),
      h = n("TTi7"),
      m = n("ygO2"),
      p = n("fUne"),
      g = n("mUDD"),
      v = n("MrQ5"),
      x = n("zLIa"),
      y = n("SGsN"),
      w = n("ge4b"),
      b = n("qhKf"),
      j = n("S434"),
      C = n("NdHc"),
      S = n("tSvo"),
      k = n("zhXP"),
      M = n("BNGb"),
      A = n("BAVI"),
      I = n("V6y6"),
      R = n("wBBm"),
      D = n("YfnA"),
      L = n("J43j"),
      U = n("sJNG"),
      N = n("Gxlk")
    function _() {}
    var T = n("fo2r"),
      E = n("cIfC"),
      P = n("DJRx"),
      O = n("CgrR"),
      F = n("J4Cr"),
      G = n("d2Xg"),
      z = n("RxJY"),
      B = n("wXqF"),
      q = n("OWtl"),
      $ = n("RxZZ"),
      V = n("imHa"),
      W = n("GEsy"),
      K = n("y21A"),
      Q = n("pLkQ"),
      Z = n("nzyS")
    let H = "composer_branch_switcher"
    function J(e) {
      let t,
        n,
        l,
        o,
        u,
        m,
        p,
        g,
        x,
        w,
        j,
        k,
        M,
        A,
        G,
        z,
        B,
        $,
        V,
        W,
        K,
        Q,
        Z,
        J,
        en,
        ea,
        ei,
        er,
        el,
        es,
        eo = (0, i.c)(98),
        {
          cwd: ec,
          gitRoot: ed,
          hostConfig: eu,
          localConversationId: ef,
          isLoading: eh,
          isReadOnly: em,
          renderWhileLoading: ep,
          shouldShow: eg,
          side: ev,
          align: ex,
          getPlacement: ey,
          renderStaticBranch: ew,
          detachedControl: eb,
          renderControl: ej,
          onCloseAutoFocus: eC,
          onOpenChange: eS,
          openOnHover: ek,
          open: eM,
        } = e,
        eA = void 0 === ev ? "bottom" : ev,
        eI = void 0 === ex ? "end" : ex,
        eR = (0, r.gh)(q.u),
        eD = (0, d.A)(),
        eL = (0, c.useRef)(!1),
        [eU, eN] = (0, c.useState)(!1),
        e_ = eM ?? eU,
        [eT, eE] = (0, c.useState)(!1),
        [eP, eO] = (0, c.useState)(!1),
        [eF, eG] = (0, c.useState)(!1),
        [ez, eB] = (0, c.useState)(!1),
        [eq, e$] = (0, c.useState)(0),
        [eV, eW] = (0, c.useState)(null)
      eo[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (eo[0] = t)) : (t = eo[0])
      let [eK, eQ] = (0, c.useState)(t),
        [eZ, eH] = (0, c.useState)("idle")
      eo[1] !== ec || eo[2] !== ed || eo[3] !== eu
        ? ((n = null == ed ? null : (0, S.a)({ cwd: ec, hostConfig: eu, root: ed })),
          (eo[1] = ec),
          (eo[2] = ed),
          (eo[3] = eu),
          (eo[4] = n))
        : (n = eo[4])
      let eJ = n
      ;(eo[5] !== eu || eo[6] !== eJ
        ? ((l = null == eJ ? null : { cwd: eJ.cwd, hostConfig: eu }), (eo[5] = eu), (eo[6] = eJ), (eo[7] = l))
        : (l = eo[7]),
        eo[8] !== eg || eo[9] !== l
          ? ((o = { enabled: eg, operationSource: H, lookup: l }), (eo[8] = eg), (eo[9] = l), (eo[10] = o))
          : (o = eo[10]))
      let { data: eX, isLoading: eY, refetch: e0 } = (0, r.S2)(C.ND, o),
        e1 = eX?.branch?.trim() ?? null,
        e2 = eg && (null != e1 || eX?.isDetached === !0)
      eo[11] !== eu || eo[12] !== ef
        ? ((u = null == ef ? null : { hostId: eu.id, threadId: ef }), (eo[11] = eu), (eo[12] = ef), (eo[13] = u))
        : (u = eo[13])
      let e5 = (0, s.L7)((0, r.WT)(f.HX, u)),
        e3 = ez || "idle" !== eZ,
        e7 =
          ((ei = (0, i.c)(12)),
          (er = (0, I.jE)()),
          (el = eJ?.cwd ?? null),
          (es = eJ?.hostId ?? null),
          ei[0] !== el || ei[1] !== es
            ? ((Z = ["vscode", "git-checkout-branch", el, es]), (ei[0] = el), (ei[1] = es), (ei[2] = Z))
            : (Z = ei[2]),
          ei[3] !== H
            ? ((J = async (e) => {
                let { repositoryTarget: t, ...n } = e
                return (0, U.z)((0, N.S)().checkoutBranch({ ...n, cwd: t.cwd, hostId: t.hostId }, H))
              }),
              (ei[3] = H),
              (ei[4] = J))
            : (J = ei[4]),
          ei[5] !== H || ei[6] !== er
            ? ((en = (e, t) => {
                let { repositoryTarget: n } = t
                if ("success" !== e.status) return
                let a = (0, L.WK)(n.hostConfig)
                er.fetchQuery((0, D.F)(n.cwd, a, n.hostConfig, H))
                  .then((e) => {
                    if (null != e) return (0, b.dv)(er, e, { changeType: "head", hostKey: a })
                  })
                  .catch(_)
              }),
              (ei[5] = H),
              (ei[6] = er),
              (ei[7] = en))
            : (en = ei[7]),
          ei[8] !== Z || ei[9] !== J || ei[10] !== en
            ? ((ea = { mutationKey: Z, mutationFn: J, networkMode: "always", onSuccess: en }),
              (ei[8] = Z),
              (ei[9] = J),
              (ei[10] = en),
              (ei[11] = ea))
            : (ea = ei[11]),
          (0, R.n)(ea)),
        e6 = (function (e, t) {
          let n,
            a,
            r,
            l,
            s,
            o = (0, i.c)(16),
            c = (0, I.jE)(),
            d = (0, T.Ul)(P.AQ)
          o[0] !== d ? ((n = { retainRepoWatch: d }), (o[0] = d), (o[1] = n)) : (n = o[1])
          let { data: u } = (0, E.E)(e, t, n),
            f = e?.cwd ?? null,
            h = e?.hostId ?? null
          return (
            o[2] !== f || o[3] !== h
              ? ((a = ["vscode", "git-create-branch", f, h]), (o[2] = f), (o[3] = h), (o[4] = a))
              : (a = o[4]),
            o[5] !== t || o[6] !== e
              ? ((r = async (n) => {
                  if (null == e) throw Error("Expected a repository target")
                  return (0, U.z)((0, N.S)().createBranch({ ...n, cwd: e.cwd, hostId: e.hostId }, t))
                }),
                (o[5] = t),
                (o[6] = e),
                (o[7] = r))
              : (r = o[7]),
            o[8] !== u || o[9] !== c || o[10] !== e
              ? ((l = (t, n, a) => {
                  if (null != e && null != u) {
                    let t = "synced" === a.mode ? "synced-branch" : "head"
                    ;(0, b.dv)(c, u, { changeType: t, hostKey: (0, L.WK)(e.hostConfig) })
                  }
                }),
                (o[8] = u),
                (o[9] = c),
                (o[10] = e),
                (o[11] = l))
              : (l = o[11]),
            o[12] !== a || o[13] !== r || o[14] !== l
              ? ((s = { mutationKey: a, mutationFn: r, networkMode: "always", onSettled: l }),
                (o[12] = a),
                (o[13] = r),
                (o[14] = l),
                (o[15] = s))
              : (s = o[15]),
            (0, R.n)(s)
          )
        })(eJ, H),
        e4 = e7.isPending || e6.isPending,
        e9 = eD.formatMessage({ id: "composer.footer.branchSwitch.tooltip", defaultMessage: "Switch branch" })
      eo[14] !== eS
        ? ((m = (e) => {
            ;(e && eE(!0), eN(e), eS?.(e))
          }),
          (eo[14] = eS),
          (eo[15] = m))
        : (m = eo[15])
      let e8 = m
      eo[16] !== e8
        ? ((p = () => {
            e8(!1)
          }),
          (eo[16] = e8),
          (eo[17] = p))
        : (p = eo[17])
      let te = p
      eo[18] !== eD || eo[19] !== eR
        ? ((g = (e) => {
            eR.get(y.Id).danger(
              eD.formatMessage(
                {
                  id: "composer.footer.branchSwitch.checkoutError",
                  defaultMessage: "Failed to switch branch: {message}",
                },
                { message: e },
              ),
              { errorAnalytics: { toastId: "composer.footer.branchSwitch.checkoutError" } },
            )
          }),
          (eo[18] = eD),
          (eo[19] = eR),
          (eo[20] = g))
        : (g = eo[20])
      let tt = g
      eo[21] !== eD || eo[22] !== eR
        ? ((x = (e) => {
            eR.get(y.Id).danger(
              eD.formatMessage(
                {
                  id: "composer.footer.branchSwitch.createBranchError",
                  defaultMessage: "Failed to create branch: {message}",
                },
                { message: e },
              ),
              { errorAnalytics: { toastId: "composer.footer.branchSwitch.createBranchError" } },
            )
          }),
          (eo[21] = eD),
          (eo[22] = eR),
          (eo[23] = x))
        : (x = eo[23])
      let tn = x
      eo[24] !== te
        ? ((w = (e) => {
            let { errorType: t, conflictedPaths: n, nextAction: a } = e
            return (
              "blocked-by-working-tree-changes" === t &&
              ((eL.current = !0), eQ(n ?? []), eW(a), te(), eG(!1), eO(!0), !0)
            )
          }),
          (eo[24] = te),
          (eo[25] = w))
        : (w = eo[25])
      let ta = w,
        ti = async (e) => {
          if (!e4 && null != eJ) {
            if (e === e1) return void te()
            try {
              let t = await e7.mutateAsync({ branch: e, repositoryTarget: eJ })
              if ("error" === t.status) {
                if (
                  ta({
                    errorType: t.errorType,
                    conflictedPaths: t.conflictedPaths,
                    nextAction: { type: "checkout", branch: e },
                  })
                )
                  return
                tt(t.error)
                return
              }
              ;(null != ef && (0, h.Z)(eR, eu.id, ef, e, eJ.root), e0(), te())
            } catch (e) {
              tt(e instanceof Error ? e.message : String(e))
            }
          }
        }
      eo[26] !== e7 ||
      eo[27] !== e6 ||
      eo[28] !== eu ||
      eo[29] !== e4 ||
      eo[30] !== ef ||
      eo[31] !== ta ||
      eo[32] !== e0 ||
      eo[33] !== eJ ||
      eo[34] !== eR ||
      eo[35] !== tt ||
      eo[36] !== tn
        ? ((j = async (e) => {
            if (!e4 && null != eJ)
              try {
                let t = await e6.mutateAsync({ branch: e, mode: "worktree", failIfExists: !0 })
                if ("error" === t.status) return void tn(t.error)
                let n = await e7.mutateAsync({ branch: e, repositoryTarget: eJ })
                if ("error" === n.status) {
                  if (
                    ta({
                      errorType: n.errorType,
                      conflictedPaths: n.conflictedPaths,
                      nextAction: { type: "create-and-checkout", branch: e },
                    })
                  )
                    return
                  ;(tt(n.error), eG(!1))
                  return
                }
                ;(null != ef && (0, h.Z)(eR, eu.id, ef, e, eJ.root), e0(), eG(!1))
              } catch (e) {
                tn(e instanceof Error ? e.message : String(e))
              }
          }),
          (eo[26] = e7),
          (eo[27] = e6),
          (eo[28] = eu),
          (eo[29] = e4),
          (eo[30] = ef),
          (eo[31] = ta),
          (eo[32] = e0),
          (eo[33] = eJ),
          (eo[34] = eR),
          (eo[35] = tt),
          (eo[36] = tn),
          (eo[37] = j))
        : (j = eo[37])
      let tr = j
      eo[38] === Symbol.for("react.memo_cache_sentinel")
        ? ((k = () => {
            ;(eB(!1), eH("idle"), eQ([]), eW(null))
          }),
          (eo[38] = k))
        : (k = eo[38])
      let tl = k
      eo[39] === Symbol.for("react.memo_cache_sentinel")
        ? ((M = (e) => {
            ;(eO(e), e || (eQ([]), eW(null)))
          }),
          (eo[39] = M))
        : (M = eo[39])
      let ts = M
      eo[40] !== eJ || eo[41] !== eR
        ? ((A = () => {
            null != eJ && ((0, F.J0)(eR, (0, F.Je)(eJ)).set(""), eH("idle"), e$(X), eO(!1), eB(!0))
          }),
          (eo[40] = eJ),
          (eo[41] = eR),
          (eo[42] = A))
        : (A = eo[42])
      let to = A
      eo[43] !== ti || eo[44] !== tr || eo[45] !== tl || eo[46] !== eV
        ? ((G = (e) => {
            "success" === e && null != eV ? ((tl(), "checkout" === eV.type) ? ti(eV.branch) : tr(eV.branch)) : eH(e)
          }),
          (eo[43] = ti),
          (eo[44] = tr),
          (eo[45] = tl),
          (eo[46] = eV),
          (eo[47] = G))
        : (G = eo[47])
      let tc = G
      if (!e2)
        return eg && void 0 !== ep && ep && ((void 0 !== eh && eh) || eY)
          ? ej({ currentBranch: void 0, disabled: !0, isPending: !0, switchTooltipText: e9 })
          : null
      if (null == eJ || (void 0 !== em && em)) return ew?.({ currentBranch: e1 }) ?? null
      if (null == e1 && void 0 !== eb) return eb
      let td = v.Ab
      eo[48] !== eC
        ? ((z = (e) => {
            eL.current ? ((eL.current = !1), e.preventDefault()) : eC?.(e)
          }),
          (eo[48] = eC),
          (eo[49] = z))
        : (z = eo[49])
      let tu = ej({ currentBranch: e1, disabled: e4, isPending: e4, switchTooltipText: e9 })
      return (
        eo[50] !== ti ||
        eo[51] !== te ||
        eo[52] !== e1 ||
        eo[53] !== eT ||
        eo[54] !== eu ||
        eo[55] !== e4 ||
        eo[56] !== e_ ||
        eo[57] !== eJ
          ? ((B =
              e_ || eT
                ? (0, a.jsx)(Y, {
                    currentBranch: e1,
                    cwd: eJ.cwd,
                    gitRoot: eJ.root,
                    hostConfig: eu,
                    isOpen: e_,
                    disabled: e4,
                    onCheckout: ti,
                    onClose: te,
                    onOpenCreate: () => {
                      ;((eL.current = !0), te(), eG(!0))
                    },
                  })
                : null),
            (eo[50] = ti),
            (eo[51] = te),
            (eo[52] = e1),
            (eo[53] = eT),
            (eo[54] = eu),
            (eo[55] = e4),
            (eo[56] = e_),
            (eo[57] = eJ),
            (eo[58] = B))
          : (B = eo[58]),
        eo[59] !== td ||
        eo[60] !== eI ||
        eo[61] !== ey ||
        eo[62] !== e8 ||
        eo[63] !== e_ ||
        eo[64] !== ek ||
        eo[65] !== eA ||
        eo[66] !== z ||
        eo[67] !== tu ||
        eo[68] !== B
          ? (($ = (0, a.jsx)(td, {
              openOnHover: ek,
              side: eA,
              open: e_,
              align: eI,
              getPlacement: ey,
              onOpenChange: e8,
              onCloseAutoFocus: z,
              triggerButton: tu,
              children: B,
            })),
            (eo[59] = td),
            (eo[60] = eI),
            (eo[61] = ey),
            (eo[62] = e8),
            (eo[63] = e_),
            (eo[64] = ek),
            (eo[65] = eA),
            (eo[66] = z),
            (eo[67] = tu),
            (eo[68] = B),
            (eo[69] = $))
          : ($ = eo[69]),
        eo[70] !== e5 || eo[71] !== tr || eo[72] !== eu || eo[73] !== eF || eo[74] !== e4 || eo[75] !== eJ
          ? ((V = eF
              ? (0, a.jsx)(ee, {
                  open: eF,
                  onOpenChange: eG,
                  conversationTitle: e5,
                  cwd: eJ.cwd,
                  hostConfig: eu,
                  isPending: e4,
                  onSubmit: tr,
                })
              : null),
            (eo[70] = e5),
            (eo[71] = tr),
            (eo[72] = eu),
            (eo[73] = eF),
            (eo[74] = e4),
            (eo[75] = eJ),
            (eo[76] = V))
          : (V = eo[76]),
        eo[77] !== eK ||
        eo[78] !== to ||
        eo[79] !== ts ||
        eo[80] !== eu ||
        eo[81] !== eP ||
        eo[82] !== eV?.branch ||
        eo[83] !== eJ
          ? ((W = eP
              ? (0, a.jsx)(et, {
                  open: eP,
                  onOpenChange: ts,
                  conflictFiles: eK,
                  cwd: eJ.cwd,
                  hostConfig: eu,
                  targetBranch: eV?.branch ?? null,
                  onContinue: to,
                })
              : null),
            (eo[77] = eK),
            (eo[78] = to),
            (eo[79] = ts),
            (eo[80] = eu),
            (eo[81] = eP),
            (eo[82] = eV?.branch),
            (eo[83] = eJ),
            (eo[84] = W))
          : (W = eo[84]),
        eo[85] !== eq ||
        eo[86] !== tl ||
        eo[87] !== tc ||
        eo[88] !== e3 ||
        eo[89] !== ez ||
        eo[90] !== ef ||
        eo[91] !== eJ
          ? ((K =
              e3 && null != eJ
                ? (0, a.jsx)(
                    O.X,
                    {
                      open: ez,
                      onOpenChange: eB,
                      conversationId: ef,
                      target: eJ,
                      onStatusChange: tc,
                      onRequestReset: tl,
                    },
                    eq,
                  )
                : null),
            (eo[85] = eq),
            (eo[86] = tl),
            (eo[87] = tc),
            (eo[88] = e3),
            (eo[89] = ez),
            (eo[90] = ef),
            (eo[91] = eJ),
            (eo[92] = K))
          : (K = eo[92]),
        eo[93] !== $ || eo[94] !== V || eo[95] !== W || eo[96] !== K
          ? ((Q = (0, a.jsxs)(a.Fragment, { children: [$, V, W, K] })),
            (eo[93] = $),
            (eo[94] = V),
            (eo[95] = W),
            (eo[96] = K),
            (eo[97] = Q))
          : (Q = eo[97]),
        Q
      )
    }
    function X(e) {
      return e + 1
    }
    function Y(e) {
      let t,
        n,
        s,
        o,
        f,
        h,
        m,
        p,
        g,
        x,
        y,
        w,
        b,
        C,
        S,
        I,
        R,
        D,
        L,
        U,
        N,
        _,
        T = (0, i.c)(71),
        {
          currentBranch: E,
          cwd: P,
          gitRoot: O,
          hostConfig: F,
          isOpen: G,
          disabled: z,
          onCheckout: q,
          onClose: $,
          onOpenCreate: K,
        } = e,
        Z = (0, d.A)(),
        [J, X] = (0, c.useState)(""),
        Y = (0, W.o)(J, 200)
      T[0] !== G ? ((t = { enabled: G }), (T[0] = G), (T[1] = t)) : (t = T[1])
      let { data: ee } = (0, A.C)(P, F, H, t)
      T[2] !== G ? ((n = { enabled: G }), (T[2] = G), (T[3] = n)) : (n = T[3])
      let { data: et, isLoading: en, isFetching: ea, isError: er, refetch: el } = (0, k._)(P, F, H, n)
      T[4] !== et ? ((s = void 0 === et ? [] : et), (T[4] = et), (T[5] = s)) : (s = T[5])
      let es = s
      T[6] !== G ? ((o = { enabled: G }), (T[6] = G), (T[7] = o)) : (o = T[7])
      let { data: eo } = (0, M.N)(P, F, H, o)
      T[8] !== J ? ((f = J.trim()), (T[8] = J), (T[9] = f)) : (f = T[9])
      let ec = f
      T[10] !== Y ? ((h = Y.trim()), (T[10] = Y), (T[11] = h)) : (h = T[11])
      let ed = h,
        eu = ec !== ed
      T[12] !== P || T[13] !== F || T[14] !== ed
        ? ((m = { cwd: P, hostConfig: F, operationSource: H, query: ed }),
          (T[12] = P),
          (T[13] = F),
          (T[14] = ed),
          (T[15] = m))
        : (m = T[15])
      let ef = ed.length > 0
      T[16] !== ef ? ((p = { enabled: ef }), (T[16] = ef), (T[17] = p)) : (p = T[17])
      let { data: eh, isFetching: em, isError: ep, refetch: eg } = (0, r.S2)(j.E, m, p),
        ev = eh?.branches
      T[18] !== es || T[19] !== E || T[20] !== eo
        ? ((g = ei({ branches: es, currentBranch: E, defaultBranch: eo })),
          (T[18] = es),
          (T[19] = E),
          (T[20] = eo),
          (T[21] = g))
        : (g = T[21])
      let ex = g,
        ey = !en && !ea && !er && 0 === es.length
      T[22] !== z || T[23] !== ey || T[24] !== ee
        ? ((x = (0, Q.b)({ disabled: z, hasNoCommits: ey, statusSummary: ee })),
          (T[22] = z),
          (T[23] = ey),
          (T[24] = ee),
          (T[25] = x))
        : (x = T[25])
      let { branchSelectionDisabled: ew, createAndCheckoutDisabled: eb, uncommittedFileCount: ej } = x
      T[26] !== Z
        ? ((y = Z.formatMessage({
            id: "composer.footer.branchSwitch.createAndCheckout",
            defaultMessage: "Create and checkout new branch\u2026",
          })),
          (T[26] = Z),
          (T[27] = y))
        : (y = T[27])
      let eC = y
      T[28] !== ey || T[29] !== Z
        ? ((w = ey
            ? Z.formatMessage({
                id: "composer.footer.branchSwitch.createAndCheckout.disabledTooltip",
                defaultMessage: "Commit changes to create and checkout a new branch",
              })
            : void 0),
          (T[28] = ey),
          (T[29] = Z),
          (T[30] = w))
        : (w = T[30])
      let eS = w
      T[31] !== O ? ((b = (0, V.S)(O)), (T[31] = O), (T[32] = b)) : (b = T[32])
      let ek = en || (ea && 0 === ex.length),
        eM = eu || em
      ;(T[33] !== el
        ? ((C = () => {
            el()
          }),
          (T[33] = el),
          (T[34] = C))
        : (C = T[34]),
        T[35] !== eg
          ? ((S = () => {
              eg()
            }),
            (T[35] = eg),
            (T[36] = S))
          : (S = T[36]),
        T[37] !== q
          ? ((I = (e) => {
              q(e)
            }),
            (T[37] = q),
            (T[38] = I))
          : (I = T[38]),
        T[39] !== E || T[40] !== ej
          ? ((R = (e) =>
              e === E && ej > 0
                ? (0, a.jsx)("span", {
                    className: "inline-flex items-center gap-1 text-xs text-tertiary",
                    children: (0, a.jsx)(u.A, {
                      id: "composer.footer.branchSwitch.uncommittedSummaryPrefix",
                      defaultMessage: "Uncommitted: {fileCount, plural, one {# file} other {# files}}",
                      values: { fileCount: ej },
                    }),
                  })
                : null),
            (T[39] = E),
            (T[40] = ej),
            (T[41] = R))
          : (R = T[41]),
        T[42] !== ew ||
        T[43] !== E ||
        T[44] !== er ||
        T[45] !== ep ||
        T[46] !== q ||
        T[47] !== $ ||
        T[48] !== ex ||
        T[49] !== J ||
        T[50] !== ev ||
        T[51] !== b ||
        T[52] !== ek ||
        T[53] !== eM ||
        T[54] !== C ||
        T[55] !== S ||
        T[56] !== I ||
        T[57] !== R
          ? ((D = (0, a.jsx)(B.p, {
              branches: ex,
              repositoryName: b,
              selectedBranch: E,
              disabled: ew,
              isError: er,
              isLoading: ek,
              isSearchError: ep,
              isSearchLoading: eM,
              onClose: $,
              onRetry: C,
              onRetrySearch: S,
              onSearchQueryChange: X,
              onSelectCustomBranch: I,
              onSelectBranch: q,
              renderBranchSubText: R,
              searchedBranches: ev,
              searchQuery: J,
            })),
            (T[42] = ew),
            (T[43] = E),
            (T[44] = er),
            (T[45] = ep),
            (T[46] = q),
            (T[47] = $),
            (T[48] = ex),
            (T[49] = J),
            (T[50] = ev),
            (T[51] = b),
            (T[52] = ek),
            (T[53] = eM),
            (T[54] = C),
            (T[55] = S),
            (T[56] = I),
            (T[57] = R),
            (T[58] = D))
          : (D = T[58]),
        T[59] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = (0, a.jsx)(v.ms.Separator, {})), (T[59] = L))
          : (L = T[59]))
      let eA = eS ?? eC,
        eI = ey ? "always" : "trigger-overflows"
      return (
        T[60] !== K
          ? ((U = (e) => {
              ;(e.preventDefault(), K())
            }),
            (T[60] = K),
            (T[61] = U))
          : (U = T[61]),
        T[62] !== eb || T[63] !== eC || T[64] !== eA || T[65] !== eI || T[66] !== U
          ? ((N = (0, a.jsx)(v.ms.Item, {
              leftIconAsset: l.f,
              disabled: eb,
              tooltipText: eA,
              tooltipOpenWhen: eI,
              tooltipSide: "top",
              onSelect: U,
              children: eC,
            })),
            (T[62] = eb),
            (T[63] = eC),
            (T[64] = eA),
            (T[65] = eI),
            (T[66] = U),
            (T[67] = N))
          : (N = T[67]),
        T[68] !== D || T[69] !== N
          ? ((_ = (0, a.jsxs)(v.ms.Section, {
              className: "flex min-h-0 max-w-[calc((100vw-16px)/var(--codex-window-zoom)-2*var(--spacing))] flex-col",
              children: [D, L, N],
            })),
            (T[68] = D),
            (T[69] = N),
            (T[70] = _))
          : (_ = T[70]),
        _
      )
    }
    function ee(e) {
      let t,
        n,
        r,
        l,
        s,
        f,
        h,
        v,
        y,
        w,
        b,
        j,
        C,
        S,
        M,
        A,
        I,
        R,
        D,
        L,
        U,
        N,
        _,
        T = (0, i.c)(56),
        { open: E, onOpenChange: P, conversationTitle: O, cwd: F, hostConfig: B, isPending: q, onSubmit: V } = e,
        W = (0, d.A)(),
        K = (0, $.iK)(o.Ugj.branchPrefix)
      T[0] !== K || T[1] !== O
        ? ((t = (0, z.Z)({ branchPrefix: K, conversationTitle: O })), (T[0] = K), (T[1] = O), (T[2] = t))
        : (t = T[2])
      let Q = t,
        [J, X] = (0, c.useState)(null),
        Y = J ?? Q
      T[3] !== E ? ((n = { enabled: E }), (T[3] = E), (T[4] = n)) : (n = T[4])
      let { data: ee, isLoading: et, isFetching: en, isError: ea } = (0, k._)(F, B, H, n)
      T[5] !== ee ? ((r = void 0 === ee ? [] : ee), (T[5] = ee), (T[6] = r)) : (r = T[6])
      let er = r
      if (T[7] !== K || T[8] !== er || T[9] !== J || T[10] !== Y) {
        let e = ei({ branches: er, currentBranch: "", defaultBranch: null })
        ;((l = (f = null == J && Y === K.trim() ? "" : Y.trim()).endsWith("/")),
          (s = f.length > 0 && e.includes(f)),
          (T[7] = K),
          (T[8] = er),
          (T[9] = J),
          (T[10] = Y),
          (T[11] = l),
          (T[12] = s),
          (T[13] = f))
      } else ((l = T[11]), (s = T[12]), (f = T[13]))
      let el = s,
        es = !et && !en && !ea && 0 === er.length,
        eo = !q && !et && !en && !es && f.length > 0 && !l && !el
      ;(T[14] !== eo || T[15] !== V || T[16] !== f
        ? ((h = (e) => {
            ;(e.preventDefault(), eo && V(f))
          }),
          (T[14] = eo),
          (T[15] = V),
          (T[16] = f),
          (T[17] = h))
        : (h = T[17]),
        T[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, a.jsx)(g.OO, {
              children: (0, a.jsx)(g.c7, {
                title: (0, a.jsx)(p.L3, {
                  children: (0, a.jsx)(u.A, {
                    id: "composer.footer.branchSwitch.createDialog.title",
                    defaultMessage: "Create and checkout branch",
                  }),
                }),
              }),
            })),
            (T[18] = v))
          : (v = T[18]),
        T[19] === Symbol.for("react.memo_cache_sentinel") ? ((y = (0, a.jsx)(G.N, {})), (T[19] = y)) : (y = T[19]),
        T[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (e) => {
              X((0, Z.V)(e.target.value))
            }),
            (T[20] = w))
          : (w = T[20]),
        T[21] !== W
          ? ((b = W.formatMessage({
              id: "composer.footer.branchSwitch.createDialog.placeholder",
              defaultMessage: "new-branch",
            })),
            (T[21] = W),
            (T[22] = b))
          : (b = T[22]),
        T[23] !== W
          ? ((j = W.formatMessage({
              id: "composer.footer.branchSwitch.createDialog.ariaLabel",
              defaultMessage: "Branch name",
            })),
            (T[23] = W),
            (T[24] = j))
          : (j = T[24]),
        T[25] !== Y || T[26] !== b || T[27] !== j
          ? ((C = (0, a.jsx)(x.pd, { autoFocus: !0, value: Y, onChange: w, placeholder: b, "aria-label": j })),
            (T[25] = Y),
            (T[26] = b),
            (T[27] = j),
            (T[28] = C))
          : (C = T[28]),
        T[29] !== el || T[30] !== l || T[31] !== q
          ? ((S = l
              ? (0, a.jsx)("p", {
                  className: "text-xs text-danger",
                  children: (0, a.jsx)(u.A, {
                    id: "composer.footer.branchSwitch.createDialog.trailingSlashError",
                    defaultMessage: "Branch name cannot end with \u201C/\u201D.",
                  }),
                })
              : el && !q
                ? (0, a.jsx)("p", {
                    className: "text-xs text-danger",
                    children: (0, a.jsx)(u.A, {
                      id: "composer.footer.branchSwitch.createDialog.branchExistsError",
                      defaultMessage: "Branch already exists.",
                    }),
                  })
                : null),
            (T[29] = el),
            (T[30] = l),
            (T[31] = q),
            (T[32] = S))
          : (S = T[32]),
        T[33] !== C || T[34] !== S
          ? ((M = (0, a.jsxs)(g.OO, { className: "flex flex-col gap-2", children: [y, C, S] })),
            (T[33] = C),
            (T[34] = S),
            (T[35] = M))
          : (M = T[35]),
        T[36] !== P
          ? ((A = () => {
              P(!1)
            }),
            (T[36] = P),
            (T[37] = A))
          : (A = T[37]),
        T[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, a.jsx)(u.A, { id: "composer.footer.branchSwitch.createDialog.close", defaultMessage: "Close" })),
            (T[38] = I))
          : (I = T[38]),
        T[39] !== A
          ? ((R = (0, a.jsx)(m.$, { color: "secondary", type: "button", onClick: A, children: I })),
            (T[39] = A),
            (T[40] = R))
          : (R = T[40]))
      let ec = !eo
      return (
        T[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((D = (0, a.jsx)(u.A, {
              id: "composer.footer.branchSwitch.createDialog.createAndCheckout",
              defaultMessage: "Create and checkout",
            })),
            (T[41] = D))
          : (D = T[41]),
        T[42] !== q || T[43] !== ec
          ? ((L = (0, a.jsx)(m.$, { color: "primary", disabled: ec, loading: q, type: "submit", children: D })),
            (T[42] = q),
            (T[43] = ec),
            (T[44] = L))
          : (L = T[44]),
        T[45] !== R || T[46] !== L
          ? ((U = (0, a.jsx)(g.OO, { children: (0, a.jsxs)(g.Es, { children: [R, L] }) })),
            (T[45] = R),
            (T[46] = L),
            (T[47] = U))
          : (U = T[47]),
        T[48] !== M || T[49] !== U || T[50] !== h
          ? ((N = (0, a.jsxs)(g.R4, {
              as: "form",
              "data-codex-branch-create-dialog": "",
              onSubmit: h,
              children: [v, M, U],
            })),
            (T[48] = M),
            (T[49] = U),
            (T[50] = h),
            (T[51] = N))
          : (N = T[51]),
        T[52] !== P || T[53] !== E || T[54] !== N
          ? ((_ = (0, a.jsx)(p.lG, { size: "feature", open: E, onOpenChange: P, children: N })),
            (T[52] = P),
            (T[53] = E),
            (T[54] = N),
            (T[55] = _))
          : (_ = T[55]),
        _
      )
    }
    function et(e) {
      let t,
        n,
        r,
        l,
        s,
        o,
        c,
        d,
        f,
        h,
        v,
        x,
        y,
        j,
        C,
        S,
        k,
        M,
        I,
        R,
        D,
        L,
        U,
        N = (0, i.c)(57),
        { open: _, onOpenChange: T, conflictFiles: E, cwd: P, hostConfig: O, targetBranch: F, onContinue: G } = e,
        { data: z } = (0, A.C)(P, O, H)
      ;(N[0] !== P
        ? ((t = { cwd: P, includeUntrackedFiles: !1, operationSource: H, source: "staged" }), (N[0] = P), (N[1] = t))
        : (t = N[1]),
        N[2] !== _ ? ((n = { enabled: _, liveQuery: ea, staleTime: 1 / 0 }), (N[2] = _), (N[3] = n)) : (n = N[3]))
      let { data: B } = (0, b.wd)(P, O, "review-summary", t, H, n)
      ;(N[4] !== P ? ((r = { cwd: P, operationSource: H, source: "unstaged" }), (N[4] = P), (N[5] = r)) : (r = N[5]),
        N[6] !== _ ? ((l = { enabled: _, liveQuery: en, staleTime: 1 / 0 }), (N[6] = _), (N[7] = l)) : (l = N[7]))
      let { data: q } = (0, b.wd)(P, O, "review-summary", r, H, l)
      if (
        N[8] !== E ||
        N[9] !== G ||
        N[10] !== T ||
        N[11] !== _ ||
        N[12] !== B ||
        N[13] !== z ||
        N[14] !== F ||
        N[15] !== q
      ) {
        let e,
          t = [B, q],
          n = (0, K.l)(t),
          i = n?.totalAdditions ?? 0,
          r = n?.totalDeletions ?? 0,
          l = i + r > 0,
          m = E.length > 0
        N[27] !== z ? ((e = (0, Q.x)(z)), (N[27] = z), (N[28] = e)) : (e = N[28])
        let b = e
        ;((c = p.lG),
          (d = "feature"),
          (f = _),
          (h = T),
          (o = g.R4),
          (y = "form"),
          N[29] !== G
            ? ((j = (e) => {
                ;(e.preventDefault(), G())
              }),
              (N[29] = G),
              (N[30] = j))
            : (j = N[30]),
          N[31] === Symbol.for("react.memo_cache_sentinel")
            ? ((C = (0, a.jsx)(g.OO, {
                children: (0, a.jsx)(g.c7, {
                  title: (0, a.jsx)(p.L3, {
                    children: (0, a.jsx)(u.A, {
                      id: "composer.footer.branchSwitch.uncommittedDialog.title",
                      defaultMessage: "Commit changes to switch branch",
                    }),
                  }),
                }),
              })),
              (N[31] = C))
            : (C = N[31]),
          (s = g.OO),
          (v = "text-codex-description"),
          (x = m
            ? (0, a.jsxs)("div", {
                className: "flex flex-col gap-2 text-sm",
                children: [
                  (0, a.jsx)(u.A, {
                    id: "composer.footer.branchSwitch.uncommittedDialog.conflict.bodyPrefix",
                    defaultMessage: "Your changes to the following files would be overwritten by checkout:",
                  }),
                  (0, a.jsx)("div", {
                    className: "flex max-h-[40vh] flex-col gap-1 overflow-y-auto",
                    children: E.map((e, n) => {
                      let i = (0, K.N)(e, t)
                      return (0, a.jsxs)(
                        "div",
                        {
                          className: "inline-flex items-center gap-1 text-default",
                          children: [
                            (0, a.jsx)("span", { children: e }),
                            null != i
                              ? (0, a.jsx)(w.S, {
                                  className: "inline-flex align-middle",
                                  linesAdded: i.linesAdded,
                                  linesRemoved: i.linesRemoved,
                                })
                              : null,
                          ],
                        },
                        `${e}:${n}`,
                      )
                    }),
                  }),
                  (0, a.jsx)(u.A, {
                    id: "composer.footer.branchSwitch.uncommittedDialog.conflict.bodySuffix",
                    defaultMessage: "Please commit your changes to continue",
                  }),
                ],
              })
            : l
              ? (0, a.jsx)("span", {
                  className: "inline-flex items-center gap-1 whitespace-nowrap",
                  children:
                    null == F
                      ? (0, a.jsx)(u.A, {
                          id: "composer.footer.branchSwitch.uncommittedDialog.body.withDiff.unknownBranch",
                          defaultMessage:
                            "Commit <diffStats></diffStats> changes in {fileCount, plural, one {# file} other {# files}} to check out the selected branch.",
                          values: {
                            fileCount: b,
                            diffStats: () =>
                              (0, a.jsx)(w.S, {
                                className: "inline-flex align-middle",
                                linesAdded: i,
                                linesRemoved: r,
                              }),
                          },
                        })
                      : (0, a.jsx)(u.A, {
                          id: "composer.footer.branchSwitch.uncommittedDialog.body.withDiff.namedBranch",
                          defaultMessage:
                            "Commit <diffStats></diffStats> changes in {fileCount, plural, one {# file} other {# files}} to check out {branchName}.",
                          values: {
                            fileCount: b,
                            branchName: F,
                            diffStats: () =>
                              (0, a.jsx)(w.S, {
                                className: "inline-flex align-middle",
                                linesAdded: i,
                                linesRemoved: r,
                              }),
                          },
                        }),
                })
              : null == F
                ? (0, a.jsx)(u.A, {
                    id: "composer.footer.branchSwitch.uncommittedDialog.body.noDiff.unknownBranch",
                    defaultMessage:
                      "Commit changes in {fileCount, plural, one {# file} other {# files}} to check out the selected branch.",
                    values: { fileCount: b },
                  })
                : (0, a.jsx)(u.A, {
                    id: "composer.footer.branchSwitch.uncommittedDialog.body.noDiff.namedBranch",
                    defaultMessage:
                      "Commit changes in {fileCount, plural, one {# file} other {# files}} to check out {branchName}.",
                    values: { fileCount: b, branchName: F },
                  })),
          (N[8] = E),
          (N[9] = G),
          (N[10] = T),
          (N[11] = _),
          (N[12] = B),
          (N[13] = z),
          (N[14] = F),
          (N[15] = q),
          (N[16] = s),
          (N[17] = o),
          (N[18] = c),
          (N[19] = d),
          (N[20] = f),
          (N[21] = h),
          (N[22] = v),
          (N[23] = x),
          (N[24] = y),
          (N[25] = j),
          (N[26] = C))
      } else
        ((s = N[16]),
          (o = N[17]),
          (c = N[18]),
          (d = N[19]),
          (f = N[20]),
          (h = N[21]),
          (v = N[22]),
          (x = N[23]),
          (y = N[24]),
          (j = N[25]),
          (C = N[26]))
      return (
        N[32] !== s || N[33] !== v || N[34] !== x
          ? ((S = (0, a.jsx)(s, { className: v, children: x })), (N[32] = s), (N[33] = v), (N[34] = x), (N[35] = S))
          : (S = N[35]),
        N[36] !== T
          ? ((k = () => {
              T(!1)
            }),
            (N[36] = T),
            (N[37] = k))
          : (k = N[37]),
        N[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, a.jsx)(u.A, {
              id: "composer.footer.branchSwitch.uncommittedDialog.cancel",
              defaultMessage: "Cancel",
            })),
            (N[38] = M))
          : (M = N[38]),
        N[39] !== k
          ? ((I = (0, a.jsx)(m.$, { color: "secondary", type: "button", onClick: k, children: M })),
            (N[39] = k),
            (N[40] = I))
          : (I = N[40]),
        N[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((R = (0, a.jsx)(m.$, {
              autoFocus: !0,
              color: "primary",
              type: "submit",
              children: (0, a.jsx)(u.A, {
                id: "composer.footer.branchSwitch.uncommittedDialog.commit",
                defaultMessage: "Commit and switch branch\u2026",
              }),
            })),
            (N[41] = R))
          : (R = N[41]),
        N[42] !== I
          ? ((D = (0, a.jsx)(g.OO, { children: (0, a.jsxs)(g.Es, { children: [I, R] }) })), (N[42] = I), (N[43] = D))
          : (D = N[43]),
        N[44] !== o || N[45] !== S || N[46] !== D || N[47] !== y || N[48] !== j || N[49] !== C
          ? ((L = (0, a.jsxs)(o, { as: y, onSubmit: j, children: [C, S, D] })),
            (N[44] = o),
            (N[45] = S),
            (N[46] = D),
            (N[47] = y),
            (N[48] = j),
            (N[49] = C),
            (N[50] = L))
          : (L = N[50]),
        N[51] !== c || N[52] !== d || N[53] !== f || N[54] !== h || N[55] !== L
          ? ((U = (0, a.jsx)(c, { size: d, open: f, onOpenChange: h, children: L })),
            (N[51] = c),
            (N[52] = d),
            (N[53] = f),
            (N[54] = h),
            (N[55] = L),
            (N[56] = U))
          : (U = N[56]),
        U
      )
    }
    function en(e) {
      return { method: "review-summary", params: e }
    }
    function ea(e) {
      return { method: "review-summary", params: e }
    }
    function ei({ branches: e, currentBranch: t, defaultBranch: n }) {
      let a = new Set(),
        i = []
      return (
        er(n, i, a),
        er(t, i, a),
        e.forEach((e) => {
          er(e, i, a)
        }),
        i
      )
    }
    function er(e, t, n) {
      !e || n.has(e) || (n.add(e), t.push(e))
    }
  },
  nzyS(e, t, n) {
    n.d(
      t,
      {},
      {
        V: function (e) {
          return e.replace(/[\s~^:?*[\]\\]/gu, "")
        },
      },
    )
  },
  aTgD(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("Uokk"),
      l = n("af2k")
    n.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            n,
            s = (0, i.c)(4),
            { phase: o } = e
          return (
            s[0] !== o ? ((t = (0, l.gC)(o)), (s[0] = o), (s[1] = t)) : (t = s[1]),
            s[2] !== t ? ((n = (0, a.jsx)(r.A, { ...t })), (s[2] = t), (s[3] = n)) : (n = s[3]),
            n
          )
        },
      },
    )
  },
  g7vY(e, t, n) {
    n.d(t, { u: () => D })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("RqCy"),
      l = n("PGrW"),
      s = n("ZU27"),
      o = n("gbrq"),
      c = n("nPCK"),
      d = n("kfGJ"),
      u = n("Yc0o"),
      f = n("EFj1"),
      h = n("wgve"),
      m = n("RxfH")
    function p(e) {
      let t,
        n = (0, i.c)(2),
        { deferQueries: r } = e,
        l = void 0 !== r && r
      return (n[0] !== l ? ((t = l ? (0, a.jsx)(v, {}) : (0, a.jsx)(g, {})), (n[0] = l), (n[1] = t)) : (t = n[1]), t)
    }
    function g() {
      let e,
        t,
        n,
        a,
        s,
        o,
        c,
        d,
        u = (0, i.c)(17),
        p = (0, r.gh)(h.N),
        g = (0, l.L7)((0, r.yv)(m.wQ)),
        v = (0, l.L7)((0, r.yv)(m.nT)),
        x = (0, l.L7)((0, r.yv)(m.wn)),
        y = (0, l.L7)((0, r.yv)(m.rb)),
        w = null == g
      u[0] !== v || u[1] !== p
        ? ((e = () => {
            null == v ? (0, m.BO)(p) : (0, m.Wv)(p)
          }),
          (u[0] = v),
          (u[1] = p),
          (u[2] = e))
        : (e = u[2])
      let b = w && (null == v || null == x)
      ;(u[3] !== b ? ((t = { enabled: b }), (u[3] = b), (u[4] = t)) : (t = u[4]),
        (0, f.K)("git.commit", e, t),
        u[5] !== p ? ((n = () => (0, m.u6)(p)), (u[5] = p), (u[6] = n)) : (n = u[6]))
      let j = w && "enabled" === y
      ;(u[7] !== j ? ((a = { enabled: j }), (u[7] = j), (u[8] = a)) : (a = u[8]),
        (0, f.K)("git.createPullRequest", n, a),
        u[9] !== p ? ((s = () => (0, m.u6)(p, { defaultToDraft: !0 })), (u[9] = p), (u[10] = s)) : (s = u[10]))
      let C = w && "enabled" === y
      ;(u[11] !== C ? ((o = { enabled: C }), (u[11] = C), (u[12] = o)) : (o = u[12]),
        (0, f.K)("git.createDraftPullRequest", s, o),
        u[13] !== p ? ((c = () => (0, m.Ue)(p)), (u[13] = p), (u[14] = c)) : (c = u[14]))
      let S = w && p.value.codexWorktree
      return (
        u[15] !== S ? ((d = { enabled: S }), (u[15] = S), (u[16] = d)) : (d = u[16]),
        (0, f.K)("git.createBranch", c, d),
        null
      )
    }
    function v() {
      let e,
        t,
        n,
        a,
        s,
        o,
        c,
        d,
        u = (0, i.c)(16),
        p = (0, r.gh)(h.N),
        g = null == (0, l.L7)((0, r.yv)(m.wQ))
      ;(u[0] !== p
        ? ((e = () => {
            ;(0, m.BO)(p)
          }),
          (u[0] = p),
          (u[1] = e))
        : (e = u[1]),
        u[2] !== g ? ((t = { enabled: g }), (u[2] = g), (u[3] = t)) : (t = u[3]),
        (0, f.K)("git.commit", e, t),
        u[4] !== p ? ((n = () => (0, m.u6)(p)), (u[4] = p), (u[5] = n)) : (n = u[5]),
        u[6] !== g ? ((a = { enabled: g }), (u[6] = g), (u[7] = a)) : (a = u[7]),
        (0, f.K)("git.createPullRequest", n, a),
        u[8] !== p ? ((s = () => (0, m.u6)(p, { defaultToDraft: !0 })), (u[8] = p), (u[9] = s)) : (s = u[9]),
        u[10] !== g ? ((o = { enabled: g }), (u[10] = g), (u[11] = o)) : (o = u[11]),
        (0, f.K)("git.createDraftPullRequest", s, o),
        u[12] !== p ? ((c = () => (0, m.Ue)(p)), (u[12] = p), (u[13] = c)) : (c = u[13]))
      let v = g && p.value.codexWorktree
      return (
        u[14] !== v ? ((d = { enabled: v }), (u[14] = v), (u[15] = d)) : (d = u[15]),
        (0, f.K)("git.createBranch", c, d),
        null
      )
    }
    var x = n("AApV"),
      y = n("VsZQ"),
      w = n("Uokk"),
      b = n("MrQ5"),
      j = n("bVeK"),
      C = n("RNul"),
      S = n("a8tI"),
      k = n("gAOF"),
      M = n("kIfn"),
      A = n("DV3c"),
      I = n("SJAD")
    function R(e) {
      let t,
        n,
        s,
        o,
        c = (0, i.c)(16),
        { children: d, onOpenChange: u, row: f } = e,
        p = (0, r.gh)(h.N),
        g = (0, y.A)(),
        v = (0, x.useId)(),
        R = (0, l.L7)((0, r.WT)(k.o, v)),
        D = (0, l.No)((0, r.yv)(R ? m.rb : null))
      c[0] !== d || c[1] !== g
        ? ((t =
            null == d
              ? g.formatMessage({ id: "localConversation.gitActions.menu", defaultMessage: "Git actions" })
              : g.formatMessage({ id: "taskAttachment.worktreeActions", defaultMessage: "Worktree actions" })),
          (c[0] = d),
          (c[1] = g),
          (c[2] = t))
        : (t = c[2])
      let L = t,
        U = null != f
      return (
        c[3] !== L || c[4] !== f
          ? ((n = (e, t) =>
              null == f
                ? (0, a.jsx)(A.x.IconButton, {
                    ref: e,
                    color: "ghostTertiary",
                    label: L,
                    disableTooltip: !0,
                    children: t ? (0, a.jsx)(C.y, {}) : (0, a.jsx)(j.l0Y, {}),
                  })
                : (0, a.jsx)(M.U, { ref: e, children: f })),
            (c[3] = L),
            (c[4] = f),
            (c[5] = n))
          : (n = c[5]),
        c[6] !== D || c[7] !== p
          ? ((s =
              "enabled" === D
                ? (0, a.jsx)(b.ms.Item, {
                    LeftIcon: j.ono,
                    onSelect: () => (0, m.u6)(p),
                    children: (0, a.jsx)(w.A, {
                      id: "codex.localConversation.gitSummary.createPullRequest",
                      defaultMessage: "Create pull request",
                    }),
                  })
                : null),
            (c[6] = D),
            (c[7] = p),
            (c[8] = s))
          : (s = c[8]),
        c[9] !== d || c[10] !== v || c[11] !== u || c[12] !== U || c[13] !== n || c[14] !== s
          ? ((o = (0, a.jsx)(I.h, {
              menuId: v,
              getPlacement: S.J,
              openOnHover: U,
              onOpenChange: u,
              renderTrigger: n,
              readyItems: s,
              children: d,
            })),
            (c[9] = d),
            (c[10] = v),
            (c[11] = u),
            (c[12] = U),
            (c[13] = n),
            (c[14] = s),
            (c[15] = o))
          : (o = c[15]),
        o
      )
    }
    function D(e) {
      let t,
        n,
        l,
        s,
        o,
        u = (0, i.c)(21),
        {
          conversationId: f,
          target: m,
          codexWorktree: p,
          surface: g,
          onCreatePullRequestActionReady: v,
          deferQueries: x,
          registerCommands: y,
          onMenuOpenChange: w,
          renderActions: b,
          menuItems: j,
          menuRow: C,
          reviewMenu: S,
        } = e,
        k = void 0 === f ? null : f,
        M = void 0 !== x && x,
        A = void 0 === y || y,
        I = (0, d.Qz)(m.hostId)
      u[0] !== I
        ? ((t = { hostConfig: I, operationSource: "local_conversation_git_actions" }), (u[0] = I), (u[1] = t))
        : (t = u[1])
      let R = !M
      u[2] !== R ? ((n = { enabled: R }), (u[2] = R), (u[3] = n)) : (n = u[3])
      let { data: D } = (0, r.S2)(c.jH, t, n),
        U = M || D?.available !== !0
      return (
        u[4] !== p || u[5] !== k || u[6] !== m
          ? ((l = { codexWorktree: p, conversationId: k, target: m }), (u[4] = p), (u[5] = k), (u[6] = m), (u[7] = l))
          : (l = u[7]),
        u[8] !== U ||
        u[9] !== j ||
        u[10] !== C ||
        u[11] !== v ||
        u[12] !== w ||
        u[13] !== A ||
        u[14] !== b ||
        u[15] !== S ||
        u[16] !== g
          ? ((s = (0, a.jsx)(L, {
              deferGitQueries: U,
              surface: g,
              onCreatePullRequestActionReady: v,
              registerCommands: A,
              onMenuOpenChange: w,
              renderActions: b,
              menuItems: j,
              menuRow: C,
              reviewMenu: S,
            })),
            (u[8] = U),
            (u[9] = j),
            (u[10] = C),
            (u[11] = v),
            (u[12] = w),
            (u[13] = A),
            (u[14] = b),
            (u[15] = S),
            (u[16] = g),
            (u[17] = s))
          : (s = u[17]),
        u[18] !== l || u[19] !== s
          ? ((o = (0, a.jsx)(r.Ui, { scope: h.N, value: l, children: s })), (u[18] = l), (u[19] = s), (u[20] = o))
          : (o = u[20]),
        o
      )
    }
    function L(e) {
      let t,
        n,
        c,
        d = (0, i.c)(18),
        {
          deferGitQueries: f,
          surface: g,
          onCreatePullRequestActionReady: v,
          registerCommands: x,
          onMenuOpenChange: y,
          renderActions: w,
          menuItems: b,
          menuRow: j,
          reviewMenu: C,
        } = e,
        S = (0, r.gh)(h.N),
        k = (0, l.L7)((0, r.yv)(s.It.activeTab$)),
        M = (0, l.L7)((0, r.yv)(o.SZ))
      d[0] !== k || d[1] !== M || d[2] !== g
        ? ((t = "summary-panel" !== g || !(M && (0, u.zd)(k))), (d[0] = k), (d[1] = M), (d[2] = g), (d[3] = t))
        : (t = d[3])
      let A = t,
        I = C
      if ("summary-panel" === g) {
        let e, t
        d[4] !== b || d[5] !== j || d[6] !== y
          ? ((e = (0, a.jsx)(R, { onOpenChange: y, row: j, children: b })),
            (d[4] = b),
            (d[5] = j),
            (d[6] = y),
            (d[7] = e))
          : (e = d[7])
        let n = e
        ;(d[8] !== n || d[9] !== w ? ((t = null == w ? n : w(n)), (d[8] = n), (d[9] = w), (d[10] = t)) : (t = d[10]),
          (I = t))
      }
      return (
        v?.(() => {
          ;(0, m.u6)(S)
        }),
        d[11] !== f || d[12] !== x || d[13] !== A
          ? ((n = x && A ? (0, a.jsx)(p, { deferQueries: f }) : null),
            (d[11] = f),
            (d[12] = x),
            (d[13] = A),
            (d[14] = n))
          : (n = d[14]),
        d[15] !== I || d[16] !== n
          ? ((c = (0, a.jsxs)(a.Fragment, { children: [n, I] })), (d[15] = I), (d[16] = n), (d[17] = c))
          : (c = d[17]),
        c
      )
    }
  },
  yMGK(e, t, n) {
    var a = n("bodQ"),
      i = n("xEzD"),
      r = n("SxRN")
    function l(e, t, n) {
      if ("string" != typeof t)
        return null != t.nativeRemoveTarget || t.importedPending
          ? "waiting"
          : null != t.decision
            ? t.decision
            : t.approvedOnPreviousRevision
              ? "approved_previous_revision"
              : t.commented
                ? "commented"
                : "waiting"
      let a = (0, i.d)(n)
      return !a && e.requested.includes(t)
        ? "waiting"
        : e.changesRequested.includes(t)
          ? "changes_requested"
          : e.approved.includes(t)
            ? "approved"
            : !a && e.commented.includes(t)
              ? "commented"
              : "waiting"
    }
    n.d(
      t,
      {},
      {
        D: function (e, t) {
          let n = e?.data
          if ((0, a.cu)(e?.error) || !(0, r.Q)(n)) return null == n && e?.error == null ? "loading" : "unavailable"
          let { reviewStatus: i } = n,
            s = n.reviewers
          if (
            "changes_requested" === i ||
            s.changesRequested.length > 0 ||
            s.entries?.some((e) => "changes_requested" === e.decision)
          )
            return "changes_requested"
          if (n.isPartial) return "partial"
          if ("approved" === i) return "approved"
          if ("review_required" === i && null != s.requirementsHeadRevision) return "waiting"
          let o = (s.entries ?? [...s.requested, ...s.approved, ...s.commented, ...(s.localEntries ?? [])]).map((e) =>
            l(s, e, t),
          )
          return null == s.entries && s.requestedTeams.length > 0
            ? "waiting"
            : 0 === o.length
              ? "empty"
              : "review_required" === i || o.includes("waiting")
                ? "waiting"
                : o.includes("approved")
                  ? "approved"
                  : "commented"
        },
        e: l,
      },
    )
  },
  X4g2(e, t, n) {
    var a = n("fo2r"),
      i = n("wi4b"),
      r = n("muH6"),
      l = n("OWtl")
    n("G5p6")
    var s = n("v2mk"),
      o = n("yMGK"),
      c = n("x0Jl")
    function d({ hostId: e = "local", url: t }) {
      return JSON.stringify([e, t])
    }
    let u = (0, a.i1)(
        l.u,
        (e, { get: t }) => {
          let n = t(c.i, e)
          switch (n.status) {
            case "unsupported":
              return null
            case "loading":
              return { state: "loading", fallback: "discovery" }
            case "unavailable":
              return { state: "unavailable", fallback: "discovery" }
            case "lookup-error":
              return { state: "unavailable", fallback: "reference" }
            case "ready":
              return (function (e) {
                let t = e.data
                if (null == t)
                  return e.isPending
                    ? { state: "loading", fallback: "discovery" }
                    : { state: "unavailable", fallback: "reference" }
                let { state: n, title: a } = t
                return "open" !== n
                  ? { state: n, title: a }
                  : t.isDraft
                    ? { state: "draft", title: a }
                    : t.summary?.isInMergeQueue
                      ? { state: "queued", title: a }
                      : { state: n, title: a }
              })(t(r.V, n.request))
          }
        },
        { key: d },
      ),
      f = (0, a.i1)(
        l.u,
        (e, { get: t }) => {
          let n = t(u, e)
          if (n?.state !== "open") return n
          let { title: a } = n,
            l = t(c.u, e)
          if (null == l) return { state: void 0 === l ? "loading" : "open", title: a }
          let d = (0, o.D)(t(r.e, (0, i.O)(l)), l.account)
          return (0, s.E)(d, "waiting", "commented", "empty")
            ? n
            : { state: "partial" === d ? "unavailable" : d, title: a }
        },
        { key: d },
      ),
      h = (0, a.i1)(l.u, (e, { get: t }) => t(f, e)?.state ?? null)
    n.d(t, {}, { VV: h, iQ: f, lP: u })
  },
  kW2F(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("fo2r"),
      l = n("lm8x"),
      s = n("lvap")
    n.d(
      t,
      {},
      {
        x: function (e) {
          let t,
            n,
            o = (0, i.c)(7),
            { list: c, children: d } = e,
            u = (0, r.Ul)(l.hv)
          if (0 === c.entries.length && c.filterGenerated) {
            let e
            return (
              o[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(s.Vb, {})), (o[0] = e)) : (e = o[0]),
              e
            )
          }
          return (
            o[1] !== d || o[2] !== u || o[3] !== c
              ? ((t = c.entries.map((e) => d(e, u && !c.isGenerated(e)))),
                (o[1] = d),
                (o[2] = u),
                (o[3] = c),
                (o[4] = t))
              : (t = o[4]),
            o[5] !== t ? ((n = (0, a.jsx)(a.Fragment, { children: t })), (o[5] = t), (o[6] = n)) : (n = o[6]),
            n
          )
        },
      },
    )
  },
  aoPE(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("fo2r"),
      l = n("meUz"),
      s = n("AApV"),
      o = n("Dgwo"),
      c = n("Biv6"),
      d = n("gbrq"),
      u = n("mbLy"),
      f = n("J43j"),
      h = n("tSEg"),
      m = n("nf3G"),
      p = n("DJRx"),
      g = n("KRYX"),
      v = n("bemt"),
      x = n("LwKg")
    let y = (0, r.vP)(h.GD, !1)
    function w() {
      let e,
        t,
        n,
        a,
        l,
        u,
        f = (0, i.c)(17),
        p = (0, r.gh)(h.GD),
        x = (0, r.Ul)(m.threadHostId$),
        w = (0, r.Ul)(g.y9)
      return (
        f[0] !== x || f[1] !== p || f[2] !== w?.bytesEstimate || f[3] !== w?.fileCount || f[4] !== w?.lineCount
          ? ((e = () => {
              if (!p.get(c.Dj).includes(x)) return
              let e = p.get(o.p)?.getReviewPaneSnapshotMetrics(x)
              null != e &&
                Object.assign(e, {
                  reviewDiffFilesTotal: w?.fileCount ?? 0,
                  reviewDiffLinesTotal: w?.lineCount ?? 0,
                  reviewDiffBytesEstimate: w?.bytesEstimate ?? 0,
                })
            }),
            (f[0] = x),
            (f[1] = p),
            (f[2] = w?.bytesEstimate),
            (f[3] = w?.fileCount),
            (f[4] = w?.lineCount),
            (f[5] = e))
          : (e = f[5]),
        f[6] !== x || f[7] !== p || f[8] !== w
          ? ((t = [x, p, w]), (f[6] = x), (f[7] = p), (f[8] = w), (f[9] = t))
          : (t = f[9]),
        (0, s.useEffect)(e, t),
        f[10] !== x || f[11] !== p
          ? ((n = () => () => {
              if (!p.get(c.Dj).includes(x)) return
              let e = p.get(o.p)?.getReviewPaneSnapshotMetrics(x)
              null != e &&
                Object.assign(e, { reviewDiffFilesTotal: 0, reviewDiffLinesTotal: 0, reviewDiffBytesEstimate: 0 })
            }),
            (a = [x, p]),
            (f[10] = x),
            (f[11] = p),
            (f[12] = n),
            (f[13] = a))
          : ((n = f[12]), (a = f[13])),
        (0, s.useEffect)(n, a),
        f[14] !== p
          ? ((l = () =>
              p.watch((e) => {
                let { get: t } = e
                t(v.rN)
                  ? !t(y) && (p.set(y, !0), (0, d.BD)() || (0, d.Kt)(p, !0, { animate: !1, persist: !1 }))
                  : p.set(y, !1)
              })),
            (u = [p]),
            (f[14] = p),
            (f[15] = l),
            (f[16] = u))
          : ((l = f[15]), (u = f[16])),
        (0, s.useEffect)(l, u),
        null
      )
    }
    n.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            n,
            o,
            d,
            v,
            y,
            b,
            j,
            C,
            S,
            k,
            M = (0, i.c)(24),
            { lastTurnCwd: A, lastTurnDiff: I } = e,
            R = (0, r.gh)(h.GD),
            D = (0, r.Ul)(m.threadHostId$),
            L = (0, r.Ul)(m.c7)
          M[0] !== L ? ((t = (0, f.yL)(L)), (M[0] = L), (M[1] = t)) : (t = M[1])
          let U = t,
            N = (0, r.Ul)(g.sN)
          ;(M[2] !== R
            ? ((n = () => (0, x.X7)(R)), (o = [R]), (M[2] = R), (M[3] = n), (M[4] = o))
            : ((n = M[3]), (o = M[4])),
            (0, s.useEffect)(n, o),
            M[5] !== A || M[6] !== I || M[7] !== R
              ? ((d = () => {
                  ;(0, x.td)(R, I, A)
                }),
                (v = [A, I, R]),
                (M[5] = A),
                (M[6] = I),
                (M[7] = R),
                (M[8] = d),
                (M[9] = v))
              : ((d = M[8]), (v = M[9])),
            (0, s.useEffect)(d, v),
            M[10] !== R || M[11] !== N
              ? ((y = () => {
                  N && (0, g.XM)(R)
                }),
                (b = [R, N]),
                (M[10] = R),
                (M[11] = N),
                (M[12] = y),
                (M[13] = b))
              : ((y = M[12]), (b = M[13])),
            (0, s.useEffect)(y, b),
            M[14] !== D || M[15] !== R
              ? ((j = (e) => {
                  if (
                    "last-turn-only" === R.get(p.m6) ||
                    e.hostId !== D ||
                    "local-thread" !== R.value.routeKind ||
                    e.conversationId !== R.value.conversationId
                  )
                    return
                  let t = R.get(m.lA).id
                  ;(0, u.bv)(R.queryClient, { hostId: null != (0, l.SSJ)(t) ? t : e.hostId })
                }),
                (M[14] = D),
                (M[15] = R),
                (M[16] = j))
              : (j = M[16]))
          let _ = (0, s.useEffectEvent)(j)
          return (
            M[17] !== _ || M[18] !== R
              ? ((C = () => {
                  let e = R.get(c.qe)?.eventId
                  return R.watch((t) => {
                    let { get: n } = t,
                      a = n(c.qe)
                    null != a && a.eventId !== e && _(a)
                  })
                }),
                (M[17] = _),
                (M[18] = R),
                (M[19] = C))
              : (C = M[19]),
            M[20] !== R ? ((S = [R]), (M[20] = R), (M[21] = S)) : (S = M[21]),
            (0, s.useEffect)(C, S),
            M[22] !== U ? ((k = U ? null : (0, a.jsx)(w, {})), (M[22] = U), (M[23] = k)) : (k = M[23]),
            k
          )
        },
        t: w,
      },
    )
  },
  uHE8(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("fo2r"),
      l = n("To5n"),
      s = n("Ve8c"),
      o = n("gyrn"),
      c = n("WLgA"),
      d = n("jAnS"),
      u = n("Sd8U"),
      f = n("Dh1c"),
      h = n("tSEg")
    n.d(
      t,
      {},
      {
        A: function (e) {
          let t,
            n,
            m,
            p,
            g,
            v,
            x,
            y,
            w = (0, i.c)(27),
            { children: b, pendingRetainedScopes: j } = e,
            C = (0, r.gh)(h.GD),
            S = (0, r.Ul)(f.z),
            k = (0, r.Ul)(o.cz)
          w[0] !== k || w[1] !== C.value.pathname
            ? ((t = null != k && (0, c.vl)(C.value.pathname) === k.projectId),
              (w[0] = k),
              (w[1] = C.value.pathname),
              (w[2] = t))
            : (t = w[2])
          let M = t,
            A = (0, l.zy)()
          w[3] !== A.state || w[4] !== C.value.pathname || w[5] !== C.value.search
            ? ((n = (0, d.hm)(C.value.pathname, C.value.search ?? "") ? void 0 : A.state),
              (w[3] = A.state),
              (w[4] = C.value.pathname),
              (w[5] = C.value.search),
              (w[6] = n))
            : (n = w[6])
          let I = n,
            R
          w[7] !== A.state ? ((m = A.state ?? {}), (w[7] = A.state), (w[8] = m)) : (m = w[8])
          let D = m
          if (
            w[9] !== I ||
            w[10] !== M ||
            w[11] !== k ||
            w[12] !== j ||
            w[13] !== D ||
            w[14] !== S ||
            w[15] !== C.value ||
            w[16] !== R
          ) {
            let e =
              "home" === C.value.routeKind
                ? {
                    homeDraftKey: M ? `locked-project:${k.accountId}:${k.userId}:${k.projectId}` : R,
                    cloudThreadPrototype: D.prefillCloudThreadPrototype,
                    initialTeam: D.prefillTeam,
                    focusComposerNonce: D.focusComposerNonce,
                    gptId: I?.chatGptCustomGptHomepage === !0 ? (0, s.Hw)(I)?.id : void 0,
                    localExecution: D.prefillLocalExecution,
                    remoteExecutionHostId: D.prefillRemoteExecutionHostId,
                    executionRootPaths: D.prefillExecutionRootPaths,
                    initialChatGptConversationId:
                      null == D.initialChatGptBusinessAgentGizmoId
                        ? D.initialChatGptConversationId
                        : I?.initialChatGptConversationId,
                    initialChatGptBusinessAgentGizmoId: I?.initialChatGptBusinessAgentGizmoId,
                  }
                : void 0
            ;((p = r.Ui),
              (g = u.PR),
              (v = j),
              (x = S ?? (0, u.CN)(C.value, e, C.value.clientThreadId)),
              (w[9] = I),
              (w[10] = M),
              (w[11] = k),
              (w[12] = j),
              (w[13] = D),
              (w[14] = S),
              (w[15] = C.value),
              (w[16] = R),
              (w[17] = p),
              (w[18] = g),
              (w[19] = v),
              (w[20] = x))
          } else ((p = w[17]), (g = w[18]), (v = w[19]), (x = w[20]))
          return (
            w[21] !== p || w[22] !== b || w[23] !== g || w[24] !== v || w[25] !== x
              ? ((y = (0, a.jsx)(p, { scope: g, pendingRetainedScopes: v, value: x, children: b })),
                (w[21] = p),
                (w[22] = b),
                (w[23] = g),
                (w[24] = v),
                (w[25] = x),
                (w[26] = y))
              : (y = w[26]),
            y
          )
        },
      },
    )
  },
  Dh1c(e, t, n) {
    var a = n("fo2r"),
      i = n("meUz"),
      r = n("To5n"),
      l = n("Bl6U"),
      s = n("Iu8W"),
      o = n("hEJC"),
      c = n("Sd8U"),
      d = n("tSEg")
    let u = (0, a.un)(d.GD, ({ get: e, scope: t }) => {
      let { pathname: n, persistentWorkspace: a } = t.value
      if (null == a) return null
      let d = (0, o.EB)(n)
      if (!d && null == (0, r.B6)(i.RNG, n)) return null
      let { session: u } = a,
        f = e(s.eY, {
          clientThreadId: u.clientThreadId,
          conversationId: u.conversationId,
          hostId: d ? e(l.qX, u.conversationId) : u.hostId,
        })
      return (0, c.p)(null == f ? u.conversationId : null, "main", null, u.clientThreadId)
    })
    n.d(t, {}, { z: u })
  },
  GzOO(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("fkqc"),
      l = n("on57"),
      s = n("Uokk")
    n.d(
      t,
      {},
      {
        l: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c,
            d,
            u,
            f = (0, i.c)(14)
          f[0] !== e
            ? (({ children: t, className: n, alignment: s, variant: o, hasLoadingRows: c, ...r } = e),
              (f[0] = e),
              (f[1] = t),
              (f[2] = n),
              (f[3] = r),
              (f[4] = s),
              (f[5] = o),
              (f[6] = c))
            : ((t = f[1]), (n = f[2]), (r = f[3]), (s = f[4]), (o = f[5]), (c = f[6]))
          let h = void 0 === s ? "edge" : s,
            m = void 0 === o ? "default" : o,
            p =
              "parent-label" === h
                ? "ps-[var(--sidebar-row-label-inset)]"
                : "nested" === h && ("tableRow" === m ? "ps-[40px]" : "px-8")
          return (
            f[7] !== n || f[8] !== p
              ? ((d = (0, l.A)("flex gap-1 py-1", p, n)), (f[7] = n), (f[8] = p), (f[9] = d))
              : (d = f[9]),
            f[10] !== t || f[11] !== r || f[12] !== d
              ? ((u = (0, a.jsxs)(a.Fragment, {
                  children: [
                    null,
                    (0, a.jsx)(a.Fragment, { children: (0, a.jsx)("div", { ...r, className: d, children: t }) }),
                  ],
                })),
                (f[10] = t),
                (f[11] = r),
                (f[12] = d),
                (f[13] = u))
              : (u = f[13]),
            u
          )
        },
        z: function (e) {
          let t,
            n,
            o,
            c,
            d,
            u,
            f,
            h,
            m = (0, i.c)(17)
          m[0] !== e
            ? (({ alignment: o, children: t, variant: c, ...n } = e),
              (m[0] = e),
              (m[1] = t),
              (m[2] = n),
              (m[3] = o),
              (m[4] = c))
            : ((t = m[1]), (n = m[2]), (o = m[3]), (c = m[4]))
          let p = void 0 === o ? "edge" : o,
            g = void 0 === c ? "ghost" : c,
            v = "edge" === p && "px-[var(--padding-row-cell-x,var(--button-gutter))]"
          m[5] !== v
            ? ((d = (0, l.A)(
                "[--button-font-weight:var(--font-weight-normal)] [--color-text-secondary-ghost:var(--color-text-tertiary)]",
                v,
              )),
              (m[5] = v),
              (m[6] = d))
            : (d = m[6])
          let x = "edge" !== p ? "start" : void 0
          return (
            m[7] !== t
              ? ((u =
                  void 0 === t ? (0, a.jsx)(s.A, { id: "sidebarElectron.showMore", defaultMessage: "Show more" }) : t),
                (m[7] = t),
                (m[8] = u))
              : (u = m[8]),
            m[9] !== u
              ? ((f = (0, a.jsx)("span", { className: "text-base", children: u })), (m[9] = u), (m[10] = f))
              : (f = m[10]),
            m[11] !== n || m[12] !== d || m[13] !== x || m[14] !== f || m[15] !== g
              ? ((h = (0, a.jsx)(r.$, {
                  className: d,
                  color: "secondary",
                  variant: g,
                  pill: !1,
                  size: "xs",
                  opticallyAlign: x,
                  type: "button",
                  ...n,
                  children: f,
                })),
                (m[11] = n),
                (m[12] = d),
                (m[13] = x),
                (m[14] = f),
                (m[15] = g),
                (m[16] = h))
              : (h = m[16]),
            h
          )
        },
      },
    )
  },
  u2NR(e, t, n) {
    n.d(t, { ReviewThreadSidePanelTab: () => at })
    var a = n("alUj"),
      i = n("niyd"),
      r = n("fo2r"),
      l = n("AApV"),
      s = n("ZU27"),
      o = n("RqCy"),
      c = n("PGrW"),
      d = n("VsZQ"),
      u = n("IDNd"),
      f = n("SGsN"),
      h = n("NxNN"),
      m = n("OWtl"),
      p = n("mbLy")
    let g = (0, r.A4)(
      m.u,
      (e) => !1,
      ({ hostId: e, root: t }, { scope: n, set: a }) => {
        if (null != t) return (0, p.VD)(n.queryClient, { hostId: e, root: t, onChange: a })
      },
      { key: ({ hostId: e, root: t }) => JSON.stringify([e, t]) },
    )
    var v = n("J43j"),
      x = n("kjQz"),
      y = n("dJBt")
    function w(e) {
      let t,
        n,
        r,
        s,
        o,
        c,
        d = (0, i.c)(14),
        {
          diffTooLarge: u,
          gitUnavailable: f,
          hasPatch: h,
          isLoading: m,
          isPatchLoading: p,
          patchFailed: g,
          repositoryKind: v,
          source: w,
        } = e,
        j = (0, l.useRef)(!1),
        C = (0, l.useRef)(null)
      d[0] !== v || d[1] !== w
        ? ((t = () => ({
            attributes: { telemetryOwner: "desktop_client", definitionVersion: 1, repositoryKind: v, source: w },
            startedAtMs: performance.timeOrigin + performance.now(),
          })),
          (d[0] = v),
          (d[1] = w),
          (d[2] = t))
        : (t = d[2])
      let [S] = (0, l.useState)(t)
      return (d[3] !== S
        ? ((n = () => {
            j.current = !0
            let e =
              C.current ??
              x.y.start("review_open", S.attributes, {
                timeoutMs: 6e4,
                buildReport: b,
                key: `${S.attributes.repositoryKind}:${S.attributes.source}`,
                startedAtMs: S.startedAtMs,
                traceAttributes: {
                  "review.repository_kind": S.attributes.repositoryKind,
                  "review.source": S.attributes.source,
                },
              })
            return (
              (C.current = e),
              e.mark("review_committed"),
              () => {
                ;((j.current = !1),
                  queueMicrotask(() => {
                    !j.current && e.isRecording() && e.abort("navigation_away")
                  }))
              }
            )
          }),
          (r = [S]),
          (d[3] = S),
          (d[4] = n),
          (d[5] = r))
        : ((n = d[4]), (r = d[5])),
      (0, l.useEffect)(n, r),
      d[6] !== f || d[7] !== m
        ? ((s = () => {
            f ? C.current?.fail("git_unavailable") : m || C.current?.mark("summary_ready")
          }),
          (o = [f, m]),
          (d[6] = f),
          (d[7] = m),
          (d[8] = s),
          (d[9] = o))
        : ((s = d[8]), (o = d[9])),
      (0, l.useEffect)(s, o),
      f || m || p)
        ? null
        : (d[10] !== u || d[11] !== h || d[12] !== g
            ? ((c = (0, a.jsx)(y.X, {
                onPaint: () => {
                  let e = C.current
                  null != e &&
                    e.isRecording() &&
                    (h && e.mark("first_patch_visible"),
                    e.mark("content_visible"),
                    u ? e.fail("diff_too_large") : g ? e.fail("patch_failed") : e.end())
                },
              })),
              (d[10] = u),
              (d[11] = h),
              (d[12] = g),
              (d[13] = c))
            : (c = d[13]),
          c)
    }
    function b(e) {
      return { structured: { reviewRenderAttributes: e } }
    }
    var j = n("tSEg"),
      C = n("nf3G"),
      S = n("hZax"),
      k = n("sMz9"),
      M = n("lCRE"),
      A = n("mzum"),
      I = n("Qj3r"),
      R = n("kjzf"),
      D = n("Uokk"),
      L = n("ygO2"),
      U = n("ZtSy"),
      N = n("QtoG"),
      _ = n("ZiSI"),
      T = n("zOE4"),
      E = n("bnxy"),
      P = n("rvFo"),
      O = n("on57"),
      F = n("FrrB"),
      G = (e) =>
        (0, a.jsx)("svg", {
          width: 66,
          height: 73,
          viewBox: "0 0 66 73",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, a.jsx)("path", {
            d: "M20.4622 0.247806C21.3984 -0.00979114 22.5424 -0.0833059 24.3919 0.107181C26.2731 0.300998 28.6338 0.734691 31.9925 1.35718L50.5852 4.80249C53.6017 5.36157 54.6803 5.57925 55.6038 5.99488L55.929 6.15015C56.6787 6.52555 57.3664 7.00409 57.9681 7.57202C58.6934 8.25736 59.2703 9.14603 60.8177 11.6287L62.7884 14.7898C64.336 17.2728 64.8793 18.1822 65.1751 19.1355C65.455 20.0387 65.5807 20.9906 65.5491 21.9519C65.5479 21.9883 65.5432 22.0246 65.5413 22.0613C65.5596 22.3428 65.5672 22.6264 65.5579 22.9109V22.9119C65.5243 23.9209 65.245 24.9841 64.4183 27.9392L56.0804 57.7429C55.1602 61.0318 54.5093 63.3424 53.8548 65.1169V65.1179C53.2117 66.8608 52.6407 67.8608 51.9915 68.5945L51.9905 68.5955C50.6374 70.1236 48.849 71.2391 46.8811 71.781C45.9363 72.0411 44.7864 72.1129 42.9378 71.9226C41.0562 71.7288 38.6945 71.295 35.3362 70.6726L14.0296 66.7234C10.6714 66.101 8.31217 65.6599 6.51298 65.1716C4.74539 64.6918 3.74685 64.2213 3.03348 63.6541C1.54801 62.4722 0.529247 60.8364 0.122352 58.9822V58.9812C0.00960176 58.4665 -0.0292753 57.8806 0.0227425 57.1306C-0.0250512 56.373 0.0534353 55.4382 0.303016 54.1472C0.657029 52.3165 1.29974 50.004 2.22001 46.7146L11.302 14.2527C12.2224 10.9631 12.8721 8.65292 13.5266 6.87867C14.1702 5.13425 14.7404 4.13988 15.3841 3.41285C16.7292 1.89375 18.5059 0.78636 20.4622 0.247806ZM42.9808 70.9324C43.6743 71.0038 44.2688 71.0384 44.7903 71.0398C44.2691 71.0384 43.675 71.0038 42.9817 70.9324C42.7465 70.9081 42.5034 70.88 42.2522 70.8484L42.9808 70.9324ZM9.73075 64.908C10.9652 65.1573 12.3945 65.4229 14.0735 65.7341L35.3802 69.6824C37.4793 70.0714 39.1889 70.3869 40.635 70.616L39.7347 70.4675C38.4898 70.2571 37.0602 69.9936 35.3811 69.6824L14.0745 65.7341C12.3951 65.4229 10.9652 65.1573 9.73075 64.908ZM24.3411 0.604251C22.523 0.41699 21.4475 0.494741 20.595 0.729251C18.7322 1.24208 17.039 2.29737 15.7581 3.7439C15.1719 4.40597 14.6292 5.33725 13.9964 7.05249C13.3505 8.80345 12.7059 11.0904 11.7835 14.3875L2.70145 46.8494C1.77899 50.1466 1.14345 52.4359 0.794227 54.2419C0.452241 56.0108 0.446252 57.0412 0.622352 57.8445C1.00742 59.5997 1.972 61.1476 3.37821 62.2664C4.02189 62.7782 4.95004 63.227 6.68876 63.699C8.46395 64.1808 10.799 64.618 14.1653 65.2419L35.472 69.1912C38.8383 69.8151 41.176 70.2441 43.0325 70.4353C44.8509 70.6226 45.9261 70.545 46.7786 70.3103C48.6414 69.7974 50.3347 68.7422 51.6155 67.2957C52.2015 66.6336 52.7446 65.7028 53.3772 63.988C54.0232 62.237 54.6677 59.9493 55.5901 56.6521L63.928 26.8484C64.3266 25.4238 64.5906 24.4522 64.764 23.7244L53.3714 21.4041C52.1934 21.1641 51.6039 21.0432 51.2161 20.7195C50.9667 20.5111 50.7735 20.2461 50.6507 19.949C50.3911 19.6602 50.208 19.3084 50.1243 18.9255C50.06 18.6309 50.081 18.3236 50.1536 17.9578C50.2257 17.5945 50.3541 17.1493 50.5188 16.5759L53.5852 5.90015C52.8637 5.73959 51.8946 5.55438 50.4934 5.29468L31.9007 1.84839C28.5347 1.22455 26.1975 0.795542 24.3411 0.604251ZM48.5755 70.1746C48.2997 70.3039 48.0182 70.4211 47.7317 70.5261C48.0182 70.421 48.2997 70.3039 48.5755 70.1746ZM49.0227 69.9539L49.0218 69.9548L49.0227 69.9539ZM50.5677 68.9568C50.4229 69.0691 50.2746 69.1764 50.1243 69.281C50.2746 69.1764 50.4229 69.0691 50.5677 68.9568ZM51.8548 67.7722C51.771 67.8633 51.6848 67.9519 51.5979 68.0398C51.6848 67.9519 51.771 67.8633 51.8548 67.7722ZM0.428016 58.9783C0.944949 60.4218 1.85125 61.691 3.06669 62.658C3.78719 63.2307 4.79047 63.7019 6.55692 64.1814C6.78191 64.2425 7.01573 64.303 7.25907 64.363L6.5579 64.1814C5.23267 63.8217 4.33703 63.4667 3.66825 63.0701C3.55675 63.004 3.45169 62.9366 3.35184 62.8679C3.25212 62.7993 3.15765 62.7295 3.06766 62.658C2.0389 61.8396 1.23176 60.8043 0.694618 59.6306C0.645767 59.5239 0.59834 59.4164 0.553993 59.3074C0.509667 59.1984 0.467769 59.0884 0.428016 58.9773V58.9783ZM54.3792 60.9002C54.1696 61.606 53.9696 62.2451 53.7766 62.8298C54 62.1525 54.2305 61.4017 54.4778 60.5593C54.4441 60.6743 54.4123 60.7886 54.3792 60.9002ZM55.8245 57.6638C55.4675 58.9368 55.1526 60.0532 54.8587 61.0427C55.1526 60.0532 55.4675 58.9367 55.8245 57.6638ZM0.0764534 57.6433C0.0924277 57.7492 0.111172 57.8519 0.133094 57.9519C0.184295 58.1852 0.245507 58.4153 0.315711 58.6414L0.218055 58.2996C0.187644 58.1846 0.159687 58.0687 0.134071 57.9519C0.11215 57.8519 0.0928863 57.7491 0.0764534 57.6433ZM19.6155 45.2244C19.9624 43.9875 21.2673 43.1731 22.5306 43.407L36.8714 46.0652C38.1329 46.3007 38.8774 47.4939 38.5325 48.7302C38.1864 49.9672 36.8795 50.7801 35.6165 50.5476L21.2766 47.8904C20.0128 47.6561 19.2692 46.4622 19.6155 45.2244ZM34.096 22.2293C34.4424 20.9919 35.7486 20.1784 37.012 20.4119C38.2747 20.6469 39.0191 21.8407 38.6731 23.0779L37.3362 27.8572L42.219 28.7625C43.4806 28.9978 44.226 30.1911 43.8811 31.4275C43.5351 32.6645 42.2282 33.4774 40.9651 33.2449L36.0823 32.3406L34.7444 37.1228C34.3978 38.3595 33.0914 39.1732 31.8284 38.9402C30.5656 38.7055 29.8208 37.5113 30.1663 36.2742L31.5052 31.4919L26.6253 30.5877C25.3614 30.3533 24.6169 29.1595 24.9632 27.9216C25.3101 26.6846 26.6158 25.8702 27.8792 26.1043L32.7591 27.0085L34.096 22.2293ZM50.9993 16.7146C50.8323 17.296 50.7099 17.7177 50.6429 18.0554C50.5765 18.39 50.5694 18.6196 50.6126 18.8181C50.6955 19.1975 50.9025 19.5398 51.2005 19.7888C51.3566 19.919 51.5644 20.0181 51.8919 20.114C52.2222 20.2107 52.652 20.299 53.2444 20.4197L64.9554 22.8044C65.0101 22.4792 65.0411 22.2051 65.0501 21.9353C65.0799 21.0284 64.9606 20.1319 64.6975 19.283C64.4254 18.406 63.9256 17.5606 62.3636 15.0544L60.3938 11.8933C58.8317 9.38706 58.2918 8.56584 57.6243 7.93531C56.9781 7.32527 56.226 6.82357 55.3987 6.45093C55.0334 6.28652 54.6399 6.15562 54.0725 6.01441L50.9993 16.7146Z",
            fill: "currentColor",
          }),
        })
    function z() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("div", {
              className: "flex justify-center",
              children: (0, a.jsx)(G, { "aria-hidden": !0, className: "h-18 w-auto text-tertiary" }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function B(e) {
      let t,
        n,
        r,
        l,
        s,
        o = (0, i.c)(7),
        { className: c } = e
      return (
        o[0] !== c ? ((t = (0, O.A)("h-full", c)), (o[0] = c), (o[1] = t)) : (t = o[1]),
        o[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(z, {})),
            (r = (0, a.jsx)(D.A, {
              id: "codex.review.diffTooLarge.title",
              defaultMessage: "Diff too large to display",
            })),
            (l = (0, a.jsx)(D.A, {
              id: "codex.review.diffTooLarge.description",
              defaultMessage: "Open the file to review changes directly.",
            })),
            (o[2] = n),
            (o[3] = r),
            (o[4] = l))
          : ((n = o[2]), (r = o[3]), (l = o[4])),
        o[5] !== t
          ? ((s = (0, a.jsx)(F.A, { className: t, illustration: n, title: r, description: l })), (o[5] = t), (o[6] = s))
          : (s = o[6]),
        s
      )
    }
    var q = n("F84F"),
      $ = n("Wk3P"),
      V = n("uSLm"),
      W = n("LwKg"),
      K = n("aEMM"),
      Q = n("D6IH"),
      Z = n("Cbfv"),
      H = n("ngfh")
    function J(e) {
      let t,
        n,
        l,
        s,
        o,
        c,
        d,
        u,
        f,
        h,
        m,
        p,
        g,
        v,
        x,
        y,
        w,
        b,
        S = (0, i.c)(96),
        k = (0, r.gh)(j.GD),
        {
          root: M,
          branchRemotes: A,
          url: O,
          attachmentKey: F,
          selectedRoot: G,
          hostId: z,
          resolution: J,
          title: X,
          renderSlots: Y,
        } = e,
        ee = (0, r.Ul)(W.Np),
        et = (0, r.Ul)(C.lA)
      S[0] !== et || S[1] !== e ? ((t = (0, Q.$)(e, et)), (S[0] = et), (S[1] = e), (S[2] = t)) : (t = S[2])
      let en = t,
        ea = null != M && null == J
      S[3] !== en || S[4] !== ea
        ? ((n = { ...en, staleTime: 0, enabled: ea }), (S[3] = en), (S[4] = ea), (S[5] = n))
        : (n = S[5])
      let ei = (0, I.I)(n),
        { publishedComments: er } = e,
        el = e.patchFallback?.accountKey,
        es = er?.revisionId
      ;(S[6] !== F || S[7] !== z || S[8] !== el || S[9] !== es
        ? ((l = ["attached-pr-comments", z, F, el, es]), (S[6] = F), (S[7] = z), (S[8] = el), (S[9] = es), (S[10] = l))
        : (l = S[10]),
        S[11] !== er
          ? ((s = er
              ? (e) => {
                  let { signal: t } = e
                  return er.read(t)
                }
              : R.hT),
            (S[11] = er),
            (S[12] = s))
          : (s = S[12]))
      let eo = null != M && null == J && null != er
      S[13] !== l || S[14] !== s || S[15] !== eo
        ? ((o = { queryKey: l, queryFn: s, enabled: eo, staleTime: P.D.THIRTY_SECONDS, gcTime: 0, retry: !1 }),
          (S[13] = l),
          (S[14] = s),
          (S[15] = eo),
          (S[16] = o))
        : (o = S[16])
      let { data: ec, isError: ed, refetch: eu } = (0, I.I)(o),
        { data: ef, isPending: eh, isFetching: em, refetch: ep } = ei,
        eg = !J || null != J.retry
      S[17] !== er || S[18] !== ep || S[19] !== eu || S[20] !== J || S[21] !== k
        ? ((c = () => {
            let e = k.get(Z.Y)
            ;(e && "kind" in e && k.get(K.Y, e.attachment).refetch?.({ cancelRefetch: !1 }),
              J ? J.retry?.() : (ep({ cancelRefetch: !1 }), er && eu({ cancelRefetch: !1 })))
          }),
          (S[17] = er),
          (S[18] = ep),
          (S[19] = eu),
          (S[20] = J),
          (S[21] = k),
          (S[22] = c))
        : (c = S[22])
      let ev = c
      if (null != J ? null == J.error : eh) {
        let e
        ;(S[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(T.LoadingPage, {})), (S[23] = e))
          : (e = S[23]),
          (d = e))
      } else if (null == J && null != ef && null != M && "local-thread" === k.value.routeKind) {
        let e,
          t,
          n = F ?? X,
          i = ed ? void 0 : ec?.comments
        ;(S[24] !== ef.fileObjects || S[25] !== ef.generatedPaths || S[26] !== et || S[27] !== n || S[28] !== i
          ? ((e = {
              id: n,
              hostConfig: et,
              fileObjects: ef.fileObjects,
              readonlyComments: i,
              generatedPaths: ef.generatedPaths,
            }),
            (S[24] = ef.fileObjects),
            (S[25] = ef.generatedPaths),
            (S[26] = et),
            (S[27] = n),
            (S[28] = i),
            (S[29] = e))
          : (e = S[29]),
          S[30] !== ef.unifiedDiff || S[31] !== M || S[32] !== k.value.conversationId || S[33] !== e
            ? ((t = (0, a.jsx)(N.t, {
                diffContent: ef.unifiedDiff,
                review: e,
                revisionRoot: M,
                conversationId: k.value.conversationId,
              })),
              (S[30] = ef.unifiedDiff),
              (S[31] = M),
              (S[32] = k.value.conversationId),
              (S[33] = e),
              (S[34] = t))
            : (t = S[34]),
          (d = t))
      } else if (null == J && ei.error instanceof Q.D && "diff-too-large" === ei.error.reason.type) {
        let e
        ;(S[35] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(B, {})), (S[35] = e)) : (e = S[35]),
          (d = e))
      } else {
        let e, t, n, i, r, l, s
        ;(S[36] !== A || S[37] !== J?.error
          ? ((e =
              J?.error ??
              (A
                ? (0, a.jsx)(D.A, {
                    id: "codex.review.pullRequests.remoteBranchesUnavailable",
                    defaultMessage: "Git couldn\u2019t compare the current remote branches",
                  })
                : (0, a.jsx)(D.A, {
                    id: "codex.review.pullRequests.historicalCommitsUnavailable",
                    defaultMessage: "Git couldn\u2019t compare the recorded commits for this pull request",
                  }))),
            (S[36] = A),
            (S[37] = J?.error),
            (S[38] = e))
          : (e = S[38]),
          S[39] !== e
            ? ((t = (0, a.jsx)("p", { className: "text-sm text-secondary", children: e })), (S[39] = e), (S[40] = t))
            : (t = S[40]),
          S[41] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(D.A, {
                id: "codex.review.pullRequests.loadErrorTitle",
                defaultMessage: "Couldn't load PR",
              })),
              (S[41] = n))
            : (n = S[41]),
          S[42] !== eg || S[43] !== em || S[44] !== ev
            ? ((i =
                eg &&
                (0, a.jsx)(L.$, {
                  color: "secondary",
                  onClick: ev,
                  disabled: em,
                  children: (0, a.jsx)(D.A, { id: "codex.review.pullRequests.retryLoad", defaultMessage: "Retry" }),
                })),
              (S[42] = eg),
              (S[43] = em),
              (S[44] = ev),
              (S[45] = i))
            : (i = S[45]),
          S[46] !== z || S[47] !== O
            ? ((r =
                O &&
                (0, a.jsx)(U.G, {
                  href: O,
                  originHostId: z,
                  initiator: "pull_request_link",
                  openAsWebsite: !0,
                  children: (0, a.jsx)(D.A, {
                    id: "codex.review.openPullRequestProvider",
                    defaultMessage: "Open on provider",
                  }),
                })),
              (S[46] = z),
              (S[47] = O),
              (S[48] = r))
            : (r = S[48]),
          S[49] !== i || S[50] !== r
            ? ((l = (0, a.jsxs)(a.Fragment, { children: [i, r] })), (S[49] = i), (S[50] = r), (S[51] = l))
            : (l = S[51]),
          S[52] !== t || S[53] !== l
            ? ((s = (0, a.jsx)(_.X, { compact: !0, embedded: !0, description: t, title: n, actions: l })),
              (S[52] = t),
              (S[53] = l),
              (S[54] = s))
            : (s = S[54]),
          (d = s))
      }
      ;(S[55] !== ee || S[56] !== G
        ? ((u = G && !ee.some((e) => e.root === G) ? [...ee, { root: G, name: (0, E.Q0)(G) }] : ee),
          (S[55] = ee),
          (S[56] = G),
          (S[57] = u))
        : (u = S[57]),
        S[58] !== k ? ((f = (e) => (0, W.uC)(k, e, "branch")), (S[58] = k), (S[59] = f)) : (f = S[59]),
        S[60] !== k || S[61] !== G
          ? ((h = (e) => (0, W.uC)(k, G, e)), (S[60] = k), (S[61] = G), (S[62] = h))
          : (h = S[62]),
        S[63] !== G || S[64] !== u || S[65] !== f || S[66] !== h || S[67] !== X
          ? ((m = (0, a.jsx)($.h, {
              isReviewExpanded: !0,
              reviewSource: "local",
              diffFilter: "branch",
              pullRequestLabel: X,
              repositories: u,
              selectedRepositoryRoot: G,
              onSelectRepositorySource: f,
              onSelectDiffFilter: h,
              snapshotMetrics: null,
            })),
            (S[63] = G),
            (S[64] = u),
            (S[65] = f),
            (S[66] = h),
            (S[67] = X),
            (S[68] = m))
          : (m = S[68]),
        S[69] !== ec?.isPartial || S[70] !== ed
          ? ((p =
              (ed || ec?.isPartial) &&
              (0, a.jsx)("span", {
                role: "status",
                children: (0, a.jsx)(D.A, {
                  id: "codex.review.pullRequests.commentsUnavailable",
                  defaultMessage: "Some review comments couldn\u2019t be loaded",
                }),
              })),
            (S[69] = ec?.isPartial),
            (S[70] = ed),
            (S[71] = p))
          : (p = S[71]),
        S[72] !== ef || S[73] !== ei.isRefetchError
          ? ((g =
              ei.isRefetchError &&
              ef &&
              (0, a.jsx)("span", {
                role: "status",
                children: (0, a.jsx)(D.A, {
                  id: "codex.review.cachedPrDiff",
                  defaultMessage: "Refresh failed \xb7 Showing previous diff",
                }),
              })),
            (S[72] = ef),
            (S[73] = ei.isRefetchError),
            (S[74] = g))
          : (g = S[74]),
        S[75] !== z || S[76] !== k.value || S[77] !== X || S[78] !== O
          ? ((v =
              O &&
              (0, a.jsx)(H.H, {
                toolbar: !0,
                title: X,
                url: O,
                hostId: z,
                conversationId: "local-thread" === k.value.routeKind ? k.value.conversationId : void 0,
              })),
            (S[75] = z),
            (S[76] = k.value),
            (S[77] = X),
            (S[78] = O),
            (S[79] = v))
          : (v = S[79]))
      let ex = em || !eg
      return (
        S[80] !== em || S[81] !== ev || S[82] !== ex
          ? ((x = (0, a.jsx)(V.gH, { busy: em, onClick: ev, disabled: ex })),
            (S[80] = em),
            (S[81] = ev),
            (S[82] = ex),
            (S[83] = x))
          : (x = S[83]),
        S[84] !== p || S[85] !== g || S[86] !== v || S[87] !== x
          ? ((y = (0, a.jsxs)(a.Fragment, { children: [p, g, v, x] })),
            (S[84] = p),
            (S[85] = g),
            (S[86] = v),
            (S[87] = x),
            (S[88] = y))
          : (y = S[88]),
        S[89] !== m || S[90] !== y
          ? ((w = (0, a.jsx)(q.s, { sourceControls: m, actions: y })), (S[89] = m), (S[90] = y), (S[91] = w))
          : (w = S[91]),
        S[92] !== d || S[93] !== Y || S[94] !== w
          ? ((b = Y({
              headerRows: [{ id: "review-controls", divider: !0, height: "content", content: w }],
              content: d,
            })),
            (S[92] = d),
            (S[93] = Y),
            (S[94] = w),
            (S[95] = b))
          : (b = S[95]),
        b
      )
    }
    var X = n("yXmW"),
      Y = n("RNul"),
      ee = n("i8Vs"),
      et = n("xFGS"),
      en = n("VQDm"),
      ea = n("Mvc3"),
      ei = n("OMIV"),
      er = n("r4mB")
    function el(e) {
      let t,
        n,
        l,
        s,
        o,
        c,
        u,
        f = (0, i.c)(42),
        { request: h, entry: m, renderSlots: p } = e,
        g = void 0 === p ? X.E : p,
        v = (0, d.A)(),
        x = (0, r._U)(en.Ip, h),
        { data: y, error: w, isFetching: b, refetch: j } = (0, r._U)(en.pullRequestReviewSnapshotQuery$, h)
      ;(f[0] !== h ? ((t = (0, ee.gS)(h)), (f[0] = h), (f[1] = t)) : (t = f[1]),
        f[2] !== m.title || f[3] !== h.account.hostId || f[4] !== t
          ? ((n = (0, a.jsx)(H.H, { toolbar: !0, url: t, hostId: h.account.hostId, title: m.title })),
            (f[2] = m.title),
            (f[3] = h.account.hostId),
            (f[4] = t),
            (f[5] = n))
          : (n = f[5]))
      let C = n
      f[6] !== m || f[7] !== h
        ? ((l = (0, a.jsx)(es, { request: h, entry: m })), (f[6] = m), (f[7] = h), (f[8] = l))
        : (l = f[8])
      let S = l
      if (y?.status !== "success" || "available" !== x) {
        let e, t, n
        f[9] !== x || f[10] !== y || f[11] !== w?.message || f[12] !== v || f[13] !== b || f[14] !== j
          ? ((e =
              b || "loading" === x
                ? (0, a.jsx)("div", {
                    className: "flex h-full items-center justify-center",
                    role: "status",
                    children: (0, a.jsx)(Y.y, {}),
                  })
                : (0, a.jsx)(F.A, {
                    className: "h-full",
                    title: v.formatMessage({
                      id: "pullRequestDetail.code.unavailable",
                      defaultMessage: "Changes unavailable",
                    }),
                    description: (0, ea.h)(v, x) ?? (y?.status === "error" ? y.error : w?.message),
                    actions:
                      "available" === x
                        ? (0, a.jsx)(L.$, {
                            color: "secondary",
                            onClick: () => void j(),
                            children: (0, a.jsx)(D.A, {
                              id: "pullRequestDetail.code.retry",
                              defaultMessage: "Try again",
                            }),
                          })
                        : void 0,
                  })),
            (f[9] = x),
            (f[10] = y),
            (f[11] = w?.message),
            (f[12] = v),
            (f[13] = b),
            (f[14] = j),
            (f[15] = e))
          : (e = f[15])
        let i = e
        return (
          f[16] !== C || f[17] !== S
            ? ((t = (0, a.jsx)(q.s, { sourceControls: S, actions: C })), (f[16] = C), (f[17] = S), (f[18] = t))
            : (t = f[18]),
          f[19] !== i || f[20] !== g || f[21] !== t
            ? ((n = g({
                headerRows: [{ id: "review-pull-request-toolbar", height: "content", content: t }],
                content: i,
              })),
              (f[19] = i),
              (f[20] = g),
              (f[21] = t),
              (f[22] = n))
            : (n = f[22]),
          n
        )
      }
      let { snapshot: k } = y,
        M = `${k.mergeBaseRevision}:${k.headRevision}`
      return (
        f[23] !== k.headRevision || f[24] !== k.mergeBaseRevision
          ? ((s = { baseRevision: k.mergeBaseRevision, headRevision: k.headRevision }),
            (f[23] = k.headRevision),
            (f[24] = k.mergeBaseRevision),
            (f[25] = s))
          : (s = f[25]),
        f[26] !== h || f[27] !== s
          ? ((o = { ...h, comparison: s }), (f[26] = h), (f[27] = s), (f[28] = o))
          : (o = f[28]),
        f[29] !== j ? ((c = () => void j()), (f[29] = j), (f[30] = c)) : (c = f[30]),
        f[31] !== m.baseBranch ||
        f[32] !== m.headBranch ||
        f[33] !== b ||
        f[34] !== C ||
        f[35] !== g ||
        f[36] !== k.headRevision ||
        f[37] !== S ||
        f[38] !== M ||
        f[39] !== o ||
        f[40] !== c
          ? ((u = (0, a.jsx)(
              et.C,
              {
                request: o,
                baseBranch: m.baseBranch,
                headBranch: m.headBranch,
                headRevision: k.headRevision,
                sourceControl: S,
                providerLink: C,
                renderSlots: g,
                onRefresh: c,
                isRefreshing: b,
              },
              M,
            )),
            (f[31] = m.baseBranch),
            (f[32] = m.headBranch),
            (f[33] = b),
            (f[34] = C),
            (f[35] = g),
            (f[36] = k.headRevision),
            (f[37] = S),
            (f[38] = M),
            (f[39] = o),
            (f[40] = c),
            (f[41] = u))
          : (u = f[41]),
        u
      )
    }
    function es(e) {
      let t,
        n,
        l = (0, i.c)(8),
        { request: s, entry: o } = e,
        c = (0, r.gh)(j.GD),
        d = (0, r.Ul)(M.kZ),
        u = (0, r._U)(ei.JW, "1689820618"),
        f = (0, r._U)(A.iA, s)
      return (
        l[0] !== c ? ((t = (e) => (0, M.Om)(c, e)), (l[0] = c), (l[1] = t)) : (t = l[1]),
        l[2] !== d || l[3] !== o.title || l[4] !== u || l[5] !== f || l[6] !== t
          ? ((n = (0, a.jsx)(er.D1, {
              source: "local",
              diffFilter: d,
              gitReviewDisabled: !1,
              onSelectDiffFilter: t,
              reviewV2Enabled: u,
              snapshotMetrics: f,
              pullRequestLabel: o.title,
            })),
            (l[2] = d),
            (l[3] = o.title),
            (l[4] = u),
            (l[5] = f),
            (l[6] = t),
            (l[7] = n))
          : (n = l[7]),
        n
      )
    }
    var eo = n("eLzw"),
      ec = n("EXsI"),
      ed = n("DJRx"),
      eu = n("KRYX"),
      ef = n("KDSd")
    function eh(e) {
      let t,
        n,
        r,
        l,
        s,
        o,
        c = (0, i.c)(19),
        {
          hasLastTurnDiff: d,
          className: u,
          actions: f,
          emptyTitlePaint: h,
          showGitRepoEmptyState: m,
          gitRepoActions: p,
          gitRepoErrorMessage: g,
        } = e,
        v = void 0 !== m && m
      return (
        c[0] !== u ? ((t = (0, O.A)("h-full", u)), (c[0] = u), (c[1] = t)) : (t = c[1]),
        c[2] === Symbol.for("react.memo_cache_sentinel") ? ((n = (0, a.jsx)(z, {})), (c[2] = n)) : (n = c[2]),
        c[3] !== h || c[4] !== v
          ? ((r = v
              ? (0, a.jsx)(D.A, {
                  id: "codex.review.noDiff.gitRepoRequired.title",
                  defaultMessage: "Create a Git repository",
                })
              : (0, a.jsxs)(a.Fragment, {
                  children: [(0, a.jsx)(D.A, { id: "codex.review.noDiff", defaultMessage: "No file changes yet" }), h],
                })),
            (c[3] = h),
            (c[4] = v),
            (c[5] = r))
          : (r = c[5]),
        c[6] !== d || c[7] !== v
          ? ((l = (0, a.jsx)(em, { hasLastTurnDiff: d, showGitRepoEmptyState: v })), (c[6] = d), (c[7] = v), (c[8] = l))
          : (l = c[8]),
        c[9] !== f || c[10] !== p || c[11] !== g || c[12] !== v
          ? ((s = v ? (0, a.jsx)(ep, { actions: p, errorMessage: g }) : f),
            (c[9] = f),
            (c[10] = p),
            (c[11] = g),
            (c[12] = v),
            (c[13] = s))
          : (s = c[13]),
        c[14] !== t || c[15] !== r || c[16] !== l || c[17] !== s
          ? ((o = (0, a.jsx)(F.A, { className: t, illustration: n, title: r, description: l, actions: s })),
            (c[14] = t),
            (c[15] = r),
            (c[16] = l),
            (c[17] = s),
            (c[18] = o))
          : (o = c[18]),
        o
      )
    }
    function em(e) {
      let t,
        n = (0, i.c)(6),
        { hasLastTurnDiff: l, showGitRepoEmptyState: s } = e,
        o = (0, r.Ul)(M.kZ)
      if (s) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(D.A, {
                id: "codex.review.noDiff.gitRepoRequired.description",
                defaultMessage: "Track, review, and undo changes in this project.",
              })),
              (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      let c = "last-turn" === o,
        d = (0, M.cd)(o) ? "uncommitted" : "branch"
      if (!l && c) {
        let e
        return (
          n[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(D.A, {
                id: "codex.review.noDiff.orNoLongerAvailable",
                defaultMessage: "The latest diffs are no longer available.",
              })),
              (n[1] = e))
            : (e = n[1]),
          e
        )
      }
      if (!l || !c) {
        let e
        return (
          n[2] !== c
            ? ((e = c
                ? null
                : (0, a.jsx)(D.A, {
                    id: "codex.review.noDiff.baseDescription",
                    defaultMessage: "Changes in this project will appear here.",
                  })),
              (n[2] = c),
              (n[3] = e))
            : (e = n[3]),
          e
        )
      }
      if ("uncommitted" === d) {
        let e
        return (
          n[4] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(D.A, {
                id: "codex.review.noDiff.revertedOrCommitted",
                defaultMessage: "The last turn was committed or reverted.",
              })),
              (n[4] = e))
            : (e = n[4]),
          e
        )
      }
      return (
        n[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(D.A, {
              id: "codex.review.noDiff.reverted",
              defaultMessage: "The last turn was reverted.",
            })),
            (n[5] = t))
          : (t = n[5]),
        t
      )
    }
    function ep(e) {
      let t,
        n,
        r = (0, i.c)(5),
        { actions: l, errorMessage: s } = e
      return null == l && null == s
        ? null
        : (r[0] !== s
            ? ((t =
                null != s
                  ? (0, a.jsx)("div", {
                      className: "text-sm break-words text-danger",
                      children: (0, a.jsx)(D.A, {
                        id: "codex.review.noDiff.gitInit.error",
                        defaultMessage: "Git init failed: {message}",
                        values: { message: s },
                      }),
                    })
                  : null),
              (r[0] = s),
              (r[1] = t))
            : (t = r[1]),
          r[2] !== l || r[3] !== t
            ? ((n = (0, a.jsxs)("div", { className: "flex flex-col items-center gap-2", children: [t, l] })),
              (r[2] = l),
              (r[3] = t),
              (r[4] = n))
            : (n = r[4]),
          n)
    }
    function eg(e) {
      let t,
        n,
        s,
        o,
        c = (0, i.c)(21),
        { actions: d, className: u, emptyTitlePaint: f } = e,
        h = (0, r.gh)(j.GD),
        m = (0, r.Ul)(C.Rq),
        p = (0, r.Ul)(C.lA),
        g = "chatgpt-thread" === h.value.routeKind,
        v = (0, r.Ul)(ec.a),
        x = (0, r.Ul)(v ? null : W.oq),
        y = (0, r.Ul)(eu.Ug),
        [w, b] = (0, l.useState)(null)
      ;(c[0] !== m
        ? ((t = (e) => {
            null != m && b({ cwd: m, message: e })
          }),
          (c[0] = m),
          (c[1] = t))
        : (t = c[1]),
        c[2] !== m || c[3] !== p || c[4] !== t
          ? ((n = { cwd: m, hostConfig: p, onErrorMessage: t }), (c[2] = m), (c[3] = p), (c[4] = t), (c[5] = n))
          : (n = c[5]))
      let { canCreateGitRepository: S, createGitRepository: k, isCreatingGitRepository: M } = (0, ef.c)(n),
        A = null != m && w?.cwd === m ? w.message : null,
        I = x?.diffText != null
      return (
        c[6] !== S || c[7] !== k || c[8] !== m || c[9] !== M || c[10] !== g || c[11] !== y
          ? ((s =
              y && S && null != m && !g
                ? (0, a.jsx)(L.$, {
                    color: "secondary",
                    size: "toolbar",
                    disabled: M,
                    onClick: () => {
                      ;(b(null), k())
                    },
                    children: M
                      ? (0, a.jsx)(D.A, {
                          id: "codex.review.noDiff.gitInit.creating",
                          defaultMessage: "Creating\u2026",
                        })
                      : (0, a.jsx)(D.A, {
                          id: "codex.review.noDiff.gitInit.createRepository",
                          defaultMessage: "Create git repository",
                        }),
                  })
                : null),
            (c[6] = S),
            (c[7] = k),
            (c[8] = m),
            (c[9] = M),
            (c[10] = g),
            (c[11] = y),
            (c[12] = s))
          : (s = c[12]),
        c[13] !== d || c[14] !== u || c[15] !== f || c[16] !== A || c[17] !== I || c[18] !== y || c[19] !== s
          ? ((o = (0, a.jsx)(eh, {
              className: u,
              actions: d,
              emptyTitlePaint: f,
              hasLastTurnDiff: I,
              showGitRepoEmptyState: y,
              gitRepoErrorMessage: A,
              gitRepoActions: s,
            })),
            (c[13] = d),
            (c[14] = u),
            (c[15] = f),
            (c[16] = A),
            (c[17] = I),
            (c[18] = y),
            (c[19] = s),
            (c[20] = o))
          : (o = c[20]),
        o
      )
    }
    function ev(e) {
      let t,
        n,
        r,
        l,
        s = (0, i.c)(10),
        { actions: o, className: c, stageFilter: d } = e,
        u = "staged" === d
      return (
        s[0] !== c ? ((t = (0, O.A)("h-full", c)), (s[0] = c), (s[1] = t)) : (t = s[1]),
        s[2] !== u
          ? ((n = u
              ? (0, a.jsx)(D.A, {
                  id: "codex.review.stageFilter.empty.staged.title",
                  defaultMessage: "No staged changes",
                })
              : (0, a.jsx)(D.A, {
                  id: "codex.review.stageFilter.empty.unstaged.title",
                  defaultMessage: "No unstaged changes",
                })),
            (r = u
              ? (0, a.jsx)(D.A, {
                  id: "codex.review.stageFilter.empty.staged.description",
                  defaultMessage: "Accept edits to stage them",
                })
              : (0, a.jsx)(D.A, {
                  id: "codex.review.stageFilter.empty.unstaged.description",
                  defaultMessage: "Code changes will appear here",
                })),
            (s[2] = u),
            (s[3] = n),
            (s[4] = r))
          : ((n = s[3]), (r = s[4])),
        s[5] !== o || s[6] !== t || s[7] !== n || s[8] !== r
          ? ((l = (0, a.jsx)(F.A, { className: t, title: n, description: r, actions: o })),
            (s[5] = o),
            (s[6] = t),
            (s[7] = n),
            (s[8] = r),
            (s[9] = l))
          : (l = s[9]),
        l
      )
    }
    var ex = n("QcW8"),
      ey = n("gbrq"),
      ew = n("eiFJ"),
      eb = n.n(ew),
      ej = n("ekLq"),
      eC = n("sdjx"),
      eS = n("lvap"),
      ek = n("bemt"),
      eM = n("lLEA"),
      eA = n("iTJ4"),
      eI = n("leMy"),
      eR = n("t89P"),
      eD = n("yWTM"),
      eL = n("JyQW"),
      eU = n("meUz"),
      eN = n("AaT4"),
      e_ = n("NXhR"),
      eT = n("SN64"),
      eE = n("g3QY"),
      eP = n("JiBc"),
      eO = n("XBPR"),
      eF = n("aqTO"),
      eG = n("rEHt"),
      ez = n("v2mk"),
      eB = n("bIvi"),
      eq = n("H5Qk"),
      e$ = n("nzx4"),
      eV = n("Fmrr"),
      eW = n("QHJe"),
      eK = n("GaA7"),
      eQ = n("V3rO"),
      eZ = n("XXJV"),
      eH = n("Yc0o"),
      eJ = n("lCie"),
      eX = n("iQgv"),
      eY = n("UaWr"),
      e0 = n("iotI"),
      e1 = n("YgOT"),
      e2 = n("FTvu")
    function e5(e, t, n) {
      if ("change-deletion" === e.dataset.lineType || null != e.closest("[data-deletions]")) return "previous"
      if (!t) return "snapshot"
      if (void 0 === n) return "loading"
      let a = Number.parseInt(e.dataset.line ?? "", 10) - 1,
        i = n?.[a]
      return null != i && i.replace(/\r?\n$/, "") === (e.textContent ?? "").replace(/\r?\n$/, "") ? null : "stale"
    }
    var e3 = n("ABFN"),
      e7 = n("aeqi"),
      e6 = n("jMrW")
    let e4 = (0, r.vU)(j.GD, (e) => ({
      queryKey: ["review-language-current-document", e],
      queryFn: async () => {
        let [t] = await (0, eX.V)("git").request({
          method: "cat-file",
          params: {
            cwd: e.cwd,
            hostConfig: e.hostConfig,
            operationSource: "thread_diff",
            maxObjectBytes: eV.YG,
            requests: [{ path: e.gitPath, oid: null, fallbackToDisk: !0 }],
          },
        })
        return t?.type === "success" ? t.lines : null
      },
      staleTime: 5e3,
      retry: !1,
    }))
    function e9(e) {
      let t,
        n,
        l,
        s,
        o,
        c,
        d = (0, i.c)(19),
        u = (0, r.gh)(j.GD)
      if (eK.appServices?.lsp == null || null == e.cwd) {
        let t
        return (d[0] !== e.children ? ((t = e.children(void 0)), (d[0] = e.children), (d[1] = t)) : (t = d[1]), t)
      }
      let f = u.value.clientThreadId
      ;(d[2] !== u.value ? ((t = (0, j.n1)(u.value)), (d[2] = u.value), (d[3] = t)) : (t = d[3]),
        d[4] !== u.value ? ((n = (0, j.hf)(u.value)), (d[4] = u.value), (d[5] = n)) : (n = d[5]),
        d[6] !== u.value.clientThreadId || d[7] !== t || d[8] !== n
          ? ((l = { clientThreadId: f, conversationId: t, routeKey: n }),
            (d[6] = u.value.clientThreadId),
            (d[7] = t),
            (d[8] = n),
            (d[9] = l))
          : (l = d[9]))
      let h = l
      return (
        d[10] !== e || d[11] !== h
          ? ((s = (t) => (0, a.jsx)(e8, { owner: h, children: e.children(t) })), (d[10] = e), (d[11] = h), (d[12] = s))
          : (s = d[12]),
        d[13] !== e || d[14] !== s
          ? ((o = (0, a.jsx)(te, { ...e, cwd: e.cwd, children: s })), (d[13] = e), (d[14] = s), (d[15] = o))
          : (o = d[15]),
        d[16] !== e.interactionOwner || d[17] !== o
          ? ((c = (0, a.jsx)(e8, { owner: e.interactionOwner, children: o })),
            (d[16] = e.interactionOwner),
            (d[17] = o),
            (d[18] = c))
          : (c = d[18]),
        c
      )
    }
    function e8(e) {
      let t,
        n,
        l,
        s,
        o,
        c,
        d,
        u,
        f,
        h = (0, i.c)(19),
        { owner: m, children: p } = e,
        g = (0, r.gh)(j.GD)
      if (null == m || (m.clientThreadId === g.value.clientThreadId && m.routeKey === (0, j.hf)(g.value))) return p
      if (h[0] !== m || h[1] !== g) {
        d = Symbol.for("react.early_return_sentinel")
        e: {
          let e = (0, e0.X)(g, m)
          if (null == e) {
            d = null
            break e
          }
          ;((n = r.Ui), (o = eQ.l7), (c = e.getOwnValue(eQ.l7)), (t = r.Ui), (l = j.GD), (s = e.getOwnValue(j.GD)))
        }
        ;((h[0] = m), (h[1] = g), (h[2] = t), (h[3] = n), (h[4] = l), (h[5] = s), (h[6] = o), (h[7] = c), (h[8] = d))
      } else ((t = h[2]), (n = h[3]), (l = h[4]), (s = h[5]), (o = h[6]), (c = h[7]), (d = h[8]))
      return d !== Symbol.for("react.early_return_sentinel")
        ? d
        : (h[9] !== t || h[10] !== p || h[11] !== l || h[12] !== s
            ? ((u = (0, a.jsx)(t, { scope: l, value: s, children: p })),
              (h[9] = t),
              (h[10] = p),
              (h[11] = l),
              (h[12] = s),
              (h[13] = u))
            : (u = h[13]),
          h[14] !== n || h[15] !== o || h[16] !== c || h[17] !== u
            ? ((f = (0, a.jsx)(n, { scope: o, value: c, children: u })),
              (h[14] = n),
              (h[15] = o),
              (h[16] = c),
              (h[17] = u),
              (h[18] = f))
            : (f = h[18]),
          f)
    }
    function te(e) {
      let t,
        n,
        s,
        d,
        f,
        h,
        m,
        p,
        g,
        v,
        x,
        y,
        w,
        b,
        C,
        S,
        k,
        M,
        A,
        I,
        R = (0, i.c)(74),
        {
          children: D,
          cwd: L,
          diffFilter: U,
          hostConfig: N,
          gitPath: _,
          isDeleted: T,
          interactionOwner: P,
          open: O,
          path: F,
          snapshotGeneration: G,
          workspaceRoot: z,
        } = e,
        B = (0, r.gh)(j.GD),
        q = (0, c.L7)((0, o.WT)(e7.xw, "changes")),
        $ = (0, r._U)(q ? e7.N_ : void 0, N.id)?.data?.includes((0, eJ.c)(F)) === !0,
        V = (0, l.useContext)(u.Gc),
        W = (0, l.useRef)(null),
        [K, Q] = (0, l.useState)(!1),
        Z = $ && K && V && O,
        [H, J] = (0, l.useState)(null),
        X = (0, l.useRef)(null),
        Y = !T && ("branch" === U || "unstaged" === U || "uncommitted" === U)
      ;(R[0] !== $
        ? ((t = () => {
            let e = W.current
            if (!$ || null == e) return
            let t = new IntersectionObserver(
              (e) => {
                Q(e.some(ta))
              },
              { rootMargin: "300px 0px" },
            )
            return (t.observe(e), () => t.disconnect())
          }),
          (n = [$]),
          (R[0] = $),
          (R[1] = t),
          (R[2] = n))
        : ((t = R[1]), (n = R[2])),
        (0, l.useEffect)(t, n),
        R[3] !== L || R[4] !== _ || R[5] !== N || R[6] !== F || R[7] !== G
          ? ((s = { cwd: L, hostConfig: N, gitPath: _, path: F, snapshotGeneration: G }),
            (R[3] = L),
            (R[4] = _),
            (R[5] = N),
            (R[6] = F),
            (R[7] = G),
            (R[8] = s))
          : (s = R[8]))
      let ee = Z && Y
      R[9] !== ee ? ((d = { enabled: ee }), (R[9] = ee), (R[10] = d)) : (d = R[10])
      let { data: et, isError: en } = (0, r._U)(e4, s, d),
        ea = en ? null : et,
        ei = Z && Y && null != ea
      R[11] !== ea ? ((f = ea?.join("") ?? ""), (R[11] = ea), (R[12] = f)) : (f = R[12])
      let er = N.id
      ;(R[13] !== F ? ((h = (0, eJ.c)(F)), (R[13] = F), (R[14] = h)) : (h = R[14]),
        R[15] !== L || R[16] !== F ? ((m = (0, E.b0)(L, F)), (R[15] = L), (R[16] = F), (R[17] = m)) : (m = R[17]),
        R[18] !== N.id || R[19] !== f || R[20] !== h || R[21] !== m || R[22] !== z
          ? ((p = { contents: f, hostId: er, languageId: h, path: m, workspaceRoot: z }),
            (R[18] = N.id),
            (R[19] = f),
            (R[20] = h),
            (R[21] = m),
            (R[22] = z),
            (R[23] = p))
          : (p = R[23]))
      let el = p,
        es = (0, r._U)(eZ.Kx, eH.my.DIFF) ? "right" : void 0
      R[24] !== Y || R[25] !== ea
        ? ((g = function (e) {
            let t = e5(e, Y, ea)
            return "previous" === t ? null : t
          }),
          (R[24] = Y),
          (R[25] = ea),
          (R[26] = g))
        : (g = R[26])
      let eo = g
      R[27] !== Z || R[28] !== eo || R[29] !== H
        ? ((v = Z && H?.isConnected ? eo(H) : null), (R[27] = Z), (R[28] = eo), (R[29] = H), (R[30] = v))
        : (v = R[30])
      let ec = v
      return (
        R[31] !== Z || R[32] !== eo
          ? ((x = Z
              ? function (e) {
                  let t = e.nativeEvent.composedPath().find(tn)
                  J("touch" !== e.pointerType && 0 === e.buttons && null != t && null != eo(t) ? t : null)
                }
              : void 0),
            (R[31] = Z),
            (R[32] = eo),
            (R[33] = x))
          : (x = R[33]),
        R[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = () => J(null)), (w = () => J(null)), (b = () => J(null)), (R[34] = y), (R[35] = w), (R[36] = b))
          : ((y = R[34]), (w = R[35]), (b = R[36])),
        R[37] !== Y || R[38] !== ea
          ? ((C = (e, t) => (null == e5(t, Y, ea) ? (0, e2.G9)(e, t) : null)), (R[37] = Y), (R[38] = ea), (R[39] = C))
          : (C = R[39]),
        R[40] !== L || R[41] !== N.id || R[42] !== B || R[43] !== z
          ? ((S = (e) =>
              (0, eY.openReviewFileSourceTab)(B, e.path, {
                tabLoadStart: (0, eW.wZ)(B, "code_navigation"),
                column: e.range.start.character + 1,
                cwd: L,
                focusLine: !0,
                hostId: N.id,
                line: e.range.start.line + 1,
                resetTabState: !0,
                workspaceRoot: z,
              })),
            (R[40] = L),
            (R[41] = N.id),
            (R[42] = B),
            (R[43] = z),
            (R[44] = S))
          : (S = R[44]),
        R[45] !== D ||
        R[46] !== Y ||
        R[47] !== L ||
        R[48] !== $ ||
        R[49] !== N.id ||
        R[50] !== P ||
        R[51] !== T ||
        R[52] !== el ||
        R[53] !== ea ||
        R[54] !== O ||
        R[55] !== V ||
        R[56] !== K ||
        R[57] !== z
          ? ((k = (e) =>
              $
                ? D({
                    ...e,
                    renderFilename: (e) =>
                      (0, a.jsx)(e8, {
                        owner: P,
                        children: (0, a.jsx)(e6.w$, {
                          cwd: L,
                          diffExpanded: O,
                          hostId: N.id,
                          isActive: K && V && !T,
                          path: el.path,
                          workspaceRoot: z,
                          workspaceRoots: null == z ? void 0 : [z],
                          children: e,
                        }),
                      }),
                    fileOptions: {
                      ...e.fileOptions,
                      onTokenClick: (e, t) => {
                        if (t.metaKey || t.ctrlKey) {
                          let n = e.tokenElement.closest("[data-line]")
                          if (null != n && null != e5(n, Y, ea)) return void t.preventDefault()
                        }
                      },
                    },
                    onContextMenu: (t) => {
                      let n = t.nativeEvent.composedPath().find(tt)
                      ;((X.current = null == n ? null : e5(n, Y, ea)), e.onContextMenu(t))
                    },
                    getContextMenuItems: async () =>
                      null == X.current ? e.getContextMenuItems() : (0, e1.Sj)(ts[X.current]),
                  })
                : D(void 0)),
            (R[45] = D),
            (R[46] = Y),
            (R[47] = L),
            (R[48] = $),
            (R[49] = N.id),
            (R[50] = P),
            (R[51] = T),
            (R[52] = el),
            (R[53] = ea),
            (R[54] = O),
            (R[55] = V),
            (R[56] = K),
            (R[57] = z),
            (R[58] = k))
          : (k = R[58]),
        R[59] !== $ || R[60] !== el || R[61] !== ei || R[62] !== es || R[63] !== C || R[64] !== S || R[65] !== k
          ? ((M = (0, a.jsx)(e3.k, {
              languageConfigured: $,
              isActive: ei,
              languageFile: el,
              panelId: es,
              getTarget: C,
              onOpenLocation: S,
              children: k,
            })),
            (R[59] = $),
            (R[60] = el),
            (R[61] = ei),
            (R[62] = es),
            (R[63] = C),
            (R[64] = S),
            (R[65] = k),
            (R[66] = M))
          : (M = R[66]),
        R[67] !== ec || R[68] !== H
          ? ((A = null != H && null != ec ? (0, a.jsx)(ti, { line: H, reason: ec, onClose: () => J(null) }) : null),
            (R[67] = ec),
            (R[68] = H),
            (R[69] = A))
          : (A = R[69]),
        R[70] !== x || R[71] !== M || R[72] !== A
          ? ((I = (0, a.jsxs)("div", {
              ref: W,
              className: "min-w-0",
              onPointerOver: x,
              onPointerMove: x,
              onPointerLeave: y,
              onPointerDown: w,
              onContextMenu: b,
              children: [M, A],
            })),
            (R[70] = x),
            (R[71] = M),
            (R[72] = A),
            (R[73] = I))
          : (I = R[73]),
        I
      )
    }
    function tt(e) {
      return e instanceof HTMLElement && null != e.dataset.line
    }
    function tn(e) {
      return e instanceof HTMLElement && null != e.dataset.line
    }
    function ta(e) {
      return e.isIntersecting
    }
    function ti(e) {
      let t,
        n,
        r,
        s = (0, i.c)(10),
        { line: o, reason: c, onClose: d } = e,
        [u, f] = (0, l.useState)(null),
        h = (0, l.useEffectEvent)(d)
      return (
        s[0] !== h || s[1] !== o
          ? ((t = () => {
              let e = setTimeout(() => {
                  o.isConnected && f(o)
                }, 400),
                t = () => h(),
                n = new MutationObserver(() => {
                  o.isConnected || h()
                })
              return (
                n.observe(o.getRootNode(), { childList: !0, subtree: !0 }),
                n.observe(o.ownerDocument, { childList: !0, subtree: !0 }),
                o.addEventListener("pointerleave", t),
                window.addEventListener("scroll", t, !0),
                () => {
                  ;(clearTimeout(e),
                    n.disconnect(),
                    o.removeEventListener("pointerleave", t),
                    window.removeEventListener("scroll", t, !0))
                }
              )
            }),
            (s[0] = h),
            (s[1] = o),
            (s[2] = t))
          : (t = s[2]),
        s[3] !== o ? ((n = [o]), (s[3] = o), (s[4] = n)) : (n = s[4]),
        (0, l.useEffect)(t, n),
        s[5] !== o || s[6] !== d || s[7] !== c || s[8] !== u
          ? ((r =
              u === o
                ? (0, a.jsxs)(e$.AM, {
                    open: !0,
                    onOpenChange: d,
                    children: [
                      (0, a.jsx)(e$.dT, { virtualRef: { current: o } }),
                      (0, a.jsx)(e$.hl, {
                        side: "top",
                        size: "content",
                        sideOffset: 4,
                        disablePadding: !0,
                        role: "tooltip",
                        className: "pointer-events-none px-2 py-1 text-xs",
                        onOpenAutoFocus: tl,
                        onCloseAutoFocus: tr,
                        children: (0, a.jsx)("span", {
                          className: "max-w-80",
                          children: (0, a.jsx)(D.A, { ...ts[c] }),
                        }),
                      }),
                    ],
                  })
                : null),
            (s[5] = o),
            (s[6] = d),
            (s[7] = c),
            (s[8] = u),
            (s[9] = r))
          : (r = s[9]),
        r
      )
    }
    function tr(e) {
      return e.preventDefault()
    }
    function tl(e) {
      return e.preventDefault()
    }
    let ts = (0, eq.YK)({
      previous: {
        id: "review.fileLanguage.unavailable.previous",
        defaultMessage: "Code navigation isn\u2019t available for deleted or previous-version lines",
      },
      snapshot: {
        id: "review.fileLanguage.unavailable.snapshot",
        defaultMessage: "Code navigation isn\u2019t available for this snapshot",
      },
      loading: { id: "review.fileLanguage.unavailable.loading", defaultMessage: "Loading the current file\u2026" },
      stale: {
        id: "review.fileLanguage.unavailable.stale",
        defaultMessage: "Refresh the diff to enable code navigation",
      },
    })
    var to = n("fOzV"),
      tc = n("lm8x"),
      td = n("QpPI"),
      tu = n("V7Ds"),
      tf = n("tSvo"),
      th = n("iRMi"),
      tm = n("svjy"),
      tp = n("yGJW")
    function tg(e, t) {
      if (!t) return e
      let n = e
          .find((e) => e.startsWith("--- "))
          ?.slice(4)
          .split("	")[0],
        a = e
          .find((e) => e.startsWith("+++ "))
          ?.slice(4)
          .split("	")[0]
      if (null == n || null == a || n === eE.pP || a === eE.pP) return e
      let i = a.replace(/^("?)b\//, "$1a/")
      return n === i
        ? e
        : e.map((e) => (e.startsWith("diff --git ") ? `diff --git ${i} ${a}` : e.startsWith("--- ") ? `--- ${i}` : e))
    }
    function tv(e, t) {
      let n = e.indexOf("\n@@ ")
      if (-1 === n || !e.startsWith("diff --git a/")) return !0
      let a = e.lastIndexOf("\n", n - 1),
        i = e.slice(a + 1, n)
      return !!(!i.startsWith("+++ b/") || i.includes("	")) || i.slice(6).trim() === t
    }
    function tx(e) {
      return e.endsWith("\n")
        ? e
        : `${e}
`
    }
    function ty(e, t) {
      return null == t || "staged-and-unstaged" === t.target
        ? e
        : e.replace(/\n@@ -(\d+)(,\d+)? \+(\d+)(,\d+)? @@/, (e, n, a = "", i, r = "") => {
            let l = +(",0" !== a),
              s = +(",0" !== r),
              o = t.revert ? Number(i) - s : Number(n) - l
            return `
@@ -${o + l}${a} +${o + s}${r} @@`
          })
    }
    function tw(e, t = e.metadata.hunks, n = !1) {
      let a = [
        tg(
          (function (e) {
            let t = e.metadata.prevName ?? e.metadata.name,
              n = e.oldPath ?? e.metadata.prevName ?? e.metadata.name,
              a = e.newPath ?? e.metadata.name,
              i = [`diff --git a/${t} b/${e.metadata.name}`],
              r = e.metadata.prevObjectId,
              l = e.metadata.newObjectId
            if (n === eE.pP) {
              let t = e.metadata.mode ?? "100644"
              i.push(`new file mode ${t}`)
            } else if (a === eE.pP) {
              let t = e.metadata.prevMode ?? e.metadata.mode ?? "100644"
              i.push(`deleted file mode ${t}`)
            }
            return (
              null != r && null != l && i.push(`index ${r}..${l}`),
              i.push(`--- ${n === eE.pP ? "/dev/null" : `a/${n}`}`, `+++ ${a === eE.pP ? "/dev/null" : `b/${a}`}`),
              i
            )
          })(e),
          n,
        ).join("\n") + "\n",
      ]
      for (let n of t)
        !(function (e, t, n) {
          let { hunkSpecs: a = `@@ -${n.deletionStart},${n.deletionCount} +${n.additionStart},${n.additionCount} @@` } =
            n
          function i(a, i, r) {
            let { additionLines: l, deletionLines: s } = t.metadata,
              o = "-" === a ? s : l,
              c = "-" === a ? n.noEOFCRDeletions : n.noEOFCRAdditions,
              d = i + r
            for (let t = i; t < d; t++) e.push(a + tx(o[t]))
            c && r > 0 && d === o.length && e.push("\\ No newline at end of file\n")
          }
          ;(e.push(tx(a)),
            n.hunkContent.forEach((e) => {
              if ("context" === e.type) return i(" ", e.additionLineIndex, e.lines)
              ;(i("-", e.deletionLineIndex, e.deletions), i("+", e.additionLineIndex, e.additions))
            }))
        })(a, e, n)
      return a.join("")
    }
    function tb(e, t, n, a) {
      var i, r, l, s
      let o, c
      if ("delete" === n.action) {
        let a = e.get(tm.g),
          i = e.get(f.Id)
        "success" === t
          ? i.success(
              a.formatMessage(
                { id: "codex.review.deleteFile.success", defaultMessage: "Deleted {path}" },
                { path: n.path },
              ),
            )
          : i.danger(
              a.formatMessage(
                { id: "codex.review.deleteFile.error", defaultMessage: "Could not delete {path}" },
                { path: n.path },
              ),
              { errorAnalytics: { toastId: "codex.review.deleteFile.error" } },
            )
        return
      }
      "revert" === n.action
        ? (function (e, t, n, a) {
            let i = e.get(tm.g),
              r = e.get(f.Id)
            if ("error" === t && "not-git-repo" === a)
              return r.danger(
                i.formatMessage({
                  id: "codex.review.revert.notGitRepo",
                  defaultMessage: "Revert requires a Git repository",
                }),
                { errorAnalytics: { toastId: "codex.review.revert.notGitRepo" } },
              )
            let l = tj[n.scope ?? "hunk"],
              s = i.formatMessage(l[t], { path: n.path, hunkNumber: (n.hunkIndex ?? 0) + 1 })
            switch (t) {
              case "success":
                r.success(s)
                return
              case "partial-success":
                r.info(s)
                return
              case "error":
                r.danger(s, { errorAnalytics: { toastId: l.error.id } })
                return
            }
          })(e, t, n, a)
        : ((i = e),
          (r = t),
          (l = n.action),
          (s = a),
          (o = i.get(tm.g)),
          (c = i.get(f.Id)),
          "error" === r && "not-git-repo" === s
            ? c.danger(
                o.formatMessage({
                  id: "codex.hunk.patch.notGitRepo",
                  defaultMessage: "This action requires a Git repository",
                }),
                { errorAnalytics: { toastId: "codex.hunk.patch.notGitRepo" } },
              )
            : "success" === r
              ? c.success(
                  "unstage" === l
                    ? o.formatMessage({ id: "codex.hunk.patch.revertSuccess", defaultMessage: "Unstaged successfully" })
                    : o.formatMessage({ id: "codex.hunk.patch.success", defaultMessage: "Staged successfully" }),
                )
              : "error" === r
                ? c.danger(
                    "unstage" === l
                      ? o.formatMessage({ id: "codex.hunk.patch.revertError", defaultMessage: "Failed to unstage" })
                      : o.formatMessage({ id: "codex.hunk.patch.error", defaultMessage: "Failed to stage" }),
                    {
                      description:
                        "index-locked" === s
                          ? o.formatMessage({
                              id: "codex.review.patch.indexLocked",
                              defaultMessage:
                                "Git\u2019s index is locked. Try again after the current Git operation finishes.",
                            })
                          : void 0,
                      errorAnalytics: { toastId: "reviewPatchToasts.showStageOrUnstageToast" },
                    },
                  )
                : c.info(o.formatMessage({ id: "codex.hunk.patch.partialSuccess", defaultMessage: "Partial success" })))
    }
    let tj = {
      section: (0, eq.YK)({
        success: { id: "codex.review.revert.section.success", defaultMessage: "Section reverted" },
        error: { id: "codex.review.revert.section.error", defaultMessage: "Failed to revert section" },
        "partial-success": {
          id: "codex.review.revert.section.partialSuccess",
          defaultMessage: "Section partially reverted",
        },
      }),
      file: (0, eq.YK)({
        success: { id: "codex.review.revert.file.success", defaultMessage: "Reverted {path}" },
        error: { id: "codex.review.revert.file.error", defaultMessage: "Failed to revert {path}" },
        "partial-success": {
          id: "codex.review.revert.file.partialSuccess",
          defaultMessage: "Partially reverted {path}",
        },
      }),
      hunk: (0, eq.YK)({
        success: { id: "codex.review.revert.hunk.success", defaultMessage: "Reverted hunk {hunkNumber} in {path}" },
        error: { id: "codex.review.revert.hunk.error", defaultMessage: "Failed to revert hunk {hunkNumber} in {path}" },
        "partial-success": {
          id: "codex.review.revert.hunk.partialSuccess",
          defaultMessage: "Partially reverted hunk {hunkNumber} in {path}",
        },
      }),
    }
    function tC(e, t, n) {
      ;(0, tp.yy)(e, th.CodexPatchActionResult, { action: t.action, scope: t.scope ?? "hunk", status: n })
    }
    var tS = n("GRTq")
    let tk = (0, r.vP)(j.GD, null),
      tM = (0, r.un)(j.GD, ({ get: e }) => {
        let t = e(tk)?.target
        return null != t && (t.hostId !== e(C.lA).id || t.root !== e(W.YC).data?.root)
      }),
      tA = (0, r.vP)(j.GD, !1),
      tI = (0, r.vP)(j.GD, !1),
      tR = (0, r.vP)(j.GD, !1)
    function tD(e) {
      ;(e.set(tI, !1), tL(e), e.set(tR, !1))
    }
    function tL(e) {
      e.set(tk, null)
    }
    async function tU(e, t) {
      var n
      if (e.get(tA)) return
      let a = e.get(W.l1),
        i = e.get(C.lA),
        r = e.get(W.YC).data
      ;((n = {
        target: null == r || null == a ? null : (0, tf.a)({ hostConfig: i, root: r.root, cwd: (0, eU.DIv)(a) }),
        params: t,
        reviewFiles: (function (e, t) {
          if ("section" !== t.scope) return null
          let n = e.get(W.fU).data
          return (0, W.xt)(n) ? n.files : null
        })(e, t),
        revision: (function (e, t) {
          if ("section" === t.scope) return null
          let n = e.get(W.fU).data
          return (0, W.xt)(n)
            ? (n.files.find((e) => e.path === t.path || e.previousPath === t.path)?.revision ?? null)
            : null
        })(e, t),
      }),
        (e.set(tR, !1), e.set(tk, n), "delete" !== n.params.action && ("revert" !== n.params.action || e.get(tS.JT)))
          ? e.set(tI, !1)
          : e.set(tI, !0),
        e.get(tI) || (await tN(e)))
    }
    async function tN(e) {
      let t = e.get(tk)
      if (null == t) return
      let { params: n, reviewFiles: a, revision: i, target: r } = t,
        l = e.get(M.kZ),
        s = e.get(eu.vL),
        o = e.get(W.fU),
        c = o.data
      if (null == r || ("section" === n.scope ? null == a : null == i) || !t_(c, n, i)) {
        ;(tL(e), tb(e, "error", n), (0, W.FO)(e))
        return
      }
      let d = "section" === n.scope ? null : (0, td.yy)({ gitRoot: r.root, gitPath: n.path })
      ;(tL(e), e.set(tA, !0))
      try {
        let t = null == d ? null : (e.get(W.VV)?.byKey.get(d) ?? null),
          u = null == t || null == d ? null : (e.get(W.sr, (0, W.Rh)(t.changeKind)).data?.get(d) ?? null),
          h = u?.revision === t?.revision && (0, W.xt)(u?.entry) ? u.entry : null,
          m = null == d ? null : e.get(W.Yf, d)
        if (null != d && null == h && null != u && null != m && (m.isPlaceholderData || !(0, W.xt)(m.data))) {
          m = await m.refetch({ cancelRefetch: !1 })
          let t = e.get(W.fU).data
          if (!t_(t, n, i) || m.isPlaceholderData || !(0, W.xt)(m.data)) {
            ;(tb(e, "error", n), (0, W.FO)(e))
            return
          }
        }
        let p = null == d ? null : e.get(ek.$b, d),
          g = h ?? m?.data ?? null,
          v = "section" === n.scope ? a : (0, W.xt)(c) ? c.files : []
        if (null == v) throw Error("Expected reviewed section files")
        ;(await (async function ({
          scope: e,
          repository: { cwd: t, hostConfig: n },
          diffText: a,
          params: i,
          reviewFiles: r,
          refreshPathsFast: l,
          selectedFile: s,
          selectedFileDiffText: o,
          stageFilter: c,
        }) {
          if (!t) return
          let d = s?.diff,
            u = "section" === i.scope
          if (
            u ||
            "delete" === i.action ||
            ("file" === i.scope &&
              ("stage" === i.action ||
                "unstage" === i.action ||
                ("revert" === i.action && "unstaged" === c) ||
                d?.isBinary))
          ) {
            let a = "delete" === i.action ? { ...i, action: "revert" } : i
            try {
              let l = await (0, eX.V)("git").request({
                method: "apply-review-section-changes",
                params: {
                  action: a.action,
                  cwd: t,
                  files: u ? r : r.filter((e) => e.path === i.path),
                  hostConfig: n,
                  operationSource: "review_patch",
                  source: c,
                },
              })
              ;(tb(e, l.status, i, l.errorCode), tC(e, a, l.status))
            } catch {
              ;(tb(e, "error", i), tC(e, a, "error"))
            }
            return
          }
          let h =
            o ??
            (null != d
              ? (function (e) {
                  let { hunks: t, type: n } = e.metadata
                  return 0 === t.length && "new" !== n && "deleted" !== n ? null : tw(e)
                })(d)
              : null) ??
            a
          if (null == h) return
          let m =
              "stage" === i.action
                ? { target: "staged", revert: !1 }
                : "unstage" === i.action
                  ? { target: "staged", revert: !0 }
                  : "unstaged" === c
                    ? { target: "unstaged", revert: !0 }
                    : { target: "staged-and-unstaged", revert: !0 },
            p = (function (e, t, { selectedFile: n, hunkIndex: a, preserveRename: i = !1, behavior: r }) {
              if (0 === e.trim().length) return null
              let l = (function (e, t, n) {
                if (n?.diffText === e && n.diff?.metadata.name === t) {
                  let a = n.diff.rawPatchRange
                  if (null != a) {
                    let n = e.slice(a.start, a.end)
                    if (tv(n, t)) return n
                  }
                }
                for (let n of (function* (e) {
                  let t = 0
                  for (let n of e.matchAll(/\ndiff --git /g))
                    (e.startsWith("diff --git ", t) && (yield e.slice(t, n.index + 1)), (t = n.index + 1))
                  yield e.slice(t)
                })(e))
                  if (tv(n, t) && (0, eP.F)(n).some((e) => e.metadata.name === t)) return n
                return null
              })(e, t, n)
              if (null != l) {
                if (null == a) return tx(l)
                let e = (function (e, t, n) {
                  let a = e.indexOf("\n@@ "),
                    i = a
                  for (let n = 0; n !== t && -1 !== i; n++) i = e.indexOf("\n@@ ", i + 1)
                  if (-1 === i) return null
                  let r = e.indexOf("\n@@ ", i + 1),
                    l = e.slice(i, -1 === r ? void 0 : r + 1)
                  return tx(
                    tg(
                      e
                        .slice(0, a)
                        .split("\n")
                        .filter((e) => /^(?:diff --git|new file mode|deleted file mode|index|---|\+\+\+) /.test(e)),
                      n,
                    ).join("\n") + l,
                  )
                })(l, a, i)
                if (null != e) return ty(e, r)
              }
              let s = (0, eP.F)(l ?? e).find((e) => e.metadata.name === t)
              if (null == s) return null
              if (null == a) return tw(s)
              let o = s.metadata.hunks[a]
              return o ? ty(tw(s, [o], i), r) : null
            })(h, i.path, {
              selectedFile: s,
              hunkIndex: "file" === i.scope ? void 0 : (i.hunkIndex ?? 0),
              preserveRename: "staged" === c,
              behavior: m,
            })
          if (!p) {
            var g, v
            let t, n, a
            return void ((g = e),
            (v = i.scope),
            (t = g.get(tm.g)),
            (n = g.get(f.Id)),
            (a =
              "section" === v
                ? t.formatMessage({
                    id: "codex.section.patch.missing",
                    defaultMessage: "Unable to build patch for this section.",
                    description: "Message displayed when unable to build patch for a section",
                  })
                : "file" === v
                  ? t.formatMessage({
                      id: "codex.file.patch.missing",
                      defaultMessage: "Unable to build patch for this file.",
                      description: "Message displayed when unable to build patch for a file",
                    })
                  : t.formatMessage({
                      id: "codex.hunk.patch.missing",
                      defaultMessage: "Unable to build patch for this hunk.",
                      description: "Message displayed when unable to build patch for a hunk",
                    })),
            n.danger(a, { errorAnalytics: { toastId: "applyReviewPatch.showMissingPatchToast" } }))
          }
          let x = async (e) => {
            let a
            try {
              return (a = await (0, eX.V)("git").request({
                method: "apply-patch",
                params: {
                  cwd: t,
                  diff: p,
                  atomic: !0,
                  hostConfig: n,
                  operationSource: "review_patch",
                  revert: m.revert,
                  target: e,
                },
              }))
            } finally {
              await (async function ({ diff: e, refreshPathsFast: t, result: n }) {
                let a = new Set([...(n?.appliedPaths ?? []), ...(n?.skippedPaths ?? []), ...(n?.conflictedPaths ?? [])])
                if (0 === a.size)
                  for (let t of (function (e) {
                    if (0 === e.trim().length) return []
                    let t = new Set()
                    for (let n of (0, eP.F)(e)) {
                      let e = n.metadata.name
                      e && "/dev/null" !== e && t.add(e)
                      let a = n.metadata.prevName
                      a && "/dev/null" !== a && t.add(a)
                    }
                    return Array.from(t)
                  })(e))
                    a.add(t)
                a.size > 0 && (await t(Array.from(a)))
              })({ diff: p, refreshPathsFast: l, result: a })
            }
          }
          if ("revert" === i.action && "staged" === c) {
            let t = !1
            try {
              let n = await x("staged")
              if ("success" !== n.status) {
                ;(tb(e, n.status, i, n.errorCode), tC(e, i, n.status))
                return
              }
              t = !0
              let a = await x("unstaged"),
                r = "success" === a.status ? "success" : "partial-success"
              ;(tb(e, r, i), tC(e, i, r))
              return
            } catch {
              let n = t ? "partial-success" : "error"
              ;(tb(e, n, i), tC(e, i, n))
              return
            }
          }
          try {
            let t = await x(m.target)
            ;(tb(e, t.status, i, t.errorCode), tC(e, i, t.status))
          } catch {
            ;(tb(e, "error", i), tC(e, i, "error"))
          }
        })({
          scope: e,
          repository: r,
          diffText: s.diffText,
          params: n,
          reviewFiles: v,
          refreshPathsFast: (t) => (0, eu.AQ)(e, t),
          selectedFile: p,
          selectedFileDiffText: (0, W.xt)(g) ? g.diff : null,
          stageFilter: "staged" === l ? "staged" : "unstaged",
        }),
          (0, W.qt)(r.hostConfig) || o.refetch())
      } finally {
        e.set(tA, !1)
      }
    }
    function t_(e, t, n) {
      return (
        "section" === t.scope ||
        (null != n &&
          (0, W.xt)(e) &&
          e.files.some(
            (e) =>
              e.revision === n &&
              ("delete" === t.action
                ? e.path === t.path && "untracked" === e.changeKind
                : e.path === t.path || e.previousPath === t.path),
          ))
      )
    }
    let tT = (0, n("Nwp9").Kn)((e) => e, null),
      tE = "src/codex-review-placeholder.ts",
      tP = `diff --git a/${tE} b/${tE}
--- a/${tE}
+++ b/${tE}
@@ -0,0 +0,0 @@
`
    function tO(e) {
      let t,
        n = (0, i.c)(3),
        r = null == e.fileEntry.summary ? tG : tF
      return (
        n[0] !== r || n[1] !== e ? ((t = (0, a.jsx)(r, { ...e })), (n[0] = r), (n[1] = e), (n[2] = t)) : (t = n[2]),
        t
      )
    }
    function tF(e) {
      let t,
        n = (0, i.c)(3),
        l = (0, r._U)(ek.$b, e.path)
      return (
        n[0] !== l || n[1] !== e
          ? ((t = null == l ? null : (0, a.jsx)(tG, { ...e, fileEntry: l })), (n[0] = l), (n[1] = e), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    let tG = (0, l.memo)(function (e) {
      var t, n, s
      let o,
        c,
        u,
        f,
        m,
        p,
        g,
        v,
        x,
        y,
        w,
        b,
        S,
        k,
        A,
        I,
        R,
        D,
        L,
        U,
        N,
        _,
        T,
        E,
        P,
        O,
        F,
        G,
        z,
        B,
        q,
        $,
        V,
        K,
        Q,
        Z,
        H,
        J,
        X = (0, i.c)(184)
      X[0] !== e
        ? (({
            defaultOpen: c,
            diffMode: u,
            diffRefs: f,
            fileEntry: m,
            interactionOwner: p,
            isCappedMode: g,
            onUncommittedFileMounted: v,
            path: x,
            reviewDiffMetrics: y,
            showReviewGitActions: b,
            showPartialWhileLoadingFullContent: w,
            skipFindHighlight: S,
            ...o
          } = e),
          (X[0] = e),
          (X[1] = o),
          (X[2] = c),
          (X[3] = u),
          (X[4] = f),
          (X[5] = m),
          (X[6] = p),
          (X[7] = g),
          (X[8] = v),
          (X[9] = x),
          (X[10] = y),
          (X[11] = w),
          (X[12] = b),
          (X[13] = S))
        : ((o = X[1]),
          (c = X[2]),
          (u = X[3]),
          (f = X[4]),
          (m = X[5]),
          (p = X[6]),
          (g = X[7]),
          (v = X[8]),
          (x = X[9]),
          (y = X[10]),
          (w = X[11]),
          (b = X[12]),
          (S = X[13]))
      let Y = (0, r.gh)(j.GD),
        ee = (0, d.A)(),
        et = (0, r.Ul)(eu.mh),
        en = (0, r.Ul)(eF.Xi),
        ea = (0, r.Ul)(C.lA),
        ei = (0, r.Ul)(C.threadHostId$)
      ;(X[14] !== et || X[15] !== m.path
        ? ((k = (0, td.FW)(et, m.path)), (X[14] = et), (X[15] = m.path), (X[16] = k))
        : (k = X[16]),
        X[17] !== ei || X[18] !== k
          ? ((A = { hostId: ei, path: k }), (X[17] = ei), (X[18] = k), (X[19] = A))
          : (A = X[19]))
      let er = A,
        el = (0, r._U)(eO.aS, er),
        { openReadOnlyReviewTab: es } = (0, r.Ul)(eO.Lp),
        eo = (0, r.Ul)(j.Rj),
        { routeKind: ec } = Y.value,
        ef = "chatgpt-thread" === ec,
        eh = (0, r.Ul)(M.kZ),
        em = (0, r.Ul)(ed.m6),
        ep = (0, r._U)(tc.DI, m.id)
      X[20] !== ea.id || X[21] !== x
        ? ((t = ea.id),
          (n = x),
          (I = `review-viewed-file-v1:${JSON.stringify([t, n])}`),
          (X[20] = ea.id),
          (X[21] = x),
          (X[22] = I))
        : (I = X[22])
      let eg = I,
        ev = (0, r._U)(tT, eg),
        ex = (0, r.Ul)(tA),
        ey = (0, r.Ul)(h.ls),
        ew = (0, r.Ul)(tS.H1)
      X[23] !== Y.value ? ((R = (0, j.n1)(Y.value)), (X[23] = Y.value), (X[24] = R)) : (R = X[24])
      let eb = R
      X[25] !== x || X[26] !== S
        ? ((D = { path: x, skipFindHighlight: S }), (X[25] = x), (X[26] = S), (X[27] = D))
        : (D = X[27])
      let eC = (0, eN.M)(D)
      X[28] !== m.snapshotGeneration || X[29] !== Y
        ? ((L = () => {
            let e = Y.get(W.fU).data
            return e?.type === "success" ? e.snapshotGeneration : (m?.snapshotGeneration ?? void 0)
          }),
          (X[28] = m.snapshotGeneration),
          (X[29] = Y),
          (X[30] = L))
        : (L = X[30])
      let eS = (0, eB.K)(L)
      X[31] !== f.current || X[32] !== m.id || X[33] !== m.summary || X[34] !== v || X[35] !== Y
        ? ((U = (e) => {
            if (e) {
              ;(f.current.set(m.id, e), null != m.summary && v?.(Y, f.current))
              return
            }
            f.current.delete(m.id)
          }),
          (X[31] = f.current),
          (X[32] = m.id),
          (X[33] = m.summary),
          (X[34] = v),
          (X[35] = Y),
          (X[36] = U))
        : (U = X[36])
      let ek = U
      ;(X[37] !== et ||
      X[38] !== c ||
      X[39] !== eh ||
      X[40] !== f.current ||
      X[41] !== ep ||
      X[42] !== m.diffLoadStatus ||
      X[43] !== m.id ||
      X[44] !== m.snapshotGeneration ||
      X[45] !== m.summary ||
      X[46] !== eS ||
      X[47] !== ea ||
      X[48] !== ew ||
      X[49] !== em ||
      X[50] !== ev
        ? ((N = () => {
            let e = m?.summary,
              t = m?.snapshotGeneration
            if (
              "full" !== em ||
              !ew ||
              m?.diffLoadStatus !== "loading" ||
              null == t ||
              null == et ||
              null == e ||
              (ep ?? c) === !1 ||
              ("branch" === eh && ev === e.revision) ||
              "u" < typeof IntersectionObserver
            )
              return
            let n = f.current.get(m.id)
            if (null == n) return
            let a = new IntersectionObserver(
              (n) => {
                n.some(tz) &&
                  (a.disconnect(),
                  (0, eT.Cz)({
                    hostConfig: ea,
                    nextFallbackToDisk: (0, ez.E)(eh, "branch", "unstaged", "uncommitted"),
                    reviewFile: e,
                    snapshotGeneration: eS() ?? t,
                    workspaceRoot: (0, eU.DIv)(et),
                  }))
              },
              { rootMargin: "300px 0px" },
            )
            return (
              a.observe(n),
              () => {
                a.disconnect()
              }
            )
          }),
          (X[37] = et),
          (X[38] = c),
          (X[39] = eh),
          (X[40] = f.current),
          (X[41] = ep),
          (X[42] = m.diffLoadStatus),
          (X[43] = m.id),
          (X[44] = m.snapshotGeneration),
          (X[45] = m.summary),
          (X[46] = eS),
          (X[47] = ea),
          (X[48] = ew),
          (X[49] = em),
          (X[50] = ev),
          (X[51] = N))
        : (N = X[51]),
        X[52] !== et ||
        X[53] !== c ||
        X[54] !== eh ||
        X[55] !== f ||
        X[56] !== ep ||
        X[57] !== m ||
        X[58] !== eS ||
        X[59] !== ea ||
        X[60] !== ew ||
        X[61] !== em ||
        X[62] !== ev
          ? ((_ = [et, c, eh, f, ep, m, eS, ea, ew, em, ev]),
            (X[52] = et),
            (X[53] = c),
            (X[54] = eh),
            (X[55] = f),
            (X[56] = ep),
            (X[57] = m),
            (X[58] = eS),
            (X[59] = ea),
            (X[60] = ew),
            (X[61] = em),
            (X[62] = ev),
            (X[63] = _))
          : (_ = X[63]),
        (0, l.useEffect)(N, _))
      let eM = m.diffRevision ?? m.viewOnlyRevision,
        eI = eM ?? m.summary?.revision ?? null
      X[64] !== eI || X[65] !== ev
        ? ((T = null != eI && ev === eI), (X[64] = eI), (X[65] = ev), (X[66] = T))
        : (T = X[66])
      let eR = T,
        eD = "branch" === eh && null != eI && (null != eM || eR),
        eq = eD && eR
      X[67] !== ee || X[68] !== eq
        ? ((E = eq
            ? ee.formatMessage({ id: "codex.review.fileDiff.markAsUnviewed", defaultMessage: "Mark as unviewed" })
            : ee.formatMessage({ id: "codex.review.fileDiff.markAsViewed", defaultMessage: "Mark as viewed" })),
          (X[67] = ee),
          (X[68] = eq),
          (X[69] = E))
        : (E = X[69])
      let e$ = E,
        eV = m.summary?.changeKind === "unmerged"
      X[70] !== eh || X[71] !== eV || X[72] !== b
        ? ((P = (0, M.cd)(eh) && !eV && b), (X[70] = eh), (X[71] = eV), (X[72] = b), (X[73] = P))
        : (P = X[73])
      let eW = P
      X[74] !== Y
        ? ((O = (e) => {
            tU(Y, e)
          }),
          (X[74] = Y),
          (X[75] = O))
        : (O = X[75])
      let eK = O
      X[76] !== m || X[77] !== ex || X[78] !== ec
        ? ((s = m),
          (F =
            "chatgpt-thread" !== ec &&
            !ex &&
            s.summary?.changeKind === "untracked" &&
            s.diffRevision === s.summary.revision &&
            s.diff?.isGitlink === !1),
          (X[76] = m),
          (X[77] = ex),
          (X[78] = ec),
          (X[79] = F))
        : (F = X[79])
      let eQ = F
      X[80] !== m || X[81] !== eV || X[82] !== ee
        ? ((G = eV
            ? (function (e) {
                let t = (0, eP.F)(`diff --git a/${tE} b/${tE}
--- a/${tE}
+++ b/${tE}
@@ -0,0 +1 @@
+${e}
`)[0]
                if (null == t) throw Error("Failed to parse merge conflict placeholder review diff")
                return t
              })(ee.formatMessage({ id: "review.fileDiff.mergeConflicts", defaultMessage: "File has merge conflicts" }))
            : (m.diff ??
              (function (e) {
                let t = (0, eP.F)(tP)[0]
                if (null == t) throw Error("Failed to parse placeholder review diff")
                return { ...t, additions: e.summary?.additions ?? 0, deletions: e.summary?.deletions ?? 0 }
              })(m))),
          (X[80] = m),
          (X[81] = eV),
          (X[82] = ee),
          (X[83] = G))
        : (G = X[83])
      let eZ = G,
        eH = ep ?? (c && !eq && "deleted" !== eZ.metadata.type),
        eJ = !eV && "error" === m.diffLoadStatus
      X[84] !== et || X[85] !== x || X[86] !== en
        ? ((z = (0, td.Sj)({ cwd: et, path: x, workspaceRoots: en })),
          (X[84] = et),
          (X[85] = x),
          (X[86] = en),
          (X[87] = z))
        : (z = X[87])
      let eX = z,
        eY = "deleted" === eZ.metadata.type ? (eZ.firstDeletionLine ?? 1) : (eZ.firstAdditionLine ?? 1)
      X[88] !== eZ.oldPath || X[89] !== m.diffBaseRevision || X[90] !== eV
        ? ((B =
            null == m.diffBaseRevision || eV || eZ.oldPath === eE.pP
              ? null
              : { path: eZ.oldPath, revision: m.diffBaseRevision }),
          (X[88] = eZ.oldPath),
          (X[89] = m.diffBaseRevision),
          (X[90] = eV),
          (X[91] = B))
        : (B = X[91])
      let e1 = B,
        e2 = !g
      X[92] !== e2 || X[93] !== f.current || X[94] !== m.id || X[95] !== eI || X[96] !== Y || X[97] !== eg
        ? ((q = function (e) {
            ;(Y.set(tT, eg, e ? eI : null), (0, tc.NX)(Y, m.id, !e))
            let t = f.current.get(m.id)
            e && e2 && null != t && requestAnimationFrame(() => (0, eA.Z0)(t))
          }),
          (X[92] = e2),
          (X[93] = f.current),
          (X[94] = m.id),
          (X[95] = eI),
          (X[96] = Y),
          (X[97] = eg),
          (X[98] = q))
        : (q = X[98])
      let e5 = q
      X[99] !== et ||
      X[100] !== eZ.metadata.type ||
      X[101] !== eh ||
      X[102] !== m.path ||
      X[103] !== eY ||
      X[104] !== ei ||
      X[105] !== p ||
      X[106] !== Y ||
      X[107] !== er ||
      X[108] !== eX ||
      X[109] !== en
        ? (($ = function (e) {
            let t = (0, e0.X)(Y, p)
            if (!(null == t || t.get(j.Rj))) {
              if (t.get(eO.aS, er)) {
                let n = { source: eh, baseBranch: Y.get(W.Jw), commitSha: Y.get(W.Tk) ?? void 0 }
                ;(0, to.f)(t, {
                  ...er,
                  comparisonTarget: n,
                  cwd: null == et ? void 0 : (0, eU.DIv)(et),
                  isDeleted: !(0, ez.E)(eh, "commit", "last-turn") && "deleted" === eZ.metadata.type,
                  line: e,
                  workspaceRoot: eX,
                  workspaceRoots: en,
                })
                return
              }
              t.get(eO.Lp).openReadOnlyReviewTab?.(t, m.path, {
                ...(null == p
                  ? {}
                  : {
                      cwd: null == et ? void 0 : (0, eU.DIv)(et),
                      environmentId: (0, tu.o)(Y, m.path, { hostId: ei }),
                      workspaceRoots: en,
                    }),
                hostId: ei,
                line: e ?? eY,
                resetTabState: !0,
              })
            }
          }),
          (X[99] = et),
          (X[100] = eZ.metadata.type),
          (X[101] = eh),
          (X[102] = m.path),
          (X[103] = eY),
          (X[104] = ei),
          (X[105] = p),
          (X[106] = Y),
          (X[107] = er),
          (X[108] = eX),
          (X[109] = en),
          (X[110] = $))
        : ($ = X[110])
      let e3 = $
      X[111] !== el || X[112] !== ee || X[113] !== eo || X[114] !== e3 || X[115] !== es
        ? ((V =
            !eo && (el || null != es)
              ? {
                  ariaLabel: ee.formatMessage({ id: "review.fileDiff.openInTab.ariaLabel", defaultMessage: "Open in" }),
                  onClick: e3,
                  tooltip: ee.formatMessage({
                    id: "review.fileDiff.openInTab.tooltip",
                    defaultMessage: "Open file in a tab",
                  }),
                }
              : void 0),
          (X[111] = el),
          (X[112] = ee),
          (X[113] = eo),
          (X[114] = e3),
          (X[115] = es),
          (X[116] = V))
        : (V = X[116])
      let e7 = V
      X[117] !== x ? ((K = ej.rW.reviewFile(x)), (X[117] = x), (X[118] = K)) : (K = X[118])
      let e6 = S ? "" : void 0
      X[119] !== et ? ((Q = null != et ? (0, eU.DIv)(et) : null), (X[119] = et), (X[120] = Q)) : (Q = X[120])
      let e4 = "deleted" === eZ.metadata.type,
        e8 = eH && null != m.diff && !eZ.isBinary && !eV,
        te = m.snapshotGeneration ?? void 0
      return (
        X[121] !== eQ ||
        X[122] !== e2 ||
        X[123] !== eD ||
        X[124] !== o ||
        X[125] !== eb ||
        X[126] !== et ||
        X[127] !== eZ ||
        X[128] !== eh ||
        X[129] !== u ||
        X[130] !== f.current ||
        X[131] !== m.canApplyPatchActions ||
        X[132] !== m.diff ||
        X[133] !== m.diffLoadStatus ||
        X[134] !== m.diffRevision ||
        X[135] !== m.displayPath ||
        X[136] !== m.gitPath ||
        X[137] !== m.id ||
        X[138] !== m.path ||
        X[139] !== m.snapshotGeneration ||
        X[140] !== m.summary ||
        X[141] !== eS ||
        X[142] !== eK ||
        X[143] !== eJ ||
        X[144] !== eV ||
        X[145] !== ey ||
        X[146] !== ea ||
        X[147] !== ei ||
        X[148] !== ee ||
        X[149] !== g ||
        X[150] !== ex ||
        X[151] !== ef ||
        X[152] !== eq ||
        X[153] !== eC ||
        X[154] !== eH ||
        X[155] !== e7 ||
        X[156] !== x ||
        X[157] !== y ||
        X[158] !== em ||
        X[159] !== Y ||
        X[160] !== e5 ||
        X[161] !== eW ||
        X[162] !== w ||
        X[163] !== e1 ||
        X[164] !== e$ ||
        X[165] !== eX
          ? ((Z = (e) =>
              (0, a.jsx)(eG.W, {
                languageFeatures: e,
                ...o,
                allowCommentDrafts: o.enableComments && (null == m.summary || m.diffRevision === m.summary.revision),
                conversationId: eb ?? void 0,
                cwd: null != et ? (0, eU.DIv)(et) : null,
                workspaceRoot: eX,
                displayPathOverride: m.displayPath,
                diff: eZ,
                readonlyCommentBase: "uncommitted" === eh ? e1 : void 0,
                expandScope: "review",
                committedMarkdown:
                  "commit" === eh
                    ? {
                        cwd: null != et ? (0, eU.DIv)(et) : null,
                        hostConfig: ea,
                        oid: (0, eT.uc)(m.summary?.revision ?? null)?.nextObjectId ?? eZ.metadata.newObjectId ?? null,
                        path: m.gitPath,
                      }
                    : void 0,
                fullContentNextFallbackToDisk: (0, ez.E)(eh, "branch", "unstaged", "uncommitted", "last-turn"),
                fullContentIgnoreWhitespace: ey,
                reviewPath: x,
                getFullContentSnapshotGeneration: eS,
                fullContentSnapshotGeneration: m.snapshotGeneration ?? void 0,
                headerEndContent: eD
                  ? (0, a.jsx)(eL.m, {
                      content: e$,
                      children: (0, a.jsx)("span", {
                        className: "relative inline-flex items-center",
                        children: (0, a.jsx)(e_.S, {
                          "aria-label": ee.formatMessage(
                            { id: "codex.review.fileDiff.viewedCheckbox", defaultMessage: "{path} viewed" },
                            { path: x },
                          ),
                          checked: eq,
                          variant: "secondary",
                          onCheckedChange: e5,
                        }),
                      }),
                    })
                  : void 0,
                hostConfig: ea,
                hostId: ei,
                hunkActionsVariant: "staged" === eh ? "staged" : "unstaged",
                committedImageRevision: "commit" === eh ? m.diffRevision : void 0,
                openInTab: e7,
                isLoading: !eV && "loading" === m.diffLoadStatus,
                fileActionsDisabled: !m.canApplyPatchActions || ex,
                loadFullContent:
                  "full" === em && !eV && null != m.diff && (null == m.summary || null != m.diffRevision) && !ef,
                showPartialWhileLoadingFullContent: w,
                onHunkAction: eK,
                onDeleteFile: eQ
                  ? () => {
                      tU(Y, { action: "delete", path: m.gitPath, scope: "file" })
                    }
                  : void 0,
                onLoadRetry: m.summary ? () => (0, W.Y_)(Y, x) : void 0,
                onDirectFileToggle: (e) => {
                  !e &&
                    e2 &&
                    requestAnimationFrame(() => {
                      f.current.get(m.id)?.scrollIntoView({ behavior: "auto", block: "nearest" })
                    })
                },
                onOpenChange: (e) => (0, tc.NX)(Y, m.id, e),
                onPostRender: eC,
                metrics: y,
                openFilePathOverride: m.path,
                open: eH,
                showFileActions: eW,
                showHunkActions: eW && m.canApplyPatchActions,
                showLoadError: eJ,
                stickyHeader: !g,
                viewType: u,
              })),
            (X[121] = eQ),
            (X[122] = e2),
            (X[123] = eD),
            (X[124] = o),
            (X[125] = eb),
            (X[126] = et),
            (X[127] = eZ),
            (X[128] = eh),
            (X[129] = u),
            (X[130] = f.current),
            (X[131] = m.canApplyPatchActions),
            (X[132] = m.diff),
            (X[133] = m.diffLoadStatus),
            (X[134] = m.diffRevision),
            (X[135] = m.displayPath),
            (X[136] = m.gitPath),
            (X[137] = m.id),
            (X[138] = m.path),
            (X[139] = m.snapshotGeneration),
            (X[140] = m.summary),
            (X[141] = eS),
            (X[142] = eK),
            (X[143] = eJ),
            (X[144] = eV),
            (X[145] = ey),
            (X[146] = ea),
            (X[147] = ei),
            (X[148] = ee),
            (X[149] = g),
            (X[150] = ex),
            (X[151] = ef),
            (X[152] = eq),
            (X[153] = eC),
            (X[154] = eH),
            (X[155] = e7),
            (X[156] = x),
            (X[157] = y),
            (X[158] = em),
            (X[159] = Y),
            (X[160] = e5),
            (X[161] = eW),
            (X[162] = w),
            (X[163] = e1),
            (X[164] = e$),
            (X[165] = eX),
            (X[166] = Z))
          : (Z = X[166]),
        X[167] !== eh ||
        X[168] !== m.gitPath ||
        X[169] !== m.path ||
        X[170] !== ea ||
        X[171] !== p ||
        X[172] !== Q ||
        X[173] !== e4 ||
        X[174] !== e8 ||
        X[175] !== te ||
        X[176] !== Z ||
        X[177] !== eX
          ? ((H = (0, a.jsx)(e9, {
              interactionOwner: p,
              cwd: Q,
              diffFilter: eh,
              gitPath: m.gitPath,
              hostConfig: ea,
              isDeleted: e4,
              open: e8,
              path: m.path,
              snapshotGeneration: te,
              workspaceRoot: eX,
              children: Z,
            })),
            (X[167] = eh),
            (X[168] = m.gitPath),
            (X[169] = m.path),
            (X[170] = ea),
            (X[171] = p),
            (X[172] = Q),
            (X[173] = e4),
            (X[174] = e8),
            (X[175] = te),
            (X[176] = Z),
            (X[177] = eX),
            (X[178] = H))
          : (H = X[178]),
        X[179] !== ek || X[180] !== K || X[181] !== e6 || X[182] !== H
          ? ((J = (0, a.jsx)("div", { ...K, "data-thread-find-skip": e6, ref: ek, children: H })),
            (X[179] = ek),
            (X[180] = K),
            (X[181] = e6),
            (X[182] = H),
            (X[183] = J))
          : (J = X[183]),
        J
      )
    })
    function tz(e) {
      return e.isIntersecting
    }
    var tB = n("kW2F"),
      tq = n("dNwf"),
      t$ = n("K0l0"),
      tV = n("Eh3w")
    let tW = (0, r.un)(j.GD, ({ get: e }) => {
      let { hasLinguistGeneratedAttributes: t, paths: n } = e(tV.f),
        a = e(tS.RO)
      return { ...(0, t$.P)(e(eM.lN), (e) => e.gitPath, n, a && t), hasLinguistGeneratedAttributes: t }
    })
    function tK(e) {
      let t,
        n,
        l,
        s,
        o,
        c,
        d,
        u = (0, i.c)(33),
        {
          diffRefs: f,
          diffMode: h,
          interactionOwner: m,
          isCappedMode: p,
          onUncommittedFileMounted: g,
          reviewDiffMetrics: v,
          showReviewGitActions: x,
        } = e,
        y = (0, r.gh)(j.GD),
        w = (0, r.Ul)(eM.WV),
        b = (0, r.Ul)(M.kZ),
        C = (0, r.Ul)(tq.vq),
        S = (0, r.Ul)(ek.ix)
      u[0] !== y.value ? ((t = (0, j.n1)(y.value)), (u[0] = y.value), (u[1] = t)) : (t = u[1])
      let k = t,
        A = m?.conversationId ?? void 0
      u[2] !== k ? ((n = k ?? (0, eD.w9)({ entrypoint: "home" })), (u[2] = k), (u[3] = n)) : (n = u[3])
      let I = "last-turn" !== b
      ;(u[4] !== y.value ? ((l = (0, j.Qm)(y.value)), (u[4] = y.value), (u[5] = l)) : (l = u[5]),
        u[6] !== A || u[7] !== n || u[8] !== I || u[9] !== l
          ? ((s = {
              isGitReview: !0,
              ReadonlyComment: eI.X,
              attachmentConversationId: A,
              conversationId: n,
              enablePullRequestComments: I,
              localConversationId: l,
            }),
            (u[6] = A),
            (u[7] = n),
            (u[8] = I),
            (u[9] = l),
            (u[10] = s))
          : (s = u[10]))
      let { commentProps: R } = (0, eR.i)(s),
        D = (0, r.Ul)(tW),
        L = D.entries
      if (p) {
        let e, t
        u[11] !== w || u[12] !== L
          ? ((e = L.find((e) => e.path === w) ?? L[0]), (u[11] = w), (u[12] = L), (u[13] = e))
          : (e = u[13])
        let n = e
        ;(u[14] !== n ? ((t = null == n ? [] : [n]), (u[14] = n), (u[15] = t)) : (t = u[15]), (L = t))
      }
      if (!S) return null
      u[16] !== R ||
      u[17] !== h ||
      u[18] !== f ||
      u[19] !== m ||
      u[20] !== p ||
      u[21] !== D ||
      u[22] !== C ||
      u[23] !== g ||
      u[24] !== v ||
      u[25] !== x
        ? ((o = function (e, t) {
            return (0, a.jsx)(
              tO,
              {
                ...R,
                defaultOpen: t,
                diffMode: h,
                diffRefs: f,
                interactionOwner: m,
                onUncommittedFileMounted: g,
                fileEntry: e,
                isCappedMode: p,
                path: e.path,
                reviewDiffMetrics: v,
                showReviewGitActions: x,
                showPartialWhileLoadingFullContent: !0,
                skipFindHighlight: null != C && !C.has(e.path),
              },
              `${e.id}:${D.isGenerated(e) ? "collapsed" : "open"}`,
            )
          }),
          (u[16] = R),
          (u[17] = h),
          (u[18] = f),
          (u[19] = m),
          (u[20] = p),
          (u[21] = D),
          (u[22] = C),
          (u[23] = g),
          (u[24] = v),
          (u[25] = x),
          (u[26] = o))
        : (o = u[26])
      let U = o
      return (
        u[27] !== D || u[28] !== L ? ((c = { ...D, entries: L }), (u[27] = D), (u[28] = L), (u[29] = c)) : (c = u[29]),
        u[30] !== U || u[31] !== c
          ? ((d = (0, a.jsx)(tB.x, { list: c, children: U })), (u[30] = U), (u[31] = c), (u[32] = d))
          : (d = u[32]),
        d
      )
    }
    function tQ(e) {
      let t,
        n,
        s,
        o,
        c,
        d,
        u,
        f,
        h,
        m = (0, i.c)(29),
        {
          diffMode: p,
          diffRefs: g,
          interactionOwner: v,
          isFileTreeOpen: x,
          isReviewExpanded: y,
          onUncommittedFileMounted: w,
          scrollContainerRef: b,
          setTabState: j,
          tabState: C,
        } = e,
        S = (0, r.Ul)(eM.WV),
        k = (0, r.Ul)(eM.ES),
        M = (0, r.Ul)(ek.rN),
        A = (0, r.Ul)(eu.RT),
        I = (0, r.Ul)(eu.Jl),
        R = I && A ? "actions" : void 0,
        D = (0, l.useRef)(null)
      m[0] !== C ? ((t = () => C), (m[0] = C), (m[1] = t)) : (t = m[1])
      let L = (0, l.useEffectEvent)(t)
      ;(m[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = () => () => {
            D.current = null
          }),
          (s = []),
          (m[2] = n),
          (m[3] = s))
        : ((n = m[2]), (s = m[3])),
        (0, l.useLayoutEffect)(n, s),
        m[4] !== k || m[5] !== L || m[6] !== b
          ? ((o = () => {
              let e = b.current
              if (null == e || D.current === e || ((D.current = e), k)) return
              let { scrollTop: t, scrollAnchor: n } = L()
              if ((null != t && (e.scrollTop = t), null == n || null == e.firstElementChild)) return
              let a = () => {
                ;(0, eA.N8)(e, n)
              }
              a()
              let i = new ResizeObserver(a)
              i.observe(e.firstElementChild)
              let r = e.ownerDocument,
                l = () => {
                  ;(i.disconnect(),
                    r.removeEventListener("pointerdown", l, !0),
                    r.removeEventListener("wheel", l, !0),
                    r.removeEventListener("keydown", l, !0))
                }
              return (
                r.addEventListener("pointerdown", l, !0),
                r.addEventListener("wheel", l, !0),
                r.addEventListener("keydown", l, !0),
                l
              )
            }),
            (m[4] = k),
            (m[5] = L),
            (m[6] = b),
            (m[7] = o))
          : (o = m[7]),
        m[8] !== k || m[9] !== b ? ((c = [k, b]), (m[8] = k), (m[9] = b), (m[10] = c)) : (c = m[10]),
        (0, l.useLayoutEffect)(o, c),
        m[11] !== b || m[12] !== j
          ? ((d = () => {
              let e = b.current
              if (null == e) return
              let t = null,
                n = () => {
                  if (null != t) {
                    let n = (0, eA.r2)(e, t)
                    ;(j((e) => ({ ...e, ...n })), (t = null))
                  }
                },
                a = "onscrollend" in e ? null : eb()(n, 100),
                i = () => {
                  ;((t = e.scrollTop), a?.())
                }
              return (
                e.addEventListener("scroll", i, { passive: !0 }),
                e.addEventListener("scrollend", n),
                () => {
                  ;(e.removeEventListener("scroll", i), e.removeEventListener("scrollend", n), a?.cancel(), n())
                }
              )
            }),
            (u = [b, j]),
            (m[11] = b),
            (m[12] = j),
            (m[13] = d),
            (m[14] = u))
          : ((d = m[13]), (u = m[14])),
        (0, l.useLayoutEffect)(d, u))
      let U = `review-diffs-${x ? "open" : "collapsed"}`,
        N = y ? "composer" : R
      return (
        m[15] !== S || m[16] !== p || m[17] !== g || m[18] !== v || m[19] !== M || m[20] !== w || m[21] !== I
          ? ((f = (e) =>
              M && null == S
                ? (0, a.jsx)(eS.Vb, {})
                : (0, a.jsx)(tK, {
                    diffRefs: g,
                    diffMode: p,
                    interactionOwner: v,
                    onUncommittedFileMounted: w,
                    isCappedMode: M,
                    reviewDiffMetrics: e,
                    showReviewGitActions: I,
                  })),
            (m[15] = S),
            (m[16] = p),
            (m[17] = g),
            (m[18] = v),
            (m[19] = M),
            (m[20] = w),
            (m[21] = I),
            (m[22] = f))
          : (f = m[22]),
        m[23] !== x || m[24] !== b || m[25] !== f || m[26] !== U || m[27] !== N
          ? ((h = (0, a.jsx)(eC.s, {
              id: U,
              ref: b,
              ...ej.rW.reviewScroll,
              "data-thread-find-target": "review",
              bottomInset: N,
              isFileTreeOpen: x,
              children: f,
            })),
            (m[23] = x),
            (m[24] = b),
            (m[25] = f),
            (m[26] = U),
            (m[27] = N),
            (m[28] = h))
          : (h = m[28]),
        h
      )
    }
    var tZ = n("wD9O"),
      tH = n("QxH2"),
      tJ = n("TwSq"),
      tX = n("tgV8"),
      tY = n("oGZp")
    function t0({ diffRefs: e, path: t, scrollContainerRef: n }) {
      return e.current.get(t) ?? (0, eA.W2)(n.current, t)
    }
    function t1({ element: e, scrollContainer: t }) {
      return e.getBoundingClientRect().top - t.getBoundingClientRect().top
    }
    function t2({ diffRefs: e, scrollContainerRef: t }) {
      let n = (0, r.gh)(j.GD),
        i = (0, r.Ul)(eu.mh),
        s = (0, r.Ul)(C.lA),
        o = (0, r.Ul)(eM.lN),
        c = (0, r.Ul)(eM.X4).trim().length > 0,
        d = (0, r.Ul)(ek.rN),
        u = (0, r.Ul)(W.yw),
        f = (0, r.Ul)(W.Jw),
        h = (0, r.Ul)(W.Tk),
        m = (0, r.Ul)(W.OX),
        p = (0, tZ.dz)(),
        { hasUnhandledAttributesFiles: g, isReady: v, paths: x } = (0, r.Ul)(tV.f),
        y = (0, l.useRef)(null),
        w = (0, eB.K)(() => x),
        b = (0, eB.K)((n) => {
          y.current?.()
          let a = (function ({ diffRefs: e, location: t, scrollContainerRef: n, windowZoom: a }) {
            if (t?.domain !== "diff") return null
            let i = n.current,
              r = t0({ diffRefs: e, path: t.path, scrollContainerRef: n })
            if (null == i || null == r) return null
            let l = t1({ element: r, scrollContainer: i })
            return () => {
              let i = n.current,
                r = t0({ diffRefs: e, path: t.path, scrollContainerRef: n })
              if (null == i || null == r) return
              let s = t1({ element: r, scrollContainer: i })
              i.scrollTop += (0, tZ.Ud)(s - l, a)
            }
          })({ diffRefs: e, location: n, scrollContainerRef: t, windowZoom: p })
          y.current = a
            ? (function ({ restoreSearchScroll: e }) {
                let t = 0,
                  n = null,
                  a = !1,
                  i = () => {
                    ;((a = !0), null != n && (window.cancelAnimationFrame(n), (n = null)))
                  }
                return (
                  !(function r() {
                    if (!a) {
                      if ((e(), (t += 1) >= 12)) return void i()
                      n = window.requestAnimationFrame(r)
                    }
                  })(),
                  i
                )
              })({ restoreSearchScroll: a })
            : null
        }),
        S = `review:${m ?? "unavailable"}`,
        k = (0, l.useMemo)(() => {
          var a, i, r
          let l
          return (
            (a = n),
            (i = e),
            (r = t),
            {
              getFileContainer: (l = (e) => t0({ diffRefs: i, path: e, scrollContainerRef: r })),
              scrollToFile: async (e, t) => {
                t?.signal?.aborted ||
                  ((0, eM.u8)(a, e, "find"),
                  await (0, tH.JA)(),
                  t?.signal?.aborted ||
                    (l(e)?.scrollIntoView({ behavior: "auto", block: "center" }), await (0, tH.JA)()))
              },
              scrollToLocation: async (e, t) => {
                if (t?.signal?.aborted || "path" === e.hunkId) return
                let n = l(e.path),
                  a = n?.closest('[data-thread-find-target="review"]')
                if (null == a || null == n) return
                let i = (0, tX.KO)(n, e.lineStart, e.side)
                null != i &&
                  (a.scrollTo({ behavior: "auto", top: Math.max(0, i.top - (a.clientHeight - i.height) / 2) }),
                  await (0, tH.JA)())
              },
            }
          )
        }, [e, t, n]),
        M = (0, l.useMemo)(
          () =>
            (function ({
              contextId: e,
              getFileEntries: t,
              getGeneratedPaths: n,
              preserveScrollBeforeResultClear: a,
              scrollAdapter: i,
            }) {
              return (0, tY.D)({
                contextId: e,
                preserveScrollBeforeResultClear: a,
                scrollAdapter: i,
                getFiles: (e) => {
                  let a = n()
                  return t().flatMap(({ diff: t, gitPath: n, path: i }) => (null == t || a.has(n) ? [] : e(t, i)))
                },
              })
            })({
              contextId: S,
              getFileEntries: () => (0 === o.length ? o : n.get(tq.O2)),
              getGeneratedPaths: w,
              scrollAdapter: k,
              preserveScrollBeforeResultClear: b,
            }),
          [S, k, o, w, b, n],
        ),
        A = (0, l.useMemo)(
          () => ({
            ...M,
            search: async function (e, t) {
              let a = n.get(tq.O2)
              if (
                (function ({
                  cwd: e,
                  fileEntries: t,
                  generatedPathsReady: n,
                  hasUnhandledAttributesFiles: a,
                  isCappedMode: i,
                  repositorySource: r,
                  reviewSummarySource: l,
                }) {
                  return (
                    "cloud" === r ||
                    null == l ||
                    null == e ||
                    (!i && n && !a && t.length > 0 && t.every((e) => "loaded" === e.diffLoadStatus))
                  )
                })({
                  cwd: i,
                  fileEntries: a,
                  generatedPathsReady: v,
                  hasUnhandledAttributesFiles: g,
                  isCappedMode: d,
                  repositorySource: u,
                  reviewSummarySource: m,
                }) ||
                null == i ||
                null == m
              )
                return M.search(e, t)
              let r = await (0, eX.V)("git").request({
                method: "review-search",
                params: {
                  cwd: (0, eU.DIv)(i),
                  hostConfig: s,
                  operationSource: "review_search",
                  includeUntrackedFiles: (0, W.kH)(n),
                  paths: c ? a.map((e) => e.gitPath) : void 0,
                  query: e.query,
                  source: m,
                  ...("branch" === m && null != f ? { baseBranch: f } : {}),
                  ...("commit" === m && null != h ? { commitSha: h } : {}),
                },
                signal: t?.signal,
              })
              if ("error" === r.type)
                return {
                  domain: "diff",
                  contextId: e.contextId,
                  query: e.query.trim(),
                  matches: [],
                  totalMatches: 0,
                  isCapped: !1,
                }
              let l = new Map()
              return (
                a.forEach(({ gitPath: e, path: t }) => l.set(e, t)),
                {
                  domain: "diff",
                  contextId: e.contextId,
                  query: r.query,
                  matches: r.matches.map((t, n) => {
                    let a = l.get(t.path) ?? t.path
                    return {
                      id: `diff:${a}:${t.hunkId}:${t.start}`,
                      ordinal: n + 1,
                      location: {
                        domain: "diff",
                        contextId: e.contextId,
                        path: a,
                        hunkId: t.hunkId,
                        lineStart: t.lineStart,
                        lineEnd: t.lineEnd,
                        side: t.side,
                        start: t.start,
                        end: t.end,
                      },
                    }
                  }),
                  totalMatches: r.totalMatches,
                  isCapped: r.isCapped,
                }
              )
            },
          }),
          [i, f, v, c, g, s, M, d, u, m, n, h],
        )
      return (
        (0, l.useEffect)(
          () => (
            n.set(tJ.YP, A),
            () => {
              n.get(tJ.YP) === A && n.set(tJ.YP, null)
            }
          ),
          [A, n],
        ),
        (0, l.useEffect)(() => {
          var e
          return (
            (e = y),
            () => {
              ;(e.current?.(), (e.current = null))
            }
          )
        }, []),
        (0, a.jsx)(a.Fragment, {})
      )
    }
    function t5(e) {
      let t,
        n,
        s,
        o,
        c,
        d = (0, i.c)(13),
        { diffMode: u, interactionOwner: f, onUncommittedFileMounted: h, setTabState: m, tabState: p } = e,
        g = (0, r.gh)(j.GD)
      d[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Map()), (d[0] = t)) : (t = d[0])
      let v = (0, l.useRef)(t),
        x = (0, l.useRef)(null),
        y = (0, r.Ul)(ey.O_),
        w = (0, r.Ul)(ex.kF)
      return (
        d[1] !== g
          ? ((n = () => (0, eM.CE)(g, x)), (s = [g]), (d[1] = g), (d[2] = n), (d[3] = s))
          : ((n = d[2]), (s = d[3])),
        (0, l.useLayoutEffect)(n, s),
        d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(t2, { diffRefs: v, scrollContainerRef: x })), (d[4] = o))
          : (o = d[4]),
        d[5] !== u || d[6] !== f || d[7] !== y || d[8] !== w || d[9] !== h || d[10] !== m || d[11] !== p
          ? ((c = (0, a.jsxs)(a.Fragment, {
              children: [
                o,
                (0, a.jsx)(tQ, {
                  diffMode: u,
                  diffRefs: v,
                  interactionOwner: f,
                  onUncommittedFileMounted: h,
                  isFileTreeOpen: y,
                  isReviewExpanded: w,
                  scrollContainerRef: x,
                  setTabState: m,
                  tabState: p,
                }),
              ],
            })),
            (d[5] = u),
            (d[6] = f),
            (d[7] = y),
            (d[8] = w),
            (d[9] = h),
            (d[10] = m),
            (d[11] = p),
            (d[12] = c))
          : (c = d[12]),
        c
      )
    }
    var t3 = n("bAhY"),
      t7 = n("zPtR"),
      t6 = n("OSkm"),
      t4 = n("RU3e"),
      t9 = n("gbzJ"),
      t8 = n("aXWg"),
      ne = n("qhKf"),
      nt = n("ReGc")
    let nn = (0, r.un)(j.GD, ({ get: e, scope: t }) => {
        if (!e(t8.s) || !e(t4.$O) || !e(t4.cU) || "uncommitted" !== e(M.kZ) || !e(W.c2)) return null
        let n = e(W.YC).data,
          a = (0, W.tZ)(t, "uncommitted")
        return null == n || null == a
          ? null
          : {
              repository: JSON.stringify((0, ne.xy)(n.commonDir, n.root, e(C.c7))),
              queryKey: JSON.stringify(a.queryKey),
            }
      }),
      na = (0, r.un)(j.GD, ({ get: e }) => {
        let t = e(nn)
        if (null == t) return null
        let { data: n, isError: a, isPlaceholderData: i } = e(W.fU, { enabled: !1 })
        if (a || (null != n && "success" !== n.type)) return null
        let r = i || n?.source !== "uncommitted" ? null : n
        return null == r || r.trackedFilesOnly || null != r.untrackedFilesOmitted || 0 !== r.files.length
          ? { ...t, summary: r }
          : null
      })
    function ni(e, t) {
      try {
        ;(0, tp.yy)(e, t6.CodexPerformanceSpanCompleted, {
          ...("string" == typeof t ? { reason: t } : { ...t, outcome: "files" }),
          spanName: "changes_uncommitted_visibility",
          completedTs: (0, t7.N3)(Date.now()),
          clientPlatform: (0, t9.$M)(),
          appShell: "owl",
          buildNumber: e.get(nt.a).data?.buildNumber ?? void 0,
          samplingRatio: 1,
        })
      } catch {}
    }
    function nr(e) {
      let t,
        n,
        a,
        s = (0, i.c)(6),
        { onPaint: o } = e,
        c = (0, r.gh)(j.GD)
      s[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { enabled: !1 }), (s[0] = t)) : (t = s[0])
      let d = (0, r.Ul)(na, t)
      return (
        s[1] !== o || s[2] !== d || s[3] !== c
          ? ((n = () => {
              if (d?.summary?.trackedFilesOnly && !(d.summary.files.length > 0)) return (0, t3.n)(window, () => o(c, d))
            }),
            (a = [o, d, c]),
            (s[1] = o),
            (s[2] = d),
            (s[3] = c),
            (s[4] = n),
            (s[5] = a))
          : ((n = s[4]), (a = s[5])),
        (0, l.useLayoutEffect)(n, a),
        null
      )
    }
    function nl(e) {
      let t,
        n,
        s,
        o,
        c,
        d = (0, i.c)(38),
        { diffMode: f, interactionOwner: h, setTabState: m, tabState: p } = e,
        g = (0, r.gh)(j.GD),
        v = (0, l.useContext)(u.Gc),
        [x] = (0, l.useState)(ns),
        y = v ? x : null
      ;(d[0] !== g || d[1] !== y
        ? ((t = () => y?.watch(g)), (n = [g, y]), (d[0] = g), (d[1] = y), (d[2] = t), (d[3] = n))
        : ((t = d[2]), (n = d[3])),
        (0, l.useLayoutEffect)(t, n))
      let w = (0, r.Ul)(M.kZ),
        b = (0, r.Ul)(ec.a),
        C = (0, r.Ul)(ed.m6),
        S = (0, r.Ul)(eu.AT),
        k = (0, r.Ul)(eu.gi),
        A = (0, r.Ul)(eu.pC),
        I = (0, r.Ul)(eu.kV),
        R = (0, r.Ul)(eu.z5),
        U = (0, r.Ul)(eu.RT),
        N = (0, r.Ul)(eu.q9),
        _ = (0, r.Ul)(eu._c),
        E = (0, r.Ul)(eu.Jl),
        P = (0, r.Ul)(eu.Vw)
      d[4] !== R || d[5] !== g
        ? ((s = R
            ? (0, a.jsx)(L.$, {
                color: "secondary",
                size: "toolbar",
                onClick: () => (0, M.Om)(g, "branch"),
                children: (0, a.jsx)(D.A, {
                  id: "codex.review.emptyState.viewBranchDiff",
                  defaultMessage: "View branch diff",
                }),
              })
            : null),
          (d[4] = R),
          (d[5] = g),
          (d[6] = s))
        : (s = d[6])
      let O = s
      if (b && "full" !== C && "remote-thread" !== g.value.routeKind) {
        let e
        return (
          d[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(F.A, {
                className: "h-full flex-1",
                title: (0, a.jsx)(D.A, {
                  id: "codex.review.gitDisabled",
                  defaultMessage: "Git-based diffs are disabled",
                }),
              })),
              (d[7] = e))
            : (e = d[7]),
          e
        )
      }
      if (_) {
        let e
        return (
          d[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(T.LoadingPage, {})), (d[8] = e))
            : (e = d[8]),
          e
        )
      }
      if (A) {
        let e
        return (
          d[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(F.A, {
                className: "h-full flex-1",
                title: (0, a.jsx)(D.A, {
                  id: "codex.review.baseBranchRequired.title",
                  defaultMessage: "Choose a base branch",
                }),
                description: (0, a.jsx)(D.A, {
                  id: "codex.review.baseBranchRequired.description",
                  defaultMessage: "Use the branch selector above to compare changes",
                }),
              })),
              (d[9] = e))
            : (e = d[9]),
          e
        )
      }
      if (k || S) {
        let e, t, n, i, r, l
        d[10] !== k
          ? ((e = k
              ? (0, a.jsx)(D.A, { id: "codex.review.gitUnavailable.title", defaultMessage: "Git is unavailable" })
              : (0, a.jsx)(D.A, { id: "codex.review.loadFailed.title", defaultMessage: "Couldn't load changes" })),
            (t = k
              ? (0, a.jsx)(D.A, {
                  id: "codex.review.gitUnavailable.description",
                  defaultMessage: "Check that Git is installed and available in this workspace, then try again",
                })
              : (0, a.jsx)(D.A, {
                  id: "codex.review.loadFailed.description",
                  defaultMessage: "Refresh to try loading the changes again",
                })),
            (d[10] = k),
            (d[11] = e),
            (d[12] = t))
          : ((e = d[11]), (t = d[12]))
        let s = !I
        return (
          d[13] !== g
            ? ((n = () => {
                ;(0, W.wl)(g)
              }),
              (d[13] = g),
              (d[14] = n))
            : (n = d[14]),
          d[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((i = (0, a.jsx)(D.A, { id: "codex.review.loadFailed.retry", defaultMessage: "Retry" })), (d[15] = i))
            : (i = d[15]),
          d[16] !== s || d[17] !== n
            ? ((r = (0, a.jsx)(L.$, { color: "secondary", size: "toolbar", disabled: s, onClick: n, children: i })),
              (d[16] = s),
              (d[17] = n),
              (d[18] = r))
            : (r = d[18]),
          d[19] !== e || d[20] !== t || d[21] !== r
            ? ((l = (0, a.jsx)(F.A, { className: "h-full flex-1", title: e, description: t, actions: r })),
              (d[19] = e),
              (d[20] = t),
              (d[21] = r),
              (d[22] = l))
            : (l = d[22]),
          l
        )
      }
      if (N) {
        let e
        return (
          d[23] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(B, { className: "flex-1" })), (d[23] = e))
            : (e = d[23]),
          e
        )
      }
      if (U || null != P) {
        let e,
          t = y?.fileMounted
        return (
          d[24] !== f || d[25] !== h || d[26] !== m || d[27] !== t || d[28] !== p
            ? ((e = (0, a.jsx)(eo.U, {
                children: (0, a.jsx)(t5, {
                  diffMode: f,
                  interactionOwner: h,
                  onUncommittedFileMounted: t,
                  setTabState: m,
                  tabState: p,
                }),
              })),
              (d[24] = f),
              (d[25] = h),
              (d[26] = m),
              (d[27] = t),
              (d[28] = p),
              (d[29] = e))
            : (e = d[29]),
          e
        )
      }
      if (E) {
        let e,
          t = "staged" === w ? "staged" : "unstaged"
        return (
          d[30] !== O || d[31] !== t
            ? ((e = (0, a.jsx)(ev, { actions: O, stageFilter: t })), (d[30] = O), (d[31] = t), (d[32] = e))
            : (e = d[32]),
          e
        )
      }
      return (
        d[33] !== y
          ? ((o = null == y ? null : (0, a.jsx)(nr, { onPaint: y.emptyPainted })), (d[33] = y), (d[34] = o))
          : (o = d[34]),
        d[35] !== O || d[36] !== o
          ? ((c = (0, a.jsx)(eg, { className: "flex-1", actions: O, emptyTitlePaint: o })),
            (d[35] = O),
            (d[36] = o),
            (d[37] = c))
          : (c = d[37]),
        c
      )
    }
    function ns() {
      let e, t, n, a
      return (
        (e = null),
        (t = null),
        (n = null),
        (a = () => {
          ;((t = null), n?.cancel(), (n = null))
        }),
        {
          watch(n) {
            let i = n.watch(({ get: i }) => {
              let r = i(nn)?.repository ?? null
              if (r !== (e?.repository ?? null)) {
                a()
                let t = (e = null == r ? null : { repository: r, falseEmptyLogged: !1 })
                null != t &&
                  queueMicrotask(() => {
                    e === t && ni(n, "eligible_view")
                  })
              }
              let l = i(na, { enabled: !1 })
              null != t && t.queryKey !== l?.queryKey && a()
            })
            return () => {
              ;(i(), (e = null), a())
            }
          },
          emptyPainted(n, a) {
            let i = n.get(na, { enabled: !1 })
            e?.repository !== a.repository ||
              e.falseEmptyLogged ||
              i !== a ||
              ((e.falseEmptyLogged = !0),
              (t = { queryKey: a.queryKey, time: performance.now(), recoveryCount: n.get(W.Ll) }),
              ni(n, "tracked_only_empty"))
          },
          fileMounted(e, a) {
            let i = t
            if (null != i) {
              if (null != n) {
                n.rows = a
                return
              }
              n = {
                rows: a,
                cancel: (0, t3.n)(window, () => {
                  if (t !== i) return
                  let a = n?.rows.size
                  n = null
                  let r = e.get(na, { enabled: !1 })
                  a &&
                    r?.queryKey === i.queryKey &&
                    r.summary?.files.length &&
                    ((t = null),
                    i.recoveryCount === e.get(W.Ll) &&
                      ni(e, { reason: "automatic_files_painted", durationMs: performance.now() - i.time }))
                }),
              }
            }
          },
        }
      )
    }
    var no = n("U5mJ"),
      nc = n("wHBU"),
      nd = n("iLLc"),
      nu = n("fAUH"),
      nf = n("EjHO"),
      nh = n("fiy3"),
      nm = n("cmks"),
      np = n("AWiL")
    let ng = (0, r.i1)(m.u, (e, { get: t }) => {
      let n = t(np.N, e)
      return {
        target: e,
        headBranch: n.headBranch,
        originUrl: n.originUrl,
        discovery: t(nm.Z, {
          cwd: e.cwd,
          headBranch: n.headBranch,
          hostId: e.hostId,
          operationSource: "local_conversation_git_summary",
          originUrl: n.originUrl,
        }),
      }
    })
    function nv(e) {
      return [e.host, e.owner, e.repo].join("/").toLowerCase()
    }
    let nx = (0, r.i1)(m.u, (e, { get: t }) => {
      if (null == e || e.hostId !== e.hostConfig.id) return null
      let { target: n, headBranch: a, originUrl: i, discovery: r } = t(ng, e)
      if (r?.url == null || r.isPending || r.isError) return null
      let l = {
          cwd: n.cwd,
          hostId: n.hostId,
          headBranch: a,
          originUrl: i,
          operationSource: "local_conversation_git_summary",
        },
        s = t(nf.w, { ...l, url: r.url, includeDetails: !1 }),
        o = s.data
      if (!o?.hasOpenPr || o.headBranch !== a || null == o.headRepository) return null
      let c = t(nd.o, {
        enabled: !0,
        key: "remote.upstream.url",
        lookup: { cwd: n.cwd, hostConfig: e.hostConfig },
        operationSource: l.operationSource,
        retainRepoWatch: !1,
        scope: "local",
        staleTime: P.D.ONE_MINUTE,
      })
      if (!c.isSuccess || c.isPlaceholderData) return null
      let d = (0, eU.tN7)(i ?? "")
      if (null == d) return null
      let u = "github" === s.provider ? t(nu.v$, { ...l, operation: "status" }) : null,
        f = (0, eU.tN7)(c.data ?? ""),
        h = null == c.data || (u?.source === "github-cli" && null == f) ? d : f,
        m = u?.source === "github-connector" ? (0, nu.xt)(d, h) : h,
        p = (0, nh.XT)(r.url)
      return null == m ||
        null == p ||
        nv(o.headRepository) !== nv(d) ||
        nv(m) !== [p.hostname, p.owner, p.repository].join("/").toLowerCase()
        ? null
        : { pullRequestUrl: r.url, originHostId: n.hostId }
    })
    var ny = n("bVeK"),
      nw = n("uiKy"),
      nb = n("g7vY")
    n("G5p6")
    var nj = n("MZ1a"),
      nC = n("WSJD"),
      nS = n("A3UP"),
      nk = n("SJAD")
    function nM() {
      let e,
        t = (0, i.c)(2),
        n = (0, l.useId)()
      return (
        t[0] !== n
          ? ((e = (0, a.jsx)(nk.h, { menuId: n, side: "bottom", renderTrigger: nA })), (t[0] = n), (t[1] = e))
          : (e = t[1]),
        e
      )
    }
    function nA(e, t) {
      return (0, a.jsxs)(nj.DW, {
        ref: e,
        variant: "dropdown",
        children: [
          (0, a.jsx)(D.A, { id: "codex.review.header.git", defaultMessage: "Git" }),
          t ? (0, a.jsx)(Y.y, { className: "icon-xxs" }) : (0, a.jsx)(ny.Awc, {}),
        ],
      })
    }
    let nI = ["branch", "uncommitted"]
    function nR() {
      let e,
        t,
        n,
        l,
        s,
        o,
        c,
        u,
        h,
        m,
        p,
        g,
        v,
        x,
        y,
        w,
        b,
        S,
        A,
        I,
        R,
        D = (0, i.c)(99),
        L = (0, r.gh)(j.GD),
        U = (0, d.A)(),
        N = (0, r._U)(ei.JW, "1689820618"),
        _ = (0, r.Ul)(M.kZ),
        T = (0, r.Ul)(W.mI),
        E = (0, r.Ul)(W.k),
        P = (0, r.Ul)(W.l1),
        O = "local-thread" === L.value.routeKind ? L.value.conversationId : null,
        F = (0, r.Ul)(ed.m6),
        G = (0, r.Ul)(W.RP),
        z = (0, r.Ul)(C.threadHostId$),
        B = (0, r.Ul)(C.lA),
        K = (0, r.Ul)(C.Sc),
        Q = "chatgpt-thread" === L.value.routeKind,
        Z = (0, r.Ul)(j.Rj),
        { data: H, isSuccess: J } = (0, r.Ul)(W.YC),
        X = (0, r.Ul)(W.Np)
      D[0] !== P || D[1] !== B || D[2] !== H || D[3] !== Q || D[4] !== F
        ? ((e =
            Q || null == P || ("full" === F && null == H)
              ? null
              : (0, tf.a)({ hostConfig: B, root: H?.root ?? (0, eU.PUz)(P), cwd: (0, eU.DIv)(P) })),
          (D[0] = P),
          (D[1] = B),
          (D[2] = H),
          (D[3] = Q),
          (D[4] = F),
          (D[5] = e))
        : (e = D[5])
      let Y = e,
        ee = (0, r.Ul)(ex.kF),
        et = (0, r.Ul)(tc.hv)
      D[6] !== L
        ? ((t = (e) => {
            ;(0, tc.js)(L, e)
          }),
          (D[6] = L),
          (D[7] = t))
        : (t = D[7])
      let en = (0, eB.K)(t),
        ea = (0, nw.g)(en, "review")
      D[8] !== ea || D[9] !== et
        ? ((n = () => {
            ea(!et)
          }),
          (D[8] = ea),
          (D[9] = et),
          (D[10] = n))
        : (n = D[10])
      let er = n,
        el = (0, r.Ul)(W.Jw),
        es = (0, r.Ul)(W.Tk),
        eo = (0, r.Ul)(W.OX),
        ec = (0, r.Ul)(eu.y9),
        ef = (0, r.Ul)(eu.DA),
        eh = (0, r.Ul)(eu.kV),
        em = (0, r.Ul)(eu.pC),
        ep = (0, r.Ul)(W.yw),
        eg =
          null != O &&
          !Z &&
          "local" === z &&
          "local" === B.id &&
          "full" === F &&
          J &&
          null != H &&
          ("local" === ep || "worktree" === ep) &&
          ("branch" === eo || "uncommitted" === eo || "staged" === eo || "unstaged" === eo),
        ev = ef && null != eo,
        ey = E.data ?? null,
        ew = (0, r.Ul)(W.gg)
      D[11] !== O || D[12] !== Y || D[13] !== K || D[14] !== F
        ? ((l = null != Y && "full" === F ? { ...Y, hostId: K, conversationId: O } : null),
          (D[11] = O),
          (D[12] = Y),
          (D[13] = K),
          (D[14] = F),
          (D[15] = l))
        : (l = D[15])
      let eb = (0, r._U)(nx, l),
        ej = T.data ?? null,
        eC = (0, W.jR)(ej)
      D[16] !== ej ? ((s = (0, W.o_)(ej)), (D[16] = ej), (D[17] = s)) : (s = D[17])
      let eS = s,
        ek = (0, r.Ul)(W.sw)
      D[18] !== B || D[19] !== ew.isFetching || D[20] !== ew.isLoading
        ? ((o = ew.isLoading || (ew.isFetching && (0, W.qt)(B))),
          (D[18] = B),
          (D[19] = ew.isFetching),
          (D[20] = ew.isLoading),
          (D[21] = o))
        : (o = D[21])
      let eM = o,
        eA = ew.data?.branches.filter((e) => e !== ey),
        eI = null != eC && (eA?.includes(eC) || el === eC) ? eS : eC,
        eR = el === eS ? null : ek,
        eD = N && "cloud" !== ep && "commit" === _ && null != es
      D[22] !== L
        ? ((c = (e) => {
            ;(0, W.Ho)(L, (0, j.n1)(L.value), e)
          }),
          (D[22] = L),
          (D[23] = c))
        : (c = D[23])
      let eL = c
      D[24] !== ef ||
      D[25] !== P ||
      D[26] !== el ||
      D[27] !== B ||
      D[28] !== U ||
      D[29] !== eo ||
      D[30] !== L ||
      D[31] !== es
        ? ((u = function () {
            ef &&
              null != P &&
              null != eo &&
              (async function (
                e,
                {
                  cwd: t,
                  intl: n,
                  reviewSummarySource: a,
                  effectiveBaseBranch: i,
                  selectedCommitSha: r,
                  gitHostConfig: l,
                },
              ) {
                let s = await (0, eX.V)("git")
                  .request({
                    method: "review-patch",
                    params: {
                      cwd: (0, eU.DIv)(t),
                      source: a,
                      operationSource: "review_model",
                      ...("branch" === a && null != i ? { baseBranch: i } : {}),
                      ...("commit" === a && null != r ? { commitSha: r } : {}),
                      hostConfig: l,
                    },
                  })
                  .catch(() => null)
                if (s?.diff.type !== "success")
                  return void e
                    .get(f.Id)
                    .danger(
                      n.formatMessage({
                        id: "codex.review.copyGitApplyCommand.patchError",
                        defaultMessage: "Couldn\u2019t generate git apply command",
                      }),
                      { errorAnalytics: { toastId: "codex.review.copyGitApplyCommand.patchError" } },
                    )
                let o = ` (cd "$(git rev-parse --show-toplevel)" && git apply --3way <<'EOF'
${s.diff.unifiedDiff}
EOF
)`
                ;(await (0, k.lW)(o)) &&
                  e
                    .get(f.Id)
                    .success(
                      n.formatMessage({
                        id: "codex.review.copyGitApplyCommand.toast",
                        defaultMessage: "Copied git apply command to the clipboard",
                      }),
                    )
              })(L, {
                cwd: P,
                intl: U,
                reviewSummarySource: eo,
                effectiveBaseBranch: el,
                selectedCommitSha: es,
                gitHostConfig: B,
              })
          }),
          (D[24] = ef),
          (D[25] = P),
          (D[26] = el),
          (D[27] = B),
          (D[28] = U),
          (D[29] = eo),
          (D[30] = L),
          (D[31] = es),
          (D[32] = u))
        : (u = D[32])
      let eN = u
      D[33] !== L
        ? ((h = () => {
            ;(0, W.wl)(L, { refreshMarkdownPreviews: !0 })
          }),
          (D[33] = L),
          (D[34] = h))
        : (h = D[34])
      let e_ = h,
        eT = Q ? nI : void 0,
        eE = "cloud" === ep ? void 0 : _,
        eP = "last-turn-only" === F
      ;(D[35] !== ep || D[36] !== L
        ? ((m = "cloud" === ep ? void 0 : (e) => (0, M.Om)(L, e)), (D[35] = ep), (D[36] = L), (D[37] = m))
        : (m = D[37]),
        D[38] !== ep || D[39] !== L
          ? ((p =
              "cloud" === ep
                ? void 0
                : (e) => {
                    ;(0, W.uC)(L, e)
                  }),
            (D[38] = ep),
            (D[39] = L),
            (D[40] = p))
          : (p = D[40]),
        D[41] !== P || D[42] !== H?.root || D[43] !== X
          ? ((g =
              X.find((e) => {
                let { root: t } = e
                return t === P
              })?.root ?? H?.root),
            (D[41] = P),
            (D[42] = H?.root),
            (D[43] = X),
            (D[44] = g))
          : (g = D[44]),
        D[45] !== ee ||
        D[46] !== X ||
        D[47] !== ep ||
        D[48] !== ec ||
        D[49] !== eE ||
        D[50] !== eP ||
        D[51] !== m ||
        D[52] !== p ||
        D[53] !== g ||
        D[54] !== eT
          ? ((v = (0, a.jsx)($.h, {
              availableDiffFilters: eT,
              snapshotMetrics: ec,
              diffFilter: eE,
              gitReviewDisabled: eP,
              isReviewExpanded: ee,
              onSelectDiffFilter: m,
              onSelectRepositorySource: p,
              repositories: X,
              reviewSource: ep,
              selectedRepositoryRoot: g,
            })),
            (D[45] = ee),
            (D[46] = X),
            (D[47] = ep),
            (D[48] = ec),
            (D[49] = eE),
            (D[50] = eP),
            (D[51] = m),
            (D[52] = p),
            (D[53] = g),
            (D[54] = eT),
            (D[55] = v))
          : (v = D[55]),
        D[56] !== ew
          ? ((x = () => {
              ew.refetch()
            }),
            (D[56] = ew),
            (D[57] = x))
          : (x = D[57]),
        D[58] !== eA ||
        D[59] !== ey ||
        D[60] !== eS ||
        D[61] !== eI ||
        D[62] !== _ ||
        D[63] !== eL ||
        D[64] !== eM ||
        D[65] !== em ||
        D[66] !== ew.isError ||
        D[67] !== ep ||
        D[68] !== x ||
        D[69] !== eR
          ? ((y = (0, a.jsx)($.q, {
              baseBranchOptions: eA,
              currentBranch: ey,
              defaultTargetBranch: eI,
              defaultTargetRef: eS,
              diffFilter: _,
              isBaseBranchOptionsError: ew.isError,
              isBaseBranchOptionsLoading: eM,
              needsBaseBranch: em,
              onRefetchBaseBranchOptions: x,
              onSelectBaseBranch: eL,
              reviewSource: ep,
              targetBranch: eR,
            })),
            (D[58] = eA),
            (D[59] = ey),
            (D[60] = eS),
            (D[61] = eI),
            (D[62] = _),
            (D[63] = eL),
            (D[64] = eM),
            (D[65] = em),
            (D[66] = ew.isError),
            (D[67] = ep),
            (D[68] = x),
            (D[69] = eR),
            (D[70] = y))
          : (y = D[70]))
      let eO = !ev,
        eF = !eh,
        eG = "full" === F && "cloud" !== ep
      return (
        D[71] !== et || D[72] !== eN || D[73] !== e_ || D[74] !== eO || D[75] !== eF || D[76] !== eG || D[77] !== er
          ? ((w = (0, a.jsx)(V.lF, {
              copyGitApplyCommandDisabled: eO,
              expanded: et,
              onToggleExpanded: er,
              onClickCopyGitApplyCommand: eN,
              onRefreshGitQueries: e_,
              refreshGitQueriesDisabled: eF,
              showCopyGitApplyCommand: !0,
              showRefreshGitQueries: eG,
            })),
            (D[71] = et),
            (D[72] = eN),
            (D[73] = e_),
            (D[74] = eO),
            (D[75] = eF),
            (D[76] = eG),
            (D[77] = er),
            (D[78] = w))
          : (w = D[78]),
        D[79] !== O || D[80] !== G || D[81] !== Y || D[82] !== F || D[83] !== eg
          ? ((b =
              null != Y
                ? (0, a.jsx)(
                    nb.u,
                    {
                      conversationId: O,
                      codexWorktree: G,
                      deferQueries: "last-turn-only" === F,
                      reviewMenu: eg ? (0, a.jsx)(nM, {}) : void 0,
                      surface: "review-toolbar",
                      target: Y,
                    },
                    Y.root,
                  )
                : null),
            (D[79] = O),
            (D[80] = G),
            (D[81] = Y),
            (D[82] = F),
            (D[83] = eg),
            (D[84] = b))
          : (b = D[84]),
        D[85] !== U || D[86] !== eb || D[87] !== L
          ? ((S =
              null == eb
                ? null
                : (0, a.jsxs)(nj.DW, {
                    variant: "primary",
                    onClick: () => (0, nc.C)(L, eb),
                    children: [
                      (0, a.jsx)(ny.ono, { className: "icon-sm" }),
                      U.formatMessage({ id: "codex.review.header.openPullRequest", defaultMessage: "Open PR" }),
                    ],
                  })),
            (D[85] = U),
            (D[86] = eb),
            (D[87] = L),
            (D[88] = S))
          : (S = D[88]),
        D[89] === Symbol.for("react.memo_cache_sentinel") ? ((A = (0, a.jsx)(nD, {})), (D[89] = A)) : (A = D[89]),
        D[90] !== eD ? ((I = eD ? (0, a.jsx)(nC.N, {}) : null), (D[90] = eD), (D[91] = I)) : (I = D[91]),
        D[92] !== v || D[93] !== y || D[94] !== w || D[95] !== b || D[96] !== S || D[97] !== I
          ? ((R = (0, a.jsx)(q.s, {
              sourceControls: v,
              sourceDetails: y,
              actions: w,
              gitActions: b,
              pullRequestAction: S,
              paneControls: A,
              selectedCommitSubject: I,
            })),
            (D[92] = v),
            (D[93] = y),
            (D[94] = w),
            (D[95] = b),
            (D[96] = S),
            (D[97] = I),
            (D[98] = R))
          : (R = D[98]),
        R
      )
    }
    function nD() {
      let e,
        t = (0, i.c)(2),
        { filterGenerated: n } = (0, r.Ul)(tW)
      return (t[0] !== n ? ((e = (0, a.jsx)(nS.B, { hasActiveFilter: n })), (t[0] = n), (t[1] = e)) : (e = t[1]), e)
    }
    var nL = n("MdJ0"),
      nU = n("MM0V"),
      nN = n("UxN3"),
      n_ = n("rA0j"),
      nT = n("rGeA")
    function nE(e) {
      let t,
        n,
        r,
        l,
        s,
        o,
        c,
        u,
        f,
        h = (0, i.c)(22),
        { countUnavailable: m, onNextFile: p, onPreviousFile: g } = e,
        v = void 0 !== m && m,
        x = (0, d.A)()
      ;(h[0] !== v
        ? ((t = (0, a.jsx)("span", {
            className: "select-none",
            children: v
              ? (0, a.jsx)(D.A, {
                  id: "codex.review.largeDiff.countUnavailable",
                  defaultMessage: "Can\u2019t count all changed lines. Showing one file at a time.",
                })
              : (0, a.jsx)(D.A, {
                  id: "codex.review.largeDiff.banner",
                  defaultMessage: "This diff is large, showing one file at a time",
                }),
          })),
          (h[0] = v),
          (h[1] = t))
        : (t = h[1]),
        h[2] !== x
          ? ((n = x.formatMessage({ id: "codex.review.largeDiff.previousFile", defaultMessage: "Previous file" })),
            (h[2] = x),
            (h[3] = n))
          : (n = h[3]))
      let y = null == g
      ;(h[4] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, a.jsx)(nN.bF, {
            "aria-hidden": !0,
            className: "rotate-180",
            asset16: nL.q,
            legacyIcon: n_.A,
            legacyClassName: "icon-2xs",
          })),
          (h[4] = r))
        : (r = h[4]),
        h[5] !== g || h[6] !== n || h[7] !== y
          ? ((l = (0, a.jsx)(L.$, {
              "aria-label": n,
              color: "ghostActive",
              disabled: y,
              onClick: g,
              size: "composerSm",
              uniform: !0,
              children: r,
            })),
            (h[5] = g),
            (h[6] = n),
            (h[7] = y),
            (h[8] = l))
          : (l = h[8]),
        h[9] !== x
          ? ((s = x.formatMessage({ id: "codex.review.largeDiff.nextFile", defaultMessage: "Next file" })),
            (h[9] = x),
            (h[10] = s))
          : (s = h[10]))
      let w = null == p
      return (
        h[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(nN.bF, {
              "aria-hidden": !0,
              asset16: nL.q,
              legacyIcon: n_.A,
              legacyClassName: "icon-2xs",
            })),
            (h[11] = o))
          : (o = h[11]),
        h[12] !== p || h[13] !== s || h[14] !== w
          ? ((c = (0, a.jsx)(L.$, {
              "aria-label": s,
              color: "ghostActive",
              disabled: w,
              onClick: p,
              size: "composerSm",
              uniform: !0,
              children: o,
            })),
            (h[12] = p),
            (h[13] = s),
            (h[14] = w),
            (h[15] = c))
          : (c = h[15]),
        h[16] !== c || h[17] !== l
          ? ((u = (0, a.jsxs)(a.Fragment, { children: [l, c] })), (h[16] = c), (h[17] = l), (h[18] = u))
          : (u = h[18]),
        h[19] !== u || h[20] !== t
          ? ((f = (0, a.jsx)(nU.l, {
              Icon: nT.A,
              ariaLive: "polite",
              role: "status",
              type: "infoAccent",
              content: t,
              customCtas: u,
            })),
            (h[19] = u),
            (h[20] = t),
            (h[21] = f))
          : (f = h[21]),
        f
      )
    }
    var nP = n("fUne"),
      nO = n("mUDD")
    function nF() {
      let e,
        t,
        n,
        l,
        s,
        o,
        c,
        d,
        u,
        f,
        h,
        m,
        p,
        g,
        v,
        x,
        y = (0, i.c)(43),
        w = (0, r.gh)(j.GD),
        b = (0, r.Ul)(tI),
        C = (0, r.Ul)(b ? tk : null),
        S = (0, r.Ul)(tM),
        k = C?.params.action === "delete",
        M = (0, r.Ul)(tR)
      y[0] !== k || y[1] !== C
        ? ((e = k
            ? (0, a.jsx)(D.A, {
                id: "codex.review.deleteFile.confirmationMessage",
                defaultMessage: "This permanently deletes {path} from disk",
                values: { path: C.params.path },
              })
            : (0, a.jsx)(D.A, {
                id: "codex.review.revertDialog.message",
                defaultMessage: "This action removes all of these changes.",
              })),
          (y[0] = k),
          (y[1] = C),
          (y[2] = e))
        : (e = y[2])
      let A = e
      return (
        y[3] !== w
          ? ((t = (e) => {
              e || tD(w)
            }),
            (y[3] = w),
            (y[4] = t))
          : (t = y[4]),
        y[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = { "aria-describedby": void 0 }), (y[5] = n))
          : (n = y[5]),
        y[6] !== w
          ? ((l = (e) => {
              ;(e.preventDefault(),
                (async function (e) {
                  !(e.get(tA) || e.get(tM)) &&
                    (null != e.get(tk) && e.get(tR) && e.set(tS.JT, !0), e.set(tI, !1), e.set(tR, !1), await tN(e))
                })(w))
            }),
            (y[6] = w),
            (y[7] = l))
          : (l = y[7]),
        y[8] !== k
          ? ((s = (0, a.jsx)(nP.L3, {
              children: k
                ? (0, a.jsx)(D.A, {
                    id: "codex.review.deleteFile.confirmationTitle",
                    defaultMessage: "Delete untracked file?",
                  })
                : (0, a.jsx)(D.A, { id: "codex.review.revertDialog.title", defaultMessage: "Revert changes?" }),
            })),
            (y[8] = k),
            (y[9] = s))
          : (s = y[9]),
        y[10] !== S || y[11] !== A
          ? ((o = (0, a.jsx)("span", {
              "aria-live": "polite",
              children: S
                ? (0, a.jsx)(D.A, {
                    id: "codex.review.revertDialog.checkoutChanged",
                    defaultMessage: "You\u2019re viewing a different checkout. Cancel and try again.",
                  })
                : A,
            })),
            (y[10] = S),
            (y[11] = A),
            (y[12] = o))
          : (o = y[12]),
        y[13] !== s || y[14] !== o
          ? ((c = (0, a.jsx)(nO.OO, { children: (0, a.jsx)(nO.c7, { title: s, subtitle: o }) })),
            (y[13] = s),
            (y[14] = o),
            (y[15] = c))
          : (c = y[15]),
        y[16] !== S || y[17] !== k || y[18] !== M || y[19] !== w
          ? ((d = k
              ? null
              : (0, a.jsx)(nO.OO, {
                  children: (0, a.jsxs)("label", {
                    className: "relative flex items-center gap-2 text-default",
                    children: [
                      (0, a.jsx)(e_.S, {
                        disabled: S,
                        checked: M,
                        onCheckedChange: (e) => {
                          w.set(tR, e)
                        },
                      }),
                      (0, a.jsx)(D.A, { id: "codex.review.revertDialog.skip", defaultMessage: "Don't ask again" }),
                    ],
                  }),
                })),
            (y[16] = S),
            (y[17] = k),
            (y[18] = M),
            (y[19] = w),
            (y[20] = d))
          : (d = y[20]),
        y[21] !== w
          ? ((u = () => {
              tD(w)
            }),
            (y[21] = w),
            (y[22] = u))
          : (u = y[22]),
        y[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)(D.A, { id: "codex.review.revertDialog.cancel", defaultMessage: "Cancel" })), (y[23] = f))
          : (f = y[23]),
        y[24] !== u
          ? ((h = (0, a.jsx)(L.$, { color: "ghost", type: "button", onClick: u, children: f })),
            (y[24] = u),
            (y[25] = h))
          : (h = y[25]),
        y[26] !== k
          ? ((m = k
              ? (0, a.jsx)(D.A, { id: "codex.review.deleteFile.confirm", defaultMessage: "Delete" })
              : (0, a.jsx)(D.A, { id: "codex.review.revertDialog.confirm", defaultMessage: "Confirm" })),
            (y[26] = k),
            (y[27] = m))
          : (m = y[27]),
        y[28] !== S || y[29] !== m
          ? ((p = (0, a.jsx)(L.$, { autoFocus: !0, color: "danger", type: "submit", disabled: S, children: m })),
            (y[28] = S),
            (y[29] = m),
            (y[30] = p))
          : (p = y[30]),
        y[31] !== h || y[32] !== p
          ? ((g = (0, a.jsx)(nO.OO, { children: (0, a.jsxs)(nO.Es, { children: [h, p] }) })),
            (y[31] = h),
            (y[32] = p),
            (y[33] = g))
          : (g = y[33]),
        y[34] !== g || y[35] !== l || y[36] !== c || y[37] !== d
          ? ((v = (0, a.jsxs)(nO.R4, { as: "form", onSubmit: l, children: [c, d, g] })),
            (y[34] = g),
            (y[35] = l),
            (y[36] = c),
            (y[37] = d),
            (y[38] = v))
          : (v = y[38]),
        y[39] !== b || y[40] !== t || y[41] !== v
          ? ((x = (0, a.jsx)(nP.lG, { open: b, onOpenChange: t, contentProps: n, children: v })),
            (y[39] = b),
            (y[40] = t),
            (y[41] = v),
            (y[42] = x))
          : (x = y[42]),
        x
      )
    }
    var nG = n("aoPE"),
      nz = n("ho10"),
      nB = n("Q2Qp"),
      nq = n("dN0a")
    function n$(e) {
      let t,
        n,
        r,
        l = (0, i.c)(8),
        { children: s, className: o, style: c } = e
      return (
        l[0] !== o ? ((t = (0, O.A)("pointer-events-none -translate-x-1/2", o)), (l[0] = o), (l[1] = t)) : (t = l[1]),
        l[2] !== s
          ? ((n = (0, a.jsx)("div", {
              className:
                "pointer-events-auto flex items-center justify-center gap-2 rounded-full bg-surface-elevated-secondary px-2 py-1 shadow-lg ring-[0.5px] ring-border",
              children: s,
            })),
            (l[2] = s),
            (l[3] = n))
          : (n = l[3]),
        l[4] !== c || l[5] !== t || l[6] !== n
          ? ((r = (0, a.jsx)("div", { className: t, style: c, children: n })),
            (l[4] = c),
            (l[5] = t),
            (l[6] = n),
            (l[7] = r))
          : (r = l[7]),
        r
      )
    }
    function nV(e) {
      let t,
        n,
        s,
        o = (0, i.c)(8),
        { children: c, expandedActionsPortalTarget: d } = e,
        u = (0, r.Ul)(ex.kF),
        f = (0, l.useContext)(nB.Hi)
      if (null == c) return null
      if (!u) {
        let e
        return (
          o[0] !== c
            ? ((e = (0, a.jsx)(n$, { className: "absolute bottom-[20px] left-1/2 z-30", children: c })),
              (o[0] = c),
              (o[1] = e))
            : (e = o[1]),
          e
        )
      }
      ;(o[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { bottom: `calc(var(${nq.E1}, 0px) + 8px)` }), (o[2] = t))
        : (t = o[2]),
        o[3] !== c
          ? ((n = (0, a.jsx)(n$, { className: "absolute left-1/2 z-40", style: t, children: c })),
            (o[3] = c),
            (o[4] = n))
          : (n = o[4]))
      let h = d ?? f ?? document.body
      return (
        o[5] !== n || o[6] !== h ? ((s = (0, nz.createPortal)(n, h)), (o[5] = n), (o[6] = h), (o[7] = s)) : (s = o[7]),
        s
      )
    }
    var nW = n("ZIeY"),
      nK = n("N7Zy"),
      nQ = n("nGRg"),
      nZ = n("a5Mk"),
      nH = n("X0zP"),
      nJ = n("Equ9")
    function nX() {
      let e,
        t,
        n,
        l,
        s,
        o,
        c = (0, i.c)(19),
        d = (0, r.gh)(j.GD),
        u = (0, r.Ul)(M.kZ),
        f = (0, r.Ul)(eu.RT),
        h = (0, r.Ul)(tA),
        m = (0, r.Ul)(W._8),
        p = (0, r.Ul)(W.fU)
      if (!(0, r.Ul)(eu.Jl) || !(0, M.cd)(u) || !f) return null
      let g = "staged" === u,
        v = h || m || p.isFetching || p.isError
      return (
        c[0] !== v || c[1] !== g || c[2] !== d
          ? ((e = g
              ? null
              : (0, a.jsxs)(L.$, {
                  className: "min-w-0 gap-2",
                  color: "ghostTertiary",
                  disabled: v,
                  onClick: (e) => {
                    ;(e.stopPropagation(), tU(d, { action: "revert", path: "", scope: "section" }))
                  },
                  children: [
                    (0, a.jsx)(nN.bF, {
                      "aria-hidden": !1,
                      legacyIcon: nJ.A,
                      asset16: nW.K,
                      legacyClassName: "icon-2xs",
                    }),
                    (0, a.jsx)("span", {
                      className: "min-w-0 truncate",
                      children: (0, a.jsx)(D.A, {
                        id: "diff.actionButton.revertSectionLabel",
                        defaultMessage: "Revert all",
                      }),
                    }),
                  ],
                })),
            (c[0] = v),
            (c[1] = g),
            (c[2] = d),
            (c[3] = e))
          : (e = c[3]),
        c[4] !== g || c[5] !== d
          ? ((t = (e) => {
              ;(e.stopPropagation(), tU(d, { action: g ? "unstage" : "stage", path: "", scope: "section" }))
            }),
            (c[4] = g),
            (c[5] = d),
            (c[6] = t))
          : (t = c[6]),
        c[7] !== g
          ? ((n = g
              ? (0, a.jsx)(nN.bF, { "aria-hidden": !1, legacyIcon: nZ.A, asset16: nK.M, legacyClassName: "icon-2xs" })
              : (0, a.jsx)(nN.bF, { "aria-hidden": !1, legacyIcon: nH.A, asset16: nQ.f, legacyClassName: "icon-2xs" })),
            (c[7] = g),
            (c[8] = n))
          : (n = c[8]),
        c[9] !== g
          ? ((l = (0, a.jsx)("span", {
              className: "min-w-0 truncate",
              children: g
                ? (0, a.jsx)(D.A, { id: "diff.actionButton.unstageSectionLabel", defaultMessage: "Unstage all" })
                : (0, a.jsx)(D.A, { id: "diff.actionButton.stageSectionLabel", defaultMessage: "Stage all" }),
            })),
            (c[9] = g),
            (c[10] = l))
          : (l = c[10]),
        c[11] !== v || c[12] !== t || c[13] !== n || c[14] !== l
          ? ((s = (0, a.jsxs)(L.$, {
              className: "min-w-0 gap-2",
              color: "ghostTertiary",
              disabled: v,
              onClick: t,
              children: [n, l],
            })),
            (c[11] = v),
            (c[12] = t),
            (c[13] = n),
            (c[14] = l),
            (c[15] = s))
          : (s = c[15]),
        c[16] !== e || c[17] !== s
          ? ((o = (0, a.jsxs)("div", { className: "flex items-center gap-2", children: [e, s] })),
            (c[16] = e),
            (c[17] = s),
            (c[18] = o))
          : (o = c[18]),
        o
      )
    }
    function nY(e) {
      let t,
        n,
        l = (0, i.c)(3),
        { expandedActionsPortalTarget: s } = e,
        o = (0, r.Ul)(eu.RT)
      return (0, r.Ul)(eu.Jl) && o
        ? (l[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(nX, {})), (l[0] = t)) : (t = l[0]),
          l[1] !== s
            ? ((n = (0, a.jsx)(nV, { expandedActionsPortalTarget: s, children: t })), (l[1] = s), (l[2] = n))
            : (n = l[2]),
          n)
        : null
    }
    var n0 = n("hCxS")
    function n1(e) {
      let t,
        n,
        r,
        l,
        s,
        o = (0, i.c)(9),
        { count: c, onCopyCleanupCommand: d, onRefresh: u } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)("span", {
              className: "select-none",
              children: (0, a.jsx)(D.A, {
                id: "codex.review.untrackedFilesOmitted.title",
                defaultMessage: "Showing tracked changes only",
              }),
            })),
            (o[0] = t))
          : (t = o[0]),
        o[1] !== c
          ? ((n = (0, a.jsx)("span", {
              className: "select-none",
              children: (0, a.jsx)(D.A, {
                id: "codex.review.untrackedFilesOmitted.content",
                defaultMessage:
                  "The Changes tab skipped {count, number} untracked files to stay responsive. If these files are generated, clean them up and refresh",
                values: { count: c },
              }),
            })),
            (o[1] = c),
            (o[2] = n))
          : (n = o[2]),
        o[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsx)(D.A, {
              id: "codex.review.untrackedFilesOmitted.copyCleanupCommand",
              defaultMessage: "Copy cleanup command",
            })),
            (o[3] = r))
          : (r = o[3]),
        o[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(D.A, { id: "codex.review.untrackedFilesOmitted.refresh", defaultMessage: "Refresh" })),
            (o[4] = l))
          : (l = o[4]),
        o[5] !== d || o[6] !== u || o[7] !== n
          ? ((s = (0, a.jsx)(nU.l, {
              Icon: n0.A,
              ariaLive: "polite",
              role: "status",
              type: "warning",
              layout: "warningCallout",
              stackOnNarrow: !0,
              title: t,
              content: n,
              onPrimaryCtaClick: d,
              primaryCtaText: r,
              onSecondaryCtaClick: u,
              secondaryCtaText: l,
            })),
            (o[5] = d),
            (o[6] = u),
            (o[7] = n),
            (o[8] = s))
          : (s = o[8]),
        s
      )
    }
    function n2(e) {
      let t,
        n,
        r,
        l = (0, i.c)(7),
        { onRefresh: s, reason: o } = e,
        c = "refresh-failed" === o ? "warning" : "infoAccent"
      return (
        l[0] !== o
          ? ((t = (0, a.jsx)("span", {
              className: "select-none",
              children:
                "refresh-failed" === o
                  ? (0, a.jsx)(D.A, {
                      id: "codex.review.refreshFailed.message",
                      defaultMessage: "Couldn't refresh changes. Showing the previous diff.",
                    })
                  : (0, a.jsx)(D.A, {
                      id: "codex.review.fileWatchLimited.message",
                      defaultMessage: "Some files can't be watched for changes. Refresh to update this view.",
                    }),
            })),
            (l[0] = o),
            (l[1] = t))
          : (t = l[1]),
        l[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(D.A, { id: "codex.review.fileWatchLimited.refresh", defaultMessage: "Refresh" })),
            (l[2] = n))
          : (n = l[2]),
        l[3] !== s || l[4] !== c || l[5] !== t
          ? ((r = (0, a.jsx)(nU.l, {
              ariaLive: "polite",
              role: "status",
              density: "compact",
              type: c,
              content: t,
              onPrimaryCtaClick: s,
              primaryCtaText: n,
            })),
            (l[3] = s),
            (l[4] = c),
            (l[5] = t),
            (l[6] = r))
          : (r = l[6]),
        r
      )
    }
    let n5 = (0, r.un)(
      j.GD,
      ({ get: e }) => "cloud" !== e(W.yw) && e(g, { hostId: e(C.c7), root: e(W.YC).data?.root ?? null }),
    )
    function n3(e) {
      let t,
        n,
        s,
        o,
        c = (0, i.c)(41),
        { expandedActionsPortalTarget: d, interactionOwner: f, renderSlots: m, setTabState: p, tabState: g } = e,
        x = void 0 === d ? null : d,
        y = (0, l.useContext)(u.Gc),
        w = (0, r.Ul)(C.c7),
        b = (0, r.Ul)(h.aS),
        j = (0, r.Ul)(A.td)
      if (((0, S.Zj)(!1), null != j && "kind" in j)) {
        let e
        return (
          c[0] !== j || c[1] !== m
            ? ((e = (0, a.jsx)(J, { ...j, renderSlots: m }, j.attachmentKey)), (c[0] = j), (c[1] = m), (c[2] = e))
            : (e = c[2]),
          e
        )
      }
      if (null != j) {
        let e
        return (
          c[6] !== j.entry || c[7] !== j.request || c[8] !== m
            ? ((e = (0, a.jsx)(el, { request: j.request, entry: j.entry, renderSlots: m })),
              (c[6] = j.entry),
              (c[7] = j.request),
              (c[8] = m),
              (c[9] = e))
            : (e = c[9]),
          e
        )
      }
      if (
        (c[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsxs)("div", {
              className: "pointer-events-none",
              children: [(0, a.jsx)(nR, {}), (0, a.jsx)(n7, {})],
            })),
            (c[10] = t))
          : (t = c[10]),
        c[11] !== b || c[12] !== x || c[13] !== f || c[14] !== m || c[15] !== p || c[16] !== g)
      ) {
        let e, i, r, l, s, o, d
        ;(c[18] !== b || c[19] !== f || c[20] !== p || c[21] !== g
          ? ((e = (0, a.jsx)(nl, { diffMode: b, interactionOwner: f, setTabState: p, tabState: g })),
            (c[18] = b),
            (c[19] = f),
            (c[20] = p),
            (c[21] = g),
            (c[22] = e))
          : (e = c[22]),
          c[23] !== f
            ? ((i = (0, a.jsx)(no.s, { type: "changed-files", interactionOwner: f })), (c[23] = f), (c[24] = i))
            : (i = c[24]),
          c[25] !== e || c[26] !== i
            ? ((r = (0, a.jsxs)("div", { className: "flex h-full min-h-0 max-w-full min-w-0", children: [e, i] })),
              (c[25] = e),
              (c[26] = i),
              (c[27] = r))
            : (r = c[27]),
          c[28] !== x
            ? ((l = (0, a.jsx)(nY, { expandedActionsPortalTarget: x })), (c[28] = x), (c[29] = l))
            : (l = c[29]),
          c[30] === Symbol.for("react.memo_cache_sentinel")
            ? ((s = (0, a.jsx)(nF, {})), (o = (0, a.jsx)(n9, {})), (c[30] = s), (c[31] = o))
            : ((s = c[30]), (o = c[31])),
          c[32] !== r || c[33] !== l
            ? ((d = (0, a.jsxs)("div", {
                className: "relative h-full min-h-0 w-full min-w-0",
                children: [r, l, s, o],
              })),
              (c[32] = r),
              (c[33] = l),
              (c[34] = d))
            : (d = c[34]),
          (n = m({ headerRows: [{ id: "review-controls", divider: !0, height: "content", content: t }], content: d })),
          (c[11] = b),
          (c[12] = x),
          (c[13] = f),
          (c[14] = m),
          (c[15] = p),
          (c[16] = g),
          (c[17] = n))
      } else n = c[17]
      let k = n
      return (
        c[35] !== w || c[36] !== y
          ? ((s = y && (0, v.yL)(w) ? (0, a.jsx)(nG.t, {}) : null), (c[35] = w), (c[36] = y), (c[37] = s))
          : (s = c[37]),
        c[38] !== k || c[39] !== s
          ? ((o = (0, a.jsxs)(a.Fragment, { children: [s, k] })), (c[38] = k), (c[39] = s), (c[40] = o))
          : (o = c[40]),
        o
      )
    }
    function n7() {
      let e,
        t,
        n,
        l,
        s = (0, i.c)(13),
        o = (0, r.gh)(j.GD),
        c = (0, r.Ul)(ek.rN),
        d = (0, r.Ul)(eu.Vw),
        u = (0, r.Ul)(n5),
        f = (0, r.Ul)(eu.Z5)
      if (!c && null == d && !u && !f) {
        let e
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)("div", {})), (s[0] = e)) : (e = s[0]),
          e
        )
      }
      return (
        s[1] !== f || s[2] !== u || s[3] !== o
          ? ((e =
              f || u
                ? (0, a.jsx)(n2, {
                    reason: f ? "refresh-failed" : "watch-limited",
                    onRefresh: () => {
                      ;(0, W.wl)(o)
                    },
                  })
                : null),
            (s[1] = f),
            (s[2] = u),
            (s[3] = o),
            (s[4] = e))
          : (e = s[4]),
        s[5] !== d ? ((t = null != d ? (0, a.jsx)(n4, { count: d.count }) : null), (s[5] = d), (s[6] = t)) : (t = s[6]),
        s[7] !== c ? ((n = c ? (0, a.jsx)(n6, {}) : null), (s[7] = c), (s[8] = n)) : (n = s[8]),
        s[9] !== e || s[10] !== t || s[11] !== n
          ? ((l = (0, a.jsxs)("div", {
              className: "pointer-events-auto flex flex-col gap-2 p-2",
              children: [e, t, n],
            })),
            (s[9] = e),
            (s[10] = t),
            (s[11] = n),
            (s[12] = l))
          : (l = s[12]),
        l
      )
    }
    function n6() {
      let e,
        t,
        n,
        l = (0, i.c)(10),
        s = (0, r.gh)(j.GD),
        { entries: d } = (0, r.Ul)(tW),
        u = (0, c.L7)((0, o.yv)(ek.ag)),
        f = (0, r.Ul)(eM.WV),
        h = Math.max(
          0,
          d.findIndex((e) => {
            let { path: t } = e
            return t === f
          }),
        ),
        m = d[h - 1]?.path,
        p = d[h + 1]?.path,
        g = null == u
      return (
        l[0] !== p || l[1] !== s
          ? ((e = null == p ? void 0 : () => (0, eM.u8)(s, p)), (l[0] = p), (l[1] = s), (l[2] = e))
          : (e = l[2]),
        l[3] !== m || l[4] !== s
          ? ((t = null == m ? void 0 : () => (0, eM.u8)(s, m)), (l[3] = m), (l[4] = s), (l[5] = t))
          : (t = l[5]),
        l[6] !== g || l[7] !== e || l[8] !== t
          ? ((n = (0, a.jsx)(nE, { countUnavailable: g, onNextFile: e, onPreviousFile: t })),
            (l[6] = g),
            (l[7] = e),
            (l[8] = t),
            (l[9] = n))
          : (n = l[9]),
        n
      )
    }
    function n4(e) {
      let t,
        n,
        l,
        s = (0, i.c)(9),
        { count: o } = e,
        c = (0, r.gh)(j.GD),
        u = (0, d.A)()
      return (
        s[0] !== u || s[1] !== c
          ? ((t = (e) => {
              ;(0, k.lW)('cd "$(git rev-parse --show-toplevel)" && git clean -d --interactive', e).then((e) => {
                e &&
                  c
                    .get(f.Id)
                    .success(
                      u.formatMessage({
                        id: "codex.review.untrackedFilesOmitted.copyCleanupCommand.toast",
                        defaultMessage: "Copied interactive cleanup command to the clipboard",
                      }),
                    )
              })
            }),
            (s[0] = u),
            (s[1] = c),
            (s[2] = t))
          : (t = s[2]),
        s[3] !== c
          ? ((n = () => {
              ;(0, W.wl)(c)
            }),
            (s[3] = c),
            (s[4] = n))
          : (n = s[4]),
        s[5] !== o || s[6] !== t || s[7] !== n
          ? ((l = (0, a.jsx)(n1, { count: o, onCopyCleanupCommand: t, onRefresh: n })),
            (s[5] = o),
            (s[6] = t),
            (s[7] = n),
            (s[8] = l))
          : (l = s[8]),
        l
      )
    }
    function n9() {
      let e,
        t,
        n,
        l,
        s = (0, i.c)(17),
        o = (0, r.gh)(j.GD),
        c = (0, r.Ul)(eu.q9),
        d = (0, r.Ul)(eu.gi),
        u = (0, r.Ul)(eu._c),
        f = (0, r.Ul)(W.yw),
        h = (0, r.Ul)(M.kZ),
        m = (0, r.Ul)(ek.ix),
        p = (0, r.Ul)(eM.WV),
        g = (0, r.Ul)(eM.lN)
      s[0] !== p || s[1] !== g
        ? ((e =
            g.find((e) => {
              let { path: t } = e
              return t === p
            })?.path ??
            g[0]?.path ??
            null),
          (s[0] = p),
          (s[1] = g),
          (s[2] = e))
        : (e = s[2])
      let v = e,
        x = !u && !d && !c && null != v
      s[3] !== x ? ((t = { enabled: x }), (s[3] = x), (s[4] = t)) : (t = s[4])
      let y = (0, r._U)(ek.$b, v ?? "", t)
      s[5] !== o.value ? ((n = (0, j.n1)(o.value) ?? o.value.pathname), (s[5] = o.value), (s[6] = n)) : (n = s[6])
      let b = `${n}:${f}:${h}`,
        C = null != v,
        S = x && (!m || y?.diffLoadStatus === "loading"),
        k = x && y?.diffLoadStatus === "error"
      return (
        s[7] !== c ||
        s[8] !== d ||
        s[9] !== u ||
        s[10] !== f ||
        s[11] !== h ||
        s[12] !== b ||
        s[13] !== C ||
        s[14] !== S ||
        s[15] !== k
          ? ((l = (0, a.jsx)(
              w,
              {
                diffTooLarge: c,
                gitUnavailable: d,
                hasPatch: C,
                isLoading: u,
                isPatchLoading: S,
                patchFailed: k,
                repositoryKind: f,
                source: h,
              },
              b,
            )),
            (s[7] = c),
            (s[8] = d),
            (s[9] = u),
            (s[10] = f),
            (s[11] = h),
            (s[12] = b),
            (s[13] = C),
            (s[14] = S),
            (s[15] = k),
            (s[16] = l))
          : (l = s[16]),
        l
      )
    }
    var n8 = n("VFo9"),
      ae = n("uHE8")
    let at = function (e) {
      let t,
        n,
        o,
        c,
        d = (0, i.c)(18),
        { selection: u, owner: f, tabId: h, renderSlots: m, setTabState: p, tabState: g } = e,
        v = void 0 === u ? "changes" : u,
        x = (0, r.gh)(j.GD),
        [y, w] = (0, l.useState)(null)
      d[0] !== y || d[1] !== f || d[2] !== m || d[3] !== x || d[4] !== v || d[5] !== p || d[6] !== h || d[7] !== g
        ? ((t =
            "changes" !== v
              ? (0, a.jsx)(n8.ReviewFileSourceItem, {
                  path: null,
                  ...f?.files,
                  ...v,
                  renderSlots: m,
                  onSelectFile: (e, t) => {
                    ;((0, eY.openSelectedFile)(x, e, { ...v, ...t, ...f?.files, isPreview: !1 }), s.It.closeTab(x, h))
                  },
                })
              : (0, a.jsx)(n3, {
                  expandedActionsPortalTarget: y,
                  interactionOwner:
                    null == f && null == x.value.persistentWorkspace
                      ? void 0
                      : {
                          clientThreadId: x.value.clientThreadId,
                          conversationId: (0, j.n1)(x.value),
                          routeKey: (0, j.hf)(x.value),
                        },
                  renderSlots: m,
                  setTabState: p,
                  tabState: g,
                })),
          (d[0] = y),
          (d[1] = f),
          (d[2] = m),
          (d[3] = x),
          (d[4] = v),
          (d[5] = p),
          (d[6] = h),
          (d[7] = g),
          (d[8] = t))
        : (t = d[8])
      let b = t
      return (
        d[9] !== y
          ? ((n = (e) => {
              null != e && e !== y && w(e)
            }),
            (d[9] = y),
            (d[10] = n))
          : (n = d[10]),
        d[11] !== f || d[12] !== b || d[13] !== x
          ? ((o =
              null == f && null == x.value.persistentWorkspace
                ? b
                : (0, a.jsx)(r.Ui, {
                    scope: eQ.l7,
                    value: f?.thread ?? x.getOwnValue(eQ.l7),
                    children: (0, a.jsx)(r.Ui, {
                      scope: j.GD,
                      value: f?.route ?? x.getOwnValue(j.GD),
                      children: (0, a.jsx)(ae.A, {
                        children: (0, a.jsx)(e0.N, { value: null == f ? null : x, children: b }),
                      }),
                    }),
                  })),
            (d[11] = f),
            (d[12] = b),
            (d[13] = x),
            (d[14] = o))
          : (o = d[14]),
        d[15] !== n || d[16] !== o
          ? ((c = (0, a.jsx)("div", { ref: n, className: "relative h-full min-h-0", children: o })),
            (d[15] = n),
            (d[16] = o),
            (d[17] = c))
          : (c = d[17]),
        c
      )
    }
  },
  hrBt(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("on57"),
      l = n("fo2r"),
      s = n("bVeK"),
      o = n("eGPX")
    n.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            n,
            c = (0, i.c)(5),
            { expanded: d } = e,
            u = !(0, l.Ul)(o.x) && "transition-transform",
            f = d
              ? "rotate-0 opacity-0 group-hover/summary-panel-item:opacity-100 group-focus-visible/summary-panel-item:opacity-100 [@media(hover:none)]:opacity-100"
              : "-rotate-90"
          return (
            c[0] !== u || c[1] !== f ? ((t = (0, r.A)(u, f)), (c[0] = u), (c[1] = f), (c[2] = t)) : (t = c[2]),
            c[3] !== t ? ((n = (0, a.jsx)(s.Aq_, { className: t })), (c[3] = t), (c[4] = n)) : (n = c[4]),
            n
          )
        },
      },
    )
  },
  MIZk(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("JyQW"),
      l = n("on57"),
      s = n("AApV"),
      o = n("Uokk"),
      c = n("ygO2"),
      d = n("ZtSy"),
      u = n("bVeK"),
      f = n("IZV1"),
      h = n("hrBt")
    let m =
        "group group/summary-panel-item relative isolate flex min-h-token-button-composer group-data-[summary-panel-density=compact]/summary-panel:min-h-7 w-full min-w-0 items-center data-[multiline=true]:items-start gap-token-button-composer-gap group-data-[summary-row-density=comfortable]/summary-row-density:gap-2 rounded-sm border-0 bg-transparent px-0 py-1 text-start group-data-[summary-panel-variant=dynamic-isle]/summary-panel:min-h-min group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row group-data-[variant=card]/summary-card:min-h-10 group-data-[variant=card]/summary-card:gap-3 group-data-[variant=card]/summary-card:rounded-none group-data-[variant=card]/summary-card:px-3 group-data-[variant=card]/summary-card:py-2 group-data-[variant=card]/summary-card:after:pointer-events-none group-data-[variant=card]/summary-card:after:absolute group-data-[variant=card]/summary-card:after:end-0 group-data-[variant=card]/summary-card:after:start-10 group-data-[variant=card]/summary-card:after:top-full group-data-[variant=card]/summary-card:after:h-px group-data-[variant=card]/summary-card:after:bg-border",
      p =
        "cursor-interaction before:absolute before:inset-y-0 before:-inset-x-2 before:-z-10 before:rounded-sm before:content-[''] hover:before:bg-secondary-ghost-hover group-data-[variant=card]/summary-card:before:inset-x-0 group-data-[variant=card]/summary-card:before:rounded-none",
      g = { background: p, foreground: "cursor-interaction hover:text-default" },
      v =
        "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
      x =
        "icon-sm flex items-center justify-center browser:group-data-[summary-panel-variant=dynamic-isle]/summary-panel:size-4 [&_svg]:size-full",
      y = {
        "conversation-summary": "text-text/40",
        critical: "text-chart-red",
        default: "text-default",
        muted: "text-secondary",
        tertiary: "text-tertiary",
      },
      w = {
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
      b = {
        intrinsic: null,
        custom: null,
        glyph:
          "icon-sm browser:group-data-[summary-panel-variant=dynamic-isle]/summary-panel:size-4 [&>*]:size-full [&_svg]:size-full",
        preview: null,
        status: "icon-xs [&>*]:size-full [&_svg]:size-full",
        thumbnail: "relative size-12 overflow-hidden rounded-xl bg-surface-secondary text-default",
      },
      j = { critical: "text-chart-red", default: "text-default", muted: "text-tertiary" },
      C = {
        "action-preview":
          "min-w-token-button-composer justify-end overflow-hidden text-sm group-focus-within/summary-panel-item:w-token-button-composer group-hover/summary-panel-item:w-token-button-composer group-has-[[aria-expanded=true]]/summary-panel-item:w-token-button-composer",
        icon: "icon-xs [&>*]:size-full [&_svg]:size-full",
        "section-status":
          "-me-1 w-5 justify-center empty:hidden group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=default]/summary-panel:me-0",
        text: "text-sm",
        thumbnail: "relative size-10 justify-center overflow-hidden rounded-xl bg-surface-secondary",
      }
    function S(e) {
      let t,
        n,
        r,
        s,
        o,
        c,
        d,
        u,
        f,
        h,
        m = (0, i.c)(22)
      m[0] !== e
        ? (({ children: t, className: n, tone: s, truncate: o, variant: c, visibility: d, ...r } = e),
          (m[0] = e),
          (m[1] = t),
          (m[2] = n),
          (m[3] = r),
          (m[4] = s),
          (m[5] = o),
          (m[6] = c),
          (m[7] = d))
        : ((t = m[1]), (n = m[2]), (r = m[3]), (s = m[4]), (o = m[5]), (c = m[6]), (d = m[7]))
      let p = void 0 !== o && o,
        g = void 0 === c ? "text" : c,
        v = void 0 === d ? "always" : d,
        x = p ? "max-w-1/2 min-w-0 shrink" : "shrink-0",
        y = j[void 0 === s ? "muted" : s],
        w = C[g],
        b =
          "interaction" === v &&
          "opacity-0 group-focus-visible/summary-panel-item:opacity-100 group-focus-within/summary-panel-item:opacity-100 group-hover/summary-panel-item:opacity-100 group-aria-expanded/summary-panel-item:opacity-100",
        S =
          "rest" === v &&
          "group-focus-within/summary-panel-item:opacity-0 group-hover/summary-panel-item:opacity-0 group-has-[[aria-expanded=true]]/summary-panel-item:opacity-0"
      return (
        m[8] !== n || m[9] !== x || m[10] !== y || m[11] !== w || m[12] !== b || m[13] !== S
          ? ((u = (0, l.A)(
              "flex items-center group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
              x,
              y,
              w,
              b,
              S,
              n,
            )),
            (m[8] = n),
            (m[9] = x),
            (m[10] = y),
            (m[11] = w),
            (m[12] = b),
            (m[13] = S),
            (m[14] = u))
          : (u = m[14]),
        m[15] !== t || m[16] !== p
          ? ((f = p ? (0, a.jsx)("span", { className: "text-fade-truncate", children: t }) : t),
            (m[15] = t),
            (m[16] = p),
            (m[17] = f))
          : (f = m[17]),
        m[18] !== r || m[19] !== u || m[20] !== f
          ? ((h = (0, a.jsx)("span", {
              ...r,
              className: u,
              "data-slot": "thread-summary-panel-item-meta",
              children: f,
            })),
            (m[18] = r),
            (m[19] = u),
            (m[20] = f),
            (m[21] = h))
          : (h = m[21]),
        h
      )
    }
    function k(e) {
      let t,
        n,
        s,
        o,
        d,
        u,
        f,
        h,
        m,
        p,
        g,
        y,
        w = (0, i.c)(24)
      w[0] !== e
        ? (({
            children: t,
            className: n,
            color: f,
            disableTooltip: s,
            label: o,
            shortcut: u,
            tooltipContent: h,
            ...d
          } = e),
          (w[0] = e),
          (w[1] = t),
          (w[2] = n),
          (w[3] = s),
          (w[4] = o),
          (w[5] = d),
          (w[6] = u),
          (w[7] = f),
          (w[8] = h))
        : ((t = w[1]), (n = w[2]), (s = w[3]), (o = w[4]), (d = w[5]), (u = w[6]), (f = w[7]), (h = w[8]))
      let b = void 0 === f ? "ghost" : f,
        j = void 0 === h ? o : h
      return (
        w[9] !== n ? ((m = (0, l.A)("size-6", v, n)), (w[9] = n), (w[10] = m)) : (m = w[10]),
        w[11] !== t ? ((p = (0, a.jsx)("span", { className: x, children: t })), (w[11] = t), (w[12] = p)) : (p = w[12]),
        w[13] !== b || w[14] !== o || w[15] !== d || w[16] !== m || w[17] !== p
          ? ((g = (0, a.jsx)(c.$, {
              ...d,
              "aria-label": o,
              className: m,
              color: b,
              "data-slot": "thread-summary-panel-icon-button",
              focusRing: "inset",
              size: "icon",
              uniform: !0,
              children: p,
            })),
            (w[13] = b),
            (w[14] = o),
            (w[15] = d),
            (w[16] = m),
            (w[17] = p),
            (w[18] = g))
          : (g = w[18]),
        w[19] !== s || w[20] !== u || w[21] !== g || w[22] !== j
          ? ((y = (0, a.jsx)(r.m, { disabled: s, content: j, shortcut: u, openDelay: 250, children: g })),
            (w[19] = s),
            (w[20] = u),
            (w[21] = g),
            (w[22] = j),
            (w[23] = y))
          : (y = w[23]),
        y
      )
    }
    n.d(
      t,
      {},
      {
        Ck: function (e) {
          let t,
            n,
            r,
            c,
            d,
            f,
            h,
            p,
            x,
            w,
            b,
            j,
            C,
            S,
            k,
            M,
            A = (0, i.c)(36)
          A[0] !== e
            ? (({
                children: t,
                className: n,
                disabled: d,
                interaction: f,
                multiline: h,
                ref: c,
                showChevron: p,
                tone: x,
                type: w,
                unread: b,
                ...r
              } = e),
              (A[0] = e),
              (A[1] = t),
              (A[2] = n),
              (A[3] = r),
              (A[4] = c),
              (A[5] = d),
              (A[6] = f),
              (A[7] = h),
              (A[8] = p),
              (A[9] = x),
              (A[10] = w),
              (A[11] = b))
            : ((t = A[1]),
              (n = A[2]),
              (r = A[3]),
              (c = A[4]),
              (d = A[5]),
              (f = A[6]),
              (h = A[7]),
              (p = A[8]),
              (x = A[9]),
              (w = A[10]),
              (b = A[11]))
          let I = void 0 !== d && d,
            R = void 0 === f ? "background" : f,
            D = void 0 !== h && h,
            L = void 0 === p || p,
            U = void 0 === x ? "default" : x,
            N = void 0 === w ? "button" : w,
            _ = void 0 !== b && b,
            T = (0, s.useId)()
          A[12] !== r || A[13] !== _ || A[14] !== T
            ? ((j = _ ? [r["aria-describedby"], T].filter(Boolean).join(" ") : r["aria-describedby"]),
              (A[12] = r),
              (A[13] = _),
              (A[14] = T),
              (A[15] = j))
            : (j = A[15])
          let E = j,
            P = !I && g[R],
            O = y[U]
          A[16] !== n || A[17] !== O || A[18] !== P
            ? ((C = (0, l.A)(m, P, v, "disabled:cursor-not-allowed disabled:not-aria-busy:text-tertiary", O, n)),
              (A[16] = n),
              (A[17] = O),
              (A[18] = P),
              (A[19] = C))
            : (C = A[19])
          let F = D || void 0
          return (
            A[20] !== _ || A[21] !== T
              ? ((S = _
                  ? (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)("span", {
                          "aria-hidden": !0,
                          className: "h-1.5 w-1.5 shrink-0 rounded-full bg-accent",
                        }),
                        (0, a.jsx)("span", {
                          id: T,
                          className: "sr-only",
                          children: (0, a.jsx)(o.A, { id: "sidebar.navItem.unread", defaultMessage: "Unread updates" }),
                        }),
                      ],
                    })
                  : null),
                (A[20] = _),
                (A[21] = T),
                (A[22] = S))
              : (S = A[22]),
            A[23] !== L
              ? ((k =
                  L &&
                  (0, a.jsx)(u.uM3, {
                    className: "hidden text-tertiary group-data-[variant=card]/summary-card:block",
                  })),
                (A[23] = L),
                (A[24] = k))
              : (k = A[24]),
            A[25] !== t ||
            A[26] !== E ||
            A[27] !== I ||
            A[28] !== r ||
            A[29] !== c ||
            A[30] !== C ||
            A[31] !== F ||
            A[32] !== S ||
            A[33] !== k ||
            A[34] !== N
              ? ((M = (0, a.jsxs)("button", {
                  ...r,
                  "aria-describedby": E,
                  className: C,
                  "data-slot": "thread-summary-panel-item-button",
                  "data-multiline": F,
                  disabled: I,
                  ref: c,
                  type: N,
                  children: [t, S, k],
                })),
                (A[25] = t),
                (A[26] = E),
                (A[27] = I),
                (A[28] = r),
                (A[29] = c),
                (A[30] = C),
                (A[31] = F),
                (A[32] = S),
                (A[33] = k),
                (A[34] = N),
                (A[35] = M))
              : (M = A[35]),
            M
          )
        },
        DZ: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c = (0, i.c)(10)
          return (
            c[0] !== e
              ? (({ children: t, className: n, ...r } = e), (c[0] = e), (c[1] = t), (c[2] = n), (c[3] = r))
              : ((t = c[1]), (n = c[2]), (r = c[3])),
            c[4] !== n ? ((s = (0, l.A)("ms-auto flex items-center gap-0.5", n)), (c[4] = n), (c[5] = s)) : (s = c[5]),
            c[6] !== t || c[7] !== r || c[8] !== s
              ? ((o = (0, a.jsx)("span", {
                  ...r,
                  className: s,
                  "data-slot": "thread-summary-panel-section-actions",
                  children: t,
                })),
                (c[6] = t),
                (c[7] = r),
                (c[8] = s),
                (c[9] = o))
              : (o = c[9]),
            o
          )
        },
        I: function (e) {
          let t,
            n,
            s,
            o,
            c,
            d,
            u,
            f,
            h = (0, i.c)(17)
          return (
            h[0] !== e
              ? (({ children: t, className: n, label: s, ...o } = e),
                (h[0] = e),
                (h[1] = t),
                (h[2] = n),
                (h[3] = s),
                (h[4] = o))
              : ((t = h[1]), (n = h[2]), (s = h[3]), (o = h[4])),
            h[5] !== n
              ? ((c = (0, l.A)(
                  "-me-2 size-token-button-composer flex cursor-interaction items-center justify-center rounded-sm text-tertiary hover:text-default",
                  v,
                  n,
                )),
                (h[5] = n),
                (h[6] = c))
              : (c = h[6]),
            h[7] !== t ? ((d = (0, a.jsx)("span", { className: x, children: t })), (h[7] = t), (h[8] = d)) : (d = h[8]),
            h[9] !== s || h[10] !== o || h[11] !== c || h[12] !== d
              ? ((u = (0, a.jsx)("a", {
                  ...o,
                  "aria-label": s,
                  className: c,
                  "data-slot": "thread-summary-panel-item-action-link",
                  children: d,
                })),
                (h[9] = s),
                (h[10] = o),
                (h[11] = c),
                (h[12] = d),
                (h[13] = u))
              : (u = h[13]),
            h[14] !== s || h[15] !== u
              ? ((f = (0, a.jsx)(r.m, { content: s, openDelay: 250, children: u })),
                (h[14] = s),
                (h[15] = u),
                (h[16] = f))
              : (f = h[16]),
            f
          )
        },
        Je: S,
        MW: k,
        Qw: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c,
            d,
            u,
            m,
            p,
            g,
            v = (0, i.c)(22)
          v[0] !== e
            ? (({ children: t, className: n, description: r, expanded: s, truncate: c, ...o } = e),
              (v[0] = e),
              (v[1] = t),
              (v[2] = n),
              (v[3] = r),
              (v[4] = s),
              (v[5] = o),
              (v[6] = c))
            : ((t = v[1]), (n = v[2]), (r = v[3]), (s = v[4]), (o = v[5]), (c = v[6]))
          let x = void 0 === c || c
          ;(v[7] !== n
            ? ((d = (0, l.A)(
                "min-w-0 flex-1 text-sm group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
                n,
              )),
              (v[7] = n),
              (v[8] = d))
            : (d = v[8]),
            v[9] !== t || v[10] !== x
              ? ((u = x ? (0, a.jsx)(f.E, { animateOnGroupHover: !0, children: t }) : t),
                (v[9] = t),
                (v[10] = x),
                (v[11] = u))
              : (u = v[11]),
            v[12] !== o || v[13] !== d || v[14] !== u
              ? ((m = (0, a.jsx)("span", {
                  ...o,
                  className: d,
                  "data-slot": "thread-summary-panel-item-label",
                  children: u,
                })),
                (v[12] = o),
                (v[13] = d),
                (v[14] = u),
                (v[15] = m))
              : (m = v[15]))
          let y = m
          v[16] !== s || v[17] !== y
            ? ((p =
                null == s
                  ? y
                  : (0, a.jsxs)("span", {
                      className: "flex min-w-0 items-center gap-1",
                      children: [y, (0, a.jsx)(h.d, { expanded: s })],
                    })),
              (v[16] = s),
              (v[17] = y),
              (v[18] = p))
            : (p = v[18])
          let w = p
          return (
            v[19] !== r || v[20] !== w
              ? ((g =
                  null == r
                    ? w
                    : (0, a.jsxs)("span", {
                        className:
                          "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:gap-0",
                        children: [
                          w,
                          (0, a.jsx)(S, {
                            children: (0, a.jsx)("span", { className: "text-fade-truncate", children: r }),
                          }),
                        ],
                      })),
                (v[19] = r),
                (v[20] = w),
                (v[21] = g))
              : (g = v[21]),
            g
          )
        },
        T5: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c,
            d = (0, i.c)(12)
          d[0] !== e
            ? (({ children: t, className: n, type: s, ...r } = e),
              (d[0] = e),
              (d[1] = t),
              (d[2] = n),
              (d[3] = r),
              (d[4] = s))
            : ((t = d[1]), (n = d[2]), (r = d[3]), (s = d[4]))
          let u = void 0 === s ? "button" : s
          return (
            d[5] !== n
              ? ((o = (0, l.A)(
                  "flex size-4 cursor-interaction items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring [&>img]:size-4 [&>svg]:size-4",
                  n,
                )),
                (d[5] = n),
                (d[6] = o))
              : (o = d[6]),
            d[7] !== t || d[8] !== r || d[9] !== o || d[10] !== u
              ? ((c = (0, a.jsx)("button", {
                  ...r,
                  className: o,
                  "data-slot": "thread-summary-panel-item-avatar-button",
                  type: u,
                  children: t,
                })),
                (d[7] = t),
                (d[8] = r),
                (d[9] = o),
                (d[10] = u),
                (d[11] = c))
              : (c = d[11]),
            c
          )
        },
        X6: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c,
            d = (0, i.c)(12)
          return (
            d[0] !== e
              ? (({ children: t, className: n, density: r, ...s } = e),
                (d[0] = e),
                (d[1] = t),
                (d[2] = n),
                (d[3] = r),
                (d[4] = s))
              : ((t = d[1]), (n = d[2]), (r = d[3]), (s = d[4])),
            d[5] !== n
              ? ((o = (0, l.A)(
                  "relative z-10 flex min-w-0 flex-col gap-0.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:gap-0 group-data-[variant=card]/summary-card:mx-0 group-data-[variant=card]/summary-card:gap-0 group-data-[variant=card]/summary-card:px-0",
                  "group/summary-row-density",
                  n,
                )),
                (d[5] = n),
                (d[6] = o))
              : (o = d[6]),
            d[7] !== t || d[8] !== r || d[9] !== s || d[10] !== o
              ? ((c = (0, a.jsx)("div", {
                  ...s,
                  className: o,
                  "data-slot": "thread-summary-panel-item-group",
                  "data-summary-row-density": r,
                  children: t,
                })),
                (d[7] = t),
                (d[8] = r),
                (d[9] = s),
                (d[10] = o),
                (d[11] = c))
              : (c = d[11]),
            c
          )
        },
        _W: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c = (0, i.c)(10)
          return (
            c[0] !== e
              ? (({ children: t, className: n, ...r } = e), (c[0] = e), (c[1] = t), (c[2] = n), (c[3] = r))
              : ((t = c[1]), (n = c[2]), (r = c[3])),
            c[4] !== n
              ? ((s = (0, l.A)(
                  "flex shrink-0 items-center gap-token-button-composer-gap [&_img]:size-4 [&_svg]:size-4",
                  n,
                )),
                (c[4] = n),
                (c[5] = s))
              : (s = c[5]),
            c[6] !== t || c[7] !== r || c[8] !== s
              ? ((o = (0, a.jsx)("span", {
                  ...r,
                  className: s,
                  "data-slot": "thread-summary-panel-item-avatar-group",
                  children: t,
                })),
                (c[6] = t),
                (c[7] = r),
                (c[8] = s),
                (c[9] = o))
              : (o = c[9]),
            o
          )
        },
        s7: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c,
            d,
            f,
            h,
            g,
            v,
            x,
            w = (0, i.c)(26)
          w[0] !== e
            ? (({
                children: t,
                className: n,
                disabled: o,
                interactive: c,
                multiline: d,
                ref: s,
                showChevron: f,
                tone: h,
                ...r
              } = e),
              (w[0] = e),
              (w[1] = t),
              (w[2] = n),
              (w[3] = r),
              (w[4] = s),
              (w[5] = o),
              (w[6] = c),
              (w[7] = d),
              (w[8] = f),
              (w[9] = h))
            : ((t = w[1]),
              (n = w[2]),
              (r = w[3]),
              (s = w[4]),
              (o = w[5]),
              (c = w[6]),
              (d = w[7]),
              (f = w[8]),
              (h = w[9]))
          let b = void 0 !== o && o,
            j = void 0 !== c && c,
            C = void 0 !== d && d,
            S = void 0 === f || f,
            k = b || void 0,
            M = y[void 0 === h ? "default" : h],
            A = !b && j && p,
            I = b && "cursor-not-allowed text-tertiary"
          w[10] !== n || w[11] !== M || w[12] !== A || w[13] !== I
            ? ((g = (0, l.A)(m, M, A, I, n)), (w[10] = n), (w[11] = M), (w[12] = A), (w[13] = I), (w[14] = g))
            : (g = w[14])
          let R = C || void 0
          return (
            w[15] !== j || w[16] !== S
              ? ((v =
                  j &&
                  S &&
                  (0, a.jsx)(u.uM3, {
                    className: "hidden text-tertiary group-data-[variant=card]/summary-card:block",
                  })),
                (w[15] = j),
                (w[16] = S),
                (w[17] = v))
              : (v = w[17]),
            w[18] !== t || w[19] !== r || w[20] !== s || w[21] !== g || w[22] !== R || w[23] !== v || w[24] !== k
              ? ((x = (0, a.jsxs)("div", {
                  ...r,
                  "aria-disabled": k,
                  className: g,
                  "data-slot": "thread-summary-panel-item",
                  "data-multiline": R,
                  ref: s,
                  children: [t, v],
                })),
                (w[18] = t),
                (w[19] = r),
                (w[20] = s),
                (w[21] = g),
                (w[22] = R),
                (w[23] = v),
                (w[24] = k),
                (w[25] = x))
              : (x = w[25]),
            x
          )
        },
        sW: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c,
            d,
            u = (0, i.c)(15)
          u[0] !== e
            ? (({ children: t, className: n, variant: s, ...r } = e),
              (u[0] = e),
              (u[1] = t),
              (u[2] = n),
              (u[3] = r),
              (u[4] = s))
            : ((t = u[1]), (n = u[2]), (r = u[3]), (s = u[4]))
          let f = void 0 === s ? "glyph" : s,
            h = b[f],
            m = w[f]
          return (
            u[5] !== n || u[6] !== m
              ? ((o = (0, l.A)(
                  "me-2 flex shrink-0 items-center justify-center group-data-[multiline=true]/summary-panel-item:h-lh group-data-[summary-row-density=comfortable]/summary-row-density:me-0 group-data-[variant=card]/summary-card:me-0 group-data-[variant=card]/summary-card:w-4",
                  "in-data-[nested-summary-items]:ms-6",
                  m,
                  n,
                )),
                (u[5] = n),
                (u[6] = m),
                (u[7] = o))
              : (o = u[7]),
            u[8] !== t || u[9] !== h
              ? ((c =
                  null == h
                    ? t
                    : (0, a.jsx)("span", {
                        className: (0, l.A)("flex shrink-0 items-center justify-center", h),
                        children: t,
                      })),
                (u[8] = t),
                (u[9] = h),
                (u[10] = c))
              : (c = u[10]),
            u[11] !== r || u[12] !== o || u[13] !== c
              ? ((d = (0, a.jsx)("span", {
                  ...r,
                  className: o,
                  "data-slot": "thread-summary-panel-item-leading",
                  children: c,
                })),
                (u[11] = r),
                (u[12] = o),
                (u[13] = c),
                (u[14] = d))
              : (d = u[14]),
            d
          )
        },
        uj: function (e) {
          let t,
            n = (0, i.c)(2)
          return (
            n[0] !== e ? ((t = (0, a.jsx)(k, { className: "-me-1.5", ...e })), (n[0] = e), (n[1] = t)) : (t = n[1]),
            t
          )
        },
        uq: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c = (0, i.c)(10)
          c[0] !== e
            ? (({ className: t, tone: r, ...n } = e), (c[0] = e), (c[1] = t), (c[2] = n), (c[3] = r))
            : ((t = c[1]), (n = c[2]), (r = c[3]))
          let u = y[void 0 === r ? "default" : r]
          return (
            c[4] !== t || c[5] !== u
              ? ((s = (0, l.A)(m, p, v, u, "no-underline", t)), (c[4] = t), (c[5] = u), (c[6] = s))
              : (s = c[6]),
            c[7] !== n || c[8] !== s
              ? ((o = (0, a.jsx)(d.G, { ...n, className: s, "data-slot": "thread-summary-panel-item-link" })),
                (c[7] = n),
                (c[8] = s),
                (c[9] = o))
              : (o = c[9]),
            o
          )
        },
        ye: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c,
            d = (0, i.c)(12)
          d[0] !== e
            ? (({ children: t, className: n, type: s, ...r } = e),
              (d[0] = e),
              (d[1] = t),
              (d[2] = n),
              (d[3] = r),
              (d[4] = s))
            : ((t = d[1]), (n = d[2]), (r = d[3]), (s = d[4]))
          let u = void 0 === s ? "button" : s
          return (
            d[5] !== n
              ? ((o = (0, l.A)(
                  "flex min-w-0 flex-1 self-stretch cursor-interaction items-center gap-token-button-composer-gap group-data-[summary-row-density=comfortable]/summary-row-density:gap-2 group-data-[variant=card]/summary-card:gap-3 border-0 bg-transparent p-0 text-start text-inherit disabled:cursor-not-allowed after:absolute after:inset-y-0 after:-inset-x-2 after:-z-10 after:content-[''] group-data-[variant=card]/summary-card:after:inset-x-0",
                  v,
                  n,
                )),
                (d[5] = n),
                (d[6] = o))
              : (o = d[6]),
            d[7] !== t || d[8] !== r || d[9] !== o || d[10] !== u
              ? ((c = (0, a.jsx)("button", {
                  ...r,
                  className: o,
                  "data-slot": "thread-summary-panel-item-trigger",
                  type: u,
                  children: t,
                })),
                (d[7] = t),
                (d[8] = r),
                (d[9] = o),
                (d[10] = u),
                (d[11] = c))
              : (c = d[11]),
            c
          )
        },
        zQ: function (e) {
          let t,
            n,
            r,
            s,
            o,
            c,
            d,
            u,
            f,
            h,
            m,
            p,
            g,
            v,
            x = (0, i.c)(28)
          x[0] !== e
            ? (({
                align: d,
                placement: u,
                children: t,
                className: n,
                visibility: f,
                onClick: r,
                onKeyDown: s,
                onPointerDown: o,
                ...c
              } = e),
              (x[0] = e),
              (x[1] = t),
              (x[2] = n),
              (x[3] = r),
              (x[4] = s),
              (x[5] = o),
              (x[6] = c),
              (x[7] = d),
              (x[8] = u),
              (x[9] = f))
            : ((t = x[1]),
              (n = x[2]),
              (r = x[3]),
              (s = x[4]),
              (o = x[5]),
              (c = x[6]),
              (d = x[7]),
              (u = x[8]),
              (f = x[9]))
          let y = void 0 === d ? "content" : d,
            w = void 0 === u ? "inline" : u,
            b = void 0 === f ? "always" : f
          return (
            x[10] !== y || x[11] !== n || x[12] !== w || x[13] !== b
              ? ((h = (0, l.A)(
                  "flex h-5 shrink-0 items-center",
                  {
                    "-me-1.5": "section-actions" === y,
                    "me-2 w-15 justify-center": "preview" === y,
                    "absolute inset-y-0 end-0 my-auto": "overlay" === w,
                  },
                  "interaction" === b && [
                    "pointer-events-none opacity-0 group-focus-within/summary-panel-item:pointer-events-auto group-focus-within/summary-panel-item:opacity-100 group-hover/summary-panel-item:pointer-events-auto group-hover/summary-panel-item:opacity-100 has-[[aria-expanded=true]]:pointer-events-auto has-[[aria-expanded=true]]:opacity-100",
                    "inline" === w && "pointer-coarse:pointer-events-auto pointer-coarse:opacity-100",
                  ],
                  n,
                )),
                (x[10] = y),
                (x[11] = n),
                (x[12] = w),
                (x[13] = b),
                (x[14] = h))
              : (h = x[14]),
            x[15] !== r
              ? ((m = (e) => {
                  ;(e.stopPropagation(), r?.(e))
                }),
                (x[15] = r),
                (x[16] = m))
              : (m = x[16]),
            x[17] !== s
              ? ((p = (e) => {
                  ;(e.stopPropagation(), s?.(e))
                }),
                (x[17] = s),
                (x[18] = p))
              : (p = x[18]),
            x[19] !== o
              ? ((g = (e) => {
                  ;(e.stopPropagation(), o?.(e))
                }),
                (x[19] = o),
                (x[20] = g))
              : (g = x[20]),
            x[21] !== t || x[22] !== c || x[23] !== h || x[24] !== m || x[25] !== p || x[26] !== g
              ? ((v = (0, a.jsx)("span", {
                  ...c,
                  className: h,
                  "data-slot": "thread-summary-panel-item-actions",
                  role: "presentation",
                  onClick: m,
                  onKeyDown: p,
                  onPointerDown: g,
                  children: t,
                })),
                (x[21] = t),
                (x[22] = c),
                (x[23] = h),
                (x[24] = m),
                (x[25] = p),
                (x[26] = g),
                (x[27] = v))
              : (v = x[27]),
            v
          )
        },
      },
    )
  },
  a8tI(e, t, n) {
    n.d(
      t,
      {},
      {
        J: (e, t, n) => {
          let a = e.closest("[data-summary-panel-variant]")
          if (null != a && null != n) {
            let i = a.getBoundingClientRect()
            if (i.left >= (n + 8) * t + 6)
              return { align: "start", side: "left", sideOffset: e.getBoundingClientRect().left - i.left + 8 * t }
          }
          return { align: "end", side: "bottom" }
        },
      },
    )
  },
  gAOF(e, t, n) {
    var a = n("RqCy"),
      i = n("tSEg")
    let r = (0, a.Es)(i.GD, (e) => e.signal$(null, null)),
      l = (0, a.Q8)(i.GD, (e, t, { get: n }) => e.derived$(null, () => n(r) === t))
    n.d(t, {}, { D: r, o: l })
  },
  kIfn(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("YTSA")
    n.d(
      t,
      {},
      {
        U: function (e) {
          let t,
            n,
            l,
            s,
            o,
            c,
            d,
            u,
            f = (0, i.c)(16)
          return (
            f[0] !== e
              ? (({ onClick: t, onFocus: n, onKeyDown: l, ...s } = e),
                (f[0] = e),
                (f[1] = t),
                (f[2] = n),
                (f[3] = l),
                (f[4] = s))
              : ((t = f[1]), (n = f[2]), (l = f[3]), (s = f[4])),
            f[5] !== t
              ? ((o = (e) => {
                  ;(e.preventDefault(), t?.(e))
                }),
                (f[5] = t),
                (f[6] = o))
              : (o = f[6]),
            f[7] !== n
              ? ((c = (e) => {
                  ;(e.target === e.currentTarget && e.currentTarget.querySelector("button, a")?.focus(), n?.(e))
                }),
                (f[7] = n),
                (f[8] = c))
              : (c = f[8]),
            f[9] !== l
              ? ((d = (e) => {
                  e.target !== e.currentTarget && (0, r.O)(e.key) ? e.stopPropagation() : l?.(e)
                }),
                (f[9] = l),
                (f[10] = d))
              : (d = f[10]),
            f[11] !== s || f[12] !== o || f[13] !== c || f[14] !== d
              ? ((u = (0, a.jsx)("div", {
                  ...s,
                  role: "presentation",
                  tabIndex: -1,
                  onClick: o,
                  onFocus: c,
                  onKeyDown: d,
                })),
                (f[11] = s),
                (f[12] = o),
                (f[13] = c),
                (f[14] = d),
                (f[15] = u))
              : (u = f[15]),
            u
          )
        },
      },
    )
  },
  Nwje(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      r = n("on57"),
      l = n("gLTP"),
      s = n("RmvK"),
      o = n("nucZ"),
      c = n("V9Lw"),
      d = n.n(c),
      u = n("fo2r"),
      f = n("AApV"),
      h = n("tSEg"),
      m = n("eGPX"),
      p = n("V8uZ"),
      g = n("m5G2"),
      v = n("Nwp9"),
      x = n("hrBt"),
      y = n("ZAU2")
    let w = { height: 0, opacity: 0, marginTop: 0 },
      b = { height: "auto", opacity: 1, marginTop: 2 },
      j = (0, v.Kn)((e) => `thread-summary-panel-section-expanded-${e}`, null),
      C = (0, u.bD)(h.GD, (e) => "pending")
    function S(e) {
      let t,
        n,
        r,
        l,
        c,
        d = (0, i.c)(19),
        { className: u, animateContentResize: h, children: m, collapsible: v, sectionContentClassName: x } = e,
        y = void 0 === v || v,
        j = (0, s.tF)(),
        [C, S] = (0, f.useState)(null),
        k = !j,
        M = !j,
        A = !!y && w
      d[0] !== y ? ((t = y ? b : {}), (d[0] = y), (d[1] = t)) : (t = d[1])
      let I = h ? (C ?? "auto") : "auto"
      d[2] !== t || d[3] !== I ? ((n = { ...t, height: I }), (d[2] = t), (d[3] = I), (d[4] = n)) : (n = d[4])
      let R = y ? w : void 0
      return (
        d[5] !== h
          ? ((r = h
              ? (e) =>
                  (0, g.J)({
                    axis: "height",
                    target: e,
                    onChange: (e) => {
                      let { height: t } = e
                      return S(t)
                    },
                  })
              : void 0),
            (d[5] = h),
            (d[6] = r))
          : (r = d[6]),
        d[7] !== m || d[8] !== x || d[9] !== r
          ? ((l = (0, a.jsx)("div", { ref: r, className: x, children: m })),
            (d[7] = m),
            (d[8] = x),
            (d[9] = r),
            (d[10] = l))
          : (l = d[10]),
        d[11] !== u || d[12] !== l || d[13] !== k || d[14] !== M || d[15] !== A || d[16] !== n || d[17] !== R
          ? ((c = (0, a.jsx)(o.P.div, {
              className: u,
              "aria-hidden": k,
              inert: M,
              initial: A,
              animate: n,
              exit: R,
              transition: p.X7,
              children: l,
            })),
            (d[11] = u),
            (d[12] = l),
            (d[13] = k),
            (d[14] = M),
            (d[15] = A),
            (d[16] = n),
            (d[17] = R),
            (d[18] = c))
          : (c = d[18]),
        c
      )
    }
    function k(e) {
      let t,
        n,
        l,
        s,
        o,
        c,
        d,
        u = (0, i.c)(31),
        {
          inset: f,
          surface: h,
          mode: m,
          headingLevel: p,
          headingId: g,
          after: v,
          children: y,
          isExpanded: w,
          onToggle: b,
          titleSuffix: j,
          collapsedSummary: C,
        } = e
      u[0] !== y
        ? ((t = (0, a.jsx)("span", { className: "truncate", children: y })), (u[0] = y), (u[1] = t))
        : (t = u[1])
      let S = w ? null : j
      ;(u[2] !== w ? ((n = (0, a.jsx)(x.d, { expanded: w })), (u[2] = w), (u[3] = n)) : (n = u[3]),
        u[4] !== C || u[5] !== w
          ? ((l =
              w || null == C
                ? null
                : (0, a.jsx)("span", { className: "ms-auto flex min-w-0 items-center", children: C })),
            (u[4] = C),
            (u[5] = w),
            (u[6] = l))
          : (l = u[6]),
        u[7] !== w || u[8] !== b || u[9] !== t || u[10] !== S || u[11] !== n || u[12] !== l
          ? ((s = (0, a.jsxs)("button", {
              "aria-expanded": w,
              className:
                "group/summary-panel-item -ms-[3.5px] inline-flex min-w-0 flex-1 cursor-interaction items-center gap-1 rounded-xl py-0.5 ps-[3.5px] pe-1 text-start focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
              onClick: b,
              type: "button",
              children: [t, S, n, l],
            })),
            (u[7] = w),
            (u[8] = b),
            (u[9] = t),
            (u[10] = S),
            (u[11] = n),
            (u[12] = l),
            (u[13] = s))
          : (s = u[13]))
      let k = s,
        M = 2 === p ? "h2" : "h3",
        A = k
      if ("heading" === m) {
        let e
        ;(u[14] !== M || u[15] !== y
          ? ((e = (0, a.jsx)(M, { className: "min-w-0 truncate select-none", children: y })),
            (u[14] = M),
            (u[15] = y),
            (u[16] = e))
          : (e = u[16]),
          (A = e))
      } else if (g) {
        let e
        ;(u[17] !== M || u[18] !== g || u[19] !== k
          ? ((e = (0, a.jsx)(M, { id: g, className: "flex min-w-0 flex-1", children: k })),
            (u[17] = M),
            (u[18] = g),
            (u[19] = k),
            (u[20] = e))
          : (e = u[20]),
          (A = e))
      }
      let I =
          "panel" === h
            ? "bg-[var(--app-shell-panel-background,var(--color-surface))] before:bg-[var(--app-shell-panel-background,var(--color-surface))]"
            : "bg-surface-elevated-secondary before:bg-surface-elevated-secondary",
        R =
          f &&
          "ps-5 pe-3.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:ps-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:ps-5"
      return (
        u[21] !== I || u[22] !== R
          ? ((o = (0, r.$)(
              "sticky top-2 z-10 flex h-7 w-full min-w-0 items-center justify-start gap-2 pb-0.5 text-sm font-normal text-secondary before:pointer-events-none before:absolute before:inset-x-0 before:-top-2 before:h-2 before:content-[''] group-data-[summary-panel-variant=dynamic-isle]/summary-panel:h-6 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:h-7 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:pb-0 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
              I,
              R,
            )),
            (u[21] = I),
            (u[22] = R),
            (u[23] = o))
          : (o = u[23]),
        u[24] !== v || u[25] !== m
          ? ((c =
              null != v
                ? (0, a.jsx)("div", {
                    className: (0, r.$)("relative flex", "heading" === m ? "min-w-0 flex-1" : "shrink-0"),
                    children: v,
                  })
                : null),
            (u[24] = v),
            (u[25] = m),
            (u[26] = c))
          : (c = u[26]),
        u[27] !== A || u[28] !== o || u[29] !== c
          ? ((d = (0, a.jsxs)("header", { className: o, children: [A, c] })),
            (u[27] = A),
            (u[28] = o),
            (u[29] = c),
            (u[30] = d))
          : (d = u[30]),
        d
      )
    }
    n.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            n,
            s,
            o,
            c,
            p,
            g,
            v,
            x,
            w,
            b,
            M,
            A,
            I,
            R,
            D,
            L,
            U = (0, i.c)(93),
            {
              autoCollapse: N,
              animateContentResize: _,
              sectionKey: T,
              analyticsControl: E,
              after: P,
              children: O,
              mode: F,
              headingLevel: G,
              landmark: z,
              ref: B,
              defaultCollapsed: q,
              inset: $,
              divider: V,
              surface: W,
              spacing: K,
              persistExpansion: Q,
              title: Z,
              titleSuffix: H,
              collapsedSummary: J,
            } = e,
            X = void 0 !== _ && _,
            Y = void 0 === F ? "accordion" : F,
            ee = void 0 === z || z,
            et = void 0 !== q && q,
            en = void 0 === $ || $,
            ea = void 0 === W ? "elevated" : W,
            ei = void 0 === K ? "section" : K,
            er = void 0 === Q || Q,
            el = (0, u.gh)(h.GD),
            es = (0, f.useId)(),
            eo = "accordion" === Y && null != G ? es : void 0,
            { analytics: ec } = (0, f.useContext)(y.G),
            ed = (0, u._U)(C, T),
            eu = (0, u._U)(j, T),
            [ef, eh] = (0, f.useState)(!et),
            em = null != N && "canceled" !== ed,
            ep = (!0 !== N || "collapsed" !== ed) && (er ? (eu ?? !et) : ef),
            eg = (0, u.Ul)(m.x),
            ev = en
              ? "px-5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:px-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:px-5"
              : "px-2"
          U[0] !== ev
            ? ((t = (0, r.$)(
                "flex flex-col gap-0.5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:gap-0",
                ev,
              )),
              (U[0] = ev),
              (U[1] = t))
            : (t = U[1])
          let ex = t
          if (
            U[2] !== X ||
            U[3] !== en ||
            U[4] !== ep ||
            U[5] !== Y ||
            U[6] !== er ||
            U[7] !== el ||
            U[8] !== T ||
            U[9] !== ei
          ) {
            let e
            ;((n = (0, r.$)(
              "relative z-0",
              ("headerless" !== Y || X) && ("standalone" === ei ? "overflow-clip" : "overflow-hidden"),
              !en && "-mx-2",
            )),
              U[14] !== er || U[15] !== el || U[16] !== T
                ? ((e = (e) => {
                    er ? el.set(j, T, e) : eh(e)
                  }),
                  (U[14] = er),
                  (U[15] = el),
                  (U[16] = T),
                  (U[17] = e))
                : (e = U[17]),
              (s = e),
              (o = "headerless" === Y || "heading" === Y || ep),
              (c = (0, r.$)(n, "mt-0.5")),
              (U[2] = X),
              (U[3] = en),
              (U[4] = ep),
              (U[5] = Y),
              (U[6] = er),
              (U[7] = el),
              (U[8] = T),
              (U[9] = ei),
              (U[10] = n),
              (U[11] = s),
              (U[12] = o),
              (U[13] = c))
          } else ((n = U[10]), (s = U[11]), (o = U[12]), (c = U[13]))
          ;(U[18] !== O || U[19] !== ex
            ? ((p = (0, a.jsx)("div", { className: ex, children: O })), (U[18] = O), (U[19] = ex), (U[20] = p))
            : (p = U[20]),
            U[21] !== c || U[22] !== p
              ? ((g = (0, a.jsx)("div", { className: c, children: p })), (U[21] = c), (U[22] = p), (U[23] = g))
              : (g = U[23]))
          let ey = g
          ;(U[24] !== s
            ? ((v = () => ({ collapse: () => s(!1), expand: () => s(!0) })), (U[24] = s), (U[25] = v))
            : (v = U[25]),
            (0, f.useImperativeHandle)(B, v),
            U[26] !== N || U[27] !== ed || U[28] !== em || U[29] !== el || U[30] !== T
              ? ((x = () => {
                  if (!em) return
                  if (!N) {
                    "collapsed" === ed && el.set(C, T, "pending")
                    return
                  }
                  if ("pending" !== ed) return
                  let e = window.setTimeout(() => {
                    el.set(C, T, "collapsed")
                  }, 3e4)
                  return () => window.clearTimeout(e)
                }),
                (w = [N, ed, em, el, T]),
                (U[26] = N),
                (U[27] = ed),
                (U[28] = em),
                (U[29] = el),
                (U[30] = T),
                (U[31] = x),
                (U[32] = w))
              : ((x = U[31]), (w = U[32])),
            (0, f.useEffect)(x, w),
            U[33] !== X || U[34] !== O || U[35] !== ey || U[36] !== n || U[37] !== ex || U[38] !== o || U[39] !== eg
              ? ((b = eg
                  ? o && ey
                  : (0, a.jsx)(l.N, {
                      initial: !1,
                      children:
                        o &&
                        (0, a.jsx)(
                          S,
                          { className: n, animateContentResize: X, sectionContentClassName: ex, children: O },
                          "content",
                        ),
                    })),
                (U[33] = X),
                (U[34] = O),
                (U[35] = ey),
                (U[36] = n),
                (U[37] = ex),
                (U[38] = o),
                (U[39] = eg),
                (U[40] = b))
              : (b = U[40]))
          let ew = b
          if ("card" === Y || "plain" === Y) {
            let e,
              t,
              n,
              i,
              l,
              s = "card" === Y ? "gap-1" : "gap-2"
            ;(U[41] !== s
              ? ((e = (0, r.$)(
                  "flex min-w-0 flex-col group-data-[summary-panel-variant=dynamic-isle]/summary-panel:py-4",
                  s,
                )),
                (U[41] = s),
                (U[42] = e))
              : (e = U[42]),
              U[43] !== P || U[44] !== Y || U[45] !== Z
                ? ((t =
                    null != Z || null != P
                      ? (0, a.jsxs)("header", {
                          className: (0, r.$)(
                            "flex min-w-0 items-center justify-between gap-2 text-sm text-secondary select-none group-data-[summary-panel-variant=dynamic-isle]/summary-panel:text-dynamic-isle-row",
                            "card" === Y && "px-1",
                          ),
                          children: [
                            null != Z ? (0, a.jsx)("h3", { className: "truncate", children: Z }) : null,
                            d()(P) ? P({ isExpanded: !0 }) : P,
                          ],
                        })
                      : null),
                  (U[43] = P),
                  (U[44] = Y),
                  (U[45] = Z),
                  (U[46] = t))
                : (t = U[46]))
            let o =
                "card" === Y
                  ? "group/summary-card overflow-hidden rounded-2xl border border-default"
                  : "flex min-w-0 flex-col",
              c = "card" === Y ? "card" : void 0
            return (
              U[47] !== X || U[48] !== O || U[49] !== eg
                ? ((n =
                    X && !eg
                      ? (0, a.jsx)(S, {
                          className: "overflow-hidden",
                          animateContentResize: !0,
                          collapsible: !1,
                          sectionContentClassName: "",
                          children: O,
                        })
                      : O),
                  (U[47] = X),
                  (U[48] = O),
                  (U[49] = eg),
                  (U[50] = n))
                : (n = U[50]),
              U[51] !== o || U[52] !== c || U[53] !== n
                ? ((i = (0, a.jsx)("div", { className: o, "data-variant": c, children: n })),
                  (U[51] = o),
                  (U[52] = c),
                  (U[53] = n),
                  (U[54] = i))
                : (i = U[54]),
              U[55] !== e || U[56] !== t || U[57] !== i
                ? ((l = (0, a.jsxs)("section", { className: e, children: [t, i] })),
                  (U[55] = e),
                  (U[56] = t),
                  (U[57] = i),
                  (U[58] = l))
                : (l = U[58]),
              l
            )
          }
          U[59] !== P ||
          U[60] !== ec ||
          U[61] !== E ||
          U[62] !== J ||
          U[63] !== eo ||
          U[64] !== G ||
          U[65] !== en ||
          U[66] !== ep ||
          U[67] !== Y ||
          U[68] !== s ||
          U[69] !== ea ||
          U[70] !== Z ||
          U[71] !== H
            ? ((M =
                "headerless" !== Y
                  ? (0, a.jsx)(k, {
                      headingLevel: G,
                      headingId: eo,
                      inset: en,
                      surface: ea,
                      after: d()(P) ? P({ isExpanded: ep }) : P,
                      mode: Y,
                      isExpanded: ep,
                      onToggle: () => {
                        ;(E && (0, y.X)(ec, E), s(!ep))
                      },
                      titleSuffix: H,
                      collapsedSummary: J,
                      children: Z,
                    })
                  : null),
              (U[59] = P),
              (U[60] = ec),
              (U[61] = E),
              (U[62] = J),
              (U[63] = eo),
              (U[64] = G),
              (U[65] = en),
              (U[66] = ep),
              (U[67] = Y),
              (U[68] = s),
              (U[69] = ea),
              (U[70] = Z),
              (U[71] = H),
              (U[72] = M))
            : (M = U[72])
          let eb = "heading" === Y && null == O ? null : ew
          U[73] !== M || U[74] !== eb
            ? ((A = (0, a.jsxs)(a.Fragment, { children: [M, eb] })), (U[73] = M), (U[74] = eb), (U[75] = A))
            : (A = U[75])
          let ej = A,
            eC =
              "nested" === ei
                ? "pt-3"
                : "pb-2 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:py-2 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:first:pt-4 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:group-data-[summary-panel-density=comfortable]/summary-panel:first:pt-2 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:last:pb-4",
            eS =
              (void 0 === V || V) &&
              "after:absolute after:bottom-0 after:border-b-hairline after:border-default after:content-[''] last:after:hidden",
            ek = en
              ? "after:inset-x-5 group-data-[summary-panel-variant=dynamic-isle]/summary-panel:after:inset-x-4"
              : "after:inset-x-0",
            eM = "accordion" !== Y || ep || "standalone" === ei ? "last:pb-0" : "last:pb-0.5"
          return (
            U[76] !== eC || U[77] !== eS || U[78] !== ek || U[79] !== eM
              ? ((I = (0, r.$)("relative z-0 flex flex-col", eC, eS, ek, eM)),
                (U[76] = eC),
                (U[77] = eS),
                (U[78] = ek),
                (U[79] = eM),
                (U[80] = I))
              : (I = U[80]),
            U[81] !== em || U[82] !== el || U[83] !== T
              ? ((R = em
                  ? () => {
                      el.set(C, T, "canceled")
                    }
                  : void 0),
                (U[81] = em),
                (U[82] = el),
                (U[83] = T),
                (U[84] = R))
              : (R = U[84]),
            U[85] !== ej || U[86] !== eo || U[87] !== ee
              ? ((D = eo ? (0, a.jsx)("section", { "aria-labelledby": ee ? eo : void 0, children: ej }) : ej),
                (U[85] = ej),
                (U[86] = eo),
                (U[87] = ee),
                (U[88] = D))
              : (D = U[88]),
            U[89] !== I || U[90] !== R || U[91] !== D
              ? ((L = (0, a.jsx)("section", { role: "presentation", className: I, onClick: R, children: D })),
                (U[89] = I),
                (U[90] = R),
                (U[91] = D),
                (U[92] = L))
              : (L = U[92]),
            L
          )
        },
      },
    )
  },
  ZAU2(e, t, n) {
    var a = n("iRMi"),
      i = n("AApV"),
      r = n("yGJW")
    let l = (0, i.createContext)({ fullWidth: !1, isVisible: !0, isAnimating: !1, placement: "floating" })
    n.d(
      t,
      {},
      {
        G: l,
        X: function (e, t) {
          e &&
            (0, r.yy)(e.scope, a.CodexThreadSummaryPanelInteraction, {
              control: t,
              layout: e.layout,
              routeKind: e.scope.value.routeKind,
            })
        },
      },
    )
  },
  Eq25(e, t, n) {
    n.d(
      t,
      {},
      {
        x: function (e) {
          let t, n
          return (...a) => {
            let i = t
            return (
              (i && i.length === a.length && a.every((e, t) => Object.is(e, i[t]))) || ((n = e(...a)), (t = a)),
              n
            )
          }
        },
      },
    )
  },
  FjX7(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "circle-grid-2x2-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.974609, y: 1.974609, width: 12.050293, height: 12.048462 },
        visualBounds: { x: 1.974609, y: 1.974609, width: 12.050293, height: 12.048462 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.974609, y: 1.974609, width: 12.050293, height: 12.048462 },
        center: { x: 7.999756, y: 7.99884 },
        insets: { top: 1.974609, right: 1.975098, bottom: 1.976929, left: 1.974609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 7.99884 }, foreground: { x: 7.999756, y: 7.99884 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.3125 4.6625c0-0.9-0.7375-1.6375-1.65-1.6375-0.9 0-1.6375 0.7375-1.6375 1.6375 0 0.9125 0.7375 1.65 1.6375 1.65 0.9125 0 1.65-0.7375 1.65-1.65zM7.3625 4.6625c0 1.4875-1.2125 2.7-2.7 2.7-1.4875 0-2.6875-1.2125-2.6875-2.7 0-1.4875 1.2-2.6875 2.6875-2.6875 1.4875 0 2.7 1.2 2.7 2.6875z" fill="currentColor"/> <path d="M6.3125 11.3375c0-0.9125-0.7375-1.65-1.65-1.65-0.9 0-1.6375 0.7375-1.6375 1.65 0 0.9 0.7375 1.6375 1.6375 1.6375 0.9125 0 1.65-0.7375 1.65-1.6375zM7.3625 11.3375c0 1.475-1.2125 2.6875-2.7 2.6875-1.4875 0-2.6875-1.2125-2.6875-2.6875 0-1.4875 1.2-2.7 2.6875-2.7 1.4875 0 2.7 1.2125 2.7 2.7z" fill="currentColor"/> <path d="M12.975 4.6625c0-0.9-0.7375-1.6375-1.6375-1.6375-0.9125 0-1.65 0.7375-1.65 1.6375 0 0.9125 0.7375 1.65 1.65 1.65 0.9 0 1.6375-0.7375 1.6375-1.65zM14.025 4.6625c0 1.4875-1.2 2.7-2.6875 2.7-1.4875 0-2.7-1.2125-2.7-2.7 0-1.4875 1.2125-2.6875 2.7-2.6875 1.4875 0 2.6875 1.2 2.6875 2.6875z" fill="currentColor"/> <path d="M12.975 11.3375c0-0.9125-0.7375-1.65-1.6375-1.65-0.9125 0-1.65 0.7375-1.65 1.65 0 0.9 0.7375 1.6375 1.65 1.6375 0.9 0 1.6375-0.7375 1.6375-1.6375zM14.025 11.3375c0 1.475-1.2 2.6875-2.6875 2.6875-1.4875 0-2.7-1.2125-2.7-2.6875 0-1.4875 1.2125-2.7 2.7-2.7 1.4875 0 2.6875 1.2125 2.6875 2.7z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { o: a })
  },
  EEiE(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "pull-request-closed-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.308105, y: 1.974609, width: 11.383789, height: 12.050781 },
        visualBounds: { x: 2.308105, y: 1.974609, width: 11.383789, height: 12.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.308105, y: 1.974609, width: 11.383789, height: 12.050781 },
        center: { x: 7.999999, y: 8 },
        insets: { top: 1.974609, right: 2.308106, bottom: 1.97461, left: 2.308105 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999999, y: 8 }, foreground: { x: 7.999999, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.3375 1.975c1.1125 0 2.025 0.9125 2.025 2.025 0 0.9375-0.6375 1.725-1.5 1.95v4.1c0.8625 0.225 1.5 1.0125 1.5 1.95 0 1.1125-0.9125 2.025-2.025 2.025-1.125 0-2.025-0.9125-2.025-2.025 0-0.9375 0.6375-1.725 1.5-1.95v-4.1c-0.8625-0.225-1.5-1.0125-1.5-1.95 0-1.1125 0.9-2.025 2.025-2.025zM4.3375 11.025c-0.5375 0-0.975 0.4375-0.975 0.975 0 0.5375 0.4375 0.975 0.975 0.975 0.5375 0 0.975-0.4375 0.975-0.975 0-0.5375-0.4375-0.975-0.975-0.975zM4.3375 3.025c-0.5375 0-0.975 0.4375-0.975 0.975 0 0.5375 0.4375 0.975 0.975 0.975 0.5375 0 0.975-0.4375 0.975-0.975 0-0.5375-0.4375-0.975-0.975-0.975z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M11.6625 7.1375c0.3 0 0.525 0.2375 0.525 0.525v2.3375c0 0.0125 0 0.025 0 0.05 0.8625 0.225 1.5 1.0125 1.5 1.95 0 1.1125-0.9 2.025-2.025 2.025-1.1125 0-2.025-0.9125-2.025-2.025 0-0.9375 0.6375-1.725 1.5125-1.95 0-0.025-0.0125-0.0375-0.0125-0.05v-2.3375c0-0.2875 0.2375-0.525 0.525-0.525zM11.6625 11.025c-0.5375 0-0.975 0.4375-0.975 0.975 0 0.5375 0.4375 0.975 0.975 0.975 0.5375 0 0.975-0.4375 0.975-0.975 0-0.5375-0.4375-0.975-0.975-0.975z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M12.625 2.3c0.2125-0.2125 0.5375-0.2125 0.75 0 0.2 0.2 0.2 0.5375 0 0.7375l-0.9625 0.9625 0.9625 0.9625c0.2 0.2 0.2 0.5375 0 0.7375-0.2125 0.2125-0.5375 0.2125-0.75 0l-0.9625-0.9625-0.9625 0.9625c-0.2 0.2125-0.5375 0.2125-0.7375 0-0.2-0.2-0.2-0.5375 0-0.7375l0.9625-0.9625-0.9625-0.9625c-0.2-0.2-0.2-0.5375 0-0.7375 0.2-0.2125 0.5375-0.2125 0.7375 0l0.9625 0.9625 0.9625-0.9625z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { Y: a })
  },
  izeb(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "request-draft-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.307861, y: 1.974609, width: 11.383789, height: 12.050781 },
        visualBounds: { x: 2.307861, y: 1.974609, width: 11.383789, height: 12.050781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.307861, y: 1.974609, width: 11.383789, height: 12.050781 },
        center: { x: 7.999756, y: 8 },
        insets: { top: 1.974609, right: 2.30835, bottom: 1.97461, left: 2.307861 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 8 }, foreground: { x: 7.999756, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M4.3375 1.975c1.1125 0 2.025 0.9125 2.025 2.025 0 0.9375-0.6375 1.725-1.5 1.95v4.1c0.8625 0.225 1.5 1.0125 1.5 1.95 0 1.1125-0.9125 2.025-2.025 2.025-1.125 0-2.025-0.9125-2.025-2.025 0-0.9375 0.6375-1.725 1.5-1.95v-4.1c-0.8625-0.225-1.5-1.0125-1.5-1.95 0-1.1125 0.9-2.025 2.025-2.025zM4.3375 11.025c-0.5375 0-0.975 0.4375-0.975 0.975 0 0.5375 0.4375 0.975 0.975 0.975 0.5375 0 0.975-0.4375 0.975-0.975 0-0.5375-0.4375-0.975-0.975-0.975zM4.3375 3.025c-0.5375 0-0.975 0.4375-0.975 0.975 0 0.5375 0.4375 0.975 0.975 0.975 0.5375 0 0.975-0.4375 0.975-0.975 0-0.5375-0.4375-0.975-0.975-0.975z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M11.6625 9.975c1.125 0 2.025 0.9125 2.025 2.025 0 1.1125-0.9 2.025-2.025 2.025-1.1125 0-2.025-0.9125-2.025-2.025 0-1.1125 0.9125-2.025 2.025-2.025zM11.6625 11.025c-0.5375 0-0.975 0.4375-0.975 0.975 0 0.5375 0.4375 0.975 0.975 0.975 0.5375 0 0.975-0.4375 0.975-0.975 0-0.5375-0.4375-0.975-0.975-0.975z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M11.6625 6.4625c0.5875 0 1.0625 0.475 1.0625 1.05 0 0.5875-0.475 1.0625-1.0625 1.0625-0.5875 0-1.0625-0.475-1.0625-1.0625 0-0.575 0.475-1.05 1.0625-1.05z" fill="currentColor"/> <path d="M11.6625 2.9375c0.5875 0 1.0625 0.475 1.0625 1.0625 0 0.5875-0.475 1.0625-1.0625 1.0625-0.5875 0-1.0625-0.475-1.0625-1.0625 0-0.5875 0.475-1.0625 1.0625-1.0625z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { Q: a })
  },
  nG0I(e, t, n) {
    var a = n("qSci")
    n.d(
      t,
      {},
      {
        $: function (e) {
          let t = [],
            n = []
          for (let i of e) {
            let e = a.LU.get(i)
            if (null == e) continue
            let r = a.lt.get(i)
            if (null != r) {
              t.push(r)
              continue
            }
            let l = t.push({ name: i, data: [] }) - 1
            n.push(
              e().then(({ default: e }) => {
                let n = a.lt.get(i)
                ;(null == n && ((n = { name: i, data: [], highlights: e }), a.lt.set(i, n)), (t[l] = n))
              }),
            )
          }
          return 0 === n.length ? t : Promise.all(n).then(() => t)
        },
      },
    )
  },
  FTEP(e, t, n) {
    var a = n("qSci"),
      i = n("imGN")
    n.d(
      t,
      {},
      {
        p: async function (e) {
          if ("u" > typeof __DIFFS_WORKER__ ? __DIFFS_WORKER__ : (0, i.e)())
            throw Error(
              `resolveLanguage("${e}") cannot be called from a worker context. Languages must be pre-resolved on the main thread and passed to the worker via the resolvedLanguages parameter.`,
            )
          let t = a.$.get(e)
          if (null != t) return t
          let r = (async () => {
            let t = a.nb.get(e)
            if (null == t) {
              let { bundledLanguages: a } = await n.e(666720).then(() => n("sdjL"))
              Object.prototype.hasOwnProperty.call(a, e) && (t = a[e])
            }
            if (null == t && !a.LU.has(e))
              throw Error(`resolveLanguage: "${e}" not found in bundled or custom languages`)
            let i = {
              name: e,
              data:
                null == t ? [{ name: e, scopeName: `text.${e}`, patterns: [], repository: {} }] : (await t()).default,
            }
            return (a.Qf.has(e) || a.Qf.set(e, i), i)
          })()
          a.$.set(e, r)
          try {
            return await r
          } finally {
            a.$.get(e) === r && a.$.delete(e)
          }
        },
      },
    )
  },
  XOsz(e, t, n) {
    n.d(t, { c: () => r })
    var a = n("FTEP"),
      i = n("qSci")
    async function r(e) {
      let t = [],
        n = []
      for (let r of e) {
        if ("text" === r || "ansi" === r) continue
        let e = i.Qf.get(r) ?? (0, a.p)(r) ?? (0, a.p)(r)
        "then" in e ? n.push(e) : t.push(e)
      }
      return (
        n.length > 0 &&
          (await Promise.all(n).then((e) => {
            for (let n of e) {
              if (null == n) throw Error("resolvedLanguages: unable to resolve language")
              t.push(n)
            }
          })),
        t
      )
    }
  },
  RMqM(e, t, n) {
    var a = n("I8BT"),
      i = n("cVWv")
    n("v9m6")
    var r = n("KfHj")
    ;(n("RBxM"),
      (0, a.vr)(() => new WebAssembly.Module((0, a.cR)(r.A))),
      n.d(t, { Br: () => a.Br, D4: () => a.D4, G_: () => i.G, Np: () => a.Np, uX: () => i.u }))
  },
  cVWv(e, t, n) {
    var a = n("Cz20"),
      i = n("LQjr"),
      r = n("SbBR"),
      l = n("AS91"),
      s = n("I8BT")
    let o = new TextEncoder(),
      c = a.A,
      d = new TextDecoder("utf-8", { fatal: !0, ignoreBOM: !0 }),
      u = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:^|[^\uD800-\uDBFF])[\uDC00-\uDFFF]/
    function f(e) {
      if (!u.test(e)) return o.encode(e)
      let t = new Uint8Array(3 * e.length),
        n = 0
      for (let a = 0; a < e.length; a++) {
        let i = e.charCodeAt(a)
        if (i < 128) t[n++] = i
        else if (i < 2048) ((t[n++] = 192 | (i >> 6)), (t[n++] = 128 | (63 & i)))
        else {
          if (i >= 55296 && i < 56320) {
            let r = e.charCodeAt(a + 1)
            if (r >= 56320 && r < 57344) {
              let e = 65536 + ((i - 55296) << 10) + (r - 56320)
              ;((t[n++] = 240 | (e >> 18)),
                (t[n++] = 128 | ((e >> 12) & 63)),
                (t[n++] = 128 | ((e >> 6) & 63)),
                (t[n++] = 128 | (63 & e)),
                a++)
              continue
            }
          }
          ;((t[n++] = 224 | (i >> 12)), (t[n++] = 128 | ((i >> 6) & 63)), (t[n++] = 128 | (63 & i)))
        }
      }
      return t.subarray(0, n)
    }
    function h(e, t) {
      let n = Array(t),
        a = 0,
        i = 0
      for (; i < e.length;) {
        let t = e[i]
        if (t < 128) ((n[a++] = t), (i += 1))
        else if (t < 224) ((n[a++] = ((31 & t) << 6) | (63 & e[i + 1])), (i += 2))
        else if (t < 240) ((n[a++] = ((15 & t) << 12) | ((63 & e[i + 1]) << 6) | (63 & e[i + 2])), (i += 3))
        else {
          let r = ((7 & t) << 18) | ((63 & e[i + 1]) << 12) | ((63 & e[i + 2]) << 6) | (63 & e[i + 3])
          ;((n[a++] = 55296 + ((r - 65536) >> 10)), (n[a++] = 56320 + ((r - 65536) & 1023)), (i += 4))
        }
      }
      let r = ""
      for (let e = 0; e < a; e += 4096) r += String.fromCharCode(...n.slice(e, Math.min(e + 4096, a)))
      return r
    }
    function m(e) {
      if (void 0 !== e) {
        if (
          !Array.isArray(e) ||
          2 !== e.length ||
          !Number.isInteger(e[0]) ||
          !Number.isInteger(e[1]) ||
          e[0] < 0 ||
          e[1] < e[0]
        )
          throw TypeError("renderRange must be [startLine, endLine] with 0 <= startLine <= endLine")
        return e
      }
    }
    function p(e, t) {
      t ? e.ref?.() : e.unref?.()
    }
    function g(e) {
      let t = 3 & e
      return 0 === t ? "" : 2 === t ? "\r\n" : (16 & e) != 0 ? "\r" : "\n"
    }
    var v = class e {
      #e
      #t
      #n
      #a
      #i
      #r
      #l = []
      #s
      #o = 0
      #c = 0
      #d
      #u = 0
      #f
      #h = !1
      #m = !1
      constructor(t) {
        ;((this.#n = (0, s.Fe)(t.lang)),
          (this.#t =
            void 0 !== this.#n
              ? void 0 === this.#n.module
                ? this.#n.id
                : 256
              : (0, l.KB)(t.lang)
                ? 0
                : (0, s.t)(t.lang)),
          (this.#a = (0, r.f7)(t)),
          (this.#i = t.cssVariablePrefix ?? "--hls-"),
          (this.#r = t.tokenizeMaxLineLength ?? 0),
          (this.#s = t.onDeferTokenize))
        let n = m(t.renderRange)
        ;((this.#e = e.#p(t.code ?? "", this.#t, this.#n)), this.#g(this.#e, this.#v, n))
      }
      static #p(e, t, n) {
        let a
        if (n?.module !== void 0) {
          let e = new s.xZ(n.module),
            { saveState: t, loadState: r } = e.instance.exports
          a = {
            lex_line: (a, l, s, o, c) => {
              ;(i.bindMemory(), c > 0 && (e.writeInput(i.buffer.subarray(o, o + c)), r()))
              let d = e.lexRecords(n.id, e.writeInput(i.buffer.subarray(a, a + l)), 0 !== s),
                u = e.dv.getUint32(10, !0)
              u > 0 && 65535 === e.dv.getUint16(d + 4, !0) && e.dv.setUint16(d + 4, 0, !0)
              let f = t()
              e.bindMemory()
              let h = (a + l + 47) & -16,
                m = h + u + f + 16
              return (
                m > i.buffer.length && i.grow(m),
                i.buffer.set(e.buffer.subarray(d, d + u + f), h),
                i.dv.setUint32(10, f, !0),
                u
              )
            },
          }
        } else (void 0 !== n || (0, s.M2)()) && (a = (0, s.AT)(() => i, !0))
        let i = new s.xZ((0, s.JR)(), void 0, a),
          r = i.instance.exports,
          l = f(e),
          o = r.liveStage(l.length)
        return (i.bindMemory(), i.buffer.set(l, o), r.liveInitDoc(o, l.length, t), i.bindMemory(), i)
      }
      #x() {
        let e = this.#e
        if (null == e) throw Error("tokenizer is disposed")
        return e
      }
      get #v() {
        return this.#x().instance.exports
      }
      get revision() {
        return (this.#x(), this.#o)
      }
      get lineCount() {
        return (this.#x(), this.#v.liveLineCount())
      }
      get pendingTokenization() {
        return (this.#x(), void 0 !== this.#f || 0 !== this.#v.liveStats(9))
      }
      flush(e) {
        let t = this.#x()
        void 0 !== e && m([0, e])
        let n = this.#v
        this.#h = !1
        let a = ++this.#c,
          i = Math.min(e ?? n.liveLineCount(), n.liveLineCount())
        try {
          this.#y(t, n, i, 1 / 0)
        } finally {
          a === this.#c && this.#e === t && !this.#h && this.pendingTokenization && this.#w(a)
        }
      }
      pause() {
        ;(this.#x(), this.#h || ((this.#h = !0), (this.#c += 1)))
      }
      resume() {
        ;(this.#x(), this.#h && ((this.#h = !1), this.pendingTokenization && this.#w(this.#c)))
      }
      dispose() {
        null != this.#e &&
          ((this.#c += 1),
          (this.#e = void 0),
          (this.#f = void 0),
          void 0 !== this.#d && (this.#d.port1.close(), this.#d.port2.close(), (this.#d = void 0)))
      }
      getLineLength(e) {
        this.#x()
        let t = this.#v
        return (this.#b(e, t), t.liveLineLen(e))
      }
      getLineText(e) {
        let t = this.#x(),
          n = this.#v
        return (this.#b(e, n), this.#j(t, n, e))
      }
      getText() {
        let e = this.#x(),
          t = this.#v,
          n = t.liveLineCount(),
          a = ""
        for (let i = 0; i < n; i++) ((a += this.#j(e, t, i)), (a += g(t.liveLineFlags(i))))
        return a
      }
      #j(e, t, n) {
        let a = t.liveLineTextPtr(n),
          i = t.liveLineByteLen(n)
        if (0 === i) return ""
        let r = e.buffer.subarray(a, a + i)
        try {
          return d.decode(r)
        } catch {
          return h(r, t.liveLineLen(n))
        }
      }
      getLineRecords(e) {
        let t = this.#x(),
          n = this.#v
        this.#b(e, n)
        let a = n.liveLineTokCount(e),
          i = (4 & n.liveLineFlags(e)) != 0
        return {
          revision: this.#o,
          format: i ? "wide32" : "packed24",
          data: new Uint32Array(t.memory.buffer, 0 === a ? 0 : n.liveLineTokPtr(e), i ? 2 * a : a),
        }
      }
      getLineHtml(e) {
        let t = this.getLineText(e)
        if (this.#r > 0 && t.length >= this.#r) return (0, i.Gj)(t)
        let n = this.getLineRecords(e),
          a = "wide32" === n.format,
          l = a ? 2 : 1,
          s = 0,
          o = ""
        for (let e = 0; e < n.data.length; e += l) {
          let l = n.data[e],
            c = a ? l : 0xffffff & l,
            d = a ? n.data[e + 1] : l >>> 24
          if (c <= s) continue
          let u = (0, i.Gj)(t.slice(s, c))
          if (0 === d) o += u
          else {
            let e = this.#l[d]
            if (void 0 === e) {
              let t = "single" === this.#a[0].role,
                n = this.#a[0].styles[d],
                a = t
                  ? { color: n?.color ?? this.#a[0].fg ?? "inherit", ...n?.fontCss }
                  : (0, r.C2)(this.#a, d, this.#i),
                l = ""
              for (let e in a) l += `${e}:${a[e]};`
              ;((e = `<span style="${(0, i.Gj)(l)}">`), (this.#l[d] = e))
            }
            o += e + u + "</span>"
          }
          s = c
        }
        return o + (0, i.Gj)(t.slice(s))
      }
      getLineTokens(e) {
        let t = this.#x(),
          n = this.#v
        this.#b(e, n)
        let a = this.#j(t, n, e),
          i = this.#r
        if (i > 0 && a.length >= i)
          return { tokens: [(0, r.ys)(a, 0, a.length, 0, this.#a, this.#i)], bracketIgnoredRanges: [] }
        let l = n.liveLineTokCount(e),
          s = (4 & n.liveLineFlags(e)) != 0,
          o = n.liveLineTokPtr(e),
          c = new Uint32Array(t.memory.buffer, 0 === l ? 0 : o, s ? 2 * l : l),
          d = [],
          u = [],
          f = 0
        for (let e = 0; e < l; e++) {
          let t = s ? c[2 * e] : 0xffffff & c[e],
            n = s ? c[2 * e + 1] : c[e] >>> 24
          if (t > f) {
            if ((d.push((0, r.ys)(a, f, t, n, this.#a, this.#i)), 0 !== r.D9[n])) {
              let e = u[u.length - 1]
              void 0 !== e && e[1] >= f ? (e[1] = t) : u.push([f, t])
            }
            f = t
          }
        }
        return (
          0 === d.length && a.length > 0 && d.push((0, r.ys)(a, 0, a.length, 0, this.#a, this.#i)),
          { tokens: d, bracketIgnoredRanges: u }
        )
      }
      applyEdits(e, t) {
        let n = this.#x(),
          a = this.#v
        this.#C()
        let i = m(t?.renderRange),
          r = this.#S(e, n, a),
          l = a.liveLineCount()
        if (0 === r.length)
          return (
            this.resume(),
            { revision: this.#o, previousLineCount: l, lineCount: l, lineChanges: [], lines: new Map() }
          )
        ;((this.#c += 1), (this.#h = !1), (this.#m = !0))
        try {
          ;(this.#k(n, a, r), (this.#o += 1))
          let e = this.#g(n, a, i)
          return this.#M(n, a, l, e)
        } finally {
          this.#m = !1
        }
      }
      reset(t, n) {
        let a
        ;(this.#x(), this.#C())
        let i = m(n?.renderRange)
        if ("string" != typeof t) throw TypeError("code must be a string")
        ;((this.#c += 1), (this.#h = !1))
        let r = this.#v.liveLineCount()
        this.#f = void 0
        let l = e.#p(t, this.#t, this.#n)
        this.#e = l
        let s = this.#v
        ;((this.#o += 1), (this.#m = !0))
        try {
          a = this.#g(l, s, i)
        } finally {
          this.#m = !1
        }
        let o = s.liveLineCount()
        return {
          revision: this.#o,
          previousLineCount: r,
          lineCount: o,
          lineChanges: [{ oldStartLine: 0, oldEndLine: r, newStartLine: 0, newEndLine: o }],
          lines: a,
        }
      }
      #C() {
        if (this.#m)
          throw Error(
            "applyEdits and reset cannot be called from onDeferTokenize during an update; use pause, flush, or the reads instead",
          )
      }
      #g(e, t, n) {
        if (void 0 === n) return (t.liveRun(0x7fffffff), e.bindMemory(), new Map())
        let a = this.#c,
          i = n[0] >= t.liveLineCount() ? 0 : Math.min(n[1], t.liveLineCount())
        try {
          return this.#y(e, t, i, performance.now() + 1, n)
        } finally {
          a === this.#c && this.#e === e && !this.#h && this.pendingTokenization && this.#w(a)
        }
      }
      #w(e) {
        if ("u" < typeof MessageChannel) return void setTimeout(() => this.#A(e), 0)
        if (void 0 === this.#d) {
          let e = new MessageChannel()
          ;(e.port1.addEventListener("message", (t) => {
            let n = t.data
            this.#u -= 1
            try {
              "number" == typeof n && this.#A(n)
            } finally {
              0 === this.#u && p(e.port1, !1)
            }
          }),
            e.port1.start(),
            (this.#d = e))
        }
        ;(0 === this.#u && p(this.#d.port1, !0), (this.#u += 1), this.#d.port2.postMessage(e))
      }
      #A(e) {
        if (e !== this.#c || null == this.#e || this.#h) return
        let t = this.#e
        try {
          this.#y(t, this.#v, this.#v.liveLineCount(), performance.now() + 1)
        } finally {
          e === this.#c && this.#e === t && !this.#h && this.pendingTokenization && this.#w(e)
        }
      }
      #y(e, t, n, a, i) {
        let r = this.#c,
          l = new Map(),
          s = new Map(),
          { styles: o, fg: c } = this.#a[0]
        for (; r === this.#c && performance.now() < a;) {
          let r = this.#f
          if (void 0 === r) {
            let l = t.liveStats(10)
            if (0 === t.liveStats(9) || l >= n) break
            if (
              (t.liveRun(1, n, 4096 * (1 / 0 !== a)),
              e.bindMemory(),
              t.liveStats(10) === l || (void 0 === this.#s && (void 0 === i || l < i[0] || l >= i[1])))
            )
              continue
            if (
              ((r = { line: l, byte: 0, text: "", record: 0, start: 0, tokens: [] }),
              (this.#f = r),
              performance.now() >= a)
            )
              break
          }
          let { line: u } = r
          if (u >= n) break
          let f = t.liveLineByteLen(u)
          if (r.byte < f) {
            let n = t.liveLineTextPtr(u),
              i = Math.min(f, r.byte + 65536)
            for (; i < f && (192 & e.buffer[n + i]) == 128;) i++
            let l = e.buffer.subarray(n + r.byte, n + i)
            try {
              r.text += d.decode(l)
            } catch {
              r.text += h(l, l.length)
            }
            if (((r.byte = i), i < f || performance.now() >= a)) continue
          }
          let m = this.#r,
            p = m > 0 && t.liveLineLen(u) >= m ? 0 : t.liveLineTokCount(u),
            g = (4 & t.liveLineFlags(u)) != 0,
            v = new Uint32Array(e.memory.buffer, 0 === p ? 0 : t.liveLineTokPtr(u), g ? 2 * p : p),
            x = Math.min(p, r.record + 256)
          for (; r.record < x; r.record++) {
            let e = r.record,
              t = g ? v[2 * e] : 0xffffff & v[e],
              n = g ? v[2 * e + 1] : v[e] >>> 24
            t > r.start && (r.tokens.push([r.start, o[n]?.color ?? c ?? "", r.text.slice(r.start, t)]), (r.start = t))
          }
          if (
            !(r.record < p) &&
            (0 === r.tokens.length && r.tokens.push([0, r.text.length > 0 ? (c ?? "") : "", r.text]),
            void 0 !== i && u >= i[0] && u < i[1] ? l.set(u, r.tokens) : s.set(u, r.tokens),
            (this.#f = void 0),
            void 0 === i && s.size >= 16)
          ) {
            let e = s
            ;((s = new Map()), this.#s?.(e))
          }
        }
        return (s.size > 0 && this.#s?.(s), l)
      }
      #M(e, t, n, a) {
        let i = t.liveChangesPtr(),
          r = e.dv.getUint32(i, !0),
          l = []
        for (let t = 0; t < r; t++) {
          let n = i + 4 + 16 * t
          l.push({
            oldStartLine: e.dv.getUint32(n, !0),
            oldEndLine: e.dv.getUint32(n + 4, !0),
            newStartLine: e.dv.getUint32(n + 8, !0),
            newEndLine: e.dv.getUint32(n + 12, !0),
          })
        }
        return { revision: this.#o, previousLineCount: n, lineCount: t.liveLineCount(), lineChanges: l, lines: a }
      }
      #b(e, t) {
        if (!Number.isInteger(e) || e < 0 || e >= t.liveLineCount()) throw RangeError(`line ${e} out of range`)
      }
      #S(e, t, n) {
        if (!Array.isArray(e)) throw TypeError("edits must be an array")
        let a = n.liveLineCount(),
          i = []
        for (let t of e) {
          if (null == t || "object" != typeof t || null == t.range)
            throw TypeError("each edit needs a range and newText")
          let { start: e, end: r } = t.range,
            l = t.newText
          if ("string" != typeof l) throw TypeError("newText must be a string")
          for (let t of [e, r]) {
            if (
              null == t ||
              !Number.isInteger(t.line) ||
              !Number.isInteger(t.character) ||
              t.line < 0 ||
              t.character < 0
            )
              throw TypeError("positions must be non-negative integers")
            if (t.line >= a) throw RangeError(`line ${t.line} out of range`)
            if (t.character > n.liveLineLen(t.line))
              throw RangeError(`character ${t.character} past the end of line ${t.line}`)
          }
          if (e.line > r.line || (e.line === r.line && e.character > r.character))
            throw RangeError("range start is after its end")
          i.push({ sl: e.line, sc: e.character, el: r.line, ec: r.character, newText: l })
        }
        i.sort((e, t) =>
          e.sl !== t.sl ? e.sl - t.sl : e.sc !== t.sc ? e.sc - t.sc : e.el !== t.el ? e.el - t.el : e.ec - t.ec,
        )
        for (let e = 1; e < i.length; e++) {
          let t = i[e - 1],
            n = i[e]
          if (
            t.el > n.sl ||
            (t.el === n.sl && t.ec > n.sc) ||
            (t.sl === n.sl && t.sc === n.sc && t.el === n.el && t.ec === n.ec && t.sl === t.el && t.sc === t.ec)
          )
            throw RangeError("edit ranges overlap")
        }
        let r = -1,
          l = "",
          s = (e) => (e !== r && ((l = this.#j(t, n, e)), (r = e)), l),
          o = []
        for (let e of i) {
          if (this.#I(e, n, s)) continue
          let t = o[o.length - 1]
          void 0 !== t && t.el === e.sl
            ? ((t.newText += s(e.sl).slice(t.ec, e.sc) + e.newText), (t.el = e.el), (t.ec = e.ec))
            : o.push(e)
        }
        return o
      }
      #I(e, t, n) {
        let a = e.ec - e.sc
        for (let n = e.sl; n < e.el; n++)
          if ((a += t.liveLineLen(n) + (3 & t.liveLineFlags(n))) > e.newText.length) return !1
        if (a !== e.newText.length) return !1
        if (0 === a) return !0
        let i = 0
        for (let a = e.sl; a <= e.el; a++) {
          let r = n(a),
            l = r.slice(a === e.sl ? e.sc : 0, a === e.el ? e.ec : r.length)
          if (!e.newText.startsWith(l, i)) return !1
          if (((i += l.length), a < e.el)) {
            let n = g(t.liveLineFlags(a))
            if (!e.newText.startsWith(n, i)) return !1
            i += n.length
          }
        }
        return !0
      }
      #k(e, t, n) {
        let a = n.map((e) => f(e.newText)),
          i = 4 + 24 * n.length
        for (let e of a) i += e.length
        let r = t.liveStage(i)
        e.bindMemory()
        let l = 4 + 24 * n.length
        for (let t = 0; t < n.length; t++) {
          let i = r + 4 + 24 * t,
            s = n[t]
          ;(e.dv.setUint32(i, s.sl, !0),
            e.dv.setUint32(i + 4, s.sc, !0),
            e.dv.setUint32(i + 8, s.el, !0),
            e.dv.setUint32(i + 12, s.ec, !0),
            e.dv.setUint32(i + 16, l, !0),
            e.dv.setUint32(i + 20, a[t].length, !0),
            e.buffer.set(a[t], r + l),
            (l += a[t].length))
        }
        ;(e.dv.setUint32(r, n.length, !0),
          t.liveApplyEdits(r, (this.#f?.line ?? -1) + 1),
          (this.#f = void 0),
          e.bindMemory())
      }
    }
    n.d(t, {}, { G: v, u: c })
  },
  duD4(e, t, n) {
    function a(e, [t, n]) {
      return Math.min(n, Math.max(t, e))
    }
    ;((0, Object.defineProperty)(a, "name", { value: "clamp", configurable: !0 }), n.d(t, {}, { q: a }))
  },
}
//# sourceMappingURL=171503.52f6ef236a.js.map
