export const __rspack_esm_ids = [881428]
export const __webpack_modules__ = {
  r5nL(e, t, n) {
    n.d(t, { C: () => u })
    var a = n("alUj"),
      r = n("niyd"),
      l = n("AApV"),
      o = n("TL6G"),
      s = n("bIvi"),
      i = n("v2mk"),
      d = n("s3wR"),
      c = n("e8Ti")
    function u(e) {
      let t,
        n,
        u,
        m,
        f,
        h,
        g = (0, r.c)(19),
        { children: p, getTarget: x, runCommand: v, onFindOpen: b, onFindStateChange: y } = e,
        [w, j] = (0, l.useState)(null)
      g[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => {
            let e, t
            return (
              (e = 0),
              (t = null),
              {
                startCommand(n, a) {
                  if (!(0, i.d)(n, "open-find", "set-find-query", "find-next", "find-previous", "close-find")) return
                  let r = ++e
                  return (
                    (0, i.d)(n, "set-find-query", "close-find") &&
                      (t = { target: a, query: "close-find" === n.type ? "" : n.query }),
                    (n) => {
                      r === e && (j(n ? null : a), n || (t = null))
                    }
                  )
                },
                acceptState: (e, n) =>
                  (!(null != t && (0, d.U)(t.target, e)) || t.query === n.query) && ((t = null), !0),
              }
            )
          }),
          (g[0] = t))
        : (t = g[0])
      let [M] = (0, l.useState)(t)
      g[1] !== M || g[2] !== x || g[3] !== v
        ? ((n = async (e) => {
            let { command: t, ...n } = e,
              a = M.startCommand(t, n),
              r = await (0, c.q)({ ...n, command: t }, v)
            return ((0, d.U)(n, x()) && a?.("accepted" === r), r)
          }),
          (g[1] = M),
          (g[2] = x),
          (g[3] = v),
          (g[4] = n))
        : (n = g[4])
      let S = (0, s.K)(n)
      return (
        g[5] !== S || g[6] !== x || g[7] !== b
          ? ((u = (e) => {
              "open-find" === e.command.type
                ? b?.({ browserTabId: e.browserTabId, conversationId: e.conversationId })
                : (0, d.U)(e, x()) &&
                  ("find-next" === e.command.type || "find-previous" === e.command.type) &&
                  S({ browserTabId: e.browserTabId, conversationId: e.conversationId, command: e.command })
            }),
            (g[5] = S),
            (g[6] = x),
            (g[7] = b),
            (g[8] = u))
          : (u = g[8]),
        (0, o.JX)("browser-sidebar-command", u),
        g[9] !== M || g[10] !== x || g[11] !== y
          ? ((m = (e) => {
              ;(0, d.U)(e, x()) && M.acceptState(e, e.state) && y(e.state)
            }),
            (g[9] = M),
            (g[10] = x),
            (g[11] = y),
            (g[12] = m))
          : (m = g[12]),
        (0, o.JX)("browser-sidebar-find-state", m),
        g[13] !== p || g[14] !== S || g[15] !== w
          ? ((f = p({ runCommand: S, find: { failedTarget: w } })), (g[13] = p), (g[14] = S), (g[15] = w), (g[16] = f))
          : (f = g[16]),
        g[17] !== f ? ((h = (0, a.jsx)(a.Fragment, { children: f })), (g[17] = f), (g[18] = h)) : (h = g[18]),
        h
      )
    }
  },
  NsEU(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("VsZQ"),
      o = n("Uokk"),
      s = n("nMUV"),
      i = n("AXTp"),
      d = n("yGns"),
      c = n("s3wR")
    function u(e) {
      return e.currentTarget.select()
    }
    n.d(
      t,
      {},
      {
        g: function (e) {
          let t,
            n,
            m,
            f,
            h,
            g,
            p,
            x,
            v,
            b,
            y,
            w,
            j,
            M,
            S,
            C,
            k = (0, r.c)(59),
            {
              controller: T,
              focusRequest: F,
              inputId: E,
              target: _,
              state: U,
              domainControl: N,
              onQueryChange: D,
              onClose: I,
              focusPage: A,
            } = e,
            P = (0, l.A)()
          k[0] !== T.find.failedTarget || k[1] !== _
            ? ((t = (0, c.U)(_, T.find.failedTarget)), (k[0] = T.find.failedTarget), (k[1] = _), (k[2] = t))
            : (t = k[2])
          let B = t
          k[3] !== T || k[4] !== A || k[5] !== I || k[6] !== _
            ? ((n = () => {
                ;(I(), T.runCommand({ ..._, command: { type: "close-find" } }), A())
              }),
              (k[3] = T),
              (k[4] = A),
              (k[5] = I),
              (k[6] = _),
              (k[7] = n))
            : (n = k[7])
          let L = n,
            q = U.query.length > 0
          ;(k[8] !== P
            ? ((m = P.formatMessage({ id: "codex.threadFindBar.label.browser", defaultMessage: "Find in page" })),
              (k[8] = P),
              (k[9] = m))
            : (m = k[9]),
            k[10] !== P
              ? ((f = P.formatMessage({
                  id: "codex.threadFindBar.placeholder.browser",
                  defaultMessage: "Find in page\u2026",
                })),
                (k[10] = P),
                (k[11] = f))
              : (f = k[11]),
            k[12] !== T || k[13] !== D || k[14] !== _
              ? ((h = (e) => {
                  ;(D(e), T.runCommand({ ..._, command: { type: "set-find-query", query: e } }))
                }),
                (k[12] = T),
                (k[13] = D),
                (k[14] = _),
                (k[15] = h))
              : (h = k[15]),
            k[16] !== T || k[17] !== _
              ? ((g = (e) => void T.runCommand({ ..._, command: { type: e ? "find-previous" : "find-next" } })),
                (k[16] = T),
                (k[17] = _),
                (k[18] = g))
              : (g = k[18]),
            k[19] !== L ||
            k[20] !== F ||
            k[21] !== E ||
            k[22] !== U.query ||
            k[23] !== m ||
            k[24] !== f ||
            k[25] !== h ||
            k[26] !== g
              ? ((p = (0, a.jsx)(s.rV, {
                  focusRequest: F,
                  id: E,
                  label: m,
                  placeholder: f,
                  value: U.query,
                  onChange: h,
                  onEnter: g,
                  onEscape: L,
                  onFocus: u,
                })),
                (k[19] = L),
                (k[20] = F),
                (k[21] = E),
                (k[22] = U.query),
                (k[23] = m),
                (k[24] = f),
                (k[25] = h),
                (k[26] = g),
                (k[27] = p))
              : (p = k[27]))
          let V = U.matches
          return (
            k[28] !== P
              ? ((x = P.formatMessage({ id: "codex.threadFindBar.previousResult", defaultMessage: "Previous result" })),
                (k[28] = P),
                (k[29] = x))
              : (x = k[29]),
            k[30] !== P
              ? ((v = P.formatMessage({ id: "codex.threadFindBar.nextResult", defaultMessage: "Next result" })),
                (k[30] = P),
                (k[31] = v))
              : (v = k[31]),
            k[32] !== T || k[33] !== _
              ? ((b = () => void T.runCommand({ ..._, command: { type: "find-next" } })),
                (y = () => void T.runCommand({ ..._, command: { type: "find-previous" } })),
                (k[32] = T),
                (k[33] = _),
                (k[34] = b),
                (k[35] = y))
              : ((b = k[34]), (y = k[35])),
            k[36] !== q || k[37] !== U.matches || k[38] !== v || k[39] !== b || k[40] !== y || k[41] !== x
              ? ((w = (0, a.jsx)(s.rr, {
                  isVisible: q,
                  matches: V,
                  previousLabel: x,
                  nextLabel: v,
                  onNext: b,
                  onPrevious: y,
                })),
                (k[36] = q),
                (k[37] = U.matches),
                (k[38] = v),
                (k[39] = b),
                (k[40] = y),
                (k[41] = x),
                (k[42] = w))
              : (w = k[42]),
            k[43] !== B || k[44] !== q || k[45] !== U.activeMatchOrdinal || k[46] !== U.matches
              ? ((j = B
                  ? (0, a.jsx)(s.Af, {
                      isVisible: !0,
                      label: (0, a.jsx)(o.A, {
                        id: "codex.threadFindBar.unavailable",
                        defaultMessage: "Couldn\u2019t search this page",
                      }),
                    })
                  : (0, a.jsx)(d.k, {
                      active: U.activeMatchOrdinal,
                      hasQuery: q,
                      isPending: !1,
                      totalMatches: U.matches,
                    })),
                (k[43] = B),
                (k[44] = q),
                (k[45] = U.activeMatchOrdinal),
                (k[46] = U.matches),
                (k[47] = j))
              : (j = k[47]),
            k[48] !== P
              ? ((M = P.formatMessage({ id: "codex.threadFindBar.close", defaultMessage: "Close find" })),
                (k[48] = P),
                (k[49] = M))
              : (M = k[49]),
            k[50] !== L || k[51] !== M
              ? ((S = (0, a.jsx)(s.$1, { label: M, onClose: L })), (k[50] = L), (k[51] = M), (k[52] = S))
              : (S = k[52]),
            k[53] !== N || k[54] !== w || k[55] !== j || k[56] !== S || k[57] !== p
              ? ((C = (0, a.jsxs)(i.N, { children: [p, N, w, j, S] })),
                (k[53] = N),
                (k[54] = w),
                (k[55] = j),
                (k[56] = S),
                (k[57] = p),
                (k[58] = C))
              : (C = k[58]),
            C
          )
        },
      },
    )
  },
  e8Ti(e, t, n) {
    var a = n("WFY2")
    n.d(
      t,
      {},
      {
        q: async function (e, t) {
          try {
            return await t(e)
          } catch (t) {
            return (
              a.v.error("Browser page command failed", { safe: { command: e.command.type }, sensitive: { error: t } }),
              "failed"
            )
          }
        },
      },
    )
  },
  s3wR(e, t, n) {
    n.d(
      t,
      {},
      {
        U: function (e, t) {
          return null != e && null != t && e.browserTabId === t.browserTabId && e.conversationId === t.conversationId
        },
      },
    )
  },
  Pti6(e, t, n) {
    var a = n("RqCy"),
      r = n("tSEg")
    let l = (0, a.Es)(r.GD, (e) => e.signal$(null, [])),
      o = (0, a.Ee)(r.GD, (e, { get: t }) => e.derived$(null, () => t(l).some((e) => t(e))))
    n.d(
      t,
      {},
      {
        N: function (e, t) {
          let n = e.resolve(l)
          return (
            n.set((e) => [...e, t]),
            () => {
              n.set((e) => e.filter((e) => e !== t))
            }
          )
        },
        x: o,
      },
    )
  },
  JvtY(e, t, n) {
    var a = n("GaA7")
    n.d(
      t,
      {},
      {
        e: async function (e) {
          let t = a.appServices.browserHost
          return null == t ? "page-unavailable" : t.runPageCommand(e)
        },
      },
    )
  },
  nMUV(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("B1bV"),
      o = n("K2kJ"),
      s = n("s3Uq"),
      i = n("on57"),
      d = n("AApV"),
      c = n("ygO2"),
      u = n("HOLv"),
      m = n("xw4A")
    n.d(
      t,
      {},
      {
        $1: function (e) {
          let t,
            n,
            l,
            o = (0, r.c)(5),
            { label: i, onClose: d } = e
          return (
            o[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)("div", { className: "ms-2 me-2 h-4 w-px bg-border" })), (o[0] = t))
              : (t = o[0]),
            o[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((n = (0, a.jsx)(u.I, { className: "text-default", "aria-hidden": !1, asset: s.Q })), (o[1] = n))
              : (n = o[1]),
            o[2] !== i || o[3] !== d
              ? ((l = (0, a.jsxs)("div", {
                  className: "col-[3/4] row-[1] flex h-[44px] items-center pe-4",
                  children: [
                    t,
                    (0, a.jsx)(c.$, {
                      className: "-m-0.5 size-6",
                      size: "icon",
                      color: "ghost",
                      uniform: !0,
                      onClick: d,
                      "aria-label": i,
                      children: n,
                    }),
                  ],
                })),
                (o[2] = i),
                (o[3] = d),
                (o[4] = l))
              : (l = o[4]),
            l
          )
        },
        Af: function (e) {
          let t,
            n,
            l = (0, r.c)(5),
            { isVisible: o, label: s } = e,
            d = o ? "max-h-9 translate-y-0 py-2 opacity-100" : "max-h-0 -translate-y-2 py-0 opacity-0"
          return (
            l[0] !== d
              ? ((t = (0, i.A)(
                  "text-codex-description pointer-events-none col-[1/4] row-[2] min-w-0 px-4 text-end text-base leading-6 transition-[max-height,opacity,padding,translate] duration-basic ease-out",
                  d,
                )),
                (l[0] = d),
                (l[1] = t))
              : (t = l[1]),
            l[2] !== s || l[3] !== t
              ? ((n = (0, a.jsx)("span", { className: t, children: s })), (l[2] = s), (l[3] = t), (l[4] = n))
              : (n = l[4]),
            n
          )
        },
        rV: function (e) {
          let t,
            n,
            l,
            s,
            i,
            c,
            f,
            h,
            g = (0, r.c)(27),
            {
              autoFocus: p,
              focusRequest: x,
              id: v,
              isLoading: b,
              label: y,
              onChange: w,
              onEnter: j,
              onEscape: M,
              onFocus: S,
              placeholder: C,
              value: k,
            } = e,
            T = void 0 === p || p,
            F = void 0 !== b && b,
            E = (0, d.useRef)(null)
          ;(g[0] !== x
            ? ((t = () => {
                let e = E.current
                null != e && x?.consume() && (e.focus(), e.select())
              }),
              (n = [x]),
              (g[0] = x),
              (g[1] = t),
              (g[2] = n))
            : ((t = g[1]), (n = g[2])),
            (0, d.useLayoutEffect)(t, n),
            g[3] !== F
              ? ((l = F
                  ? (0, a.jsx)(m.A, { "aria-hidden": !0, className: "size-4 animate-spin text-default" })
                  : (0, a.jsx)(u.I, { className: "text-default", "aria-hidden": !1, asset: o.Y })),
                (g[3] = F),
                (g[4] = l))
              : (l = g[4]),
            g[5] !== v || g[6] !== y
              ? ((s = (0, a.jsx)("label", { className: "sr-only", htmlFor: v, children: y })),
                (g[5] = v),
                (g[6] = y),
                (g[7] = s))
              : (s = g[7]))
          let _ = F || void 0
          return (
            g[8] !== w
              ? ((i = (e) => {
                  w(e.target.value)
                }),
                (g[8] = w),
                (g[9] = i))
              : (i = g[9]),
            g[10] !== j || g[11] !== M
              ? ((c = (e) => {
                  if (
                    ("Enter" === e.key || "Escape" === e.key) &&
                    (e.nativeEvent.isComposing || 229 === e.nativeEvent.keyCode)
                  )
                    return void e.stopPropagation()
                  if ("Enter" === e.key) {
                    ;(e.preventDefault(), j(e.shiftKey))
                    return
                  }
                  "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), M())
                }),
                (g[10] = j),
                (g[11] = M),
                (g[12] = c))
              : (c = g[12]),
            g[13] !== T ||
            g[14] !== v ||
            g[15] !== y ||
            g[16] !== S ||
            g[17] !== C ||
            g[18] !== _ ||
            g[19] !== i ||
            g[20] !== c ||
            g[21] !== k
              ? ((f = (0, a.jsx)("input", {
                  id: v,
                  type: "text",
                  ref: E,
                  autoFocus: T,
                  value: k,
                  "aria-busy": _,
                  "aria-label": y,
                  placeholder: C,
                  className:
                    "h-6 min-w-0 flex-1 bg-transparent text-base leading-6 text-default outline-none placeholder:text-tertiary",
                  "data-codex-find-input": !0,
                  onChange: i,
                  onFocus: S,
                  onKeyDown: c,
                })),
                (g[13] = T),
                (g[14] = v),
                (g[15] = y),
                (g[16] = S),
                (g[17] = C),
                (g[18] = _),
                (g[19] = i),
                (g[20] = c),
                (g[21] = k),
                (g[22] = f))
              : (f = g[22]),
            g[23] !== f || g[24] !== l || g[25] !== s
              ? ((h = (0, a.jsxs)("div", {
                  className: "col-[1/2] row-[1] flex h-[44px] min-w-0 items-center gap-2 ps-4",
                  children: [l, s, f],
                })),
                (g[23] = f),
                (g[24] = l),
                (g[25] = s),
                (g[26] = h))
              : (h = g[26]),
            h
          )
        },
        rr: function (e) {
          let t,
            n,
            o,
            s,
            d,
            m,
            f,
            h = (0, r.c)(18),
            { isVisible: g, matches: p, nextLabel: x, onNext: v, onPrevious: b, previousLabel: y } = e,
            w = g
              ? "max-h-9 translate-y-0 border-t py-2 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 border-t-0 py-0 opacity-0"
          h[0] !== w
            ? ((t = (0, i.A)(
                "col-[1/4] row-[2] flex min-w-0 items-center border-default px-4 text-base leading-6 transition-[border-width,max-height,opacity,padding,translate] duration-basic ease-out",
                w,
              )),
              (h[0] = w),
              (h[1] = t))
            : (t = h[1])
          let j = 0 === p
          ;(h[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(u.I, { "aria-hidden": !1, asset: l.l })), (h[2] = n))
            : (n = h[2]),
            h[3] !== b || h[4] !== y || h[5] !== j
              ? ((o = (0, a.jsx)(c.$, {
                  className: "h-4 w-4 p-0 text-codex-description",
                  size: "icon",
                  color: "ghost",
                  uniform: !0,
                  onClick: b,
                  disabled: j,
                  "aria-label": y,
                  children: n,
                })),
                (h[3] = b),
                (h[4] = y),
                (h[5] = j),
                (h[6] = o))
              : (o = h[6]))
          let M = 0 === p
          return (
            h[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, a.jsx)(u.I, { className: "rotate-180", "aria-hidden": !1, asset: l.l })), (h[7] = s))
              : (s = h[7]),
            h[8] !== x || h[9] !== v || h[10] !== M
              ? ((d = (0, a.jsx)(c.$, {
                  className: "h-4 w-4 p-0 text-codex-description",
                  size: "icon",
                  color: "ghost",
                  uniform: !0,
                  onClick: v,
                  disabled: M,
                  "aria-label": x,
                  children: s,
                })),
                (h[8] = x),
                (h[9] = v),
                (h[10] = M),
                (h[11] = d))
              : (d = h[11]),
            h[12] !== o || h[13] !== d
              ? ((m = (0, a.jsxs)("div", { className: "flex items-center gap-3", children: [o, d] })),
                (h[12] = o),
                (h[13] = d),
                (h[14] = m))
              : (m = h[14]),
            h[15] !== t || h[16] !== m
              ? ((f = (0, a.jsx)("div", { className: t, children: m })), (h[15] = t), (h[16] = m), (h[17] = f))
              : (f = h[17]),
            f
          )
        },
      },
    )
  },
  AXTp(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("on57")
    n.d(
      t,
      {},
      {
        N: function (e) {
          let t,
            n,
            o = (0, r.c)(5),
            { children: s, className: i } = e
          return (
            o[0] !== i
              ? ((t = (0, l.A)(
                  "no-drag pointer-events-auto grid w-[340px] max-w-full grid-cols-[minmax(0,1fr)_auto_auto] overflow-hidden rounded-[20px] border-[0.5px] border-default bg-surface-secondary shadow-[0px_8px_16px_-4px_rgba(0,0,0,0.12)]",
                  i,
                )),
                (o[0] = i),
                (o[1] = t))
              : (t = o[1]),
            o[2] !== s || o[3] !== t
              ? ((n = (0, a.jsx)("div", { className: t, children: s })), (o[2] = s), (o[3] = t), (o[4] = n))
              : (n = o[4]),
            n
          )
        },
      },
    )
  },
  dZTS(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("AApV"),
      o = n("ZZ6D"),
      s = n("wD9O"),
      i = n("i7gm"),
      d = n("TNWb")
    function c() {
      return !1
    }
    n.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            n,
            u,
            m,
            f = (0, r.c)(10),
            { children: h } = e,
            g = (0, s.dz)(),
            p = (0, o.a)()
          if ((0, l.useSyncExternalStore)(d.tb, d.zf, c)) return null
          let x = 16 + p.right
          if (
            (f[0] !== x ? ((t = { right: x }), (f[0] = x), (f[1] = t)) : (t = f[1]),
            f[2] !== g ? ((n = { zoom: g }), (f[2] = g), (f[3] = n)) : (n = f[3]),
            f[4] !== h || f[5] !== n
              ? ((u = (0, a.jsx)("div", { className: "max-w-[70vw]", style: n, children: h })),
                (f[4] = h),
                (f[5] = n),
                (f[6] = u))
              : (u = f[6]),
            f[7] !== t || f[8] !== u)
          ) {
            let e = (0, a.jsx)("div", {
              className: "pointer-events-none fixed top-2 z-[55] flex justify-end",
              style: t,
              children: u,
            })
            ;((m = "u" < typeof document ? e : (0, a.jsx)(i.s, { container: document.body, children: e })),
              (f[7] = t),
              (f[8] = u),
              (f[9] = m))
          } else m = f[9]
          return m
        },
      },
    )
  },
  Xyus(e, t, n) {
    n.d(t, { I: () => ee, Y: () => X })
    var a = n("alUj"),
      r = n("niyd"),
      l = n("on57"),
      o = n("fo2r"),
      s = n("AApV"),
      i = n("TwSq"),
      d = n("TNWb"),
      c = n("tSEg"),
      u = n("r5nL"),
      m = n("NsEU"),
      f = n("JvtY"),
      h = n("JyQW"),
      g = n("lXpK"),
      p = n("bPeV"),
      x = n("LrxE"),
      v = n("Yecv"),
      b = n("VsZQ"),
      y = n("ygO2"),
      w = n("HOLv")
    function j(e) {
      let t,
        n,
        l,
        s,
        d,
        u,
        m,
        f,
        j,
        M,
        S,
        C,
        k,
        T,
        F,
        E,
        _ = (0, r.c)(47),
        { browserController: U } = e,
        N = (0, o.gh)(c.GD),
        D = (0, b.A)(),
        I = (0, o.Ul)(i.Jz)
      _[0] !== D
        ? ((t = D.formatMessage({ id: "codex.threadFindBar.fileFilter", defaultMessage: "Search file" })),
          (_[0] = D),
          (_[1] = t))
        : (t = _[1])
      let A = t,
        P = (0, o.Ul)(i.l0),
        B = (0, o.Ul)(i.YP),
        L = (0, o.Ul)(i.wo),
        q = "chatgpt-thread" === N.value.routeKind
      _[2] !== D || _[3] !== q
        ? ((n = q
            ? D.formatMessage({ id: "chatgpt.threadFindBar.chatFilter", defaultMessage: "Search chat" })
            : D.formatMessage({ id: "codex.threadFindBar.chatFilter", defaultMessage: "Search chat" })),
          (_[2] = D),
          (_[3] = q),
          (_[4] = n))
        : (n = _[4])
      let V = n
      _[5] !== D
        ? ((l = D.formatMessage({ id: "codex.threadFindBar.diffFilter", defaultMessage: "Search diffs" })),
          (_[5] = D),
          (_[6] = l))
        : (l = _[6])
      let R = l
      _[7] !== D
        ? ((s = D.formatMessage({ id: "codex.threadFindBar.browserFilter", defaultMessage: "Search browser page" })),
          (_[7] = D),
          (_[8] = s))
        : (s = _[8])
      let z = s
      _[9] !== U || _[10] !== P || _[11] !== L || _[12] !== N
        ? ((d = (e) => {
            if (e === L) return
            if ("browser" === L) {
              ;(null != P && U.runCommand({ ...P, command: { type: "close-find" } }),
                (0, i.kB)(N, e),
                (0, i.X0)(N, i.s_))
              return
            }
            let t = N.get(i.sq)
            ;((0, i.kB)(N, e),
              "browser" === e &&
                t.length > 0 &&
                null != P &&
                U.runCommand({ ...P, command: { type: "set-find-query", query: t } }))
          }),
          (_[9] = U),
          (_[10] = P),
          (_[11] = L),
          (_[12] = N),
          (_[13] = d))
        : (d = _[13])
      let K = d
      if ("page" === L || (null == B && null == P && null == I)) return null
      ;(_[14] !== V ? ((u = { label: V, asset: g._ }), (_[14] = V), (_[15] = u)) : (u = _[15]),
        _[16] !== R ? ((m = { label: R, asset: v.L }), (_[16] = R), (_[17] = m)) : (m = _[17]),
        _[18] !== A ? ((f = { label: A, asset: p.f }), (_[18] = A), (_[19] = f)) : (f = _[19]),
        _[20] !== z ? ((j = { label: z, asset: x.b }), (_[20] = z), (_[21] = j)) : (j = _[21]),
        _[22] !== u || _[23] !== m || _[24] !== f || _[25] !== j
          ? ((M = { conversation: u, diff: m, file: f, browser: j }),
            (_[22] = u),
            (_[23] = m),
            (_[24] = f),
            (_[25] = j),
            (_[26] = M))
          : (M = _[26]))
      let G = M
      _[27] !== L || _[28] !== G || _[29] !== K
        ? ((S = (e, t) => {
            let { label: n, asset: r } = G[e]
            return (0, a.jsx)(h.m, {
              content: t ?? n,
              children: (0, a.jsx)(y.$, {
                className: "-m-0.5 size-6",
                size: "icon",
                color: L === e ? "ghostActive" : "ghost",
                uniform: !0,
                onClick: () => K(e),
                "aria-pressed": L === e,
                "aria-label": n,
                children: (0, a.jsx)(w.I, { "aria-hidden": !1, asset: r }),
              }),
            })
          }),
          (_[27] = L),
          (_[28] = G),
          (_[29] = K),
          (_[30] = S))
        : (S = _[30])
      let O = S
      return (
        _[31] !== O ? ((C = O("conversation")), (_[31] = O), (_[32] = C)) : (C = _[32]),
        _[33] !== B || _[34] !== O
          ? ((k = null == B ? null : O("diff")), (_[33] = B), (_[34] = O), (_[35] = k))
          : (k = _[35]),
        _[36] !== I || _[37] !== O
          ? ((T = null == I ? null : O("file", I.title)), (_[36] = I), (_[37] = O), (_[38] = T))
          : (T = _[38]),
        _[39] !== P || _[40] !== O
          ? ((F = null == P ? null : O("browser")), (_[39] = P), (_[40] = O), (_[41] = F))
          : (F = _[41]),
        _[42] !== C || _[43] !== k || _[44] !== T || _[45] !== F
          ? ((E = (0, a.jsxs)("div", {
              className: "col-[2/3] row-[1] flex h-[44px] items-center justify-center gap-2",
              children: [C, k, T, F],
            })),
            (_[42] = C),
            (_[43] = k),
            (_[44] = T),
            (_[45] = F),
            (_[46] = E))
          : (E = _[46]),
        E
      )
    }
    function M(e) {
      let t,
        n,
        l,
        s = (0, r.c)(8),
        { children: d } = e,
        m = (0, o.gh)(c.GD)
      return (
        s[0] !== m ? ((t = () => m.get(i.l0)), (s[0] = m), (s[1] = t)) : (t = s[1]),
        s[2] !== m ? ((n = (e) => (0, i.X0)(m, e)), (s[2] = m), (s[3] = n)) : (n = s[3]),
        s[4] !== d || s[5] !== t || s[6] !== n
          ? ((l = (0, a.jsx)(u.C, { getTarget: t, runCommand: f.e, onFindStateChange: n, children: d })),
            (s[4] = d),
            (s[5] = t),
            (s[6] = n),
            (s[7] = l))
          : (l = s[7]),
        l
      )
    }
    function S(e) {
      let t,
        n,
        l,
        s,
        d,
        u,
        f = (0, r.c)(21),
        { controller: h } = e,
        g = (0, o.gh)(c.GD),
        p = (0, o.Ul)(i.l0),
        x = (0, o.Ul)(i.BU),
        v = (0, o.Ul)(i.lS),
        b = (0, o.Ul)(i.aL),
        y = (0, o.Ul)(i.wo),
        w = (0, o.Ul)(i.eb),
        M = (0, o.Ul)(i.sq)
      return null != p && w && "browser" === y
        ? (f[0] !== M || f[1] !== b ? ((t = { ...b, query: M }), (f[0] = M), (f[1] = b), (f[2] = t)) : (t = f[2]),
          f[3] !== h ? ((n = (0, a.jsx)(j, { browserController: h })), (f[3] = h), (f[4] = n)) : (n = f[4]),
          f[5] !== g
            ? ((l = (e) => (0, i.fX)(g, e)),
              (s = () => {
                ;((0, i.SY)(g), (0, i.X0)(g, { query: "", matches: 0, activeMatchOrdinal: 0 }))
              }),
              (f[5] = g),
              (f[6] = l),
              (f[7] = s))
            : ((l = f[6]), (s = f[7])),
          f[8] !== g || f[9] !== p ? ((d = () => (0, i.$C)(g, p)), (f[8] = g), (f[9] = p), (f[10] = d)) : (d = f[10]),
          f[11] !== h ||
          f[12] !== v ||
          f[13] !== x ||
          f[14] !== t ||
          f[15] !== n ||
          f[16] !== l ||
          f[17] !== s ||
          f[18] !== d ||
          f[19] !== p
            ? ((u = (0, a.jsx)(m.g, {
                controller: h,
                focusRequest: v,
                inputId: x,
                target: p,
                state: t,
                domainControl: n,
                onQueryChange: l,
                onClose: s,
                focusPage: d,
              })),
              (f[11] = h),
              (f[12] = v),
              (f[13] = x),
              (f[14] = t),
              (f[15] = n),
              (f[16] = l),
              (f[17] = s),
              (f[18] = d),
              (f[19] = p),
              (f[20] = u))
            : (u = f[20]),
          u)
        : null
    }
    var C = n("nMUV")
    function k() {
      let e,
        t,
        n,
        l = (0, r.c)(7),
        s = (0, o.gh)(c.GD),
        d = (0, b.A)()
      return (
        l[0] !== d
          ? ((e = d.formatMessage({ id: "codex.threadFindBar.close", defaultMessage: "Close find" })),
            (l[0] = d),
            (l[1] = e))
          : (e = l[1]),
        l[2] !== s
          ? ((t = () => {
              ;(0, i.SY)(s)
            }),
            (l[2] = s),
            (l[3] = t))
          : (t = l[3]),
        l[4] !== e || l[5] !== t
          ? ((n = (0, a.jsx)(C.$1, { label: e, onClose: t })), (l[4] = e), (l[5] = t), (l[6] = n))
          : (n = l[6]),
        n
      )
    }
    var T = n("AXTp"),
      F = n("ZU27"),
      E = n("gbrq"),
      _ = n("nKJ6"),
      U = n("jDEJ"),
      N = n("DU0b"),
      D = n("tO3J"),
      I = n("TL6G")
    let A = "[data-pierre-editor-surface], [data-editor-search-surface], [data-artifact-search-surface]"
    function P(e) {
      let t,
        n,
        a,
        l,
        u,
        m,
        f,
        h,
        g,
        p,
        x,
        v = (0, r.c)(33),
        { browserController: b } = e,
        y = (0, o.gh)(c.GD),
        w = (0, o.Ul)(F.It.tabs$),
        j = (0, o.Ul)(F.It.activeTab$),
        M = (0, o.Ul)(E.SZ)
      v[0] !== y ? ((t = (0, _.getThreadBrowserConversationId)(y)), (v[0] = y), (v[1] = t)) : (t = v[1])
      let S = t
      v[2] !== j || v[3] !== M
        ? ((n = M ? (0, _.getThreadBrowserTabIdFromPanelTab)(j) : null), (v[2] = j), (v[3] = M), (v[4] = n))
        : (n = v[4])
      let C = n
      v[5] !== C || v[6] !== M || v[7] !== w
        ? ((a = M ? (C ?? w.map(_.getThreadBrowserTabIdFromPanelTab).find(B)) : null),
          (v[5] = C),
          (v[6] = M),
          (v[7] = w),
          (v[8] = a))
        : (a = v[8])
      let k = a
      ;(v[9] !== S || v[10] !== k || v[11] !== y
        ? ((l = () => {
            ;(0, i.nf)(y, null != S && null != k ? { conversationId: S, browserTabId: k } : null)
          }),
          (u = [S, k, y]),
          (v[9] = S),
          (v[10] = k),
          (v[11] = y),
          (v[12] = l),
          (v[13] = u))
        : ((l = v[12]), (u = v[13])),
        (0, s.useEffect)(l, u),
        v[14] !== C || v[15] !== b || v[16] !== S || v[17] !== y
          ? ((m = function (e) {
              let { selectDefaultTarget: t } = void 0 === e ? {} : e,
                n = void 0 !== t && t,
                a = (0, i._d)(y)
              if (null != a) {
                if (!y.get(i.eb)) {
                  let e = V()
                  null != e && (0, i.aM)(y, e)
                }
                ;(0, i.KE)(y, a)
                return
              }
              if (R()) return
              let r = y.get(i.BU),
                l = null != S && null != C ? { conversationId: S, browserTabId: C } : null,
                o =
                  null != l &&
                  (function ({ browserTabId: e, conversationId: t }) {
                    let n = document.activeElement
                    return (
                      n instanceof HTMLElement &&
                      (("webview" === n.tagName.toLowerCase() &&
                        n.getAttribute("data-browser-sidebar-conversation-id") === t &&
                        (n.getAttribute("data-browser-sidebar-browser-tab-id") ?? e) === e) ||
                        null != n.closest('[data-app-shell-focus-area="right-panel"]'))
                    )
                  })(l)
                    ? l
                    : null,
                s = !n && document.activeElement?.id === r
              if (s && "page" === y.get(i.wo)) return void (0, i.uH)(y, { selectDefaultTarget: !1 })
              let d = s || n ? void 0 : V(),
                c = y.get(i.l0),
                u = y.get(i.YP),
                m = y.get(i.uj)
              if (
                (s
                  ? (m = (0, i.x3)({
                      currentDomain: y.get(i.wo),
                      hasDiffSource: null != u,
                      hasBrowserTarget: null != c,
                      hasFileTarget: null != y.get(i.Jz),
                    }))
                  : null != o
                    ? (m = "browser")
                    : "file" === m && null == y.get(i.Jz)
                      ? (m = "conversation")
                      : "diff" === m && null == u && (m = "conversation"),
                null != o && (0, i.nf)(y, o),
                L(y, m, d),
                "browser" === m)
              ) {
                let e = d ?? y.get(i.sq),
                  t = o ?? c
                e.length > 0 && null != t && b.runCommand({ ...t, command: { type: "set-find-query", query: e } })
              }
              ;(0, i.uH)(y, { selectDefaultTarget: !s })
            }),
            (v[14] = C),
            (v[15] = b),
            (v[16] = S),
            (v[17] = y),
            (v[18] = m))
          : (m = v[18]))
      let T = m
      v[19] !== y
        ? ((f = function () {
            return document.activeElement?.closest("[data-content-search-file]") != null && null == (0, i._d)(y)
          }),
          (v[19] = y),
          (v[20] = f))
        : (f = v[20])
      let U = f
      ;(v[21] !== U || v[22] !== T || v[23] !== y
        ? ((h = () => {
            if (!U()) {
              if ((0, d.zf)() && ("page" === y.get(i.uj) || (y.get(i.eb) && "page" === y.get(i.wo))))
                return void window.requestAnimationFrame(() => {
                  ;(0, d.zf)() || T({ selectDefaultTarget: !0 })
                })
              T()
            }
          }),
          (v[21] = U),
          (v[22] = T),
          (v[23] = y),
          (v[24] = h))
        : (h = v[24]),
        (0, I.JX)("find-in-thread", h),
        v[25] !== U || v[26] !== b || v[27] !== y
          ? ((g = (e) => {
              if (!(U() || (null == (0, i._d)(y) && R(e))) && y.get(i.eb) && !("page" === y.get(i.wo) && (0, d.zf)())) {
                if ("browser" === y.get(i.wo)) {
                  let t = y.get(i.l0)
                  null != t && b.runCommand({ ...t, command: { type: "next" === e ? "find-next" : "find-previous" } })
                  return
                }
                "next" === e ? (0, i.Xl)(y) : (0, i.LD)(y)
              }
            }),
            (v[25] = U),
            (v[26] = b),
            (v[27] = y),
            (v[28] = g))
          : (g = v[28]))
      let N = g
      return (
        v[29] !== N
          ? ((p = () => {
              N("next")
            }),
            (v[29] = N),
            (v[30] = p))
          : (p = v[30]),
        (0, I.JX)("find-next-in-thread", p),
        v[31] !== N
          ? ((x = () => {
              N("previous")
            }),
            (v[31] = N),
            (v[32] = x))
          : (x = v[32]),
        (0, I.JX)("find-previous-in-thread", x),
        null
      )
    }
    function B(e) {
      return null != e
    }
    function L(e, t, n) {
      ;(t !== e.get(i.wo) && (0, i.kB)(e, t),
        null != n && ("browser" === t ? (0, i.fX)(e, n) : n !== e.get(i.sq) && (0, i.aM)(e, n)))
    }
    function q(e) {
      let t = document.activeElement
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement) {
        if (e && !e.contains(t)) return null
        let { selectionStart: n, selectionEnd: a } = t
        return null == n || null == a ? "" : t.value.slice(n, a)
      }
      let n = window.getSelection?.()
      if (e && n)
        for (let t = 0; t < n.rangeCount; t++) {
          let a = n.getRangeAt(t)
          if (!a.collapsed && !e.contains(a.commonAncestorContainer)) return null
        }
      return n?.toString() ?? ""
    }
    function V(e = q()) {
      let t = e?.trim()
      if (t) return /[\r\n]/.test(t) ? "" : t
    }
    function R(e) {
      let t = document.activeElement,
        n = t?.closest(A) ?? t?.closest("[data-app-shell-tab-panel-controller]")?.querySelector(A)
      if (null == n || null != n.closest("[inert]")) return !1
      let a = n.closest("[data-app-shell-tab-panel-controller]")?.querySelector("[data-pierre-find-input-id]")
          ?.dataset.pierreFindInputId,
        r = n.querySelector("[data-codex-find-input]") ?? (null == a ? null : document.getElementById(a)),
        l = n.matches("[data-artifact-search-surface]")
          ? n
          : (r ??
            n.querySelector("diffs-container")?.shadowRoot?.querySelector("[data-content]") ??
            n.querySelector(".cm-content"))
      if (null == l) return !1
      let o = (0, U.Z)()
      return (
        l.dispatchEvent(
          new KeyboardEvent("keydown", {
            bubbles: !0,
            cancelable: !0,
            composed: !0,
            ctrlKey: !o,
            key: null == e ? "f" : "g",
            metaKey: o,
            shiftKey: "previous" === e,
          }),
        ),
        !0
      )
    }
    function z() {
      let e,
        t,
        n,
        l,
        s,
        d,
        u = (0, r.c)(31),
        m = (0, o.gh)(c.GD),
        f = (0, o.Ul)(i.BU),
        h = (0, o.Ul)(i.lS),
        g = (0, b.A)(),
        p = (0, o.Ul)(i.hj),
        x = (0, o.Ul)(i.wo),
        v = (0, o.Ul)(i.Sp),
        y = (0, o.Ul)(i.sq),
        w = "chatgpt-thread" === m.value.routeKind
      u[0] !== x || u[1] !== g || u[2] !== w
        ? ((e =
            "diff" === x
              ? g.formatMessage({ id: "codex.threadFindBar.placeholder.review", defaultMessage: "Search diff\u2026" })
              : w
                ? g.formatMessage({ id: "chatgpt.threadFindBar.placeholder", defaultMessage: "Search chat\u2026" })
                : g.formatMessage({ id: "codex.threadFindBar.placeholder", defaultMessage: "Search chat\u2026" })),
          (u[0] = x),
          (u[1] = g),
          (u[2] = w),
          (u[3] = e))
        : (e = u[3])
      let j = e
      u[4] !== g || u[5] !== w
        ? ((t = w
            ? g.formatMessage({ id: "chatgpt.threadFindBar.label", defaultMessage: "Find in chat" })
            : g.formatMessage({ id: "codex.threadFindBar.label", defaultMessage: "Find in chat" })),
          (u[4] = g),
          (u[5] = w),
          (u[6] = t))
        : (t = u[6])
      let M = t
      if ("diff" === x) {
        let e
        ;(u[7] !== g
          ? ((e = g.formatMessage({ id: "codex.threadFindBar.label.diff", defaultMessage: "Find in diff" })),
            (u[7] = g),
            (u[8] = e))
          : (e = u[8]),
          (M = e))
      }
      if ("page" === x) {
        let e, t
        ;(u[9] !== g
          ? ((e = g.formatMessage({ id: "codex.pageFindBar.placeholder", defaultMessage: "Find in Page\u2026" })),
            (u[9] = g),
            (u[10] = e))
          : (e = u[10]),
          (j = e),
          u[11] !== g
            ? ((t = g.formatMessage({ id: "codex.pageFindBar.label", defaultMessage: "Find in Page" })),
              (u[11] = g),
              (u[12] = t))
            : (t = u[12]),
          (M = t))
      }
      if ("file" === x) {
        let e, t
        ;(u[13] !== g
          ? ((e = g.formatMessage({ id: "textFileEditor.find.placeholder", defaultMessage: "Find in file\u2026" })),
            (u[13] = g),
            (u[14] = e))
          : (e = u[14]),
          (j = e),
          u[15] !== g
            ? ((t = g.formatMessage({ id: "textFileEditor.find.label", defaultMessage: "Find in file" })),
              (u[15] = g),
              (u[16] = t))
            : (t = u[16]),
          (M = t))
      }
      let S = "file" === x ? p.pending : v
      return (
        u[17] !== m
          ? ((n = (e) => {
              ;(0, i.aM)(m, e)
            }),
            (l = (e) => {
              ;(0, i.iz)(m, { shift: e })
            }),
            (s = () => {
              ;(0, i.SY)(m)
            }),
            (u[17] = m),
            (u[18] = n),
            (u[19] = l),
            (u[20] = s))
          : ((n = u[18]), (l = u[19]), (s = u[20])),
        u[21] !== h ||
        u[22] !== f ||
        u[23] !== M ||
        u[24] !== j ||
        u[25] !== y ||
        u[26] !== S ||
        u[27] !== n ||
        u[28] !== l ||
        u[29] !== s
          ? ((d = (0, a.jsx)(C.rV, {
              focusRequest: h,
              id: f,
              isLoading: S,
              label: M,
              placeholder: j,
              value: y,
              onChange: n,
              onEnter: l,
              onEscape: s,
            })),
            (u[21] = h),
            (u[22] = f),
            (u[23] = M),
            (u[24] = j),
            (u[25] = y),
            (u[26] = S),
            (u[27] = n),
            (u[28] = l),
            (u[29] = s),
            (u[30] = d))
          : (d = u[30]),
        d
      )
    }
    var K = n("yGns")
    function G() {
      let e,
        t,
        n,
        l,
        s,
        d,
        u,
        m = (0, r.c)(24),
        f = (0, o.gh)(c.GD),
        h = (0, b.A)(),
        g = (0, o.Ul)(i.hj),
        p = (0, o.Ul)(i.wo),
        x = (0, o.Ul)(i.m9),
        v = (0, o.Ul)(i.Sp),
        y = (0, o.Ul)(i.JA),
        w = (0, o.Ul)(i.e8),
        j = "file" === p ? g.total : y?.totalMatches,
        M = j ?? 0
      ;(m[0] !== h
        ? ((e = h.formatMessage({ id: "codex.threadFindBar.nextResult", defaultMessage: "Next result" })),
          (m[0] = h),
          (m[1] = e))
        : (e = m[1]),
        m[2] !== h
          ? ((t = h.formatMessage({ id: "codex.threadFindBar.previousResult", defaultMessage: "Previous result" })),
            (m[2] = h),
            (m[3] = t))
          : (t = m[3]),
        m[4] !== f
          ? ((n = () => (0, i.Xl)(f)), (l = () => (0, i.LD)(f)), (m[4] = f), (m[5] = n), (m[6] = l))
          : ((n = m[5]), (l = m[6])),
        m[7] !== x || m[8] !== M || m[9] !== e || m[10] !== t || m[11] !== n || m[12] !== l
          ? ((s = (0, a.jsx)(C.rr, {
              isVisible: x,
              matches: M,
              nextLabel: e,
              previousLabel: t,
              onNext: n,
              onPrevious: l,
            })),
            (m[7] = x),
            (m[8] = M),
            (m[9] = e),
            (m[10] = t),
            (m[11] = n),
            (m[12] = l),
            (m[13] = s))
          : (s = m[13]))
      let S = "file" === p ? g.current : (w ?? 0) + 1,
        k = y?.error,
        T = "file" === p ? g.isCapped : y?.isCapped,
        F = "file" === p ? g.pending : v
      return (
        m[14] !== x || m[15] !== S || m[16] !== k || m[17] !== T || m[18] !== F || m[19] !== j
          ? ((d = (0, a.jsx)(K.k, { active: S, error: k, hasQuery: x, isCapped: T, isPending: F, totalMatches: j })),
            (m[14] = x),
            (m[15] = S),
            (m[16] = k),
            (m[17] = T),
            (m[18] = F),
            (m[19] = j),
            (m[20] = d))
          : (d = m[20]),
        m[21] !== d || m[22] !== s
          ? ((u = (0, a.jsxs)(a.Fragment, { children: [s, d] })), (m[21] = d), (m[22] = s), (m[23] = u))
          : (u = m[23]),
        u
      )
    }
    var O = n("dZTS")
    let X = (0, o.vP)(c.GD, 0)
    function J(e) {
      let t,
        n = (0, r.c)(3),
        { children: l, className: c } = e,
        u = (0, o.Ul)(i.eb),
        m = (0, s.useSyncExternalStore)(d.tb, d.zf, Q)
      return !u || m
        ? null
        : (n[0] !== l || n[1] !== c
            ? ((t = (0, a.jsx)("div", {
                className: "contents",
                "data-content-search-bar": "true",
                children: (0, a.jsx)(T.N, { className: c, children: l }),
              })),
              (n[0] = l),
              (n[1] = c),
              (n[2] = t))
            : (t = n[2]),
          t)
    }
    function Q() {
      return !1
    }
    function Y(e) {
      let t,
        n,
        s,
        d = (0, r.c)(8),
        { children: u, className: m } = e,
        f = void 0 === m ? "top-0" : m,
        h = (0, o.gh)(c.GD)
      return (
        d[0] !== f
          ? ((t = (0, l.A)("absolute inset-x-0 flex justify-end px-4 py-2", f)), (d[0] = f), (d[1] = t))
          : (t = d[1]),
        d[2] !== h
          ? ((n = (e) => {
              "Escape" !== e.key || e.nativeEvent.isComposing || (e.preventDefault(), e.stopPropagation(), (0, i.SY)(h))
            }),
            (d[2] = h),
            (d[3] = n))
          : (n = d[3]),
        d[4] !== u || d[5] !== t || d[6] !== n
          ? ((s = (0, a.jsx)("div", {
              className: "pointer-events-none relative z-50 h-0 shrink-0",
              children: (0, a.jsx)("div", {
                className: t,
                "data-content-search-overlay": !0,
                role: "search",
                onKeyDown: n,
                children: u,
              }),
            })),
            (d[4] = u),
            (d[5] = t),
            (d[6] = n),
            (d[7] = s))
          : (s = d[7]),
        s
      )
    }
    function $(e) {
      let t,
        n,
        l,
        c,
        u,
        m = (0, r.c)(9),
        { browserController: f } = e,
        h = (0, o.Ul)(i.wo)
      if ((0, s.useSyncExternalStore)(d.tb, d.zf, H)) return null
      if ("browser" === h) {
        let e
        return (m[0] !== f ? ((e = (0, a.jsx)(S, { controller: f })), (m[0] = f), (m[1] = e)) : (e = m[1]), e)
      }
      return (
        m[2] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(z, {})), (m[2] = t)) : (t = m[2]),
        m[3] !== f ? ((n = (0, a.jsx)(j, { browserController: f })), (m[3] = f), (m[4] = n)) : (n = m[4]),
        m[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(G, {})), (c = (0, a.jsx)(k, {})), (m[5] = l), (m[6] = c))
          : ((l = m[5]), (c = m[6])),
        m[7] !== n ? ((u = (0, a.jsxs)(J, { children: [t, n, l, c] })), (m[7] = n), (m[8] = u)) : (u = m[8]),
        u
      )
    }
    function H() {
      return !1
    }
    function Z(e) {
      return e - 1
    }
    function W(e) {
      return e + 1
    }
    let ee = Object.assign(
      function (e) {
        let t,
          n = (0, r.c)(2),
          { children: l } = e
        return (n[0] !== l ? ((t = (0, a.jsx)(a.Fragment, { children: l })), (n[0] = l), (n[1] = t)) : (t = n[1]), t)
      },
      {
        ConversationShortcut: function (e) {
          let t,
            n = (0, r.c)(4),
            { rootRef: a, contextId: l } = e,
            s = (0, o.gh)(c.GD)
          return (
            n[0] !== l || n[1] !== a || n[2] !== s
              ? ((t = {
                  accelerator: "CmdOrCtrl+F",
                  allowRepeat: !0,
                  capture: !1,
                  onKeyDown(e) {
                    var t, n, r
                    let o = a.current,
                      c = e.target
                    if (
                      e.defaultPrevented ||
                      (0, N.z)(e) ||
                      (0, d.zf)() ||
                      !(c instanceof Node) ||
                      null == o ||
                      null != o.closest("[inert]")
                    )
                      return
                    let u = document.getElementById(s.get(i.BU)),
                      m = s.get(i.PR)?.contextId === l && u?.closest("[data-content-search-bar]")?.contains(c)
                    if (!m && !e.composedPath().includes(o) && !c.contains(o)) return
                    let f = m ? "" : q(o)
                    null != f &&
                      (e.preventDefault(),
                      (t = s),
                      (n = l),
                      (r = V(f)),
                      (0, i.gb)(t, "conversation", n),
                      L(t, "conversation", r),
                      (0, i.uH)(t))
                  },
                }),
                (n[0] = l),
                (n[1] = a),
                (n[2] = s),
                (n[3] = t))
              : (t = n[3]),
            (0, D.EE)(t),
            null
          )
        },
        Frame: J,
        PaneOverlay: Y,
        Surface: function (e) {
          let t,
            n,
            l,
            d = (0, r.c)(7),
            { conversationInPane: u } = e,
            m = (0, o.gh)(c.GD),
            f = (0, o.Ul)(i.wo),
            h = (0, o.Ul)(i.eb)
          ;(d[0] !== m
            ? ((t = () => (m.set(X, W), () => m.set(X, Z))), (n = [m]), (d[0] = m), (d[1] = t), (d[2] = n))
            : ((t = d[1]), (n = d[2])),
            (0, s.useLayoutEffect)(t, n))
          let g = void 0 !== u && u && "conversation" === f ? Y : O.Q
          return (
            d[3] !== g || d[4] !== f || d[5] !== h
              ? ((l = (0, a.jsx)(M, {
                  children: (e) =>
                    (0, a.jsxs)(a.Fragment, {
                      children: [
                        (0, a.jsx)(P, { browserController: e }),
                        h && "page" !== f ? (0, a.jsx)(g, { children: (0, a.jsx)($, { browserController: e }) }) : null,
                      ],
                    }),
                })),
                (d[3] = g),
                (d[4] = f),
                (d[5] = h),
                (d[6] = l))
              : (l = d[6]),
            l
          )
        },
        Controls: $,
        Controller: M,
        Input: z,
        DomainToggle: j,
        Navigation: G,
        Close: k,
      },
    )
  },
  yGns(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("VsZQ"),
      o = n("nMUV")
    n.d(
      t,
      {},
      {
        k: function (e) {
          let t,
            n,
            s = (0, r.c)(17),
            { active: i, error: d, hasQuery: c, isCapped: u, isPending: m, totalMatches: f } = e,
            h = (0, l.A)()
          if (!c || m || null == f) {
            let e
            return (
              s[0] !== c ? ((e = (0, a.jsx)(o.Af, { isVisible: c, label: null })), (s[0] = c), (s[1] = e)) : (e = s[1]),
              e
            )
          }
          if ("invalid-regex" === d) {
            let e
            ;(s[2] !== h
              ? ((e = h.formatMessage({
                  id: "chatgpt.threadFindBar.invalidRegex",
                  defaultMessage: "Invalid regular expression",
                })),
                (s[2] = h),
                (s[3] = e))
              : (e = s[3]),
              (t = e))
          } else if ("regex-timeout" === d) {
            let e
            ;(s[4] !== h
              ? ((e = h.formatMessage({
                  id: "chatgpt.threadFindBar.regexTimeout",
                  defaultMessage: "Pattern took too long",
                })),
                (s[4] = h),
                (s[5] = e))
              : (e = s[5]),
              (t = e))
          } else if ("regex-unavailable" === d) {
            let e
            ;(s[6] !== h
              ? ((e = h.formatMessage({
                  id: "chatgpt.threadFindBar.regexUnavailable",
                  defaultMessage: "Regex search unavailable",
                })),
                (s[6] = h),
                (s[7] = e))
              : (e = s[7]),
              (t = e))
          } else if (0 === f) {
            let e
            ;(s[8] !== h
              ? ((e = h.formatMessage({ id: "codex.threadFindBar.noResults", defaultMessage: "0 results" })),
                (s[8] = h),
                (s[9] = e))
              : (e = s[9]),
              (t = e))
          } else {
            let e
            ;(s[10] !== i || s[11] !== h || s[12] !== u || s[13] !== f
              ? ((e = h.formatMessage(
                  u
                    ? {
                        id: "codex.threadFindBar.results.capped",
                        defaultMessage: "{active} / {matches}+ results",
                        description: "Find-in-thread label showing the active match index when matches are capped",
                      }
                    : {
                        id: "codex.threadFindBar.results",
                        defaultMessage: "{active} / {matches} results",
                        description: "Find-in-thread label showing the active match index",
                      },
                  { active: i, matches: f },
                )),
                (s[10] = i),
                (s[11] = h),
                (s[12] = u),
                (s[13] = f),
                (s[14] = e))
              : (e = s[14]),
              (t = e))
          }
          return (
            s[15] !== t ? ((n = (0, a.jsx)(o.Af, { isVisible: !0, label: t })), (s[15] = t), (s[16] = n)) : (n = s[16]),
            n
          )
        },
      },
    )
  },
  Mqhc(e, t, n) {
    n.d(t, { MarkdownVideoPlayer: () => S })
    var a = n("alUj"),
      r = n("niyd"),
      l = n("JyQW"),
      o = n("hXl1"),
      s = n("pfGX"),
      i = n("QvDN"),
      d = n("Snxv"),
      c = n("on57"),
      u = n("AApV"),
      m = n("VsZQ"),
      f = n("Uokk"),
      h = n("ygO2"),
      g = n("MrQ5"),
      p = n("HOLv"),
      x = n("bVeK"),
      v = n("nzx4"),
      b = n("YTSA"),
      y = n("sMz9"),
      w = n("S7UD"),
      j = n("HgLj"),
      M = n("dCE2")
    function S(e) {
      let t,
        n,
        l,
        d,
        h,
        S,
        E,
        _,
        U,
        N,
        D,
        I,
        A,
        P,
        B,
        L,
        q,
        V,
        R,
        z,
        K,
        G,
        O,
        X,
        J,
        Q,
        Y,
        $,
        H,
        Z,
        W,
        ee,
        et,
        en,
        ea,
        er,
        el,
        eo,
        es,
        ei,
        ed,
        ec,
        eu,
        em,
        ef,
        eh,
        eg,
        ep,
        ex,
        ev,
        eb,
        ey,
        ew,
        ej,
        eM,
        eS,
        eC,
        ek,
        eT,
        eF,
        eE,
        e_,
        eU,
        eN,
        eD,
        eI,
        eA,
        eP,
        eB,
        eL,
        eq,
        eV,
        eR,
        ez,
        eK,
        eG,
        eO,
        eX,
        eJ,
        eQ = (0, r.c)(227),
        {
          ref: eY,
          allowWide: e$,
          allowFullscreen: eH,
          autoPlay: eZ,
          className: eW,
          defaultMuted: e1,
          durationHint: e0,
          height: e2,
          label: e3,
          onDurationChange: e4,
          onError: e5,
          onExpand: e6,
          onLoadedMetadata: e7,
          onLoadedData: e8,
          onPlaying: e9,
          onResize: te,
          onSaveCopy: tt,
          presentation: tn,
          poster: ta,
          preload: tr,
          previewPlaceholder: tl,
          previewLoading: to,
          sizing: ts,
          src: ti,
          sourceUrl: td,
          title: tc,
          transparentBackground: tu,
          videoStyle: tm,
          width: tf,
        } = e,
        th = void 0 === eH || eH,
        tg = void 0 === e0 ? 0 : e0,
        tp = void 0 === tr ? "metadata" : tr,
        tx = void 0 !== tu && tu,
        tv = "content" === ts ? (td ?? ti) : void 0
      eQ[0] !== tv || eQ[1] !== e2 || eQ[2] !== tf
        ? ((t = null == tf && null == e2 ? (0, M.I3)(tv) : void 0),
          (eQ[0] = tv),
          (eQ[1] = e2),
          (eQ[2] = tf),
          (eQ[3] = t))
        : (t = eQ[3])
      let tb = t,
        ty = (0, m.A)(),
        tw = (0, u.useRef)(null),
        tj = (0, u.useRef)(null),
        [tM, tS] = (0, u.useState)(null),
        [tC, tk] = (0, u.useState)(!1),
        [tT, tF] = (0, u.useState)(0),
        [tE, t_] = (0, u.useState)(0),
        [tU, tN] = (0, u.useState)(!1),
        [tD, tI] = (0, u.useState)(1),
        [tA, tP] = (0, u.useState)(void 0 !== e1 && e1),
        [tB, tL] = (0, u.useState)(1),
        [tq, tV] = (0, u.useState)(null),
        [tR, tz] = (0, u.useState)(!1),
        tK = "overlay" === (void 0 === tn ? "below" : tn),
        tG = tC ? tM : void 0,
        tO = tK || tR,
        [tX, tJ] = (0, u.useState)(!1),
        [tQ, tY] = (0, u.useState)(!1),
        [t$, tH] = (0, u.useState)(!1),
        tZ = (0, w.ax)(ti) ? ti : void 0,
        tW = (0, u.useEffectEvent)(e5)
      ;(eQ[4] !== tZ || eQ[5] !== tW
        ? ((n = () => {
            let e = tw.current
            if (null != e && null != tZ) return (0, w.Kr)(e, tZ, () => tW(e))
          }),
          (eQ[4] = tZ),
          (eQ[5] = tW),
          (eQ[6] = n))
        : (n = eQ[6]),
        eQ[7] !== tZ ? ((l = [tZ]), (eQ[7] = tZ), (eQ[8] = l)) : (l = eQ[8]),
        (0, u.useEffect)(n, l),
        eQ[9] !== tM
          ? ((d = () => {
              if (null == tM) return
              let e = tM.ownerDocument,
                t = () => {
                  ;(tk(e.fullscreenElement === tM), e.fullscreenElement === tM && tw.current?.focus())
                }
              return (e.addEventListener("fullscreenchange", t), () => e.removeEventListener("fullscreenchange", t))
            }),
            (h = [tM]),
            (eQ[9] = tM),
            (eQ[10] = d),
            (eQ[11] = h))
          : ((d = eQ[10]), (h = eQ[11])),
        (0, u.useEffect)(d, h),
        eQ[12] !== t$ || eQ[13] !== tK || eQ[14] !== tU || eQ[15] !== tM
          ? ((S = () => {
              if (null == tM || !tK || !tU || t$) return
              let e = window.setTimeout(() => tY(!0), 2500),
                t = () => {
                  ;(tY(!1), window.clearTimeout(e), (e = window.setTimeout(() => tY(!0), 2500)))
                }
              return (
                tM.addEventListener("pointermove", t),
                tM.addEventListener("pointerdown", t),
                tM.addEventListener("keydown", t),
                () => {
                  ;(window.clearTimeout(e),
                    tM.removeEventListener("pointermove", t),
                    tM.removeEventListener("pointerdown", t),
                    tM.removeEventListener("keydown", t))
                }
              )
            }),
            (E = [tM, tK, tU, t$]),
            (eQ[12] = t$),
            (eQ[13] = tK),
            (eQ[14] = tU),
            (eQ[15] = tM),
            (eQ[16] = S),
            (eQ[17] = E))
          : ((S = eQ[16]), (E = eQ[17])),
        (0, u.useEffect)(S, E),
        eQ[18] !== tg ? ((_ = Number.isFinite(tg) ? Math.max(0, tg) : 0), (eQ[18] = tg), (eQ[19] = _)) : (_ = eQ[19]))
      let t1 = _,
        t0 = Math.floor(tT),
        t2 = Math.floor(tE || t1)
      eQ[20] !== t0 || eQ[21] !== t2 || eQ[22] !== ty
        ? ((U = ty.formatMessage(
            { id: "markdown.video.progress", defaultMessage: "{currentTime} / {duration}" },
            { currentTime: F(t0), duration: F(t2) },
          )),
          (eQ[20] = t0),
          (eQ[21] = t2),
          (eQ[22] = ty),
          (eQ[23] = U))
        : (U = eQ[23])
      let t3 = U
      eQ[24] === Symbol.for("react.memo_cache_sentinel")
        ? ((N = (e) => {
            ;(tV(null), e.catch(() => tV("retry")))
          }),
          (eQ[24] = N))
        : (N = eQ[24])
      let t4 = N
      eQ[25] === Symbol.for("react.memo_cache_sentinel")
        ? ((D = () => {
            let e = tw.current
            null != e && (e.paused ? t4(e.play()) : (tV(null), e.pause()))
          }),
          (eQ[25] = D))
        : (D = eQ[25])
      let t5 = D
      eQ[26] === Symbol.for("react.memo_cache_sentinel")
        ? ((I = (e) => {
            let t = tj.current
            if (null == t || t.pointerId !== e.pointerId) return
            tj.current = null
            let n = tw.current
            t.wasPlaying && null != n && t4(n.play())
          }),
          (eQ[26] = I))
        : (I = eQ[26])
      let t6 = I
      eQ[27] !== e6 || eQ[28] !== tM
        ? ((A = () => {
            null != e6 && null != tw.current
              ? e6(tw.current)
              : null != tM &&
                t4(
                  tM.ownerDocument.fullscreenElement === tM
                    ? tM.ownerDocument.exitFullscreen()
                    : tM.requestFullscreen(),
                )
          }),
          (eQ[27] = e6),
          (eQ[28] = tM),
          (eQ[29] = A))
        : (A = eQ[29])
      let t7 = A
      eQ[30] === Symbol.for("react.memo_cache_sentinel")
        ? ((P = () => {
            let e = tw.current
            if (null == e) return
            if (e.ownerDocument.pictureInPictureElement === e) return void t4(e.ownerDocument.exitPictureInPicture())
            tV(null)
            let t = e.currentSrc
            e.requestPictureInPicture().catch((n) => {
              e.currentSrc === t &&
                (n instanceof DOMException && "NotSupportedError" === n.name ? (tz(!0), tV("pip")) : tV("retry"))
            })
          }),
          (eQ[30] = P))
        : (P = eQ[30])
      let t8 = P,
        t9 = tA ? 0 : tD,
        ne = 0 === t9 ? x.sbY : x.BOJ
      eQ[31] !== ty
        ? ((B = ty.formatMessage({ id: "markdown.video.volume", defaultMessage: "Video volume" })),
          (eQ[31] = ty),
          (eQ[32] = B))
        : (B = eQ[32])
      let nt = B
      eQ[33] !== ty || eQ[34] !== tU
        ? ((L = tU
            ? ty.formatMessage({ id: "markdown.video.pause", defaultMessage: "Pause video" })
            : ty.formatMessage({ id: "markdown.video.play", defaultMessage: "Play video" })),
          (eQ[33] = ty),
          (eQ[34] = tU),
          (eQ[35] = L))
        : (L = eQ[35])
      let nn = L
      eQ[36] !== ty || eQ[37] !== tC
        ? ((q = tC
            ? ty.formatMessage({ id: "markdown.video.exitFullscreen", defaultMessage: "Exit fullscreen" })
            : ty.formatMessage({ id: "markdown.video.fullscreen", defaultMessage: "Fullscreen" })),
          (eQ[36] = ty),
          (eQ[37] = tC),
          (eQ[38] = q))
        : (q = eQ[38])
      let na = q
      eQ[39] !== tb || eQ[40] !== tC
        ? ((V = tb && !tC ? { width: tb.width } : void 0), (eQ[39] = tb), (eQ[40] = tC), (eQ[41] = V))
        : (V = eQ[41])
      let nr = tK && "overlay-k_Dc2T",
        nl = tK ? "relative aspect-video rounded-md" : "bg-surface",
        no = tK && !tx && "bg-media-background",
        ns = "container" === ts ? "size-full" : "my-3 w-fit rounded-md shadow-md",
        ni =
          "content" === ts &&
          (e$
            ? "max-h-[var(--markdown-wide-block-max-height)] max-w-full"
            : "max-h-[min(48vh,32rem)] max-w-[min(100%,44rem)]")
      eQ[42] !== eW || eQ[43] !== nr || eQ[44] !== nl || eQ[45] !== no || eQ[46] !== ns || eQ[47] !== ni
        ? ((R = (0, c.A)("player-W1zENa", nr, "flex min-h-0 min-w-0 flex-col overflow-hidden", nl, no, ns, ni, eW)),
          (eQ[42] = eW),
          (eQ[43] = nr),
          (eQ[44] = nl),
          (eQ[45] = no),
          (eQ[46] = ns),
          (eQ[47] = ni),
          (eQ[48] = R))
        : (R = eQ[48])
      let nd = tK && !tx ? "dark" : void 0,
        nc = to || void 0,
        nu = (tU && tQ && !t$ && !tq) || void 0
      ;(eQ[49] !== t$ || eQ[50] !== t7
        ? ((z = (e) => {
            "Escape" !== e.key ||
              t$ ||
              e.currentTarget.ownerDocument.fullscreenElement !== e.currentTarget ||
              (e.preventDefault(), e.stopPropagation(), t7())
          }),
          (eQ[49] = t$),
          (eQ[50] = t7),
          (eQ[51] = z))
        : (z = eQ[51]),
        eQ[52] !== eY
          ? ((K = (0, j.P)((e) => {
              if (((tw.current = e), null != e)) {
                let t = e.duration
                t_(Number.isFinite(t) && t > 0 ? t : 0)
              }
            }, eY)),
            (eQ[52] = eY),
            (eQ[53] = K))
          : (K = eQ[53]))
      let nm = null == tZ ? ti : void 0,
        nf = tf ?? tb?.width,
        nh = e2 ?? tb?.height
      ;(eQ[54] === Symbol.for("react.memo_cache_sentinel")
        ? ((G = () => {
            ;(tz(!1), tV(null))
          }),
          (eQ[54] = G))
        : (G = eQ[54]),
        eQ[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((O = (e) => {
              ;(0, b.O)(e.key) && (e.preventDefault(), e.repeat || t5())
            }),
            (eQ[55] = O))
          : (O = eQ[55]),
        eQ[56] !== e4
          ? ((X = (e) => {
              let t = e.currentTarget.duration
              ;(t_(Number.isFinite(t) && t > 0 ? t : 0), e4?.(e.currentTarget))
            }),
            (eQ[56] = e4),
            (eQ[57] = X))
          : (X = eQ[57]),
        eQ[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((J = (e) => {
              tF(e.currentTarget.currentTime)
            }),
            (Q = () => {
              ;(tY(!1), tN(!0), tV(null))
            }),
            (eQ[58] = J),
            (eQ[59] = Q))
          : ((J = eQ[58]), (Q = eQ[59])),
        eQ[60] !== e9 ? ((Y = (e) => e9?.(e.currentTarget)), (eQ[60] = e9), (eQ[61] = Y)) : (Y = eQ[61]),
        eQ[62] === Symbol.for("react.memo_cache_sentinel")
          ? (($ = () => tN(!1)),
            (H = () => tN(!1)),
            (Z = (e) => {
              ;(tI(e.currentTarget.volume), tP(e.currentTarget.muted))
            }),
            (W = (e) => tL(e.currentTarget.playbackRate)),
            (eQ[62] = $),
            (eQ[63] = H),
            (eQ[64] = Z),
            (eQ[65] = W))
          : (($ = eQ[62]), (H = eQ[63]), (Z = eQ[64]), (W = eQ[65])),
        eQ[66] !== e5 ? ((ee = (e) => e5(e.currentTarget)), (eQ[66] = e5), (eQ[67] = ee)) : (ee = eQ[67]),
        eQ[68] !== te ? ((et = (e) => te?.(e.currentTarget)), (eQ[68] = te), (eQ[69] = et)) : (et = eQ[69]),
        eQ[70] !== tv || eQ[71] !== e7
          ? ((en = (e) => {
              let { currentTarget: t } = e
              ;((0, M.by)(tv, t.videoWidth, t.videoHeight), e7?.(t))
            }),
            (eQ[70] = tv),
            (eQ[71] = e7),
            (eQ[72] = en))
          : (en = eQ[72]),
        eQ[73] !== e8 ? ((ea = (e) => e8?.(e.currentTarget)), (eQ[73] = e8), (eQ[74] = ea)) : (ea = eQ[74]),
        eQ[75] !== eZ ||
        eQ[76] !== tO ||
        eQ[77] !== e3 ||
        eQ[78] !== tA ||
        eQ[79] !== ta ||
        eQ[80] !== tp ||
        eQ[81] !== K ||
        eQ[82] !== nm ||
        eQ[83] !== nf ||
        eQ[84] !== nh ||
        eQ[85] !== X ||
        eQ[86] !== Y ||
        eQ[87] !== ee ||
        eQ[88] !== et ||
        eQ[89] !== en ||
        eQ[90] !== ea ||
        eQ[91] !== tc ||
        eQ[92] !== tm
          ? ((er = (0, a.jsx)("video", {
              ref: K,
              className:
                "block min-h-0 w-full flex-1 cursor-interaction object-contain focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
              src: nm,
              title: tc,
              style: tm,
              width: nf,
              height: nh,
              "aria-label": e3,
              tabIndex: 0,
              disablePictureInPicture: tO,
              onLoadStart: G,
              autoPlay: eZ,
              muted: tA,
              playsInline: !0,
              poster: ta,
              preload: tp,
              onClick: t5,
              onKeyDown: O,
              onDurationChange: X,
              onTimeUpdate: J,
              onPlay: Q,
              onPlaying: Y,
              onPause: $,
              onEnded: H,
              onVolumeChange: Z,
              onRateChange: W,
              onError: ee,
              onResize: et,
              onLoadedMetadata: en,
              onLoadedData: ea,
            })),
            (eQ[75] = eZ),
            (eQ[76] = tO),
            (eQ[77] = e3),
            (eQ[78] = tA),
            (eQ[79] = ta),
            (eQ[80] = tp),
            (eQ[81] = K),
            (eQ[82] = nm),
            (eQ[83] = nf),
            (eQ[84] = nh),
            (eQ[85] = X),
            (eQ[86] = Y),
            (eQ[87] = ee),
            (eQ[88] = et),
            (eQ[89] = en),
            (eQ[90] = ea),
            (eQ[91] = tc),
            (eQ[92] = tm),
            (eQ[93] = er))
          : (er = eQ[93]),
        eQ[94] !== tK || eQ[95] !== tU || eQ[96] !== nn || eQ[97] !== tG
          ? ((el =
              tK && !tU
                ? (0, a.jsx)(k, {
                    className: "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                    color: "mediaOverlay",
                    portalContainer: tG,
                    label: nn,
                    onClick: t5,
                    children: (0, a.jsx)(p.I, { asset: i.k }),
                  })
                : null),
            (eQ[94] = tK),
            (eQ[95] = tU),
            (eQ[96] = nn),
            (eQ[97] = tG),
            (eQ[98] = el))
          : (el = eQ[98]))
      let ng = tK && tx ? "dark" : void 0,
        np = tK ? "absolute inset-x-0 bottom-0 bg-media-background/80 text-media-foreground" : "border-t border-subtle"
      eQ[99] !== np
        ? ((eo = (0, c.A)("controls-aun7ma", "@container/video-controls shrink-0 select-none", np)),
          (eQ[99] = np),
          (eQ[100] = eo))
        : (eo = eQ[100])
      let nx = tU ? s.F : i.k
      ;(eQ[101] !== nx ? ((es = (0, a.jsx)(p.I, { asset: nx })), (eQ[101] = nx), (eQ[102] = es)) : (es = eQ[102]),
        eQ[103] !== nn || eQ[104] !== tG || eQ[105] !== es
          ? ((ei = (0, a.jsx)(k, { portalContainer: tG, label: nn, onClick: t5, children: es })),
            (eQ[103] = nn),
            (eQ[104] = tG),
            (eQ[105] = es),
            (eQ[106] = ei))
          : (ei = eQ[106]),
        eQ[107] !== ty
          ? ((ed = ty.formatMessage({ id: "markdown.video.seek", defaultMessage: "Seek in video" })),
            (eQ[107] = ty),
            (eQ[108] = ed))
          : (ed = eQ[108]))
      let nv = tE <= 0,
        nb = tE || 1,
        ny = Math.min(tT, tE)
      ;(eQ[109] !== ny ? ((ec = [ny]), (eQ[109] = ny), (eQ[110] = ec)) : (ec = eQ[110]),
        eQ[111] !== tE || eQ[112] !== tK
          ? ((eu = (e) => {
              let t = tw.current
              tK &&
                tE > 0 &&
                null != t &&
                ("ArrowRight" === e.key || "ArrowLeft" === e.key) &&
                (e.preventDefault(),
                (t.currentTime = Math.max(0, Math.min(tE, t.currentTime + ("ArrowRight" === e.key ? 5 : -5)))),
                tF(t.currentTime))
            }),
            (eQ[111] = tE),
            (eQ[112] = tK),
            (eQ[113] = eu))
          : (eu = eQ[113]),
        eQ[114] !== tE
          ? ((em = (e) => {
              let t = tw.current
              null == t ||
                tE <= 0 ||
                0 !== e.button ||
                null != tj.current ||
                ((tj.current = { pointerId: e.pointerId, wasPlaying: !t.paused }), t.pause())
            }),
            (eQ[114] = tE),
            (eQ[115] = em))
          : (em = eQ[115]),
        eQ[116] === Symbol.for("react.memo_cache_sentinel")
          ? ((ef = (e) => {
              let [t] = e,
                n = tw.current
              null != n && null != t && ((n.currentTime = t), tF(n.currentTime))
            }),
            (eQ[116] = ef))
          : (ef = eQ[116]),
        eQ[117] !== t3 ||
        eQ[118] !== ed ||
        eQ[119] !== nv ||
        eQ[120] !== nb ||
        eQ[121] !== ec ||
        eQ[122] !== eu ||
        eQ[123] !== em
          ? ((eh = (0, a.jsx)("span", {
              className: "flex min-w-0 flex-1 @max-xs/video-controls:order-first @max-xs/video-controls:basis-full",
              children: (0, a.jsx)(T, {
                label: ed,
                valueText: t3,
                disabled: nv,
                min: 0,
                max: nb,
                step: 0.1,
                value: ec,
                onKeyDown: eu,
                onPointerDownCapture: em,
                onPointerUp: t6,
                onPointerCancel: t6,
                onLostPointerCapture: t6,
                onValueChange: ef,
              }),
            })),
            (eQ[117] = t3),
            (eQ[118] = ed),
            (eQ[119] = nv),
            (eQ[120] = nb),
            (eQ[121] = ec),
            (eQ[122] = eu),
            (eQ[123] = em),
            (eQ[124] = eh))
          : (eh = eQ[124]),
        eQ[125] !== t3
          ? ((eg = (0, a.jsx)("span", {
              className: "shrink-0 text-xs whitespace-nowrap text-secondary tabular-nums",
              children: t3,
            })),
            (eQ[125] = t3),
            (eQ[126] = eg))
          : (eg = eQ[126]),
        eQ[127] === Symbol.for("react.memo_cache_sentinel")
          ? ((ep = (e) => {
              ;(tY(!1), tH(e))
            }),
            (eQ[127] = ep))
          : (ep = eQ[127]),
        eQ[128] !== ne ? ((ex = (0, a.jsx)(ne, {})), (eQ[128] = ne), (eQ[129] = ex)) : (ex = eQ[129]),
        eQ[130] !== tG || eQ[131] !== ex || eQ[132] !== nt
          ? ((ev = (0, a.jsx)(v.Wv, {
              asChild: !0,
              children: (0, a.jsx)(k, { portalContainer: tG, label: nt, children: ex }),
            })),
            (eQ[130] = tG),
            (eQ[131] = ex),
            (eQ[132] = nt),
            (eQ[133] = ev))
          : (ev = eQ[133]),
        eQ[134] !== ty
          ? ((eb = ty.formatMessage({ id: "markdown.video.mute", defaultMessage: "Mute video" })),
            (eQ[134] = ty),
            (eQ[135] = eb))
          : (eb = eQ[135]),
        eQ[136] === Symbol.for("react.memo_cache_sentinel")
          ? ((ey = () => {
              let e = tw.current
              null != e && (e.muted = !e.muted)
            }),
            (eQ[136] = ey))
          : (ey = eQ[136]),
        eQ[137] !== ne ? ((ew = (0, a.jsx)(ne, {})), (eQ[137] = ne), (eQ[138] = ew)) : (ew = eQ[138]),
        eQ[139] !== tA || eQ[140] !== tG || eQ[141] !== eb || eQ[142] !== ew
          ? ((ej = (0, a.jsx)(k, { portalContainer: tG, label: eb, "aria-pressed": tA, onClick: ey, children: ew })),
            (eQ[139] = tA),
            (eQ[140] = tG),
            (eQ[141] = eb),
            (eQ[142] = ew),
            (eQ[143] = ej))
          : (ej = eQ[143]),
        eQ[144] !== t9 || eQ[145] !== ty
          ? ((eM = ty.formatNumber(t9, { style: "percent" })), (eQ[144] = t9), (eQ[145] = ty), (eQ[146] = eM))
          : (eM = eQ[146]),
        eQ[147] !== t9 ? ((eS = [t9]), (eQ[147] = t9), (eQ[148] = eS)) : (eS = eQ[148]),
        eQ[149] === Symbol.for("react.memo_cache_sentinel")
          ? ((eC = (e) => {
              let [t] = e,
                n = tw.current
              null != n && null != t && ((n.volume = t), (n.muted = !1))
            }),
            (eQ[149] = eC))
          : (eC = eQ[149]),
        eQ[150] !== eM || eQ[151] !== eS || eQ[152] !== nt
          ? ((ek = (0, a.jsx)(T, {
              label: nt,
              valueText: eM,
              min: 0,
              max: 1,
              step: 0.01,
              value: eS,
              onValueChange: eC,
            })),
            (eQ[150] = eM),
            (eQ[151] = eS),
            (eQ[152] = nt),
            (eQ[153] = ek))
          : (ek = eQ[153]),
        eQ[154] !== ej || eQ[155] !== ek
          ? ((eT = (0, a.jsxs)("span", { className: "flex w-40 items-center gap-2", children: [ej, ek] })),
            (eQ[154] = ej),
            (eQ[155] = ek),
            (eQ[156] = eT))
          : (eT = eQ[156]),
        eQ[157] !== tG || eQ[158] !== eT || eQ[159] !== nt
          ? ((eF = (0, a.jsx)(v.hl, {
              align: "end",
              side: "bottom",
              size: "content",
              variant: "menu",
              portalContainer: tG,
              "aria-label": nt,
              children: eT,
            })),
            (eQ[157] = tG),
            (eQ[158] = eT),
            (eQ[159] = nt),
            (eQ[160] = eF))
          : (eF = eQ[160]),
        eQ[161] !== ev || eQ[162] !== eF
          ? ((eE = (0, a.jsxs)(v.AM, { onOpenChange: ep, children: [ev, eF] })),
            (eQ[161] = ev),
            (eQ[162] = eF),
            (eQ[163] = eE))
          : (eE = eQ[163]),
        eQ[164] === Symbol.for("react.memo_cache_sentinel")
          ? ((e_ = (e) => {
              ;(tY(!1), tH(e), e || tJ(!1))
            }),
            (eQ[164] = e_))
          : (e_ = eQ[164]),
        eQ[165] !== ty
          ? ((eU = ty.formatMessage({ id: "markdown.video.options", defaultMessage: "Video options" })),
            (eQ[165] = ty),
            (eQ[166] = eU))
          : (eU = eQ[166]),
        eQ[167] === Symbol.for("react.memo_cache_sentinel")
          ? ((eN = (0, a.jsx)(x.l0Y, {})), (eQ[167] = eN))
          : (eN = eQ[167]),
        eQ[168] !== tG || eQ[169] !== eU
          ? ((eD = (0, a.jsx)(k, { portalContainer: tG, label: eU, children: eN })),
            (eQ[168] = tG),
            (eQ[169] = eU),
            (eQ[170] = eD))
          : (eD = eQ[170]),
        eQ[171] !== tt
          ? ((eI =
              null != tt
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)(g.ms.Item, {
                        onSelect: () => t4(tt()),
                        children: (0, a.jsx)(f.A, {
                          id: "markdown.video.saveCopy",
                          defaultMessage: "Save video as\u2026",
                        }),
                      }),
                      (0, a.jsx)(g.ms.Separator, {}),
                    ],
                  })
                : null),
            (eQ[171] = tt),
            (eQ[172] = eI))
          : (eI = eQ[172]),
        eQ[173] !== tX || eQ[174] !== td
          ? ((eA =
              null != td
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)(g.ms.Item, {
                        onSelect: (e) => {
                          ;(e.preventDefault(), (0, y.lW)(td).then(tJ))
                        },
                        children: tX
                          ? (0, a.jsx)(f.A, { id: "markdown.video.linkCopied", defaultMessage: "Link copied" })
                          : (0, a.jsx)(f.A, { id: "markdown.video.copyLink", defaultMessage: "Copy link" }),
                      }),
                      (0, a.jsx)(g.ms.Separator, {}),
                    ],
                  })
                : null),
            (eQ[173] = tX),
            (eQ[174] = td),
            (eQ[175] = eA))
          : (eA = eQ[175]),
        eQ[176] === Symbol.for("react.memo_cache_sentinel")
          ? ((eP = (0, a.jsx)(g.ms.SectionLabel, {
              children: (0, a.jsx)(f.A, { id: "markdown.video.speed", defaultMessage: "Playback speed" }),
            })),
            (eQ[176] = eP))
          : (eP = eQ[176]))
      let nw = String(tB)
      return (
        eQ[177] === Symbol.for("react.memo_cache_sentinel")
          ? ((eB = (e) => {
              let t = tw.current
              null != t && (t.playbackRate = Number(e))
            }),
            (eL = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].map(C)),
            (eQ[177] = eB),
            (eQ[178] = eL))
          : ((eB = eQ[177]), (eL = eQ[178])),
        eQ[179] !== nw
          ? ((eq = (0, a.jsx)(g.ms.RadioGroup, { value: nw, onValueChange: eB, children: eL })),
            (eQ[179] = nw),
            (eQ[180] = eq))
          : (eq = eQ[180]),
        eQ[181] !== tO || eQ[182] !== tM
          ? ((eV =
              !tO && tM?.ownerDocument.pictureInPictureEnabled
                ? (0, a.jsx)(g.ms.Item, {
                    onSelect: t8,
                    children: (0, a.jsx)(f.A, {
                      id: "markdown.video.pictureInPicture",
                      defaultMessage: "Picture in picture",
                    }),
                  })
                : null),
            (eQ[181] = tO),
            (eQ[182] = tM),
            (eQ[183] = eV))
          : (eV = eQ[183]),
        eQ[184] !== tG || eQ[185] !== eD || eQ[186] !== eI || eQ[187] !== eA || eQ[188] !== eq || eQ[189] !== eV
          ? ((eR = (0, a.jsxs)(g.Ab, {
              align: "end",
              portalContainer: tG,
              onOpenChange: e_,
              triggerButton: eD,
              children: [eI, eA, eP, eq, eV],
            })),
            (eQ[184] = tG),
            (eQ[185] = eD),
            (eQ[186] = eI),
            (eQ[187] = eA),
            (eQ[188] = eq),
            (eQ[189] = eV),
            (eQ[190] = eR))
          : (eR = eQ[190]),
        eQ[191] !== th ||
        eQ[192] !== na ||
        eQ[193] !== ty ||
        eQ[194] !== tC ||
        eQ[195] !== e6 ||
        eQ[196] !== tM ||
        eQ[197] !== tG ||
        eQ[198] !== t7
          ? ((ez =
              null != e6 || (th && tM?.ownerDocument.fullscreenEnabled)
                ? (0, a.jsx)(k, {
                    portalContainer: tG,
                    label:
                      null != e6
                        ? ty.formatMessage({ id: "markdown.video.expand", defaultMessage: "Expand video" })
                        : na,
                    onClick: t7,
                    children: tC ? (0, a.jsx)(p.I, { asset: o.i }) : (0, a.jsx)(x.Zdv, {}),
                  })
                : null),
            (eQ[191] = th),
            (eQ[192] = na),
            (eQ[193] = ty),
            (eQ[194] = tC),
            (eQ[195] = e6),
            (eQ[196] = tM),
            (eQ[197] = tG),
            (eQ[198] = t7),
            (eQ[199] = ez))
          : (ez = eQ[199]),
        eQ[200] !== eE || eQ[201] !== eR || eQ[202] !== ez
          ? ((eK = (0, a.jsxs)("span", {
              className: "ms-auto flex shrink-0 items-center gap-1.5",
              children: [eE, eR, ez],
            })),
            (eQ[200] = eE),
            (eQ[201] = eR),
            (eQ[202] = ez),
            (eQ[203] = eK))
          : (eK = eQ[203]),
        eQ[204] !== ei || eQ[205] !== eh || eQ[206] !== eg || eQ[207] !== eK
          ? ((eG = (0, a.jsxs)("span", {
              className:
                "flex h-toolbar-pane flex-wrap items-center gap-x-2 px-2 @max-xs/video-controls:h-auto @max-xs/video-controls:py-1",
              children: [ei, eh, eg, eK],
            })),
            (eQ[204] = ei),
            (eQ[205] = eh),
            (eQ[206] = eg),
            (eQ[207] = eK),
            (eQ[208] = eG))
          : (eG = eQ[208]),
        eQ[209] !== tq
          ? ((eO = tq
              ? (0, a.jsx)("span", {
                  role: "status",
                  className: "block px-2 pb-2 text-xs text-secondary",
                  children:
                    "pip" === tq
                      ? (0, a.jsx)(f.A, {
                          id: "markdown.video.pipUnavailable",
                          defaultMessage: "Picture in picture is unavailable for this video",
                        })
                      : (0, a.jsx)(f.A, {
                          id: "markdown.video.actionFailed",
                          defaultMessage: "Could not complete this video action. Try again",
                        }),
                })
              : null),
            (eQ[209] = tq),
            (eQ[210] = eO))
          : (eO = eQ[210]),
        eQ[211] !== eG || eQ[212] !== eO || eQ[213] !== ng || eQ[214] !== eo
          ? ((eX = (0, a.jsxs)("span", { "data-theme": ng, className: eo, children: [eG, eO] })),
            (eQ[211] = eG),
            (eQ[212] = eO),
            (eQ[213] = ng),
            (eQ[214] = eo),
            (eQ[215] = eX))
          : (eX = eQ[215]),
        eQ[216] !== tl ||
        eQ[217] !== eX ||
        eQ[218] !== V ||
        eQ[219] !== R ||
        eQ[220] !== nd ||
        eQ[221] !== nc ||
        eQ[222] !== nu ||
        eQ[223] !== z ||
        eQ[224] !== er ||
        eQ[225] !== el
          ? ((eJ = (0, a.jsxs)("span", {
              ref: tS,
              style: V,
              className: R,
              "data-markdown-copy": "exclude",
              "data-theme": nd,
              "aria-busy": nc,
              "data-controls-hidden": nu,
              onKeyDownCapture: z,
              children: [er, tl, el, eX],
            })),
            (eQ[216] = tl),
            (eQ[217] = eX),
            (eQ[218] = V),
            (eQ[219] = R),
            (eQ[220] = nd),
            (eQ[221] = nc),
            (eQ[222] = nu),
            (eQ[223] = z),
            (eQ[224] = er),
            (eQ[225] = el),
            (eQ[226] = eJ))
          : (eJ = eQ[226]),
        eJ
      )
    }
    function C(e) {
      return (0, a.jsx)(
        g.ms.RadioItem,
        {
          value: String(e),
          children: (0, a.jsx)(f.A, {
            id: "markdown.video.speedValue",
            defaultMessage: "{rate, number}\xd7",
            values: { rate: e },
          }),
        },
        e,
      )
    }
    function k(e) {
      let t,
        n,
        o,
        s,
        i,
        d = (0, r.c)(11)
      return (
        d[0] !== e
          ? (({ label: t, portalContainer: n, ...o } = e), (d[0] = e), (d[1] = t), (d[2] = n), (d[3] = o))
          : ((t = d[1]), (n = d[2]), (o = d[3])),
        d[4] !== t || d[5] !== o
          ? ((s = (0, a.jsx)(h.$, { color: "ghostSecondary", size: "toolbar", uniform: !0, "aria-label": t, ...o })),
            (d[4] = t),
            (d[5] = o),
            (d[6] = s))
          : (s = d[6]),
        d[7] !== t || d[8] !== n || d[9] !== s
          ? ((i = (0, a.jsx)(l.m, { content: t, portalContainer: n, children: s })),
            (d[7] = t),
            (d[8] = n),
            (d[9] = s),
            (d[10] = i))
          : (i = d[10]),
        i
      )
    }
    function T(e) {
      let t,
        n,
        l,
        o,
        s,
        i,
        m,
        f,
        h,
        g,
        p,
        x,
        v,
        b,
        y = (0, r.c)(34)
      y[0] !== e
        ? (({ label: t, min: l, max: o, valueText: s, ...n } = e),
          (y[0] = e),
          (y[1] = t),
          (y[2] = n),
          (y[3] = l),
          (y[4] = o),
          (y[5] = s))
        : ((t = y[1]), (n = y[2]), (l = y[3]), (o = y[4]), (s = y[5]))
      let w = void 0 === l ? 0 : l,
        j = void 0 === o ? 100 : o,
        [M, S] = (0, u.useState)(!1),
        C = (0, u.useRef)(null)
      y[6] !== j || y[7] !== w || y[8] !== n
        ? ((i = (e) => {
            let t = C.current
            if (n.disabled || null == t) return
            let a = e.currentTarget.getBoundingClientRect(),
              r = t.getBoundingClientRect().width
            if (a.width <= r) return
            let l = Math.min(1, Math.max(0, (e.clientX - a.left - r / 2) / (a.width - r)))
            n.onValueChange?.([w + (j - w) * ("rtl" === e.currentTarget.dir ? 1 - l : l)])
          }),
          (y[6] = j),
          (y[7] = w),
          (y[8] = n),
          (y[9] = i))
        : (i = y[9])
      let k = i
      ;(y[10] === Symbol.for("react.memo_cache_sentinel") ? ((m = () => S(!1)), (y[10] = m)) : (m = y[10]),
        y[11] !== n
          ? ((f = (e) => {
              ;(S(!1), n.onKeyDown?.(e))
            }),
            (y[11] = n),
            (y[12] = f))
          : (f = y[12]),
        y[13] !== n.disabled || y[14] !== k
          ? ((h = (e) => {
              ;(e.preventDefault(),
                n.disabled ||
                  0 !== e.button ||
                  (S(!0), C.current?.setPointerCapture(e.pointerId), C.current?.focus({ preventScroll: !0 }), k(e)))
            }),
            (y[13] = n.disabled),
            (y[14] = k),
            (y[15] = h))
          : (h = y[15]),
        y[16] !== k
          ? ((g = (e) => {
              ;(e.preventDefault(), C.current?.hasPointerCapture(e.pointerId) && k(e))
            }),
            (y[16] = k),
            (y[17] = g))
          : (g = y[17]),
        y[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)(d.CC, {
              className: "relative h-0.5 grow rounded-full bg-border",
              children: (0, a.jsx)(d.Q6, { className: "absolute h-full rounded-full bg-text" }),
            })),
            (y[18] = p))
          : (p = y[18]))
      let T = !M && "focus-visible:ring-2 focus-visible:ring-ring"
      return (
        y[19] !== T
          ? ((x = (0, c.A)(
              "block h-4 w-4 cursor-interaction rounded-full border border-default bg-surface-tertiary shadow-md focus:outline-none data-[disabled]:cursor-default",
              T,
            )),
            (y[19] = T),
            (y[20] = x))
          : (x = y[20]),
        y[21] !== t || y[22] !== n.disabled || y[23] !== x || y[24] !== s
          ? ((v = (0, a.jsx)(d.zi, {
              ref: C,
              className: x,
              "aria-label": t,
              "aria-disabled": n.disabled,
              "aria-valuetext": s,
            })),
            (y[21] = t),
            (y[22] = n.disabled),
            (y[23] = x),
            (y[24] = s),
            (y[25] = v))
          : (v = y[25]),
        y[26] !== j || y[27] !== w || y[28] !== n || y[29] !== v || y[30] !== f || y[31] !== h || y[32] !== g
          ? ((b = (0, a.jsxs)(d.bL, {
              className: "relative flex h-6 min-w-0 flex-1 touch-none items-center data-[disabled]:opacity-40",
              min: w,
              max: j,
              onBlur: m,
              ...n,
              onKeyDown: f,
              onPointerDown: h,
              onPointerMove: g,
              children: [p, v],
            })),
            (y[26] = j),
            (y[27] = w),
            (y[28] = n),
            (y[29] = v),
            (y[30] = f),
            (y[31] = h),
            (y[32] = g),
            (y[33] = b))
          : (b = y[33]),
        b
      )
    }
    function F(e) {
      let t = Math.max(0, e)
      return `${Math.floor(t / 60)}:${(t % 60).toString().padStart(2, "0")}`
    }
  },
  sMeo(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      l = n("tCUD"),
      o = n("BibS")
    n.d(
      t,
      {},
      {
        s: function (e) {
          let t,
            n = (0, r.c)(2)
          return (
            n[0] !== e
              ? ((t = (0, a.jsx)(o.W, { ...e, content: l.SymbolBrowser })), (n[0] = e), (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
}
//# sourceMappingURL=881428.3d2af42c4d.js.map
