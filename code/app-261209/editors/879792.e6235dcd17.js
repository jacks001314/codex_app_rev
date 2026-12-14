export const __rspack_esm_ids = [879792]
export const __webpack_modules__ = {
  qNbX(e, t, r) {
    r.d(
      t,
      {},
      {
        E: function (e, t) {
          if (!t.enabled || e.altKey) return !1
          let r = e.metaKey || e.ctrlKey,
            a = e.key.toLowerCase(),
            n =
              r && "f" === a
                ? t.onOpen
                : r && "g" === a && t.open
                  ? e.shiftKey
                    ? t.onPrevious
                    : t.onNext
                  : "Escape" === e.key && t.open
                    ? t.onClose
                    : null
          return !!n && (e.preventDefault(), e.stopPropagation(), n(), !0)
        },
      },
    )
  },
  Rcq0(e, t, r) {
    var a = r("alUj"),
      n = r("niyd"),
      o = r("qNbX"),
      l = r("on57"),
      s = r("AApV"),
      i = r("VsZQ"),
      d = r("Uokk"),
      c = r("nMUV"),
      u = r("AXTp")
    r.d(
      t,
      {},
      {
        P: function (e) {
          let t,
            r,
            p,
            m,
            f,
            h,
            g,
            x,
            b,
            y,
            v,
            w,
            j,
            _,
            M,
            k,
            C,
            S,
            E = (0, n.c)(66),
            {
              open: A,
              query: N,
              resultCount: F,
              activeResultIndex: T,
              focusToken: z,
              onQueryChange: D,
              onNavigatePrevious: G,
              onNavigateNext: I,
              onClose: R,
              searchTarget: B,
            } = e,
            O = void 0 === B ? "file" : B,
            U = (0, i.A)(),
            L = (0, s.useId)()
          if (
            (E[0] !== L || E[1] !== A
              ? ((t = () => {
                  if (A) {
                    let e = document.getElementById(L)
                    e instanceof HTMLInputElement && (e.focus(), e.select())
                  }
                }),
                (E[0] = L),
                (E[1] = A),
                (E[2] = t))
              : (t = E[2]),
            E[3] !== z || E[4] !== L || E[5] !== A
              ? ((r = [z, L, A]), (E[3] = z), (E[4] = L), (E[5] = A), (E[6] = r))
              : (r = E[6]),
            (0, s.useEffect)(t, r),
            !A)
          )
            return null
          E[7] !== L || E[8] !== R
            ? ((p = () => {
                let e = document.getElementById(L)?.closest("[data-artifact-search-surface]")
                ;(R(), e?.focus({ preventScroll: !0 }))
              }),
              (E[7] = L),
              (E[8] = R),
              (E[9] = p))
            : (p = E[9])
          let P = p,
            K = N.length > 0,
            $ = "sheet" === O ? "top-3" : "top-16"
          ;(E[10] !== $
            ? ((m = (0, l.A)("pointer-events-none absolute end-3 z-40 max-w-full select-none", $)),
              (E[10] = $),
              (E[11] = m))
            : (m = E[11]),
            E[12] !== P || E[13] !== L || E[14] !== I || E[15] !== G || E[16] !== A
              ? ((f = (e) => {
                  ;(e.stopPropagation(),
                    (0, o.E)(e, {
                      enabled: !0,
                      open: A,
                      onOpen: () => {
                        let e = document.getElementById(L)
                        e instanceof HTMLInputElement && (e.focus(), e.select())
                      },
                      onClose: P,
                      onNext: I,
                      onPrevious: G,
                    }))
                }),
                (E[12] = P),
                (E[13] = L),
                (E[14] = I),
                (E[15] = G),
                (E[16] = A),
                (E[17] = f))
              : (f = E[17]),
            E[18] !== U || E[19] !== O
              ? ((h =
                  "sheet" === O
                    ? U.formatMessage({ id: "artifactViewer.find.sheetLabel", defaultMessage: "Find in sheet" })
                    : U.formatMessage({ id: "artifactViewer.find.label", defaultMessage: "Find in file" })),
                (E[18] = U),
                (E[19] = O),
                (E[20] = h))
              : (h = E[20]),
            E[21] !== U || E[22] !== O
              ? ((g =
                  "sheet" === O
                    ? U.formatMessage({
                        id: "artifactViewer.find.sheetPlaceholder",
                        defaultMessage: "Find in sheet\u2026",
                      })
                    : U.formatMessage({ id: "artifactViewer.find.placeholder", defaultMessage: "Find in file\u2026" })),
                (E[21] = U),
                (E[22] = O),
                (E[23] = g))
              : (g = E[23]),
            E[24] !== I || E[25] !== G
              ? ((x = (e) => {
                  e ? G() : I()
                }),
                (E[24] = I),
                (E[25] = G),
                (E[26] = x))
              : (x = E[26]),
            E[27] !== P || E[28] !== L || E[29] !== D || E[30] !== N || E[31] !== x || E[32] !== h || E[33] !== g
              ? ((b = (0, a.jsx)(c.rV, {
                  id: L,
                  label: h,
                  placeholder: g,
                  value: N,
                  onChange: D,
                  onEnter: x,
                  onEscape: P,
                })),
                (E[27] = P),
                (E[28] = L),
                (E[29] = D),
                (E[30] = N),
                (E[31] = x),
                (E[32] = h),
                (E[33] = g),
                (E[34] = b))
              : (b = E[34]),
            E[35] !== U
              ? ((y = U.formatMessage({ id: "codex.threadFindBar.previousResult", defaultMessage: "Previous result" })),
                (E[35] = U),
                (E[36] = y))
              : (y = E[36]),
            E[37] !== U
              ? ((v = U.formatMessage({ id: "codex.threadFindBar.nextResult", defaultMessage: "Next result" })),
                (E[37] = U),
                (E[38] = v))
              : (v = E[38]),
            E[39] !== K || E[40] !== I || E[41] !== G || E[42] !== F || E[43] !== y || E[44] !== v
              ? ((w = (0, a.jsx)(c.rr, {
                  isVisible: K,
                  matches: F,
                  previousLabel: y,
                  nextLabel: v,
                  onNext: I,
                  onPrevious: G,
                })),
                (E[39] = K),
                (E[40] = I),
                (E[41] = G),
                (E[42] = F),
                (E[43] = y),
                (E[44] = v),
                (E[45] = w))
              : (w = E[45]))
          let W = 0 === F ? 0 : T + 1
          return (
            E[46] !== F || E[47] !== W
              ? ((j = (0, a.jsx)(d.A, {
                  id: "codex.threadFindBar.results",
                  defaultMessage: "{active} / {matches} results",
                  values: { active: W, matches: F },
                })),
                (E[46] = F),
                (E[47] = W),
                (E[48] = j))
              : (j = E[48]),
            E[49] !== K || E[50] !== j
              ? ((_ = (0, a.jsx)(c.Af, { isVisible: K, label: j })), (E[49] = K), (E[50] = j), (E[51] = _))
              : (_ = E[51]),
            E[52] !== U
              ? ((M = U.formatMessage({ id: "codex.threadFindBar.close", defaultMessage: "Close find" })),
                (E[52] = U),
                (E[53] = M))
              : (M = E[53]),
            E[54] !== P || E[55] !== M
              ? ((k = (0, a.jsx)(c.$1, { label: M, onClose: P })), (E[54] = P), (E[55] = M), (E[56] = k))
              : (k = E[56]),
            E[57] !== b || E[58] !== w || E[59] !== _ || E[60] !== k
              ? ((C = (0, a.jsxs)(u.N, { children: [b, w, _, k] })),
                (E[57] = b),
                (E[58] = w),
                (E[59] = _),
                (E[60] = k),
                (E[61] = C))
              : (C = E[61]),
            E[62] !== C || E[63] !== m || E[64] !== f
              ? ((S = (0, a.jsx)("div", {
                  className: m,
                  "data-testid": "artifact-find-bar",
                  role: "search",
                  onKeyDown: f,
                  children: C,
                })),
                (E[62] = C),
                (E[63] = m),
                (E[64] = f),
                (E[65] = S))
              : (S = E[65]),
            S
          )
        },
      },
    )
  },
  nMUV(e, t, r) {
    var a = r("alUj"),
      n = r("niyd"),
      o = r("B1bV"),
      l = r("K2kJ"),
      s = r("s3Uq"),
      i = r("on57"),
      d = r("AApV"),
      c = r("ygO2"),
      u = r("HOLv"),
      p = r("xw4A")
    r.d(
      t,
      {},
      {
        $1: function (e) {
          let t,
            r,
            o,
            l = (0, n.c)(5),
            { label: i, onClose: d } = e
          return (
            l[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)("div", { className: "ms-2 me-2 h-4 w-px bg-border" })), (l[0] = t))
              : (t = l[0]),
            l[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = (0, a.jsx)(u.I, { className: "text-default", "aria-hidden": !1, asset: s.Q })), (l[1] = r))
              : (r = l[1]),
            l[2] !== i || l[3] !== d
              ? ((o = (0, a.jsxs)("div", {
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
                      children: r,
                    }),
                  ],
                })),
                (l[2] = i),
                (l[3] = d),
                (l[4] = o))
              : (o = l[4]),
            o
          )
        },
        Af: function (e) {
          let t,
            r,
            o = (0, n.c)(5),
            { isVisible: l, label: s } = e,
            d = l ? "max-h-9 translate-y-0 py-2 opacity-100" : "max-h-0 -translate-y-2 py-0 opacity-0"
          return (
            o[0] !== d
              ? ((t = (0, i.A)(
                  "text-codex-description pointer-events-none col-[1/4] row-[2] min-w-0 px-4 text-end text-base leading-6 transition-[max-height,opacity,padding,translate] duration-basic ease-out",
                  d,
                )),
                (o[0] = d),
                (o[1] = t))
              : (t = o[1]),
            o[2] !== s || o[3] !== t
              ? ((r = (0, a.jsx)("span", { className: t, children: s })), (o[2] = s), (o[3] = t), (o[4] = r))
              : (r = o[4]),
            r
          )
        },
        rV: function (e) {
          let t,
            r,
            o,
            s,
            i,
            c,
            m,
            f,
            h = (0, n.c)(27),
            {
              autoFocus: g,
              focusRequest: x,
              id: b,
              isLoading: y,
              label: v,
              onChange: w,
              onEnter: j,
              onEscape: _,
              onFocus: M,
              placeholder: k,
              value: C,
            } = e,
            S = void 0 === g || g,
            E = void 0 !== y && y,
            A = (0, d.useRef)(null)
          ;(h[0] !== x
            ? ((t = () => {
                let e = A.current
                null != e && x?.consume() && (e.focus(), e.select())
              }),
              (r = [x]),
              (h[0] = x),
              (h[1] = t),
              (h[2] = r))
            : ((t = h[1]), (r = h[2])),
            (0, d.useLayoutEffect)(t, r),
            h[3] !== E
              ? ((o = E
                  ? (0, a.jsx)(p.A, { "aria-hidden": !0, className: "size-4 animate-spin text-default" })
                  : (0, a.jsx)(u.I, { className: "text-default", "aria-hidden": !1, asset: l.Y })),
                (h[3] = E),
                (h[4] = o))
              : (o = h[4]),
            h[5] !== b || h[6] !== v
              ? ((s = (0, a.jsx)("label", { className: "sr-only", htmlFor: b, children: v })),
                (h[5] = b),
                (h[6] = v),
                (h[7] = s))
              : (s = h[7]))
          let N = E || void 0
          return (
            h[8] !== w
              ? ((i = (e) => {
                  w(e.target.value)
                }),
                (h[8] = w),
                (h[9] = i))
              : (i = h[9]),
            h[10] !== j || h[11] !== _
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
                  "Escape" === e.key && (e.preventDefault(), e.stopPropagation(), _())
                }),
                (h[10] = j),
                (h[11] = _),
                (h[12] = c))
              : (c = h[12]),
            h[13] !== S ||
            h[14] !== b ||
            h[15] !== v ||
            h[16] !== M ||
            h[17] !== k ||
            h[18] !== N ||
            h[19] !== i ||
            h[20] !== c ||
            h[21] !== C
              ? ((m = (0, a.jsx)("input", {
                  id: b,
                  type: "text",
                  ref: A,
                  autoFocus: S,
                  value: C,
                  "aria-busy": N,
                  "aria-label": v,
                  placeholder: k,
                  className:
                    "h-6 min-w-0 flex-1 bg-transparent text-base leading-6 text-default outline-none placeholder:text-tertiary",
                  "data-codex-find-input": !0,
                  onChange: i,
                  onFocus: M,
                  onKeyDown: c,
                })),
                (h[13] = S),
                (h[14] = b),
                (h[15] = v),
                (h[16] = M),
                (h[17] = k),
                (h[18] = N),
                (h[19] = i),
                (h[20] = c),
                (h[21] = C),
                (h[22] = m))
              : (m = h[22]),
            h[23] !== m || h[24] !== o || h[25] !== s
              ? ((f = (0, a.jsxs)("div", {
                  className: "col-[1/2] row-[1] flex h-[44px] min-w-0 items-center gap-2 ps-4",
                  children: [o, s, m],
                })),
                (h[23] = m),
                (h[24] = o),
                (h[25] = s),
                (h[26] = f))
              : (f = h[26]),
            f
          )
        },
        rr: function (e) {
          let t,
            r,
            l,
            s,
            d,
            p,
            m,
            f = (0, n.c)(18),
            { isVisible: h, matches: g, nextLabel: x, onNext: b, onPrevious: y, previousLabel: v } = e,
            w = h
              ? "max-h-9 translate-y-0 border-t py-2 opacity-100"
              : "pointer-events-none max-h-0 -translate-y-2 border-t-0 py-0 opacity-0"
          f[0] !== w
            ? ((t = (0, i.A)(
                "col-[1/4] row-[2] flex min-w-0 items-center border-default px-4 text-base leading-6 transition-[border-width,max-height,opacity,padding,translate] duration-basic ease-out",
                w,
              )),
              (f[0] = w),
              (f[1] = t))
            : (t = f[1])
          let j = 0 === g
          ;(f[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)(u.I, { "aria-hidden": !1, asset: o.l })), (f[2] = r))
            : (r = f[2]),
            f[3] !== y || f[4] !== v || f[5] !== j
              ? ((l = (0, a.jsx)(c.$, {
                  className: "h-4 w-4 p-0 text-codex-description",
                  size: "icon",
                  color: "ghost",
                  uniform: !0,
                  onClick: y,
                  disabled: j,
                  "aria-label": v,
                  children: r,
                })),
                (f[3] = y),
                (f[4] = v),
                (f[5] = j),
                (f[6] = l))
              : (l = f[6]))
          let _ = 0 === g
          return (
            f[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((s = (0, a.jsx)(u.I, { className: "rotate-180", "aria-hidden": !1, asset: o.l })), (f[7] = s))
              : (s = f[7]),
            f[8] !== x || f[9] !== b || f[10] !== _
              ? ((d = (0, a.jsx)(c.$, {
                  className: "h-4 w-4 p-0 text-codex-description",
                  size: "icon",
                  color: "ghost",
                  uniform: !0,
                  onClick: b,
                  disabled: _,
                  "aria-label": x,
                  children: s,
                })),
                (f[8] = x),
                (f[9] = b),
                (f[10] = _),
                (f[11] = d))
              : (d = f[11]),
            f[12] !== l || f[13] !== d
              ? ((p = (0, a.jsxs)("div", { className: "flex items-center gap-3", children: [l, d] })),
                (f[12] = l),
                (f[13] = d),
                (f[14] = p))
              : (p = f[14]),
            f[15] !== t || f[16] !== p
              ? ((m = (0, a.jsx)("div", { className: t, children: p })), (f[15] = t), (f[16] = p), (f[17] = m))
              : (m = f[17]),
            m
          )
        },
      },
    )
  },
  AXTp(e, t, r) {
    var a = r("alUj"),
      n = r("niyd"),
      o = r("on57")
    r.d(
      t,
      {},
      {
        N: function (e) {
          let t,
            r,
            l = (0, n.c)(5),
            { children: s, className: i } = e
          return (
            l[0] !== i
              ? ((t = (0, o.A)(
                  "no-drag pointer-events-auto grid w-[340px] max-w-full grid-cols-[minmax(0,1fr)_auto_auto] overflow-hidden rounded-[20px] border-[0.5px] border-default bg-surface-secondary shadow-[0px_8px_16px_-4px_rgba(0,0,0,0.12)]",
                  i,
                )),
                (l[0] = i),
                (l[1] = t))
              : (t = l[1]),
            l[2] !== s || l[3] !== t
              ? ((r = (0, a.jsx)("div", { className: t, children: s })), (l[2] = s), (l[3] = t), (l[4] = r))
              : (r = l[4]),
            r
          )
        },
      },
    )
  },
  Yrxg(e, t, r) {
    var a = r("alUj"),
      n = r("niyd"),
      o = r("xvF4"),
      l = r("on57"),
      s = r("tQ31"),
      i = r.n(s),
      d = r("ISAq")
    let c = i()((e) => (0, d.YT)((0, o.c)(e, { idPrefix: e.name })))
    r.d(
      t,
      {},
      {
        d: function (e) {
          let t,
            r,
            o,
            s = (0, n.c)(9),
            { asset: i, className: d } = e
          s[0] !== d ? ((t = (0, l.A)("pointer-events-none shrink-0", d)), (s[0] = d), (s[1] = t)) : (t = s[1])
          let u = i.canvas.width,
            p = i.canvas.height
          return (
            s[2] !== i ? ((r = c(i)), (s[2] = i), (s[3] = r)) : (r = s[3]),
            s[4] !== i.canvas.height || s[5] !== i.canvas.width || s[6] !== t || s[7] !== r
              ? ((o = (0, a.jsx)("img", { alt: "", draggable: !1, className: t, width: u, height: p, src: r })),
                (s[4] = i.canvas.height),
                (s[5] = i.canvas.width),
                (s[6] = t),
                (s[7] = r),
                (s[8] = o))
              : (o = s[8]),
            o
          )
        },
      },
    )
  },
  jrJW(e, t, r) {
    var a = r("NRR1"),
      n = r("kjQz")
    r.d(
      t,
      {},
      {
        G: function (e, t, r, o, l = {}) {
          let s = e.get(a.DO),
            i = e.get(a.$M),
            d = e.get(a.jv),
            c = !0,
            u = e.watch(({ get: e }) => {
              c = c && e(a.DO) === s && e(a.$M) === i && e(a.jv) === d
            }),
            p = () => c && l.shouldEmitAnalytics?.() !== !1
          if (!p()) return void u()
          let m = { ...o },
            f = n.y.start(r, m, {
              buildReport: (e) => ({ pinIdentity: !0, structured: { pagesRealtimeAttributes: e } }),
              key: crypto.randomUUID(),
              observationTimeoutMs: 12e4,
              shouldEmitAnalytics: p,
              onAnalyticsSettled: u,
              onTerminal: () => {
                ;(t.document.removeEventListener("visibilitychange", h),
                  t.removeEventListener("pagehide", g),
                  l.onTerminal?.())
              },
            })
          if (f.isRecording())
            return (
              t.document.addEventListener("visibilitychange", h),
              t.addEventListener("pagehide", g),
              h(),
              {
                finish: (e = "finished") => {
                  f.isRecording() && ((m.endReason = e), f.end())
                },
                cancel: () => f.abort("cancelled"),
                interrupt: (e) => f.abort(e),
              }
            )
          function h() {
            "visible" !== t.document.visibilityState && f.abort("hidden")
          }
          function g() {
            f.abort("pagehide")
          }
        },
      },
    )
  },
  VlXH(e, t, r) {
    var a = r("jrJW")
    r.d(
      t,
      {},
      {
        Y: function (e, t, r, n) {
          let o,
            l = (e) => {
              let t = o
              ;((o = void 0), null != t && ((t.finished = !0), t.handle?.interrupt(e)))
            },
            s = (e) => {
              ;((e.finished = !0), e.handle?.finish(e.endReason))
            }
          return {
            onGesture: (i) => {
              if ("start" === i.phase) {
                l("replaced")
                let s = { handle: void 0, pending: [], applied: !1, endReason: void 0, finished: !1 }
                o = s
                try {
                  s.handle = (0, a.G)(
                    e,
                    t,
                    "pages_realtime_zoom_pan",
                    { documentType: r, inputSource: i.input },
                    {
                      shouldEmitAnalytics: () => n?.() !== !1 && (!s.finished || s.applied),
                      onTerminal: () => {
                        ;((s.finished = !0), (s.pending = []))
                      },
                    },
                  )
                } catch {
                  s.finished = !0
                }
                null == s.handle && (s.finished = !0)
                return
              }
              let d = o
              if (null != d && !d.finished) {
                if ("change" === i.phase) return void d.pending.push(i.camera)
                switch (i.reason) {
                  case "settled":
                  case "pointerup":
                    ;((d.endReason = "settled" === i.reason ? "idle" : "finished"), 0 === d.pending.length && s(d))
                    break
                  case "pointercancel":
                    ;((d.finished = !0), d.handle?.cancel())
                    break
                  case "pointerleave":
                  case "detached":
                    l("detached")
                    break
                  case "superseded":
                    l("replaced")
                }
              }
            },
            onPresented: (e) => {
              let t = o
              if (null == t || t.finished) return
              let r = t.pending.findLastIndex((t) => t.x === e.x && t.y === e.y && t.k === e.k)
              ;-1 !== r &&
                (t.pending.splice(0, r + 1), (t.applied = !0), null != t.endReason && 0 === t.pending.length && s(t))
            },
            dispose: () => l("detached"),
          }
        },
      },
    )
  },
  E5DW(e, t, r) {
    var a = r("alUj"),
      n = r("niyd"),
      o = r("fo2r"),
      l = r("meUz"),
      s = r("AApV"),
      i = r("VIWg"),
      d = r("GR4Q"),
      c = r("uexu"),
      u = r("GaA7"),
      p = r("tSEg")
    r("G5p6")
    var m = r("bIvi"),
      f = r("BAXF")
    function h() {}
    r.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            r,
            g,
            x,
            b,
            y,
            v,
            w,
            j,
            _,
            M,
            k,
            C = (0, n.c)(35),
            {
              canExportPdf: S,
              controls: E,
              exportFile: A,
              exportReady: N,
              renderHeader: F,
              editingGroupClassName: T,
              leadingActions: z,
              kind: D,
              pageId: G,
              title: I,
            } = e,
            R = (0, o.gh)(p.GD),
            B = (0, s.useId)()
          C[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Set()), (C[0] = t)) : (t = C[0])
          let O = (0, s.useRef)(t),
            U = (0, s.useRef)(null),
            { extension: L, placement: P } = (0, f.F)(D),
            K = `${I}.${L}`
          C[1] !== K ? ((r = (0, l.i7l)(K)), (C[1] = K), (C[2] = r)) : (r = C[2])
          let $ = r
          ;(C[3] === Symbol.for("react.memo_cache_sentinel")
            ? ((g = () => {
                let e = new AbortController()
                U.current = e
                let t = O.current
                return () => {
                  for (let r of (e.abort(), t))
                    u.appServices.workspaceFiles.releaseTemporaryFile?.({ path: r }).catch(h)
                  t.clear()
                }
              }),
              (x = []),
              (C[3] = g),
              (C[4] = x))
            : ((g = C[3]), (x = C[4])),
            (0, s.useEffect)(g, x),
            C[5] !== A || C[6] !== $ || C[7] !== D
              ? ((b = async () => ({
                  bytes: await A("office"),
                  fileName: $,
                  contentType:
                    "presentation" === D
                      ? "application/vnd.openxmlformats-officedocument.presentationml.presentation"
                      : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                })),
                (C[5] = A),
                (C[6] = $),
                (C[7] = D),
                (C[8] = b))
              : (b = C[8]))
          let W = b
          C[9] !== W
            ? ((y = async () => {
                let e = U.current?.signal,
                  t = u.appServices.workspaceFiles
                if (null == e || null == t.createTemporaryFile || null == t.releaseTemporaryFile)
                  throw Error("Artifact export is unavailable")
                let r = await W()
                e.throwIfAborted()
                let a = await t.createTemporaryFile(r)
                return (
                  e.aborted && (await t.releaseTemporaryFile(a), e.throwIfAborted()),
                  O.current.add(a.path),
                  { ...a, hostId: "local" }
                )
              }),
              (C[9] = W),
              (C[10] = y))
            : (y = C[10])
          let H = (0, m.K)(y),
            V = "presentation" === D ? "native-slides" : "native-sheets"
          ;(C[11] !== R.value ? ((v = (0, p.Qm)(R.value)), (C[11] = R.value), (C[12] = v)) : (v = C[12]),
            C[13] !== G || C[14] !== V || C[15] !== v
              ? ((w = { backing: "native-page", sourceFormat: V, pageId: G, threadId: v }),
                (C[13] = G),
                (C[14] = V),
                (C[15] = v),
                (C[16] = w))
              : (w = C[16]))
          let q = !N,
            X = N ? A : null
          ;(C[17] !== D || C[18] !== I
            ? ((j = "presentation" === D ? (0, a.jsx)(d.W, { title: I }) : void 0),
              (C[17] = D),
              (C[18] = I),
              (C[19] = j))
            : (j = C[19]),
            C[20] !== S ||
            C[21] !== B ||
            C[22] !== $ ||
            C[23] !== H ||
            C[24] !== D ||
            C[25] !== W ||
            C[26] !== w ||
            C[27] !== q ||
            C[28] !== X ||
            C[29] !== j ||
            C[30] !== I
              ? ((_ = {
                  fileActionAnalytics: w,
                  artifactKind: D,
                  canExportPdf: S,
                  hostId: "local",
                  path: $,
                  title: I,
                  variant: "title",
                  disabled: q,
                  exportFile: X,
                  downloadId: B,
                  readUploadFile: W,
                  getCurrentFile: H,
                  children: j,
                }),
                (C[20] = S),
                (C[21] = B),
                (C[22] = $),
                (C[23] = H),
                (C[24] = D),
                (C[25] = W),
                (C[26] = w),
                (C[27] = q),
                (C[28] = X),
                (C[29] = j),
                (C[30] = I),
                (C[31] = _))
              : (_ = C[31]))
          let Z = _
          C[32] !== Z
            ? ((M = (0, a.jsx)(i.jT, { ...Z, variant: "download" })),
              (k = (e) => (0, a.jsx)(i.jT, { ...Z, editorMenuItems: e })),
              (C[32] = Z),
              (C[33] = M),
              (C[34] = k))
            : ((M = C[33]), (k = C[34]))
          let Q = {
            placement: P,
            editingGroupClassName: T,
            leadingActions: z,
            controls: E,
            title: I,
            downloadControl: M,
            actions: k,
          }
          return null != F ? F(Q, Z) : (0, a.jsx)(c.dl, { ...Q, layout: D })
        },
      },
    )
  },
  UzGB(e, t, r) {
    var a = r("alUj")
    ;(r("R6wR"),
      r.d(
        t,
        {},
        {
          R: function (e, t, r) {
            let n = e?.batch,
              o = e?.annotation.modeIntent === "comment",
              l = o && n?.cancelLabel != null && 0 === n.comments.length && "idle" === n.phase && !n.isSubmitting
            return {
              usesCommentMode: o,
              reviewTools: l && null != t ? { ...e, commentSelectionContainer: t } : e,
              editingGroupClassName: o ? "native-comment-tools" : void 0,
              getLeadingActions: (e) =>
                l && e.annotationCommand?.active && null != e.annotationControl
                  ? [
                      {
                        id: "finish-comment-selection",
                        content: (0, a.jsx)("div", { ref: r, className: "inline-flex" }),
                      },
                    ]
                  : void 0,
            }
          },
        },
      ))
  },
  ckXP(e, t, r) {
    var a = r("alUj"),
      n = r("niyd"),
      o = r("MXv4"),
      l = r("AGyq"),
      s = r("fo2r"),
      i = r("AApV"),
      d = r("n5iL"),
      c = r("EFj1"),
      u = r("tDvT"),
      p = r("tO3J"),
      m = r("OWtl")
    let f = Object.values(l.Ng)
    function h(e) {
      let t,
        r,
        a,
        l,
        s = (0, n.c)(10),
        { id: i, run: d, controls: u, editorElement: p } = e
      return (
        s[0] !== d ? ((t = () => d()), (s[0] = d), (s[1] = t)) : (t = s[1]),
        s[2] !== p
          ? ((r = (e) => {
              let t = p.current
              if (!t?.checkVisibility()) return !1
              if (e?.originPanel != null)
                return (
                  t
                    .closest("[data-app-shell-tab-panel-controller]")
                    ?.getAttribute("data-app-shell-tab-panel-controller") === e.originPanel
                )
              let r = t.ownerDocument.activeElement,
                a = t.closest('[role="tabpanel"]')
              return t.contains(r) || (null != a && r?.closest('[role="tabpanel"]') === a)
            }),
            (s[2] = p),
            (s[3] = r))
          : (r = s[3]),
        s[4] !== u || s[5] !== p
          ? ((a = (e) => {
              if (
                !u.keyboardEnabled ||
                e.defaultPrevented ||
                e.repeat ||
                e.isComposing ||
                !(e.target instanceof Node) ||
                !p.current?.contains(e.target) ||
                (0, o.tr)(e.target)
              )
                return !1
            }),
            (s[4] = u),
            (s[5] = p),
            (s[6] = a))
          : (a = s[6]),
        s[7] !== r || s[8] !== a
          ? ((l = { isActive: r, keyboardHandler: a }), (s[7] = r), (s[8] = a), (s[9] = l))
          : (l = s[9]),
        (0, c.K)(i, t, l),
        null
      )
    }
    r.d(
      t,
      {},
      {
        e: function (e) {
          let t,
            r,
            o,
            l,
            c = (0, n.c)(9),
            { controls: g, editorElement: x } = e,
            b = (0, s.gh)(m.u)
          return (
            c[0] !== g || c[1] !== b
              ? ((t = () =>
                  g.registerKeyboardShortcutMatcher?.((e) =>
                    f.some((t) => {
                      let { tool: r, id: a } = t
                      return (
                        null != g.commands[r] && b.get(d.xP, a).some((t) => (0, u.U)(t).some((t) => (0, p.eg)(e, t)))
                      )
                    }),
                  )),
                (r = [g, b]),
                (c[0] = g),
                (c[1] = b),
                (c[2] = t),
                (c[3] = r))
              : ((t = c[2]), (r = c[3])),
            (0, i.useEffect)(t, r),
            c[4] !== g || c[5] !== x
              ? ((o = f.map((e) => {
                  let { tool: t, id: r } = e,
                    n = g.commands[t]
                  return n ? (0, a.jsx)(h, { id: r, run: n, controls: g, editorElement: x }, t) : null
                })),
                (c[4] = g),
                (c[5] = x),
                (c[6] = o))
              : (o = c[6]),
            c[7] !== o ? ((l = (0, a.jsx)(a.Fragment, { children: o })), (c[7] = o), (c[8] = l)) : (l = c[8]),
            l
          )
        },
      },
    )
  },
  xNESy(e, t, r) {
    r.d(t, { WorkbookEditor: () => rf })
    var a = r("alUj"),
      n = r("niyd"),
      o = r("RlBt"),
      l = r("Kke0"),
      s = r("pEev"),
      i = r("fo2r"),
      d = r("AApV"),
      c = r("PFjh"),
      u = r("topu"),
      p = r("mZ5z"),
      m = r("zc6w")
    function f(e) {
      let t,
        r,
        a,
        o,
        l = (0, n.c)(10)
      l[0] !== e
        ? ((t = (t) => {
            let { meta: r, editor: a } = t,
              n = "grid" === a.editorMode && !a.entryIssue,
              o = e.hasPendingCellEdit?.() ?? !1
            return { canUndo: n && (o || r.canUndo), canRedo: n && !o && r.canRedo, hasDraft: o }
          }),
          (l[0] = e),
          (l[1] = t))
        : (t = l[1])
      let { canUndo: s, canRedo: i, hasDraft: d } = (0, m.M3)(e, t)
      l[2] !== e || l[3] !== d
        ? ((r = function (t) {
            ;(d && (t?.focus({ preventScroll: !0 }), e.commitPendingCellEdit?.()),
              e.handleKeyboardEvent({ key: "z", metaKey: !0 }))
          }),
          (l[2] = e),
          (l[3] = d),
          (l[4] = r))
        : (r = l[4])
      let c = r
      l[5] !== e
        ? ((a = function () {
            e.handleKeyboardEvent({ key: "z", metaKey: !0, shiftKey: !0 })
          }),
          (l[5] = e),
          (l[6] = a))
        : (a = l[6])
      let u = a,
        p = s ? c : void 0,
        f = i ? u : void 0
      return (
        l[7] !== p || l[8] !== f ? ((o = { undo: p, redo: f }), (l[7] = p), (l[8] = f), (l[9] = o)) : (o = l[9]),
        o
      )
    }
    function h(e) {
      let t,
        r,
        o = (0, n.c)(5),
        { controller: l } = e,
        { undo: s, redo: i } = f(l)
      return (
        o[0] !== s ? ((t = s && ((e) => s(e.currentTarget))), (o[0] = s), (o[1] = t)) : (t = o[1]),
        o[2] !== i || o[3] !== t
          ? ((r = (0, a.jsx)(p.A, { onUndo: t, onRedo: i })), (o[2] = i), (o[3] = t), (o[4] = r))
          : (r = o[4]),
        r
      )
    }
    var g = r("Jhma"),
      x = r("VsZQ"),
      b = r("oGbd"),
      y = r("HOLv"),
      v = r("bVeK"),
      w = r("e1xH"),
      j = r("vGEi"),
      _ = r("J1sq")
    function M(e) {
      let t,
        r,
        o,
        l = (0, n.c)(8),
        s = (0, x.A)(),
        d = (0, i.Ul)(w.xl)
      l[0] !== s
        ? ((t = s.formatMessage({ id: "spreadsheetEditor.insertOptions", defaultMessage: "Insert options" })),
          (l[0] = s),
          (l[1] = t))
        : (t = l[1])
      let c = t
      return (
        l[2] !== d || l[3] !== c
          ? ((r = d
              ? (0, a.jsx)(b.n, { "aria-label": c })
              : (0, a.jsxs)(j.P, {
                  "aria-label": c,
                  color: "ghostActive",
                  size: "inline",
                  radius: "full",
                  className: "h-6.5 w-9.5 shrink-0 justify-center gap-0.25!",
                  children: [(0, a.jsx)(y.I, { asset: g.L }), (0, a.jsx)(v.Awc, {})],
                })),
            (l[2] = d),
            (l[3] = c),
            (l[4] = r))
          : (r = l[4]),
        l[5] !== e || l[6] !== r
          ? ((o = (0, a.jsx)(_.W, { ...e, sheetHeader: r })), (l[5] = e), (l[6] = r), (l[7] = o))
          : (o = l[7]),
        o
      )
    }
    var k = r("el8u"),
      C = r("Oh4E"),
      S = r("MXv4"),
      E = r("uq1a"),
      A = r("ZzsR"),
      N = r("nzx4"),
      F = r("SGsN"),
      T = r("GQB6"),
      z = r("tO3J"),
      D = r("h1wm"),
      G = r("VIWg"),
      I = r("mngM"),
      R = r("L4d5"),
      B = r("Sykf"),
      O = r("on57"),
      U = r("ho10"),
      L = r("Uokk"),
      P = r("ygO2"),
      K = r("RNul")
    let $ = [
      "text-content-blue",
      "text-content-purple",
      "text-content-green",
      "text-content-orange",
      "text-content-pink",
    ]
    function W(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        m,
        f,
        h,
        g,
        b,
        y,
        v,
        w,
        j,
        _,
        M,
        k,
        C = (0, n.c)(55),
        { controller: S, editorElement: E, ref: A } = e,
        T = (0, x.A)(),
        [z, D] = (0, d.useState)(null),
        G = z?.controller === S ? z : null,
        I = (0, d.useRef)(null),
        B = (0, d.useRef)(null)
      C[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = function () {
            ;((B.current = null), D(null))
          }),
          (C[0] = t))
        : (t = C[0])
      let O = t
      if (
        (C[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = () => () => {
              B.current = null
            }),
            (C[1] = r))
          : (r = C[1]),
        C[2] !== S ? ((o = [S]), (C[2] = S), (C[3] = o)) : (o = C[3]),
        (0, d.useLayoutEffect)(r, o),
        C[4] !== S || C[5] !== G
          ? ((l = () => {
              if (!G?.details) return
              let e = () => {
                B.current || (0, R._w)(S, G.selection, G.version) || O()
              }
              return (e(), S.subscribe(e))
            }),
            (s = [S, G]),
            (C[4] = S),
            (C[5] = G),
            (C[6] = l),
            (C[7] = s))
          : ((l = C[6]), (s = C[7])),
        (0, d.useLayoutEffect)(l, s),
        C[8] !== S || C[9] !== E.current || C[10] !== T || C[11] !== G)
      ) {
        function $() {
          ;(0, F.RB)().warning(
            T.formatMessage({ id: "spreadsheetEditor.trace.failed", defaultMessage: "Couldn\u2019t trace this cell" }),
          )
        }
        ;((i = async function (e) {
          if (!G || B.current?.finishing) return
          let t = B.current?.hop,
            r = { finishing: !0 }
          B.current = r
          try {
            let a = (t && (await t)) ?? G.selection
            e &&
              B.current === r &&
              !(0, R.ne)(a, G.origin) &&
              (0, R._w)(S, a, G.version) &&
              !(await (0, R.Vr)(S, G.origin, a.sheetName)) &&
              $()
          } catch {
            B.current === r && $()
          }
          B.current === r && O()
        }),
          (c = async function (e) {
            var t
            let r = E.current?.querySelector('[data-testid="popcorn-viewport-host"]'),
              a = S.getState()
            if (!r || !(0, R.uQ)(a)) return
            let n = { sheetName: a.navigation.activeSheetName, address: a.selection.selectedAddress }
            if (G && "inspect" === e) return void (await i(!0))
            if (B.current) return
            let o = {
                controller: S,
                viewport: r,
                cell: G?.cell ?? n,
                selection: n,
                origin: G?.origin ?? n,
                version: a.meta.workbookVersion,
              },
              l = {},
              s = (e) => B.current === l && (0, R._w)(S, e, o.version)
            ;(I.current?.focus({ preventScroll: !0 }), (B.current = l), D(o))
            let d = await (0, R.iA)(
              S,
              o,
              e,
              G?.details,
              s,
              (e) => ((l.hop = (0, R.Vr)(S, e, n.sheetName)), l.hop),
            ).catch((e) => (B.current !== l || (e instanceof DOMException && "AbortError" === e.name) || $(), null))
            B.current === l &&
              ("string" == typeof d
                ? ((t = d),
                  (0, F.RB)().info(
                    "precedent" === t
                      ? T.formatMessage({
                          id: "spreadsheetEditor.trace.noPrecedents",
                          defaultMessage: "No precedents found",
                        })
                      : T.formatMessage({
                          id: "spreadsheetEditor.trace.noDependents",
                          defaultMessage: "No dependents found",
                        }),
                  ),
                  D(G))
                : D(d && s(d.selection) ? { ...o, ...d } : null),
              (B.current = null))
          }),
          (C[8] = S),
          (C[9] = E.current),
          (C[10] = T),
          (C[11] = G),
          (C[12] = i),
          (C[13] = c))
      } else ((i = C[12]), (c = C[13]))
      return (C[14] !== c
        ? ((u = () => (e) => {
            c(e)
          }),
          (C[14] = c),
          (C[15] = u))
        : (u = C[15]),
      (0, d.useImperativeHandle)(A, u),
      G)
        ? (C[16] !== i ? ((p = () => void i(!1)), (C[16] = i), (C[17] = p)) : (p = C[17]),
          C[18] !== S ? ((m = (0, a.jsx)(V, { controller: S })), (C[18] = S), (C[19] = m)) : (m = C[19]),
          C[20] !== m || C[21] !== G.viewport
            ? ((f = (0, U.createPortal)(m, G.viewport)), (C[20] = m), (C[21] = G.viewport), (C[22] = f))
            : (f = C[22]),
          C[23] !== T
            ? ((h = T.formatMessage({ id: "spreadsheetEditor.trace.details", defaultMessage: "Formula details" })),
              (C[23] = T),
              (C[24] = h))
            : (h = C[24]),
          C[25] !== i
            ? ((g = (e) => {
                "F2" !== e.key ||
                  e.shiftKey ||
                  e.altKey ||
                  e.metaKey ||
                  e.ctrlKey ||
                  (e.preventDefault(), e.stopPropagation(), e.repeat || i(!0))
              }),
              (C[25] = i),
              (C[26] = g))
            : (g = C[26]),
          C[27] !== G.viewport
            ? ((b = (e) => {
                ;(e.preventDefault(),
                  document.activeElement === document.body && G.viewport.focus({ preventScroll: !0 }))
              }),
              (C[27] = G.viewport),
              (C[28] = b))
            : (b = C[28]),
          C[29] !== c || C[30] !== G.cell || C[31] !== G.details || C[32] !== G.selection
            ? ((y = G.details
                ? (0, a.jsx)(X, {
                    cell: G.cell,
                    selection: G.selection,
                    details: G.details,
                    onNavigate: (e) => void c(e),
                  })
                : (0, a.jsx)(K.y, { className: "icon-xs" })),
              (C[29] = c),
              (C[30] = G.cell),
              (C[31] = G.details),
              (C[32] = G.selection),
              (C[33] = y))
            : (y = C[33]),
          C[34] !== c ? ((v = () => void c("inspect")), (C[34] = c), (C[35] = v)) : (v = C[35]),
          C[36] !== G.cell || C[37] !== G.origin
            ? ((w = (0, a.jsx)("span", {
                className: "truncate text-secondary",
                children: (0, R.ne)(G.cell, G.origin)
                  ? (0, a.jsx)(L.A, { id: "spreadsheetEditor.trace.done", defaultMessage: "Done \xb7 F2" })
                  : (0, a.jsx)(L.A, {
                      id: "spreadsheetEditor.trace.return",
                      defaultMessage: "Return to {address} \xb7 F2",
                      values: { address: (0, R.ir)(G.origin, G.cell.sheetName) },
                    }),
              })),
              (C[36] = G.cell),
              (C[37] = G.origin),
              (C[38] = w))
            : (w = C[38]),
          C[39] !== v || C[40] !== w
            ? ((j = (0, a.jsx)(P.$, {
                size: "actionSm",
                color: "secondary",
                className: "max-w-full self-start",
                "aria-keyshortcuts": "F2",
                onClick: v,
                children: w,
              })),
              (C[39] = v),
              (C[40] = w),
              (C[41] = j))
            : (j = C[41]),
          C[42] !== y || C[43] !== j
            ? ((_ = (0, a.jsxs)("div", {
                className: "flex max-w-84 min-w-42 flex-col gap-2 p-3 text-xs",
                children: [y, j],
              })),
              (C[42] = y),
              (C[43] = j),
              (C[44] = _))
            : (_ = C[44]),
          C[45] !== h || C[46] !== g || C[47] !== b || C[48] !== _ || C[49] !== G.viewport
            ? ((M = (0, a.jsx)(N.hl, {
                ref: I,
                "aria-label": h,
                size: "content",
                sideOffset: 8,
                collisionBoundary: G.viewport,
                disablePadding: !0,
                onKeyDown: g,
                onOpenAutoFocus: H,
                onCloseAutoFocus: b,
                children: _,
              })),
              (C[45] = h),
              (C[46] = g),
              (C[47] = b),
              (C[48] = _),
              (C[49] = G.viewport),
              (C[50] = M))
            : (M = C[50]),
          C[51] !== M || C[52] !== p || C[53] !== f
            ? ((k = (0, a.jsxs)(N.AM, { open: !0, onOpenChange: p, children: [f, M] })),
              (C[51] = M),
              (C[52] = p),
              (C[53] = f),
              (C[54] = k))
            : (k = C[54]),
          k)
        : null
    }
    function H(e) {
      ;(e.preventDefault(), e.target instanceof HTMLElement && e.target.focus({ preventScroll: !0 }))
    }
    function V(e) {
      let t,
        r,
        o,
        l = (0, n.c)(6),
        { controller: s } = e
      l[0] !== s ? ((t = (0, B.x)({ controller: s, activeCellOnly: !0 })), (l[0] = s), (l[1] = t)) : (t = l[1])
      let i = t,
        c = (0, d.useSyncExternalStore)(i.subscribe, i.getSnapshot, q)
      return (
        l[2] !== c
          ? ((r = c
              ? {
                  ...c,
                  left: `clamp(0px, ${c.left}px, 100% - ${c.width}px)`,
                  top: `clamp(0px, ${c.top}px, 100% - ${c.height}px)`,
                }
              : void 0),
            (l[2] = c),
            (l[3] = r))
          : (r = l[3]),
        l[4] !== r
          ? ((o = (0, a.jsx)(N.dT, {
              "aria-hidden": !0,
              className: "pointer-events-none absolute top-0 left-0 max-h-1/2 max-w-full",
              style: r,
            })),
            (l[4] = r),
            (l[5] = o))
          : (o = l[5]),
        o
      )
    }
    function q() {
      return null
    }
    function X(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        d,
        c,
        u,
        p,
        m,
        f = (0, n.c)(37),
        { cell: h, selection: g, details: b, onNavigate: y } = e,
        v = (0, x.A)()
      f[0] !== v
        ? ((t = function (e) {
            return "number" == typeof e ? v.formatNumber(e, { maximumSignificantDigits: 15 }) : e
          }),
          (f[0] = v),
          (f[1] = t))
        : (t = f[1])
      let w = t
      return (
        f[2] !== h || f[3] !== g
          ? ((r = (0, R.ne)(h, g)
              ? h.address
              : (0, a.jsx)(L.A, {
                  id: "spreadsheetEditor.trace.outsideGrid",
                  defaultMessage: "{address} \xb7 Outside grid",
                  values: { address: (0, R.ir)(h, g.sheetName) },
                })),
            (f[2] = h),
            (f[3] = g),
            (f[4] = r))
          : (r = f[4]),
        f[5] !== r
          ? ((o = (0, a.jsx)("span", { className: "min-w-0 break-words text-secondary", children: r })),
            (f[5] = r),
            (f[6] = o))
          : (o = f[6]),
        f[7] !== b.value || f[8] !== w ? ((l = w(b.value)), (f[7] = b.value), (f[8] = w), (f[9] = l)) : (l = f[9]),
        f[10] !== b.value || f[11] !== w
          ? ((s = w(b.value)), (f[10] = b.value), (f[11] = w), (f[12] = s))
          : (s = f[12]),
        f[13] !== l || f[14] !== s
          ? ((i = (0, a.jsx)("span", { className: "truncate font-medium tabular-nums", title: l, children: s })),
            (f[13] = l),
            (f[14] = s),
            (f[15] = i))
          : (i = f[15]),
        f[16] !== o || f[17] !== i
          ? ((d = (0, a.jsxs)("div", { role: "status", className: "flex justify-between gap-4", children: [o, i] })),
            (f[16] = o),
            (f[17] = i),
            (f[18] = d))
          : (d = f[18]),
        f[19] !== b.formula
          ? ((c =
              b.formula &&
              (0, a.jsx)("code", {
                dir: "ltr",
                className: "break-all whitespace-pre-wrap select-text",
                children: b.formula,
              })),
            (f[19] = b.formula),
            (f[20] = c))
          : (c = f[20]),
        f[21] !== h || f[22] !== b.precedents || f[23] !== w || f[24] !== v || f[25] !== y
          ? ((u =
              b.precedents.length > 0 &&
              (0, a.jsx)("div", {
                role: "group",
                "aria-label": v.formatMessage({ id: "spreadsheetEditor.trace.inputs", defaultMessage: "Inputs" }),
                className: "flex flex-wrap gap-1",
                children: b.precedents.map((e, t) => {
                  let r = (0, R.ir)(e, h.sheetName)
                  return (0, a.jsx)(
                    P.$,
                    {
                      size: "actionSm",
                      color: "secondary",
                      className: "max-w-full",
                      title: r,
                      onClick: () => y((0, R.T0)(e)),
                      children: (0, a.jsxs)("span", {
                        className: "truncate font-normal",
                        children: [
                          (0, a.jsx)("b", { className: (0, O.A)("me-1 font-medium", $[t % $.length]), children: r }),
                          e.cellCount > 1
                            ? (0, a.jsx)(L.A, {
                                id: "spreadsheetEditor.trace.rangeValue",
                                defaultMessage: "{value} \xb7 {count, plural, one {# cell} other {# cells}}",
                                values: { value: w(e.value), count: e.cellCount },
                              })
                            : w(e.value),
                        ],
                      }),
                    },
                    r,
                  )
                }),
              })),
            (f[21] = h),
            (f[22] = b.precedents),
            (f[23] = w),
            (f[24] = v),
            (f[25] = y),
            (f[26] = u))
          : (u = f[26]),
        f[27] !== h || f[28] !== b.dependents || f[29] !== b.moreDependents || f[30] !== y
          ? ((p =
              b.dependents.length > 0 &&
              (0, a.jsxs)("div", {
                className: "flex flex-wrap items-center gap-1",
                children: [
                  (0, a.jsx)("span", {
                    className: "text-secondary",
                    children: (0, a.jsx)(L.A, { id: "spreadsheetEditor.trace.usedBy", defaultMessage: "Used by" }),
                  }),
                  b.dependents.map((e) => {
                    let t = (0, R.ir)(e, h.sheetName)
                    return (0, a.jsx)(
                      P.$,
                      {
                        size: "actionSm",
                        color: "ghostActive",
                        className: "max-w-full",
                        title: t,
                        onClick: () => y(e),
                        children: (0, a.jsx)("span", { className: "truncate", children: t }),
                      },
                      t,
                    )
                  }),
                  b.moreDependents &&
                    (0, a.jsx)("span", {
                      className: "text-secondary",
                      children: (0, a.jsx)(L.A, {
                        id: "spreadsheetEditor.trace.moreDependents",
                        defaultMessage: "Showing the first {count, number} dependents",
                        values: { count: b.dependents.length },
                      }),
                    }),
                ],
              })),
            (f[27] = h),
            (f[28] = b.dependents),
            (f[29] = b.moreDependents),
            (f[30] = y),
            (f[31] = p))
          : (p = f[31]),
        f[32] !== p || f[33] !== d || f[34] !== c || f[35] !== u
          ? ((m = (0, a.jsxs)(a.Fragment, { children: [d, c, u, p] })),
            (f[32] = p),
            (f[33] = d),
            (f[34] = c),
            (f[35] = u),
            (f[36] = m))
          : (m = f[36]),
        m
      )
    }
    var Z = r("fUne"),
      Q = r("mUDD"),
      Y = r("zLIa"),
      J = r("Nin2")
    function ee(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        m,
        f,
        h,
        g,
        b,
        y,
        v,
        w,
        j,
        _,
        M = (0, n.c)(51),
        { controller: k, onClose: C, onReturnFocus: S } = e,
        E = (0, x.A)(),
        A = (0, d.useId)(),
        N = (0, d.useRef)(null),
        [F, T] = (0, d.useState)(""),
        [z, D] = (0, d.useState)(null),
        G = "pending" === z,
        I = "invalid" === z || "failed" === z
      M[0] !== G || M[1] !== F ? ((t = !G && "" !== F.trim()), (M[0] = G), (M[1] = F), (M[2] = t)) : (t = M[2])
      let R = t
      M[3] !== R || M[4] !== k || M[5] !== C || M[6] !== F
        ? ((r = async function () {
            if (R) {
              D("pending")
              try {
                if (await k.requestGoToReference(F)) return void C()
                D("invalid")
              } catch {
                D("failed")
              }
              N.current?.focus()
            }
          }),
          (M[3] = R),
          (M[4] = k),
          (M[5] = C),
          (M[6] = F),
          (M[7] = r))
        : (r = M[7])
      let B = r
      ;(M[8] !== C || M[9] !== G
        ? ((o = (e) => {
            e || G || C()
          }),
          (M[8] = C),
          (M[9] = G),
          (M[10] = o))
        : (o = M[10]),
        M[11] !== S
          ? ((l = {
              "aria-describedby": void 0,
              onCloseAutoFocus: (e) => {
                ;(e.preventDefault(), S())
              },
            }),
            (M[11] = S),
            (M[12] = l))
          : (l = M[12]),
        M[13] !== B
          ? ((s = (e) => {
              ;(e.preventDefault(), B())
            }),
            (M[13] = B),
            (M[14] = s))
          : (s = M[14]),
        M[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(Q.c7, { title: (0, a.jsx)(Z.L3, { children: (0, a.jsx)(L.A, { ...J.cm.goTo }) }) })),
            (M[15] = i))
          : (i = M[15]),
        M[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)(L.A, { id: "spreadsheetEditor.goTo.reference", defaultMessage: "Cell or range" })),
            (M[16] = c))
          : (c = M[16]),
        M[17] !== E
          ? ((u = E.formatMessage({
              id: "spreadsheetEditor.goTo.placeholder",
              defaultMessage: "A1, B2:D12, or 'Sheet 2'!A1",
            })),
            (M[17] = E),
            (M[18] = u))
          : (u = M[18]))
      let O = "invalid" === z,
        U = I ? A : void 0
      ;(M[19] === Symbol.for("react.memo_cache_sentinel")
        ? ((p = (e) => {
            ;(T(e.currentTarget.value), D(null))
          }),
          (M[19] = p))
        : (p = M[19]),
        M[20] !== G || M[21] !== F || M[22] !== U || M[23] !== u || M[24] !== O
          ? ((m = (0, a.jsxs)("label", {
              className: "flex flex-col gap-1.5 text-sm",
              children: [
                c,
                (0, a.jsx)(Y.pd, {
                  ref: N,
                  variant: "outlined",
                  placeholder: u,
                  autoComplete: "off",
                  spellCheck: !1,
                  value: F,
                  readOnly: G,
                  "aria-invalid": O,
                  "aria-describedby": U,
                  onChange: p,
                }),
              ],
            })),
            (M[20] = G),
            (M[21] = F),
            (M[22] = U),
            (M[23] = u),
            (M[24] = O),
            (M[25] = m))
          : (m = M[25]),
        M[26] !== A || M[27] !== I || M[28] !== z
          ? ((f =
              I &&
              (0, a.jsx)("p", {
                id: A,
                role: "alert",
                className: "text-sm text-danger",
                children:
                  "invalid" === z
                    ? (0, a.jsx)(L.A, {
                        id: "spreadsheetEditor.goTo.invalid",
                        defaultMessage: "Enter a valid reference on an existing sheet",
                      })
                    : (0, a.jsx)(L.A, {
                        id: "spreadsheetEditor.goTo.failed",
                        defaultMessage: "Couldn\u2019t go to this range. Try again.",
                      }),
              })),
            (M[26] = A),
            (M[27] = I),
            (M[28] = z),
            (M[29] = f))
          : (f = M[29]),
        M[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, a.jsx)(L.A, { id: "spreadsheetEditor.goTo.cancel", defaultMessage: "Cancel" })), (M[30] = h))
          : (h = M[30]),
        M[31] !== C || M[32] !== G
          ? ((g = (0, a.jsx)(P.$, {
              type: "button",
              color: "secondary",
              radius: "full",
              disabled: G,
              onClick: C,
              children: h,
            })),
            (M[31] = C),
            (M[32] = G),
            (M[33] = g))
          : (g = M[33]))
      let K = !R
      return (
        M[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, a.jsx)(L.A, { ...J.cm.goTo })), (M[34] = b))
          : (b = M[34]),
        M[35] !== K
          ? ((y = (0, a.jsx)(P.$, { type: "submit", color: "primary", radius: "full", disabled: K, children: b })),
            (M[35] = K),
            (M[36] = y))
          : (y = M[36]),
        M[37] !== g || M[38] !== y
          ? ((v = (0, a.jsxs)(Q.Es, { children: [g, y] })), (M[37] = g), (M[38] = y), (M[39] = v))
          : (v = M[39]),
        M[40] !== m || M[41] !== f || M[42] !== v
          ? ((w = (0, a.jsxs)(Q.OO, { spacing: "large", className: "gap-4", children: [m, f, v] })),
            (M[40] = m),
            (M[41] = f),
            (M[42] = v),
            (M[43] = w))
          : (w = M[43]),
        M[44] !== w || M[45] !== s
          ? ((j = (0, a.jsxs)(Q.R4, { as: "form", onSubmit: s, children: [i, w] })),
            (M[44] = w),
            (M[45] = s),
            (M[46] = j))
          : (j = M[46]),
        M[47] !== j || M[48] !== o || M[49] !== l
          ? ((_ = (0, a.jsx)(Z.lG, { open: !0, size: "compact", onOpenChange: o, contentProps: l, children: j })),
            (M[47] = j),
            (M[48] = o),
            (M[49] = l),
            (M[50] = _))
          : (_ = M[50]),
        _
      )
    }
    var et = r("ud7n"),
      er = r.n(et),
      ea = r("Q53e"),
      en = r("fCOY"),
      eo = r("s5g5")
    function el({ intl: e, panes: t, formatting: r, disabled: a, apply: n, pickerAction: o }) {
      let l = t.workbookRange,
        s = l.controls.fontFamily
      if (!l.enabled || "hidden" === s.state) return []
      let { current: i, choices: d } = (0, ea.c)(r.fontFamily, s.options?.values),
        c = (e) => n({ font: { name: e } }),
        u = e.formatMessage(eo.I7.fontFamily)
      return [
        {
          label: e.formatMessage({
            id: "spreadsheetEditor.fontCommand",
            defaultMessage: "Font",
            description: "Menu search command to choose a font for selected spreadsheet cells",
          }),
          current: i,
          ariaLabel: u,
          keywords: u,
          disabled: a || "enabled" !== s.state || !d.length,
          ...o({ name: "text", submenu: "font" }),
          items: () => {
            let t = [{ label: e.formatMessage(eo.I7.moreFonts) }]
            return (
              s.options?.values.includes("Arial") !== !1 &&
                t.push({ label: e.formatMessage(eo.I7.defaultFont, { font: "Arial" }), run: () => c("Arial") }),
              [...t, ...d.map((e) => ({ label: e, key: `font:${e}`, font: e, run: () => c(e) }))]
            )
          },
        },
      ]
    }
    function es({ intl: e, panes: t, disabled: r, apply: a, pickerAction: n, formatting: o }, l = o.fontSize) {
      let s = t.workbookRange,
        i = s.controls.fontSize
      if (!s.enabled || "hidden" === i.state) return []
      let { min: d, max: c, smaller: u, larger: p, noSizes: m } = (0, eo.GT)(i, l),
        f = r || "enabled" !== i.state || m,
        h = (e, t) => ({
          label: t,
          disabled: f || null == e,
          run: null == e ? void 0 : () => a({ font: { size: e } }),
        }),
        g = {
          label: e.formatMessage(eo.I7.fontSize),
          min: d,
          max: c,
          smaller: u,
          larger: p,
          disabled: f,
          ...n({ name: "text", submenu: "size" }),
          items: () =>
            (i.options?.presets ?? [6, 7, 8, 9, 10, 11, 12, 14, 18, 24, 36])
              .filter((e) => !m && e >= d && e <= c)
              .map((e) => h(e, String(e))),
        }
      return [h(u, e.formatMessage(eo.I7.decreaseFontSize)), g, h(p, e.formatMessage(eo.I7.increaseFontSize))]
    }
    function ei({ intl: e, panes: t, disabled: r, apply: a, pickerAction: n, formatting: o }) {
      let l = t.workbookRange,
        s = l.controls.numberFormat
      if (!l.enabled || "hidden" === s.state) return null
      let i = o.mixedNumberFormat ? null : o.numberFormat,
        d = e.formatMessage(eo.I7.numberFormat),
        c = r || "enabled" !== s.state,
        u = (e) => a({ numberFormat: e }),
        p = (e, t) => ({ key: e, label: t, selected: e === i, run: () => u(e) })
      function m(t) {
        return {
          key: t,
          label: e.formatMessage(eo.I7[t]),
          separator: "customCurrency" === t,
          ...n({ name: "number", submenu: t }),
          items: () =>
            "customCurrency" === t
              ? en.Td.map(({ value: e, label: t }) => p(e, t))
              : [...en.Kn, ...en.xv].map((e) => p(e, er().format(e, eo.Gp))),
        }
      }
      return {
        label: d,
        disabled: c,
        ...n({ name: "number" }),
        shortcuts: () =>
          (0, eo.pk)(e, i).map(({ value: e, icon: t, command: r, label: a }) => ({
            icon: t,
            ariaLabel: a,
            label: r ?? a,
            keywords: d,
            disabled: c || null == e,
            run: null == e ? void 0 : () => u(e),
          })),
        items: () => [
          ...eo.hR.map(({ value: t, label: r, example: a, separator: n }) => ({
            ...p(t, e.formatMessage(r)),
            example: null == a ? void 0 : er().format(t, a),
            separator: n,
          })),
          m("customCurrency"),
          m("customDateTime"),
          { label: e.formatMessage(eo.I7.customNumberFormat) },
        ],
      }
    }
    var ed = r("seTz"),
      ec = r("PdgX")
    function eu(e) {
      return !e.defaultPrevented && !e.nativeEvent.isComposing && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey
    }
    function ep(e) {
      e.target instanceof HTMLInputElement && "decimal" === e.target.inputMode && e.preventDefault()
    }
    function em(e, t, r) {
      if (e.nativeEvent.isComposing) return
      let { key: a, currentTarget: n } = e
      if (eu(e) && ("ArrowUp" === a || "ArrowDown" === a)) {
        ;(e.preventDefault(), r("ArrowUp" === a ? 1 : -1))
        return
      }
      ;("Enter" === a || "Escape" === a) &&
        (e.preventDefault(),
        e.stopPropagation(),
        "Escape" === a && (n.value = t),
        n.closest('[role="dialog"]')?.focus())
    }
    function ef(e) {
      if (!eu(e)) return
      let { target: t, currentTarget: r } = e
      if (
        "ArrowDown" === e.key &&
        t instanceof HTMLButtonElement &&
        r.contains(t) &&
        t.matches('[aria-haspopup="dialog"][aria-expanded="false"]')
      ) {
        ;(e.preventDefault(), t.click())
        return
      }
      ;(0, ec.G)(e)
    }
    function eh(e) {
      let { target: t, currentTarget: r, key: a } = e
      if (!eu(e) || !(t instanceof HTMLElement) || !r.contains(t) || (t !== r && !(t instanceof HTMLButtonElement)))
        return
      if ("Home" === a || "End" === a) return void (0, ec.G)(e)
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(a)) return
      let n = [...r.querySelectorAll('button:enabled:not([aria-disabled="true"])')],
        o = "ArrowUp" === a || "ArrowLeft" === a,
        l =
          t instanceof HTMLButtonElement
            ? (function (e, t, r, a) {
                let n,
                  o = t.getBoundingClientRect(),
                  l = o.left + o.width / 2,
                  s = o.top + o.height / 2,
                  i = "ArrowLeft" === r || "ArrowRight" === r,
                  d = a ? -1 : 1,
                  c = 1 / 0,
                  u = 1 / 0
                for (let t of e) {
                  let e = t.getBoundingClientRect(),
                    r = e.top <= s && e.bottom >= s
                  if (!e.width || !e.height || i !== r) continue
                  let a = e.left + e.width / 2 - l,
                    o = e.top + e.height / 2 - s,
                    p = (i ? a : o) * d,
                    m = Math.abs(a),
                    f = 1 > Math.abs(p - c)
                  p > 0 && (f ? m < u : p < c) && ((n = t), (c = p), (u = m))
                }
                return n
              })(n, t, a, o)
            : n.at(o ? -1 : 0)
      l && (e.preventDefault(), l.focus())
    }
    var eg = r("JyQW"),
      ex = r("xvF4")
    let eb = (0, ex.a)({
      name: "printer-light-16",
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
        shape: "non-circular",
        bounds: { x: 1.474609, y: 1.474609, width: 13.050781, height: 13.050781 },
        center: { x: 8, y: 8 },
        insets: { top: 1.474609, right: 1.47461, bottom: 1.47461, left: 1.474609 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M11.3375 6.475c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-0.075c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h0.075z" fill="currentColor"/> <path d="M10.6625 1.475c0.6625 0 1.2 0.5375 1.2 1.1875v1.475h0.075c1.425 0 2.5875 1.1625 2.5875 2.6v3.2625c0 1.025-0.8375 1.8625-1.8625 1.8625h-0.8v1.475c0 0.65-0.5375 1.1875-1.2 1.1875h-5.325c-0.6625 0-1.2-0.5375-1.2-1.1875v-1.475h-0.8c-1.025 0-1.8625-0.8375-1.8625-1.8625v-3.2625c0-1.4375 1.1625-2.6 2.5875-2.6h0.075v-1.475c0-0.65 0.5375-1.1875 1.2-1.1875h5.325zM5.1875 13.3375c0 0.075 0.0625 0.1375 0.15 0.1375h5.325c0.0875 0 0.15-0.0625 0.15-0.1375v-3.475h-5.625v3.475zM4.0625 5.1875c-0.85 0-1.5375 0.7-1.5375 1.55v3.2625c0 0.45 0.3625 0.8125 0.8125 0.8125h0.8v-0.95h-0.1375c-0.2875 0-0.525-0.2375-0.525-0.525 0-0.2875 0.2375-0.525 0.525-0.525h8c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-0.1375v0.95h0.8c0.45 0 0.8125-0.3625 0.8125-0.8125v-3.2625c0-0.85-0.6875-1.55-1.5375-1.55h-7.875zM5.3375 2.525c-0.0875 0-0.15 0.0625-0.15 0.1375v1.475h5.625v-1.475c0-0.075-0.0625-0.1375-0.15-0.1375h-5.325z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var ey = r("H5Qk"),
      ev = r("ibLK"),
      ew = r("jDEJ"),
      ej = r("ZZgR")
    function e_(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c = (0, n.c)(16)
      c[0] !== e ? (({ trigger: r, ...t } = e), (c[0] = e), (c[1] = t), (c[2] = r)) : ((t = c[1]), (r = c[2]))
      let u = (0, d.useRef)(!1),
        p = (0, ev.U)("(max-width: 900px)")
      c[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = (e) => {
            u.current && (e.preventDefault(), (u.current = !1))
          }),
          (c[3] = o))
        : (o = c[3])
      let m = p ? "bottom" : "right",
        f = p ? 5 : 9
      return (
        c[4] !== t.search
          ? ((l = (e) => {
              ;((u.current = !0), t.search.onSelect(e))
            }),
            (c[4] = t.search),
            (c[5] = l))
          : (l = c[5]),
        c[6] !== t || c[7] !== l
          ? ((s = (0, a.jsx)(eM, { ...t, onSelect: l })), (c[6] = t), (c[7] = l), (c[8] = s))
          : (s = c[8]),
        c[9] !== t.search.onOpenChange ||
        c[10] !== t.search.open ||
        c[11] !== m ||
        c[12] !== f ||
        c[13] !== s ||
        c[14] !== r
          ? ((i = (0, a.jsx)(ej.A, {
              triggerButton: r,
              open: t.search.open,
              onOpenChange: t.search.onOpenChange,
              onCloseAutoFocus: o,
              side: m,
              sideOffset: f,
              align: "start",
              presentation: "form",
              contentClassName: "w-80",
              scrollContent: !1,
              children: s,
            })),
            (c[9] = t.search.onOpenChange),
            (c[10] = t.search.open),
            (c[11] = m),
            (c[12] = f),
            (c[13] = s),
            (c[14] = r),
            (c[15] = i))
          : (i = c[15]),
        i
      )
    }
    function eM(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        d = (0, n.c)(27),
        { controller: c, search: u, label: p, onSelect: m } = e,
        h = (0, x.A)(),
        { undo: g, redo: b } = f(c)
      if (
        (d[0] !== h
          ? ((t = h.formatMessage({ id: "spreadsheetEditor.undo", defaultMessage: "Undo" })), (d[0] = h), (d[1] = t))
          : (t = d[1]),
        d[2] !== t || d[3] !== g
          ? ((r = { label: t, shortcut: "CmdOrCtrl+Z", run: g }), (d[2] = t), (d[3] = g), (d[4] = r))
          : (r = d[4]),
        d[5] !== h
          ? ((o = h.formatMessage({ id: "spreadsheetEditor.redo", defaultMessage: "Redo" })), (d[5] = h), (d[6] = o))
          : (o = d[6]),
        d[7] !== b || d[8] !== o
          ? ((l = { label: o, shortcut: "CmdOrCtrl+Shift+Z", run: b }), (d[7] = b), (d[8] = o), (d[9] = l))
          : (l = d[9]),
        d[10] !== c || d[11] !== h || d[12] !== u || d[13] !== r || d[14] !== l)
      ) {
        if (((s = [r, l, ...u.getCommands()]), u.findEnabled)) {
          let e, t, r
          ;(d[16] !== h
            ? ((e = h.formatMessage({ id: "spreadsheetEditor.find", defaultMessage: "Find" })),
              (d[16] = h),
              (d[17] = e))
            : (e = d[17]),
            d[18] !== c ? ((t = () => c.openFind()), (d[18] = c), (d[19] = t)) : (t = d[19]),
            d[20] !== e || d[21] !== t
              ? ((r = { label: e, shortcut: "CmdOrCtrl+F", run: t }), (d[20] = e), (d[21] = t), (d[22] = r))
              : (r = d[22]),
            s.push(r))
        }
        ;((d[10] = c), (d[11] = h), (d[12] = u), (d[13] = r), (d[14] = l), (d[15] = s))
      } else s = d[15]
      return (
        d[23] !== s || d[24] !== p || d[25] !== m
          ? ((i = (0, a.jsx)(ek, { commands: s, onSelect: m, label: p })),
            (d[23] = s),
            (d[24] = p),
            (d[25] = m),
            (d[26] = i))
          : (i = d[26]),
        i
      )
    }
    function ek(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        m,
        f = (0, n.c)(29),
        { label: h, commands: g, onSelect: b } = e,
        { locale: y } = (0, x.A)(),
        [v, w] = (0, d.useState)("")
      if (f[0] !== g || f[1] !== h || f[2] !== y || f[3] !== b || f[4] !== v) {
        let e,
          n = v.trim().toLocaleLowerCase(y),
          d = "" !== n,
          u = (function (e, t) {
            let r = []
            for (let a of e)
              !(function e(a, n) {
                let o = {
                  command: a,
                  key: JSON.stringify([n?.key, a.key ?? a.label]),
                  parent: n?.command.label,
                  disabled: n?.disabled === !0 || (0, ed.Gn)(a),
                }
                if (((a.label !== o.parent || a.run !== n?.command.run) && r.push(o), t && a.items))
                  for (let t of a.items()) e(t, o)
              })(a)
            return r
          })(g, d)
        ;((o = d
          ? u
              .map((e) => ({
                ...e,
                rank: (function ({ command: e, parent: t }, r, a) {
                  let n = e.label.toLocaleLowerCase(a)
                  return n === r
                    ? 0
                    : n.startsWith(r)
                      ? 1
                      : n.includes(r)
                        ? 2
                        : [t, e.keywords].some((e) => e?.toLocaleLowerCase(a).includes(r))
                          ? 3
                          : -1
                })(e, n, y),
              }))
              .filter(eS)
              .sort(eC)
          : u),
          (r = ej.G.Root),
          (s = h),
          (i = !0),
          f[12] !== h || f[13] !== v
            ? ((c = (0, a.jsx)(ej.G.Input, { presentation: "form", placeholder: h, value: v, onValueChange: w })),
              (f[12] = h),
              (f[13] = v),
              (f[14] = c))
            : (c = f[14]),
          (t = ej.G.List),
          f[15] !== b
            ? ((e = (e) => {
                let { command: t, key: r, parent: n, disabled: o } = e
                return (0, a.jsx)(
                  ej.G.Item,
                  {
                    value: r,
                    disabled: o,
                    "aria-description": n,
                    onSelect: () => b(t),
                    children: (0, a.jsxs)("span", {
                      className: "flex items-center justify-between gap-2",
                      children: [
                        (0, a.jsx)("span", { className: "truncate", children: t.label }),
                        (0, a.jsx)("span", {
                          "aria-hidden": !0,
                          className: "max-w-1/2 truncate text-secondary",
                          children: n ?? (t.shortcut && (0, ew.X)(t.shortcut)),
                        }),
                      ],
                    }),
                  },
                  r,
                )
              }),
              (f[15] = b),
              (f[16] = e))
            : (e = f[16]),
          (l = o.map(e)),
          (f[0] = g),
          (f[1] = h),
          (f[2] = y),
          (f[3] = b),
          (f[4] = v),
          (f[5] = t),
          (f[6] = r),
          (f[7] = o),
          (f[8] = l),
          (f[9] = s),
          (f[10] = i),
          (f[11] = c))
      } else ((t = f[5]), (r = f[6]), (o = f[7]), (l = f[8]), (s = f[9]), (i = f[10]), (c = f[11]))
      return (
        f[17] !== o.length
          ? ((u =
              0 === o.length &&
              (0, a.jsx)("div", {
                role: "status",
                className: "px-2.5 py-1.5 text-sm text-secondary",
                children: (0, a.jsx)(L.A, {
                  id: "spreadsheetEditor.noMatchingCommands",
                  defaultMessage: "No matching commands",
                }),
              })),
            (f[17] = o.length),
            (f[18] = u))
          : (u = f[18]),
        f[19] !== t || f[20] !== l || f[21] !== u
          ? ((p = (0, a.jsxs)(t, { children: [l, u] })), (f[19] = t), (f[20] = l), (f[21] = u), (f[22] = p))
          : (p = f[22]),
        f[23] !== r || f[24] !== s || f[25] !== i || f[26] !== c || f[27] !== p
          ? ((m = (0, a.jsxs)(r, { label: s, scrollable: i, children: [c, p] })),
            (f[23] = r),
            (f[24] = s),
            (f[25] = i),
            (f[26] = c),
            (f[27] = p),
            (f[28] = m))
          : (m = f[28]),
        m
      )
    }
    function eC(e, t) {
      return e.rank - t.rank
    }
    function eS(e) {
      return e.rank >= 0
    }
    r("Lhpx")
    var eE = r("eM0P"),
      eA = r("wlVs")
    let eN = Array.from({ length: 13 }, (e, t) => -90 + 15 * t)
    function eF(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        d,
        c,
        u,
        p,
        m,
        f,
        h,
        g,
        b,
        y,
        w,
        _,
        M,
        k,
        C,
        S = (0, n.c)(54),
        { rotation: E, side: A, onApply: F } = e,
        T = (0, x.A)()
      if (
        (S[0] !== T
          ? ((t = T.formatMessage({
              id: "spreadsheetEditor.textRotation.options",
              defaultMessage: "Text rotation options",
            })),
            (S[0] = T),
            (S[1] = t))
          : (t = S[1]),
        S[2] !== T || S[3] !== F || S[4] !== E)
      ) {
        let e
        ;(S[6] !== F || S[7] !== E
          ? ((e = (e) => {
              let [t, r] = e
              return (0, a.jsx)(
                j.P,
                {
                  size: "iconCircle",
                  color: "ghostActive",
                  radius: "large",
                  "aria-label": r,
                  "aria-pressed": t === E,
                  onClick: () => F(t),
                  children: (0, a.jsx)(eD, { rotation: t }),
                },
                t,
              )
            }),
            (S[6] = F),
            (S[7] = E),
            (S[8] = e))
          : (e = S[8]),
          (r = (0, ed.Lk)(T).map(e)),
          (S[2] = T),
          (S[3] = F),
          (S[4] = E),
          (S[5] = r))
      } else r = S[5]
      ;(S[9] !== r
        ? ((o = (0, a.jsx)("div", { className: "flex justify-between gap-0.5", children: r })), (S[9] = r), (S[10] = o))
        : (o = S[10]),
        S[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)("hr", { className: "my-1 border-subtle" })), (S[11] = l))
          : (l = S[11]),
        S[12] !== F
          ? ((s = (e) => {
              ;(e.preventDefault(), F(Number(new FormData(e.currentTarget).get("angle"))))
            }),
            (S[12] = F),
            (S[13] = s))
          : (s = S[13]),
        S[14] !== T
          ? ((i = T.formatMessage({ id: "spreadsheetEditor.textRotation.custom", defaultMessage: "Custom angle" })),
            (S[14] = T),
            (S[15] = i))
          : (i = S[15]))
      let z = "number" == typeof E ? E : ""
      return (
        S[16] !== E || S[17] !== i || S[18] !== z
          ? ((d = (0, a.jsx)(
              Y.pd,
              {
                variant: "compact",
                "aria-label": i,
                type: "number",
                name: "angle",
                required: !0,
                min: -90,
                max: 90,
                step: 1,
                defaultValue: z,
                onFocus: eT,
              },
              E,
            )),
            (S[16] = E),
            (S[17] = i),
            (S[18] = z),
            (S[19] = d))
          : (d = S[19]),
        S[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)("span", { "aria-hidden": !0, children: "\xb0" })), (S[20] = c))
          : (c = S[20]),
        S[21] !== d
          ? ((u = (0, a.jsxs)("span", { className: "flex w-20 items-center gap-1", children: [d, c] })),
            (S[21] = d),
            (S[22] = u))
          : (u = S[22]),
        S[23] !== T
          ? ((p = T.formatMessage({ id: "spreadsheetEditor.textRotation.angles", defaultMessage: "Preset angles" })),
            (S[23] = T),
            (S[24] = p))
          : (p = S[24]),
        S[25] !== E ? ((m = "number" == typeof E && eN.includes(E) ? E : ""), (S[25] = E), (S[26] = m)) : (m = S[26]),
        S[27] !== F ? ((f = (e) => F(Number(e.currentTarget.value))), (S[27] = F), (S[28] = f)) : (f = S[28]),
        S[29] !== E ? ((h = null == E ? (0, a.jsx)(eA.ho, {}) : "\u2026"), (S[29] = E), (S[30] = h)) : (h = S[30]),
        S[31] !== h
          ? ((g = (0, a.jsx)("option", { value: "", hidden: !0, disabled: !0, children: h })), (S[31] = h), (S[32] = g))
          : (g = S[32]),
        S[33] !== T
          ? ((b = eN.map((e) =>
              (0, a.jsx)(
                "option",
                { value: e, children: T.formatNumber(e, { style: "unit", unit: "degree", unitDisplay: "narrow" }) },
                e,
              ),
            )),
            (S[33] = T),
            (S[34] = b))
          : (b = S[34]),
        S[35] !== p || S[36] !== m || S[37] !== f || S[38] !== g || S[39] !== b
          ? ((y = (0, a.jsxs)("select", {
              "aria-label": p,
              className:
                "h-7 min-w-16 cursor-interaction appearance-none rounded-md border border-default bg-primary-soft ps-2 pe-5 text-sm text-default",
              value: m,
              onChange: f,
              children: [g, b],
            })),
            (S[35] = p),
            (S[36] = m),
            (S[37] = f),
            (S[38] = g),
            (S[39] = b),
            (S[40] = y))
          : (y = S[40]),
        S[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, a.jsx)(v.Awc, { className: "pointer-events-none absolute end-1.5 text-secondary" })), (S[41] = w))
          : (w = S[41]),
        S[42] !== y
          ? ((_ = (0, a.jsxs)("span", { className: "relative flex items-center", children: [y, w] })),
            (S[42] = y),
            (S[43] = _))
          : (_ = S[43]),
        S[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, a.jsx)(P.$, {
              type: "submit",
              size: "cardAction",
              color: "primary",
              children: (0, a.jsx)(L.A, { id: "spreadsheetEditor.textRotation.apply", defaultMessage: "Apply" }),
            })),
            (S[44] = M))
          : (M = S[44]),
        S[45] !== u || S[46] !== _ || S[47] !== s
          ? ((k = (0, a.jsxs)("form", {
              className: "flex items-center gap-1.5 p-1",
              onSubmit: s,
              children: [u, _, M],
            })),
            (S[45] = u),
            (S[46] = _),
            (S[47] = s),
            (S[48] = k))
          : (k = S[48]),
        S[49] !== A || S[50] !== t || S[51] !== k || S[52] !== o
          ? ((C = (0, a.jsxs)(N.hl, {
              onKeyDown: eh,
              "data-popcorn-edit-toolbar-root": "true",
              onOpenAutoFocus: ez,
              "aria-label": t,
              side: A,
              sideOffset: 8,
              align: "start",
              variant: "menu",
              size: "content",
              children: [o, l, k],
            })),
            (S[49] = A),
            (S[50] = t),
            (S[51] = k),
            (S[52] = o),
            (S[53] = C))
          : (C = S[53]),
        C
      )
    }
    function eT(e) {
      return e.currentTarget.select()
    }
    function ez(e) {
      e.target instanceof HTMLElement && (e.preventDefault(), e.target.focus())
    }
    function eD(e) {
      let t,
        r,
        o,
        l = (0, n.c)(8),
        { rotation: s } = e,
        i = "stacked" === s,
        d = i ? "A\nB" : "A",
        c = i ? void 0 : `${-s}deg`
      return (
        l[0] !== c ? ((t = { rotate: c }), (l[0] = c), (l[1] = t)) : (t = l[1]),
        l[2] !== i
          ? ((r = !i && (0, a.jsx)(y.I, { asset: eE.G, className: "absolute top-1.75 left-0.5" })),
            (l[2] = i),
            (l[3] = r))
          : (r = l[3]),
        l[4] !== d || l[5] !== t || l[6] !== r
          ? ((o = (0, a.jsxs)("span", {
              "aria-hidden": !0,
              className: "relative size-4 text-center text-2xs leading-2 font-medium whitespace-pre",
              style: t,
              children: [d, r],
            })),
            (l[4] = d),
            (l[5] = t),
            (l[6] = r),
            (l[7] = o))
          : (o = l[7]),
        o
      )
    }
    function eG(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        f,
        h,
        g,
        b,
        w,
        j,
        _,
        M,
        k,
        C,
        S,
        E,
        A,
        F,
        T,
        z,
        D,
        G,
        I,
        R,
        B,
        U,
        L,
        P,
        K,
        $,
        W,
        H,
        V,
        q,
        X,
        Z,
        Q,
        Y,
        ee,
        et,
        er,
        ea,
        en,
        eo,
        el,
        es,
        ei,
        ec,
        eu,
        ep,
        em,
        ef,
        eg = (0, n.c)(162),
        {
          controller: ex,
          field: ey,
          menusHidden: ew,
          onToggleMenus: ej,
          onOpenFormat: eM,
          onGoTo: ek,
          onFormulaTrace: eC,
          onPasteSpecial: eS,
          onClose: eE,
          downloadControl: eA,
          search: eN,
        } = e,
        eT = (0, x.A)(),
        ez = (0, d.useRef)(null),
        [eG, eO] = (0, d.useState)(null),
        { canTrace: eK } = (0, m.M3)(ex, eB),
        [eW, eH] = (0, d.useState)(!1),
        [eq, eX] = (0, d.useState)(!1),
        eZ = (0, ev.U)("(max-width: 900px)") ? "bottom" : "right"
      eg[0] !== eT ? ((t = eT.formatMessage(eV.searchMenus)), (eg[0] = eT), (eg[1] = t)) : (t = eg[1])
      let eQ = t
      eg[2] !== eT ? ((r = eT.formatMessage(eV.zoom)), (eg[2] = eT), (eg[3] = r)) : (r = eg[3])
      let eY = r
      eg[4] !== eT
        ? ((o = function (e, t, r) {
            return { key: e, label: eT.formatMessage(eV[e]), icon: t, ...r }
          }),
          (eg[4] = eT),
          (eg[5] = o))
        : (o = eg[5])
      let eJ = o
      if (eg[6] !== eK || eg[7] !== eC || eg[8] !== eJ) {
        let e, t, r, n, o, i, d, c
        ;(eg[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(v.uH1, {})), (eg[11] = e))
          : (e = eg[11]),
          eg[12] !== eC ? ((t = () => eC("inspect")), (eg[12] = eC), (eg[13] = t)) : (t = eg[13]),
          eg[14] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)(v.O8y, {})), (eg[14] = r))
            : (r = eg[14]),
          eg[15] !== eC ? ((n = () => eC("precedent")), (eg[15] = eC), (eg[16] = n)) : (n = eg[16]),
          eg[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((o = (0, a.jsx)(v.trM, {})), (eg[17] = o))
            : (o = eg[17]),
          eg[18] !== eC ? ((i = () => eC("dependent")), (eg[18] = eC), (eg[19] = i)) : (i = eg[19]),
          (s = [
            eJ("inspectFormula", e, { shortcut: "Ctrl+Shift+F3", run: t }),
            eJ("goToPrecedent", r, { shortcut: "Ctrl+[", run: n }),
            eJ("goToDependent", o, { shortcut: "Ctrl+]", run: i }),
          ]),
          eg[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = (0, a.jsx)(v.uH1, {})), (eg[20] = d))
            : (d = eg[20]),
          eg[21] === Symbol.for("react.memo_cache_sentinel") ? ((c = () => eH(!0)), (eg[21] = c)) : (c = eg[21]),
          (l = eJ("formulaTracing", d, { anchor: "more", disabled: !eK, run: c, items: () => s })),
          (eg[6] = eK),
          (eg[7] = eC),
          (eg[8] = eJ),
          (eg[9] = l),
          (eg[10] = s))
      } else ((l = eg[9]), (s = eg[10]))
      let e0 = l,
        e1 = ey.formatting.mixedTextRotation ? null : ey.formatting.textRotation,
        e5 = e1 || 45
      ;(eg[22] !== e5 ? ((i = (0, a.jsx)(eD, { rotation: e5 })), (eg[22] = e5), (eg[23] = i)) : (i = eg[23]),
        eg[24] === Symbol.for("react.memo_cache_sentinel") ? ((c = () => eX(!0)), (eg[24] = c)) : (c = eg[24]),
        eg[25] !== ey || eg[26] !== eT
          ? ((u = () =>
              (0, ed.Lk)(eT).map((e) => {
                let [t, r] = e
                return { label: r, run: () => ey.apply({ textRotation: t }) }
              })),
            (eg[25] = ey),
            (eg[26] = eT),
            (eg[27] = u))
          : (u = eg[27]),
        eg[28] !== ey.disabled || eg[29] !== eJ || eg[30] !== i || eg[31] !== u
          ? ((p = eJ("textRotation", i, { anchor: "more", disabled: ey.disabled, run: c, items: u })),
            (eg[28] = ey.disabled),
            (eg[29] = eJ),
            (eg[30] = i),
            (eg[31] = u),
            (eg[32] = p))
          : (p = eg[32]))
      let e2 = p
      ;(eg[33] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = (0, a.jsx)(y.I, { asset: eb })), (eg[33] = f))
        : (f = eg[33]),
        eg[34] !== eJ ? ((h = eJ("print", f, { beforeTools: !0 })), (eg[34] = eJ), (eg[35] = h)) : (h = eg[35]),
        eg[36] === Symbol.for("react.memo_cache_sentinel") ? ((g = (0, a.jsx)(v.SU8, {})), (eg[36] = g)) : (g = eg[36]),
        eg[37] !== eJ ? ((b = eJ("paintFormat", g, { beforeTools: !0 })), (eg[37] = eJ), (eg[38] = b)) : (b = eg[38]))
      let e3 = `${ey.formatting.sheetName}!${ey.formatting.rangeAddress}`
      ;(eg[39] !== ey || eg[40] !== eE
        ? ((w = (e) => {
            ;(ey.apply({ textRotation: e }), eE())
          }),
          (eg[39] = ey),
          (eg[40] = eE),
          (eg[41] = w))
        : (w = eg[41]),
        eg[42] !== e1 || eg[43] !== eZ || eg[44] !== e3 || eg[45] !== w
          ? ((j = (0, a.jsx)(eF, { rotation: e1, side: eZ, onApply: w }, e3)),
            (eg[42] = e1),
            (eg[43] = eZ),
            (eg[44] = e3),
            (eg[45] = w),
            (eg[46] = j))
          : (j = eg[46]),
        eg[47] !== e2 || eg[48] !== eq || eg[49] !== j
          ? ((_ = (0, a.jsx)(eU, { action: e2, open: eq, onOpenChange: eX, children: j })),
            (eg[47] = e2),
            (eg[48] = eq),
            (eg[49] = j),
            (eg[50] = _))
          : (_ = eg[50]),
        eg[51] !== e2 || eg[52] !== _
          ? ((M = { ...e2, control: _ }), (eg[51] = e2), (eg[52] = _), (eg[53] = M))
          : (M = eg[53]),
        eg[54] === Symbol.for("react.memo_cache_sentinel") ? ((k = (0, a.jsx)(v.paW, {})), (eg[54] = k)) : (k = eg[54]),
        eg[55] !== eM || eg[56] !== eJ
          ? ((C = eJ("formatPanel", k, { separator: !0, run: eM })), (eg[55] = eM), (eg[56] = eJ), (eg[57] = C))
          : (C = eg[57]),
        eg[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = () => ez.current?.focus()), (eg[58] = S))
          : (S = eg[58]),
        eg[59] !== ex || eg[60] !== eY
          ? ((E = (0, a.jsx)(e$, { controller: ex, label: eY, ref: ez })), (eg[59] = ex), (eg[60] = eY), (eg[61] = E))
          : (E = eg[61]),
        eg[62] !== E || eg[63] !== eY
          ? ((A = { key: "zoom", label: eY, anchor: "more", beforeTools: !0, run: S, control: E }),
            (eg[62] = E),
            (eg[63] = eY),
            (eg[64] = A))
          : (A = eg[64]),
        eg[65] === Symbol.for("react.memo_cache_sentinel") ? ((F = (0, a.jsx)(v.uG0, {})), (eg[65] = F)) : (F = eg[65]),
        eg[66] !== eJ ? ((T = eJ("filterViews", F, { submenu: !0 })), (eg[66] = eJ), (eg[67] = T)) : (T = eg[67]),
        eg[68] !== eT ? ((z = eT.formatMessage(J.cm.pasteSpecial)), (eg[68] = eT), (eg[69] = z)) : (z = eg[69]),
        eg[70] === Symbol.for("react.memo_cache_sentinel") ? ((D = (0, a.jsx)(v.yDG, {})), (eg[70] = D)) : (D = eg[70]))
      let e4 = !eS
      ;(eg[71] !== eS || eg[72] !== z || eg[73] !== e4
        ? ((G = {
            key: "pasteSpecial",
            label: z,
            shortcut: "Alt, E, S",
            icon: D,
            popup: "dialog",
            disabled: e4,
            run: eS,
          }),
          (eg[71] = eS),
          (eg[72] = z),
          (eg[73] = e4),
          (eg[74] = G))
        : (G = eg[74]),
        eg[75] === Symbol.for("react.memo_cache_sentinel") ? ((I = (0, a.jsx)(v.paW, {})), (eg[75] = I)) : (I = eg[75]),
        eg[76] !== eJ ? ((R = eJ("formulaColors", I)), (eg[76] = eJ), (eg[77] = R)) : (R = eg[77]),
        eg[78] !== eT ? ((B = eT.formatMessage(J.cm.goTo)), (eg[78] = eT), (eg[79] = B)) : (B = eg[79]),
        eg[80] === Symbol.for("react.memo_cache_sentinel") ? ((U = (0, a.jsx)(v.QmT, {})), (eg[80] = U)) : (U = eg[80]),
        eg[81] !== ek || eg[82] !== B
          ? ((L = { key: "goTo", label: B, icon: U, shortcut: "F5", popup: "dialog", run: ek }),
            (eg[81] = ek),
            (eg[82] = B),
            (eg[83] = L))
          : (L = eg[83]),
        eg[84] !== eE || eg[85] !== s
          ? ((P = (0, a.jsx)(eL, { actions: s, onClose: eE })), (eg[84] = eE), (eg[85] = s), (eg[86] = P))
          : (P = eg[86]),
        eg[87] !== eZ || eg[88] !== P || eg[89] !== e0.label
          ? ((K = (0, a.jsx)(N.hl, { onKeyDown: eh, "aria-label": e0.label, side: eZ, size: "menuWide", children: P })),
            (eg[87] = eZ),
            (eg[88] = P),
            (eg[89] = e0.label),
            (eg[90] = K))
          : (K = eg[90]),
        eg[91] !== K || eg[92] !== e0 || eg[93] !== eW
          ? (($ = (0, a.jsx)(eU, { action: e0, open: eW, onOpenChange: eH, children: K })),
            (eg[91] = K),
            (eg[92] = e0),
            (eg[93] = eW),
            (eg[94] = $))
          : ($ = eg[94]),
        eg[95] !== $ || eg[96] !== e0
          ? ((W = { ...e0, control: $ }), (eg[95] = $), (eg[96] = e0), (eg[97] = W))
          : (W = eg[97]),
        eg[98] === Symbol.for("react.memo_cache_sentinel") ? ((H = (0, a.jsx)(v.h2I, {})), (eg[98] = H)) : (H = eg[98]),
        eg[99] !== eJ ? ((V = eJ("workflows", H)), (eg[99] = eJ), (eg[100] = V)) : (V = eg[100]),
        eg[101] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = (0, a.jsx)(v._7Q, {})), (eg[101] = q))
          : (q = eg[101]),
        eg[102] !== eJ ? ((X = eJ("repeatFormat", q)), (eg[102] = eJ), (eg[103] = X)) : (X = eg[103]),
        eg[104] !== eG?.[0] || eg[105] !== eT
          ? ((Z = eG?.[0] ?? { label: eT.formatMessage(eV.download), disabled: !0 }),
            (eg[104] = eG?.[0]),
            (eg[105] = eT),
            (eg[106] = Z))
          : (Z = eg[106]),
        eg[107] === Symbol.for("react.memo_cache_sentinel")
          ? ((Q = (0, a.jsx)(v.MxM, {})), (eg[107] = Q))
          : (Q = eg[107]),
        eg[108] !== eA || eg[109] !== eN
          ? ((Y = eA && (0, a.jsx)(ed.Nn, { value: eN.open ? eO : null, children: eA })),
            (eg[108] = eA),
            (eg[109] = eN),
            (eg[110] = Y))
          : (Y = eg[110]),
        eg[111] !== Z || eg[112] !== Y
          ? ((ee = { ...Z, key: "download", icon: Q, control: Y }), (eg[111] = Z), (eg[112] = Y), (eg[113] = ee))
          : (ee = eg[113]))
      let e7 = ew ? "showMenus" : "hideMenus",
        e6 = !ew && "rotate-180"
      ;(eg[114] !== e6 ? ((et = (0, O.A)(e6)), (eg[114] = e6), (eg[115] = et)) : (et = eg[115]),
        eg[116] !== et ? ((er = (0, a.jsx)(v.HIf, { className: et })), (eg[116] = et), (eg[117] = er)) : (er = eg[117]),
        eg[118] !== ej || eg[119] !== eJ || eg[120] !== e7 || eg[121] !== er
          ? ((ea = eJ(e7, er, { shortcut: "Control+Shift+F", run: ej })),
            (eg[118] = ej),
            (eg[119] = eJ),
            (eg[120] = e7),
            (eg[121] = er),
            (eg[122] = ea))
          : (ea = eg[122]),
        eg[123] === Symbol.for("react.memo_cache_sentinel")
          ? ((en = (0, a.jsx)(v.dqq, {})), (eg[123] = en))
          : (en = eg[123]),
        eg[124] !== eJ
          ? ((eo = eJ("toolbarSettings", en, { separator: !0 })), (eg[124] = eJ), (eg[125] = eo))
          : (eo = eg[125]),
        eg[126] !== h ||
        eg[127] !== b ||
        eg[128] !== M ||
        eg[129] !== C ||
        eg[130] !== A ||
        eg[131] !== T ||
        eg[132] !== G ||
        eg[133] !== R ||
        eg[134] !== L ||
        eg[135] !== W ||
        eg[136] !== V ||
        eg[137] !== X ||
        eg[138] !== ee ||
        eg[139] !== ea ||
        eg[140] !== eo
          ? ((el = [h, b, M, C, A, T, G, R, L, W, V, X, ee, ea, eo]),
            (eg[126] = h),
            (eg[127] = b),
            (eg[128] = M),
            (eg[129] = C),
            (eg[130] = A),
            (eg[131] = T),
            (eg[132] = G),
            (eg[133] = R),
            (eg[134] = L),
            (eg[135] = W),
            (eg[136] = V),
            (eg[137] = X),
            (eg[138] = ee),
            (eg[139] = ea),
            (eg[140] = eo),
            (eg[141] = el))
          : (el = eg[141]))
      let e8 = el
      return (
        eg[142] === Symbol.for("react.memo_cache_sentinel")
          ? ((es = (0, a.jsx)(v.QmT, {})), (eg[142] = es))
          : (es = eg[142]),
        eg[143] !== eQ
          ? ((ei = (0, a.jsx)(eP, { icon: es, submenu: !0, "aria-keyshortcuts": "Alt+/", children: eQ })),
            (eg[143] = eQ),
            (eg[144] = ei))
          : (ei = eg[144]),
        eg[145] !== e8 || eg[146] !== eN
          ? ((ec = () => [...e8.filter(eR), ...eN.getCommands(), ...e8.filter(eI)]),
            (eg[145] = e8),
            (eg[146] = eN),
            (eg[147] = ec))
          : (ec = eg[147]),
        eg[148] !== eN || eg[149] !== ec
          ? ((eu = { ...eN, getCommands: ec }), (eg[148] = eN), (eg[149] = ec), (eg[150] = eu))
          : (eu = eg[150]),
        eg[151] !== ex || eg[152] !== eQ || eg[153] !== ei || eg[154] !== eu
          ? ((ep = (0, a.jsx)(e_, { label: eQ, controller: ex, trigger: ei, search: eu })),
            (eg[151] = ex),
            (eg[152] = eQ),
            (eg[153] = ei),
            (eg[154] = eu),
            (eg[155] = ep))
          : (ep = eg[155]),
        eg[156] !== e8 || eg[157] !== eE
          ? ((em = (0, a.jsx)(eL, { actions: e8, onClose: eE })), (eg[156] = e8), (eg[157] = eE), (eg[158] = em))
          : (em = eg[158]),
        eg[159] !== ep || eg[160] !== em
          ? ((ef = (0, a.jsxs)("div", { className: "flex flex-col", children: [ep, em] })),
            (eg[159] = ep),
            (eg[160] = em),
            (eg[161] = ef))
          : (ef = eg[161]),
        ef
      )
    }
    function eI(e) {
      return !e.beforeTools
    }
    function eR(e) {
      return e.beforeTools
    }
    function eB(e) {
      return { canTrace: (0, R.uQ)(e) }
    }
    function eO(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c = (0, n.c)(14)
      c[0] !== e ? (({ activate: t, ...r } = e), (c[0] = e), (c[1] = t), (c[2] = r)) : ((t = c[1]), (r = c[2]))
      let u = (0, x.A)(),
        p = (0, d.useContext)(ed.Nn),
        m = r.disabled || !!r["aria-busy"]
      ;(c[3] !== t || c[4] !== m || c[5] !== u
        ? ((o = () => [{ label: u.formatMessage(eV.download), disabled: m, run: t, anchor: "more" }]),
          (l = [u, m, t]),
          (c[3] = t),
          (c[4] = m),
          (c[5] = u),
          (c[6] = o),
          (c[7] = l))
        : ((o = c[6]), (l = c[7])),
        (0, d.useImperativeHandle)(p, o, l),
        c[8] !== r
          ? ((s = r["aria-busy"] ? (0, a.jsx)(K.y, { className: "icon-xs" }) : (0, a.jsx)(v.MxM, {})),
            (c[8] = r),
            (c[9] = s))
          : (s = c[9]))
      let f = r["aria-label"]
      return (
        c[10] !== r || c[11] !== s || c[12] !== f
          ? ((i = (0, a.jsx)(eP, { ...r, icon: s, children: f })), (c[10] = r), (c[11] = s), (c[12] = f), (c[13] = i))
          : (i = c[13]),
        i
      )
    }
    function eU(e) {
      let t,
        r,
        o = (0, n.c)(9),
        { action: l, open: s, onOpenChange: i, children: d } = e,
        c = s && !l.disabled
      return (
        o[0] !== l.disabled || o[1] !== l.icon || o[2] !== l.label
          ? ((t = (0, a.jsx)(N.Wv, {
              asChild: !0,
              children: (0, a.jsx)(eP, { icon: l.icon, disabled: l.disabled, submenu: !0, children: l.label }),
            })),
            (o[0] = l.disabled),
            (o[1] = l.icon),
            (o[2] = l.label),
            (o[3] = t))
          : (t = o[3]),
        o[4] !== d || o[5] !== i || o[6] !== c || o[7] !== t
          ? ((r = (0, a.jsxs)(N.AM, { open: c, onOpenChange: i, children: [t, d] })),
            (o[4] = d),
            (o[5] = i),
            (o[6] = c),
            (o[7] = t),
            (o[8] = r))
          : (r = o[8]),
        r
      )
    }
    function eL(e) {
      let t,
        r,
        o = (0, n.c)(7),
        { actions: l, onClose: s } = e
      if (o[0] !== l || o[1] !== s) {
        let e
        ;(o[3] !== s
          ? ((e = (e) =>
              (0, a.jsxs)(
                d.Fragment,
                {
                  children: [
                    e.separator && (0, a.jsx)("hr", { className: "my-1 border-subtle" }),
                    e.control ??
                      (0, a.jsx)(eP, {
                        icon: e.icon,
                        submenu: e.submenu,
                        "aria-haspopup": e.popup,
                        shortcut: e.shortcut,
                        comingSoon: !e.disabled && !e.run,
                        disabled: (0, ed.Gn)(e),
                        onClick: () => {
                          ;(e.anchor || s(), e.run?.())
                        },
                        children: e.label,
                      }),
                  ],
                },
                e.key,
              )),
            (o[3] = s),
            (o[4] = e))
          : (e = o[4]),
          (t = l.map(e)),
          (o[0] = l),
          (o[1] = s),
          (o[2] = t))
      } else t = o[2]
      return (o[5] !== t ? ((r = (0, a.jsx)(a.Fragment, { children: t })), (o[5] = t), (o[6] = r)) : (r = o[6]), r)
    }
    function eP(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        d,
        c,
        u,
        p,
        m,
        f,
        h,
        g,
        x,
        b,
        y = (0, n.c)(33)
      ;(y[0] !== e
        ? (({ icon: l, children: t, className: r, comingSoon: o, shortcut: i, submenu: d, ...s } = e),
          (y[0] = e),
          (y[1] = t),
          (y[2] = r),
          (y[3] = o),
          (y[4] = l),
          (y[5] = s),
          (y[6] = i),
          (y[7] = d))
        : ((t = y[1]), (r = y[2]), (o = y[3]), (l = y[4]), (s = y[5]), (i = y[6]), (d = y[7])),
        y[8] !== i ? ((c = i?.includes(",")), (y[8] = i), (y[9] = c)) : (c = y[9]))
      let w = c
      y[10] !== w || y[11] !== i
        ? ((u = w ? void 0 : i?.replace("Ctrl+", "Control+")), (y[10] = w), (y[11] = i), (y[12] = u))
        : (u = y[12])
      let j = w ? i : void 0
      ;(y[13] !== r ? ((p = (0, O.A)("h-8 w-full gap-2 px-2 text-sm", r)), (y[13] = r), (y[14] = p)) : (p = y[14]),
        y[15] !== t
          ? ((m = (0, a.jsx)("span", { className: "min-w-0 flex-1 truncate text-start", children: t })),
            (y[15] = t),
            (y[16] = m))
          : (m = y[16]),
        y[17] !== i
          ? ((f =
              i &&
              (0, a.jsx)("span", { "aria-hidden": !0, className: "text-xs text-tertiary", children: (0, ew.X)(i) })),
            (y[17] = i),
            (y[18] = f))
          : (f = y[18]),
        y[19] !== d
          ? ((h = d && (0, a.jsx)(v.J6i, { className: "rtl:rotate-180" })), (y[19] = d), (y[20] = h))
          : (h = y[20]),
        y[21] !== l ||
        y[22] !== s ||
        y[23] !== u ||
        y[24] !== j ||
        y[25] !== p ||
        y[26] !== m ||
        y[27] !== f ||
        y[28] !== h
          ? ((g = (0, a.jsxs)(P.$, {
              "aria-keyshortcuts": u,
              "aria-description": j,
              ...s,
              size: "inline",
              color: "ghostActive",
              radius: "large",
              className: p,
              children: [l, m, f, h],
            })),
            (y[21] = l),
            (y[22] = s),
            (y[23] = u),
            (y[24] = j),
            (y[25] = p),
            (y[26] = m),
            (y[27] = f),
            (y[28] = h),
            (y[29] = g))
          : (g = y[29]))
      let _ = g
      return o
        ? (y[30] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = (0, a.jsx)(L.A, { ...J.cm.comingSoon })), (y[30] = x))
            : (x = y[30]),
          y[31] !== _
            ? ((b = (0, a.jsx)(eg.m, { content: x, side: "right", sideOffset: 8, children: _ })),
              (y[31] = _),
              (y[32] = b))
            : (b = y[32]),
          b)
        : _
    }
    function eK(e, t, r = 0) {
      let a = Number(e.trim().replace(/%$/, ""))
      return Math.min(400, Math.max(25, (Number.isFinite(a) && a > 0 ? Math.round(a) : t) + r))
    }
    function e$(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        d = (0, n.c)(18),
        { controller: c, label: u, ref: p } = e,
        { zoom: f } = (0, m.M3)(c, eH)
      ;(d[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(v.QmT, {})), (d[0] = t)) : (t = d[0]),
        d[1] !== u
          ? ((r = (0, a.jsx)("span", { className: "flex-1", children: u })), (d[1] = u), (d[2] = r))
          : (r = d[2]))
      let h = `${f}%`
      return (
        d[3] !== c || d[4] !== f
          ? ((o = (e) => {
              let t = e.currentTarget,
                r = eK(t.value, f)
              ;((t.value = `${r}%`), r !== f && c.setZoom(r / 100))
            }),
            (d[3] = c),
            (d[4] = f),
            (d[5] = o))
          : (o = d[5]),
        d[6] !== f
          ? ((l = (e) => {
              let t = e.currentTarget
              em(e, `${f}%`, (e) => {
                ;((t.value = `${eK(t.value, f, e)}%`), t.select())
              })
            }),
            (d[6] = f),
            (d[7] = l))
          : (l = d[7]),
        d[8] !== u || d[9] !== p || d[10] !== h || d[11] !== o || d[12] !== l || d[13] !== f
          ? ((s = (0, a.jsx)("span", {
              className: "flex w-16 tabular-nums",
              children: (0, a.jsx)(
                Y.pd,
                {
                  ref: p,
                  variant: "compact",
                  "aria-label": u,
                  defaultValue: h,
                  inputMode: "decimal",
                  onFocus: eW,
                  onBlur: o,
                  onKeyDown: l,
                },
                f,
              ),
            })),
            (d[8] = u),
            (d[9] = p),
            (d[10] = h),
            (d[11] = o),
            (d[12] = l),
            (d[13] = f),
            (d[14] = s))
          : (s = d[14]),
        d[15] !== r || d[16] !== s
          ? ((i = (0, a.jsxs)("label", { className: "flex h-8 items-center gap-2 px-2 text-sm", children: [t, r, s] })),
            (d[15] = r),
            (d[16] = s),
            (d[17] = i))
          : (i = d[17]),
        i
      )
    }
    function eW(e) {
      return e.currentTarget.select()
    }
    function eH(e) {
      let { viewport: t } = e
      return { zoom: Math.round(100 * t.zoom) }
    }
    let eV = (0, ey.YK)({
      searchMenus: { id: "spreadsheetEditor.searchMenus", defaultMessage: "Search the menus" },
      print: { id: "spreadsheetEditor.print", defaultMessage: "Print" },
      paintFormat: { id: "spreadsheetEditor.paintFormat", defaultMessage: "Paint format" },
      textRotation: { id: "spreadsheetEditor.textRotation", defaultMessage: "Text rotation" },
      formatPanel: { id: "spreadsheetEditor.formatPanel", defaultMessage: "Format" },
      filterViews: { id: "spreadsheetEditor.filterViews", defaultMessage: "Filter views" },
      formulaColors: { id: "spreadsheetEditor.formulaColors", defaultMessage: "Formula colors" },
      formulaTracing: { id: "spreadsheetEditor.formulaTracing", defaultMessage: "Formula tracing" },
      inspectFormula: { id: "spreadsheetEditor.inspectFormula", defaultMessage: "Inspect formula" },
      goToPrecedent: { id: "spreadsheetEditor.goToPrecedent", defaultMessage: "Go to precedent" },
      goToDependent: { id: "spreadsheetEditor.goToDependent", defaultMessage: "Go to dependent" },
      workflows: { id: "spreadsheetEditor.workflows", defaultMessage: "Workflows" },
      repeatFormat: { id: "spreadsheetEditor.repeatFormat", defaultMessage: "Repeat last format" },
      download: { id: "spreadsheetEditor.download", defaultMessage: "Download" },
      hideMenus: { id: "spreadsheetEditor.hideMenus", defaultMessage: "Hide the menus" },
      showMenus: { id: "spreadsheetEditor.showMenus", defaultMessage: "Show the menus" },
      toolbarSettings: { id: "spreadsheetEditor.toolbarSettings", defaultMessage: "Toolbar settings" },
      zoom: { id: "spreadsheetEditor.zoom", defaultMessage: "Zoom" },
    })
    var eq = r("Fj3X"),
      eX = r("MrQ5"),
      eZ = r("gWZr")
    function eQ(e) {
      let t,
        r,
        o = (0, n.c)(9),
        { menu: l, submenu: s } = e
      if (o[0] !== l || o[1] !== s) {
        r = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            n,
            c,
            u = l.items()
          function i(e) {
            return (0, a.jsxs)(
              d.Fragment,
              {
                children: [
                  e.separator && (0, a.jsx)(eX.ms.Separator, {}),
                  e.items
                    ? (0, a.jsx)(eX.ms.FlyoutSubmenuItem, {
                        label: e.label,
                        disabled: l.disabled || (0, ed.Gn)(e),
                        children: e.items().map(i),
                      })
                    : (0, a.jsx)(eA.qe, {
                        command: e,
                        disabled: l.disabled,
                        rightText: e.example,
                        RightIcon: e.selected ? v.ALZ : void 0,
                      }),
                ],
              },
              e.key ?? e.label,
            )
          }
          if (s) {
            r = (0, a.jsx)(a.Fragment, {
              children: u
                .find((e) => e.key === s)
                ?.items?.()
                .map(i),
            })
            break e
          }
          ;(o[4] !== l ? ((e = l.shortcuts().map(eY)), (o[4] = l), (o[5] = e)) : (e = o[5]),
            o[6] !== e
              ? ((n = (0, a.jsx)("div", {
                  role: "group",
                  className: "flex w-72 max-w-full gap-1",
                  onKeyDown: eJ,
                  children: e,
                })),
                (o[6] = e),
                (o[7] = n))
              : (n = o[7]),
            o[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = (0, a.jsx)(eX.ms.Separator, {})), (o[8] = c))
              : (c = o[8]),
            (t = (0, a.jsxs)(a.Fragment, { children: [n, c, u.map(i)] })))
        }
        ;((o[0] = l), (o[1] = s), (o[2] = t), (o[3] = r))
      } else ((t = o[2]), (r = o[3]))
      return r !== Symbol.for("react.early_return_sentinel") ? r : t
    }
    function eY(e) {
      let { icon: t, ariaLabel: r, disabled: n, run: o } = e
      return (0, a.jsx)(
        eX.ms.ItemSlot,
        {
          asChild: !0,
          disabled: n,
          onSelect: (e) => {
            ;(e.preventDefault(), o?.())
          },
          children: (0, a.jsx)(j.P, {
            "aria-label": r,
            disabled: n,
            color: "ghostActive",
            size: "formatToolbar",
            className: "flex-1 justify-center rounded-xl!",
            children: (0, a.jsx)(y.I, { asset: t }),
          }),
        },
        r,
      )
    }
    function eJ(e) {
      ;("ArrowLeft" === e.key || "ArrowRight" === e.key) && ef(e)
    }
    var e0 = r("spIo")
    let e1 = (0, ex.a)({
      name: "paint-bucket-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.536865, y: 0.743164, width: 14.655029, height: 14.448486 },
        visualBounds: { x: 0.536865, y: 0.743164, width: 14.655029, height: 14.448486 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.536865, y: 0.743164, width: 14.655029, height: 14.448486 },
        center: { x: 7.86438, y: 7.967407 },
        insets: { top: 0.743164, right: 0.808106, bottom: 0.80835, left: 0.536865 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.86438, y: 7.967407 }, foreground: { x: 7.86438, y: 7.967407 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.9625 10.625c0.2-0.2 0.5375-0.2 0.7375 0 0.25 0.25 0.6125 0.6625 0.9125 1.125 0.2875 0.4375 0.575 1.025 0.575 1.5875 0 1.125-0.9375 1.85-1.85 1.85-0.925 0-1.8625-0.725-1.8625-1.85 0-0.5625 0.3-1.15 0.5875-1.5875 0.3-0.4625 0.65-0.875 0.9-1.125zM13.3375 11.7875c-0.1375 0.1625-0.275 0.3375-0.4 0.5375-0.2625 0.4125-0.4125 0.775-0.4125 1.0125 0 0.475 0.4 0.8 0.8125 0.8 0.4125 0 0.8-0.325 0.8-0.8 0-0.2375-0.1375-0.6-0.4125-1.0125-0.125-0.2-0.2625-0.375-0.3875-0.5375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M7 0.9c0.2125-0.2125 0.5375-0.2125 0.75 0l6.65 6.65c0.2125 0.2125 0.2125 0.5375 0 0.75-0.1625 0.1625-0.425 0.2-0.625 0.075-0.0375 0.05-0.075 0.0875-0.1125 0.1375l-5.5125 5.5125c-0.9875 0.9875-2.5875 0.9875-3.575 0l-3.3-3.3c-0.9875-0.9875-0.9875-2.5875 0-3.5625l3.4125-3.4125-1.55-1.55c-0.2-0.2-0.2-0.5375 0-0.7375 0.2125-0.2 0.5375-0.2 0.75 0l1.5375 1.5375 1.375-1.3625c0.0375-0.0375 0.075-0.075 0.125-0.1125-0.1125-0.2-0.0875-0.4625 0.075-0.625zM1.6125 9.1875c0.05 0.3 0.1875 0.575 0.4125 0.8l3.2875 3.3c0.5875 0.575 1.5125 0.575 2.0875 0l4.1-4.1h-9.8875zM7.7375 2.375c-0.05-0.05-0.15-0.05-0.2 0l-1.3625 1.375 0.525 0.525c0.1-0.025 0.2-0.0375 0.3-0.0375 0.6 0 1.1 0.4875 1.1 1.1 0 0.6-0.5 1.0875-1.1 1.0875-0.6 0-1.1-0.4875-1.1-1.0875 0-0.1125 0.025-0.225 0.05-0.325l-0.525-0.525-3.4 3.4125c-0.075 0.075-0.15 0.1625-0.2 0.2375h10.725l0.375-0.375c0.05-0.05 0.05-0.1375 0-0.2l-5.1875-5.1875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var e5 = r("cKYA")
    let e2 = (0, ex.a)({
      name: "minus-md-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.599609, y: 5.599609, width: 8.800781, height: 0.800781 },
        visualBounds: { x: 1.599609, y: 5.599609, width: 8.800781, height: 0.800781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.599609, y: 5.599609, width: 8.800781, height: 0.800781 },
        center: { x: 6, y: 6 },
        insets: { top: 5.599609, right: 1.59961, bottom: 5.59961, left: 1.599609 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6, y: 6 }, foreground: { x: 6, y: 6 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.003125 6.403125h-8.00625c-0.215625 0-0.39375-0.178125-0.39375-0.403125 0-0.225 0.178125-0.403125 0.39375-0.403125h8.00625c0.215625 0 0.39375 0.178125 0.39375 0.403125 0 0.225-0.178125 0.403125-0.39375 0.403125z" fill="currentColor"/>',
      ],
    })
    var e3 = r("ZqXf"),
      e4 = r("XOV2"),
      e7 = r("gFEL"),
      e6 = r("pv8k")
    function e8(e) {
      let t,
        r,
        o,
        l,
        s,
        i = (0, n.c)(8),
        { trigger: c, side: u, ...p } = e,
        [m, f] = (0, d.useState)(p.activePicker?.name === "text" && "font" === p.activePicker.submenu),
        { intl: h, panes: g, apply: x, disabled: b } = p,
        y = g.workbookRange.controls.fontFamily,
        w = (0, eq.p)(y, x, (e, t) => !b && t.font?.name != null && (0, e4.lB)(e, t.font.name)),
        [j, _] = (0, d.useState)(""),
        [M] = el({ ...p, apply: w })
      if (!M) return null
      let k = m ? M.items() : []
      i[0] !== j
        ? ((t = (e) => {
            let { font: t } = e
            return t?.toLowerCase().includes(j.trim().toLowerCase())
          }),
          (i[0] = j),
          (i[1] = t))
        : (t = i[1])
      let C = k.filter(t),
        S = h.formatMessage({ id: "spreadsheetEditor.searchFonts", defaultMessage: "Search fonts" })
      return (
        i[2] !== y ? ((r = (0, e4.ro)(y)), (i[2] = y), (i[3] = r)) : (r = i[3]),
        i[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (e) => {
              ;(_(""), f(e))
            }),
            (i[4] = o))
          : (o = i[4]),
        i[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (e) => _(e.currentTarget.value)), (i[5] = l))
          : (l = i[5]),
        i[6] !== C.length
          ? ((s =
              0 === C.length &&
              (0, a.jsx)(eX.ms.Message, {
                compact: !0,
                children: (0, a.jsx)(L.A, { id: "spreadsheetEditor.noFontsFound", defaultMessage: "No fonts found" }),
              })),
            (i[6] = C.length),
            (i[7] = s))
          : (s = i[7]),
        (0, a.jsxs)(
          eX.Ab,
          {
            side: u,
            align: "start",
            disabled: M.disabled,
            contentClassName: eZ.A.surface,
            contentWidth: "menuBounded",
            open: m,
            onOpenChange: o,
            triggerButton: c,
            children: [
              (0, a.jsx)(eX.ms.SearchInput, { "aria-label": S, placeholder: S, value: j, onChange: l }),
              !j &&
                (0, a.jsxs)(a.Fragment, {
                  children: [
                    k.filter(e9).map((e) => (0, a.jsx)(eA.qe, { command: e, disabled: M.disabled }, e.key ?? e.label)),
                    (0, a.jsx)(eX.ms.Separator, {}),
                  ],
                }),
              C.map((e) =>
                (0, a.jsx)(
                  eA.qe,
                  {
                    command: e,
                    disabled: M.disabled,
                    RightIcon: M.current === e.font ? v.ALZ : void 0,
                    children: (0, a.jsx)("span", { style: { fontFamily: e.font }, children: e.label }),
                  },
                  e.key,
                ),
              ),
              s,
            ],
          },
          r,
        )
      )
    }
    function e9(e) {
      let { font: t } = e
      return null == t
    }
    function te(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        m,
        f,
        h,
        g,
        x,
        b = (0, n.c)(24),
        { panes: w, formatting: _, apply: M, disabled: k } = e,
        C = w.workbookRange.controls.fontSize,
        S = _.fontSize,
        E = `${_.sheetName}!${_.rangeAddress}`,
        [A, N] = (0, d.useState)(null),
        F = (0, d.useEffectEvent)(z)
      ;(b[0] !== F ? ((t = () => () => F()), (b[0] = F), (b[1] = t)) : (t = b[1]),
        b[2] === Symbol.for("react.memo_cache_sentinel") ? ((r = []), (b[2] = r)) : (r = b[2]),
        (0, d.useLayoutEffect)(t, r),
        b[3] !== k
          ? ((o = (e, t) => !k && t.font?.size != null && (0, e4.XT)(e, t.font.size, eo.f5)), (b[3] = k), (b[4] = o))
          : (o = b[4]))
      let T = (0, eq.p)(C, M, o)
      function z() {
        A && "" !== A.text && T({ font: { size: Number(A.text) } })
      }
      let D = A?.text ?? String(S)
      b[5] !== S || b[6] !== D
        ? ((l = "" !== D && Number.isFinite(Number(D)) ? Number(D) : S), (b[5] = S), (b[6] = D), (b[7] = l))
        : (l = b[7])
      let G = l,
        [I, R, B] = es({ ...e, apply: T }, G),
        U = !R || R.disabled,
        P = (0, e6.s)(e.controller, _, C, U || null != A)
      if ((A && (A.selection !== E || U) && N(null), !R)) return null
      b[8] !== T ? ((s = (e) => T({ font: { size: e } })), (b[8] = T), (b[9] = s)) : (s = b[9])
      let K = (0, e7.C)(P, R, s)
      b[10] !== C.reason
        ? ((i = function (e, t) {
            return (0, a.jsx)(j.P, {
              "aria-label": e.label,
              title: C.reason,
              disabled: e.disabled,
              unstyled: !0,
              focusRing: "native",
              className: "size-6.5 shrink-0 justify-center rounded-[9px] enabled:hover:bg-current/7",
              onMouseDown: tr,
              onClick: () => {
                ;(N(null), e.run?.())
              },
              children: t,
            })
          }),
          (b[10] = C.reason),
          (b[11] = i))
        : (i = b[11])
      let $ = i,
        W = P && eZ.A.dragField
      ;(b[12] !== W
        ? ((c = (0, O.A)("flex min-h-8 items-center gap-0.5 ps-2.25 pe-0.75", W)), (b[12] = W), (b[13] = c))
        : (c = b[13]),
        b[14] === Symbol.for("react.memo_cache_sentinel") ? ((u = (0, a.jsx)(v.K95, {})), (b[14] = u)) : (u = b[14]),
        b[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsx)("span", {
              className: "ms-1.75 min-w-0 flex-1 truncate",
              children: (0, a.jsx)(L.A, { id: "spreadsheetEditor.fontSizeLabel", defaultMessage: "Size" }),
            })),
            (b[15] = p))
          : (p = b[15]),
        b[16] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)(y.I, { asset: e2 })), (b[16] = m))
          : (m = b[16]))
      let H = $(I, m),
        V = R.label,
        q = R.min,
        X = R.max,
        Z = R.disabled,
        Q = K.onPointerDown,
        Y = D.length > 4 && "text-2xs tracking-tighter"
      return (
        b[17] !== Y
          ? ((f = (0, O.A)(
              "no-drag h-6.25 w-9.5 cursor-text rounded-[7px] border border-strong bg-surface text-center text-default tabular-nums outline-none select-text focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default disabled:text-secondary [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
              Y,
            )),
            (b[17] = Y),
            (b[18] = f))
          : (f = b[18]),
        b[19] !== E
          ? ((h = (e) => N({ selection: E, text: e.currentTarget.value })), (b[19] = E), (b[20] = h))
          : (h = b[20]),
        b[21] !== z
          ? ((g = (e) => {
              ;("" !== e.currentTarget.value && z(), N(null))
            }),
            (b[21] = z),
            (b[22] = g))
          : (g = b[22]),
        b[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, a.jsx)(y.I, { asset: e3.f })), (b[23] = x))
          : (x = b[23]),
        (0, a.jsxs)("div", {
          className: c,
          "data-artifact-input-dirty": null != A,
          children: [
            u,
            p,
            H,
            (0, a.jsx)("input", {
              autoFocus: e.activePicker?.name === "text" && "size" === e.activePicker.submenu,
              "aria-label": V,
              type: "number",
              inputMode: "decimal",
              step: "any",
              min: q,
              max: X,
              title: K.description ?? C.reason,
              disabled: Z,
              value: K.value ?? D,
              onPointerDown: Q,
              className: f,
              onFocus: tt,
              onInput: h,
              onBlur: g,
              onKeyDown: (e) => {
                ;(e.stopPropagation(),
                  em(e, A ? "" : D, (e) => {
                    let t = 1 === e ? R.larger : R.smaller
                    null != t && N({ selection: E, text: String(t) })
                  }))
              },
            }),
            $(B, x),
          ],
        })
      )
    }
    function tt(e) {
      return e.currentTarget.select()
    }
    function tr(e) {
      return e.preventDefault()
    }
    var ta = r("gdaJ"),
      tn = r("XB5P"),
      to = r("Ap1v"),
      tl = r("jVCx"),
      ts = r("PSlU"),
      ti = r("dESx"),
      td = r("rB5t")
    let tc = [
      { value: "thin", preview: "border-t" },
      { value: "medium", preview: "border-t-2" },
      { value: "thick", preview: "border-t-3" },
      { value: "dashed", preview: "border-t border-dashed" },
      { value: "dotted", preview: "border-t border-dotted" },
      { value: "double", preview: "border-t-3 border-double" },
    ]
    function tu({ intl: e, panes: t, disabled: r, formatting: a, apply: n }) {
      let { enabled: o, controls: l } = t.workbookRange
      if (!o) return []
      let s = (0, td.Uo)(e, a, n)
        .filter(({ name: e }) => "hidden" !== l[e].state)
        .map(({ name: e, label: t, pressed: a, toggle: n }) => ({
          key: e,
          label: t,
          icon: "bold" === e ? tn.a : to.T,
          pressed: a,
          shortcut: ti.lI[e],
          disabled: r || "enabled" !== l[e].state,
          run: n,
        }))
      if ("hidden" !== l.underline.state) {
        let t = a.underline ? "none" : "single"
        s.push({
          key: "underline",
          label: e.formatMessage({
            id: "spreadsheetEditor.underline",
            defaultMessage: "Underline",
            description: "Underline text formatting control",
          }),
          icon: ts.U,
          pressed: a.underline ?? !1,
          shortcut: ti.lI.underline,
          disabled: r || !(0, e4.lB)(l.underline, t),
          run: () => n({ font: { underline: t } }),
        })
      }
      return s.length
        ? [
            ...s,
            {
              key: "strikethrough",
              label: e.formatMessage({
                id: "spreadsheetEditor.strikethrough",
                defaultMessage: "Strikethrough",
                description: "Unavailable spreadsheet text style with a line through the text",
              }),
              icon: tl.s,
            },
          ]
        : []
    }
    function tp({ intl: e, panes: t, disabled: r, pickerAction: a }) {
      let { enabled: n, controls: o } = t.workbookRange
      return n && "hidden" !== o.color.state
        ? [
            {
              label: e.formatMessage({
                id: "spreadsheetEditor.textColorControl",
                defaultMessage: "Text color",
                description: "Choose selected spreadsheet text color",
              }),
              disabled: r || "enabled" !== o.color.state,
              ...a({ name: "text", submenu: "color" }),
            },
          ]
        : []
    }
    function tm({ intl: e, panes: t, disabled: r, pickerAction: a, apply: n, onOpenConditionalFormatting: o }) {
      let { enabled: l, controls: s } = t.workbookRange
      if (!l || "hidden" === s.fill.state) return []
      let i = e.formatMessage({
          id: "spreadsheetEditor.backgroundControl",
          defaultMessage: "Background color",
          description: "Choose selected spreadsheet cell background color",
        }),
        d = r || "enabled" !== s.fill.state,
        c = t.workbookConditionalFormatting
      return [
        {
          label: e.formatMessage({
            id: "spreadsheetEditor.fillCommand",
            defaultMessage: "Fill color",
            description: "Menu search command to choose a background color for selected spreadsheet cells",
          }),
          buttonLabel: i,
          keywords: i,
          disabled: d,
          ...a({ name: "fill" }),
          items: () => {
            let t = []
            return (
              (0, e4.lB)(s.fillType, "none") &&
                (0, e4.HO)(s.fill, null, !0) &&
                t.push({
                  key: "reset",
                  label: e.formatMessage({
                    id: "spreadsheetEditor.resetFillCommand",
                    defaultMessage: "Reset fill",
                    description: "Menu search command to remove the background color from selected spreadsheet cells",
                  }),
                  buttonLabel: e.formatMessage({
                    id: "spreadsheetEditor.resetFill",
                    defaultMessage: "Reset",
                    description: "Remove the fill from the selected spreadsheet cells",
                  }),
                  disabled: d,
                  run: () => n({ fill: { type: "none" } }),
                }),
              c.enabled &&
                "hidden" !== c.controls.add.state &&
                t.push({
                  label: e.formatMessage({
                    id: "spreadsheetEditor.conditionalFormatting",
                    defaultMessage: "Conditional formatting",
                    description: "Open rules for formatting cells based on their values",
                  }),
                  disabled: d || "enabled" !== c.controls.add.state,
                  run: o,
                }),
              t.push({
                label: e.formatMessage({
                  id: "spreadsheetEditor.alternatingColors",
                  defaultMessage: "Alternating colors",
                  description: "Unavailable action for alternating background colors in a spreadsheet range",
                }),
              }),
              t
            )
          },
        },
      ]
    }
    function tf({ intl: e, panes: t, disabled: r, formatting: a, pickerAction: n, apply: o }) {
      let { enabled: l, controls: s } = t.workbookRange,
        i = [s.alignment, s.verticalAlignment, s.wrapText]
      if (!l || i.every((e) => "hidden" === e.state)) return []
      let d = (0, td.fH)(e),
        c = d.find(({ value: e }) => e === a.horizontalAlignment) ?? d[0],
        u = e.formatMessage({
          id: "spreadsheetEditor.alignment",
          defaultMessage: "Alignment",
          description: "Align or wrap text in spreadsheet cells",
        })
      function p(e, t, a, n) {
        let o = n ?? s.wrapText
        if ("hidden" === o.state) return []
        let l = r || "enabled" !== o.state
        return [
          {
            label: e,
            value: t,
            config: n,
            disabled: l,
            options: a
              .filter((e) => !n?.options || n.options.values.some((t) => t === e.value))
              .map((e) => ({ ...e, disabled: l || e.disabled })),
          },
        ]
      }
      function m() {
        let t = "center" === a.verticalAlignment ? "middle" : a.verticalAlignment
        return [
          ...p(
            e.formatMessage({
              id: "spreadsheetEditor.horizontalLabel",
              defaultMessage: "Horizontal",
              description: "Spreadsheet horizontal alignment controls",
            }),
            a.horizontalAlignment,
            d.map((e) => ({ ...e, run: () => o({ horizontalAlignment: e.value }) })),
            s.alignment,
          ),
          ...p(
            e.formatMessage({
              id: "spreadsheetEditor.verticalLabel",
              defaultMessage: "Vertical",
              description: "Spreadsheet vertical alignment controls",
            }),
            "justify" === t || "distributed" === t ? null : t,
            (0, td.L2)(e).map((e) => ({ ...e, run: () => o({ verticalAlignment: e.value }) })),
            s.verticalAlignment,
          ),
          ...p(
            e.formatMessage({
              id: "spreadsheetEditor.wrappingLabel",
              defaultMessage: "Wrapping",
              description: "Controls for wrapping text in a spreadsheet cell",
            }),
            a.wrapText ? "wrap" : "overflow",
            (0, td.zs)(e).map((e) => ({ ...e, run: () => o({ wrapText: "wrap" === e.value }) })),
          ),
        ]
      }
      return [
        {
          label: e.formatMessage({
            id: "spreadsheetEditor.alignmentCommand",
            defaultMessage: "Alignment and wrapping",
            description: "Menu search command for aligning and wrapping text in spreadsheet cells",
          }),
          buttonLabel: u,
          keywords: u,
          disabled: r || i.every((e) => "enabled" !== e.state),
          ...n({ name: "text", submenu: "alignment" }),
          icon: c.icon,
          rows: m,
          items: () => m().flatMap((e) => e.options),
        },
      ]
    }
    function th(e) {
      let { intl: t, panes: r, disabled: a, pickerAction: n } = e,
        {
          enabled: o,
          controls: { borderEdges: l, borderPreset: s },
        } = r.workbookRange
      if (!o || ("hidden" === l.state && "hidden" === s.state)) return []
      let i = t.formatMessage({
        id: "spreadsheetEditor.cellBorders",
        defaultMessage: "Cell borders",
        description: "Choose which spreadsheet cell borders to draw",
      })
      return [
        {
          label: t.formatMessage({
            id: "spreadsheetEditor.bordersCommand",
            defaultMessage: "Borders",
            description: "Menu search command to draw or remove cell borders in a spreadsheet",
          }),
          buttonLabel: i,
          keywords: i,
          disabled: a || ("enabled" !== l.state && "enabled" !== s.state),
          ...n({ name: "borders" }),
          items: () => {
            let { choices: t, settings: r } = tx(e)
            return [...t, ...r]
          },
        },
      ]
    }
    function tg({ intl: e, formatting: t, runEdit: r, disabled: a, mergePending: n }) {
      let { action: o, disabledReason: l } = t.merge,
        s = a || n || null != l,
        i = "unmerge" === o,
        d = (0, ta.DO)(t.rangeAddress)?.bounds,
        c = { sheetName: t.sheetName, rangeAddress: t.rangeAddress, requireCurrentSelection: !0 },
        u = () => r({ type: i ? "range.unmerge" : "range.merge", target: c }),
        p = e.formatMessage({
          id: "spreadsheetEditor.unmerge",
          defaultMessage: "Unmerge cells",
          description: "Split merged spreadsheet cells back into individual cells",
        }),
        m = e.formatMessage({
          id: "spreadsheetEditor.merge",
          defaultMessage: "Merge cells",
          description: "Combine the selected spreadsheet cells into one cell",
        })
      return [
        {
          label: i ? p : m,
          disabled: s,
          run: u,
          disabledReason: l,
          merged: i,
          items: () => [
            {
              label: e.formatMessage({
                id: "spreadsheetEditor.mergeAll",
                defaultMessage: "Merge all",
                description: "Merge the entire spreadsheet selection into one cell",
              }),
              disabled: i || s,
              run: u,
            },
            {
              label: e.formatMessage({
                id: "spreadsheetEditor.mergeVertically",
                defaultMessage: "Merge vertically",
                description: "Merge spreadsheet cells within each column",
              }),
              disabled: i || s || d?.startRow === d?.endRow,
              run: () => r({ type: "range.merge", target: c, vertical: !0 }),
            },
            {
              label: e.formatMessage({
                id: "spreadsheetEditor.mergeHorizontally",
                defaultMessage: "Merge horizontally",
                description: "Merge spreadsheet cells within each row",
              }),
              disabled: i || s || d?.startCol === d?.endCol,
              run: () => r({ type: "range.merge", target: c, across: !0 }),
            },
            { label: p, disabled: !i || s, run: u, separate: !0 },
          ],
        },
      ]
    }
    function tx({ intl: e, formatting: t, disabled: r, apply: a, panes: n, pickerAction: o }, l, s) {
      let i = n.workbookRange,
        { borderColor: d, borderStyle: c } = i.controls,
        { borders: u } = t,
        p = (0, ta.DO)(t.rangeAddress)?.bounds,
        m = null != p && p.startRow !== p.endRow,
        f = null != p && p.startCol !== p.endCol,
        h = tc.filter(({ value: e }) => (0, e4.lB)(c, e)),
        g = s ?? u.style,
        x = h.find(({ value: e }) => e === g) ?? h[0],
        b = l ?? u.themeColor ?? u.color ?? (u.mixedColor ? "#000000" : void 0),
        y = (0, td.eh)(e, i, !0, x?.value).map((e) => ({
          ...e,
          disabled:
            r ||
            e.disabled ||
            ("inside" === e.value && !m && !f) ||
            ("insideHorizontal" === e.value && !m) ||
            ("insideVertical" === e.value && !f),
          run: () => (0, td.fz)(i, a, e.value, b, x?.value),
        })),
        v = [
          {
            submenu: "color",
            label: e.formatMessage({
              id: "spreadsheetEditor.borderColorControl",
              defaultMessage: "Border color",
              description: "Select spreadsheet cell border color",
            }),
            hidden: "hidden" === d.state,
            disabled: r || "enabled" !== d.state,
          },
          {
            submenu: "style",
            label: e.formatMessage({
              id: "spreadsheetEditor.borderStyle",
              defaultMessage: "Border style",
              description: "Choose the line style to use when drawing borders around spreadsheet cells",
            }),
            hidden: "hidden" === c.state,
            disabled: r || !x,
          },
        ]
          .filter((e) => !e.hidden)
          .map((e) => ({ ...e, ...o({ name: "borders", submenu: e.submenu }) }))
      return { styles: h, selected: x, choices: y, settings: v }
    }
    var tb = r("s90U")
    function ty(e) {
      let t,
        r = (0, n.c)(14),
        { intl: o, formatting: l, disabled: s, panes: i } = e,
        { borderColor: c } = i.workbookRange.controls,
        [u, p] = (0, d.useState)(e.activePicker?.name === "borders" ? (e.activePicker.submenu ?? null) : null),
        [m, f] = (0, d.useState)(),
        [h, g] = (0, d.useState)(),
        { borders: x } = l
      if (
        r[0] !== c ||
        r[1] !== x ||
        r[2] !== s ||
        r[3] !== u ||
        r[4] !== l.fileColors ||
        r[5] !== o ||
        r[6] !== m ||
        r[7] !== h ||
        r[8] !== e
      ) {
        let n,
          i,
          { styles: d, selected: b, choices: y, settings: v } = tx(e, m, h)
        r[10] !== u
          ? ((n = (e) => {
              let { submenu: t } = e
              return t === u
            }),
            (r[10] = u),
            (r[11] = n))
          : (n = r[11])
        let w = v.find(n),
          _ = m ?? x.color ?? "#000000"
        ;(r[12] !== x
          ? ((i = (e) =>
              (0, a.jsx)(
                j.P,
                {
                  size: "inline",
                  color: "ghostActive",
                  radius: "large",
                  className: "size-8 justify-center justify-self-center",
                  disabled: e.disabled,
                  "aria-label": e.label,
                  "aria-pressed": "none" === e.value ? void 0 : e.value === x.preset,
                  onClick: e.run,
                  children: e.icon,
                },
                e.value,
              )),
            (r[12] = x),
            (r[13] = i))
          : (i = r[13]),
          (t = (0, a.jsxs)("div", {
            className: "flex flex-col",
            children: [
              (0, a.jsx)("div", { className: "grid w-45 grid-cols-5", children: y.map(i) }),
              v.length > 0 && (0, a.jsx)("div", { "aria-hidden": !0, className: "m-1 h-px bg-border-subtle" }),
              v.map((e) => {
                let { submenu: t, label: r, disabled: n } = e
                return (0, a.jsxs)(
                  P.$,
                  {
                    color: "ghostActive",
                    size: "inline",
                    radius: "large",
                    className: "my-px h-7 justify-between gap-2 px-2.5 text-sm",
                    disabled: n,
                    "aria-expanded": u === t,
                    onClick: () => p(u === t ? null : t),
                    children: [
                      r,
                      "color" === t
                        ? (0, a.jsx)("span", {
                            className: "size-4 shrink-0 rounded-[4px] border border-subtle",
                            style: { backgroundColor: _ },
                          })
                        : (0, a.jsx)("span", {
                            className: `w-12.5 shrink-0 ${b?.preview ?? "border-t"}`,
                            style: { borderColor: _ },
                          }),
                    ],
                  },
                  t,
                )
              }),
              w?.submenu === "color" &&
                "enabled" === c.state &&
                (0, a.jsx)(eA.Wq, {
                  variant: "inline",
                  label: w.label,
                  config: c,
                  fileColors: l.fileColors,
                  value: _,
                  disabled: s,
                  onChange: f,
                }),
              w?.submenu === "style" &&
                d.map((e) => {
                  let { value: t, preview: r } = e
                  return (0, a.jsxs)(
                    P.$,
                    {
                      size: "inline",
                      color: "ghostActive",
                      radius: "large",
                      className: "my-px h-7 gap-2 px-2.5 text-sm",
                      "aria-pressed": t === b?.value,
                      disabled: s,
                      onClick: () => g(t),
                      children: [
                        (0, a.jsx)("span", { className: `w-12.5 shrink-0 ${r}`, style: { borderColor: _ } }),
                        o.formatMessage(
                          {
                            id: "spreadsheetEditor.borderStyleName",
                            defaultMessage:
                              "{style, select, thin {Thin} medium {Medium} thick {Thick} dashed {Dashed} dotted {Dotted} other {Double}}",
                            description: "Name of a spreadsheet cell border line style",
                          },
                          { style: t },
                        ),
                      ],
                    },
                    t,
                  )
                }),
            ],
          })),
          (r[0] = c),
          (r[1] = x),
          (r[2] = s),
          (r[3] = u),
          (r[4] = l.fileColors),
          (r[5] = o),
          (r[6] = m),
          (r[7] = h),
          (r[8] = e),
          (r[9] = t))
      } else t = r[9]
      return t
    }
    function tv(e) {
      return (0, a.jsxs)(
        "div",
        {
          className: "flex min-w-46 items-center justify-between gap-2 text-sm select-none",
          children: [
            e.label,
            (0, a.jsx)(eg.m.Provider, {
              delayDuration: 500,
              skipDelayDuration: 0,
              children: (0, a.jsx)(eA.xB, {
                variant: "toolbar",
                ...e,
                onChange: (t) => e.options.find((e) => e.value === t)?.run(),
              }),
            }),
          ],
        },
        e.label,
      )
    }
    function tw(e) {
      return !e || e.disabled
    }
    function tj(e, t, r, n) {
      return (0, a.jsxs)(P.$, {
        "aria-label": n ?? e.label,
        disabled: e.disabled,
        unstyled: !0,
        focusRing: "native",
        className:
          "min-h-8 w-full gap-2.25 rounded-[9px] px-2.25 enabled:hover:bg-current/7 data-[state=open]:bg-current/7",
        children: [
          (0, a.jsx)("span", { className: "flex size-4 items-center justify-center", children: t }),
          (0, a.jsx)("span", { className: "min-w-0 flex-1 text-start", children: e.label }),
          r && (0, a.jsx)("span", { className: "-me-0.75 max-w-24 truncate text-secondary", children: r }),
          (0, a.jsx)("span", {
            className: "flex size-3.25 items-center justify-center text-secondary",
            children: (0, a.jsx)(v.J0e, { "data-rtl-flip": "" }),
          }),
        ],
      })
    }
    function t_(e) {
      return "reset" !== e.key
    }
    function tM(e) {
      return "reset" === e.key
    }
    function tk(e) {
      return (0, a.jsxs)(
        d.Fragment,
        { children: [e.separate && (0, a.jsx)(eX.ms.Separator, {}), (0, a.jsx)(eA.qe, { command: e })] },
        e.label,
      )
    }
    var tC = r("e2yU"),
      tS = r("XOO7")
    function tE(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        m,
        f,
        h,
        g,
        b,
        y,
        v,
        w,
        j = (0, n.c)(45),
        { controller: _, target: M, onClose: k, onCloseAutoFocus: C } = e,
        S = (0, x.A)(),
        E = (0, d.useId)(),
        [A, N] = (0, d.useState)("values"),
        [F, T] = (0, d.useState)(!1),
        [z, D] = (0, d.useState)()
      j[0] !== _ || j[1] !== A || j[2] !== k || j[3] !== F || j[4] !== M
        ? ((t = async function (e) {
            if (F) return
            ;(T(!0), D(void 0))
            let t = await (0, tS.p)(_, M, A, () => e.isConnected)
            if (e.isConnected) {
              if ((T(!1), t)) return void D(t)
              k()
            }
          }),
          (j[0] = _),
          (j[1] = A),
          (j[2] = k),
          (j[3] = F),
          (j[4] = M),
          (j[5] = t))
        : (t = j[5])
      let G = t
      return (
        j[6] !== F
          ? ((r = (e) => {
              if (F || e.metaKey || e.ctrlKey || e.altKey || e.nativeEvent.isComposing) return
              let t = tS.r.find((t) => {
                let { key: r } = t
                return r === e.key.toUpperCase()
              })
              if (t) {
                e.preventDefault()
                let r = e.currentTarget.querySelector(`input[value="${t.mode}"]`)
                ;(r?.focus(), r?.click())
              } else
                "Enter" === e.key &&
                  e.target instanceof HTMLInputElement &&
                  (e.preventDefault(), e.target.form?.requestSubmit())
            }),
            (j[6] = F),
            (j[7] = r))
          : (r = j[7]),
        j[8] !== C || j[9] !== r
          ? ((o = { "aria-describedby": void 0, onCloseAutoFocus: C, onKeyDown: r }),
            (j[8] = C),
            (j[9] = r),
            (j[10] = o))
          : (o = j[10]),
        j[11] !== G
          ? ((l = (e) => {
              ;(e.preventDefault(), G(e.currentTarget))
            }),
            (j[11] = G),
            (j[12] = l))
          : (l = j[12]),
        j[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)(Q.c7, {
              className: "ltr:pe-8 rtl:ps-8",
              title: (0, a.jsx)(Z.L3, { className: "contents", children: (0, a.jsx)(L.A, { ...J.cm.pasteSpecial }) }),
            })),
            (j[13] = s))
          : (s = j[13]),
        j[14] !== S
          ? ((i = S.formatMessage({ id: "spreadsheetEditor.pasteSpecial.options", defaultMessage: "Paste options" })),
            (j[14] = S),
            (j[15] = i))
          : (i = j[15]),
        j[16] !== E || j[17] !== A || j[18] !== F
          ? ((c = tS.r.map((e) => {
              let t = `${E}-${e.mode}`,
                r = A === e.mode
              return (0, a.jsxs)(
                "label",
                {
                  className: (0, O.A)(
                    "flex cursor-interaction items-center gap-3 rounded-xl px-4 py-3 hover:bg-secondary-ghost-hover",
                    r && "bg-secondary-ghost-hover",
                  ),
                  children: [
                    (0, a.jsx)("input", {
                      className: "size-4 shrink-0 cursor-interaction appearance-auto accent-current",
                      type: "radio",
                      name: "paste-special",
                      value: e.mode,
                      "aria-labelledby": t,
                      "aria-describedby": `${t}-detail`,
                      "aria-keyshortcuts": e.key,
                      checked: r,
                      disabled: F,
                      onChange: () => {
                        ;(N(e.mode), D(void 0))
                      },
                    }),
                    (0, a.jsxs)("span", {
                      className: "flex min-w-0 flex-1 flex-col gap-0.5",
                      children: [
                        (0, a.jsx)("span", {
                          id: t,
                          className: "font-medium",
                          children: (0, a.jsx)(L.A, { ...e.label }),
                        }),
                        (0, a.jsx)("span", {
                          id: `${t}-detail`,
                          className: "text-sm leading-snug text-secondary",
                          children: (0, a.jsx)(L.A, { ...e.detail }),
                        }),
                      ],
                    }),
                    (0, a.jsx)("span", {
                      "aria-hidden": !0,
                      className: "flex shrink-0 text-secondary",
                      children: (0, a.jsx)(tC.x, { keysLabel: e.key, className: "size-6 items-center justify-center" }),
                    }),
                  ],
                },
                e.mode,
              )
            })),
            (j[16] = E),
            (j[17] = A),
            (j[18] = F),
            (j[19] = c))
          : (c = j[19]),
        j[20] !== i || j[21] !== c
          ? ((u = (0, a.jsx)("div", {
              role: "radiogroup",
              "aria-label": i,
              className: "flex flex-col gap-1.5 select-none",
              children: c,
            })),
            (j[20] = i),
            (j[21] = c),
            (j[22] = u))
          : (u = j[22]),
        j[23] !== z
          ? ((p =
              z &&
              (0, a.jsx)("p", {
                role: "alert",
                className: "mt-3 text-sm text-danger",
                children: (0, a.jsx)(L.A, { ...z }),
              })),
            (j[23] = z),
            (j[24] = p))
          : (p = j[24]),
        j[25] !== u || j[26] !== p
          ? ((m = (0, a.jsxs)(Q.OO, { spacing: "large", children: [u, p] })), (j[25] = u), (j[26] = p), (j[27] = m))
          : (m = j[27]),
        j[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)(L.A, { id: "spreadsheetEditor.pasteSpecial.cancel", defaultMessage: "Cancel" })),
            (j[28] = f))
          : (f = j[28]),
        j[29] !== k
          ? ((h = (0, a.jsx)(P.$, { type: "button", color: "secondary", onClick: k, children: f })),
            (j[29] = k),
            (j[30] = h))
          : (h = j[30]),
        j[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, a.jsx)(L.A, { id: "spreadsheetEditor.pasteSpecial.submit", defaultMessage: "Paste" })),
            (j[31] = g))
          : (g = j[31]),
        j[32] !== F
          ? ((b = (0, a.jsx)(P.$, { type: "submit", loading: F, children: g })), (j[32] = F), (j[33] = b))
          : (b = j[33]),
        j[34] !== h || j[35] !== b
          ? ((y = (0, a.jsxs)(Q.Es, { children: [h, b] })), (j[34] = h), (j[35] = b), (j[36] = y))
          : (y = j[36]),
        j[37] !== m || j[38] !== y || j[39] !== l
          ? ((v = (0, a.jsxs)(Q.R4, { as: "form", size: "viewport", onSubmit: l, children: [s, m, y] })),
            (j[37] = m),
            (j[38] = y),
            (j[39] = l),
            (j[40] = v))
          : (v = j[40]),
        j[41] !== k || j[42] !== v || j[43] !== o
          ? ((w = (0, a.jsx)(Z.lG, { open: !0, size: "compact", onOpenChange: k, contentProps: o, children: v })),
            (j[41] = k),
            (j[42] = v),
            (j[43] = o),
            (j[44] = w))
          : (w = j[44]),
        w
      )
    }
    function tA() {
      let e
      function t() {
        e = void 0
      }
      return {
        handle: function (r, a) {
          let n = e && r.timeStamp < e.expires ? e.next : void 0
          if ((t(), !a || !(0, E.F0)(r) || r.ctrlKey || r.metaKey || r.shiftKey || r.repeat)) return !1
          let o = r.key.toLowerCase()
          if ("alt" === o) return ((e = { next: "e", expires: r.timeStamp + 1500 }), !1)
          let l = "s" === n && ("s" === o || (r.altKey && "KeyS" === r.code))
          if ((r.altKey || "e" === n) && ("e" === o || (r.altKey && "KeyE" === r.code)))
            e = { next: "s", expires: r.timeStamp + 1500 }
          else if (!l) return !1
          return (r.preventDefault(), r.stopPropagation(), l)
        },
        reset: t,
      }
    }
    let tN = [
        {
          component: function (e) {
            let t,
              r,
              o,
              l,
              s,
              i = (0, n.c)(13),
              { picker: d, activePicker: c, ...u } = e,
              p = u.panes.workbookRange.controls.numberFormat,
              m = (0, eq.p)(p, u.apply, () => !u.disabled),
              f = ei({ ...u, apply: m })
            if (!f) return null
            ;(i[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)(L.A, { id: "spreadsheetEditor.numberFormatSymbol", defaultMessage: "$123" })),
                (r = (0, a.jsx)(v.Awc, {})),
                (i[0] = t),
                (i[1] = r))
              : ((t = i[0]), (r = i[1])),
              i[2] !== p.reason || i[3] !== f.label
                ? ((o = (0, a.jsxs)(j.P, {
                    "aria-label": f.label,
                    title: p.reason,
                    color: "ghostActive",
                    size: "inline",
                    radius: "full",
                    className: "h-6.5 w-12 shrink-0 justify-center gap-0.5! text-[11px]",
                    children: [t, r],
                  })),
                  (i[2] = p.reason),
                  (i[3] = f.label),
                  (i[4] = o))
                : (o = i[4]))
            let h = c?.name === "number" ? c.submenu : void 0
            return (
              i[5] !== f || i[6] !== h
                ? ((l = (0, a.jsx)(eQ, { menu: f, submenu: h })), (i[5] = f), (i[6] = h), (i[7] = l))
                : (l = i[7]),
              i[8] !== f.disabled || i[9] !== d || i[10] !== o || i[11] !== l
                ? ((s = (0, a.jsx)(eX.Ab, {
                    ...d,
                    align: "start",
                    contentClassName: eZ.A.surface,
                    contentWidth: "menuBounded",
                    disabled: f.disabled,
                    triggerButton: o,
                    children: l,
                  })),
                  (i[8] = f.disabled),
                  (i[9] = d),
                  (i[10] = o),
                  (i[11] = l),
                  (i[12] = s))
                : (s = i[12]),
              s
            )
          },
          commands: function (e) {
            let t = ei(e)
            return t ? [...t.shortcuts(), t] : []
          },
          picker: "number",
          section: "number",
          minWidth: 234,
        },
        {
          component: function (e) {
            let t,
              r,
              o,
              l,
              s,
              i,
              d,
              c,
              u,
              p,
              m,
              f,
              h,
              g,
              x,
              b,
              w,
              _,
              M,
              k,
              C = (0, n.c)(54),
              { intl: S, formatting: E, panes: A, activePicker: F, picker: T } = e,
              z = (0, ev.U)("(max-width: 900px)") ? "bottom" : "right"
            if (C[0] !== F || C[1] !== E || C[2] !== S || C[3] !== A || C[4] !== T || C[5] !== e || C[6] !== z) {
              p = Symbol.for("react.early_return_sentinel")
              e: {
                let n,
                  M,
                  k,
                  D = tu(e),
                  [G] = el(e),
                  [, I] = es(e),
                  [R] = tp(e),
                  [B] = tf(e),
                  O = F?.name === "text" ? F.submenu : void 0,
                  U = [G, I, R, B],
                  L = U.some(Boolean)
                if (!D.length && !L) {
                  p = null
                  break e
                }
                C[25] !== S
                  ? ((n = S.formatMessage({
                      id: "spreadsheetEditor.textStyle",
                      defaultMessage: "Text style",
                      description: "Open font, size, text color, alignment and wrapping options for spreadsheet cells",
                    })),
                    (C[25] = S),
                    (C[26] = n))
                  : (n = C[26])
                let K = n
                ;((r = N.AM),
                  (c = T),
                  C[27] === Symbol.for("react.memo_cache_sentinel")
                    ? ((M = (0, a.jsx)(v.cBm, {})), (k = (0, a.jsx)(v.Awc, {})), (C[27] = M), (C[28] = k))
                    : ((M = C[27]), (k = C[28])),
                  (u = (0, a.jsx)(N.Wv, {
                    asChild: !0,
                    children: (0, a.jsxs)(j.P, {
                      "aria-label": K,
                      disabled: D.every(ed.Gn) && U.every(tw),
                      color: "ghostActive",
                      size: "inline",
                      radius: "full",
                      className: "h-6.5 w-9.5 shrink-0 justify-center gap-0.25!",
                      children: [M, k],
                    }),
                  })),
                  (t = N.hl),
                  (o = eh),
                  (l = "true"),
                  (m = K),
                  (f = "railMenu"),
                  (h = "box-content gap-0.5 text-control-label leading-normal font-normal tracking-normal select-none"),
                  C[29] !== O
                    ? ((g = (e) => {
                        O && e.preventDefault()
                      }),
                      (C[29] = O),
                      (C[30] = g))
                    : (g = C[30]),
                  (x = ep),
                  (b =
                    D.length > 0 &&
                    (0, a.jsx)("div", {
                      className: "flex gap-1 px-1 py-0.75",
                      children: D.map((e) =>
                        (0, a.jsx)(
                          eg.m,
                          {
                            content: e.run ? null : S.formatMessage(J.cm.comingSoon),
                            sideOffset: 8,
                            children: (0, a.jsx)(P.$, {
                              "aria-label": e.label,
                              "aria-pressed": e.pressed,
                              unstyled: !0,
                              focusRing: "native",
                              disabled: (0, ed.Gn)(e),
                              className:
                                "h-8 flex-1 justify-center rounded-[9px] enabled:hover:bg-current/7 aria-pressed:bg-current/11",
                              onClick: e.run,
                              children: (0, a.jsx)(y.I, { asset: e.icon }),
                            }),
                          },
                          e.key,
                        ),
                      ),
                    })),
                  C[31] !== L || C[32] !== D
                    ? ((w =
                        D.length > 0 &&
                        L &&
                        (0, a.jsx)("div", { "aria-hidden": !0, className: "m-1 h-px bg-border-strong" })),
                      (C[31] = L),
                      (C[32] = D),
                      (C[33] = w))
                    : (w = C[33]),
                  (_ =
                    G &&
                    (0, a.jsx)(e8, { ...e, side: z, trigger: tj(G, (0, a.jsx)(v.cBm, {}), G.current, G.ariaLabel) })),
                  (s = I && (0, a.jsx)(te, { ...e })),
                  (i =
                    R &&
                    (0, a.jsxs)(N.AM, {
                      defaultOpen: "color" === O,
                      children: [
                        (0, a.jsx)(N.Wv, {
                          asChild: !0,
                          children: tj(
                            R,
                            (0, a.jsx)("span", {
                              className: "size-3.5 rounded-full ring-1 ring-border ring-inset",
                              style: { backgroundColor: E.fontColor ?? void 0 },
                            }),
                          ),
                        }),
                        (0, a.jsx)(N.hl, {
                          onKeyDown: eh,
                          "data-popcorn-edit-toolbar-root": "true",
                          "aria-label": R.label,
                          side: z,
                          size: "content",
                          variant: "menu",
                          disablePadding: !0,
                          children: (0, a.jsx)(eA.Wq, {
                            variant: "inline",
                            closeOnSelect: !0,
                            fileColors: E.fileColors,
                            config: A.workbookRange.controls.color,
                            disabled: R.disabled,
                            label: R.label,
                            value: E.fontColor,
                            onChange: (t) => e.apply({ font: { color: t } }),
                          }),
                        }),
                      ],
                    })),
                  (d =
                    B &&
                    (0, a.jsxs)(N.AM, {
                      defaultOpen: "alignment" === O,
                      children: [
                        (0, a.jsx)(N.Wv, { asChild: !0, children: tj(B, B.icon) }),
                        (0, a.jsx)(N.hl, {
                          onKeyDown: eh,
                          "data-popcorn-edit-toolbar-root": "true",
                          "aria-label": B.label,
                          side: z,
                          size: "content",
                          variant: "menu",
                          className: "gap-1",
                          children: T.open && B.rows().map(tv),
                        }),
                      ],
                    })))
              }
              ;((C[0] = F),
                (C[1] = E),
                (C[2] = S),
                (C[3] = A),
                (C[4] = T),
                (C[5] = e),
                (C[6] = z),
                (C[7] = t),
                (C[8] = r),
                (C[9] = o),
                (C[10] = l),
                (C[11] = s),
                (C[12] = i),
                (C[13] = d),
                (C[14] = c),
                (C[15] = u),
                (C[16] = p),
                (C[17] = m),
                (C[18] = f),
                (C[19] = h),
                (C[20] = g),
                (C[21] = x),
                (C[22] = b),
                (C[23] = w),
                (C[24] = _))
            } else
              ((t = C[7]),
                (r = C[8]),
                (o = C[9]),
                (l = C[10]),
                (s = C[11]),
                (i = C[12]),
                (d = C[13]),
                (c = C[14]),
                (u = C[15]),
                (p = C[16]),
                (m = C[17]),
                (f = C[18]),
                (h = C[19]),
                (g = C[20]),
                (x = C[21]),
                (b = C[22]),
                (w = C[23]),
                (_ = C[24]))
            return p !== Symbol.for("react.early_return_sentinel")
              ? p
              : (C[34] !== t ||
                C[35] !== o ||
                C[36] !== l ||
                C[37] !== s ||
                C[38] !== i ||
                C[39] !== d ||
                C[40] !== m ||
                C[41] !== f ||
                C[42] !== h ||
                C[43] !== g ||
                C[44] !== x ||
                C[45] !== b ||
                C[46] !== w ||
                C[47] !== _
                  ? ((M = (0, a.jsxs)(t, {
                      onKeyDown: o,
                      "data-popcorn-edit-toolbar-root": l,
                      "aria-label": m,
                      size: f,
                      className: h,
                      onOpenAutoFocus: g,
                      onEscapeKeyDown: x,
                      children: [b, w, _, s, i, d],
                    })),
                    (C[34] = t),
                    (C[35] = o),
                    (C[36] = l),
                    (C[37] = s),
                    (C[38] = i),
                    (C[39] = d),
                    (C[40] = m),
                    (C[41] = f),
                    (C[42] = h),
                    (C[43] = g),
                    (C[44] = x),
                    (C[45] = b),
                    (C[46] = w),
                    (C[47] = _),
                    (C[48] = M))
                  : (M = C[48]),
                C[49] !== r || C[50] !== c || C[51] !== u || C[52] !== M
                  ? ((k = (0, a.jsxs)(r, { ...c, children: [u, M] })),
                    (C[49] = r),
                    (C[50] = c),
                    (C[51] = u),
                    (C[52] = M),
                    (C[53] = k))
                  : (k = C[53]),
                k)
          },
          commands: (e) => [...tu(e), ...el(e), ...es(e), ...tp(e), ...tf(e)],
          picker: "text",
          section: "text",
          minWidth: 86,
        },
        {
          component: function (e) {
            let t,
              r,
              o,
              l,
              s,
              i,
              d,
              c,
              u,
              p,
              m,
              f,
              h,
              g,
              x,
              b,
              v,
              w,
              _ = (0, n.c)(58),
              { intl: M, panes: k, formatting: C, apply: S, picker: E } = e
            if (_[0] !== S || _[1] !== C || _[2] !== M || _[3] !== k || _[4] !== E || _[5] !== e) {
              c = Symbol.for("react.early_return_sentinel")
              e: {
                let n,
                  v,
                  w,
                  A,
                  [F] = tm(e)
                if (!F) {
                  c = null
                  break e
                }
                let T = k.workbookRange.controls,
                  { buttonLabel: z, disabled: D } = F,
                  G = C.fillColor
                ;(_[22] === Symbol.for("react.memo_cache_sentinel")
                  ? ((n = (0, a.jsx)(y.I, { asset: e1 })), (_[22] = n))
                  : (n = _[22]),
                  _[23] !== G
                    ? ((v =
                        G &&
                        (0, a.jsx)("span", {
                          "aria-hidden": !0,
                          className: "absolute bottom-1 h-0.5 w-3 rounded-full",
                          style: { backgroundColor: G },
                        })),
                      (_[23] = G),
                      (_[24] = v))
                    : (v = _[24]))
                let I = (0, a.jsxs)(j.P, {
                    "aria-label": z,
                    disabled: D,
                    size: "inline",
                    color: "ghostActive",
                    radius: "full",
                    className: "relative size-6.5 shrink-0 justify-center",
                    children: [n, v],
                  }),
                  R = E.open ? F.items() : []
                _[25] !== M || _[26] !== E
                  ? ((w = function (e) {
                      let t = (0, a.jsx)(
                        P.$,
                        {
                          size: "inline",
                          color: "ghostActive",
                          radius: "large",
                          className: "h-7.5 px-2.5 text-sm",
                          disabled: (0, ed.Gn)(e),
                          onClick: () => {
                            ;(E.onOpenChange(!1), e.run?.())
                          },
                          children: e.buttonLabel ?? e.label,
                        },
                        e.label,
                      )
                      return e.run
                        ? t
                        : (0, a.jsx)(
                            eg.m,
                            { content: M.formatMessage(J.cm.comingSoon), side: "right", sideOffset: 8, children: t },
                            e.label,
                          )
                    }),
                    (_[25] = M),
                    (_[26] = E),
                    (_[27] = w))
                  : (w = _[27])
                let B = w
                ;((r = N.AM),
                  (i = E),
                  _[28] !== I
                    ? ((d = (0, a.jsx)(N.Wv, { asChild: !0, children: I })), (_[28] = I), (_[29] = d))
                    : (d = _[29]),
                  (t = N.hl),
                  (o = eh),
                  (l = "true"),
                  (u = "start"),
                  (p = "content"),
                  (m = "menu"),
                  (f = !0),
                  (h = "rounded-xl! p-1"),
                  (g = R.filter(tM).map(B)),
                  _[30] !== S ? ((A = (e) => S({ fill: e })), (_[30] = S), (_[31] = A)) : (A = _[31]),
                  _[32] !== T.fill || _[33] !== G || _[34] !== C.fileColors || _[35] !== z || _[36] !== A || _[37] !== D
                    ? ((x = (0, a.jsx)(eA.Wq, {
                        variant: "inline",
                        closeOnSelect: !0,
                        label: z,
                        fileColors: C.fileColors,
                        config: T.fill,
                        disabled: D,
                        value: G,
                        onChange: A,
                      })),
                      (_[32] = T.fill),
                      (_[33] = G),
                      (_[34] = C.fileColors),
                      (_[35] = z),
                      (_[36] = A),
                      (_[37] = D),
                      (_[38] = x))
                    : (x = _[38]),
                  _[39] === Symbol.for("react.memo_cache_sentinel")
                    ? ((b = (0, a.jsx)("div", { "aria-hidden": !0, className: "m-1 h-px bg-border-subtle" })),
                      (_[39] = b))
                    : (b = _[39]),
                  (s = R.filter(t_).map(B)))
              }
              ;((_[0] = S),
                (_[1] = C),
                (_[2] = M),
                (_[3] = k),
                (_[4] = E),
                (_[5] = e),
                (_[6] = t),
                (_[7] = r),
                (_[8] = o),
                (_[9] = l),
                (_[10] = s),
                (_[11] = i),
                (_[12] = d),
                (_[13] = c),
                (_[14] = u),
                (_[15] = p),
                (_[16] = m),
                (_[17] = f),
                (_[18] = h),
                (_[19] = g),
                (_[20] = x),
                (_[21] = b))
            } else
              ((t = _[6]),
                (r = _[7]),
                (o = _[8]),
                (l = _[9]),
                (s = _[10]),
                (i = _[11]),
                (d = _[12]),
                (c = _[13]),
                (u = _[14]),
                (p = _[15]),
                (m = _[16]),
                (f = _[17]),
                (h = _[18]),
                (g = _[19]),
                (x = _[20]),
                (b = _[21]))
            return c !== Symbol.for("react.early_return_sentinel")
              ? c
              : (_[40] !== t ||
                _[41] !== o ||
                _[42] !== l ||
                _[43] !== s ||
                _[44] !== u ||
                _[45] !== p ||
                _[46] !== m ||
                _[47] !== f ||
                _[48] !== h ||
                _[49] !== g ||
                _[50] !== x ||
                _[51] !== b
                  ? ((v = (0, a.jsxs)(t, {
                      onKeyDown: o,
                      "data-popcorn-edit-toolbar-root": l,
                      align: u,
                      size: p,
                      variant: m,
                      disablePadding: f,
                      className: h,
                      children: [g, x, b, s],
                    })),
                    (_[40] = t),
                    (_[41] = o),
                    (_[42] = l),
                    (_[43] = s),
                    (_[44] = u),
                    (_[45] = p),
                    (_[46] = m),
                    (_[47] = f),
                    (_[48] = h),
                    (_[49] = g),
                    (_[50] = x),
                    (_[51] = b),
                    (_[52] = v))
                  : (v = _[52]),
                _[53] !== r || _[54] !== i || _[55] !== d || _[56] !== v
                  ? ((w = (0, a.jsxs)(r, { ...i, children: [d, v] })),
                    (_[53] = r),
                    (_[54] = i),
                    (_[55] = d),
                    (_[56] = v),
                    (_[57] = w))
                  : (w = _[57]),
                w)
          },
          commands: tm,
          picker: "fill",
          section: "cell",
          minWidth: 277,
        },
        {
          component: function (e) {
            let t,
              r,
              o,
              l,
              s,
              i,
              d = (0, n.c)(15)
            d[0] !== e ? ((t = th(e)), (d[0] = e), (d[1] = t)) : (t = d[1])
            let [c] = t
            if (!c) return null
            let u = e.picker
            return (
              d[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((r = (0, a.jsx)(y.I, { asset: tb.x })), (d[2] = r))
                : (r = d[2]),
              d[3] !== c.buttonLabel || d[4] !== c.disabled
                ? ((o = (0, a.jsx)(N.Wv, {
                    asChild: !0,
                    children: (0, a.jsx)(j.P, {
                      color: "ghostActive",
                      size: "inline",
                      radius: "full",
                      className: "size-6.5 shrink-0 justify-center",
                      disabled: c.disabled,
                      "aria-label": c.buttonLabel,
                      children: r,
                    }),
                  })),
                  (d[3] = c.buttonLabel),
                  (d[4] = c.disabled),
                  (d[5] = o))
                : (o = d[5]),
              d[6] !== e.panes.workbookRange.controls.borderColor
                ? ((l = (0, e4.ro)(e.panes.workbookRange.controls.borderColor)),
                  (d[6] = e.panes.workbookRange.controls.borderColor),
                  (d[7] = l))
                : (l = d[7]),
              d[8] !== e || d[9] !== l
                ? ((s = (0, a.jsx)(N.hl, {
                    onKeyDown: eh,
                    "data-popcorn-edit-toolbar-root": "true",
                    align: "start",
                    size: "content",
                    variant: "menu",
                    disablePadding: !0,
                    className: "rounded-xl! p-1",
                    children: (0, a.jsx)(ty, { ...e }, l),
                  })),
                  (d[8] = e),
                  (d[9] = l),
                  (d[10] = s))
                : (s = d[10]),
              d[11] !== e.picker || d[12] !== o || d[13] !== s
                ? ((i = (0, a.jsxs)(N.AM, { ...u, children: [o, s] })),
                  (d[11] = e.picker),
                  (d[12] = o),
                  (d[13] = s),
                  (d[14] = i))
                : (i = d[14]),
              i
            )
          },
          commands: th,
          picker: "borders",
          section: "cell",
          minWidth: 303,
        },
        {
          component: function (e) {
            let t,
              r,
              o,
              l,
              s,
              i,
              d,
              c,
              u,
              p = (0, n.c)(30),
              { intl: m } = e
            if (p[0] !== m || p[1] !== e) {
              let n,
                c,
                u,
                [f] = tg(e),
                { disabledReason: h, merged: g } = f,
                x =
                  !f.disabled && !g && "hover:bg-secondary-ghost-hover has-[[data-state=open]]:bg-secondary-ghost-hover"
              p[9] !== x
                ? ((i = (0, O.A)("flex shrink-0 overflow-hidden rounded-full", x)), (p[9] = x), (p[10] = i))
                : (i = p[10])
              let b = g ? e5.b : e0.I
              ;(p[11] !== b ? ((n = (0, a.jsx)(y.I, { asset: b })), (p[11] = b), (p[12] = n)) : (n = p[12]),
                (d = (0, a.jsx)(j.P, {
                  color: g ? "accentSubtle" : "ghostActive",
                  disabled: f.disabled,
                  "aria-pressed": g,
                  "aria-label": f.label,
                  title: h,
                  size: "inline",
                  focusRing: "inset",
                  className: "h-6.5 w-5.25 justify-center rounded-s-full ps-0.5!",
                  onClick: f.run,
                  children: n,
                })),
                (t = eX.Ab),
                (r = f.disabled),
                (o = "menu"))
              let w = g ? "accentSubtle" : "ghostActive"
              ;(p[13] !== m
                ? ((c = m.formatMessage({
                    id: "spreadsheetEditor.mergeType",
                    defaultMessage: "Select merge type",
                    description: "Open spreadsheet cell merge options",
                  })),
                  (p[13] = m),
                  (p[14] = c))
                : (c = p[14]),
                p[15] === Symbol.for("react.memo_cache_sentinel")
                  ? ((u = (0, a.jsx)(v.Awc, {})), (p[15] = u))
                  : (u = p[15]),
                p[16] !== h || p[17] !== c || p[18] !== w
                  ? ((l = (0, a.jsx)(j.P, {
                      color: w,
                      "aria-label": c,
                      title: h,
                      size: "inline",
                      focusRing: "inset",
                      className: "h-6.5 w-3.25 justify-center rounded-e-full",
                      children: u,
                    })),
                    (p[16] = h),
                    (p[17] = c),
                    (p[18] = w),
                    (p[19] = l))
                  : (l = p[19]),
                (s = f.items().map(tk)),
                (p[0] = m),
                (p[1] = e),
                (p[2] = t),
                (p[3] = r),
                (p[4] = o),
                (p[5] = l),
                (p[6] = s),
                (p[7] = i),
                (p[8] = d))
            } else ((t = p[2]), (r = p[3]), (o = p[4]), (l = p[5]), (s = p[6]), (i = p[7]), (d = p[8]))
            return (
              p[20] !== t || p[21] !== r || p[22] !== o || p[23] !== l || p[24] !== s
                ? ((c = (0, a.jsx)(t, { disabled: r, contentWidth: o, triggerButton: l, children: s })),
                  (p[20] = t),
                  (p[21] = r),
                  (p[22] = o),
                  (p[23] = l),
                  (p[24] = s),
                  (p[25] = c))
                : (c = p[25]),
              p[26] !== i || p[27] !== d || p[28] !== c
                ? ((u = (0, a.jsxs)("div", { className: i, children: [d, c] })),
                  (p[26] = i),
                  (p[27] = d),
                  (p[28] = c),
                  (p[29] = u))
                : (u = p[29]),
              u
            )
          },
          commands: tg,
          section: "cell",
          minWidth: 337,
        },
        { component: null, picker: "comment", section: "insert", minWidth: 169 },
        { component: null, picker: "insert", section: "insert", minWidth: 141 },
      ],
      tF = tN
        .map(({ minWidth: e }) => ({
          minWidth: e,
          visible: tN.filter((t) => t.minWidth <= e),
          overflow: tN.filter((t) => t.minWidth > e),
        }))
        .sort((e, t) => t.minWidth - e.minWidth),
      tT = { visible: [], overflow: tN, minWidth: 0 }
    function tz(e, t) {
      let r,
        a,
        o = (0, n.c)(6),
        { sheetName: l, rangeAddress: s } = e,
        [i, c] = (0, d.useState)(null)
      o[0] !== s || o[1] !== l
        ? ((r = function (e) {
            if (void 0 === e) return
            let t = { sheetName: l, rangeAddress: s, value: e }
            return (c(t), () => c((e) => (e === t ? null : e)))
          }),
          (o[0] = s),
          (o[1] = l),
          (o[2] = r))
        : (r = o[2])
      let u = r,
        p = i?.sheetName === l && i.rangeAddress === s ? i.value : t
      return (o[3] !== u || o[4] !== p ? ((a = [p, u]), (o[3] = u), (o[4] = p), (o[5] = a)) : (a = o[5]), a)
    }
    function tD(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        m,
        f = (0, n.c)(25)
      f[0] !== e ? (({ renderHeader: r, ...t } = e), (f[0] = e), (f[1] = t), (f[2] = r)) : ((t = f[1]), (r = f[2]))
      let { controller: h } = t,
        g = (0, x.A)(),
        [b, y] = (0, d.useState)(null),
        v = (0, d.useRef)(null)
      ;(f[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = () => () => {
            v.current = null
          }),
          (f[3] = o))
        : (o = f[3]),
        f[4] !== h ? ((l = [h]), (f[4] = h), (f[5] = l)) : (l = f[5]),
        (0, d.useLayoutEffect)(o, l),
        f[6] !== b?.controller || f[7] !== h || f[8] !== g
          ? ((s = async function () {
              if (v.current || b?.controller === h) return
              let e = h.requestActiveCellLink()
              v.current = e
              let t = await e.catch(
                (t) => (v.current === e && (0, F.RB)().warning(t instanceof Error ? t.message : String(t)), null),
              )
              if (v.current === e) {
                if (((v.current = null), t?.inferred))
                  return void (0, F.RB)().warning(
                    g.formatMessage({
                      id: "spreadsheetEditor.link.editInput",
                      defaultMessage: "Edit the cell text or formula to change this link.",
                    }),
                  )
                y(t && { controller: h, cell: t })
              }
            }),
            (f[6] = b?.controller),
            (f[7] = h),
            (f[8] = g),
            (f[9] = s))
          : (s = f[9]))
      let w = s
      return (
        f[10] !== w ? ((i = () => void w()), (f[10] = w), (f[11] = i)) : (i = f[11]),
        f[12] !== t || f[13] !== i
          ? ((c = (0, a.jsx)(tG, { ...t, onEditLink: i })), (f[12] = t), (f[13] = i), (f[14] = c))
          : (c = f[14]),
        f[15] !== r || f[16] !== c ? ((u = r(c)), (f[15] = r), (f[16] = c), (f[17] = u)) : (u = f[17]),
        f[18] !== b || f[19] !== h || f[20] !== t.editorElement
          ? ((p =
              b?.controller === h &&
              (0, a.jsx)(I.Y, { ...b, editorElement: t.editorElement, onClose: () => y((e) => (e === b ? null : e)) })),
            (f[18] = b),
            (f[19] = h),
            (f[20] = t.editorElement),
            (f[21] = p))
          : (p = f[21]),
        f[22] !== u || f[23] !== p
          ? ((m = (0, a.jsxs)(a.Fragment, { children: [u, p] })), (f[22] = u), (f[23] = p), (f[24] = m))
          : (m = f[24]),
        m
      )
    }
    function tG(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        f,
        g,
        b,
        y,
        w,
        _,
        M,
        I,
        B,
        O,
        U,
        L,
        P,
        K,
        $,
        H,
        V,
        q,
        X,
        Z,
        Q,
        Y,
        et,
        er,
        ea,
        en,
        eo,
        el,
        es,
        ei,
        ec,
        eu,
        em,
        eg,
        ex,
        eb,
        ey,
        ev,
        ew,
        ej,
        e_,
        eM,
        ek,
        eC,
        eS,
        eE,
        eA,
        eN,
        eF,
        eT,
        ez,
        eD,
        eI,
        eR,
        eB,
        eU,
        eL,
        eP = (0, n.c)(241),
        {
          onEditLink: eK,
          onComment: e$,
          controller: eW,
          editorElement: eH,
          menusHidden: eV,
          onToggleMenus: eq,
          findEnabled: eX,
          insert: eZ,
          onOpenFormat: eQ,
          onOpenConditionalFormatting: eY,
          fileMenu: eJ,
        } = e,
        e0 = void 0 === eX || eX,
        e1 = (0, x.A)(),
        { panes: e5 } = (0, k.lP)("workbook"),
        e2 = (0, d.useRef)(null),
        [e3, e4] = (0, d.useState)(-1),
        e7 = tF[e3] ?? tT,
        [e6, e8] = (0, d.useState)(null),
        e9 = "object" == typeof e6 ? e6?.pasteSpecial : null,
        [te, tt] = (0, d.useState)()
      te && null == e6 && e7.overflow.some((e) => e.picker === te.name) && tt(void 0)
      let [tr, ta] = (0, d.useState)(null),
        tn = (0, d.useRef)(null)
      eP[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = function () {
            ;(e8(null), tt(void 0))
          }),
          (eP[0] = t))
        : (t = eP[0])
      let to = t
      eP[1] !== eK || eP[2] !== e6
        ? ((r = function (e) {
            ;(("more" === e6 || "search" === e6) && (tn.current = "handoff"),
              tt(void 0),
              "link" === e ? (e8(null), eK()) : e8(e))
          }),
          (eP[1] = eK),
          (eP[2] = e6),
          (eP[3] = r))
        : (r = eP[3])
      let tl = r,
        ts = (0, d.useRef)(null)
      eP[4] !== e6
        ? ((o = function (e) {
            ;(("more" === e6 || "search" === e6) && ((tn.current = "handoff"), to()), ts.current?.(e))
          }),
          (eP[4] = e6),
          (eP[5] = o))
        : (o = eP[5])
      let ti = o
      eP[6] !== eW || eP[7] !== ti || eP[8] !== e6
        ? ((l = function (e) {
            let t = (0, R.C2)(e)
            t &&
              "goTo" !== e6 &&
              (0, R.uQ)(eW.getState()) &&
              (e.preventDefault(), e.stopPropagation(), e.repeat || ti(t))
          }),
          (eP[6] = eW),
          (eP[7] = ti),
          (eP[8] = e6),
          (eP[9] = l))
        : (l = eP[9])
      let td = l
      eP[10] !== eW
        ? ((s = function (e) {
            if (
              e.defaultPrevented ||
              e.isComposing ||
              !(e.target instanceof HTMLButtonElement) ||
              !e.target.closest('[role="toolbar"]')
            )
              return
            let t = (0, z.eg)(e, "CmdOrCtrl+Z")
            ;(t || (0, z.eg)(e, "CmdOrCtrl+Shift+Z") || (0, z.eg)(e, "CmdOrCtrl+Y")) &&
              (e.preventDefault(), e.stopPropagation(), eW.handleKeyboardEvent({ key: "z", metaKey: !0, shiftKey: !t }))
          }),
          (eP[10] = eW),
          (eP[11] = s))
        : (s = eP[11])
      let tc = s,
        { formatting: tu, disabled: tp } = (0, m.M3)(eW, ed.aR),
        { sheetName: tm, rangeAddress: tf } = tu
      eP[12] !== eW || eP[13] !== tu || eP[14] !== tl || eP[15] !== tf || eP[16] !== tm
        ? ((i = function () {
            ;(0, ed.an)(eW, tu) &&
              tl({ pasteSpecial: { sheetName: tm, rangeAddress: tf, topologyKey: eW.getState().meta.topologyKey } })
          }),
          (eP[12] = eW),
          (eP[13] = tu),
          (eP[14] = tl),
          (eP[15] = tf),
          (eP[16] = tm),
          (eP[17] = i))
        : (i = eP[17])
      let th = i
      eP[18] !== eH || eP[19] !== td || eP[20] !== eq || eP[21] !== tl || eP[22] !== e9 || eP[23] !== e6
        ? ((c = function (e) {
            if (null == e9 && !e.defaultPrevented && !e.isComposing && !e.metaKey) {
              if (e.ctrlKey && e.shiftKey && !e.altKey && "f" === e.key.toLowerCase() && "goTo" !== e6) {
                ;(e.preventDefault(),
                  e.stopPropagation(),
                  e.repeat ||
                    (null == e6 && e2.current?.contains(e2.current.ownerDocument.activeElement) && tI(eH), to(), eq()))
                return
              }
              if (e.ctrlKey) return void td(e)
              if (!e.shiftKey) {
                if ("F5" === e.key && !e.altKey) {
                  ;(e.preventDefault(), tl("goTo"))
                  return
                }
                "goTo" !== e6 &&
                  e.altKey &&
                  ("Slash" === e.code || "/" === e.key) &&
                  (e.preventDefault(),
                  e.stopPropagation(),
                  null == e6 && e.target instanceof HTMLElement && (tn.current = e.target),
                  tt(void 0),
                  e8("search"))
              }
            }
          }),
          (eP[18] = eH),
          (eP[19] = td),
          (eP[20] = eq),
          (eP[21] = tl),
          (eP[22] = e9),
          (eP[23] = e6),
          (eP[24] = c))
        : (c = eP[24])
      let tg = c,
        [tx] = (0, d.useState)(tA)
      eP[25] !== tp || eP[26] !== tg || eP[27] !== th || eP[28] !== tx || eP[29] !== e6
        ? ((u = (e) => {
            tx.handle(e, !tp && null == e6) ? th() : tg(e)
          }),
          (eP[25] = tp),
          (eP[26] = tg),
          (eP[27] = th),
          (eP[28] = tx),
          (eP[29] = e6),
          (eP[30] = u))
        : (u = eP[30])
      let tb = (0, d.useEffectEvent)(u)
      ;(eP[31] !== eH.current || eP[32] !== tb || eP[33] !== tx
        ? ((p = () => {
            let e = eH.current,
              t = (e) => tb(e)
            if (!e) return
            let r = (0, T.Y)(e, E.QK)
            return (
              e.addEventListener("keydown", t, !0),
              e.addEventListener("blur", tx.reset, !0),
              e.addEventListener("pointerdown", tx.reset, !0),
              () => {
                ;(e.removeEventListener("keydown", t, !0),
                  e.removeEventListener("blur", tx.reset, !0),
                  e.removeEventListener("pointerdown", tx.reset, !0),
                  tx.reset(),
                  r())
              }
            )
          }),
          (eP[31] = eH.current),
          (eP[32] = tb),
          (eP[33] = tx),
          (eP[34] = p))
        : (p = eP[34]),
        eP[35] !== eH || eP[36] !== tx ? ((f = [eH, tx]), (eP[35] = eH), (eP[36] = tx), (eP[37] = f)) : (f = eP[37]),
        (0, d.useEffect)(p, f))
      let ty = (0, C.k)(eW)
      ;(eP[38] !== e1
        ? ((g = e1.formatMessage({ id: "spreadsheetEditor.comment", defaultMessage: "Add comment" })),
          (eP[38] = e1),
          (eP[39] = g))
        : (g = eP[39]),
        eP[40] !== e$ || eP[41] !== g
          ? ((b = { label: g, run: e$ }), (eP[40] = e$), (eP[41] = g), (eP[42] = b))
          : (b = eP[42]))
      let tv = b,
        tw = tp || !tu.canEditHyperlink
      ;(eP[43] !== e1 ? ((y = e1.formatMessage(J.cm.insertLink)), (eP[43] = e1), (eP[44] = y)) : (y = eP[44]),
        eP[45] !== tu.canEditHyperlink || eP[46] !== e1
          ? ((w =
              !1 === tu.canEditHyperlink
                ? e1.formatMessage({
                    id: "spreadsheetEditor.link.unsupported",
                    defaultMessage: "This sheet uses an older format that can\u2019t save links",
                  })
                : void 0),
            (eP[45] = tu.canEditHyperlink),
            (eP[46] = e1),
            (eP[47] = w))
          : (w = eP[47]),
        eP[48] !== tl ? ((_ = () => tl("link")), (eP[48] = tl), (eP[49] = _)) : (_ = eP[49]),
        eP[50] !== tw || eP[51] !== y || eP[52] !== w || eP[53] !== _
          ? ((M = { label: y, disabled: tw, reason: w, run: _ }),
            (eP[50] = tw),
            (eP[51] = y),
            (eP[52] = w),
            (eP[53] = _),
            (eP[54] = M))
          : (M = eP[54]))
      let tj = M,
        t_ = (0, d.useContext)(ed.Y_)?.toolbar
      ;(eP[55] !== tj.run || eP[56] !== e$ || eP[57] !== ti
        ? ((I = () => ({ onComment: e$, onEditLink: tj.run, onFormulaTrace: ti })),
          (eP[55] = tj.run),
          (eP[56] = e$),
          (eP[57] = ti),
          (eP[58] = I))
        : (I = eP[58]),
        (0, d.useImperativeHandle)(t_, I))
      let tM = !tw
      ;(eP[59] !== eH.current || eP[60] !== tj
        ? ((B = (e) => {
            e.defaultPrevented ||
              e.isComposing ||
              !(e.target instanceof Node) ||
              !eH.current?.contains(e.target) ||
              (0, S.tr)(e.target) ||
              (e.preventDefault(), e.stopPropagation(), tj.run())
          }),
          (eP[59] = eH.current),
          (eP[60] = tj),
          (eP[61] = B))
        : (B = eP[61]),
        eP[62] !== tM || eP[63] !== B
          ? ((O = { commandId: "page.editSheetLink", enabled: tM, onKeyDown: B }),
            (eP[62] = tM),
            (eP[63] = B),
            (eP[64] = O))
          : (O = eP[64]),
        (0, A.$)(O))
      let tk = (0, C.k)(eW),
        [tC, tS] = tz(tu, tu.bold),
        [tD, tG] = tz(tu, tu.italic),
        [tR, tB] = tz(tu, tu.underline),
        [tO, tU] = tz(tu, tu.fontSize),
        [tL, tP] = tz(tu, tu.numberFormat)
      ;(eP[65] !== eV
        ? ((U = () => {
            let e = e2.current
            if (!e) return
            let t = new ResizeObserver((e) => {
              let [t] = e,
                r = Math.round(t.contentRect.width) - 81 * !!eV
              e4(tF.findIndex((e) => e.minWidth <= r))
            })
            return (t.observe(e), () => t.disconnect())
          }),
          (L = [eV]),
          (eP[65] = eV),
          (eP[66] = U),
          (eP[67] = L))
        : ((U = eP[66]), (L = eP[67])),
        (0, d.useLayoutEffect)(U, L),
        eP[68] !== eW ||
        eP[69] !== ty ||
        eP[70] !== tu ||
        eP[71] !== e1 ||
        eP[72] !== tk ||
        eP[73] !== tS ||
        eP[74] !== tG ||
        eP[75] !== tP ||
        eP[76] !== tU ||
        eP[77] !== tB
          ? ((P = (e) => {
              if (!(0, ed.an)(eW, tu)) return
              let t = "range.format" === e.type ? e.format : void 0,
                r = "range.merge" === e.type || "range.unmerge" === e.type
              if (r && tk.isPending()) return
              let a = [
                tU(t?.font?.size),
                tS(t?.font?.bold),
                tG(t?.font?.italic),
                tB(t?.font?.underline == null ? void 0 : "none" !== t.font.underline),
                tP("string" == typeof t?.numberFormat ? t.numberFormat : void 0),
              ]
              ;(r ? tk : ty).runEdit(e).then((e) => {
                for (let e of a) e?.()
                e.ok ||
                  (0, F.RB)().warning(
                    "SelectionChangedError" === e.error.name
                      ? e1.formatMessage(J.cm.selectionChanged)
                      : e.error.message,
                  )
              })
            }),
            (eP[68] = eW),
            (eP[69] = ty),
            (eP[70] = tu),
            (eP[71] = e1),
            (eP[72] = tk),
            (eP[73] = tS),
            (eP[74] = tG),
            (eP[75] = tP),
            (eP[76] = tU),
            (eP[77] = tB),
            (eP[78] = P))
          : (P = eP[78]))
      let tK = P
      ;(eP[79] === Symbol.for("react.memo_cache_sentinel")
        ? ((K = (e) => ({ anchor: e.name, run: () => tt(e) })), (eP[79] = K))
        : (K = eP[79]),
        eP[80] !== tC || eP[81] !== tO || eP[82] !== tu || eP[83] !== tD || eP[84] !== tL || eP[85] !== tR
          ? (($ = { ...tu, fontSize: tO, numberFormat: tL, bold: tC, italic: tD, underline: tR }),
            (eP[80] = tC),
            (eP[81] = tO),
            (eP[82] = tu),
            (eP[83] = tD),
            (eP[84] = tL),
            (eP[85] = tR),
            (eP[86] = $))
          : ($ = eP[86]),
        eP[87] !== eW || eP[88] !== tu || eP[89] !== eY || eP[90] !== tf || eP[91] !== tm
          ? ((H = () => {
              ;(0, ed.an)(eW, tu) && (to(), eY({ sheetName: tm, rangeAddress: tf }))
            }),
            (eP[87] = eW),
            (eP[88] = tu),
            (eP[89] = eY),
            (eP[90] = tf),
            (eP[91] = tm),
            (eP[92] = H))
          : (H = eP[92]),
        eP[93] !== tf || eP[94] !== tK || eP[95] !== tm
          ? ((V = (e) =>
              tK({
                type: "range.format",
                target: { sheetName: tm, rangeAddress: tf, requireCurrentSelection: !0 },
                format: e,
              })),
            (eP[93] = tf),
            (eP[94] = tK),
            (eP[95] = tm),
            (eP[96] = V))
          : (V = eP[96]),
        eP[97] !== tp ||
        eP[98] !== e1 ||
        eP[99] !== tk.pending ||
        eP[100] !== e5 ||
        eP[101] !== tK ||
        eP[102] !== $ ||
        eP[103] !== H ||
        eP[104] !== V
          ? ((q = {
              panes: e5,
              intl: e1,
              pickerAction: K,
              formatting: $,
              disabled: tp,
              mergePending: tk.pending,
              runEdit: tK,
              onOpenConditionalFormatting: H,
              apply: V,
            }),
            (eP[97] = tp),
            (eP[98] = e1),
            (eP[99] = tk.pending),
            (eP[100] = e5),
            (eP[101] = tK),
            (eP[102] = $),
            (eP[103] = H),
            (eP[104] = V),
            (eP[105] = q))
          : (q = eP[105]))
      let t$ = q
      eP[106] !== e7.overflow
        ? ((X = function (e) {
            let { anchor: t, run: r } = e
            ;(t
              ? "more" === t || e7.overflow.some((e) => e.picker === t)
                ? e8("more")
                : ((tn.current = "handoff"), to())
              : to(),
              r?.())
          }),
          (eP[106] = e7.overflow),
          (eP[107] = X))
        : (X = eP[107])
      let tW = X
      if (
        eP[108] !== tv ||
        eP[109] !== eW ||
        eP[110] !== eH ||
        eP[111] !== t$ ||
        eP[112] !== eZ ||
        eP[113] !== e1 ||
        eP[114] !== e7.overflow ||
        eP[115] !== e7.visible ||
        eP[116] !== tj ||
        eP[117] !== eV ||
        eP[118] !== e$ ||
        eP[119] !== tg ||
        eP[120] !== tc ||
        eP[121] !== te ||
        eP[122] !== e6
      ) {
        let e,
          t,
          r = function (e, t) {
            let { component: r, picker: n } = e
            return r
              ? (0, a.jsx)(r, {
                  ...t$,
                  controller: eW,
                  activePicker: te,
                  picker: {
                    open: null != n && te?.name === n,
                    onOpenChange: (e) => {
                      e && n ? tt({ name: n }) : tt((e) => (e?.name === n ? void 0 : e))
                    },
                  },
                })
              : "comment" === n
                ? (0, a.jsx)(j.P, {
                    "aria-label": tv.label,
                    color: "ghostActive",
                    size: "inline",
                    radius: "full",
                    className: "me-0.5 size-6.5 shrink-0 justify-center",
                    "data-popcorn-comment-create": "true",
                    disabled: !e$,
                    onClick: () => {
                      ;(t && ((tn.current = "handoff"), to()), e$?.())
                    },
                    children: (0, a.jsx)(v.EWb, {}),
                  })
                : (0, a.jsx)(ed.Nn, {
                    value: "search" === e6 ? ta : null,
                    children: (0, a.jsx)(ed.v9, { value: tj, children: eZ }),
                  })
          },
          n = (e, t) =>
            e.map((n, o) =>
              (0, a.jsxs)(
                d.Fragment,
                {
                  children: [
                    !t &&
                      o > 0 &&
                      e[o - 1].section !== e[o].section &&
                      (0, a.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                    r(n, t),
                  ],
                },
                n.picker ?? "merge",
              ),
            )
        eP[148] !== e1 ? ((e = e1.formatMessage(J.uF)), (eP[148] = e1), (eP[149] = e)) : (e = eP[149])
        let o = e
        ;((eM = e2),
          eP[150] !== tg ? ((ek = (e) => tg(e.nativeEvent)), (eP[150] = tg), (eP[151] = ek)) : (ek = eP[151]),
          (eC = "pointer-events-none w-full min-w-11 [contain:inline-size]"),
          (Y = D.O),
          (eb = "toolbar"),
          eP[152] !== tc
            ? ((ey = (e) => {
                ;(tc(e.nativeEvent), ef(e))
              }),
              (eP[152] = tc),
              (eP[153] = ey))
            : (ey = eP[153]),
          eP[154] !== e1
            ? ((ev = e1.formatMessage({ id: "spreadsheetEditor.sheetToolbar", defaultMessage: "Sheet toolbar" })),
              (eP[154] = e1),
              (eP[155] = ev))
            : (ev = eP[155]),
          (ew = "pointer-events-auto flex w-max items-center px-2!"),
          eP[156] !== eW || eP[157] !== eV
            ? ((ej =
                eV &&
                (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)(h, { controller: eW }),
                    (0, a.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                  ],
                })),
              (eP[156] = eW),
              (eP[157] = eV),
              (eP[158] = ej))
            : (ej = eP[158]),
          (e_ = n(e7.visible, !1)),
          (Q = N.AM),
          (em = "more" === e6 || "search" === e6),
          eP[159] === Symbol.for("react.memo_cache_sentinel")
            ? ((eg = (e) => (e ? e8("more") : to())), (eP[159] = eg))
            : (eg = eP[159]),
          eP[160] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(v.l0Y, {})), (eP[160] = t))
            : (t = eP[160]),
          eP[161] !== o
            ? ((ex = (0, a.jsx)(N.Wv, {
                asChild: !0,
                children: (0, a.jsx)(j.P, {
                  "aria-label": o,
                  color: "ghostActive",
                  size: "inline",
                  radius: "full",
                  className: "h-6.5 w-7 shrink-0 justify-center",
                  children: t,
                }),
              })),
              (eP[161] = o),
              (eP[162] = ex))
            : (ex = eP[162]),
          (Z = N.hl),
          (et = eh),
          (er = ep),
          (ea = o),
          (en = "end"),
          eP[163] !== e6
            ? ((eo = (e) => {
                "search" === e6 && e.preventDefault()
              }),
              (eP[163] = e6),
              (eP[164] = eo))
            : (eo = eP[164]),
          eP[165] === Symbol.for("react.memo_cache_sentinel")
            ? ((el = () => {
                tn.current = null
              }),
              (eP[165] = el))
            : (el = eP[165]),
          eP[166] !== eH
            ? ((es = (e) => {
                let t = tn.current
                ;((tn.current = null),
                  "handoff" === t
                    ? e.preventDefault()
                    : t?.isConnected
                      ? (e.preventDefault(),
                        t.ownerDocument.activeElement === t.ownerDocument.body && t.focus({ preventScroll: !0 }))
                      : e2.current || document.activeElement !== document.body || tI(eH))
              }),
              (eP[166] = eH),
              (eP[167] = es))
            : (es = eP[167]),
          (ei = !0),
          (ec = "w-70! p-1"),
          (eu =
            e7.overflow.length > 0 &&
            (0, a.jsx)("div", {
              role: "toolbar",
              tabIndex: -1,
              onKeyDown: ef,
              "aria-label": o,
              className: "mb-1 flex flex-wrap items-center gap-1 border-b border-subtle p-1",
              children: n(e7.overflow, !0),
            })),
          (eP[108] = tv),
          (eP[109] = eW),
          (eP[110] = eH),
          (eP[111] = t$),
          (eP[112] = eZ),
          (eP[113] = e1),
          (eP[114] = e7.overflow),
          (eP[115] = e7.visible),
          (eP[116] = tj),
          (eP[117] = eV),
          (eP[118] = e$),
          (eP[119] = tg),
          (eP[120] = tc),
          (eP[121] = te),
          (eP[122] = e6),
          (eP[123] = Z),
          (eP[124] = Q),
          (eP[125] = Y),
          (eP[126] = et),
          (eP[127] = er),
          (eP[128] = ea),
          (eP[129] = en),
          (eP[130] = eo),
          (eP[131] = el),
          (eP[132] = es),
          (eP[133] = ei),
          (eP[134] = ec),
          (eP[135] = eu),
          (eP[136] = em),
          (eP[137] = eg),
          (eP[138] = ex),
          (eP[139] = eb),
          (eP[140] = ey),
          (eP[141] = ev),
          (eP[142] = ew),
          (eP[143] = ej),
          (eP[144] = e_),
          (eP[145] = eM),
          (eP[146] = ek),
          (eP[147] = eC))
      } else
        ((Z = eP[123]),
          (Q = eP[124]),
          (Y = eP[125]),
          (et = eP[126]),
          (er = eP[127]),
          (ea = eP[128]),
          (en = eP[129]),
          (eo = eP[130]),
          (el = eP[131]),
          (es = eP[132]),
          (ei = eP[133]),
          (ec = eP[134]),
          (eu = eP[135]),
          (em = eP[136]),
          (eg = eP[137]),
          (ex = eP[138]),
          (eb = eP[139]),
          (ey = eP[140]),
          (ev = eP[141]),
          (ew = eP[142]),
          (ej = eP[143]),
          (e_ = eP[144]),
          (eM = eP[145]),
          (ek = eP[146]),
          (eC = eP[147]))
      eP[168] !== eJ
        ? ((eS =
            eJ &&
            (0, a.jsx)(G.jT, {
              ...eJ,
              variant: "download",
              showDownloadDestinations: !1,
              DownloadButton: eO,
              onDownloadAttempt: to,
            })),
          (eP[168] = eJ),
          (eP[169] = eS))
        : (eS = eP[169])
      let tH = "search" === e6
      ;(eP[170] === Symbol.for("react.memo_cache_sentinel")
        ? ((eE = (e) => {
            let t = e ? "search" : "more"
            e8((e) => ("more" === e || "search" === e ? t : e))
          }),
          (eP[170] = eE))
        : (eE = eP[170]),
        eP[171] !== tv || eP[172] !== t$ || eP[173] !== tr || eP[174] !== tj
          ? ((eA = () =>
              tN.flatMap((e) => (e.component ? e.commands(t$) : "comment" === e.picker ? [tv] : [tj, ...(tr ?? [])]))),
            (eP[171] = tv),
            (eP[172] = t$),
            (eP[173] = tr),
            (eP[174] = tj),
            (eP[175] = eA))
          : (eA = eP[175]),
        eP[176] !== e0 || eP[177] !== tW || eP[178] !== tH || eP[179] !== eA
          ? ((eN = { open: tH, onOpenChange: eE, findEnabled: e0, getCommands: eA, onSelect: tW }),
            (eP[176] = e0),
            (eP[177] = tW),
            (eP[178] = tH),
            (eP[179] = eA),
            (eP[180] = eN))
          : (eN = eP[180]),
        eP[181] !== tl ? ((eF = () => tl("goTo")), (eP[181] = tl), (eP[182] = eF)) : (eF = eP[182]))
      let tV = tp ? void 0 : th
      return (
        eP[183] !== eW ||
        eP[184] !== t$ ||
        eP[185] !== eV ||
        eP[186] !== ti ||
        eP[187] !== eQ ||
        eP[188] !== eq ||
        eP[189] !== eS ||
        eP[190] !== eN ||
        eP[191] !== eF ||
        eP[192] !== tV
          ? ((eT = (0, a.jsx)(eG, {
              field: t$,
              controller: eW,
              menusHidden: eV,
              onToggleMenus: eq,
              downloadControl: eS,
              onClose: to,
              search: eN,
              onFormulaTrace: ti,
              onGoTo: eF,
              onPasteSpecial: tV,
              onOpenFormat: eQ,
            })),
            (eP[183] = eW),
            (eP[184] = t$),
            (eP[185] = eV),
            (eP[186] = ti),
            (eP[187] = eQ),
            (eP[188] = eq),
            (eP[189] = eS),
            (eP[190] = eN),
            (eP[191] = eF),
            (eP[192] = tV),
            (eP[193] = eT))
          : (eT = eP[193]),
        eP[194] !== Z ||
        eP[195] !== et ||
        eP[196] !== er ||
        eP[197] !== ea ||
        eP[198] !== en ||
        eP[199] !== eo ||
        eP[200] !== el ||
        eP[201] !== es ||
        eP[202] !== ei ||
        eP[203] !== ec ||
        eP[204] !== eu ||
        eP[205] !== eT
          ? ((ez = (0, a.jsxs)(Z, {
              onKeyDown: et,
              onEscapeKeyDown: er,
              "aria-label": ea,
              align: en,
              onOpenAutoFocus: eo,
              onInteractOutside: el,
              onCloseAutoFocus: es,
              disablePadding: ei,
              className: ec,
              children: [eu, eT],
            })),
            (eP[194] = Z),
            (eP[195] = et),
            (eP[196] = er),
            (eP[197] = ea),
            (eP[198] = en),
            (eP[199] = eo),
            (eP[200] = el),
            (eP[201] = es),
            (eP[202] = ei),
            (eP[203] = ec),
            (eP[204] = eu),
            (eP[205] = eT),
            (eP[206] = ez))
          : (ez = eP[206]),
        eP[207] !== Q || eP[208] !== em || eP[209] !== eg || eP[210] !== ex || eP[211] !== ez
          ? ((eD = (0, a.jsxs)(Q, { open: em, onOpenChange: eg, children: [ex, ez] })),
            (eP[207] = Q),
            (eP[208] = em),
            (eP[209] = eg),
            (eP[210] = ex),
            (eP[211] = ez),
            (eP[212] = eD))
          : (eD = eP[212]),
        eP[213] !== eW || eP[214] !== eH
          ? ((eI = (0, a.jsx)(W, { ref: ts, controller: eW, editorElement: eH })),
            (eP[213] = eW),
            (eP[214] = eH),
            (eP[215] = eI))
          : (eI = eP[215]),
        eP[216] !== eW || eP[217] !== eH || eP[218] !== e6
          ? ((eR =
              "goTo" === e6 &&
              (0, a.jsx)(ee, { controller: eW, onClose: () => e8(null), onReturnFocus: () => tI(eH) })),
            (eP[216] = eW),
            (eP[217] = eH),
            (eP[218] = e6),
            (eP[219] = eR))
          : (eR = eP[219]),
        eP[220] !== eW || eP[221] !== eH || eP[222] !== e9
          ? ((eB =
              e9 &&
              (0, a.jsx)(tE, { controller: eW, target: e9, onClose: () => e8(null), onCloseAutoFocus: () => tI(eH) })),
            (eP[220] = eW),
            (eP[221] = eH),
            (eP[222] = e9),
            (eP[223] = eB))
          : (eB = eP[223]),
        eP[224] !== Y ||
        eP[225] !== eb ||
        eP[226] !== ey ||
        eP[227] !== ev ||
        eP[228] !== ew ||
        eP[229] !== ej ||
        eP[230] !== e_ ||
        eP[231] !== eD ||
        eP[232] !== eI ||
        eP[233] !== eR ||
        eP[234] !== eB
          ? ((eU = (0, a.jsxs)(Y, {
              role: eb,
              onKeyDown: ey,
              "aria-label": ev,
              className: ew,
              children: [ej, e_, eD, eI, eR, eB],
            })),
            (eP[224] = Y),
            (eP[225] = eb),
            (eP[226] = ey),
            (eP[227] = ev),
            (eP[228] = ew),
            (eP[229] = ej),
            (eP[230] = e_),
            (eP[231] = eD),
            (eP[232] = eI),
            (eP[233] = eR),
            (eP[234] = eB),
            (eP[235] = eU))
          : (eU = eP[235]),
        eP[236] !== eM || eP[237] !== ek || eP[238] !== eC || eP[239] !== eU
          ? ((eL = (0, a.jsx)("div", { ref: eM, onKeyDownCapture: ek, className: eC, children: eU })),
            (eP[236] = eM),
            (eP[237] = ek),
            (eP[238] = eC),
            (eP[239] = eU),
            (eP[240] = eL))
          : (eL = eP[240]),
        eL
      )
    }
    function tI(e) {
      e.current?.querySelector('[data-testid="popcorn-viewport-host"]')?.focus({ preventScroll: !0 })
    }
    var tR = r("QGVG"),
      tB = r("uexu"),
      tO = r("YEZL"),
      tU = r("Um9I"),
      tL = r("vFJ8"),
      tP = r("VlXH"),
      tK = r("r3cu"),
      t$ = r("OWtl"),
      tW = r("bIvi"),
      tH = r("MZ1a"),
      tV = r("E5DW"),
      tq = r("UzGB"),
      tX = r("ckXP")
    let tZ = (0, ex.a)({
        name: "google-sheets-color-logo-regular-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.666504, y: 4.166504, width: 16.666504, height: 12.121094 },
          visualBounds: { x: 1.666504, y: 4.166504, width: 16.666504, height: 12.121094 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            {
              role: "fixed",
              color: "#009954",
              bounds: { x: 1.666504, y: 5.397461, width: 11.36377, height: 9.65918 },
              wideGamut: "color(display-p3 0.0000 0.6000 0.3294)",
            },
            {
              role: "fixed",
              color: "#0EBC5F",
              bounds: { x: 3.182129, y: 4.166504, width: 15.150879, height: 12.121094 },
              wideGamut: "color(display-p3 0.0549 0.7373 0.3725)",
            },
            {
              role: "fixed",
              color: "#FFFFFF",
              bounds: { x: 7.650879, y: 7.499512, width: 9.621582, height: 7.727539 },
            },
            { role: "fixed", color: "#78C9FF", wideGamut: "color(display-p3 0.4706 0.7882 1.0000)" },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.666504, y: 4.166504, width: 16.666504, height: 12.121094 },
          center: { x: 9.999756, y: 10.227051 },
          insets: { top: 4.166504, right: 1.666992, bottom: 3.712402, left: 1.666504 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 9.999756, y: 10.227051 } },
        },
        capabilities: ["icon", "mask"],
        body: [
          '<path d="M1.67188 8.20313c0-0.84375 0-1.26563 0.125-1.60938 0.09375-0.23437 0.23437-0.45312 0.42187-0.64062 0.1875-0.1875 0.40625-0.32813 0.64063-0.42188 0.34375-0.14062 0.76562-0.14062 1.60937-0.14062h5.76563c0.84375 0 1.26562 0 1.59375 0.14062 0.25 0.09375 0.46875 0.23438 0.64062 0.42188 0.1875 0.1875 0.32813 0.40625 0.42188 0.64062 0.14062 0.34375 0.14062 0.76563 0.14062 1.60938v4.04687c0 0.84375 0 1.28125-0.14062 1.60938-0.09375 0.23437-0.23438 0.45312-0.42188 0.64062-0.17187 0.1875-0.39062 0.32813-0.64062 0.42188-0.32813 0.14062-0.75 0.14062-1.59375 0.14062h-5.76563c-0.84375 0-1.26562 0-1.60937-0.14062-0.23438-0.09375-0.45313-0.23438-0.64063-0.42188-0.1875-0.1875-0.32812-0.40625-0.42187-0.64062-0.125-0.32813-0.125-0.76563-0.125-1.60938v-4.04687z" fill="#009954"/> <mask id="',
          'mask0_45348_6223" mask-type="alpha" maskUnits="userSpaceOnUse" x="3" y="4" width="16" height="13"> <path d="M16.4397 4.1665H5.07607C4.03007 4.1665 3.18213 5.01445 3.18213 6.06044V14.3938C3.18213 15.4398 4.03007 16.2877 5.07607 16.2877H16.4397C17.4857 16.2877 18.3336 15.4398 18.3336 14.3938V6.06044C18.3336 5.01445 17.4857 4.1665 16.4397 4.1665Z" fill="white"/> </mask> <g mask="url(#',
          'mask0_45348_6223)"> <path d="M3.1875 4.17188h15.14063v12.10937h-15.14063v-12.10937z" fill="#0EBC5F"/> <g filter="url(#',
          'filter0_f_45348_6223)"> <path d="M12.875 15.0625h-8.78125c-1.34375 0-2.42187-1.09375-2.42187-2.4375v-4.79687c0-1.34375 1.07812-2.4375 2.42187-2.4375h8.78125c1.34375 0 2.42188 1.09375 2.42188 2.4375v4.79687c0 1.34375-1.07813 2.4375-2.42188 2.4375z" fill="url(#',
          'paint0_linear_45348_6223)"/> </g> </g> <path d="M8.48438 12.59375h7.95312M14.54688 14.39063v-6.0625" stroke-width="1.66667" stroke-linecap="round" stroke="white" fill="none"/> <defs> <filter id="',
          'filter0_f_45348_6223" x="0.416016" y="4.14746" width="16.1362" height="12.1592" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"> <feFlood flood-opacity="0" result="BackgroundImageFix"/> <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/> <feGaussianBlur stdDeviation="0.625" result="effect1_foregroundBlur_45348_6223"/> </filter> <linearGradient id="',
          'paint0_linear_45348_6223" x1="13.2418" y1="10.9553" x2="3.63192" y2="10.9553" gradientUnits="userSpaceOnUse"> <stop stop-color="#0EBC5F"/> <stop offset="0.95" stop-color="#78C9FF"/> </linearGradient> </defs>',
        ],
      }),
      tQ = (0, ex.a)({
        name: "ms-excel-color-logo-regular-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.666504, y: 2.5, width: 14.583496, height: 15 },
          visualBounds: { x: 1.666504, y: 2.5, width: 14.583496, height: 15 },
        },
        paint: {
          kind: "multicolor",
          layers: [
            { role: "fixed", color: "#FFFFFF", bounds: { x: 3.24707, y: 11.011719, width: 3.504883, height: 3.80957 } },
            { role: "fixed", color: "#379539", wideGamut: "color(display-p3 0.2157 0.5843 0.2235)" },
            { role: "fixed", color: "#297C2D", wideGamut: "color(display-p3 0.1608 0.4863 0.1765)" },
            { role: "fixed", color: "#15561C", wideGamut: "color(display-p3 0.0824 0.3373 0.1098)" },
            { role: "fixed", color: "#073B10", wideGamut: "color(display-p3 0.0275 0.2314 0.0627)" },
            { role: "fixed", color: "#52D17C", wideGamut: "color(display-p3 0.3216 0.8196 0.4863)" },
            { role: "fixed", color: "#4AA647", wideGamut: "color(display-p3 0.2902 0.6510 0.2784)" },
            { role: "fixed", color: "#29852F", wideGamut: "color(display-p3 0.1608 0.5216 0.1843)" },
            { role: "fixed", color: "#66D052", wideGamut: "color(display-p3 0.4000 0.8157 0.3216)" },
            { role: "fixed", color: "#85E972", wideGamut: "color(display-p3 0.5216 0.9137 0.4471)" },
            { role: "fixed", color: "#4EB43B", wideGamut: "color(display-p3 0.3059 0.7059 0.2314)" },
            { role: "fixed", color: "#D1EB95", wideGamut: "color(display-p3 0.8196 0.9216 0.5843)" },
            { role: "fixed", color: "#79E96D", wideGamut: "color(display-p3 0.4745 0.9137 0.4275)" },
            { role: "fixed", color: "#D0EB76", wideGamut: "color(display-p3 0.8157 0.9216 0.4627)" },
            { role: "fixed", color: "#20A85E", wideGamut: "color(display-p3 0.1255 0.6588 0.3686)" },
            { role: "fixed", color: "#09442A", wideGamut: "color(display-p3 0.0353 0.2667 0.1647)" },
            { role: "fixed", color: "#98F0B0", wideGamut: "color(display-p3 0.5961 0.9412 0.6902)" },
            { role: "fixed", color: "#084A13" },
            { role: "fixed", color: "#72CC61" },
            { role: "fixed", color: "#C0E075" },
            { role: "fixed", color: "#33A662" },
          ],
        },
        optical: {
          shape: "non-circular",
          bounds: { x: 1.666504, y: 2.5, width: 14.583496, height: 15 },
          center: { x: 8.958252, y: 10 },
          insets: { top: 2.5, right: 3.75, bottom: 2.5, left: 1.666504 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 8.958252, y: 10 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M3.75 7.29688c0-1.04688 0.84375-1.875 1.875-1.875h10.625v10.82812c0 0.6875-0.5625 1.25-1.25 1.25h-8.75c-1.375 0-2.5-1.125-2.5-2.5v-7.70312z" fill="url(#',
          'paint0_radial_44356_12456)"/> <path d="M3.75 7.29688c0-1.04688 0.84375-1.875 1.875-1.875h10.625v10.82812c0 0.6875-0.5625 1.25-1.25 1.25h-8.75c-1.375 0-2.5-1.125-2.5-2.5v-7.70312z" fill="url(#',
          'paint1_radial_44356_12456)" fill-opacity="0.7"/> <path d="M3.75 9.375c0-1.03125 0.84375-1.875 1.875-1.875h5.625c-0.6875 0-1.25 0.5625-1.25 1.25v2.5c0 0.6875-0.5625 1.25-1.25 1.25h-2.5c-1.375 0-2.5 1.125-2.5 2.5v-5.625z" fill="url(#',
          'paint2_linear_44356_12456)"/> <path d="M3.75 9.375c0-1.03125 0.84375-1.875 1.875-1.875h5.625c-0.6875 0-1.25 0.5625-1.25 1.25v2.5c0 0.6875-0.5625 1.25-1.25 1.25h-2.5c-1.375 0-2.5 1.125-2.5 2.5v-5.625z" fill="url(#',
          'paint3_linear_44356_12456)" fill-opacity="0.3"/> <path d="M3.75 5c0-1.375 1.125-2.5 2.5-2.5h5v5h-5c-1.375 0-2.5 1.125-2.5 2.5v-5z" fill="url(#',
          'paint4_linear_44356_12456)"/> <path d="M3.75 5c0-1.375 1.125-2.5 2.5-2.5h5v5h-5c-1.375 0-2.5 1.125-2.5 2.5v-5z" fill="url(#',
          'paint5_radial_44356_12456)"/> <path d="M3.75 5c0-1.375 1.125-2.5 2.5-2.5h5v5h-5c-1.375 0-2.5 1.125-2.5 2.5v-5z" fill="url(#',
          'paint6_linear_44356_12456)"/> <path d="M11.25 2.5h3.75c0.6875 0 1.25 0.5625 1.25 1.25v2.5c0 0.6875-0.5625 1.25-1.25 1.25h-3.75c-0.6875 0-1.25-0.5625-1.25-1.25v-2.5c0-0.6875 0.5625-1.25 1.25-1.25z" fill="url(#',
          'paint7_radial_44356_12456)"/> <path d="M6.98438 9.57813h-3.96875c-0.75 0-1.34375 0.60937-1.34375 1.35937v3.95313c0 0.75 0.59375 1.35937 1.34375 1.35937h3.96875c0.75 0 1.34375-0.60937 1.34375-1.35937v-3.95313c0-0.75-0.59375-1.35937-1.34375-1.35937z" fill="url(#',
          'paint8_radial_44356_12456)"/> <path d="M6.98438 9.57813h-3.96875c-0.75 0-1.34375 0.60937-1.34375 1.35937v3.95313c0 0.75 0.59375 1.35937 1.34375 1.35937h3.96875c0.75 0 1.34375-0.60937 1.34375-1.35937v-3.95313c0-0.75-0.59375-1.35937-1.34375-1.35937z" fill="url(#',
          'paint9_radial_44356_12456)" fill-opacity="0.3"/> <path d="M6.75 14.82813h-1.03125l-0.64062-1.21875c-0.01563-0.04688-0.04688-0.07813-0.04688-0.10938-0.01562-0.01562-0.03125-0.04687-0.04687-0.07812h0c-0.01563 0.03125-0.03125 0.07812-0.04688 0.09375-0.01562 0.03125-0.03125 0.0625-0.04687 0.10937l-0.67188 1.20313h-0.96875l1.15625-1.92188-1.07812-1.89062h1.01562l0.57813 1.07812c0.01562 0.04688 0.03125 0.07813 0.04687 0.125 0.01563 0.03125 0.04688 0.0625 0.0625 0.10938h0c0.03125-0.04688 0.04688-0.09375 0.0625-0.125 0.01563-0.03125 0.03125-0.0625 0.0625-0.125l0.59375-1.0625h0.96875l-1.09375 1.875 1.125 1.9375z" fill="white"/> <defs> <radialGradient id="',
          'paint0_radial_44356_12456" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(16.25 18.5068) rotate(-133.549) scale(17.1348 13.2951)"> <stop offset="0.0647233" stop-color="#379539"/> <stop offset="0.422149" stop-color="#297C2D"/> <stop offset="0.703448" stop-color="#15561C"/> </radialGradient> <radialGradient id="',
          'paint1_radial_44356_12456" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(7.56946 9.77992) rotate(-135.971) scale(6.94212 5.37108)"> <stop stop-color="#073B10"/> <stop offset="0.992234" stop-color="#084A13" stop-opacity="0"/> </radialGradient> <linearGradient id="',
          'paint2_linear_44356_12456" x1="3.75" y1="11.25" x2="9.49367" y2="11.25" gradientUnits="userSpaceOnUse"> <stop stop-color="#52D17C"/> <stop offset="0.328512" stop-color="#4AA647"/> </linearGradient> <linearGradient id="',
          'paint3_linear_44356_12456" x1="9.375" y1="7.5" x2="9.375" y2="12.7095" gradientUnits="userSpaceOnUse"> <stop stop-color="#29852F"/> <stop offset="0.499968" stop-color="#4AA647" stop-opacity="0"/> </linearGradient> <linearGradient id="',
          'paint4_linear_44356_12456" x1="4.02625" y1="8.57896" x2="10.956" y2="2.56868" gradientUnits="userSpaceOnUse"> <stop stop-color="#66D052"/> <stop offset="1" stop-color="#85E972"/> </linearGradient> <radialGradient id="',
          'paint5_radial_44356_12456" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(10.98 5.69308) rotate(180) scale(3.75785 7.95583)"> <stop offset="0.292495" stop-color="#4EB43B"/> <stop offset="1" stop-color="#72CC61" stop-opacity="0"/> </radialGradient> <linearGradient id="',
          'paint6_linear_44356_12456" x1="7.13112" y1="5.99679" x2="3.75" y2="5.99679" gradientUnits="userSpaceOnUse"> <stop offset="0.183694" stop-color="#C0E075" stop-opacity="0"/> <stop offset="1" stop-color="#D1EB95"/> </linearGradient> <radialGradient id="',
          'paint7_radial_44356_12456" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(17.0462 8.19975) rotate(-141.03) scale(9.06292 9.03767)"> <stop offset="0.439983" stop-color="#79E96D"/> <stop offset="1" stop-color="#D0EB76"/> </radialGradient> <radialGradient id="',
          'paint8_radial_44356_12456" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(1.6665 9.5835) rotate(45) scale(9.42808 26.8392)"> <stop stop-color="#20A85E"/> <stop offset="0.94375" stop-color="#09442A"/> </radialGradient> <radialGradient id="',
          'paint9_radial_44356_12456" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(4.99984 13.5835) rotate(90) scale(4.66667 5.375)"> <stop offset="0.580357" stop-color="#33A662" stop-opacity="0"/> <stop offset="0.973806" stop-color="#98F0B0"/> </radialGradient> </defs>',
        ],
      })
    var tY = r("SPnB"),
      tJ = r("Ot7V"),
      t0 = r("Yrxg"),
      t1 = r("X6Vn"),
      t5 = r("j6Ud"),
      t2 = r("GaA7"),
      t3 = r("NRR1"),
      t4 = r("TVwl"),
      t7 = r("E5y2"),
      t6 = r("m2t2"),
      t8 = r("hlkZ"),
      t9 = r("NnV7"),
      re = r("oOly"),
      rt = r("zgGI"),
      rr = r("CwT5")
    function ra(e) {
      let t = URL.parse(e)
      if (t?.origin !== "https://docs.google.com" || t.username || t.password) return null
      let r = /^\/spreadsheets\/(?:u\/\d+\/)?d\/([\w-]+)(?:\/|$)/.exec(t.pathname)?.[1]
      return r && "e" !== r ? `https://docs.google.com/spreadsheets/d/${r}/export?format=xlsx` : null
    }
    let rn = (0, ex.a)({
      name: "ms-excel-color-logo-regular-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 2.666504, y: 4, width: 23.333496, height: 24 },
        visualBounds: { x: 2.666504, y: 4, width: 23.333496, height: 24 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          { role: "fixed", color: "#FFFFFF", bounds: { x: 5.195313, y: 17.619141, width: 5.60791, height: 6.095215 } },
          { role: "fixed", color: "#379539", wideGamut: "color(display-p3 0.2157 0.5843 0.2235)" },
          { role: "fixed", color: "#297C2D", wideGamut: "color(display-p3 0.1608 0.4863 0.1765)" },
          { role: "fixed", color: "#15561C", wideGamut: "color(display-p3 0.0824 0.3373 0.1098)" },
          { role: "fixed", color: "#073B10", wideGamut: "color(display-p3 0.0275 0.2314 0.0627)" },
          { role: "fixed", color: "#52D17C", wideGamut: "color(display-p3 0.3216 0.8196 0.4863)" },
          { role: "fixed", color: "#4AA647", wideGamut: "color(display-p3 0.2902 0.6510 0.2784)" },
          { role: "fixed", color: "#29852F", wideGamut: "color(display-p3 0.1608 0.5216 0.1843)" },
          { role: "fixed", color: "#66D052", wideGamut: "color(display-p3 0.4000 0.8157 0.3216)" },
          { role: "fixed", color: "#85E972", wideGamut: "color(display-p3 0.5216 0.9137 0.4471)" },
          { role: "fixed", color: "#4EB43B", wideGamut: "color(display-p3 0.3059 0.7059 0.2314)" },
          { role: "fixed", color: "#D1EB95", wideGamut: "color(display-p3 0.8196 0.9216 0.5843)" },
          { role: "fixed", color: "#79E96D", wideGamut: "color(display-p3 0.4745 0.9137 0.4275)" },
          { role: "fixed", color: "#D0EB76", wideGamut: "color(display-p3 0.8157 0.9216 0.4627)" },
          { role: "fixed", color: "#20A85E", wideGamut: "color(display-p3 0.1255 0.6588 0.3686)" },
          { role: "fixed", color: "#09442A", wideGamut: "color(display-p3 0.0353 0.2667 0.1647)" },
          { role: "fixed", color: "#98F0B0", wideGamut: "color(display-p3 0.5961 0.9412 0.6902)" },
          { role: "fixed", color: "#084A13" },
          { role: "fixed", color: "#72CC61" },
          { role: "fixed", color: "#C0E075" },
          { role: "fixed", color: "#33A662" },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.666504, y: 4, width: 23.333496, height: 24 },
        center: { x: 14.333252, y: 16 },
        insets: { top: 4, right: 6, bottom: 4, left: 2.666504 },
        anchors: { frame: { x: 16, y: 16 }, ink: { x: 14.333252, y: 16 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6 11.675c0-1.675 1.35-3 3-3h17v17.325c0 1.1-0.9 2-2 2h-14c-2.2 0-4-1.8-4-4v-12.325z" fill="url(#',
        'paint0_radial_44356_12480)"/> <path d="M6 11.675c0-1.675 1.35-3 3-3h17v17.325c0 1.1-0.9 2-2 2h-14c-2.2 0-4-1.8-4-4v-12.325z" fill="url(#',
        'paint1_radial_44356_12480)" fill-opacity="0.7"/> <path d="M6 15c0-1.65 1.35-3 3-3h9c-1.1 0-2 0.9-2 2v4c0 1.1-0.9 2-2 2h-4c-2.2 0-4 1.8-4 4v-9z" fill="url(#',
        'paint2_linear_44356_12480)"/> <path d="M6 15c0-1.65 1.35-3 3-3h9c-1.1 0-2 0.9-2 2v4c0 1.1-0.9 2-2 2h-4c-2.2 0-4 1.8-4 4v-9z" fill="url(#',
        'paint3_linear_44356_12480)" fill-opacity="0.3"/> <path d="M6 8c0-2.2 1.8-4 4-4h8v8h-8c-2.2 0-4 1.8-4 4v-8z" fill="url(#',
        'paint4_linear_44356_12480)"/> <path d="M6 8c0-2.2 1.8-4 4-4h8v8h-8c-2.2 0-4 1.8-4 4v-8z" fill="url(#',
        'paint5_radial_44356_12480)"/> <path d="M6 8c0-2.2 1.8-4 4-4h8v8h-8c-2.2 0-4 1.8-4 4v-8z" fill="url(#',
        'paint6_linear_44356_12480)"/> <path d="M18 4h6c1.1 0 2 0.9 2 2v4c0 1.1-0.9 2-2 2h-6c-1.1 0-2-0.9-2-2v-4c0-1.1 0.9-2 2-2z" fill="url(#',
        'paint7_radial_44356_12480)"/> <path d="M11.175 15.325h-6.35c-1.2 0-2.15 0.975-2.15 2.175v6.325c0 1.2 0.95 2.175 2.15 2.175h6.35c1.2 0 2.15-0.975 2.15-2.175v-6.325c0-1.2-0.95-2.175-2.15-2.175z" fill="url(#',
        'paint8_radial_44356_12480)"/> <path d="M11.175 15.325h-6.35c-1.2 0-2.15 0.975-2.15 2.175v6.325c0 1.2 0.95 2.175 2.15 2.175h6.35c1.2 0 2.15-0.975 2.15-2.175v-6.325c0-1.2-0.95-2.175-2.15-2.175z" fill="url(#',
        'paint9_radial_44356_12480)" fill-opacity="0.3"/> <path d="M10.8 23.725h-1.65l-1.025-1.95c-0.025-0.075-0.075-0.125-0.075-0.175-0.025-0.025-0.05-0.075-0.075-0.125h0c-0.025 0.05-0.05 0.125-0.075 0.15-0.025 0.05-0.05 0.1-0.075 0.175l-1.075 1.925h-1.55l1.85-3.05-1.725-3.05h1.625l0.925 1.725c0.025 0.075 0.05 0.125 0.075 0.2 0.025 0.05 0.075 0.1 0.1 0.175h0c0.05-0.075 0.075-0.15 0.1-0.2 0.025-0.05 0.05-0.1 0.1-0.2l0.95-1.7h1.55l-1.75 3 1.8 3.1z" fill="white"/> <defs> <radialGradient id="',
        'paint0_radial_44356_12480" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(26 29.611) rotate(-133.549) scale(27.4157 21.2721)"> <stop offset="0.0647233" stop-color="#379539"/> <stop offset="0.422149" stop-color="#297C2D"/> <stop offset="0.703448" stop-color="#15561C"/> </radialGradient> <radialGradient id="',
        'paint1_radial_44356_12480" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(12.1111 15.648) rotate(-135.971) scale(11.1074 8.59373)"> <stop stop-color="#073B10"/> <stop offset="0.992234" stop-color="#084A13" stop-opacity="0"/> </radialGradient> <linearGradient id="',
        'paint2_linear_44356_12480" x1="6" y1="18" x2="15.1899" y2="18" gradientUnits="userSpaceOnUse"> <stop stop-color="#52D17C"/> <stop offset="0.328512" stop-color="#4AA647"/> </linearGradient> <linearGradient id="',
        'paint3_linear_44356_12480" x1="15" y1="12" x2="15" y2="20.3352" gradientUnits="userSpaceOnUse"> <stop stop-color="#29852F"/> <stop offset="0.499968" stop-color="#4AA647" stop-opacity="0"/> </linearGradient> <linearGradient id="',
        'paint4_linear_44356_12480" x1="6.44201" y1="13.7263" x2="17.5296" y2="4.10989" gradientUnits="userSpaceOnUse"> <stop stop-color="#66D052"/> <stop offset="1" stop-color="#85E972"/> </linearGradient> <radialGradient id="',
        'paint5_radial_44356_12480" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(17.568 9.10893) rotate(-180) scale(6.01255 12.7293)"> <stop offset="0.292495" stop-color="#4EB43B"/> <stop offset="1" stop-color="#72CC61" stop-opacity="0"/> </radialGradient> <linearGradient id="',
        'paint6_linear_44356_12480" x1="11.4098" y1="9.59487" x2="6" y2="9.59487" gradientUnits="userSpaceOnUse"> <stop offset="0.183694" stop-color="#C0E075" stop-opacity="0"/> <stop offset="1" stop-color="#D1EB95"/> </linearGradient> <radialGradient id="',
        'paint7_radial_44356_12480" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(27.2739 13.1196) rotate(-141.03) scale(14.5007 14.4603)"> <stop offset="0.439983" stop-color="#79E96D"/> <stop offset="1" stop-color="#D0EB76"/> </radialGradient> <radialGradient id="',
        'paint8_radial_44356_12480" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(2.6665 15.3335) rotate(45) scale(15.0849 42.9427)"> <stop stop-color="#20A85E"/> <stop offset="0.94375" stop-color="#09442A"/> </radialGradient> <radialGradient id="',
        'paint9_radial_44356_12480" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(7.99984 21.7335) rotate(90) scale(7.46667 8.6)"> <stop offset="0.580357" stop-color="#33A662" stop-opacity="0"/> <stop offset="0.973806" stop-color="#98F0B0"/> </radialGradient> </defs>',
      ],
    })
    var ro = r("bWX0")
    function rl(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        m,
        f,
        h,
        g,
        b,
        y,
        v,
        w,
        j,
        _,
        M,
        k,
        C,
        S = (0, n.c)(60),
        {
          source: E,
          error: A,
          busy: N,
          downloadFirst: F,
          onChange: T,
          onSubmit: z,
          onClose: D,
          onCloseAutoFocus: G,
        } = e,
        I = (0, x.A)(),
        R = (0, d.useId)(),
        B = "string" == typeof E ? E : "",
        O = N || "save" === A
      S[0] !== I
        ? ((t = I.formatMessage({ id: "pages.sheetImport.link", defaultMessage: "Paste a Google Sheets link" })),
          (S[0] = I),
          (S[1] = t))
        : (t = S[1])
      let U = t
      S[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, a.jsx)(L.A, { id: "pages.sheetImport.confirm", defaultMessage: "Import" })), (S[2] = r))
        : (r = S[2])
      let K = r
      if ("save" === A) {
        let e
        ;(S[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(L.A, { id: "pages.sheetImport.retry", defaultMessage: "Retry" })), (S[3] = e))
          : (e = S[3]),
          (K = e))
      } else if (F && B.trim()) {
        let e
        ;(S[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(L.A, { id: "pages.sheetImport.download", defaultMessage: "Download Excel copy" })),
            (S[4] = e))
          : (e = S[4]),
          (K = e))
      }
      ;(S[5] !== G ? ((o = { onCloseAutoFocus: G }), (S[5] = G), (S[6] = o)) : (o = S[6]),
        S[7] !== D
          ? ((l = (e) => {
              e || D()
            }),
            (S[7] = D),
            (S[8] = l))
          : (l = S[8]),
        S[9] !== z
          ? ((s = (e) => {
              ;(e.preventDefault(), z())
            }),
            (S[9] = z),
            (S[10] = s))
          : (s = S[10]),
        S[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(Z.L3, {
              className: "contents",
              children: (0, a.jsx)(L.A, { id: "pages.sheetImport.title", defaultMessage: "Import spreadsheet" }),
            })),
            (S[11] = i))
          : (i = S[11]),
        S[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)(Q.OO, {
              children: (0, a.jsx)(Q.c7, {
                title: i,
                subtitle: (0, a.jsx)(Z.rr, {
                  className: "contents",
                  children: (0, a.jsx)(L.A, {
                    id: "pages.sheetImport.description",
                    defaultMessage: "A copy will open as a new sheet",
                  }),
                }),
              }),
            })),
            (S[12] = c))
          : (c = S[12]))
      let $ = "string" == typeof E ? null : E.file
      ;(S[13] !== O || S[14] !== T || S[15] !== $
        ? ((u = (0, a.jsx)(rs, { file: $, locked: O, onChange: T })),
          (S[13] = O),
          (S[14] = T),
          (S[15] = $),
          (S[16] = u))
        : (u = S[16]),
        S[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, a.jsxs)("div", {
              className: "flex items-center gap-3 py-3 text-sm text-tertiary select-none",
              children: [
                (0, a.jsx)("span", { className: "h-px flex-1 bg-border" }),
                (0, a.jsx)(L.A, { id: "pages.sheetImport.or", defaultMessage: "or" }),
                (0, a.jsx)("span", { className: "h-px flex-1 bg-border" }),
              ],
            })),
            (S[17] = p))
          : (p = S[17]),
        S[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)(t0.d, { asset: tZ })), (S[18] = m))
          : (m = S[18]))
      let W = "link" === A || "download" === A
      return (
        S[19] !== T ? ((f = (e) => T(e.currentTarget.value)), (S[19] = T), (S[20] = f)) : (f = S[20]),
        S[21] !== R || S[22] !== B || S[23] !== O || S[24] !== U || S[25] !== W || S[26] !== f
          ? ((h = (0, a.jsx)(Y.pd, {
              variant: "onboarding",
              leadingControl: m,
              value: B,
              disabled: O,
              inputMode: "url",
              placeholder: U,
              "aria-label": U,
              "aria-describedby": R,
              "aria-invalid": W,
              onChange: f,
            })),
            (S[21] = R),
            (S[22] = B),
            (S[23] = O),
            (S[24] = U),
            (S[25] = W),
            (S[26] = f),
            (S[27] = h))
          : (h = S[27]),
        S[28] !== F || S[29] !== A
          ? ((g = A
              ? (0, a.jsx)("span", { role: "alert", className: "text-danger", children: (0, a.jsx)(L.A, { ...rd[A] }) })
              : (0, a.jsx)(ri, { downloadFirst: F })),
            (S[28] = F),
            (S[29] = A),
            (S[30] = g))
          : (g = S[30]),
        S[31] !== R || S[32] !== g
          ? ((b = (0, a.jsx)("div", { id: R, className: "mt-2 text-sm text-secondary", children: g })),
            (S[31] = R),
            (S[32] = g),
            (S[33] = b))
          : (b = S[33]),
        S[34] !== h || S[35] !== b || S[36] !== u
          ? ((y = (0, a.jsxs)(Q.OO, { spacing: "large", children: [u, p, h, b] })),
            (S[34] = h),
            (S[35] = b),
            (S[36] = u),
            (S[37] = y))
          : (y = S[37]),
        S[38] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, a.jsx)(L.A, { id: "pages.sheetImport.cancel", defaultMessage: "Cancel" })), (S[38] = v))
          : (v = S[38]),
        S[39] !== D
          ? ((w = (0, a.jsx)(P.$, { type: "button", color: "secondary", onClick: D, children: v })),
            (S[39] = D),
            (S[40] = w))
          : (w = S[40]),
        S[41] !== N || S[42] !== B || S[43] !== E
          ? ((j = N || ("string" == typeof E && !B.trim())), (S[41] = N), (S[42] = B), (S[43] = E), (S[44] = j))
          : (j = S[44]),
        S[45] !== N || S[46] !== K || S[47] !== j
          ? ((_ = (0, a.jsx)(P.$, { type: "submit", loading: N, disabled: j, children: K })),
            (S[45] = N),
            (S[46] = K),
            (S[47] = j),
            (S[48] = _))
          : (_ = S[48]),
        S[49] !== w || S[50] !== _
          ? ((M = (0, a.jsx)(Q.OO, { spacing: "large", children: (0, a.jsxs)(Q.Es, { children: [w, _] }) })),
            (S[49] = w),
            (S[50] = _),
            (S[51] = M))
          : (M = S[51]),
        S[52] !== y || S[53] !== M || S[54] !== s
          ? ((k = (0, a.jsxs)(Q.R4, { as: "form", size: "viewport", onSubmit: s, children: [c, y, M] })),
            (S[52] = y),
            (S[53] = M),
            (S[54] = s),
            (S[55] = k))
          : (k = S[55]),
        S[56] !== k || S[57] !== o || S[58] !== l
          ? ((C = (0, a.jsx)(Z.lG, { open: !0, size: "compact", contentProps: o, onOpenChange: l, children: k })),
            (S[56] = k),
            (S[57] = o),
            (S[58] = l),
            (S[59] = C))
          : (C = S[59]),
        C
      )
    }
    function rs(e) {
      let t,
        r,
        o,
        l,
        s,
        i,
        c,
        u,
        p,
        m,
        f,
        h,
        g,
        x,
        b,
        y = (0, n.c)(39),
        { file: w, locked: j, onChange: _ } = e,
        M = (0, d.useRef)(null),
        k = (0, d.useRef)(null),
        [C, S] = (0, d.useState)(!1)
      y[0] !== j || y[1] !== _
        ? ((t = function (e) {
            let t = e?.[0]
            if (!t || j) return
            let r = (0, ro.Zo)(t.name)
            1 !== e.length || ("xlsx" !== r && "csv" !== r && "tsv" !== r)
              ? _("", "file")
              : _({ file: t, extension: r })
          }),
          (y[0] = j),
          (y[1] = _),
          (y[2] = t))
        : (t = y[2])
      let E = t
      ;(y[3] !== j
        ? ((r = (e) => {
            ;(e.preventDefault(), !j && e.dataTransfer.types.includes("Files") && S(!0))
          }),
          (y[3] = j),
          (y[4] = r))
        : (r = y[4]),
        y[5] === Symbol.for("react.memo_cache_sentinel") ? ((o = () => S(!1)), (y[5] = o)) : (o = y[5]),
        y[6] !== E
          ? ((l = (e) => {
              ;(e.preventDefault(), e.stopPropagation(), S(!1), E(e.dataTransfer.files))
            }),
            (y[6] = E),
            (y[7] = l))
          : (l = y[7]),
        y[8] !== E
          ? ((s = (0, a.jsx)("input", {
              hidden: !0,
              type: "file",
              ref: M,
              accept: ".xlsx,.csv,.tsv",
              onChange: (e) => {
                ;(E(e.currentTarget.files), (e.currentTarget.value = ""))
              },
            })),
            (y[8] = E),
            (y[9] = s))
          : (s = y[9]))
      let A = !w
      return (
        y[10] !== C || y[11] !== w || y[12] !== A
          ? ((i = (0, O.A)(
              "flex w-full min-w-0 cursor-interaction items-center justify-center gap-3 rounded-2xl border border-dashed py-5 text-start outline-none select-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed",
              { "ps-4 pe-12": w, "px-4": A },
              C
                ? "border-ring bg-secondary-ghost-hover"
                : "border-primary-outline enabled:hover:bg-secondary-ghost-hover",
            )),
            (y[10] = C),
            (y[11] = w),
            (y[12] = A),
            (y[13] = i))
          : (i = y[13]),
        y[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = () => M.current?.click()), (u = (0, a.jsx)(t0.d, { asset: rn })), (y[14] = c), (y[15] = u))
          : ((c = y[14]), (u = y[15])),
        y[16] !== w
          ? ((p = w
              ? w.name
              : (0, a.jsx)(L.A, { id: "pages.sheetImport.choose", defaultMessage: "Choose a file or drop it here" })),
            (y[16] = w),
            (y[17] = p))
          : (p = y[17]),
        y[18] !== p
          ? ((m = (0, a.jsx)("span", { className: "truncate text-base font-medium text-default", children: p })),
            (y[18] = p),
            (y[19] = m))
          : (m = y[19]),
        y[20] !== w
          ? ((f = (0, a.jsx)("span", {
              className: "text-sm text-secondary",
              children: w
                ? (0, a.jsx)(L.A, { id: "pages.sheetImport.replace", defaultMessage: "Choose another file" })
                : (0, a.jsx)(L.A, { id: "pages.sheetImport.formats", defaultMessage: "Excel (.xlsx), CSV or TSV" }),
            })),
            (y[20] = w),
            (y[21] = f))
          : (f = y[21]),
        y[22] !== m || y[23] !== f
          ? ((h = (0, a.jsxs)("span", {
              className: "pointer-events-none flex min-w-0 flex-col gap-0.5",
              children: [m, f],
            })),
            (y[22] = m),
            (y[23] = f),
            (y[24] = h))
          : (h = y[24]),
        y[25] !== j || y[26] !== h || y[27] !== i
          ? ((g = (0, a.jsxs)("button", {
              ref: k,
              type: "button",
              className: i,
              disabled: j,
              onClick: c,
              children: [u, h],
            })),
            (y[25] = j),
            (y[26] = h),
            (y[27] = i),
            (y[28] = g))
          : (g = y[28]),
        y[29] !== w || y[30] !== j || y[31] !== _
          ? ((x =
              w &&
              (0, a.jsxs)(P.$, {
                type: "button",
                color: "ghostSecondary",
                size: "iconCircle",
                className: "absolute end-3 top-1/2 -translate-y-1/2",
                disabled: j,
                onClick: () => {
                  ;(_(""), k.current?.focus())
                },
                children: [
                  (0, a.jsx)(v.Gmf, {}),
                  (0, a.jsx)("span", {
                    className: "sr-only",
                    children: (0, a.jsx)(L.A, { id: "pages.sheetImport.remove", defaultMessage: "Remove file" }),
                  }),
                ],
              })),
            (y[29] = w),
            (y[30] = j),
            (y[31] = _),
            (y[32] = x))
          : (x = y[32]),
        y[33] !== g || y[34] !== x || y[35] !== r || y[36] !== l || y[37] !== s
          ? ((b = (0, a.jsxs)("div", {
              className: "relative",
              onDragOver: r,
              onDragLeave: o,
              onDrop: l,
              children: [s, g, x],
            })),
            (y[33] = g),
            (y[34] = x),
            (y[35] = r),
            (y[36] = l),
            (y[37] = s),
            (y[38] = b))
          : (b = y[38]),
        b
      )
    }
    function ri(e) {
      let t,
        r = (0, n.c)(2),
        { downloadFirst: o } = e
      return (
        r[0] !== o
          ? ((t = o
              ? (0, a.jsx)(L.A, {
                  id: "pages.sheetImport.downloadHint",
                  defaultMessage: "Download an Excel copy from Google Sheets, then drop it here to import it",
                })
              : (0, a.jsx)(L.A, {
                  id: "pages.sheetImport.hint",
                  defaultMessage: "Use a public link or upload an Excel copy of a private sheet",
                })),
            (r[0] = o),
            (r[1] = t))
          : (t = r[1]),
        t
      )
    }
    let rd = (0, ey.YK)({
      file: { id: "pages.sheetImport.fileError", defaultMessage: "Choose one Excel (.xlsx), CSV or TSV file" },
      link: {
        id: "pages.sheetImport.linkError",
        defaultMessage: "Paste a Google Sheets link that starts with https://docs.google.com/spreadsheets/",
      },
      download: {
        id: "pages.sheetImport.downloadError",
        defaultMessage: "Couldn\u2019t open this link. Try uploading an Excel copy instead.",
      },
      tooLarge: {
        id: "pages.sheetImport.tooLarge",
        defaultMessage: "This spreadsheet is too large to import. Try a smaller file.",
      },
      delimitedLimit: {
        id: "pages.sheetImport.delimitedLimit",
        defaultMessage: "This table is too large. Upload an Excel copy or try a smaller file.",
      },
      save: {
        id: "pages.sheetImport.saveError",
        defaultMessage: "Couldn\u2019t confirm the sheet was saved. Retry to check again.",
      },
      failed: {
        id: "pages.sheetImport.failed",
        defaultMessage: "Couldn\u2019t import this spreadsheet. Check the file and try again.",
      },
    })
    function rc() {
      let e,
        t,
        r,
        o,
        l,
        s,
        d = (0, n.c)(16),
        c = (0, i.gh)(t$.u),
        u = (0, i._U)(w.H6, "granola_workbook"),
        p = (0, i.Ul)(w._s),
        m = (0, i.Ul)(t3.DO),
        f = (0, i.Ul)(tY.chatGptAuthenticatedUserId$),
        h = (0, x.A)()
      if (!u || !p || !m || !f) return null
      d[0] !== h
        ? ((e = h.formatMessage({ id: "pages.sheetImport.open", defaultMessage: "Import" })), (d[0] = h), (d[1] = e))
        : (e = d[1])
      let g = e
      return (
        d[2] !== m || d[3] !== c || d[4] !== f
          ? ((t = (e) => {
              var t
              let r
              return (0, t1.qf)(c, ru, {
                accountId: m,
                userId: f,
                trigger:
                  ((r = (t = e.currentTarget).closest('[data-slot="popover-content"]')),
                  r?.id
                    ? (t.ownerDocument.querySelector(
                        `[data-viewer-header-overflow-trigger][aria-controls="${CSS.escape(r.id)}"]`,
                      ) ?? t)
                    : t),
              })
            }),
            (d[2] = m),
            (d[3] = c),
            (d[4] = f),
            (d[5] = t))
          : (t = d[5]),
        d[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, a.jsxs)("span", {
              className: "inline-flex items-center",
              children: [(0, a.jsx)(t0.d, { asset: tZ }), (0, a.jsx)(t0.d, { asset: tQ })],
            })),
            (d[6] = r))
          : (r = d[6]),
        d[7] !== g
          ? ((o = (0, a.jsx)("span", {
              "data-viewer-header-collapsible": !0,
              "data-viewer-compact-label": "content",
              "data-tooltip-visibility-target": !0,
              "data-tooltip-enablement-target": !0,
              children: g,
            })),
            (d[7] = g),
            (d[8] = o))
          : (o = d[8]),
        d[9] !== g || d[10] !== t || d[11] !== o
          ? ((l = (0, a.jsxs)(tH.DW, {
              "aria-label": g,
              "aria-haspopup": "dialog",
              "data-artifact-preserve-annotations": !0,
              onClick: t,
              children: [r, o],
            })),
            (d[9] = g),
            (d[10] = t),
            (d[11] = o),
            (d[12] = l))
          : (l = d[12]),
        d[13] !== g || d[14] !== l
          ? ((s = (0, a.jsx)(eg.m, { enabledWhen: "target-hidden", content: g, children: l })),
            (d[13] = g),
            (d[14] = l),
            (d[15] = s))
          : (s = d[15]),
        s
      )
    }
    function ru(e) {
      let t,
        o,
        l,
        s,
        c,
        u,
        p,
        m = (0, n.c)(21),
        { accountId: f, userId: h, trigger: g, onClose: b } = e,
        y = (0, i.gh)(t$.u),
        v = (0, x.A)(),
        [j, _] = (0, d.useState)(""),
        [M, k] = (0, d.useState)(null),
        [C, S] = (0, d.useState)(!1),
        E = (0, d.useRef)(null),
        A = (0, d.useRef)(null)
      ;(m[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => E.current?.abort()), (o = []), (m[0] = t), (m[1] = o))
        : ((t = m[0]), (o = m[1])),
        (0, d.useLayoutEffect)(t, o))
      let N = null == t2.appServices.httpFetch
      m[2] !== f || m[3] !== v || m[4] !== b || m[5] !== y || m[6] !== j || m[7] !== h
        ? ((l = function () {
            if (E.current) return void A.current?.()
            if (N && "string" == typeof j) {
              let e = ra(j.trim())
              e
                ? (0, tJ.E0)({ href: e, initiator: "external_link", openTarget: "external-browser" }) || k("download")
                : k("link")
              return
            }
            let e = new AbortController()
            E.current = e
            let t = (0, t8.hI)(y, f, h),
              a = AbortSignal.any([e.signal, t.signal])
            ;(k(null),
              S(!0),
              (async function (e, t, { fallbackTitle: a, ...n }) {
                try {
                  n.signal.throwIfAborted()
                  let o = await (async function (e, t) {
                    if ("string" == typeof e)
                      try {
                        return (
                          (await (async function (e, t) {
                            let r = ra(e)
                            if (null == r) return null
                            let a = await (0, re.D)(
                                { url: r, method: "GET", retry: "never", returnErrorResponse: !0 },
                                t,
                              ),
                              n = a.headers.get("content-type")?.split(";")[0]
                            if (!a.ok || "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" !== n)
                              throw (await a.body?.cancel(), Error("Google Sheets export unavailable"))
                            let o = Number(a.headers.get("content-length"))
                            if (o > t4.h) throw (await a.body?.cancel(), new t5.m(o))
                            let l = await (0, rt.A)(a, t4.h, t),
                              s = (0, rr.u)(a.headers.get("content-disposition"))
                            return {
                              bytes: new Uint8Array(await l.arrayBuffer()),
                              title: s?.replace(/\.xlsx$/i, "").trim() || void 0,
                            }
                          })(e.trim(), t)) ?? "link"
                        )
                      } catch (e) {
                        return e instanceof t5.m ? "tooLarge" : "download"
                      }
                    let { file: a, extension: n } = e,
                      o = a.name.slice(0, -(n.length + 1)).trim()
                    if ("xlsx" === n)
                      return a.size > t4.h ? "tooLarge" : { title: o, bytes: new Uint8Array(await a.arrayBuffer()) }
                    let { MAX_INLINE_CSV_PREVIEW_BYTES: l } = await r.e(770817).then(() => r("rAW3"))
                    if (a.size > l) return "delimitedLimit"
                    let { importDelimited: s } = await r.e(221652).then(() => r("e1Sp")),
                      i = new Uint8Array(await a.arrayBuffer())
                    t.throwIfAborted()
                    try {
                      return { title: o, bytes: await s(i, n) }
                    } catch (e) {
                      return e instanceof RangeError ? "delimitedLimit" : "failed"
                    }
                  })(t, n.signal)
                  if ((n.signal.throwIfAborted(), "string" == typeof o)) return o
                  let { uploadOfficeFile: l } = await Promise.all([r.e(615662), r.e(248356), r.e(81791)]).then(() =>
                    r("dIJ2"),
                  )
                  if (!e.get(w._s)) return "failed"
                  return (
                    (
                      await l(e, { ...n, bytes: o.bytes, path: "import.xlsx", title: o.title || a })
                    ).releaseNativeDocument(),
                    null
                  )
                } catch (e) {
                  return e instanceof t7.N ? "tooLarge" : "failed"
                }
              })(y, j, {
                accountId: f,
                userId: h,
                signal: a,
                fallbackTitle: v.formatMessage(t9.cl.untitledSpreadsheet),
                onSaveRetry: (e) => {
                  E.current && !a.aborted && ((A.current = e), k(e ? "save" : null), S(!e))
                },
                onPageCreated: (e) => {
                  ;(a.throwIfAborted(),
                    (E.current = null),
                    b(),
                    (0, t6.J1)(y, e, { state: { spaceSidebarAccountId: f } }))
                },
              }).then((r) => {
                if ((t.stop(), E.current && !e.signal.aborted)) {
                  if (((E.current = null), (A.current = null), t.signal.aborted)) return void b()
                  ;(S(!1), k(r))
                }
              }))
          }),
          (m[2] = f),
          (m[3] = v),
          (m[4] = b),
          (m[5] = y),
          (m[6] = j),
          (m[7] = h),
          (m[8] = l))
        : (l = m[8])
      let F = l
      return (
        m[9] !== g
          ? ((s = (e) => {
              g.isConnected && (e.preventDefault(), g.focus())
            }),
            (m[9] = g),
            (m[10] = s))
          : (s = m[10]),
        m[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (e, t) => {
              ;(_(e), k(t ?? null))
            }),
            (m[11] = c))
          : (c = m[11]),
        m[12] !== b
          ? ((u = () => {
              ;(E.current?.abort(), b())
            }),
            (m[12] = b),
            (m[13] = u))
          : (u = m[13]),
        m[14] !== C || m[15] !== M || m[16] !== j || m[17] !== F || m[18] !== s || m[19] !== u
          ? ((p = (0, a.jsx)(rl, {
              onCloseAutoFocus: s,
              source: j,
              error: M,
              busy: C,
              downloadFirst: N,
              onChange: c,
              onSubmit: F,
              onClose: u,
            })),
            (m[14] = C),
            (m[15] = M),
            (m[16] = j),
            (m[17] = F),
            (m[18] = s),
            (m[19] = u),
            (m[20] = p))
          : (p = m[20]),
        p
      )
    }
    var rp = r("Bpau")
    let rm = s.Workbook.fromPartial({})
    function rf(e) {
      let t,
        r,
        s,
        p,
        m,
        f,
        g,
        x,
        b,
        y,
        v,
        w = (0, n.c)(38),
        {
          renderHeaderObserver: j,
          renderArtifactHeader: _,
          onControllerReady: k,
          onClose: C,
          viewOnly: S,
          fileActionPageId: E,
          ...A
        } = e,
        N = void 0 !== S && S,
        F = (0, i.gh)(t$.u)
      w[0] !== F
        ? ((t = () => {
            let e = F.get(c.T$)
            return {
              enabled: () => e.canLog?.() === !0,
              beforePageHide: e.beforePageHide,
              report(t, r, a) {
                let n = { input_kind: t, sampling_mode: "all" }
                ;(e.count("codex_pages", "sheet_cell_input", { ...n, stage: r }),
                  "drawn" === r && null != a && (0, tL.tj)(e, "sheet_cell_input_to_visible_draw_ms", a, n))
              },
            }
          }),
          (w[0] = F),
          (w[1] = t))
        : (t = w[1])
      let T = t
      w[2] !== F ? ((r = (e) => (0, tP.Y)(F, e, "sheet")), (w[2] = F), (w[3] = r)) : (r = w[3])
      let z = r
      w[4] !== N ? ((s = (0, tU.kI)(N)), (w[4] = N), (w[5] = s)) : (s = w[5])
      let D = s,
        [G, I] = (0, d.useState)(null),
        R = (0, tq.R)(A.reviewTools, G, I),
        B = (0, d.useRef)(null),
        [O, U] = (0, d.useState)(!1),
        [L, P] = (0, d.useState)(null)
      w[6] !== O || w[7] !== A.artifactSearchEnabled || w[8] !== _
        ? ((p = (e, t, r) => {
            let { controls: n } = e,
              o = n.workbookEditing,
              l = (e) => (_ ? _(e, t) : (0, a.jsx)(tB.dl, { ...e, layout: "spreadsheet" }))
            return o
              ? (0, a.jsx)(tD, {
                  ...o,
                  editorElement: B,
                  menusHidden: O,
                  onToggleMenus: () => U(rh),
                  findEnabled: A.artifactSearchEnabled,
                  renderHeader: (t) =>
                    l({
                      ...e,
                      sheetMenusHidden: O,
                      sheetImportControl: (0, a.jsx)(rc, {}),
                      controls: {
                        ...n,
                        editingControls: (0, a.jsx)(h, { controller: o.controller }),
                        formatControl: null,
                      },
                      sheetToolbar: t,
                    }),
                  onOpenConditionalFormatting: r,
                  insert: n.editingControls,
                  fileMenu: t,
                })
              : l(e)
          }),
          (w[6] = O),
          (w[7] = A.artifactSearchEnabled),
          (w[8] = _),
          (w[9] = p))
        : (p = w[9])
      let K = p
      w[10] !== k
        ? ((m = (e, t) => {
            P(e)
            let r = k?.(e, t)
            return () => {
              ;(P((t) => (t === e ? null : t)), r?.())
            }
          }),
          (w[10] = k),
          (w[11] = m))
        : (m = w[11])
      let $ = (0, tW.K)(m)
      ;(w[12] !== D.collaboration
        ? ((f = (e) => (D.collaboration ? (0, a.jsx)(tX.e, { controls: e, editorElement: B }) : null)),
          (w[12] = D.collaboration),
          (w[13] = f))
        : (f = w[13]),
        w[14] !== R.usesCommentMode
          ? ((g = R.usesCommentMode ? (0, a.jsx)(u.I, { size: "leading" }) : void 0),
            (w[14] = R.usesCommentMode),
            (w[15] = g))
          : (g = w[15]),
        w[16] !== D.export ||
        w[17] !== E ||
        w[18] !== C ||
        w[19] !== A.title ||
        w[20] !== L ||
        w[21] !== j ||
        w[22] !== K ||
        w[23] !== R
          ? ((x = (e, t) =>
              D.export
                ? (0, a.jsx)(tK.s, {
                    documentType: "granola_workbook",
                    title: A.title ?? "",
                    children: (r) => {
                      let { title: n } = r
                      return (0, a.jsxs)(a.Fragment, {
                        children: [
                          j?.(e),
                          (0, a.jsx)(tV.T, {
                            kind: "spreadsheet",
                            pageId: E,
                            renderHeader: (e, r) => K(e, r, t),
                            leadingActions: R.getLeadingActions(e),
                            editingGroupClassName: R.editingGroupClassName,
                            controls: e,
                            title: n,
                            exportReady: null != L,
                            exportFile: async (e) => {
                              if (null == L) throw Error("Spreadsheet editor is unavailable")
                              return L.exportFile({ format: "office" === e ? "xlsx" : e })
                            },
                          }),
                        ],
                      })
                    },
                  })
                : (0, a.jsx)(rp.K, { layout: "spreadsheet", controls: e, title: A.title ?? "", onClose: C })),
            (w[16] = D.export),
            (w[17] = E),
            (w[18] = C),
            (w[19] = A.title),
            (w[20] = L),
            (w[21] = j),
            (w[22] = K),
            (w[23] = R),
            (w[24] = x))
          : (x = w[24]),
        w[25] !== $ || w[26] !== A || w[27] !== R.reviewTools || w[28] !== f || w[29] !== g || w[30] !== x
          ? ((b = (0, a.jsx)("div", {
              ref: B,
              className: "h-full min-h-0",
              children: (0, a.jsx)(tR.WorkbookPanel, {
                ...A,
                reviewTools: R.reviewTools,
                InsertionControls: M,
                supportsExtendedChartTypes: !0,
                renderDrawingToolCommands: f,
                onControllerReady: $,
                headerEditingIcons: tO.Y,
                headerAnnotationIcon: g,
                initialWorkbookProto: rm,
                manualEditUiEnabled: A.isEditing,
                renderHeader: x,
                renderHeaderZoomControl: tH.HD,
              }),
            })),
            (w[25] = $),
            (w[26] = A),
            (w[27] = R.reviewTools),
            (w[28] = f),
            (w[29] = g),
            (w[30] = x),
            (w[31] = b))
          : (b = w[31]))
      let W = b
      return (
        w[32] !== W || w[33] !== T
          ? ((y = (0, a.jsx)(l.Z, { value: T, children: W })), (w[32] = W), (w[33] = T), (w[34] = y))
          : (y = w[34]),
        w[35] !== z || w[36] !== y
          ? ((v = (0, a.jsx)(o.a, { value: z, children: y })), (w[35] = z), (w[36] = y), (w[37] = v))
          : (v = w[37]),
        v
      )
    }
    function rh(e) {
      return !e
    }
  },
  CwT5(e, t, r) {
    function a(e) {
      if (0 === e.trim().length || "." === e || ".." === e || e.includes("/") || e.includes("\\")) return !1
      for (let t of e) {
        let e = t.charCodeAt(0)
        if (e <= 31 || 127 === e) return !1
      }
      return !0
    }
    r.d(
      t,
      {},
      {
        u: function (e) {
          if (!e) return null
          let t = new Map()
          for (let r of e.matchAll(/(?:^|;)\s*([^=\s;]+)\s*=\s*(?:"((?:\\.|[^"\\])*)"|([^;]*))/g)) {
            let e = r[1]?.toLowerCase()
            if ("filename" !== e && "filename*" !== e) continue
            let a = r[2],
              n = void 0 === a ? (r[3]?.trim() ?? "") : a.replace(/\\"/g, '"')
            t.has(e) || t.set(e, n)
          }
          let r = t.get("filename*"),
            n = r?.match(/^utf-8'[^']*'(.*)$/i)?.[1]
          if (n)
            try {
              let e = decodeURIComponent(n)
              if (a(e)) return e
            } catch {}
          let o = t.get("filename")
          return o && a(o) ? o : null
        },
      },
    )
  },
  eM0P(e, t, r) {
    let a = (0, r("xvF4").a)({
      name: "arrow-right-lg-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.599609, y: 2.099609, width: 8.696777, height: 7.800781 },
        visualBounds: { x: 1.599609, y: 2.099609, width: 8.696777, height: 7.800781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.599609, y: 2.099609, width: 8.696777, height: 7.800781 },
        center: { x: 5.947998, y: 5.999999 },
        insets: { top: 2.099609, right: 1.703614, bottom: 2.09961, left: 1.599609 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 5.947998, y: 5.999999 }, foreground: { x: 5.947998, y: 5.999999 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.215625 2.2125c0.159375-0.15 0.4125-0.15 0.571875 0l3.31875 3.328125 0.084375 0.103125c0.140625 0.215625 0.140625 0.496875 0 0.7125l-0.084375 0.103125-3.31875 3.328125c-0.159375 0.15-0.4125 0.15-0.571875 0-0.159375-0.159375-0.159375-0.4125 0-0.571875l2.821875-2.8125h-7.040625c-0.215625 0-0.39375-0.178125-0.39375-0.403125 0-0.225 0.178125-0.403125 0.39375-0.403125h7.040625l-2.821875-2.8125c-0.159375-0.159375-0.159375-0.4125 0-0.571875z" fill="currentColor"/>',
      ],
    })
    r.d(t, {}, { G: a })
  },
  ZqXf(e, t, r) {
    let a = (0, r("xvF4").a)({
      name: "plus-md-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.599609, y: 1.599609, width: 8.800781, height: 8.800781 },
        visualBounds: { x: 1.599609, y: 1.599609, width: 8.800781, height: 8.800781 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.599609, y: 1.599609, width: 8.800781, height: 8.800781 },
        center: { x: 6, y: 6 },
        insets: { top: 1.599609, right: 1.59961, bottom: 1.59961, left: 1.599609 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6, y: 6 }, foreground: { x: 6, y: 6 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6 1.603125c0.225 0 0.403125 0.178125 0.403125 0.39375v3.6h3.6c0.215625 0 0.39375 0.178125 0.39375 0.403125 0 0.225-0.178125 0.403125-0.39375 0.403125h-3.6v3.6c0 0.215625-0.178125 0.39375-0.403125 0.39375-0.225 0-0.403125-0.178125-0.403125-0.39375v-3.6h-3.6c-0.215625 0-0.39375-0.178125-0.39375-0.403125 0-0.225 0.178125-0.403125 0.39375-0.403125h3.6v-3.6c0-0.215625 0.178125-0.39375 0.403125-0.39375z" fill="currentColor"/>',
      ],
    })
    r.d(t, {}, { f: a })
  },
  XB5P(e, t, r) {
    let a = (0, r("xvF4").a)({
      name: "text-bold-sm-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 4.740234, y: 3.859375, width: 6.520508, height: 8.28125 },
        visualBounds: { x: 4.740234, y: 3.859375, width: 6.520508, height: 8.28125 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 4.740234, y: 3.859375, width: 6.520508, height: 8.28125 },
        center: { x: 8.000488, y: 8 },
        insets: { top: 3.859375, right: 4.739258, bottom: 3.859375, left: 4.740234 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000488, y: 8 }, foreground: { x: 8.000488, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M8.35 3.8625c0.7875 0 1.4125 0.2 1.8375 0.55 0.425 0.3375 0.6625 0.8375 0.6625 1.4625 0 0.875-0.65 1.6875-1.5125 1.825l-0.0875 0.0125v0.0875l0.1 0c1.1125 0.0875 1.9125 0.95 1.9125 2.0125 0 0.725-0.275 1.3-0.7625 1.7-0.475 0.4-1.1875 0.625-2.0875 0.625h-2.875c-0.2625 0-0.4625-0.075-0.5875-0.2125-0.1375-0.1375-0.2125-0.3375-0.2125-0.6125v-6.625c0-0.275 0.075-0.475 0.2125-0.6125 0.125-0.1375 0.325-0.2125 0.5875-0.2125h2.8125zM6.325 11.0125h1.6375c0.525 0 0.95-0.1 1.2375-0.3375 0.2875-0.225 0.4375-0.575 0.4375-1 0-0.425-0.15-0.7625-0.45-0.9875-0.3-0.225-0.7375-0.3375-1.275-0.3375h-1.5875v2.6625zM6.325 7.3875h1.375c0.4875 0 0.8875-0.1125 1.175-0.325 0.275-0.2125 0.425-0.525 0.425-0.9125 0-0.3625-0.125-0.6625-0.375-0.8625-0.25-0.2-0.6-0.3-1.0375-0.3h-1.5625v2.4z" fill="currentColor"/>',
      ],
    })
    r.d(t, {}, { a: a })
  },
}
//# sourceMappingURL=879792.e6235dcd17.js.map
