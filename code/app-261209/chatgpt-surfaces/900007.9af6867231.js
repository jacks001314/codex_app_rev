export const __rspack_esm_ids = [900007]
export const __webpack_modules__ = {
  FROa(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      o = n("on57"),
      l = n("AApV"),
      s = n("Uokk"),
      c = n("wD9O"),
      i = n("fUne"),
      d = n("mUDD"),
      u = n("bVeK")
    function p(e) {
      let t,
        n,
        o,
        l,
        d = (0, r.c)(10),
        { children: p, open: m, onOpenChange: g, style: f } = e,
        _ = (0, c.dz)(),
        y = `min(22rem, calc((100dvw - 2rem) / ${_}))`
      return (
        d[0] !== f || d[1] !== y
          ? ((t = { "aria-describedby": void 0, style: { maxWidth: y, ...f } }), (d[0] = f), (d[1] = y), (d[2] = t))
          : (t = d[2]),
        d[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(u.n0N, { className: "text-codex-icon" })), (d[3] = n))
          : (n = d[3]),
        d[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsxs)(i.HM, {
              autoFocus: !0,
              className:
                "absolute end-6 top-6 flex size-9 cursor-interaction items-center justify-center rounded-full bg-(--app-color-background-elevated-tertiary-opaque) leading-none no-drag hover:bg-secondary-ghost-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
              onClick: h,
              children: [
                n,
                (0, a.jsx)("span", {
                  className: "sr-only",
                  children: (0, a.jsx)(s.A, { id: "codex.dialog.closeButton", defaultMessage: "Close dialog" }),
                }),
              ],
            })),
            (d[4] = o))
          : (o = d[4]),
        d[5] !== p || d[6] !== g || d[7] !== m || d[8] !== t
          ? ((l = (0, a.jsxs)(i.lG, {
              open: m,
              onOpenChange: g,
              showDialogClose: !1,
              contentProps: t,
              children: [p, o],
            })),
            (d[5] = p),
            (d[6] = g),
            (d[7] = m),
            (d[8] = t),
            (d[9] = l))
          : (l = d[9]),
        l
      )
    }
    function h(e) {
      return e.stopPropagation()
    }
    n.d(
      t,
      {},
      {
        At: "min(720px, calc(100vh - 2rem))",
        YM: function (e) {
          let t,
            n,
            s,
            i,
            d,
            u = (0, r.c)(17),
            { children: h, loading: m, onOpenChange: g } = e,
            [f, _] = (0, l.useState)(null),
            y = (0, c.dz)()
          ;(u[0] !== f || u[1] !== y
            ? ((t = null == f ? void 0 : { height: `min(${f}px, calc((100dvh - 2rem) / ${y}))` }),
              (u[0] = f),
              (u[1] = y),
              (u[2] = t))
            : (t = u[2]),
            u[3] !== f || u[4] !== m
              ? ((n = (e) => {
                  !m && null == f && null != e && e.offsetHeight > 0 && _(e.offsetHeight)
                }),
                (u[3] = f),
                (u[4] = m),
                (u[5] = n))
              : (n = u[5]))
          let x = m || null != f,
            j = null != f
          return (
            u[6] !== x || u[7] !== j
              ? ((s = (0, o.A)({ "h-full": x, "overflow-y-auto": j })), (u[6] = x), (u[7] = j), (u[8] = s))
              : (s = u[8]),
            u[9] !== h || u[10] !== n || u[11] !== s
              ? ((i = (0, a.jsx)("div", { ref: n, className: s, children: h })),
                (u[9] = h),
                (u[10] = n),
                (u[11] = s),
                (u[12] = i))
              : (i = u[12]),
            u[13] !== g || u[14] !== t || u[15] !== i
              ? ((d = (0, a.jsx)(p, { open: !0, onOpenChange: g, style: t, children: i })),
                (u[13] = g),
                (u[14] = t),
                (u[15] = i),
                (u[16] = d))
              : (d = u[16]),
            d
          )
        },
        ns: p,
        sg: function (e) {
          let t,
            n,
            o,
            l = (0, r.c)(9)
          return (
            l[0] !== e.icon
              ? ((t = (0, a.jsx)("span", {
                  className:
                    "relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-[calc(var(--spacing)*5)] border border-subtle bg-surface shadow-sm",
                  children: e.icon,
                })),
                (l[0] = e.icon),
                (l[1] = t))
              : (t = l[1]),
            l[2] !== e.subtitle || l[3] !== e.subtitleClassName || l[4] !== e.title
              ? ((n = (0, a.jsx)(d.c7, {
                  className: "w-full",
                  title: e.title,
                  titleSize: "base",
                  titleClassName: "text-lg leading-6.5",
                  subtitle: e.subtitle,
                  subtitleSize: "sm",
                  subtitleTone: "secondary",
                  subtitleClassName: e.subtitleClassName,
                })),
                (l[2] = e.subtitle),
                (l[3] = e.subtitleClassName),
                (l[4] = e.title),
                (l[5] = n))
              : (n = l[5]),
            l[6] !== t || l[7] !== n
              ? ((o = (0, a.jsxs)("div", {
                  className: "flex w-full flex-col items-center gap-4 text-center select-none",
                  children: [t, n],
                })),
                (l[6] = t),
                (l[7] = n),
                (l[8] = o))
              : (o = l[8]),
            o
          )
        },
      },
    )
  },
  TC6X(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      o = n("Uokk"),
      l = n("ygO2"),
      s = n("fUne"),
      c = n("mUDD"),
      i = n("FROa"),
      d = n("lmaZ")
    function u(e) {
      let t,
        n,
        i,
        u,
        p,
        h,
        m,
        g,
        f,
        _,
        y,
        x,
        j = (0, r.c)(27),
        { isPending: b, embedded: A, isFetching: I, onOpenChange: C, onRetry: T } = e,
        v = void 0 !== A && A,
        L = v ? "h2" : s.L3,
        P = v ? "p" : s.rr
      if (b) {
        let e
        return (j[0] !== v ? ((e = (0, a.jsx)(d.$, { embedded: v })), (j[0] = v), (j[1] = e)) : (e = j[1]), e)
      }
      return (
        j[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(o.A, {
              id: "beacons.connectApp.loadError.title",
              defaultMessage: "Couldn\u2019t load connector",
            })),
            (j[2] = t))
          : (t = j[2]),
        j[3] !== L ? ((n = (0, a.jsx)(L, { children: t })), (j[3] = L), (j[4] = n)) : (n = j[4]),
        j[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, a.jsx)(o.A, {
              id: "beacons.connectApp.loadError.description",
              defaultMessage: "Try again, or cancel and return to the previous page",
            })),
            (j[5] = i))
          : (i = j[5]),
        j[6] !== P ? ((u = (0, a.jsx)(P, { children: i })), (j[6] = P), (j[7] = u)) : (u = j[7]),
        j[8] !== n || j[9] !== u
          ? ((p = (0, a.jsx)(c.c7, { title: n, subtitle: u })), (j[8] = n), (j[9] = u), (j[10] = p))
          : (p = j[10]),
        j[11] !== C ? ((h = () => C(!1)), (j[11] = C), (j[12] = h)) : (h = j[12]),
        j[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, a.jsx)(o.A, { id: "beacons.connectApp.loadError.button.cancel", defaultMessage: "Cancel" })),
            (j[13] = m))
          : (m = j[13]),
        j[14] !== I || j[15] !== h
          ? ((g = (0, a.jsx)(l.$, { color: "secondary", disabled: I, onClick: h, type: "button", children: m })),
            (j[14] = I),
            (j[15] = h),
            (j[16] = g))
          : (g = j[16]),
        j[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, a.jsx)(o.A, { id: "beacons.connectApp.loadError.button.retry", defaultMessage: "Retry" })),
            (j[17] = f))
          : (f = j[17]),
        j[18] !== I || j[19] !== T
          ? ((_ = (0, a.jsx)(l.$, { color: "primary", loading: I, onClick: T, type: "button", children: f })),
            (j[18] = I),
            (j[19] = T),
            (j[20] = _))
          : (_ = j[20]),
        j[21] !== _ || j[22] !== g
          ? ((y = (0, a.jsxs)(c.Es, { children: [g, _] })), (j[21] = _), (j[22] = g), (j[23] = y))
          : (y = j[23]),
        j[24] !== y || j[25] !== p
          ? ((x = (0, a.jsxs)(c.R4, { className: "select-none", children: [p, y] })),
            (j[24] = y),
            (j[25] = p),
            (j[26] = x))
          : (x = j[26]),
        x
      )
    }
    n.d(
      t,
      {},
      {
        m: u,
        p: function (e) {
          let t,
            n,
            o = (0, r.c)(6)
          return (
            o[0] !== e ? ((t = (0, a.jsx)(u, { ...e })), (o[0] = e), (o[1] = t)) : (t = o[1]),
            o[2] !== e.isPending || o[3] !== e.onOpenChange || o[4] !== t
              ? ((n = (0, a.jsx)(i.YM, { loading: e.isPending, onOpenChange: e.onOpenChange, children: t })),
                (o[2] = e.isPending),
                (o[3] = e.onOpenChange),
                (o[4] = t),
                (o[5] = n))
              : (n = o[5]),
            n
          )
        },
      },
    )
  },
  Sx5O(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      o = n("ecE5"),
      l = n("TC6X")
    function s(e) {
      let t,
        n = (0, r.c)(2)
      return (n[0] !== e ? ((t = (0, a.jsx)(o.Z, { ...e, app: null })), (n[0] = e), (n[1] = t)) : (t = n[1]), t)
    }
    n.d(t, { B: () => s, p: () => l.p })
  },
  lmaZ(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      o = n("Uokk"),
      l = n("fUne"),
      s = n("mUDD"),
      c = n("X3K1")
    function i(e) {
      return (0, a.jsxs)(
        "div",
        {
          className: "flex flex-col gap-1 border-b border-default py-2.5 last:border-none",
          children: [
            (0, a.jsx)(c.X, { className: "w-1/2" }),
            (0, a.jsx)(c.P, { lines: 2, seed: `app-connect-description-${e}`, size: "sm" }),
          ],
        },
        e,
      )
    }
    n.d(
      t,
      {},
      {
        $: function (e) {
          let t,
            n,
            d,
            u,
            p,
            h,
            m,
            g,
            f,
            _,
            y = (0, r.c)(12),
            { embedded: x } = e,
            j = void 0 !== x && x ? "h2" : l.L3
          return (
            y[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)(o.A, { id: "beacons.connectApp.loading.title", defaultMessage: "Connect app" })),
                (y[0] = t))
              : (t = y[0]),
            y[1] !== j
              ? ((n = (0, a.jsx)(j, { className: "sr-only", children: t })), (y[1] = j), (y[2] = n))
              : (n = y[2]),
            y[3] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, a.jsx)("div", {
                  className: "sr-only",
                  role: "status",
                  children: (0, a.jsx)(o.A, {
                    id: "beacons.connectApp.loading.description",
                    defaultMessage: "Loading connection details\u2026",
                  }),
                })),
                (y[3] = d))
              : (d = y[3]),
            y[4] === Symbol.for("react.memo_cache_sentinel")
              ? ((u = (0, a.jsx)("div", {
                  className: "size-14 overflow-hidden rounded-xl",
                  children: (0, a.jsx)(c.X, { size: "fill" }),
                })),
                (y[4] = u))
              : (u = y[4]),
            y[5] === Symbol.for("react.memo_cache_sentinel")
              ? ((p = (0, a.jsxs)("span", {
                  className: "flex items-center gap-1",
                  children: [
                    (0, a.jsx)("span", { className: "size-1.5 rounded-full bg-border" }),
                    (0, a.jsx)("span", { className: "size-1.5 rounded-full bg-border" }),
                    (0, a.jsx)("span", { className: "size-1.5 rounded-full bg-border" }),
                  ],
                })),
                (y[5] = p))
              : (p = y[5]),
            y[6] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, a.jsxs)("div", {
                  className: "flex items-center gap-3",
                  children: [
                    u,
                    p,
                    (0, a.jsx)("div", {
                      className: "size-14 overflow-hidden rounded-xl",
                      children: (0, a.jsx)(c.X, { size: "fill" }),
                    }),
                  ],
                })),
                (y[6] = h))
              : (h = y[6]),
            y[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((m = (0, a.jsxs)("div", {
                  className: "flex shrink-0 flex-col items-center gap-4",
                  children: [
                    h,
                    (0, a.jsxs)("div", {
                      className: "flex w-full flex-col items-center gap-2",
                      children: [
                        (0, a.jsx)("div", { className: "h-6 w-1/2", children: (0, a.jsx)(c.X, { size: "fill" }) }),
                        (0, a.jsx)(c.X, { className: "w-1/3", size: "sm" }),
                      ],
                    }),
                  ],
                })),
                (y[7] = m))
              : (m = y[7]),
            y[8] === Symbol.for("react.memo_cache_sentinel")
              ? ((g = (0, a.jsx)("div", {
                  className: "min-h-0 overflow-hidden rounded-2xl border border-default px-4 py-2",
                  children: [0, 1, 2].map(i),
                })),
                (y[8] = g))
              : (g = y[8]),
            y[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((f = (0, a.jsxs)("div", {
                  className: "flex min-h-0 flex-1 flex-col gap-6",
                  "aria-hidden": !0,
                  children: [
                    m,
                    g,
                    (0, a.jsx)("div", {
                      className: "mt-auto h-9 shrink-0 overflow-hidden rounded-full",
                      children: (0, a.jsx)(c.X, { size: "fill" }),
                    }),
                  ],
                })),
                (y[9] = f))
              : (f = y[9]),
            y[10] !== n
              ? ((_ = (0, a.jsxs)(s.R4, {
                  className: "gap-6 overflow-hidden px-6 pt-8 pb-6 select-none",
                  size: "full",
                  children: [n, d, f],
                })),
                (y[10] = n),
                (y[11] = _))
              : (_ = y[11]),
            _
          )
        },
      },
    )
  },
  J4PR(e, t, n) {
    n.d(t, { ChatGptProjectAddSourcesDialog: () => eq })
    var a = n("alUj"),
      r = n("niyd"),
      o = n("EgHq")
    let l = (0, n("xvF4").a)({
      name: "text-frame-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 2.501709, y: 2.501465, width: 14.996094, height: 14.99707 },
        visualBounds: { x: 2.501709, y: 2.501465, width: 14.996094, height: 14.99707 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.501709, y: 2.501465, width: 14.996094, height: 14.99707 },
        center: { x: 9.999756, y: 10 },
        insets: { top: 2.501465, right: 2.502197, bottom: 2.501465, left: 2.501709 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 9.999756, y: 10 }, foreground: { x: 9.999756, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M3.17188 11.82813c0.35937 0 0.65625 0.3125 0.65625 0.67187v1.85938c0 1 0.8125 1.8125 1.8125 1.8125h1.85937c0.35938 0 0.67188 0.29687 0.67188 0.65625 0 0.375-0.3125 0.67187-0.67188 0.67187h-1.85937c-1.73438 0-3.14063-1.40625-3.14063-3.14062v-1.85938c0-0.35937 0.29688-0.67187 0.67188-0.67187z" fill="currentColor"/> <path d="M16.82813 11.82813c0.375 0 0.67187 0.3125 0.67187 0.67187v1.85938c0 1.73437-1.40625 3.14062-3.14062 3.14062h-1.85938c-0.375 0-0.67187-0.29687-0.67187-0.67187 0-0.35938 0.29687-0.65625 0.67187-0.65625h1.85938c1 0 1.8125-0.8125 1.8125-1.8125v-1.85938c0-0.35937 0.29687-0.67187 0.65625-0.67187z" fill="currentColor"/> <path d="M10.82813 11.04688c0.375 0 0.67187 0.29687 0.67187 0.65625 0 0.375-0.29687 0.67187-0.67187 0.67187h-3.75c-0.35938 0-0.65625-0.29687-0.65625-0.67187 0-0.35938 0.29687-0.65625 0.65625-0.65625h3.75z" fill="currentColor"/> <path d="M12.92188 7.625c0.35937 0 0.65625 0.29688 0.65625 0.67188 0 0.35937-0.29688 0.65625-0.65625 0.65625h-5.84375c-0.35938 0-0.65625-0.29688-0.65625-0.65625 0-0.375 0.29687-0.67188 0.65625-0.67188h5.84375z" fill="currentColor"/> <path d="M7.5 2.5c0.35938 0 0.67188 0.29688 0.67188 0.67188 0 0.35937-0.3125 0.65625-0.67188 0.65625h-1.85937c-1 0-1.8125 0.8125-1.8125 1.8125v1.85937c0 0.35938-0.29688 0.67188-0.65625 0.67188-0.375 0-0.67188-0.3125-0.67188-0.67188v-1.85937c0-1.73438 1.40625-3.14063 3.14063-3.14063h1.85937z" fill="currentColor"/> <path d="M14.35938 2.5c1.73437 0 3.14062 1.40625 3.14062 3.14063v1.85937c0 0.35938-0.29687 0.67188-0.67187 0.67188-0.35938 0-0.65625-0.3125-0.65625-0.67188v-1.85937c0-1-0.8125-1.8125-1.8125-1.8125h-1.85938c-0.375 0-0.67187-0.29688-0.67187-0.65625 0-0.375 0.29687-0.67188 0.67187-0.67188h1.85938z" fill="currentColor"/>',
      ],
    })
    var s = n("on57"),
      c = n("fo2r"),
      i = n("AApV"),
      d = n("ppHj"),
      u = n("VsZQ"),
      p = n("Uokk"),
      h = n("PFjh"),
      m = n("hOO0"),
      g = n("fUne"),
      f = n("mUDD"),
      _ = n("HOLv"),
      y = n("bVeK"),
      x = n("SGsN"),
      j = n("OWtl"),
      b = n("soaw"),
      A = n("d2r5"),
      I = n("AUdp"),
      C = n("x4uR"),
      T = n("nsbO"),
      v = n("PEzy"),
      L = n("JyQW"),
      P = n("N1y6"),
      R = n("Qj3r"),
      S = n("aIId"),
      E = n("H5Qk"),
      M = n("oo2L"),
      w = n("uc7r"),
      H = n("SPnB"),
      N = n("MM0V"),
      O = n("RNul"),
      F = n("yGJW"),
      D = n("rvFo"),
      k = n("eShZ"),
      U = n("xEXG")
    function G(e) {
      let t,
        n,
        o = (0, r.c)(7),
        { disabled: l, onSelect: s, icon: c, children: i } = e
      return (
        o[0] !== i ? ((t = (0, a.jsx)("span", { children: i })), (o[0] = i), (o[1] = t)) : (t = o[1]),
        o[2] !== l || o[3] !== c || o[4] !== s || o[5] !== t
          ? ((n = (0, a.jsxs)("button", {
              className:
                "flex min-h-11 w-full cursor-interaction flex-col items-center justify-center gap-2 rounded-xl bg-background-secondary-soft-alpha p-4 text-center text-xs font-medium text-secondary outline-none select-none focus-visible:ring-2 focus-visible:ring-ring enabled:hover:bg-secondary-ghost-hover enabled:active:bg-border disabled:cursor-not-allowed disabled:text-tertiary disabled:opacity-60",
              disabled: l,
              onClick: s,
              type: "button",
              children: [c, t],
            })),
            (o[2] = l),
            (o[3] = c),
            (o[4] = s),
            (o[5] = t),
            (o[6] = n))
          : (n = o[6]),
        n
      )
    }
    var B = n("MgGo")
    function Y(e) {
      let t,
        n,
        o,
        l,
        s,
        d,
        u,
        m = (0, r.c)(23),
        { projectId: g, disabled: f, onSelect: _ } = e,
        y = (0, c.gh)(j.u),
        x = (0, c.Ul)(T.Ry),
        b = (0, c._U)(T.ku, g),
        A = (0, c._U)(T.pg, g),
        I = (0, c.Ul)(H.chatGptAuthenticatedAccountId$),
        E = (0, c.Ul)(H.chatGptAuthenticatedUserId$),
        Y = (0, U.e)()
      m[0] !== I || m[1] !== g || m[2] !== E
        ? ((t = { mutationKey: ["chatgpt-project-create-connector-source", g, I, E] }),
          (m[0] = I),
          (m[1] = g),
          (m[2] = E),
          (m[3] = t))
        : (t = m[3])
      let K = (0, P.l)(t)
      m[4] !== I || m[5] !== E
        ? ((n = (0, w.dZ)({ accountId: I, userId: E, productSku: "CHATGPT_PROJECTS" })),
          (m[4] = I),
          (m[5] = E),
          (m[6] = n))
        : (n = m[6])
      let X = b.eligible && null != I && null != E
      m[7] !== n || m[8] !== X
        ? ((o = { ...n, enabled: X, staleTime: D.D.FIVE_MINUTES }), (m[7] = n), (m[8] = X), (m[9] = o))
        : (o = m[9])
      let { data: ee, isError: et, isFetching: en, refetch: ea } = (0, R.I)(o),
        er = x.flatMap(J)
      m[10] !== b.eligible || m[11] !== I || m[12] !== E
        ? ((l = (e) => ({
            ...(0, M.rJ)(e, { productSku: "CHATGPT_PROJECTS" }),
            enabled: b.eligible && null != I && null != E,
            retry: !1,
          })),
          (m[10] = b.eligible),
          (m[11] = I),
          (m[12] = E),
          (m[13] = l))
        : (l = m[13])
      let eo = (0, S.E)({ queries: er.map(l) })
      m[14] !== ee
        ? ((s = (e) => ({ ...e, connected: ee?.some((t) => e.connectorIds.includes(t.connector_id)) })),
          (m[14] = ee),
          (m[15] = s))
        : (s = m[15])
      let el = x
          .filter(
            (e) =>
              !e.connectorIds.every((e) => {
                let t = eo[er.indexOf(e)]
                return t?.isError && k.FetchError.hasStatus(t.error, 404)
              }),
          )
          .map(s),
        es = (0, i.useRef)(new Set())
      if (
        ((0, i.useEffect)(() => {
          let e = new Set(el.filter((e) => b.eligible && !1 === e.connected).map(W))
          for (let t of e)
            es.current.has(t) ||
              y.get(h.T$).count("default", "connectors_entry_point_shown", { referrer: "project_source_picker" })
          es.current = e
        }, [b.eligible, el, y]),
        !b.eligible || 0 === x.length)
      )
        return null
      let ec = null != A.limit && null != A.count && A.count + K >= A.limit,
        ei = el.some((e) => e.connectorIds.every((e) => eo[er.indexOf(e)]?.isError)),
        ed = et || A.isError || ei,
        eu =
          ed &&
          (0, a.jsx)("div", {
            className: "col-span-full",
            children: (0, a.jsx)(N.l, {
              content: (0, a.jsx)(p.A, {
                id: "chatgptProjectHome.connectors.loadFailed",
                defaultMessage: "Couldn't load connected apps",
              }),
              type: "warning",
              isPrimaryCtaDisabled: en || eo.some(Z),
              onPrimaryCtaClick: () => {
                Promise.all([ea(), ...eo.map(q), y.query.invalidate(C.jf, g), y.query.invalidate(B.kF, g)])
              },
              primaryCtaText: (0, a.jsx)(p.A, { id: "chatgptProjectHome.connectors.retry", defaultMessage: "Retry" }),
            }),
          })
      m[16] !== ec || m[17] !== A.limit
        ? ((d =
            ec &&
            (0, a.jsx)("div", {
              className: "col-span-full",
              children: (0, a.jsx)(N.l, {
                content: (0, a.jsx)(p.A, {
                  id: "chatgptProjectHome.connectors.limitReached",
                  defaultMessage:
                    "This project supports up to {limit, number} app sources. Remove a source to add another",
                  values: { limit: A.limit },
                }),
              }),
            })),
          (m[16] = ec),
          (m[17] = A.limit),
          (m[18] = d))
        : (d = m[18])
      let ep = el.map((e) => {
        let t = e.connectorIds.map((e) => eo[er.indexOf(e)]),
          n = t.flatMap(V),
          r = n.length > 0 && n.every(z),
          o = !0 === e.connected,
          l = null == ee || t.some($) || A.isPending,
          s = et || A.isError || 0 === n.length,
          c =
            "slack" === e.type
              ? (n.find((t) => t.id !== e.connectorId && "DISABLED_BY_ADMIN" !== t.status)?.id ?? e.connectorId)
              : e.connectorId,
          i = e.Icon
        return (0, a.jsx)(
          L.m,
          {
            content: r
              ? (0, a.jsx)(p.A, {
                  id: "chatgptProjectHome.connectors.disabledByAdmin",
                  defaultMessage: "Disabled by workspace admin",
                })
              : void 0,
            children: (0, a.jsx)("span", {
              children: (0, a.jsx)(G, {
                disabled: f || !b.canWrite || "allowed" !== Y || ec || l || s || r,
                icon:
                  l && !ed
                    ? (0, a.jsx)(O.y, { className: "size-5", as: "span" })
                    : (0, a.jsx)(i, { "aria-hidden": !0, className: "size-5" }),
                onSelect: () => {
                  ;((0, F.yy)(y, v.ti, {
                    projectId: g,
                    connectorType: e.type,
                    connectorState: o ? "connected" : "disconnected",
                    entrySurface: "source_picker",
                  }),
                    _(e.type, c, o))
                },
                children: (0, a.jsx)(p.A, { ...Q[e.type] }),
              }),
            }),
          },
          e.type,
        )
      })
      return (
        m[19] !== eu || m[20] !== d || m[21] !== ep
          ? ((u = (0, a.jsxs)(a.Fragment, { children: [eu, d, ep] })),
            (m[19] = eu),
            (m[20] = d),
            (m[21] = ep),
            (m[22] = u))
          : (u = m[22]),
        u
      )
    }
    function $(e) {
      return e?.isPending
    }
    function z(e) {
      return "DISABLED_BY_ADMIN" === e.status
    }
    function V(e) {
      return e?.data == null ? [] : [e.data]
    }
    function q(e) {
      return e.refetch()
    }
    function Z(e) {
      return e.isFetching
    }
    function W(e) {
      return e.type
    }
    function J(e) {
      return e.connectorIds
    }
    let Q = (0, E.YK)({
      google_drive: { id: "chatgptProjectHome.connectors.googleDrive", defaultMessage: "Google Drive" },
      linear: { id: "chatgptProjectHome.connectors.linear", defaultMessage: "Linear" },
      slack: { id: "chatgptProjectHome.connectors.slack", defaultMessage: "Slack" },
    })
    var K = n("To5n"),
      X = n("Sx5O"),
      ee = n("JAom"),
      et = n("ecE5"),
      en = n("kzV9")
    function ea(e) {
      let t,
        n,
        o,
        l,
        s,
        d,
        p,
        h,
        g,
        f,
        _,
        y,
        A,
        I,
        C,
        v = (0, r.c)(82),
        { connectorId: L, connectorType: P, projectId: S, originalUrl: E, onConnected: N, onClose: O } = e,
        F = (0, c.gh)(j.u),
        D = (0, u.A)(),
        k = (0, b.a)(),
        G = (0, K.zy)(),
        B = (0, c.Ul)(H.chatGptAuthenticatedAccountId$),
        Y = (0, c.Ul)(H.chatGptAuthenticatedUserId$),
        $ = (0, U.e)(),
        { clearPendingAppConnect: z, markAppConnectOAuthPending: V, openPendingAppConnectPopup: q } = (0, ee.ZN)(),
        [Z, W] = (0, i.useState)(!1),
        J = (0, i.useRef)(null),
        Q = (0, i.useRef)(null),
        ea = (0, i.useRef)(!1)
      ;(v[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = () => () => Q.current?.()), (n = []), (v[0] = t), (v[1] = n))
        : ((t = v[0]), (n = v[1])),
        (0, i.useEffect)(t, n),
        v[2] !== L ? ((o = (0, M.rJ)(L, { productSku: "CHATGPT_PROJECTS" })), (v[2] = L), (v[3] = o)) : (o = v[3]))
      let er = o,
        eo = null != B && null != Y
      v[4] !== er || v[5] !== eo
        ? ((l = { ...er, enabled: eo, staleTime: er.staleTime }), (v[4] = er), (v[5] = eo), (v[6] = l))
        : (l = v[6])
      let { data: el, isPending: es, isFetching: ec, refetch: ei } = (0, R.I)(l)
      v[7] !== B || v[8] !== Y
        ? ((s = (0, w.dZ)({ accountId: B, userId: Y, productSku: "CHATGPT_PROJECTS" })),
          (v[7] = B),
          (v[8] = Y),
          (v[9] = s))
        : (s = v[9])
      let ed = s
      v[10] !== L
        ? ((d = {
            connectorId: L,
            productSku: "CHATGPT_PROJECTS",
            oauthReferrer: "project_sources",
            oauthPresentation: "popup",
          }),
          (v[10] = L),
          (v[11] = d))
        : (d = v[11])
      let eu = d
      v[12] !== z || v[13] !== O
        ? ((p = () => {
            ;(Q.current?.(), null != J.current && z({ oauthState: J.current }), ea.current || O())
          }),
          (v[12] = z),
          (v[13] = O),
          (v[14] = p))
        : (p = v[14])
      let ep = p
      v[15] !== B || v[16] !== k || v[17] !== ed || v[18] !== N || v[19] !== F || v[20] !== Y
        ? ((h = async () => {
            ;(0, H.MI)(F, { accountId: B, userId: Y }) &&
              (await F.queryClient.invalidateQueries({ queryKey: ed.queryKey, refetchType: "all" }),
              k() && (0, H.MI)(F, { accountId: B, userId: Y }) && ((ea.current = !0), N()))
          }),
          (v[15] = B),
          (v[16] = k),
          (v[17] = ed),
          (v[18] = N),
          (v[19] = F),
          (v[20] = Y),
          (v[21] = h))
        : (h = v[21])
      let eh = h
      if (null == el) {
        let e, t, n
        return (
          v[22] !== ep
            ? ((e = (e) => {
                e || ep()
              }),
              (v[22] = ep),
              (v[23] = e))
            : (e = v[23]),
          v[24] !== ei
            ? ((t = () => {
                ei()
              }),
              (v[24] = ei),
              (v[25] = t))
            : (t = v[25]),
          v[26] !== ec || v[27] !== es || v[28] !== e || v[29] !== t
            ? ((n = (0, a.jsx)(X.p, { isPending: es, isFetching: ec, onOpenChange: e, onRetry: t })),
              (v[26] = ec),
              (v[27] = es),
              (v[28] = e),
              (v[29] = t),
              (v[30] = n))
            : (n = v[30]),
          n
        )
      }
      let em = el.logo_url_dark ?? null,
        eg = el.distribution_channel ?? null
      return (
        v[31] === Symbol.for("react.memo_cache_sentinel") ? ((g = []), (v[31] = g)) : (g = v[31]),
        v[32] !== el.description ||
        v[33] !== el.logo_url ||
        v[34] !== el.name ||
        v[35] !== L ||
        v[36] !== em ||
        v[37] !== eg
          ? ((f = {
              id: L,
              name: el.name,
              description: el.description,
              logoUrl: el.logo_url,
              logoUrlDark: em,
              distributionChannel: eg,
              appMetadata: null,
              branding: null,
              iconAssets: null,
              iconDarkAssets: null,
              installUrl: null,
              isAccessible: !1,
              isEnabled: !1,
              labels: null,
              pluginDisplayNames: g,
            }),
            (v[32] = el.description),
            (v[33] = el.logo_url),
            (v[34] = el.name),
            (v[35] = L),
            (v[36] = em),
            (v[37] = eg),
            (v[38] = f))
          : (f = v[38]),
        v[39] !== B || v[40] !== L || v[41] !== P || v[42] !== $ || v[43] !== S || v[44] !== F || v[45] !== Y
          ? ((_ = async () =>
              null != B &&
              null != Y &&
              (0, H.MI)(F, { accountId: B, userId: Y }) &&
              (0, en.ZC)(F.get(T.ku, S).canWrite, $) &&
              F.get(T.Ry).some((e) => e.type === P && e.connectorIds.some((e) => (0, m.$)(e) === (0, m.$)(L)))),
            (v[39] = B),
            (v[40] = L),
            (v[41] = P),
            (v[42] = $),
            (v[43] = S),
            (v[44] = F),
            (v[45] = Y),
            (v[46] = _))
          : (_ = v[46]),
        v[47] !== ep
          ? ((y = (e) => {
              e || ep()
            }),
            (v[47] = ep),
            (v[48] = y))
          : (y = v[48]),
        v[49] !== B ||
        v[50] !== L ||
        v[51] !== P ||
        v[52] !== G.hash ||
        v[53] !== G.pathname ||
        v[54] !== G.search ||
        v[55] !== E ||
        v[56] !== S ||
        v[57] !== Y
          ? ((A = () => {
              let e = {
                projectId: S,
                connectorId: L,
                connectorType: P,
                accountId: B,
                userId: Y,
                ...(null == E ? {} : { originalUrl: E }),
              }
              return {
                returnTo: `${G.pathname}${G.search}${G.hash}`,
                resumeTarget: {
                  kind: "return-to-location-state",
                  successState: { projectConnectorSource: { ...e, connected: !0 } },
                  failureState: { projectConnectorSource: { ...e, connected: !1 } },
                },
              }
            }),
            (v[49] = B),
            (v[50] = L),
            (v[51] = P),
            (v[52] = G.hash),
            (v[53] = G.pathname),
            (v[54] = G.search),
            (v[55] = E),
            (v[56] = S),
            (v[57] = Y),
            (v[58] = A))
          : (A = v[58]),
        v[59] !== B ||
        v[60] !== z ||
        v[61] !== L ||
        v[62] !== eh ||
        v[63] !== D ||
        v[64] !== G.hash ||
        v[65] !== G.pathname ||
        v[66] !== G.search ||
        v[67] !== V ||
        v[68] !== q ||
        v[69] !== eu ||
        v[70] !== F ||
        v[71] !== Y
          ? ((I = (e) => {
              if (null == B || null == Y || !(0, H.MI)(F, { accountId: B, userId: Y }))
                return void e.preopenedPopup?.close()
              let t = V({ ...e, appConnectOptions: eu, returnTo: `${G.pathname}${G.search}${G.hash}` })
              if (null == t) {
                ;(e.preopenedPopup?.close(),
                  F.get(x.Id).danger((0, M.S4)(D), {
                    errorAnalytics: { toastId: "projectConnector.oauthStartFailed" },
                  }))
                return
              }
              ;((J.current = t), W(!0))
            }),
            (v[59] = B),
            (v[60] = z),
            (v[61] = L),
            (v[62] = eh),
            (v[63] = D),
            (v[64] = G.hash),
            (v[65] = G.pathname),
            (v[66] = G.search),
            (v[67] = V),
            (v[68] = q),
            (v[69] = eu),
            (v[70] = F),
            (v[71] = Y),
            (v[72] = I))
          : (I = v[72]),
        v[73] !== eh ||
        v[74] !== Z ||
        v[75] !== eu ||
        v[76] !== f ||
        v[77] !== _ ||
        v[78] !== y ||
        v[79] !== A ||
        v[80] !== I
          ? ((C = (0, a.jsx)(et.Z, {
              allowBrowserFallback: !1,
              app: f,
              appConnectOptions: eu,
              beforeConnect: _,
              closeOnOAuthStarted: !1,
              isCompletingConnection: Z,
              postConnectSource: null,
              showConnectedToast: !1,
              waitForConnectedHandler: !0,
              onOpenChange: y,
              onConnected: eh,
              getOAuthResumeContext: A,
              onOAuthStarted: I,
            })),
            (v[73] = eh),
            (v[74] = Z),
            (v[75] = eu),
            (v[76] = f),
            (v[77] = _),
            (v[78] = y),
            (v[79] = A),
            (v[80] = I),
            (v[81] = C))
          : (C = v[81]),
        C
      )
    }
    var er = n("D015"),
      eo = n("wBBm"),
      el = n("ygO2"),
      es = n("zLIa"),
      ec = n("AOHi"),
      ei = n("Kwur"),
      ed = n("CNEJ")
    function eu(e) {
      let t,
        n,
        o,
        l,
        s,
        d,
        h,
        m,
        _,
        y,
        b,
        A,
        I,
        L,
        R,
        S,
        E,
        M,
        w,
        N,
        O,
        D,
        k,
        G,
        Y,
        $,
        z,
        V,
        q,
        Z,
        W,
        J,
        Q,
        K,
        X,
        ee,
        et = (0, r.c)(121),
        {
          connectorType: ea,
          disabled: eu,
          initialUrl: em,
          onBack: eg,
          onClose: ef,
          onCloseAutoFocus: e_,
          projectId: ey,
        } = e,
        ex = (0, c.gh)(j.u),
        ej = (0, u.A)(),
        eb = (0, i.useId)(),
        [eA, eI] = (0, i.useState)(void 0 === em ? "" : em),
        [eC, eT] = (0, i.useState)(!1),
        ev = (0, c.Ul)(H.chatGptAuthenticatedAccountId$),
        eL = (0, c.Ul)(H.chatGptAuthenticatedUserId$),
        eP = (0, c.Ul)(T.Ry),
        eR = (0, c._U)(T.ku, ey),
        eS = (0, c._U)(T.pg, ey),
        eE = (0, U.e)()
      et[0] !== ev || et[1] !== ey || et[2] !== eL
        ? ((t = ["chatgpt-project-create-connector-source", ey, ev, eL]),
          (et[0] = ev),
          (et[1] = ey),
          (et[2] = eL),
          (et[3] = t))
        : (t = et[3])
      let eM = t
      et[4] !== eM ? ((n = { mutationKey: eM }), (et[4] = eM), (et[5] = n)) : (n = et[5])
      let ew = (0, P.l)(n),
        eH = null != eS.limit && null != eS.count && eS.count + ew >= eS.limit
      et[6] !== eR ||
      et[7] !== ev ||
      et[8] !== ea ||
      et[9] !== eE ||
      et[10] !== eu ||
      et[11] !== eH ||
      et[12] !== eS.isError ||
      et[13] !== eS.isPending ||
      et[14] !== eP ||
      et[15] !== eL
        ? ((o =
            !eu &&
            null != ev &&
            null != eL &&
            eP.some((e) => e.type === ea) &&
            !eS.isPending &&
            !eS.isError &&
            !eH &&
            (0, en.ZC)(eR.canWrite, eE)),
          (et[6] = eR),
          (et[7] = ev),
          (et[8] = ea),
          (et[9] = eE),
          (et[10] = eu),
          (et[11] = eH),
          (et[12] = eS.isError),
          (et[13] = eS.isPending),
          (et[14] = eP),
          (et[15] = eL),
          (et[16] = o))
        : (o = et[16])
      let eN = o
      ;(et[17] !== ev || et[18] !== ey || et[19] !== ex || et[20] !== eL
        ? ((l = async (e) => {
            if (
              null == ev ||
              null == eL ||
              !(0, H.MI)(ex, { accountId: ev, userId: eL }) ||
              ex.get(C.jf, ey).data?.gizmo.current_user_permission?.can_write !== !0
            )
              throw Error("Project access changed before adding the source")
            return ei.Request.safePost("/projects/{project_id}/connector_scopes", {
              additionalHeaders: { "ChatGPT-Account-ID": ev },
              parameters: { path: { project_id: ey } },
              requestBody: e,
            })
          }),
          (et[17] = ev),
          (et[18] = ey),
          (et[19] = ex),
          (et[20] = eL),
          (et[21] = l))
        : (l = et[21]),
        et[22] !== ef
          ? ((s = () => {
              let e = performance.now()
              return (ef(), { startedAtMs: e })
            }),
            (et[22] = ef),
            (et[23] = s))
          : (s = et[23]),
        et[24] !== ev || et[25] !== ea || et[26] !== ey || et[27] !== ex || et[28] !== eL
          ? ((d = async (e, t, n) => {
              null == ev ||
                ((0, H.MI)(ex, { accountId: ev, userId: eL })
                  ? ((0, ed.n9)(ex, {
                      operation: "create",
                      result: "succeeded",
                      connectorType: ea,
                      scopeType: e.scope_type,
                      startedAt: n.startedAtMs,
                    }),
                    (0, F.yy)(ex, v.vI, {
                      projectId: ey,
                      connectorType: e.connector_type,
                      scopeGranularity: e.scope_type,
                      scopeSize: (0, er.At)(1),
                      policyType: "FINE_GRAIN",
                    }),
                    e.is_connector_syncable &&
                      (await (0, ed.aH)(ex, {
                        projectId: ey,
                        connectorScope: e,
                        accountId: ev,
                        trigger: "post_create",
                      }).catch((e) => {
                        ;(0, H.MI)(ex, { accountId: ev, userId: eL }) &&
                          ex
                            .get(x.Id)
                            .danger(
                              (0, a.jsx)(p.A, {
                                id: "chatgptProjectHome.connector.initialSyncFailed",
                                defaultMessage: "Source added, but sync failed. You can retry from the source menu",
                              }),
                              { errorAnalytics: { toastId: "connector_scope_sync_error" }, description: (0, ec.pZ)(e) },
                            )
                      })),
                    await (0, ed.hY)(ex, ey, ev),
                    (0, H.MI)(ex, { accountId: ev, userId: eL }) && ep(ex, ea, "completed", n.startedAtMs))
                  : await (0, ed.hY)(ex, ey, ev))
            }),
            (h = (e, t, n) => {
              ;(null != ev && (0, ed.hY)(ex, ey, ev),
                (0, H.MI)(ex, { accountId: ev, userId: eL }) &&
                  (null != n &&
                    ((0, ed.n9)(ex, {
                      operation: "create",
                      result: "failed",
                      connectorType: ea,
                      startedAt: n.startedAtMs,
                    }),
                    ep(ex, ea, "failed", n.startedAtMs)),
                  ex
                    .get(x.Id)
                    .danger(
                      (0, a.jsx)(p.A, {
                        id: "chatgptProjectHome.connector.addFailedToast",
                        defaultMessage:
                          "We couldn\u2019t add that source. Check the link and your app connection, then try Add sources again",
                      }),
                      { errorAnalytics: { toastId: "connector_scope_create_error" }, description: (0, ec.pZ)(e) },
                    )))
            }),
            (et[24] = ev),
            (et[25] = ea),
            (et[26] = ey),
            (et[27] = ex),
            (et[28] = eL),
            (et[29] = d),
            (et[30] = h))
          : ((d = et[29]), (h = et[30])),
        et[31] !== eM || et[32] !== l || et[33] !== s || et[34] !== d || et[35] !== h
          ? ((m = { mutationKey: eM, mutationFn: l, onMutate: s, onSuccess: d, onError: h }),
            (et[31] = eM),
            (et[32] = l),
            (et[33] = s),
            (et[34] = d),
            (et[35] = h),
            (et[36] = m))
          : (m = et[36]))
      let { mutate: eO, isPending: eF } = (0, eo.n)(m)
      et[37] !== eA ? ((_ = (0, ed.df)(eA)), (et[37] = eA), (et[38] = _)) : (_ = et[38])
      let eD = _,
        ek = eC && null == eD,
        eU = !eN || eF
      ;(et[39] !== e_ ? ((y = { onCloseAutoFocus: e_ }), (et[39] = e_), (et[40] = y)) : (y = et[40]),
        et[41] !== ef
          ? ((b = (e) => {
              e || ef()
            }),
            (et[41] = ef),
            (et[42] = b))
          : (b = et[42]),
        et[43] !== ea || et[44] !== eO || et[45] !== eU || et[46] !== eA || et[47] !== eD
          ? ((A = (e) => {
              ;(e.preventDefault(), eU || (eT(!0), null != eD && eO({ connector_type: ea, original_url: eA.trim() })))
            }),
            (et[43] = ea),
            (et[44] = eO),
            (et[45] = eU),
            (et[46] = eA),
            (et[47] = eD),
            (et[48] = A))
          : (A = et[48]))
      let eG = eh[ea]
      ;(et[49] !== eG
        ? ((I = (0, a.jsx)(f.c7, { title: (0, a.jsx)(g.L3, { children: (0, a.jsx)(p.A, { ...eG }) }) })),
          (et[49] = eG),
          (et[50] = I))
        : (I = et[50]),
        et[51] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = (0, a.jsx)(p.A, { id: "chatgptProjectHome.connector.urlLabel", defaultMessage: "Source URL" })),
            (et[51] = L))
          : (L = et[51]),
        et[52] !== eb
          ? ((R = (0, a.jsx)("label", { className: "sr-only", htmlFor: eb, children: L })), (et[52] = eb), (et[53] = R))
          : (R = et[53]))
      let eB = `${eb}-description ${eb}-error`
      ;(et[54] !== ej
        ? ((S = ej.formatMessage({ id: "chatgptProjectHome.connector.placeholder", defaultMessage: "Paste link" })),
          (et[54] = ej),
          (et[55] = S))
        : (S = et[55]),
        et[56] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (e) => eI(e.target.value)), (et[56] = E))
          : (E = et[56]),
        et[57] !== eb || et[58] !== ek || et[59] !== eU || et[60] !== eB || et[61] !== S || et[62] !== eA
          ? ((M = (0, a.jsx)(es.pd, {
              id: eb,
              autoFocus: !0,
              name: "project-connector-url",
              type: "text",
              inputMode: "url",
              value: eA,
              disabled: eU,
              "aria-invalid": ek,
              "aria-describedby": eB,
              placeholder: S,
              onChange: E,
            })),
            (et[57] = eb),
            (et[58] = ek),
            (et[59] = eU),
            (et[60] = eB),
            (et[61] = S),
            (et[62] = eA),
            (et[63] = M))
          : (M = et[63]))
      let eY = `${eb}-description`
      ;(et[64] !== ea
        ? ((w =
            "google_drive" === ea &&
            (0, a.jsx)(p.A, {
              id: "chatgptProjectHome.connector.driveDescription",
              defaultMessage: "Add a Google Drive file or folder",
            })),
          (et[64] = ea),
          (et[65] = w))
        : (w = et[65]),
        et[66] !== ea
          ? ((N =
              "slack" === ea &&
              (0, a.jsx)(p.A, {
                id: "chatgptProjectHome.connector.slackDescription",
                defaultMessage: "Add a Slack channel",
              })),
            (et[66] = ea),
            (et[67] = N))
          : (N = et[67]),
        et[68] !== ea
          ? ((O =
              "linear" === ea &&
              (0, a.jsx)(p.A, {
                id: "chatgptProjectHome.connector.linearDescription",
                defaultMessage: "Add a Linear team or project",
              })),
            (et[68] = ea),
            (et[69] = O))
          : (O = et[69]),
        et[70] !== eY || et[71] !== w || et[72] !== N || et[73] !== O
          ? ((D = (0, a.jsx)(g.rr, {
              className: "text-sm text-secondary select-none",
              children: (0, a.jsxs)("span", { id: eY, children: [w, N, O] }),
            })),
            (et[70] = eY),
            (et[71] = w),
            (et[72] = N),
            (et[73] = O),
            (et[74] = D))
          : (D = et[74]),
        et[75] !== eR || et[76] !== ea
          ? ((k =
              "google_drive" === ea && eR.isShared
                ? (0, a.jsx)("p", {
                    className: "text-sm text-secondary select-none",
                    children: (0, a.jsx)(p.A, {
                      id: "chatgptProjectHome.connector.sharedDriveWarning",
                      defaultMessage: "This will be shared with everyone in the project",
                    }),
                  })
                : null),
            (et[75] = eR),
            (et[76] = ea),
            (et[77] = k))
          : (k = et[77]),
        et[78] !== ey || et[79] !== ex || et[80] !== eS.isError
          ? ((G = eS.isError
              ? (0, a.jsxs)("div", {
                  className: "flex items-center justify-between gap-3",
                  children: [
                    (0, a.jsx)("p", {
                      className: "text-sm text-danger",
                      role: "alert",
                      children: (0, a.jsx)(p.A, {
                        id: "chatgptProjectHome.connector.sourcesUnavailable",
                        defaultMessage: "Couldn\u2019t load project sources",
                      }),
                    }),
                    (0, a.jsx)(el.$, {
                      color: "ghostSecondary",
                      type: "button",
                      onClick: () => {
                        Promise.all([ex.query.invalidate(B.kF, ey), ex.query.invalidate(C.jf, ey)])
                      },
                      children: (0, a.jsx)(p.A, {
                        id: "chatgptProjectHome.connector.retrySources",
                        defaultMessage: "Retry",
                      }),
                    }),
                  ],
                })
              : null),
            (et[78] = ey),
            (et[79] = ex),
            (et[80] = eS.isError),
            (et[81] = G))
          : (G = et[81]),
        et[82] !== eH || et[83] !== eF
          ? ((Y =
              eH && !eF
                ? (0, a.jsx)("p", {
                    className: "text-sm text-secondary",
                    role: "status",
                    children: (0, a.jsx)(p.A, {
                      id: "chatgptProjectHome.connector.limitReached",
                      defaultMessage: "This project has reached its app source limit",
                    }),
                  })
                : null),
            (et[82] = eH),
            (et[83] = eF),
            (et[84] = Y))
          : (Y = et[84]))
      let e$ = `${eb}-error`
      return (
        et[85] !== ek
          ? (($ = ek
              ? (0, a.jsx)(p.A, {
                  id: "chatgptProjectHome.connector.invalidUrl",
                  defaultMessage: "Enter a valid HTTP or HTTPS link",
                })
              : null),
            (et[85] = ek),
            (et[86] = $))
          : ($ = et[86]),
        et[87] !== e$ || et[88] !== $
          ? ((z = (0, a.jsx)("div", { id: e$, className: "text-sm text-danger", role: "alert", children: $ })),
            (et[87] = e$),
            (et[88] = $),
            (et[89] = z))
          : (z = et[89]),
        et[90] !== R || et[91] !== M || et[92] !== D || et[93] !== k || et[94] !== G || et[95] !== Y || et[96] !== z
          ? ((V = (0, a.jsx)(f.OO, { children: (0, a.jsxs)(f.RW, { children: [R, M, D, k, G, Y, z] }) })),
            (et[90] = R),
            (et[91] = M),
            (et[92] = D),
            (et[93] = k),
            (et[94] = G),
            (et[95] = Y),
            (et[96] = z),
            (et[97] = V))
          : (V = et[97]),
        et[98] === Symbol.for("react.memo_cache_sentinel")
          ? ((q = (0, a.jsx)(p.A, { id: "chatgptProjectHome.connector.back", defaultMessage: "Back" })), (et[98] = q))
          : (q = et[98]),
        et[99] !== eF || et[100] !== eg
          ? ((Z = (0, a.jsx)(el.$, { color: "secondary", type: "button", disabled: eF, onClick: eg, children: q })),
            (et[99] = eF),
            (et[100] = eg),
            (et[101] = Z))
          : (Z = et[101]),
        et[102] !== eU || et[103] !== eA
          ? ((W = eU || "" === eA.trim()), (et[102] = eU), (et[103] = eA), (et[104] = W))
          : (W = et[104]),
        et[105] === Symbol.for("react.memo_cache_sentinel")
          ? ((J = (0, a.jsx)(p.A, { id: "chatgptProjectHome.connector.add", defaultMessage: "Add" })), (et[105] = J))
          : (J = et[105]),
        et[106] !== eF || et[107] !== W
          ? ((Q = (0, a.jsx)(el.$, { color: "primary", type: "submit", disabled: W, loading: eF, children: J })),
            (et[106] = eF),
            (et[107] = W),
            (et[108] = Q))
          : (Q = et[108]),
        et[109] !== Z || et[110] !== Q
          ? ((K = (0, a.jsx)(f.OO, { children: (0, a.jsxs)(f.Es, { children: [Z, Q] }) })),
            (et[109] = Z),
            (et[110] = Q),
            (et[111] = K))
          : (K = et[111]),
        et[112] !== A || et[113] !== I || et[114] !== V || et[115] !== K
          ? ((X = (0, a.jsxs)(f.R4, { as: "form", noValidate: !0, onSubmit: A, children: [I, V, K] })),
            (et[112] = A),
            (et[113] = I),
            (et[114] = V),
            (et[115] = K),
            (et[116] = X))
          : (X = et[116]),
        et[117] !== y || et[118] !== b || et[119] !== X
          ? ((ee = (0, a.jsx)(g.lG, {
              open: !0,
              size: "compact",
              variant: "chatgpt",
              contentProps: y,
              onOpenChange: b,
              children: X,
            })),
            (et[117] = y),
            (et[118] = b),
            (et[119] = X),
            (et[120] = ee))
          : (ee = et[120]),
        ee
      )
    }
    function ep(e, t, n, a) {
      let r = e.get(h.T$),
        o = { interaction: "project_connector_source_attachment", result: n, scope_type: t }
      ;(r.count("projects", "latency_interaction", o),
        r.hist("projects", "latency_interaction_duration_ms", o, Math.max(0, Math.round(performance.now() - a))))
    }
    let eh = (0, E.YK)({
      google_drive: { id: "chatgptProjectHome.connector.addDrive", defaultMessage: "Add Google Drive source" },
      slack: { id: "chatgptProjectHome.connector.addSlack", defaultMessage: "Add Slack source" },
      linear: { id: "chatgptProjectHome.connector.addLinear", defaultMessage: "Add Linear source" },
    })
    var em = n("O8Pw"),
      eg = n("OMIV"),
      ef = n("wVX4"),
      e_ = n("g2p6")
    let ey = (0, c.SZ)(
        j.u,
        ({ get: e }) => ej(e(eg.M9)),
        ({ get: e, set: t }) => {
          let n = e(eg.M9)
          if (null == n) return
          let a = () => t(ej(n))
          return (
            n.on("values_updated", a),
            () => {
              n.off("values_updated", a)
            }
          )
        },
      ),
      ex = (0, c.i1)(j.u, (e, { get: t }) => {
        if ("allowed" !== t(H.m0).status || !t(ey)) return !1
        let { data: n, isError: a } = t(e_.s6),
          { data: r, isError: o } = t(C.jf, e)
        return (
          null != n &&
          !a &&
          !1 !== n.fileLibraryEnabledForRegistrationCountry &&
          null != r &&
          !o &&
          !(0, ef.wZ)(r) &&
          "project-only" !== (0, ef.yV)(r) &&
          r.gizmo.current_user_permission?.can_write === !0
        )
      })
    function ej(e) {
      return (
        e?.checkGate("15851580", { disableExposureLog: !0 }) === !0 &&
        (e.checkGate("224248639", { disableExposureLog: !0 }) ||
          e.getLayer("3017902351", { disableExposureLog: !0 }).get("web_file_library_enabled", !1))
      )
    }
    function eb(e) {
      let t,
        n = (0, r.c)(5),
        { disabled: o, onSelect: l, projectId: s } = e,
        i = (0, c._U)(ex, s),
        d = (0, em.Tq)()
      return (
        n[0] !== o || n[1] !== i || n[2] !== d || n[3] !== l
          ? ((t = i
              ? (0, a.jsx)(G, {
                  disabled: o,
                  icon: d
                    ? (0, a.jsx)(y.Mpc, { className: "text-default" })
                    : (0, a.jsx)(y.baR, { className: "text-default" }),
                  onSelect: l,
                  children: d
                    ? (0, a.jsx)(p.A, {
                        id: "chatgptProjectHome.sources.library.button.space",
                        defaultMessage: "Space",
                      })
                    : (0, a.jsx)(p.A, { id: "chatgptProjectHome.sources.library.button", defaultMessage: "Library" }),
                })
              : null),
            (n[0] = o),
            (n[1] = i),
            (n[2] = d),
            (n[3] = l),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
    var eA = n("ArQy"),
      eI = n("hyix"),
      eC = n("n0ud"),
      eT = n("i5ac"),
      ev = n.n(eT),
      eL = n("zkY4"),
      eP = n("svjy"),
      eR = n("BLCJ"),
      eS = n("RVGW")
    function eE(e, { interaction: t, startedAtMs: n, result: a }) {
      let r = e.get(h.T$),
        o = { source_type: "file", interaction: t, result: a }
      ;(r.count("projects", "latency_interaction", o),
        r.hist("projects", "latency_interaction_duration_ms", o, Math.max(0, Math.round(performance.now() - n))))
    }
    function eM(e) {
      let t,
        n = (0, r.c)(4),
        o = (0, c.Ul)(H.chatGptAuthenticatedAccountId$),
        l = (0, c.Ul)(H.chatGptAuthenticatedUserId$)
      return (
        n[0] !== o || n[1] !== e || n[2] !== l
          ? ((t =
              null != o && null != l
                ? (0, a.jsx)(ew, { ...e, accountId: o, userId: l }, `${o}:${l}:${e.projectId}`)
                : null),
            (n[0] = o),
            (n[1] = e),
            (n[2] = l),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    function ew(e) {
      let t,
        n,
        o,
        l,
        s,
        d,
        u,
        h,
        m,
        g,
        f,
        _ = (0, r.c)(42),
        { accountId: y, disabled: b, onClose: A, onCloseAutoFocus: T, onUploadFiles: v, projectId: L, userId: P } = e,
        R = (0, c.gh)(j.u),
        S = (0, em.Tq)(),
        E = (0, c._U)(ex, L)
      _[0] !== R
        ? ((t = () =>
            (0, eA.i)(R, {
              libraryOrigin: "CHATGPT_FILE_LIBRARY_ORIGIN_PROJECT_SOURCES",
              entryPoint: "CHATGPT_FILE_LIBRARY_ENTRY_POINT_PROJECT",
            })),
          (_[0] = R),
          (_[1] = t))
        : (t = _[1])
      let [M] = (0, i.useState)(t)
      ;(_[2] !== y || _[3] !== L || _[4] !== P
        ? ((n = (0, eC.LX)(L, y, P)), (_[2] = y), (_[3] = L), (_[4] = P), (_[5] = n))
        : (n = _[5]),
        _[6] !== L ? ((o = (0, eC.zm)(L)), (_[6] = L), (_[7] = o)) : (o = _[7]),
        _[8] !== y || _[9] !== L || _[10] !== R || _[11] !== P
          ? ((l = (e) =>
              (async function (e, { accountId: t, files: n, projectId: a, startedAtMs: r, userId: o }) {
                let l = e.get(eP.g),
                  s = () => {
                    if (!(0, H.MI)(e, { accountId: t, userId: o }))
                      throw Error(
                        (0, em.AW)(e)
                          ? l.formatMessage({
                              id: "chatgptProjectHome.sources.library.accessChanged.space",
                              defaultMessage: "Space access changed. Close this dialog and try again",
                              description:
                                "Recovery guidance when the account or project permissions change before selected Space files can be added to a ChatGPT project. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.",
                            })
                          : l.formatMessage({
                              id: "chatgptProjectHome.sources.library.accessChanged",
                              defaultMessage: "Library access changed. Close this dialog and try again",
                              description:
                                "Recovery guidance when the account or project permissions change before selected Library files can be added to a ChatGPT project",
                            }),
                      )
                  }
                s()
                let c = await (0, C.Hy)(a)
                if (
                  (s(),
                  !c.gizmo.current_user_permission?.can_write || (0, ef.wZ)(c) || "project-only" === (0, ef.yV)(c))
                )
                  throw Error(
                    (0, em.AW)(e)
                      ? l.formatMessage({
                          id: "chatgptProjectHome.sources.library.unavailable.space",
                          defaultMessage:
                            "Space files can only be added to an editable private project with default memory",
                          description:
                            "Error when a project's sharing, memory, or edit access changes before selected Space files are attached. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.",
                        })
                      : l.formatMessage({
                          id: "chatgptProjectHome.sources.library.unavailable",
                          defaultMessage:
                            "Library files can only be added to an editable private project with default memory",
                          description:
                            "Error when a project's sharing, memory, or edit access changes before selected Library files are attached",
                        }),
                  )
                let i = new Set(c.files.map(eR.P_)),
                  d = ev()(n, "file_id").filter((e) => !i.has(e.file_id))
                if (0 === d.length) return c
                let u = c.project_file_limits?.max_file_limit,
                  p = new Set(c.files.filter((e) => null == (0, eR.ac)(e)).map(eR.P_)).size,
                  h = null == u ? d : d.slice(0, Math.max(0, u - p))
                if (0 === h.length)
                  throw Error(
                    l.formatMessage(
                      {
                        id: "chatgptProjectHome.sources.library.fileLimit",
                        defaultMessage:
                          "This project supports up to {limit, number} files. Files beyond the limit were not added",
                        description:
                          "Error detail when no selected files can be added because a ChatGPT project has reached its server-provided file limit",
                      },
                      { limit: u },
                    ),
                  )
                let m = d[h.length]
                null != m && (0, eS.l5)(e, m.file_name, d.length - h.length - 1)
                let g = performance.now(),
                  f = "failed"
                try {
                  let e = await (0, I.xD)({
                    beforeRequest: s,
                    files: h.map((e) => ({
                      file_id: e.file_id,
                      library_file_id: e.id,
                      location: "fs",
                      name: e.file_name,
                      type: e.mime_type ?? ((0, eL.lookup)(e.file_name) || null),
                    })),
                    projectId: a,
                  })
                  return ((f = "completed"), s(), e)
                } finally {
                  if ((0, H.MI)(e, { accountId: t, userId: o }))
                    for (let t of (eE(e, {
                      interaction: "project_source_file_attach_request",
                      startedAtMs: g,
                      result: f,
                    }),
                    h))
                      eE(e, { interaction: "project_source_attachment", startedAtMs: r, result: f })
                }
              })(R, { ...e, accountId: y, projectId: L, userId: P })),
            (s = async (e) => {
              ;(0, H.MI)(R, { accountId: y, userId: P }) &&
                (await R.query.cancel(C.jf, L),
                (0, H.MI)(R, { accountId: y, userId: P }) && (0, eC.j3)(R.queryClient, e))
            }),
            (_[8] = y),
            (_[9] = L),
            (_[10] = R),
            (_[11] = P),
            (_[12] = l),
            (_[13] = s))
          : ((l = _[12]), (s = _[13])),
        _[14] !== y || _[15] !== S || _[16] !== L || _[17] !== R || _[18] !== P
          ? ((d = (e) => {
              ;(0, H.MI)(R, { accountId: y, userId: P }) &&
                (R.get(x.Id).danger(
                  S
                    ? (0, a.jsx)(p.A, {
                        id: "chatgptProjectHome.sources.library.attachFailed.space",
                        defaultMessage: "Unable to add files",
                      })
                    : (0, a.jsx)(p.A, {
                        id: "chatgptProjectHome.sources.library.attachFailed",
                        defaultMessage: "Unable to add Library files",
                      }),
                  {
                    errorAnalytics: { toastId: "chatgptProjectHome.sources.library.attachFailed" },
                    description: (0, ec.pZ)(e) ?? e.message,
                  },
                ),
                R.query.invalidate(C.jf, L))
            }),
            (_[14] = y),
            (_[15] = S),
            (_[16] = L),
            (_[17] = R),
            (_[18] = P),
            (_[19] = d))
          : (d = _[19]),
        _[20] !== n || _[21] !== o || _[22] !== l || _[23] !== s || _[24] !== d
          ? ((u = { mutationKey: n, scope: o, mutationFn: l, onSuccess: s, onError: d }),
            (_[20] = n),
            (_[21] = o),
            (_[22] = l),
            (_[23] = s),
            (_[24] = d),
            (_[25] = u))
          : (u = _[25]))
      let { mutate: w } = (0, eo.n)(u),
        N = b || !E
      return (
        _[26] !== b || _[27] !== E || _[28] !== w
          ? ((h = (e) => {
              !b && E && w({ files: e, startedAtMs: performance.now() })
            }),
            (_[26] = b),
            (_[27] = E),
            (_[28] = w),
            (_[29] = h))
          : (h = _[29]),
        _[30] !== A
          ? ((m = (e) => {
              e || A()
            }),
            (_[30] = A),
            (_[31] = m))
          : (m = _[31]),
        _[32] !== M || _[33] !== v
          ? ((g =
              null == v
                ? void 0
                : () => {
                    let e = M.startUpload()
                    null != e && v(e)
                  }),
            (_[32] = M),
            (_[33] = v),
            (_[34] = g))
          : (g = _[34]),
        _[35] !== M || _[36] !== T || _[37] !== m || _[38] !== g || _[39] !== N || _[40] !== h
          ? ((f = (0, a.jsx)(eI.LibraryFilePickerDialog, {
              open: !0,
              analytics: M,
              attachmentTarget: "project",
              disabled: N,
              onAttachFiles: h,
              onCloseAutoFocus: T,
              onOpenChange: m,
              onUploadFiles: g,
            })),
            (_[35] = M),
            (_[36] = T),
            (_[37] = m),
            (_[38] = g),
            (_[39] = N),
            (_[40] = h),
            (_[41] = f))
          : (f = _[41]),
        f
      )
    }
    var eH = n("Rqmu"),
      eN = n("IyCI")
    function eO(e) {
      let t,
        n,
        o,
        l,
        s,
        d,
        m,
        _,
        y,
        x,
        b,
        A,
        T,
        v,
        L,
        P,
        R,
        S,
        E,
        M,
        w,
        H,
        N,
        O,
        D,
        k = (0, r.c)(65),
        { disabled: U, onBack: G, onFilesSelected: B, projectId: Y } = e,
        $ = (0, c.gh)(j.u),
        z = (0, u.A)(),
        V = (0, i.useId)(),
        q = (0, i.useId)(),
        Z = (0, i.useId)(),
        [W, J] = (0, i.useState)("")
      k[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { text: "", isTooLarge: !1 }), (k[0] = t)) : (t = k[0])
      let [Q, K] = (0, i.useState)(t),
        { text: X, isTooLarge: ee } = Q
      ;(k[1] !== U || k[2] !== ee || k[3] !== B || k[4] !== Y || k[5] !== $ || k[6] !== X || k[7] !== W
        ? ((n = (e) => {
            if ((e.preventDefault(), U || ee || 0 === X.trim().length)) return
            let t =
                W.trim()
                  .replace(/\p{Cc}/gu, "")
                  .replace(/[\\/:*?"<>|]+/g, "-")
                  .replace(/\s+/g, "-")
                  .replace(/-+/g, "-")
                  .replace(/^[-.]+|[-.]+$/g, "") || "pasted",
              n = new File([X], `${t.slice(0, 80)}.txt`, { type: "text/plain" })
            ;($.get(h.T$).count("projects", "snorlax_add_text_modal_save_clicked", {
              first_party_project_type: $.query.getData(C.jf, Y)?.gizmo.gizmo_snorlax_type ?? "none",
              has_title: W.trim().length > 0 ? "true" : "false",
            }),
              (0, F.yy)($, eN.el, {
                legacyStatsigEventName: "Upload File",
                selectionSource: "CHATGPT_FILE_SELECTION_SOURCE_TEXT",
                entrySurface: "project_sources",
              }),
              B([n]))
          }),
          (k[1] = U),
          (k[2] = ee),
          (k[3] = B),
          (k[4] = Y),
          (k[5] = $),
          (k[6] = X),
          (k[7] = W),
          (k[8] = n))
        : (n = k[8]),
        k[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)(f.c7, {
              className: "shrink-0 select-none",
              title: (0, a.jsx)(g.L3, {
                children: (0, a.jsx)(p.A, {
                  id: "chatgptConversations.projectHome.textSource.title",
                  defaultMessage: "Add text source",
                }),
              }),
            })),
            (k[9] = o))
          : (o = k[9]),
        k[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)("p", {
              className: "text-sm text-secondary select-none",
              children: (0, a.jsx)(p.A, {
                id: "chatgptConversations.projectHome.textSource.description",
                defaultMessage: "Paste or type text to add it to this project\u2019s files",
              }),
            })),
            (k[10] = l))
          : (l = k[10]),
        k[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)(p.A, {
              id: "chatgptConversations.projectHome.textSource.titleLabel",
              defaultMessage: "Title (optional)",
            })),
            (k[11] = s))
          : (s = k[11]),
        k[12] !== V
          ? ((d = (0, a.jsx)("label", {
              className: "text-sm leading-5 text-secondary select-none",
              htmlFor: V,
              children: s,
            })),
            (k[12] = V),
            (k[13] = d))
          : (d = k[13]),
        k[14] !== z
          ? ((m = z.formatMessage({
              id: "chatgptConversations.projectHome.textSource.titlePlaceholder",
              defaultMessage: "e.g., Team onboarding notes",
            })),
            (k[14] = z),
            (k[15] = m))
          : (m = k[15]),
        k[16] === Symbol.for("react.memo_cache_sentinel") ? ((_ = (e) => J(e.target.value)), (k[16] = _)) : (_ = k[16]),
        k[17] !== U || k[18] !== m || k[19] !== W || k[20] !== V
          ? ((y = (0, a.jsx)(es.pd, {
              id: V,
              autoFocus: !0,
              disabled: U,
              name: "source-title",
              placeholder: m,
              value: W,
              onChange: _,
            })),
            (k[17] = U),
            (k[18] = m),
            (k[19] = W),
            (k[20] = V),
            (k[21] = y))
          : (y = k[21]),
        k[22] !== y || k[23] !== d
          ? ((x = (0, a.jsxs)(f.RW, { children: [d, y] })), (k[22] = y), (k[23] = d), (k[24] = x))
          : (x = k[24]),
        k[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = (0, a.jsx)(p.A, {
              id: "chatgptConversations.projectHome.textSource.textLabel",
              defaultMessage: "Text",
            })),
            (k[25] = b))
          : (b = k[25]),
        k[26] !== q
          ? ((A = (0, a.jsx)("label", {
              className: "text-sm leading-5 text-secondary select-none",
              htmlFor: q,
              children: b,
            })),
            (k[26] = q),
            (k[27] = A))
          : (A = k[27]))
      let et = ee ? Z : void 0,
        en = ee || void 0
      return (
        k[28] !== z
          ? ((T = z.formatMessage({
              id: "chatgptConversations.projectHome.textSource.placeholder",
              defaultMessage: "Paste or type your text here\u2026",
            })),
            (k[28] = z),
            (k[29] = T))
          : (T = k[29]),
        k[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (e) => {
              let t = e.target.value
              K({ text: t, isTooLarge: 3 * t.length > I.ZM && new Blob([t]).size > I.ZM })
            }),
            (k[30] = v))
          : (v = k[30]),
        k[31] !== U || k[32] !== et || k[33] !== en || k[34] !== T || k[35] !== X || k[36] !== q
          ? ((L = (0, a.jsx)(es.TM, {
              id: q,
              "aria-describedby": et,
              "aria-invalid": en,
              disabled: U,
              name: "source-text",
              placeholder: T,
              rows: 10,
              value: X,
              onChange: v,
            })),
            (k[31] = U),
            (k[32] = et),
            (k[33] = en),
            (k[34] = T),
            (k[35] = X),
            (k[36] = q),
            (k[37] = L))
          : (L = k[37]),
        k[38] !== A || k[39] !== L
          ? ((P = (0, a.jsxs)(f.RW, { children: [A, L] })), (k[38] = A), (k[39] = L), (k[40] = P))
          : (P = k[40]),
        k[41] !== Z || k[42] !== ee
          ? ((R = ee
              ? (0, a.jsx)("p", {
                  id: Z,
                  className: "text-sm text-danger",
                  role: "alert",
                  children: (0, a.jsx)(p.A, {
                    id: "chatgptConversations.projectHome.textSource.tooLarge",
                    defaultMessage: "Text must be {maxSizeMb, number} MB or smaller",
                    values: { maxSizeMb: I.ZM / 1048576 },
                  }),
                })
              : null),
            (k[41] = Z),
            (k[42] = ee),
            (k[43] = R))
          : (R = k[43]),
        k[44] !== x || k[45] !== P || k[46] !== R
          ? ((S = (0, a.jsxs)(f.OO, { className: "min-h-0 gap-4 overflow-y-auto", children: [l, x, P, R] })),
            (k[44] = x),
            (k[45] = P),
            (k[46] = R),
            (k[47] = S))
          : (S = k[47]),
        k[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (0, a.jsx)(p.A, { id: "chatgptConversations.projectHome.textSource.back", defaultMessage: "Back" })),
            (k[48] = E))
          : (E = k[48]),
        k[49] !== G
          ? ((M = (0, a.jsx)(el.$, { color: "secondary", onClick: G, type: "button", children: E })),
            (k[49] = G),
            (k[50] = M))
          : (M = k[50]),
        k[51] !== U || k[52] !== ee || k[53] !== X
          ? ((w = U || 0 === X.trim().length || ee), (k[51] = U), (k[52] = ee), (k[53] = X), (k[54] = w))
          : (w = k[54]),
        k[55] === Symbol.for("react.memo_cache_sentinel")
          ? ((H = (0, a.jsx)(p.A, { id: "chatgptConversations.projectHome.textSource.save", defaultMessage: "Save" })),
            (k[55] = H))
          : (H = k[55]),
        k[56] !== w
          ? ((N = (0, a.jsx)(el.$, { color: "primary", disabled: w, type: "submit", children: H })),
            (k[56] = w),
            (k[57] = N))
          : (N = k[57]),
        k[58] !== M || k[59] !== N
          ? ((O = (0, a.jsxs)(f.Es, { className: "shrink-0 select-none", children: [M, N] })),
            (k[58] = M),
            (k[59] = N),
            (k[60] = O))
          : (O = k[60]),
        k[61] !== S || k[62] !== O || k[63] !== n
          ? ((D = (0, a.jsxs)(f.R4, { as: "form", size: "scrollable", onSubmit: n, children: [o, S, O] })),
            (k[61] = S),
            (k[62] = O),
            (k[63] = n),
            (k[64] = D))
          : (D = k[64]),
        D
      )
    }
    var eF = (e) =>
      (0, a.jsx)("svg", {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        fill: "currentColor",
        xmlns: "http://www.w3.org/2000/svg",
        ...e,
        children: (0, a.jsx)("path", {
          d: "M14.3352 17.5003V15.6654H12.5002C12.1331 15.6654 11.8354 15.3674 11.8352 15.0003C11.8352 14.6331 12.133 14.3353 12.5002 14.3353H14.3352V12.5003C14.3352 12.1331 14.633 11.8353 15.0002 11.8353C15.3674 11.8355 15.6653 12.1332 15.6653 12.5003V14.3353H17.5002L17.634 14.349C17.937 14.411 18.1653 14.679 18.1653 15.0003C18.1651 15.3215 17.9369 15.5897 17.634 15.6517L17.5002 15.6654H15.6653V17.5003C15.6651 17.8673 15.3673 18.1652 15.0002 18.1654C14.6331 18.1654 14.3354 17.8674 14.3352 17.5003ZM16.0012 8.33333V7.33333C16.0012 6.62229 16.0013 6.12896 15.97 5.74544C15.9469 5.46349 15.9091 5.27398 15.8577 5.1302L15.802 5.00032C15.6481 4.69821 15.4137 4.44519 15.1262 4.26888L14.9993 4.19856C14.8413 4.11811 14.6297 4.06128 14.2542 4.03059C13.8707 3.99928 13.3772 3.99837 12.6663 3.99837H9.16431C9.16438 4.04639 9.15951 4.09505 9.14868 4.14388L8.61646 4.02571H8.61548L9.14868 4.14388L8.69263 6.19954C8.5874 6.67309 8.50752 7.06283 8.33911 7.3929L8.26196 7.53059C8.12314 7.75262 7.94729 7.94837 7.74341 8.11067L7.53052 8.26204C7.26187 8.42999 6.95158 8.52024 6.58521 8.60579L6.19946 8.6927L4.1438 9.14876L4.02564 8.61556V8.61653L4.1438 9.14876C4.09497 9.15959 4.04631 9.16446 3.99829 9.16438V12.6663C3.99829 13.3772 3.9992 13.8707 4.03052 14.2542C4.0612 14.6298 4.11803 14.8413 4.19849 14.9993L4.2688 15.1263C4.44511 15.4137 4.69813 15.6481 5.00024 15.8021L5.13013 15.8577C5.2739 15.9092 5.46341 15.947 5.74536 15.97C6.12888 16.0014 6.62221 16.0013 7.33325 16.0013H8.28442C8.65158 16.0013 8.94929 16.2992 8.94946 16.6663C8.94946 17.0336 8.65169 17.3314 8.28442 17.3314H7.33325C6.64416 17.3314 6.0872 17.332 5.63696 17.2952C5.23642 17.2625 4.87552 17.1982 4.53931 17.054L4.39673 16.9866C3.87561 16.7211 3.43911 16.3174 3.13501 15.8216L3.01294 15.6038C2.82097 15.2271 2.74177 14.8206 2.70435 14.3626C2.66758 13.9124 2.66821 13.3553 2.66821 12.6663V9.00032C2.66821 7.44077 3.58925 5.86261 4.76196 4.70638C5.9331 3.55172 7.50845 2.6675 9.00024 2.66927V2.66829H12.6663C13.3553 2.66829 13.9123 2.66765 14.3625 2.70442C14.8206 2.74184 15.227 2.82105 15.6038 3.01302L15.8215 3.13509C16.3174 3.43919 16.7211 3.87569 16.9866 4.39681L17.053 4.53938C17.1973 4.8757 17.2624 5.23636 17.2952 5.63704C17.332 6.08728 17.3313 6.64424 17.3313 7.33333V8.33333C17.3313 8.7006 17.0335 8.99837 16.6663 8.99837C16.2991 8.99819 16.0012 8.70049 16.0012 8.33333ZM7.76001 4.26204C7.06176 4.53903 6.3362 5.02201 5.69556 5.65364C5.04212 6.29794 4.53764 7.03653 4.25415 7.76204L5.91138 7.39388L6.30689 7.30403C6.62563 7.22833 6.73681 7.18952 6.82544 7.13411L6.91528 7.07063C7.00136 7.00214 7.07542 6.91924 7.13403 6.82552L7.18579 6.722C7.23608 6.59782 7.28758 6.38943 7.3938 5.91145L7.76001 4.26204Z",
        }),
      })
    function eD(e) {
      let t,
        n,
        o,
        l = (0, r.c)(5),
        { disabled: s, onSelect: i, projectId: d } = e,
        u = (0, c._U)(eg.JW, "2369306882"),
        { data: h } = (0, c._U)(C.jf, d)
      return u && null != h && null == h.gizmo.gizmo_snorlax_type
        ? (l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(y.DIB, { className: "text-default" })), (l[0] = t))
            : (t = l[0]),
          l[1] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(p.A, { id: "chatgptProjectHome.website.tile", defaultMessage: "URL" })), (l[1] = n))
            : (n = l[1]),
          l[2] !== s || l[3] !== i
            ? ((o = (0, a.jsx)(G, { disabled: s, icon: t, onSelect: i, children: n })),
              (l[2] = s),
              (l[3] = i),
              (l[4] = o))
            : (o = l[4]),
          o)
        : null
    }
    var ek = n("fDDa")
    let eU = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i,
      eG = /^(?:25[0-5]|2[0-4]\d|1?\d?\d)(?:\.(?:25[0-5]|2[0-4]\d|1?\d?\d)){3}$/
    function eB(e) {
      let t,
        n,
        o,
        l,
        s,
        d,
        h,
        m,
        _,
        y,
        A,
        I,
        T,
        v,
        L,
        P,
        R,
        S,
        E,
        M,
        w,
        N,
        O,
        F,
        D,
        k,
        G,
        B,
        Y,
        $,
        z,
        V,
        q,
        Z = (0, r.c)(110),
        { disabled: W, onBack: J, onClose: Q, onCloseAutoFocus: K, projectId: X } = e,
        ee = (0, c.gh)(j.u),
        et = (0, u.A)(),
        ea = (0, b.a)(),
        er = (0, i.useId)(),
        [ed, eu] = (0, i.useState)(!1),
        [ep, eh] = (0, i.useState)(null),
        em = (0, c.Ul)(H.chatGptAuthenticatedAccountId$),
        ef = (0, c._U)(eg.JW, "2369306882"),
        { data: e_ } = (0, c._U)(C.jf, X),
        ey = (0, U.e)()
      Z[0] !== em || Z[1] !== ey || Z[2] !== W || Z[3] !== ef || Z[4] !== e_
        ? ((t =
            !W &&
            ef &&
            null != em &&
            null != e_ &&
            null == e_.gizmo.gizmo_snorlax_type &&
            (0, en.ZC)(e_.gizmo.current_user_permission?.can_write, ey)),
          (Z[0] = em),
          (Z[1] = ey),
          (Z[2] = W),
          (Z[3] = ef),
          (Z[4] = e_),
          (Z[5] = t))
        : (t = Z[5])
      let ex = t
      ;(Z[6] !== em || Z[7] !== X
        ? ((n = ["chatgpt-project-connector-scopes", X, "all", em]), (Z[6] = em), (Z[7] = X), (Z[8] = n))
        : (n = Z[8]),
        Z[9] !== X ? ((o = ["chatgpt-project-connector-scopes", X]), (Z[9] = X), (Z[10] = o)) : (o = Z[10]),
        Z[11] !== n || Z[12] !== o ? ((l = [n, o]), (Z[11] = n), (Z[12] = o), (Z[13] = l)) : (l = Z[13]))
      let ej = l
      Z[14] !== em || Z[15] !== X
        ? ((s = ["chatgpt-project-website-source", em, X]), (Z[14] = em), (Z[15] = X), (Z[16] = s))
        : (s = Z[16])
      let eb = s
      Z[17] !== em || Z[18] !== eb || Z[19] !== Q || Z[20] !== ee
        ? ((d = () => {
            let e = ee.queryClient.getMutationCache(),
              t = e.find({ mutationKey: eb, exact: !0, status: "pending" })
            return {
              initialUrl: t?.state.variables ?? "",
              subscribe: (n) => {
                let a = () => {
                    ;(n(), t?.state.status === "success" && ee.get(H.chatGptAuthenticatedAccountId$) === em && Q())
                  },
                  r = e.subscribe(a)
                return (a(), r)
              },
              getSnapshot: () => ee.queryClient.isMutating({ mutationKey: eb, exact: !0 }) > 0,
            }
          }),
          (Z[17] = em),
          (Z[18] = eb),
          (Z[19] = Q),
          (Z[20] = ee),
          (Z[21] = d))
        : (d = Z[21])
      let [eA] = (0, i.useState)(d),
        [eI, eC] = (0, i.useState)(eA.initialUrl),
        eT = (0, i.useSyncExternalStore)(eA.subscribe, eA.getSnapshot, e$)
      ;(Z[22] !== em || Z[23] !== X || Z[24] !== ee
        ? ((h = async (e) => {
            if (null == em || ee.get(H.chatGptAuthenticatedAccountId$) !== em)
              throw Error("Project account changed before adding the website")
            await ei.Request.safePost("/projects/{project_id}/connector_scopes", {
              additionalHeaders: { "ChatGPT-Account-ID": em },
              parameters: { path: { project_id: X } },
              requestBody: { connector_type: "website", original_url: e },
            })
          }),
          (Z[22] = em),
          (Z[23] = X),
          (Z[24] = ee),
          (Z[25] = h))
        : (h = Z[25]),
        Z[26] !== em || Z[27] !== ea || Z[28] !== Q || Z[29] !== ej || Z[30] !== ee
          ? ((m = async (e, t, n) => {
              ;(ez(ee, "succeeded", n.startedAtMs),
                await Promise.all(ej.map((e) => ee.queryClient.cancelQueries({ queryKey: e, exact: !0 }))))
              let a = ee.get(H.chatGptAuthenticatedAccountId$) === em
              ;(await Promise.all(
                ej.map((e) =>
                  ee.queryClient.invalidateQueries({ queryKey: e, exact: !0, refetchType: a ? "active" : "none" }),
                ),
              ),
                eV(ee, "completed", n.startedAtMs),
                ea() && ee.get(H.chatGptAuthenticatedAccountId$) === em && Q())
            }),
            (Z[26] = em),
            (Z[27] = ea),
            (Z[28] = Q),
            (Z[29] = ej),
            (Z[30] = ee),
            (Z[31] = m))
          : (m = Z[31]),
        Z[32] !== em || Z[33] !== et || Z[34] !== ea || Z[35] !== ej || Z[36] !== ee
          ? ((_ = (e, t, n) => {
              let a = n?.startedAtMs ?? performance.now()
              ;(ez(ee, "failed", a), eV(ee, "failed", a))
              let r = ee.get(H.chatGptAuthenticatedAccountId$) === em
              if (
                (Promise.all(
                  ej.map((e) =>
                    ee.queryClient.invalidateQueries({ queryKey: e, exact: !0, refetchType: r ? "active" : "none" }),
                  ),
                ),
                !r)
              )
                return
              let o =
                (0, ec.pZ)(e) ??
                et.formatMessage({
                  id: "chatgptProjectHome.website.addFailed",
                  defaultMessage: "We couldn't add that link. Check the URL and try again",
                })
              ;(ee.get(x.Id).danger(o, { errorAnalytics: { toastId: "connector-scope-website-error" } }), ea() && eh(o))
            }),
            (Z[32] = em),
            (Z[33] = et),
            (Z[34] = ea),
            (Z[35] = ej),
            (Z[36] = ee),
            (Z[37] = _))
          : (_ = Z[37]),
        Z[38] !== eb || Z[39] !== h || Z[40] !== m || Z[41] !== _
          ? ((y = { mutationKey: eb, mutationFn: h, onMutate: eY, onSuccess: m, onError: _ }),
            (Z[38] = eb),
            (Z[39] = h),
            (Z[40] = m),
            (Z[41] = _),
            (Z[42] = y))
          : (y = Z[42]))
      let { mutate: ev } = (0, eo.n)(y)
      Z[43] !== eI
        ? ((A = (function (e) {
            let t = e.trim()
            if (t)
              try {
                let e = new URL(t.includes("://") ? t : `https://${t}`),
                  n = e.hostname.split(".")
                if (!(0, ek.jz)(e.protocol) || eG.test(e.hostname) || n.length < 2 || !n.every((e) => eU.test(e)))
                  return
                let a = e.pathname.replace(/\/{2,}/g, "/").replace(/\/$/, "")
                return `${e.protocol}//${e.host}${a}`
              } catch {
                return
              }
          })(eI)),
          (Z[43] = eI),
          (Z[44] = A))
        : (A = Z[44])
      let eL = A,
        eP = ed && null == eL,
        eR = !eT
      ;(Z[45] !== K ? ((I = { onCloseAutoFocus: K }), (Z[45] = K), (Z[46] = I)) : (I = Z[46]),
        Z[47] !== eT || Z[48] !== Q
          ? ((T = (e) => {
              e || eT || Q()
            }),
            (Z[47] = eT),
            (Z[48] = Q),
            (Z[49] = T))
          : (T = Z[49]),
        Z[50] !== em || Z[51] !== ex || Z[52] !== ev || Z[53] !== eb || Z[54] !== X || Z[55] !== ee || Z[56] !== eL
          ? ((v = (e) => {
              ;(e.preventDefault(),
                !ex ||
                  ee.queryClient.isMutating({ mutationKey: eb, exact: !0 }) > 0 ||
                  ee.get(H.chatGptAuthenticatedAccountId$) !== em ||
                  !ee.get(eg.JW, "2369306882") ||
                  ee.get(C.jf, X).data?.gizmo.current_user_permission?.can_write !== !0 ||
                  (eu(!0), eh(null), null != eL && ev(eL)))
            }),
            (Z[50] = em),
            (Z[51] = ex),
            (Z[52] = ev),
            (Z[53] = eb),
            (Z[54] = X),
            (Z[55] = ee),
            (Z[56] = eL),
            (Z[57] = v))
          : (v = Z[57]),
        Z[58] === Symbol.for("react.memo_cache_sentinel")
          ? ((L = (0, a.jsx)(f.c7, {
              title: (0, a.jsx)(g.L3, {
                children: (0, a.jsx)(p.A, { id: "chatgptProjectHome.website.title", defaultMessage: "Add URL" }),
              }),
            })),
            (Z[58] = L))
          : (L = Z[58]),
        Z[59] === Symbol.for("react.memo_cache_sentinel")
          ? ((P = (0, a.jsx)(p.A, { id: "chatgptProjectHome.website.urlLabel", defaultMessage: "URL" })), (Z[59] = P))
          : (P = Z[59]),
        Z[60] !== er
          ? ((R = (0, a.jsx)("label", { className: "sr-only", htmlFor: er, children: P })), (Z[60] = er), (Z[61] = R))
          : (R = Z[61]))
      let eS = !ex || eT,
        eE = `${er}-description ${er}-error`
      ;(Z[62] !== et
        ? ((S = et.formatMessage({ id: "chatgptProjectHome.website.placeholder", defaultMessage: "Paste URL" })),
          (Z[62] = et),
          (Z[63] = S))
        : (S = Z[63]),
        Z[64] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (e) => {
              ;(eC(e.target.value), eh(null))
            }),
            (Z[64] = E))
          : (E = Z[64]),
        Z[65] !== er || Z[66] !== eP || Z[67] !== eS || Z[68] !== eE || Z[69] !== S || Z[70] !== eI
          ? ((M = (0, a.jsx)(es.pd, {
              id: er,
              autoFocus: !0,
              name: "project-website-url",
              type: "text",
              inputMode: "url",
              value: eI,
              disabled: eS,
              "aria-invalid": eP,
              "aria-describedby": eE,
              placeholder: S,
              onChange: E,
            })),
            (Z[65] = er),
            (Z[66] = eP),
            (Z[67] = eS),
            (Z[68] = eE),
            (Z[69] = S),
            (Z[70] = eI),
            (Z[71] = M))
          : (M = Z[71]))
      let eM = `${er}-description`
      ;(Z[72] === Symbol.for("react.memo_cache_sentinel")
        ? ((w = (0, a.jsx)(p.A, {
            id: "chatgptProjectHome.website.description",
            defaultMessage: "Add a website or web page by URL",
          })),
          (Z[72] = w))
        : (w = Z[72]),
        Z[73] !== eM
          ? ((N = (0, a.jsx)(g.rr, {
              className: "text-sm text-secondary select-none",
              children: (0, a.jsx)("span", { id: eM, children: w }),
            })),
            (Z[73] = eM),
            (Z[74] = N))
          : (N = Z[74]))
      let ew = `${er}-error`
      return (
        Z[75] !== eP || Z[76] !== ep
          ? ((O = eP
              ? (0, a.jsx)(p.A, {
                  id: "chatgptProjectHome.website.invalid",
                  defaultMessage: "That link isn\u2019t supported. Try again",
                })
              : ep),
            (Z[75] = eP),
            (Z[76] = ep),
            (Z[77] = O))
          : (O = Z[77]),
        Z[78] !== ew || Z[79] !== O
          ? ((F = (0, a.jsx)("div", { id: ew, className: "text-sm text-danger", role: "alert", children: O })),
            (Z[78] = ew),
            (Z[79] = O),
            (Z[80] = F))
          : (F = Z[80]),
        Z[81] !== R || Z[82] !== M || Z[83] !== N || Z[84] !== F
          ? ((D = (0, a.jsx)(f.OO, { children: (0, a.jsxs)(f.RW, { children: [R, M, N, F] }) })),
            (Z[81] = R),
            (Z[82] = M),
            (Z[83] = N),
            (Z[84] = F),
            (Z[85] = D))
          : (D = Z[85]),
        Z[86] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, a.jsx)(p.A, { id: "chatgptProjectHome.website.back", defaultMessage: "Back" })), (Z[86] = k))
          : (k = Z[86]),
        Z[87] !== eT || Z[88] !== J
          ? ((G = (0, a.jsx)(el.$, { color: "secondary", type: "button", disabled: eT, onClick: J, children: k })),
            (Z[87] = eT),
            (Z[88] = J),
            (Z[89] = G))
          : (G = Z[89]),
        Z[90] !== ex || Z[91] !== eT || Z[92] !== eI
          ? ((B = !ex || eT || "" === eI.trim()), (Z[90] = ex), (Z[91] = eT), (Z[92] = eI), (Z[93] = B))
          : (B = Z[93]),
        Z[94] === Symbol.for("react.memo_cache_sentinel")
          ? ((Y = (0, a.jsx)(p.A, { id: "chatgptProjectHome.website.add", defaultMessage: "Add" })), (Z[94] = Y))
          : (Y = Z[94]),
        Z[95] !== eT || Z[96] !== B
          ? (($ = (0, a.jsx)(el.$, { color: "primary", type: "submit", disabled: B, loading: eT, children: Y })),
            (Z[95] = eT),
            (Z[96] = B),
            (Z[97] = $))
          : ($ = Z[97]),
        Z[98] !== G || Z[99] !== $
          ? ((z = (0, a.jsx)(f.OO, { children: (0, a.jsxs)(f.Es, { children: [G, $] }) })),
            (Z[98] = G),
            (Z[99] = $),
            (Z[100] = z))
          : (z = Z[100]),
        Z[101] !== v || Z[102] !== D || Z[103] !== z
          ? ((V = (0, a.jsxs)(f.R4, { as: "form", noValidate: !0, onSubmit: v, children: [L, D, z] })),
            (Z[101] = v),
            (Z[102] = D),
            (Z[103] = z),
            (Z[104] = V))
          : (V = Z[104]),
        Z[105] !== eR || Z[106] !== I || Z[107] !== T || Z[108] !== V
          ? ((q = (0, a.jsx)(g.lG, {
              open: !0,
              showDialogClose: eR,
              size: "compact",
              variant: "chatgpt",
              contentProps: I,
              onOpenChange: T,
              children: V,
            })),
            (Z[105] = eR),
            (Z[106] = I),
            (Z[107] = T),
            (Z[108] = V),
            (Z[109] = q))
          : (q = Z[109]),
        q
      )
    }
    function eY() {
      return { startedAtMs: performance.now() }
    }
    function e$() {
      return !1
    }
    function ez(e, t, n) {
      let a = e.get(h.T$),
        r = { operation: "create", result: t, connector_type: "website" }
      ;(a.count("projects", "connector_scope_operation", r),
        a.hist("projects", "connector_scope_operation_duration_ms", r, Math.max(0, Math.round(performance.now() - n))))
    }
    function eV(e, t, n) {
      let a = e.get(h.T$),
        r = { interaction: "project_source_attachment", result: t, source_type: "url" }
      ;(a.count("projects", "latency_interaction", r),
        a.hist("projects", "latency_interaction_duration_ms", r, Math.max(0, Math.round(performance.now() - n))))
    }
    function eq(e) {
      let t,
        n,
        v,
        L,
        P,
        R,
        S,
        E,
        M,
        w,
        H,
        N,
        O,
        F,
        D = (0, r.c)(66),
        {
          fileLimitBanner: k,
          onClose: U,
          onFilesSelected: B,
          disabled: $,
          isFileLimitReached: z,
          onCloseAutoFocus: V,
          projectId: q,
          initialConnector: Z,
        } = e,
        W = void 0 !== $ && $,
        J = (0, c.gh)(j.u),
        Q = (0, u.A)(),
        K = (0, b.a)(),
        X = (0, A.m)(B),
        ee = (0, i.useRef)(void 0)
      D[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new WeakMap()), (D[0] = t)) : (t = D[0])
      let et = (0, i.useRef)(t),
        [en, er] = (0, i.useState)(Z ?? null),
        eo = (0, c.Ul)(T.Ry),
        el = null != en && "object" == typeof en
      D[1] !== eo || D[2] !== el || D[3] !== en
        ? ((n =
            el &&
            eo.some(
              (e) =>
                e.type === en.connectorType && e.connectorIds.some((e) => (0, m.$)(e) === (0, m.$)(en.connectorId)),
            )),
          (D[1] = eo),
          (D[2] = el),
          (D[3] = en),
          (D[4] = n))
        : (n = D[4])
      let es = n,
        ec = W || (void 0 !== z && z),
        {
          getRootProps: ei,
          getInputProps: ed,
          inputRef: ep,
          isDragActive: eh,
          open: em,
        } = (0, d.V)({
          disabled: ec,
          getFilesFromEvent: o.e,
          maxSize: I.ZM,
          multiple: !0,
          noClick: !1,
          noKeyboard: !0,
          noDragEventsBubbling: !0,
          preventDropOnDocument: !0,
          onDrop: (e, t, n) => {
            let a = et.current.get(n)
            ;(et.current.delete(n),
              !eg.current?.isConnected ||
                eg.current.disabled ||
                (0 === e.length && 0 === t.length
                  ? a?.canceled()
                  : (null == a || a.fileSelected()) &&
                    (t.length > 0 && (a?.filesRejected(), (0, eS.bG)(J)),
                    e.length > 0 ? X.current(e, a) : t.length > 0 && a?.completed("failed"))))
          },
          onError: () => {
            eg.current?.isConnected &&
              !eg.current.disabled &&
              J.get(x.Id).danger(
                (0, a.jsx)(p.A, {
                  id: "chatgptConversations.projectHome.addSourcesDialog.fileReadFailed",
                  defaultMessage: "Could not read the files. Try Upload instead",
                }),
                { errorAnalytics: { toastId: "chatgptConversations.projectHome.addSourcesDialog.fileReadFailed" } },
              )
          },
        }),
        eg = ep
      D[5] !== U
        ? ((v = () => {
            ;(ee.current?.canceled(), (ee.current = void 0), U())
          }),
          (D[5] = U),
          (D[6] = v))
        : (v = D[6])
      let ef = (0, i.useEffectEvent)(v)
      ;(D[7] !== eg.current || D[8] !== ef
        ? ((L = () => {
            let e = eg.current
            return (
              e?.addEventListener("cancel", ef),
              () => {
                e?.removeEventListener("cancel", ef)
              }
            )
          }),
          (D[7] = eg.current),
          (D[8] = ef),
          (D[9] = L))
        : (L = D[9]),
        D[10] !== eg ? ((P = [eg]), (D[10] = eg), (D[11] = P)) : (P = D[11]),
        (0, i.useEffect)(L, P),
        D[12] !== K || D[13] !== V
          ? ((R = (e) => {
              K() ? e.preventDefault() : V?.(e)
            }),
            (D[12] = K),
            (D[13] = V),
            (D[14] = R))
          : (R = D[14]))
      let e_ = R,
        ey = ec || (null != en && "library" !== en)
      D[15] !== ed || D[16] !== ey
        ? ((S = ed({ disabled: ey, hidden: !0, name: "project-source-files" })),
          (D[15] = ed),
          (D[16] = ey),
          (D[17] = S))
        : (S = D[17])
      let ex = S
      return (
        D[18] !== ex
          ? ((E = (e) => {
              let t = ee.current
              ;((ee.current = void 0), null != t && et.current.set(e, t), ex.onChange?.(e))
            }),
            (D[18] = ex),
            (D[19] = E))
          : (E = D[19]),
        D[20] !== ex || D[21] !== E
          ? ((M = (0, a.jsx)("input", { ...ex, onChange: E })), (D[20] = ex), (D[21] = E), (D[22] = M))
          : (M = D[22]),
        D[23] !== W || D[24] !== e_ || D[25] !== es || D[26] !== U || D[27] !== q || D[28] !== en
          ? ((w =
              null != en &&
              "object" == typeof en &&
              es &&
              (en.connected
                ? (0, a.jsx)(eu, {
                    connectorType: en.connectorType,
                    disabled: W,
                    initialUrl: en.originalUrl,
                    projectId: q,
                    onBack: () => er(null),
                    onClose: U,
                    onCloseAutoFocus: e_,
                  })
                : (0, a.jsx)(ea, {
                    connectorId: en.connectorId,
                    connectorType: en.connectorType,
                    projectId: q,
                    originalUrl: en.originalUrl,
                    onClose: () => er(null),
                    onConnected: () => er({ ...en, connected: !0 }),
                  }))),
            (D[23] = W),
            (D[24] = e_),
            (D[25] = es),
            (D[26] = U),
            (D[27] = q),
            (D[28] = en),
            (D[29] = w))
          : (w = D[29]),
        D[30] !== W || D[31] !== e_ || D[32] !== U || D[33] !== q || D[34] !== en
          ? ((H =
              "website" === en &&
              (0, a.jsx)(eB, { disabled: W, projectId: q, onBack: () => er(null), onClose: U, onCloseAutoFocus: e_ })),
            (D[30] = W),
            (D[31] = e_),
            (D[32] = U),
            (D[33] = q),
            (D[34] = en),
            (D[35] = H))
          : (H = D[35]),
        D[36] !== W || D[37] !== e_ || D[38] !== ec || D[39] !== U || D[40] !== em || D[41] !== q || D[42] !== en
          ? ((N =
              "library" === en &&
              (0, a.jsx)(eM, {
                disabled: W,
                projectId: q,
                onClose: U,
                onCloseAutoFocus: e_,
                onUploadFiles: ec
                  ? void 0
                  : (e) => {
                      ;((ee.current = e), er(null), e.shown(), em())
                    },
              })),
            (D[36] = W),
            (D[37] = e_),
            (D[38] = ec),
            (D[39] = U),
            (D[40] = em),
            (D[41] = q),
            (D[42] = en),
            (D[43] = N))
          : (N = D[43]),
        D[44] !== W ||
        D[45] !== k ||
        D[46] !== ei ||
        D[47] !== e_ ||
        D[48] !== Q ||
        D[49] !== es ||
        D[50] !== el ||
        D[51] !== eh ||
        D[52] !== ec ||
        D[53] !== U ||
        D[54] !== B ||
        D[55] !== em ||
        D[56] !== q ||
        D[57] !== J ||
        D[58] !== en
          ? ((O =
              (null == en || "text" === en || (el && !es)) &&
              (0, a.jsx)(g.lG, {
                autoFocusCloseButton: "text" !== en,
                open: !0,
                contentProps: {
                  "aria-describedby": void 0,
                  onCloseAutoFocus: e_,
                  onDragOverCapture: ec ? eW : void 0,
                  onDropCapture: ec ? eZ : void 0,
                },
                onOpenChange: (e) => {
                  e || U()
                },
                size: "text" === en ? "share" : "default",
                variant: "chatgpt",
                children:
                  "text" === en
                    ? (0, a.jsx)(eO, { disabled: ec, onBack: () => er(null), onFilesSelected: B, projectId: q })
                    : (0, a.jsxs)(f.R4, {
                        className: "overflow-y-auto",
                        size: "scrollable",
                        children: [
                          (0, a.jsx)(f.c7, {
                            className: "shrink-0 select-none",
                            title: (0, a.jsx)(g.L3, {
                              children: (0, a.jsx)(p.A, {
                                id: "chatgptConversations.projectHome.addSourcesDialog.title",
                                defaultMessage: "Add sources",
                              }),
                            }),
                          }),
                          (0, a.jsxs)(f.OO, {
                            className: "shrink-0",
                            children: [
                              k,
                              (0, a.jsxs)("button", {
                                ...ei({
                                  className: (0, s.A)(
                                    "relative flex min-h-68 w-full cursor-interaction flex-col items-center justify-center gap-2 rounded-2xl px-6 py-10 text-center text-sm text-secondary outline-none select-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed",
                                    eh && !ec && "bg-codex-drop-overlay/80",
                                  ),
                                  "aria-label": Q.formatMessage({
                                    id: "chatgptConversations.projectHome.addSourcesDialog.uploadLabel",
                                    defaultMessage: "Drag sources here or click to upload",
                                  }),
                                  disabled: ec,
                                  role: "button",
                                }),
                                type: "button",
                                children: [
                                  (0, a.jsx)(eH.q, { isDragActive: eh && !ec }),
                                  (0, a.jsx)(eF, { className: "size-6", "aria-hidden": !0, focusable: "false" }),
                                  (0, a.jsx)("span", {
                                    children: (0, a.jsx)(p.A, {
                                      id: "chatgptConversations.projectHome.addSourcesDialog.dragPrompt",
                                      defaultMessage: "Drag sources here",
                                    }),
                                  }),
                                ],
                              }),
                              (0, a.jsxs)("div", {
                                className: "mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4",
                                children: [
                                  (0, a.jsx)(G, {
                                    disabled: ec,
                                    icon: (0, a.jsx)(y._Ui, { className: "text-default" }),
                                    onSelect: em,
                                    children: (0, a.jsx)(p.A, {
                                      id: "chatgptConversations.projectHome.addSourcesDialog.uploadButton",
                                      defaultMessage: "Upload",
                                    }),
                                  }),
                                  (0, a.jsx)(eb, { disabled: W, onSelect: () => er("library"), projectId: q }),
                                  (0, a.jsx)(G, {
                                    disabled: ec,
                                    icon: (0, a.jsx)(_.I, { asset: l, className: "text-default" }),
                                    onSelect: () => {
                                      ;(J.get(h.T$).count("projects", "snorlax_add_text_modal_opened", {
                                        first_party_project_type:
                                          J.query.getData(C.jf, q)?.gizmo.gizmo_snorlax_type ?? "none",
                                      }),
                                        er("text"))
                                    },
                                    children: (0, a.jsx)(p.A, {
                                      id: "chatgptConversations.projectHome.addSourcesDialog.pasteText",
                                      defaultMessage: "Paste text",
                                    }),
                                  }),
                                  (0, a.jsx)(eD, { disabled: W, onSelect: () => er("website"), projectId: q }),
                                  (0, a.jsx)(Y, {
                                    disabled: W,
                                    projectId: q,
                                    onSelect: (e, t, n) => er({ connectorType: e, connectorId: t, connected: n }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
              })),
            (D[44] = W),
            (D[45] = k),
            (D[46] = ei),
            (D[47] = e_),
            (D[48] = Q),
            (D[49] = es),
            (D[50] = el),
            (D[51] = eh),
            (D[52] = ec),
            (D[53] = U),
            (D[54] = B),
            (D[55] = em),
            (D[56] = q),
            (D[57] = J),
            (D[58] = en),
            (D[59] = O))
          : (O = D[59]),
        D[60] !== M || D[61] !== w || D[62] !== H || D[63] !== N || D[64] !== O
          ? ((F = (0, a.jsxs)(a.Fragment, { children: [M, w, H, N, O] })),
            (D[60] = M),
            (D[61] = w),
            (D[62] = H),
            (D[63] = N),
            (D[64] = O),
            (D[65] = F))
          : (F = D[65]),
        F
      )
    }
    function eZ(e) {
      return e.preventDefault()
    }
    function eW(e) {
      return e.preventDefault()
    }
  },
  JwwD(e, t, n) {
    var a = n("dSuP"),
      r = n("SPnB"),
      o = n("vq5I"),
      l = n("yGJW")
    n.d(
      t,
      {},
      {
        Q: function (e, t, { isBulkSelection: n }) {
          let s = e.get(r.chatGptAuthenticatedAccountId$),
            c = e.get(r.chatGptAuthenticatedUserId$),
            i = new Set(t.libraryFileIds),
            d = new Map()
          for (let e of i) {
            if (0 === e.length) continue
            let t = (0, o.Pw)(e),
              n = d.get(t)
            ;(null == n &&
              ((n = { libraryFileIds: new Set(), pending: new Set(), canceled: !1, finished: !1 }), d.set(t, n)),
              n.libraryFileIds.add(e),
              n.pending.add(e))
          }
          let u = { ...t, isFavorited: n || 1 !== i.size ? void 0 : t.isFavorited },
            p = (t, n, i) => {
              if (n.length > 0 && (0, r.MI)(e, { accountId: s, userId: c })) {
                let r = new Set(n.map(o.Pw))
                ;(0, l.yy)(e, a.Y9, {
                  ...u,
                  action: t,
                  libraryFileIds: JSON.stringify({ libraryFileIds: n }).length <= 2e3 ? n : void 0,
                  provider: 1 === r.size ? r.values().next().value : void 0,
                  error: null == i ? void 0 : { type: i.type, code: i.code },
                })
              }
            },
            h = (e, t, n) => {
              for (let a of e) {
                let e = d.get((0, o.Pw)(a))
                if (null == e || e.finished || !e.pending.delete(a)) continue
                if (("excluded" === t && e.libraryFileIds.delete(a), "canceled" === t)) {
                  e.canceled = !0
                  continue
                }
                if ("failed" !== t && (e.pending.size > 0 || e.canceled || 0 === e.libraryFileIds.size)) continue
                e.finished = !0
                let r = [...e.libraryFileIds]
                ;(p("CHATGPT_FILE_LIBRARY_ATTACH_ACTION_CONFIRMED", r),
                  p(
                    "failed" !== t
                      ? "CHATGPT_FILE_LIBRARY_ATTACH_ACTION_ATTACHED"
                      : "CHATGPT_FILE_LIBRARY_ATTACH_ACTION_FAILED",
                    r,
                    "failed" === t
                      ? { type: n?.type ?? "CHATGPT_FILE_LIBRARY_ERROR_TYPE_INVALID_RESPONSE", code: n?.code }
                      : void 0,
                  ))
              }
            }
          return {
            attached: (e) => h(e, "attached"),
            failed: (e, t) => h(e, "failed", t),
            canceled: (e) => h(e, "canceled"),
            excluded: (e) => h(e, "excluded"),
          }
        },
      },
    )
  },
  F1Es(e, t, n) {
    var a = n("ianF")
    let r = new WeakSet(),
      o = new WeakSet()
    n.d(
      t,
      {},
      {
        S: function (e, t, n, l) {
          let s,
            c = e.getQueryCache(),
            i = c.find({ queryKey: t, exact: !0 })
          if (null == i) return n()
          r.add(i)
          let d = !1,
            u = c.subscribe((e) => {
              if (e.query === i) {
                if ("removed" === e.type) return void u()
                if ("updated" === e.type)
                  if ("fetch" === e.action.type) {
                    if (d) return void u()
                    ;((d = !0), (s = l?.(i)))
                  } else {
                    if (!d) return
                    ;("success" !== e.action.type || e.action.manual) && "error" !== e.action.type
                      ? "setState" === e.action.type && "idle" === i.state.fetchStatus && u()
                      : (("error" === e.action.type && e.action.error instanceof a.cc) ||
                          s?.("success" === e.action.type),
                        (s = void 0),
                        u())
                  }
              }
            })
          try {
            return n()
          } finally {
            ;(d && null != i.promise && o.add(i.promise), r.delete(i), (d && null != l) || u())
          }
        },
        e: function (e, t = "active") {
          return null != e && (r.has(e) || ("active" === t && null != e.promise && o.has(e.promise)))
            ? "CHATGPT_FILE_LIBRARY_LOAD_TRIGGER_USER_RETRY"
            : void 0
        },
      },
    )
  },
  ArQy(e, t, n) {
    n.d(t, { i: () => h, U: () => p })
    var a = n("zPtR"),
      r = n("dSuP"),
      o = n("SPnB"),
      l = n("T8X0"),
      s = n("vq5I"),
      c = n("JwwD"),
      i = n("F1Es"),
      d = n("yGJW")
    let u = {
      imanage: void 0,
      native: "CHATGPT_FILE_LIBRARY_MENU_ACTION_LIBRARY_VISIBILITY",
      google_drive: "CHATGPT_FILE_LIBRARY_MENU_ACTION_GOOGLE_DRIVE_VISIBILITY",
      box: "CHATGPT_FILE_LIBRARY_MENU_ACTION_BOX_VISIBILITY",
      dropbox: "CHATGPT_FILE_LIBRARY_MENU_ACTION_DROPBOX_VISIBILITY",
      sharepoint: "CHATGPT_FILE_LIBRARY_MENU_ACTION_SHAREPOINT_VISIBILITY",
      onedrive: "CHATGPT_FILE_LIBRARY_MENU_ACTION_ONEDRIVE_VISIBILITY",
    }
    function p(e, t, n, a, r) {
      return (0, i.S)(e, t, r, (r) => {
        let o = n?.startLoad(
          r.state.fetchMeta?.fetchMore?.direction === "forward" ? "append" : "refresh",
          a,
          "CHATGPT_FILE_LIBRARY_LOAD_TRIGGER_USER_RETRY",
        )
        return (n) =>
          o?.({
            success: n,
            files: e.getQueryData(t)?.pages.flatMap((e) => e.items.flatMap((e) => ("file" === e.kind ? [e.file] : []))),
          })
      })
    }
    function h(e, { conversationId: t, entryPoint: n, libraryOrigin: i }) {
      let p,
        m = e.get(o.chatGptAuthenticatedAccountId$),
        g = e.get(o.chatGptAuthenticatedUserId$),
        f = () => (0, o.MI)(e, { accountId: m, userId: g }),
        _ = {
          sessionId: crypto.randomUUID(),
          libraryVariant: "CHATGPT_FILE_LIBRARY_VARIANT_ATTACHMENT_PICKER",
          get productExperience() {
            return "work" === e.get(l.uI) ? "work" : "chat"
          },
        },
        y = !1,
        x = !1,
        j = !1,
        b = 0,
        A = new Set()
      return {
        startAttachment(a) {
          if (f() && "CHATGPT_FILE_LIBRARY_ENTRY_POINT_COMPOSER" === n)
            return (0, c.Q)(
              e,
              { ..._, conversationId: t, entrypoint: "composer_library_picker", libraryFileIds: a },
              { isBulkSelection: !0 },
            )
        },
        shown(a, o, l) {
          ;((j = !1),
            !y &&
              !x &&
              f() &&
              ((y = !0),
              (0, d.yy)(e, r.N6, {
                ..._,
                action: "CHATGPT_FILE_LIBRARY_ACTION_SHOWN",
                libraryOrigin: i,
                conversationId: t,
                entryPoint: n,
                layout: "grid" === a ? "CHATGPT_FILE_LIBRARY_LAYOUT_GRID" : "CHATGPT_FILE_LIBRARY_LAYOUT_LIST",
                visibleProviders: o?.map((e) => s.TP[e]).filter((e) => null != e),
                googleDriveVisible: l ? o?.includes("google_drive") : void 0,
              })))
        },
        dismissed() {
          !y ||
            x ||
            j ||
            ((j = !0),
            queueMicrotask(() => {
              !j ||
                x ||
                ((x = !0),
                y &&
                  f() &&
                  (0, d.yy)(e, r.N6, {
                    ..._,
                    action: "CHATGPT_FILE_LIBRARY_ACTION_DISMISSED",
                    libraryOrigin: i,
                    conversationId: t,
                  }))
            }))
        },
        layoutChanged(n) {
          f() &&
            (0, d.yy)(e, r.N6, {
              ..._,
              action: "CHATGPT_FILE_LIBRARY_ACTION_VIEW_CHANGED",
              changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_LAYOUT",
              layout: "grid" === n ? "CHATGPT_FILE_LIBRARY_LAYOUT_GRID" : "CHATGPT_FILE_LIBRARY_LAYOUT_LIST",
              libraryOrigin: i,
              conversationId: t,
            })
        },
        providerMenuShown(t) {
          y &&
            !x &&
            !j &&
            f() &&
            (0, d.yy)(e, r.fS, {
              sessionId: _.sessionId,
              libraryVariant: _.libraryVariant,
              menuKind: "CHATGPT_FILE_LIBRARY_MENU_KIND_PICKER_MORE",
              availableActionSet: t.map((e) => u[e]).filter((e) => null != e),
            })
        },
        providersChanged(n, a) {
          f() &&
            (0, d.yy)(e, r.N6, {
              ..._,
              action: "CHATGPT_FILE_LIBRARY_ACTION_VIEW_CHANGED",
              changedProperty: "CHATGPT_FILE_LIBRARY_CHANGED_PROPERTY_PROVIDER_VISIBILITY",
              changedProvider: s.TP[n],
              visibleProviders: a.map((e) => s.TP[e]).filter((e) => null != e),
              provider: 1 === a.length ? s.TP[a[0]] : void 0,
              googleDriveVisible: a.includes("google_drive"),
              libraryOrigin: i,
              conversationId: t,
            })
        },
        startUpload() {
          if (y && !x && !j && f())
            return (function (e, { sessionId: t, libraryVariant: n }, a) {
              let o = "pending",
                l = !1,
                c = (o, l) => {
                  a() && (0, d.yy)(e, r.QD, { sessionId: t, libraryVariant: n, action: o, error: l })
                }
              return {
                shown() {
                  "pending" === o && ((o = "shown"), c("CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_SHOWN"))
                },
                canceled() {
                  "settled" !== o && ((o = "settled"), c("CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_CANCELED"))
                },
                fileSelected: () =>
                  "shown" === o &&
                  !!a() &&
                  ((o = "selected"), c("CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_FILE_SELECTED"), !0),
                filesRejected() {
                  l = !0
                },
                completed(e, t) {
                  let n
                  if ("selected" !== o) return
                  o = "settled"
                  let a = "partial" === e || ("success" === e && l)
                  ;(("success" !== e || a) &&
                    null == (n = (0, s.QJ)(t)) &&
                    l &&
                    (n = { type: "CHATGPT_FILE_LIBRARY_ERROR_TYPE_BAD_REQUEST" }),
                    n?.type === "CHATGPT_FILE_LIBRARY_ERROR_TYPE_MISSING_LIBRARY_FILE" &&
                      (n.type = "CHATGPT_FILE_LIBRARY_ERROR_TYPE_BAD_REQUEST"),
                    n?.httpStatus != null && n.httpStatus < 400 && (n.httpStatus = void 0))
                  let r = "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_UPLOAD_SUCCEEDED"
                  ;("failed" === e
                    ? (r = "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_UPLOAD_FAILED")
                    : a && (r = "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_UPLOAD_PARTIAL"),
                    c(r, n))
                },
              }
            })(e, _, f)
        },
        upload() {
          f() &&
            (0, d.yy)(e, r.QD, {
              sessionId: _.sessionId,
              libraryVariant: _.libraryVariant,
              action: "CHATGPT_FILE_LIBRARY_UPLOAD_ACTION_TAPPED",
            })
        },
        startLoad(n, o, l) {
          "refresh" === n && (b += 1)
          let c = b,
            i = crypto.randomUUID(),
            u = performance.now(),
            p = !1,
            h = {
              ..._,
              loadType:
                "append" === n ? "CHATGPT_FILE_LIBRARY_LOAD_TYPE_APPEND" : "CHATGPT_FILE_LIBRARY_LOAD_TYPE_REFRESH",
              operationId: i,
              provider: 1 === o.length ? s.TP[o[0]] : void 0,
              conversationId: t,
              libraryOrigin: "CHATGPT_FILE_LIBRARY_ORIGIN_COMPOSER_MENU",
            }
          return (
            null != l && !x && !j && f() && (0, d.yy)(e, r.Xz, { ...h, trigger: l }),
            ({ success: t, files: o }) => {
              if (!p && !x && !j && c === b && f()) {
                if (((p = !0), t && null != o)) for (let e of ("refresh" === n && A.clear(), o)) A.add(e.file_id)
                ;(0, d.yy)(e, r.Xz, {
                  ...h,
                  success: t,
                  errorType: t ? void 0 : "request_failed",
                  itemCount: t ? (0, a.PZ)(A.size) : void 0,
                  latencyMs: (0, a.N3)(Math.max(0, performance.now() - u), "round"),
                })
              }
            }
          )
        },
        resultsShown({
          query: t,
          files: n,
          loadedFiles: o,
          sharedItems: l,
          hasProviderFilter: s,
          hasNextPage: c,
          isSearchResult: i,
          partialResults: u,
          searchQueryId: h,
        }) {
          let m
          if (x || j || !f()) return
          for (let e of (A.clear(), o)) A.add(e.file_id)
          let g = n.length + l.length
          if (0 === g)
            if (t.trim().length > 0 && i) {
              if (null == h || c || u) return
              m = "CHATGPT_FILE_LIBRARY_EMPTY_REASON_QUERY_NO_MATCH"
            } else
              s
                ? (m = "CHATGPT_FILE_LIBRARY_EMPTY_REASON_FILTER")
                : 0 === t.trim().length && 0 === o.length && (m = "CHATGPT_FILE_LIBRARY_EMPTY_REASON_NO_LIBRARY_FILES")
          let y = JSON.stringify([t, h, n.map((e) => e.id), l.map((e) => e.id), s, m])
          y !== p &&
            ((p = y), (0, d.yy)(e, r.oq, { ..._, visibleItemCount: (0, a.PZ)(g), emptyReason: m, searchQueryId: h }))
        },
        selectionChanged({ item: n, changedItems: o, libraryFileIds: l, folderIds: c, selectedCount: u }) {
          if (0 === o.length || !f()) return
          let p = new Set((null == n ? o : [n]).map((e) => (0, s.Pw)(e.id)))
          ;(0, d.yy)(e, r.pG, {
            ..._,
            interactionType:
              null != n && (l.includes(n.id) || c.includes(n.id))
                ? "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_SELECTED"
                : "CHATGPT_FILE_LIBRARY_FILE_INTERACTION_TYPE_DESELECTED",
            artifactId: null == n || ("kind" in n && "directory" === n.kind) ? void 0 : (n.file_id ?? n.id),
            fileCategory: null != n && "library_file_category" in n ? (n.library_file_category ?? void 0) : void 0,
            selectedCount: (0, a.PZ)(u),
            libraryFileIds: l,
            changedLibraryFileIds: o.filter((e) => !("kind" in e) || "file" === e.kind).map((e) => e.id),
            changedFolderIds: o.filter((e) => "kind" in e && "directory" === e.kind).map((e) => e.id),
            folderIds: c,
            libraryOrigin: i,
            conversationId: t,
            provider: 1 === p.size ? p.values().next().value : void 0,
          })
        },
      }
    }
  },
  hyix(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      o = n("AApV"),
      l = n("Uokk"),
      s = n("fUne"),
      c = n("cZk2"),
      i = n("Bbed"),
      d = n("O8Pw")
    let u = (0, i._)(async () => (await n.e(990574).then(() => n("ILeH"))).LibraryFilePickerDialog, {
        fallback: (e) => (0, a.jsx)(h, { ...e }),
        errorFallback: (e) => (0, a.jsx)(h, { ...e, failed: !0 }),
      }),
      p = (0, i._)(async () => (await n.e(990574).then(() => n("ILeH"))).LibraryFilePicker, {
        fallback: (e) => (0, a.jsx)(h, { ...e, embedded: !0 }),
        errorFallback: (e) => (0, a.jsx)(h, { ...e, embedded: !0, failed: !0 }),
      })
    function h(e) {
      let t,
        n,
        o,
        i,
        u = (0, r.c)(20),
        { open: p, onOpenChange: h, onCloseAutoFocus: m, failed: g, embedded: f, header: _ } = e,
        y = void 0 !== g && g,
        x = void 0 !== f && f,
        j = (0, d.Tq)()
      if (y) {
        let e
        ;(u[0] !== j
          ? ((e = j
              ? (0, a.jsx)(l.A, {
                  id: "library.filePicker.loadError.space",
                  defaultMessage: "Couldn\u2019t open Space",
                })
              : (0, a.jsx)(l.A, { id: "library.filePicker.loadError", defaultMessage: "Couldn\u2019t open Library" })),
            (u[0] = j),
            (u[1] = e))
          : (e = u[1]),
          (t = e))
      } else {
        let e
        ;(u[2] !== j
          ? ((e = j
              ? (0, a.jsx)(l.A, { id: "library.filePicker.loading.space", defaultMessage: "Loading Space\u2026" })
              : (0, a.jsx)(l.A, { id: "library.filePicker.loading", defaultMessage: "Loading Library\u2026" })),
            (u[2] = j),
            (u[3] = e))
          : (e = u[3]),
          (t = e))
      }
      return (
        u[4] !== x || u[5] !== t
          ? ((n = x ? (0, a.jsx)(s.L3, { asChild: !0, children: (0, a.jsx)("span", { children: t }) }) : t),
            (u[4] = x),
            (u[5] = t),
            (u[6] = n))
          : (n = u[6]),
        u[7] !== x || u[8] !== y || u[9] !== _ || u[10] !== t
          ? ((o =
              x && null != _
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      _,
                      (0, a.jsx)("p", { className: "px-5 text-sm text-secondary", role: "status", children: t }),
                      y &&
                        (0, a.jsx)("p", {
                          className: "px-5 text-sm text-secondary",
                          children: (0, a.jsx)(l.A, {
                            id: "codex.dialogLoadState.reload",
                            defaultMessage: "Reload the app and try again",
                          }),
                        }),
                    ],
                  })
                : void 0),
            (u[7] = x),
            (u[8] = y),
            (u[9] = _),
            (u[10] = t),
            (u[11] = o))
          : (o = u[11]),
        u[12] !== x || u[13] !== y || u[14] !== m || u[15] !== h || u[16] !== p || u[17] !== n || u[18] !== o
          ? ((i = (0, a.jsx)(c.k, {
              open: p,
              onOpenChange: h,
              onCloseAutoFocus: m,
              failed: y,
              embedded: x,
              title: n,
              children: o,
            })),
            (u[12] = x),
            (u[13] = y),
            (u[14] = m),
            (u[15] = h),
            (u[16] = p),
            (u[17] = n),
            (u[18] = o),
            (u[19] = i))
          : (i = u[19]),
        i
      )
    }
    n.d(
      t,
      {},
      {
        LibraryFilePickerDialog: function (e) {
          let t,
            n = (0, r.c)(3),
            [l, s] = (0, o.useState)(e.open)
          return (
            e.open && !l && s(!0),
            n[0] !== l || n[1] !== e
              ? ((t = l ? (0, a.jsx)(u, { ...e }) : null), (n[0] = l), (n[1] = e), (n[2] = t))
              : (t = n[2]),
            t
          )
        },
        Z: p,
      },
    )
  },
  ecE5(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      o = n("AApV"),
      l = n("Uokk"),
      s = n("FROa"),
      c = n("lmaZ")
    ;(n("FvYa"), n("ygO2"), n("fUne"), n("mUDD"))
    var i = n("cZk2"),
      d = n("Bbed")
    n("A2O5")
    let u = (0, d._)(
      async () => (await Promise.all([n.e(779630), n.e(917709)]).then(() => n("WAVn"))).AppConnectModal,
      { suspendToParent: !0, errorFallback: (e) => (0, a.jsx)(p, { ...e, failed: !0 }) },
    )
    function p(e) {
      let t,
        n,
        d,
        u,
        p,
        h,
        m = (0, r.c)(23),
        {
          app: g,
          connectorId: f,
          onOpenChange: _,
          onUserDismissed: y,
          onPreloadFailed: x,
          failed: j,
          embedded: b,
          installLoading: A,
        } = e,
        I = void 0 !== j && j,
        C = (0, o.useRef)(!1),
        T = null != g || null != f
      ;(m[0] !== I || m[1] !== x || m[2] !== T
        ? ((t = () => {
            T && I && null != x && !C.current && ((C.current = !0), x())
          }),
          (n = [I, x, T]),
          (m[0] = I),
          (m[1] = x),
          (m[2] = T),
          (m[3] = t),
          (m[4] = n))
        : ((t = m[3]), (n = m[4])),
        (0, o.useEffect)(t, n),
        m[5] !== _ || m[6] !== y
          ? ((d = (e) => {
              ;(e || y?.(), _(e))
            }),
            (m[5] = _),
            (m[6] = y),
            (m[7] = d))
          : (d = m[7]))
      let v = d
      if (!I && A) {
        let e, t
        return (
          m[8] !== A ? ((e = A()), (m[8] = A), (m[9] = e)) : (e = m[9]),
          m[10] !== v || m[11] !== e
            ? ((t = (0, a.jsx)(s.YM, { loading: !0, onOpenChange: v, children: e })),
              (m[10] = v),
              (m[11] = e),
              (m[12] = t))
            : (t = m[12]),
          t
        )
      }
      return (
        m[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, a.jsx)(l.A, {
              id: "appConnectModal.loadError",
              defaultMessage: "Couldn\u2019t open app connection",
            })),
            (m[13] = u))
          : (u = m[13]),
        m[14] !== b || m[15] !== I
          ? ((p = I ? null : (0, a.jsx)(c.$, { embedded: b })), (m[14] = b), (m[15] = I), (m[16] = p))
          : (p = m[16]),
        m[17] !== b || m[18] !== I || m[19] !== v || m[20] !== T || m[21] !== p
          ? ((h = (0, a.jsx)(i.k, {
              open: T,
              size: "setup",
              onOpenChange: v,
              failed: I,
              embedded: b,
              title: u,
              children: p,
            })),
            (m[17] = b),
            (m[18] = I),
            (m[19] = v),
            (m[20] = T),
            (m[21] = p),
            (m[22] = h))
          : (h = m[22]),
        h
      )
    }
    n.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            n,
            l = (0, r.c)(6),
            s = null != e.app || null != e.connectorId,
            [c, i] = (0, o.useState)(s)
          ;(s && !c && i(!0),
            l[0] !== e
              ? ((t = (function (e) {
                  let { app: t, isAppInstall: n, embedded: a } = e
                })(e)),
                (l[0] = e),
                (l[1] = t))
              : (t = l[1]))
          let d = t
          return (
            l[2] !== c || l[3] !== d || l[4] !== e
              ? ((n = c
                  ? (0, a.jsx)(o.Suspense, {
                      fallback:
                        !1 === e.showLoadingDialog || e.allowDirectOAuth
                          ? null
                          : (0, a.jsx)(p, { ...e, installLoading: d }),
                      children: (0, a.jsx)(u, { ...e, installLoading: d }),
                    })
                  : null),
                (l[2] = c),
                (l[3] = d),
                (l[4] = e),
                (l[5] = n))
              : (n = l[5]),
            n
          )
        },
        s: function () {
          return u.prefetch()
        },
      },
    )
  },
}
//# sourceMappingURL=900007.9af6867231.js.map
