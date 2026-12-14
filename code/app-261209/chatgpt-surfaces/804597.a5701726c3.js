export const __rspack_esm_ids = [804597]
export const __webpack_modules__ = {
  BBpL(e, t, a) {
    a.d(t, { k: () => y, M: () => g })
    var n = a("alUj"),
      i = a("niyd"),
      l = a("on57"),
      s = a("AApV"),
      r = a("Uokk"),
      o = a("ygO2"),
      c = a("bVeK"),
      d = a("BrP7"),
      u = a("nsuH"),
      m = a("D57w")
    let h = new (a("VpTR").q)({ max: 64 })
    function f(e) {
      let t,
        a,
        l = (0, i.c)(7),
        { emoji: r } = e,
        [o, c] = (0, s.useState)(!1)
      if (o) {
        let e
        return (
          l[0] !== r
            ? ((e = (0, n.jsx)("span", {
                className:
                  "flex size-full items-center justify-center bg-(--color-background-activity-soft) leading-none",
                children: r,
              })),
              (l[0] = r),
              (l[1] = e))
            : (e = l[1]),
          e
        )
      }
      return (
        l[2] !== r
          ? ((t = (e) => {
              e &&
                !(function (e, t) {
                  if ("u" < typeof CanvasRenderingContext2D) return !1
                  let a = e.getContext("2d", { willReadFrequently: !0 })
                  if (!a) return !1
                  let n = h.get(t)
                  if (!n) {
                    if (
                      !(n = (function (e, t) {
                        let a
                        ;((e.canvas.width = e.canvas.height = 128),
                          (e.font = '80px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif'),
                          (e.textAlign = "center"),
                          (e.textBaseline = "middle"),
                          e.translate(64, 64))
                        let n = Math.min(1, 128 / e.measureText(t).width)
                        ;(e.scale(n, n), e.fillText(t, 0, 0))
                        try {
                          a = e.getImageData(0, 0, 128, 128)
                        } catch {
                          return
                        }
                        let i = 128,
                          l = 128,
                          s = -1,
                          r = -1,
                          o = 0,
                          c = 0,
                          d = 0,
                          u = 0
                        for (let e = 0; e < 128; e++)
                          for (let t = 0; t < 128; t++) {
                            let n = (128 * e + t) * 4,
                              m = a.data[n + 3]
                            m &&
                              ((o += a.data[n] * m),
                              (c += a.data[n + 1] * m),
                              (d += a.data[n + 2] * m),
                              (u += m),
                              (i = Math.min(i, t)),
                              (l = Math.min(l, e)),
                              (s = Math.max(s, t)),
                              (r = Math.max(r, e)))
                          }
                        if (o + c + d !== 0)
                          return {
                            pixels: a,
                            left: i,
                            top: l,
                            width: s - i + 1,
                            height: r - l + 1,
                            tint: (function (e, t, a) {
                              let n = Math.min(1.2 * e, 255),
                                i = Math.min(1.2 * t, 255),
                                l = Math.min(1.2 * a, 255),
                                s = (0.299 * n + 0.587 * i + 0.114 * l) / 255
                              if (s > 0.85) return ""
                              let r = `rgb(${n} ${i} ${l} / 0.1)`,
                                o = `rgb(${1.6 * n} ${1.6 * i} ${1.6 * l} / ${0.15 + 0.05 * s})`
                              return `light-dark(${r}, ${o})`
                            })(o / u, c / u, d / u),
                          }
                      })(a, t))
                    )
                      return !1
                    h.set(t, n)
                  }
                  return (
                    (e.width = n.width),
                    (e.height = n.height),
                    a.putImageData(n.pixels, -n.left, -n.top),
                    (e.style.backgroundColor = n.tint),
                    !0
                  )
                })(e, r) &&
                c(!0)
            }),
            (l[2] = r),
            (l[3] = t))
          : (t = l[3]),
        l[4] !== r || l[5] !== t
          ? ((a = (0, n.jsx)("canvas", {
              className: "size-full bg-secondary-soft-alt object-contain p-2.75",
              ref: t,
              children: r,
            })),
            (l[4] = r),
            (l[5] = t),
            (l[6] = a))
          : (a = l[6]),
        a
      )
    }
    function g(e) {
      let t,
        a,
        r,
        o,
        c,
        d,
        u,
        m,
        h,
        f,
        g,
        b,
        v,
        j = (0, i.c)(43),
        {
          title: _,
          subtitle: w,
          emoji: k,
          imageUrl: M,
          iconVariant: A,
          description: N,
          metadata: S,
          descriptionMode: I,
          hasToolbar: C,
          alignStart: T,
          progress: E,
          progressLabel: F,
          files: R,
          footer: z,
        } = e,
        D = void 0 === A ? "panel" : A,
        P = void 0 !== C && C,
        U = void 0 !== T && T,
        L = (0, s.useId)(),
        B = P && U && "pt-15.5"
      j[0] !== B ? ((t = (0, l.A)("flex min-h-0 flex-1 flex-col select-text", B)), (j[0] = B), (j[1] = t)) : (t = j[1])
      let O = P && (U ? "pt-0" : "pt-12")
      j[2] !== O
        ? ((a = (0, l.A)("flex min-h-0 flex-1 flex-col overflow-y-auto p-4", O)), (j[2] = O), (j[3] = a))
        : (a = j[3])
      let G = !U && "flex-col text-center"
      return (
        j[4] !== G ? ((r = (0, l.A)("flex items-center gap-3", G)), (j[4] = G), (j[5] = r)) : (r = j[5]),
        j[6] !== k || j[7] !== D || j[8] !== M
          ? ((o = (0, n.jsx)(y, { emoji: k, imageUrl: M, variant: D })), (j[6] = k), (j[7] = D), (j[8] = M), (j[9] = o))
          : (o = j[9]),
        j[10] !== _ || j[11] !== L
          ? ((c = (0, n.jsx)("h2", { id: L, title: _, className: "text-base font-semibold break-words", children: _ })),
            (j[10] = _),
            (j[11] = L),
            (j[12] = c))
          : (c = j[12]),
        j[13] !== w
          ? ((d = w && (0, n.jsx)("p", { className: "text-sm leading-5 text-secondary", children: w })),
            (j[13] = w),
            (j[14] = d))
          : (d = j[14]),
        j[15] !== c || j[16] !== d
          ? ((u = (0, n.jsxs)("div", { className: "flex w-full min-w-0 flex-col gap-1", children: [c, d] })),
            (j[15] = c),
            (j[16] = d),
            (j[17] = u))
          : (u = j[17]),
        j[18] !== o || j[19] !== u || j[20] !== r
          ? ((m = (0, n.jsxs)("div", { className: r, children: [o, u] })),
            (j[18] = o),
            (j[19] = u),
            (j[20] = r),
            (j[21] = m))
          : (m = j[21]),
        j[22] !== N || j[23] !== I
          ? ((h =
              N &&
              ("expandable" === I
                ? (0, n.jsx)(p, { description: N }, N)
                : (0, n.jsx)("p", {
                    className: (0, l.A)("text-sm leading-5 text-secondary", "clamped" === I && "line-clamp-4"),
                    children: N,
                  }))),
            (j[22] = N),
            (j[23] = I),
            (j[24] = h))
          : (h = j[24]),
        j[25] !== R || j[26] !== E || j[27] !== F || j[28] !== L
          ? ((f = (0, n.jsx)(x, { titleId: L, progress: E, label: F, files: R })),
            (j[25] = R),
            (j[26] = E),
            (j[27] = F),
            (j[28] = L),
            (j[29] = f))
          : (f = j[29]),
        j[30] !== S || j[31] !== m || j[32] !== h || j[33] !== f
          ? ((g = (0, n.jsxs)("div", { className: "flex shrink-0 flex-col gap-5", children: [m, h, S, f] })),
            (j[30] = S),
            (j[31] = m),
            (j[32] = h),
            (j[33] = f),
            (j[34] = g))
          : (g = j[34]),
        j[35] !== g || j[36] !== a
          ? ((b = (0, n.jsx)("div", { className: a, children: g })), (j[35] = g), (j[36] = a), (j[37] = b))
          : (b = j[37]),
        j[38] !== z || j[39] !== b || j[40] !== t || j[41] !== L
          ? ((v = (0, n.jsxs)("section", { "aria-labelledby": L, className: t, children: [b, z] })),
            (j[38] = z),
            (j[39] = b),
            (j[40] = t),
            (j[41] = L),
            (j[42] = v))
          : (v = j[42]),
        v
      )
    }
    function p(e) {
      let t,
        a,
        c,
        d,
        m,
        h = (0, i.c)(15),
        { description: f } = e,
        g = (0, s.useId)(),
        [p, x] = (0, s.useState)(!1),
        [y, b] = (0, s.useState)(!1)
      h[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e, t) => {
            let a = parseFloat(getComputedStyle(t).lineHeight)
            b(Math.round(t.scrollHeight / a) > 4)
          }),
          (h[0] = t))
        : (t = h[0])
      let v = (0, u.wY)(t),
        j = !p && "line-clamp-4"
      return (
        h[1] !== j
          ? ((a = (0, l.A)("text-sm leading-5 wrap-anywhere text-secondary", j)), (h[1] = j), (h[2] = a))
          : (a = h[2]),
        h[3] !== f || h[4] !== g || h[5] !== v || h[6] !== a
          ? ((c = (0, n.jsx)("p", { id: g, ref: v, className: a, children: f })),
            (h[3] = f),
            (h[4] = g),
            (h[5] = v),
            (h[6] = a),
            (h[7] = c))
          : (c = h[7]),
        h[8] !== p || h[9] !== g || h[10] !== y
          ? ((d =
              y &&
              (0, n.jsx)(o.$, {
                size: "inline",
                color: "ghostMuted",
                className: "self-start text-sm hover:underline",
                "aria-controls": g,
                "aria-expanded": p,
                onClick: () => x(!p),
                children: p
                  ? (0, n.jsx)(r.A, { id: "orbit.activity.detail.showLess", defaultMessage: "Show less" })
                  : (0, n.jsx)(r.A, { id: "orbit.activity.detail.showMore", defaultMessage: "Show more" }),
              })),
            (h[8] = p),
            (h[9] = g),
            (h[10] = y),
            (h[11] = d))
          : (d = h[11]),
        h[12] !== c || h[13] !== d
          ? ((m = (0, n.jsxs)("div", { className: "flex flex-col gap-1", children: [c, d] })),
            (h[12] = c),
            (h[13] = d),
            (h[14] = m))
          : (m = h[14]),
        m
      )
    }
    function x(e) {
      let t,
        a,
        l,
        o,
        c,
        u,
        m,
        h,
        f = (0, i.c)(29),
        { titleId: g, progress: p, label: x, files: y } = e,
        [b, v] = (0, s.useState)("progress")
      f[0] !== x
        ? ((t = x ?? (0, n.jsx)(r.A, { id: "orbit.activity.detail.progress", defaultMessage: "Progress" })),
          (f[0] = x),
          (f[1] = t))
        : (t = f[1])
      let j = t
      if (null == y) {
        let e, t, a
        return (
          f[2] !== j
            ? ((e = (0, n.jsx)("div", {
                className: "border-t border-subtle pt-4",
                children: (0, n.jsx)("h3", { className: "text-sm font-semibold", children: j }),
              })),
              (f[2] = j),
              (f[3] = e))
            : (e = f[3]),
          f[4] !== p ? ((t = (0, n.jsx)("div", { children: p })), (f[4] = p), (f[5] = t)) : (t = f[5]),
          f[6] !== e || f[7] !== t
            ? ((a = (0, n.jsxs)(n.Fragment, { children: [e, t] })), (f[6] = e), (f[7] = t), (f[8] = a))
            : (a = f[8]),
          a
        )
      }
      let _ = `${g}-${b}`,
        w = `${g}-progress`
      ;(f[9] !== j || f[10] !== w
        ? ((a = { key: "progress", name: j, panelId: w }), (f[9] = j), (f[10] = w), (f[11] = a))
        : (a = f[11]),
        f[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, n.jsx)(r.A, { id: "orbit.activity.detail.files", defaultMessage: "Files" })), (f[12] = l))
          : (l = f[12]))
      let k = `${g}-files`
      ;(f[13] !== k ? ((o = { key: "files", name: l, panelId: k }), (f[13] = k), (f[14] = o)) : (o = f[14]),
        f[15] !== a || f[16] !== o ? ((c = [a, o]), (f[15] = a), (f[16] = o), (f[17] = c)) : (c = f[17]),
        f[18] !== b || f[19] !== c || f[20] !== g
          ? ((u = (0, n.jsx)("div", {
              className: "flex border-t border-subtle pt-4",
              children: (0, n.jsx)(d.t, { variant: "text", ariaLabelledBy: g, selectedKey: b, onSelect: v, tabs: c }),
            })),
            (f[18] = b),
            (f[19] = c),
            (f[20] = g),
            (f[21] = u))
          : (u = f[21]))
      let M = `${_}-tab`,
        A = "progress" === b ? p : y
      return (
        f[22] !== _ || f[23] !== A || f[24] !== M
          ? ((m = (0, n.jsx)("div", { role: "tabpanel", id: _, "aria-labelledby": M, children: A })),
            (f[22] = _),
            (f[23] = A),
            (f[24] = M),
            (f[25] = m))
          : (m = f[25]),
        f[26] !== m || f[27] !== u
          ? ((h = (0, n.jsxs)(n.Fragment, { children: [u, m] })), (f[26] = m), (f[27] = u), (f[28] = h))
          : (h = f[28]),
        h
      )
    }
    function y(e) {
      let t,
        a = (0, i.c)(2)
      return (a[0] !== e ? ((t = (0, n.jsx)(b, { ...e }, e.imageUrl)), (a[0] = e), (a[1] = t)) : (t = a[1]), t)
    }
    function b(e) {
      let t,
        a,
        r,
        o,
        d,
        u = (0, i.c)(27),
        { emoji: h, imageUrl: g, variant: p } = e,
        x = void 0 === p ? "list" : p,
        y = (0, s.useId)(),
        [b, v] = (0, s.useState)(!1)
      u[0] !== h ? ((t = h?.trim()), (u[0] = h), (u[1] = t)) : (t = u[1])
      let j = t,
        _ = b ? null : g,
        w = "panel" === x && !j && !!_
      if (j) {
        let e
        ;(u[2] !== j ? ((e = (0, n.jsx)(f, { emoji: j }, j)), (u[2] = j), (u[3] = e)) : (e = u[3]), (a = e))
      } else if (_) {
        let e, t, i, s
        u[4] !== _ ? ((e = (0, m.w)(_)), (u[4] = _), (u[5] = e)) : (e = u[5])
        let r = "panel" === x ? "size-2/3 rounded-[0.25em]" : "size-full"
        ;(u[6] !== r ? ((t = (0, l.A)("object-contain", r)), (u[6] = r), (u[7] = t)) : (t = u[7]),
          u[8] === Symbol.for("react.memo_cache_sentinel") ? ((i = () => v(!0)), (u[8] = i)) : (i = u[8]),
          u[9] !== e || u[10] !== t
            ? ((s = (0, n.jsx)("img", { src: e, alt: "", className: t, onError: i })),
              (u[9] = e),
              (u[10] = t),
              (u[11] = s))
            : (s = u[11]),
          (a = s))
      } else {
        let e,
          t,
          i,
          s = "panel" === x && "flex size-1/2 items-center justify-center"
        ;(u[12] !== s ? ((e = (0, l.A)("leading-none", s)), (u[12] = s), (u[13] = e)) : (e = u[13]),
          u[14] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, n.jsx)(c.VhP, {})), (u[14] = t)) : (t = u[14]),
          u[15] !== e
            ? ((i = (0, n.jsx)("span", { className: e, children: t })), (u[15] = e), (u[16] = i))
            : (i = u[16]),
          (a = i))
      }
      let k = !w && !j
      return (
        u[17] !== k || u[18] !== w
          ? ((r = (0, l.A)(
              "flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl text-[length:--spacing(5.5)] text-default select-none",
              { "bg-(--color-background-activity-soft)/50": w, "bg-(--color-background-activity-soft)": k },
            )),
            (u[17] = k),
            (u[18] = w),
            (u[19] = r))
          : (r = u[19]),
        u[20] !== a || u[21] !== y || u[22] !== w
          ? ((o = w
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsx)("svg", {
                      className: "absolute size-0",
                      children: (0, n.jsxs)("filter", {
                        id: y,
                        primitiveUnits: "objectBoundingBox",
                        colorInterpolationFilters: "sRGB",
                        children: [
                          (0, n.jsx)("feGaussianBlur", { stdDeviation: "0.45" }),
                          (0, n.jsx)("feComponentTransfer", {
                            result: "tint",
                            children: (0, n.jsx)("feFuncA", { type: "linear", slope: "0", intercept: "0.1" }),
                          }),
                          (0, n.jsx)("feComposite", { in: "SourceGraphic", in2: "tint" }),
                        ],
                      }),
                    }),
                    (0, n.jsx)("span", {
                      className: "flex size-full items-center justify-center",
                      style: { filter: `url(#${y})` },
                      children: a,
                    }),
                  ],
                })
              : a),
            (u[20] = a),
            (u[21] = y),
            (u[22] = w),
            (u[23] = o))
          : (o = u[23]),
        u[24] !== r || u[25] !== o
          ? ((d = (0, n.jsx)("span", { className: r, "aria-hidden": !0, children: o })),
            (u[24] = r),
            (u[25] = o),
            (u[26] = d))
          : (d = u[26]),
        d
      )
    }
  },
  taVj(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      l = a("Uokk"),
      s = a("ygO2"),
      r = a("fUne"),
      o = a("mUDD")
    a.d(
      t,
      {},
      {
        o: function (e) {
          let t,
            a,
            c,
            d,
            u,
            m,
            h,
            f,
            g,
            p,
            x,
            y,
            b,
            v,
            j = (0, i.c)(42),
            { isPending: _, kind: w, name: k, onCancel: M, onCloseAutoFocus: A, onConfirm: N, open: S, spacing: I } = e,
            C = void 0 === w ? "scheduled" : w
          j[0] !== A
            ? ((t = {
                onCloseAutoFocus: (e) => {
                  null != A && (e.preventDefault(), A())
                },
              }),
              (j[0] = A),
              (j[1] = t))
            : (t = j[1])
          let T = !_
          ;(j[2] !== _ || j[3] !== M
            ? ((a = (e) => {
                e || _ || M()
              }),
              (j[2] = _),
              (j[3] = M),
              (j[4] = a))
            : (a = j[4]),
            j[5] !== _ || j[6] !== N
              ? ((c = (e) => {
                  ;(e.preventDefault(), _ || N())
                }),
                (j[5] = _),
                (j[6] = N),
                (j[7] = c))
              : (c = j[7]))
          let E = "large" === I ? "ltr:pe-8 rtl:ps-8" : void 0
          return (
            j[8] !== k
              ? ((d = (0, n.jsx)(r.L3, {
                  children: (0, n.jsx)(l.A, {
                    id: "inbox.automations.deleteConfirm.title",
                    defaultMessage: "Delete {name}?",
                    values: {
                      name: (0, n.jsx)("strong", { className: "font-semibold text-default", children: k }, "name"),
                    },
                  }),
                })),
                (j[8] = k),
                (j[9] = d))
              : (d = j[9]),
            j[10] !== C
              ? ((u = (0, n.jsx)(r.rr, {
                  children:
                    "monitor" === C
                      ? (0, n.jsx)(l.A, {
                          id: "inbox.automations.deleteConfirm.monitorDescription",
                          defaultMessage: "This will permanently delete the monitor and stop future runs",
                        })
                      : (0, n.jsx)(l.A, {
                          id: "inbox.automations.deleteConfirm.descriptionNoPeriod",
                          defaultMessage: "This will permanently delete the scheduled task and stop future runs",
                        }),
                })),
                (j[10] = C),
                (j[11] = u))
              : (u = j[11]),
            j[12] !== E || j[13] !== d || j[14] !== u
              ? ((m = (0, n.jsx)(o.OO, { children: (0, n.jsx)(o.c7, { titleClassName: E, title: d, subtitle: u }) })),
                (j[12] = E),
                (j[13] = d),
                (j[14] = u),
                (j[15] = m))
              : (m = j[15]),
            j[16] === Symbol.for("react.memo_cache_sentinel")
              ? ((h = (0, n.jsx)(l.A, { id: "inbox.automations.deleteConfirm.cancel", defaultMessage: "Cancel" })),
                (j[16] = h))
              : (h = j[16]),
            j[17] !== _ || j[18] !== M
              ? ((f = (0, n.jsx)(s.$, { color: "outline", disabled: _, onClick: M, children: h })),
                (j[17] = _),
                (j[18] = M),
                (j[19] = f))
              : (f = j[19]),
            j[20] !== C
              ? ((g =
                  "monitor" === C
                    ? (0, n.jsx)(l.A, {
                        id: "inbox.automations.deleteConfirm.monitor",
                        defaultMessage: "Delete monitor",
                      })
                    : (0, n.jsx)(l.A, {
                        id: "inbox.automations.deleteConfirm.confirm",
                        defaultMessage: "Delete scheduled task",
                      })),
                (j[20] = C),
                (j[21] = g))
              : (g = j[21]),
            j[22] !== _ || j[23] !== g
              ? ((p = (0, n.jsx)(s.$, { color: "danger", loading: _, type: "submit", children: g })),
                (j[22] = _),
                (j[23] = g),
                (j[24] = p))
              : (p = j[24]),
            j[25] !== f || j[26] !== p
              ? ((x = (0, n.jsxs)(o.Es, { children: [f, p] })), (j[25] = f), (j[26] = p), (j[27] = x))
              : (x = j[27]),
            j[28] !== I || j[29] !== x
              ? ((y = (0, n.jsx)(o.OO, { spacing: I, children: x })), (j[28] = I), (j[29] = x), (j[30] = y))
              : (y = j[30]),
            j[31] !== y || j[32] !== c || j[33] !== m
              ? ((b = (0, n.jsxs)(o.R4, { as: "form", onSubmit: c, children: [m, y] })),
                (j[31] = y),
                (j[32] = c),
                (j[33] = m),
                (j[34] = b))
              : (b = j[34]),
            j[35] !== _ || j[36] !== S || j[37] !== b || j[38] !== t || j[39] !== T || j[40] !== a
              ? ((v = (0, n.jsx)(r.lG, {
                  open: S,
                  contentProps: t,
                  showDialogClose: T,
                  shouldIgnoreClickOutside: _,
                  onOpenChange: a,
                  children: b,
                })),
                (j[35] = _),
                (j[36] = S),
                (j[37] = b),
                (j[38] = t),
                (j[39] = T),
                (j[40] = a),
                (j[41] = v))
              : (v = j[41]),
            v
          )
        },
      },
    )
  },
  cOBD(e, t, a) {
    var n = a("H5Qk"),
      i = a("odKs"),
      l = a("mmmg")
    let s = Array.from({ length: 96 }, (e, t) => {
        let a = 15 * t
        return (0, i.mR)(Math.floor(a / 60), a % 60)
      }),
      r = [
        {
          id: "hourly",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.interval", defaultMessage: "Interval" }),
        },
        {
          id: "daily",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.daily", defaultMessage: "Daily" }),
        },
        {
          id: "weekdays",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.weekdays", defaultMessage: "Weekdays" }),
        },
        {
          id: "weekly",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.weekly", defaultMessage: "Weekly" }),
        },
      ],
      o = {
        id: "custom",
        labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.custom", defaultMessage: "Custom" }),
      },
      c = [...r, o],
      d = [
        ...r,
        {
          id: "monthly",
          labelMessage: (0, n.zR)({ id: "settings.automations.scheduleMode.monthly", defaultMessage: "Monthly" }),
        },
        o,
      ],
      u = Array.from({ length: 31 }, (e, t) => t + 1),
      m = [
        {
          id: "MO",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.mon", defaultMessage: "Mo" }),
          longLabelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.monday", defaultMessage: "Monday" }),
        },
        {
          id: "TU",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.tue", defaultMessage: "Tu" }),
          longLabelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.tuesday", defaultMessage: "Tuesday" }),
        },
        {
          id: "WE",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.wed", defaultMessage: "We" }),
          longLabelMessage: (0, n.zR)({
            id: "settings.automations.rrule.weekday.wednesday",
            defaultMessage: "Wednesday",
          }),
        },
        {
          id: "TH",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.thu", defaultMessage: "Th" }),
          longLabelMessage: (0, n.zR)({
            id: "settings.automations.rrule.weekday.thursday",
            defaultMessage: "Thursday",
          }),
        },
        {
          id: "FR",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.fri", defaultMessage: "Fr" }),
          longLabelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.friday", defaultMessage: "Friday" }),
        },
        {
          id: "SA",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.sat", defaultMessage: "Sa" }),
          longLabelMessage: (0, n.zR)({
            id: "settings.automations.rrule.weekday.saturday",
            defaultMessage: "Saturday",
          }),
        },
        {
          id: "SU",
          labelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.sun", defaultMessage: "Su" }),
          longLabelMessage: (0, n.zR)({ id: "settings.automations.rrule.weekday.sunday", defaultMessage: "Sunday" }),
        },
      ]
    a.d(
      t,
      {},
      {
        O0: m,
        T6: function (e, t, a = !1) {
          return (0, l.mm)(e, t, a) ?? e
        },
        TJ: d,
        f0: c,
        gP: s,
        nb: u,
      },
    )
  },
  sn2N(e, t, a) {
    var n = a("alUj"),
      i = a("niyd")
    a.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            a,
            l,
            s = (0, i.c)(8),
            { actions: r, children: o, title: c } = e
          return (
            s[0] !== r || s[1] !== c
              ? ((t =
                  null != c || null != r
                    ? (0, n.jsxs)("div", {
                        className: "flex h-8 shrink-0 items-center justify-between gap-2 px-1 text-base text-tertiary",
                        children: [(0, n.jsx)("span", { className: "opacity-75", children: c }), r],
                      })
                    : null),
                (s[0] = r),
                (s[1] = c),
                (s[2] = t))
              : (t = s[2]),
            s[3] !== o
              ? ((a = (0, n.jsx)("div", { className: "flex min-h-0 flex-col", children: o })), (s[3] = o), (s[4] = a))
              : (a = s[4]),
            s[5] !== t || s[6] !== a
              ? ((l = (0, n.jsxs)("section", { className: "flex min-h-0 flex-col", children: [t, a] })),
                (s[5] = t),
                (s[6] = a),
                (s[7] = l))
              : (l = s[7]),
            l
          )
        },
      },
    )
  },
  p2tp(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      l = a("AApV"),
      s = a("Uokk"),
      r = a("FvYa"),
      o = a("bVeK"),
      c = a("AWNZ"),
      d = a("ZEx5"),
      u = a("sn2N")
    function m(e) {
      let t,
        a,
        l,
        m,
        f,
        g,
        p,
        x,
        y,
        b = (0, i.c)(45),
        { trigger: v, isAutomationEnabled: j, onOpenTrigger: _, showUnavailableConditions: w, variant: k } = e,
        M = v?.presentation
      b[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, n.jsx)("span", { children: (0, n.jsx)(o.o1J, {}) })), (b[0] = t))
        : (t = b[0])
      let A = v?.connector_type,
        N = M?.icon_url
      b[1] !== A || b[2] !== N
        ? ((a = (0, n.jsx)(r.R, { size: 20, alt: "", fallback: t, knownAppId: A, logoUrl: N })),
          (b[1] = A),
          (b[2] = N),
          (b[3] = a))
        : (a = b[3])
      let S = a
      ;(b[4] !== M?.display_name || b[5] !== v?.connector_type
        ? ((l =
            M?.display_name ??
            v?.connector_type ??
            (0, n.jsx)(s.A, { id: "inbox.automations.cloud.webhook.fallback", defaultMessage: "Webhook" })),
          (b[4] = M?.display_name),
          (b[5] = v?.connector_type),
          (b[6] = l))
        : (l = b[6]),
        b[7] !== l
          ? ((m = (0, n.jsx)("span", { className: "break-words select-text", children: l })), (b[7] = l), (b[8] = m))
          : (m = b[8]))
      let I = m
      b[9] !== j || b[10] !== v?.is_enabled
        ? ((f =
            j && v?.is_enabled === !1
              ? (0, n.jsx)(s.A, {
                  id: "inbox.automations.cloud.webhook.inactive",
                  defaultMessage: "Trigger inactive \u2014 this trigger won\u2019t start the task",
                })
              : null),
          (b[9] = j),
          (b[10] = v?.is_enabled),
          (b[11] = f))
        : (f = b[11])
      let C = f
      if ("form" === k) {
        let e,
          t,
          a,
          i,
          l,
          r,
          o,
          u = I
        if (v?.connector_type === "slack" && "message" === v.webhook_name) {
          let e
          ;(b[12] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(s.A, {
                id: "automations.configuration.slackTask",
                defaultMessage: "New Slack message",
              })),
              (b[12] = e))
            : (e = b[12]),
            (u = e))
        } else if (v?.connector_type === "gmail" && "message" === v.webhook_name) {
          let e
          ;(b[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(s.A, { id: "automations.configuration.gmailTask", defaultMessage: "New email" })),
              (b[13] = e))
            : (e = b[13]),
            (u = e))
        } else if (v?.connector_type === "github" && "pull_request" === v.webhook_name) {
          let e
          ;(b[14] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(s.A, { id: "automations.configuration.githubEvent", defaultMessage: "GitHub event" })),
              (b[14] = e))
            : (e = b[14]),
            (u = e))
        }
        return (
          b[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(s.A, { id: "automations.configuration.schedule", defaultMessage: "Trigger" })),
              (b[15] = e))
            : (e = b[15]),
          b[16] !== u
            ? ((t = (0, n.jsx)("span", { className: "min-w-0 text-end break-words", children: u })),
              (b[16] = u),
              (b[17] = t))
            : (t = b[17]),
          b[18] !== S
            ? ((a = (0, n.jsx)("span", { className: "shrink-0 text-default", children: S })), (b[18] = S), (b[19] = a))
            : (a = b[19]),
          b[20] !== a || b[21] !== t
            ? ((i = (0, n.jsx)(c.ic, {
                variant: "nested",
                labelSizing: "content",
                label: e,
                control: (0, n.jsxs)("span", {
                  className: "flex min-w-0 items-center gap-1.5 text-tertiary",
                  children: [t, a],
                }),
              })),
              (b[20] = a),
              (b[21] = t),
              (b[22] = i))
            : (i = b[22]),
          b[23] !== C
            ? ((l = null != C ? (0, n.jsx)(c.ic, { variant: "nested", label: C, control: null }) : null),
              (b[23] = C),
              (b[24] = l))
            : (l = b[24]),
          b[25] !== M || b[26] !== v?.connector_type
            ? ((r =
                null == M
                  ? (0, n.jsx)(c.ic, {
                      variant: "nested",
                      label: (0, n.jsx)(s.A, {
                        id: "inbox.automations.cloud.webhook.unavailable",
                        defaultMessage: "Trigger details unavailable",
                      }),
                      control: null,
                    })
                  : M.condition_rows.map((e) => {
                      let { id: t, label: a, value: i } = e
                      return (0, n.jsx)(
                        c.ic,
                        {
                          variant: "nested",
                          labelSizing: "content",
                          label:
                            v?.connector_type === "slack" && "channels" === t
                              ? (0, n.jsx)(s.A, {
                                  id: "automations.configuration.channels",
                                  defaultMessage: "In channels",
                                })
                              : a,
                          control: (0, n.jsx)("span", {
                            className: "min-w-0 text-end break-words text-tertiary select-text",
                            children: i,
                          }),
                        },
                        t,
                      )
                    })),
              (b[25] = M),
              (b[26] = v?.connector_type),
              (b[27] = r))
            : (r = b[27]),
          b[28] !== i || b[29] !== l || b[30] !== r
            ? ((o = (0, n.jsxs)(d.t, { variant: "form", children: [i, l, r] })),
              (b[28] = i),
              (b[29] = l),
              (b[30] = r),
              (b[31] = o))
            : (o = b[31]),
          o
        )
      }
      return (
        b[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, n.jsx)("span", {
              className: "select-none",
              children: (0, n.jsx)(s.A, { id: "inbox.automations.cloud.webhook.trigger", defaultMessage: "Trigger" }),
            })),
            (b[32] = g))
          : (g = b[32]),
        b[33] !== S || b[34] !== C || b[35] !== I || b[36] !== _ || b[37] !== v
          ? ((p = (0, n.jsx)(u.C, {
              title: g,
              children: (0, n.jsx)(d.t, {
                children:
                  null != v && null != _
                    ? (0, n.jsx)(c.kG, {
                        description: C,
                        edgeRounding: "surface",
                        icon: S,
                        label: I,
                        trailing: (0, n.jsx)(o.uM3, {}),
                        onClick: () => _(v),
                      })
                    : (0, n.jsx)(c.ic, {
                        control:
                          null != C
                            ? (0, n.jsx)("span", { className: "text-sm text-secondary select-none", children: C })
                            : null,
                        icon: S,
                        label: I,
                      }),
              }),
            })),
            (b[33] = S),
            (b[34] = C),
            (b[35] = I),
            (b[36] = _),
            (b[37] = v),
            (b[38] = p))
          : (p = b[38]),
        b[39] !== M || b[40] !== w
          ? ((x =
              (null == M && w) || (M?.condition_rows.length ?? 0) > 0
                ? (0, n.jsx)(u.C, {
                    title: (0, n.jsx)("span", {
                      className: "select-none",
                      children: (0, n.jsx)(s.A, {
                        id: "inbox.automations.cloud.webhook.condition",
                        defaultMessage: "Condition",
                      }),
                    }),
                    children: (0, n.jsx)(d.t, {
                      children:
                        null == M
                          ? (0, n.jsx)(c.ic, {
                              control: null,
                              label: (0, n.jsx)("span", {
                                className: "select-none",
                                children: (0, n.jsx)(s.A, {
                                  id: "inbox.automations.cloud.webhook.unavailable",
                                  defaultMessage: "Trigger details unavailable",
                                }),
                              }),
                              variant: "nested",
                            })
                          : M.condition_rows.map(h),
                    }),
                  })
                : null),
            (b[39] = M),
            (b[40] = w),
            (b[41] = x))
          : (x = b[41]),
        b[42] !== x || b[43] !== p
          ? ((y = (0, n.jsxs)(n.Fragment, { children: [p, x] })), (b[42] = x), (b[43] = p), (b[44] = y))
          : (y = b[44]),
        y
      )
    }
    function h(e) {
      let { id: t, label: a, value: i } = e
      return (0, n.jsx)(
        c.ic,
        {
          control: (0, n.jsx)("span", {
            className: "max-w-64 text-end text-base break-words text-default select-text",
            children: i,
          }),
          label: (0, n.jsx)("span", { className: "select-none", children: a }),
          labelSizing: "content",
          variant: "nested",
        },
        t,
      )
    }
    a.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            a,
            r = (0, i.c)(17),
            { triggers: o, isAutomationEnabled: c, onOpenTrigger: d, showUnavailableConditions: u, variant: h } = e,
            f = void 0 === u || u,
            g = void 0 === h ? "default" : h
          if (null == o || 0 === o.length) {
            let e
            return (
              r[0] !== c || r[1] !== f || r[2] !== g
                ? ((e = (0, n.jsx)(m, {
                    variant: g,
                    trigger: void 0,
                    isAutomationEnabled: c,
                    showUnavailableConditions: f,
                  })),
                  (r[0] = c),
                  (r[1] = f),
                  (r[2] = g),
                  (r[3] = e))
                : (e = r[3]),
              e
            )
          }
          if (r[4] !== c || r[5] !== d || r[6] !== f || r[7] !== o || r[8] !== g) {
            let e
            ;(r[10] !== c || r[11] !== d || r[12] !== f || r[13] !== g
              ? ((e = (e, t) =>
                  (0, n.jsxs)(
                    l.Fragment,
                    {
                      children: [
                        t > 0
                          ? (0, n.jsx)("div", {
                              className: "text-center text-sm text-tertiary select-none",
                              children: (0, n.jsx)(s.A, {
                                id: "inbox.automations.cloud.webhook.or",
                                defaultMessage: "Or",
                              }),
                            })
                          : null,
                        (0, n.jsx)(m, {
                          variant: g,
                          trigger: e,
                          isAutomationEnabled: c,
                          showUnavailableConditions: f,
                          onOpenTrigger: d,
                        }),
                      ],
                    },
                    e.id,
                  )),
                (r[10] = c),
                (r[11] = d),
                (r[12] = f),
                (r[13] = g),
                (r[14] = e))
              : (e = r[14]),
              (t = o.map(e)),
              (r[4] = c),
              (r[5] = d),
              (r[6] = f),
              (r[7] = o),
              (r[8] = g),
              (r[9] = t))
          } else t = r[9]
          return (
            r[15] !== t ? ((a = (0, n.jsx)(n.Fragment, { children: t })), (r[15] = t), (r[16] = a)) : (a = r[16]),
            a
          )
        },
      },
    )
  },
  qubI(e, t, a) {
    var n = a("fDDa")
    a.d(
      t,
      {},
      {
        j: function (e, t) {
          if (
            !(0, n.jz)(e.protocol) ||
            ("https://chatgpt.com" !== e.origin && e.origin !== t) ||
            "" !== e.username ||
            "" !== e.password ||
            "" !== e.hash ||
            ("" !== e.search && "?utm_source=chatgpt.com" !== e.search)
          )
            return null
          let a = /^\/scheduled\/automation\/([^/]+)\/?$/.exec(e.pathname)
          return null == a
            ? null
            : (function (e) {
                let t
                try {
                  t = decodeURIComponent(e)
                } catch {
                  return null
                }
                return /^[a-zA-Z0-9_-]+$/.test(t) ? t : null
              })(a[1])
        },
      },
    )
  },
  Ml0h(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      l = a("on57"),
      s = a("ygO2")
    a.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            a,
            r,
            o,
            c,
            d,
            u = (0, i.c)(12)
          return (
            u[0] !== e
              ? (({ className: a, children: t, ...r } = e), (u[0] = e), (u[1] = t), (u[2] = a), (u[3] = r))
              : ((t = u[1]), (a = u[2]), (r = u[3])),
            u[4] !== a ? ((o = (0, l.A)("pe-0", a)), (u[4] = a), (u[5] = o)) : (o = u[5]),
            u[6] !== t
              ? ((c = (0, n.jsx)("span", { className: "contents text-base leading-5", children: t })),
                (u[6] = t),
                (u[7] = c))
              : (c = u[7]),
            u[8] !== r || u[9] !== o || u[10] !== c
              ? ((d = (0, n.jsx)(s.$, { ...r, className: o, size: "composerSm", children: c })),
                (u[8] = r),
                (u[9] = o),
                (u[10] = c),
                (u[11] = d))
              : (d = u[11]),
            d
          )
        },
      },
    )
  },
  jNb5(e, t, a) {
    var n = a("nTrB")
    function i(e, t, a) {
      let i = new Date(t),
        l = e.timeZone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
        s = (0, n.Bq)(i, l),
        r = (0, n.gw)((0, n.Bq)(a, l)),
        o = (0, n.gw)(s).compare(r),
        c = { timeZone: l, month: "short", day: "numeric", year: s.year === r.year ? void 0 : "numeric" },
        d = { ...c, hour: "numeric", minute: "2-digit" }
      return { date: i, days: o, hour: s.hour, timeZone: l, dateOptions: c, dateTimeOptions: d }
    }
    a.d(
      t,
      {},
      {
        Q: function ({ intl: e, timestamp: t, now: a }) {
          let { date: n, days: l, dateTimeOptions: s } = i(e, t, a)
          return 0 === l
            ? e.formatMessage(
                { id: "automations.scheduled.table.today", defaultMessage: "Today at {time, time, short}" },
                { time: n },
              )
            : 1 === l
              ? e.formatMessage(
                  { id: "automations.scheduled.table.tomorrow", defaultMessage: "Tomorrow at {time, time, short}" },
                  { time: n },
                )
              : e.formatDate(n, s)
        },
        h: i,
      },
    )
  },
  TzXS(e, t, a) {
    var n = a("vHop")
    a.d(
      t,
      {},
      {
        j: function (e) {
          return (0, n.nT)(e) || 0 !== e.next_run_times.length ? (e.is_enabled ? "active" : "paused") : "completed"
        },
      },
    )
  },
  WOfK(e, t, a) {
    a.d(t, { Vh: () => D, MM: () => P, cb: () => E, HA: () => U })
    var n = a("alUj"),
      i = a("niyd"),
      l = a("KoXI"),
      s = a("fo2r"),
      r = a("AApV"),
      o = a("VsZQ"),
      c = a("Uokk"),
      d = a("Ml0h"),
      u = a("ASxG"),
      m = a("xSzB"),
      h = a("ILnd"),
      f = a("Y4Ny"),
      g = a("B81s"),
      p = a("zKjj"),
      x = a("OWtl")
    a("G5p6")
    var y = a("rvFo")
    let b = u.Ikc({
        connector_name: u.YjP(),
        _codex_apps: u.Ikc({ resource_uri: u.YjP().min(1), synthetic_link: u.zMY().optional() }),
      }),
      v = u.Ikc({ repositories: u.YOg(u.Ikc({ archived: u.zMY(), repository_full_name: u.YjP().min(1) })) }),
      j = u.KCZ([u.Ikc({ result: u.YjP() }), u.Ikc({ results: u.YjP() })]),
      _ = u.Ikc({ text: u.YjP(), type: u.euz("text") }),
      w = (0, s.vU)(x.u, ({ kind: e, query: t }, { scope: a }) => ({
        queryKey: ["scheduled-task-trigger-resources", e, t],
        queryFn: () =>
          "slack" === e
            ? (async function (e, t) {
                let a = (
                  await M(
                    e,
                    "Slack",
                    "" === t ? "slack.slack_list_user_channels" : "slack.slack_search_channels",
                    "" === t
                      ? { exclude_archived: !0, format: "full", limit: 10 }
                      : {
                          channel_types: "public_channel,private_channel",
                          include_archived: !1,
                          limit: 10,
                          query: t,
                          response_format: "detailed",
                        },
                  )
                ).content
                  .map((e) => _.safeParse(e))
                  .find((e) => e.success)
                if (null == a) throw Error("Slack channel search returned no text content")
                let n = j.parse(JSON.parse(a.data.text))
                return (function (e) {
                  let t = new Map()
                  for (let a of e.matchAll(/^### #([^\n]+)\n- \*\*ID:\*\* ([A-Z0-9]+)$/gmu)) {
                    let [, e, n] = a
                    null != e && null != n && t.set(n, { label: `#${e}`, value: n })
                  }
                  for (let a of e.matchAll(/^Name: #([^\n]+)$[\s\S]*?\/archives\/([A-Z0-9]+)\)/gmu)) {
                    let [, e, n] = a
                    null != e && null != n && t.set(n, { label: `#${e}`, value: n })
                  }
                  return [...t.values()]
                })("result" in n ? n.result : n.results)
              })(a, t)
            : (async function (e, t) {
                let a = await M(
                  e,
                  "GitHub",
                  "" === t
                    ? "github.search_installed_repositories_streaming"
                    : "github.search_installed_repositories_v2",
                  "" === t ? { limit: 10, query: "" } : { limit: 10, page: 1, query: t },
                )
                return v
                  .parse(a.structuredContent)
                  .repositories.filter((e) => !e.archived)
                  .map((e) => ({ label: e.repository_full_name, value: e.repository_full_name }))
              })(a, t),
        retry: !1,
        staleTime: y.D.ONE_MINUTE,
      })),
      k = (0, s.vU)(x.u, ({ query: e, repository: t }, { scope: a }) => ({
        enabled: "" !== e.trim() && /^\S+\/\S+$/.test(t),
        queryKey: ["scheduled-task-github-authors", t, e],
        queryFn: async ({ signal: n }) => {
          let [i, l] = t.split("/")
          if (null == i || null == l) return []
          let s = await a.query.getOrFetch(f.currentGitHubUserQuery$, {
            hostId: "local",
            hostname: "github.com",
            provider: "github-cli",
            source: "run_action_setup_popover",
          })
          if ("error" === s.status) throw Error(s.error)
          let r = await (0, p.P)(
            "gh-user-search",
            {
              account: s.account,
              pullRequest: { hostname: "github.com", number: 0, owner: i, repository: l },
              query: e,
              scope: "users",
            },
            { signal: n, source: "run_action_setup_popover" },
          )
          if ("error" === r.status) throw Error(r.error)
          return r.users.map(({ login: e }) => ({ label: e, value: e }))
        },
        retry: !1,
        staleTime: y.D.ONE_MINUTE,
      }))
    async function M(e, t, a, n) {
      let { data: i } = await e.query.getOrFetch(g.lt, "local"),
        l = i.find(({ tools: e }) => {
          let n = b.safeParse(e[a]?._meta)
          return n.success && n.data.connector_name === t
        }),
        s = l?.tools[a]
      if (null == l || null == s) throw Error("The connected app does not provide this search tool")
      let r = b.safeParse(s._meta),
        o = await (0, h.W1)(
          e,
          "local",
          l.name,
          a,
          n,
          r.success
            ? { hostToolCallMetadata: { connector_name: r.data.connector_name, _codex_apps: r.data._codex_apps } }
            : void 0,
        ),
        c = (0, m.O9)({ isCodexAppsServer: "codex_apps" === l.name, toolResult: o })
      if (!0 === c.isError) throw Error("Connected app search failed")
      return c
    }
    var A = a("ygO2"),
      N = a("ZZgR"),
      S = a("MrQ5"),
      I = a("HOLv"),
      C = a("bVeK"),
      T = a("GEsy")
    function E(e) {
      let t,
        a,
        l,
        d,
        u,
        m,
        h,
        f,
        g = (0, i.c)(17),
        { ariaLabel: p, channelNames: x, onChange: y, placeholder: b, values: v } = e,
        j = (0, o.A)(),
        _ = (0, r.useRef)(null),
        k = (0, r.useRef)(null),
        M = (0, r.useRef)(null),
        [N, S] = (0, r.useState)(1),
        [I, E] = (0, r.useState)(!1),
        [D, P] = (0, r.useState)("")
      g[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Map()), (g[0] = t)) : (t = g[0])
      let [U, O] = (0, r.useState)(t)
      g[1] !== D ? ((a = D.trim()), (g[1] = D), (g[2] = a)) : (a = g[2])
      let G = (0, T.o)(a, 250)
      g[3] !== G ? ((l = { kind: "slack", query: G }), (g[3] = G), (g[4] = l)) : (l = g[4])
      let { data: $, isError: q, isFetching: K } = (0, s._U)(w, l),
        H = new Map(U)
      v.forEach((e, t) => {
        let a = x?.[t]
        null != a && H.set(e, a)
      })
      let V = v.filter(z),
        Z = new Set(V),
        W = new Map()
      for (let { value: e, label: t } of (g[5] !== $ ? ((d = $ ?? []), (g[5] = $), (g[6] = d)) : (d = g[6]), d))
        Z.has(e) && !W.has(e) && W.set(e, t)
      let Y = V.map((e, t) => ({
        id: e,
        label:
          H.get(e) ??
          W.get(e) ??
          j.formatMessage(
            { id: "automations.configuration.selectedChannelNumber", defaultMessage: "Selected channel {number}" },
            { number: t + 1 },
          ),
      }))
      ;(g[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = () => {
            let e = _.current,
              t = k.current,
              a = M.current
            if (null == e || null == t || null == a) return
            let n = () => {
              let n = Array.from(t.children),
                i = n.pop(),
                l = a.querySelector("svg")
              if (!(i instanceof HTMLElement) || null == l) return
              let s = getComputedStyle(a),
                r = Number.parseFloat(getComputedStyle(t).columnGap),
                o =
                  e.clientWidth -
                  Number.parseFloat(s.paddingLeft) -
                  Number.parseFloat(s.paddingRight) -
                  Number.parseFloat(getComputedStyle(l).width) -
                  Number.parseFloat(s.columnGap),
                c = 0,
                d = 0
              for (let e of n)
                if (e instanceof HTMLElement) {
                  if ((c += e.offsetWidth + (d > 0 ? r : 0)) + (d + 1 < n.length ? r + i.offsetWidth : 0) > o) break
                  d += 1
                }
              S(Math.max(1, d))
            }
            n()
            let i = new ResizeObserver(n)
            for (let a of (i.observe(e), t.children)) i.observe(a)
            return () => i.disconnect()
          }),
          (g[7] = u))
        : (u = g[7]),
        (0, r.useLayoutEffect)(u, [Y]))
      let Q = Y.map(R),
        J = Math.max(0, V.length - 1)
      return (
        g[8] !== J
          ? ((m = (0, n.jsx)("span", {
              children: (0, n.jsx)(c.A, {
                id: "automations.configuration.moreChannels",
                defaultMessage: "+{count}",
                values: { count: J },
              }),
            })),
            (g[8] = J),
            (g[9] = m))
          : (m = g[9]),
        g[10] !== I || g[11] !== D
          ? ((h = { open: I, setOpen: E, query: D, setQuery: P }), (g[10] = I), (g[11] = D), (g[12] = h))
          : (h = g[12]),
        g[13] !== q || g[14] !== K || g[15] !== $
          ? ((f = B($, K, q)), (g[13] = q), (g[14] = K), (g[15] = $), (g[16] = f))
          : (f = g[16]),
        (0, n.jsxs)("div", {
          ref: _,
          className: "relative flex w-52 max-w-full min-w-0 justify-end",
          children: [
            (0, n.jsxs)("span", {
              ref: k,
              className: "pointer-events-none invisible absolute flex w-max gap-1.5 text-base whitespace-nowrap",
              "aria-hidden": "true",
              children: [Q, m],
            }),
            (0, n.jsx)(L, {
              search: h,
              ariaLabel: p,
              placeholder: b,
              buttonRef: M,
              label: (0, n.jsxs)("span", {
                className: "flex min-w-0 items-center gap-1.5 text-tertiary",
                children: [
                  0 === V.length ? b : Y.slice(0, N).map(F),
                  V.length > N
                    ? (0, n.jsx)("span", {
                        className: "shrink-0",
                        children: (0, n.jsx)(c.A, {
                          id: "automations.configuration.moreChannels",
                          defaultMessage: "+{count}",
                          values: { count: V.length - N },
                        }),
                      })
                    : null,
                ],
              }),
              chips:
                Y.length > 0
                  ? (0, n.jsx)("div", {
                      className: "flex flex-wrap gap-2 px-row-x py-row-y",
                      children: Y.map((e) =>
                        (0, n.jsxs)(
                          "span",
                          {
                            className:
                              "inline-flex min-w-0 items-center gap-2 rounded-xs bg-text/10 px-3 py-1 text-sm text-default",
                            children: [
                              (0, n.jsx)("span", { className: "truncate", children: e.label }),
                              (0, n.jsx)(A.$, {
                                "aria-label": j.formatMessage(
                                  {
                                    id: "automations.configuration.removeSelectedChannel",
                                    defaultMessage: "Remove {channel}",
                                  },
                                  { channel: e.label },
                                ),
                                color: "ghostTertiary",
                                size: "inline",
                                onClick: () =>
                                  y(
                                    v.filter((t) => t !== e.id),
                                    H,
                                  ),
                                children: (0, n.jsx)(C.Gmf, {}),
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    })
                  : null,
              isFetching: K,
              options: $,
              status: f,
              selectedValues: Z,
              onSelect: (e) => {
                if (Z.has(e.value))
                  return void y(
                    v.filter((t) => t !== e.value),
                    H,
                  )
                let t = new Map(H).set(e.value, e.label)
                ;(O(t), y([...V, e.value], t))
              },
            }),
          ],
        })
      )
    }
    function F(e) {
      return (0, n.jsx)("span", { className: "truncate", children: e.label }, e.id)
    }
    function R(e) {
      return (0, n.jsx)("span", { children: e.label }, e.id)
    }
    function z(e) {
      return "" !== e
    }
    function D(e) {
      let t,
        a,
        l,
        d,
        u,
        m,
        h,
        f,
        g,
        p,
        x,
        y,
        b,
        v = (0, i.c)(43),
        { ariaLabel: j, onChange: _, repository: w, value: M } = e,
        A = (0, o.A)(),
        [S, I] = (0, r.useState)(!1),
        [C, E] = (0, r.useState)("")
      v[0] !== C ? ((t = C.trim()), (v[0] = C), (v[1] = t)) : (t = v[1])
      let F = t,
        R = (0, T.o)(F, 250)
      v[2] !== w || v[3] !== R ? ((a = { query: R, repository: w }), (v[2] = w), (v[3] = R), (v[4] = a)) : (a = v[4])
      let { data: z, isFetching: D } = (0, s._U)(k, a)
      v[5] !== _
        ? ((l = function (e) {
            ;(_(e), I(!1))
          }),
          (v[5] = _),
          (v[6] = l))
        : (l = v[6])
      let P = l
      v[7] !== F ? ((d = F.toLocaleLowerCase()), (v[7] = F), (v[8] = d)) : (d = v[8])
      let U = d
      v[9] !== U || v[10] !== z || v[11] !== F
        ? ((u = "" !== F && !z?.some((e) => e.value.toLocaleLowerCase() === U)),
          (v[9] = U),
          (v[10] = z),
          (v[11] = F),
          (v[12] = u))
        : (u = v[12])
      let B = u,
        O = null
      if (D && null == z) {
        let e
        ;(v[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(c.A, {
              id: "automations.configuration.authorSearchLoading",
              defaultMessage: "Loading\u2026",
            })),
            (v[13] = e))
          : (e = v[13]),
          (O = e))
      }
      v[14] !== A
        ? ((m = A.formatMessage({ id: "automations.configuration.anyAuthor", defaultMessage: "Any" })),
          (v[14] = A),
          (v[15] = m))
        : (m = v[15])
      let G = m
      ;(v[16] !== S || v[17] !== C
        ? ((h = { open: S, setOpen: I, query: C, setQuery: E }), (v[16] = S), (v[17] = C), (v[18] = h))
        : (h = v[18]),
        v[19] !== A
          ? ((f = A.formatMessage({
              id: "automations.configuration.authorPlaceholder",
              defaultMessage: "Search authors",
            })),
            (v[19] = A),
            (v[20] = f))
          : (f = v[20]))
      let $ = M ?? G
      return (
        v[21] !== P ? ((g = (e) => P(e.value)), (v[21] = P), (v[22] = g)) : (g = v[22]),
        v[23] !== P ? ((p = () => P(null)), (v[23] = P), (v[24] = p)) : (p = v[24]),
        v[25] !== G || v[26] !== p
          ? ((x = (0, n.jsx)(N.G.Item, { value: "any", onSelect: p, children: G })),
            (v[25] = G),
            (v[26] = p),
            (v[27] = x))
          : (x = v[27]),
        v[28] !== P || v[29] !== B || v[30] !== F
          ? ((y = B
              ? (0, n.jsx)(N.G.Item, {
                  value: F,
                  onSelect: () => P(F),
                  children: (0, n.jsx)("span", { className: "min-w-0 flex-1 truncate text-start", children: F }),
                })
              : null),
            (v[28] = P),
            (v[29] = B),
            (v[30] = F),
            (v[31] = y))
          : (y = v[31]),
        v[32] !== j ||
        v[33] !== D ||
        v[34] !== z ||
        v[35] !== O ||
        v[36] !== $ ||
        v[37] !== g ||
        v[38] !== x ||
        v[39] !== y ||
        v[40] !== h ||
        v[41] !== f
          ? ((b = (0, n.jsx)("div", {
              className: "w-fit max-w-52 min-w-0",
              children: (0, n.jsxs)(L, {
                search: h,
                ariaLabel: j,
                placeholder: f,
                label: $,
                options: z,
                isFetching: D,
                status: O,
                onSelect: g,
                children: [x, y],
              }),
            })),
            (v[32] = j),
            (v[33] = D),
            (v[34] = z),
            (v[35] = O),
            (v[36] = $),
            (v[37] = g),
            (v[38] = x),
            (v[39] = y),
            (v[40] = h),
            (v[41] = f),
            (v[42] = b))
          : (b = v[42]),
        b
      )
    }
    function P(e) {
      let t,
        a = (0, i.c)(5),
        { ariaLabel: l, onChange: s, placeholder: r, value: o } = e
      return (
        a[0] !== l || a[1] !== s || a[2] !== r || a[3] !== o
          ? ((t = (0, n.jsx)("div", {
              className: "w-fit max-w-52 min-w-0",
              children: (0, n.jsx)(U, { kind: "github", ariaLabel: l, onChange: s, placeholder: r, value: o }),
            })),
            (a[0] = l),
            (a[1] = s),
            (a[2] = r),
            (a[3] = o),
            (a[4] = t))
          : (t = a[4]),
        t
      )
    }
    function U(e) {
      let t,
        a,
        l,
        o,
        d,
        u,
        m,
        h,
        f,
        g,
        p,
        x = (0, i.c)(42),
        { kind: y, ariaLabel: b, onChange: v, placeholder: j, value: _, renderTrigger: k, getTypedValueMode: M } = e,
        [A, S] = (0, r.useState)(!1),
        [I, C] = (0, r.useState)(""),
        [E, F] = (0, r.useState)(null)
      x[0] !== I ? ((t = I.trim()), (x[0] = I), (x[1] = t)) : (t = x[1])
      let R = t,
        z = (0, T.o)(R, 250)
      x[2] !== M || x[3] !== R ? ((a = "" === R ? void 0 : M?.(R)), (x[2] = M), (x[3] = R), (x[4] = a)) : (a = x[4])
      let D = a,
        P = "only" === D
      x[5] !== z || x[6] !== y ? ((l = { kind: y, query: z }), (x[5] = z), (x[6] = y), (x[7] = l)) : (l = x[7])
      let U = A && !P && R === z
      x[8] !== U ? ((o = { enabled: U }), (x[8] = U), (x[9] = o)) : (o = x[9])
      let { data: O, isError: G, isFetching: $ } = (0, s._U)(w, l, o),
        q = !P && R !== z,
        K = q || P ? void 0 : O,
        H = q || (!P && $)
      x[10] !== K || x[11] !== R || x[12] !== D
        ? ((d = null != D && !K?.some((e) => e.value === R || e.label === R)),
          (x[10] = K),
          (x[11] = R),
          (x[12] = D),
          (x[13] = d))
        : (d = x[13])
      let V = d,
        Z = _ || j
      ;(E?.value === _ && (Z = E.label),
        x[14] !== A || x[15] !== I
          ? ((u = { open: A, setOpen: S, query: I, setQuery: C }), (x[14] = A), (x[15] = I), (x[16] = u))
          : (u = x[16]))
      let W = Z
      x[17] !== k || x[18] !== Z ? ((m = k?.(Z)), (x[17] = k), (x[18] = Z), (x[19] = m)) : (m = x[19])
      let Y = !P && G
      return (
        x[20] !== H || x[21] !== K || x[22] !== Y
          ? ((h = B(K, H, Y)), (x[20] = H), (x[21] = K), (x[22] = Y), (x[23] = h))
          : (h = x[23]),
        x[24] !== v
          ? ((f = (e) => {
              ;(F(e), v(e.value), S(!1))
            }),
            (x[24] = v),
            (x[25] = f))
          : (f = x[25]),
        x[26] !== K?.length || x[27] !== v || x[28] !== V || x[29] !== R
          ? ((g = V
              ? (0, n.jsx)(
                  N.G.Item,
                  {
                    value: R,
                    onSelect: () => {
                      ;(F(null), v(R), S(!1))
                    },
                    children: (0, n.jsx)("span", {
                      className: "min-w-0 flex-1 truncate text-start",
                      children: (0, n.jsx)(c.A, {
                        id: "automations.configuration.useTypedResource",
                        defaultMessage: "Use {value}",
                        values: { value: R },
                      }),
                    }),
                  },
                  K?.length ? "with-matches" : "standalone",
                )
              : null),
            (x[26] = K?.length),
            (x[27] = v),
            (x[28] = V),
            (x[29] = R),
            (x[30] = g))
          : (g = x[30]),
        x[31] !== b ||
        x[32] !== H ||
        x[33] !== K ||
        x[34] !== j ||
        x[35] !== Z ||
        x[36] !== h ||
        x[37] !== f ||
        x[38] !== g ||
        x[39] !== u ||
        x[40] !== m
          ? ((p = (0, n.jsx)(L, {
              search: u,
              ariaLabel: b,
              placeholder: j,
              label: W,
              triggerButton: m,
              options: K,
              isFetching: H,
              status: h,
              onSelect: f,
              trailingOption: g,
            })),
            (x[31] = b),
            (x[32] = H),
            (x[33] = K),
            (x[34] = j),
            (x[35] = Z),
            (x[36] = h),
            (x[37] = f),
            (x[38] = g),
            (x[39] = u),
            (x[40] = m),
            (x[41] = p))
          : (p = x[41]),
        p
      )
    }
    function L(e) {
      let t,
        a,
        s,
        r,
        o,
        c,
        u,
        m,
        h = (0, i.c)(34),
        {
          ariaLabel: f,
          buttonRef: g,
          triggerButton: p,
          trailingOption: x,
          children: y,
          chips: b,
          isFetching: v,
          label: j,
          onSelect: _,
          options: w,
          placeholder: k,
          search: M,
          selectedValues: A,
          status: T,
        } = e,
        { open: E, setOpen: F, query: R, setQuery: z } = M
      return (
        h[0] !== F || h[1] !== z
          ? ((t = (e) => {
              ;(e && z(""), F(e))
            }),
            (h[0] = F),
            (h[1] = z),
            (h[2] = t))
          : (t = h[2]),
        h[3] !== f || h[4] !== g || h[5] !== j || h[6] !== p
          ? ((a =
              p ??
              (0, n.jsxs)(d.C, {
                ref: g,
                className: "max-w-full min-w-0",
                color: "ghost",
                type: "button",
                "aria-label": f,
                children: [
                  "string" == typeof j
                    ? (0, n.jsx)("span", { className: "truncate text-start text-tertiary", children: j })
                    : j,
                  (0, n.jsx)(I.I, { asset: l.K, className: "shrink-0 text-tertiary" }),
                ],
              })),
            (h[3] = f),
            (h[4] = g),
            (h[5] = j),
            (h[6] = p),
            (h[7] = a))
          : (a = h[7]),
        h[8] !== k || h[9] !== R || h[10] !== z
          ? ((s = (0, n.jsx)(N.G.Input, { placeholder: k, value: R, onValueChange: z })),
            (h[8] = k),
            (h[9] = R),
            (h[10] = z),
            (h[11] = s))
          : (s = h[11]),
        h[12] !== _ || h[13] !== w || h[14] !== A
          ? ((r = w?.map((e) => {
              let t
              return (
                null != A && (t = A.has(e.value) ? (0, n.jsx)(C.xch, {}) : (0, n.jsx)(C.XNe, {})),
                (0, n.jsx)(
                  N.G.Item,
                  {
                    value: e.value,
                    rightIcon: t,
                    tooltipText: e.label,
                    tooltipOpenWhen: "trigger-overflows",
                    onSelect: () => _(e),
                    children: (0, n.jsx)("span", {
                      className: "min-w-0 flex-1 truncate text-start",
                      children: e.label,
                    }),
                  },
                  e.value,
                )
              )
            })),
            (h[12] = _),
            (h[13] = w),
            (h[14] = A),
            (h[15] = r))
          : (r = h[15]),
        h[16] !== T
          ? ((o = null != T ? (0, n.jsx)(S.ms.Message, { compact: !0, role: "status", children: T }) : null),
            (h[16] = T),
            (h[17] = o))
          : (o = h[17]),
        h[18] !== y || h[19] !== v || h[20] !== r || h[21] !== o || h[22] !== x
          ? ((c = (0, n.jsxs)(N.G.List, { "aria-busy": v, children: [y, r, x, o] })),
            (h[18] = y),
            (h[19] = v),
            (h[20] = r),
            (h[21] = o),
            (h[22] = x),
            (h[23] = c))
          : (c = h[23]),
        h[24] !== f || h[25] !== b || h[26] !== s || h[27] !== c
          ? ((u = (0, n.jsxs)(N.G.Root, { label: f, children: [s, b, c] })),
            (h[24] = f),
            (h[25] = b),
            (h[26] = s),
            (h[27] = c),
            (h[28] = u))
          : (u = h[28]),
        h[29] !== E || h[30] !== t || h[31] !== a || h[32] !== u
          ? ((m = (0, n.jsx)(N.A, {
              modal: !0,
              open: E,
              onOpenChange: t,
              align: "end",
              contentMaxHeight: "list",
              contentWidth: "menu",
              side: "bottom",
              triggerButton: a,
              children: u,
            })),
            (h[29] = E),
            (h[30] = t),
            (h[31] = a),
            (h[32] = u),
            (h[33] = m))
          : (m = h[33]),
        m
      )
    }
    function B(e, t, a) {
      return t && null == e
        ? (0, n.jsx)(c.A, { id: "automations.configuration.resourceSearchLoading", defaultMessage: "Loading\u2026" })
        : a
          ? (0, n.jsx)(c.A, {
              id: "automations.configuration.resourceSearchUnavailable",
              defaultMessage: "Search is unavailable. Try again.",
            })
          : e?.length === 0
            ? (0, n.jsx)(c.A, { id: "automations.configuration.resourceSearchEmpty", defaultMessage: "No matches" })
            : null
    }
  },
  CnsO(e, t, a) {
    var n = a("niyd"),
      i = a("AApV")
    a.d(
      t,
      {},
      {
        y: function (e) {
          let t,
            a,
            l = (0, n.c)(2),
            { children: s } = e,
            [r, o] = (0, i.useState)(!1)
          return (
            l[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = () => {
                  let e = window.setTimeout(() => o(!0), 200)
                  return () => window.clearTimeout(e)
                }),
                (a = []),
                (l[0] = t),
                (l[1] = a))
              : ((t = l[0]), (a = l[1])),
            (0, i.useEffect)(t, a),
            r ? s : null
          )
        },
      },
    )
  },
  wZQ4(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      l = a("AApV"),
      s = a("RNul")
    function r(e) {
      return e.isIntersecting
    }
    a.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            a,
            o,
            c,
            d,
            u = (0, i.c)(21),
            {
              loadingPlaceholder: m,
              hasNextPage: h,
              isFetchingNextPage: f,
              showLoadingIndicator: g,
              onLoadNextPage: p,
              rootMargin: x,
              rootRef: y,
            } = e,
            b = void 0 === g ? f : g,
            v = (0, l.useRef)(null)
          u[0] !== h || u[1] !== f || u[2] !== p
            ? ((t = () => {
                h && !f && p()
              }),
              (u[0] = h),
              (u[1] = f),
              (u[2] = p),
              (u[3] = t))
            : (t = u[3])
          let j = (0, l.useEffectEvent)(t)
          if (
            (u[4] !== h || u[5] !== f || u[6] !== j || u[7] !== x || u[8] !== y
              ? ((a = () => {
                  let e = v.current
                  if (null == e || !h || f) return
                  if ("u" < typeof IntersectionObserver) return void j()
                  let t = new IntersectionObserver(
                    (e) => {
                      e.some(r) && (t.disconnect(), j())
                    },
                    { root: y?.current, rootMargin: x },
                  )
                  return (
                    t.observe(e),
                    () => {
                      t.disconnect()
                    }
                  )
                }),
                (u[4] = h),
                (u[5] = f),
                (u[6] = j),
                (u[7] = x),
                (u[8] = y),
                (u[9] = a))
              : (a = u[9]),
            u[10] !== h || u[11] !== f || u[12] !== x || u[13] !== y
              ? ((o = [h, f, x, y]), (u[10] = h), (u[11] = f), (u[12] = x), (u[13] = y), (u[14] = o))
              : (o = u[14]),
            (0, l.useEffect)(a, o),
            !h && !f)
          )
            return null
          if (!b) {
            let e
            return (
              u[15] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)("div", { ref: v, className: "min-h-px w-full" })), (u[15] = e))
                : (e = u[15]),
              e
            )
          }
          if (void 0 !== m) {
            let e,
              t = !f
            return (
              u[16] !== m || u[17] !== t
                ? ((e = (0, n.jsx)("div", { ref: v, "aria-hidden": t, className: "min-h-px w-full", children: m })),
                  (u[16] = m),
                  (u[17] = t),
                  (u[18] = e))
                : (e = u[18]),
              e
            )
          }
          u[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((c = (0, n.jsx)("div", {
                ref: v,
                className: "flex w-full justify-center py-3",
                children: (0, n.jsx)(s.y, { className: "icon-xs text-secondary" }),
              })),
              (u[19] = c))
            : (c = u[19])
          let _ = c
          return (
            u[20] === Symbol.for("react.memo_cache_sentinel")
              ? ((d = (0, n.jsxs)(n.Fragment, { children: [null, (0, n.jsx)(n.Fragment, { children: _ })] })),
                (u[20] = d))
              : (d = u[20]),
            d
          )
        },
      },
    )
  },
  zkPp(e, t, a) {
    a.d(t, { fy: () => f, eb: () => m, Pn: () => h })
    var n = a("alUj"),
      i = a("niyd"),
      l = a("on57"),
      s = a("To5n"),
      r = a("DVfE"),
      o = a("v2mk")
    let c = {
        layout: "",
        spacing: "min-h-10 px-3 py-2.5",
        icon: "min-h-5",
        gap: "gap-0.5",
        rightText: "min-h-5 text-xs",
        secondLine: "gap-2 text-xs",
        secondLineRightText: "min-h-4",
      },
      d = {
        default: {
          layout: "",
          spacing: "min-h-10 px-3 py-3",
          icon: "min-h-6",
          gap: "gap-1",
          rightText: "min-h-6 text-base",
          secondLine: "gap-3 text-sm",
          secondLineRightText: "min-h-[22px]",
        },
        compact: c,
        row: {
          ...c,
          layout: "tableRow-GphDVD",
          spacing: "px-[var(--padding-row-cell-x,var(--padding-row-x))] py-row-y",
        },
        profile: { ...c, layout: "profile-nyFLvQ", spacing: "min-h-18 border-b border-transparent py-4" },
      },
      u = { embedded: "rounded-xl focus-visible:ring-inset", flush: "", plain: "rounded-lg", raised: "rounded-2xl" }
    function m(e) {
      let t,
        a,
        s,
        r,
        o,
        c = (0, i.c)(10)
      c[0] !== e
        ? (({ className: t, density: a, ...s } = e), (c[0] = e), (c[1] = t), (c[2] = a), (c[3] = s))
        : ((t = c[1]), (a = c[2]), (s = c[3]))
      let d = "preview" === a && "previewGroup-UWHyK1"
      return (
        c[4] !== t || c[5] !== d
          ? ((r = (0, l.A)("group-Zlx1HD", d, t)), (c[4] = t), (c[5] = d), (c[6] = r))
          : (r = c[6]),
        c[7] !== s || c[8] !== r
          ? ((o = (0, n.jsx)("div", { ...s, className: r })), (c[7] = s), (c[8] = r), (c[9] = o))
          : (o = c[9]),
        o
      )
    }
    function h(e) {
      let t,
        a,
        s,
        r,
        o = (0, i.c)(8)
      return (
        o[0] !== e ? (({ className: t, ...a } = e), (o[0] = e), (o[1] = t), (o[2] = a)) : ((t = o[1]), (a = o[2])),
        o[3] !== t ? ((s = (0, l.A)("groupItem-WKdBwf", t)), (o[3] = t), (o[4] = s)) : (s = o[4]),
        o[5] !== a || o[6] !== s
          ? ((r = (0, n.jsx)("div", { ...a, className: s })), (o[5] = a), (o[6] = s), (o[7] = r))
          : (r = o[7]),
        r
      )
    }
    function f(e) {
      let t,
        a,
        c,
        m,
        h,
        f,
        g,
        p,
        x,
        y,
        b,
        v,
        j,
        _,
        w,
        k,
        M,
        A,
        N,
        S,
        I,
        C,
        T,
        E,
        F,
        R,
        z,
        D,
        P,
        U,
        L,
        B,
        O,
        G,
        $,
        q,
        K,
        H = (0, i.c)(102)
      H[0] !== e
        ? (({
            ariaCurrent: t,
            ariaDescribedBy: a,
            ariaLabel: c,
            buttonProps: p,
            children: m,
            className: h,
            centerContent: A,
            compactSecondLine: N,
            density: S,
            hasInteractiveContent: I,
            icon: f,
            isDisabled: C,
            isSelected: g,
            onSelect: y,
            onContextMenu: x,
            rightText: b,
            rightTextPosition: T,
            role: v,
            secondaryTitle: k,
            secondLine: _,
            secondLineRightText: w,
            showDivider: M,
            surface: E,
            tone: F,
            title: z,
            titleAdornment: D,
            titleWrap: R,
            to: P,
            ...j
          } = e),
          (H[0] = e),
          (H[1] = t),
          (H[2] = a),
          (H[3] = c),
          (H[4] = m),
          (H[5] = h),
          (H[6] = f),
          (H[7] = g),
          (H[8] = p),
          (H[9] = x),
          (H[10] = y),
          (H[11] = b),
          (H[12] = v),
          (H[13] = j),
          (H[14] = _),
          (H[15] = w),
          (H[16] = k),
          (H[17] = M),
          (H[18] = A),
          (H[19] = N),
          (H[20] = S),
          (H[21] = I),
          (H[22] = C),
          (H[23] = T),
          (H[24] = E),
          (H[25] = F),
          (H[26] = R),
          (H[27] = z),
          (H[28] = D),
          (H[29] = P))
        : ((t = H[1]),
          (a = H[2]),
          (c = H[3]),
          (m = H[4]),
          (h = H[5]),
          (f = H[6]),
          (g = H[7]),
          (p = H[8]),
          (x = H[9]),
          (y = H[10]),
          (b = H[11]),
          (v = H[12]),
          (j = H[13]),
          (_ = H[14]),
          (w = H[15]),
          (k = H[16]),
          (M = H[17]),
          (A = H[18]),
          (N = H[19]),
          (S = H[20]),
          (I = H[21]),
          (C = H[22]),
          (T = H[23]),
          (E = H[24]),
          (F = H[25]),
          (R = H[26]),
          (z = H[27]),
          (D = H[28]),
          (P = H[29]))
      let V = void 0 !== A && A,
        Z = void 0 !== N && N,
        W = void 0 === S ? "default" : S,
        Y = void 0 !== I && I,
        Q = void 0 !== C && C,
        J = void 0 === T ? "top" : T,
        X = void 0 === E ? "plain" : E,
        ee = void 0 === F ? "default" : F,
        et = void 0 !== R && R,
        ea = "default" !== W,
        en = d[W],
        ei = M ?? "plain" === X
      H[30] !== y ? ((U = { onSelect: y }), (H[30] = y), (H[31] = U)) : (U = H[31])
      let el = (0, r.D)(U),
        es = null != b && "center" === J,
        er = ea && !et
      H[32] !== V ||
      H[33] !== m ||
      H[34] !== Z ||
      H[35] !== W ||
      H[36] !== es ||
      H[37] !== f ||
      H[38] !== ea ||
      H[39] !== b ||
      H[40] !== en.gap ||
      H[41] !== en.icon ||
      H[42] !== en.rightText ||
      H[43] !== en.secondLine ||
      H[44] !== en.secondLineRightText ||
      H[45] !== _ ||
      H[46] !== w ||
      H[47] !== k ||
      H[48] !== z ||
      H[49] !== D ||
      H[50] !== et ||
      H[51] !== ee ||
      H[52] !== er
        ? ((L =
            m ??
            (0, n.jsxs)("div", {
              className: (0, l.A)("relative flex min-w-0 gap-2", V || er ? "items-center" : "items-start"),
              children: [
                f &&
                  (0, n.jsx)("span", {
                    className: (0, l.A)("flex min-w-4 shrink-0 items-center justify-center", en.icon),
                    children: f,
                  }),
                (0, n.jsxs)("div", {
                  className: (0, l.A)("flex min-w-0 flex-1 flex-col", Z ? "gap-0" : en.gap),
                  children: [
                    (0, n.jsxs)("div", {
                      className: (0, l.A)("flex min-w-0 gap-3", {
                        "items-center": er && ("row" === W || !_),
                        "items-start": et || ("compact" === W && !!_),
                        "items-baseline": !ea && !et,
                      }),
                      children: [
                        (0, n.jsxs)("div", {
                          className: (0, l.A)(
                            "flex min-w-0 flex-1 items-baseline gap-2",
                            ea && et ? "text-sm leading-5" : "text-base leading-6",
                          ),
                          children: [
                            (0, n.jsx)("span", {
                              className: (0, l.A)(
                                "min-w-0",
                                et ? "wrap-anywhere" : "truncate",
                                "default" === ee && "text-default",
                              ),
                              children: z,
                            }),
                            null != k
                              ? (0, n.jsx)("span", {
                                  className: "max-w-48 shrink-0 truncate text-codex-description",
                                  children: k,
                                })
                              : null,
                            null != D
                              ? (0, n.jsx)("span", { className: "flex min-w-0 shrink self-center", children: D })
                              : null,
                          ],
                        }),
                        null == b || es
                          ? null
                          : (0, n.jsx)("div", {
                              className: (0, l.A)("flex shrink-0 items-center text-codex-description", en.rightText),
                              children: b,
                            }),
                      ],
                    }),
                    _ &&
                      (0, n.jsxs)("div", {
                        className: (0, l.A)(
                          "flex min-w-0 items-center justify-between text-codex-description",
                          en.secondLine,
                          ea || Z ? "leading-4" : "leading-[22px]",
                        ),
                        children: [
                          (0, n.jsx)("div", { className: "min-w-0 flex-1", children: _ }),
                          w &&
                            (0, n.jsx)("div", {
                              className: (0, l.A)("flex shrink-0 items-center", en.secondLineRightText),
                              children: w,
                            }),
                        ],
                      }),
                  ],
                }),
                es
                  ? (0, n.jsx)("div", {
                      className: "flex min-h-6 shrink-0 items-center self-center text-base text-codex-description",
                      children: b,
                    })
                  : null,
              ],
            })),
          (H[32] = V),
          (H[33] = m),
          (H[34] = Z),
          (H[35] = W),
          (H[36] = es),
          (H[37] = f),
          (H[38] = ea),
          (H[39] = b),
          (H[40] = en.gap),
          (H[41] = en.icon),
          (H[42] = en.rightText),
          (H[43] = en.secondLine),
          (H[44] = en.secondLineRightText),
          (H[45] = _),
          (H[46] = w),
          (H[47] = k),
          (H[48] = z),
          (H[49] = D),
          (H[50] = et),
          (H[51] = ee),
          (H[52] = er),
          (H[53] = L))
        : (L = H[53])
      let eo = L,
        ec = !Q && !g
      if (
        H[54] !== t ||
        H[55] !== a ||
        H[56] !== c ||
        H[57] !== ec ||
        H[58] !== V ||
        H[59] !== h ||
        H[60] !== eo ||
        H[61] !== ei ||
        H[62] !== Y ||
        H[63] !== ea ||
        H[64] !== Q ||
        H[65] !== g ||
        H[66] !== p ||
        H[67] !== x ||
        H[68] !== y ||
        H[69] !== v ||
        H[70] !== j ||
        H[71] !== en.layout ||
        H[72] !== en.spacing ||
        H[73] !== X ||
        H[74] !== P ||
        H[75] !== ee
      ) {
        O = Symbol.for("react.early_return_sentinel")
        e: if (
          ((B = (0, l.A)(
            "group w-full text-start text-base outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "row-_z4Vo0",
            V && "grid items-center",
            en.layout,
            ei && "divider-nxTXf9",
            g && "selected-uOOibA",
            Q && "disabled-tU2D9v",
            "muted" === ee && [
              g ? "text-default" : "text-secondary",
              !Q && "hover:text-default focus-within:text-default",
            ],
            en.spacing,
            "plain" === X && (ea ? "rounded-xl" : "rounded-lg"),
            "raised" === X && [
              "rounded-2xl border border-subtle shadow-card",
              { "hover:border-strong": ec, "bg-surface-elevated/60": !g },
            ],
            Q ? "cursor-default opacity-50" : "cursor-interaction",
            {
              "bg-primary-soft-active": "embedded" !== X && !Q && g,
              "hover:bg-secondary-ghost-hover": (0, o.E)(X, "plain", "flush") && ec,
            },
            h,
          )),
          (Y || null != P) && "row" !== v)
        ) {
          let e,
            i = {
              className: (0, l.A)(
                "absolute inset-0 cursor-interaction outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 disabled:cursor-default",
                u[X],
              ),
              "aria-current": t,
              "aria-label": c,
              "aria-describedby": a,
            }
          ;(H[78] !== eo
            ? ((e = (0, n.jsx)("div", { className: "pointer-events-none relative", children: eo })),
              (H[78] = eo),
              (H[79] = e))
            : (e = H[79]),
            (O = (0, n.jsxs)("div", {
              ...j,
              className: (0, l.A)("relative", B),
              onContextMenu: x,
              children: [
                null == P || Q
                  ? (0, n.jsx)("button", {
                      ...i,
                      type: "button",
                      disabled: Q,
                      onClick: y,
                      ...p,
                      className: (0, l.A)(i.className, p?.className),
                    })
                  : (0, n.jsx)(s.N_, { ...i, to: P }),
                e,
              ],
            })))
          break e
        }
        ;((H[54] = t),
          (H[55] = a),
          (H[56] = c),
          (H[57] = ec),
          (H[58] = V),
          (H[59] = h),
          (H[60] = eo),
          (H[61] = ei),
          (H[62] = Y),
          (H[63] = ea),
          (H[64] = Q),
          (H[65] = g),
          (H[66] = p),
          (H[67] = x),
          (H[68] = y),
          (H[69] = v),
          (H[70] = j),
          (H[71] = en.layout),
          (H[72] = en.spacing),
          (H[73] = X),
          (H[74] = P),
          (H[75] = ee),
          (H[76] = B),
          (H[77] = O))
      } else ((B = H[76]), (O = H[77]))
      if (O !== Symbol.for("react.early_return_sentinel")) return O
      let ed = a ?? j["aria-describedby"],
        eu = c ?? j["aria-label"]
      H[80] !== el || H[81] !== Q ? ((G = Q ? {} : el), (H[80] = el), (H[81] = Q), (H[82] = G)) : (G = H[82])
      let em = v ?? "button",
        eh = "row" === v ? g : void 0
      return (
        H[83] !== el || H[84] !== Q || H[85] !== j
          ? (($ = (e) => {
              ;(Q || el.onClick?.(e), j.onClick?.(e))
            }),
            (q = (e) => {
              ;(Q || el.onKeyDown?.(e), j.onKeyDown?.(e))
            }),
            (H[83] = el),
            (H[84] = Q),
            (H[85] = j),
            (H[86] = $),
            (H[87] = q))
          : (($ = H[86]), (q = H[87])),
        H[88] !== t ||
        H[89] !== eo ||
        H[90] !== Q ||
        H[91] !== x ||
        H[92] !== j ||
        H[93] !== B ||
        H[94] !== ed ||
        H[95] !== eu ||
        H[96] !== G ||
        H[97] !== em ||
        H[98] !== eh ||
        H[99] !== $ ||
        H[100] !== q
          ? ((K = (0, n.jsx)("div", {
              ...j,
              "aria-current": t,
              "aria-describedby": ed,
              "aria-label": eu,
              "aria-disabled": Q,
              className: B,
              onContextMenu: x,
              ...G,
              role: em,
              "aria-selected": eh,
              onClick: $,
              onKeyDown: q,
              children: eo,
            })),
            (H[88] = t),
            (H[89] = eo),
            (H[90] = Q),
            (H[91] = x),
            (H[92] = j),
            (H[93] = B),
            (H[94] = ed),
            (H[95] = eu),
            (H[96] = G),
            (H[97] = em),
            (H[98] = eh),
            (H[99] = $),
            (H[100] = q),
            (H[101] = K))
          : (K = H[101]),
        K
      )
    }
  },
  LhrG(e, t, a) {
    var n = a("cIap"),
      i = a("kjzf"),
      l = a("Kwur"),
      s = a("eShZ"),
      r = a("jgEm"),
      o = a("MExO")
    async function c(e, t, a) {
      let i,
        c = (0, o.CN)(e)
      if (null != c) {
        a.throwIfAborted()
        let i = await l.Request.safePost("/files/library/mounted/{provider_key}/file_metadata", {
          parameters: { path: { provider_key: c.provider } },
          requestBody: { file_id: e },
          additionalHeaders: { "ChatGPT-Account-ID": t },
          expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429, 502, 503, 504],
          signal: a,
        })
        a.throwIfAborted()
        let s = (0, o.CN)(i.file_id)
        if (
          i.file_id !== e &&
          ((0, n.YO)(e)?.encodedAccountKey != null || s?.provider !== c.provider || s.nativeFileId !== c.nativeFileId)
        )
          throw Error("Provider file metadata does not match the requested file")
        return {
          id: i.file_id,
          kind: "file",
          name: i.name,
          parent_directory_id: null,
          access_kind: "mounted",
          mime_type: i.mime_type,
          file_size_bytes: i.file_size_bytes,
        }
      }
      let d = {
        parameters: { path: { library_file_id: e } },
        additionalHeaders: { "ChatGPT-Account-ID": t },
        expectedErrorStatuses: [403, 404],
        signal: a,
      }
      if ((a.throwIfAborted(), /^libfile_fde[123]_/.test(e))) {
        let t = await l.Request.safeGet("/files/library/files/{library_file_id}/node", d)
        return (a.throwIfAborted(), (0, r.U9)(t, e))
      }
      try {
        let e = await l.Request.safeGet("/files/library/files/{library_file_id}", d)
        return (a.throwIfAborted(), e)
      } catch (e) {
        if (!s.FetchError.hasStatus(e, 403, 404)) throw e
      }
      a.throwIfAborted()
      try {
        if (
          ((i = await l.Request.safeGet("/files/library/files/{library_file_id}/node", d)),
          a.throwIfAborted(),
          "owned" === i.access_kind && "image" === i.library_file_category && null == i.library_artifact_type)
        ) {
          let e = await l.Request.safeGet("/files/library/files/{library_file_id}/versions", {
            ...d,
            parameters: { ...d.parameters, query: { limit: 1 } },
          })
          return (
            a.throwIfAborted(),
            { ...i, library_artifact_type: e.items[0]?.library_artifact_type ?? i.library_artifact_type }
          )
        }
        return (0, r.U9)(i, e)
      } catch (o) {
        if (!s.FetchError.hasStatus(o, 403, 404)) throw o
        let t = null,
          n = new Set()
        do {
          a.throwIfAborted()
          let i = await l.Request.safePost("/files/library", {
            requestBody: { cursor: t, limit: 100, include_hidden_files: !0, include_saved_entities: !0 },
            additionalHeaders: d.additionalHeaders,
            expectedErrorStatuses: [403, 404],
            signal: a,
          })
          a.throwIfAborted()
          let s = i.items.find((t) => t.id === e)
          if (null != s) return s
          if (null == (t = i.cursor ?? null) || n.has(t)) break
          n.add(t)
        } while (null != t)
        if (null != i) return (0, r.U9)(i, e)
        throw o
      }
    }
    a.d(
      t,
      {},
      {
        F: c,
        h: function (e, t, a) {
          return {
            queryKey: ["library-api", e, t, "file", a],
            queryFn: null != a && null != e ? ({ signal: t }) => c(a, e, t) : i.hT,
            gcTime: 0,
            staleTime: 0,
            retry: !1,
            refetchOnWindowFocus: !1,
          }
        },
      },
    )
  },
  avsj(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      l = a("VsZQ"),
      s = a("w7Qu"),
      r = a("sdtd"),
      o = a("NRvl"),
      c = a("CnsO"),
      d = a("RNul")
    a.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            a,
            s,
            r,
            o,
            u = (0, i.c)(10),
            { action: m } = e,
            h = (0, l.A)()
          return (
            u[0] !== h
              ? ((t = h.formatMessage({ id: "filePreview.loading", defaultMessage: "Loading preview" })),
                (u[0] = h),
                (u[1] = t))
              : (t = u[1]),
            u[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, n.jsx)(d.y, { className: "icon-sm text-tertiary" })), (u[2] = a))
              : (a = u[2]),
            u[3] !== t
              ? ((s = (0, n.jsx)("div", { "aria-label": t, role: "status", children: a })), (u[3] = t), (u[4] = s))
              : (s = u[4]),
            u[5] !== m
              ? ((r = null != m ? (0, n.jsx)(c.y, { children: m }) : null), (u[5] = m), (u[6] = r))
              : (r = u[6]),
            u[7] !== s || u[8] !== r
              ? ((o = (0, n.jsxs)("div", {
                  className: "flex h-full min-h-0 flex-col items-center justify-center gap-4 overflow-hidden p-6",
                  children: [s, r],
                })),
                (u[7] = s),
                (u[8] = r),
                (u[9] = o))
              : (o = u[9]),
            o
          )
        },
        E: function (e) {
          let t,
            a,
            l,
            c,
            d,
            u = (0, i.c)(16)
          u[0] !== e ? ((t = void 0 === e ? {} : e), (u[0] = e), (u[1] = t)) : (t = u[1])
          let { fileName: m, importKind: h } = t
          u[2] !== m || u[3] !== h
            ? ((a = h ?? (null == m ? void 0 : (0, s.u6)(m)?.importKind)), (u[2] = m), (u[3] = h), (u[4] = a))
            : (a = u[4])
          let f = a
          if (null == f) {
            let e
            return (
              u[5] !== m || u[6] !== h
                ? ((e = (0, n.jsx)(r.w, { fileName: m, filePreviewKind: h })), (u[5] = m), (u[6] = h), (u[7] = e))
                : (e = u[7]),
              e
            )
          }
          let g = "writing-block" === f ? "text-document" : f
          u[8] !== g ? ((l = (0, o.V)(g)), (u[8] = g), (u[9] = l)) : (l = u[9])
          let p = `h-full min-h-0 ${l}`
          return (
            u[10] !== m || u[11] !== f
              ? ((c = (0, n.jsx)(r.w, { fileName: m, filePreviewKind: f })), (u[10] = m), (u[11] = f), (u[12] = c))
              : (c = u[12]),
            u[13] !== p || u[14] !== c
              ? ((d = (0, n.jsx)("div", { className: p, children: c })), (u[13] = p), (u[14] = c), (u[15] = d))
              : (d = u[15]),
            d
          )
        },
      },
    )
  },
  QxN6(e, t, a) {
    a.r(t)
    var n = a("alUj"),
      i = a("QcW8"),
      l = a("ZU27"),
      s = a("EpL9"),
      r = a("SPnB"),
      o = a("Bbed"),
      c = a("gLLv"),
      d = a("avsj")
    let u = (0, o._)(
        async () =>
          (
            await Promise.all([
              a.e(222773),
              a.e(292738),
              a.e(177162),
              a.e(648165),
              a.e(868961),
              a.e(442291),
              a.e(753841),
              a.e(281477),
              a.e(348103),
              a.e(923712),
              a.e(863972),
              a.e(773276),
              a.e(757833),
              a.e(304156),
              a.e(652500),
              a.e(877652),
              a.e(164460),
              a.e(464686),
              a.e(389238),
              a.e(480801),
              a.e(374757),
              a.e(807829),
              a.e(48995),
              a.e(461556),
              a.e(876224),
              a.e(990214),
              a.e(901175),
              a.e(310215),
              a.e(383002),
              a.e(491653),
              a.e(160267),
              a.e(304076),
              a.e(464366),
              a.e(780533),
              a.e(869590),
              a.e(74219),
              a.e(55286),
              a.e(756731),
              a.e(688167),
              a.e(58851),
              a.e(440541),
              a.e(515970),
              a.e(530030),
              a.e(679632),
              a.e(418752),
              a.e(666398),
              a.e(815163),
              a.e(700756),
              a.e(212894),
              a.e(822815),
              a.e(676334),
              a.e(807336),
              a.e(293628),
              a.e(426774),
              a.e(163309),
              a.e(119966),
              a.e(372023),
              a.e(992177),
              a.e(73627),
              a.e(957440),
              a.e(390843),
              a.e(980572),
              a.e(944947),
              a.e(465238),
              a.e(456011),
              a.e(34134),
              a.e(710512),
              a.e(797306),
              a.e(521940),
              a.e(252316),
              a.e(963028),
              a.e(85416),
              a.e(435951),
              a.e(586229),
              a.e(596411),
              a.e(520755),
              a.e(460412),
              a.e(756304),
              a.e(865206),
              a.e(3050),
              a.e(995555),
              a.e(438846),
              a.e(295540),
              a.e(119439),
              a.e(490915),
              a.e(473403),
              a.e(851943),
              a.e(880847),
              a.e(387215),
              a.e(769666),
              a.e(231920),
              a.e(115432),
              a.e(27025),
              a.e(440149),
              a.e(601264),
              a.e(622947),
              a.e(285155),
              a.e(403127),
              a.e(779322),
              a.e(129966),
              a.e(757458),
              a.e(844966),
              a.e(408819),
              a.e(343559),
              a.e(947605),
              a.e(570662),
              a.e(666723),
              a.e(139067),
              a.e(430031),
              a.e(333164),
              a.e(302450),
              a.e(544355),
              a.e(60649),
              a.e(504515),
              a.e(838627),
              a.e(576321),
              a.e(154985),
            ]).then(() => a("AoIz"))
          ).LibraryFilePreview,
        { fallback: (0, n.jsx)(d.E, {}), propagateLoadError: !0 },
      ),
      m = (0, s.v)("library-file", u, {
        showsArtifact: () => !0,
        workspaceResource: c.H0,
        durableRoute: {
          version: 1,
          serialize: (e, { libraryFileId: t, identity: a }) =>
            null == a || null == t
              ? void 0
              : { kind: "library-file", payloadVersion: 1, params: { libraryFileId: t, ...a } },
          restore: async ({ scope: e, descriptor: t, insertPosition: a, revealAndFocus: n, isDisconnected: i }) => {
            let l = c.Bl.safeParse(t.params)
            return (
              1 === t.payloadVersion &&
              !!l.success &&
              (await e.when((e) => e.get(r.cj)),
              !(!i() && (0, r.MI)(e, l.data)) ||
                (h(e, l.data.libraryFileId, void 0, { tabId: t.tabId, insertPosition: a, revealAndFocus: n }), !0))
            )
          },
        },
        getContextMenuItems: async (e, { libraryFileId: t }) => {
          let { getLibraryFileTabContextMenuItems: n } = await a.e(819944).then(() => a("oeXD"))
          return n(e, t)
        },
        closeOnEscape: !0,
        isAvailable: (e) => e.get(i.D_),
        isAvailableInApp: (e) => null != e.get(r.chatGptAuthenticatedAccountId$),
        open: h,
      })
    function h(e, t, a, n = {}) {
      let i = e.get(r.chatGptAuthenticatedAccountId$)
      if (null == i || !e.get(r.cj)) return null
      let s = n.tabId ?? `library-file:${t}`
      return (0, l.AP)(e, m, {
        id: s,
        title: a || t,
        props: {
          libraryFileId: t,
          fallbackHref: n.fallbackHref,
          identity: { accountId: i, userId: e.get(r.chatGptAuthenticatedUserId$) },
        },
        requiresWorkspaceReady: !1,
        revealAndFocus: n.revealAndFocus ?? !0,
        insertPosition: n.insertPosition,
      })
    }
    a.d(t, {}, { libraryFileTab: m, openLibraryFileTab: h })
  },
  SdvF(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      l = a("on57")
    let s = {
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
            r = (0, i.c)(4),
            { color: o } = e,
            c = (o && s[o]) ?? "bg-text-tertiary"
          return (
            r[0] !== c ? ((t = (0, l.A)("size-2 shrink-0 rounded-full", c)), (r[0] = c), (r[1] = t)) : (t = r[1]),
            r[2] !== t
              ? ((a = (0, n.jsx)("span", { "aria-hidden": "true", className: t })), (r[2] = t), (r[3] = a))
              : (a = r[3]),
            a
          )
        },
      },
    )
  },
  StQ8(e, t, a) {
    a.d(t, { o7: () => tj, ActivityPanelContent: () => tb, ZN: () => t$ })
    var n = a("alUj"),
      i = a("niyd"),
      l = a("RqCy"),
      s = a("FIph"),
      r = a("fkqc"),
      o = a("xvF4")
    let c = (0, o.a)({
        name: "arrow-reply-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 2.53125, y: 2.314453, width: 15.039551, height: 15.03418 },
          visualBounds: { x: 2.53125, y: 2.314453, width: 15.039551, height: 15.03418 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 2.53125, y: 2.314453, width: 15.039551, height: 15.03418 },
          center: { x: 10.051026, y: 9.831543 },
          insets: { top: 2.314453, right: 2.429199, bottom: 2.651367, left: 2.53125 },
          anchors: {
            frame: { x: 10, y: 10 },
            ink: { x: 10.051026, y: 9.831543 },
            foreground: { x: 10.051026, y: 9.831543 },
          },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M3.96875 9.375l4.4375 5.04688v-2.29688c0-0.45312 0.375-0.82812 0.84375-0.82812 3.09375 0.04687 5.3125 1.35937 6.85938 3.34375-0.21875-1.95313-0.71875-3.57813-1.5625-4.76563-1.0625-1.53125-2.71875-2.46875-5.3125-2.5-0.4375 0-0.82813-0.35937-0.82813-0.82812v-2.10938l-4.4375 4.9375zM9.73438 15.73438c0 0.76562-0.9375 1.125-1.45313 0.54687l-5.5-6.25c-0.32812-0.375-0.32812-0.95312 0-1.32812l5.51563-6.10938 0.09375-0.09375c0.53125-0.42187 1.34375-0.0625 1.34375 0.64063v2.92187c2.70312 0.15625 4.64062 1.23438 5.90625 3.04688 1.3125 1.875 1.84375 4.46875 1.9375 7.39062 0 0.45313-0.32813 0.75-0.64063 0.82813-0.32812 0.07812-0.73437-0.03125-0.95312-0.42188-1.26563-2.39062-3.21875-4.04687-6.25-4.25v3.07813z" fill="currentColor"/>',
        ],
      }),
      d = (0, o.a)({
        name: "circle-exclamationmark-fill-light-20",
        canvas: {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          frame: { x: 0, y: 0, width: 20, height: 20 },
          inkBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
          visualBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "circular",
          bounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
          center: { x: 10, y: 10 },
          insets: { top: 1.834961, right: 1.834961, bottom: 1.834961, left: 1.834961 },
          anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M10 1.82813c4.51563 0 8.17188 3.65625 8.17188 8.17187 0 4.51563-3.65625 8.17188-8.17188 8.17188-4.51562 0-8.17187-3.65625-8.17187-8.17188 0-4.51562 3.65625-8.17187 8.17187-8.17187zM10 11.625c-0.53125 0-0.96875 0.40625-1.03125 0.92188l0 0.10937 0 0.09375c0.0625 0.53125 0.5 0.9375 1.03125 0.9375 0.5625 0 1.03125-0.46875 1.03125-1.03125 0-0.53125-0.40625-0.98437-0.92187-1.03125l-0.10938 0zM10 6.3125c-0.375 0-0.67187 0.29688-0.67187 0.67188v2.70312c0 0.375 0.29687 0.67188 0.67187 0.67188 0.375 0 0.67188-0.29688 0.67188-0.67188v-2.70312c0-0.375-0.29688-0.67188-0.67188-0.67188z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var u = a("CgwR"),
      m = a("eOZQ")
    let h = (0, o.a)({
      name: "cursor-fill-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.736572, y: 1.683105, width: 16.508911, height: 16.548828 },
        visualBounds: { x: 1.736572, y: 1.683105, width: 16.508911, height: 16.548828 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.736572, y: 1.683105, width: 16.508911, height: 16.548828 },
        center: { x: 9.991028, y: 9.957519 },
        insets: { top: 1.683105, right: 1.754517, bottom: 1.768067, left: 1.736572 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.991028, y: 9.957519 },
          foreground: { x: 9.991028, y: 9.957519 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M1.82813 4.14063c-0.46875-1.46875 0.9375-2.85938 2.40625-2.34375l12.75 4.4375c1.60937 0.5625 1.70312 2.78125 0.15625 3.48437l-5.04688 2.26563c-0.01562 0.01562-0.04687 0.03125-0.04687 0.0625l-2.57813 5.15625c-0.75 1.48437-2.95312 1.32812-3.46875-0.26563l-4.17187-12.79687z" fill="currentColor"/>',
      ],
    })
    var f = a("lgC3"),
      g = a("on57"),
      p = a("i5ac"),
      x = a.n(p),
      y = a("fo2r"),
      b = a("PGrW"),
      v = a("AApV"),
      j = a("ho10"),
      _ = a("VsZQ"),
      w = a("Uokk"),
      k = a("H5Qk"),
      M = a("To5n"),
      A = a("BBpL"),
      N = a("VEyj"),
      S = a("Biv6"),
      I = a("SPnB"),
      C = a("dMTK"),
      T = a("ygO2"),
      E = a("aqd9"),
      F = a("ZtSy"),
      R = a("HOLv"),
      z = a("bVeK"),
      D = a("wZQ4"),
      P = a("FrrB"),
      U = a("zkPp"),
      L = a("RNul"),
      B = a("SGsN"),
      O = a("KIKs"),
      G = a("EXS8"),
      $ = a("HRVs"),
      q = a("NsWj"),
      K = a("uqg3"),
      H = a("hlkZ"),
      V = a("r3cu"),
      Z = a("OWtl"),
      W = a("tSEg"),
      Y = a("rKTC"),
      Q = a("OMIV"),
      J = a("MZ1a"),
      X = a("TYK1"),
      ee = a("sDEq"),
      et = a("TEee"),
      ea = a("Tk44"),
      en = a("c4s1"),
      ei = a("CWeU"),
      el = a("KFso"),
      es = a("POPM"),
      er = a("aEr1")
    let eo = (0, v.createContext)(null)
    var ec = a("aNYY")
    function ed(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c = (0, i.c)(29),
        { tboId: d, children: u } = e,
        m = (0, y.gh)(Z.u),
        h = (0, y.Ul)(I.chatGptAuthenticatedAccountId$),
        f = (0, y.Ul)(I.chatGptAuthenticatedUserId$),
        g = (0, y.Ul)(ei.EE),
        [p, x] = (0, v.useState)(null),
        { data: b, isPending: j, isError: _ } = (0, y._U)(ec.Eu, p)
      ;(p && (p.accountId !== h || p.userId !== f || p.membership !== g) && x(null),
        c[0] !== h || c[1] !== g || c[2] !== d || c[3] !== f
          ? ((t = function (e) {
              h &&
                f &&
                x({ accountId: h, userId: f, membership: g, tboId: d, automationId: e, editor: crypto.randomUUID() })
            }),
            (c[0] = h),
            (c[1] = g),
            (c[2] = d),
            (c[3] = f),
            (c[4] = t))
          : (t = c[4]))
      let k = t
      if (!p) {
        let e
        return (
          c[5] !== u || c[6] !== k
            ? ((e = (0, n.jsx)(eo, { value: k, children: u })), (c[5] = u), (c[6] = k), (c[7] = e))
            : (e = c[7]),
          e
        )
      }
      let { automationId: M } = p
      c[8] === Symbol.for("react.memo_cache_sentinel") ? ((a = () => x(null)), (c[8] = a)) : (a = c[8])
      let A = a
      if (j || _ || b?.id !== M) {
        let e, t
        return (
          c[9] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(T.$, {
                autoFocus: !0,
                size: "actionSm",
                color: "secondary",
                onClick: A,
                children: (0, n.jsx)(w.A, { id: "orbit.activity.automation.back", defaultMessage: "Back to Activity" }),
              })),
              (c[9] = e))
            : (e = c[9]),
          c[10] !== j
            ? ((t = (0, n.jsxs)("div", {
                className: "flex flex-col items-start gap-4 p-5",
                children: [
                  e,
                  j
                    ? (0, n.jsx)(et.k, {})
                    : (0, n.jsx)("p", {
                        role: "alert",
                        children: (0, n.jsx)(w.A, {
                          id: "automations.editor.loadError",
                          defaultMessage: "Couldn\u2019t load this scheduled task",
                        }),
                      }),
                ],
              })),
              (c[10] = j),
              (c[11] = t))
            : (t = c[11]),
          t
        )
      }
      c[12] !== p.accountId || c[13] !== p.userId
        ? ((l = { accountId: p.accountId, userId: p.userId }), (c[12] = p.accountId), (c[13] = p.userId), (c[14] = l))
        : (l = c[14])
      let N = l,
        S = b.team_id ?? void 0
      return (
        c[15] !== b || c[16] !== p.userId || c[17] !== S
          ? ((s = { automation: b, teamId: S, viewerUserId: p.userId }),
            (c[15] = b),
            (c[16] = p.userId),
            (c[17] = S),
            (c[18] = s))
          : (s = c[18]),
        c[19] !== M || c[20] !== N || c[21] !== g || c[22] !== m || c[23] !== p || c[24] !== d
          ? ((r = async (e, t) => {
              let a = await (0, er.OA)(d, t, e, N)
              a.id === M &&
                m.get(I.chatGptAuthenticatedAccountId$) === N.accountId &&
                m.get(I.chatGptAuthenticatedUserId$) === N.userId &&
                m.get(ei.EE) === g &&
                (m.query.invalidate(el.J, d), await (0, ec.ws)(m, p, a))
            }),
            (c[19] = M),
            (c[20] = N),
            (c[21] = g),
            (c[22] = m),
            (c[23] = p),
            (c[24] = d),
            (c[25] = r))
          : (r = c[25]),
        c[26] !== s || c[27] !== r
          ? ((o = (0, n.jsx)(es.H, { fromActivity: !0, item: s, onBack: A, onSave: r })),
            (c[26] = s),
            (c[27] = r),
            (c[28] = o))
          : (o = c[28]),
        o
      )
    }
    var eu = a.p + "assets/4c7054144180.svg"
    let em = (0, o.a)({
      name: "clock-slash-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 1.834961, width: 16.331055, height: 16.331055 },
        visualBounds: { x: 1.834961, y: 1.834961, width: 16.331055, height: 16.331055 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.834961, y: 1.834961, width: 16.331055, height: 16.331055 },
        center: { x: 10.000489, y: 10.000489 },
        insets: { top: 1.834961, right: 1.833984, bottom: 1.833984, left: 1.834961 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.000489, y: 10.000489 },
          foreground: { x: 10.000489, y: 10.000489 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M2.5 1.82813c0.17188 0 0.34375 0.07812 0.46875 0.20312l15 15c0.125 0.125 0.20313 0.29688 0.20313 0.46875 0 0.375-0.29688 0.67188-0.67188 0.67188-0.17187 0-0.34375-0.07813-0.46875-0.20313l-1.75-1.75c-1.42187 1.21875-3.26562 1.95313-5.28125 1.95313-4.51562-0.01563-8.17187-3.65625-8.17187-8.17188 0-2.01562 0.73437-3.85937 1.95312-5.28125l-1.75-1.75c-0.125-0.125-0.20312-0.29687-0.20312-0.46875 0-0.375 0.29687-0.67187 0.67187-0.67187zM4.71875 5.65625c-0.96875 1.1875-1.54687 2.70313-1.54687 4.34375 0 3.78125 3.04687 6.82813 6.82812 6.82813 1.64063 0 3.15625-0.57813 4.34375-1.54688l-4.34375-4.34375-1.60937 1.60938c-0.14063 0.14062-0.29688 0.20312-0.46875 0.20312-0.375 0-0.67188-0.29687-0.67188-0.67187 0-0.17188 0.0625-0.32813 0.1875-0.46875l1.625-1.60938-4.34375-4.34375z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M10 1.82813c4.51563 0 8.17188 3.65625 8.17188 8.17187 0 1.07813-0.21875 2.09375-0.59375 3.03125-0.09375 0.26563-0.34375 0.42188-0.60938 0.42188-0.375 0-0.67187-0.29688-0.67187-0.67188 0-0.07812 0.01562-0.15625 0.04687-0.23437 0.3125-0.79688 0.48438-1.64063 0.48438-2.54688 0-3.78125-3.04688-6.82812-6.82813-6.82812-0.89062 0-1.75 0.17187-2.54687 0.48437-0.07813 0.03125-0.15625 0.04688-0.23438 0.04688-0.375 0-0.67187-0.29688-0.67187-0.67188 0-0.26562 0.15625-0.51562 0.42187-0.60937 0.9375-0.375 1.96875-0.59375 3.03125-0.59375z" fill="currentColor"/> <path d="M10 5.17188c0.35938 0 0.67188 0.29687 0.67188 0.65625v0.82812c0 0.35938-0.3125 0.67188-0.67188 0.67188-0.35937 0-0.67187-0.3125-0.67187-0.67188v-0.82812c0-0.35938 0.3125-0.65625 0.67187-0.65625z" fill="currentColor"/>',
      ],
    })
    var eh = a("MrQ5"),
      ef = a("UxN3"),
      eg = a("h1wm")
    let ep = ["in_progress", "needs_attention", "completed"]
    function ex(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        h,
        f,
        g = (0, i.c)(44),
        {
          ref: p,
          inToolbar: x,
          selected: y,
          onChange: b,
          grouping: v,
          onGroupByStatusChange: j,
          isError: k,
          onRetry: M,
        } = e,
        A = void 0 !== x && x,
        N = void 0 !== k && k,
        S = (0, _.A)()
      g[0] !== S
        ? ((t = S.formatMessage({ id: "orbit.activity.filters.sortBy", defaultMessage: "Sort by" })),
          (g[0] = S),
          (g[1] = t))
        : (t = g[1])
      let I = t
      g[2] !== y ? ((a = y.includes("hide_scheduled")), (g[2] = y), (g[3] = a)) : (a = g[3])
      let C = a,
        E = null != v,
        F = E ? z.e4G : z.FuZ
      g[4] !== E || g[5] !== S
        ? ((l = E
            ? S.formatMessage({ id: "orbit.activity.filters.options", defaultMessage: "Activity options" })
            : S.formatMessage({ id: "orbit.activity.filters.label", defaultMessage: "Filter activity" })),
          (g[4] = E),
          (g[5] = S),
          (g[6] = l))
        : (l = g[6])
      let D = l
      g[7] !== C
        ? ((s = C ? (0, n.jsx)(z.JZN, {}) : (0, n.jsx)(R.I, { asset: em, className: "shrink-0" })),
          (g[7] = C),
          (g[8] = s))
        : (s = g[8])
      let P = s,
        U = A ? "start" : "end",
        L = E ? "menuBounded" : "sm"
      return (
        g[9] !== F || g[10] !== E || g[11] !== A || g[12] !== D || g[13] !== p || g[14] !== y.length
          ? ((r = A
              ? (0, n.jsx)(eg.J.Button, {
                  ref: p,
                  uniform: !0,
                  "aria-label": D,
                  children: (0, n.jsx)(ef.b5, {
                    icon: y.length > 0 ? { 16: z.$51, 20: z.U9N } : { 16: z.uG0, 20: z.FuZ },
                  }),
                })
              : (0, n.jsx)(T.$, {
                  ref: p,
                  size: "toolbar",
                  color: E ? "ghostOutline" : "ghost",
                  radius: E ? "full" : "default",
                  uniform: !0,
                  "aria-label": D,
                  children: y.length > 0 ? (0, n.jsx)(z.U9N, {}) : (0, n.jsx)(F, {}),
                })),
            (g[9] = F),
            (g[10] = E),
            (g[11] = A),
            (g[12] = D),
            (g[13] = p),
            (g[14] = y.length),
            (g[15] = r))
          : (r = g[15]),
        g[16] !== E || g[17] !== v || g[18] !== b || g[19] !== j || g[20] !== y || g[21] !== I
          ? ((o = E
              ? (0, n.jsxs)(eh.ms.Section, {
                  children: [
                    (0, n.jsx)(eh.ms.SectionLabel, { children: I }),
                    (0, n.jsxs)(eh.ms.RadioGroup, {
                      "aria-label": I,
                      value: v,
                      onValueChange: (e) => j("status" === e),
                      children: [
                        (0, n.jsx)(eh.ms.RadioItem, {
                          value: "status",
                          children: (0, n.jsx)("span", {
                            className: "font-normal",
                            children: (0, n.jsx)(w.A, {
                              id: "orbit.activity.filters.groupBy.status",
                              defaultMessage: "Status",
                            }),
                          }),
                        }),
                        (0, n.jsx)(eh.ms.RadioItem, {
                          value: "date",
                          children: (0, n.jsx)("span", {
                            className: "font-normal",
                            children: (0, n.jsx)(w.A, {
                              id: "orbit.activity.filters.lastUpdated",
                              defaultMessage: "Last updated",
                            }),
                          }),
                        }),
                      ],
                    }),
                  ],
                })
              : (0, n.jsxs)(eh.ms.Section, {
                  children: [
                    (0, n.jsx)(eh.ms.SectionLabel, {
                      children: (0, n.jsx)(w.A, { id: "orbit.activity.filters.heading", defaultMessage: "Filter by" }),
                    }),
                    ep.map((e) => {
                      let t = y.includes(e)
                      return (0, n.jsx)(
                        eh.ms.Item,
                        {
                          role: "menuitemcheckbox",
                          "aria-checked": t,
                          rightIcon: (0, n.jsx)("span", {
                            className: "icon-xs shrink-0",
                            children: t && (0, n.jsx)(z.ALZ, {}),
                          }),
                          onSelect: (a) => {
                            ;(a.preventDefault(),
                              b([...ep, "hide_scheduled"].filter((a) => (a === e ? !t : y.includes(a)))))
                          },
                          children: (0, n.jsx)(eb, { filter: e }),
                        },
                        e,
                      )
                    }),
                  ],
                })),
            (g[16] = E),
            (g[17] = v),
            (g[18] = b),
            (g[19] = j),
            (g[20] = y),
            (g[21] = I),
            (g[22] = o))
          : (o = g[22]),
        g[23] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, n.jsx)(eh.ms.Separator, {})), (g[23] = c))
          : (c = g[23]),
        g[24] !== C || g[25] !== b || g[26] !== y
          ? ((d = () => b(C ? y.filter(ey) : [...y, "hide_scheduled"])),
            (g[24] = C),
            (g[25] = b),
            (g[26] = y),
            (g[27] = d))
          : (d = g[27]),
        g[28] !== C
          ? ((u = C
              ? (0, n.jsx)(w.A, { id: "orbit.activity.filters.showScheduled", defaultMessage: "Show scheduled" })
              : (0, n.jsx)(w.A, { id: "orbit.activity.filters.hideScheduled", defaultMessage: "Hide scheduled" })),
            (g[28] = C),
            (g[29] = u))
          : (u = g[29]),
        g[30] !== P || g[31] !== d || g[32] !== u
          ? ((m = (0, n.jsx)(eh.ms.Item, { rightIcon: P, onSelect: d, children: u })),
            (g[30] = P),
            (g[31] = d),
            (g[32] = u),
            (g[33] = m))
          : (m = g[33]),
        g[34] !== N || g[35] !== M
          ? ((h =
              N &&
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsx)(eh.ms.Message, {
                    compact: !0,
                    role: "alert",
                    tone: "error",
                    children: (0, n.jsx)(w.A, {
                      id: "orbit.activity.filters.error",
                      defaultMessage: "Couldn\u2019t apply filters",
                    }),
                  }),
                  (0, n.jsx)(eh.ms.Item, {
                    onSelect: (e) => {
                      ;(e.preventDefault(), M?.())
                    },
                    children: (0, n.jsx)(w.A, { id: "orbit.activity.filters.retry", defaultMessage: "Retry" }),
                  }),
                ],
              })),
            (g[34] = N),
            (g[35] = M),
            (g[36] = h))
          : (h = g[36]),
        g[37] !== o || g[38] !== m || g[39] !== h || g[40] !== U || g[41] !== L || g[42] !== r
          ? ((f = (0, n.jsxs)(eh.Ab, {
              align: U,
              contentVariant: "inset",
              contentWidth: L,
              size: "action",
              triggerButton: r,
              children: [o, c, m, h],
            })),
            (g[37] = o),
            (g[38] = m),
            (g[39] = h),
            (g[40] = U),
            (g[41] = L),
            (g[42] = r),
            (g[43] = f))
          : (f = g[43]),
        f
      )
    }
    function ey(e) {
      return "hide_scheduled" !== e
    }
    function eb(e) {
      let t,
        a = (0, i.c)(2),
        { filter: l } = e
      return (
        a[0] !== l
          ? ((t = (0, n.jsx)(w.A, {
              id: "orbit.activity.filters.status",
              defaultMessage:
                "{filter, select, needs_attention {Needs attention} in_progress {In progress} other {Completed}}",
              values: { filter: l },
            })),
            (a[0] = l),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    var ev = a("kjzf"),
      ej = a("meUz"),
      e_ = a("eA5w"),
      ew = a("IYFr"),
      ek = a("eShZ"),
      eM = a("kzhd"),
      eA = a("bSKm"),
      eN = a("YyG6"),
      eS = a("XagC"),
      eI = a("tAmc"),
      eC = a("Yp9l")
    let eT = "dot-activity-message-files",
      eE = (0, y.SZ)(Z.u, void 0, ({ get: e, scope: t }) => {
        let a = e(I.chatGptAuthenticatedAccountId$),
          n = e(I.chatGptAuthenticatedUserId$)
        if (!a || !n) return
        let i = async (...e) => {
          let i = { queryKey: [eT, a, n, ...e] }
          ;(await t.queryClient.cancelQueries(i), await t.queryClient.invalidateQueries(i))
        }
        return (0, ew.m)({
          accountId: a,
          userId: n,
          onMessageReceived: (e, t) => {
            t.id && i(e, t.id)
          },
          onUpdate: (e) => {
            "resync" === e.type
              ? i()
              : "leave" === e.type
                ? i(e.roomId)
                : "message" === e.type && i(e.roomId, e.messageId)
          },
        })
      }),
      eF = (0, y.vU)(Z.u, ({ roomId: e, messageId: t }, { get: a }) => {
        a(eE)
        let n = a(I.chatGptAuthenticatedAccountId$),
          i = a(I.chatGptAuthenticatedUserId$)
        return {
          queryKey: [eT, n, i, e, t],
          queryFn:
            n && i
              ? async ({ signal: a }) =>
                  (
                    (await (0, eS._)(e, t, {
                      expectedIdentity: { accountId: n, userId: i },
                      additionalHeaders: { [ej.zBc]: n },
                      expectedErrorStatuses: [400, 401, 403, 404],
                      signal: a,
                    })) ?? []
                  ).flatMap((e) => {
                    let t = "file" === e.type ? (0, eC.tm)(e) : null
                    return t?.fileId ? [t] : []
                  })
              : ev.hT,
          retry: !1,
          refetchOnMount: "always",
        }
      })
    function eR(e) {
      return JSON.stringify([e.message_id, e.attachment_id])
    }
    let ez = (0, y.i1)(Z.u, ({ roomId: e, refs: t }, { get: a }) => {
      let n = [],
        i = new Set(),
        l = !1
      for (let s of t) {
        let { data: t, error: r, refetch: o, isFetching: c } = a(eF, { roomId: e, messageId: s.message_id })
        if (r) {
          ;(0, eM.BB)(r) || (r instanceof ek.FetchError && 400 === r.status) || (i.add(o), (l = l || c))
          continue
        }
        let d = t?.find((e) => e.attachmentId === s.attachment_id)
        d && n.push({ key: eR(s), file: d })
      }
      return { files: n, retries: i, retrying: l }
    })
    function eD(e) {
      let t,
        a = (0, i.c)(2),
        { count: l } = e
      return (
        a[0] !== l
          ? ((t = (0, n.jsx)(w.A, {
              id: "orbit.activity.items.attachments",
              defaultMessage: "{count, plural, one {# attachment} other {# attachments}}",
              values: { count: l },
            })),
            (a[0] = l),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    function eP(e) {
      let t,
        a,
        l = (0, i.c)(8),
        { attachments: s, context: r } = e
      l[0] !== s ? ((t = x()(s, eR)), (l[0] = s), (l[1] = t)) : (t = l[1])
      let o = t
      if (!r) {
        let e
        return (
          l[2] !== o.length
            ? ((e = (0, n.jsx)("span", {
                className: "text-xs text-secondary",
                children: (0, n.jsx)(eD, { count: o.length }),
              })),
              (l[2] = o.length),
              (l[3] = e))
            : (e = l[3]),
          e
        )
      }
      return r.roomId
        ? (l[4] !== r.onSelect || l[5] !== r.roomId || l[6] !== o
            ? ((a = (0, n.jsx)(eL, { roomId: r.roomId, refs: o, onSelect: r.onSelect })),
              (l[4] = r.onSelect),
              (l[5] = r.roomId),
              (l[6] = o),
              (l[7] = a))
            : (a = l[7]),
          a)
        : null
    }
    function eU(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c = (0, i.c)(19),
        { pills: d } = e,
        [u, m] = (0, v.useState)(!1),
        h = (0, v.useId)()
      ;(c[0] !== u ? ((t = () => m(!u)), (c[0] = u), (c[1] = t)) : (t = c[1]),
        c[2] !== d.length ? ((a = (0, n.jsx)(eD, { count: d.length })), (c[2] = d.length), (c[3] = a)) : (a = c[3]))
      let f = u ? "size-3 rotate-90" : "size-3"
      ;(c[4] !== f
        ? ((l = (0, n.jsx)(z.uM3, { "aria-hidden": !0, className: f })), (c[4] = f), (c[5] = l))
        : (l = c[5]),
        c[6] !== u || c[7] !== h || c[8] !== t || c[9] !== a || c[10] !== l
          ? ((s = (0, n.jsxs)("button", {
              type: "button",
              className:
                "relative z-10 inline-flex w-fit cursor-interaction items-center gap-0.5 rounded-sm text-xs text-secondary hover:text-default focus-visible:outline-ring",
              "aria-expanded": u,
              "aria-controls": h,
              onClick: t,
              children: [a, l],
            })),
            (c[6] = u),
            (c[7] = h),
            (c[8] = t),
            (c[9] = a),
            (c[10] = l),
            (c[11] = s))
          : (s = c[11]))
      let g = !u,
        p = u && d
      return (
        c[12] !== h || c[13] !== g || c[14] !== p
          ? ((r = (0, n.jsx)("div", { id: h, hidden: g, children: p })),
            (c[12] = h),
            (c[13] = g),
            (c[14] = p),
            (c[15] = r))
          : (r = c[15]),
        c[16] !== s || c[17] !== r
          ? ((o = (0, n.jsxs)(n.Fragment, { children: [s, r] })), (c[16] = s), (c[17] = r), (c[18] = o))
          : (o = c[18]),
        o
      )
    }
    function eL(e) {
      let t,
        a,
        l,
        s,
        r,
        o = (0, i.c)(22),
        { roomId: c, refs: d, onSelect: u } = e,
        m = (0, y.gh)(W.GD),
        h = (0, _.A)()
      o[0] !== d || o[1] !== c ? ((t = { roomId: c, refs: d }), (o[0] = d), (o[1] = c), (o[2] = t)) : (t = o[2])
      let { files: f, retries: g, retrying: p } = (0, y._U)(ez, t)
      if (o[3] !== f || o[4] !== h || o[5] !== u || o[6] !== c || o[7] !== m) {
        let e
        ;(o[9] !== h || o[10] !== u || o[11] !== c || o[12] !== m
          ? ((e = (e) => {
              let { key: t, file: a } = e
              return (0, n.jsx)(
                "div",
                {
                  className: "relative z-10 mt-1 w-fit max-w-full",
                  children: (0, n.jsx)(eA.k, {
                    attachment: a,
                    compact: !0,
                    pending: !1,
                    label: (0, eI.y)(a, h),
                    onPreview: (e) => {
                      ;((0, eN.openOrbitFile)(m, (0, e_.Y)(), {
                        type: "message-file",
                        roomId: c,
                        fileId: a.fileId,
                        name: e,
                        mimeType: a.mime,
                        sizeBytes: a.sizeBytes,
                        isUnavailable: a.isUnavailable,
                      }),
                        u?.())
                    },
                  }),
                },
                t,
              )
            }),
            (o[9] = h),
            (o[10] = u),
            (o[11] = c),
            (o[12] = m),
            (o[13] = e))
          : (e = o[13]),
          (a = f.map(e)),
          (o[3] = f),
          (o[4] = h),
          (o[5] = u),
          (o[6] = c),
          (o[7] = m),
          (o[8] = a))
      } else a = o[8]
      let x = a
      return (
        o[14] !== x ? ((l = x.length > 1 ? (0, n.jsx)(eU, { pills: x }) : x), (o[14] = x), (o[15] = l)) : (l = o[15]),
        o[16] !== g || o[17] !== p
          ? ((s =
              g.size > 0 &&
              (0, n.jsx)(T.$, {
                color: "ghost",
                className: "relative z-10",
                disabled: p,
                onClick: () => {
                  for (let e of g) e()
                },
                children: (0, n.jsx)(w.A, {
                  id: "orbit.activity.items.retryFile",
                  defaultMessage: "Retry loading file",
                }),
              })),
            (o[16] = g),
            (o[17] = p),
            (o[18] = s))
          : (s = o[18]),
        o[19] !== l || o[20] !== s
          ? ((r = (0, n.jsxs)(n.Fragment, { children: [l, s] })), (o[19] = l), (o[20] = s), (o[21] = r))
          : (r = o[21]),
        r
      )
    }
    a("E8Sp")
    var eB = a("qubI"),
      eO = a("Ot7V"),
      eG = a("aAWW")
    a("Q8aV")
    var e$ = a("V7Gd"),
      eq = a("cckT"),
      eK = a("RxZZ"),
      eH = a("YCVA"),
      eV = a("Vsx4"),
      eZ = a("zKw6"),
      eW = a.n(eZ),
      eY = a("ue8o")
    function eQ(e) {
      return !/^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::443)?(?:[/?#]|$)/i.test(e) || e.includes("\\")
        ? null
        : URL.parse(e)
    }
    function eJ(e) {
      return eX(e, "embedded")
    }
    function eX(e, t) {
      let a = "embedded" === t,
        n = eQ(e)
      for (; null != n;) {
        let e
        if (!(0, eY.gl)(n.href)) {
          if (!a) return !0
          let e = (0, eV.qe)(n.href)
          return (
            e?.appId === "slack" ||
            (e?.appId === "linear" && e.hostnames.includes(n.hostname)) ||
            "openai.org" === n.hostname ||
            n.hostname.endsWith(".openai.org")
          )
        }
        try {
          e = eW().posix.normalize(decodeURIComponent(n.pathname))
        } catch {
          break
        }
        if (!/\/messaging\/links\/redirect\/?$/i.test(e)) return !0
        let t = n.searchParams.getAll("url")
        if (1 !== t.length) break
        ;((a = !0), (n = eQ(t[0])))
      }
      return !1
    }
    a("G5p6")
    var e0 = a("jYwU")
    function e1(e) {
      let t,
        a,
        l,
        s,
        r = (0, i.c)(12),
        o = (0, y.gh)(W.GD),
        c = (0, v.useContext)(eo)
      r[0] !== c || r[1] !== e || r[2] !== o
        ? ((t = function (t) {
            if (t.defaultPrevented || t.button > 1) return
            let a = (0, eH.rI)(t),
              n = a
                ? (function (e) {
                    if (!/^codex:\/\/threads\/[a-z0-9-]+\/?(?:[?#]|$)/i.test(e)) return null
                    let t = URL.parse(e)
                    if (t?.host !== "threads") return null
                    let a = t.searchParams,
                      n = a.getAll("browserUrl")
                    if (n.length > 1 || !n.every(eJ)) return null
                    let i = a.get("prompt")?.trim() || void 0
                    if ("/new" === t.pathname || "/new/" === t.pathname)
                      return {
                        kind: "new",
                        options: { prefillPrompt: i, codexAppMode: ej.Ft3.safeParse(a.get("mode")).data },
                      }
                    let l = (0, ej.cCV)(t)
                    if (null == l) return null
                    let { conversationId: s, ...r } = l,
                      o = "shared" === a.get("threadAccess")
                    return {
                      kind: "existing",
                      conversationId: s,
                      hostId: a.get("hostId")?.trim() || (o ? "local" : void 0),
                      options: { threadAccess: o ? "shared" : void 0, state: { ...r, prefillPrompt: i } },
                    }
                  })(e.href)
                : null
            if (
              (null == n && !eX(e.href, "link")) ||
              ((0, eq.F)(t) && "alt" !== (0, eK.CN)(o.get, ej.U6S.externalBrowserLinkShortcut))
            )
              return
            t.currentTarget.hasAttribute("aria-describedby") && (0, eG.e)()
            let { href: i, initiator: l, onActivate: s, openTarget: r, originHostId: d } = e
            s?.()
            let u = o.get(e0.dj)
            if (a && null != u) {
              let e = URL.parse(i),
                a = e && (0, ej.WEd)(e)
              if (a?.id === u.dotId && null != a.messageId) {
                ;(t.preventDefault(), u.openMessage(a.messageId))
                return
              }
            }
            if (null == n && a && null != c && null == r) {
              let e = (0, eB.j)(new URL(i))
              if (null != e) {
                ;(t.preventDefault(), c(e))
                return
              }
            }
            ;(0, eO.PQ)({ event: t, href: i, initiator: l, openTarget: r, originHostId: d })
          }),
          (r[0] = c),
          (r[1] = e),
          (r[2] = o),
          (r[3] = t))
        : (t = r[3])
      let d = t
      return (
        r[4] !== d || r[5] !== e
          ? ((a = (t) => {
              ;(e.onClick?.(t), d(t))
            }),
            (l = (t) => {
              ;(e.onAuxClick?.(t), d(t))
            }),
            (r[4] = d),
            (r[5] = e),
            (r[6] = a),
            (r[7] = l))
          : ((a = r[6]), (l = r[7])),
        r[8] !== e || r[9] !== a || r[10] !== l
          ? ((s = (0, n.jsx)(F.G, { ...e, onClick: a, onAuxClick: l })),
            (r[8] = e),
            (r[9] = a),
            (r[10] = l),
            (r[11] = s))
          : (s = r[11]),
        s
      )
    }
    var e2 = a("SdvF")
    function e3(e) {
      let t,
        a,
        l,
        s,
        r = (0, i.c)(10),
        { metadata: o } = e,
        c = (0, _.A)()
      return o && (o.tags.length || o.fields.length)
        ? (r[0] !== c
            ? ((t = c.formatMessage({ id: "orbit.activity.metadata.details", defaultMessage: "Activity details" })),
              (r[0] = c),
              (r[1] = t))
            : (t = r[1]),
          r[2] !== o.tags
            ? ((a = o.tags.length > 0 && (0, n.jsx)(e4, { tags: o.tags })), (r[2] = o.tags), (r[3] = a))
            : (a = r[3]),
          r[4] !== o.fields ? ((l = o.fields.map(e5)), (r[4] = o.fields), (r[5] = l)) : (l = r[5]),
          r[6] !== t || r[7] !== a || r[8] !== l
            ? ((s = (0, n.jsxs)("dl", {
                "aria-label": t,
                className:
                  "grid grid-cols-[fit-content(45%)_minmax(0,1fr)] items-baseline gap-3 text-control-label leading-5 font-normal wrap-anywhere select-text",
                children: [a, l],
              })),
              (r[6] = t),
              (r[7] = a),
              (r[8] = l),
              (r[9] = s))
            : (s = r[9]),
          s)
        : null
    }
    function e5(e) {
      let t = (0, ej.f$Y)(e.url)
      return (0, n.jsxs)(
        v.Fragment,
        {
          children: [
            (0, n.jsx)("dt", { className: "text-secondary", children: e.label }),
            (0, n.jsx)("dd", {
              className: "text-end whitespace-pre-wrap",
              children: t
                ? (0, n.jsx)(F.G, {
                    href: t.href,
                    initiator: "external_link",
                    requiresConfirmation: !0,
                    underline: "always",
                    children: e.value,
                  })
                : e.value,
            }),
          ],
        },
        e.id,
      )
    }
    function e4(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d,
        u = (0, i.c)(25),
        { tags: m } = e,
        [h, f] = (0, v.useState)(!1),
        g = m[0]
      if (1 === m.length) {
        let e, t
        return (
          u[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)("dt", {
                className: "text-secondary",
                children: (0, n.jsx)(w.A, { id: "orbit.activity.metadata.tag", defaultMessage: "Tag" }),
              })),
              (u[0] = e))
            : (e = u[0]),
          u[1] !== g.label
            ? ((t = (0, n.jsxs)(n.Fragment, {
                children: [
                  e,
                  (0, n.jsx)("dd", { className: "text-end", children: (0, n.jsx)("bdi", { children: g.label }) }),
                ],
              })),
              (u[1] = g.label),
              (u[2] = t))
            : (t = u[2]),
          t
        )
      }
      return (
        u[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)("dt", {
              className: "text-secondary",
              children: (0, n.jsx)(w.A, { id: "orbit.activity.metadata.labels", defaultMessage: "Tags" }),
            })),
            (u[3] = t))
          : (t = u[3]),
        u[4] !== h || u[5] !== g
          ? ((a = !h && (0, n.jsx)(e7, { tag: g, compact: !0 })), (u[4] = h), (u[5] = g), (u[6] = a))
          : (a = u[6]),
        u[7] !== h ? ((l = () => f(!h)), (u[7] = h), (u[8] = l)) : (l = u[8]),
        u[9] !== h || u[10] !== m.length
          ? ((s = h
              ? (0, n.jsx)(w.A, { id: "orbit.activity.metadata.showLess", defaultMessage: "Show less" })
              : (0, n.jsx)(w.A, {
                  id: "orbit.activity.metadata.showMore",
                  defaultMessage: "+{count, number} more",
                  values: { count: m.length - 1 },
                })),
            (u[9] = h),
            (u[10] = m.length),
            (u[11] = s))
          : (s = u[11]),
        u[12] !== h || u[13] !== l || u[14] !== s
          ? ((r = (0, n.jsx)(T.$, {
              size: "compact",
              color: "outlineGhost",
              radius: "full",
              "aria-expanded": h,
              onClick: l,
              children: s,
            })),
            (u[12] = h),
            (u[13] = l),
            (u[14] = s),
            (u[15] = r))
          : (r = u[15]),
        u[16] !== a || u[17] !== r
          ? ((o = (0, n.jsxs)("dd", { className: "flex min-w-0 items-center justify-end gap-1", children: [a, r] })),
            (u[16] = a),
            (u[17] = r),
            (u[18] = o))
          : (o = u[18]),
        u[19] !== h || u[20] !== m
          ? ((c =
              h &&
              (0, n.jsx)("dd", {
                className: "col-span-full -mt-1",
                children: (0, n.jsx)("ul", { className: "flex flex-wrap gap-x-1 gap-y-1.5", children: m.map(e8) }),
              })),
            (u[19] = h),
            (u[20] = m),
            (u[21] = c))
          : (c = u[21]),
        u[22] !== o || u[23] !== c
          ? ((d = (0, n.jsxs)(n.Fragment, { children: [t, o, c] })), (u[22] = o), (u[23] = c), (u[24] = d))
          : (d = u[24]),
        d
      )
    }
    function e8(e) {
      return (0, n.jsx)("li", { className: "flex max-w-full", children: (0, n.jsx)(e7, { tag: e }) }, e.id)
    }
    function e7(e) {
      let t,
        a,
        l,
        s = (0, i.c)(8),
        { tag: r, compact: o } = e
      s[0] !== r.color ? ((t = (0, n.jsx)(e2.f, { color: r.color })), (s[0] = r.color), (s[1] = t)) : (t = s[1])
      let c = void 0 !== o && o ? "truncate" : "min-w-0"
      return (
        s[2] !== c || s[3] !== r.label
          ? ((a = (0, n.jsx)("bdi", { className: c, children: r.label })), (s[2] = c), (s[3] = r.label), (s[4] = a))
          : (a = s[4]),
        s[5] !== t || s[6] !== a
          ? ((l = (0, n.jsxs)("span", {
              className:
                "inline-flex min-w-0 items-center gap-1 rounded-xl bg-surface-secondary px-2 py-0.5 text-xs leading-5",
              children: [t, a],
            })),
            (s[5] = t),
            (s[6] = a),
            (s[7] = l))
          : (l = s[7]),
        l
      )
    }
    var e6 = a("tKel")
    let e9 = (0, y.i1)(Z.u, (e, { get: t }) => {
      if (!e) return null
      let a = t(e6.GT, { kind: "page", id: e })
      if (void 0 === a) return { state: "loading", canRead: !1 }
      if (!a) return null
      let { data: n, isFetching: i, isSuccess: l } = t(H.VB, e),
        s = n?.metadata
      return i
        ? { state: "loading", canRead: s?.access.can_read === !0 }
        : l && s?.access.can_read && s.page_id === e && null == s.deleted_at
          ? { state: "ready", canRead: !0, page: s }
          : null
    })
    var te = a("lzVd"),
      tt = a("imHq"),
      ta = a("odKs"),
      tn = a("jNb5")
    let ti = (0, te.MT)()
    var tl = a("CdAe"),
      ts = a("mmux"),
      tr = a("TZBk"),
      to = a("Pggz"),
      tc = a("qFJj"),
      td = a("rmk3"),
      tu = a("fUne"),
      tm = a("mUDD")
    let th = (0, k.zR)({ id: "orbit.activity.delete.action", defaultMessage: "Delete" })
    function tf(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d = (0, i.c)(38),
        { tboId: u, topicId: m, title: h, automationIds: f, onDeleted: g } = e,
        p = (0, y.gh)(Z.u),
        x = 1 === f.length ? f[0] : null,
        b = (0, _.A)(),
        j = (0, v.useRef)(null),
        M = (0, v.useRef)(null),
        A = (0, v.useRef)(!1),
        [N, S] = (0, v.useState)(null),
        [C, E] = (0, v.useState)(!1),
        [F, D] = (0, v.useState)(!1),
        P = (0, y.Ul)(I.chatGptAuthenticatedAccountId$),
        U = (0, y.Ul)(I.chatGptAuthenticatedUserId$),
        { isPending: L } = (0, y.Ul)(ec.Lr)
      d[0] !== P || d[1] !== x || d[2] !== u || d[3] !== U
        ? ((t = null != x && null != P && null != U ? { accountId: P, userId: U, tboId: u, automationId: x } : null),
          (d[0] = P),
          (d[1] = x),
          (d[2] = u),
          (d[3] = U),
          (d[4] = t))
        : (t = d[4])
      let { data: O, isError: G, refetch: $ } = (0, y._U)(ec.Eu, t)
      d[5] !== g || d[6] !== p || d[7] !== u || d[8] !== m
        ? ((a = async function () {
            if (!A.current) {
              ;((A.current = !0), E(!0), D(!1))
              try {
                await (0, ec.xj)(p, { tboId: u, topicId: m })
              } catch {
                ;((A.current = !1), E(!1), D(!0))
                return
              }
              ;(S(null), E(!1), (A.current = !1), g?.())
            }
          }),
          (d[5] = g),
          (d[6] = p),
          (d[7] = u),
          (d[8] = m),
          (d[9] = a))
        : (a = d[9])
      let q = a
      d[10] !== P ||
      d[11] !== x ||
      d[12] !== L ||
      d[13] !== b ||
      d[14] !== p ||
      d[15] !== u ||
      d[16] !== h ||
      d[17] !== U
        ? ((l = function (e) {
            let t = [
              {
                id: "delete-activity",
                message: th,
                tone: "destructive",
                icon: z.zwW,
                selectAfterClose: !0,
                onSelect: () => {
                  ;(D(!1), S(h ?? null))
                },
              },
            ]
            if (null == e || null == x || null == P || null == U) return t
            let a = { accountId: P, userId: U, tboId: u, automationId: x },
              i = (0, to.Xr)(e)
            if ("completed" === i || !(0, to.RQ)(e).canManage) return t
            let l = "paused" === i,
              s = l && (0, to.XE)(e)
            return [
              {
                id: "toggle-activity-automation",
                message: l
                  ? {
                      id: "inbox.automations.resumeTooltip",
                      defaultMessage: "Resume",
                      description: "Tooltip label for resuming an automation",
                    }
                  : {
                      id: "inbox.automations.pauseTooltip",
                      defaultMessage: "Pause",
                      description: "Tooltip label for pausing an automation",
                    },
                icon: (0, n.jsx)(R.I, { asset: l ? ts.j : tl.D }),
                enabled: !L && !s,
                tooltipMessage: s ? tr.M.expiredResume : void 0,
                onSelect: () => {
                  let t = p.get(ec.Lr)
                  t.isPending ||
                    (l && (0, to.XE)(e)) ||
                    t.mutate(
                      { ...a, isEnabled: l },
                      {
                        onError: (e) => {
                          p.get(B.Id).danger(
                            b.formatMessage({
                              id: "orbit.activity.status.error",
                              defaultMessage: "Couldn\u2019t update this scheduled task",
                            }),
                            {
                              errorAnalytics: { toastId: "orbit.activity.status.error" },
                              description: (0, tc.P)(e, b, l),
                            },
                          )
                        },
                      },
                    )
                },
              },
              ...t,
            ]
          }),
          (d[10] = P),
          (d[11] = x),
          (d[12] = L),
          (d[13] = b),
          (d[14] = p),
          (d[15] = u),
          (d[16] = h),
          (d[17] = U),
          (d[18] = l))
        : (l = d[18])
      let K = l
      d[19] !== K
        ? ((s = function () {
            return [
              {
                id: "activity-automation-unavailable",
                enabled: !1,
                message: (0, k.zR)({
                  id: "orbit.activity.status.unavailable",
                  defaultMessage: "Couldn\u2019t load scheduled task",
                }),
              },
              ...K(),
            ]
          }),
          (d[19] = K),
          (d[20] = s))
        : (s = d[20])
      let H = s
      return (
        d[21] !== K || d[22] !== H || d[23] !== b || d[24] !== O || d[25] !== G || d[26] !== $ || d[27] !== h
          ? ((r =
              null != h &&
              (0, n.jsx)(td.t, {
                items: G && null == O ? H() : K(O),
                trigger: "click",
                disableNative: !0,
                align: "end",
                onOpenChange: (e) => {
                  e && G && $()
                },
                children: (0, n.jsx)(J.DW, {
                  ref: j,
                  uniform: !0,
                  "aria-label": b.formatMessage({ id: "orbit.activity.delete.menu", defaultMessage: "Task options" }),
                  children: (0, n.jsx)(z.e4G, {}),
                }),
              })),
            (d[21] = K),
            (d[22] = H),
            (d[23] = b),
            (d[24] = O),
            (d[25] = G),
            (d[26] = $),
            (d[27] = h),
            (d[28] = r))
          : (r = d[28]),
        d[29] !== f.length || d[30] !== q || d[31] !== N || d[32] !== F || d[33] !== C
          ? ((o =
              null != N &&
              (0, n.jsx)(tu.lG, {
                open: !0,
                size: "compact",
                variant: "chatgptConfirmation",
                backdrop: "modal",
                showDialogClose: !1,
                shouldIgnoreClickOutside: C,
                onOpenChange: (e) => {
                  e || A.current || S(null)
                },
                contentProps: {
                  onOpenAutoFocus: (e) => {
                    ;(e.preventDefault(), M.current?.focus())
                  },
                  onCloseAutoFocus: (e) => {
                    null == j.current || A.current || (e.preventDefault(), j.current.focus({ preventScroll: !0 }))
                  },
                  onEscapeKeyDown: (e) => {
                    A.current && e.preventDefault()
                  },
                },
                children: (0, n.jsxs)(tm.R4, {
                  children: [
                    (0, n.jsxs)(tm.OO, {
                      children: [
                        (0, n.jsx)(tm.c7, {
                          variant: "chatgptConfirmation",
                          title: (0, n.jsx)(tu.L3, {
                            className: "break-words",
                            children: (0, n.jsx)(w.A, {
                              id: "orbit.activity.delete.title",
                              defaultMessage: "Delete \u201C{title}\u201D",
                              values: { title: N },
                            }),
                          }),
                          subtitle: (0, n.jsx)(tu.rr, {
                            children:
                              f.length > 0
                                ? (0, n.jsx)(w.A, {
                                    id: "orbit.activity.delete.scheduledCountDescription",
                                    defaultMessage:
                                      "This action can\u2019t be undone. {count, plural, one {The scheduled task will also be deleted.} other {All # scheduled tasks will also be deleted.}} Messages and related files won\u2019t be deleted.",
                                    values: { count: f.length },
                                  })
                                : (0, n.jsx)(w.A, {
                                    id: "orbit.activity.delete.description",
                                    defaultMessage:
                                      "This action can\u2019t be undone. Messages and related files won\u2019t be deleted.",
                                  }),
                          }),
                        }),
                        F &&
                          (0, n.jsx)("p", {
                            role: "alert",
                            className: "text-sm text-danger",
                            children: (0, n.jsx)(w.A, {
                              id: "orbit.activity.delete.error",
                              defaultMessage: "Couldn\u2019t delete this task. Try again.",
                            }),
                          }),
                      ],
                    }),
                    (0, n.jsx)(tm.OO, {
                      children: (0, n.jsxs)(tm.Es, {
                        variant: "chatgptConfirmation",
                        children: [
                          (0, n.jsx)(T.$, {
                            ref: M,
                            color: "outlineGhost",
                            size: "dialog",
                            radius: "full",
                            disabled: C,
                            onClick: () => S(null),
                            children: (0, n.jsx)(w.A, { id: "orbit.activity.delete.cancel", defaultMessage: "Cancel" }),
                          }),
                          (0, n.jsx)(T.$, {
                            color: "dangerSolid",
                            size: "dialog",
                            radius: "full",
                            loading: C,
                            sizingLabels: (0, n.jsx)(w.A, { ...th }),
                            onClick: () => void q(),
                            children: (0, n.jsx)(w.A, { ...th }),
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
              })),
            (d[29] = f.length),
            (d[30] = q),
            (d[31] = N),
            (d[32] = F),
            (d[33] = C),
            (d[34] = o))
          : (o = d[34]),
        d[35] !== r || d[36] !== o
          ? ((c = (0, n.jsxs)(n.Fragment, { children: [r, o] })), (d[35] = r), (d[36] = o), (d[37] = c))
          : (c = d[37]),
        c
      )
    }
    var tg = "listPlaceholder-i7KlCa"
    let tp = ["in_progress", "completed"],
      tx = {
        a: (0, $.j$)({
          ExternalLinkComponent: function (e) {
            let t,
              a = (0, i.c)(2)
            return (
              a[0] !== e
                ? ((t = (0, n.jsx)(e$.t, { ...e, ExternalLinkComponent: e1 })), (a[0] = e), (a[1] = t))
                : (t = a[1]),
              t
            )
          },
          conversationId: null,
          externalLinkAppearance: "underlined-text",
          isBrowserEnabled: !1,
          openFileLinksInSidePanel: !1,
        }),
      },
      ty = {
        upcoming: (0, n.jsx)(R.I, { asset: u.$, className: "text-tertiary" }),
        in_progress: (0, n.jsx)(L.y, { as: "span", className: "size-6" }),
        complete: (0, n.jsx)(z.hEG, {}),
        cancelled: (0, n.jsx)(R.I, { asset: m.F, className: "text-tertiary" }),
        needs_attention: (0, n.jsx)(R.I, { asset: d, className: "text-orange" }),
        failed: (0, n.jsx)(R.I, { asset: m.F, className: "text-danger" }),
      }
    function tb(e) {
      let t,
        a,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        h,
        f,
        p,
        x,
        k,
        M,
        A,
        C,
        T,
        E,
        F,
        R,
        z,
        D,
        P,
        U,
        L,
        B,
        O,
        G,
        $,
        q,
        K = (0, i.c)(113),
        {
          isActiveSidebar: H,
          inlineContainer: V,
          filterSlot: Z,
          tboId: Y,
          conversationId: J,
          selectedTopicId: X,
          initialTopic: et,
          onSelectTopic: ea,
          onEngagement: ei,
          savedScrollTopRef: el,
          onClose: es,
        } = e,
        er = (0, y.gh)(W.GD),
        eo = (0, _.A)(),
        ed = (0, v.useRef)(null),
        eu = (0, v.useRef)(null),
        em = (0, v.useRef)(null),
        eh = (0, b.L7)((0, l.WT)(Q.JW, "1975332831"))
      K[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = []), (K[0] = t)) : (t = K[0])
      let [ef, eg] = (0, v.useState)(t)
      K[1] === Symbol.for("react.memo_cache_sentinel") ? ((a = []), (K[1] = a)) : (a = K[1])
      let [ep, ey] = (0, v.useState)(a),
        eb = tv(ef, eh),
        ev = tv(ep, eh)
      ;(0, y._U)(ec.$_, Y)
      let { data: ej, isError: e_, isFetching: ew } = (0, y._U)(ec.xF, { tboId: Y, filters: ev }),
        ek = !1 !== H && null == X && !!ej?.length
      K[2] !== ek ? ((s = { showingTopics: ek }), (K[2] = ek), (K[3] = s)) : (s = K[3])
      let eM = (0, b.L7)((0, l.WT)(ec.rg, s)),
        eA = (0, v.useRef)(null),
        eN = ev.length !== eb.length || ev.some((e) => !eb.includes(e)),
        eS = eN && e_ && !ew,
        eI = eN && !eS,
        eC = null == X && 0 === eb.length && (eN ? eS : null != ej)
      ;(K[4] !== el || K[5] !== eC
        ? ((r = () => {
            let e = em.current
            if (eC && el && e) {
              let t = requestAnimationFrame(() => {
                e.contains(e.ownerDocument.activeElement) || (e.scrollTop = el.current)
              })
              return () => cancelAnimationFrame(t)
            }
          }),
          (o = [eC, el]),
          (K[4] = el),
          (K[5] = eC),
          (K[6] = r),
          (K[7] = o))
        : ((r = K[6]), (o = K[7])),
        (0, v.useLayoutEffect)(r, o))
      let [eT, eE] = (0, v.useState)(null),
        eF = et?.id === X ? et : void 0,
        eR = (0, y.Ul)(null != J && null != X ? ec.Rn : null),
        ez = (0, y.Ul)(null != J && null != X ? ec.Xr : null)
      ;(K[8] === Symbol.for("react.memo_cache_sentinel") ? ((c = () => () => eA.current?.()), (K[8] = c)) : (c = K[8]),
        K[9] !== er || K[10] !== Y ? ((d = [er, Y]), (K[9] = er), (K[10] = Y), (K[11] = d)) : (d = K[11]),
        (0, v.useEffect)(c, d),
        K[12] !== eM || K[13] !== er || K[14] !== eT || K[15] !== Y
          ? ((u = () => {
              let e = null == eT ? void 0 : (0, ec.Sw)(er, Y, eT.topicId),
                t = eT?.restoreRowFocus && e ? tO(em.current, e.id) : null
              ;((t ?? eu.current)?.focus({ preventScroll: !0 }),
                (("status" === eM && e?.status !== eT?.topic?.status) ||
                  e?.last_meaningful_update_time !== eT?.topic?.last_meaningful_update_time) &&
                  t?.scrollIntoView({ block: "nearest" }))
            }),
            (K[12] = eM),
            (K[13] = er),
            (K[14] = eT),
            (K[15] = Y),
            (K[16] = u))
          : (u = K[16]))
      let eD = (0, v.useEffectEvent)(u)
      ;(K[17] !== eD || K[18] !== X
        ? ((m = () => {
            null != X ? ed.current?.focus({ preventScroll: !0 }) : eD()
          }),
          (K[17] = eD),
          (K[18] = X),
          (K[19] = m))
        : (m = K[19]),
        K[20] !== X ? ((h = [X]), (K[20] = X), (K[21] = h)) : (h = K[21]),
        (0, v.useLayoutEffect)(m, h),
        K[22] !== eb || K[23] !== er || K[24] !== Y
          ? ((f = function (e, t) {
              let a
              ;(eA.current?.(), ey(e))
              let n = er.get(I.chatGptAuthenticatedAccountId$),
                i = er.get(I.chatGptAuthenticatedUserId$),
                l = { tboId: Y, filters: e },
                s = !0,
                r = () => {
                  ;((s = !1), a?.(), eA.current === r && (eA.current = null))
                }
              eA.current = r
              let { isError: o, refetch: c } = er.get(ec.xF, l)
              ;(((void 0 !== t && t) || o) && !1 !== er.query.snapshot(ec.xF, l).getOptions().enabled && c(),
                (a = er.watch((t) => {
                  let { get: a } = t
                  if (!s) return
                  if (a(I.chatGptAuthenticatedAccountId$) !== n || a(I.chatGptAuthenticatedUserId$) !== i) {
                    ;(r(), ey(eb))
                    return
                  }
                  let l = a(Q.JW, "1975332831"),
                    o = tv(e, l)
                  if ((l && o.includes("hide_scheduled") === eb.includes("hide_scheduled")) || !a(ec.s)) return
                  let { fetchStatus: c, isPending: d, isSuccess: u, isStale: m } = a(ec.xF, { tboId: Y, filters: o })
                  if ("idle" !== c || d || (u && m)) {
                    let e = em.current
                    e?.contains(e.ownerDocument.activeElement) && eu.current?.focus({ preventScroll: !0 })
                    return
                  }
                  u && (r(), eg(o), ey(o))
                })),
                s || a())
            }),
            (K[22] = eb),
            (K[23] = er),
            (K[24] = Y),
            (K[25] = f))
          : (f = K[25]))
      let eP = f,
        eU = (0, v.useRef)(null)
      ;(K[26] === Symbol.for("react.memo_cache_sentinel")
        ? ((p = () => () => {
            ;(eU.current?.(), (eU.current = null))
          }),
          (K[26] = p))
        : (p = K[26]),
        K[27] !== J || K[28] !== H || K[29] !== X || K[30] !== Y
          ? ((x = [H, J, X, Y]), (K[27] = J), (K[28] = H), (K[29] = X), (K[30] = Y), (K[31] = x))
          : (x = K[31]),
        (0, v.useLayoutEffect)(p, x),
        K[32] !== V || K[33] !== H || K[34] !== X
          ? ((k = () => {
              if (!H || !V || !X) return
              let e = (e) => {
                  let { target: t } = e
                  eU.current &&
                    t instanceof Element &&
                    !V.contains(t) &&
                    !(0, en.g)(t, X) &&
                    (eU.current(), (eU.current = null))
                },
                t = V.ownerDocument
              return (t.addEventListener("pointerdown", e, !0), () => t.removeEventListener("pointerdown", e, !0))
            }),
            (M = [V, H, X]),
            (K[32] = V),
            (K[33] = H),
            (K[34] = X),
            (K[35] = k),
            (K[36] = M))
          : ((k = K[35]), (M = K[36])),
        (0, v.useEffect)(k, M),
        K[37] !== H ||
        K[38] !== eF?.title ||
        K[39] !== es ||
        K[40] !== ei ||
        K[41] !== er ||
        K[42] !== eT ||
        K[43] !== Y
          ? ((A = function (e, t, a) {
              let n = er.value,
                i = {
                  hostId: ("local-thread" === n.routeKind && n.orbitId === Y ? n.hostId : null) ?? er.get(S.qX, e),
                  threadId: e,
                },
                l = (0, ec.Sw)(er, Y, t)?.title ?? eF?.title ?? (eT?.topicId === t ? eT.topic?.title : void 0)
              if (a) {
                let e = er.get(en.Z, i)
                er.set(en.Z, i, {
                  type: "activity-topic",
                  id: t,
                  title: l,
                  openedAt: e?.type === "activity-topic" && e.id === t ? e.openedAt : Date.now(),
                  jump: a,
                })
                return
              }
              if ((er.set(en.Z, i, { type: "activity-reply", id: t, title: l }), ei?.("replyStarted"), !H))
                return void es?.()
              let s = er.get(en.Z, i)
              eU.current = () => {
                er.get(en.Z, i) === s && er.set(en.Z, i, null)
              }
            }),
            (K[37] = H),
            (K[38] = eF?.title),
            (K[39] = es),
            (K[40] = ei),
            (K[41] = er),
            (K[42] = eT),
            (K[43] = Y),
            (K[44] = A))
          : (A = K[44]))
      let eL = A,
        eB = void 0 !== Z
      ;(K[45] !== eM || K[46] !== el || K[47] !== er
        ? ((C = (e) => {
            ;((0, ec.o2)(er, e),
              e !== ("status" === eM) && (el && (el.current = 0), em.current && (em.current.scrollTop = 0)))
          }),
          (K[45] = eM),
          (K[46] = el),
          (K[47] = er),
          (K[48] = C))
        : (C = K[48]),
        K[49] !== eP || K[50] !== ev ? ((T = () => eP(ev, !0)), (K[49] = eP), (K[50] = ev), (K[51] = T)) : (T = K[51]),
        K[52] !== eS || K[53] !== eM || K[54] !== eP || K[55] !== ev || K[56] !== eB || K[57] !== C || K[58] !== T
          ? ((E = (0, n.jsx)(ex, {
              inToolbar: eB,
              ref: eu,
              selected: ev,
              onChange: eP,
              grouping: eM,
              onGroupByStatusChange: C,
              isError: eS,
              onRetry: T,
            })),
            (K[52] = eS),
            (K[53] = eM),
            (K[54] = eP),
            (K[55] = ev),
            (K[56] = eB),
            (K[57] = C),
            (K[58] = T),
            (K[59] = E))
          : (E = K[59]))
      let eO = E,
        eG = null == X ? "visible" : "hidden"
      ;(K[60] === Symbol.for("react.memo_cache_sentinel")
        ? ((F = (0, g.A)("flex min-h-0 flex-1 flex-col", "compactList-b7Wpze")), (K[60] = F))
        : (F = K[60]),
        K[61] !== eo
          ? ((R = eo.formatMessage({ id: "orbit.activity.panel.list.label", defaultMessage: "Activity history" })),
            (K[61] = eo),
            (K[62] = R))
          : (R = K[62]),
        K[63] !== Z || K[64] !== eO || K[65] !== H
          ? ((z =
              void 0 !== Z
                ? Z && H && (0, j.createPortal)(eO, Z)
                : (0, n.jsx)(ee.l, {
                    titleSize: "large",
                    title: (0, n.jsx)(w.A, { id: "orbit.activity.tasks.list.title", defaultMessage: "Activity" }),
                    action: (0, n.jsx)("div", {
                      className: "flex size-7 shrink-0 items-center justify-center",
                      children: eO,
                    }),
                  })),
            (K[63] = Z),
            (K[64] = eO),
            (K[65] = H),
            (K[66] = z))
          : (z = K[66]),
        K[67] !== el || K[68] !== eC
          ? ((D =
              eC && el
                ? (e) => {
                    el.current = e.currentTarget.scrollTop
                  }
                : void 0),
            (K[67] = el),
            (K[68] = eC),
            (K[69] = D))
          : (D = K[69]))
      let e$ = "status" === eM
      return (
        K[70] !== eP ? ((P = () => eP([])), (K[70] = eP), (K[71] = P)) : (P = K[71]),
        K[72] !== eb || K[73] !== eM || K[74] !== ei || K[75] !== ea || K[76] !== er || K[77] !== Y
          ? ((U = (e) => {
              let t = (0, ec.Sw)(er, Y, e),
                a = t?.status === "complete" ? "completed" : "in_progress"
              ;(eE({
                topicId: e,
                filters: "status" === eM ? tA(eb, a) : eb,
                sort: "status" === eM && "in_progress" === a ? "status" : void 0,
                restoreRowFocus:
                  document.activeElement instanceof HTMLButtonElement &&
                  em.current?.contains(document.activeElement) === !0,
                topic: t,
              }),
                ea(e),
                ei?.("topicSelected"))
            }),
            (K[72] = eb),
            (K[73] = eM),
            (K[74] = ei),
            (K[75] = ea),
            (K[76] = er),
            (K[77] = Y),
            (K[78] = U))
          : (U = K[78]),
        K[79] !== eb || K[80] !== H || K[81] !== eI || K[82] !== e$ || K[83] !== P || K[84] !== U || K[85] !== Y
          ? ((L = (0, n.jsx)(tj, {
              groupByStatus: e$,
              isActive: H,
              tboId: Y,
              filters: eb,
              isFiltering: eI,
              returnFocusRef: eu,
              onClearFilters: P,
              inPanel: !0,
              onSelect: U,
            })),
            (K[79] = eb),
            (K[80] = H),
            (K[81] = eI),
            (K[82] = e$),
            (K[83] = P),
            (K[84] = U),
            (K[85] = Y),
            (K[86] = L))
          : (L = K[86]),
        K[87] !== D || K[88] !== L
          ? ((B = (0, n.jsx)("div", {
              ref: em,
              className: "flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pt-3 pb-5",
              onScroll: D,
              children: L,
            })),
            (K[87] = D),
            (K[88] = L),
            (K[89] = B))
          : (B = K[89]),
        K[90] !== R || K[91] !== z || K[92] !== B
          ? ((O = (0, n.jsxs)("div", { className: F, role: "region", "aria-label": R, children: [z, B] })),
            (K[90] = R),
            (K[91] = z),
            (K[92] = B),
            (K[93] = O))
          : (O = K[93]),
        K[94] !== eG || K[95] !== O
          ? ((G = (0, n.jsx)(N.Y, { mode: eG, children: O })), (K[94] = eG), (K[95] = O), (K[96] = G))
          : (G = K[96]),
        K[97] !== ez ||
        K[98] !== J ||
        K[99] !== eR ||
        K[100] !== H ||
        K[101] !== eF ||
        K[102] !== es ||
        K[103] !== ei ||
        K[104] !== ea ||
        K[105] !== eL ||
        K[106] !== eT ||
        K[107] !== X ||
        K[108] !== Y
          ? (($ =
              null != X &&
              (0, n.jsx)("div", {
                className: "relative flex min-h-0 flex-1 flex-col",
                children: (0, n.jsx)(
                  t$,
                  {
                    tboId: Y,
                    topicId: X,
                    filters: eT?.topicId === X ? eT.filters : [],
                    sort: eT?.topicId === X ? eT.sort : void 0,
                    initialTopic: eF ?? (eT?.topicId === X ? eT.topic : void 0),
                    jumpToLatest: H && null != eF && null == eT,
                    onDeleted: () => ea(null),
                    onFileSelected: es,
                    onReportOpened: () => {
                      ;(ei?.("reportOpened"), es?.())
                    },
                    onJump: eR && null != J ? (e) => eL(J, X, e) : void 0,
                    onReply: ez && null != J ? () => eL(J, X) : void 0,
                    onBack: () => ea(null),
                    backRef: ed,
                  },
                  JSON.stringify([Y, X]),
                ),
              })),
            (K[97] = ez),
            (K[98] = J),
            (K[99] = eR),
            (K[100] = H),
            (K[101] = eF),
            (K[102] = es),
            (K[103] = ei),
            (K[104] = ea),
            (K[105] = eL),
            (K[106] = eT),
            (K[107] = X),
            (K[108] = Y),
            (K[109] = $))
          : ($ = K[109]),
        K[110] !== G || K[111] !== $
          ? ((q = (0, n.jsxs)(n.Fragment, { children: [G, $] })), (K[110] = G), (K[111] = $), (K[112] = q))
          : (q = K[112]),
        q
      )
    }
    function tv(e, t) {
      return t ? e.filter((e) => "hide_scheduled" === e) : e
    }
    function tj(e) {
      let t,
        a = (0, i.c)(2)
      return (
        a[0] !== e
          ? ((t = e.groupByStatus ? (0, n.jsx)(t_, { ...e }) : (0, n.jsx)(tN, { ...e })), (a[0] = e), (a[1] = t))
          : (t = a[1]),
        t
      )
    }
    function t_(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        h,
        f,
        g,
        p,
        b,
        v,
        j = (0, i.c)(40)
      ;(j[0] !== e
        ? (({ tboId: s, filters: l, isFiltering: t, ...a } = e),
          (j[0] = e),
          (j[1] = t),
          (j[2] = a),
          (j[3] = l),
          (j[4] = s))
        : ((t = j[1]), (a = j[2]), (l = j[3]), (s = j[4])),
        j[5] !== l ? ((r = void 0 === l ? [] : l), (j[5] = l), (j[6] = r)) : (r = j[6]))
      let _ = r,
        w = (0, y.gh)(Z.u)
      if (j[7] !== _) {
        let e = _.filter(tM)
        ;((o = 0 === e.length || e.includes("needs_attention") || e.includes("in_progress")),
          (c = 0 === e.length || e.includes("completed")),
          (j[7] = _),
          (j[8] = o),
          (j[9] = c))
      } else ((o = j[8]), (c = j[9]))
      let k = c,
        M = o ? s : null
      ;(j[10] !== _ ? ((d = tA(_, "in_progress")), (j[10] = _), (j[11] = d)) : (d = j[11]),
        j[12] !== M || j[13] !== d
          ? ((u = { tboId: M, filters: d, sort: "status" }), (j[12] = M), (j[13] = d), (j[14] = u))
          : (u = j[14]))
      let A = u,
        N = k ? s : null
      ;(j[15] !== _ ? ((m = tA(_, "completed")), (j[15] = _), (j[16] = m)) : (m = j[16]),
        j[17] !== N || j[18] !== m
          ? ((h = { tboId: N, filters: m }), (j[17] = N), (j[18] = m), (j[19] = h))
          : (h = j[19]))
      let S = h
      j[20] !== t || j[21] !== w
        ? ((f = function (e, a) {
            let {
                data: n,
                isPending: i,
                isError: l,
                isFetching: s,
                hasNextPage: r,
                isFetchingNextPage: o,
                isEnabled: c,
                dataUpdatedAt: d,
                fetchNextPage: u,
              } = e,
              m = c && !s && !l
            return {
              topics: void 0 === n ? [] : n,
              isPending: i || !0 === t,
              isError: l,
              isFetching: s,
              hasNextPage: r,
              isFetchingNextPage: o,
              canFetch: m,
              dataUpdatedAt: d,
              onLoadNextPage: () => {
                m && u({ cancelRefetch: !1 })
              },
              onRetry: () => void (0, ec.WE)(w, a),
            }
          }),
          (j[20] = t),
          (j[21] = w),
          (j[22] = f))
        : (f = j[22])
      let I = f,
        C = I((0, y._U)(ec.xF, A), A),
        T = I((0, y._U)(ec.xF, S), S),
        E = [o ? C : null, k ? T : null].filter(tk)
      if (!t && _.length > 0 && E.every(tw)) {
        let e
        return (
          j[23] !== a.onClearFilters || j[24] !== a.returnFocusRef
            ? ((e = (0, n.jsx)(tS, { returnFocusRef: a.returnFocusRef, onClearFilters: a.onClearFilters })),
              (j[23] = a.onClearFilters),
              (j[24] = a.returnFocusRef),
              (j[25] = e))
            : (e = j[25]),
          e
        )
      }
      let F = x()([...(o ? C.topics : []), ...(k ? T.topics : [])].sort(ec.N_), "id")
      return (
        j[26] !== C || j[27] !== o
          ? ((g = o && { in_progress: C }), (j[26] = C), (j[27] = o), (j[28] = g))
          : (g = j[28]),
        j[29] !== T || j[30] !== k ? ((p = k && { completed: T }), (j[29] = T), (j[30] = k), (j[31] = p)) : (p = j[31]),
        j[32] !== g || j[33] !== p ? ((b = { ...g, ...p }), (j[32] = g), (j[33] = p), (j[34] = b)) : (b = j[34]),
        j[35] !== tF || j[36] !== a || j[37] !== F || j[38] !== b
          ? ((v = (0, n.jsx)(tF, { ...a, groupByStatus: !0, topics: F, sectionPages: b })),
            (j[35] = tF),
            (j[36] = a),
            (j[37] = F),
            (j[38] = b),
            (j[39] = v))
          : (v = j[39]),
        v
      )
    }
    function tw(e) {
      return !e.isPending && !e.isError && !e.hasNextPage && 0 === e.topics.length
    }
    function tk(e) {
      return null != e
    }
    function tM(e) {
      return "hide_scheduled" !== e
    }
    function tA(e, t) {
      let a = e.filter((e) => "hide_scheduled" !== e)
      return [
        ...("completed" === t ? ["completed"] : ["needs_attention", "in_progress"]).filter(
          (e) => 0 === a.length || a.includes(e),
        ),
        ...(e.includes("hide_scheduled") ? ["hide_scheduled"] : []),
      ]
    }
    function tN(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c = (0, i.c)(34),
        {
          groupByStatus: d,
          isActive: u,
          tboId: m,
          filters: h,
          isFiltering: f,
          returnFocusRef: g,
          onClearFilters: p,
          onSelect: x,
          inPanel: b,
        } = e,
        v = void 0 !== d && d
      c[0] !== h ? ((t = void 0 === h ? [] : h), (c[0] = h), (c[1] = t)) : (t = c[1])
      let j = t,
        _ = void 0 !== b && b
      c[2] !== j || c[3] !== m ? ((a = { tboId: m, filters: j }), (c[2] = j), (c[3] = m), (c[4] = a)) : (a = c[4])
      let {
        data: w,
        isPending: k,
        isError: M,
        isFetching: A,
        isEnabled: N,
        dataUpdatedAt: S,
        refetch: I,
        hasNextPage: C,
        fetchNextPage: T,
        isFetchingNextPage: E,
      } = (0, y._U)(ec.xF, a)
      c[5] !== w || c[6] !== T
        ? ((l = async function (e) {
            let t
            do t = await T({ cancelRefetch: !1 })
            while (t.isEnabled && !t.isError && t.hasNextPage && t.data?.at(-1)?.id === w?.at(-1)?.id && e?.())
          }),
          (c[5] = w),
          (c[6] = T),
          (c[7] = l))
        : (l = c[7])
      let F = l
      if (k || (void 0 !== f && f)) {
        let e
        return (
          c[8] !== _
            ? ((e = (0, n.jsx)("ul", {
                className: "min-w-0 shrink-0 select-none",
                children: (0, n.jsx)(tE, { inPanel: _, showHeading: !0 }),
              })),
              (c[8] = _),
              (c[9] = e))
            : (e = c[9]),
          e
        )
      }
      if (w?.length === 0 && !M && !C && j.length > 0) {
        let e
        return (
          c[10] !== p || c[11] !== g
            ? ((e = (0, n.jsx)(tS, { returnFocusRef: g, onClearFilters: p })), (c[10] = p), (c[11] = g), (c[12] = e))
            : (e = c[12]),
          e
        )
      }
      return (
        c[13] !== w ||
        c[14] !== S ||
        c[15] !== v ||
        c[16] !== C ||
        c[17] !== _ ||
        c[18] !== u ||
        c[19] !== N ||
        c[20] !== M ||
        c[21] !== A ||
        c[22] !== E ||
        c[23] !== F ||
        c[24] !== x ||
        c[25] !== g
          ? ((s =
              null != w &&
              (w.length > 0 || !M) &&
              (0, n.jsx)(tF, {
                groupByStatus: v,
                isActive: u,
                topics: w,
                onSelect: x,
                inPanel: _,
                returnFocusRef: g,
                pagination:
                  M || !N
                    ? void 0
                    : {
                        hasNextPage: C,
                        isFetchingNextPage: E,
                        canFetch: !A,
                        dataUpdatedAt: S,
                        onLoadNextPage: (e) => void F(e),
                      },
              })),
            (c[13] = w),
            (c[14] = S),
            (c[15] = v),
            (c[16] = C),
            (c[17] = _),
            (c[18] = u),
            (c[19] = N),
            (c[20] = M),
            (c[21] = A),
            (c[22] = E),
            (c[23] = F),
            (c[24] = x),
            (c[25] = g),
            (c[26] = s))
          : (s = c[26]),
        c[27] !== M || c[28] !== A || c[29] !== I
          ? ((r = M && (0, n.jsx)(ea.oi, { isRetrying: A, onRetry: () => void I() })),
            (c[27] = M),
            (c[28] = A),
            (c[29] = I),
            (c[30] = r))
          : (r = c[30]),
        c[31] !== s || c[32] !== r
          ? ((o = (0, n.jsxs)(n.Fragment, { children: [s, r] })), (c[31] = s), (c[32] = r), (c[33] = o))
          : (o = c[33]),
        o
      )
    }
    function tS(e) {
      let t,
        a,
        l,
        s,
        r,
        o = (0, i.c)(8),
        { returnFocusRef: c, onClearFilters: d } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, g.A)(tg, "select-none")), (o[0] = t)) : (t = o[0]),
        o[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)(w.A, { id: "orbit.activity.filters.empty", defaultMessage: "No activity to show" })),
            (o[1] = a))
          : (a = o[1]),
        o[2] !== d || o[3] !== c
          ? ((l = (e) => {
              ;(0 === e.detail && c?.current?.focus(), d?.())
            }),
            (o[2] = d),
            (o[3] = c),
            (o[4] = l))
          : (l = o[4]),
        o[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(w.A, { id: "orbit.activity.filters.showAll", defaultMessage: "Show all activity" })),
            (o[5] = s))
          : (s = o[5]),
        o[6] !== l
          ? ((r = (0, n.jsx)("div", {
              className: t,
              role: "status",
              children: (0, n.jsx)(P.A, {
                className: "flex-1",
                title: a,
                actions: (0, n.jsx)(T.$, { color: "ghost", onClick: l, children: s }),
              }),
            })),
            (o[6] = l),
            (o[7] = r))
          : (r = o[7]),
        r
      )
    }
    function tI(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c = (0, i.c)(16)
      c[0] !== e
        ? (({ inPanel: l, first: a, trimBottomSpacing: r, children: t, ...s } = e),
          (c[0] = e),
          (c[1] = t),
          (c[2] = a),
          (c[3] = l),
          (c[4] = s),
          (c[5] = r))
        : ((t = c[1]), (a = c[2]), (l = c[3]), (s = c[4]), (r = c[5]))
      let d = void 0 === r || r
      if (c[6] !== t || c[7] !== a || c[8] !== l || c[9] !== s || c[10] !== d) {
        let e,
          i = (0, g.A)(
            "flex min-w-0 items-center",
            l ? "-mx-5 px-5 pb-5" : "-mx-4 px-4 py-3.5",
            l && (a ? "pt-2.5" : "pt-5"),
            l && !s.topic?.is_shimmering ? "gap-5" : "gap-4",
          ),
          r = d && (l ? "last:-mb-5" : "last:-mb-2"),
          u = a && "mt-1.5",
          m = !a && "border-t border-subtle"
        ;(c[12] !== r || c[13] !== u || c[14] !== m
          ? ((e = (0, g.A)(
              "flex min-w-0 flex-col",
              r,
              u,
              m,
              "[@media(hover:hover)]:has-[>button:hover]:[&,&+li]:border-transparent",
            )),
            (c[12] = r),
            (c[13] = u),
            (c[14] = m),
            (c[15] = e))
          : (e = c[15]),
          (o = (0, n.jsx)("li", {
            role: s.topic ? void 0 : "presentation",
            className: e,
            children: s.topic
              ? (0, n.jsx)("button", {
                  type: "button",
                  className: (0, g.A)(
                    i,
                    "cursor-interaction text-start hover:bg-secondary-soft-alt focus-visible:-outline-offset-2 focus-visible:outline-ring",
                  ),
                  "data-activity-topic-id": s.topic.id,
                  "aria-label": s.topic.title,
                  "aria-describedby": s.describedBy,
                  onClick: () => s.onSelect(s.topic.id),
                  onContextMenu: tC,
                  children: t,
                })
              : (0, n.jsxs)(n.Fragment, {
                  children: [
                    s.announceLoading &&
                      (0, n.jsx)("span", {
                        role: "status",
                        className: "sr-only",
                        children: (0, n.jsx)(w.A, {
                          id: "restricted.aeonMessaging.activity.loading",
                          defaultMessage: "Loading activity",
                        }),
                      }),
                    (0, n.jsx)("div", {
                      "aria-hidden": !0,
                      ref: E.d,
                      className: (0, g.A)(i, "motion-safe:animate-pulse"),
                      children: t,
                    }),
                  ],
                }),
          })),
          (c[6] = t),
          (c[7] = a),
          (c[8] = l),
          (c[9] = s),
          (c[10] = d),
          (c[11] = o))
      } else o = c[11]
      return o
    }
    function tC(e) {
      return e.preventDefault()
    }
    function tT(e) {
      let t,
        a,
        l,
        s = (0, i.c)(8),
        { inPanel: r, title: o, subtitle: c } = e,
        d = r ? "text-sm leading-5" : "text-xs leading-4.5"
      return (
        s[0] !== d ? ((t = (0, g.A)("flex min-w-0 flex-1 flex-col gap-0.5", d)), (s[0] = d), (s[1] = t)) : (t = s[1]),
        s[2] !== o
          ? ((a = (0, n.jsx)("span", { className: "flex min-h-5 min-w-0 items-center gap-1.5", children: o })),
            (s[2] = o),
            (s[3] = a))
          : (a = s[3]),
        s[4] !== c || s[5] !== t || s[6] !== a
          ? ((l = (0, n.jsxs)("span", { className: t, children: [a, c] })),
            (s[4] = c),
            (s[5] = t),
            (s[6] = a),
            (s[7] = l))
          : (l = s[7]),
        l
      )
    }
    function tE(e) {
      let t,
        a,
        l,
        s = (0, i.c)(13),
        { inPanel: r, showHeading: o, loadingMore: c } = e,
        d = void 0 !== c && c
      if (s[0] !== r || s[1] !== d || s[2] !== o) {
        let e
        ;(s[4] !== r || s[5] !== o
          ? ((e = (e, t) => {
              let a = o && 0 === t,
                i = t % 2 == 0
              return (0, n.jsxs)(
                tI,
                {
                  inPanel: r,
                  first: a,
                  announceLoading: 0 === t,
                  children: [
                    (0, n.jsx)("span", { className: "size-11 shrink-0 rounded-xl bg-text/10" }),
                    (0, n.jsx)(tT, {
                      inPanel: r,
                      title: (0, n.jsx)("span", {
                        className: (0, g.A)("h-4 rounded bg-text/10", i ? "w-2/3" : "w-1/2"),
                      }),
                      subtitle: (0, n.jsx)("span", {
                        className: "flex h-lh items-center",
                        children: (0, n.jsx)("span", {
                          className: (0, g.A)("h-3 rounded bg-text/10", i ? "w-1/2" : "w-2/5"),
                        }),
                      }),
                    }),
                  ],
                },
                t,
              )
            }),
            (s[4] = r),
            (s[5] = o),
            (s[6] = e))
          : (e = s[6]),
          (t = Array.from({ length: d ? 2 : 5 }, e)),
          (s[0] = r),
          (s[1] = d),
          (s[2] = o),
          (s[3] = t))
      } else t = s[3]
      let u = t
      return (
        s[7] !== r || s[8] !== o
          ? ((a =
              o &&
              (0, n.jsx)("li", {
                "aria-hidden": !0,
                className: r ? "pt-5" : "pt-4",
                children: (0, n.jsx)("div", {
                  className: "flex h-5 items-center",
                  children: (0, n.jsx)("span", {
                    className: "h-3 w-20 rounded bg-text/10 motion-safe:animate-pulse",
                    ref: E.d,
                  }),
                }),
              })),
            (s[7] = r),
            (s[8] = o),
            (s[9] = a))
          : (a = s[9]),
        s[10] !== u || s[11] !== a
          ? ((l = (0, n.jsxs)(n.Fragment, { children: [a, u] })), (s[10] = u), (s[11] = a), (s[12] = l))
          : (l = s[12]),
        l
      )
    }
    function tF(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        h,
        f,
        p,
        x = (0, i.c)(54),
        {
          groupByStatus: y,
          isActive: b,
          topics: j,
          onSelect: k,
          inPanel: M,
          returnFocusRef: N,
          pagination: S,
          sectionPages: I,
        } = e,
        T = void 0 !== y && y,
        E = void 0 === b || b,
        F = void 0 !== M && M,
        R = (0, v.useId)(),
        U = (0, v.useId)(),
        L = (0, _.A)(),
        B = E && !T && j.length > 0
      x[0] !== B ? ((t = { enabled: B }), (x[0] = B), (x[1] = t)) : (t = x[1])
      let G = (0, O.wv)(C.mF, t),
        $ = E && S?.hasNextPage === !0 && S.canFetch
      if (
        x[2] !== R ||
        x[3] !== T ||
        x[4] !== F ||
        x[5] !== L ||
        x[6] !== E ||
        x[7] !== k ||
        x[8] !== S ||
        x[9] !== N ||
        x[10] !== U ||
        x[11] !== I ||
        x[12] !== G ||
        x[13] !== j
      ) {
        r = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            t,
            i,
            m = [...j].sort(T ? ec.k3 : ec.N_)
          x[22] !== R || x[23] !== F || x[24] !== k || x[25] !== U
            ? ((e = function (e, t, a) {
                let i = (0, ec.Lt)(e),
                  l = `${R}-${e.id}`
                return (0, n.jsxs)(
                  tI,
                  {
                    inPanel: F,
                    first: t,
                    trimBottomSpacing: void 0 === a || a,
                    topic: e,
                    onSelect: k,
                    describedBy: [i.length > 0 ? U : null, l].filter(Boolean).join(" "),
                    children: [
                      (0, n.jsx)(A.k, {
                        emoji: e.emoji,
                        imageUrl: e.computer_use_outcomes ? eu : e.image_url,
                        variant: F && !e.computer_use_outcomes ? "panel" : "list",
                      }),
                      (0, n.jsx)(tT, {
                        inPanel: F,
                        title: (0, n.jsxs)(n.Fragment, {
                          children: [
                            (0, n.jsx)("span", {
                              className:
                                "min-w-0 truncate text-form-body leading-5 font-(weight:--text-control-label--font-weight) tracking-normal text-default",
                              children: e.title,
                            }),
                            i.length > 0 && (0, n.jsx)(z.QC9, { className: "text-tertiary opacity-70" }),
                          ],
                        }),
                        subtitle: (0, n.jsx)(tG, { topic: e, id: l }),
                      }),
                    ],
                  },
                  `topic-${e.id}`,
                )
              }),
              (x[22] = R),
              (x[23] = F),
              (x[24] = k),
              (x[25] = U),
              (x[26] = e))
            : (e = x[26])
          let h = e
          if (T) {
            r = (0, n.jsx)(tR, {
              topics: m,
              pages: I,
              isActive: E,
              inPanel: F,
              returnFocusRef: N,
              renderTopic: h,
              scheduledId: U,
            })
            break e
          }
          if (0 === j.length && !S?.hasNextPage) {
            let e, t, a
            ;(x[27] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, g.A)(tg, "select-none")), (x[27] = e))
              : (e = x[27]),
              x[28] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, n.jsx)(w.A, { id: "orbit.activity.empty.title", defaultMessage: "No activity yet" })),
                  (x[28] = t))
                : (t = x[28]),
              x[29] === Symbol.for("react.memo_cache_sentinel")
                ? ((a = (0, n.jsx)("div", {
                    className: e,
                    role: "status",
                    children: (0, n.jsx)(P.A, {
                      className: "flex-1",
                      title: t,
                      description: (0, n.jsx)(w.A, {
                        id: "orbit.activity.empty.description",
                        defaultMessage: "As your {dot} works on tasks, updates will appear here",
                        values: { dot: "dot" },
                      }),
                    }),
                  })),
                  (x[29] = a))
                : (a = x[29]),
              (r = a))
            break e
          }
          x[30] !== G
            ? ((t = (e) => Math.min((0, C.mF)(new Date(e.last_meaningful_update_time)), G)), (x[30] = G), (x[31] = t))
            : (t = x[31])
          let f = m.map(t)
          ;((l = "flex min-w-0 shrink-0 flex-col gap-5"),
            x[32] === Symbol.for("react.memo_cache_sentinel")
              ? ((i = (0, n.jsx)(w.A, { id: "orbit.activity.topic.scheduled", defaultMessage: "Scheduled" })),
                (x[32] = i))
              : (i = x[32]),
            x[33] !== U
              ? ((s = (0, n.jsx)("span", { id: U, hidden: !0, children: i })), (x[33] = U), (x[34] = s))
              : (s = x[34]),
            (a = tL),
            (o = N),
            (c = m),
            (d = E ? S : void 0),
            (u = m.flatMap((e, t) => {
              let a = f[t],
                i = a !== f[t - 1],
                l = h(e, i)
              return i
                ? [
                    (0, n.jsx)(
                      "li",
                      {
                        role: "presentation",
                        className: F ? "pt-5" : "pt-6.5 first:pt-4",
                        children: (0, n.jsx)("h3", {
                          className:
                            "text-form-body leading-5 font-(weight:--text-control-label--font-weight) tracking-normal text-tertiary",
                          children: (0, C.a7)(L, new Date(a), new Date(G)).date,
                        }),
                      },
                      `group-${a}`,
                    ),
                    l,
                  ]
                : [l]
            })))
        }
        ;((x[2] = R),
          (x[3] = T),
          (x[4] = F),
          (x[5] = L),
          (x[6] = E),
          (x[7] = k),
          (x[8] = S),
          (x[9] = N),
          (x[10] = U),
          (x[11] = I),
          (x[12] = G),
          (x[13] = j),
          (x[14] = a),
          (x[15] = l),
          (x[16] = s),
          (x[17] = r),
          (x[18] = o),
          (x[19] = c),
          (x[20] = d),
          (x[21] = u))
      } else ((a = x[14]), (l = x[15]), (s = x[16]), (r = x[17]), (o = x[18]), (c = x[19]), (d = x[20]), (u = x[21]))
      return r !== Symbol.for("react.early_return_sentinel")
        ? r
        : (x[35] !== F || x[36] !== S?.isFetchingNextPage || x[37] !== j.length
            ? ((m =
                S?.isFetchingNextPage && (0, n.jsx)(tE, { inPanel: F, showHeading: 0 === j.length, loadingMore: !0 })),
              (x[35] = F),
              (x[36] = S?.isFetchingNextPage),
              (x[37] = j.length),
              (x[38] = m))
            : (m = x[38]),
          x[39] !== a || x[40] !== m || x[41] !== o || x[42] !== c || x[43] !== d || x[44] !== u
            ? ((h = (0, n.jsxs)(a, { returnFocusRef: o, topics: c, pagination: d, children: [u, m] })),
              (x[39] = a),
              (x[40] = m),
              (x[41] = o),
              (x[42] = c),
              (x[43] = d),
              (x[44] = u),
              (x[45] = h))
            : (h = x[45]),
          x[46] !== $ || x[47] !== S
            ? ((f =
                S &&
                (0, n.jsx)(
                  D.D,
                  {
                    loadingPlaceholder: null,
                    hasNextPage: $,
                    isFetchingNextPage: S.isFetchingNextPage,
                    onLoadNextPage: S.onLoadNextPage,
                  },
                  S.dataUpdatedAt,
                )),
              (x[46] = $),
              (x[47] = S),
              (x[48] = f))
            : (f = x[48]),
          x[49] !== l || x[50] !== s || x[51] !== h || x[52] !== f
            ? ((p = (0, n.jsxs)("div", { className: l, children: [s, h, f] })),
              (x[49] = l),
              (x[50] = s),
              (x[51] = h),
              (x[52] = f),
              (x[53] = p))
            : (p = x[53]),
          p)
    }
    function tR(e) {
      let t,
        a,
        l,
        s,
        o,
        c,
        d,
        u,
        m = (0, i.c)(24),
        { topics: h, pages: f, isActive: g, inPanel: p, returnFocusRef: x, renderTopic: y, scheduledId: b } = e,
        [j, _] = (0, v.useState)(tU),
        [k, M] = (0, v.useState)(!1),
        A = (0, v.useRef)(null),
        N = (0, v.useRef)(null),
        S = (0, v.useRef)(null),
        I = (0, v.useRef)(null)
      m[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { in_progress: S, completed: I }), (m[0] = t))
        : (t = m[0])
      let C = t
      return (
        m[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = () => {
              null != N.current && (tO(A.current, N.current)?.focus(), (N.current = null))
            }),
            (m[1] = a))
          : (a = m[1]),
        m[2] !== k ? ((l = [k]), (m[2] = k), (m[3] = l)) : (l = m[3]),
        (0, v.useLayoutEffect)(a, l),
        m[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(w.A, { id: "orbit.activity.topic.scheduled", defaultMessage: "Scheduled" })), (m[4] = s))
          : (s = m[4]),
        m[5] !== b
          ? ((o = (0, n.jsx)("span", { id: b, hidden: !0, children: s })), (m[5] = b), (m[6] = o))
          : (o = m[6]),
        m[7] !== j ||
        m[8] !== k ||
        m[9] !== p ||
        m[10] !== g ||
        m[11] !== f ||
        m[12] !== y ||
        m[13] !== x ||
        m[14] !== h
          ? ((c = tp.map((e) => {
              let t = h.filter((t) =>
                  "completed" === e ? "completed" === (0, ec.tL)(t.status) : "completed" !== (0, ec.tL)(t.status),
                ),
                a = f?.[e]
              if (0 === t.length && !a?.isPending && !a?.isError && !a?.hasNextPage) return null
              let i = j.has(e),
                l = "in_progress" === e && !k && t.length > 3,
                s = l ? t.slice(0, 3) : t,
                o = !g || i || l || a?.isError ? void 0 : a
              return (0, n.jsxs)(
                "section",
                {
                  className: "flex min-w-0 flex-col",
                  children: [
                    (0, n.jsx)("h3", {
                      className:
                        "text-form-body leading-5 font-(weight:--text-control-label--font-weight) tracking-normal text-tertiary",
                      children: (0, n.jsx)(Y.v, {
                        dragHandleRef: C[e],
                        collapsed: i,
                        showCollapsedChevron: !0,
                        onToggle: () =>
                          _((t) => {
                            let a = new Set(t)
                            return (a.has(e) ? a.delete(e) : a.add(e), a)
                          }),
                        children: (0, n.jsx)(eb, { filter: e }),
                      }),
                    }),
                    (0, n.jsxs)("div", {
                      hidden: i,
                      children: [
                        (0, n.jsx)(tL, {
                          topics: s,
                          pagination: o,
                          returnFocusRef: "in_progress" === e && (f?.completed != null || h.some(tP)) ? C.completed : x,
                          children: a?.isPending
                            ? (0, n.jsx)(tE, { inPanel: p, showHeading: !1 })
                            : s.map((e, t) => y(e, 0 === t, !l)),
                        }),
                        l &&
                          (0, n.jsx)("div", {
                            className: "flex pt-4",
                            children: (0, n.jsx)(r.$, {
                              type: "button",
                              color: "secondary",
                              variant: "ghost",
                              size: "sm",
                              pill: !1,
                              onClick: (e) => {
                                ;(0 === e.detail && (N.current = t[3].id), M(!0))
                              },
                              children: (0, n.jsx)(w.A, {
                                id: "orbit.activity.section.seeMore",
                                defaultMessage: "See more",
                              }),
                            }),
                          }),
                        a?.isError && (0, n.jsx)(ea.oi, { isRetrying: a.isFetching, onRetry: a.onRetry }),
                        o &&
                          !a?.isPending &&
                          (0, n.jsx)(
                            D.D,
                            {
                              hasNextPage: o.hasNextPage && o.canFetch,
                              isFetchingNextPage: o.isFetchingNextPage,
                              onLoadNextPage: o.onLoadNextPage,
                              loadingPlaceholder: (0, n.jsx)("div", {
                                className: "flex justify-center py-3",
                                children: (0, n.jsx)(L.y, { className: "icon-xs text-secondary" }),
                              }),
                            },
                            o.dataUpdatedAt,
                          ),
                      ],
                    }),
                  ],
                },
                e,
              )
            })),
            (m[7] = j),
            (m[8] = k),
            (m[9] = p),
            (m[10] = g),
            (m[11] = f),
            (m[12] = y),
            (m[13] = x),
            (m[14] = h),
            (m[15] = c))
          : (c = m[15]),
        m[16] !== f || m[17] !== x || m[18] !== h.length
          ? ((d =
              0 === h.length &&
              !Object.values(f ?? {}).some(tD) &&
              (0, n.jsx)(tF, { topics: [], onSelect: tz, returnFocusRef: x })),
            (m[16] = f),
            (m[17] = x),
            (m[18] = h.length),
            (m[19] = d))
          : (d = m[19]),
        m[20] !== o || m[21] !== c || m[22] !== d
          ? ((u = (0, n.jsxs)("div", {
              ref: A,
              className: "flex min-w-0 shrink-0 flex-col gap-5",
              children: [o, c, d],
            })),
            (m[20] = o),
            (m[21] = c),
            (m[22] = d),
            (m[23] = u))
          : (u = m[23]),
        u
      )
    }
    function tz() {}
    function tD(e) {
      return e.isPending || e.isError || e.hasNextPage
    }
    function tP(e) {
      return "complete" === e.status
    }
    function tU() {
      return new Set()
    }
    class tL extends v.Component {
      listRef = (0, v.createRef)()
      pendingTab = null
      getSnapshotBeforeUpdate(e) {
        let t = this.listRef.current,
          a = t?.ownerDocument.activeElement
        if (!(a instanceof HTMLButtonElement) || !t?.contains(a)) return null
        let n = a.dataset.activityTopicId,
          i = e.topics.findIndex((e) => e.id === n)
        return { focused: a, reveal: this.props.topics[i]?.id !== n && "visible" === tB(a) }
      }
      componentDidUpdate(e, t, a) {
        let { topics: i, pagination: l } = this.props,
          s = this.listRef.current
        if (l && e.pagination?.hasNextPage && e.topics.length > 0) {
          let t = new Set(e.topics.map((e) => e.id)),
            a = i.find((e) => !t.has(e.id)),
            l = a && tO(s, a.id)
          l &&
            "above" === tB(l) &&
            (0, B.RB)().info(
              (0, n.jsx)(w.A, { id: "orbit.activity.topics.newAbove", defaultMessage: "New activity above" }),
              { hasCloseButton: !1 },
            )
        }
        if (!a || !s?.contains(a.focused)) {
          ;((this.pendingTab = null), a && this.props.returnFocusRef?.current?.focus({ preventScroll: !0 }))
          return
        }
        let { focused: r, reveal: o } = a,
          c = i.findIndex((e) => e.id === r.dataset.activityTopicId),
          d = i[c + 1]
        if (l)
          if (this.pendingTab === r && (d || !l.hasNextPage)) {
            this.pendingTab = null
            let e = d ? tO(s, d.id) : this.props.returnFocusRef?.current
            e?.focus()
            return
          } else this.pendingTab === r && l.canFetch && this.loadMoreForLastTask(r)
        else this.pendingTab = null
        ;(r.ownerDocument.activeElement !== r && r.focus({ preventScroll: !0 }),
          o && r.scrollIntoView({ block: "nearest" }))
      }
      componentWillUnmount() {
        let e = this.listRef.current
        e?.contains(e.ownerDocument.activeElement) && this.props.returnFocusRef?.current?.focus()
      }
      loadMoreForLastTask(e) {
        let { pagination: t, topics: a } = this.props,
          n = e.dataset.activityTopicId
        t?.hasNextPage &&
          t.canFetch &&
          n === a.at(-1)?.id &&
          t.onLoadNextPage(
            () =>
              this.props.topics.at(-1)?.id === n &&
              null != this.props.pagination &&
              e.ownerDocument.activeElement === e,
          )
      }
      render() {
        let { topics: e, pagination: t } = this.props,
          a = e.at(-1)?.id
        return (0, n.jsx)("ul", {
          ref: this.listRef,
          className: "min-w-0 shrink-0 select-none",
          onFocus: ({ target: e }) => this.loadMoreForLastTask(e),
          onBlur: () => {
            this.pendingTab = null
          },
          onKeyDownCapture: (e) => {
            !e.shiftKey &&
              !e.ctrlKey &&
              !e.altKey &&
              !e.metaKey &&
              ("Home" === e.key
                ? this.listRef.current?.querySelector("button[data-activity-topic-id]")?.focus()
                : "Tab" === e.key &&
                  t?.hasNextPage &&
                  !this.pendingTab &&
                  e.target instanceof HTMLButtonElement &&
                  e.target.dataset.activityTopicId === a &&
                  (e.preventDefault(),
                  e.stopPropagation(),
                  (this.pendingTab = e.target),
                  this.loadMoreForLastTask(e.target)))
          },
          children: this.props.children,
        })
      }
    }
    function tB(e) {
      let t = (0, s.v9)(e).find((e) => e instanceof HTMLElement),
        a = t?.getBoundingClientRect(),
        { top: n, bottom: i } = e.getBoundingClientRect()
      return i <= (a?.top ?? 0) ? "above" : n >= (a?.bottom ?? window.innerHeight) ? "below" : "visible"
    }
    function tO(e, t) {
      return e?.querySelector(`[data-activity-topic-id="${CSS.escape(t)}"]`) ?? null
    }
    function tG(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d,
        u = (0, i.c)(22),
        { topic: m, id: h } = e
      u[0] !== m
        ? ((t =
            "needs_attention" !== m.status && 0 === (0, ec.Lt)(m).length ? m.scheduled_cadence_label?.trim() : null),
          (u[0] = m),
          (u[1] = t))
        : (t = u[1])
      let f = t
      u[2] !== m.description || u[3] !== m.is_shimmering
        ? ((a = m.description?.trim()
            ? (0, n.jsx)(
                "span",
                {
                  ref: m.is_shimmering ? E.d : void 0,
                  className: m.is_shimmering
                    ? "loading-shimmer-pure-text loading-shimmer-working inline motion-reduce:animate-none forced-colors:animate-none forced-colors:bg-none forced-colors:[-webkit-text-fill-color:CanvasText]"
                    : void 0,
                  children: m.description,
                },
                "description",
              )
            : null),
          (u[2] = m.description),
          (u[3] = m.is_shimmering),
          (u[4] = a))
        : (a = u[4])
      let p = a,
        x = "needs_attention" === m.status && "text-orange",
        y = "failed" === m.status && "text-danger"
      return (
        u[5] !== x || u[6] !== y ? ((l = (0, g.A)(x, y)), (u[5] = x), (u[6] = y), (u[7] = l)) : (l = u[7]),
        u[8] !== m.status ? ((s = (0, n.jsx)(t2, { status: m.status })), (u[8] = m.status), (u[9] = s)) : (s = u[9]),
        u[10] !== l || u[11] !== s
          ? ((r = (0, n.jsx)("span", { className: l, children: s })), (u[10] = l), (u[11] = s), (u[12] = r))
          : (r = u[12]),
        u[13] !== f
          ? ((o =
              f &&
              (0, n.jsxs)(n.Fragment, {
                children: [" \xb7 ", (0, n.jsx)("span", { className: "text-accent", children: f })],
              })),
            (u[13] = f),
            (u[14] = o))
          : (o = u[14]),
        u[15] !== p
          ? ((c = p && (0, n.jsxs)(n.Fragment, { children: [" \xb7 ", p] })), (u[15] = p), (u[16] = c))
          : (c = u[16]),
        u[17] !== h || u[18] !== r || u[19] !== o || u[20] !== c
          ? ((d = (0, n.jsxs)("span", { id: h, className: "line-clamp-2 text-tertiary", children: [r, o, c] })),
            (u[17] = h),
            (u[18] = r),
            (u[19] = o),
            (u[20] = c),
            (u[21] = d))
          : (d = u[21]),
        d
      )
    }
    function t$(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        d,
        u,
        m,
        h,
        f,
        p,
        x,
        b,
        j,
        k,
        M = (0, i.c)(84),
        {
          tboId: N,
          topicId: S,
          filters: I,
          sort: T,
          initialTopic: E,
          jumpToLatest: F,
          onDeleted: D,
          onFileSelected: P,
          onReportOpened: U,
          onBack: L,
          onReply: B,
          onJump: O,
          backRef: G,
        } = e
      M[0] !== I ? ((t = void 0 === I ? [] : I), (M[0] = I), (M[1] = t)) : (t = M[1])
      let $ = t,
        q = (0, _.A)()
      M[2] !== $ || M[3] !== T || M[4] !== N
        ? ((a = { tboId: N, filters: $, sort: T }), (M[2] = $), (M[3] = T), (M[4] = N), (M[5] = a))
        : (a = M[5])
      let {
        data: K,
        isPending: H,
        isError: V,
        isFetching: Z,
        refetch: W,
        hasNextPage: Y,
        fetchNextPage: Q,
      } = (0, y._U)(ec.xF, a)
      M[6] !== E || M[7] !== N ? ((l = { tboId: N, topic: E }), (M[6] = E), (M[7] = N), (M[8] = l)) : (l = M[8])
      let ee = (0, y._U)(ec.PD, l)
      M[9] !== K || M[10] !== $ || M[11] !== Y || M[12] !== V || M[13] !== H || M[14] !== S || M[15] !== ee
        ? ((s = K?.find((e) => e.id === S) ?? (!V && null != ee && ($.length > 0 || H || Y) ? ee : void 0)),
          (M[9] = K),
          (M[10] = $),
          (M[11] = Y),
          (M[12] = V),
          (M[13] = H),
          (M[14] = S),
          (M[15] = ee),
          (M[16] = s))
        : (s = M[16])
      let et = s,
        en = (0, y._U)(X.jC, N).data
      M[17] !== K ? ((r = K?.at(-1)), (M[17] = K), (M[18] = r)) : (r = M[18])
      let ei = r
      M[19] !== Y || M[20] !== ei || M[21] !== et
        ? ((o =
            et?.computer_use_outcomes != null &&
            Y &&
            (null == ei ||
              (0, C.mF)(new Date(ei.last_meaningful_update_time)) >=
                (0, C.mF)(new Date(et.last_meaningful_update_time)))),
          (M[19] = Y),
          (M[20] = ei),
          (M[21] = et),
          (M[22] = o))
        : (o = M[22])
      let el = o
      ;(M[23] !== Q || M[24] !== V || M[25] !== Z || M[26] !== el
        ? ((d = () => {
            !el || Z || V || Q()
          }),
          (u = [el, Z, V, Q]),
          (M[23] = Q),
          (M[24] = V),
          (M[25] = Z),
          (M[26] = el),
          (M[27] = d),
          (M[28] = u))
        : ((d = M[27]), (u = M[28])),
        (0, v.useEffect)(d, u))
      let es =
          null != et &&
          !et.computer_use_outcomes &&
          null != en &&
          "shared" !== en.scope &&
          null == en.service_account_account_user_id,
        er = es && null != B
      return (
        M[29] !== N || M[30] !== S
          ? ((m = JSON.stringify([N, S])), (M[29] = N), (M[30] = S), (M[31] = m))
          : (m = M[31]),
        M[32] !== G || M[33] !== q || M[34] !== L
          ? ((h =
              L &&
              (0, n.jsx)("div", {
                className: "absolute top-4 left-4 z-10",
                "data-viewer-density": "compact",
                children: (0, n.jsx)(J.DW, {
                  ref: G,
                  uniform: !0,
                  onClick: L,
                  "aria-label": q.formatMessage({
                    id: "orbit.activity.panel.back.label",
                    defaultMessage: "Back to activity",
                  }),
                  children: (0, n.jsx)(z.KBq, {}),
                }),
              })),
            (M[32] = G),
            (M[33] = q),
            (M[34] = L),
            (M[35] = h))
          : (h = M[35]),
        M[36] !== es ||
        M[37] !== er ||
        M[38] !== q ||
        M[39] !== D ||
        M[40] !== B ||
        M[41] !== N ||
        M[42] !== et ||
        M[43] !== S
          ? ((f =
              es &&
              (0, n.jsxs)(J.J5, {
                className: "absolute end-4 top-4 z-10",
                "data-viewer-density": "compact",
                children: [
                  er &&
                    (0, n.jsx)(J.DW, {
                      uniform: !0,
                      "aria-label": q.formatMessage({
                        id: "orbit.activity.topic.replyButton",
                        defaultMessage: "Reply",
                      }),
                      "data-activity-chat-trigger": "",
                      onClick: B,
                      children: (0, n.jsx)(R.I, { asset: c }),
                    }),
                  (0, n.jsx)(tf, {
                    tboId: N,
                    topicId: S,
                    title: et.title,
                    automationIds: (0, ec.Lt)(et),
                    onDeleted: D,
                  }),
                ],
              })),
            (M[36] = es),
            (M[37] = er),
            (M[38] = q),
            (M[39] = D),
            (M[40] = B),
            (M[41] = N),
            (M[42] = et),
            (M[43] = S),
            (M[44] = f))
          : (f = M[44]),
        M[45] !== V || M[46] !== Z || M[47] !== L || M[48] !== W
          ? ((p =
              V &&
              (0, n.jsx)("div", {
                className: (0, g.A)("p-panel", L && "pt-12"),
                children: (0, n.jsx)(ea.oi, { isRetrying: Z, onRetry: () => void W() }),
              })),
            (M[45] = V),
            (M[46] = Z),
            (M[47] = L),
            (M[48] = W),
            (M[49] = p))
          : (p = M[49]),
        M[50] !== H || M[51] !== L || M[52] !== et
          ? ((x =
              H &&
              null == et &&
              (0, n.jsx)("div", { className: (0, g.A)("p-panel", L && "pt-12"), children: (0, n.jsx)(ea.Ib, {}) })),
            (M[50] = H),
            (M[51] = L),
            (M[52] = et),
            (M[53] = x))
          : (x = M[53]),
        M[54] !== es ||
        M[55] !== er ||
        M[56] !== en?.is_admin_paused ||
        M[57] !== en?.is_paused ||
        M[58] !== en?.messaging_room_id ||
        M[59] !== $ ||
        M[60] !== Z ||
        M[61] !== F ||
        M[62] !== el ||
        M[63] !== L ||
        M[64] !== P ||
        M[65] !== O ||
        M[66] !== U ||
        M[67] !== N ||
        M[68] !== et
          ? ((b = et?.computer_use_outcomes
              ? (0, n.jsx)(A.M, {
                  title: et.title,
                  imageUrl: eu,
                  iconVariant: "list",
                  description: et.description,
                  hasToolbar: null != L,
                  progressLabel: (0, n.jsx)(w.A, {
                    id: "orbit.activity.computerUse.completed",
                    defaultMessage: "Completed",
                  }),
                  progress: (0, n.jsxs)(n.Fragment, {
                    children: [
                      el && Z && (0, n.jsx)(ea.Ib, {}),
                      (0, n.jsx)("ol", { className: "flex flex-col", children: et.computer_use_outcomes.map(tq) }),
                    ],
                  }),
                })
              : null != et &&
                (0, n.jsx)(
                  tK,
                  {
                    tboId: N,
                    topic: et,
                    filters: $,
                    isPaused: !!(en?.is_paused || en?.is_admin_paused),
                    fileContext: { roomId: en?.messaging_room_id ?? null, onSelect: P },
                    onReportOpened: U,
                    hasToolbar: null != L || es,
                    jumpToLatest: F,
                    onJump: er ? O : void 0,
                    alignStart: er,
                  },
                  et.id,
                )),
            (M[54] = es),
            (M[55] = er),
            (M[56] = en?.is_admin_paused),
            (M[57] = en?.is_paused),
            (M[58] = en?.messaging_room_id),
            (M[59] = $),
            (M[60] = Z),
            (M[61] = F),
            (M[62] = el),
            (M[63] = L),
            (M[64] = P),
            (M[65] = O),
            (M[66] = U),
            (M[67] = N),
            (M[68] = et),
            (M[69] = b))
          : (b = M[69]),
        M[70] !== V || M[71] !== H || M[72] !== L || M[73] !== et
          ? ((j =
              !H &&
              null == et &&
              !V &&
              (0, n.jsx)("p", {
                className: (0, g.A)("p-panel text-secondary", L && "pt-12"),
                children: (0, n.jsx)(w.A, {
                  id: "orbit.activity.tasks.detail.missing",
                  defaultMessage: "This activity is no longer available",
                }),
              })),
            (M[70] = V),
            (M[71] = H),
            (M[72] = L),
            (M[73] = et),
            (M[74] = j))
          : (j = M[74]),
        M[75] !== m ||
        M[76] !== h ||
        M[77] !== f ||
        M[78] !== p ||
        M[79] !== x ||
        M[80] !== b ||
        M[81] !== j ||
        M[82] !== N
          ? ((k = (0, n.jsxs)(ed, { tboId: N, children: [h, f, p, x, b, j] }, m)),
            (M[75] = m),
            (M[76] = h),
            (M[77] = f),
            (M[78] = p),
            (M[79] = x),
            (M[80] = b),
            (M[81] = j),
            (M[82] = N),
            (M[83] = k))
          : (k = M[83]),
        k
      )
    }
    function tq(e, t, a) {
      return (0, n.jsx)(tJ, { item: e, last: t === a.length - 1 }, t)
    }
    function tK(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        h,
        f,
        g = (0, i.c)(48),
        {
          fileContext: p,
          tboId: x,
          filters: b,
          topic: j,
          isPaused: w,
          onReportOpened: k,
          hasToolbar: M,
          alignStart: N,
          jumpToLatest: S,
          onJump: I,
        } = e,
        C = (0, y.Ul)(!!I && ec.Yw)
      g[0] !== j ? ((t = (0, ec.Lt)(j)), (g[0] = j), (g[1] = t)) : (t = g[1])
      let T = t,
        E = (0, y._U)(e9, j.report_page_id)
      g[2] !== k || g[3] !== E
        ? ((a = E ? (0, n.jsx)(tW, { report: E, onOpened: k }) : void 0), (g[2] = k), (g[3] = E), (g[4] = a))
        : (a = g[4])
      let F = a,
        [R, z] = (0, v.useState)("needs_attention" === j.status)
      ;(R || "needs_attention" !== j.status || z(!0),
        g[5] !== I ? ((l = I && { includeSources: !0 }), (g[5] = I), (g[6] = l)) : (l = g[6]),
        g[7] !== l || g[8] !== x || g[9] !== j.automation_id || g[10] !== j.id || g[11] !== R
          ? ((s = { tboId: x, topicId: j.id, automationId: j.automation_id, widenFirstPage: R, ...l }),
            (g[7] = l),
            (g[8] = x),
            (g[9] = j.automation_id),
            (g[10] = j.id),
            (g[11] = R),
            (g[12] = s))
          : (s = g[12]))
      let D = s,
        P = (0, y._U)(ec.$j, D),
        { refetch: U } = P,
        L = P.isEnabled && !P.isFetching && !P.isError && P.data?.needsWiderPage
      ;(g[13] !== L || g[14] !== U
        ? ((r = () => {
            L && U()
          }),
          (o = [L, U]),
          (g[13] = L),
          (g[14] = U),
          (g[15] = r),
          (g[16] = o))
        : ((r = g[15]), (o = g[16])),
        (0, v.useEffect)(r, o))
      let { initialLimit: B } = (0, y.Ul)(ec.dF)
      ;(g[17] !== b || g[18] !== D ? ((c = { ...D, filters: b }), (g[17] = b), (g[18] = D), (g[19] = c)) : (c = g[19]),
        (0, y._U)(w || 1 !== T.length ? null : ec.pM, c))
      let G = (0, _.A)(),
        $ = P.data?.schedule ?? j
      g[20] !== T.length || g[21] !== G || g[22] !== w || g[23] !== $
        ? ((d = (e) =>
            w || 1 !== T.length
              ? void 0
              : (function (e, t, a) {
                  let n = e.scheduled_cadence_detail_label?.trim()
                  if (!n) return
                  let i = Date.parse(e.scheduled_next_run_at ?? "")
                  if (!Number.isFinite(i) || "condition_watch" === e.timing_mode) return n
                  let {
                      date: l,
                      days: s,
                      hour: r,
                      timeZone: o,
                      dateOptions: c,
                      dateTimeOptions: d,
                    } = (0, tn.h)(t, i, a),
                    u = { date: { runDate: c, runDateTime: d } },
                    m = (0, tt.E)({ ...t, timeZone: o, formats: u, defaultFormats: u }, ti),
                    h = { cadence: n, run: l, part: "flexible_schedule" === e.timing_mode ? (0, ta.C_)(r) : "exact" }
                  return 0 === s
                    ? m.formatMessage(
                        {
                          id: "orbit.activity.detail.runToday",
                          defaultMessage:
                            "{cadence} \xb7 {part, select, morning {Today morning} afternoon {Today afternoon} evening {Today evening} night {Today night} other {Today {run, time, short}}}",
                        },
                        h,
                      )
                    : 1 === s
                      ? m.formatMessage(
                          {
                            id: "orbit.activity.detail.runTomorrow",
                            defaultMessage:
                              "{cadence} \xb7 {part, select, morning {Tomorrow morning} afternoon {Tomorrow afternoon} evening {Tomorrow evening} night {Tomorrow night} other {Tomorrow {run, time, short}}}",
                          },
                          h,
                        )
                      : m.formatMessage(
                          {
                            id: "orbit.activity.detail.runOnDate",
                            defaultMessage:
                              "{cadence} \xb7 {part, select, morning {{run, date, runDate} morning} afternoon {{run, date, runDate} afternoon} evening {{run, date, runDate} evening} night {{run, date, runDate} night} other {{run, date, runDateTime}}}",
                          },
                          h,
                        )
                })($, G, e)),
          (g[20] = T.length),
          (g[21] = G),
          (g[22] = w),
          (g[23] = $),
          (g[24] = d))
        : (d = g[24])
      let q = !w && 1 === T.length && null != $.scheduled_next_run_at
      g[25] !== q ? ((u = { enabled: q }), (g[25] = q), (g[26] = u)) : (u = g[26])
      let K = (0, O.wv)(d, u),
        H = P.data?.metadata
      g[27] !== H ? ((m = (0, n.jsx)(e3, { metadata: H })), (g[27] = H), (g[28] = m)) : (m = g[28])
      let V = T.length > 0 ? "expandable" : void 0,
        Z = P.data?.originSlackPermalink && !C ? void 0 : I
      return (
        g[29] !== p || g[30] !== B || g[31] !== S || g[32] !== P || g[33] !== Z || g[34] !== j
          ? ((h = (0, n.jsx)(tZ, { fileContext: p, topic: j, query: P, jumpToLatest: S, onJump: Z, initialLimit: B })),
            (g[29] = p),
            (g[30] = B),
            (g[31] = S),
            (g[32] = P),
            (g[33] = Z),
            (g[34] = j),
            (g[35] = h))
          : (h = g[35]),
        g[36] !== N ||
        g[37] !== F ||
        g[38] !== M ||
        g[39] !== K ||
        g[40] !== m ||
        g[41] !== V ||
        g[42] !== h ||
        g[43] !== j.description ||
        g[44] !== j.emoji ||
        g[45] !== j.image_url ||
        g[46] !== j.title
          ? ((f = (0, n.jsx)(A.M, {
              title: j.title,
              subtitle: K,
              emoji: j.emoji,
              imageUrl: j.image_url,
              description: j.description,
              metadata: m,
              descriptionMode: V,
              hasToolbar: M,
              alignStart: N,
              progress: h,
              files: F,
            })),
            (g[36] = N),
            (g[37] = F),
            (g[38] = M),
            (g[39] = K),
            (g[40] = m),
            (g[41] = V),
            (g[42] = h),
            (g[43] = j.description),
            (g[44] = j.emoji),
            (g[45] = j.image_url),
            (g[46] = j.title),
            (g[47] = f))
          : (f = g[47]),
        f
      )
    }
    function tH(e, t) {
      return {
        opening: t.created_at === e.created_at,
        at: Date.parse(t.completed_at ?? t.updated_at),
        sourceIds: t.source_message_ids ?? t.attachments.map((e) => e.message_id),
      }
    }
    let tV = Symbol("activityStart")
    function tZ(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        h,
        f,
        g,
        p = (0, i.c)(84),
        { fileContext: x, topic: y, query: b, jumpToLatest: j, onJump: _, initialLimit: k } = e,
        {
          data: A,
          isPending: N,
          isError: S,
          isFetching: I,
          refetch: C,
          hasNextPage: E,
          fetchNextPage: F,
          isFetchingNextPage: R,
          isFetchedAfterMount: D,
        } = b,
        [P, U] = (0, v.useState)(null),
        L = A?.hasVisibleMessages ? _ : void 0
      p[0] !== A?.items ? ((t = A?.items ?? []), (p[0] = A?.items), (p[1] = t)) : (t = p[1])
      let B = t,
        { key: O } = (0, M.zy)(),
        G = (0, v.useId)()
      p[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = { id: null }), (p[2] = a)) : (a = p[2])
      let [$, q] = (0, v.useState)(a),
        { id: K, initialJump: H } = $,
        V = B[0]
      ;(null == K && j && L && D && !S && V && q({ id: V.id, initialJump: { ...tH(y, V), revealOnNavigationKey: O } }),
        p[3] !== L
          ? ((l = (e) => {
              L?.(e)
            }),
            (p[3] = L),
            (p[4] = l))
          : (l = p[4]))
      let Z = (0, v.useEffectEvent)(l)
      ;(p[5] !== H || p[6] !== Z
        ? ((s = () => {
            H && Z(H)
          }),
          (p[5] = H),
          (p[6] = Z),
          (p[7] = s))
        : (s = p[7]),
        p[8] !== H ? ((r = [H]), (p[8] = H), (p[9] = r)) : (r = p[9]),
        (0, v.useEffect)(s, r))
      let W = P ?? k ?? B.length
      if (
        p[10] !== A ||
        p[11] !== F ||
        p[12] !== x ||
        p[13] !== E ||
        p[14] !== k ||
        p[15] !== S ||
        p[16] !== I ||
        p[17] !== R ||
        p[18] !== N ||
        p[19] !== W ||
        p[20] !== B ||
        p[21] !== L ||
        p[22] !== C ||
        p[23] !== K ||
        p[24] !== G ||
        p[25] !== y
      ) {
        let e, t, a, i, l, s, r, f, g
        p[32] !== W ? ((e = (e, t) => t < W || "needs_attention" === e.status), (p[32] = W), (p[33] = e)) : (e = p[33])
        let b = B.filter(e).reverse(),
          v = b.length < B.length
        p[34] !== F || p[35] !== E || p[36] !== k || p[37] !== W || p[38] !== B
          ? ((t = async function () {
              if (null == k) return void (await F())
              let e = Math.min(W, B.length),
                t = e + 5
              for (let a = e; a < t && a < B.length; a++) B[a]?.status === "needs_attention" && t++
              if ((U(t), !(B.length >= t) && E))
                for (let e = 0; e < 5; e++) {
                  let e = await F()
                  if (e.isError || !e.hasNextPage || (e.data?.items.length ?? 0) >= t) break
                }
            }),
            (p[34] = F),
            (p[35] = E),
            (p[36] = k),
            (p[37] = W),
            (p[38] = B),
            (p[39] = t))
          : (t = p[39])
        let j = t
        ;(p[40] !== S || p[41] !== I || p[42] !== C
          ? ((c = S && (0, n.jsx)(ea.oi, { isRetrying: I, onRetry: () => void C() })),
            (p[40] = S),
            (p[41] = I),
            (p[42] = C),
            (p[43] = c))
          : (c = p[43]),
          p[44] !== N ? ((d = N && (0, n.jsx)(ea.Ib, {})), (p[44] = N), (p[45] = d)) : (d = p[45]),
          (u = "flex flex-col"),
          p[46] !== A || p[47] !== L || p[48] !== K || p[49] !== G || p[50] !== y.created_at
            ? ((a =
                A &&
                L &&
                (0, n.jsx)(tQ, {
                  titleId: G,
                  selected: K === tV,
                  onJump: () => {
                    ;(q({ id: tV }), L({ opening: !0, at: Date.parse(y.created_at), sourceIds: [] }))
                  },
                })),
              (p[46] = A),
              (p[47] = L),
              (p[48] = K),
              (p[49] = G),
              (p[50] = y.created_at),
              (p[51] = a))
            : (a = p[51]),
          p[52] === Symbol.for("react.memo_cache_sentinel") ? ((i = (0, n.jsx)(z.hEG, {})), (p[52] = i)) : (i = p[52]))
        let _ = (b.length > 0 || E) && (0, n.jsx)("div", { className: "w-px flex-1 bg-border" })
        p[53] !== _
          ? ((l = (0, n.jsxs)("div", {
              className: "flex w-5 shrink-0 flex-col items-center gap-1",
              "aria-hidden": !0,
              children: [i, _],
            })),
            (p[53] = _),
            (p[54] = l))
          : (l = p[54])
        let M = A?.originSlackPermalink
        ;(p[55] !== M || p[56] !== y
          ? ((s = (0, n.jsx)(tX, { topic: y, slackPermalink: M })), (p[55] = M), (p[56] = y), (p[57] = s))
          : (s = p[57]),
          p[58] !== G || p[59] !== s
            ? ((r = (0, n.jsx)("span", { id: G, className: "text-sm leading-5", children: s })),
              (p[58] = G),
              (p[59] = s),
              (p[60] = r))
            : (r = p[60]),
          p[61] !== y.created_at
            ? ((f = (0, n.jsx)(t0, { timestamp: y.created_at })), (p[61] = y.created_at), (p[62] = f))
            : (f = p[62]),
          p[63] !== r || p[64] !== f
            ? ((g = (0, n.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col gap-1 pb-4", children: [r, f] })),
              (p[63] = r),
              (p[64] = f),
              (p[65] = g))
            : (g = p[65]),
          p[66] !== a || p[67] !== l || p[68] !== g
            ? ((m = (0, n.jsxs)("li", { className: "relative isolate flex gap-3", children: [a, l, g] })),
              (p[66] = a),
              (p[67] = l),
              (p[68] = g),
              (p[69] = m))
            : (m = p[69]),
          p[70] !== v || p[71] !== E || p[72] !== R || p[73] !== j
            ? ((h =
                (v || E) &&
                (0, n.jsxs)("li", {
                  className: "flex gap-3",
                  children: [
                    (0, n.jsx)("div", {
                      className: "flex w-5 shrink-0 justify-center",
                      "aria-hidden": !0,
                      children: (0, n.jsx)("div", { className: "w-px bg-border" }),
                    }),
                    (0, n.jsx)("div", {
                      className: "pb-4",
                      children: (0, n.jsx)(T.$, {
                        color: "ghost",
                        disabled: R,
                        loading: R,
                        onClick: () => void j(),
                        children: (0, n.jsx)(w.A, {
                          id: "orbit.activity.items.earlier",
                          defaultMessage: "Show earlier updates",
                        }),
                      }),
                    }),
                  ],
                })),
              (p[70] = v),
              (p[71] = E),
              (p[72] = R),
              (p[73] = j),
              (p[74] = h))
            : (h = p[74]),
          (o = b.map((e, t) =>
            (0, n.jsx)(
              tJ,
              {
                fileContext: x,
                item: e,
                previousItem: b[t - 1],
                last: t === b.length - 1,
                selected: K === e.id,
                onJump:
                  L &&
                  (() => {
                    ;(q({ id: e.id }), L(tH(y, e)))
                  }),
              },
              e.id,
            ),
          )),
          (p[10] = A),
          (p[11] = F),
          (p[12] = x),
          (p[13] = E),
          (p[14] = k),
          (p[15] = S),
          (p[16] = I),
          (p[17] = R),
          (p[18] = N),
          (p[19] = W),
          (p[20] = B),
          (p[21] = L),
          (p[22] = C),
          (p[23] = K),
          (p[24] = G),
          (p[25] = y),
          (p[26] = o),
          (p[27] = c),
          (p[28] = d),
          (p[29] = u),
          (p[30] = m),
          (p[31] = h))
      } else ((o = p[26]), (c = p[27]), (d = p[28]), (u = p[29]), (m = p[30]), (h = p[31]))
      return (
        p[75] !== o || p[76] !== u || p[77] !== m || p[78] !== h
          ? ((f = (0, n.jsxs)("ol", { className: u, children: [m, h, o] })),
            (p[75] = o),
            (p[76] = u),
            (p[77] = m),
            (p[78] = h),
            (p[79] = f))
          : (f = p[79]),
        p[80] !== c || p[81] !== d || p[82] !== f
          ? ((g = (0, n.jsxs)(n.Fragment, { children: [c, d, f] })), (p[80] = c), (p[81] = d), (p[82] = f), (p[83] = g))
          : (g = p[83]),
        g
      )
    }
    function tW(e) {
      let t,
        a,
        l,
        s = (0, i.c)(15),
        { report: r, onOpened: o, layout: c } = e,
        d = void 0 === c ? "panel" : c,
        u = (0, y.gh)(W.GD)
      if ("loading" === r.state) {
        let e
        return (
          s[0] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, n.jsx)(et.k, {})), (s[0] = e)) : (e = s[0]),
          e
        )
      }
      let { page: m } = r,
        h = m.title ?? ""
      ;(s[1] !== d || s[2] !== o || s[3] !== m.page_id || s[4] !== m.title || s[5] !== u
        ? ((t = (e) => {
            let { icon: t, title: a } = e
            return (0, n.jsx)(U.fy, {
              density: "row",
              isSelected: !1,
              showDivider: !1,
              centerContent: !0,
              icon: "timeline" === d ? (0, n.jsx)("span", { className: "flex pe-1", children: t }) : t,
              title: a,
              secondLine: (0, n.jsx)(w.A, {
                id: "orbit.activity.detail.reportFile",
                defaultMessage: "Activity report",
              }),
              onSelect: () => {
                let e =
                    "timeline" === d ? (0, K.getOpenSpacePageTab)(u, u.get(H.DO), m.page_id)?.contentInstance : void 0,
                  { opened: t, tab: a } = (0, K.openSpacePageSidePanelTab)(u, m.page_id, {
                    openSource: "task_outputs",
                    title: m.title,
                    allowDuringThreadCreation: !0,
                  })
                t && o?.(a.contentInstance, e)
              },
            })
          }),
          (s[1] = d),
          (s[2] = o),
          (s[3] = m.page_id),
          (s[4] = m.title),
          (s[5] = u),
          (s[6] = t))
        : (t = s[6]),
        s[7] !== m.document_type || s[8] !== m.page_id || s[9] !== h || s[10] !== t
          ? ((a = (0, n.jsx)(V.s, {
              pageId: m.page_id,
              title: h,
              documentType: m.document_type,
              iconSize: 20,
              children: t,
            })),
            (s[7] = m.document_type),
            (s[8] = m.page_id),
            (s[9] = h),
            (s[10] = t),
            (s[11] = a))
          : (a = s[11]))
      let f = a
      return (
        s[12] !== f || s[13] !== d
          ? ((l =
              "timeline" === d
                ? (0, n.jsx)("div", { className: "-mx-[var(--padding-row-cell-x,var(--padding-row-x))]", children: f })
                : f),
            (s[12] = f),
            (s[13] = d),
            (s[14] = l))
          : (l = s[14]),
        l
      )
    }
    function tY(e) {
      e?.scrollIntoView({ block: "nearest" })
    }
    function tQ(e) {
      let t,
        a,
        l = (0, i.c)(7),
        { titleId: s, statusId: r, selected: o, onJump: c } = e
      return (
        l[0] !== o ? ((t = o && { ref: tY, "aria-current": "step" }), (l[0] = o), (l[1] = t)) : (t = l[1]),
        l[2] !== c || l[3] !== r || l[4] !== t || l[5] !== s
          ? ((a = (0, n.jsx)("button", {
              type: "button",
              "data-activity-chat-trigger": "",
              ...t,
              "aria-labelledby": s,
              "aria-describedby": r,
              onClick: c,
              className:
                "absolute -inset-x-2 -top-2 bottom-2 z-1 cursor-interaction rounded-md hover:bg-text/5 focus-visible:outline-ring aria-[current=step]:bg-text/10",
            })),
            (l[2] = c),
            (l[3] = r),
            (l[4] = t),
            (l[5] = s),
            (l[6] = a))
          : (a = l[6]),
        a
      )
    }
    function tJ(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        f,
        p,
        x = (0, i.c)(39),
        { fileContext: y, item: b, previousItem: j, last: _, selected: k, onJump: M } = e,
        A = (0, v.useId)(),
        N = (0, v.useId)(),
        S = "status" in b ? b : null,
        I = M && "isolate [&_a]:relative [&_a]:z-10"
      return (
        x[0] !== I
          ? ((t = (0, g.A)("relative flex gap-3", "progressText-jLW810", I)), (x[0] = I), (x[1] = t))
          : (t = x[1]),
        x[2] !== M || x[3] !== k || x[4] !== N || x[5] !== A
          ? ((a = M && (0, n.jsx)(tQ, { titleId: A, statusId: N, selected: k, onJump: M })),
            (x[2] = M),
            (x[3] = k),
            (x[4] = N),
            (x[5] = A),
            (x[6] = a))
          : (a = x[6]),
        x[7] !== S ? ((l = S ? ty[S.status] : (0, n.jsx)(R.I, { asset: h })), (x[7] = S), (x[8] = l)) : (l = x[8]),
        x[9] !== l
          ? ((s = (0, n.jsx)("span", { className: "flex h-5 items-center", children: l })), (x[9] = l), (x[10] = s))
          : (s = x[10]),
        x[11] !== _
          ? ((r = !_ && (0, n.jsx)("div", { className: "w-px flex-1 bg-border" })), (x[11] = _), (x[12] = r))
          : (r = x[12]),
        x[13] !== s || x[14] !== r
          ? ((o = (0, n.jsxs)("div", {
              className: "flex w-5 shrink-0 flex-col items-center gap-1",
              "aria-hidden": !0,
              children: [s, r],
            })),
            (x[13] = s),
            (x[14] = r),
            (x[15] = o))
          : (o = x[15]),
        x[16] !== b.title || x[17] !== S
          ? ((c = S ? (0, n.jsx)(t1, { text: b.title }) : b.title), (x[16] = b.title), (x[17] = S), (x[18] = c))
          : (c = x[18]),
        x[19] !== c || x[20] !== A
          ? ((d = (0, n.jsx)("div", {
              id: A,
              role: "heading",
              "aria-level": 4,
              className: "text-sm leading-5",
              children: c,
            })),
            (x[19] = c),
            (x[20] = A),
            (x[21] = d))
          : (d = x[21]),
        x[22] !== b.description || x[23] !== S
          ? ((u =
              b.description &&
              (0, n.jsx)("div", {
                className: "text-xs leading-4.5 text-tertiary",
                children: S ? (0, n.jsx)(t1, { text: b.description }) : b.description,
              })),
            (x[22] = b.description),
            (x[23] = S),
            (x[24] = u))
          : (u = x[24]),
        x[25] !== y || x[26] !== j?.updated_at || x[27] !== N || x[28] !== S
          ? ((m =
              S &&
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsx)(t0, { timestamp: S.updated_at, previousTimestamp: j?.updated_at }),
                  (0, n.jsx)("span", {
                    id: N,
                    className: "sr-only",
                    children: (0, n.jsx)(w.A, {
                      id: "orbit.activity.items.progressStatus",
                      defaultMessage:
                        "{status, select, upcoming {Upcoming} in_progress {In progress} complete {Completed} cancelled {Cancelled} needs_attention {Needs attention} failed {Failed} other {Activity}}",
                      values: { status: S.status },
                    }),
                  }),
                  S.attachments.length > 0 && (0, n.jsx)(eP, { attachments: S.attachments, context: y }),
                ],
              })),
            (x[25] = y),
            (x[26] = j?.updated_at),
            (x[27] = N),
            (x[28] = S),
            (x[29] = m))
          : (m = x[29]),
        x[30] !== u || x[31] !== m || x[32] !== d
          ? ((f = (0, n.jsxs)("div", { className: "flex min-w-0 flex-1 flex-col gap-1 pb-4", children: [d, u, m] })),
            (x[30] = u),
            (x[31] = m),
            (x[32] = d),
            (x[33] = f))
          : (f = x[33]),
        x[34] !== f || x[35] !== t || x[36] !== a || x[37] !== o
          ? ((p = (0, n.jsxs)("li", { className: t, children: [a, o, f] })),
            (x[34] = f),
            (x[35] = t),
            (x[36] = a),
            (x[37] = o),
            (x[38] = p))
          : (p = x[38]),
        p
      )
    }
    function tX(e) {
      let t,
        a = (0, i.c)(4),
        { topic: l, slackPermalink: s } = e
      if (null != l.automation_id) {
        let e
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(w.A, {
                id: "orbit.activity.items.scheduledCreated",
                defaultMessage: "Scheduled task created",
              })),
              (a[0] = e))
            : (e = a[0]),
          e
        )
      }
      if (s && eJ(s)) {
        let e
        return (
          a[1] !== s
            ? ((e = (0, n.jsx)(w.A, {
                id: "orbit.activity.items.startedFromSlack",
                defaultMessage: "Task started <link>from Slack</link>",
                values: {
                  link: (e) =>
                    (0, n.jsxs)(F.G, {
                      href: s,
                      initiator: "external_link",
                      appearance: "inherit",
                      underline: "always",
                      className: "inline-flex items-center gap-1",
                      children: [e, (0, n.jsx)(R.I, { asset: f.l, "aria-hidden": !0 })],
                    }),
                },
              })),
              (a[1] = s),
              (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      return (
        a[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(w.A, { id: "orbit.activity.items.started", defaultMessage: "Task started" })), (a[3] = t))
          : (t = a[3]),
        t
      )
    }
    function t0(e) {
      let t,
        a,
        l = (0, i.c)(7),
        { timestamp: s, previousTimestamp: r } = e,
        o = (0, _.A)(),
        c = null == r || o.formatDate(s) !== o.formatDate(r),
        d = c ? "short" : void 0,
        u = c ? "numeric" : void 0
      return (
        l[0] !== d || l[1] !== u || l[2] !== s
          ? ((t = (0, n.jsx)(k.XU, { value: s, month: d, day: u, hour: "numeric", minute: "2-digit" })),
            (l[0] = d),
            (l[1] = u),
            (l[2] = s),
            (l[3] = t))
          : (t = l[3]),
        l[4] !== t || l[5] !== s
          ? ((a = (0, n.jsx)("time", { className: "text-xs text-tertiary", dateTime: s, children: t })),
            (l[4] = t),
            (l[5] = s),
            (l[6] = a))
          : (a = l[6]),
        a
      )
    }
    function t1(e) {
      let t,
        a,
        l,
        s = (0, i.c)(5),
        { text: r } = e
      return (
        s[0] !== r ? ((t = (0, q.oY)(r, void 0)), (s[0] = r), (s[1] = t)) : (t = s[1]),
        s[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = { kind: "inherit", tone: "inherit" }), (s[2] = a))
          : (a = s[2]),
        s[3] !== t
          ? ((l = (0, n.jsx)(G.T, { tokens: t, components: tx, externalResourcePolicy: "restricted", textStyle: a })),
            (s[3] = t),
            (s[4] = l))
          : (l = s[4]),
        l
      )
    }
    function t2(e) {
      let t,
        a = (0, i.c)(2),
        { status: l } = e
      return (
        a[0] !== l
          ? ((t = (0, n.jsx)(w.A, {
              id: "orbit.activity.topics.displayStatusV2",
              defaultMessage:
                "{status, select, in_progress {Tracking} complete {Completed} needs_attention {Needs input} failed {Failed} other {Activity}}",
              values: { status: l },
            })),
            (a[0] = l),
            (a[1] = t))
          : (t = a[1]),
        t
      )
    }
  },
  POPM(e, t, a) {
    a.d(t, { H: () => D, o: () => z })
    var n = a("alUj"),
      i = a("niyd"),
      l = a("yM0k"),
      s = a("DcsM")
    let r = (0, a("xvF4").a)({
      name: "slack-color-logo-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        visualBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
      },
      paint: {
        kind: "multicolor",
        layers: [
          {
            role: "fixed",
            color: "#E01E5A",
            bounds: { x: 2.265137, y: 12.527832, width: 9.214844, height: 9.222168 },
            wideGamut: "color(display-p3 0.8784 0.1176 0.3529)",
          },
          {
            role: "fixed",
            color: "#36C5F0",
            bounds: { x: 2.25, y: 2.25, width: 9.230469, height: 9.237793 },
            wideGamut: "color(display-p3 0.2118 0.7725 0.9412)",
          },
          {
            role: "fixed",
            color: "#2EB67D",
            bounds: { x: 12.519531, y: 2.25, width: 9.214844, height: 9.237793 },
            wideGamut: "color(display-p3 0.1804 0.7137 0.4902)",
          },
          {
            role: "fixed",
            color: "#ECB22E",
            bounds: { x: 12.519531, y: 12.527832, width: 9.230469, height: 9.222168 },
            wideGamut: "color(display-p3 0.9255 0.6980 0.1804)",
          },
        ],
      },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        center: { x: 12, y: 12 },
        insets: { top: 2.25, right: 2.25, bottom: 2.25, left: 2.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6.35625 14.56875c0 1.14375-0.91875 2.0625-2.04375 2.0625-1.125 0-2.04375-0.91875-2.04375-2.0625 0-1.125 0.91875-2.04375 2.04375-2.04375h2.04375v2.04375zM7.3875 14.56875c0-1.125 0.91875-2.04375 2.04375-2.04375 1.125 0 2.04375 0.91875 2.04375 2.04375v5.1375c0 1.125-0.91875 2.04375-2.04375 2.04375-1.125 0-2.04375-0.91875-2.04375-2.04375v-5.1375z" fill="#E01E5A"/> <path d="M9.43125 6.35625c-1.125 0-2.04375-0.91875-2.04375-2.0625 0-1.125 0.91875-2.04375 2.04375-2.04375 1.125 0 2.04375 0.91875 2.04375 2.04375v2.0625h-2.04375zM9.43125 7.3875c1.125 0 2.04375 0.91875 2.04375 2.04375 0 1.14375-0.91875 2.0625-2.04375 2.0625h-5.1375c-1.125 0-2.04375-0.91875-2.04375-2.0625 0-1.125 0.91875-2.04375 2.04375-2.04375h5.1375z" fill="#36C5F0"/> <path d="M17.64375 9.43125c0-1.125 0.91875-2.04375 2.04375-2.04375 1.125 0 2.04375 0.91875 2.04375 2.04375 0 1.14375-0.91875 2.0625-2.04375 2.0625h-2.04375v-2.0625zM16.6125 9.43125c0 1.14375-0.91875 2.0625-2.04375 2.0625-1.125 0-2.04375-0.91875-2.04375-2.0625v-5.1375c0-1.125 0.91875-2.04375 2.04375-2.04375 1.125 0 2.04375 0.91875 2.04375 2.04375v5.1375z" fill="#2EB67D"/> <path d="M14.56875 17.64375c1.125 0 2.04375 0.91875 2.04375 2.0625 0 1.125-0.91875 2.04375-2.04375 2.04375-1.125 0-2.04375-0.91875-2.04375-2.04375v-2.0625h2.04375zM14.56875 16.63125c-1.125 0-2.04375-0.91875-2.04375-2.0625 0-1.125 0.91875-2.04375 2.04375-2.04375h5.1375c1.125 0 2.04375 0.91875 2.04375 2.04375 0 1.14375-0.91875 2.0625-2.04375 2.0625h-5.1375z" fill="#ECB22E"/>',
      ],
    })
    var o = a("wBBm"),
      c = a("on57"),
      d = a("SZCv"),
      u = a.n(d),
      m = a("AApV"),
      h = a("VsZQ"),
      f = a("Uokk"),
      g = a("taVj"),
      p = a("cOBD"),
      x = a("TZBk"),
      y = a("vHop"),
      b = a("p2tp"),
      v = a("jNb5"),
      j = a("TzXS"),
      _ = a("WOfK"),
      w = a("AOHi"),
      k = a("FvYa"),
      M = a("ygO2"),
      A = a("MrQ5"),
      N = a("HOLv"),
      S = a("bVeK"),
      I = a("zLIa"),
      C = a("KIKs"),
      T = a("eShZ"),
      E = a("xdYK"),
      F = a("yFyI"),
      R = a("krEH")
    function z(e) {
      let t,
        a,
        l,
        s,
        r,
        c,
        d,
        u,
        g,
        p,
        x,
        y,
        b,
        v,
        j = (0, i.c)(65),
        { kind: w, onSave: k, queueSlackSetup: A, onBack: N } = e,
        I = (0, h.A)()
      j[0] !== w
        ? ((t = () =>
            "slack" === w
              ? { kind: w, channelId: "", instructions: "" }
              : { kind: w, repeat: "daily", time: "09:00", instructions: "" }),
          (j[0] = w),
          (j[1] = t))
        : (t = j[1])
      let [C, T] = (0, m.useState)(t),
        [F, R] = (0, m.useState)(!1),
        z = (0, m.useRef)(!1),
        D = (0, m.useRef)(null),
        P = (0, m.useRef)(null),
        U = (0, m.useId)(),
        L = "slack" === C.kind ? A : void 0
      j[2] !== L || j[3] !== C.channelId || j[4] !== C.kind
        ? ((a = "slack" !== C.kind || L ? null : Z(C.channelId)),
          (j[2] = L),
          (j[3] = C.channelId),
          (j[4] = C.kind),
          (j[5] = a))
        : (a = j[5])
      let B = a
      j[6] !== L || j[7] !== k
        ? ((l = {
            mutationFn: async (e) => {
              if ("slack" === e.kind && L) {
                if (!L(e.channelId, e.instructions)) throw Error("Chat setup message could not be queued")
                return
              }
              await k(e)
            },
            networkMode: "always",
          }),
          (j[6] = L),
          (j[7] = k),
          (j[8] = l))
        : (l = j[8])
      let { mutate: O, isPending: G, error: H, reset: W } = (0, o.n)(l)
      j[9] !== L || j[10] !== C.channelId || j[11] !== C.kind || j[12] !== B
        ? ((s = "slack" === C.kind && (L ? "" === C.channelId.trim() : null == B)),
          (j[9] = L),
          (j[10] = C.channelId),
          (j[11] = C.kind),
          (j[12] = B),
          (j[13] = s))
        : (s = j[13])
      let Y = s
      j[14] !== C.instructions ? ((r = C.instructions.trim()), (j[14] = C.instructions), (j[15] = r)) : (r = j[15])
      let Q = 0 === r.length
      j[16] !== L ||
      j[17] !== C ||
      j[18] !== Y ||
      j[19] !== Q ||
      j[20] !== O ||
      j[21] !== N ||
      j[22] !== W ||
      j[23] !== B
        ? ((c = function () {
            if (!z.current) {
              if (Y || Q) {
                ;(R(!0), W(), (Y ? D : P).current?.focus())
                return
              }
              ;((z.current = !0),
                R(!1),
                O("slack" === C.kind && null != B ? { ...C, channelId: B } : C, {
                  onSuccess: L ? void 0 : N,
                  onSettled: () => {
                    z.current = !1
                  },
                }))
            }
          }),
          (j[16] = L),
          (j[17] = C),
          (j[18] = Y),
          (j[19] = Q),
          (j[20] = O),
          (j[21] = N),
          (j[22] = W),
          (j[23] = B),
          (j[24] = c))
        : (c = j[24])
      let J = c,
        X = null != L
      j[25] !== L || j[26] !== C || j[27] !== U || j[28] !== I || j[29] !== Y || j[30] !== F
        ? ((d =
            "slack" === C.kind &&
            (0, n.jsx)(q, {
              children: (0, n.jsx)(_.HA, {
                kind: "slack",
                ariaLabel: I.formatMessage({
                  id: "dotIsland.automationEditor.slack.searchChannels",
                  defaultMessage: "Search channels",
                }),
                placeholder: L
                  ? I.formatMessage({
                      id: "dotIsland.automationEditor.slack.chatChannelInput",
                      defaultMessage: "Enter a channel name, link, or ID",
                    })
                  : I.formatMessage({
                      id: "dotIsland.automationEditor.slack.searchOrPaste",
                      defaultMessage: "Search channels or paste a link or ID",
                    }),
                value: C.channelId,
                onChange: (e) => T({ ...C, channelId: e }),
                getTypedValueMode: (e) => {
                  let t = Z(e)
                  return null != t && (0, E.AY)(e) ? "only" : L || null != t ? "fallback" : void 0
                },
                renderTrigger: (e) =>
                  (0, n.jsxs)(M.$, {
                    ref: D,
                    type: "button",
                    color: "secondary",
                    size: "inputControl",
                    className: "w-full min-w-0 justify-between gap-2",
                    "aria-invalid": (F && Y) || void 0,
                    "aria-describedby": F && Y ? U : void 0,
                    children: [
                      (0, n.jsx)("span", { className: "min-w-0 truncate text-start", children: e }),
                      (0, n.jsx)(S.HIf, {}),
                    ],
                  }),
              }),
            })),
          (j[25] = L),
          (j[26] = C),
          (j[27] = U),
          (j[28] = I),
          (j[29] = Y),
          (j[30] = F),
          (j[31] = d))
        : (d = j[31])
      let ee = (F && Q) || void 0,
        et = F && !Y && Q ? U : void 0,
        ea = C.instructions
      return (
        j[32] !== I || j[33] !== w
          ? ((u = I.formatMessage(
              {
                id: "dotIsland.automationEditor.instructions.placeholder",
                defaultMessage:
                  "{kind, select, slack {What should your {dot} monitor for and do?} other {What should your {dot} do?}}",
              },
              { kind: w, dot: "dot" },
            )),
            (j[32] = I),
            (j[33] = w),
            (j[34] = u))
          : (u = j[34]),
        j[35] !== C
          ? ((g = (e) => T({ ...C, instructions: e.currentTarget.value })), (j[35] = C), (j[36] = g))
          : (g = j[36]),
        j[37] !== C.instructions || j[38] !== et || j[39] !== u || j[40] !== g || j[41] !== ee
          ? ((p = (0, n.jsx)(K, {
              ref: P,
              "aria-required": "true",
              "aria-invalid": ee,
              "aria-describedby": et,
              value: ea,
              placeholder: u,
              onChange: g,
            })),
            (j[37] = C.instructions),
            (j[38] = et),
            (j[39] = u),
            (j[40] = g),
            (j[41] = ee),
            (j[42] = p))
          : (p = j[42]),
        j[43] !== C
          ? ((x = "scheduled" === C.kind && (0, n.jsx)(V, { draft: C, onChange: (e) => T({ ...C, ...e }) })),
            (j[43] = C),
            (j[44] = x))
          : (x = j[44]),
        j[45] !== L || j[46] !== U || j[47] !== Y || j[48] !== Q || j[49] !== F
          ? ((y =
              F &&
              (Y || Q) &&
              (0, n.jsxs)("p", {
                id: U,
                role: "alert",
                className: "text-sm text-danger",
                children: [
                  Y &&
                    L &&
                    (0, n.jsx)(f.A, {
                      id: "dotIsland.automationEditor.slack.missingChatChannel",
                      defaultMessage: "Enter a channel",
                    }),
                  Y &&
                    !L &&
                    (0, n.jsx)(f.A, {
                      id: "dotIsland.automationEditor.invalidChannel",
                      defaultMessage: "Select a Slack channel or enter a channel link or ID",
                    }),
                  !Y &&
                    (0, n.jsx)(f.A, {
                      id: "dotIsland.automationEditor.missingInstructions",
                      defaultMessage: "Enter instructions",
                    }),
                ],
              })),
            (j[45] = L),
            (j[46] = U),
            (j[47] = Y),
            (j[48] = Q),
            (j[49] = F),
            (j[50] = y))
          : (y = j[50]),
        j[51] !== G || j[52] !== p || j[53] !== x || j[54] !== y || j[55] !== d
          ? ((b = (0, n.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-4",
              disabled: G,
              children: [d, p, x, y],
            })),
            (j[51] = G),
            (j[52] = p),
            (j[53] = x),
            (j[54] = y),
            (j[55] = d),
            (j[56] = b))
          : (b = j[56]),
        j[57] !== H || j[58] !== G || j[59] !== w || j[60] !== N || j[61] !== J || j[62] !== b || j[63] !== X
          ? ((v = (0, n.jsx)($, { kind: w, onBack: N, onSubmit: J, busy: G, setupInChat: X, error: H, children: b })),
            (j[57] = H),
            (j[58] = G),
            (j[59] = w),
            (j[60] = N),
            (j[61] = J),
            (j[62] = b),
            (j[63] = X),
            (j[64] = v))
          : (v = j[64]),
        v
      )
    }
    function D(e) {
      let t,
        a,
        l,
        s,
        c,
        d,
        p,
        x,
        v,
        j,
        _,
        w,
        A,
        I,
        C,
        T,
        E,
        F,
        z,
        D,
        L,
        O,
        G = (0, i.c)(102),
        { fromActivity: q, item: Z, onBack: W, onDelete: Y, onSave: Q } = e,
        J = void 0 !== q && q,
        X = (0, h.A)(),
        { automation: ee } = Z,
        [et] = (0, m.useState)(ee),
        ea = ee.webhook_triggers?.[0]
      G[0] !== ee ? ((t = (0, R.JE)(ee)), (G[0] = ee), (G[1] = t)) : (t = G[1])
      let en = t,
        ei = "condition_watch" === ee.timing_mode || null != ea,
        el = ei && null == ea,
        es = ei ? null : (0, R.T0)(et),
        { canManage: er, canDelete: eo } = (0, y.RQ)(ee)
      G[2] !== ee ? ((a = (0, y.Xr)(ee)), (G[2] = ee), (G[3] = a)) : (a = G[3])
      let ec = a,
        ed = er && "completed" !== ec,
        eu = !J && null != Y && eo,
        em = ei ? "monitor" : "scheduled",
        eh = en ? (0, R.Yk)(ea, er) : [],
        [ef, eg] = (0, m.useState)(null),
        [ep, ex] = (0, m.useState)(null),
        ey = ef ?? et.prompt,
        eb = ep ?? es,
        ev = {}
      if (null != ef && ey.trim() !== et.prompt.trim()) {
        let e
        ;(G[4] !== ey ? ((e = ey.trim()), (G[4] = ey), (G[5] = e)) : (e = G[5]), (ev.instructions = e))
      }
      es && ep && !u()(ep, es) && (ev.schedule = ep)
      let ej = null != ev.instructions || null != ev.schedule,
        [e_, ew] = (0, m.useState)(!1),
        ek = (0, m.useRef)(null)
      ;(G[6] !== Y ? ((l = () => Promise.resolve(Y?.())), (G[6] = Y), (G[7] = l)) : (l = G[7]),
        G[8] !== ew ? ((s = () => ew(!1)), (G[8] = ew), (G[9] = s)) : (s = G[9]),
        G[10] !== l || G[11] !== s
          ? ((c = { mutationFn: l, networkMode: "always", onSettled: s }), (G[10] = l), (G[11] = s), (G[12] = c))
          : (c = G[12]))
      let eM = (0, o.n)(c)
      G[13] !== Q || G[14] !== et
        ? ((d = { mutationFn: (e) => Promise.resolve(Q(e, et)), networkMode: "always" }),
          (G[13] = Q),
          (G[14] = et),
          (G[15] = d))
        : (d = G[15])
      let { mutate: eA, isPending: eN, error: eS } = (0, o.n)(d),
        eI = eN || eM.isPending
      if (el) {
        let e, t
        ;(G[16] !== X
          ? ((e = X.formatMessage({ id: "dotIsland.automationDetails.monitor", defaultMessage: "Monitor" })),
            (G[16] = X),
            (G[17] = e))
          : (e = G[17]),
          (p = e),
          G[18] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, n.jsx)(S.o1J, {})), (G[18] = t)) : (t = G[18]),
          (x = t))
      } else if (ea && !en) {
        let e, t
        ;(G[19] !== Z ? ((e = (0, y.OK)(Z)), (G[19] = Z), (G[20] = e)) : (e = G[20]),
          (p = e),
          G[21] !== ea.connector_type || G[22] !== ea.presentation?.icon_url || G[23] !== ea.webhook_name
            ? ((t =
                "slack" === ea.connector_type && "message" === ea.webhook_name
                  ? (0, n.jsx)(N.I, { asset: r })
                  : (0, n.jsx)(k.R, {
                      knownAppId: ea.connector_type,
                      logoUrl: ea.presentation?.icon_url,
                      fallback: (0, n.jsx)(S.o1J, {}),
                      alt: "",
                      size: 20,
                    })),
              (G[21] = ea.connector_type),
              (G[22] = ea.presentation?.icon_url),
              (G[23] = ea.webhook_name),
              (G[24] = t))
            : (t = G[24]),
          (x = t))
      }
      let eC = en ? "slack" : "scheduled"
      ;(G[25] !== J || G[26] !== Z || G[27] !== p
        ? ((v = J ? (0, y.OK)(Z) : p), (G[25] = J), (G[26] = Z), (G[27] = p), (G[28] = v))
        : (v = G[28]),
        G[29] !== J || G[30] !== Z || G[31] !== ei
          ? ((j = J ? (0, n.jsx)(B, { item: Z, monitoring: ei }) : void 0),
            (G[29] = J),
            (G[30] = Z),
            (G[31] = ei),
            (G[32] = j))
          : (j = G[32]))
      let eT = ed
        ? () => {
            ej && ey.trim() && !eI && (eM.reset(), eA(ev, { onSuccess: W }))
          }
        : void 0
      G[33] !== ej || G[34] !== ey
        ? ((_ = !ej || "" === ey.trim()), (G[33] = ej), (G[34] = ey), (G[35] = _))
        : (_ = G[35])
      let eE =
        en &&
        (0, n.jsxs)("dl", {
          className: "flex min-w-0 flex-col gap-1 px-3 text-sm",
          children: [
            J && (0, n.jsx)(U, { automation: ee }),
            (0, n.jsx)("dt", {
              className: "text-secondary select-none",
              children: (0, n.jsx)(f.A, {
                id: "dotIsland.automationDetails.channels",
                defaultMessage: "{count, plural, =0 {Channel} one {Channel} other {Channels}}",
                values: { count: eh.length },
              }),
            }),
            (0, n.jsx)("dd", {
              className: "wrap-anywhere select-text",
              children:
                eh.length > 1
                  ? (0, n.jsx)("ul", { className: "list-disc space-y-1 ps-4", children: eh.map(P) })
                  : (0, n.jsx)("bdi", {
                      children:
                        eh[0] ??
                        (0, n.jsx)(f.A, {
                          id: "dotIsland.automationDetails.channelUnavailable",
                          defaultMessage: "Channel unavailable",
                        }),
                    }),
            }),
          ],
        })
      ;(G[36] !== ee.is_enabled || G[37] !== ee.webhook_triggers || G[38] !== en || G[39] !== ea
        ? ((w =
            !en &&
            ea &&
            (0, n.jsx)(b.C, { triggers: ee.webhook_triggers, isAutomationEnabled: ee.is_enabled, variant: "form" })),
          (G[36] = ee.is_enabled),
          (G[37] = ee.webhook_triggers),
          (G[38] = en),
          (G[39] = ea),
          (G[40] = w))
        : (w = G[40]),
        G[41] !== J || G[42] !== el
          ? ((A =
              el &&
              !J &&
              (0, n.jsx)("p", {
                className: "px-3 py-2.5 text-sm text-secondary",
                children: (0, n.jsx)(f.A, {
                  id: "inbox.automations.cloud.webhook.unavailable",
                  defaultMessage: "Trigger details unavailable",
                }),
              })),
            (G[41] = J),
            (G[42] = el),
            (G[43] = A))
          : (A = G[43]))
      let eF = !ed
      ;(G[44] !== eg ? ((I = (e) => eg(e.currentTarget.value)), (G[44] = eg), (G[45] = I)) : (I = G[45]),
        G[46] !== ed || G[47] !== ey || G[48] !== eF || G[49] !== I
          ? ((C = (0, n.jsx)(K, { readOnly: eF, required: ed, value: ey, onChange: I })),
            (G[46] = ed),
            (G[47] = ey),
            (G[48] = eF),
            (G[49] = I),
            (G[50] = C))
          : (C = G[50]),
        G[51] !== ed ||
        G[52] !== X ||
        G[53] !== Z ||
        G[54] !== ei ||
        G[55] !== et ||
        G[56] !== es ||
        G[57] !== ex ||
        G[58] !== eb
          ? ((T =
              !ei &&
              (es && eb
                ? (0, n.jsx)(V, { draft: eb, onChange: ed ? ex : void 0, timeZone: et.default_timezone })
                : (0, n.jsx)(H, {
                    children: (0, n.jsx)("p", {
                      className: "px-3 py-2.5 text-sm text-secondary",
                      children: (0, R.bI)(Z, X),
                    }),
                  }))),
            (G[51] = ed),
            (G[52] = X),
            (G[53] = Z),
            (G[54] = ei),
            (G[55] = et),
            (G[56] = es),
            (G[57] = ex),
            (G[58] = eb),
            (G[59] = T))
          : (T = G[59]),
        G[60] !== em || G[61] !== eM || G[62] !== X || G[63] !== ei || G[64] !== ew || G[65] !== eu
          ? ((E =
              eu &&
              (0, n.jsx)(M.$, {
                ref: ek,
                type: "button",
                color: "danger",
                size: "actionSm",
                className: "self-start",
                "aria-label": ei
                  ? void 0
                  : X.formatMessage({
                      id: "dotIsland.automationDetails.deleteScheduleLabel",
                      defaultMessage: "Delete scheduled task",
                    }),
                onClick: () => {
                  ;(eM.reset(), ew(!0))
                },
                children: (0, n.jsx)(f.A, {
                  id: "dotIsland.automationDetails.deleteAutomation",
                  defaultMessage: "{kind, select, monitor {Delete monitor} other {Delete}}",
                  values: { kind: em },
                }),
              })),
            (G[60] = em),
            (G[61] = eM),
            (G[62] = X),
            (G[63] = ei),
            (G[64] = ew),
            (G[65] = eu),
            (G[66] = E))
          : (E = G[66]),
        G[67] !== em || G[68] !== eM.isError
          ? ((F =
              eM.isError &&
              (0, n.jsx)("p", {
                role: "alert",
                className: "text-sm text-danger",
                children: (0, n.jsx)(f.A, {
                  id: "dotIsland.automationDetails.deleteAutomationFailed",
                  defaultMessage:
                    "{kind, select, monitor {Couldn\u2019t delete the monitor. Try again.} other {Couldn\u2019t delete the scheduled task. Try again.}}",
                  values: { kind: em },
                }),
              })),
            (G[67] = em),
            (G[68] = eM.isError),
            (G[69] = F))
          : (F = G[69]),
        G[70] !== eI ||
        G[71] !== eE ||
        G[72] !== w ||
        G[73] !== A ||
        G[74] !== C ||
        G[75] !== T ||
        G[76] !== E ||
        G[77] !== F
          ? ((z = (0, n.jsxs)("fieldset", {
              className: "flex min-w-0 flex-col gap-4",
              disabled: eI,
              children: [eE, w, A, C, T, E, F],
            })),
            (G[70] = eI),
            (G[71] = eE),
            (G[72] = w),
            (G[73] = A),
            (G[74] = C),
            (G[75] = T),
            (G[76] = E),
            (G[77] = F),
            (G[78] = z))
          : (z = G[78]),
        G[79] !== $ ||
        G[80] !== eI ||
        G[81] !== eS ||
        G[82] !== x ||
        G[83] !== W ||
        G[84] !== j ||
        G[85] !== eT ||
        G[86] !== _ ||
        G[87] !== z ||
        G[88] !== eC ||
        G[89] !== v
          ? ((D = (0, n.jsx)($, {
              kind: eC,
              title: v,
              activityStatus: j,
              icon: x,
              onBack: W,
              onSubmit: eT,
              saveDisabled: _,
              busy: eI,
              error: eS,
              children: z,
            })),
            (G[79] = $),
            (G[80] = eI),
            (G[81] = eS),
            (G[82] = x),
            (G[83] = W),
            (G[84] = j),
            (G[85] = eT),
            (G[86] = _),
            (G[87] = z),
            (G[88] = eC),
            (G[89] = v),
            (G[90] = D))
          : (D = G[90]))
      let eR = D
      return (
        G[91] !== e_ ||
        G[92] !== em ||
        G[93] !== eM ||
        G[94] !== Z ||
        G[95] !== ew ||
        G[96] !== eu ||
        G[97] !== ea?.connector_type
          ? ((L =
              e_ &&
              eu &&
              (0, n.jsx)(g.o, {
                open: !0,
                kind: em,
                spacing: ea?.connector_type === "slack" ? "large" : void 0,
                name: (0, y.OK)(Z),
                isPending: eM.isPending,
                onCancel: () => ew(!1),
                onCloseAutoFocus: () => ek.current?.focus(),
                onConfirm: () => eM.mutate(),
              })),
            (G[91] = e_),
            (G[92] = em),
            (G[93] = eM),
            (G[94] = Z),
            (G[95] = ew),
            (G[96] = eu),
            (G[97] = ea?.connector_type),
            (G[98] = L))
          : (L = G[98]),
        G[99] !== eR || G[100] !== L
          ? ((O = (0, n.jsxs)(n.Fragment, { children: [eR, L] })), (G[99] = eR), (G[100] = L), (G[101] = O))
          : (O = G[101]),
        O
      )
    }
    function P(e, t) {
      return (0, n.jsx)("li", { dir: "auto", children: e }, `${t}:${e}`)
    }
    function U(e) {
      let t,
        a,
        l = (0, i.c)(5),
        { automation: s } = e
      l[0] !== s.webhook_triggers?.[0]?.presentation?.condition_rows ||
      l[1] !== s.webhook_triggers?.[0]?.presentation?.condition_rows.find
        ? ((t = s.webhook_triggers?.[0]?.presentation?.condition_rows.find(L)),
          (l[0] = s.webhook_triggers?.[0]?.presentation?.condition_rows),
          (l[1] = s.webhook_triggers?.[0]?.presentation?.condition_rows.find),
          (l[2] = t))
        : (t = l[2])
      let r = t
      return (
        l[3] !== r
          ? ((a = r
              ? (0, n.jsxs)(n.Fragment, {
                  children: [
                    (0, n.jsx)("dt", { className: "text-secondary select-none", children: r.label }),
                    (0, n.jsx)("dd", { className: "wrap-anywhere select-text", children: r.value }),
                  ],
                })
              : null),
            (l[3] = r),
            (l[4] = a))
          : (a = l[4]),
        a
      )
    }
    function L(e) {
      return "event" === e.id
    }
    function B(e) {
      let t,
        a,
        l,
        s,
        r = (0, i.c)(13),
        { item: o, monitoring: c } = e,
        { automation: d } = o
      r[0] !== d.webhook_triggers
        ? ((t = d.webhook_triggers ?? []), (r[0] = d.webhook_triggers), (r[1] = t))
        : (t = r[1])
      let u = t,
        m = c && 0 === u.length && d.schedule && "local" !== d.executor ? (0, j.j)(d) : (0, y.Xr)(d)
      if ("active" !== m) {
        let e,
          t = x.M[m]
        return (r[2] !== t ? ((e = (0, n.jsx)(f.A, { ...t })), (r[2] = t), (r[3] = e)) : (e = r[3]), e)
      }
      if (!c) {
        let e
        return (r[4] !== o ? ((e = (0, n.jsx)(G, { item: o })), (r[4] = o), (r[5] = e)) : (e = r[5]), e)
      }
      if (u.length > 0 && u.every(O)) {
        let e
        return (
          r[6] !== d
            ? ((e = (0, R.JE)(d)
                ? (0, n.jsx)(f.A, {
                    id: "inbox.automations.cloud.webhook.inactive",
                    defaultMessage: "Trigger inactive \u2014 this trigger won\u2019t start the task",
                  })
                : (0, n.jsx)(f.A, { ...x.M.active })),
              (r[6] = d),
              (r[7] = e))
            : (e = r[7]),
          e
        )
      }
      return (
        r[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, n.jsx)("span", {
              className: "text-default",
              children: (0, n.jsx)(f.A, { id: "automations.scheduled.table.monitoring", defaultMessage: "Monitoring" }),
            })),
            (r[8] = a))
          : (a = r[8]),
        r[9] !== u.length
          ? ((l =
              0 === u.length &&
              (0, n.jsx)("span", {
                className: "mt-1 block",
                children: (0, n.jsx)(f.A, {
                  id: "orbit.activity.automation.watchCondition",
                  defaultMessage: "Runs when the condition is met",
                }),
              })),
            (r[9] = u.length),
            (r[10] = l))
          : (l = r[10]),
        r[11] !== l ? ((s = (0, n.jsxs)(n.Fragment, { children: [a, l] })), (r[11] = l), (r[12] = s)) : (s = r[12]),
        s
      )
    }
    function O(e) {
      return !1 === e.is_enabled
    }
    function G(e) {
      let t,
        a,
        l = (0, i.c)(4),
        { item: s } = e,
        r = (0, h.A)(),
        o = (0, y.aZ)(s) ?? "",
        c = Date.parse(o),
        d = (0, C.Oc)(c)
      if (!Number.isFinite(c) || c <= d.getTime()) {
        let e
        return (
          l[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(f.A, { ...x.M.active })), (l[0] = e))
            : (e = l[0]),
          e
        )
      }
      let u =
        "flexible_schedule" === s.automation.timing_mode ? (0, y.KT)(o, r) : (0, v.Q)({ intl: r, timestamp: c, now: d })
      return (
        l[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)(f.A, { id: "automations.scheduled.table.nextRun", defaultMessage: "Next run" })),
            (l[1] = t))
          : (t = l[1]),
        l[2] !== u
          ? ((a = (0, n.jsxs)(n.Fragment, {
              children: [t, (0, n.jsx)("span", { className: "mt-1 block text-default select-text", children: u })],
            })),
            (l[2] = u),
            (l[3] = a))
          : (a = l[3]),
        a
      )
    }
    function $(e) {
      let t,
        a,
        l,
        o,
        d,
        u,
        g,
        p,
        x,
        y,
        b,
        v,
        j,
        _,
        k,
        A = (0, i.c)(51),
        {
          kind: I,
          title: C,
          activityStatus: E,
          icon: F,
          onBack: R,
          onSubmit: z,
          busy: D,
          saveDisabled: P,
          setupInChat: U,
          error: L,
          children: B,
        } = e,
        O = (0, h.A)(),
        G = (0, m.useId)(),
        $ = z ? "form" : "section"
      ;(A[0] !== z
        ? ((t =
            z &&
            ((e) => {
              ;(e.preventDefault(), z())
            })),
          (A[0] = z),
          (A[1] = t))
        : (t = A[1]),
        A[2] !== E || A[3] !== O
          ? ((a = E
              ? O.formatMessage({ id: "orbit.activity.automation.back", defaultMessage: "Back to Activity" })
              : O.formatMessage({ id: "dotIsland.automationEditor.back", defaultMessage: "Back to Customize" })),
            (A[2] = E),
            (A[3] = O),
            (A[4] = a))
          : (a = A[4]),
        A[5] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, n.jsx)(S.KBq, {})), (A[5] = l)) : (l = A[5]),
        A[6] !== D || A[7] !== R || A[8] !== a
          ? ((o = (0, n.jsx)(M.$, {
              type: "button",
              color: "secondary",
              size: "iconCircle",
              autoFocus: !0,
              "aria-label": a,
              onClick: R,
              disabled: D,
              children: l,
            })),
            (A[6] = D),
            (A[7] = R),
            (A[8] = a),
            (A[9] = o))
          : (o = A[9]),
        A[10] !== D || A[11] !== z || A[12] !== P || A[13] !== U
          ? ((d =
              z &&
              (0, n.jsx)(M.$, {
                type: "submit",
                color: "primary",
                size: "secondaryAction",
                loading: D,
                disabled: D || P,
                children: U
                  ? (0, n.jsx)(f.A, {
                      id: "dotIsland.automationEditor.slack.setupInChat",
                      defaultMessage: "Set up in chat",
                    })
                  : (0, n.jsx)(f.A, { id: "dotIsland.automationEditor.save", defaultMessage: "Save" }),
              })),
            (A[10] = D),
            (A[11] = z),
            (A[12] = P),
            (A[13] = U),
            (A[14] = d))
          : (d = A[14]),
        A[15] !== o || A[16] !== d
          ? ((u = (0, n.jsxs)("header", { className: "flex items-center justify-between pb-2", children: [o, d] })),
            (A[15] = o),
            (A[16] = d),
            (A[17] = u))
          : (u = A[17]))
      let q = E ? "gap-2 pb-5 text-center" : "gap-5 pb-10"
      return (
        A[18] !== q ? ((g = (0, c.A)("flex flex-col items-center", q)), (A[18] = q), (A[19] = g)) : (g = A[19]),
        A[20] !== F || A[21] !== I
          ? ((p = F ?? (0, n.jsx)(N.I, { asset: "slack" === I ? r : s.p })), (A[20] = F), (A[21] = I), (A[22] = p))
          : (p = A[22]),
        A[23] !== p
          ? ((x = (0, n.jsx)("div", {
              className:
                "flex size-11 items-center justify-center rounded-xl border border-subtle bg-text/10 shadow-sm",
              children: p,
            })),
            (A[23] = p),
            (A[24] = x))
          : (x = A[24]),
        A[25] !== I || A[26] !== C
          ? ((y =
              C ??
              ("slack" === I
                ? (0, n.jsx)(f.A, { id: "dotIsland.automationEditor.slack.title", defaultMessage: "Monitor channel" })
                : (0, n.jsx)(f.A, {
                    id: "dotIsland.automationEditor.scheduled.title",
                    defaultMessage: "Scheduled task",
                  }))),
            (A[25] = I),
            (A[26] = C),
            (A[27] = y))
          : (y = A[27]),
        A[28] !== y || A[29] !== G
          ? ((b = (0, n.jsx)("h2", { id: G, className: "text-lg font-semibold select-none", children: y })),
            (A[28] = y),
            (A[29] = G),
            (A[30] = b))
          : (b = A[30]),
        A[31] !== E
          ? ((v = E && (0, n.jsx)("p", { className: "text-sm text-secondary select-none", children: E })),
            (A[31] = E),
            (A[32] = v))
          : (v = A[32]),
        A[33] !== x || A[34] !== b || A[35] !== v || A[36] !== g
          ? ((j = (0, n.jsxs)("div", { className: g, children: [x, b, v] })),
            (A[33] = x),
            (A[34] = b),
            (A[35] = v),
            (A[36] = g),
            (A[37] = j))
          : (j = A[37]),
        A[38] !== L || A[39] !== O || A[40] !== U
          ? ((_ =
              null != L &&
              (0, n.jsx)("p", {
                role: "alert",
                className: "mt-3 text-sm text-danger",
                children: U
                  ? (0, n.jsx)(f.A, {
                      id: "dotIsland.automationEditor.slack.setupInChatFailed",
                      defaultMessage: "Couldn\u2019t send the setup request. Try again.",
                    })
                  : (function (e, t) {
                      if (t instanceof T.FetchError && "network" === t.errorKind && null == t.responseStatus)
                        return (0, w.XQ)(e)
                      let a = (0, w.LH)(t, "").trim(),
                        n =
                          a && !/^[<[{]/u.test(a)
                            ? a
                            : e.formatMessage({
                                id: "dotIsland.automationEditor.saveFailed",
                                defaultMessage: "Couldn\u2019t save the automation. Try again.",
                              })
                      return t instanceof T.FetchError && null != t.responseStatus && t.responseStatus >= 400
                        ? e.formatMessage(
                            {
                              id: "dotIsland.automationEditor.saveFailedStatus",
                              defaultMessage: "{message} (HTTP {status})",
                            },
                            { message: n, status: String(t.responseStatus) },
                          )
                        : n
                    })(O, L),
              })),
            (A[38] = L),
            (A[39] = O),
            (A[40] = U),
            (A[41] = _))
          : (_ = A[41]),
        A[42] !== $ ||
        A[43] !== D ||
        A[44] !== B ||
        A[45] !== t ||
        A[46] !== j ||
        A[47] !== _ ||
        A[48] !== u ||
        A[49] !== G
          ? ((k = (0, n.jsxs)($, {
              "aria-labelledby": G,
              "aria-busy": D,
              className: "flex min-h-0 w-full flex-1 flex-col overflow-y-auto p-4.5 wrap-anywhere text-default",
              onSubmit: t,
              children: [u, j, B, _],
            })),
            (A[42] = $),
            (A[43] = D),
            (A[44] = B),
            (A[45] = t),
            (A[46] = j),
            (A[47] = _),
            (A[48] = u),
            (A[49] = G),
            (A[50] = k))
          : (k = A[50]),
        k
      )
    }
    function q(e) {
      let t,
        a,
        l = (0, i.c)(3),
        { children: s } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)("span", {
              className: "px-3 text-sm text-secondary",
              children: (0, n.jsx)(f.A, { id: "dotIsland.automationEditor.slack.channel", defaultMessage: "Channel" }),
            })),
            (l[0] = t))
          : (t = l[0]),
        l[1] !== s
          ? ((a = (0, n.jsxs)("label", { className: "flex flex-col gap-2", children: [t, s] })), (l[1] = s), (l[2] = a))
          : (a = l[2]),
        a
      )
    }
    function K(e) {
      let t,
        a,
        l = (0, i.c)(3)
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)("span", {
              className: "px-3 text-sm text-secondary select-none",
              children: (0, n.jsx)(f.A, {
                id: "dotIsland.automationEditor.instructions",
                defaultMessage: "Instructions",
              }),
            })),
            (l[0] = t))
          : (t = l[0]),
        l[1] !== e
          ? ((a = (0, n.jsxs)("label", {
              className: "flex flex-col gap-2",
              children: [
                t,
                (0, n.jsx)("span", {
                  className:
                    "flex h-42 rounded-xl bg-surface-secondary p-3 focus-within:outline-ring dark:bg-surface/45",
                  children: (0, n.jsx)(I.TM, { variant: "borderless", ...e }),
                }),
              ],
            })),
            (l[1] = e),
            (l[2] = a))
          : (a = l[2]),
        a
      )
    }
    function H(e) {
      let t,
        a,
        l = (0, i.c)(3),
        { children: s } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, n.jsx)("legend", {
              className: "mb-2 px-3 text-sm text-secondary select-none",
              children: (0, n.jsx)(f.A, {
                id: "dotIsland.automationEditor.scheduled.frequency",
                defaultMessage: "Frequency",
              }),
            })),
            (l[0] = t))
          : (t = l[0]),
        l[1] !== s
          ? ((a = (0, n.jsxs)("fieldset", {
              className: "min-w-0",
              children: [
                t,
                (0, n.jsx)("div", {
                  className:
                    "divide-y divide-border-subtle overflow-hidden rounded-xl bg-surface-secondary dark:bg-surface/45",
                  children: s,
                }),
              ],
            })),
            (l[1] = s),
            (l[2] = a))
          : (a = l[2]),
        a
      )
    }
    function V(e) {
      let t,
        a,
        s,
        r,
        o,
        c,
        d,
        u,
        m,
        f,
        g,
        x,
        y,
        b = (0, i.c)(46),
        { draft: v, onChange: j, timeZone: _ } = e
      b[0] !== _ ? ((t = void 0 === _ ? (0, l.Xj)() : _), (b[0] = _), (b[1] = t)) : (t = b[1])
      let w = t,
        k = (0, h.A)()
      b[2] !== k
        ? ((a = k.formatMessage({ id: "dotIsland.automationEditor.scheduled.repeat", defaultMessage: "Repeat" })),
          (b[2] = k),
          (b[3] = a))
        : (a = b[3])
      let M = v.repeat
      ;(b[4] !== k
        ? ((s = p.TJ.flatMap((e) => {
            let { id: t, labelMessage: a } = e
            return "hourly" === t || "custom" === t ? [] : [{ id: t, name: k.formatMessage(a) }]
          })),
          (b[4] = k),
          (b[5] = s))
        : (s = b[5]),
        b[6] !== v.monthDay || b[7] !== v.time || b[8] !== v.weekday || b[9] !== j
          ? ((r =
              j &&
              ((e) =>
                j({
                  repeat: e,
                  time: v.time,
                  ...("weekly" === e ? { weekday: v.weekday ?? "MO" } : {}),
                  ...("monthly" === e ? { monthDay: v.monthDay ?? 1 } : {}),
                }))),
            (b[6] = v.monthDay),
            (b[7] = v.time),
            (b[8] = v.weekday),
            (b[9] = j),
            (b[10] = r))
          : (r = b[10]),
        b[11] !== v.repeat || b[12] !== a || b[13] !== s || b[14] !== r
          ? ((o = (0, n.jsx)(W, { label: a, value: M, options: s, onSelect: r })),
            (b[11] = v.repeat),
            (b[12] = a),
            (b[13] = s),
            (b[14] = r),
            (b[15] = o))
          : (o = b[15]),
        b[16] !== v || b[17] !== k || b[18] !== j
          ? ((c =
              "weekly" === v.repeat &&
              (0, n.jsx)(W, {
                label: k.formatMessage({
                  id: "dotIsland.automationEditor.scheduled.weekday",
                  defaultMessage: "Day of the week",
                }),
                value: v.weekday ?? "MO",
                options: p.O0.map((e) => {
                  let { id: t, longLabelMessage: a } = e
                  return { id: t, name: k.formatMessage(a) }
                }),
                onSelect: j && ((e) => j({ ...v, weekday: e })),
              })),
            (b[16] = v),
            (b[17] = k),
            (b[18] = j),
            (b[19] = c))
          : (c = b[19]),
        b[20] !== v || b[21] !== k || b[22] !== j
          ? ((d =
              "monthly" === v.repeat &&
              (0, n.jsx)(W, {
                label: k.formatMessage({
                  id: "dotIsland.automationEditor.scheduled.monthDay",
                  defaultMessage: "Day of the month",
                }),
                value: String(v.monthDay ?? 1),
                options: p.nb.map((e) => ({ id: String(e), name: k.formatNumber(e) })),
                onSelect: j && ((e) => j({ ...v, monthDay: Number(e) })),
              })),
            (b[20] = v),
            (b[21] = k),
            (b[22] = j),
            (b[23] = d))
          : (d = b[23]),
        b[24] !== k
          ? ((u = k.formatMessage({ id: "dotIsland.automationEditor.scheduled.time", defaultMessage: "Time" })),
            (b[24] = k),
            (b[25] = u))
          : (u = b[25]))
      let A = v.time
      return (
        b[26] !== k
          ? ((m = p.gP.map((e) => ({ id: e, name: (0, p.T6)(e, k) }))), (b[26] = k), (b[27] = m))
          : (m = b[27]),
        b[28] !== v.time || b[29] !== k || b[30] !== w
          ? ((f = k.formatMessage(
              { id: "dotIsland.automationEditor.scheduled.zonedTime", defaultMessage: "{time} {zone}" },
              { time: (0, p.T6)(v.time, k), zone: "America/Los_Angeles" === w ? "PT" : w },
            )),
            (b[28] = v.time),
            (b[29] = k),
            (b[30] = w),
            (b[31] = f))
          : (f = b[31]),
        b[32] !== v || b[33] !== j
          ? ((g = j && ((e) => j({ ...v, time: e }))), (b[32] = v), (b[33] = j), (b[34] = g))
          : (g = b[34]),
        b[35] !== v.time || b[36] !== u || b[37] !== m || b[38] !== f || b[39] !== g
          ? ((x = (0, n.jsx)(W, { label: u, value: A, options: m, displayValue: f, onSelect: g })),
            (b[35] = v.time),
            (b[36] = u),
            (b[37] = m),
            (b[38] = f),
            (b[39] = g),
            (b[40] = x))
          : (x = b[40]),
        b[41] !== x || b[42] !== o || b[43] !== c || b[44] !== d
          ? ((y = (0, n.jsxs)(H, { children: [o, c, d, x] })),
            (b[41] = x),
            (b[42] = o),
            (b[43] = c),
            (b[44] = d),
            (b[45] = y))
          : (y = b[45]),
        y
      )
    }
    function Z(e) {
      let t = e.trim(),
        a = (0, F.sY)(t)
      return /^[CG][A-Z0-9]{8,}$/u.test(a) && (t.toUpperCase() === a || (0, E.AY)(t)) ? a : null
    }
    function W(e) {
      let t,
        a,
        l,
        s,
        r,
        o,
        c,
        d,
        u,
        m = (0, i.c)(32),
        { label: h, value: f, options: g, displayValue: p, onSelect: x } = e
      m[0] !== p || m[1] !== g || m[2] !== f
        ? ((t = p ?? g.find((e) => e.id === f)?.name), (m[0] = p), (m[1] = g), (m[2] = f), (m[3] = t))
        : (t = m[3])
      let y = t
      if (!x) {
        let e, t, a
        return (
          m[4] !== h ? ((e = (0, n.jsx)("span", { children: h })), (m[4] = h), (m[5] = e)) : (e = m[5]),
          m[6] !== y
            ? ((t = (0, n.jsx)("span", { className: "text-end text-secondary", children: y })), (m[6] = y), (m[7] = t))
            : (t = m[7]),
          m[8] !== e || m[9] !== t
            ? ((a = (0, n.jsxs)("div", {
                className: "flex min-h-10.5 w-full items-center justify-between gap-2 px-3 text-sm",
                children: [e, t],
              })),
              (m[8] = e),
              (m[9] = t),
              (m[10] = a))
            : (a = m[10]),
          a
        )
      }
      if (
        (m[11] !== h ? ((a = (0, n.jsx)("span", { children: h })), (m[11] = h), (m[12] = a)) : (a = m[12]),
        m[13] !== y
          ? ((l = (0, n.jsx)("span", { className: "truncate", children: y })), (m[13] = y), (m[14] = l))
          : (l = m[14]),
        m[15] === Symbol.for("react.memo_cache_sentinel") ? ((s = (0, n.jsx)(S.HIf, {})), (m[15] = s)) : (s = m[15]),
        m[16] !== l
          ? ((r = (0, n.jsxs)("span", {
              className: "flex min-w-0 items-center gap-1 text-secondary",
              children: [l, s],
            })),
            (m[16] = l),
            (m[17] = r))
          : (r = m[17]),
        m[18] !== a || m[19] !== r
          ? ((o = (0, n.jsxs)("button", {
              type: "button",
              className:
                "flex h-10.5 w-full cursor-interaction items-center justify-between gap-2 px-3 text-sm select-none hover:bg-secondary-ghost-hover focus-visible:outline-ring",
              children: [a, r],
            })),
            (m[18] = a),
            (m[19] = r),
            (m[20] = o))
          : (o = m[20]),
        m[21] !== x || m[22] !== g)
      ) {
        let e
        ;(m[24] !== x
          ? ((e = (e) => (0, n.jsx)(A.ms.RadioItem, { value: e.id, onSelect: () => x(e.id), children: e.name }, e.id)),
            (m[24] = x),
            (m[25] = e))
          : (e = m[25]),
          (c = g.map(e)),
          (m[21] = x),
          (m[22] = g),
          (m[23] = c))
      } else c = m[23]
      return (
        m[26] !== c || m[27] !== f
          ? ((d = (0, n.jsx)(A.ms.RadioGroup, { value: f, children: c })), (m[26] = c), (m[27] = f), (m[28] = d))
          : (d = m[28]),
        m[29] !== o || m[30] !== d
          ? ((u = (0, n.jsx)(A.Ab, {
              align: "end",
              contentMaxHeight: "list",
              contentWidth: "sm",
              triggerButton: o,
              children: d,
            })),
            (m[29] = o),
            (m[30] = d),
            (m[31] = u))
          : (u = m[31]),
        u
      )
    }
  },
  aEr1(e, t, a) {
    var n = a("yM0k"),
      i = a("meUz"),
      l = a("Pggz"),
      s = a("vHop"),
      r = a("Kwur"),
      o = a("krEH")
    function c(e, t) {
      return (0, s.a7)((0, o.zP)(e), t)
    }
    a.d(
      t,
      {},
      {
        OA: async function (e, t, a, n) {
          let d = { expectedIdentity: n, additionalHeaders: { [i.zBc]: n.accountId } },
            u = await r.Request.safeGet("/tbo/{tbo_id}/automations/{automation_id}", {
              ...d,
              cache: "no-store",
              parameters: { path: { tbo_id: encodeURIComponent(e), automation_id: encodeURIComponent(t.id) } },
            })
          if (u.id !== t.id || !(0, l.RQ)(u).canManage) throw Error("Automation permissions changed")
          if ("completed" === (0, l.Xr)(u)) throw Error("Automation completed since opening")
          let m = a.instructions?.trim() ?? u.prompt
          if (null != a.instructions && (!m || (u.prompt !== t.prompt && u.prompt !== m)))
            throw Error("Automation instructions are empty or changed since opening")
          let h = u.schedule
          if (null != a.schedule) {
            let e = /^(?:RRULE:[^\r\n]+|FREQ=[^\r\n]+)$/imu
            if (
              !(0, o.T0)(u) ||
              u.webhook_triggers?.length ||
              u.schedule !== t.schedule ||
              u.default_timezone !== t.default_timezone ||
              !e.test(u.schedule)
            )
              throw Error("Automation schedule changed since opening")
            let n = (0, s.TB)(c(a.schedule, u.default_timezone))
            h = u.schedule.replace(e, (e) => (/;BYSECOND=0(?:;|$)/iu.test(e) ? n + ";BYSECOND=0" : n))
          }
          return m === u.prompt && h === u.schedule
            ? u
            : r.Request.safePost("/automations/save", {
                ...d,
                retry: "never",
                requestBody: {
                  jawbone_id: u.id,
                  title: u.title,
                  is_enabled: u.is_enabled,
                  prompt: m,
                  schedule: h,
                  default_timezone: u.default_timezone,
                  notifications_enabled: u.notifications_enabled,
                  email_enabled: u.email_enabled,
                },
              })
        },
        Yr: async function (e, t, a) {
          let l, s
          await r.Request.safePost("/tbo/{tbo_id}/automations", {
            parameters: { path: { tbo_id: encodeURIComponent(e) } },
            requestBody:
              ((s = {
                title: (l = t.instructions.trim()).replace(/\s+/g, " ").slice(0, 80),
                prompt: l,
                is_enabled: !0,
                notifications_enabled: !0,
                email_enabled: !1,
                default_timezone: (0, n.Xj)(),
              }),
              "slack" === t.kind
                ? {
                    ...s,
                    timing_mode: 2,
                    schedule: "",
                    triggers: [
                      { connector_type: "slack", webhook_name: "message", params: { channel_ids: [t.channelId] } },
                    ],
                  }
                : { ...s, timing_mode: 0, schedule: c(t, s.default_timezone) }),
            additionalHeaders: { [i.zBc]: a.accountId },
            expectedIdentity: a,
            retry: "never",
          })
        },
        aF: async function (e, t, a) {
          await r.Request.safePost("/tbo/{tbo_id}/automations/remove", {
            parameters: { path: { tbo_id: encodeURIComponent(e) } },
            requestBody: { automation_id: t },
            additionalHeaders: { [i.zBc]: a.accountId },
            expectedIdentity: a,
            retry: "never",
          })
        },
      },
    )
  },
  krEH(e, t, a) {
    var n = a("odKs"),
      i = a("vHop"),
      l = a("mmmg")
    let s = /^[CG][A-Z0-9]{8,}$/u
    function r(e) {
      return (0, n.dl)(
        { ...(0, n.zF)(), time: e.time, weekdays: [e.weekday ?? "MO"], monthDay: e.monthDay ?? 1 },
        e.repeat,
      )
    }
    function o(e) {
      if (
        "exact_schedule" !== e.timing_mode ||
        !["daily", "weekly", "monthly"].includes(e.schedule_components.frequency)
      )
        return null
      let t = e.schedule
          .split(/\r?\n/)
          .filter((e) => !/^(?:BEGIN:VEVENT|END:VEVENT|DTSTART[;:])/i.test(e))
          .join("\n")
          .replace(/;BYSECOND=0(?=;|$)/gim, ""),
        a = (0, n.RD)(t)
      if (a?.interval !== 1) return null
      let i = { time: a.time }
      switch (a.frequency) {
        case "daily":
          return { ...i, repeat: "daily" }
        case "weekly":
          if ((0, l.Gz)(a.weekdays, l.GR)) return { ...i, repeat: "daily" }
          if ((0, l.Gz)(a.weekdays, ["MO", "TU", "WE", "TH", "FR"])) return { ...i, repeat: "weekdays" }
          return 1 === a.weekdays.length ? { ...i, repeat: "weekly", weekday: a.weekdays[0] } : null
        case "monthly":
          return 1 === a.monthDays.length ? { ...i, repeat: "monthly", monthDay: a.monthDays[0] } : null
        case "hourly":
        case "yearly":
          return null
      }
    }
    a.d(
      t,
      {},
      {
        JE: function (e) {
          let t = e.webhook_triggers ?? [],
            [a] = t
          return (
            1 === t.length &&
            a?.connector_type === "slack" &&
            "message" === a.webhook_name &&
            !a.presentation?.condition_rows.some(({ id: e }) => "channels" !== e && "event" !== e)
          )
        },
        T0: o,
        Yk: function (e, t) {
          let a = e?.presentation?.condition_rows.find(({ id: e }) => "channels" === e)?.value.trim(),
            n = t && e?.connector_type === "slack" ? e.params : void 0,
            i = Array.isArray(n?.channel_names) ? n.channel_names : [],
            l = Array.isArray(n?.channel_ids)
              ? n.channel_ids.flatMap((e, t) => {
                  if ("string" != typeof e || !s.test(e)) return []
                  let a = i[t],
                    n = "string" == typeof a ? a.trim().replace(/^#+/u, "") : ""
                  return [n ? `#${n}` : e]
                })
              : []
          if (a) {
            let e = a.split(", ")
            if (
              (0 === l.length || e.length === l.length) &&
              (1 === e.length || e.every((e) => /^#[^\s,]+$/u.test(e) || s.test(e)))
            )
              return e
          }
          return l.length > 0 || !a ? l : [a]
        },
        bI: function (e, t, a) {
          let { automation: l } = e
          if ("custom" !== l.schedule_components.frequency) {
            let s = !l.display_schedule?.trim() && o(l)
            if (s) {
              let e = (0, n.lm)(r(s), t)
              if (e) return e
            }
            return (0, i.AT)(e, t, a)
          }
          if (!/;UNTIL=/iu.test(l.schedule)) {
            let e = l.schedule.replace(/^(?:BEGIN|END):VEVENT\r?$/gimu, "").trim(),
              a = (0, n.fo)(e, l.schedule_components, l.timing_mode, !0)
            if ("hourly" === a.mode) {
              let e = (0, n.lm)(a, t)
              if (e) return e
            }
          }
          return (
            l.display_schedule?.trim() ||
            t.formatMessage({ id: "settings.automations.rruleSummaryFallback", defaultMessage: "Custom schedule" })
          )
        },
        zP: r,
      },
    )
  },
  sDEq(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      l = a("on57")
    a.d(
      t,
      {},
      {
        l: function (e) {
          let t,
            a,
            s,
            r = (0, i.c)(8),
            { title: o, titleSize: c, action: d } = e,
            u = "large" === (void 0 === c ? "default" : c) ? "text-heading-lg" : "text-lg"
          return (
            r[0] !== u ? ((t = (0, l.A)("self-start leading-7 font-semibold", u)), (r[0] = u), (r[1] = t)) : (t = r[1]),
            r[2] !== t || r[3] !== o
              ? ((a = (0, n.jsx)("h2", { className: t, children: o })), (r[2] = t), (r[3] = o), (r[4] = a))
              : (a = r[4]),
            r[5] !== d || r[6] !== a
              ? ((s = (0, n.jsxs)("div", {
                  className: "flex shrink-0 items-center justify-between gap-2 px-5 pt-5 pb-2 select-none",
                  children: [a, d],
                })),
                (r[5] = d),
                (r[6] = a),
                (r[7] = s))
              : (s = r[7]),
            s
          )
        },
      },
    )
  },
  TEee(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      l = a("Uokk"),
      s = a("RNul")
    a.d(
      t,
      {},
      {
        k: function () {
          let e,
            t,
            a = (0, i.c)(2)
          return (
            a[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, n.jsx)(s.y, { className: "icon-sm text-secondary" })), (a[0] = e))
              : (e = a[0]),
            a[1] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, n.jsxs)("div", {
                  className: "flex min-h-32 flex-1 items-center justify-center",
                  role: "status",
                  children: [
                    e,
                    (0, n.jsx)("span", {
                      className: "sr-only",
                      children: (0, n.jsx)(l.A, { id: "orbit.dotPanel.loading", defaultMessage: "Loading\u2026" }),
                    }),
                  ],
                })),
                (a[1] = t))
              : (t = a[1]),
            t
          )
        },
      },
    )
  },
  vRMv(e, t, a) {
    var n = a("bWX0")
    let i = new Set(["7z", "bz2", "gz", "rar", "tar", "tbz2", "tgz", "txz", "xz", "zip", "zst"]),
      l = new Set([
        "application/gzip",
        "application/vnd.rar",
        "application/x-7z-compressed",
        "application/x-bzip2",
        "application/x-rar-compressed",
        "application/x-tar",
        "application/x-xz",
        "application/zip",
        "application/zstd",
      ])
    a.d(
      t,
      {},
      {
        v: function (e, t) {
          let a = (0, n.Zo)(e)
          return null != a ? i.has(a) : l.has(t?.split(";", 1)[0]?.trim().toLowerCase() ?? "")
        },
      },
    )
  },
  bSKm(e, t, a) {
    var n = a("alUj"),
      i = a("niyd"),
      l = a("GDku"),
      s = a("XChj"),
      r = a("OZum"),
      o = a("AApV"),
      c = a("VsZQ"),
      d = a("Uokk"),
      u = a("ygO2"),
      m = a("HOLv"),
      h = a("MyoZ"),
      f = a("RNul"),
      g = a("NwXu"),
      p = a("CIP2"),
      x = a("nLCn")
    let y = {
      audio: "text-file-audio",
      code: "text-orange",
      document: "text-file-document",
      html: "text-orange",
      image: "text-purple",
      pdf: "text-file-pdf",
      presentation: "text-orange",
      spreadsheet: "text-file-spreadsheet",
    }
    a.d(
      t,
      {},
      {
        k: function (e) {
          let t,
            a,
            b,
            v,
            j,
            _,
            w,
            k,
            M,
            A = (0, i.c)(68),
            { attachment: N, compact: S, label: I, pending: C, onPreview: T, onDownload: E } = e,
            F = void 0 !== S && S,
            R = (0, c.A)(),
            z = (0, o.useId)(),
            D = N.isUnavailable
          A[0] !== R || A[1] !== I
            ? ((t = (e) =>
                R.formatMessage(
                  {
                    id: "orbit.fileAttachment.action",
                    defaultMessage: "{action, select, download {Download {filename}} other {Open {filename}}}",
                  },
                  { action: e, filename: I },
                )),
              (A[0] = R),
              (A[1] = I),
              (A[2] = t))
            : (t = A[2])
          let P = t,
            U = N.name || I
          if (A[3] !== N.mime || A[4] !== U || A[5] !== I || A[6] !== D) {
            let e
            b = (0, l.Ze)({ fileName: U, mimeType: N.mime })
            let t = !D && "file" !== b.iconKey && U.toUpperCase().endsWith(`.${b.label}`)
            ;(A[10] !== N.mime || A[11] !== U || A[12] !== I || A[13] !== t
              ? ((e =
                  (t &&
                    I === U &&
                    (0, p.Q)(U, N.mime)
                      .split(/\b-(?=\d)/u)
                      .map((e) => (0, r.g)(e))
                      .join("-")) ||
                  I),
                (A[10] = N.mime),
                (A[11] = U),
                (A[12] = I),
                (A[13] = t),
                (A[14] = e))
              : (e = A[14]),
              (a = e),
              (v = t ? b.label : (0, n.jsx)(d.A, { ...(0, l.yI)(b.category, b.iconKey) })),
              (A[3] = N.mime),
              (A[4] = U),
              (A[5] = I),
              (A[6] = D),
              (A[7] = a),
              (A[8] = b),
              (A[9] = v))
          } else ((a = A[7]), (b = A[8]), (v = A[9]))
          let L = v
          if (!D && T) {
            let e, t, a, i
            ;(A[15] !== P ? ((e = P("open")), (A[15] = P), (A[16] = e)) : (e = A[16]),
              A[17] !== P || A[18] !== F
                ? ((t = F ? P("open") : void 0), (A[17] = P), (A[18] = F), (A[19] = t))
                : (t = A[19]),
              A[20] !== I || A[21] !== T ? ((a = () => T(I)), (A[20] = I), (A[21] = T), (A[22] = a)) : (a = A[22]),
              A[23] !== C || A[24] !== e || A[25] !== t || A[26] !== a
                ? ((i = (0, n.jsx)(h.dQ, { "aria-label": e, title: t, "aria-busy": C, disabled: C, onClick: a })),
                  (A[23] = C),
                  (A[24] = e),
                  (A[25] = t),
                  (A[26] = a),
                  (A[27] = i))
                : (i = A[27]),
              (j = i))
          } else if (!D && E) {
            let e, t
            ;(A[28] !== P ? ((e = P("download")), (A[28] = P), (A[29] = e)) : (e = A[29]),
              A[30] !== z || A[31] !== e
                ? ((t = (0, n.jsx)("label", {
                    htmlFor: z,
                    "aria-label": e,
                    className: "absolute inset-0 cursor-interaction rounded-[inherit] hover:bg-text/5",
                  })),
                  (A[30] = z),
                  (A[31] = e),
                  (A[32] = t))
                : (t = A[32]),
              (j = t))
          } else if (!D && N.publicUrl) {
            let e, t
            ;(A[33] !== P ? ((e = P("open")), (A[33] = P), (A[34] = e)) : (e = A[34]),
              A[35] !== N.publicUrl || A[36] !== e
                ? ((t = (0, n.jsx)(h.dQ, { "aria-label": e, href: N.publicUrl, initiator: "external_link" })),
                  (A[35] = N.publicUrl),
                  (A[36] = e),
                  (A[37] = t))
                : (t = A[37]),
              (j = t))
          }
          A[38] !== N.mime || A[39] !== U || A[40] !== b || A[41] !== C || A[42] !== D
            ? ((_ =
                C && !D
                  ? (0, n.jsx)(f.y, { as: "span", "aria-hidden": !0, className: "size-5" })
                  : (0, n.jsx)(g.B, {
                      "aria-hidden": !0,
                      className: y[b.category],
                      fileName: U,
                      mimeType: N.mime,
                      size: 20,
                      variant: "monochrome",
                    })),
              (A[38] = N.mime),
              (A[39] = U),
              (A[40] = b),
              (A[41] = C),
              (A[42] = D),
              (A[43] = _))
            : (_ = A[43])
          let B = _
          if (F && !D && T && !E) {
            let e, t, a
            return (
              A[44] !== B
                ? ((e = (0, n.jsx)("span", { className: "pointer-events-none relative shrink-0", children: B })),
                  (A[44] = B),
                  (A[45] = e))
                : (e = A[45]),
              A[46] !== I
                ? ((t = (0, n.jsx)("span", {
                    className: "pointer-events-none relative truncate",
                    title: I,
                    children: I,
                  })),
                  (A[46] = I),
                  (A[47] = t))
                : (t = A[47]),
              A[48] !== j || A[49] !== e || A[50] !== t
                ? ((a = (0, n.jsxs)("div", {
                    className:
                      "group/resource-card relative inline-flex min-h-8 max-w-full min-w-0 items-center gap-1.5 overflow-hidden rounded-xl border border-default bg-surface ps-2.5 pe-3 text-sm leading-5 text-default select-none",
                    children: [j, e, t],
                  })),
                  (A[48] = j),
                  (A[49] = e),
                  (A[50] = t),
                  (A[51] = a))
                : (a = A[51]),
              a
            )
          }
          let O = D || void 0
          return (
            A[52] !== P || A[53] !== z || A[54] !== E || A[55] !== C || A[56] !== D
              ? ((w =
                  !D && E
                    ? (0, n.jsx)(u.$, {
                        id: z,
                        className: "relative",
                        "aria-label": P("download"),
                        "aria-busy": C,
                        color: "ghost",
                        size: "iconCircle",
                        disabled: C,
                        onClick: E,
                        children: (0, n.jsx)(m.I, { asset: s.R }),
                      })
                    : null),
                (A[52] = P),
                (A[53] = z),
                (A[54] = E),
                (A[55] = C),
                (A[56] = D),
                (A[57] = w))
              : (w = A[57]),
            A[58] !== L || A[59] !== D
              ? ((k = D
                  ? (0, n.jsx)(d.A, { id: "orbit.fileAttachment.unavailable", defaultMessage: "Unavailable" })
                  : L),
                (A[58] = L),
                (A[59] = D),
                (A[60] = k))
              : (k = A[60]),
            A[61] !== a || A[62] !== B || A[63] !== j || A[64] !== O || A[65] !== w || A[66] !== k
              ? ((M = (0, n.jsx)(x.K5, {
                  truncate: !0,
                  "data-dot-file-card": !0,
                  className: "select-none",
                  "aria-disabled": O,
                  primaryAction: j,
                  trailing: w,
                  title: a,
                  subtitle: k,
                  icon: B,
                })),
                (A[61] = a),
                (A[62] = B),
                (A[63] = j),
                (A[64] = O),
                (A[65] = w),
                (A[66] = k),
                (A[67] = M))
              : (M = A[67]),
            M
          )
        },
      },
    )
  },
  YyG6(e, t, a) {
    var n = a("fo2r"),
      i = a("meUz"),
      l = a("w7Qu"),
      s = a("SPnB"),
      r = a("Kwur"),
      o = a("L6Ag"),
      c = a("cNwL"),
      d = a("WLtw"),
      u = a("SGsN"),
      m = a("j6Ud"),
      h = a("svjy"),
      f = a("LhrG"),
      g = a("QxN6"),
      p = a("pMIa"),
      x = a("OWtl"),
      y = a("tSEg"),
      b = a("OMIV"),
      v = a("zHp1"),
      j = a("liTb"),
      _ = a("vRMv"),
      w = a("XDdZ"),
      k = a("vPdz")
    let M = (0, n.vP)(x.u, () => new Set())
    a.d(
      t,
      {},
      {
        openOrbitFile: async function (e, t, n, x = new AbortController().signal) {
          if (n.isUnavailable) return
          let A = e.get(s.chatGptAuthenticatedAccountId$),
            N = e.get(s.chatGptAuthenticatedUserId$)
          if (null == A || null == N) return
          let S = JSON.stringify([A, N, n.roomId, n.fileId])
          if (e.get(M).has(S)) return
          e.set(M, new Set([...e.get(M), S]))
          let I = e.get(h.g),
            C = (t) => {
              if ((t?.throwIfAborted(), !(0, s.MI)(e, { accountId: A, userId: N })))
                throw new DOMException("Account changed", "AbortError")
            },
            T = async (e) => {
              C(e)
              let t = await r.Request.safeGet("/messaging/rooms/{room_id}/files/{file_id}", {
                additionalHeaders: { [i.zBc]: A },
                expectedErrorStatuses: [401, 403, 404],
                retry: !1,
                signal: e,
                parameters: { path: { room_id: n.roomId, file_id: n.fileId } },
              })
              return (C(e), t)
            },
            E = async (e, t) => {
              if ((C(t), null == e.download_url)) throw Error("File download is unavailable")
              let a = await (0, v.jE)((0, w.o)(e.download_url, A), t)
              return (C(t), a)
            },
            F = async (t) => {
              let a = await T(t)
              await (0, k.I)(e, await E(a, t), a.name || n.name, () => C(t))
            }
          try {
            let r = await T(x),
              h = r.name || n.name
            if ((0, _.v)(h, r.mime_type)) return void (await (0, k.I)(e, await E(r, x), h, () => C(x)))
            let v = (0, p.KV)(h),
              w = "audio" === v || ("video" === v && null != r.download_url),
              M =
                null != r.download_url &&
                (0, l.X4)((0, l.Yg)(h)) &&
                (0, j.hi)(e.value) &&
                null != (0, y.n1)(e.value) &&
                !e.get(y.Rj) &&
                e.get(b.JW, "451195040")
                  ? await Promise.all([a.e(390843), a.e(668163), a.e(82973)]).then(() => a("HGuJ"))
                  : null
            if (
              null != r.library_file_id &&
              (0, i.PKK)(r.library_file_id) &&
              !w &&
              !M?.canOpenChatGptFilePreview({ browserPreview: !0 }) &&
              g.libraryFileTab.isAvailable(e)
            ) {
              let t = await (0, f.F)(r.library_file_id, A, x).then(
                () => !0,
                () => !1,
              )
              if ((C(x), t)) return void (0, g.openLibraryFileTab)(e, r.library_file_id, h)
              e.get(u.Id).warning(
                I.formatMessage({
                  id: "restricted.aeon.messaging.libraryFileUnavailable",
                  defaultMessage:
                    "Couldn\u2019t access this file in Library, so we\u2019ll use the message attachment instead",
                  description:
                    "Shown when a dot message attachment cannot be opened through Library but may still be opened from its message",
                }),
              )
            }
            let S = (0, c.oi)(h, r.mime_type),
              R = `orbit-document:${n.roomId}:${n.fileId}`
            if (("markdown" === S || "plain-text" === S) && (null == n.sizeBytes || n.sizeBytes <= m.R))
              return void (0, o.openChatGptTextDocumentPreview)(e, h, {
                allowTaskPreview: !0,
                hostId: t,
                loadText: async (e) => {
                  let t = await E(await T(e), e)
                  if (t.size > m.R) throw Error("Attachment is too large to preview")
                  let a = await t.text()
                  return (C(e), a)
                },
                onDownload: () => F(void 0),
                previewKind: S,
                tabId: R,
                title: h,
              })
            let { canOpenChatGptFilePreview: z, openChatGptFile: D } =
              M ?? (await Promise.all([a.e(390843), a.e(668163), a.e(82973)]).then(() => a("HGuJ")))
            if (null == r.download_url || !z({ browserPreview: !0 })) return void (await F(x))
            ;(C(x),
              await D(e, {
                allowTaskPreview: !0,
                annotationSourceFileId: n.fileId,
                browserPreview: !0,
                conversationId: null,
                downloadFallback: !1,
                fileName: h,
                mimeType: r.mime_type,
                onDownload: () => F(void 0),
                signal: x,
                tabKey: R,
                isAccessBlocked: (e) => !(0, s.MI)(e, { accountId: A, userId: N }),
                target: { type: "download-url", ...(0, d.LX)({ download_url: r.download_url }) },
              }))
          } catch (t) {
            if (t instanceof Error && "AbortError" === t.name) return
            e.get(u.Id).danger(
              I.formatMessage({
                id: "restricted.aeon.messaging.fileOpenFailed",
                defaultMessage: "Couldn\u2019t open this file. Try again",
                description: "Error when a dot message file cannot be opened",
              }),
              { errorAnalytics: { toastId: "restricted.aeon.messaging.fileOpenFailed" } },
            )
          } finally {
            e.set(M, (e) => {
              let t = new Set(e)
              return (t.delete(S), t)
            })
          }
        },
      },
    )
  },
  c4s1(e, t, a) {
    var n = a("fo2r"),
      i = a("tSEg")
    let l = (0, n.bD)(i.GD, (e) => null)
    a.d(
      t,
      {},
      {
        Z: l,
        g: function (e, t) {
          return e.closest("[data-activity-reply-topic]")?.dataset.activityReplyTopic === t
        },
      },
    )
  },
  yFyI(e, t, a) {
    var n = a("SZCv"),
      i = a.n(n),
      l = a("ASxG"),
      s = a("KJVI")
    let r = l.Ikc({ slackSetupMode: l.k5n(["add-channel", "change-handle"]).optional() }),
      o = "connector_OdO9DCSRc2wYX4lGC3Ko7jbg5f7QpNum",
      c = ["slack_reauthentication_required", "slack_permissions_missing", "action_disabled_error"],
      d = [...c, "slack_installation_not_found"],
      u = ["slack_handle_conflict", "slack_agent_name_conflict"],
      m = new Set([...d, "channel_not_found"]),
      h = {
        handleConflicts: u,
        needsSettings: [...c, "slack_join_channel_transport_error"],
        saveHandle: [
          ...d,
          ...u,
          "slack_permissions_error",
          "slack_generic_permissions_error",
          "feature_not_in_plan",
          "invalid_slack_handle",
        ],
      }
    function f(e) {
      let t = e.slack_trigger.params,
        a = "string" == typeof t?.channel_id ? t.channel_id.trim().toUpperCase() : "",
        n = "string" == typeof t?.channel_name ? t.channel_name.trim() : "",
        i = t?.channel_visibility
      return { id: a, name: n || a, visibility: "private" === i || "public" === i ? i : n ? "public" : "private" }
    }
    function g(e) {
      if (null == e.is_private) throw Error("Slack join response is missing its channel visibility")
      return e.is_private ? "private" : "public"
    }
    function p(e) {
      return null == e.materialized_trigger_id ? [] : [{ ...e, pending_deletion: !0 }]
    }
    a.d(
      t,
      {},
      {
        HF: o,
        Hv: function (e, t, a) {
          let n = e ?? [],
            i = t.channel_id.trim().toUpperCase(),
            l = g(t),
            s = t.channel_name?.trim(),
            r = n.find((e) => !0 !== e.pending_deletion && f(e).id === i)
          return null != r
            ? !1 !== r.slack_trigger.enabled
              ? n
              : n.map((e) =>
                  e === r
                    ? {
                        ...e,
                        slack_trigger: {
                          ...e.slack_trigger,
                          enabled: !0,
                          link: { id: a },
                          params: { ...e.slack_trigger.params, channel_name: s || null, channel_visibility: l },
                        },
                      }
                    : e,
                )
            : [
                ...n,
                {
                  deployment_id: crypto.randomUUID(),
                  pending_deletion: !1,
                  slack_trigger: {
                    type: "CONNECTOR",
                    connector_id: o,
                    link: { id: a },
                    webhook_name: "mention",
                    enabled: !0,
                    required_actions: [
                      "send_message",
                      "add_reaction",
                      "remove_reaction",
                      "get_thread",
                      "get_file",
                      "send_file",
                    ],
                    params: {
                      channel_id: i,
                      ...(s ? { channel_name: s } : {}),
                      channel_visibility: l,
                      thread_followup_mode: "all_replies",
                    },
                  },
                },
              ]
        },
        Hw: h,
        IO: f,
        JP: function (e, t) {
          return (
            null != e &&
            null != t &&
            i()(
              t,
              e.flatMap((e) => {
                let a = t.find((t) => t.deployment_id === e.deployment_id)
                return null == a || !0 === a.pending_deletion ? p(e) : [e]
              }),
            )
          )
        },
        Vh: function ({ errorCode: e }) {
          return null != e && m.has(e)
        },
        Vs: function (e, t = !1) {
          let a = e
            .normalize("NFKD")
            .replaceAll(/[\u0300-\u036f]/g, "")
            .replaceAll(/@/g, "")
            .trim()
            .toLowerCase()
            .replaceAll(/['\u2019]/g, "")
          return t
            ? a
                .replaceAll(/[^a-z0-9]+/g, "-")
                .replaceAll(/-+/g, "-")
                .replaceAll(/^-+|-+$/g, "") || "agent"
            : a.replaceAll(/[^a-z0-9_-]+/g, "")
        },
        YD: r,
        Yy: g,
        gR: function ({ deployment: e, canManage: t, userId: a, creatorId: n, triggers: i }) {
          return (
            !!t &&
            ((null != a && n === a) ||
              (null != i &&
                !i.some(
                  ({ trigger: t }) =>
                    "SCHEDULE" === t.type &&
                    (0, s.G)(t.channel_binding) &&
                    t.channel_binding.link_id === e.slack_trigger.link.id &&
                    t.channel_binding.channel_id === f(e).id,
                )))
          )
        },
        kt: function (e, t) {
          return e?.flatMap((e) => (e.deployment_id === t ? p(e) : [e]))
        },
        sY: function (e) {
          let t = e.trim(),
            a = t.match(/(?:^|\/)([CDG][A-Z0-9]{8,})(?:[/?#]|$)/i)
          return a?.[1]?.toUpperCase() ?? t
        },
      },
    )
  },
  KJVI(e, t, a) {
    function n(e) {
      return e?.type === "slack"
    }
    a.d(
      t,
      {},
      {
        G: n,
        s: function (e, t) {
          return "slack" !== e.type ? !n(t) : n(t) && e.channel_id === t.channel_id && e.link_id === t.link_id
        },
      },
    )
  },
  XChj(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "arrow-down-line-horizontal-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 2.307861, y: 2.141113, width: 11.383789, height: 11.717773 },
        visualBounds: { x: 2.307861, y: 2.141113, width: 11.383789, height: 11.717773 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.307861, y: 2.141113, width: 11.383789, height: 11.717773 },
        center: { x: 7.999756, y: 7.999999 },
        insets: { top: 2.141113, right: 2.30835, bottom: 2.141114, left: 2.307861 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 7.999999 }, foreground: { x: 7.999756, y: 7.999999 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.1625 12.8125c0.2875 0 0.525 0.225 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-10.325c-0.3 0-0.525-0.2375-0.525-0.525 0-0.3 0.225-0.525 0.525-0.525h10.325z" fill="currentColor"/> <path d="M8 2.1375c0.2875 0 0.525 0.2375 0.525 0.525v6.0625l2.4375-2.425c0.2-0.2125 0.5375-0.2125 0.7375 0 0.2125 0.2 0.2125 0.5375 0 0.7375l-2.975 2.975c-0.4 0.4-1.05 0.4-1.45 0l-2.975-2.975c-0.2125-0.2-0.2125-0.5375 0-0.7375 0.2-0.2125 0.5375-0.2125 0.7375 0l2.4375 2.4375v-6.075c0-0.2875 0.2375-0.525 0.525-0.525z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { R: n })
  },
  CgwR(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "circle-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
        visualBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
        center: { x: 10, y: 10 },
        insets: { top: 1.834961, right: 1.834961, bottom: 1.834961, left: 1.834961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M16.82813 10c0-3.78125-3.04688-6.82812-6.82813-6.82812-3.78125 0-6.82812 3.04687-6.82812 6.82812 0 3.78125 3.04687 6.82813 6.82812 6.82813 3.78125 0 6.82813-3.04688 6.82813-6.82813zM18.17188 10c0 4.51563-3.65625 8.17188-8.17188 8.17188-4.51562 0-8.17187-3.65625-8.17187-8.17188 0-4.51562 3.65625-8.17187 8.17187-8.17187 4.51563 0 8.17188 3.65625 8.17188 8.17187z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { $: n })
  },
  eOZQ(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "circle-xmark-fill-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
        visualBounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.834961, y: 1.834961, width: 16.330078, height: 16.330078 },
        center: { x: 10, y: 10 },
        insets: { top: 1.834961, right: 1.834961, bottom: 1.834961, left: 1.834961 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10 1.82813c4.51563 0 8.17188 3.65625 8.17188 8.17187 0 4.51563-3.65625 8.17188-8.17188 8.17188-4.51562 0-8.17187-3.65625-8.17187-8.17188 0-4.51562 3.65625-8.17187 8.17187-8.17187zM12.89063 7.10938c-0.26563-0.25-0.6875-0.25-0.95313 0l-1.9375 1.95312-1.9375-1.95312c-0.26562-0.25-0.6875-0.25-0.95312 0-0.25 0.26562-0.25 0.6875 0 0.95312l1.95312 1.9375-1.95312 1.9375c-0.25 0.26563-0.25 0.6875 0 0.95313 0.26562 0.25 0.6875 0.25 0.95312 0l1.9375-1.95313 1.9375 1.95313c0.26563 0.25 0.6875 0.25 0.95313 0 0.25-0.26563 0.25-0.6875 0-0.95313l-1.95313-1.9375 1.95313-1.9375c0.25-0.26562 0.25-0.6875 0-0.95312z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { F: n })
  },
  CdAe(e, t, a) {
    let n = (0, a("xvF4").a)({
      name: "pause-circle-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.866211, y: 1.866211, width: 16.267578, height: 16.267578 },
        visualBounds: { x: 1.866211, y: 1.866211, width: 16.267578, height: 16.267578 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.866211, y: 1.866211, width: 16.267578, height: 16.267578 },
        center: { x: 10, y: 10 },
        insets: { top: 1.866211, right: 1.866211, bottom: 1.866211, left: 1.866211 },
        anchors: { frame: { x: 10, y: 10 }, ink: { x: 10, y: 10 }, foreground: { x: 10, y: 10 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M8.6875 7.3125c0.26563 0 0.48438 0.21875 0.48438 0.48438v4.40625c0 0.26562-0.21875 0.48437-0.48438 0.48437h-0.9375c-0.26562 0-0.48437-0.21875-0.48437-0.48437v-4.40625c0-0.26563 0.21875-0.48438 0.48437-0.48438h0.9375z" fill="currentColor"/> <path d="M12.25 7.3125c0.26563 0 0.46875 0.21875 0.46875 0.48438v4.40625c0 0.26562-0.20312 0.48437-0.46875 0.48437h-0.9375c-0.26562 0-0.48437-0.21875-0.48437-0.48437v-4.40625c0-0.26563 0.21875-0.48438 0.48437-0.48438h0.9375z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M10 1.85938c4.48438 0 8.14063 3.65625 8.14063 8.14062 0 4.48438-3.65625 8.14063-8.14063 8.14063-4.48437 0-8.14062-3.65625-8.14062-8.14063 0-4.48437 3.65625-8.14062 8.14062-8.14062zM10 3.14063c-3.79687 0-6.85937 3.0625-6.85937 6.85937 0 3.79688 3.0625 6.85938 6.85937 6.85938 3.79688 0 6.85938-3.0625 6.85938-6.85938 0-3.79687-3.0625-6.85937-6.85938-6.85937z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { D: n })
  },
}
//# sourceMappingURL=804597.a5701726c3.js.map
