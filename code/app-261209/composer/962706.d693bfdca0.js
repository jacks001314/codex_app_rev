export const __rspack_esm_ids = [962706]
export const __webpack_modules__ = {
  nDjx(e, t, a) {
    e.exports = a.p + "assets/appshot-logo.f0152cb4dd.png"
  },
  tgbB(e, t, a) {
    var i = a("B8LQ"),
      n = a("FIIj"),
      o = a("IgxH"),
      r = a("iiZm")
    function l(e, t) {
      let a,
        i,
        n = e.trim(),
        o = [],
        r = n.toLowerCase()
      return {
        add(e, l) {
          if (t <= 0 || 0 === n.length) return
          let u = l
          if ((void 0 === u && (u = c(e, (i = i ?? s(n)), r)), null == u)) return
          let p = { result: e, match: u }
          o.length < t
            ? o.push(p)
            : (null == a &&
                (a = (function (e) {
                  let t = 0
                  for (let a = 1; a < e.length; a += 1) 0 > d(e[t], e[a]) && (t = a)
                  return t
                })(o)),
              0 > d(p, o[a]) && ((o[a] = p), (a = void 0)))
        },
        results: () => [...o].sort(d).map(({ result: e }) => e),
      }
    }
    function s(e) {
      let t = (0, r.WE)(e),
        a = e.normalize("NFC"),
        i = a === e ? t : (0, r.WE)(a),
        n = (e) => i(/[\u0100-\uffff]/.test(e) ? e.normalize("NFC") : e)
      return {
        score: t,
        scoreCanonical: n,
        scoreBranch: u(t),
        scoreProjectLabel: u(n),
        scoreCwd: u(n),
        scoreTitle: (e, a = e.searchTitle) => ("local" === e.kind ? n(a) : t(a)),
      }
    }
    function c(e, { score: t, scoreBranch: a, scoreProjectLabel: i, scoreCwd: n, scoreTitle: o }, r) {
      let l = o(e)
      if (l > 0) return { fieldPriority: 0, score: l, value: e.searchTitle }
      let s = e.searchPreview
      if (null != s) {
        let e = "contentMatch" === s.kind ? p(s.snippet, t, 1) : p(s.branch, a, 2)
        if (null != e) return e
      }
      if ("local" === e.kind) {
        let o =
          (r.length >= 8 && e.threadId.toLowerCase().startsWith(r) ? p(e.threadId, t, 0) : null) ??
          p(e.branch, a, 2) ??
          p(e.projectLabel ?? "", i, 3) ??
          p(e.cwd, n, 3)
        if (null != o) return o
      }
      return "dot" === e.kind || e.searchPreview?.kind === "contentMatch"
        ? { fieldPriority: 1, score: 0, value: null }
        : null
    }
    function u(e) {
      let t,
        a = new Map(),
        i = 0
      return (n) => {
        if (n === t) return i
        let o = a.get(n)
        return (null == o && (o = e(n)) > 0 && n.length <= 4096 && a.size < 64 && a.set(n, o), (t = n), (i = o), o)
      }
    }
    function d(e, t) {
      return (
        e.match.fieldPriority - t.match.fieldPriority ||
        t.match.score - e.match.score ||
        t.result.updatedAt - e.result.updatedAt
      )
    }
    function p(e, t, a) {
      let i = t(e)
      return 0 === i ? null : { fieldPriority: a, score: i, value: e }
    }
    a.d(
      t,
      {},
      {
        C4: s,
        Wn: l,
        gA: c,
        lF: function (e, { plainText: t = !1 } = {}) {
          let a = (0, o.h)(e).replace(/\uE200(?:filecite|cite)\uE202[^\uE200\uE201]*$/, ""),
            r = "",
            l = 0,
            s = []
          for (let e = 0; e < a.length; e++) {
            let t,
              i = a[e]
            if ("\\" === i) {
              e++
              continue
            }
            if ("\n" === i || "\r" === i) {
              s.length = 0
              continue
            }
            if ("[" === i) {
              s.push(e)
              continue
            }
            if ("]" !== i) continue
            let o = s.pop()
            if (null == o) continue
            let c = a.startsWith("(<sandbox:", e + 1),
              u = c ? "(<sandbox:" : "(sandbox:"
            if (!a.startsWith(u, e + 1)) continue
            let d = e + 1 + u.length
            if (c) {
              let e = a.slice(d).search(/[>\r\n]/)
              ;((t = e < 0 ? a.length : d + e), ">" === a[t] && t++)
            } else t = (0, n.mT)(a, d).endIndex
            ")" === a[t] && t++
            let p = "!" === a[o - 1] ? o - 1 : o
            ;((r += a.slice(l, p) + a.slice(o + 1, e)), (l = t), (s.length = 0), (e = t - 1))
          }
          return ((r += a.slice(l)), t)
            ? (0, o.i)(r)
            : (function (e) {
                if (!/[\\*]|(?:^|\W)_|<\/?u>/i.test(e)) return e
                let t = "",
                  a = 0
                function n(i, n) {
                  ;((t += e.slice(a, i)), (a = n))
                }
                return (
                  (0, i.Y)(e).children.forEach(function t(a) {
                    let i = a.position?.start.offset,
                      o = a.position?.end.offset
                    if (null == i || null == o) return
                    let r = 0
                    if (
                      ("strong" === a.type || "emphasis" === a.type
                        ? n(i, i + (r = "strong" === a.type ? 2 : 1))
                        : "html" === a.type && /^<\/?u>$/i.test(a.value) && n(i, o),
                      "text" === a.type && a.value !== e.slice(i, o))
                    )
                      for (let t of e.slice(i, o).matchAll(/\\[!-/:-@[-`{-~]/g)) n(i + t.index, i + t.index + 1)
                    ;("children" in a && a.children.forEach(t), r > 0 && n(o - r, o))
                  }),
                  t + e.slice(a)
                )
              })(r)
                .replace(/[ \t]{2,}/g, " ")
                .trim()
        },
        lU: function (e, t) {
          let a = [],
            i = new Map()
          for (let n of e) {
            let e = t(n),
              o = i.get(e)
            if (null == o) {
              ;(i.set(e, a.length), a.push(n))
              continue
            }
            let r = a[o]
            null == r.searchPreview && null != n.searchPreview && (a[o] = { ...r, searchPreview: n.searchPreview })
          }
          return a
        },
        tZ: function ({ previous: e, candidates: t, exact: a, query: i, limit: n, getKey: o }) {
          let r = new Map(),
            s = 0
          for (let i of e) {
            let e = a.get(i)
            if (null != e) r.set(i, e)
            else if (s < n) {
              let e = t.get(i)
              null != e && (r.set(i, e.row), s++)
            }
          }
          if (s < n) {
            let e = l(i, n - s)
            for (let [i, n] of t) r.has(i) || a.has(i) || e.add(n.row, n.match)
            for (let t of e.results()) (r.set(o(t), t), s++)
          }
          let c = t.size
          for (let [e, i] of a) {
            let a = t.get(e)
            null != a ? (c--, r.set(e, a.row)) : r.set(e, i)
          }
          return { keys: [...r.keys()], rows: [...r.values()], regularCount: s, hasMore: c > n }
        },
      },
    )
  },
  ycOY(e, t, a) {
    let i = "Please implement the plan.",
      n = "PLEASE IMPLEMENT THIS PLAN:"
    a.d(
      t,
      {},
      {
        BM: n,
        BR: i,
        yd: function (e) {
          return e === i || e.startsWith(n)
        },
      },
    )
  },
  qprd(e, t, a) {
    a.d(t, { n: () => s })
    var i = a("alUj"),
      n = a("niyd"),
      o = a("nDjx"),
      r = a("wwME")
    a("AApV")
    var l = (e) =>
      (0, i.jsxs)("svg", {
        xmlns: "http://www.w3.org/2000/svg",
        width: 88,
        height: 77,
        viewBox: "0 0 88 77",
        fill: "none",
        ...e,
        children: [
          (0, i.jsx)("rect", { x: 16, y: 11, width: 56, height: 56, rx: 10, fill: "var(--color-surface)" }),
          (0, i.jsxs)("g", {
            transform: "translate(0 -5.5) scale(4.4)",
            children: [
              (0, i.jsx)("path", {
                d: "M2.0835 11.626C2.56664 11.626 2.95832 12.0179 2.9585 12.501V12.668C2.9585 13.3822 2.95931 13.8654 2.98975 14.2383C3.01935 14.6006 3.07245 14.7818 3.13525 14.9053C3.29105 15.211 3.54043 15.4604 3.84619 15.6162C3.96966 15.679 4.15089 15.7321 4.51318 15.7617C4.88611 15.7922 5.36926 15.793 6.0835 15.793H6.25049C6.73359 15.7931 7.12549 16.1848 7.12549 16.668C7.12549 17.1511 6.73359 17.5428 6.25049 17.543H6.0835C5.39804 17.543 4.83132 17.5435 4.37061 17.5059C3.89961 17.4674 3.46257 17.3844 3.05127 17.1748C2.41633 16.8513 1.90021 16.3351 1.57666 15.7002C1.36709 15.2889 1.28409 14.8519 1.24561 14.3809C1.20799 13.9201 1.2085 13.3534 1.2085 12.668V12.501C1.20867 12.0179 1.60036 11.626 2.0835 11.626Z",
                fill: "var(--color-chart-blue)",
              }),
              (0, i.jsx)("path", {
                d: "M17.9175 11.626C18.4002 11.6264 18.7923 12.0181 18.7925 12.501V12.668C18.7925 13.3534 18.793 13.9202 18.7554 14.3809C18.7169 14.8518 18.6338 15.2889 18.4243 15.7002C18.1009 16.335 17.5844 16.8512 16.9497 17.1748C16.5385 17.3843 16.1012 17.4674 15.6304 17.5059C15.1698 17.5435 14.6027 17.543 13.9175 17.543H13.7505C13.2672 17.543 12.8755 17.1512 12.8755 16.668C12.8755 16.1847 13.2672 15.793 13.7505 15.793H13.9175C14.6315 15.793 15.115 15.7922 15.4878 15.7617C15.85 15.7321 16.0314 15.679 16.1548 15.6162C16.4604 15.4604 16.709 15.2109 16.8647 14.9053C16.9276 14.7818 16.9816 14.6007 17.0112 14.2383C17.0417 13.8654 17.0425 13.3822 17.0425 12.668V12.501C17.0427 12.0179 17.4344 11.626 17.9175 11.626Z",
                fill: "var(--color-chart-blue)",
              }),
              (0, i.jsx)("path", {
                d: "M14.3765 5.24609C14.7142 4.90058 15.2682 4.89392 15.6138 5.23145C15.9593 5.56914 15.9659 6.12314 15.6284 6.46875L15.3667 6.73535L15.6284 7.00391C15.9658 7.34938 15.9598 7.90348 15.6147 8.24121C15.2694 8.57878 14.7153 8.5725 14.3774 8.22754L14.1431 7.98731L13.936 8.2002C13.5982 8.54528 13.0442 8.55148 12.6987 8.21387C12.3535 7.87611 12.3475 7.32207 12.6851 6.97656L12.9194 6.73535L12.6851 6.49609C12.3475 6.15048 12.3542 5.59649 12.6997 5.25879C13.0453 4.92139 13.5994 4.92797 13.937 5.27344L14.1431 5.48438L14.3765 5.24609Z",
                fill: "currentColor",
              }),
              (0, i.jsx)("path", {
                d: "M10.8364 5.04297C11.3194 5.04328 11.7114 5.43491 11.7114 5.91797V7.53027C11.7112 8.01318 11.3193 8.40496 10.8364 8.40527H9.22412C8.74098 8.40527 8.3493 8.01337 8.34912 7.53027V5.91797C8.34912 5.43472 8.74087 5.04297 9.22412 5.04297H10.8364Z",
                fill: "currentColor",
              }),
              (0, i.jsx)("path", {
                d: "M6.25049 2.45703C6.73359 2.45721 7.12549 2.84889 7.12549 3.33203C7.12549 3.81517 6.73359 4.20686 6.25049 4.20703H6.0835C5.36926 4.20703 4.88611 4.20784 4.51318 4.23828C4.15089 4.26788 3.96966 4.32098 3.84619 4.38379C3.54043 4.53958 3.29105 4.78896 3.13525 5.09473C3.07245 5.2182 3.01935 5.39943 2.98975 5.76172C2.95931 6.13465 2.9585 6.6178 2.9585 7.33203V7.49902C2.95832 7.98212 2.56664 8.37402 2.0835 8.37402C1.60036 8.37402 1.20867 7.98212 1.2085 7.49902V7.33203C1.2085 6.64657 1.20799 6.07986 1.24561 5.61914C1.28409 5.14815 1.36709 4.7111 1.57666 4.29981C1.90021 3.66486 2.41633 3.14875 3.05127 2.8252C3.46257 2.61563 3.89961 2.53262 4.37061 2.49414C4.83132 2.45652 5.39804 2.45703 6.0835 2.45703H6.25049Z",
                fill: "var(--color-chart-blue)",
              }),
              (0, i.jsx)("path", {
                d: "M13.9175 2.45703C14.6027 2.45703 15.1698 2.45651 15.6304 2.49414C16.1012 2.53264 16.5385 2.61569 16.9497 2.8252C17.5844 3.14879 18.1009 3.66501 18.4243 4.29981C18.6338 4.71107 18.7169 5.14821 18.7554 5.61914C18.793 6.07984 18.7925 6.6466 18.7925 7.33203V7.49902C18.7923 7.98186 18.4002 8.37358 17.9175 8.37402C17.4344 8.374 17.0427 7.9821 17.0425 7.49902V7.33203C17.0425 6.61783 17.0417 6.13464 17.0112 5.76172C16.9816 5.39926 16.9276 5.2182 16.8647 5.09473C16.709 4.78908 16.4604 4.53961 16.1548 4.38379C16.0314 4.32097 15.85 4.26791 15.4878 4.23828C15.115 4.20783 14.6315 4.20703 13.9175 4.20703H13.7505C13.2672 4.20703 12.8755 3.81528 12.8755 3.33203C12.8755 2.84878 13.2672 2.45703 13.7505 2.45703H13.9175Z",
                fill: "var(--color-chart-blue)",
              }),
              (0, i.jsx)("path", {
                d: "M6.7876 5.84961C7.27085 5.84961 7.6626 6.24136 7.6626 6.72461C7.6626 7.20786 7.27085 7.59961 6.7876 7.59961H4.99072C4.50762 7.59944 4.11572 7.20775 4.11572 6.72461C4.11572 6.24147 4.50762 5.84978 4.99072 5.84961H6.7876Z",
                fill: "currentColor",
              }),
            ],
          }),
        ],
      })
    function s(e) {
      let t,
        a = (0, n.c)(4),
        { className: s } = e,
        { platform: c } = (0, r.V)()
      if ("windows" === c) {
        let e
        return (
          a[0] !== s ? ((e = (0, i.jsx)(l, { "aria-hidden": !0, className: s })), (a[0] = s), (a[1] = e)) : (e = a[1]),
          e
        )
      }
      return (
        a[2] !== s
          ? ((t = (0, i.jsx)("img", { alt: "", "aria-hidden": !0, className: s, src: o })), (a[2] = s), (a[3] = t))
          : (t = a[3]),
        t
      )
    }
  },
  uNjk(e, t, a) {
    a.d(t, { L: () => f, J: () => g })
    var i = a("X6Vn"),
      n = a("GaA7"),
      o = a("TpZC"),
      r = a("Nwp9"),
      l = a("alUj"),
      s = a("niyd"),
      c = a("Uokk"),
      u = a("qprd"),
      d = a("ygO2"),
      p = a("fUne"),
      h = a("mUDD")
    function m(e) {
      let t,
        a,
        i,
        n,
        o,
        r,
        m,
        f,
        g,
        v,
        y,
        w = (0, s.c)(19),
        { onClose: C, onContinue: b } = e
      return (
        w[0] !== C || w[1] !== b
          ? ((t = (e) => {
              ;(e.preventDefault(), C(), b())
            }),
            (w[0] = C),
            (w[1] = b),
            (w[2] = t))
          : (t = w[2]),
        w[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, l.jsx)(p.L3, {
              className: "sr-only",
              children: (0, l.jsx)(c.A, {
                id: "composer.appshotCapture.firstUse.title",
                defaultMessage: "Enable Appshots",
              }),
            })),
            (w[3] = a))
          : (a = w[3]),
        w[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((i = (0, l.jsx)(p.rr, {
              className: "sr-only",
              children: (0, l.jsx)(c.A, {
                id: "composer.appshotCapture.firstUse.description",
                defaultMessage:
                  "Appshots let you attach your current window to a message. They include all window text, even what\u2019s scrolled out of view.",
              }),
            })),
            (w[4] = i))
          : (i = w[4]),
        w[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, l.jsx)("div", {
              className: "mb-6 flex justify-start",
              children: (0, l.jsx)(u.n, { className: "h-[77px] w-[88px] object-contain" }),
            })),
            (w[5] = n))
          : (n = w[5]),
        w[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, l.jsxs)(h.OO, {
              children: [
                n,
                (0, l.jsx)(h.c7, {
                  title: (0, l.jsx)(c.A, {
                    id: "composer.appshotCapture.firstUse.title",
                    defaultMessage: "Enable Appshots",
                  }),
                  subtitle: (0, l.jsx)(c.A, {
                    id: "composer.appshotCapture.firstUse.description",
                    defaultMessage:
                      "Appshots let you attach your current window to a message. They include all window text, even what\u2019s scrolled out of view.",
                  }),
                }),
              ],
            })),
            (w[6] = o))
          : (o = w[6]),
        w[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, l.jsx)(c.A, { id: "composer.appshotCapture.firstUse.cancel", defaultMessage: "Cancel" })),
            (w[7] = r))
          : (r = w[7]),
        w[8] !== C
          ? ((m = (0, l.jsx)(d.$, { color: "ghost", type: "button", onClick: C, children: r })), (w[8] = C), (w[9] = m))
          : (m = w[9]),
        w[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, l.jsx)(d.$, {
              type: "submit",
              children: (0, l.jsx)(c.A, { id: "composer.appshotCapture.firstUse.continue", defaultMessage: "Enable" }),
            })),
            (w[10] = f))
          : (f = w[10]),
        w[11] !== m
          ? ((g = (0, l.jsx)(h.OO, { children: (0, l.jsxs)(h.Es, { children: [m, f] }) })), (w[11] = m), (w[12] = g))
          : (g = w[12]),
        w[13] !== t || w[14] !== g
          ? ((v = (0, l.jsxs)(h.R4, { as: "form", onSubmit: t, children: [a, i, o, g] })),
            (w[13] = t),
            (w[14] = g),
            (w[15] = v))
          : (v = w[15]),
        w[16] !== C || w[17] !== v
          ? ((y = (0, l.jsx)(p.lG, { open: !0, onOpenChange: C, size: "compact", children: v })),
            (w[16] = C),
            (w[17] = v),
            (w[18] = y))
          : (y = w[18]),
        y
      )
    }
    let f = (0, r.m3)("has-accepted-appshot-intro", !1)
    function g(e, t) {
      e.get(f)
        ? t()
        : ((0, o.r)(n.appServices?.desktopApplication?.showMainWindow({ stealFocus: !0 })),
          (0, i.qf)(e, m, {
            onContinue: () => {
              ;(e.set(f, !0), t())
            },
          }))
    }
  },
  ADtt(e, t, a) {
    var i = a("niyd"),
      n = a("fo2r"),
      o = a("AApV"),
      r = a("ho10"),
      l = a("wD9O"),
      s = a("Nxsk"),
      c = a("Lo68"),
      u = a("Sd8U"),
      d = a("rnJN")
    let p = { alpha: 1, blue: 255, green: 255, red: 255 }
    function h(e) {
      let t = document.createElement("div")
      ;((t.className = "text-default"),
        (t.style.height = "1px"),
        (t.style.left = "0"),
        (t.style.pointerEvents = "none"),
        (t.style.position = "absolute"),
        (t.style.top = "0"),
        (t.style.visibility = "hidden"),
        (t.style.width = "1px"),
        e.appendChild(t))
      try {
        let e = window.getComputedStyle(t),
          a = (function (e, t) {
            let a = t ?? { ...p, alpha: 0 },
              i = e.parentElement
            for (; a.alpha < 1 && null != i;) {
              let e = g(window.getComputedStyle(i).backgroundColor)
              ;(null != e && e.alpha > 0 && (a = m(a, e)), (i = i.parentElement))
            }
            return (a.alpha < 1 && (a = m(a, p)), a)
          })(t, g(e.backgroundColor)),
          i = m(g(e.color) ?? p, a)
        return { backgroundColor: f(a), primaryTextColor: f(i) }
      } finally {
        t.remove()
      }
    }
    function m(e, t) {
      let a = e.alpha + t.alpha * (1 - e.alpha)
      return a <= 0
        ? { ...p, alpha: 0 }
        : {
            alpha: a,
            blue: (e.blue * e.alpha + t.blue * t.alpha * (1 - e.alpha)) / a,
            green: (e.green * e.alpha + t.green * t.alpha * (1 - e.alpha)) / a,
            red: (e.red * e.alpha + t.red * t.alpha * (1 - e.alpha)) / a,
          }
    }
    function f(e) {
      return { blue: C(e.blue), green: C(e.green), red: C(e.red) }
    }
    function g(e) {
      let t = e.trim().toLowerCase()
      if (0 === t.length || "transparent" === t) return null
      let a = (function (e) {
        let t = e.match(/^rgba?\((.*)\)$/i)?.[1]
        if (null == t) return null
        let [a, i] = t.includes("/") ? t.split("/").map((e) => e.trim()) : [t, void 0],
          n = a
            .split(/[,\s]+/)
            .map((e) => e.trim())
            .filter(Boolean),
          o = null == i && n.length >= 4 ? n.pop() : void 0
        return n.length < 3 ? null : { alpha: y(i ?? o), blue: v(n[2], 255), green: v(n[1], 255), red: v(n[0], 255) }
      })(t)
      if (null != a) return a
      let i = (function (e) {
        let t = e.match(/^color\(\s*srgb\s+(.*)\)$/i)?.[1]
        if (null == t) return null
        let [a, i] = t.includes("/") ? t.split("/").map((e) => e.trim()) : [t, void 0],
          n = a
            .split(/\s+/)
            .map((e) => e.trim())
            .filter(Boolean)
        return n.length < 3 ? null : { alpha: y(i), blue: v(n[2], 1), green: v(n[1], 1), red: v(n[0], 1) }
      })(t)
      if (null != i) return i
      let n = (0, d.F)(t)
      if (null == n) return null
      let [o, r, l, s] = n
      return { alpha: s / 255, blue: l, green: r, red: o }
    }
    function v(e, t) {
      if (null == e) return 0
      if (e.endsWith("%")) return (Number.parseFloat(e) / 100) * 255
      let a = Number.parseFloat(e)
      return 1 === t ? 255 * a : a
    }
    function y(e) {
      return null == e ? 1 : e.endsWith("%") ? w(Number.parseFloat(e) / 100) : w(Number.parseFloat(e))
    }
    function w(e) {
      return Number.isFinite(e) ? Math.min(1, Math.max(0, e)) : 1
    }
    function C(e) {
      return Number.isFinite(e) ? Math.min(255, Math.max(0, Math.round(e))) : 0
    }
    a.d(
      t,
      {},
      {
        b: h,
        q: function (e) {
          let t,
            a,
            d,
            p,
            m,
            f,
            g,
            v,
            y = (0, i.c)(27),
            { attachmentTrayGrowthDirection: w } = e,
            C = (0, n.gh)(u.PR),
            b = (0, n.Ul)(s.eU),
            M = (0, n.Ul)(s.dc),
            E = (0, n.Ul)(s.XF),
            x = (0, l.dz)(),
            A = (0, o.useRef)(null),
            I = (0, o.useRef)(null),
            S = (0, o.useRef)(null)
          y[0] !== w || y[1] !== x
            ? ((t = (e) => {
                let t = I.current
                if (null == t) return null
                let a = t.getBoundingClientRect(),
                  i = window.getComputedStyle(t),
                  n = t.querySelector("[data-composer-attachments-scroll-container]") ?? S.current,
                  o = null == n ? null : window.getComputedStyle(n),
                  r = t.querySelector("[data-composer-attachments-row]") ?? S.current,
                  l = A.current,
                  s =
                    null == l
                      ? null
                      : Array.from(t.querySelectorAll("[data-appshot-capture-request-id]")).find(
                          (e) => e.dataset.appshotCaptureRequestId === l,
                        )
                A.current = null
                let u =
                    s?.getBoundingClientRect().left ??
                    a.left +
                      (parseFloat(i.paddingLeft || "0") + parseFloat(o?.paddingLeft || "0")) * x -
                      (n?.scrollLeft ?? 0) * x,
                  d = a.top + (parseFloat(i.paddingTop || "0") + parseFloat(o?.paddingTop || "0")) * x,
                  p = h(t),
                  m = r === n ? (parseFloat(o?.paddingTop || "0") + parseFloat(o?.paddingBottom || "0")) * x : 0,
                  f = Math.max(0, (r?.getBoundingClientRect().height ?? 0) - m),
                  g = Math.max(0, -parseFloat(o?.marginTop || "0") - parseFloat(o?.marginBottom || "0")) * x,
                  v =
                    Number.parseFloat(
                      i.getPropertyValue("--composer-attachment-tray-upward-growth-fraction") ||
                        ("up" === w ? "1" : "0"),
                    ) *
                    Math.max(
                      0,
                      (function (e, t) {
                        let a = e.windowTitle?.trim() || e.name.trim(),
                          i = 140 * t
                        if (0 === a.length) return (0, c._)(Math.ceil(i) / t)
                        let n = Math.max(window.devicePixelRatio || 1, 1),
                          o = Math.ceil(16.021484375 * n) / n
                        return (0, c._)(Math.ceil(i + 4 + o) / t)
                      })(e, x) *
                        x -
                        f +
                        g,
                    )
                return {
                  backgroundColor: p.backgroundColor,
                  cornerRadius: 0,
                  height: 140 * x,
                  primaryTextColor: p.primaryTextColor,
                  transitionSnapshotScale: x,
                  width: 232 * x,
                  x: u,
                  y: d - v,
                }
              }),
              (y[0] = w),
              (y[1] = x),
              (y[2] = t))
            : (t = y[2])
          let _ = t
          y[3] !== C
            ? ((a = (e) => {
                if (C.get(s.eU).some((t) => t.requestId === e)) {
                  A.current = e
                  return
                }
                ;(0, r.flushSync)(() => {
                  ;((A.current = e), (0, s.$v)(C, e))
                })
              }),
              (y[3] = C),
              (y[4] = a))
            : (a = y[4])
          let R = a
          y[5] !== C ? ((d = (e) => (0, s.s1)(C, e)), (y[5] = C), (y[6] = d)) : (d = y[6])
          let O = d
          y[7] !== C
            ? ((p = (e, t) => {
                ;(0, s.vB)(C, e, t)
              }),
              (y[7] = C),
              (y[8] = p))
            : (p = y[8])
          let T = p
          y[9] !== C
            ? ((m = (e, t) => {
                ;(0, r.flushSync)(() => {
                  ;(0, s.j6)(C, e, t)
                })
              }),
              (y[9] = C),
              (y[10] = m))
            : (m = y[10])
          let k = m
          y[11] !== C
            ? ((f = (e, t) => (A.current === e && (A.current = null), (0, s.EU)(C, e, t))), (y[11] = C), (y[12] = f))
            : (f = y[12])
          let P = f
          y[13] !== C
            ? ((g = () => {
                ;((0, s.zY)(C), (A.current = null))
              }),
              (y[13] = C),
              (y[14] = g))
            : (g = y[14])
          let N = g,
            L = b.length > 0
          return (
            y[15] !== M ||
            y[16] !== E ||
            y[17] !== N ||
            y[18] !== _ ||
            y[19] !== T ||
            y[20] !== O ||
            y[21] !== k ||
            y[22] !== P ||
            y[23] !== R ||
            y[24] !== b ||
            y[25] !== L
              ? ((v = {
                  appshotCaptureKeysByImageName: M,
                  appshotCaptureRequestIds: E,
                  attachmentsContainerRef: I,
                  attachmentsRowRef: S,
                  clearPendingCaptures: N,
                  getAnimationDestinationFrame: _,
                  handleCaptureAttached: O,
                  handleCaptureAnimationDuration: T,
                  handleCaptureFinalSnapshot: k,
                  handleCaptureSettled: P,
                  handleCaptureStarted: R,
                  hasPendingCaptures: L,
                  pendingCaptures: b,
                }),
                (y[15] = M),
                (y[16] = E),
                (y[17] = N),
                (y[18] = _),
                (y[19] = T),
                (y[20] = O),
                (y[21] = k),
                (y[22] = P),
                (y[23] = R),
                (y[24] = b),
                (y[25] = L),
                (y[26] = v))
              : (v = y[26]),
            v
          )
        },
      },
    )
  },
  xJjI(e, t, a) {
    a.d(t, { r: () => C, h: () => b })
    var i = a("alUj"),
      n = a("niyd"),
      o = a("ceT1"),
      r = a("on57"),
      l = a("HgnK"),
      s = a("nucZ"),
      c = a("fo2r"),
      u = a("AApV"),
      d = a("Dh3m"),
      p = a("OWtl"),
      h = a("Nwp9"),
      m = a("PPl1"),
      f = a("jptJ"),
      g = a("PhRx")
    let v = { damping: 20, mass: 0.7, stiffness: 420, type: "spring" },
      y = {
        "top-start": "top-0 left-0",
        "top-end": "top-0 right-0",
        "bottom-start": "bottom-0 left-0",
        "bottom-end": "right-7 bottom-0",
      },
      w = (0, h.m3)("avatar-mascot-notification-badge-corner", "top-end")
    function C(e) {
      let t,
        a,
        l,
        s,
        c,
        d,
        p,
        h,
        f = (0, n.c)(27),
        {
          animationPaused: g,
          ariaLabel: v,
          className: y,
          directionalRunHeading: w,
          lookFrame: C,
          notificationBadge: M,
          onContextMenu: E,
          source: x,
          state: A,
          style: I,
          transientState: S,
        } = e,
        _ = void 0 !== g && g,
        [R, O] = (0, u.useState)(!1),
        T = S ?? (R ? "jumping" : void 0 === A ? "idle" : A),
        k = "idle" === T || "running" === T || "waving" === T
      f[0] !== _ || f[1] !== T || f[2] !== C || f[3] !== k
        ? ((t = (k ? C : null) ?? (_ ? (0, o.kx)((0, o._s)(T, !0).frames, 0) : null)),
          (f[0] = _),
          (f[1] = T),
          (f[2] = C),
          (f[3] = k),
          (f[4] = t))
        : (t = f[4])
      let P = t,
        N = null != M
      ;(null != v && (a = N ? "group" : "img"),
        f[5] !== y
          ? ((l = (0, r.A)(
              "codex-avatar-button relative flex cursor-interaction items-center justify-center active:cursor-grabbing",
              y,
            )),
            (f[5] = y),
            (f[6] = l))
          : (l = f[6]))
      let L = (null == v && !N) || void 0
      return (
        f[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = () => {
              O(!0)
            }),
            (c = () => {
              O(!1)
            }),
            (f[7] = s),
            (f[8] = c))
          : ((s = f[7]), (c = f[8])),
        f[9] !== _ || f[10] !== T || f[11] !== w || f[12] !== P || f[13] !== x
          ? ((d = (0, i.jsx)(o.bH, {
              animationPaused: _,
              assetMap: m.A,
              className: "codex-avatar-root relative z-10",
              directionalRunHeading: w,
              lookFrame: P,
              source: x,
              state: T,
            })),
            (f[9] = _),
            (f[10] = T),
            (f[11] = w),
            (f[12] = P),
            (f[13] = x),
            (f[14] = d))
          : (d = f[14]),
        f[15] !== N || f[16] !== M
          ? ((p = N ? (0, i.jsx)(b, { notificationBadge: M }) : null), (f[15] = N), (f[16] = M), (f[17] = p))
          : (p = f[17]),
        f[18] !== v ||
        f[19] !== E ||
        f[20] !== a ||
        f[21] !== I ||
        f[22] !== l ||
        f[23] !== L ||
        f[24] !== d ||
        f[25] !== p
          ? ((h = (0, i.jsxs)("div", {
              className: l,
              "data-avatar-mascot": "true",
              "data-testid": "avatar-mascot-button",
              "aria-hidden": L,
              "aria-label": v,
              role: a,
              onContextMenu: E,
              onPointerEnter: s,
              onPointerLeave: c,
              style: I,
              children: [d, p],
            })),
            (f[18] = v),
            (f[19] = E),
            (f[20] = a),
            (f[21] = I),
            (f[22] = l),
            (f[23] = L),
            (f[24] = d),
            (f[25] = p),
            (f[26] = h))
          : (h = f[26]),
        h
      )
    }
    function b(e) {
      let t,
        a,
        o,
        h,
        m,
        C,
        b,
        M,
        E,
        x,
        A,
        I,
        S,
        _,
        R,
        O,
        T,
        k,
        P,
        N,
        L,
        D,
        F = (0, n.c)(83),
        {
          animatesExit: V,
          contentVisibilityAnimation: q,
          ignoresReducedMotion: j,
          isContentVisible: U,
          notificationBadge: H,
          nativeCornerRadius: B,
          onAnimationFrame: X,
          presentationPosition: W,
        } = e,
        z = void 0 !== V && V,
        Y = void 0 === U || U,
        G = (0, c.gh)(p.u),
        $ = (0, c.Ul)(w) ?? "top-end",
        [K, Q] = (0, u.useState)(null),
        Z = (0, u.useRef)(null),
        J = (0, u.useRef)(!1),
        ee = (0, l.I)() && !(void 0 !== j && j)
      F[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { duration: 0 }), (F[0] = t)) : (t = F[0])
      let et = t
      ;(null != q && (et = Y ? q.revealTransition : d.Wm),
        F[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (e) => {
              0 === e.button &&
                (e.stopPropagation(),
                e.currentTarget.setPointerCapture?.(e.pointerId),
                (Z.current = {
                  hasMoved: !1,
                  pointerId: e.pointerId,
                  startClientX: e.clientX,
                  startClientY: e.clientY,
                }))
            }),
            (F[1] = a))
          : (a = F[1]))
      let ea = a
      F[2] === Symbol.for("react.memo_cache_sentinel")
        ? ((o = (e) => {
            let t = Z.current
            if (null == t || t.pointerId !== e.pointerId) return
            e.stopPropagation()
            let a = e.clientX - t.startClientX,
              i = e.clientY - t.startClientY
            ;(!t.hasMoved && 4 > Math.abs(a) && 4 > Math.abs(i)) ||
              (e.preventDefault(), (t.hasMoved = !0), Q({ x: a, y: i }))
          }),
          (F[2] = o))
        : (o = F[2])
      let ei = o
      F[3] !== G
        ? ((h = (e) => {
            let t = Z.current
            if (
              null != t &&
              t.pointerId === e.pointerId &&
              (e.stopPropagation(),
              (Z.current = null),
              e.currentTarget.hasPointerCapture?.(e.pointerId) && e.currentTarget.releasePointerCapture?.(e.pointerId),
              t.hasMoved)
            ) {
              let t = e.currentTarget.closest("[data-avatar-mascot='true']")?.getBoundingClientRect()
              ;(null != t &&
                G.set(
                  w,
                  (function ({ avatarBounds: e, clientX: t, clientY: a }) {
                    let i = a < e.top + e.height / 2 ? "top" : "bottom",
                      n = t < e.left + e.width / 2 ? "start" : "end"
                    return `${i}-${n}`
                  })({ avatarBounds: t, clientX: e.clientX, clientY: e.clientY }),
                ),
                Q(null),
                e.preventDefault(),
                (J.current = !0),
                window.setTimeout(() => {
                  J.current = !1
                }, 0))
            }
          }),
          (F[3] = G),
          (F[4] = h))
        : (h = F[4])
      let en = h
      F[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((m = (e) => {
            let t = Z.current
            ;(e.stopPropagation(),
              (Z.current = null),
              Q(null),
              null != t &&
                e.currentTarget.hasPointerCapture?.(t.pointerId) &&
                e.currentTarget.releasePointerCapture?.(t.pointerId))
          }),
          (F[5] = m))
        : (m = F[5])
      let eo = m
      F[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((C = () => {
            ;((Z.current = null), Q(null))
          }),
          (F[6] = C))
        : (C = F[6])
      let er = C
      F[7] !== H
        ? ((b = (e) => {
            if ((e.stopPropagation(), J.current)) {
              ;((J.current = !1), e.preventDefault())
              return
            }
            H.onClick()
          }),
          (F[7] = H),
          (F[8] = b))
        : (b = F[8])
      let el = b,
        es = null == W ? y[$] : null,
        ec = null == K ? void 0 : `${K.x}px ${K.y}px`,
        eu = H.isGlassy,
        ed = eu && H.isIconOnly,
        ep = null == W,
        eh = eu && null != q && null != W,
        em = Y ? d.P7 : d.y1
      F[9] !== eh || F[10] !== W
        ? ((M = eh ? { height: W.height, left: W.left, top: W.top, width: W.width } : {}),
          (F[9] = eh),
          (F[10] = W),
          (F[11] = M))
        : (M = F[11])
      let ef = M,
        eg = v
      if (ee) {
        let e
        ;(F[12] === Symbol.for("react.memo_cache_sentinel") ? ((e = { duration: 0 }), (F[12] = e)) : (e = F[12]),
          (eg = e))
      } else if (eh) {
        let e
        ;(F[13] !== em
          ? ((e = { default: v, borderRadius: em, height: em, left: em, top: em, width: em }),
            (F[13] = em),
            (F[14] = e))
          : (e = F[14]),
          (eg = e))
      }
      F[15] !== ee ? ((E = ee ? { scale: 1, y: 0 } : { scale: 0.7, y: 3 }), (F[15] = ee), (F[16] = E)) : (E = F[16])
      let ev = E,
        ey = eu ? (void 0 === B ? 12 : B) : void 0,
        ew = eu && !ed
      F[17] !== ey || F[18] !== ef
        ? ((x = { ...ef, borderRadius: ey, opacity: 1, scale: 1, y: 0 }), (F[17] = ey), (F[18] = ef), (F[19] = x))
        : (x = F[19])
      let eC = H.ariaLabel
      F[20] !== Y ||
      F[21] !== eu ||
      F[22] !== ed ||
      F[23] !== ep ||
      F[24] !== ew ||
      F[25] !== H.isGlassy ||
      F[26] !== es ||
      F[27] !== ee
        ? ((A = (0, r.A)(
            eu && g.A.Material,
            ew && f.A.nativeTint,
            "no-drag absolute z-40 flex select-none items-center justify-center rounded-full border text-xs leading-none font-medium focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            ep ? "cursor-grab touch-none active:cursor-grabbing" : "cursor-interaction",
            es,
            { "shadow-sm": !eu, "hover:not-active:scale-106": !eu && !ee, "border-border/60": !H.isGlassy },
            eu &&
              "before:pointer-events-none before:absolute before:inset-0 before:rounded-full before:content-[''] enabled:active:before:bg-text/12 forced-colors:!border-[ButtonBorder] forced-colors:!bg-[ButtonFace] forced-colors:!text-[ButtonText] forced-colors:backdrop-blur-none dark:enabled:active:before:bg-text/15 [@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none",
            { "!border-transparent": eu && !Y, "text-default": ed },
            "size-6 p-0",
          )),
          (F[20] = Y),
          (F[21] = eu),
          (F[22] = ed),
          (F[23] = ep),
          (F[24] = ew),
          (F[25] = H.isGlassy),
          (F[26] = es),
          (F[27] = ee),
          (F[28] = A))
        : (A = F[28])
      let eb = ew ? H.nativeTint : void 0,
        eM = eu ? "mascot-badge" : void 0,
        eE = null == W ? void 0 : "mascot-badge"
      ;(F[29] !== ev.scale || F[30] !== ev.y || F[31] !== ey
        ? ((I = { borderRadius: ey, opacity: 0, scale: ev.scale, y: ev.y }),
          (F[29] = ev.scale),
          (F[30] = ev.y),
          (F[31] = ey),
          (F[32] = I))
        : (I = F[32]),
        F[33] !== z || F[34] !== ev.scale || F[35] !== ev.y
          ? ((S = z
              ? { opacity: 0, scale: ev.scale, transition: { duration: 0.16, ease: "easeOut" }, y: ev.y }
              : void 0),
            (F[33] = z),
            (F[34] = ev.scale),
            (F[35] = ev.y),
            (F[36] = S))
          : (S = F[36]))
      let ex = null == W || eh ? void 0 : "position"
      ;(F[37] !== en || F[38] !== ep
        ? ((_ = ep && {
            onLostPointerCapture: er,
            onPointerCancel: eo,
            onPointerDown: ea,
            onPointerMove: ei,
            onPointerUp: en,
          }),
          (F[37] = en),
          (F[38] = ep),
          (F[39] = _))
        : (_ = F[39]),
        F[40] !== eh || F[41] !== W ? ((R = eh ? {} : W), (F[40] = eh), (F[41] = W), (F[42] = R)) : (R = F[42]),
        F[43] !== ew || F[44] !== H.backgroundColor
          ? ((O = ew ? { "--avatar-overlay-material-background": H.backgroundColor } : {}),
            (F[43] = ew),
            (F[44] = H.backgroundColor),
            (F[45] = O))
          : (O = F[45]))
      let eA = eu ? void 0 : H.backgroundColor,
        eI = ed ? void 0 : H.foregroundColor
      F[46] !== R || F[47] !== O || F[48] !== eA || F[49] !== eI || F[50] !== ec
        ? ((T = { ...R, ...O, backgroundColor: eA, color: eI, translate: ec }),
          (F[46] = R),
          (F[47] = O),
          (F[48] = eA),
          (F[49] = eI),
          (F[50] = ec),
          (F[51] = T))
        : (T = F[51])
      let eS = eg
      F[52] !== eu || F[53] !== ee
        ? ((k = ee || eu ? void 0 : { scale: 0.94 }), (F[52] = eu), (F[53] = ee), (F[54] = k))
        : (k = F[54])
      let e_ = Y ? 0 : (q?.hiddenBlurRadiusPx ?? 0)
      F[55] !== e_ ? ((P = (0, d.BP)(e_)), (F[55] = e_), (F[56] = P)) : (P = F[56])
      let eR = +!!Y,
        eO = Y || null == q ? 1 : q.hiddenScale
      return (
        F[57] !== P || F[58] !== eR || F[59] !== eO
          ? ((N = { filter: P, opacity: eR, scale: eO }), (F[57] = P), (F[58] = eR), (F[59] = eO), (F[60] = N))
          : (N = F[60]),
        F[61] !== et || F[62] !== H.content || F[63] !== N
          ? ((L = (0, i.jsx)(s.P.span, {
              animate: N,
              className: "flex items-center justify-center",
              initial: !1,
              transition: et,
              children: H.content,
            })),
            (F[61] = et),
            (F[62] = H.content),
            (F[63] = N),
            (F[64] = L))
          : (L = F[64]),
        F[65] !== eg ||
        F[66] !== el ||
        F[67] !== ey ||
        F[68] !== H.ariaLabel ||
        F[69] !== X ||
        F[70] !== x ||
        F[71] !== A ||
        F[72] !== eb ||
        F[73] !== eM ||
        F[74] !== eE ||
        F[75] !== I ||
        F[76] !== S ||
        F[77] !== ex ||
        F[78] !== _ ||
        F[79] !== T ||
        F[80] !== k ||
        F[81] !== L
          ? ((D = (0, i.jsx)(s.P.button, {
              type: "button",
              animate: x,
              "aria-label": eC,
              className: A,
              "data-avatar-overlay-native-corner-radius": ey,
              "data-avatar-overlay-native-tint": eb,
              "data-avatar-overlay-native-surface-id": eM,
              "data-testid": "avatar-overlay-notification-badge",
              "data-avatar-overlay-hit-region": eE,
              initial: I,
              exit: S,
              onClick: el,
              onUpdate: X,
              layout: ex,
              ..._,
              style: T,
              transition: eS,
              whileTap: k,
              children: L,
            })),
            (F[65] = eg),
            (F[66] = el),
            (F[67] = ey),
            (F[68] = H.ariaLabel),
            (F[69] = X),
            (F[70] = x),
            (F[71] = A),
            (F[72] = eb),
            (F[73] = eM),
            (F[74] = eE),
            (F[75] = I),
            (F[76] = S),
            (F[77] = ex),
            (F[78] = _),
            (F[79] = T),
            (F[80] = k),
            (F[81] = L),
            (F[82] = D))
          : (D = F[82]),
        D
      )
    }
  },
  Zbgt(e, t, a) {
    a.d(t, { AvatarOverlayNativePage: () => nL })
    var i = a("alUj"),
      n = a("niyd"),
      o = a("RqCy"),
      r = a("iRMi"),
      l = a("SZCv"),
      s = a.n(l),
      c = a("HVBu"),
      u = a.n(c),
      d = a("PGrW"),
      p = a("meUz"),
      h = a("I3F6"),
      m = a("RAsy"),
      f = a("AApV"),
      g = a("ho10"),
      v = a("VsZQ"),
      y = a("H5Qk"),
      w = a("eYlV"),
      C = a("ChYf"),
      b = a("Dgwo"),
      M = a("binO"),
      E = a("Biv6"),
      x = a("whfw"),
      A = a("lqHG"),
      I = a("ycOY"),
      S = a("PAzX"),
      _ = a("HUHI"),
      R = a("ZwwR"),
      O = a("uNjk"),
      T = a("ADtt"),
      k = a("OFP1"),
      P = a("cFUD"),
      N = a("SqlE"),
      L = a("dYlv"),
      D = a("CSxw"),
      F = a("vIXB"),
      V = a("I1cu"),
      q = a("uIyc"),
      j = a("V7vi"),
      U = a("bVeK"),
      H = a("SGsN"),
      B = a("YXXI"),
      X = a("rxzY"),
      W = a("TL6G"),
      z = a("yGJW"),
      Y = a("oRak"),
      G = a("kfGJ")
    function $(e) {
      return e.occurredAtMs + 5e3
    }
    var K = a("mHH7"),
      Q = a("aPIw"),
      Z = a("WSqI"),
      J = a("lSdY"),
      ee = a("h6fL"),
      et = a("iS3i"),
      ea = a("gAqY"),
      ei = a("an0a"),
      en = a("fj7z"),
      eo = a("TYK1"),
      er = a("jiwy"),
      el = a("ho8L"),
      es = a("LBED"),
      ec = a("BqvN"),
      eu = a("V3Gm"),
      ed = a("gf0K"),
      ep = a("Io7L"),
      eh = a("aQYh"),
      em = a("vhyw"),
      ef = a("vCmo"),
      eg = a("xFSr"),
      ev = a("QVc9"),
      ey = a("XLpU"),
      ew = a("kXFg"),
      eC = a("XL6s"),
      eb = a("x7by"),
      eM = a("Nc5R"),
      eE = a("CpJm"),
      ex = a("GaA7"),
      eA = a("OWtl"),
      eI = a("KoM4"),
      eS = a("lx63"),
      e_ = a("jMec"),
      eR = a("OMIV"),
      eO = a("v2mk"),
      eT = a("WFY2")
    let ek = {
      chat: J.b.CHATGPT_PRODUCT_EXPERIENCE_CHAT,
      work: J.b.CHATGPT_PRODUCT_EXPERIENCE_WORK,
      codex: J.b.CHATGPT_PRODUCT_EXPERIENCE_CODEX,
    }
    var eP = a("pcVU"),
      eN = a("zRTd"),
      eL = a("NolR"),
      eD = a("TpZC"),
      eF = a("Sd8U"),
      eV = a("V3rO"),
      eq = a("RxZZ"),
      ej = a("qixt"),
      eU = a("VpTR"),
      eH = a("fo2r"),
      eB = a("F5fM"),
      eX = a("kshk"),
      eW = a("SPnB"),
      ez = a("B5Qz")
    class eY {
      service
      disposed = !1
      nextRequestId = 0
      subscription = null
      active = new Map()
      inactive = new eU.q({
        max: 200,
        disposeAfter: (e, t, a) => {
          "evict" === a && this.cells.publish(t)
        },
      })
      pendingByHost = new Map()
      cells
      constructor(e, t) {
        ;((this.service = e),
          (this.cells = (0, eB.mb)(t, {
            read: (e) => (this.active.get(e) ?? this.inactive.peek(e))?.snapshot ?? null,
            getServerSnapshot: () => null,
            autoDispose: 6e4,
          })))
      }
      subscribe(e, t) {
        let a = (0, ez.tJ)(e.hostId, e.threadId),
          i = this.active.get(a) ?? this.inactive.get(a),
          n =
            i?.snapshot.session === t
              ? i
              : {
                  snapshot: { session: t, summary: null, status: "unread" },
                  hostGeneration: null,
                  requestId: null,
                  observers: 0,
                }
        if (
          (this.inactive.delete(a),
          this.active.set(a, n),
          (n.observers += 1),
          "unread" === n.snapshot.status || "retryable" === n.snapshot.status)
        ) {
          ;((n.snapshot = { ...n.snapshot, status: "pending" }),
            this.cells.publish(a),
            0 === this.pendingByHost.size && queueMicrotask(() => this.flushReads()))
          let t = this.pendingByHost.get(e.hostId) ?? new Map()
          ;(t.set(e.threadId, n), this.pendingByHost.set(e.hostId, t))
        }
        return () => {
          ;((n.observers -= 1),
            0 === n.observers &&
              this.active.get(a) === n &&
              (this.active.delete(a),
              this.pendingByHost.get(e.hostId)?.delete(e.threadId) &&
                (n.snapshot = { ...n.snapshot, status: "unread" }),
              this.inactive.set(a, n)))
        }
      }
      dispose() {
        ;((this.disposed = !0),
          this.pendingByHost.clear(),
          this.inactive.clear(),
          this.active.clear(),
          null != this.subscription && this.subscription.then(eQ, () => {}))
      }
      getSubscription() {
        return (
          null == this.subscription &&
            (this.subscription = this.service
              .subscribe((e) => this.onEvent(e))
              .catch((e) => {
                throw ((this.subscription = null), e)
              })),
          this.subscription
        )
      }
      onEvent(e) {
        if (this.disposed) return
        if ("snapshot" === e.kind) {
          let t = new Map(e.summaries.map((e) => [e.threadId, e]))
          for (let a of e.threadIds) {
            let i = (0, ez.tJ)(e.hostId, a),
              n = this.active.get(i) ?? this.inactive.peek(i)
            n?.requestId === e.requestId &&
              ((n.hostGeneration = e.hostGeneration),
              (n.snapshot = { status: "loaded", session: n.snapshot.session, summary: t.get(a) ?? null }),
              this.cells.publish(i))
          }
          return
        }
        let { update: t } = e,
          a = (0, ez.tJ)(t.hostId, t.threadId),
          i = this.active.get(a) ?? this.inactive.peek(a)
        i?.hostGeneration === e.hostGeneration &&
          ((i.snapshot = {
            status: "loaded",
            session: i.snapshot.session,
            summary: null == t.summary ? null : { ...t, summary: t.summary },
          }),
          this.cells.publish(a))
      }
      flushReads() {
        for (let [e, t] of this.pendingByHost) t.size > 0 && this.load(e, t)
        this.pendingByHost.clear()
      }
      async load(e, t) {
        let a = this.nextRequestId++
        for (let e of t.values()) e.requestId = a
        try {
          let i = await this.getSubscription()
          if (
            (this.disposed,
            this.disposed || (await i.load({ hostId: e, threadIds: Array.from(t.keys()), requestId: a })))
          )
            return
        } catch (t) {
          eT.v.warning("Failed to load task summaries", { safe: {}, sensitive: { error: t, hostId: e } })
        }
        for (let [i, n] of t)
          n.requestId === a &&
            ((n.snapshot = { ...n.snapshot, status: "retryable" }), this.cells.publish((0, ez.tJ)(e, i)))
      }
    }
    let eG = (0, eH.SZ)(
        eA.u,
        () => null,
        ({ get: e, set: t, scope: a }) => {
          if (!e(eR.JW, "4128908571") || null == e(eW.chatGptAuthenticatedAccountId$)) return void t(null)
          e(eW.chatGptAuthenticatedUserId$)
          let i = ex.appServices?.threadTurnSummaries
          if (null == i) return void t(null)
          let n = new eY(i, a)
          return (t(n), () => n.dispose())
        },
      ),
      e$ = (0, eH.A4)(
        eA.u,
        (e) => null,
        (e, { get: t }) => (null == e ? void 0 : t(eG)?.subscribe(e, t(eX.S, e.hostId))),
      ),
      eK = (0, eH.i1)(eA.u, (e, { get: t }) => {
        if (null == e) return null
        let a = t(eG)
        if (null == a) return null
        t(e$, e)
        let i = t(a.cells.at((0, ez.tJ)(e.hostId, e.threadId)))
        return i?.session === t(eX.S, e.hostId) ? i.summary : null
      })
    function eQ(e) {
      let t = e.unsubscribe()
      if (null != t && Symbol.dispose in t) {
        let e = t[Symbol.dispose]
        "function" == typeof e && e.call(t)
      }
      e[Symbol.dispose]()
    }
    var eZ = a("hZax"),
      eJ = a("kpIY"),
      e0 = a("Nwp9")
    class e1 {
      timestamp = -1 / 0
      action = null
      travel = 0
      consumed = !1
      update({ deltaY: e, timestamp: t, isExpanded: a, notificationCount: i, expandsUpward: n, maxScrollOffset: o }) {
        if (i < 2) return a ? "scroll" : null
        let r = n ? -e : e
        return (t - this.timestamp > 180 &&
          ((this.travel = 0),
          (this.consumed = !1),
          a ? (this.action = r < 0 && 0 === o ? "collapse" : "scroll") : (this.action = r > 0 ? "expand" : null)),
        (this.timestamp = t),
        this.consumed)
          ? null
          : (a && o > 0 && (this.action = "scroll"), "expand" !== this.action && "collapse" !== this.action)
            ? a
              ? "scroll"
              : null
            : ((this.travel = Math.max(0, this.travel + ("expand" === this.action ? r : -r))), this.travel < 32)
              ? null
              : ((this.consumed = !0), this.action)
      }
    }
    let e2 = (0, y.YK)({
        running: { id: "avatarOverlay.statusRunning", defaultMessage: "Running" },
        runningFallbackBody: { id: "avatarOverlay.statusRunningSubtitle", defaultMessage: "Thinking" },
        waiting: { id: "avatarOverlay.statusWaiting", defaultMessage: "Needs input" },
        review: { id: "avatarOverlay.statusReview", defaultMessage: "Ready" },
        failed: { id: "avatarOverlay.statusFailed", defaultMessage: "Blocked" },
        info: { id: "avatarOverlay.statusInfo", defaultMessage: "Info" },
      }),
      e5 = {
        badgeBackgroundColor: "var(--color-background-info-soft)",
        badgeForegroundColor: "var(--color-text)",
        fallbackBodyMessage: e2.info,
        iconClassName: "icon-xs shrink-0 text-secondary",
        iconType: "clock",
        labelMessage: e2.info,
        mascotState: "idle",
      },
      e3 = { ...e5, mascotState: "waving" }
    function e4(e) {
      if (null == e) return e5
      if ("first-awake" === e.kind) return e3
      if (e.isLoading)
        return {
          badgeBackgroundColor: "var(--color-background-info-soft)",
          badgeForegroundColor: "var(--color-text)",
          fallbackBodyMessage: e2.runningFallbackBody,
          iconClassName: "icon-xs shrink-0 text-secondary",
          iconType: "spinner",
          labelMessage: e2.running,
          mascotState: "running",
        }
      switch (e.level) {
        case "warning":
          return {
            badgeBackgroundColor: "var(--color-text-warning)",
            badgeForegroundColor: "var(--color-surface-secondary)",
            fallbackBodyMessage: e2.waiting,
            iconClassName: "icon-xs shrink-0 text-warning",
            iconType: "warning",
            labelMessage: e2.waiting,
            mascotState: "waiting",
          }
        case "danger":
          return {
            badgeBackgroundColor: "var(--color-text-danger)",
            badgeForegroundColor: "var(--color-surface-secondary)",
            fallbackBodyMessage: e2.failed,
            iconClassName: "icon-xs shrink-0 text-danger",
            iconType: "warning",
            labelMessage: e2.failed,
            mascotState: "failed",
          }
        case "success":
          return {
            badgeBackgroundColor: "var(--color-chart-green)",
            badgeForegroundColor: "var(--color-surface-secondary)",
            fallbackBodyMessage: e2.review,
            iconClassName: "icon-xs shrink-0 text-chart-green",
            iconType: "check-circle",
            labelMessage: e2.review,
            mascotState: "review",
          }
        case "info":
          return e5
      }
    }
    var e6 = a("NFVO"),
      e7 = a("IgxH"),
      e8 = a("jXtE"),
      e9 = a("eKpk"),
      te = a("JxD3"),
      tt = a("veRW"),
      ta = a("G0uN"),
      ti = a("bZSE"),
      tn = a("m88r"),
      to = a("rwp7"),
      tr = a("C4Sc"),
      tl = a("G3U9"),
      ts = a("Faus"),
      tc = a("v1hC"),
      tu = a("vc9M"),
      td = a("sl5j"),
      tp = a("IJee"),
      th = a("g6Vb"),
      tm = a("Mrfa"),
      tf = a("l4nv"),
      tg = a("aAb3"),
      tv = a("elTP")
    let ty = (0, y.YK)({
      allow: { id: "avatarOverlay.waitingRequest.allow", defaultMessage: "Allow" },
      allowNetwork: { id: "avatarOverlay.waitingRequest.allowNetwork", defaultMessage: "Allow network" },
      allowOnce: { id: "avatarOverlay.waitingRequest.allowOnce", defaultMessage: "Allow once" },
      allowTarget: { id: "avatarOverlay.waitingRequest.allowTarget", defaultMessage: "Allow {target}" },
      apply: { id: "avatarOverlay.waitingRequest.apply", defaultMessage: "Apply" },
      applyChanges: { id: "avatarOverlay.waitingRequest.applyChanges", defaultMessage: "Apply changes" },
      askQuestion: { id: "avatarOverlay.waitingRequest.askQuestion", defaultMessage: "Ask a question" },
      answerTarget: { id: "avatarOverlay.waitingRequest.answerTarget", defaultMessage: "Answer {target}" },
      command: { id: "avatarOverlay.waitingRequest.command", defaultMessage: "Command" },
      cancel: { id: "avatarOverlay.waitingRequest.cancel", defaultMessage: "Cancel" },
      connector: { id: "avatarOverlay.waitingRequest.connector", defaultMessage: "Connector" },
      connectTarget: { id: "avatarOverlay.waitingRequest.connectTarget", defaultMessage: "Connect {target}" },
      connect: { id: "avatarOverlay.waitingRequest.connect", defaultMessage: "Connect" },
      deny: { id: "avatarOverlay.waitingRequest.deny", defaultMessage: "Deny" },
      enableTool: { id: "avatarOverlay.waitingRequest.enableTool", defaultMessage: "Enable {toolName}" },
      fileAccess: { id: "avatarOverlay.waitingRequest.fileAccess", defaultMessage: "File access" },
      fileCount: {
        id: "avatarOverlay.waitingRequest.fileCount",
        defaultMessage: "{count, plural, one {# file} other {# files}}",
      },
      installTool: { id: "avatarOverlay.waitingRequest.installTool", defaultMessage: "Install {toolName}" },
      implementPlan: { id: "avatarOverlay.waitingRequest.implementPlan", defaultMessage: "Implement plan" },
      networkAccess: { id: "avatarOverlay.waitingRequest.networkAccess", defaultMessage: "Network access" },
      openLink: { id: "avatarOverlay.waitingRequest.openLink", defaultMessage: "Open link" },
      oneFileChanged: { id: "avatarOverlay.waitingRequest.oneFileChanged", defaultMessage: "1 file changed" },
      option: { id: "avatarOverlay.waitingRequest.option", defaultMessage: "Option" },
      plan: { id: "avatarOverlay.waitingRequest.plan", defaultMessage: "Plan" },
      plugin: { id: "avatarOverlay.waitingRequest.plugin", defaultMessage: "Plugin" },
      review: { id: "avatarOverlay.waitingRequest.review", defaultMessage: "Review" },
      reviewCommand: { id: "avatarOverlay.waitingRequest.reviewCommand", defaultMessage: "Review command" },
      additionalAccessTarget: {
        id: "avatarOverlay.waitingRequest.moreAccessTarget",
        defaultMessage: "ChatGPT needs more {target} access",
      },
      reconnectTarget: { id: "avatarOverlay.waitingRequest.reconnectTarget", defaultMessage: "Reconnect {target}" },
      reconnect: { id: "avatarOverlay.waitingRequest.reconnect", defaultMessage: "Reconnect" },
      runCommand: { id: "avatarOverlay.waitingRequest.runCommand", defaultMessage: "Run command" },
      runOnce: { id: "avatarOverlay.waitingRequest.runOnce", defaultMessage: "Run once" },
      updateAccess: { id: "avatarOverlay.waitingRequest.updateAccess", defaultMessage: "Update access" },
      tool: { id: "avatarOverlay.waitingRequest.tool", defaultMessage: "tool" },
      toolServer: { id: "avatarOverlay.waitingRequest.toolServer", defaultMessage: "Tool server" },
    })
    function tw(e, t) {
      switch (e.kind) {
        case "question":
          return [e.prompt, ...e.options.map((e) => e.label)].filter(Boolean).join(" ")
        case "plan":
        case "exec":
          return e.summary
        case "patch":
          return [
            t.formatMessage(ty.fileCount, { count: e.fileCount }),
            e.additions > 0 ? `+${e.additions}` : null,
            e.deletions > 0 ? `-${e.deletions}` : null,
            e.summary,
          ]
            .filter(Boolean)
            .join(". ")
        case "network":
        case "permission":
          return e.target
        case "tool":
          return [e.target, e.summary].filter(Boolean).join(". ")
      }
    }
    function tC(e) {
      if (null == e) return null
      let t = Object.entries(e)[0]
      if (null == t) return null
      let [a, i] = t,
        n = tE(i)
      return null == n ? tI(a) : tI(`${a}: ${n}`)
    }
    function tb(e) {
      let t = e[0]
      if (null == t) return null
      let a = tE(t.value)
      return null == a ? tI(t.displayName) : tI(`${t.displayName}: ${a}`)
    }
    function tM(e) {
      try {
        let t = new URL(e),
          a = "/" === t.pathname ? "" : t.pathname
        return tS(`${t.hostname}${a}`)
      } catch {
        return tS(e)
      }
    }
    function tE(e) {
      return "string" == typeof e
        ? tS(e)
        : "number" == typeof e || "boolean" == typeof e
          ? String(e)
          : null == e
            ? null
            : tS(JSON.stringify(e) ?? "")
    }
    function tx(e) {
      let t = e
        ?.trim()
        .replace(/^connector[_-]/, "")
        .split(/[_-]+/)
        .filter(Boolean)
      return null == t || 0 === t.length ? null : t.map((e) => e.charAt(0).toUpperCase() + e.slice(1)).join(" ")
    }
    function tA(e) {
      if (0 === e.length) return 0
      let t = e.split(/\r?\n/)
      return "" === t.at(-1) ? t.length - 1 : t.length
    }
    function tI(e) {
      let t = e?.replace(/\s+/g, " ").trim() ?? ""
      return 0 === t.length ? null : t
    }
    function tS(e) {
      let t = tI(e)
      return null == t ? null : t.length <= 48 ? t : `${t.slice(0, 47)}\u{2026}`
    }
    let t_ = (0, y.YK)({
      calledTool: { id: "avatarOverlay.session.calledTool", defaultMessage: "Called tool" },
      calledToolName: { id: "avatarOverlay.session.calledToolName", defaultMessage: "Called {toolName}" },
      callingTool: { id: "avatarOverlay.session.callingTool", defaultMessage: "Calling tool" },
      callingToolName: { id: "avatarOverlay.session.callingToolName", defaultMessage: "Calling {toolName}" },
      editedFiles: {
        id: "avatarOverlay.session.editedFiles",
        defaultMessage: "Edited {fileCount, plural, one {# file} other {# files}}",
      },
      editingFiles: {
        id: "avatarOverlay.session.editingFiles",
        defaultMessage: "Editing {fileCount, plural, one {# file} other {# files}}",
      },
      newThread: { id: "avatarOverlay.session.newThread", defaultMessage: "New chat" },
      ranCommand: { id: "avatarOverlay.session.ranCommand", defaultMessage: "Ran command" },
      runningCommand: { id: "avatarOverlay.session.runningCommand", defaultMessage: "Running command" },
      searchedQuery: { id: "avatarOverlay.session.searchedQuery", defaultMessage: 'Searched "{query}"' },
      searchedWeb: { id: "avatarOverlay.session.searchedWeb", defaultMessage: "Searched web" },
    })
    function tR(e, t, a = !1, i = ej._e) {
      let n = null
      for (let t = e.length - 1; t >= 0; t -= 1) {
        let i = e[t]
        if (i?.type === "reasoning") {
          let e = (0, tc.W)(i.summary),
            t = (0, ts.S3)(e),
            a = null == t ? null : tO(t)
          if (null != a && a.length <= 60) return a
          let n = (0, ts.S3)(e.split(/\r?\n/, 1)[0] ?? ""),
            o = null == n ? null : tO(n)
          if (null != o && o.length <= 60) return o
          break
        }
        if (i?.type === "agentMessage") {
          let e = (0, tt.l)(i.text),
            t = a ? (0, te.mM)(e) : (0, te.Fp)(e),
            o = t?.decision === "DONT_NOTIFY" ? null : tO(t?.notificationMessage ?? t?.visibleText ?? e)
          if (null != o) {
            if ("commentary" !== i.phase) return o
            null == n && o.length <= 60 && (n = o)
          }
        }
      }
      for (let a = e.length - 1; a >= 0; a -= 1) {
        let n = (function (e, t, a) {
          if (null == e) return null
          if ("commandExecution" === e.type) {
            let i = e.commandActions.at(-1),
              n = "inProgress" === e.status
            if (null == i || "unknown" === i.type)
              return n ? t.formatMessage(t_.runningCommand) : t.formatMessage(t_.ranCommand)
            let o = (0, tn.i)({
              items: [
                {
                  type: "exec",
                  callId: e.id,
                  cwd: e.cwd ? (0, p.DIv)(e.cwd) : null,
                  cmd: [i.command],
                  executionStatus: e.status,
                  approvalRequestId: null,
                  proposedExecpolicyAmendment: null,
                  parsedCmd: (0, tl.Q)((0, tr.uw)(i, []), !n),
                  output: null,
                },
              ],
              threadDetailLevel: a,
              formatSearchQueryTermList: (e) => t.formatList(e, { type: "conjunction" }),
            })
            if (null != o) {
              let e = t.formatMessage(o.message, { ...o.values, action: (e) => e.join(""), detail: (e) => e.join("") })
              return e.length <= 60 ? e : n ? t.formatMessage(t_.runningCommand) : t.formatMessage(t_.ranCommand)
            }
          }
          if ("fileChange" === e.type) {
            let a = e.changes.length
            return "inProgress" === e.status
              ? t.formatMessage(t_.editingFiles, { fileCount: a })
              : t.formatMessage(t_.editedFiles, { fileCount: a })
          }
          if ("mcpToolCall" === e.type) {
            let a = "inProgress" === e.status,
              i = tO(e.tool.replace(/[_-]+/g, " "))
            return null == i
              ? a
                ? t.formatMessage(t_.callingTool)
                : t.formatMessage(t_.calledTool)
              : a
                ? t.formatMessage(t_.callingToolName, { toolName: i })
                : t.formatMessage(t_.calledToolName, { toolName: i })
          }
          if ("webSearch" === e.type) {
            let a = tO(e.query)
            return null != a ? t.formatMessage(t_.searchedQuery, { query: a }) : t.formatMessage(t_.searchedWeb)
          }
          return null
        })(e[a], t, i)
        if (null != n) return n
      }
      return n
    }
    function tO(e) {
      return (0, e7.i)((0, ti.v7)((0, e8.xB)(e))) || null
    }
    function tT({
      completedTurnSummary: e,
      intl: t,
      latestTurnItems: a,
      notification: i,
      notificationCount: n = 1,
      threadDetailLevel: o = ej._e,
    }) {
      let r = e4(i),
        l = t.formatMessage(r.labelMessage),
        s = null == a ? null : tR(a, t, !1, o),
        c =
          (i.isLoading || e?.compactSummaryTurnKey !== i.turnKey ? null : e.compactSummary) ??
          s ??
          i.body ??
          t.formatMessage(r.fallbackBodyMessage)
      null != i.waitingRequest && (c = tw(i.waitingRequest, t))
      let u = c.replace(/[.?!]+$/, ""),
        d = i.waitingRequest?.kind === "patch" ? i.waitingRequest : null
      return {
        actionAriaLabel: `${i.title}. ${c === l ? l : `${l}. ${u}`}. ${t.formatMessage(tk.openNotification)}`,
        collapseNotificationAriaLabel: t.formatMessage(tk.collapseNotification, { title: i.title }),
        dismissNotificationAriaLabel: t.formatMessage(tk.dismissNotification, { title: i.title }),
        expandNotificationAriaLabel: t.formatMessage(tk.expandNotification, { title: i.title }),
        expandNotificationStackAriaLabel: t.formatMessage(tk.expandNotificationStack, { count: n }),
        notificationListAriaLabel: t.formatMessage(tk.notificationList),
        patchSummary:
          null == d
            ? null
            : {
                additions:
                  d.additions > 0
                    ? t.formatMessage(tk.compactPatchAdditions, { count: t.formatNumber(d.additions) })
                    : null,
                deletions:
                  d.deletions > 0
                    ? t.formatMessage(tk.compactPatchDeletions, { count: t.formatNumber(d.deletions) })
                    : null,
                fileCount: t.formatMessage(tk.compactPatchFileCount, { count: d.fileCount }),
              },
        statusIconAriaLabel: i.waitingRequest?.kind === "question" ? t.formatMessage(tk.questionStatusIcon) : l,
        subtitle: c,
      }
    }
    let tk = (0, y.YK)({
        collapseNotification: { id: "avatarOverlay.collapseNotification", defaultMessage: "Collapse {title}" },
        compactPatchAdditions: { id: "avatarOverlay.compactPatchAdditions", defaultMessage: "+{count}" },
        compactPatchDeletions: { id: "avatarOverlay.compactPatchDeletions", defaultMessage: "-{count}" },
        compactPatchFileCount: {
          id: "avatarOverlay.compactPatchFileCount",
          defaultMessage: "{count, plural, one {# file} other {# files}}",
        },
        dismissNotification: { id: "avatarOverlay.dismissNotification", defaultMessage: "Dismiss {title}" },
        expandNotification: { id: "avatarOverlay.expandNotification", defaultMessage: "Expand {title}" },
        expandNotificationStack: {
          id: "avatarOverlay.expandNotificationStack",
          defaultMessage: "Expand activity stack, {count, plural, one {# item} other {# items}}",
        },
        notificationList: { id: "avatarOverlay.notificationList", defaultMessage: "Activity notifications" },
        openNotification: { id: "avatarOverlay.openNotification", defaultMessage: "Open notification" },
        questionStatusIcon: { id: "avatarOverlay.questionStatusIcon", defaultMessage: "Question" },
      }),
      tP = (0, e0.m3)("avatar-overlay-debug-window-border-visible", !1)
    function tN(e) {
      return { screenX: e.screenX, screenY: e.screenY, timeMs: e.timeStamp }
    }
    function tL(e, t) {
      if (e.hasMoved) return !0
      let a = e.samples[0]
      return null != a && (Math.abs(t.screenX - a.screenX) >= 4 || Math.abs(t.screenY - a.screenY) >= 4)
    }
    function tD(e) {
      let t = e.at(-1)
      return null == t ? e : e.filter((e) => t.timeMs - e.timeMs <= 160)
    }
    function tF({ activityStackPresentation: e, isExpanded: t, notificationCount: a }) {
      let i = e.items[0]?.presentationRect.height ?? 0,
        n = (0, p.pmn)(a, t && a > 1 ? Math.min(i, e.items[1]?.presentationRect.height ?? i) : i)
      return {
        backingLayoutHeight: a > 1 ? e.viewportRect.height : i,
        visibleLayoutHeight: Math.ceil(n + (a > 1 ? p.Xlf : 0)),
      }
    }
    var tV = a("HrOd")
    let tq = {
        mascot: { left: 244, top: 207, width: tV.dR, height: 121 },
        placement: "top-end",
        tray: { left: 19.5, top: 70, width: p.pFD, height: 120 },
        visibleBounds: { left: 0, top: 0, width: 384, height: 400 },
        viewport: { width: 384, height: 400 },
      },
      tj = (0, eH.T1)(
        eA.u,
        (e, { signal: t, derived: a }) => {
          let i = t(tq)
          return {
            layout$: i,
            activityStackMaxViewportHeight$: a((e) => {
              let t = e(i).quickChat
              return null == t ? p.e3 : Math.max(p.YMX, t.workArea.height / 2 - p.Zam - p.rqb)
            }),
            quickChatStashedEdge$: a((e) => e(i).quickChat?.stashedEdge),
          }
        },
        { autoDispose: !0 },
      )
    var tU = a("ceT1"),
      tH = a("on57"),
      tB = a("HgnK"),
      tX = a("kCJ5"),
      tW = a("rxNx"),
      tz = a("hZX8"),
      tY = a("nucZ"),
      tG = a("pUwf"),
      t$ = a("gLTP"),
      tK = a("Pxmh"),
      tQ = a("Dh3m"),
      tZ = a("xJjI"),
      tJ = a("rmk3"),
      t0 = a("PTWq"),
      t1 = a("JyQW"),
      t2 = a("l3ys"),
      t5 = a("U9UB"),
      t3 = a("xvF4")
    let t4 = (0, t3.a)({
      name: "speaker-slash-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.475586, y: 1.475098, width: 13.0495, height: 13.049316 },
        visualBounds: { x: 1.475586, y: 1.475098, width: 13.0495, height: 13.049316 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.475586, y: 1.475098, width: 13.0495, height: 13.049316 },
        center: { x: 8.000336, y: 7.999756 },
        insets: { top: 1.475098, right: 1.474914, bottom: 1.475586, left: 1.475586 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000336, y: 7.999756 }, foreground: { x: 8.000336, y: 7.999756 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M2 1.475c0.1375 0 0.275 0.05 0.375 0.15l12 12c0.1 0.1 0.15 0.2375 0.15 0.375 0 0.2875-0.2375 0.525-0.525 0.525-0.1375 0-0.2625-0.05-0.375-0.15l-0.9875-1c-0.275 0.45-0.775 0.7375-1.3125 0.7375-0.25 0-0.5125-0.0625-0.7625-0.2125l-4-2.35c-0.025-0.0125-0.05-0.025-0.075-0.025h-2.15c-1.025 0-1.8625-0.8375-1.8625-1.8625v-3.325c0-0.85 0.5625-1.5625 1.3375-1.7875l-2.1875-2.175c-0.1-0.1125-0.15-0.2375-0.15-0.375 0-0.2875 0.2375-0.525 0.525-0.525zM11.3375 13.0625c0.2375 0 0.475-0.2 0.475-0.475h0.025l-7.05-7.0625h-0.45c-0.45 0-0.8125 0.3625-0.8125 0.8125v3.325c0 0.45 0.3625 0.8125 0.8125 0.8125h2.15c0.2125 0 0.4125 0.0625 0.6 0.1625l4 2.3625c0.0875 0.0375 0.1625 0.0625 0.25 0.0625z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/> <path d="M11.325 1.8875c0.8 0 1.5375 0.6375 1.5375 1.525v5.15c0 0.3-0.2375 0.525-0.525 0.525-0.3 0-0.525-0.225-0.525-0.525v-5.15c0-0.275-0.2375-0.475-0.4875-0.475-0.075 0-0.1625 0.025-0.2375 0.0625l-2.8375 1.675c-0.075 0.05-0.175 0.075-0.2625 0.075-0.2875 0-0.525-0.2375-0.525-0.525 0-0.1875 0.1-0.3625 0.2625-0.45l2.8375-1.675c0.25-0.15 0.5125-0.2125 0.7625-0.2125z" fill="currentColor"/>',
      ],
    })
    var t6 = a("Cgvf"),
      t7 = a("s3Uq"),
      t8 = a("RmvK"),
      t9 = a("Uokk"),
      ae = a("R4Te"),
      at = a("HOLv"),
      aa = a("RNul"),
      ai = a("PhRx")
    function an(e) {
      let t,
        a,
        o = (0, n.c)(9),
        { children: r, className: l, inert: s, nativeCornerRadius: c, nativeSurfaceId: u, style: d } = e,
        p = void 0 === c ? 12 : c
      return (
        o[0] !== l
          ? ((t = (0, tH.A)(
              ai.A.Material,
              "rounded-full text-default forced-colors:border forced-colors:border-[ButtonBorder] forced-colors:bg-[ButtonFace] forced-colors:text-[ButtonText] forced-colors:backdrop-blur-none",
              l,
            )),
            (o[0] = l),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== r || o[3] !== s || o[4] !== p || o[5] !== u || o[6] !== d || o[7] !== t
          ? ((a = (0, i.jsx)("div", {
              className: t,
              "data-avatar-overlay-hit-region": "realtime-voice",
              "data-avatar-overlay-native-corner-radius": p,
              "data-avatar-overlay-native-surface-id": u,
              inert: s,
              style: d,
              children: r,
            })),
            (o[2] = r),
            (o[3] = s),
            (o[4] = p),
            (o[5] = u),
            (o[6] = d),
            (o[7] = t),
            (o[8] = a))
          : (a = o[8]),
        a
      )
    }
    let ao = { damping: 22, mass: 0.72, stiffness: 360, type: "spring" }
    function ar(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        h,
        m,
        f,
        g = (0, n.c)(81),
        {
          arePetControlsExpanded: v,
          areControlsVisible: y,
          areVoiceActionsHidden: w,
          canRevealControls: C,
          canStart: b,
          children: M,
          errorMessage: E,
          isRealtimeVoiceSurfaceVisible: x,
          isMicrophoneMuted: A,
          isMuted: I,
          mascot: S,
          onAnimationFrame: _,
          onStart: R,
          onStop: O,
          onToggleMicrophoneMute: T,
          onToggleMute: k,
          petControlsAppearance: P,
          phase: N,
          placement: L,
          showsNotificationBadge: D,
        } = e,
        F = void 0 === v || v,
        V = void 0 !== y && y,
        q = void 0 !== w && w,
        j = void 0 === C || C,
        H = void 0 !== x && x,
        B = void 0 !== A && A,
        X = void 0 !== I && I,
        W = void 0 === P ? p.JCZ : P,
        z = void 0 !== D && D,
        Y = "inactive" !== N,
        G = "starting" === N,
        $ = "stopping" === N,
        K = !q && (Y || b || null != E),
        Q = "active" === N
      g[0] !== F || g[1] !== W
        ? ((t = F ? W.hoverControlSize : (0, ae.PO)(W)), (g[0] = F), (g[1] = W), (g[2] = t))
        : (t = g[2])
      let Z = t,
        J = F ? W.hoverControlSize : W.compactControlHeight,
        ee = F ? W.hoverControlSize / 2 : W.compactControlCornerRadius,
        et = F ? W.hoverControlGap : -Z,
        ea = F ? "arc" : "row",
        ei = F ? W.hoverOffsetX : W.compactOffsetX,
        en = F ? W.hoverOffsetY : W.compactOffsetY
      if (
        g[3] !== V ||
        g[4] !== F ||
        g[5] !== q ||
        g[6] !== j ||
        g[7] !== M ||
        g[8] !== ee ||
        g[9] !== J ||
        g[10] !== Z ||
        g[11] !== E ||
        g[12] !== Q ||
        g[13] !== B ||
        g[14] !== X ||
        g[15] !== Y ||
        g[16] !== H ||
        g[17] !== G ||
        g[18] !== $ ||
        g[19] !== S ||
        g[20] !== _ ||
        g[21] !== R ||
        g[22] !== O ||
        g[23] !== T ||
        g[24] !== k ||
        g[25] !== W ||
        g[26] !== L ||
        g[27] !== z ||
        g[28] !== K ||
        g[29] !== et ||
        g[30] !== ea ||
        g[31] !== ei ||
        g[32] !== en
      ) {
        let e,
          t,
          n,
          p = {
            mascot: S,
            showsNotificationBadge: z,
            controlGap: et,
            controlSize: Z,
            layout: ea,
            offsetX: ei,
            offsetY: en,
          },
          h = !q && Q && H && null != T && null != k,
          m = j
            ? "group-hover:pointer-events-auto group-hover:opacity-100 group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:opacity-100"
            : null,
          f = au.start
        g[41] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, i.jsx)(U.ERJ, {})), (g[41] = e)) : (e = g[41])
        let v = e
        if (G) {
          let e
          ;((f = au.starting),
            g[42] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(aa.y, { className: "icon-xs" })), (g[42] = e))
              : (e = g[42]),
            (v = e))
        } else if (Y) {
          let e
          ;((f = au.stop),
            g[43] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(at.I, { "aria-hidden": !1, asset: t7.Q })), (g[43] = e))
              : (e = g[43]),
            (v = e))
        }
        g[44] !== V || g[45] !== E || g[46] !== Y || g[47] !== H || g[48] !== m
          ? ((t =
              null != E || (Y && !H) || V
                ? "pointer-events-auto opacity-100"
                : ["pointer-events-none opacity-0 focus-within:pointer-events-auto focus-within:opacity-100", m]),
            (g[44] = V),
            (g[45] = E),
            (g[46] = Y),
            (g[47] = H),
            (g[48] = m),
            (g[49] = t))
          : (t = g[49])
        let y = t
        g[50] !== F ||
        g[51] !== ee ||
        g[52] !== J ||
        g[53] !== Z ||
        g[54] !== S ||
        g[55] !== _ ||
        g[56] !== W ||
        g[57] !== y
          ? ((n = {
              arePetControlsExpanded: F,
              controlCornerRadius: ee,
              controlHeight: J,
              controlWidth: Z,
              mascot: S,
              onAnimationFrame: _,
              petControlsAppearance: W,
              visibilityClassName: y,
            }),
            (g[50] = F),
            (g[51] = ee),
            (g[52] = J),
            (g[53] = Z),
            (g[54] = S),
            (g[55] = _),
            (g[56] = W),
            (g[57] = y),
            (g[58] = n))
          : (n = g[58])
        let w = n
        ;(g[59] !== L || g[60] !== h
          ? ((d = h
              ? (0, i.jsx)("div", {
                  className: "absolute z-30",
                  "data-avatar-overlay-hit-region": "realtime-voice",
                  role: "presentation",
                  style: { height: 42, left: "calc(50% - 56px)", top: L.startsWith("bottom") ? 0 : -10, width: 112 },
                  onClick: as,
                  onPointerDown: al,
                })
              : null),
            (g[59] = L),
            (g[60] = h),
            (g[61] = d))
          : (d = g[61]),
          (o = tG.x),
          (s = "never"))
        let C = h
          ? (0, i.jsx)(
              ac,
              {
                ...w,
                label: B ? au.unmuteMicrophone : au.muteMicrophone,
                isAnimated: !0,
                isPressed: B,
                nativeSurfaceId: "voice-microphone",
                position: (0, ae.oO)({ ...p, surfaceId: "voice-microphone" }),
                onClick: T,
                children: (0, i.jsx)(at.I, { "aria-hidden": !1, asset: t5.X }),
              },
              "voice-microphone",
            )
          : null
        g[62] !== C ? ((c = (0, i.jsx)(t$.N, { initial: !1, children: C })), (g[62] = C), (g[63] = c)) : (c = g[63])
        let b = H ? void 0 : "pet-controls",
          x = K
            ? (0, i.jsx)(ac, {
                ...w,
                label: f,
                disabled: G || $,
                nativeSurfaceId: "voice-controls",
                position: (0, ae.oO)({ ...p, surfaceId: "voice-controls" }),
                onClick: () => void (Y ? O?.() : R?.()),
                children:
                  null != E ? (0, i.jsx)(at.I, { className: "text-danger", "aria-hidden": !1, asset: t2.m }) : v,
              })
            : null
        ;(g[64] !== M || g[65] !== b || g[66] !== x
          ? ((u = (0, i.jsxs)("div", {
              className: "persistentControls-VYJg29",
              "data-avatar-overlay-native-glass-group": b,
              children: [M, x],
            })),
            (g[64] = M),
            (g[65] = b),
            (g[66] = x),
            (g[67] = u))
          : (u = g[67]),
          (a = t$.N),
          (r = !1),
          (l = h
            ? (0, i.jsx)(
                ac,
                {
                  ...w,
                  label: X ? au.unmuteOutput : au.muteOutput,
                  isAnimated: !0,
                  isPressed: X,
                  nativeSurfaceId: "voice-output",
                  position: (0, ae.oO)({ ...p, surfaceId: "voice-output" }),
                  onClick: k,
                  children: X
                    ? (0, i.jsx)(at.I, { "aria-hidden": !1, asset: t4 })
                    : (0, i.jsx)(at.I, { "aria-hidden": !1, asset: t6.L }),
                },
                "voice-output",
              )
            : null),
          (g[3] = V),
          (g[4] = F),
          (g[5] = q),
          (g[6] = j),
          (g[7] = M),
          (g[8] = ee),
          (g[9] = J),
          (g[10] = Z),
          (g[11] = E),
          (g[12] = Q),
          (g[13] = B),
          (g[14] = X),
          (g[15] = Y),
          (g[16] = H),
          (g[17] = G),
          (g[18] = $),
          (g[19] = S),
          (g[20] = _),
          (g[21] = R),
          (g[22] = O),
          (g[23] = T),
          (g[24] = k),
          (g[25] = W),
          (g[26] = L),
          (g[27] = z),
          (g[28] = K),
          (g[29] = et),
          (g[30] = ea),
          (g[31] = ei),
          (g[32] = en),
          (g[33] = a),
          (g[34] = o),
          (g[35] = r),
          (g[36] = l),
          (g[37] = s),
          (g[38] = c),
          (g[39] = u),
          (g[40] = d))
      } else ((a = g[33]), (o = g[34]), (r = g[35]), (l = g[36]), (s = g[37]), (c = g[38]), (u = g[39]), (d = g[40]))
      return (
        g[68] !== a || g[69] !== r || g[70] !== l
          ? ((h = (0, i.jsx)(a, { initial: r, children: l })), (g[68] = a), (g[69] = r), (g[70] = l), (g[71] = h))
          : (h = g[71]),
        g[72] !== o || g[73] !== s || g[74] !== c || g[75] !== u || g[76] !== h
          ? ((m = (0, i.jsxs)(o, { reducedMotion: s, children: [c, u, h] })),
            (g[72] = o),
            (g[73] = s),
            (g[74] = c),
            (g[75] = u),
            (g[76] = h),
            (g[77] = m))
          : (m = g[77]),
        g[78] !== d || g[79] !== m
          ? ((f = (0, i.jsxs)(i.Fragment, { children: [d, m] })), (g[78] = d), (g[79] = m), (g[80] = f))
          : (f = g[80]),
        f
      )
    }
    function al(e) {
      e.stopPropagation()
    }
    function as(e) {
      e.stopPropagation()
    }
    function ac(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        p,
        h,
        m,
        f,
        g,
        y,
        w,
        C,
        b,
        M,
        E,
        x = (0, n.c)(73),
        {
          label: A,
          arePetControlsExpanded: I,
          children: S,
          controlCornerRadius: _,
          controlHeight: R,
          controlWidth: O,
          disabled: T,
          isAnimated: k,
          isPressed: P,
          mascot: N,
          nativeSurfaceId: L,
          onAnimationFrame: D,
          onClick: F,
          petControlsAppearance: V,
          position: q,
          visibilityClassName: j,
        } = e,
        U = void 0 !== k && k,
        H = (0, v.A)(),
        B = (0, t8.tF)(),
        X = I ? tQ.z1 : tQ.Wm,
        W = I ? tQ.P7 : tQ.y1,
        z = `calc(50% + ${q.x}px)`,
        Y = `calc(100% + ${q.y - N.height}px)`
      x[0] !== _ || x[1] !== R || x[2] !== O || x[3] !== z || x[4] !== Y
        ? ((t = { borderRadius: _, height: R, left: z, top: Y, width: O }),
          (x[0] = _),
          (x[1] = R),
          (x[2] = O),
          (x[3] = z),
          (x[4] = Y),
          (x[5] = t))
        : (t = x[5])
      let G = t
      ;(x[6] !== G ? ((a = { ...G, x: 0, y: 0, opacity: 1, scale: 1 }), (x[6] = G), (x[7] = a)) : (a = x[7]),
        x[8] !== U || x[9] !== V
          ? ((o = U
              ? { opacity: 0, transition: { duration: V.transitionDurationMs / 1e3, ease: [0.4, 0, 0.6, 1] } }
              : void 0),
            (x[8] = U),
            (x[9] = V),
            (x[10] = o))
          : (o = x[10]),
        x[11] !== G || x[12] !== U || x[13] !== V
          ? ((r = !!U && { ...G, borderRadius: V.compactControlCornerRadius, opacity: 0, scale: 0.45, x: 0, y: -8 }),
            (x[11] = G),
            (x[12] = U),
            (x[13] = V),
            (x[14] = r))
          : (r = x[14]))
      let $ = !B
      ;(x[15] !== W
        ? ((l = { default: ao, borderRadius: W, height: W, left: W, top: W, width: W }), (x[15] = W), (x[16] = l))
        : (l = x[16]),
        x[17] !== B || x[18] !== L
          ? ((s = () => {
              B ||
                eT.v.debug("Avatar overlay voice control dismissal completed", {
                  safe: { surfaceId: L, timeMs: performance.now() },
                })
            }),
            (x[17] = B),
            (x[18] = L),
            (x[19] = s))
          : (s = x[19]),
        x[20] !== B || x[21] !== L || x[22] !== V
          ? ((c = () => {
              B ||
                eT.v.debug("Avatar overlay voice control dismissal started", {
                  safe: { durationMs: V.transitionDurationMs, surfaceId: L, timeMs: performance.now() },
                })
            }),
            (x[20] = B),
            (x[21] = L),
            (x[22] = V),
            (x[23] = c))
          : (c = x[23]))
      let K = !I && "!border-transparent"
      ;(x[24] !== K || x[25] !== j
        ? ((u = (0, tH.A)("group/voice-action no-drag", K, j)), (x[24] = K), (x[25] = j), (x[26] = u))
        : (u = x[26]),
        x[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = { borderRadius: "inherit", height: "100%", width: "100%" }), (x[27] = d))
          : (d = x[27]),
        x[28] !== A ? ((p = (0, i.jsx)(t9.A, { ...A })), (x[28] = A), (x[29] = p)) : (p = x[29]),
        x[30] !== H || x[31] !== A ? ((h = H.formatMessage(A)), (x[30] = H), (x[31] = A), (x[32] = h)) : (h = x[32]))
      let Q = T || !B,
        Z = T ? "cursor-default" : "cursor-interaction",
        J =
          P && "voice-microphone" === L
            ? "bg-danger-solid not-disabled:not-aria-disabled:hover:bg-danger-solid/90 text-danger-solid"
            : "enabled:active:bg-text/12 dark:enabled:active:bg-text/15"
      ;(x[33] !== Z || x[34] !== J
        ? ((m = (0, tH.A)(
            "flex size-full items-center justify-center rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
            Z,
            J,
          )),
          (x[33] = Z),
          (x[34] = J),
          (x[35] = m))
        : (m = x[35]),
        x[36] !== F
          ? ((f = (e) => {
              ;(e.stopPropagation(), F?.())
            }),
            (x[36] = F),
            (x[37] = f))
          : (f = x[37]))
      let ee = I ? 0 : V.contentHiddenBlurRadiusPx
      x[38] !== ee ? ((g = (0, tQ.BP)(ee)), (x[38] = ee), (x[39] = g)) : (g = x[39])
      let et = +!!I,
        ea = I ? 1 : V.contentHiddenScale
      return (
        x[40] !== g || x[41] !== et || x[42] !== ea
          ? ((y = { filter: g, opacity: et, scale: ea }), (x[40] = g), (x[41] = et), (x[42] = ea), (x[43] = y))
          : (y = x[43]),
        x[44] !== S || x[45] !== X || x[46] !== y
          ? ((w = (0, i.jsx)(tY.P.span, {
              animate: y,
              className: "flex items-center justify-center",
              initial: !1,
              transition: X,
              children: S,
            })),
            (x[44] = S),
            (x[45] = X),
            (x[46] = y),
            (x[47] = w))
          : (w = x[47]),
        x[48] !== P || x[49] !== h || x[50] !== Q || x[51] !== m || x[52] !== f || x[53] !== w
          ? ((C = (0, i.jsx)("button", {
              type: "button",
              "aria-label": h,
              "aria-pressed": P,
              disabled: Q,
              className: m,
              onClick: f,
              children: w,
            })),
            (x[48] = P),
            (x[49] = h),
            (x[50] = Q),
            (x[51] = m),
            (x[52] = f),
            (x[53] = w),
            (x[54] = C))
          : (C = x[54]),
        x[55] !== p || x[56] !== C
          ? ((b = (0, i.jsx)(t1.m, { contentClassName: "pointer-events-none", content: p, children: C })),
            (x[55] = p),
            (x[56] = C),
            (x[57] = b))
          : (b = x[57]),
        x[58] !== _ || x[59] !== L || x[60] !== u || x[61] !== b
          ? ((M = (0, i.jsx)(an, { className: u, nativeCornerRadius: _, nativeSurfaceId: L, style: d, children: b })),
            (x[58] = _),
            (x[59] = L),
            (x[60] = u),
            (x[61] = b),
            (x[62] = M))
          : (M = x[62]),
        x[63] !== D ||
        x[64] !== s ||
        x[65] !== c ||
        x[66] !== M ||
        x[67] !== a ||
        x[68] !== o ||
        x[69] !== r ||
        x[70] !== $ ||
        x[71] !== l
          ? ((E = (0, i.jsx)(tY.P.div, {
              animate: a,
              className: "absolute z-30 -translate-x-1/2",
              exit: o,
              initial: r,
              inert: $,
              transition: l,
              onAnimationComplete: s,
              onAnimationStart: c,
              onUpdate: D,
              children: M,
            })),
            (x[63] = D),
            (x[64] = s),
            (x[65] = c),
            (x[66] = M),
            (x[67] = a),
            (x[68] = o),
            (x[69] = r),
            (x[70] = $),
            (x[71] = l),
            (x[72] = E))
          : (E = x[72]),
        E
      )
    }
    let au = (0, y.YK)({
      start: { id: "avatarOverlay.startRealtimeVoice", defaultMessage: "Start new voice chat" },
      stop: { id: "avatarOverlay.stopRealtimeVoice", defaultMessage: "Stop voice chat" },
      starting: { id: "avatarOverlay.startingRealtimeVoice", defaultMessage: "Starting voice chat" },
      muteMicrophone: { id: "avatarOverlay.muteMicrophone", defaultMessage: "Mute microphone" },
      unmuteMicrophone: { id: "avatarOverlay.unmuteMicrophone", defaultMessage: "Unmute microphone" },
      muteOutput: { id: "avatarOverlay.muteOutput", defaultMessage: "Mute voice chat" },
      unmuteOutput: { id: "avatarOverlay.unmuteOutput", defaultMessage: "Unmute voice chat" },
    })
    var ad = a("hV6B"),
      ap = a("m5G2"),
      ah = "thinkingShimmer-xcf4BW"
    function am(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        p,
        h,
        m,
        g,
        v,
        y = (0, n.c)(36),
        { className: w, screenEdgeFallback: C, style: b, text: M, tone: E } = e,
        x = void 0 === E ? "neutral" : E,
        A = (0, f.useRef)(null),
        I = C?.belowAnchorTop,
        S = C?.mascotTop,
        _ = C?.occupiedBounds,
        R = C?.visibleBounds.top,
        O = null == C ? void 0 : C.visibleBounds.top + C.visibleBounds.height
      if (
        (y[0] !== I || y[1] !== S || y[2] !== _ || y[3] !== O || y[4] !== R
          ? ((t = () => {
              let e = A.current
              if (null == e || null == I || null == S || null == R || null == O) return
              let t = () => {
                let t =
                    "availTop" in window.screen && "number" == typeof window.screen.availTop
                      ? window.screen.availTop
                      : 0,
                  a = window.screen.availHeight > 0 ? t + window.screen.availHeight - window.screenY : O
                e.style.top = `${(0, ae.$b)({ belowAnchorTop: I, mascotTop: S, occupiedBounds: _?.get(), pillHeight: e.offsetHeight, visibleViewportBottom: Math.min(O, a), visibleViewportTop: R })}px`
              }
              t()
              let a = _?.on("change", t),
                i = (0, ap.J)({ axis: "height", target: e, onChange: t })
              return (
                window.addEventListener("resize", t),
                () => {
                  ;(a?.(), i?.(), window.removeEventListener("resize", t))
                }
              )
            }),
            (a = [I, S, _, O, R]),
            (y[0] = I),
            (y[1] = S),
            (y[2] = _),
            (y[3] = O),
            (y[4] = R),
            (y[5] = t),
            (y[6] = a))
          : ((t = y[5]), (a = y[6])),
        (0, f.useLayoutEffect)(t, a),
        y[7] !== w || y[8] !== b || y[9] !== x)
      ) {
        let e =
          "danger" === x
            ? {
                politeness: "assertive",
                role: "alert",
                size: "small",
                label: "block text-center break-words whitespace-normal",
              }
            : { politeness: "polite", role: "status", size: "micro", label: "truncate" }
        ;((o = ad.sR),
          (u = e.politeness),
          y[20] !== w ? ((d = (0, tH.A)("no-drag pointer-events-none", w)), (y[20] = w), (y[21] = d)) : (d = y[21]),
          (p = "voice-status"),
          (h = A),
          (m = e.role),
          (r = e.size),
          (l = b),
          (s = x),
          (c = (0, tH.A)("max-w-full align-bottom", e.label, "neutral" === x && ["loading-shimmer-pure-text", ah])),
          (y[7] = w),
          (y[8] = b),
          (y[9] = x),
          (y[10] = o),
          (y[11] = r),
          (y[12] = l),
          (y[13] = s),
          (y[14] = c),
          (y[15] = u),
          (y[16] = d),
          (y[17] = p),
          (y[18] = h),
          (y[19] = m))
      } else
        ((o = y[10]),
          (r = y[11]),
          (l = y[12]),
          (s = y[13]),
          (c = y[14]),
          (u = y[15]),
          (d = y[16]),
          (p = y[17]),
          (h = y[18]),
          (m = y[19]))
      return (
        y[22] !== c || y[23] !== M
          ? ((g = (0, i.jsx)("span", { className: c, children: M })), (y[22] = c), (y[23] = M), (y[24] = g))
          : (g = y[24]),
        y[25] !== o ||
        y[26] !== r ||
        y[27] !== l ||
        y[28] !== s ||
        y[29] !== g ||
        y[30] !== u ||
        y[31] !== d ||
        y[32] !== p ||
        y[33] !== h ||
        y[34] !== m
          ? ((v = (0, i.jsx)(o, {
              "aria-live": u,
              className: d,
              nativeSurfaceId: p,
              ref: h,
              role: m,
              size: r,
              style: l,
              tone: s,
              children: g,
            })),
            (y[25] = o),
            (y[26] = r),
            (y[27] = l),
            (y[28] = s),
            (y[29] = g),
            (y[30] = u),
            (y[31] = d),
            (y[32] = p),
            (y[33] = h),
            (y[34] = m),
            (y[35] = v))
          : (v = y[35]),
        v
      )
    }
    var af = a("KUNU"),
      ag = a("qGR1"),
      av = a("gipA"),
      ay = a("gUEK"),
      aw = a("ddyq"),
      aC = a("eT32"),
      ab = a("uTGX")
    let aM = (0, t3.a)({
        name: "clock-light-28",
        canvas: {
          width: 28,
          height: 28,
          viewBox: "0 0 28 28",
          frame: { x: 0, y: 0, width: 28, height: 28 },
          inkBounds: { x: 2.669922, y: 2.669922, width: 22.660156, height: 22.660156 },
          visualBounds: { x: 2.669922, y: 2.669922, width: 22.660156, height: 22.660156 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "circular",
          bounds: { x: 2.669922, y: 2.669922, width: 22.660156, height: 22.660156 },
          center: { x: 14, y: 14 },
          insets: { top: 2.669922, right: 2.669922, bottom: 2.669922, left: 2.669922 },
          anchors: { frame: { x: 14, y: 14 }, ink: { x: 14, y: 14 }, foreground: { x: 14, y: 14 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M14 7.32813c0.45938 0 0.83125 0.37187 0.83125 0.83125v5.64375c0 0.35-0.13125 0.67812-0.39375 0.94062l-2.77812 2.75625c-0.15313 0.175-0.37188 0.24063-0.56875 0.24063-0.45938 0-0.83125-0.37188-0.83125-0.83125 0-0.19688 0.06562-0.41563 0.24062-0.56875l2.66875-2.69063v-5.49062c0-0.45938 0.37188-0.83125 0.83125-0.83125z" fill="currentColor"/> <path d="M14 2.66875c6.25625 0 11.33125 5.075 11.33125 11.33125 0 6.25625-5.075 11.33125-11.33125 11.33125-6.25625 0-11.33125-5.075-11.33125-11.33125 0-6.25625 5.075-11.33125 11.33125-11.33125zM14 4.33125c-5.3375 0-9.66875 4.33125-9.66875 9.66875 0 5.3375 4.33125 9.66875 9.66875 9.66875 5.3375 0 9.66875-4.33125 9.66875-9.66875 0-5.3375-4.33125-9.66875-9.66875-9.66875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      aE = (0, t3.a)({
        name: "exclamation-mark-circle-light-28",
        canvas: {
          width: 28,
          height: 28,
          viewBox: "0 0 28 28",
          frame: { x: 0, y: 0, width: 28, height: 28 },
          inkBounds: { x: 2.169922, y: 2.169922, width: 23.660156, height: 23.660156 },
          visualBounds: { x: 2.169922, y: 2.169922, width: 23.660156, height: 23.660156 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "circular",
          bounds: { x: 2.169922, y: 2.169922, width: 23.660156, height: 23.660156 },
          center: { x: 14, y: 14 },
          insets: { top: 2.169922, right: 2.169922, bottom: 2.169922, left: 2.169922 },
          anchors: { frame: { x: 14, y: 14 }, ink: { x: 14, y: 14 }, foreground: { x: 14, y: 14 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M14.13125 16.38437c0.67813 0.06563 1.20313 0.63438 1.20313 1.33438 0 0.74375-0.59063 1.33438-1.33438 1.33438-0.7 0-1.26875-0.525-1.33437-1.20313l0-0.13125 0-0.15312c0.06562-0.67813 0.63437-1.20313 1.33437-1.20313l0.13125 0.02187z" fill="currentColor"/> <path d="M14 8.94688c0.45938 0 0.83125 0.37187 0.83125 0.83124v3.78438c0 0.45938-0.37187 0.83125-0.83125 0.83125-0.45937 0-0.83125-0.37187-0.83125-0.83125v-3.78438c0-0.45937 0.37188-0.83124 0.83125-0.83124z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M14 2.16563c6.54062 0 11.83438 5.29375 11.83438 11.83437 0 6.54062-5.29376 11.83438-11.83438 11.83438-6.54062 0-11.83437-5.29376-11.83437-11.83438 0-6.54062 5.29375-11.83437 11.83437-11.83437zM14 3.82813c-5.62187 0-10.17187 4.55-10.17187 10.17187 0 5.62188 4.55 10.17188 10.17187 10.17188 5.62188 0 10.17188-4.55 10.17188-10.17188 0-5.62187-4.55-10.17187-10.17188-10.17187z" fill="currentColor"/>',
        ],
      }),
      ax = (0, t3.a)({
        name: "exclamationmark-circle-fill-light-16",
        canvas: { width: 16, height: 16, viewBox: "0 0 16 16" },
        paint: { kind: "monochrome" },
        optical: { shape: "circular" },
        capabilities: ["icon"],
        body: [
          '<path fill-rule="evenodd" clip-rule="evenodd" d="M8 1.475c3.6 0 6.525 2.925 6.525 6.525 0 3.6-2.925 6.525-6.525 6.525-3.6 0-6.525-2.925-6.525-6.525 0-3.6 2.925-6.525 6.525-6.525zM8 9.3c-0.425 0-0.775 0.325-0.8125 0.7375l0 0.0875 0 0.075c0.0375 0.4125 0.3875 0.7375 0.8125 0.7375 0.45 0 0.8125-0.3625 0.8125-0.8125 0-0.425-0.3125-0.775-0.725-0.8125l-0.0875-0.0125zM8 5.0625c-0.2875 0-0.525 0.2375-0.525 0.525v2.1625c0 0.2875 0.2375 0.525 0.525 0.525 0.2875 0 0.525-0.2375 0.525-0.525v-2.1625c0-0.2875-0.2375-0.525-0.525-0.525z" fill="currentColor"/>',
        ],
      }),
      aA = (0, t3.a)({
        name: "questionmark-circle-light-28",
        canvas: {
          width: 28,
          height: 28,
          viewBox: "0 0 28 28",
          frame: { x: 0, y: 0, width: 28, height: 28 },
          inkBounds: { x: 2.669922, y: 2.669922, width: 22.660156, height: 22.660156 },
          visualBounds: { x: 2.669922, y: 2.669922, width: 22.660156, height: 22.660156 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "circular",
          bounds: { x: 2.669922, y: 2.669922, width: 22.660156, height: 22.660156 },
          center: { x: 14, y: 14 },
          insets: { top: 2.669922, right: 2.669922, bottom: 2.669922, left: 2.669922 },
          anchors: { frame: { x: 14, y: 14 }, ink: { x: 14, y: 14 }, foreground: { x: 14, y: 14 } },
        },
        capabilities: ["icon"],
        body: [
          '<path fill-rule="evenodd" clip-rule="evenodd" d="M14.02188 18.00313c0.59062 0.04375 1.05 0.54687 1.05 1.15937 0 0.65625-0.525 1.18125-1.18125 1.18125-0.6125 0-1.11563-0.45938-1.15938-1.05l-0.02187-0.13125 0.02187-0.10937c0.04375-0.6125 0.54688-1.07188 1.15938-1.07188l0.13125 0.02188z" fill="currentColor"/> <path d="M14 7.65625c0.85313 0 1.77188 0.2625 2.49375 0.83125 0.74375 0.59063 1.24688 1.4875 1.24688 2.64688 0 1.00625-0.37188 1.75-0.91876 2.3625-0.50312 0.56875-1.20312 1.05-1.77187 1.50937-0.15312 0.10938-0.24062 0.19688-0.30625 0.2625-0.02187 0.04375-0.04375 0.06563-0.04375 0.06563 0 0 0 0 0 0v0.41562c0 0.45938-0.37187 0.83125-0.83125 0.83125-0.45937 0-0.83125-0.37187-0.83125-0.83125v-0.41562c0-0.91875 0.74375-1.44375 0.98438-1.6625 0.7-0.525 1.18125-0.85313 1.55312-1.26875 0.32813-0.37188 0.50313-0.72188 0.50313-1.26875 0-0.65625-0.24063-1.07188-0.6125-1.35626-0.37188-0.28437-0.91875-0.45937-1.46563-0.45937h-0.02187l0 0c-0.94063-0.02187-1.79375 0.4375-2.12188 1.225-0.175 0.41563-0.65625 0.63438-1.07187 0.45938-0.4375-0.175-0.63438-0.65625-0.45938-1.09375 0.65625-1.59688 2.275-2.275 3.675-2.25313h0c0 0 0 0 0 0l0 0z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M14 2.66875c6.25625 0 11.33125 5.075 11.33125 11.33125 0 6.25625-5.075 11.33125-11.33125 11.33125-6.25625 0-11.33125-5.075-11.33125-11.33125 0-6.25625 5.075-11.33125 11.33125-11.33125zM14 4.33125c-5.3375 0-9.66875 4.33125-9.66875 9.66875 0 5.3375 4.33125 9.66875 9.66875 9.66875 5.3375 0 9.66875-4.33125 9.66875-9.66875 0-5.3375-4.33125-9.66875-9.66875-9.66875z" fill="currentColor"/>',
        ],
      })
    function aI(e) {
      switch (e.iconType) {
        case "check-circle":
          return (0, i.jsx)(at.I, { className: "text-green", asset: aC.m })
        case "clock":
          return (0, i.jsx)(U.QC9, { className: "text-secondary" })
        case "spinner":
          return null
        case "warning":
          return (0, i.jsx)(at.I, { className: "text-danger", asset: ax })
      }
    }
    let aS = {
        waiting: { priority: 0, level: "warning", lifetimeMs: 864e5 },
        failed: { priority: 1, level: "danger", lifetimeMs: 36e5 },
        review: { priority: 2, level: "success", lifetimeMs: 6048e5 },
        running: { priority: 3, level: "info", lifetimeMs: null },
        idle: null,
      },
      a_ = { activity: -2, attention: -1, "first-awake": 4, "multi-agent": 4, session: 4 }
    function aR(e) {
      let t = e.waitingRequest
      return JSON.stringify([
        e.id,
        e.turnKey,
        e.level,
        e.isLoading,
        t?.kind,
        t?.kind === "plan" ? t.turnId : t?.requestId,
      ])
    }
    var aO = a("ygO2")
    function aT(e) {
      let t,
        a,
        o = (0, n.c)(4),
        { ariaLabel: r, onClick: l } = e
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)("svg", {
              "aria-hidden": !0,
              className: "size-3",
              viewBox: "0 0 12 12",
              fill: "none",
              children: (0, i.jsx)("path", {
                d: "M3 3 9 9M9 3 3 9",
                stroke: "currentColor",
                strokeLinecap: "round",
                strokeWidth: "1.8",
              }),
            })),
            (o[0] = t))
          : (t = o[0]),
        o[1] !== r || o[2] !== l
          ? ((a = (0, i.jsx)(ad.yl, {
              className:
                "w-fit rounded-full transition-transform duration-basic ease-out active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100",
              variant: "activity-dismiss",
              children: (0, i.jsx)(aO.$, {
                "aria-label": r,
                color: "ghostActive",
                radius: "full",
                size: "iconCircleSm",
                onClick: l,
                children: t,
              }),
            })),
            (o[1] = r),
            (o[2] = l),
            (o[3] = a))
          : (a = o[3]),
        a
      )
    }
    var ak = a("akWT"),
      aP = "notificationPresentation-S5hOn6",
      aN = "inlineSubtitleSolidText-MYmDPb"
    let aL = { damping: tQ.Wm.default.damping, mass: tQ.Wm.default.mass, stiffness: tQ.Wm.default.stiffness }
    function aD(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        p,
        h,
        m,
        g = (0, n.c)(102),
        {
          children: v,
          flight: y,
          onComplete: w,
          onStackCovered: C,
          onSourceReleased: b,
          onGeometryAnimationFrame: M,
        } = e,
        E = (0, f.useRef)(null),
        x = (0, tB.I)(),
        A = (0, tX.d)(0),
        I = (0, tX.d)(0),
        S = (0, tX.d)(y.origin.width),
        _ = (0, tX.d)(y.origin.height),
        R = (0, tX.d)(0),
        O = (0, tX.d)(0),
        T = (0, tX.d)(0),
        k = (0, tX.d)((y.origin.textOffsetX ?? 0) / (y.origin.zoom ?? 1)),
        P = (0, tX.d)((y.origin.textOffsetY ?? 0) / (y.origin.zoom ?? 1)),
        N = (0, tX.d)(y.origin.zoom ?? 1),
        L = (0, ak.z)(0, aL),
        D = (0, tX.d)(y.origin.textFontWeight ?? 0),
        F = (0, tX.d)((y.origin.textOffsetX ?? 0) - y.origin.width / 2),
        V = (0, ak.z)(F, aL),
        q = (0, tX.d)(y.origin.textOffsetY ?? 0),
        j = (0, ak.z)(q, aL),
        U = (0, ak.z)(0, tQ.z1.filter),
        H = (0, tX.d)(y.origin.left + y.origin.width / 2),
        B = (0, tX.d)(y.origin.top),
        X = (0, tX.d)(y.origin.width),
        W = (0, tX.d)(y.origin.height)
      g[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = { damping: tQ.z1.filter.damping, mass: tQ.z1.filter.mass, stiffness: tQ.z1.filter.stiffness }),
          (g[0] = t))
        : (t = g[0])
      let z = (0, ak.z)(H, t),
        Y = (0, ak.z)(B, aL),
        G = (0, ak.z)(X, aL),
        $ = (0, ak.z)(W, aL)
      g[1] !== y.notificationId || g[2] !== w
        ? ((a = () => w(y.notificationId)), (g[1] = y.notificationId), (g[2] = w), (g[3] = a))
        : (a = g[3])
      let K = (0, f.useEffectEvent)(a)
      g[4] !== y.notificationId || g[5] !== b
        ? ((o = () => b(y.notificationId)), (g[4] = y.notificationId), (g[5] = b), (g[6] = o))
        : (o = g[6])
      let Q = (0, f.useEffectEvent)(o)
      g[7] !== y.notificationId || g[8] !== C
        ? ((r = () => C?.(y.notificationId)), (g[7] = y.notificationId), (g[8] = C), (g[9] = r))
        : (r = g[9])
      let Z = (0, f.useEffectEvent)(r)
      g[10] !== M ? ((l = () => M?.()), (g[10] = M), (g[11] = l)) : (l = g[11])
      let J = (0, f.useEffectEvent)(l)
      ;(g[12] !== K ||
      g[13] !== L ||
      g[14] !== O ||
      g[15] !== T ||
      g[16] !== Z ||
      g[17] !== y.coveredNotificationId ||
      g[18] !== y.notificationId ||
      g[19] !== y.origin.textFontWeight ||
      g[20] !== y.origin.textOffsetX ||
      g[21] !== y.origin.textOffsetY ||
      g[22] !== _ ||
      g[23] !== A ||
      g[24] !== R ||
      g[25] !== x ||
      g[26] !== z ||
      g[27] !== $ ||
      g[28] !== V ||
      g[29] !== j ||
      g[30] !== Y ||
      g[31] !== G ||
      g[32] !== J ||
      g[33] !== Q ||
      g[34] !== U ||
      g[35] !== H ||
      g[36] !== W ||
      g[37] !== F ||
      g[38] !== q ||
      g[39] !== B ||
      g[40] !== X ||
      g[41] !== k ||
      g[42] !== P ||
      g[43] !== D ||
      g[44] !== I ||
      g[45] !== S ||
      g[46] !== N
        ? ((s = () => {
            let e = E.current
            if (null == e) return
            let t = performance.now(),
              a = document.querySelector(
                `[data-avatar-overlay-native-surface-id="${CSS.escape(`activity-${y.notificationId}`)}"]`,
              )
            if (null == a || x) return void K()
            let i = e.parentElement
            if (null == i) return void K()
            let n = a.closest("[data-avatar-overlay-activity-stack-item]"),
              o = a.querySelector('[data-avatar-overlay-activity-text="title"]'),
              r = null == o ? D.get() : Number(getComputedStyle(o.firstElementChild ?? o).fontWeight)
            if (null == y.origin.textOffsetX && null != o) {
              let e = a.getBoundingClientRect(),
                t = o.getBoundingClientRect().left - (e.left + e.width / 2)
              ;(F.jump(t), V.jump(t))
            }
            if (null == y.origin.textOffsetY && null != o) {
              let e = o.getBoundingClientRect().top - a.getBoundingClientRect().top
              ;(q.jump(e), j.jump(e))
            }
            let l = 0,
              s = !1,
              c = !1,
              u = () => {
                let e = a.getBoundingClientRect()
                if (e.width <= 0 || e.height <= 0) return void K()
                let d = i.getBoundingClientRect(),
                  p = d.width / i.offsetWidth || 1
                ;(N.set(p),
                  H.set(window.screenX + e.left + e.width / 2),
                  B.set(window.screenY + e.top),
                  X.set(e.width),
                  W.set(e.height))
                let h = o?.getBoundingClientRect(),
                  m = (h?.left ?? e.left) - (e.left + e.width / 2),
                  f = null == h ? 0 : h.top - e.top
                ;(F.set(m), q.set(f))
                let g = G.get()
                ;(O.set((V.get() - m + (g - e.width) / 2) / p),
                  T.set((j.get() - f) / p),
                  k.set((V.get() + g / 2) / p),
                  P.set(j.get() / p))
                let v = Math.min(1, Math.max(0, L.get()))
                D.set((y.origin.textFontWeight ?? r) * (1 - v) + r * v)
                let w = $.get()
                ;(0 !== Y.getVelocity() || 0 !== z.getVelocity() || 0 !== G.getVelocity() || 0 !== $.getVelocity()) &&
                  U.set(1)
                let C = z.get() - window.screenX - g / 2,
                  b = Y.get() - window.screenY
                if (!c && null != y.coveredNotificationId) {
                  let e = CSS.escape(y.coveredNotificationId),
                    a = (
                      document.querySelector(`[data-avatar-overlay-quick-chat-flight="${e}"]`) ??
                      document.querySelector(`[data-avatar-overlay-native-surface-id="activity-${e}"]`)
                    )?.getBoundingClientRect()
                  if (null != a) {
                    let e = Math.max(0, Math.min(C + g, a.right) - Math.max(C, a.left)),
                      i = Math.max(0, Math.min(b + w, a.bottom) - Math.max(b, a.top))
                    e > 0 &&
                      i > 0 &&
                      ((c = !0),
                      eT.v.debug("Quick Chat pill reached the previous task", {
                        safe: { elapsedMs: Math.round(performance.now() - t) },
                        sensitive: { notificationId: y.notificationId },
                      }),
                      Z())
                  }
                }
                let M = document
                  .querySelector('[data-avatar-overlay-native-surface-id="composer"]')
                  ?.getBoundingClientRect()
                if (
                  (!s &&
                    (null == M || C >= M.right || C + g <= M.left || b >= M.bottom || b + w <= M.top) &&
                    ((s = !0), Q()),
                  A.set((C - d.left) / p),
                  I.set((b - d.top) / p),
                  S.set(g / p),
                  _.set(w / p),
                  R.set(null == n ? 1 : Number(getComputedStyle(n).opacity)),
                  J(),
                  0.01 > Math.abs(L.get() - 1) &&
                    [
                      [z, H],
                      [Y, B],
                      [G, X],
                      [$, W],
                      [V, F],
                      [j, q],
                    ].every(aF))
                ) {
                  ;(eT.v.info("Quick Chat pill throw settled", {
                    safe: { elapsedMs: Math.round(performance.now() - t) },
                    sensitive: { notificationId: y.notificationId },
                  }),
                    K())
                  return
                }
                l = requestAnimationFrame(u)
              }
            return (
              u(),
              L.set(1),
              () => {
                cancelAnimationFrame(l)
              }
            )
          }),
          (g[12] = K),
          (g[13] = L),
          (g[14] = O),
          (g[15] = T),
          (g[16] = Z),
          (g[17] = y.coveredNotificationId),
          (g[18] = y.notificationId),
          (g[19] = y.origin.textFontWeight),
          (g[20] = y.origin.textOffsetX),
          (g[21] = y.origin.textOffsetY),
          (g[22] = _),
          (g[23] = A),
          (g[24] = R),
          (g[25] = x),
          (g[26] = z),
          (g[27] = $),
          (g[28] = V),
          (g[29] = j),
          (g[30] = Y),
          (g[31] = G),
          (g[32] = J),
          (g[33] = Q),
          (g[34] = U),
          (g[35] = H),
          (g[36] = W),
          (g[37] = F),
          (g[38] = q),
          (g[39] = B),
          (g[40] = X),
          (g[41] = k),
          (g[42] = P),
          (g[43] = D),
          (g[44] = I),
          (g[45] = S),
          (g[46] = N),
          (g[47] = s))
        : (s = g[47]),
        g[48] !== L ||
        g[49] !== O ||
        g[50] !== T ||
        g[51] !== y.coveredNotificationId ||
        g[52] !== y.notificationId ||
        g[53] !== y.origin ||
        g[54] !== _ ||
        g[55] !== A ||
        g[56] !== R ||
        g[57] !== x ||
        g[58] !== z ||
        g[59] !== $ ||
        g[60] !== V ||
        g[61] !== j ||
        g[62] !== Y ||
        g[63] !== G ||
        g[64] !== U ||
        g[65] !== H ||
        g[66] !== W ||
        g[67] !== F ||
        g[68] !== q ||
        g[69] !== B ||
        g[70] !== X ||
        g[71] !== k ||
        g[72] !== P ||
        g[73] !== D ||
        g[74] !== I ||
        g[75] !== S ||
        g[76] !== N
          ? ((c = [
              y.notificationId,
              y.origin,
              y.coveredNotificationId,
              x,
              A,
              I,
              S,
              _,
              R,
              O,
              T,
              k,
              P,
              N,
              L,
              D,
              F,
              V,
              q,
              j,
              U,
              H,
              B,
              X,
              W,
              z,
              Y,
              G,
              $,
            ]),
            (g[48] = L),
            (g[49] = O),
            (g[50] = T),
            (g[51] = y.coveredNotificationId),
            (g[52] = y.notificationId),
            (g[53] = y.origin),
            (g[54] = _),
            (g[55] = A),
            (g[56] = R),
            (g[57] = x),
            (g[58] = z),
            (g[59] = $),
            (g[60] = V),
            (g[61] = j),
            (g[62] = Y),
            (g[63] = G),
            (g[64] = U),
            (g[65] = H),
            (g[66] = W),
            (g[67] = F),
            (g[68] = q),
            (g[69] = B),
            (g[70] = X),
            (g[71] = k),
            (g[72] = P),
            (g[73] = D),
            (g[74] = I),
            (g[75] = S),
            (g[76] = N),
            (g[77] = c))
          : (c = g[77]),
        (0, f.useLayoutEffect)(s, c),
        g[78] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, tH.A)("absolute text-sm text-default", "Layer-vdla4T", aP)), (g[78] = u))
          : (u = g[78]))
      let ee = y.notificationId
      return (
        g[79] !== A || g[80] !== R || g[81] !== I || g[82] !== S
          ? ((d = { left: A, top: I, width: S, opacity: R }),
            (g[79] = A),
            (g[80] = R),
            (g[81] = I),
            (g[82] = S),
            (g[83] = d))
          : (d = g[83]),
        g[84] !== L || g[85] !== y.origin || g[86] !== k || g[87] !== P || g[88] !== N
          ? ((p = (0, i.jsx)(aV, { origin: y.origin, textLeft: k, textTop: P, zoom: N, progress: L })),
            (g[84] = L),
            (g[85] = y.origin),
            (g[86] = k),
            (g[87] = P),
            (g[88] = N),
            (g[89] = p))
          : (p = g[89]),
        g[90] !== v || g[91] !== O || g[92] !== T || g[93] !== _ || g[94] !== U || g[95] !== p || g[96] !== D
          ? ((h = v({ height: _, contentX: O, contentY: T, subtitleOpacity: U, titleFontWeight: D, appshots: p })),
            (g[90] = v),
            (g[91] = O),
            (g[92] = T),
            (g[93] = _),
            (g[94] = U),
            (g[95] = p),
            (g[96] = D),
            (g[97] = h))
          : (h = g[97]),
        g[98] !== y.notificationId || g[99] !== d || g[100] !== h
          ? ((m = (0, i.jsx)(tY.P.div, {
              ref: E,
              "aria-hidden": !0,
              className: u,
              "data-avatar-overlay-quick-chat-flight": ee,
              inert: !0,
              style: d,
              children: h,
            })),
            (g[98] = y.notificationId),
            (g[99] = d),
            (g[100] = h),
            (g[101] = m))
          : (m = g[101]),
        m
      )
    }
    function aF(e) {
      let [t, a] = e
      return 0.1 > Math.abs(t.get() - a.get()) && 1 > Math.abs(t.getVelocity())
    }
    function aV(e) {
      let t,
        a,
        o,
        r,
        l = (0, n.c)(17),
        { origin: s, textLeft: c, textTop: u, zoom: d, progress: p } = e,
        h = s.zoom ?? 1,
        m = (0, tW.G)(p, aq)
      l[0] !== m || l[1] !== h || l[2] !== d
        ? ((t = () => (m.get() * h) / d.get()), (l[0] = m), (l[1] = h), (l[2] = d), (l[3] = t))
        : (t = l[3])
      let f = (0, tW.G)(t)
      return (
        l[4] !== m || l[5] !== f || l[6] !== c || l[7] !== u
          ? ((a = { x: c, y: u, opacity: m, scale: f, originX: 0, originY: 0 }),
            (l[4] = m),
            (l[5] = f),
            (l[6] = c),
            (l[7] = u),
            (l[8] = a))
          : (a = l[8]),
        l[9] !== s.appshots || l[10] !== s.textOffsetX || l[11] !== s.textOffsetY || l[12] !== h
          ? ((o = s.appshots?.map((e, t) =>
              (0, i.jsx)(
                "img",
                {
                  className: `absolute max-w-none ${e.className}`,
                  alt: "",
                  draggable: !1,
                  src: e.src,
                  style: {
                    left: (e.left - (s.textOffsetX ?? 0)) / h,
                    top: (e.top - (s.textOffsetY ?? 0)) / h,
                    width: e.width / h,
                    height: e.height / h,
                  },
                },
                t,
              ),
            )),
            (l[9] = s.appshots),
            (l[10] = s.textOffsetX),
            (l[11] = s.textOffsetY),
            (l[12] = h),
            (l[13] = o))
          : (o = l[13]),
        l[14] !== a || l[15] !== o
          ? ((r = (0, i.jsx)(tY.P.div, { className: "absolute top-0 left-0 size-0", style: a, children: o })),
            (l[14] = a),
            (l[15] = o),
            (l[16] = r))
          : (r = l[16]),
        r
      )
    }
    function aq(e) {
      return 1 - Math.min(1, Math.max(0, e))
    }
    var aj = a("WEJW")
    let aU = { bounce: 0.18, duration: 0.45, type: "spring" }
    function aH(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        h,
        m,
        g = (0, n.c)(41),
        {
          animation: v,
          compactContent: y,
          expandedWidth: w,
          expandsUpward: C,
          isReplyOpen: b,
          nativeSurfaceId: M,
          overflowContent: E,
          tabEdge: x,
          children: A,
        } = e,
        I = void 0 === v ? p.ltN : v,
        S = void 0 !== C && C,
        _ = void 0 !== b && b,
        R = (0, tB.I)(),
        [O, T] = (0, f.useState)(!1),
        [k, P] = (0, f.useState)(54),
        N = O || _,
        L = Math.max(54, k),
        [D, F] = (0, f.useState)(!0),
        V = (0, f.useRef)(5e3)
      g[0] !== x
        ? ((t =
            "left" === x
              ? { direction: -1, edgeOffset: { left: 0, right: void 0 } }
              : { direction: 1, edgeOffset: { left: void 0, right: 0 } }),
          (g[0] = x),
          (g[1] = t))
        : (t = g[1])
      let { direction: q, edgeOffset: j } = t
      g[2] === Symbol.for("react.memo_cache_sentinel") ? ((a = { opacity: 1 }), (g[2] = a)) : (a = g[2])
      let U = 0.12 * !R
      g[3] !== U ? ((o = { animate: a, transition: { duration: U } }), (g[3] = U), (g[4] = o)) : (o = g[4])
      let H = o
      g[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = { animate: { opacity: 0 }, transition: { duration: 0 } }), (g[5] = r))
        : (r = g[5])
      let B = r
      g[6] !== L || g[7] !== w || g[8] !== N || g[9] !== H
        ? ((l = N
            ? { width: w, height: L, surfaceHeight: L, expanded: H, compact: B }
            : { width: 44, height: 54, surfaceHeight: 44, expanded: B, compact: H }),
          (g[6] = L),
          (g[7] = w),
          (g[8] = N),
          (g[9] = H),
          (g[10] = l))
        : (l = g[10])
      let X = l,
        W = 110 * q
      g[11] !== W ? ((s = { scaleX: 0.75, scaleY: 0.75, width: 44, x: W }), (g[11] = W), (g[12] = s)) : (s = g[12])
      let z = s,
        Y = I.durationMs / 1e3
      g[13] !== I.bounce || g[14] !== Y
        ? ((c = { type: "spring", duration: Y, bounce: I.bounce }), (g[13] = I.bounce), (g[14] = Y), (g[15] = c))
        : (c = g[15])
      let G = c
      return (
        g[16] !== N || g[17] !== D
          ? ((u = () => {
              if (!D || N) return
              let e = Date.now(),
                t = window.setTimeout(() => {
                  ;((V.current = 0), F(!1))
                }, V.current)
              return () => {
                ;(window.clearTimeout(t), (V.current = Math.max(0, V.current - (Date.now() - e))))
              }
            }),
            (d = [N, D]),
            (g[16] = N),
            (g[17] = D),
            (g[18] = u),
            (g[19] = d))
          : ((u = g[18]), (d = g[19])),
        (0, f.useEffect)(u, d),
        g[20] !== I.startScaleX ||
        g[21] !== I.startScaleY ||
        g[22] !== I.travelPx ||
        g[23] !== A ||
        g[24] !== y ||
        g[25] !== X ||
        g[26] !== q ||
        g[27] !== j ||
        g[28] !== G ||
        g[29] !== w ||
        g[30] !== S ||
        g[31] !== z ||
        g[32] !== N ||
        g[33] !== _ ||
        g[34] !== D ||
        g[35] !== M ||
        g[36] !== E ||
        g[37] !== R
          ? ((h = D
              ? (0, i.jsxs)(tY.P.div, {
                  animate: { scaleX: 1, scaleY: 1, width: X.width, x: 0 },
                  className: "relative",
                  "data-avatar-overlay-hit-region": "quick-chat-stash-attention",
                  style: { height: X.height, marginTop: S ? 54 - X.height : 0 },
                  "data-avatar-overlay-quick-chat-stash-attention": "true",
                  exit: { ...z, transition: R ? { duration: 0 } : { scaleX: aU, scaleY: aU, width: aU, x: aU } },
                  initial: !R && { scaleX: I.startScaleX, scaleY: I.startScaleY, width: 44, x: q * I.travelPx },
                  transition: R ? { duration: 0 } : { scaleX: G, scaleY: G, width: aU, x: G },
                  onPointerEnter: () => {
                    T(!0)
                  },
                  onPointerLeave: () => {
                    T(!1)
                  },
                  children: [
                    (0, i.jsx)(tY.P.div, {
                      animate: { height: X.surfaceHeight },
                      className: "absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden",
                      initial: !1,
                      transition: R || _ ? { duration: 0 } : aU,
                      children: (0, i.jsxs)(ad.yl, {
                        className: "size-full overflow-hidden",
                        nativeSurfaceId: M,
                        variant: "activity",
                        children: [
                          (0, i.jsx)(tY.P.div, {
                            ref: (e) =>
                              (0, ap.J)({
                                axis: "height",
                                target: e,
                                onChange: (e) => {
                                  let { height: t } = e
                                  return P(t)
                                },
                              }),
                            ...X.expanded,
                            className: "absolute top-0",
                            initial: !1,
                            style: { ...j, width: w },
                            children: A,
                          }),
                          (0, i.jsx)(tY.P.div, {
                            ...X.compact,
                            className: "pointer-events-none absolute inset-y-0 flex items-center justify-center",
                            initial: !1,
                            style: { ...j, width: 44 },
                            children: y,
                          }),
                        ],
                      }),
                    }),
                    null != E && N
                      ? (0, i.jsx)("div", {
                          className: (0, tH.A)("absolute -top-1 -left-1 z-20", aj.A.barMaterial, aj.A.controls),
                          children: E,
                        })
                      : null,
                  ],
                })
              : null),
            (g[20] = I.startScaleX),
            (g[21] = I.startScaleY),
            (g[22] = I.travelPx),
            (g[23] = A),
            (g[24] = y),
            (g[25] = X),
            (g[26] = q),
            (g[27] = j),
            (g[28] = G),
            (g[29] = w),
            (g[30] = S),
            (g[31] = z),
            (g[32] = N),
            (g[33] = _),
            (g[34] = D),
            (g[35] = M),
            (g[36] = E),
            (g[37] = R),
            (g[38] = h))
          : (h = g[38]),
        g[39] !== h ? ((m = (0, i.jsx)(t$.N, { children: h })), (g[39] = h), (g[40] = m)) : (m = g[40]),
        m
      )
    }
    var aB = a("zn72")
    function aX(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        p = (0, n.c)(29),
        { children: h, geometry: m, layout: g } = e,
        v = (0, f.useId)(),
        y = (0, f.useRef)(null),
        w = (0, f.useRef)(null)
      p[0] !== v
        ? ((t = (e) => {
            let t = y.current,
              a = w.current
            if (null == a) return
            if (!e?.nativeMaterialsReady || null == t || t.offsetWidth <= 0 || t.offsetHeight <= 0) {
              ;(a.removeAttribute("d"), a.setAttribute("opacity", "0"), t?.style.removeProperty("mask-image"))
              return
            }
            let i = t.getBoundingClientRect()
            if (i.width <= 0 || i.height <= 0) {
              ;(a.removeAttribute("d"), a.setAttribute("opacity", "0"), t.style.removeProperty("mask-image"))
              return
            }
            let n = i.width / t.offsetWidth,
              o = i.height / t.offsetHeight
            ;(a.setAttribute(
              "d",
              (function (e) {
                if (null == e) return ""
                let { width: t, height: a } = e,
                  i = Math.min(24, t / 2, a / 2)
                return `M${i},0H${t - i}A${i},${i} 0 0 1 ${t},${i}V${a - i}A${i},${i} 0 0 1 ${t - i},${a}H${i}A${i},${i} 0 0 1 0,${a - i}V${i}A${i},${i} 0 0 1 ${i},0Z`
              })(e),
            ),
              a.setAttribute("opacity", String(e.opacity)),
              (a.style.transform = `translate(${(e.viewportRect.left - i.left) / n}px, ${(e.viewportRect.top - i.top) / o}px) scale(${e.viewportRect.width / e.width / n}, ${e.viewportRect.height / e.height / o})`),
              (t.style.maskImage = `url(#${v})`))
          }),
          (p[0] = v),
          (p[1] = t))
        : (t = p[1])
      let C = t
      ;((0, tz.L)(m, "change", C),
        p[2] !== m || p[3] !== C
          ? ((a = (e) => {
              ;((y.current = e), C(m.get()))
            }),
            (p[2] = m),
            (p[3] = C),
            (p[4] = a))
          : (a = p[4]),
        p[5] === Symbol.for("react.memo_cache_sentinel") ? ((o = { maskClip: "no-clip" }), (p[5] = o)) : (o = p[5]))
      let b = -g.mascot.left,
        M = -g.mascot.top,
        E = -g.mascot.left,
        x = -g.mascot.top
      return (
        p[6] !== g.viewport.height || p[7] !== g.viewport.width || p[8] !== E || p[9] !== x
          ? ((r = (0, i.jsx)("rect", {
              x: E,
              y: x,
              width: g.viewport.width,
              height: g.viewport.height,
              fill: "white",
            })),
            (p[6] = g.viewport.height),
            (p[7] = g.viewport.width),
            (p[8] = E),
            (p[9] = x),
            (p[10] = r))
          : (r = p[10]),
        p[11] !== m || p[12] !== C
          ? ((l = (e) => {
              ;((w.current = e), C(m.get()))
            }),
            (p[11] = m),
            (p[12] = C),
            (p[13] = l))
          : (l = p[13]),
        p[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = { transformBox: "view-box", transformOrigin: "0 0" }), (p[14] = s))
          : (s = p[14]),
        p[15] !== l
          ? ((c = (0, i.jsx)("path", { ref: l, fill: "black", opacity: "0", style: s })), (p[15] = l), (p[16] = c))
          : (c = p[16]),
        p[17] !== v ||
        p[18] !== g.viewport.height ||
        p[19] !== g.viewport.width ||
        p[20] !== c ||
        p[21] !== b ||
        p[22] !== M ||
        p[23] !== r
          ? ((u = (0, i.jsx)("svg", {
              "aria-hidden": "true",
              className: "pointer-events-none absolute",
              width: "0",
              height: "0",
              children: (0, i.jsx)("defs", {
                children: (0, i.jsxs)("mask", {
                  id: v,
                  maskUnits: "userSpaceOnUse",
                  maskContentUnits: "userSpaceOnUse",
                  x: b,
                  y: M,
                  width: g.viewport.width,
                  height: g.viewport.height,
                  children: [r, c],
                }),
              }),
            })),
            (p[17] = v),
            (p[18] = g.viewport.height),
            (p[19] = g.viewport.width),
            (p[20] = c),
            (p[21] = b),
            (p[22] = M),
            (p[23] = r),
            (p[24] = u))
          : (u = p[24]),
        p[25] !== h || p[26] !== u || p[27] !== a
          ? ((d = (0, i.jsxs)("div", {
              ref: a,
              className: "absolute inset-0",
              "data-avatar-overlay-caption-orb-mask": !0,
              style: o,
              children: [u, h],
            })),
            (p[25] = h),
            (p[26] = u),
            (p[27] = a),
            (p[28] = d))
          : (d = p[28]),
        d
      )
    }
    var aW = a("xs0G")
    function az(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        h,
        m,
        g,
        v,
        y,
        w,
        C,
        b,
        M,
        E,
        x,
        A,
        I,
        S,
        _,
        R,
        O,
        T,
        k,
        P = (0, n.c)(94),
        {
          anchorRect: N,
          hasActivityPills: L,
          layout: D,
          presentedGeometry: F,
          prefersReducedMotion: V,
          presentation: q,
          statusText: j,
          text: U,
        } = e,
        H = void 0 === q ? "voice-orb" : q,
        B = (0, f.useRef)(null),
        X = (0, f.useRef)(null),
        W = (0, f.useRef)(null),
        [z, Y] = (0, f.useState)("auto"),
        G = "quick-chat" === H,
        $ = null != j
      P[0] !== G || P[1] !== $ || P[2] !== U
        ? ((t = "" !== U.trim() && (G || !$)), (P[0] = G), (P[1] = $), (P[2] = U), (P[3] = t))
        : (t = P[3])
      let K = t
      P[4] !== K || P[5] !== j ? ((a = !!j?.trim() || K), (P[4] = K), (P[5] = j), (P[6] = a)) : (a = P[6])
      let Q = a
      P[7] !== G || P[8] !== D.placement
        ? ((o = G && D.placement.startsWith("bottom")), (P[7] = G), (P[8] = D.placement), (P[9] = o))
        : (o = P[9])
      let Z = o,
        J = Z ? "up" : "down"
      P[10] !== G
        ? ((r = G ? { duration: 0.38, ease: [0.32, 0.72, 0, 1] } : { duration: 0.18, ease: [0.16, 1, 0.3, 1] }),
          (P[10] = G),
          (P[11] = r))
        : (r = P[11])
      let ee = r,
        et = (0, f.useRef)(void 0),
        ea = (0, f.useRef)(+!!V),
        ei = (0, tX.d)(null),
        en = F ?? ei,
        eo = N?.width ?? Math.max(p.bZi, 2 * D.mascot.width)
      G && (eo = void 0 !== L && L ? p.pFD : p.uHE)
      let er = D.quickChat?.workArea ?? D.visibleBounds,
        el = Math.min(eo, Math.max(0, er.width - 2 * p.Zkw)),
        es = D.mascot.left + D.mascot.width / 2,
        ec = Math.min(
          Math.max(null == N ? es : N.left + N.width / 2, er.left + p.Zkw + el / 2),
          er.left + er.width - p.Zkw - el / 2,
        ),
        eu = ec - el / 2,
        ed = es - ec,
        ep = 16
      G && (ep = Z ? 8 : -8)
      let eh = D.mascot.top + ep
      P[12] !== eu || P[13] !== el || P[14] !== eh
        ? ((l = { left: eu, top: eh, width: el, "--quick-chat-glass-spacing": p.JCZ.compactGlassSpacing }),
          (P[12] = eu),
          (P[13] = el),
          (P[14] = eh),
          (P[15] = l))
        : (l = P[15])
      let em = l
      P[16] !== en || P[17] !== G
        ? ((s = () => {
            let e = W.current
            if (null == e) return
            if (e.offsetWidth <= 0 || e.offsetHeight <= 0) return void en.set(null)
            let t =
                "auto" === et.current
                  ? e.offsetHeight
                  : (et.current ?? e.parentElement?.offsetHeight ?? e.offsetHeight),
              a = e.getBoundingClientRect(),
              i = e.closest("[data-avatar-overlay-content-frame='true']")?.getBoundingClientRect(),
              n = e.parentElement?.getBoundingClientRect().height ?? a.height,
              o = a.height / e.offsetHeight,
              r =
                "active" === document.documentElement.dataset.owlNativeGlass &&
                e.hasAttribute("data-owl-native-source-underlay") &&
                (!G ||
                  !!e.parentElement
                    ?.querySelector('[data-avatar-overlay-native-surface-id="realtime-caption-connector"]')
                    ?.hasAttribute("data-owl-native-source-underlay"))
            ;(en.get()?.nativeMaterialsReady !== r &&
              eT.v.debug("Avatar overlay caption native composition readiness changed", {
                safe: { nativeMaterialsReady: r, width: e.offsetWidth, height: e.offsetHeight },
              }),
              en.set({
                nativeMaterialsReady: r,
                opacity: ea.current,
                height: G ? t : e.offsetHeight,
                viewportRect: {
                  left: a.left - (i?.left ?? 0),
                  top: a.top + n - t * o - (i?.top ?? 0),
                  width: a.width,
                  height: a.height,
                },
                width: e.offsetWidth,
              }))
          }),
          (P[16] = en),
          (P[17] = G),
          (P[18] = s))
        : (s = P[18])
      let ef = s
      P[19] !== en || P[20] !== ef
        ? ((c = (e) => {
            if (null == e) return
            ;((W.current = e),
              (et.current = e.parentElement?.offsetHeight),
              (ea.current = Number.parseFloat(getComputedStyle(e.parentElement ?? e).opacity)),
              ef())
            let t = new ResizeObserver(() => ef())
            t.observe(e)
            let a = new MutationObserver(() => ef())
            return (
              a.observe(e.parentElement ?? e, {
                attributes: !0,
                attributeFilter: ["data-owl-native-source-underlay"],
                subtree: !0,
              }),
              a.observe(document.documentElement, { attributes: !0, attributeFilter: ["data-owl-native-glass"] }),
              () => {
                ;(t.disconnect(), a.disconnect(), (0, aW.WG)(ef), W.current === e && ((W.current = null), en.set(null)))
              }
            )
          }),
          (P[19] = en),
          (P[20] = ef),
          (P[21] = c))
        : (c = P[21])
      let eg = c
      P[22] !== ef
        ? ((u = () => {
            aW.Gt.preRender(ef, !1, !0)
          }),
          (P[22] = ef),
          (P[23] = u))
        : (u = P[23])
      let ev = (0, f.useEffectEvent)(u)
      if (
        (P[24] !== ev
          ? ((d = () => {
              ev()
            }),
            (P[24] = ev),
            (P[25] = d))
          : (d = P[25]),
        P[26] !== eu || P[27] !== ed || P[28] !== el || P[29] !== D.mascot.top
          ? ((h = [eu, ed, el, D.mascot.top]),
            (P[26] = eu),
            (P[27] = ed),
            (P[28] = el),
            (P[29] = D.mascot.top),
            (P[30] = h))
          : (h = P[30]),
        (0, f.useLayoutEffect)(d, h),
        P[31] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = () => {
              let e = X.current
              null != e && (e.scrollTop = e.scrollHeight)
            }),
            (P[31] = m))
          : (m = P[31]),
        P[32] !== U ? ((g = [U]), (P[32] = U), (P[33] = g)) : (g = P[33]),
        (0, f.useLayoutEffect)(m, g),
        P[34] !== H
          ? ((v = () => {
              let e = B.current,
                t = W.current
              if ("quick-chat" !== H || null == e || null == t) return
              let a = () => {
                  let a = getComputedStyle(t),
                    i =
                      e.offsetHeight +
                      (Number.parseFloat(a.paddingTop) || 0) +
                      (Number.parseFloat(a.paddingBottom) || 0) +
                      (Number.parseFloat(a.borderTopWidth) || 0) +
                      (Number.parseFloat(a.borderBottomWidth) || 0)
                  ;(eT.v.debug("Quick Chat voice bubble content size changed", { safe: { height: i } }), Y(i))
                },
                i = new ResizeObserver(a)
              return (i.observe(e), a(), () => i.disconnect())
            }),
            (P[34] = H),
            (P[35] = v))
          : (v = P[35]),
        P[36] !== Q || P[37] !== $ || P[38] !== H
          ? ((y = [Q, $, H]), (P[36] = Q), (P[37] = $), (P[38] = H), (P[39] = y))
          : (y = P[39]),
        (0, f.useLayoutEffect)(v, y),
        !Q)
      )
        return null
      let ey = G ? z : "auto",
        ew = K ? "transcript" : "status"
      P[40] !== ee ||
      P[41] !== z ||
      P[42] !== en ||
      P[43] !== V ||
      P[44] !== H ||
      P[45] !== K ||
      P[46] !== j ||
      P[47] !== ew ||
      P[48] !== U
        ? ((w = (0, i.jsx)(
            aY,
            {
              showTranscript: K,
              bubbleTransition: ee,
              contentHeight: z,
              contentRef: B,
              geometry: en,
              prefersReducedMotion: V,
              presentation: H,
              statusText: j,
              text: U,
              transcriptRef: X,
            },
            ew,
          )),
          (P[40] = ee),
          (P[41] = z),
          (P[42] = en),
          (P[43] = V),
          (P[44] = H),
          (P[45] = K),
          (P[46] = j),
          (P[47] = ew),
          (P[48] = U),
          (P[49] = w))
        : (w = P[49])
      let eC = w
      P[50] !== ey ? ((C = { height: ey, opacity: 1 }), (P[50] = ey), (P[51] = C)) : (C = P[51])
      let eb = !Z && "-translate-y-full"
      ;(P[52] !== eb
        ? ((b = (0, tH.A)(
            "no-drag pointer-events-none absolute flex shrink-0 justify-center text-start",
            eb,
            "glassGroup-rVqAMq",
          )),
          (P[52] = eb),
          (P[53] = b))
        : (b = P[53]),
        P[54] !== V ? ((M = !V && { height: 0, opacity: 0 }), (P[54] = V), (P[55] = M)) : (M = P[55]),
        P[56] !== ee || P[57] !== V
          ? ((E = V ? { duration: 0 } : ee), (P[56] = ee), (P[57] = V), (P[58] = E))
          : (E = P[58]),
        P[59] !== ef || P[60] !== ey
          ? ((x = () => {
              ;((et.current = ey), (ea.current = 1), aW.Gt.preRender(ef, !1, !0))
            }),
            (P[59] = ef),
            (P[60] = ey),
            (P[61] = x))
          : (x = P[61]),
        P[62] !== ef
          ? ((A = (e) => {
              ;(("number" == typeof e.height || "auto" === e.height) && (et.current = e.height),
                "number" == typeof e.opacity && (ea.current = e.opacity),
                aW.Gt.preRender(ef, !1, !0))
            }),
            (P[62] = ef),
            (P[63] = A))
          : (A = P[63]),
        P[64] !== el ? ((I = { maxWidth: el }), (P[64] = el), (P[65] = I)) : (I = P[65]))
      let eM = G ? "quick-chat-caption" : void 0,
        eE = G && "h-full overflow-hidden"
      return (
        P[66] !== eE ? ((S = (0, tH.A)("relative min-w-0 w-full", eE)), (P[66] = eE), (P[67] = S)) : (S = P[67]),
        P[68] !== eC || P[69] !== G || P[70] !== V
          ? ((_ = V || !G ? eC : (0, i.jsx)(t$.N, { children: eC })),
            (P[68] = eC),
            (P[69] = G),
            (P[70] = V),
            (P[71] = _))
          : (_ = P[71]),
        P[72] !== S || P[73] !== _
          ? ((R = (0, i.jsx)("div", { className: S, children: _ })), (P[72] = S), (P[73] = _), (P[74] = R))
          : (R = P[74]),
        P[75] !== eg || P[76] !== I || P[77] !== eM || P[78] !== R
          ? ((O = (0, i.jsx)(ad.yl, {
              ref: eg,
              nativeSurfaceId: "realtime-caption",
              style: I,
              variant: eM,
              children: R,
            })),
            (P[75] = eg),
            (P[76] = I),
            (P[77] = eM),
            (P[78] = R),
            (P[79] = O))
          : (O = P[79]),
        P[80] !== ed || P[81] !== G || P[82] !== J
          ? ((T = G
              ? (0, i.jsx)(ad.yl, {
                  "aria-hidden": "true",
                  "data-avatar-overlay-caption-connector-direction": J,
                  "data-avatar-overlay-chromium-overflow": "true",
                  nativeSurfaceId: "realtime-caption-connector",
                  style: { left: `calc(50% + ${ed}px)` },
                  variant: "quick-chat-caption-connector",
                })
              : null),
            (P[80] = ed),
            (P[81] = G),
            (P[82] = J),
            (P[83] = T))
          : (T = P[83]),
        P[84] !== em ||
        P[85] !== C ||
        P[86] !== b ||
        P[87] !== M ||
        P[88] !== E ||
        P[89] !== x ||
        P[90] !== A ||
        P[91] !== O ||
        P[92] !== T
          ? ((k = (0, i.jsxs)(tY.P.div, {
              "aria-live": "polite",
              animate: C,
              className: b,
              "data-avatar-overlay-size": "realtime-caption",
              initial: M,
              role: "status",
              style: em,
              transition: E,
              onAnimationComplete: x,
              onUpdate: A,
              children: [O, T],
            })),
            (P[84] = em),
            (P[85] = C),
            (P[86] = b),
            (P[87] = M),
            (P[88] = E),
            (P[89] = x),
            (P[90] = A),
            (P[91] = O),
            (P[92] = T),
            (P[93] = k))
          : (k = P[93]),
        k
      )
    }
    function aY(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        p = (0, n.c)(37),
        {
          bubbleTransition: h,
          contentHeight: m,
          contentRef: g,
          geometry: v,
          prefersReducedMotion: y,
          presentation: w,
          showTranscript: C,
          statusText: b,
          text: M,
          transcriptRef: E,
        } = e,
        x = (0, t8.tF)(),
        A = null != b,
        I = "quick-chat" === w
      p[0] !== m || p[1] !== v
        ? ((t = () => "number" == typeof m && Math.round(v.get()?.height ?? 0) >= m),
          (p[0] = m),
          (p[1] = v),
          (p[2] = t))
        : (t = p[2])
      let [S] = (0, f.useState)(t),
        _ = !y && I,
        R = x ? g : void 0,
        O = !x || void 0
      p[3] === Symbol.for("react.memo_cache_sentinel") ? ((a = { opacity: 1 }), (p[3] = a)) : (a = p[3])
      let T = I ? "flex min-w-0 flex-col gap-1.5 text-size-chat-sm leading-4" : "text-size-chat leading-4 text-default",
        k = !x && "absolute inset-x-0 top-0"
      return (
        p[4] !== T || p[5] !== k ? ((o = (0, tH.A)(T, k)), (p[4] = T), (p[5] = k), (p[6] = o)) : (o = p[6]),
        p[7] !== h || p[8] !== A
          ? ((r = {
              opacity: 0,
              transition: A ? { delay: Math.max(0, (h.duration ?? 0) - 0.21), duration: 0.21 } : { duration: 0 },
            }),
            (p[7] = h),
            (p[8] = A),
            (p[9] = r))
          : (r = p[9]),
        p[10] !== _ ? ((l = !!_ && { opacity: 0 }), (p[10] = _), (p[11] = l)) : (l = p[11]),
        p[12] !== _ || p[13] !== h || p[14] !== A || p[15] !== S
          ? ((s = _ ? { duration: 0.21, delay: A && S ? 0 : h.duration } : { duration: 0 }),
            (p[12] = _),
            (p[13] = h),
            (p[14] = A),
            (p[15] = S),
            (p[16] = s))
          : (s = p[16]),
        p[17] !== I || p[18] !== A || p[19] !== b
          ? ((c = A
              ? (0, i.jsx)("div", {
                  className: (0, tH.A)(
                    "loading-shimmer-pure-text select-none truncate",
                    I && "text-xs text-secondary",
                    "statusText-YZnc6c",
                    ah,
                  ),
                  children: b,
                })
              : null),
            (p[17] = I),
            (p[18] = A),
            (p[19] = b),
            (p[20] = c))
          : (c = p[20]),
        p[21] !== x || p[22] !== I || p[23] !== y || p[24] !== C || p[25] !== M || p[26] !== E
          ? ((u = C
              ? (0, i.jsx)("div", {
                  ref: x ? E : void 0,
                  className: "max-h-12 overflow-hidden break-words whitespace-pre-wrap text-default italic",
                  children: I
                    ? Array.from(M.matchAll(/\S+|\s+/g), (e) =>
                        "" === e[0].trim()
                          ? e[0]
                          : (0, i.jsx)(
                              tY.P.span,
                              {
                                animate: { opacity: 1 },
                                initial: !y && { opacity: 0 },
                                transition: { duration: 0.18 * !y },
                                children: e[0],
                              },
                              e.index,
                            ),
                      )
                    : M,
                })
              : null),
            (p[21] = x),
            (p[22] = I),
            (p[23] = y),
            (p[24] = C),
            (p[25] = M),
            (p[26] = E),
            (p[27] = u))
          : (u = p[27]),
        p[28] !== s ||
        p[29] !== c ||
        p[30] !== u ||
        p[31] !== R ||
        p[32] !== O ||
        p[33] !== o ||
        p[34] !== r ||
        p[35] !== l
          ? ((d = (0, i.jsxs)(tY.P.div, {
              ref: R,
              "aria-hidden": O,
              animate: a,
              className: o,
              exit: r,
              initial: l,
              transition: s,
              children: [c, u],
            })),
            (p[28] = s),
            (p[29] = c),
            (p[30] = u),
            (p[31] = R),
            (p[32] = O),
            (p[33] = o),
            (p[34] = r),
            (p[35] = l),
            (p[36] = d))
          : (d = p[36]),
        d
      )
    }
    let aG = (0, t3.a)({
      name: "arrow-curvedpath-left-lg-light-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 3.709229, y: 5.168457, width: 12.746338, height: 9.663574 },
        visualBounds: { x: 3.709229, y: 5.168457, width: 12.746338, height: 9.663574 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.709229, y: 5.168457, width: 12.746338, height: 9.663574 },
        center: { x: 10.082398, y: 10.000244 },
        insets: { top: 5.168457, right: 3.544433, bottom: 5.167969, left: 3.709229 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 10.082398, y: 10.000244 },
          foreground: { x: 10.082398, y: 10.000244 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M15.79688 5.17188c0.35937 0 0.65625 0.29687 0.65625 0.65625v3.375c0 0.65625-0.21875 1.25-0.64063 1.6875-0.4375 0.42187-1.03125 0.64062-1.6875 0.64062h-8.3125l2.15625 2.17188c0.26563 0.25 0.26563 0.67187 0 0.9375-0.26562 0.25-0.67187 0.25-0.9375 0l-2.98437-2.98438c-0.45313-0.45312-0.45313-1.1875 0-1.64062l2.98437-2.98438c0.26563-0.26562 0.67188-0.26562 0.9375 0 0.26563 0.26563 0.26563 0.6875 0 0.9375l-2.23437 2.23438h8.39062c0.35938 0 0.59375-0.10938 0.73438-0.26563 0.15625-0.14062 0.26562-0.375 0.26562-0.73437v-3.375c0-0.35938 0.29688-0.65625 0.67188-0.65625z" fill="currentColor"/>',
      ],
    })
    var a$ = a("wwJR")
    let aK = (0, t3.a)({
      name: "stop-sm-fill-regular-28",
      canvas: {
        width: 28,
        height: 28,
        viewBox: "0 0 28 28",
        frame: { x: 0, y: 0, width: 28, height: 28 },
        inkBounds: { x: 7.583313, y: 7.583496, width: 12.833313, height: 12.833496 },
        visualBounds: { x: 7.583313, y: 7.583496, width: 12.833313, height: 12.833496 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 7.583313, y: 7.583496, width: 12.833313, height: 12.833496 },
        center: { x: 13.99997, y: 14.000244 },
        insets: { top: 7.583496, right: 7.583374, bottom: 7.583008, left: 7.583313 },
        anchors: {
          frame: { x: 14, y: 14 },
          ink: { x: 13.99997, y: 14.000244 },
          foreground: { x: 13.99997, y: 14.000244 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M7.59063 9.03438c0-0.78751 0.65624-1.44375 1.44375-1.44375h9.93125c0.7875 0 1.44375 0.65624 1.44375 1.44375v9.93125c0 0.7875-0.65625 1.44375-1.44375 1.44375h-9.93125c-0.78751 0-1.44375-0.65625-1.44375-1.44375v-9.93125z" fill="currentColor"/>',
      ],
    })
    var aQ = a("LQE8")
    class aZ {
      consumeOffset
      #e
      #t
      #a
      #i
      #n
      #o
      #r = 0
      #l = []
      constructor(e, t, a) {
        ;((this.#e = e),
          (this.#t = "pointer" === e.source ? 1 : 0.4),
          (this.consumeOffset = Math.min(e.rowWidth, Math.max(0.55 * e.rowWidth, e.actionWidth + 15))),
          (this.#a = Math.max(20, 150 - e.actionWidth)),
          (this.#i = Math.max(20, ("trackpad" === e.source ? 350 : 210) - e.actionWidth)))
        let i = t < 0 ? -t / 0.25 : t,
          n = i
        ;(i > e.actionWidth &&
          (n =
            e.actionWidth + ((i - e.actionWidth) * (t < 0 ? this.#i : this.#a)) / (this.consumeOffset - e.actionWidth)),
          (this.#n = t < 0 ? -n : n),
          (this.#o = a))
      }
      get offset() {
        let { actionWidth: e, rowWidth: t } = this.#e,
          a = Math.abs(this.#n),
          i = a <= e ? a : Math.min(t, e + ((a - e) * (this.consumeOffset - e)) / (this.#n < 0 ? this.#i : this.#a))
        return this.#n < 0 ? -(0.25 * i) : i
      }
      get velocity() {
        let e = this.#l.reduce((e, t) => e + t.seconds, 0)
        return 0 === e ? 0 : (this.#l.reduce((e, t) => e + t.delta, 0) / e) * this.#t
      }
      update(e, t) {
        let a = (t - this.#o) / 1e3
        return (
          a > 0.2 && ((this.#l = []), (this.#r = 0)),
          a > 0 &&
            a <= 0.2 &&
            (e * this.#r < 0 && (this.#l = []),
            this.#l.push({ delta: e, seconds: a }),
            this.#l.length > 3 && this.#l.shift(),
            (this.#r = e)),
          (this.#o = t),
          (this.#n += e * this.#t),
          this.offset
        )
      }
      release(e = !1) {
        return e
          ? "closed"
          : this.offset >= this.consumeOffset || (this.offset >= 24 && this.velocity >= 600 && this.#r >= 0)
            ? "dismissed"
            : Math.abs(this.velocity) > 50
              ? this.offset > 0 && this.velocity > 0
                ? "revealed"
                : "closed"
              : this.offset > this.#e.actionWidth / 2
                ? "revealed"
                : "closed"
      }
    }
    function aJ(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        h,
        m,
        g,
        v,
        y,
        w,
        C,
        b,
        M,
        E,
        x,
        A,
        I,
        S,
        _,
        R,
        O,
        T,
        k,
        P,
        N,
        L,
        D = (0, n.c)(88),
        { children: F, className: V, ariaLabel: q, enabled: j, input: H, visibleRight: B, onDismiss: X } = e,
        W = void 0 === j || j,
        z = (0, tB.I)(),
        Y = (0, tX.d)(0),
        G = (0, tX.d)(0),
        $ = (0, tX.d)(0)
      D[0] !== Y || D[1] !== G
        ? ((t = () => {
            let e = -Y.get(),
              t = G.get()
            return e <= 0 ? e : 0 === t ? 0 : t * Math.tanh(e / t)
          }),
          (D[0] = Y),
          (D[1] = G),
          (D[2] = t))
        : (t = D[2])
      let K = (0, tW.G)(t),
        Q = (0, tX.d)(1),
        Z = (0, f.useRef)(null),
        J = (0, f.useRef)(null),
        ee = (0, f.useRef)(null),
        et = (0, f.useRef)(1),
        ea = (0, f.useRef)(null),
        ei = (0, f.useRef)(null),
        en = (0, f.useRef)(null),
        eo = (0, f.useRef)(null),
        er = (0, f.useRef)(!1),
        el = (0, f.useRef)(!1),
        [es, ec] = (0, f.useState)(!1),
        [eu, ed] = (0, f.useState)(!1),
        [ep, eh] = (0, f.useState)(void 0)
      D[3] !== ep || D[4] !== Y
        ? ((a = () => Math.max(0, Math.min(1, Y.get() / (ep ?? 1)))), (D[3] = ep), (D[4] = Y), (D[5] = a))
        : (a = D[5])
      let em = (0, tW.G)(a)
      D[6] !== em || D[7] !== Q ? ((o = () => em.get() * Q.get()), (D[6] = em), (D[7] = Q), (D[8] = o)) : (o = D[8])
      let ef = (0, tW.G)(o)
      D[9] !== ep || D[10] !== Y || D[11] !== $
        ? ((r = () => `calc(100% + ${Math.max(0, Math.min(Y.get(), $.get()) - (ep ?? 0))}px)`),
          (D[9] = ep),
          (D[10] = Y),
          (D[11] = $),
          (D[12] = r))
        : (r = D[12])
      let eg = (0, tW.G)(r)
      ;(D[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((l = () =>
            (0, ap.J)({
              axis: "width",
              target: ee.current,
              onChange: (e) => {
                let { width: t } = e
                return eh(t)
              },
            })),
          (s = []),
          (D[13] = l),
          (D[14] = s))
        : ((l = D[13]), (s = D[14])),
        (0, f.useLayoutEffect)(l, s),
        D[15] !== ep || D[16] !== Q || D[17] !== Y || D[18] !== X || D[19] !== z
          ? ((c = (e, t) => {
              let a = void 0 === t ? 0 : t,
                i = Z.current,
                n = J.current
              if (null == i || null == n || el.current) return
              ;(ei.current?.stop(), (el.current = "dismissed" === e))
              let o = 0
              if ("revealed" === e) o = ep ?? n.offsetWidth
              else if ("dismissed" === e) {
                let e = i.getBoundingClientRect(),
                  t = e.width / i.offsetWidth
                o = e.right / t + p.VuE
              }
              let r = Y.get()
              if (r === o && "closed" === e) {
                ;(ec(!1), ed(!1))
                return
              }
              let l = (function (e, t, a, i) {
                let n = i ? 4 : 10,
                  o = i || e === t ? 0 : Math.max(-200, Math.min(200, (a / (t - e)) * 0.9)),
                  r = (e) => 1 - (1 + (n - o) * e) * Math.exp(-n * e)
                if (i) return { duration: 0.25, ease: (e) => r(e) / r(1) }
                let l = 0,
                  s = 1 / 0
                for (let e = 0; ; e += 0.1) {
                  let t = Math.abs(1 - r(e))
                  if (s >= 0.001) t < s && ((l = e), (s = t))
                  else if (t >= 0.001) s = 1 / 0
                  else if (e - l > 1) break
                }
                return { duration: l, ease: (e) => Math.fround(r(Math.fround(e))) }
              })(r, o, a, el.current)
              ;(eT.v.debug("Avatar overlay swipe released", {
                safe: { destination: e, from: r, to: o, velocity: a, duration: l.duration },
              }),
                (ei.current = (0, aQ.i)(Y, o, {
                  ...l,
                  duration: z ? 0 : l.duration,
                  type: "tween",
                  onUpdate: (t) => {
                    "dismissed" === e && Q.set(Math.max(0, Math.min(1, (o - t) / (o - r))))
                  },
                  onComplete: () => {
                    "closed" === e ? (ec(!1), ed(!1)) : "dismissed" === e && X()
                  },
                })))
            }),
            (D[15] = ep),
            (D[16] = Q),
            (D[17] = Y),
            (D[18] = X),
            (D[19] = z),
            (D[20] = c))
          : (c = D[20]))
      let ev = c
      D[21] !== ep || D[22] !== Y || D[23] !== G || D[24] !== $ || D[25] !== B
        ? ((u = (e, t, a) => {
            let i = Z.current,
              n = J.current
            if (null == i || null == n || el.current) return
            ei.current?.stop()
            let o = i.getBoundingClientRect(),
              r = o.width / i.offsetWidth
            ;(G.set(Math.max(0, (B - o.right - 1 / devicePixelRatio) / r)),
              "pointer" !== e && (eo.current = null),
              (et.current = a),
              $.set(i.offsetWidth),
              (ea.current = new aZ(
                {
                  rowWidth: i.offsetWidth * a,
                  actionWidth: Math.min((ep ?? n.offsetWidth) * a, i.offsetWidth * a - 15),
                  source: e,
                },
                Y.get() * a,
                t,
              )),
              ec(!0))
          }),
          (D[21] = ep),
          (D[22] = Y),
          (D[23] = G),
          (D[24] = $),
          (D[25] = B),
          (D[26] = u))
        : (u = D[26])
      let ey = (0, f.useEffectEvent)(u)
      D[27] !== Y
        ? ((d = (e, t) => {
            null == ea.current || el.current || Y.set(ea.current.update(e, t) / et.current)
          }),
          (D[27] = Y),
          (D[28] = d))
        : (d = D[28])
      let ew = (0, f.useEffectEvent)(d)
      D[29] !== ev
        ? ((h = (e) => {
            let t = ea.current
            ;((ea.current = null),
              null != t && ev(t.release(e), e || 50 >= Math.abs(t.velocity) ? 0 : t.velocity / et.current))
          }),
          (D[29] = ev),
          (D[30] = h))
        : (h = D[30])
      let eC = (0, f.useEffectEvent)(h)
      D[31] !== ev
        ? ((m = () => {
            ;((ea.current = null), (eo.current = null), ev("closed"))
          }),
          (D[31] = ev),
          (D[32] = m))
        : (m = D[32])
      let eb = (0, f.useEffectEvent)(m)
      ;(D[33] === Symbol.for("react.memo_cache_sentinel")
        ? ((g = (e) => {
            let t = ea.current?.consumeOffset
            null != t && ed(e * et.current >= t)
          }),
          (D[33] = g))
        : (g = D[33]),
        (0, tz.L)(Y, "change", g),
        D[34] !== ey || D[35] !== eb || D[36] !== W || D[37] !== eC || D[38] !== H || D[39] !== ew
          ? ((v = () => {
              let e = Z.current
              if (null == e || !W) return void eb()
              let t = {
                element: e,
                begin: (e, t, a) => ey(e, t, a),
                update: (e, t) => ew(e, t),
                end: (e) => eC(e),
                close: () => eb(),
              }
              return (
                (en.current = t),
                H.targets.set(e, t),
                e.addEventListener("wheel", a0, { passive: !1 }),
                () => {
                  ;(e.removeEventListener("wheel", a0), H.forget(t), (en.current = null), ei.current?.stop())
                }
              )
            }),
            (D[34] = ey),
            (D[35] = eb),
            (D[36] = W),
            (D[37] = eC),
            (D[38] = H),
            (D[39] = ew),
            (D[40] = v))
          : (v = D[40]),
        D[41] !== W || D[42] !== H ? ((y = [W, H]), (D[41] = W), (D[42] = H), (D[43] = y)) : (y = D[43]),
        (0, f.useEffect)(v, y),
        D[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (e, t) => {
              let a = eo.current
              a?.id === e.pointerId && ((eo.current = null), a.dragging && (en.current?.end(t), e.stopPropagation()))
            }),
            (D[44] = w))
          : (w = D[44]))
      let eM = w,
        eE = es && "[&_[data-avatar-overlay-swipe-dismiss-accessory]]:invisible"
      D[45] !== V || D[46] !== eE
        ? ((C = (0, tH.A)("relative", V, eE)), (D[45] = V), (D[46] = eE), (D[47] = C))
        : (C = D[47])
      let ex = eu || void 0
      ;(D[48] === Symbol.for("react.memo_cache_sentinel") ? ((b = { touchAction: "pan-y" }), (D[48] = b)) : (b = D[48]),
        D[49] !== ev || D[50] !== es
          ? ((M = (e) => {
              er.current
                ? ((er.current = !1), e.preventDefault(), e.stopPropagation())
                : es &&
                  e.target instanceof Node &&
                  !J.current?.contains(e.target) &&
                  ((ea.current = null), ev("closed"), e.preventDefault(), e.stopPropagation())
            }),
            (D[49] = ev),
            (D[50] = es),
            (D[51] = M))
          : (M = D[51]),
        D[52] !== W
          ? ((E = (e) => {
              ;((er.current = !1),
                !W ||
                  0 !== e.button ||
                  el.current ||
                  (e.target instanceof Element &&
                    null != e.target.closest("button, a, input, textarea, select, [contenteditable='true']")) ||
                  (eo.current = {
                    id: e.pointerId,
                    startX: e.clientX,
                    startY: e.clientY,
                    lastX: e.clientX,
                    timestamp: e.timeStamp,
                    dragging: !1,
                  }))
            }),
            (D[52] = W),
            (D[53] = E))
          : (E = D[53]),
        D[54] !== H
          ? ((x = (e) => {
              let t = eo.current,
                a = en.current
              if (t?.id !== e.pointerId || null == a) return
              let i = t.startX - e.clientX,
                n = t.startY - e.clientY
              if (!t.dragging) {
                if (4 > Math.max(Math.abs(i), Math.abs(n))) return
                if (Math.abs(n) >= Math.abs(i)) {
                  eo.current = null
                  return
                }
                ;((t.dragging = !0),
                  (er.current = !0),
                  H.finish(!0),
                  H.claim(a),
                  a.begin("pointer", t.timestamp, 1),
                  e.currentTarget.setPointerCapture(e.pointerId))
              }
              ;(a.update(t.lastX - e.clientX, e.timeStamp),
                (t.lastX = e.clientX),
                e.preventDefault(),
                e.stopPropagation())
            }),
            (D[54] = H),
            (D[55] = x))
          : (x = D[55]),
        D[56] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (e) => eM(e, !1)),
            (I = (e) => eM(e, !0)),
            (S = (e) => eM(e, !0)),
            (D[56] = A),
            (D[57] = I),
            (D[58] = S))
          : ((A = D[56]), (I = D[57]), (S = D[58])),
        D[59] !== F || D[60] !== K ? ((_ = F(K)), (D[59] = F), (D[60] = K), (D[61] = _)) : (_ = D[61]))
      let eA = !es,
        eI = !es
      D[62] !== ef || D[63] !== em || D[64] !== eg
        ? ((R = { width: eg, scale: em, opacity: ef }), (D[62] = ef), (D[63] = em), (D[64] = eg), (D[65] = R))
        : (R = D[65])
      let eS = es ? 0 : -1
      return (
        D[66] !== ev ? ((O = () => ev("dismissed")), (D[66] = ev), (D[67] = O)) : (O = D[67]),
        D[68] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = (0, i.jsx)("span", {
              className: "flex size-14 shrink-0 items-center justify-center",
              children: (0, i.jsx)(U.P9U, {}),
            })),
            (D[68] = T))
          : (T = D[68]),
        D[69] !== q || D[70] !== eS || D[71] !== O
          ? ((k = (0, i.jsx)(ad.yl, {
              className: "h-full rounded-full",
              variant: "activity-dismiss",
              children: (0, i.jsx)(aO.$, {
                ref: J,
                className: "h-full w-full justify-start",
                "aria-label": q,
                "data-avatar-overlay-hit-region": "activity-dismiss",
                color: "ghostActive",
                radius: "full",
                size: "inline",
                tabIndex: eS,
                onClick: O,
                children: T,
              }),
            })),
            (D[69] = q),
            (D[70] = eS),
            (D[71] = O),
            (D[72] = k))
          : (k = D[72]),
        D[73] !== R || D[74] !== k
          ? ((P = (0, i.jsx)("div", {
              className: "relative size-14 shrink-0",
              children: (0, i.jsx)(tY.P.div, {
                className: "absolute inset-y-0 right-0 origin-right",
                style: R,
                children: k,
              }),
            })),
            (D[73] = R),
            (D[74] = k),
            (D[75] = P))
          : (P = D[75]),
        D[76] !== eA || D[77] !== eI || D[78] !== P
          ? ((N = (0, i.jsx)("div", {
              ref: ee,
              "aria-hidden": eA,
              className: "absolute inset-y-0 right-0 z-20 flex items-center ps-3",
              inert: eI,
              children: P,
            })),
            (D[76] = eA),
            (D[77] = eI),
            (D[78] = P),
            (D[79] = N))
          : (N = D[79]),
        D[80] !== C || D[81] !== ex || D[82] !== M || D[83] !== E || D[84] !== x || D[85] !== _ || D[86] !== N
          ? ((L = (0, i.jsxs)("div", {
              ref: Z,
              className: C,
              "data-activity-pill-swipe": "true",
              "data-activity-pill-swipe-armed": ex,
              style: b,
              onClickCapture: M,
              onPointerDownCapture: E,
              onPointerMove: x,
              onPointerUp: A,
              onPointerCancel: I,
              onLostPointerCapture: S,
              children: [_, N],
            })),
            (D[80] = C),
            (D[81] = ex),
            (D[82] = M),
            (D[83] = E),
            (D[84] = x),
            (D[85] = _),
            (D[86] = N),
            (D[87] = L))
          : (L = D[87]),
        L
      )
    }
    function a0(e) {
      Math.abs(e.deltaX) > Math.abs(e.deltaY) && (e.preventDefault(), e.stopPropagation())
    }
    var a1 = a("f18u"),
      a2 = a("Mqcq"),
      a5 = a("ASxG"),
      a3 = a("hyoK")
    let a4 = a2.T2.or(a1.U),
      a6 = a5.Ikc({ type: a5.euz("text"), text: a5.euz(a2.Vr) }),
      a7 = (0, eH.i1)(eA.u, (e, { get: t }) => {
        let a = t(a3.mz, e)
        if (
          (a?.type !== "dynamicToolCall" && a?.type !== "mcpToolCall") ||
          a.tool !== a2.GY ||
          "completed" !== a.status
        )
          return null
        if (
          "dynamicToolCall" === a.type
            ? (null == a.namespace || "codex_app" === a.namespace) && !0 === a.success
            : "codex_app" === a.server && a.result?.content.some((e) => a6.safeParse(e).success)
        ) {
          let e = a4.safeParse(a.arguments)
          if (e.success) return e.data.summary
        }
        return null
      }),
      a8 = (0, eH.i1)(eA.u, (e, { get: t }) => {
        let a = null == e ? null : (t(a3.M, e)?.at(-1) ?? null)
        if (null == a || "inProgress" !== t(a3.OM, a)) return null
        let i = t(a3.hm, a)
        if (null == i) return null
        for (let e = i.length - 1; e >= 0; e--) {
          let n = t(a7, { ...a, itemId: i[e] })
          if (null != n) return n
        }
        return null
      })
    var a9 = a("i6Gy"),
      ie = a("zjpG")
    function it(e) {
      let t,
        a,
        o,
        r,
        l,
        s = (0, n.c)(18),
        { isExpanded: c, onRunNotificationAction: u, onSubmitQuestionOption: d, patchSummaryCopy: p, request: h } = e
      return (
        s[0] !== c || s[1] !== p || s[2] !== h
          ? ((t = (0, i.jsx)(ii, { request: h, patchSummaryCopy: p, isExpanded: c })),
            (s[0] = c),
            (s[1] = p),
            (s[2] = h),
            (s[3] = t))
          : (t = s[3]),
        s[4] !== h.actions || s[5] !== h.kind || s[6] !== h.options
          ? ((a = "question" === h.kind ? h.options.map(ia) : h.actions),
            (s[4] = h.actions),
            (s[5] = h.kind),
            (s[6] = h.options),
            (s[7] = a))
          : (a = s[7]),
        s[8] !== u || s[9] !== d
          ? ((o = (e) => {
              "questionOption" in e ? d?.(e.questionOption) : u(e)
            }),
            (s[8] = u),
            (s[9] = d),
            (s[10] = o))
          : (o = s[10]),
        s[11] !== a || s[12] !== o
          ? ((r = (0, i.jsx)(il, { actions: a, onRunNotificationAction: o })), (s[11] = a), (s[12] = o), (s[13] = r))
          : (r = s[13]),
        s[14] !== h.kind || s[15] !== t || s[16] !== r
          ? ((l = (0, i.jsxs)("div", { "data-avatar-overlay-compact-waiting-request": h.kind, children: [t, r] })),
            (s[14] = h.kind),
            (s[15] = t),
            (s[16] = r),
            (s[17] = l))
          : (l = s[17]),
        l
      )
    }
    function ia(e, t) {
      return { label: e.label, tone: 0 === t ? "primary" : "secondary", questionOption: e }
    }
    function ii(e) {
      let t,
        a,
        o,
        r = (0, n.c)(15),
        { isExpanded: l, patchSummaryCopy: s, request: c } = e
      switch (c.kind) {
        case "question": {
          let e,
            t,
            a = l ? "break-words whitespace-pre-wrap" : "truncate"
          return (
            r[0] !== a ? ((e = (0, tH.A)("min-w-0 pe-[38px]", a)), (r[0] = a), (r[1] = e)) : (e = r[1]),
            r[2] !== c.prompt || r[3] !== e
              ? ((t = (0, i.jsx)("div", {
                  className: e,
                  "data-avatar-overlay-overflow-content": "true",
                  children: c.prompt,
                })),
                (r[2] = c.prompt),
                (r[3] = e),
                (r[4] = t))
              : (t = r[4]),
            t
          )
        }
        case "patch": {
          let e
          return (
            r[5] !== l || r[6] !== s || r[7] !== c.files || r[8] !== c.summary
              ? ((e = (0, i.jsx)(io, { copy: s, files: c.files, isExpanded: l, summary: c.summary })),
                (r[5] = l),
                (r[6] = s),
                (r[7] = c.files),
                (r[8] = c.summary),
                (r[9] = e))
              : (e = r[9]),
            e
          )
        }
        case "plan":
        case "exec":
          t = c.summary
          break
        case "network":
        case "permission":
          t = c.target
          break
        case "tool":
          t = c.summary ?? c.target
      }
      let u = l ? "break-words whitespace-pre-wrap" : "truncate whitespace-nowrap"
      return (
        r[10] !== u ? ((a = (0, tH.A)("min-w-0 pe-[38px]", u)), (r[10] = u), (r[11] = a)) : (a = r[11]),
        r[12] !== a || r[13] !== t
          ? ((o = (0, i.jsx)("div", {
              className: a,
              "data-avatar-overlay-compact-waiting-summary-text": "true",
              "data-avatar-overlay-overflow-content": "true",
              children: t,
            })),
            (r[12] = a),
            (r[13] = t),
            (r[14] = o))
          : (o = r[14]),
        o
      )
    }
    function io(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u = (0, n.c)(31),
        { copy: d, files: p, isExpanded: h, summary: m } = e
      if (null == d) return null
      if (!h) {
        let e, t, a, n, o, r
        return (
          u[0] !== d.fileCount
            ? ((e = (0, i.jsx)("span", { children: d.fileCount })), (u[0] = d.fileCount), (u[1] = e))
            : (e = u[1]),
          u[2] !== d.additions
            ? ((t =
                null != d.additions
                  ? (0, i.jsx)("span", { className: "ms-1.5 text-chart-green", children: d.additions })
                  : null),
              (u[2] = d.additions),
              (u[3] = t))
            : (t = u[3]),
          u[4] !== d.deletions
            ? ((a =
                null != d.deletions
                  ? (0, i.jsx)("span", { className: "ms-1.5 text-danger", children: d.deletions })
                  : null),
              (u[4] = d.deletions),
              (u[5] = a))
            : (a = u[5]),
          u[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, i.jsx)(ie.a, { className: "mx-1.5 text-tertiary" })), (u[6] = n))
            : (n = u[6]),
          u[7] !== m ? ((o = (0, i.jsx)("span", { children: m })), (u[7] = m), (u[8] = o)) : (o = u[8]),
          u[9] !== e || u[10] !== t || u[11] !== a || u[12] !== o
            ? ((r = (0, i.jsxs)("div", {
                className: "min-w-0 truncate pe-[38px] whitespace-nowrap",
                "data-avatar-overlay-compact-waiting-summary-text": "true",
                "data-avatar-overlay-overflow-content": "true",
                children: [e, t, a, n, o],
              })),
              (u[9] = e),
              (u[10] = t),
              (u[11] = a),
              (u[12] = o),
              (u[13] = r))
            : (r = u[13]),
          r
        )
      }
      return (
        u[14] !== d.fileCount
          ? ((t = (0, i.jsx)("span", { className: "text-[11px] leading-4", children: d.fileCount })),
            (u[14] = d.fileCount),
            (u[15] = t))
          : (t = u[15]),
        u[16] !== d.additions
          ? ((a =
              null != d.additions
                ? (0, i.jsx)("span", { className: "text-[11px] leading-4 text-chart-green", children: d.additions })
                : null),
            (u[16] = d.additions),
            (u[17] = a))
          : (a = u[17]),
        u[18] !== d.deletions
          ? ((o =
              null != d.deletions
                ? (0, i.jsx)("span", { className: "text-[11px] leading-4 text-danger", children: d.deletions })
                : null),
            (u[18] = d.deletions),
            (u[19] = o))
          : (o = u[19]),
        u[20] !== t || u[21] !== a || u[22] !== o
          ? ((r = (0, i.jsxs)("div", {
              className: "mt-0.5 flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5",
              children: [t, a, o],
            })),
            (u[20] = t),
            (u[21] = a),
            (u[22] = o),
            (u[23] = r))
          : (r = u[23]),
        u[24] !== p ? ((l = p.map(ir)), (u[24] = p), (u[25] = l)) : (l = u[25]),
        u[26] !== l
          ? ((s = (0, i.jsx)("div", { className: "mt-0.5 min-w-0 space-y-0.5", children: l })),
            (u[26] = l),
            (u[27] = s))
          : (s = u[27]),
        u[28] !== r || u[29] !== s
          ? ((c = (0, i.jsxs)("div", {
              "data-avatar-overlay-compact-waiting-summary-text": "true",
              "data-avatar-overlay-overflow-content": "true",
              children: [r, s],
            })),
            (u[28] = r),
            (u[29] = s),
            (u[30] = c))
          : (c = u[30]),
        c
      )
    }
    function ir(e) {
      return (0, i.jsx)("div", { className: "leading-4 break-words", children: e }, e)
    }
    function il(e) {
      let t,
        a = (0, n.c)(3),
        { actions: o, onRunNotificationAction: r } = e
      return (
        a[0] !== o || a[1] !== r
          ? ((t = (0, i.jsx)("div", {
              className: "mt-3 flex min-w-0 flex-wrap items-center justify-end gap-2 overflow-visible no-drag",
              children: [...o.filter(iu), ...o.filter(ic)].map((e) =>
                (0, i.jsx)(
                  aO.$,
                  {
                    className: "max-w-full min-w-0 enabled:active:hover:opacity-80",
                    color: (function (e) {
                      switch (e) {
                        case "primary":
                          return "accent"
                        case "danger":
                          return "danger"
                        case "secondary":
                          return "secondary"
                      }
                    })(e.tone),
                    size: "activityOption",
                    "aria-label": e.ariaLabel ?? e.label,
                    title: e.ariaLabel ?? e.label,
                    onClick: (t) => {
                      ;(t.stopPropagation(), r(e))
                    },
                    onPointerDown: is,
                    children: (0, i.jsx)("span", { className: "truncate", children: e.label }),
                  },
                  e.ariaLabel ?? e.label,
                ),
              ),
            })),
            (a[0] = o),
            (a[1] = r),
            (a[2] = t))
          : (t = a[2]),
        t
      )
    }
    function is(e) {
      e.stopPropagation()
    }
    function ic(e) {
      return "primary" === e.tone
    }
    function iu(e) {
      return "primary" !== e.tone
    }
    var id = a("Fpzh"),
      ip = a("BkQe")
    function ih(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        p,
        h,
        m,
        g,
        y = (0, n.c)(46),
        {
          ref: w,
          animatesOwnHeight: C,
          autoFocus: b,
          draft: M,
          hasSubmissionError: E,
          inputRef: x,
          isSubmitting: A,
          notificationTitle: I,
          prefersReducedMotion: S,
          onAnimationFrame: _,
          onClose: R,
          onDraftChange: O,
          onSubmitFollowUp: T,
        } = e,
        k = (0, v.A)(),
        P = (0, t8.tF)(),
        N = (0, f.useRef)(null)
      y[0] !== O
        ? ((t = (e) => {
            let t = (0, ip.JG)(e.currentTarget)
            N.current !== t && ((N.current = t), O(e.currentTarget.value, (0, ip.$x)(e.currentTarget)))
          }),
          (y[0] = O),
          (y[1] = t))
        : (t = y[1])
      let L = t,
        D = C ? 0 : void 0,
        F = C ? "auto" : void 0,
        V = C ? 14 : void 0
      y[2] !== F || y[3] !== V
        ? ((a = { height: F, marginBottom: V, opacity: 1 }), (y[2] = F), (y[3] = V), (y[4] = a))
        : (a = y[4])
      let q = C || P,
        j = !C
      ;(y[5] !== q || y[6] !== j
        ? ((o = (0, tH.A)(
            "grid grid-cols-1 items-center overflow-hidden rounded-[24px] bg-activity-input px-2.5 py-2 no-drag",
            { "mx-3.5": q, "mb-3.5": j },
          )),
          (y[5] = q),
          (y[6] = j),
          (y[7] = o))
        : (o = y[7]),
        y[8] !== D
          ? ((r = { height: D, marginBottom: D, opacity: 0 }),
            (l = { height: D, marginBottom: D, opacity: 0 }),
            (y[8] = D),
            (y[9] = r),
            (y[10] = l))
          : ((r = y[9]), (l = y[10])),
        y[11] !== S
          ? ((s = S ? { duration: 0 } : { ...id.K, opacity: { duration: 0.18, ease: "easeOut" } }),
            (y[11] = S),
            (y[12] = s))
          : (s = y[12]),
        y[13] !== M || y[14] !== A || y[15] !== T
          ? ((c = (e) => {
              e.preventDefault()
              let t = M.trim()
              0 === t.length || A || T(t)
            }),
            (y[13] = M),
            (y[14] = A),
            (y[15] = T),
            (y[16] = c))
          : (c = y[16]),
        y[17] !== k || y[18] !== I
          ? ((u = k.formatMessage(
              { id: "avatarOverlay.notificationFollowUpInput", defaultMessage: "Follow up on {title}" },
              { title: I },
            )),
            (y[17] = k),
            (y[18] = I),
            (y[19] = u))
          : (u = y[19]))
      let U = b ? "true" : void 0
      return (
        y[20] !== k
          ? ((d = k.formatMessage({
              id: "avatarOverlay.notificationFollowUpPlaceholder",
              defaultMessage: "Follow up",
            })),
            (y[20] = k),
            (y[21] = d))
          : (d = y[21]),
        y[22] !== R
          ? ((p = (e) => {
              if ("Enter" === e.key && !e.shiftKey && !e.nativeEvent.isComposing) {
                ;(e.preventDefault(), e.currentTarget.form?.requestSubmit())
                return
              }
              "Escape" === e.key && (e.stopPropagation(), R())
            }),
            (y[22] = R),
            (y[23] = p))
          : (p = y[23]),
        y[24] !== b ||
        y[25] !== M ||
        y[26] !== L ||
        y[27] !== x ||
        y[28] !== u ||
        y[29] !== U ||
        y[30] !== d ||
        y[31] !== p
          ? ((h = (0, i.jsx)("textarea", {
              ref: x,
              "aria-label": u,
              autoFocus: b,
              className:
                "[field-sizing:content] max-h-20 min-w-0 resize-none overflow-y-auto bg-transparent text-[13px] leading-4 text-default outline-none placeholder:text-tertiary",
              "data-avatar-overlay-composition-autofocus": U,
              placeholder: d,
              rows: 1,
              value: M,
              onChange: L,
              onSelect: L,
              onKeyDown: p,
            })),
            (y[24] = b),
            (y[25] = M),
            (y[26] = L),
            (y[27] = x),
            (y[28] = u),
            (y[29] = U),
            (y[30] = d),
            (y[31] = p),
            (y[32] = h))
          : (h = y[32]),
        y[33] !== E
          ? ((m = E
              ? (0, i.jsx)("div", {
                  className: "truncate pb-1 text-[11px] leading-3 text-danger",
                  role: "alert",
                  children: (0, i.jsx)(t9.A, {
                    id: "avatarOverlay.notificationFollowUpError",
                    defaultMessage: "Unable to send reply",
                  }),
                })
              : null),
            (y[33] = E),
            (y[34] = m))
          : (m = y[34]),
        y[35] !== _ ||
        y[36] !== w ||
        y[37] !== s ||
        y[38] !== c ||
        y[39] !== h ||
        y[40] !== m ||
        y[41] !== a ||
        y[42] !== o ||
        y[43] !== r ||
        y[44] !== l
          ? ((g = (0, i.jsxs)(tY.P.form, {
              ref: w,
              animate: a,
              className: o,
              exit: r,
              initial: l,
              transition: s,
              onSubmit: c,
              onUpdate: _,
              children: [h, m],
            })),
            (y[35] = _),
            (y[36] = w),
            (y[37] = s),
            (y[38] = c),
            (y[39] = h),
            (y[40] = m),
            (y[41] = a),
            (y[42] = o),
            (y[43] = r),
            (y[44] = l),
            (y[45] = g))
          : (g = y[45]),
        g
      )
    }
    let im = (0, y.YK)({
      replyNotification: { id: "avatarOverlay.replyNotification", defaultMessage: "Reply to {title}" },
      stopNotification: { id: "avatarOverlay.stopNotification", defaultMessage: "Stop {title}" },
    })
    function ig(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        p,
        h,
        m,
        g,
        y,
        w,
        C,
        b,
        M,
        x,
        A,
        I,
        S = (0, n.c)(131),
        {
          activitySwipeInput: _,
          swipeVisibleRight: R,
          animatesCssEntry: O,
          canExpandActivityStack: T,
          copy: k,
          cssHeight: P,
          presentedHeight: N,
          cssWidth: L,
          subtitleOpacity: D,
          contentX: F,
          contentY: V,
          titleFontWeight: q,
          attachmentContent: j,
          isExpanded: U,
          isNotificationStackCollapsed: H,
          isStackedBehindPrimary: B,
          retainsForeground: X,
          isForegroundCoveredByFlight: z,
          hidesMaterialForHiddenStart: Y,
          nativeSurfaceId: G,
          notification: $,
          notificationFollowUp: K,
          publishesLayoutMeasurement: Q,
          publishesFollowUpVisibility: Z,
          rendersMaterial: J,
          onAnimationFrame: ee,
          onMaterialUpdate: et,
          prominence: ea,
          sideSpacingPx: ei,
          onActivateNotification: en,
          onDismissNotification: eo,
          onOpenNotificationActions: er,
          onExpansionChange: el,
          onRunNotificationControl: es,
          onRunNotificationAction: ec,
          onSubmitQuestionOption: eu,
        } = e,
        ed = void 0 === O || O,
        ep = void 0 !== X && X,
        eh = void 0 !== z && z,
        em = void 0 !== Y && Y,
        ef = void 0 === Q || Q,
        eg = void 0 === J || J,
        ev = (0, eH.gh)(eA.u),
        ey = (0, v.A)(),
        ew = (0, tB.I)()
      S[0] !== ey || S[1] !== $ || S[2] !== k
        ? ((t = k ?? tT({ intl: ey, notification: $ })), (S[0] = ey), (S[1] = $), (S[2] = k), (S[3] = t))
        : (t = S[3])
      let eC = t,
        eb = (0, eH._U)(eR.JW, "3312776353") && $.isLoading && null == $.waitingRequest && "danger" !== $.level
      S[4] !== B || S[5] !== $.localConversationId || S[6] !== ev || S[7] !== eb
        ? ((a =
            eb && !B && null != $.localConversationId
              ? { hostId: ev.get(E.qX, $.localConversationId), threadId: $.localConversationId }
              : null),
          (S[4] = B),
          (S[5] = $.localConversationId),
          (S[6] = ev),
          (S[7] = eb),
          (S[8] = a))
        : (a = S[8])
      let eM = (0, eH._U)(a8, a)
      S[9] !== eM || S[10] !== ey || S[11] !== $ || S[12] !== eb
        ? ((o = eb && null != eM ? tT({ intl: ey, notification: { ...$, body: eM } }) : null),
          (S[9] = eM),
          (S[10] = ey),
          (S[11] = $),
          (S[12] = eb),
          (S[13] = o))
        : (o = S[13])
      let eE = o
      S[14] !== eC || S[15] !== eE
        ? ((r = null == eE ? eC : { ...eC, subtitle: eE.subtitle, actionAriaLabel: eE.actionAriaLabel }),
          (S[14] = eC),
          (S[15] = eE),
          (S[16] = r))
        : (r = S[16])
      let ex = r
      S[17] !== $ ? ((l = e4($)), (S[17] = $), (S[18] = l)) : (l = S[18])
      let eI = l,
        eS = $.waitingRequest,
        [e_, eO] = (0, f.useState)(!1),
        eT = U ?? e_,
        [ek, eP] = (0, f.useState)(!1),
        eN = (0, f.useRef)(eT),
        [eL, eD] = (0, f.useState)(void 0),
        [eF, eV] = (0, f.useState)(K?.draft ?? ""),
        [eq, ej] = (0, f.useState)(!1),
        eU = (0, f.useRef)(null),
        eB = (0, f.useRef)(void 0),
        eX = "activity" === $.kind && T && null != en,
        eW = eX || ("activity" !== $.kind && (null != en || null != $.action)),
        ez = null != $.controlTarget && null != es,
        eY = $.isLoading && ez,
        eG = "activity" !== $.kind && null != eo,
        e$ = !H && null != $.notificationPreferenceId && null != er,
        eK = eW || e$,
        eQ = ek || eT,
        eZ = null != eS && eQ,
        eJ = !eY && !eZ,
        e0 = ez && void 0 !== eL && eL === $.turnKey,
        e1 = K?.notificationId === $.id && K.turnKey === $.turnKey ? K : null,
        e2 = void 0 !== K,
        e5 = e2 ? ez && null != e1 : e0,
        e3 = eg && eG && !e5 && !B,
        e6 = ez && (!H || e5),
        e7 = eq || e5,
        e8 = e6 && e7,
        e9 = eY && e8,
        te = e1?.submissionStatus,
        tt = "error" === te,
        ta = "submitting" === te,
        ti = Z && e5,
        tn = null != eS || e9 || (B && !ep),
        to = "secondary" === ea && !B && ed,
        tr = ed || B ? 0.18 : 0
      if (
        (S[19] !== to || S[20] !== H || S[21] !== tr
          ? ((s = { duration: tr, ease: "easeOut" }),
            H ? (s = { duration: 0 }) : to && (s = { delay: 0.117, duration: 0.081, ease: "easeOut" }),
            (S[19] = to),
            (S[20] = H),
            (S[21] = tr),
            (S[22] = s))
          : (s = S[22]),
        S[23] !== ex.subtitle || S[24] !== $)
      ) {
        var tl
        ;((tl = ex.subtitle),
          (c = "activity" !== $.kind && null == $.waitingRequest && $.title.length <= 20 && tl.length > 40),
          (S[23] = ex.subtitle),
          (S[24] = $),
          (S[25] = c))
      } else c = S[25]
      let ts = c
      S[26] !== eS
        ? ((u = (e) => {
            if ((eB.current?.(), (eB.current = void 0), null == e || null == eS)) return
            let t = () => {
              let t = Array.from(e.querySelectorAll('[data-avatar-overlay-overflow-content="true"]')).some(iy),
                a = e.querySelector('[data-avatar-overlay-waiting-request-body="true"]'),
                i = null != a && a.clientHeight > 0 && a.scrollHeight > a.clientHeight + 1
              eP((e) => (eN.current && e ? e : t || i))
            }
            ;(t(), (eB.current = (0, ap.J)({ axis: "both", target: e, onChange: t })))
          }),
          (S[26] = eS),
          (S[27] = u))
        : (u = S[27])
      let tc = u
      S[28] !== $ || S[29] !== es
        ? ((d = function (e) {
            es?.($, e)
          }),
          (S[28] = $),
          (S[29] = es),
          (S[30] = d))
        : (d = S[30])
      let tu = d,
        td = (0, f.useEffectEvent)(tu)
      ;(S[31] !== eT
        ? ((p = () => {
            eN.current = eT
          }),
          (h = [eT]),
          (S[31] = eT),
          (S[32] = p),
          (S[33] = h))
        : ((p = S[32]), (h = S[33])),
        (0, f.useLayoutEffect)(p, h),
        S[34] !== e2 || S[35] !== td || S[36] !== ti
          ? ((m = () => {
              if (ti)
                return e2
                  ? (td({ type: "follow-up-active-changed", isActive: !0 }),
                    () => {
                      td({ type: "follow-up-active-changed", isActive: !1 })
                    })
                  : (td({ type: "open-follow-up" }),
                    () => {
                      td({ type: "close-follow-up" })
                    })
            }),
            (S[34] = e2),
            (S[35] = td),
            (S[36] = ti),
            (S[37] = m))
          : (m = S[37]),
        S[38] !== e2 || S[39] !== ti ? ((g = [e2, ti]), (S[38] = e2), (S[39] = ti), (S[40] = g)) : (g = S[40]),
        (0, f.useEffect)(m, g),
        S[41] !== e5
          ? ((y = () => {
              e5 && document.activeElement?.closest('[role="menu"]') == null && eU.current?.focus()
            }),
            (w = [e5]),
            (S[41] = e5),
            (S[42] = y),
            (S[43] = w))
          : ((y = S[42]), (w = S[43])),
        (0, W.JX)("avatar-overlay-keyboard-interaction-ready", y, w),
        S[44] === Symbol.for("react.memo_cache_sentinel")
          ? ((C = function () {
              ;(eV(""), eD(void 0))
            }),
            (S[44] = C))
          : (C = S[44]))
      let tp = C
      S[45] !== e$ ||
      S[46] !== ex.actionAriaLabel ||
      S[47] !== ex.expandNotificationStackAriaLabel ||
      S[48] !== eX ||
      S[49] !== ey ||
      S[50] !== eW ||
      S[51] !== $.title
        ? ((b = function () {
            return eX
              ? ex.expandNotificationStackAriaLabel
              : eW
                ? ex.actionAriaLabel
                : e$
                  ? ey.formatMessage(a9.OD.notificationActions, { title: $.title })
                  : void 0
          }),
          (S[45] = e$),
          (S[46] = ex.actionAriaLabel),
          (S[47] = ex.expandNotificationStackAriaLabel),
          (S[48] = eX),
          (S[49] = ey),
          (S[50] = eW),
          (S[51] = $.title),
          (S[52] = b))
        : (b = S[52])
      let th = b
      S[53] !== e2 || S[54] !== tu
        ? ((M = () => {
            ;(tp(), e2 && tu({ type: "close-follow-up" }))
          }),
          (S[53] = e2),
          (S[54] = tu),
          (S[55] = M))
        : (M = S[55])
      let tm = M,
        tf = `${$.id}:${$.turnKey}`
      return (
        S[56] !== $ || S[57] !== eo ? ((x = () => eo?.($)), (S[56] = $), (S[57] = eo), (S[58] = x)) : (x = S[58]),
        S[59] !== th ||
        S[60] !== ed ||
        S[61] !== j ||
        S[62] !== eG ||
        S[63] !== eQ ||
        S[64] !== e$ ||
        S[65] !== e6 ||
        S[66] !== e3 ||
        S[67] !== tm ||
        S[68] !== F ||
        S[69] !== V ||
        S[70] !== ex.collapseNotificationAriaLabel ||
        S[71] !== ex.dismissNotificationAriaLabel ||
        S[72] !== ex.expandNotificationAriaLabel ||
        S[73] !== ex.patchSummary ||
        S[74] !== ex.statusIconAriaLabel ||
        S[75] !== ex.subtitle ||
        S[76] !== P ||
        S[77] !== L ||
        S[78] !== tt ||
        S[79] !== eK ||
        S[80] !== eZ ||
        S[81] !== em ||
        S[82] !== ey ||
        S[83] !== eT ||
        S[84] !== e2 ||
        S[85] !== e5 ||
        S[86] !== eh ||
        S[87] !== eW ||
        S[88] !== e0 ||
        S[89] !== e7 ||
        S[90] !== e8 ||
        S[91] !== e9 ||
        S[92] !== B ||
        S[93] !== ta ||
        S[94] !== eF ||
        S[95] !== tc ||
        S[96] !== G ||
        S[97] !== $ ||
        S[98] !== eI ||
        S[99] !== en ||
        S[100] !== ee ||
        S[101] !== eo ||
        S[102] !== el ||
        S[103] !== et ||
        S[104] !== er ||
        S[105] !== ec ||
        S[106] !== eu ||
        S[107] !== ew ||
        S[108] !== N ||
        S[109] !== ea ||
        S[110] !== ef ||
        S[111] !== eg ||
        S[112] !== ep ||
        S[113] !== tu ||
        S[114] !== tn ||
        S[115] !== ts ||
        S[116] !== ei ||
        S[117] !== s ||
        S[118] !== D ||
        S[119] !== q ||
        S[120] !== eJ ||
        S[121] !== eS
          ? ((A = (e) =>
              (0, i.jsxs)(ad.mD, {
                swipeX: e3 ? e : void 0,
                className: (0, tH.A)(
                  "relative flow-root",
                  null == N && "min-h-14",
                  "activityPill-s8lFCN",
                  eJ && "activityPillSingleControl-bXJPCJ",
                ),
                animatesCssEntry: ed,
                cssHeight: P,
                presentedHeight: N,
                contentX: F,
                contentY: V,
                attachmentContent: j,
                cssWidth: L,
                foregroundTransition: s,
                hidesForegroundImmediately: eh && !ep,
                hidesMaterialForHiddenStart: em,
                retainsForeground: ep,
                isStackedBehindPrimary: B,
                nativeSurfaceId: G,
                publishesLayoutMeasurement: ef,
                rendersMaterial: eg,
                prefersReducedMotion: !!ew,
                prominence: ea,
                overflowContent: eG
                  ? (0, i.jsx)("div", {
                      className: (0, tH.A)(
                        "absolute -top-1 left-0 z-20",
                        e7 ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
                      ),
                      "data-avatar-overlay-chromium-overflow": "true",
                      "data-avatar-overlay-swipe-dismiss-accessory": "true",
                      children: (0, i.jsx)(aT, { ariaLabel: ex.dismissNotificationAriaLabel, onClick: () => eo($) }),
                    })
                  : null,
                onUpdate: ee,
                onMaterialUpdate: et,
                onContextMenu: (e) => {
                  let t = e.target
                  !e$ ||
                    (t instanceof HTMLElement &&
                      (t.isContentEditable ||
                        null != t.closest("input, textarea, select, [contenteditable='true']"))) ||
                    (e.preventDefault(), e.stopPropagation(), er($))
                },
                onBlurCapture: (e) => {
                  e.currentTarget.contains(e.relatedTarget) || ej(e.currentTarget.matches(":hover"))
                },
                onFocusCapture: () => {
                  ej(!0)
                },
                onPointerEnter: () => {
                  ej(!0)
                },
                onPointerLeave: () => {
                  ej(!1)
                },
                children: [
                  (0, i.jsxs)("div", {
                    className: "relative",
                    children: [
                      (0, i.jsxs)(iv, {
                        ref: tc,
                        interactive: eK,
                        "aria-label": th(),
                        className: (0, tH.A)(
                          "block min-h-14 w-full min-w-0 rounded-[var(--avatar-overlay-native-corner-radius)] px-4 py-3 text-start select-none focus-visible:outline focus-visible:outline-offset-[-2px]",
                          "pe-[var(--activity-pill-content-padding-right)]",
                          e8 && "activityPillContentFade-fdzGMd",
                          eW ? "cursor-interaction" : "cursor-default",
                        ),
                        initial: !1,
                        style: null == ei ? void 0 : { paddingInlineStart: ei, paddingInlineEnd: ei },
                        onClick: () => {
                          if (eW) {
                            if (null != en) return void en($.id)
                            null != $.action && ec?.($)
                          }
                        },
                        onKeyDown: (e) => {
                          if (eK && ("Enter" === e.key || " " === e.key)) {
                            if ((e.preventDefault(), null != en)) return void en($.id)
                            if (eW) return void ec?.($)
                            er?.($)
                          }
                        },
                        children: [
                          (0, i.jsxs)(ad.oS, {
                            as: "div",
                            hasInlineSubtitle: ts,
                            hasWaitingRequest: null != eS,
                            isExpanded: eT,
                            isLoading: ts && $.isLoading,
                            isOverflowContent: !0,
                            notificationKind: $.kind,
                            variant: "title",
                            children: [
                              (0, i.jsx)("span", {
                                role: "img",
                                "aria-label": ex.statusIconAriaLabel,
                                className: tn || "spinner" === eI.iconType ? "sr-only" : "me-1 inline-flex align-top",
                                "data-avatar-overlay-status": eI.iconType,
                                children: aI(eI),
                              }),
                              (0, i.jsx)(tY.P.span, {
                                className: ts ? (0, tH.A)("font-bold text-default", $.isLoading && aN) : void 0,
                                style: { fontWeight: q },
                                children: $.title,
                              }),
                              ts &&
                                (0, i.jsxs)(tY.P.span, {
                                  style: { opacity: D },
                                  children: [
                                    (0, i.jsx)("span", {
                                      "aria-hidden": !0,
                                      className: (0, tH.A)("mx-1.5 font-normal text-secondary", $.isLoading && aN),
                                      children: (0, i.jsx)(t9.A, {
                                        id: "avatarOverlay.inlineSubtitleSeparator",
                                        defaultMessage: "\u2022",
                                      }),
                                    }),
                                    (0, i.jsx)("span", {
                                      className: "font-normal text-secondary",
                                      children: ex.subtitle,
                                    }),
                                  ],
                                }),
                            ],
                          }),
                          (0, i.jsxs)(tY.P.div, {
                            animate: null == eS ? void 0 : { maxHeight: eT ? 180 : 62 },
                            className: (0, tH.A)(
                              "text-[13px] leading-4",
                              ("activity" === $.kind || ts) && "hidden",
                              "text-secondary",
                              null == eS && "truncate",
                              null != eS && (eT ? "overflow-y-auto overscroll-contain" : "overflow-clip"),
                            ),
                            initial: !1,
                            "data-avatar-overlay-overflow-content": null == eS ? "true" : void 0,
                            "data-avatar-overlay-waiting-request-body": "true",
                            style: { opacity: D },
                            transition:
                              ew || null != P ? { duration: 0 } : { duration: 0.18, ease: [0.23, 1, 0.32, 1] },
                            children: [
                              null == eS &&
                                !ts &&
                                (0, i.jsx)(ad.oS, { isLoading: $.isLoading, truncate: !0, children: ex.subtitle }),
                              null != eS &&
                                (0, i.jsx)(it, {
                                  isExpanded: eT,
                                  patchSummaryCopy: ex.patchSummary,
                                  request: eS,
                                  onRunNotificationAction: (e) => {
                                    ec?.($, e)
                                  },
                                  onSubmitQuestionOption: (e) => {
                                    eu?.($, e)
                                  },
                                }),
                            ],
                          }),
                        ],
                      }),
                      e6
                        ? (0, i.jsxs)("div", {
                            className: (0, tH.A)(
                              "absolute top-3 right-[var(--activity-pill-edge-inset)] z-20 flex h-8 items-center gap-[var(--activity-pill-control-gap)]",
                              e8 ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
                            ),
                            children: [
                              (0, i.jsx)(aO.$, {
                                "aria-label": ey.formatMessage(im.replyNotification, { title: $.title }),
                                "aria-pressed": e5,
                                "data-avatar-overlay-material": "css",
                                color: "activity",
                                size: "iconCircle",
                                title: ey.formatMessage(im.replyNotification, { title: $.title }),
                                onClick: () => {
                                  e5 ? tm() : (eV(""), eD($.turnKey), e2 && tu({ type: "open-follow-up" }))
                                },
                                children: (0, i.jsx)(at.I, { "aria-hidden": !1, asset: aG }),
                              }),
                              eJ
                                ? null
                                : (0, i.jsx)(aO.$, {
                                    "aria-label": ey.formatMessage(im.stopNotification, { title: $.title }),
                                    "aria-hidden": !e9 || void 0,
                                    "data-avatar-overlay-material": "css",
                                    className: "aria-hidden:pointer-events-none aria-hidden:opacity-0",
                                    color: "activityStop",
                                    size: "iconCircle",
                                    tabIndex: e9 ? void 0 : -1,
                                    title: ey.formatMessage(im.stopNotification, { title: $.title }),
                                    onClick: () => {
                                      ;(tp(), tu({ type: "stop" }))
                                    },
                                    children: (0, i.jsx)(at.I, { "aria-hidden": !1, asset: aK }),
                                  }),
                            ],
                          })
                        : null,
                      eZ
                        ? (0, i.jsx)("div", {
                            className:
                              "absolute top-3 right-[var(--activity-pill-edge-inset)] z-20 flex h-8 items-center",
                            children: (0, i.jsx)(ad.NS, {
                              "aria-expanded": eT,
                              "aria-label": eT ? ex.collapseNotificationAriaLabel : ex.expandNotificationAriaLabel,
                              color: "ghost",
                              disabled: !eQ,
                              size: "icon",
                              onClick: () => {
                                eT && eP(!0)
                                let e = !eT
                                ;((eN.current = e), null != el ? el($.id, e) : eO(e))
                              },
                              children: (0, i.jsx)(tY.P.span, {
                                animate: { rotate: eT ? 0 : -90 },
                                transition: ew ? { duration: 0 } : { duration: 0.16, ease: [0.23, 1, 0.32, 1] },
                                children: (0, i.jsx)(at.I, { "aria-hidden": !1, asset: a$.h }),
                              }),
                            }),
                          })
                        : null,
                    ],
                  }),
                  (0, i.jsx)(t$.N, {
                    mode: null == P ? "sync" : "popLayout",
                    onExitComplete: ee,
                    children: e5
                      ? (0, i.jsx)(ih, {
                          animatesOwnHeight: null == P,
                          autoFocus: e0,
                          draft: eF,
                          hasSubmissionError: tt,
                          inputRef: eU,
                          isSubmitting: ta,
                          notificationTitle: $.title,
                          prefersReducedMotion: !!ew,
                          onAnimationFrame: ee,
                          onClose: tm,
                          onDraftChange: (e, t) => {
                            ;(eV(e), e2 && tu({ type: "follow-up-editor-changed", caretPoint: t, draft: e }))
                          },
                          onSubmitFollowUp: (e) => {
                            ;(e2 || tp(), tu({ type: "submit-follow-up", prompt: e }))
                          },
                        })
                      : null,
                  }),
                ],
              })),
            (S[59] = th),
            (S[60] = ed),
            (S[61] = j),
            (S[62] = eG),
            (S[63] = eQ),
            (S[64] = e$),
            (S[65] = e6),
            (S[66] = e3),
            (S[67] = tm),
            (S[68] = F),
            (S[69] = V),
            (S[70] = ex.collapseNotificationAriaLabel),
            (S[71] = ex.dismissNotificationAriaLabel),
            (S[72] = ex.expandNotificationAriaLabel),
            (S[73] = ex.patchSummary),
            (S[74] = ex.statusIconAriaLabel),
            (S[75] = ex.subtitle),
            (S[76] = P),
            (S[77] = L),
            (S[78] = tt),
            (S[79] = eK),
            (S[80] = eZ),
            (S[81] = em),
            (S[82] = ey),
            (S[83] = eT),
            (S[84] = e2),
            (S[85] = e5),
            (S[86] = eh),
            (S[87] = eW),
            (S[88] = e0),
            (S[89] = e7),
            (S[90] = e8),
            (S[91] = e9),
            (S[92] = B),
            (S[93] = ta),
            (S[94] = eF),
            (S[95] = tc),
            (S[96] = G),
            (S[97] = $),
            (S[98] = eI),
            (S[99] = en),
            (S[100] = ee),
            (S[101] = eo),
            (S[102] = el),
            (S[103] = et),
            (S[104] = er),
            (S[105] = ec),
            (S[106] = eu),
            (S[107] = ew),
            (S[108] = N),
            (S[109] = ea),
            (S[110] = ef),
            (S[111] = eg),
            (S[112] = ep),
            (S[113] = tu),
            (S[114] = tn),
            (S[115] = ts),
            (S[116] = ei),
            (S[117] = s),
            (S[118] = D),
            (S[119] = q),
            (S[120] = eJ),
            (S[121] = eS),
            (S[122] = A))
          : (A = S[122]),
        S[123] !== _ ||
        S[124] !== e3 ||
        S[125] !== ex.dismissNotificationAriaLabel ||
        S[126] !== R ||
        S[127] !== tf ||
        S[128] !== x ||
        S[129] !== A
          ? ((I = (0, i.jsx)(
              aJ,
              {
                ariaLabel: ex.dismissNotificationAriaLabel,
                enabled: e3,
                input: _,
                visibleRight: R,
                onDismiss: x,
                children: A,
              },
              tf,
            )),
            (S[123] = _),
            (S[124] = e3),
            (S[125] = ex.dismissNotificationAriaLabel),
            (S[126] = R),
            (S[127] = tf),
            (S[128] = x),
            (S[129] = A),
            (S[130] = I))
          : (I = S[130]),
        I
      )
    }
    function iv(e) {
      let t,
        a,
        o,
        r,
        l,
        s = (0, n.c)(11)
      if (
        (s[0] !== e
          ? (({ interactive: t, onClick: a, onKeyDown: o, ...r } = e),
            (s[0] = e),
            (s[1] = t),
            (s[2] = a),
            (s[3] = o),
            (s[4] = r))
          : ((t = s[1]), (a = s[2]), (o = s[3]), (r = s[4])),
        !t)
      ) {
        let e
        return (s[5] !== r ? ((e = (0, i.jsx)(tY.P.div, { ...r })), (s[5] = r), (s[6] = e)) : (e = s[6]), e)
      }
      return (
        s[7] !== a || s[8] !== o || s[9] !== r
          ? ((l = (0, i.jsx)(tY.P.div, { ...r, role: "button", tabIndex: 0, onClick: a, onKeyDown: o })),
            (s[7] = a),
            (s[8] = o),
            (s[9] = r),
            (s[10] = l))
          : (l = s[10]),
        l
      )
    }
    function iy(e) {
      return e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1
    }
    var iw = a("iOtI"),
      iC = a("iBgr"),
      ib = a("bIvi")
    let iM = (0, y.YK)({
      notificationList: { id: "avatarOverlay.notificationList", defaultMessage: "Activity notifications" },
    })
    function iE(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u,
        d,
        h,
        m,
        g,
        y,
        w,
        C,
        b,
        M,
        E,
        x,
        A,
        I,
        S,
        _,
        R,
        O,
        T,
        k,
        P,
        N,
        L,
        D,
        F,
        V,
        q,
        j,
        U,
        H,
        B,
        X,
        W,
        z,
        Y,
        G,
        $,
        K,
        Q,
        Z,
        J,
        ee,
        et,
        ea,
        ei,
        en,
        eo,
        er = (0, n.c)(264),
        {
          activityCopies: el,
          activityStackPresentation: es,
          enteringNotificationIds: ec,
          retainedForegroundNotificationIds: eu,
          coveredForegroundNotificationIds: ed,
          isExpanded: ep,
          isVisiblyExpanded: eh,
          isTrayAboveMascot: em,
          notifications: ef,
          presentedGeometry: eg,
          renderNotificationRow: ev,
          stackTransition: ey,
          onActivityStackScroll: ew,
          onAnimationFrame: eC,
        } = e
      er[0] !== ec ? ((t = void 0 === ec ? [] : ec), (er[0] = ec), (er[1] = t)) : (t = er[1])
      let eb = t
      er[2] !== eu ? ((a = void 0 === eu ? [] : eu), (er[2] = eu), (er[3] = a)) : (a = er[3])
      let eM = a
      er[4] !== ed ? ((o = void 0 === ed ? [] : ed), (er[4] = ed), (er[5] = o)) : (o = er[5])
      let eE = o,
        ex = (0, v.A)()
      er[6] === Symbol.for("react.memo_cache_sentinel") ? ((r = new Map()), (er[6] = r)) : (r = er[6])
      let eA = (0, f.useRef)(r),
        [eI, eS] = (0, f.useState)(iT)
      ;(eI.size !== es.items.length ||
        es.items.some((e) => {
          let { itemId: t } = e
          return !eI.has(t)
        })) &&
        eS(
          new Map(
            es.items.map((e) => {
              let { itemId: t, itemHeight: a, presentationRect: i } = e
              return [
                t,
                eI.get(t) ?? { height: (0, iw.OQ)(a), top: (0, iw.OQ)(0), scaleY: (0, iw.OQ)(ep ? 1 : i.height / a) },
              ]
            }),
          ),
        )
      let e_ = +!!ep,
        eR = (0, tX.d)(e_),
        eO = (0, tK.Y)(),
        ek = (0, tX.d)(es.contentHeight),
        eP = (0, tX.d)(es.viewportRect.height),
        eN = (0, tX.d)("hidden"),
        eL = (0, tX.d)("var(--activity-stack-edge-mask)")
      er[7] === Symbol.for("react.memo_cache_sentinel") ? ((l = new Set()), (er[7] = l)) : (l = er[7])
      let eD = (0, f.useRef)(l),
        eF = ep ? Math.max(0, es.viewportRect.top - (es.items[0]?.presentationRect.top ?? es.viewportRect.top)) : 0
      er[8] !== ep || er[9] !== eF
        ? ((s = { isExpanded: ep, scrollOffset: eF, translation: eF }), (er[8] = ep), (er[9] = eF), (er[10] = s))
        : (s = er[10])
      let [eV, eq] = (0, f.useState)(s)
      ;(ep !== eV.isExpanded || eF !== eV.scrollOffset) &&
        eq({
          isExpanded: ep,
          scrollOffset: eF,
          translation: eV.translation + (ep && eV.isExpanded ? eF - eV.scrollOffset : 0),
        })
      let ej = (0, ay.K)(eV.translation, eO)
      er[11] !== eO ? ((c = (0, aw.t)(eO)), (er[11] = eO), (er[12] = c)) : (c = er[12])
      let eU = c
      ;(er[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((u = new Map()), (d = new Map()), (er[13] = u), (er[14] = d))
        : ((u = er[13]), (d = er[14])),
        er[15] !== es.items
          ? ((h = { items: es.items, offsets: u, heightOrigins: d }), (er[15] = es.items), (er[16] = h))
          : (h = er[16]))
      let [eH, eB] = (0, f.useState)(h)
      if (
        !(
          es.items.length === eH.items.length &&
          es.items.every((e, t) => {
            let { itemId: a } = e
            return a === eH.items[t].itemId
          })
        ) ||
        es.items.some((e, t) => {
          let { itemHeight: a } = e
          return a !== eH.items[t]?.itemHeight
        })
      ) {
        let e = new Map(eH.items.map(iO)),
          t = new Map(),
          a = 0
        for (let { itemHeight: e, itemId: i } of eH.items)
          (t.set(i, (eH.offsets.get(i) ?? 0) + a), (a += (eI.get(i)?.height.get() ?? e) - e))
        a = 0
        let i = new Map(),
          n = new Map()
        for (let { itemHeight: o, itemId: r } of es.items)
          (i.set(r, (t.get(r) ?? 0) - a),
            (a += (eI.get(r)?.height.get() ?? o) - o),
            n.set(r, (eH.heightOrigins.get(r) ?? 0) + o - (e.get(r) ?? o)))
        eB({ items: es.items, offsets: i, heightOrigins: n })
      }
      let eX = ef.length > 1 && ep && es.contentHeight > es.viewportRect.height,
        [eW, ez] = (0, f.useState)(eX)
      ;(eX && !eW && ez(!0),
        er[17] !== es.items || er[18] !== eX
          ? ((m = eX && es.items.some(iR)), (er[17] = es.items), (er[18] = eX), (er[19] = m))
          : (m = er[19]))
      let eY = m
      er[20] !== es.items || er[21] !== eX
        ? ((g = eX && es.items.some(i_)), (er[20] = es.items), (er[21] = eX), (er[22] = g))
        : (g = er[22])
      let eG = g,
        e$ = (0, tX.d)(eV.translation - eF)
      er[23] !== eV.translation
        ? ((y = (e) => e - eV.translation), (er[23] = eV.translation), (er[24] = y))
        : (y = er[24])
      let eK = (0, tW.G)(e$, y),
        eQ = (0, tW.G)(eK, iS)
      er[25] !== eP || er[26] !== ek || er[27] !== eK
        ? ((w = () => Math.max(0, Math.min(1, 1 - (ek.get() + eK.get() - eP.get()) / 8))),
          (er[25] = eP),
          (er[26] = ek),
          (er[27] = eK),
          (er[28] = w))
        : (w = er[28])
      let eZ = (0, tW.G)(w)
      er[29] !== es.items ||
      er[30] !== es.viewportRect.height ||
      er[31] !== eG ||
      er[32] !== eh ||
      er[33] !== em ||
      er[34] !== ef
        ? ((C =
            eh && em && eG
              ? Math.max(
                  0,
                  Math.ceil(
                    ef.slice(0, 4).reduce((e, t) => {
                      let a = es.items.find((e) => {
                        let { itemId: a } = e
                        return a === t.id
                      })
                      return Math.max(e, null == a ? 0 : a.presentationRect.top + a.presentationRect.height + p.Xlf)
                    }, 0) - es.viewportRect.height,
                  ),
                )
              : 0),
          (er[29] = es.items),
          (er[30] = es.viewportRect.height),
          (er[31] = eG),
          (er[32] = eh),
          (er[33] = em),
          (er[34] = ef),
          (er[35] = C))
        : (C = er[35])
      let eJ = C,
        e0 = eh && eG,
        e1 = eh && eY
      er[36] !== eJ || er[37] !== eh || er[38] !== e0 || er[39] !== e1
        ? ((b = {
            collapseBottomClipHeadroom: eJ,
            hasBottomOverflow: e0,
            hasTopOverflow: e1,
            isExpanded: eh,
            retainsExpandedHeight: eh,
          }),
          (er[36] = eJ),
          (er[37] = eh),
          (er[38] = e0),
          (er[39] = e1),
          (er[40] = b))
        : (b = er[40])
      let [e2, e5] = (0, f.useState)(b)
      ;((eh !== e2.isExpanded ||
        (eh && (eG !== e2.hasBottomOverflow || eJ !== e2.collapseBottomClipHeadroom || eY !== e2.hasTopOverflow))) &&
        e5({
          collapseBottomClipHeadroom: eh ? eJ : e2.collapseBottomClipHeadroom,
          hasBottomOverflow: eh ? eG : e2.hasBottomOverflow,
          hasTopOverflow: eh ? eY : e2.hasTopOverflow,
          isExpanded: eh,
          retainsExpandedHeight: eh || e2.retainsExpandedHeight,
        }),
        er[41] !== ef ? ((M = new Map(ef.map(iI))), (er[41] = ef), (er[42] = M)) : (M = er[42]))
      let e3 = M,
        e4 = es.items[0]?.presentationRect.height ?? 0
      er[43] !== es || er[44] !== ep || er[45] !== ef.length
        ? ((E = tF({ activityStackPresentation: es, isExpanded: ep, notificationCount: ef.length })),
          (er[43] = es),
          (er[44] = ep),
          (er[45] = ef.length),
          (er[46] = E))
        : (E = er[46])
      let { backingLayoutHeight: e6, visibleLayoutHeight: e7 } = E,
        e8 = em ? e7 - e6 : 0,
        e9 = (0, tX.d)(e6),
        te = !em
      er[47] !== es.viewportRect || er[48] !== ef.length || er[49] !== e4 || er[50] !== te
        ? ((x = (0, p.vM5)({
            expandsTowardBottom: te,
            frontRect: { ...es.viewportRect, height: e4 },
            nearEdgeRect: es.viewportRect,
            notificationCount: ef.length,
          })),
          (er[47] = es.viewportRect),
          (er[48] = ef.length),
          (er[49] = e4),
          (er[50] = te),
          (er[51] = x))
        : (x = er[51])
      let tt = x,
        ta = !ep && e2.retainsExpandedHeight && (e2.hasTopOverflow || e2.hasBottomOverflow),
        ti = eX || eW,
        tn = ta && em ? e2.collapseBottomClipHeadroom : 0,
        to = em ? p.Xlf : 0,
        tr = ti ? p.VuE : 0,
        tl = Math.max(to, tr),
        ts = Math.max(tn, tr)
      er[52] !== es.viewportRect.left ||
      er[53] !== es.viewportRect.top ||
      er[54] !== es.viewportRect.width ||
      er[55] !== tt ||
      er[56] !== eH ||
      er[57] !== ep ||
      er[58] !== eh ||
      er[59] !== eV.translation
        ? ((A = function (e, t) {
            let { itemId: a, itemHeight: i, presentationRect: n } = e,
              o = i > 0 ? i : p.YMX,
              r = ep ? (eH.offsets.get(a) ?? 0) : 0,
              l = ep ? n : (0, p.dw8)(tt, p.TeN[Math.min(t, p.TeN.length - 1)])
            return {
              height: l.height - (ep ? (eH.heightOrigins.get(a) ?? 0) : 0),
              opacity: 3 !== t || eh ? 1 : 0,
              reflowOffsetY: r,
              scaleX: ep ? 1 : l.width / es.viewportRect.width,
              scaleY: ep ? 1 : l.height / o,
              x: l.left - es.viewportRect.left,
              y: l.top - es.viewportRect.top + eV.translation - r,
            }
          }),
          (er[52] = es.viewportRect.left),
          (er[53] = es.viewportRect.top),
          (er[54] = es.viewportRect.width),
          (er[55] = tt),
          (er[56] = eH),
          (er[57] = ep),
          (er[58] = eh),
          (er[59] = eV.translation),
          (er[60] = A))
        : (A = er[60])
      let tc = A
      er[61] !== es.contentHeight ||
      er[62] !== es.items ||
      er[63] !== es.viewportRect.height ||
      er[64] !== ts ||
      er[65] !== eX ||
      er[66] !== tc ||
      er[67] !== eH ||
      er[68] !== ep ||
      er[69] !== e3 ||
      er[70] !== ef.length ||
      er[71] !== eP ||
      er[72] !== ek ||
      er[73] !== eW ||
      er[74] !== tl
        ? ((I = () => {
            if (!(
              !eW ||
              eX ||
              (ep && ek.get() > eP.get() + 0.001) ||
              [...eD.current].some((e) => {
                let t = e3.get(e)
                return null != t && (ep || t < 4)
              })
            )) {
              for (let e of es.items) {
                let t = e3.get(e.itemId),
                  a = eA.current.get(e.itemId)
                if (null == t || (!ep && t >= 4)) continue
                let i = tc(e, t)
                if (null == a || Math.abs(a.y - i.y) > 0.001 || Math.abs(a.height - i.height) > 0.001) return
              }
              ;(eT.v.debug("Avatar overlay activity stack released overflow clip", {
                safe: {
                  isExpanded: ep,
                  notificationCount: ef.length,
                  contentHeight: es.contentHeight,
                  topClipHeadroomPx: tl,
                  bottomClipHeadroomPx: ts,
                  maximumHeightReflowOffsetPx: Math.max(0, ...Array.from(eH.offsets.values(), Math.abs)),
                  viewportHeight: es.viewportRect.height,
                },
              }),
                ez(!1))
            }
          }),
          (er[61] = es.contentHeight),
          (er[62] = es.items),
          (er[63] = es.viewportRect.height),
          (er[64] = ts),
          (er[65] = eX),
          (er[66] = tc),
          (er[67] = eH),
          (er[68] = ep),
          (er[69] = e3),
          (er[70] = ef.length),
          (er[71] = eP),
          (er[72] = ek),
          (er[73] = eW),
          (er[74] = tl),
          (er[75] = I))
        : (I = er[75])
      let tu = (0, ib.K)(I)
      er[76] !== es.items ||
      er[77] !== es.maxViewportHeight ||
      er[78] !== es.viewportRect ||
      er[79] !== e6 ||
      er[80] !== ts ||
      er[81] !== eX ||
      er[82] !== eb ||
      er[83] !== eR ||
      er[84] !== eH ||
      er[85] !== ep ||
      er[86] !== em ||
      er[87] !== e3 ||
      er[88] !== ef[0]?.id ||
      er[89] !== ef.length ||
      er[90] !== ej ||
      er[91] !== eO ||
      er[92] !== eP ||
      er[93] !== ek ||
      er[94] !== e$ ||
      er[95] !== eg ||
      er[96] !== eL ||
      er[97] !== eN ||
      er[98] !== e9 ||
      er[99] !== tu ||
      er[100] !== eW ||
      er[101] !== eI ||
      er[102] !== eF ||
      er[103] !== tl ||
      er[104] !== e8 ||
      er[105] !== e7
        ? ((S = () => {
            let e = [],
              t = 0
            for (let { itemHeight: a, itemId: i, zIndex: n } of es.items) {
              let o = e3.get(i),
                r = eA.current.get(i),
                l = eR.get() * ((eH.offsets.get(i) ?? 0) + t),
                s = eI.get(i),
                c = s?.height.get() ?? a
              if (
                ((t += c - a),
                null != r &&
                  ((r.reflowOffsetY = l),
                  (r.scaleY = (r.height + eR.get() * ((eH.heightOrigins.get(i) ?? 0) + c - a)) / c),
                  s?.top.set((0, ay.K)(l, eO)),
                  s?.scaleY.set(r.scaleY)),
                null == o || null == r || eb.includes(i) || r.opacity <= 0.01 || (!ep && o >= 4))
              )
                continue
              let u = r.materialWidth ?? es.viewportRect.width,
                d = r.materialCornerRadius ?? 0,
                h = Math.min(Math.abs(r.scaleX), Math.abs(r.scaleY)),
                m = r.materialElement?.hasAttribute("data-owl-native-source-underlay") ?? !1,
                f = Math.min(p.YMX / 2, (c * Math.abs(r.scaleY)) / 2)
              if (m && h > 0) {
                let e = `${f / h}px`
                r.materialElement?.style.getPropertyValue("--avatar-overlay-native-corner-radius") !== e &&
                  r.materialElement?.style.setProperty("--avatar-overlay-native-corner-radius", e)
              } else m || r.materialElement?.style.removeProperty("--avatar-overlay-native-corner-radius")
              e.push({
                cornerRadius: m ? f : Math.min(d, u / 2, c / 2) * h,
                hasNativeMaterial: m,
                itemId: i,
                opacity: r.opacity * (r.materialOpacity ?? 1),
                rect: {
                  left: (0, ay.K)(r.x, eO),
                  top: (0, ay.K)(r.y, eO) + (0, ay.K)(r.reflowOffsetY, eO) - ej,
                  width: u * r.scaleX,
                  height: c * r.scaleY,
                },
                scaleX: r.scaleX,
                scaleY: r.scaleY,
                zIndex: n,
              })
            }
            let a = eA.current.get(ef[0]?.id ?? "")
            null != a && e$.set(a.y + a.reflowOffsetY)
            let i = (0, p.jNq)({
                expanded: ep,
                items: es.items.map((e) => {
                  let { itemId: t, itemHeight: a } = e
                  return { id: t, height: eI.get(t)?.height.get() ?? a }
                }),
                scrollOffset: eF,
                viewportRect: { ...es.viewportRect, height: es.maxViewportHeight },
              }),
              n = tF({ activityStackPresentation: i, isExpanded: ep, notificationCount: ef.length })
            ;(ek.set(i.contentHeight), eP.set(n.backingLayoutHeight))
            let o = (ep && i.contentHeight > n.backingLayoutHeight + 0.001) || (eW && (!ep || !eX))
            ;(eN.set(o ? "hidden" : "visible"),
              eL.set(o ? "var(--activity-stack-edge-mask)" : "none"),
              e9.set(n.backingLayoutHeight + tl + ts))
            let r = 0
            for (let { rect: t } of e) {
              let e = Math.max(0, t.top),
                a = Math.min(e6, t.top + t.height)
              a <= e || (r = Math.max(r, em ? -e8 - e : e8 + a - e7))
            }
            ;(eg.set({ ...n, overhang: r, rects: e }), aW.Gt.postRender(tu))
          }),
          (er[76] = es.items),
          (er[77] = es.maxViewportHeight),
          (er[78] = es.viewportRect),
          (er[79] = e6),
          (er[80] = ts),
          (er[81] = eX),
          (er[82] = eb),
          (er[83] = eR),
          (er[84] = eH),
          (er[85] = ep),
          (er[86] = em),
          (er[87] = e3),
          (er[88] = ef[0]?.id),
          (er[89] = ef.length),
          (er[90] = ej),
          (er[91] = eO),
          (er[92] = eP),
          (er[93] = ek),
          (er[94] = e$),
          (er[95] = eg),
          (er[96] = eL),
          (er[97] = eN),
          (er[98] = e9),
          (er[99] = tu),
          (er[100] = eW),
          (er[101] = eI),
          (er[102] = eF),
          (er[103] = tl),
          (er[104] = e8),
          (er[105] = e7),
          (er[106] = S))
        : (S = er[106])
      let td = (0, ib.K)(S)
      if (
        er[107] !== el ||
        er[108] !== es.items ||
        er[109] !== es.viewportRect.height ||
        er[110] !== es.viewportRect.width ||
        er[111] !== e6 ||
        er[112] !== ts ||
        er[113] !== eZ ||
        er[114] !== eE ||
        er[115] !== e2.retainsExpandedHeight ||
        er[116] !== to ||
        er[117] !== eb ||
        er[118] !== eR ||
        er[119] !== tc ||
        er[120] !== eG ||
        er[121] !== eY ||
        er[122] !== ex ||
        er[123] !== ep ||
        er[124] !== e3 ||
        er[125] !== ef ||
        er[126] !== ew ||
        er[127] !== eC ||
        er[128] !== ej ||
        er[129] !== eP ||
        er[130] !== e$ ||
        er[131] !== eL ||
        er[132] !== eN ||
        er[133] !== e9 ||
        er[134] !== td ||
        er[135] !== tu ||
        er[136] !== ev ||
        er[137] !== eM ||
        er[138] !== ta ||
        er[139] !== eI ||
        er[140] !== eU ||
        er[141] !== ti ||
        er[142] !== ey ||
        er[143] !== e_ ||
        er[144] !== tl ||
        er[145] !== eQ ||
        er[146] !== e8 ||
        er[147] !== e7
      ) {
        let e,
          t,
          a,
          n,
          o = (e, t, a) => ({
            ...a,
            onUpdate: (a) => {
              let i = eA.current.get(e)
              null != i && ((i[t] = a), (aW.uv.isProcessing ? aW.Gt : iC.k).preRender(td, !1, !0))
            },
          })
        er[176] !== es.items ||
        er[177] !== tc ||
        er[178] !== e3 ||
        er[179] !== ef[0] ||
        er[180] !== e$ ||
        er[181] !== td ||
        er[182] !== tu ||
        er[183] !== eI
          ? ((e = (e) => {
              if (null == e) return
              let t = new Set(es.items.map(iA))
              for (let e of eA.current.keys()) t.has(e) || (eA.current.delete(e), eD.current.delete(e))
              for (let e of es.items) {
                let t = e3.get(e.itemId)
                null == t || eA.current.has(e.itemId) || eA.current.set(e.itemId, tc(e, t))
              }
              let a = null == ef[0] ? void 0 : eA.current.get(ef[0].id)
              for (let t of (null != a && e$.set(a.y + a.reflowOffsetY),
              e.querySelectorAll('[data-avatar-overlay-material-variant="activity"]'))) {
                let e = t.dataset.avatarOverlayNativeSurfaceId,
                  a = null == e ? void 0 : eA.current.get(e.slice(9))
                if (null == a) continue
                let i = getComputedStyle(t),
                  n = Number.parseFloat(i.width),
                  o = Number.parseFloat(getComputedStyle(t.parentElement ?? t).opacity)
                ;((a.materialElement = t),
                  (a.materialCornerRadius = Number.parseFloat(i.borderTopLeftRadius) || 0),
                  n > 0 && (a.materialWidth = n),
                  Number.isFinite(o) && (a.materialOpacity = o))
              }
              td()
              let i = Array.from(eI.values(), (e) => {
                  let { height: t } = e
                  return t.on("change", () => aW.Gt.preRender(td, !1, !0))
                }),
                n = new MutationObserver((e) => {
                  for (let { target: t } of e)
                    if (t instanceof HTMLElement) {
                      for (let e of eA.current.values())
                        if (e.materialElement === t) {
                          e.materialCornerRadius = Number.parseFloat(getComputedStyle(t).borderTopLeftRadius) || 0
                          break
                        }
                    }
                  aW.Gt.preRender(td, !1, !0)
                })
              return (
                n.observe(e, { attributes: !0, attributeFilter: ["data-owl-native-source-underlay"], subtree: !0 }),
                () => {
                  for (let e of i) e()
                  ;(n.disconnect(), (0, aW.WG)(td), (0, iC.c)(td), (0, aW.WG)(tu))
                }
              )
            }),
            (er[176] = es.items),
            (er[177] = tc),
            (er[178] = e3),
            (er[179] = ef[0]),
            (er[180] = e$),
            (er[181] = td),
            (er[182] = tu),
            (er[183] = eI),
            (er[184] = e))
          : (e = er[184])
        let r = e
        if (ts > 0) {
          let e,
            a = `${ts}px`,
            i = -ts
          ;(er[185] !== a || er[186] !== i
            ? ((e = { "--activity-stack-bottom-clip-headroom": a, bottom: i }),
              (er[185] = a),
              (er[186] = i),
              (er[187] = e))
            : (e = er[187]),
            (t = e))
        } else if (!ti) {
          let e
          ;(er[188] !== e6 ? ((e = { height: e6 }), (er[188] = e6), (er[189] = e)) : (e = er[189]), (t = e))
        }
        let l = `${tl - to}px`,
          s = e8 - tl
        ;(er[190] !== t ||
        er[191] !== eZ ||
        er[192] !== eR ||
        er[193] !== eL ||
        er[194] !== eN ||
        er[195] !== e9 ||
        er[196] !== l ||
        er[197] !== s ||
        er[198] !== eQ
          ? ((a = {
              ...t,
              "--activity-stack-top-clip-headroom": l,
              "--activity-stack-top-edge-alpha": eQ,
              "--activity-stack-bottom-edge-alpha": eZ,
              "--activity-stack-expansion-progress": eR,
              "--activity-stack-presented-overflow": eN,
              "--activity-stack-presented-mask": eL,
              height: e9,
              top: s,
            }),
            (er[190] = t),
            (er[191] = eZ),
            (er[192] = eR),
            (er[193] = eL),
            (er[194] = eN),
            (er[195] = e9),
            (er[196] = l),
            (er[197] = s),
            (er[198] = eQ),
            (er[199] = a))
          : (a = er[199]),
          (t = a),
          (G = r),
          er[200] !== el?.[0]?.notificationListAriaLabel || er[201] !== ex
            ? (($ = el?.[0]?.notificationListAriaLabel ?? ex.formatMessage(iM.notificationList)),
              (er[200] = el?.[0]?.notificationListAriaLabel),
              (er[201] = ex),
              (er[202] = $))
            : ($ = er[202]),
          (K = "relative max-w-full shrink-0"),
          (Q = e2.retainsExpandedHeight ? "true" : void 0),
          (Z = "notification-stack-visible-layout"),
          (J = "list"),
          er[203] !== es.viewportRect.width || er[204] !== e7
            ? ((ee = { height: e7, width: es.viewportRect.width }),
              (er[203] = es.viewportRect.width),
              (er[204] = e7),
              (er[205] = ee))
            : (ee = er[205]),
          er[206] !== es.viewportRect.height || er[207] !== ew
            ? ((et =
                null != ew
                  ? (e) => {
                      if (e.ctrlKey || Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return
                      let t = e.target instanceof HTMLElement ? e.target : null
                      for (; null != t && t !== e.currentTarget;) {
                        if (
                          t.isContentEditable ||
                          t.matches("input, textarea, select") ||
                          (t.scrollHeight > t.clientHeight && /^(auto|scroll)$/.test(getComputedStyle(t).overflowY))
                        )
                          return
                        t = t.parentElement
                      }
                      e.preventDefault()
                      let a = e.deltaY
                      ;(1 === e.deltaMode ? (a *= 16) : 2 === e.deltaMode && (a *= es.viewportRect.height), ew(a))
                    }
                  : void 0),
              (er[206] = es.viewportRect.height),
              (er[207] = ew),
              (er[208] = et))
            : (et = er[208]),
          (R = tY.P.div))
        let c = +!ep
        ;(er[209] !== c || er[210] !== e_
          ? ((V = { "--activity-stack-expansion-progress": e_, "--activity-stack-edge-mask-alpha": c }),
            (er[209] = c),
            (er[210] = e_),
            (er[211] = V))
          : (V = er[211]),
          (q = "ActivityStackViewport-g4FOvE"),
          (j = eG || void 0),
          (U = ti || void 0),
          (H = eY || void 0),
          (B = !1),
          (X = t),
          er[212] !== ta
            ? ((n = ta ? { duration: 0.18, ease: "easeOut" } : { duration: 0 }), (er[212] = ta), (er[213] = n))
            : (n = er[213]),
          er[214] !== ey || er[215] !== n
            ? ((W = { "--activity-stack-edge-mask-alpha": n, "--activity-stack-expansion-progress": ey }),
              (er[214] = ey),
              (er[215] = n),
              (er[216] = W))
            : (W = er[216]),
          er[217] !== ep
            ? ((z = () => {
                ep || e5(ix)
              }),
              (er[217] = ep),
              (er[218] = z))
            : (z = er[218]),
          er[219] !== eC || er[220] !== td
            ? ((Y = () => {
                ;(aW.Gt.preRender(td, !1, !0), eC?.())
              }),
              (er[219] = eC),
              (er[220] = td),
              (er[221] = Y))
            : (Y = er[221]),
          (_ = tY.P.div))
        let u = ti ? "inset-x-6" : "inset-x-0"
        ;(er[222] !== u ? ((P = (0, tH.A)("absolute", u, "top-0")), (er[222] = u), (er[223] = P)) : (P = er[223]),
          (N = "true"),
          (L = ep ? "notification-stack-viewport" : void 0),
          (D = "notification-stack-backing-layout"),
          er[224] !== eP || er[225] !== tl
            ? ((F = { height: eP, top: tl }), (er[224] = eP), (er[225] = tl), (er[226] = F))
            : (F = er[226]),
          (O = "relative"))
        let d = `translateY(${-ej}px)`
        ;(er[227] !== d ? ((T = { transform: d }), (er[227] = d), (er[228] = T)) : (T = er[228]),
          (k = es.items.map((e) => {
            let { itemHeight: t, itemId: a, zIndex: n } = e,
              r = e3.get(a),
              l = eI.get(a)
            if (null == r || null == l) return null
            let s = ef[r],
              c = eb.includes(a),
              u = r < 4,
              d = tc(e, r),
              p = s === ef[0],
              h = !ep && !p,
              m = 0 === d.opacity ? { duration: 0.18, ease: "easeOut" } : { duration: 0 }
            return (0, i.jsx)(
              tY.P.div,
              {
                transformTemplate: eU,
                animate: {
                  opacity: d.opacity,
                  "--activity-stack-structural-height": d.height,
                  scaleX: d.scaleX,
                  x: d.x,
                  y: d.y,
                },
                "aria-hidden": h ? "true" : void 0,
                className: (0, tH.A)("absolute origin-top-left", {
                  "pointer-events-none": h || c,
                  "opacity-0": !ep && !e2.retainsExpandedHeight && r >= 3,
                  hidden: !ep && r >= 4,
                }),
                "data-avatar-overlay-measure": u ? "notification-tray-row" : void 0,
                "data-avatar-overlay-activity-stack-item": a,
                "data-avatar-overlay-hit-region": ep ? "notification-tray-row" : void 0,
                inert: h || void 0,
                initial: !1,
                style: { left: 0, top: l.top, scaleY: l.scaleY, width: es.viewportRect.width, zIndex: n },
                transition: {
                  ...ey,
                  opacity: o(a, "opacity", m),
                  scaleX: o(a, "scaleX", ey),
                  "--activity-stack-structural-height": o(a, "height", ey),
                  x: o(a, "x", ey),
                  y: o(a, "y", ey),
                },
                onAnimationStart: () => {
                  eD.current.add(a)
                },
                onAnimationComplete: () => {
                  ;(eD.current.delete(a), tu())
                },
                onUpdate: () => eC?.(),
                children: (0, i.jsx)("div", {
                  className: c ? "opacity-0" : void 0,
                  children: (0, i.jsx)(ik, {
                    renderNotificationRow: ev,
                    presentation: {
                      animatesCssEntry: u && !c,
                      canExpandActivityStack: !ep && p && ef.length > 1,
                      copy: el?.[r],
                      cssHeight: t,
                      presentedHeight: l.height,
                      cssWidth: u ? es.viewportRect.width : void 0,
                      isPrimarySurface: p,
                      isStackedBehindPrimary: h,
                      retainsForeground: eM.includes(a),
                      isForegroundCoveredByFlight: eE.includes(a),
                      nativeSurfaceId: "activity-" + a,
                      notification: s,
                      onMaterialUpdate: (e) => {
                        let t
                        null != (t = eA.current.get(a)) &&
                          ("number" == typeof e.width && (t.materialWidth = e.width),
                          "number" == typeof e.opacity && (t.materialOpacity = e.opacity),
                          "number" == typeof e.borderRadius && (t.materialCornerRadius = e.borderRadius),
                          aW.Gt.preRender(td, !1, !0))
                      },
                      publishesLayoutMeasurement: !u,
                    },
                  }),
                }),
              },
              a,
            )
          })),
          (er[107] = el),
          (er[108] = es.items),
          (er[109] = es.viewportRect.height),
          (er[110] = es.viewportRect.width),
          (er[111] = e6),
          (er[112] = ts),
          (er[113] = eZ),
          (er[114] = eE),
          (er[115] = e2.retainsExpandedHeight),
          (er[116] = to),
          (er[117] = eb),
          (er[118] = eR),
          (er[119] = tc),
          (er[120] = eG),
          (er[121] = eY),
          (er[122] = ex),
          (er[123] = ep),
          (er[124] = e3),
          (er[125] = ef),
          (er[126] = ew),
          (er[127] = eC),
          (er[128] = ej),
          (er[129] = eP),
          (er[130] = e$),
          (er[131] = eL),
          (er[132] = eN),
          (er[133] = e9),
          (er[134] = td),
          (er[135] = tu),
          (er[136] = ev),
          (er[137] = eM),
          (er[138] = ta),
          (er[139] = eI),
          (er[140] = eU),
          (er[141] = ti),
          (er[142] = ey),
          (er[143] = e_),
          (er[144] = tl),
          (er[145] = eQ),
          (er[146] = e8),
          (er[147] = e7),
          (er[148] = _),
          (er[149] = R),
          (er[150] = O),
          (er[151] = T),
          (er[152] = k),
          (er[153] = P),
          (er[154] = N),
          (er[155] = L),
          (er[156] = D),
          (er[157] = F),
          (er[158] = V),
          (er[159] = q),
          (er[160] = j),
          (er[161] = U),
          (er[162] = H),
          (er[163] = B),
          (er[164] = X),
          (er[165] = W),
          (er[166] = z),
          (er[167] = Y),
          (er[168] = G),
          (er[169] = $),
          (er[170] = K),
          (er[171] = Q),
          (er[172] = Z),
          (er[173] = J),
          (er[174] = ee),
          (er[175] = et))
      } else
        ((_ = er[148]),
          (R = er[149]),
          (O = er[150]),
          (T = er[151]),
          (k = er[152]),
          (P = er[153]),
          (N = er[154]),
          (L = er[155]),
          (D = er[156]),
          (F = er[157]),
          (V = er[158]),
          (q = er[159]),
          (j = er[160]),
          (U = er[161]),
          (H = er[162]),
          (B = er[163]),
          (X = er[164]),
          (W = er[165]),
          (z = er[166]),
          (Y = er[167]),
          (G = er[168]),
          ($ = er[169]),
          (K = er[170]),
          (Q = er[171]),
          (Z = er[172]),
          (J = er[173]),
          (ee = er[174]),
          (et = er[175]))
      return (
        er[229] !== O || er[230] !== T || er[231] !== k
          ? ((ea = (0, i.jsx)("div", { className: O, style: T, children: k })),
            (er[229] = O),
            (er[230] = T),
            (er[231] = k),
            (er[232] = ea))
          : (ea = er[232]),
        er[233] !== _ ||
        er[234] !== P ||
        er[235] !== N ||
        er[236] !== L ||
        er[237] !== D ||
        er[238] !== F ||
        er[239] !== ea
          ? ((ei = (0, i.jsx)(_, {
              className: P,
              "data-avatar-overlay-backing-canvas": N,
              "data-avatar-overlay-hit-region": L,
              "data-avatar-overlay-size": D,
              style: F,
              children: ea,
            })),
            (er[233] = _),
            (er[234] = P),
            (er[235] = N),
            (er[236] = L),
            (er[237] = D),
            (er[238] = F),
            (er[239] = ea),
            (er[240] = ei))
          : (ei = er[240]),
        er[241] !== R ||
        er[242] !== V ||
        er[243] !== q ||
        er[244] !== j ||
        er[245] !== U ||
        er[246] !== H ||
        er[247] !== B ||
        er[248] !== X ||
        er[249] !== W ||
        er[250] !== z ||
        er[251] !== Y ||
        er[252] !== ei
          ? ((en = (0, i.jsx)(R, {
              animate: V,
              className: q,
              "data-avatar-overlay-stack-bottom-overflow": j,
              "data-avatar-overlay-stack-overflow-mask": U,
              "data-avatar-overlay-stack-top-overflow": H,
              initial: B,
              style: X,
              transition: W,
              onAnimationComplete: z,
              onUpdate: Y,
              children: ei,
            })),
            (er[241] = R),
            (er[242] = V),
            (er[243] = q),
            (er[244] = j),
            (er[245] = U),
            (er[246] = H),
            (er[247] = B),
            (er[248] = X),
            (er[249] = W),
            (er[250] = z),
            (er[251] = Y),
            (er[252] = ei),
            (er[253] = en))
          : (en = er[253]),
        er[254] !== G ||
        er[255] !== $ ||
        er[256] !== K ||
        er[257] !== Q ||
        er[258] !== Z ||
        er[259] !== J ||
        er[260] !== ee ||
        er[261] !== et ||
        er[262] !== en
          ? ((eo = (0, i.jsx)("div", {
              ref: G,
              "aria-label": $,
              className: K,
              "data-avatar-overlay-retains-stack-layout-height": Q,
              "data-avatar-overlay-size": Z,
              role: J,
              style: ee,
              onWheel: et,
              children: en,
            })),
            (er[254] = G),
            (er[255] = $),
            (er[256] = K),
            (er[257] = Q),
            (er[258] = Z),
            (er[259] = J),
            (er[260] = ee),
            (er[261] = et),
            (er[262] = en),
            (er[263] = eo))
          : (eo = er[263]),
        eo
      )
    }
    function ix(e) {
      return e.retainsExpandedHeight ? { ...e, retainsExpandedHeight: !1 } : e
    }
    function iA(e) {
      let { itemId: t } = e
      return t
    }
    function iI(e, t) {
      return [e.id, t]
    }
    function iS(e) {
      return Math.max(0, Math.min(1, 1 + e / 8))
    }
    function i_(e) {
      let { edgeZone: t } = e
      return "bottom" === t
    }
    function iR(e) {
      let { edgeZone: t } = e
      return "top" === t
    }
    function iO(e) {
      let { itemId: t, itemHeight: a } = e
      return [t, a]
    }
    function iT() {
      return new Map()
    }
    function ik({ presentation: e, renderNotificationRow: t }) {
      return t(e)
    }
    var iP = a("hNFe")
    let iN = (0, y.YK)({
      notificationList: { id: "avatarOverlay.notificationList", defaultMessage: "Activity notifications" },
    })
    function iL(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c = (0, n.c)(82),
        {
          animatesActivityLayout: u,
          activitySwipeInput: d,
          swipeVisibleRight: p,
          activityCopies: h,
          activityStackPresentation: m,
          enteringNotificationIds: f,
          retainedForegroundNotificationIds: g,
          coveredForegroundNotificationIds: y,
          hiddenStartCoveredNotificationIds: w,
          expandedNotificationIds: C,
          isNotificationStackCollapsed: b,
          isExpanded: M,
          isVisiblyExpanded: E,
          isTrayAboveMascot: x,
          notifications: A,
          notificationFollowUp: I,
          presentedGeometry: S,
          onActivityStackScroll: _,
          onActivateNotification: R,
          onAnimationFrame: O,
          onDismissNotification: T,
          onOpenNotificationActions: k,
          onNotificationExpansionChange: P,
          onRunNotificationControl: N,
          onRunNotificationAction: L,
          onSubmitQuestionOption: D,
        } = e,
        F = (0, v.A)()
      if (0 === A.length) return null
      c[0] !== u ? ((t = u ? id.K : { duration: 0 }), (c[0] = u), (c[1] = t)) : (t = c[1])
      let V = t
      if (null != m) {
        let e, t
        return (
          c[2] !== m.sideSpacingPx ||
          c[3] !== d ||
          c[4] !== C ||
          c[5] !== w ||
          c[6] !== b ||
          c[7] !== I ||
          c[8] !== R ||
          c[9] !== O ||
          c[10] !== T ||
          c[11] !== P ||
          c[12] !== k ||
          c[13] !== L ||
          c[14] !== N ||
          c[15] !== D ||
          c[16] !== p
            ? ((e = (e) => {
                let {
                  animatesCssEntry: t,
                  canExpandActivityStack: a,
                  copy: n,
                  cssHeight: o,
                  presentedHeight: r,
                  cssWidth: l,
                  isPrimarySurface: s,
                  isStackedBehindPrimary: c,
                  retainsForeground: u,
                  isForegroundCoveredByFlight: h,
                  nativeSurfaceId: f,
                  notification: g,
                  onMaterialUpdate: v,
                  publishesLayoutMeasurement: y,
                } = e
                return (0, i.jsx)(ig, {
                  activitySwipeInput: d,
                  swipeVisibleRight: p,
                  animatesCssEntry: t,
                  canExpandActivityStack: a,
                  copy: n,
                  cssHeight: o,
                  presentedHeight: r,
                  cssWidth: l,
                  isStackedBehindPrimary: c,
                  retainsForeground: u,
                  isForegroundCoveredByFlight: h,
                  hidesMaterialForHiddenStart: w.includes(g.id),
                  isNotificationStackCollapsed: b,
                  nativeSurfaceId: f,
                  notification: g,
                  notificationFollowUp: I,
                  publishesFollowUpVisibility: !0,
                  publishesLayoutMeasurement: y,
                  isExpanded: null == P ? void 0 : C.includes(g.id),
                  onAnimationFrame: O,
                  onMaterialUpdate: v,
                  prominence: s ? "primary" : "secondary",
                  sideSpacingPx: m.sideSpacingPx,
                  onActivateNotification: R,
                  onDismissNotification: T,
                  onOpenNotificationActions: k,
                  onExpansionChange: P,
                  onRunNotificationControl: N,
                  onRunNotificationAction: L,
                  onSubmitQuestionOption: D,
                })
              }),
              (c[2] = m.sideSpacingPx),
              (c[3] = d),
              (c[4] = C),
              (c[5] = w),
              (c[6] = b),
              (c[7] = I),
              (c[8] = R),
              (c[9] = O),
              (c[10] = T),
              (c[11] = P),
              (c[12] = k),
              (c[13] = L),
              (c[14] = N),
              (c[15] = D),
              (c[16] = p),
              (c[17] = e))
            : (e = c[17]),
          c[18] !== h ||
          c[19] !== m ||
          c[20] !== y ||
          c[21] !== f ||
          c[22] !== M ||
          c[23] !== x ||
          c[24] !== E ||
          c[25] !== A ||
          c[26] !== _ ||
          c[27] !== O ||
          c[28] !== S ||
          c[29] !== g ||
          c[30] !== V ||
          c[31] !== e
            ? ((t = (0, i.jsx)(iE, {
                activityCopies: h,
                activityStackPresentation: m,
                enteringNotificationIds: f,
                retainedForegroundNotificationIds: g,
                coveredForegroundNotificationIds: y,
                isExpanded: M,
                isVisiblyExpanded: E,
                isTrayAboveMascot: x,
                notifications: A,
                presentedGeometry: S,
                onActivityStackScroll: _,
                onAnimationFrame: O,
                renderNotificationRow: e,
                stackTransition: V,
              })),
              (c[18] = h),
              (c[19] = m),
              (c[20] = y),
              (c[21] = f),
              (c[22] = M),
              (c[23] = x),
              (c[24] = E),
              (c[25] = A),
              (c[26] = _),
              (c[27] = O),
              (c[28] = S),
              (c[29] = g),
              (c[30] = V),
              (c[31] = e),
              (c[32] = t))
            : (t = c[32]),
          t
        )
      }
      c[33] !== h?.[0]?.notificationListAriaLabel || c[34] !== F
        ? ((a = h?.[0]?.notificationListAriaLabel ?? F.formatMessage(iN.notificationList)),
          (c[33] = h?.[0]?.notificationListAriaLabel),
          (c[34] = F),
          (c[35] = a))
        : (a = c[35])
      let q = M ? "flex flex-col gap-2" : "pb-2"
      if (
        (c[36] !== q
          ? ((o = (0, tH.A)("relative w-full max-w-full shrink-0", q)), (c[36] = q), (c[37] = o))
          : (o = c[37]),
        c[38] !== M || c[39] !== A.length
          ? ((r = !M && A.length > 1 ? (0, i.jsx)(ad.D0, { notificationCount: A.length }) : null),
            (c[38] = M),
            (c[39] = A.length),
            (c[40] = r))
          : (r = c[40]),
        c[41] !== h ||
          c[42] !== d ||
          c[43] !== C ||
          c[44] !== M ||
          c[45] !== b ||
          c[46] !== I ||
          c[47] !== A ||
          c[48] !== R ||
          c[49] !== O ||
          c[50] !== T ||
          c[51] !== P ||
          c[52] !== k ||
          c[53] !== L ||
          c[54] !== N ||
          c[55] !== D ||
          c[56] !== V ||
          c[57] !== p)
      ) {
        let e
        ;(c[59] !== h ||
        c[60] !== d ||
        c[61] !== C ||
        c[62] !== M ||
        c[63] !== b ||
        c[64] !== I ||
        c[65] !== A.length ||
        c[66] !== R ||
        c[67] !== O ||
        c[68] !== T ||
        c[69] !== P ||
        c[70] !== k ||
        c[71] !== L ||
        c[72] !== N ||
        c[73] !== D ||
        c[74] !== V ||
        c[75] !== p
          ? ((e = (e, t) => {
              let a = iP.W[t],
                n = 0 === t ? "primary" : "secondary",
                o = !M && "secondary" === n
              return o
                ? null
                : (0, i.jsx)(
                    tY.P.div,
                    {
                      layout: !0,
                      layoutDependency: M,
                      className: "primary" === n ? "relative z-20" : "relative z-10",
                      transition: V,
                      onUpdate: O,
                      children: (0, i.jsx)(ig, {
                        activitySwipeInput: d,
                        swipeVisibleRight: p,
                        canExpandActivityStack: !M && A.length > 1,
                        copy: h?.[t],
                        isStackedBehindPrimary: o,
                        isNotificationStackCollapsed: b,
                        nativeSurfaceId: a,
                        notification: e,
                        notificationFollowUp: I,
                        publishesFollowUpVisibility: !0,
                        isExpanded: null == P ? void 0 : C.includes(e.id),
                        onAnimationFrame: O,
                        prominence: n,
                        onActivateNotification: R,
                        onDismissNotification: T,
                        onOpenNotificationActions: k,
                        onExpansionChange: P,
                        onRunNotificationControl: N,
                        onRunNotificationAction: L,
                        onSubmitQuestionOption: D,
                      }),
                    },
                    e.id,
                  )
            }),
            (c[59] = h),
            (c[60] = d),
            (c[61] = C),
            (c[62] = M),
            (c[63] = b),
            (c[64] = I),
            (c[65] = A.length),
            (c[66] = R),
            (c[67] = O),
            (c[68] = T),
            (c[69] = P),
            (c[70] = k),
            (c[71] = L),
            (c[72] = N),
            (c[73] = D),
            (c[74] = V),
            (c[75] = p),
            (c[76] = e))
          : (e = c[76]),
          (l = A.slice(0, iP.W.length).map(e)),
          (c[41] = h),
          (c[42] = d),
          (c[43] = C),
          (c[44] = M),
          (c[45] = b),
          (c[46] = I),
          (c[47] = A),
          (c[48] = R),
          (c[49] = O),
          (c[50] = T),
          (c[51] = P),
          (c[52] = k),
          (c[53] = L),
          (c[54] = N),
          (c[55] = D),
          (c[56] = V),
          (c[57] = p),
          (c[58] = l))
      } else l = c[58]
      return (
        c[77] !== a || c[78] !== o || c[79] !== r || c[80] !== l
          ? ((s = (0, i.jsxs)("div", { "aria-label": a, className: o, role: "list", children: [r, l] })),
            (c[77] = a),
            (c[78] = o),
            (c[79] = r),
            (c[80] = l),
            (c[81] = s))
          : (s = c[81]),
        s
      )
    }
    function iD(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        c,
        u = (0, n.c)(45),
        {
          animatesActivityLayout: d,
          activitySwipeInput: p,
          swipeVisibleRight: h,
          activityCopies: m,
          activityStackPresentation: f,
          presentedGeometry: g,
          enteringNotificationIds: v,
          retainedForegroundNotificationIds: y,
          coveredForegroundNotificationIds: w,
          hiddenStartCoveredNotificationIds: C,
          areActivityPillsLaidOut: b,
          areActivityPillsVisible: M,
          expandedNotificationIds: E,
          isNotificationStackCollapsed: x,
          isNotificationTrayExpanded: A,
          isNotificationTrayVisiblyExpanded: I,
          isTrayAboveMascot: S,
          notifications: _,
          notificationFollowUp: R,
          onActivityStackScroll: O,
          onActivityPillsHidden: T,
          onActivateNotification: k,
          onDismissNotification: P,
          onOpenNotificationActions: N,
          onNotificationExpansionChange: L,
          onGeometryAnimationFrame: D,
          onRunNotificationControl: F,
          onRunNotificationAction: V,
          onSubmitQuestionOption: q,
          trayMaxHeight: j,
        } = e
      u[0] !== j ? ((t = { maxHeight: j }), (u[0] = j), (u[1] = t)) : (t = u[1])
      let U = M && b ? 1 : 0
      u[2] !== U ? ((a = { opacity: U }), (u[2] = U), (u[3] = a)) : (a = u[3])
      let H = !M || void 0,
        B = !M || void 0
      return (
        u[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = { duration: 0.18, ease: "easeOut" }), (u[4] = o))
          : (o = u[4]),
        u[5] !== M || u[6] !== T
          ? ((r = () => {
              M || T?.()
            }),
            (u[5] = M),
            (u[6] = T),
            (u[7] = r))
          : (r = u[7]),
        u[8] !== m ||
        u[9] !== f ||
        u[10] !== p ||
        u[11] !== d ||
        u[12] !== w ||
        u[13] !== v ||
        u[14] !== E ||
        u[15] !== C ||
        u[16] !== x ||
        u[17] !== A ||
        u[18] !== I ||
        u[19] !== S ||
        u[20] !== R ||
        u[21] !== _ ||
        u[22] !== k ||
        u[23] !== O ||
        u[24] !== P ||
        u[25] !== D ||
        u[26] !== L ||
        u[27] !== N ||
        u[28] !== V ||
        u[29] !== F ||
        u[30] !== q ||
        u[31] !== g ||
        u[32] !== y ||
        u[33] !== h
          ? ((l = (0, i.jsx)(iL, {
              animatesActivityLayout: d,
              activitySwipeInput: p,
              swipeVisibleRight: h,
              activityCopies: m,
              activityStackPresentation: f,
              enteringNotificationIds: v,
              retainedForegroundNotificationIds: y,
              coveredForegroundNotificationIds: w,
              hiddenStartCoveredNotificationIds: C,
              isNotificationStackCollapsed: x,
              isExpanded: A,
              isVisiblyExpanded: I,
              isTrayAboveMascot: S,
              notifications: _,
              presentedGeometry: g,
              notificationFollowUp: R,
              expandedNotificationIds: E,
              onActivityStackScroll: O,
              onActivateNotification: k,
              onAnimationFrame: D,
              onDismissNotification: P,
              onOpenNotificationActions: N,
              onNotificationExpansionChange: L,
              onRunNotificationControl: F,
              onRunNotificationAction: V,
              onSubmitQuestionOption: q,
            })),
            (u[8] = m),
            (u[9] = f),
            (u[10] = p),
            (u[11] = d),
            (u[12] = w),
            (u[13] = v),
            (u[14] = E),
            (u[15] = C),
            (u[16] = x),
            (u[17] = A),
            (u[18] = I),
            (u[19] = S),
            (u[20] = R),
            (u[21] = _),
            (u[22] = k),
            (u[23] = O),
            (u[24] = P),
            (u[25] = D),
            (u[26] = L),
            (u[27] = N),
            (u[28] = V),
            (u[29] = F),
            (u[30] = q),
            (u[31] = g),
            (u[32] = y),
            (u[33] = h),
            (u[34] = l))
          : (l = u[34]),
        u[35] !== D || u[36] !== a || u[37] !== H || u[38] !== B || u[39] !== r || u[40] !== l
          ? ((s = (0, i.jsx)(t$.N, {
              initial: !1,
              children: (0, i.jsx)(
                tY.P.div,
                {
                  animate: a,
                  "aria-hidden": H,
                  initial: !1,
                  inert: B,
                  transition: o,
                  onAnimationComplete: r,
                  onUpdate: D,
                  children: l,
                },
                "activity-pills",
              ),
            })),
            (u[35] = D),
            (u[36] = a),
            (u[37] = H),
            (u[38] = B),
            (u[39] = r),
            (u[40] = l),
            (u[41] = s))
          : (s = u[41]),
        u[42] !== t || u[43] !== s
          ? ((c = (0, i.jsx)("div", {
              className: "flex flex-col items-center gap-3",
              "data-avatar-overlay-size": "notification-tray-list",
              style: t,
              children: s,
            })),
            (u[42] = t),
            (u[43] = s),
            (u[44] = c))
          : (c = u[44]),
        c
      )
    }
    var iF = a("O3F3"),
      iV = a("olXw")
    class iq {
      targets = new Map()
      open = null
      pending = null
      mouseEndTimer
      claim(e) {
        ;(this.open !== e && this.open?.close(), (this.open = e))
      }
      forget(e) {
        ;(this.targets.delete(e.element),
          this.open === e && (this.open = null),
          this.pending?.target === e && this.finish(!0))
      }
      closeOutside(e) {
        ;(e instanceof Node && this.open?.element.contains(e)) || (this.open?.close(), (this.open = null))
      }
      handle(e) {
        if (0 !== e.pressedMouseButtons) return
        if (0 !== e.momentumPhase) {
          ;(8 === e.phase || 16 === e.phase) && this.finish(16 === e.phase)
          return
        }
        if (((1 === e.phase || 32 === e.phase) && this.finish(!0), null == this.pending)) {
          let t = document.elementFromPoint(e.x, e.y),
            a = t?.closest("[data-activity-pill-swipe]"),
            i = null == a ? void 0 : this.targets.get(a)
          this.pending = {
            target: null != t && i?.canStart?.(t) !== !1 ? i : void 0,
            events: [],
            direction: "pending",
            directionMultiplier: e.directionInvertedFromDevice ? -1 : 1,
            source: 0 === e.phase ? "mouse" : "trackpad",
          }
        }
        let t = this.pending
        if ("pending" === t.direction) {
          t.events.push(e)
          let a = t.events.reduce((e, t) => e + Math.abs(t.deltaX), 0),
            i = t.events.reduce((e, t) => e + Math.abs(t.deltaY), 0)
          if (Math.max(a, i) >= 3) {
            if (((t.direction = a > i ? "horizontal" : "vertical"), "horizontal" === t.direction && null != t.target))
              for (let e of (this.claim(t.target),
              t.target.begin(t.source, t.events[0].timestampMs, t.events[0].zoomFactor),
              t.events))
                t.target.update(e.deltaX * t.directionMultiplier, e.timestampMs)
            else "vertical" === t.direction && (this.open?.close(), (this.open = null))
            t.events = []
          }
        } else "horizontal" === t.direction && t.target?.update(e.deltaX * t.directionMultiplier, e.timestampMs)
        8 === e.phase || 16 === e.phase
          ? this.finish(16 === e.phase)
          : "mouse" === t.source &&
            (clearTimeout(this.mouseEndTimer), (this.mouseEndTimer = setTimeout(() => this.finish(!1), 120)))
      }
      finish(e) {
        ;(clearTimeout(this.mouseEndTimer),
          this.pending?.direction === "horizontal" && this.pending.target?.end(e),
          (this.pending = null))
      }
    }
    function ij(e) {
      let t,
        a,
        i = (0, n.c)(4),
        { input: o, host: r } = e
      return (
        i[0] !== r || i[1] !== o
          ? ((t = () => {
              let e = !1,
                t = r?.subscribeScrollEvents((t) => {
                  e || o.handle(t)
                })
              t?.then(iX).catch(iB)
              let a = (e) => o.closeOutside(e.target),
                i = () => {
                  ;(o.finish(!0), o.closeOutside(null))
                },
                n = (e) => {
                  "Escape" === e.key && i()
                }
              return (
                document.addEventListener("pointerdown", a, !0),
                document.addEventListener("keydown", n),
                window.addEventListener("blur", i),
                () => {
                  ;((e = !0),
                    o.finish(!0),
                    document.removeEventListener("pointerdown", a, !0),
                    document.removeEventListener("keydown", n),
                    window.removeEventListener("blur", i),
                    t?.then(iH).catch(iU))
                }
              )
            }),
            (a = [r, o]),
            (i[0] = r),
            (i[1] = o),
            (i[2] = t),
            (i[3] = a))
          : ((t = i[2]), (a = i[3])),
        (0, f.useEffect)(t, a),
        null
      )
    }
    function iU() {}
    async function iH(e) {
      null != e && (await Promise.resolve(e.unsubscribe()).finally(() => e[Symbol.dispose]()))
    }
    function iB() {}
    function iX(e) {
      eT.v.debug("Avatar overlay swipe input", { safe: { available: null != e } })
    }
    let iW = { opacity: tQ.iN, scale: { damping: 22, mass: 0.82, stiffness: 300, type: "spring" } },
      iz = (0, y.YK)({ mascotLabel: { id: "petOverlay.mascotLabel", defaultMessage: "{petName} pet" } })
    function iY(e) {
      var t, a, o, r, l, s, c
      let u,
        d,
        h,
        m,
        g,
        y,
        w,
        C,
        b,
        M,
        E,
        x,
        A,
        I,
        S,
        _,
        R,
        O,
        T,
        k,
        P,
        L,
        D,
        F,
        V,
        q,
        j,
        U,
        H,
        B,
        X,
        W,
        z,
        Y,
        G,
        $,
        K,
        Q,
        Z,
        J,
        ee,
        et,
        ea,
        ei,
        en,
        eo,
        er,
        el,
        es,
        ec,
        eu,
        ed,
        ep,
        eh,
        em,
        ef,
        eg,
        ev,
        ey,
        ew,
        eC,
        eb,
        eM,
        eE = (0, n.c)(300),
        {
          activitySwipeHost: eA,
          animatesQuickChatPresentation: eI,
          activityCopies: eS,
          activityStackPresentation: e_,
          areActivityPillsVisible: eR,
          areActivityPillsPresent: eO,
          avatar: eT,
          avatarMenuItems: ek,
          petAnimationPaused: eP,
          debugWindowBorderVisible: eN,
          expandedNotificationIds: eL,
          interactiveRegionRef: eD,
          isNotificationTrayOpen: eF,
          layout: eV,
          mascotDragHeading: eq,
          mascotStyle: ej,
          isRealtimeNativeOverlayEnabled: eU,
          cssOrbGlowEnabled: eH,
          notificationStackContentExpanded: eB,
          notificationStackControlsVisible: eX,
          notifications: eW,
          notificationStackItemCount: ez,
          notificationFollowUp: eY,
          arePresentationAccessoriesVisible: eG,
          onActivityStackScroll: e$,
          onActivityPillsHidden: eK,
          onActivateNotification: eQ,
          onHideActivityPills: eZ,
          onMascotLostPointerCapture: eJ,
          onMascotPointerCancel: e0,
          onMascotPointerDown: e1,
          onMascotPointerMove: e2,
          onMascotPointerUp: e5,
          onPetAreaHoverChange: e3,
          onNotificationExpansionChange: e6,
          onDismissNotification: e7,
          onOpenNotificationActions: e8,
          onRunNotificationControl: e9,
          onRunNotificationAction: te,
          onSubmitQuestionOption: tt,
          onQuickChatFocusChange: ta,
          onQuickChatOpen: ti,
          onQuickChatDraftChange: tn,
          onRemoveQuickChatAppshots: to,
          onQuickChatVoiceSelectionChange: tr,
          onQuickChatFlightComplete: tl,
          onSubmitQuickChat: ts,
          onGeometryAnimationFrame: tc,
          onShowActivityPills: tu,
          quickChatAppshots: td,
          getQuickChatAttachmentActions: tp,
          quickChatFileAttachments: th,
          quickChatAppshotCapturePending: tm,
          quickChatAppshotCaptureResponse: tf,
          quickChatAppshotCaptureStartsCollapsed: tg,
          quickChatDraft: tv,
          quickChatFlights: ty,
          quickChatEnabled: tw,
          quickChatStashEnabled: tC,
          isQuickChatPetVisible: tb,
          quickChatStyleEnabled: tM,
          petControlsExpanded: tE,
          quickChatExpanded: tx,
          quickChatStashAppearance: tA,
          stashAttentionAnimation: tI,
          quickChatEditorActive: tS,
          quickChatFocusRequested: t_,
          quickChatCompositionDeferral: tR,
          quickChatVoiceSelected: tO,
          presentation: tk,
          realtimeVoiceSurface: tP,
        } = e,
        tN = void 0 === eI || eI,
        tL = void 0 === eR || eR,
        tD = void 0 === eO ? tL : eO,
        tq = void 0 !== eN && eN
      eE[0] !== eL ? ((b = void 0 === eL ? [] : eL), (eE[0] = eL), (eE[1] = b)) : (b = eE[1])
      let tj = b,
        t1 = void 0 === eF || eF,
        t2 = void 0 !== eU && eU,
        t5 = void 0 === eH || eH,
        t3 = void 0 === eX || eX,
        t4 = void 0 === eG || eG
      eE[2] !== ty ? ((M = void 0 === ty ? [] : ty), (eE[2] = ty), (eE[3] = M)) : (M = eE[3])
      let t6 = M,
        t7 = void 0 === tw || tw,
        t8 = void 0 === tx || tx,
        t9 = void 0 !== tS && tS,
        aa = void 0 === tR ? null : tR,
        ai = eV.visibleBounds.left + eV.visibleBounds.width,
        [an] = (0, f.useState)(i$),
        ao = ez ?? eW.length,
        al = (0, v.A)(),
        as = (0, tK.Y)(),
        [ac, au] = (0, f.useState)(iG),
        ad =
          ((t = t6),
          (a = ac),
          (u = t.map((e) => e.notificationId)),
          (d = a),
          (h = (e) => u.includes(e)),
          [...a.sourceReleasedFlightIds, ...a.stackCoveredFlightIds].every(h) ||
            (d = {
              sourceReleasedFlightIds: new Set([...a.sourceReleasedFlightIds].filter(h)),
              stackCoveredFlightIds: new Set([...a.stackCoveredFlightIds].filter(h)),
            }),
          (m = []),
          (g = []),
          (y = []),
          t.forEach(({ coveredNotificationId: e, coveredNotificationWasVisible: t, notificationId: i }) => {
            null != e && (m.push(e), t ? a.stackCoveredFlightIds.has(i) || g.push(e) : y.push(e))
          }),
          {
            progress: d,
            isSending: t.some(({ notificationId: e }) => !a.sourceReleasedFlightIds.has(e)),
            tray: {
              retainedForegroundNotificationIds: g,
              coveredForegroundNotificationIds: m,
              hiddenStartCoveredNotificationIds: y,
              enteringNotificationIds: u,
            },
          })
      ;(ad.progress !== ac && au(ad.progress),
        eE[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = function (e, t) {
              au((a) => ({ ...a, [e]: new Set(a[e]).add(t) }))
            }),
            (eE[4] = E))
          : (E = eE[4]))
      let ap = E,
        ah = (0, tB.I)(),
        aC = !ah && tN
      eE[5] !== eV.quickChat ? ((x = eV.quickChat ?? {}), (eE[5] = eV.quickChat), (eE[6] = x)) : (x = eE[6])
      let { stashedEdge: ax, workArea: aS } = x,
        a_ = aS ?? eV.visibleBounds,
        aO = t4 && null == ax
      eE[7] !== aO
        ? ((A = aO
            ? { "aria-hidden": void 0, inert: !1, className: void 0 }
            : { "aria-hidden": !0, inert: !0, className: "invisible" }),
          (eE[7] = aO),
          (eE[8] = A))
        : (A = eE[8])
      let ak = A
      eE[9] !== eW[0] ? ((I = e4(eW[0])), (eE[9] = eW[0]), (eE[10] = I)) : (I = eE[10])
      let aN = I
      eE[11] !== eW ? ((S = new Set(eW.map(aR))), (eE[11] = eW), (eE[12] = S)) : (S = eE[12])
      let aL = S,
        [aF, aV] = (0, f.useState)(null == ax ? null : aL)
      eE[13] !== aL || eE[14] !== aF || eE[15] !== ax
        ? ((_ = (function (e, t, a) {
            if (null == e) return null
            if (null == t) return a
            let i = [...t].filter((e) => a.has(e))
            return i.length === t.size ? t : new Set(i)
          })(ax, aF, aL)),
          (eE[13] = aL),
          (eE[14] = aF),
          (eE[15] = ax),
          (eE[16] = _))
        : (_ = eE[16])
      let aq = _
      aq !== aF && aV(aq)
      let aj =
          null == ax || null == aq
            ? null
            : ((o = ax),
              (r = aq),
              (l = eW),
              (s = eS),
              (c = al),
              (w = l.findIndex(
                (e) =>
                  !r.has(aR(e)) &&
                  !e.isLoading &&
                  ("warning" === e.level || "danger" === e.level || "success" === e.level),
              )),
              null == (C = l[w])
                ? null
                : { notification: C, edge: o, copy: s?.[w] ?? tT({ intl: c, notification: C }), status: e4(C) }),
        [aU, aW] = (0, f.useState)(null),
        [aY, aG] = (0, f.useState)(null),
        [a$, aK] = (0, f.useState)(0)
      ;(eE[17] === Symbol.for("react.memo_cache_sentinel")
        ? ((R = () => {
            let e = ex.appServices.avatarOverlay?.subscribeComputerUseCursor((e) => aW(e))
            return () => e?.[Symbol.dispose]()
          }),
          (O = []),
          (eE[17] = R),
          (eE[18] = O))
        : ((R = eE[17]), (O = eE[18])),
        (0, f.useEffect)(R, O),
        eE[19] !== eQ || eE[20] !== e8 || eE[21] !== te || eE[22] !== e9 || eE[23] !== tt
          ? ((T = {
              onActivateNotification: eQ,
              onOpenNotificationActions: e8,
              onRunNotificationAction: te,
              onRunNotificationControl: e9,
              onSubmitQuestionOption: tt,
            }),
            (eE[19] = eQ),
            (eE[20] = e8),
            (eE[21] = te),
            (eE[22] = e9),
            (eE[23] = tt),
            (eE[24] = T))
          : (T = eE[24]))
      let aQ = T,
        aZ = eW.length > 0
      eE[25] !== tP ? ((k = tP ?? {}), (eE[25] = tP), (eE[26] = k)) : (k = eE[26])
      let aJ = k,
        a0 = aJ.canStart ?? !1,
        a1 = aJ.phase ?? "inactive",
        { errorMessage: a2, caption: a5, statusText: a3 } = aJ,
        a4 = void 0 === a2 ? null : a2,
        a6 = void 0 === a5 ? null : a5,
        a7 = void 0 === a3 ? null : a3,
        a8 = !0 === aJ.usesNativeStackPresentationTransition,
        a9 = !0 === aJ.isAudioReady || !0 === aJ.isTransferring,
        ie = "inactive" !== a1,
        it = aJ.isSessionActive ?? !1
      eE[27] !== a9 || eE[28] !== ie || eE[29] !== it || eE[30] !== aJ.petOpenIntent
        ? ((P = (function ({ isAudioReady: e, isPresentationActive: t, isSessionActive: a, petOpenIntent: i = !1 }) {
            return t ? (e ? "voice-orb" : "pet") : a && !i ? "hidden" : "pet"
          })({ isAudioReady: a9, isPresentationActive: ie, isSessionActive: it, petOpenIntent: aJ.petOpenIntent })),
          (eE[27] = a9),
          (eE[28] = ie),
          (eE[29] = it),
          (eE[30] = aJ.petOpenIntent),
          (eE[31] = P))
        : (P = eE[31])
      let ia = P,
        ii = t7 && "quick-chat" === tk,
        io = t7 && ((void 0 !== tM && tM) || ii),
        ir = io && !ii && (void 0 === tb || tb),
        il = "quick-chat" === tk && !t7 && "inactive" === a1 && null == a4,
        is = "voice-orb" === ia,
        ic = "hidden" === ia,
        iu = io && !ic,
        id = "pet" === ia || (ir && !ic)
      eE[32] !== tl || eE[33] !== t6
        ? ((L = () => {
            for (let e of t6) tl?.(e.notificationId)
          }),
          (eE[32] = tl),
          (eE[33] = t6),
          (eE[34] = L))
        : (L = eE[34])
      let ip = (0, f.useEffectEvent)(L)
      ;(eE[35] !== ip || eE[36] !== iu
        ? ((D = () => {
            iu || ip()
          }),
          (eE[35] = ip),
          (eE[36] = iu),
          (eE[37] = D))
        : (D = eE[37]),
        eE[38] !== iu ? ((F = [iu]), (eE[38] = iu), (eE[39] = F)) : (F = eE[39]),
        (0, f.useLayoutEffect)(D, F))
      let ih = tE ?? aJ.arePetControlsExpanded ?? (null != a4 || "pet" !== ia),
        im = aJ.petControlsAppearance ?? p.JCZ,
        iv = ir && !ih && !t8,
        iy = (0, tX.d)(+!iv),
        iw = (0, p.LHY)({ mascot: eV.mascot, petControlsAppearance: im, usesNativeStackPresentationTransition: a8 }),
        iC = iw.scale
      eE[40] !== ih || eE[41] !== t2 || eE[42] !== eV.mascot || eE[43] !== im
        ? ((V = (function (e, t) {
            if (t)
              return {
                layout: "arc",
                width: e.hoverControlSize,
                height: e.hoverControlSize,
                cornerRadius: e.hoverControlSize / 2,
                gap: e.hoverControlGap,
                offsetX: e.hoverOffsetX,
                offsetY: e.hoverOffsetY,
              }
            let a = (0, ae.PO)(e)
            return {
              layout: "row",
              width: a,
              height: e.compactControlHeight,
              cornerRadius: e.compactControlCornerRadius,
              gap: -a,
              offsetX: e.compactOffsetX,
              offsetY: e.compactOffsetY,
            }
          })(im, ih)),
          (q = t2
            ? (0, ae.oO)({
                controlGap: V.gap,
                controlSize: V.width,
                layout: V.layout,
                mascot: eV.mascot,
                offsetX: V.offsetX,
                offsetY: V.offsetY,
                showsNotificationBadge: !0,
                surfaceId: "mascot-badge",
              })
            : null),
          (eE[40] = ih),
          (eE[41] = t2),
          (eE[42] = eV.mascot),
          (eE[43] = im),
          (eE[44] = V),
          (eE[45] = q))
        : ((V = eE[44]), (q = eE[45]))
      let ib = q,
        iM = { ...eV.mascot, left: eV.mascot.left + iw.offsetX, top: eV.mascot.top + iw.offsetY },
        iE = null
      90 === eq ? (iE = "running-right") : 270 === eq && (iE = "running-left")
      let ix = (ir && t9 && aO ? aY : null) ?? eY?.caretPoint ?? aU,
        iA = {
          appshots: td,
          fileAttachments: th,
          isAppshotCapturePending: void 0 !== tm && tm,
          appshotCaptureResponse: tf,
          appshotCaptureStartsCollapsed: void 0 !== tg && tg,
        },
        iI = (0, iF.Ig)(iA),
        iS = "inactive" !== a1 && "starting" !== a1,
        i_ = {
          draft: tv ?? "",
          editorExtraHeight: a$,
          hasAppshots: iI.presented,
          hasNotifications: aZ,
          hasPetAccessory: ir,
          isEditorActive: t9,
          compositionDeferral: aa,
          isExpanded: t8 && !iI.waitingToExpand,
          isVoiceActive: iS,
          layout: eV,
          stashAppearance: tA,
        },
        iR = (function (e, t, a) {
          let { layout: i, hasNotifications: n, hasPetAccessory: o } = t,
            { mascot: r } = i
          if (!e)
            return {
              composerHeight: p.Zam,
              composerTop: 0,
              barTop: r.top,
              accessoryTop: r.top,
              captionMascot: { ...r, left: r.left + a.offsetX, top: a.mascotRect.top },
            }
          let { bar: l, target: s } = (0, iF.dh)(t),
            c = l.left + s.voiceLeft + s.voiceWidth / 2,
            u = o ? r.top : l.top
          return {
            composerHeight: s.composerHeight,
            composerTop: s.composerTop,
            barTop: l.top,
            accessoryTop: u,
            voiceRow: (0, aB.L)(i, n, o),
            captionMascot: {
              ...r,
              left: c - r.width / 2,
              top: i.placement.startsWith("bottom") ? l.top + l.height : u,
            },
          }
        })(io, i_, iw),
        iO = (0, tX.d)(iR.composerHeight),
        iT = (0, tX.d)(iR.composerTop)
      eE[46] !== ir || eE[47] !== iT
        ? ((j = () => (ir ? Math.min(0, iT.get()) : 0)), (eE[46] = ir), (eE[47] = iT), (eE[48] = j))
        : (j = eE[48])
      let ik = (0, tW.G)(j),
        iP = (0, tX.d)(null),
        iN = (0, ae.PE)({
          mascot: eV.mascot,
          petControlsAppearance: im,
          quickChatBar: iu ? (0, p.MkO)(eV, ir) : null,
          showsNotificationBadge: aZ,
        }),
        iL = null != tP
      eE[49] !== eT || eE[50] !== eV.mascot || eE[51] !== ix
        ? ((U = null == ix || null == eT ? null : (0, tU.P3)(eV.mascot, ix, eT.spriteVersionNumber)),
          (eE[49] = eT),
          (eE[50] = eV.mascot),
          (eE[51] = ix),
          (eE[52] = U))
        : (U = eE[52])
      let iq = U,
        iU = tL && aZ,
        iH = tD && aZ,
        iB = ao > 1 && t1,
        iX = ao > 1 && !t1,
        iY = ao <= 1 || (eB ?? iB)
      eE[53] !== eV.placement
        ? ((H = eV.placement.startsWith("top")), (eE[53] = eV.placement), (eE[54] = H))
        : (H = eE[54])
      let iQ = H,
        iZ = io && aZ && iQ ? p.Zam + p.rqb : 0
      eE[55] !== e_ || eE[56] !== iY || eE[57] !== eW.length
        ? ((B =
            null == e_
              ? { backingLayoutHeight: 0, visibleLayoutHeight: 0 }
              : tF({ activityStackPresentation: e_, isExpanded: iY, notificationCount: eW.length })),
          (eE[55] = e_),
          (eE[56] = iY),
          (eE[57] = eW.length),
          (eE[58] = B))
        : (B = eE[58])
      let iJ = B,
        i0 = Math.max(0, iJ.backingLayoutHeight - iJ.visibleLayoutHeight)
      ;(eE[59] === Symbol.for("react.memo_cache_sentinel") ? ((X = []), (eE[59] = X)) : (X = eE[59]),
        eE[60] !== iJ || eE[61] !== i0
          ? ((W = { ...iJ, overhang: i0, rects: X }), (eE[60] = iJ), (eE[61] = i0), (eE[62] = W))
          : (W = eE[62]))
      let i1 = (0, tX.d)(W)
      eE[63] !== e_ ? ((z = e_ ?? {}), (eE[63] = e_), (eE[64] = z)) : (z = eE[64])
      let { items: i2, sideSpacingPx: i5 } = z,
        i3 = iJ.backingLayoutHeight
      eE[65] !== i2 || eE[66] !== iQ || eE[67] !== i3
        ? ((Y = { backingHeight: i3, isAboveMascot: iQ, items: i2, offset: 0 }),
          (eE[65] = i2),
          (eE[66] = iQ),
          (eE[67] = i3),
          (eE[68] = Y))
        : (Y = eE[68])
      let [i4, i6] = (0, f.useState)(Y),
        i7 = i4.isAboveMascot !== iQ,
        { sameHeights: i8, sameOrder: i9 } = (function (e, t) {
          if (null == e || null == t) return { sameOrder: !1, sameHeights: null == e && null == t }
          if (e.length !== t.length) return { sameOrder: !1, sameHeights: !1 }
          let a = !0
          for (let [i, n] of e.entries()) {
            if (n.itemId !== t[i].itemId) return { sameOrder: !1, sameHeights: !1 }
            n.itemHeight !== t[i].itemHeight && (a = !1)
          }
          return { sameOrder: !0, sameHeights: a }
        })(i2, i4.items)
      if (!i8 || i7) {
        let e
        eE[69] !== i1 ? ((e = i1.get()), (eE[69] = i1), (eE[70] = e)) : (e = eE[70])
        let t = e.backingLayoutHeight,
          a = i4.offset
        ;(i9 && i4.isAboveMascot && (a -= i3 - i4.backingHeight),
          i7 && (a += (i4.isAboveMascot ? 1 : -1) * (i3 - t)),
          i6({ backingHeight: i3, isAboveMascot: iQ, items: i2, offset: a }))
      }
      let ne = (0, tX.d)(0)
      ;(eE[71] !== ne || eE[72] !== iQ || eE[73] !== iJ.backingLayoutHeight
        ? ((G = (e) => {
            ne.set(iQ ? iJ.backingLayoutHeight - e.backingLayoutHeight : 0)
          }),
          (eE[71] = ne),
          (eE[72] = iQ),
          (eE[73] = iJ.backingLayoutHeight),
          (eE[74] = G))
        : (G = eE[74]),
        (0, tz.L)(i1, "change", G))
      let nt = iR.barTop
      eE[75] !== iQ ||
      eE[76] !== ir ||
      eE[77] !== eV.mascot.top ||
      eE[78] !== im.compactControlHeight ||
      eE[79] !== ik ||
      eE[80] !== nt ||
      eE[81] !== iO ||
      eE[82] !== iT ||
      eE[83] !== iy ||
      eE[84] !== iP
        ? (($ = function () {
            let e = iP.get(),
              t = iT.get(),
              a = (t + iO.get()) * (0, iF.WD)(iy.get(), im.compactControlHeight, window.devicePixelRatio)
            return iQ
              ? (e?.viewportRect.top ?? (ir ? eV.mascot.top + ik.get() : nt + t))
              : null == e
                ? nt + a
                : e.viewportRect.top + e.viewportRect.height
          }),
          (eE[75] = iQ),
          (eE[76] = ir),
          (eE[77] = eV.mascot.top),
          (eE[78] = im.compactControlHeight),
          (eE[79] = ik),
          (eE[80] = nt),
          (eE[81] = iO),
          (eE[82] = iT),
          (eE[83] = iy),
          (eE[84] = iP),
          (eE[85] = $))
        : ($ = eE[85])
      let na = $,
        ni = iQ ? iR.accessoryTop : nt + p.Zam,
        nn = eV.tray,
        no = 0,
        nr = io && aZ && null != nn
      ;(nr && (no = iQ ? ni - p.rqb - (nn.top + nn.height - iZ) : ni + p.rqb - nn.top),
        eE[86] !== ni || eE[87] !== ne || eE[88] !== iQ || eE[89] !== nr || eE[90] !== na
          ? ((K = () => (nr ? na() - ni + (iQ ? ne.get() : 0) : ne.get())),
            (eE[86] = ni),
            (eE[87] = ne),
            (eE[88] = iQ),
            (eE[89] = nr),
            (eE[90] = na),
            (eE[91] = K))
          : (K = eE[91]))
      let nl = (0, tW.G)(K),
        ns = iQ && null != e_ && aZ,
        nc = ns ? iJ.visibleLayoutHeight - iJ.backingLayoutHeight : 0
      eE[92] !== iZ || eE[93] !== aZ
        ? ((Q = { hasNotifications: aZ, offset: iZ, translation: 0 }), (eE[92] = iZ), (eE[93] = aZ), (eE[94] = Q))
        : (Q = eE[94])
      let [nu, nd] = (0, f.useState)(Q)
      ;(aZ !== nu.hasNotifications || iZ !== nu.offset) &&
        nd({
          hasNotifications: aZ,
          offset: iZ,
          translation: nu.translation + (aZ !== nu.hasNotifications ? iZ - nu.offset : 0),
        })
      let np = (nn?.left ?? eV.mascot.left) - eV.mascot.left,
        nh =
          null == nn
            ? -nu.translation
            : nn.top +
              (ns ? nn.height - iJ.backingLayoutHeight : iZ + nc) -
              eV.mascot.top -
              nu.translation -
              i4.offset +
              no
      eE[95] !== np || eE[96] !== nh
        ? ((Z = { x: np, y: nh }), (eE[95] = np), (eE[96] = nh), (eE[97] = Z))
        : (Z = eE[97])
      let nm = Z
      eE[98] !== as ? ((J = (0, aw.t)(as)), (eE[98] = as), (eE[99] = J)) : (J = eE[99])
      let nf = J,
        ng = (0, ay.K)(eV.mascot.top + nu.translation, as),
        nv = (0, ay.K)(-iZ - nc + i4.offset, as),
        ny = (0, tX.d)(nm.x),
        nw = (0, tX.d)(nm.y)
      eE[100] !== nm.x || eE[101] !== nm.y || eE[102] !== ny || eE[103] !== nw
        ? ((ee = () => {
            ;(ny.jump(nm.x), nw.jump(nm.y))
          }),
          (eE[100] = nm.x),
          (eE[101] = nm.y),
          (eE[102] = ny),
          (eE[103] = nw),
          (eE[104] = ee))
        : (ee = eE[104])
      let nC = (0, f.useEffectEvent)(ee)
      ;(eE[105] !== tN || eE[106] !== nC
        ? ((et = () => {
            tN || nC()
          }),
          (eE[105] = tN),
          (eE[106] = nC),
          (eE[107] = et))
        : (et = eE[107]),
        eE[108] !== nm.x || eE[109] !== nm.y || eE[110] !== tN
          ? ((ea = [tN, nm.x, nm.y]), (eE[108] = nm.x), (eE[109] = nm.y), (eE[110] = tN), (eE[111] = ea))
          : (ea = eE[111]),
        (0, f.useLayoutEffect)(et, ea),
        eE[112] !== iQ ||
        eE[113] !== nl ||
        eE[114] !== i1 ||
        eE[115] !== nw ||
        eE[116] !== iH ||
        eE[117] !== ir ||
        eE[118] !== eV ||
        eE[119] !== as ||
        eE[120] !== nv ||
        eE[121] !== ik ||
        eE[122] !== nt ||
        eE[123] !== iO ||
        eE[124] !== iT ||
        eE[125] !== iu ||
        eE[126] !== ng
          ? ((ei = () => {
              if (!iu) return null
              let e = (0, p.MkO)(eV, ir),
                t = nt + iT.get(),
                a = ir ? Math.min(eV.mascot.top + ik.get(), t) : t,
                i = Math.max(e.top + e.height, t + iO.get())
              if (iH && null != eV.tray) {
                let e = ng + (0, ay.K)(nw.get(), as) + nv + (0, ay.K)(nl.get(), as),
                  { visibleLayoutHeight: t, overhang: n } = i1.get()
                ;((a = Math.min(a, e - (iQ ? n : 0))), (i = Math.max(i, e + t + (iQ ? 0 : n))))
              }
              return { ...e, top: a, height: i - a }
            }),
            (eE[112] = iQ),
            (eE[113] = nl),
            (eE[114] = i1),
            (eE[115] = nw),
            (eE[116] = iH),
            (eE[117] = ir),
            (eE[118] = eV),
            (eE[119] = as),
            (eE[120] = nv),
            (eE[121] = ik),
            (eE[122] = nt),
            (eE[123] = iO),
            (eE[124] = iT),
            (eE[125] = iu),
            (eE[126] = ng),
            (eE[127] = ei))
          : (ei = eE[127]))
      let nb = (0, tW.G)(ei),
        nM = null == nn ? void 0 : Math.max(0, nn.height),
        nE = tL ? eZ : tu
      ;(eE[128] !== tL ||
      eE[129] !== aZ ||
      eE[130] !== al ||
      eE[131] !== iB ||
      eE[132] !== eV.placement ||
      eE[133] !== t3 ||
      eE[134] !== eW ||
      eE[135] !== aN ||
      eE[136] !== nE
        ? ((en = (function () {
            if (t3 && aZ && null != nE)
              return tL
                ? {
                    ariaLabel: iB
                      ? al.formatMessage({
                          id: "avatarOverlay.collapseNotificationStack",
                          defaultMessage: "Collapse activity stack",
                        })
                      : al.formatMessage({ id: "avatarOverlay.hideActivity", defaultMessage: "Hide activity" }),
                    backgroundColor: "transparent",
                    content: (0, i.jsx)(t0.A, {
                      className: (0, tH.A)("icon-sm", eV.placement.startsWith("bottom") && "rotate-180"),
                    }),
                    foregroundColor: "currentColor",
                    isGlassy: !0,
                    isIconOnly: !0,
                    onClick: nE,
                  }
                : {
                    ariaLabel: al.formatMessage(
                      {
                        id: "avatarOverlay.showActivity",
                        defaultMessage: "Show activity, {count, plural, one {# item} other {# items}}",
                      },
                      { count: eW.length },
                    ),
                    backgroundColor: aN.badgeBackgroundColor,
                    content: eW.length,
                    foregroundColor: aN.badgeForegroundColor,
                    isGlassy: !0,
                    nativeTint: (0, p.F0r)(!0, eW),
                    onClick: nE,
                  }
          })()),
          (eE[128] = tL),
          (eE[129] = aZ),
          (eE[130] = al),
          (eE[131] = iB),
          (eE[132] = eV.placement),
          (eE[133] = t3),
          (eE[134] = eW),
          (eE[135] = aN),
          (eE[136] = nE),
          (eE[137] = en))
        : (en = eE[137]),
        eE[138] !== eT ||
        eE[139] !== al ||
        eE[140] !== eV.mascot.height ||
        eE[141] !== eV.mascot.width ||
        eE[142] !== iq ||
        eE[143] !== eq ||
        eE[144] !== iE ||
        eE[145] !== en ||
        eE[146] !== eP ||
        eE[147] !== tk ||
        eE[148] !== aN ||
        eE[149] !== iL ||
        eE[150] !== io
          ? ((eo =
              null == eT || "quick-chat" === tk
                ? null
                : (0, i.jsx)(tZ.r, {
                    ariaLabel: al.formatMessage(iz.mascotLabel, { petName: eT.displayName }),
                    animationPaused: eP,
                    directionalRunHeading: eq,
                    lookFrame: iq,
                    notificationBadge: io || iL ? void 0 : en,
                    source: (0, N.aN)(eT),
                    state: aN.mascotState,
                    style: { ...(0, tV.cv)(eV.mascot.width), height: eV.mascot.height },
                    transientState: iE,
                  })),
            (eE[138] = eT),
            (eE[139] = al),
            (eE[140] = eV.mascot.height),
            (eE[141] = eV.mascot.width),
            (eE[142] = iq),
            (eE[143] = eq),
            (eE[144] = iE),
            (eE[145] = en),
            (eE[146] = eP),
            (eE[147] = tk),
            (eE[148] = aN),
            (eE[149] = iL),
            (eE[150] = io),
            (eE[151] = eo))
          : (eo = eE[151]))
      let nx = eo,
        nA = null
      if (null != a4) {
        let e
        ;(eE[152] !== al || eE[153] !== a4
          ? ((e = (0, av.y)(al, a4)), (eE[152] = al), (eE[153] = a4), (eE[154] = e))
          : (e = eE[154]),
          (nA = (0, i.jsx)(am, {
            className: "absolute z-30 -translate-x-1/2",
            screenEdgeFallback: {
              belowAnchorTop: iN.top,
              mascotTop: eV.mascot.top,
              occupiedBounds: nb,
              visibleBounds: eV.visibleBounds,
            },
            style: { left: iN.left, maxWidth: (0, ae.Q3)({ anchor: iN, visibleBounds: a_ }), top: iN.top },
            text: e,
            tone: "danger",
          })))
      } else if (!io && is && null != tP) {
        let e,
          t = null == a7 && "invisible"
        ;(eE[155] !== t
          ? ((e = (0, tH.A)("pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-1/2", t)),
            (eE[155] = t),
            (eE[156] = e))
          : (e = eE[156]),
          (nA = (0, i.jsx)("div", {
            "aria-hidden": null == a7,
            className: e,
            style: (0, ae.J1)({ mascot: iM, orbScale: iC }),
            children: (0, i.jsx)(am, {
              style: { maxWidth: (0, ae.kn)({ mascot: iM, visibleBounds: a_ }) },
              text: a7 ?? "\xa0",
            }),
          })))
      }
      ;(eE[157] !== ak ||
      eE[158] !== ih ||
      eE[159] !== eT ||
      eE[160] !== nx ||
      eE[161] !== ek ||
      eE[162] !== a0 ||
      eE[163] !== ic ||
      eE[164] !== t5 ||
      eE[165] !== aZ ||
      eE[166] !== ii ||
      eE[167] !== eV ||
      eE[168] !== ej ||
      eE[169] !== en ||
      eE[170] !== tc ||
      eE[171] !== eJ ||
      eE[172] !== e0 ||
      eE[173] !== e1 ||
      eE[174] !== e2 ||
      eE[175] !== e5 ||
      eE[176] !== e3 ||
      eE[177] !== V ||
      eE[178] !== im ||
      eE[179] !== ik ||
      eE[180] !== iP ||
      eE[181] !== ib ||
      eE[182] !== a1 ||
      eE[183] !== a4 ||
      eE[184] !== iL ||
      eE[185] !== id ||
      eE[186] !== is ||
      eE[187] !== a8 ||
      eE[188] !== io ||
      eE[189] !== aJ.activity ||
      eE[190] !== aJ.handoff ||
      eE[191] !== aJ.microphoneMuted ||
      eE[192] !== aJ.muted ||
      eE[193] !== aJ.onStart ||
      eE[194] !== aJ.onStop ||
      eE[195] !== aJ.onToggleMicrophoneMute ||
      eE[196] !== aJ.onToggleMute ||
      eE[197] !== aJ.presentationAnchorRef ||
      eE[198] !== aJ.usesPresentationFadeTransition ||
      eE[199] !== iw ||
      eE[200] !== iC
        ? ((er =
            ii || null == eT
              ? null
              : (0, i.jsxs)(tY.P.div, {
                  className: (0, tH.A)(
                    "group absolute cursor-grab active:cursor-grabbing",
                    ic && "pointer-events-none",
                  ),
                  style: {
                    height: eV.mascot.height,
                    left: eV.mascot.left,
                    top: eV.mascot.top,
                    width: eV.mascot.width,
                    y: ik,
                  },
                  onLostPointerCapture: eJ,
                  onPointerCancel: e0,
                  onPointerDown: e1,
                  onPointerMove: e2,
                  onPointerUp: e5,
                  children: [
                    (0, i.jsx)("div", {
                      "aria-hidden": "true",
                      className: "codex-avatar-button pointer-events-none invisible absolute top-0 left-0",
                      "data-avatar-overlay-size": "mascot",
                      inert: !0,
                      style: ej,
                    }),
                    (0, i.jsx)(tJ.t, {
                      items: ek,
                      children: (0, i.jsx)("div", {
                        "data-avatar-overlay-hit-region": ic ? void 0 : "mascot",
                        className: "h-full w-full",
                        onPointerEnter: () => {
                          e3?.(!0)
                        },
                        onPointerLeave: () => {
                          e3?.(!1)
                        },
                        children: (0, i.jsxs)(ag.P, {
                          className: "relative size-full",
                          handoff: aJ.handoff ?? null,
                          surface: "global-overlay",
                          usesFadeTransition: aJ.usesPresentationFadeTransition ?? !1,
                          children: [
                            (0, i.jsx)(tG.x, {
                              reducedMotion: "never",
                              children: (0, i.jsxs)(i.Fragment, {
                                children: [
                                  !io && (is || !0 === a0)
                                    ? (0, i.jsx)(
                                        aX,
                                        {
                                          geometry: iP,
                                          layout: eV,
                                          children: (0, i.jsx)(tY.P.div, {
                                            animate: {
                                              ...(is ? { opacity: 1, scale: iC } : { opacity: 0, scale: 0.45 * iC }),
                                              x: iw.offsetX,
                                              y: iw.offsetY,
                                            },
                                            className: "absolute inset-0",
                                            initial: !1,
                                            transition: iW,
                                            children: (0, i.jsx)(af.P, {
                                              glowEnabled: t5,
                                              placement: "center",
                                              presentationAnchorRef: aJ.presentationAnchorRef,
                                              phase: a1,
                                              voiceActivity: aJ.activity ?? "idle",
                                            }),
                                          }),
                                        },
                                        "voice-orb",
                                      )
                                    : null,
                                  null != nx && (id || (a8 && is))
                                    ? (0, i.jsx)(
                                        tY.P.div,
                                        {
                                          ...(id
                                            ? {
                                                "aria-hidden": void 0,
                                                animate: { opacity: 1, scale: 1 },
                                                className: "absolute inset-0",
                                                inert: !1,
                                              }
                                            : {
                                                "aria-hidden": !0,
                                                animate: { opacity: 0, scale: 0.62 },
                                                className: "absolute inset-0 pointer-events-none",
                                                inert: !0,
                                              }),
                                          initial: !1,
                                          transition: tQ.iN,
                                          children: nx,
                                        },
                                        "pet",
                                      )
                                    : null,
                                ],
                              }),
                            }),
                            io
                              ? null
                              : (0, i.jsx)(tY.P.div, {
                                  animate: {
                                    "--pet-glass-spacing": ih
                                      ? [`${im.expandingGlassSpacing}px`, `${im.hoverGlassSpacing}px`]
                                      : `${im.compactGlassSpacing}px`,
                                  },
                                  ...ak,
                                  className: (0, tH.A)("petControls-iAgTUj", ak.className),
                                  initial: !1,
                                  transition: { duration: im.glassMergeDurationMs / 1e3, ease: [0.6, 0, 1, 1] },
                                  children: (0, i.jsx)(tG.x, {
                                    reducedMotion: "never",
                                    children: (0, i.jsx)(ar, {
                                      arePetControlsExpanded: ih,
                                      areControlsVisible: !ic,
                                      areVoiceActionsHidden: ic,
                                      canStart: a0,
                                      errorMessage: a4,
                                      isRealtimeVoiceSurfaceVisible: is,
                                      isMicrophoneMuted: aJ.microphoneMuted ?? !1,
                                      isMuted: aJ.muted ?? !1,
                                      onAnimationFrame: tc,
                                      phase: a1,
                                      placement: eV.placement,
                                      mascot: eV.mascot,
                                      petControlsAppearance: im,
                                      showsNotificationBadge: aZ,
                                      onStart: aJ.onStart,
                                      onStop: aJ.onStop,
                                      onToggleMicrophoneMute: aJ.onToggleMicrophoneMute,
                                      onToggleMute: aJ.onToggleMute,
                                      children: (0, i.jsx)(t$.N, {
                                        initial: !1,
                                        children:
                                          iL && null != en
                                            ? (0, i.jsx)(
                                                tZ.h,
                                                {
                                                  animatesExit: !0,
                                                  ignoresReducedMotion: !0,
                                                  isContentVisible: ih,
                                                  notificationBadge: en,
                                                  nativeCornerRadius: V.cornerRadius,
                                                  onAnimationFrame: tc,
                                                  contentVisibilityAnimation: {
                                                    hiddenBlurRadiusPx: im.contentHiddenBlurRadiusPx,
                                                    hiddenScale: im.contentHiddenScale,
                                                    revealTransition: tQ.z1,
                                                  },
                                                  presentationPosition:
                                                    null == ib
                                                      ? void 0
                                                      : {
                                                          height: V.height,
                                                          left: `calc(50% + ${ib.x - V.width / 2}px)`,
                                                          top: `calc(100% + ${ib.y - eV.mascot.height}px)`,
                                                          width: V.width,
                                                        },
                                                },
                                                "mascot-badge",
                                              )
                                            : null,
                                      }),
                                    }),
                                  }),
                                }),
                          ],
                        }),
                      }),
                    }),
                  ],
                })),
          (eE[157] = ak),
          (eE[158] = ih),
          (eE[159] = eT),
          (eE[160] = nx),
          (eE[161] = ek),
          (eE[162] = a0),
          (eE[163] = ic),
          (eE[164] = t5),
          (eE[165] = aZ),
          (eE[166] = ii),
          (eE[167] = eV),
          (eE[168] = ej),
          (eE[169] = en),
          (eE[170] = tc),
          (eE[171] = eJ),
          (eE[172] = e0),
          (eE[173] = e1),
          (eE[174] = e2),
          (eE[175] = e5),
          (eE[176] = e3),
          (eE[177] = V),
          (eE[178] = im),
          (eE[179] = ik),
          (eE[180] = iP),
          (eE[181] = ib),
          (eE[182] = a1),
          (eE[183] = a4),
          (eE[184] = iL),
          (eE[185] = id),
          (eE[186] = is),
          (eE[187] = a8),
          (eE[188] = io),
          (eE[189] = aJ.activity),
          (eE[190] = aJ.handoff),
          (eE[191] = aJ.microphoneMuted),
          (eE[192] = aJ.muted),
          (eE[193] = aJ.onStart),
          (eE[194] = aJ.onStop),
          (eE[195] = aJ.onToggleMicrophoneMute),
          (eE[196] = aJ.onToggleMute),
          (eE[197] = aJ.presentationAnchorRef),
          (eE[198] = aJ.usesPresentationFadeTransition),
          (eE[199] = iw),
          (eE[200] = iC),
          (eE[201] = er))
        : (er = eE[201]),
        eE[202] !== a7 || eE[203] !== io
          ? ((el = io
              ? { presentation: "quick-chat", statusText: a7 }
              : { presentation: "voice-orb", statusText: null }),
            (eE[202] = a7),
            (eE[203] = io),
            (eE[204] = el))
          : (el = eE[204]))
      let nI = el,
        nS = il || void 0,
        n_ = il && "invisible",
        nR = tq && "-outline-offset-2 outline-2 outline-[#ff0000]"
      eE[205] !== n_ || eE[206] !== nR
        ? ((es = (0, tH.A)("relative h-screen w-screen bg-transparent", "overflow-hidden", n_, nR)),
          (eE[205] = n_),
          (eE[206] = nR),
          (eE[207] = es))
        : (es = eE[207])
      let nO = tq || void 0
      eE[208] !== eA || eE[209] !== an
        ? ((ec = (0, i.jsx)(ij, { host: eA, input: an })), (eE[208] = eA), (eE[209] = an), (eE[210] = ec))
        : (ec = eE[210])
      let nT = iu
        ? (0, i.jsx)(tJ.t, {
            items: ek,
            children: (0, i.jsxs)("div", {
              className: "contents",
              children: [
                ir
                  ? null
                  : (0, i.jsx)("div", {
                      "aria-hidden": "true",
                      className: "codex-avatar-button pointer-events-none invisible absolute h-10",
                      "data-avatar-overlay-size": "mascot",
                      inert: !0,
                      style: { ...ej, left: eV.mascot.left, top: eV.mascot.top },
                    }),
                (0, i.jsx)(iV.l, {
                  animatesPresentation: tN,
                  ...iA,
                  getAttachmentActions: tp,
                  areActivityPillsVisible: tL,
                  areControlsVisible: t4,
                  canStash: void 0 !== tC && tC,
                  canStartVoice: a0,
                  draft: i_.draft,
                  hasNotifications: aZ,
                  isExpanded: t8,
                  isSending: ad.isSending,
                  isEditorActive: t9,
                  focusRequested: void 0 !== t_ && t_,
                  compositionDeferral: aa,
                  isMinimized: iv,
                  isVoiceSelected: void 0 !== tO && tO,
                  layout: eV,
                  stashAppearance: tA,
                  notificationBadge: en,
                  realtimeVoiceSurface: tP,
                  stashedAttentionPill: (function () {
                    if (null == aj) return null
                    let { notification: e, copy: t, status: a } = aj
                    return (0, i.jsx)(
                      aH,
                      {
                        animation: tI,
                        compactContent: (0, i.jsx)("span", {
                          "aria-label": t.statusIconAriaLabel ?? al.formatMessage(a.labelMessage),
                          className: "flex size-full items-center justify-center",
                          role: "img",
                          children: (function (e, t) {
                            if (t) return (0, i.jsx)(at.I, { asset: aA, className: "relative text-warning" })
                            switch (e.iconType) {
                              case "clock":
                                return (0, i.jsx)(at.I, { asset: aM, className: "relative text-warning" })
                              case "warning":
                                return (0, i.jsx)(at.I, { asset: aE, className: "relative text-danger" })
                              case "check-circle":
                                return (0, i.jsx)("span", {
                                  className:
                                    "flex size-8 items-center justify-center rounded-full bg-[light-dark(var(--green-50),var(--green-900))] text-[color:light-dark(var(--green-400),var(--green-300))]",
                                  children: (0, i.jsx)(at.I, { asset: ab.n }),
                                })
                              case "spinner":
                                return aI(e)
                            }
                          })(a, e.waitingRequest?.kind === "question"),
                        }),
                        expandsUpward: iQ,
                        isReplyOpen: eY?.notificationId === e.id && eY.turnKey === e.turnKey,
                        expandedWidth: e_?.viewportRect.width ?? p.pFD,
                        nativeSurfaceId: `activity-stashed-attention-${e.id}`,
                        overflowContent:
                          null == e7
                            ? null
                            : (0, i.jsx)(aT, {
                                ariaLabel: t.dismissNotificationAriaLabel,
                                onClick: () => {
                                  e7(e)
                                },
                              }),
                        tabEdge: aj.edge,
                        children: (0, i.jsx)(ig, {
                          activitySwipeInput: an,
                          swipeVisibleRight: ai,
                          animatesCssEntry: !1,
                          canExpandActivityStack: !1,
                          copy: t,
                          isExpanded: !1,
                          isNotificationStackCollapsed: !1,
                          isStackedBehindPrimary: !1,
                          nativeSurfaceId: `activity-stashed-attention-expanded-${e.id}`,
                          notification: e,
                          notificationFollowUp: eY,
                          publishesLayoutMeasurement: !1,
                          publishesFollowUpVisibility: !1,
                          prominence: "primary",
                          rendersMaterial: !1,
                          sideSpacingPx: i5,
                          ...aQ,
                        }),
                      },
                      aR(e),
                    )
                  })(),
                  ...(ir && { petAccessory: er, onCaretPointChange: aG }),
                  onDragPointerCancel: e0,
                  onDragPointerDown: e1,
                  onDragPointerMove: e2,
                  onDragPointerUp: e5,
                  onDraftChange: tn,
                  onEditorExtraHeightChange: aK,
                  onFocusChange: ta,
                  onGeometryAnimationFrame: tc,
                  onLostDragPointerCapture: eJ,
                  onOpen: ti,
                  onRemoveAppshots: to,
                  onStartVoice: aJ.onStart,
                  onSubmit: ts,
                  onToggleActivity: nE,
                  onVoiceSelectionChange: tr,
                  presentedComposerHeight: iO,
                  presentedComposerTop: iT,
                  presentedExpansion: iy,
                  children:
                    null != tl && tL
                      ? t6.map((e) => {
                          let t = eW.findIndex((t) => {
                              let { id: a } = t
                              return a === e.notificationId
                            }),
                            a = eW[t]
                          return null == a
                            ? null
                            : (0, i.jsx)(
                                aD,
                                {
                                  flight: e,
                                  onStackCovered: (e) => ap("stackCoveredFlightIds", e),
                                  onComplete: tl,
                                  onSourceReleased: (e) => ap("sourceReleasedFlightIds", e),
                                  onGeometryAnimationFrame: tc,
                                  children: (n) => {
                                    let {
                                      height: o,
                                      contentX: r,
                                      contentY: l,
                                      subtitleOpacity: s,
                                      titleFontWeight: c,
                                      appshots: u,
                                    } = n
                                    return (0, i.jsx)(ig, {
                                      activitySwipeInput: an,
                                      swipeVisibleRight: ai,
                                      animatesCssEntry: !1,
                                      canExpandActivityStack: !1,
                                      presentedHeight: o,
                                      contentX: r,
                                      contentY: l,
                                      subtitleOpacity: s,
                                      titleFontWeight: c,
                                      attachmentContent: u,
                                      copy: eS?.[t],
                                      retainsForeground: ad.tray.retainedForegroundNotificationIds.includes(
                                        e.notificationId,
                                      ),
                                      isForegroundCoveredByFlight: ad.tray.coveredForegroundNotificationIds.includes(
                                        e.notificationId,
                                      ),
                                      hidesMaterialForHiddenStart: ad.tray.hiddenStartCoveredNotificationIds.includes(
                                        e.notificationId,
                                      ),
                                      isExpanded: !1,
                                      isNotificationStackCollapsed: !1,
                                      isStackedBehindPrimary: t > 0 && !iB,
                                      nativeSurfaceId: `activity-quick-chat-flight-${e.notificationId}`,
                                      notification: a,
                                      publishesLayoutMeasurement: !1,
                                      publishesFollowUpVisibility: !1,
                                      prominence: "primary",
                                      sideSpacingPx: i5,
                                    })
                                  },
                                },
                                e.notificationId,
                              )
                        })
                      : null,
                }),
              ],
            }),
          })
        : null
      eE[211] !== ak ||
      eE[212] !== nI ||
      eE[213] !== iH ||
      eE[214] !== eV ||
      eE[215] !== ah ||
      eE[216] !== iR.captionMascot ||
      eE[217] !== iR.voiceRow ||
      eE[218] !== iP ||
      eE[219] !== a6 ||
      eE[220] !== nn ||
      eE[221] !== io
        ? ((eu =
            null != a6 || null != nI.statusText
              ? (0, i.jsx)("div", {
                  ...ak,
                  children: (0, i.jsx)(az, {
                    anchorRect: io && iH ? (nn ?? iR.voiceRow) : iR.voiceRow,
                    hasActivityPills: iH,
                    layout: { ...eV, mascot: iR.captionMascot },
                    presentedGeometry: iP,
                    prefersReducedMotion: !!ah,
                    presentation: nI.presentation,
                    statusText: nI.statusText,
                    text: a6 ?? "",
                  }),
                })
              : null),
          (eE[211] = ak),
          (eE[212] = nI),
          (eE[213] = iH),
          (eE[214] = eV),
          (eE[215] = ah),
          (eE[216] = iR.captionMascot),
          (eE[217] = iR.voiceRow),
          (eE[218] = iP),
          (eE[219] = a6),
          (eE[220] = nn),
          (eE[221] = io),
          (eE[222] = eu))
        : (eu = eE[222])
      let nk = iU ? "cursor-interaction" : "pointer-events-none"
      eE[223] !== ak.className || eE[224] !== nk
        ? ((ed = (0, tH.A)("absolute text-sm text-default", ak.className, nk)),
          (eE[223] = ak.className),
          (eE[224] = nk),
          (eE[225] = ed))
        : (ed = eE[225])
      let nP = nn?.height
      eE[226] !== eV.mascot.left || eE[227] !== as
        ? ((ep = (0, ay.K)(eV.mascot.left, as)), (eE[226] = eV.mascot.left), (eE[227] = as), (eE[228] = ep))
        : (ep = eE[228])
      let nN = null == nn ? "hidden" : void 0,
        nL = nn?.width
      ;(eE[229] !== ny ||
      eE[230] !== nw ||
      eE[231] !== nP ||
      eE[232] !== ep ||
      eE[233] !== nN ||
      eE[234] !== nL ||
      eE[235] !== ng
        ? ((eh = { height: nP, left: ep, top: ng, visibility: nN, width: nL, x: ny, y: nw }),
          (eE[229] = ny),
          (eE[230] = nw),
          (eE[231] = nP),
          (eE[232] = ep),
          (eE[233] = nN),
          (eE[234] = nL),
          (eE[235] = ng),
          (eE[236] = eh))
        : (eh = eE[236]),
        eE[237] !== aC
          ? ((em = aC
              ? { damping: p.IYj.damping, mass: p.IYj.mass, stiffness: p.IYj.stiffness, type: "spring" }
              : { duration: 0 }),
            (eE[237] = aC),
            (eE[238] = em))
          : (em = eE[238]))
      let nD = iB && null == e_ && "overflow-y-clip"
      eE[239] !== nD ? ((ef = (0, tH.A)("relative w-max", aP, nD)), (eE[239] = nD), (eE[240] = ef)) : (ef = eE[240])
      let nF = iU && aO ? "notification-tray" : void 0
      ;(eE[241] !== nl || eE[242] !== nv || eE[243] !== nM
        ? ((eg = { maxHeight: nM, top: nv, y: nl }), (eE[241] = nl), (eE[242] = nv), (eE[243] = nM), (eE[244] = eg))
        : (eg = eE[244]),
        eE[245] === Symbol.for("react.memo_cache_sentinel")
          ? ((ev = (0, i.jsx)("div", {
              className: "h-0 overflow-hidden",
              "data-avatar-overlay-size": "notification-tray-header",
            })),
            (eE[245] = ev))
          : (ev = eE[245]))
      let nV = null != nn,
        nq = 1 === ao || t1 ? e7 : void 0
      ;(eE[246] !== eS ||
      eE[247] !== iQ ||
      eE[248] !== i1 ||
      eE[249] !== e_ ||
      eE[250] !== an ||
      eE[251] !== aC ||
      eE[252] !== tL ||
      eE[253] !== tj ||
      eE[254] !== ad.tray ||
      eE[255] !== iX ||
      eE[256] !== iY ||
      eE[257] !== iB ||
      eE[258] !== aQ ||
      eE[259] !== eY ||
      eE[260] !== eW ||
      eE[261] !== eK ||
      eE[262] !== e$ ||
      eE[263] !== tc ||
      eE[264] !== e6 ||
      eE[265] !== ai ||
      eE[266] !== nV ||
      eE[267] !== nq ||
      eE[268] !== nM
        ? ((ey = (0, i.jsx)(iD, {
            animatesActivityLayout: aC,
            activitySwipeInput: an,
            swipeVisibleRight: ai,
            activityCopies: eS,
            activityStackPresentation: e_,
            presentedGeometry: i1,
            ...ad.tray,
            areActivityPillsLaidOut: nV,
            areActivityPillsVisible: tL,
            isNotificationStackCollapsed: iX,
            isNotificationTrayExpanded: iY,
            isNotificationTrayVisiblyExpanded: iB,
            isTrayAboveMascot: iQ,
            notifications: eW,
            notificationFollowUp: eY,
            expandedNotificationIds: tj,
            onActivityStackScroll: e$,
            onActivityPillsHidden: eK,
            ...aQ,
            trayMaxHeight: nM,
            onDismissNotification: nq,
            onNotificationExpansionChange: e6,
            onGeometryAnimationFrame: tc,
          })),
          (eE[246] = eS),
          (eE[247] = iQ),
          (eE[248] = i1),
          (eE[249] = e_),
          (eE[250] = an),
          (eE[251] = aC),
          (eE[252] = tL),
          (eE[253] = tj),
          (eE[254] = ad.tray),
          (eE[255] = iX),
          (eE[256] = iY),
          (eE[257] = iB),
          (eE[258] = aQ),
          (eE[259] = eY),
          (eE[260] = eW),
          (eE[261] = eK),
          (eE[262] = e$),
          (eE[263] = tc),
          (eE[264] = e6),
          (eE[265] = ai),
          (eE[266] = nV),
          (eE[267] = nq),
          (eE[268] = nM),
          (eE[269] = ey))
        : (ey = eE[269]),
        eE[270] !== nf || eE[271] !== ef || eE[272] !== nF || eE[273] !== eg || eE[274] !== ey
          ? ((ew = (0, i.jsxs)(tY.P.div, {
              transformTemplate: nf,
              className: ef,
              "data-avatar-overlay-hit-region": nF,
              "data-avatar-overlay-size": "notification-tray",
              style: eg,
              children: [ev, ey],
            })),
            (eE[270] = nf),
            (eE[271] = ef),
            (eE[272] = nF),
            (eE[273] = eg),
            (eE[274] = ey),
            (eE[275] = ew))
          : (ew = eE[275]),
        eE[276] !== ak ||
        eE[277] !== nm ||
        eE[278] !== nf ||
        eE[279] !== tc ||
        eE[280] !== ed ||
        eE[281] !== eh ||
        eE[282] !== em ||
        eE[283] !== ew
          ? ((eC = (0, i.jsx)(tY.P.div, {
              animate: nm,
              transformTemplate: nf,
              ...ak,
              className: ed,
              initial: !1,
              style: eh,
              transition: em,
              onUpdate: tc,
              children: ew,
            })),
            (eE[276] = ak),
            (eE[277] = nm),
            (eE[278] = nf),
            (eE[279] = tc),
            (eE[280] = ed),
            (eE[281] = eh),
            (eE[282] = em),
            (eE[283] = ew),
            (eE[284] = eC))
          : (eC = eE[284]))
      let nj = iu ? null : er
      return (
        eE[285] !== iK ||
        eE[286] !== eD ||
        eE[287] !== nA ||
        eE[288] !== nT ||
        eE[289] !== eu ||
        eE[290] !== eC ||
        eE[291] !== nj
          ? ((eb = (0, i.jsxs)(iK, { ref: eD, children: [nT, eu, eC, nA, nj] })),
            (eE[285] = iK),
            (eE[286] = eD),
            (eE[287] = nA),
            (eE[288] = nT),
            (eE[289] = eu),
            (eE[290] = eC),
            (eE[291] = nj),
            (eE[292] = eb))
          : (eb = eE[292]),
        eE[293] !== il || eE[294] !== nS || eE[295] !== es || eE[296] !== nO || eE[297] !== ec || eE[298] !== eb
          ? ((eM = (0, i.jsxs)("main", {
              "aria-hidden": nS,
              className: es,
              "data-avatar-overlay-debug-window-border": nO,
              inert: il,
              children: [ec, eb],
            })),
            (eE[293] = il),
            (eE[294] = nS),
            (eE[295] = es),
            (eE[296] = nO),
            (eE[297] = ec),
            (eE[298] = eb),
            (eE[299] = eM))
          : (eM = eE[299]),
        eM
      )
    }
    function iG() {
      return { sourceReleasedFlightIds: new Set(), stackCoveredFlightIds: new Set() }
    }
    function i$() {
      return new iq()
    }
    function iK(e) {
      let t,
        a,
        o = (0, n.c)(5),
        { ref: r, children: l } = e
      return (
        o[0] !== l
          ? ((t = (0, i.jsx)("div", {
              className: "pointer-events-none relative h-full w-full",
              "data-avatar-overlay-content-frame": "true",
              children: (0, i.jsx)("div", { className: "pointer-events-auto contents", children: l }),
            })),
            (o[0] = l),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== r || o[3] !== t
          ? ((a = (0, i.jsx)("section", { ref: r, className: "relative h-full w-full", children: t })),
            (o[2] = r),
            (o[3] = t),
            (o[4] = a))
          : (a = o[4]),
        a
      )
    }
    function iQ(e) {
      let t,
        a,
        o,
        r,
        l,
        s = (0, n.c)(14),
        {
          frameProps: c,
          presentation: u,
          onLayoutApplied: d,
          onQuickChatFocusCompleted: p,
          quickChatFocusPreparation: h,
          runtimeId: m,
        } = e,
        { layout$: g } = (0, eH.uO)(tj, m),
        v = (0, eH.Ul)(g),
        y = ex.appServices.avatarOverlay,
        w = (0, f.useEffectEvent)(d),
        C = (0, f.useEffectEvent)(p)
      return (
        s[0] !== w
          ? ((t = () => {
              w()
            }),
            (s[0] = w),
            (s[1] = t))
          : (t = s[1]),
        s[2] !== v ? ((a = [v]), (s[2] = v), (s[3] = a)) : (a = s[3]),
        (0, f.useLayoutEffect)(t, a),
        s[4] !== C || s[5] !== h
          ? ((o = () => {
              if (null == y || h?.layoutRevision == null) return
              let { requestId: e, layoutRevision: t } = h,
                a = window.requestAnimationFrame(() => {
                  a = window.requestAnimationFrame(() => {
                    y.completeQuickChatFocus(e, t)
                      .then((t) => {
                        t && C(e)
                      })
                      .catch(iZ)
                  })
                })
              return () => {
                window.cancelAnimationFrame(a)
              }
            }),
            (s[4] = C),
            (s[5] = h),
            (s[6] = o))
          : (o = s[6]),
        s[7] !== v || s[8] !== h ? ((r = [y, v, h]), (s[7] = v), (s[8] = h), (s[9] = r)) : (r = s[9]),
        (0, f.useLayoutEffect)(o, r),
        s[10] !== c || s[11] !== v || s[12] !== u
          ? ((l = null == u ? (0, i.jsx)(iY, { ...c, layout: v }) : u.renderFrame({ ...c, layout: v })),
            (s[10] = c),
            (s[11] = v),
            (s[12] = u),
            (s[13] = l))
          : (l = s[13]),
        l
      )
    }
    function iZ(e) {
      eT.v.warning("Failed to finish Quick Chat focus", { safe: {}, sensitive: { error: e } })
    }
    var iJ = a("l00C"),
      i0 = a("rljs"),
      i1 = a("rk7m"),
      i2 = a("RU3e"),
      i5 = a("L2Eu"),
      i3 = a("kx7U"),
      i4 = a("QLtS")
    let i6 = (0, eH.vU)(eA.u, (e, { get: t, scope: a }) => {
        let i = t(i0.y2, e),
          n = t(i0.LH, e)
        return {
          queryKey: ["avatar-overlay-recent-threads", e],
          enabled:
            null != t(iJ.u$, e) &&
            "live" === t(i1.l) &&
            (t(i4.k) || !0 === t(i2.$O)) &&
            (e === G.fI || "connected" === i || n?.code === "login-required"),
          staleTime: 0,
          queryFn: async () => (await (0, b.V)(a, e).refreshRecentConversations(), null),
        }
      }),
      i7 = (0, eH.un)(eA.u, ({ get: e }) => {
        let t = e(i4.k) || !0 === e(i2.$O),
          a = e(i3.u8)
        return e(E.Dj).flatMap((i) =>
          (i === G.fI || a?.some((t) => t.hostId === i && (t.autoConnect || "connected" === e(i0.y2, i)))) &&
          (e(i6, i), t)
            ? e(E.dl, i).flatMap((t) => {
                let a = e(i8, { hostId: i, threadId: t })
                return null == a ? [] : [a]
              })
            : [],
        )
      }),
      i8 = (0, eH.i1)(eA.u, (e, { get: t }) => {
        let a = t(E.ok, e)
        if (null == a || (0, e9.I3)(a.summary)) return null
        let i = t(a3.M, e),
          n = i?.at(-1),
          o = null == n ? null : t(a3.Ko, n),
          r =
            null == n
              ? []
              : (t(a3.hm, n) ?? []).flatMap((e) => {
                  let a = t(a3.mz, { ...n, itemId: e })
                  return null == a ? [] : [a]
                })
        return {
          state: a,
          latestTurn: null == o ? null : { ...o, items: r },
          turnCount: i?.length ?? 0,
          title: (0, i5.Lm)({ id: e.threadId, title: t(E.HX, e), fallbackSearchTitle: t(E.js, e), turns: null }),
          collaborationMode: t(E.PZ, e),
          pendingTurns: a.requests.length > 0 || null != a.pendingRequest ? t(a3.J7, e) : null,
        }
      })
    var i9 = a("FIph")
    function ne(e) {
      let t = e.getBoundingClientRect(),
        a = Math.max(0, t.left),
        i = Math.max(0, t.top),
        n = Math.min(window.innerWidth, t.right),
        o = Math.min(window.innerHeight, t.bottom)
      for (let t of (0, i9.v9)(e)) {
        if (!(t instanceof HTMLElement)) continue
        let e = window.getComputedStyle(t),
          r = t.getBoundingClientRect(),
          l = t.offsetWidth ? r.width / t.offsetWidth : 1,
          s = t.offsetHeight ? r.height / t.offsetHeight : 1,
          c = r.left + t.clientLeft * l,
          u = r.top + t.clientTop * s
        ;(/auto|scroll|hidden|clip/.test(e.overflowX || e.overflow) &&
          ((a = Math.max(a, c)), (n = Math.min(n, c + t.clientWidth * l))),
          /auto|scroll|hidden|clip/.test(e.overflowY || e.overflow) &&
            ((i = Math.max(i, u)), (o = Math.min(o, u + t.clientHeight * s))))
      }
      return n <= a || o <= i
        ? null
        : ((a = Math.floor(a)),
          { height: Math.ceil(o) - (i = Math.floor(i)), left: a, top: i, width: Math.ceil(n) - a })
    }
    let nt = "[data-avatar-overlay-size='mascot']",
      na = "[data-avatar-overlay-size='notification-tray']",
      ni = "[data-avatar-overlay-size='notification-tray-header']",
      nn = "[data-avatar-overlay-size='notification-tray-list']",
      no = "[data-avatar-overlay-size='notification-stack-backing-layout']",
      nr = "[data-avatar-overlay-size='notification-stack-visible-layout']",
      nl = "[data-avatar-overlay-native-surface-id]",
      ns =
        '[data-avatar-overlay-hit-region], [data-composer-overlay-floating-ui], [data-above-composer-portal] > *, [data-radix-popper-content-wrapper] > *, [data-menu-overlay], [role="dialog"], [role="alertdialog"], .codex-dialog-overlay',
      nc = ["focusin", "focusout", "pointerover", "pointerout"],
      nu = [
        nt,
        na,
        ni,
        nn,
        "[data-avatar-overlay-measure='notification-tray-row']",
        no,
        nr,
        nl,
        "[data-avatar-overlay-activity-content]",
      ]
    function nd(e) {
      return Array.from(e.ownerDocument.querySelectorAll(ns))
    }
    function np(e) {
      if (null != e.closest("[inert]")) return !1
      let t = window.getComputedStyle(e)
      return (
        "none" !== t.display && "hidden" !== t.visibility && "collapse" !== t.visibility && "none" !== t.pointerEvents
      )
    }
    function nh(e) {
      return "none" === window.getComputedStyle(e).display
    }
    var nm = a("PxlB"),
      nf = a("Y7mR"),
      ng = a("jQrl"),
      nv = a("hL9c")
    function ny() {
      let e,
        t,
        a,
        r = (0, n.c)(12),
        l = (0, o.gh)(eF.PR),
        s = (0, d.L7)((0, o.yv)(V.gy)),
        c = (0, d.L7)((0, o.yv)(V.a$)),
        u = (0, d.L7)((0, o.yv)(V.PA))
      if (r[0] !== s || r[1] !== l) {
        let t
        ;(r[3] !== l
          ? ((t = (e) =>
              (0, i.jsx)(
                nv.x,
                {
                  compact: !0,
                  previewEnabled: !1,
                  filename: e.filename,
                  loading: "uploading" === e.uploadStatus,
                  src: e.src,
                  onRemove: () => {
                    ;((0, q.TG)(l),
                      (0, q.td)(l, e.id),
                      (0, V.Rh)(l, "imageAttachments", (t) =>
                        t.filter((t) => {
                          let { id: a } = t
                          return a !== e.id
                        }),
                      ))
                  },
                },
                e.id,
              )),
            (r[3] = l),
            (r[4] = t))
          : (t = r[4]),
          (e = s.map(t)),
          (r[0] = s),
          (r[1] = l),
          (r[2] = e))
      } else e = r[2]
      return (
        r[5] !== c || r[6] !== u || r[7] !== l
          ? ((t = ["addedFiles", "fileAttachments"].flatMap((e) =>
              ("addedFiles" === e ? c : u).map((t) =>
                (0, i.jsx)(
                  ng.m,
                  {
                    filename: t.label,
                    layout: "card",
                    resourcePath: t.path,
                    onRemove: () => {
                      ;((0, q.TG)(l), (0, V.Rh)(l, e, (e) => e.filter((e) => (0, m.T)(e) !== (0, m.T)(t))))
                    },
                  },
                  `${e}:${(0, m.T)(t)}`,
                ),
              ),
            )),
            (r[5] = c),
            (r[6] = u),
            (r[7] = l),
            (r[8] = t))
          : (t = r[8]),
        r[9] !== e || r[10] !== t
          ? ((a = (0, i.jsxs)(i.Fragment, { children: [e, t] })), (r[9] = e), (r[10] = t), (r[11] = a))
          : (a = r[11]),
        a
      )
    }
    var nw = a("FQih"),
      nC = a("Yq5H")
    a("G5p6")
    var nb = a("eac5")
    let nM = { model: void 0, thinking: void 0 }
    function nE(e) {
      return e.isUnavailable
        ? nM
        : { model: e.model, thinking: (0, nw.eE)(e.reasoningEffort) ? e.reasoningEffort : void 0 }
    }
    var nx = a("gKJK"),
      nA = a("KPGh"),
      nI = a("l2C7"),
      nS = a("pyyZ")
    let n_ = (0, D.NN)(),
      nR = "first-awake-pet-notification-avatar-ids",
      nO = "avatar-overlay-activity-pills-visible",
      nT = (0, e0.m3)(nO, !0),
      nk = (0, o.Ee)(eA.u, (e, { get: t }) => e.derived$(null, () => (0, eq.vq)(t))),
      nP = (0, o.Q8)(eA.u, (e, t, { get: a }) =>
        e.derived$(null, () => {
          let e = new Map()
          for (let i of t) {
            let t = a(eK, i)
            null != t && e.set((0, Y.z)(i.threadId, i.hostId), t)
          }
          return e
        }),
      ),
      nN = [ns]
    function nL(e) {
      let t,
        a,
        r = (0, n.c)(6),
        { presentation: l } = e,
        s = (0, o.gh)(eA.u),
        { selectedAvatar: c, selectedAvatarId: u } = (function () {
          let e,
            t,
            a,
            i = (0, n.c)(15),
            o = (0, eH.Ul)(nS.Yz),
            r = (0, eH.Ul)(o ? nx.GA : null)
          i[0] !== r ? ((e = (0, L.so)(r)), (i[0] = r), (i[1] = e)) : (e = i[1])
          let l = e,
            { data: s, isFetching: c } = (0, eH._U)(nI.Zn, r ?? l.id),
            { isError: u, isFetching: d, isPending: p, pet: h } = (0, eH._U)(nA.lc, r ?? l.id),
            m = r?.startsWith("custom:") === !0,
            f = r?.startsWith("pet_") === !0
          if (!o) {
            let e
            return (
              i[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = { selectedAvatar: null, selectedAvatarId: null }), (i[2] = e))
                : (e = i[2]),
              e
            )
          }
          if (!m && !f) {
            let e
            return (
              i[3] !== l || i[4] !== r
                ? ((e = { selectedAvatar: l, selectedAvatarId: r }), (i[3] = l), (i[4] = r), (i[5] = e))
                : (e = i[5]),
              e
            )
          }
          if ((c && null == s) || ((p || d || u) && null == h)) {
            let e
            return (
              i[6] !== r ? ((e = { selectedAvatar: null, selectedAvatarId: r }), (i[6] = r), (i[7] = e)) : (e = i[7]),
              e
            )
          }
          return (
            i[8] !== h || i[9] !== s || i[10] !== r
              ? ((t = (0, L.so)(r, (0, N.i0)(null == s ? void 0 : [s], null == h ? void 0 : [h]))),
                (i[8] = h),
                (i[9] = s),
                (i[10] = r),
                (i[11] = t))
              : (t = i[11]),
            i[12] !== r || i[13] !== t
              ? ((a = { selectedAvatar: t, selectedAvatarId: r }), (i[12] = r), (i[13] = t), (i[14] = a))
              : (a = i[14]),
            a
          )
        })(),
        p = (0, d.L7)((0, o.yv)(nk))
      return (r[0] !== s
        ? ((t = () => {
            ;(0, eq.AA)(s)
          }),
          (r[0] = s),
          (r[1] = t))
        : (t = r[1]),
      (0, W.JX)("avatar-overlay-explicit-pet-opened", t),
      p)
        ? (r[2] !== l || r[3] !== c || r[4] !== u
            ? ((a = (0, i.jsx)(nD, { selectedAvatar: c, selectedAvatarId: u, presentation: l })),
              (r[2] = l),
              (r[3] = c),
              (r[4] = u),
              (r[5] = a))
            : (a = r[5]),
          a)
        : null
    }
    function nD(e) {
      let t,
        a,
        r,
        l,
        s,
        c,
        m,
        g,
        y,
        _,
        R,
        O = (0, n.c)(51),
        { presentation: T, selectedAvatar: P, selectedAvatarId: N } = e,
        L = (0, o.gh)(eA.u),
        D = (0, v.A)(),
        F = (0, ej.r9)(),
        V = (0, eZ.Zj)("1532097315"),
        q = (0, eZ.Zj)("1532120159"),
        j = (0, d.L7)((0, o.yv)(nf.J)),
        U = (0, eq.iK)(p.kWF.petVisible),
        B = q || j || !U
      O[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { name: "chatgpt.quick-chat" }), (O[0] = t)) : (t = O[0])
      let X = (0, d.L7)((0, o.WT)(C.G, t)),
        $ = (0, d.L7)((0, o.yv)(k.k5)),
        K = B && X.isCapable && !$,
        Q = (0, d.L7)((0, o.yv)(i4.k))
      O[1] !== Q || O[2] !== K ? ((a = { enabled: K, active: Q }), (O[1] = Q), (O[2] = K), (O[3] = a)) : (a = O[3])
      let Z = (function (e) {
          let t,
            a,
            i,
            o,
            r,
            l,
            s,
            c,
            u,
            d = (0, n.c)(18),
            { enabled: h, active: m } = e,
            g = (0, f.useRef)(null),
            [v, y] = (0, f.useState)(!1),
            w = h && (m || v)
          d[0] !== w ? ((t = { cwd: null, enabled: w, hostId: "local" }), (d[0] = w), (d[1] = t)) : (t = d[1])
          let C = (0, nC.D)(t),
            b = !C.isLoading || C.isUnavailable
          d[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((a = (e) => {
                let t = g.current
                ;((g.current = null), y(!1), t?.resolve(e))
              }),
              (d[2] = a))
            : (a = d[2])
          let M = a
          return (
            d[3] !== h || d[4] !== b || d[5] !== C || d[6] !== v
              ? ((i = () => {
                  v && null != g.current && (!h || b) && M(h ? nE(C) : null)
                }),
                (o = [h, b, C, v]),
                (d[3] = h),
                (d[4] = b),
                (d[5] = C),
                (d[6] = v),
                (d[7] = i),
                (d[8] = o))
              : ((i = d[7]), (o = d[8])),
            (0, f.useEffect)(i, o),
            d[9] === Symbol.for("react.memo_cache_sentinel")
              ? ((r = () => () => {
                  ;(g.current?.resolve(null), (g.current = null))
                }),
                (l = []),
                (d[9] = r),
                (d[10] = l))
              : ((r = d[9]), (l = d[10])),
            (0, f.useEffect)(r, l),
            d[11] !== b || d[12] !== C || d[13] !== w
              ? ((s = w && b ? nE(C) : null), (d[11] = b), (d[12] = C), (d[13] = w), (d[14] = s))
              : (s = d[14]),
            d[15] === Symbol.for("react.memo_cache_sentinel")
              ? ((c = async () => {
                  let e = g.current ?? (0, p.udX)()
                  ;((g.current = e), y(!0))
                  let t = await (0, nb.M)(e.promise, nM, Date.now() + 5e3)
                  return (g.current === e && M(t), t)
                }),
                (d[15] = c))
              : (c = d[15]),
            d[16] !== s ? ((u = { current: s, wait: c }), (d[16] = s), (d[17] = u)) : (u = d[17]),
            u
          )
        })(a),
        J = (0, d.L7)((0, o.yv)(z.YV)),
        ee = (0, d.L7)((0, o.yv)(ep.uD)),
        { mascotWidthPx: et } = (0, tV.cf)(),
        ea = (0, d.L7)((0, o.yv)(i7))
      O[4] !== L
        ? ((r = () =>
            (async function (e) {
              await Promise.all(
                e.get(E.Dj).map(async (t) => {
                  let { state: a, error: i } = (0, E.EW)(e, t)
                  ;(t === G.fI || "connected" === a || i?.code === "login-required") &&
                    (await (0, b.V)(e, t)
                      .refreshRecentConversations()
                      .catch((e) => {
                        eT.v.warning("recent_conversations_refresh_failed", {
                          safe: {},
                          sensitive: { error: e, hostId: t },
                        })
                      }))
                }),
              )
            })(L)),
          (O[4] = L),
          (O[5] = r))
        : (r = O[5])
      let ei = r
      O[6] !== D || O[7] !== ea || O[8] !== ee || O[9] !== F
        ? ((l = (function ({
            includeMcpElicitationCancelAction: e = !1,
            intl: t,
            localThreads: a,
            excludedConversationId: i,
            threadDetailLevel: n = ej._e,
          }) {
            let o = [],
              r = new Set()
            for (let l of a) {
              let a = (function ({
                thread: e,
                includeMcpElicitationCancelAction: t,
                intl: a,
                excludedConversationId: i,
                threadDetailLevel: n,
              }) {
                let { state: o, latestTurn: r } = e,
                  l = o.summary
                if ((0, e9.I3)(l)) return null
                let s = l.hostId ?? G.fI,
                  c = s === G.fI ? "local" : "remote-host",
                  u =
                    o.pendingRequest?.kind === "implementPlan" ||
                    ("needs_resume" === o.resumeState &&
                      l.threadRuntimeStatus?.type === "idle" &&
                      o.requests.every(e6.zd))
                      ? o.requests.findLast(e6.zd)
                      : void 0,
                  d = (0, tu.HD)(o.requests, e.pendingTurns ?? [], !0, u),
                  p = (function ({ state: e, latestTurn: t }, a) {
                    let i = e.summary,
                      n = "needs_resume" === e.resumeState ? i.threadRuntimeStatus : null,
                      o =
                        "needs_resume" === e.resumeState
                          ? n?.type === "active"
                          : "resuming" === e.resumeState ||
                            (null == t
                              ? e.isConversationInProgress || null != e.latestTurnId
                              : "inProgress" === t.status && t.items.at(-1)?.type !== "sleep"),
                      r =
                        "needs_resume" === e.resumeState
                          ? n?.type === "active" && n.activeFlags.includes("waitingOnUserInput")
                          : e.requests.some((e) => "item/tool/requestUserInput" === e.method),
                      l =
                        "needs_resume" === e.resumeState
                          ? n?.type === "active" &&
                            n.activeFlags.includes("waitingOnApproval") &&
                            (0, tu.PZ)(e.requests)
                          : null != a,
                      s =
                        "needs_resume" === e.resumeState
                          ? n?.type === "systemError"
                          : (t?.status ?? e.latestTurnStatus) === "failed"
                    return l || r || a?.type === "implementPlan"
                      ? "waiting"
                      : s
                        ? "failed"
                        : o
                          ? "running"
                          : i.hasUnreadTurn
                            ? "review"
                            : "idle"
                  })(e, d),
                  h = (0, ta.i)(r),
                  m = h || "automation" === l.threadSource,
                  f = m
                    ? (function (e) {
                        if (null == e) return null
                        let t = e.items,
                          a = (0, ta.i)(e)
                        for (let e = t.length - 1; e >= 0; e -= 1) {
                          let i = t[e]
                          if (
                            i?.type === "dynamicToolCall" &&
                            (null == i.namespace || "codex_app" === i.namespace) &&
                            i.tool === td.n &&
                            "completed" === i.status &&
                            !0 === i.success
                          ) {
                            let e = (0, td.a)(i.arguments)
                            if (null != e) return tO((0, to.Dk)(e, !1).content)
                          }
                          if (i?.type !== "agentMessage") continue
                          let n = (0, tt.l)(i.text),
                            o = a ? (0, te.mM)(n) : (0, te.Fp)(n)
                          if (null != o) {
                            if ("DONT_NOTIFY" === o.decision) return null
                            return tO(o.notificationMessage ?? o.visibleText)
                          }
                          if ("commentary" !== i.phase) {
                            let e = tO(n)
                            if (null != e) return e
                          }
                        }
                        return null
                      })(r)
                    : tR(r?.items ?? [], a, h, n)
                if ((l.threadSource === tp.S || l.conversationId === i) && "waiting" !== p && "failed" !== p)
                  return null
                let g = null == r ? null : String(e.turnCount)
                return (
                  d?.type === "implementPlan" && (g = d.turnId),
                  {
                    actionPath: "/local/" + l.conversationId,
                    controlTarget: { type: "app-server-conversation", conversationId: l.conversationId },
                    hostId: s,
                    key: (0, Y.z)(l.conversationId, s),
                    localConversationId: l.conversationId,
                    source: c,
                    showInNotificationTray:
                      !m || "waiting" === p || "failed" === p || (h && "review" === p) || null != f,
                    sortAtMs: r?.turnStartedAtMs ?? l.updatedAt,
                    status: p,
                    subtitle: f,
                    title: e.title ?? a.formatMessage(t_.newThread),
                    turnKey: g,
                    updatedAtMs: l.updatedAt,
                    waitingRequest: (function (
                      e,
                      t,
                      { includeMcpElicitationCancelAction: a = !1, planStartCollaborationMode: i } = {},
                    ) {
                      switch (e?.type) {
                        case "userInput":
                          return !0 === e.isOnboardingDynamicInput
                            ? null
                            : (function (e, t) {
                                let a = e.item.questions[0]
                                if (null == a) return null
                                let i = tI(a.question) ?? tI(a.header)
                                return null == i || 0 === a.options.length
                                  ? null
                                  : {
                                      kind: "question",
                                      requestId: e.item.requestId,
                                      title: t.formatMessage(ty.askQuestion),
                                      prompt: i,
                                      options: a.options.map((e) => ({
                                        label: tI(e.label) ?? t.formatMessage(ty.option),
                                        description: tI(e.description),
                                        questionId: a.id,
                                      })),
                                    }
                              })(e, t)
                        case "approval":
                          return "exec" === e.item.type
                            ? (function (e, t) {
                                if ("exec" !== e.type) throw Error("Expected exec approval item")
                                if (null == e.approvalRequestId) return null
                                let a = tI(e.networkApprovalContext?.host ?? "")
                                return null != a
                                  ? {
                                      kind: "network",
                                      requestId: e.approvalRequestId,
                                      operation: t.formatMessage(ty.allowNetwork),
                                      target: a,
                                      title: t.formatMessage(ty.allowNetwork),
                                      actions: [
                                        {
                                          ariaLabel: t.formatMessage(ty.allowOnce),
                                          commandDecision: "accept",
                                          intent: "command-approval",
                                          label: t.formatMessage(ty.allow),
                                          tone: "primary",
                                        },
                                        {
                                          commandDecision: "decline",
                                          intent: "command-approval",
                                          label: t.formatMessage(ty.deny),
                                          tone: "danger",
                                        },
                                      ],
                                    }
                                  : {
                                      kind: "exec",
                                      requestId: e.approvalRequestId,
                                      operation: t.formatMessage(ty.runCommand),
                                      summary: tI(e.cmd.join(" && ")) ?? t.formatMessage(ty.command),
                                      title: t.formatMessage(ty.reviewCommand),
                                      actions: [
                                        {
                                          commandDecision: "accept",
                                          intent: "command-approval",
                                          label: t.formatMessage(ty.runOnce),
                                          tone: "primary",
                                        },
                                        {
                                          commandDecision: "decline",
                                          intent: "command-approval",
                                          label: t.formatMessage(ty.deny),
                                          tone: "danger",
                                        },
                                      ],
                                    }
                              })(e.item, t)
                            : (function (e, t) {
                                if ("patch" !== e.type || null == e.approvalRequestId) return null
                                let a = Object.entries(e.changes)
                                if (0 === a.length) return null
                                let i = (function (e) {
                                  let t = 0,
                                    a = 0
                                  for (let i of Object.values(e))
                                    switch (i?.type) {
                                      case "add":
                                        t += tA(i.content)
                                        break
                                      case "delete":
                                        a += tA(i.content)
                                        break
                                      case "update":
                                        for (let e of i.unified_diff.split(/\r?\n/))
                                          !(e.startsWith("+++") || e.startsWith("---")) &&
                                            (e.startsWith("+") ? (t += 1) : e.startsWith("-") && (a += 1))
                                    }
                                  return { additions: t, deletions: a }
                                })(e.changes)
                                return {
                                  kind: "patch",
                                  requestId: e.approvalRequestId,
                                  operation: t.formatMessage(ty.applyChanges),
                                  summary: a[0]?.[0] ?? t.formatMessage(ty.oneFileChanged),
                                  title: t.formatMessage(ty.applyChanges),
                                  files: a.map(([e]) => e),
                                  fileCount: a.length,
                                  additions: i.additions,
                                  deletions: i.deletions,
                                  actions: [
                                    {
                                      fileDecision: "accept",
                                      intent: "file-approval",
                                      label: t.formatMessage(ty.apply),
                                      tone: "primary",
                                    },
                                    { intent: "open", label: t.formatMessage(ty.review), tone: "secondary" },
                                  ],
                                }
                              })(e.item, t)
                        case "permissionRequest":
                          return (function (e, t) {
                            var a
                            let i,
                              n,
                              { permissions: o } = e,
                              r = (0, tf.w)(o)[0]
                            if (null == r) return null
                            if ("network" === r.kind) i = n = t.formatMessage(ty.networkAccess)
                            else {
                              n = t.formatMessage(ty.fileAccess)
                              let e = r.paths[0] ?? n,
                                a = Math.max(0, r.paths.length - 1)
                              i = 0 === a ? e : `${e} +${a}`
                            }
                            return {
                              kind: "permission",
                              requestId: e.requestId,
                              operation: n,
                              target: i,
                              title: n,
                              actions: [
                                {
                                  intent: "permission-response",
                                  ariaLabel: t.formatMessage(ty.allowOnce),
                                  label: t.formatMessage(ty.allow),
                                  permissionResponse: {
                                    permissions: {
                                      network: (a = o).network ?? void 0,
                                      fileSystem: a.fileSystem ?? void 0,
                                    },
                                    scope: "turn",
                                  },
                                  tone: "primary",
                                },
                                {
                                  intent: "permission-response",
                                  label: t.formatMessage(ty.deny),
                                  permissionResponse: { permissions: {}, scope: "turn" },
                                  tone: "danger",
                                },
                              ],
                            }
                          })(e.item, t)
                        case "implementPlan":
                          return (function (e, t, a) {
                            let { planContent: i } = e,
                              n = tI(
                                i
                                  .split(/\r?\n/)
                                  .map((e) => e.replace(/^[-*]\s+\[[ x]\]\s+/i, "").trim())
                                  .find((e) => e.length > 0) ?? "",
                              )
                            return null == n
                              ? null
                              : {
                                  kind: "plan",
                                  operation: t.formatMessage(ty.plan),
                                  planContent: i,
                                  summary: n,
                                  title: t.formatMessage(ty.plan),
                                  turnId: e.turnId,
                                  actions: [
                                    {
                                      intent: "plan-start",
                                      label: t.formatMessage(ty.implementPlan),
                                      planStartCollaborationMode: a,
                                      tone: "primary",
                                    },
                                  ],
                                }
                          })(e, t, i)
                        case "mcpServerElicitation":
                          return (function (e, t, a) {
                            let i,
                              n,
                              o,
                              { elicitation: r } = e,
                              l = tI(e.request.params.serverName),
                              s = tx(l) ?? l ?? t.formatMessage(ty.toolServer),
                              c = s,
                              u = null,
                              d = null
                            switch (r.kind) {
                              case "userVerification":
                                ;((i = r.title),
                                  (u = r.description),
                                  (d = [{ intent: "open", label: t.formatMessage(ty.review), tone: "primary" }]))
                                break
                              case "unsupportedOpenAIForm":
                                ;((c = i =
                                  t.formatMessage({
                                    id: "avatarOverlay.waitingRequest.answerRequest",
                                    defaultMessage: "Answer request",
                                  })),
                                  (u = t.formatMessage({
                                    id: "avatarOverlay.waitingRequest.unsupportedRequest",
                                    defaultMessage: "This request can\u2019t be shown yet",
                                  })),
                                  (d = []))
                                break
                              case "formElicitation":
                              case "browserAuth":
                              case "openaiForm":
                              case "legacyOpenAIForm":
                                ;((i = t.formatMessage(ty.answerTarget, { target: s })), (u = tI(r.message)), (d = []))
                                break
                              case "mcpToolCall": {
                                let e = (0, tm.m)(r)
                                if (null != e) {
                                  ;((i = e.connectorName),
                                    (c = e.appDisplayName),
                                    (u =
                                      tI(e.subtitle) ??
                                      t.formatMessage(
                                        {
                                          id: "composer.computerUseAppApproval.title.chatgpt",
                                          defaultMessage: "Allow ChatGPT to use {appDisplayName}?",
                                        },
                                        { appDisplayName: e.appDisplayName },
                                      )),
                                    (n = t.formatMessage(ty.allow)),
                                    (o = "\u2022"))
                                  break
                                }
                                let a = null == r.approvalPresentation ? null : (0, th.hN)(r.approvalPresentation, t),
                                  l = tI(r.approval.connector_name) ?? tx(r.approval.connector_id) ?? s
                                c = l
                                let d = (0, tg.Dd)(r.approval)
                                if (null != d) {
                                  ;((i = t.formatMessage(d.descriptor, d.values)),
                                    (u = null == d.description ? null : t.formatMessage(d.description, d.values)))
                                  break
                                }
                                let p = (function (e) {
                                  let t = /\brun\s+tool\s+"([^"]+)"/i.exec(e)
                                  if (t?.[1] != null) return tI(t[1])
                                  let a = /\baccess\s+(.+?)\?*$/i.exec(e)
                                  return a?.[1] != null ? tI(a[1]) : null
                                })(r.message)
                                ;((i =
                                  null == p
                                    ? t.formatMessage(ty.allowTarget, { target: l })
                                    : t.formatMessage(ty.allowTarget, { target: p })),
                                  (u =
                                    tI(r.subtitle) ??
                                    (null == a
                                      ? null == r.toolParamsDisplay
                                        ? tC(r.approval.tool_params)
                                        : tb(r.toolParamsDisplay)
                                      : tb(a.toolParamsDisplay)) ??
                                    tI(a?.message) ??
                                    tI(r.message)))
                                break
                              }
                              case "toolSuggestion": {
                                let e =
                                  tI(r.suggestion.tool_name) ?? tx(r.suggestion.tool_id) ?? t.formatMessage(ty.tool)
                                ;((i =
                                  "enable" === r.suggestion.suggest_type
                                    ? t.formatMessage(ty.enableTool, { toolName: e })
                                    : t.formatMessage(ty.installTool, { toolName: e })),
                                  (c =
                                    "connector" === r.suggestion.tool_type
                                      ? t.formatMessage(ty.connector)
                                      : t.formatMessage(ty.plugin)),
                                  (u = tI(r.suggestion.suggest_reason)))
                                break
                              }
                              case "connectorAuth": {
                                let e = tI(r.connector.connector_name) ?? tx(r.connector.connector_id) ?? s,
                                  a = r.connector.auth_reason
                                ;((i =
                                  "missing_link" === a
                                    ? t.formatMessage(ty.connectTarget, { target: e })
                                    : "oauth_upgrade_required" === a
                                      ? t.formatMessage(ty.additionalAccessTarget, { target: e })
                                      : t.formatMessage(ty.reconnectTarget, { target: e })),
                                  (c = e),
                                  (u = tI(r.subtitle) ?? tI(r.message) ?? tM(r.url)),
                                  (d = [
                                    {
                                      intent: "open",
                                      label:
                                        "missing_link" === a
                                          ? t.formatMessage(ty.connect)
                                          : "oauth_upgrade_required" === a
                                            ? t.formatMessage(ty.updateAccess)
                                            : t.formatMessage(ty.reconnect),
                                      tone: "primary",
                                    },
                                  ]))
                                break
                              }
                              case "urlAction":
                                ;((c = tx(r.serverName) ?? tI(r.serverName) ?? s),
                                  (i = t.formatMessage(ty.openLink)),
                                  (u = tI(r.subtitle) ?? tM(r.url) ?? tI(r.message)),
                                  (d = [{ intent: "open", label: t.formatMessage(ty.openLink), tone: "primary" }]))
                                break
                              case "generic": {
                                let { title: e } = (0, tv.D)(r.message, tI((0, tv.g)(r.metadata)))
                                ;((i = tI(e) ?? t.formatMessage(ty.allowTarget, { target: s })),
                                  (u = tI(r.subtitle) ?? tC(r.toolParams) ?? tI(r.message)))
                              }
                            }
                            "high" === r.riskLevel &&
                              (d = [{ intent: "open", label: t.formatMessage(ty.review), tone: "primary" }])
                            let p = t.formatMessage(ty.allowTarget, { target: c }),
                              h = {
                                ariaLabel: p,
                                intent: "mcp-elicitation",
                                label: n ?? p,
                                mcpElicitationAction: "accept",
                                tone: "primary",
                              }
                            return {
                              kind: "tool",
                              requestId: e.requestId,
                              operation: i,
                              target: c,
                              summary: u,
                              notificationTitleSeparator: o,
                              title: i,
                              actions:
                                d ??
                                (a
                                  ? [
                                      {
                                        intent: "mcp-elicitation",
                                        label: t.formatMessage(ty.cancel),
                                        mcpElicitationAction: "decline",
                                        tone: "secondary",
                                      },
                                      h,
                                    ]
                                  : [h]),
                            }
                          })(e, t, a)
                        case "optionPicker":
                        case "setupCodexStep":
                        case void 0:
                          return null
                      }
                    })(d, a, {
                      includeMcpElicitationCancelAction: t,
                      planStartCollaborationMode:
                        null == e.collaborationMode
                          ? void 0
                          : {
                              mode: "default",
                              settings: { ...e.collaborationMode.settings, developer_instructions: null },
                            },
                    }),
                  }
                )
              })({
                thread: l,
                includeMcpElicitationCancelAction: e,
                intl: t,
                excludedConversationId: i,
                threadDetailLevel: n,
              })
              null == a || r.has(a.key) || (r.add(a.key), o.push(a))
            }
            return o
          })({
            includeMcpElicitationCancelAction: !0,
            intl: D,
            localThreads: ea,
            excludedConversationId: ee,
            threadDetailLevel: F,
          })),
          (O[6] = D),
          (O[7] = ea),
          (O[8] = ee),
          (O[9] = F),
          (O[10] = l))
        : (l = O[10])
      let en = l
      O[11] !== D || O[12] !== L
        ? ((s = () => {
            L.get(H.Id).danger(
              D.formatMessage({
                id: "avatarOverlay.approvalReplyError",
                defaultMessage: "Couldn\u2019t send your decision. Check the connection and try again.",
              }),
              { errorAnalytics: { toastId: "avatarOverlay.approvalReplyError" } },
            )
          }),
          (O[11] = D),
          (O[12] = L),
          (O[13] = s))
        : (s = O[13])
      let eo = s
      O[14] !== ei || O[15] !== L || O[16] !== en || O[17] !== eo
        ? ((c = (e, t) => {
            let a = e.waitingRequest
            if (null != e.localConversationId && null != t) {
              let i = e.localConversationId,
                n =
                  en.find((t) => {
                    let { key: a } = t
                    return a === e.notificationPreferenceId
                  })?.hostId ?? null
              switch (t.intent) {
                case "command-approval":
                  if (null != t.commandDecision && null != n && (a?.kind === "exec" || a?.kind === "network"))
                    return void (0, b.V)(L, n)
                      .replyWithCommandExecutionApprovalDecision(i, a.requestId, t.commandDecision)
                      .then(ei, eo)
                  break
                case "file-approval":
                  if (null != t.fileDecision && null != n && a?.kind === "patch")
                    return void (0, b.V)(L, n)
                      .replyWithFileChangeApprovalDecision(i, a.requestId, t.fileDecision)
                      .then(ei, eo)
                  break
                case "permission-response":
                  if (null != t.permissionResponse && null != n && a?.kind === "permission")
                    return void (0, b.V)(L, n)
                      .replyWithPermissionsRequestApprovalResponse(i, a.requestId, t.permissionResponse)
                      .then(() => {
                        ei()
                      })
                  break
                case "mcp-elicitation":
                  if (null != t.mcpElicitationAction && null != n && a?.kind === "tool")
                    return void (0, b.V)(L, n)
                      .replyWithMcpServerElicitationResponse(i, a.requestId, (0, h.Se)(t.mcpElicitationAction))
                      .then(() => {
                        ei()
                      })
                      .catch(nU)
                  break
                case "plan-start":
                  if (a?.kind === "plan" && null != n && null != n && null != t.planStartCollaborationMode)
                    return void (0, b.V)(L, n)
                      .updateThreadSettingsForNextTurn(i, { collaborationMode: t.planStartCollaborationMode })
                      .then(() => (0, b.V)(L, n).removePlanImplementationRequest(i, a.turnId))
                      .then(async () =>
                        (0, x.m)(L, n, i, {
                          turnTrigger: "avatar_implement_plan",
                          prompt: I.BR,
                          serviceTier: await (0, S.e)(L, n, t.planStartCollaborationMode?.settings.model ?? null),
                        }),
                      )
                      .then(() => {
                        ei()
                      })
              }
            }
            ;(null == t || "open" === t.intent) &&
              null != e.action &&
              W.O1.dispatchMessage("open-in-main-window", {
                path: e.action.path,
                appEntryAttribution: { channel: "push_notification", source: "pet_notification" },
              })
          }),
          (O[14] = ei),
          (O[15] = L),
          (O[16] = en),
          (O[17] = eo),
          (O[18] = c))
        : (c = O[18])
      let er = c
      O[19] !== ei || O[20] !== L || O[21] !== en
        ? ((m = (e, t) => {
            let a = e.waitingRequest
            if (null == e.localConversationId || a?.kind !== "question") return
            let i =
              en.find((t) => {
                let { key: a } = t
                return a === e.notificationPreferenceId
              })?.hostId ?? null
            null != i &&
              (0, b.V)(L, i)
                .replyWithUserInputResponse(e.localConversationId, a.requestId, {
                  answers: { [t.questionId]: { answers: [t.label] } },
                })
                .then(() => {
                  ei()
                })
          }),
          (O[19] = ei),
          (O[20] = L),
          (O[21] = en),
          (O[22] = m))
        : (m = O[22])
      let el = m
      O[23] !== ei || O[24] !== L
        ? ((g = async (e, t) => {
            let a = e.controlTarget
            switch (t.type) {
              case "close-follow-up":
              case "follow-up-active-changed":
              case "follow-up-editor-changed":
              case "open-follow-up":
                return
              case "stop":
                if (null == a) return
                ;(await (0, M.F)(L, { conversationId: a.conversationId, initiatedBy: "user" }),
                  Promise.resolve(ei()).catch(nj))
                return
              case "submit-follow-up": {
                let e = t.prompt.trim()
                if (null == a || 0 === e.length) return
                let i = L.get(E.qX, a.conversationId)
                return (
                  await (0, x.m)(L, i, a.conversationId, {
                    turnTrigger: "avatar_follow_up",
                    prompt: e,
                    serviceTier: await (0, S.e)(L, i, null),
                  }),
                  Promise.resolve(ei()).catch(nq),
                  "submitted"
                )
              }
            }
          }),
          (O[23] = ei),
          (O[24] = L),
          (O[25] = g))
        : (g = O[25])
      let es = g
      O[26] !== ea
        ? ((y = (e) =>
            ea.find((t) => {
              let { state: a } = t
              return a.summary.conversationId === e && (a.summary.hostId ?? G.fI) === G.fI
            })?.latestTurn?.items),
          (O[26] = ea),
          (O[27] = y))
        : (y = O[27])
      let ec = B && X.isLoading && !$
      return (
        O[28] !== Z || O[29] !== ei || O[30] !== L
          ? ((_ = async (e, t, a, i, n) => {
              if (!L.get(C.G, { name: "chatgpt.quick-chat" }).isCapable) return "cancelled"
              let o = Z.current ?? (await Z.wait())
              if (null == o) return "cancelled"
              let r = u()(() => i?.()),
                l = (e) => {
                  "created" === e.status && "accepted" === e.firstTurn.status && r()
                },
                s = await (0, w.Nw)({
                  scope: L,
                  turnTrigger: "avatar_quick_chat",
                  threadSource: "avatar_quick_chat",
                  appshotContexts: null == n ? a : void 0,
                  attachmentContext: n,
                  ...o,
                  prompt: e,
                  target: { type: "projectless", clientThreadId: t },
                  onSettled: l,
                })
              if (("creation" === s.kind && l(s.result), await ei(), "creation" === s.kind)) {
                let e = (0, A.c2)(L, s.result)
                if (null != e) throw e
              }
              return "created"
            }),
            (O[28] = Z),
            (O[29] = ei),
            (O[30] = L),
            (O[31] = _))
          : (_ = O[31]),
        O[32] !== er ||
        O[33] !== es ||
        O[34] !== el ||
        O[35] !== et ||
        O[36] !== U ||
        O[37] !== T ||
        O[38] !== J ||
        O[39] !== K ||
        O[40] !== V ||
        O[41] !== B ||
        O[42] !== ei ||
        O[43] !== P ||
        O[44] !== N ||
        O[45] !== en ||
        O[46] !== ec ||
        O[47] !== _ ||
        O[48] !== y ||
        O[49] !== F
          ? ((R = (0, i.jsx)(nH, {
              presentation: T,
              latestTurnItems: y,
              mascotWidthPx: et,
              productLogger: J,
              quickChatEnabled: K,
              quickChatStashEnabled: V,
              quickChatStyleEnabled: B,
              isPetVisible: U,
              isQuickChatLoading: ec,
              selectedAvatar: P,
              selectedAvatarId: N,
              sessions: en,
              threadDetailLevel: F,
              onClosePet: nV,
              onMascotClick: nF,
              onRefreshLocalSessions: ei,
              onRunNotificationControl: es,
              onRunNotificationAction: er,
              onSubmitQuestionOption: el,
              onSubmitQuickChat: _,
            })),
            (O[32] = er),
            (O[33] = es),
            (O[34] = el),
            (O[35] = et),
            (O[36] = U),
            (O[37] = T),
            (O[38] = J),
            (O[39] = K),
            (O[40] = V),
            (O[41] = B),
            (O[42] = ei),
            (O[43] = P),
            (O[44] = N),
            (O[45] = en),
            (O[46] = ec),
            (O[47] = _),
            (O[48] = y),
            (O[49] = F),
            (O[50] = R))
          : (R = O[50]),
        R
      )
    }
    function nF() {
      ;(0, eD.r)(
        ex.appServices?.desktopApplication?.showMainWindow({
          focusComposer: !0,
          stealFocus: !0,
          appEntryAttribution: { channel: "shortcut", source: "shortcut" },
        }),
      )
    }
    function nV() {
      ;(0, eD.r)(ex.appServices?.avatarOverlay?.close())
    }
    function nq() {}
    function nj() {}
    function nU() {}
    function nH(e) {
      let t,
        a,
        r,
        l = (0, n.c)(7),
        [s] = (0, f.useState)(p.xa2)
      return (
        l[0] !== s ? ((t = (0, eF.p)(null, "main", null, s)), (l[0] = s), (l[1] = t)) : (t = l[1]),
        l[2] !== e ? ((a = (0, i.jsx)(nB, { ...e })), (l[2] = e), (l[3] = a)) : (a = l[3]),
        l[4] !== t || l[5] !== a
          ? ((r = (0, i.jsx)(o.Ui, { scope: eF.PR, value: t, children: a })), (l[4] = t), (l[5] = a), (l[6] = r))
          : (r = l[6]),
        r
      )
    }
    function nB(e) {
      var t
      let a,
        l,
        c,
        u,
        h,
        w,
        M,
        x,
        A,
        I,
        S,
        T,
        k,
        D,
        J,
        eq,
        eU,
        eH,
        eB,
        eX,
        eW,
        ez,
        eY,
        eG,
        e$,
        eK,
        eQ,
        e0,
        e1,
        e2,
        e5,
        e3,
        e4,
        e6,
        e7,
        e8,
        e9,
        te,
        tt,
        ta,
        ti,
        tn,
        to,
        tr,
        tl,
        ts,
        tc,
        tu,
        td,
        tp,
        th,
        tm,
        tf,
        tg,
        tv,
        ty,
        tC,
        tb,
        tM,
        tE,
        tx,
        tA,
        tI,
        tS,
        t_,
        tR,
        tO,
        tk,
        tF,
        tq,
        tU,
        tH,
        tB,
        tX,
        tW,
        tz,
        tY,
        tG,
        t$,
        tK,
        tQ,
        tZ,
        tJ,
        t0,
        t1 = (0, n.c)(317),
        {
          presentation: t2,
          firstAwakeNotificationEnabled: t5,
          latestTurnItems: t3,
          isPetVisible: t4,
          isQuickChatLoading: t6,
          mascotWidthPx: t7,
          productLogger: t8,
          quickChatEnabled: t9,
          quickChatStashEnabled: at,
          quickChatStyleEnabled: aa,
          quickChatResetRevision: ai,
          quickChatStashAppearance: an,
          stashAttentionAnimation: ao,
          voiceOverride: ar,
          selectedAvatar: al,
          selectedAvatarId: as,
          sessions: ac,
          threadDetailLevel: au,
          onClosePet: ad,
          onMascotClick: ap,
          onRefreshLocalSessions: ah,
          onRunNotificationControl: am,
          onRunNotificationAction: af,
          onSubmitQuestionOption: ag,
          onSubmitQuickChat: av,
        } = e,
        ay = void 0 === t4 || t4,
        aw = void 0 !== t6 && t6,
        aC = void 0 !== at && at,
        ab = void 0 !== aa && aa,
        aM = void 0 === ai ? 0 : ai,
        aE = void 0 === au ? ej._e : au,
        ax = (0, o.gh)(eF.PR),
        aA = (0, f.useId)(),
        { layout$: aI, quickChatStashedEdge$: aR, activityStackMaxViewportHeight$: aO } = (0, o.uO)(tj, aA),
        aT = t2?.isStationary ?? !1,
        ak = ay && null != al,
        aP = { id: al?.id ?? as ?? N.B4["0"].id },
        aN = !ak,
        aL = t9 && aN,
        aD = t9 && (ab || aL),
        aF = (0, d.L7)((0, o.yv)(i4.k))
      t1[0] !== ac ? ((a = ac.flatMap(n3)), (t1[0] = ac), (t1[1] = a)) : (a = t1[1])
      let aV = (0, d.L7)((0, o.WT)(nP, a)),
        aq = (0, d.L7)((0, o.yv)(tP)),
        aj = (0, d.L7)((0, o.yv)(a9.P2)),
        aU = (0, eZ.Zj)("620613358"),
        aH = (0, eL.w)(),
        [aB, aX] = (0, f.useState)(!1),
        aW = aT || aU || aB,
        az = (function (e) {
          let t = (0, o.gh)(eA.u),
            a = (0, v.A)(),
            { accountId: i, authMethod: n, userId: l } = (0, ee.As)(),
            s = (0, ei.K5)(),
            { activeMode: c } = (0, j.c)(),
            {
              agentMode: u,
              isAgentModePending: h,
              permissionProfileId: m,
              shouldSendPermissionOverrides: g,
            } = (0, et.Ap)({ conversationId: null, cwdOverride: s.cwd ?? void 0, hostId: s.hostId }),
            { serviceTierSettings: y } = (0, ea.kg)(),
            { isCapable: w, isLoading: M } = (0, d.L7)((0, o.WT)(C.G, { name: "voice.realtime" })),
            x = (0, d.L7)((0, o.yv)(eb.g_)),
            A = (0, d.L7)((0, o.yv)(es.eu)),
            I = w && (x?.session.greetingEnabled === !0 || A?.session.greetingEnabled === !0) && "chatgpt" === n,
            { data: S } = (0, eI.uA)({ accountId: i, enabled: I, userId: l }),
            _ = (0, d.L7)((0, o.yv)(ep.uD)),
            R = (0, d.L7)((0, o.yv)(ev.gL)),
            O = (0, d.L7)((0, o.yv)(ep.Fe)),
            T = (0, d.L7)((0, o.yv)(ep.Xz)),
            k = (0, d.L7)((0, o.yv)(ep.RQ)),
            N = (0, d.L7)((0, o.yv)(ep.Bw)),
            L = (0, d.L7)((0, o.yv)(ey._A)),
            D = (0, d.L7)((0, o.yv)(e_.B)),
            [F, V] = (0, f.useState)(!1),
            [q, U] = (0, f.useState)(null),
            H = (0, f.useRef)(!1),
            B = (0, f.useRef)(!1),
            X = (0, f.useRef)(0),
            z = (0, f.useRef)(null),
            Y = (0, f.useRef)(null),
            G = (0, f.useRef)(!1),
            $ = (0, f.useRef)(!1),
            [K, J] = (0, f.useState)(!1),
            [eP, eN] = (0, f.useState)(null),
            eL = (0, f.useRef)(null),
            eD = null != q && "starting" === N,
            eF = null != x,
            eV =
              w &&
              eF &&
              !K &&
              null == _ &&
              "inactive" === N &&
              navigator.mediaDevices?.getUserMedia != null &&
              "u" > typeof RTCPeerConnection,
            eq = !s.isActiveWorkspaceRootLoading && !h,
            ej = eV && eq,
            eU = () => {
              null == t.get(ep.uD) &&
                "inactive" === t.get(ep.Bw) &&
                (V(!1), ex.appServices.realtimeVoiceRuntime?.cancelRealtimeSessionStart())
            },
            eH = () => {
              ;(null != eL.current && (window.clearTimeout(eL.current), (eL.current = null)), eN(null))
            },
            eB = (e) => {
              ;(eH(),
                eN(
                  e instanceof DOMException && "NotAllowedError" === e.name
                    ? a.formatMessage({
                        id: "composer.realtime.microphonePermissionError",
                        defaultMessage: "Microphone access is required to start voice chat",
                      })
                    : (0, ew.Rr)((0, p.Rt_)(e)) ||
                        a.formatMessage({
                          id: "avatarOverlay.realtime.connectionError",
                          defaultMessage: "Connection failed",
                        }),
                ),
                (eL.current = window.setTimeout(() => {
                  ;((eL.current = null), eN(null))
                }, p.zeK)))
            },
            eX = async (i) => {
              let n,
                o = null == i.productExperience ? void 0 : ek[i.productExperience],
                l = X.current + 1
              ;((X.current = l), z.current?.(), (z.current = null))
              let d =
                  "avatar_overlay_button_new_thread" === i.source && null != e
                    ? (0, P.K)(e.selectedAvatar.id, e.isPetVisible)
                    : void 0,
                h = d === r.CodexMiniAppearance.CODEX_MINI_APPEARANCE_DEFAULT_PET ? e?.selectedAvatar.id : void 0,
                f = (0, eM.m5)(i),
                v,
                C = "exact" === f.type,
                M = "composer_button_existing_thread" === i.source && !0 === i.isTransfer,
                x = "composer_button_new_thread" === i.source,
                A = C ? f.locator.hostId : f.hostId,
                I = (0, eM.aC)(t, A, i.productExperience),
                R = C && (await (0, ew.VR)(t, f.locator))
              if (X.current !== l) return
              let O =
                  C &&
                  (M
                    ? t.get(el.Rr, { hostId: A, threadId: f.locator.conversationId })
                    : "in-window" === i.preferredPresentationSurface),
                T = O ? t.get(es.eu) : t.get(eb.g_),
                k = null != T,
                N = "global-overlay" !== i.preferredPresentationSurface
              if (x && null != _) {
                G.current = !0
                try {
                  await ed.E.stop(t, _)
                } catch (e) {
                  throw ((G.current = !1), e)
                }
              } else if (N && null != _ && !M) {
                let e = t.get(ey._A),
                  a =
                    "inactive" !== e.phase && e.locator.conversationId === _
                      ? e.locator
                      : { conversationId: _, hostId: A }
                ;((0, eC._x)({
                  locator: a,
                  surface: "in-window" === e.preferredPresentationSurface ? "in-window" : "main-thread",
                }),
                  W.O1.dispatchMessage("open-in-main-window", { path: (0, p._RT)(a.conversationId) }))
                return
              }
              if (X.current !== l) return
              if (
                !(x || M
                  ? w &&
                    k &&
                    !K &&
                    null == t.get(ep.uD) &&
                    "inactive" === t.get(ep.Bw) &&
                    navigator.mediaDevices?.getUserMedia != null &&
                    "u" > typeof RTCPeerConnection
                  : eV && k) ||
                null == T
              ) {
                let e = "session_already_starting"
                w
                  ? null != T && k
                    ? navigator.mediaDevices?.getUserMedia == null
                      ? (e = "microphone_unavailable")
                      : "u" < typeof RTCPeerConnection && (e = "webrtc_unavailable")
                    : (e = "configuration_not_ready")
                  : (e = "voice_disabled")
                let n = Error(
                  a.formatMessage(
                    {
                      id: "avatarOverlay.realtime.startUnavailable",
                      defaultMessage: "Voice chat is not ready ({reason})",
                    },
                    { reason: e },
                  ),
                )
                if ("microphone_unavailable" === e || "webrtc_unavailable" === e)
                  try {
                    ;((0, em.ox)(
                      n,
                      r.CodexRealtimeVoiceStartupMediaFailureReason
                        .CODEX_REALTIME_VOICE_STARTUP_MEDIA_FAILURE_REASON_MEDIA_APIS_UNAVAILABLE,
                    ),
                      new ef.F6(t, crypto.randomUUID(), i.source, o).fail(
                        r.CodexRealtimeVoiceStartupFailureReason
                          .CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_MICROPHONE_OR_MEDIA_FAILURE,
                        n,
                      ))
                  } catch {}
                throw (N || eB(n), n)
              }
              if (!C && !eq) {
                let e = Error(
                  a.formatMessage({
                    id: "avatarOverlay.realtime.workspaceNotReady",
                    defaultMessage: "Voice chat cannot start until the workspace is ready",
                  }),
                )
                throw (N || eB(e), e)
              }
              R && (0, er.qo)(t)
              let L = (0, eR.ie)(t, "765410072"),
                F =
                  ("composer_button_existing_thread" === i.source && i.voiceModeSupported) || (0, eE.d)(t.get(E.B0, A)),
                q = T.existingThreadVoiceEnabled && F,
                j = q ? T : { ...T, existingThreadVoiceEnabled: !1 },
                $ = L
                  ? `${j.session.basePrompt}

${eh.X7}`
                  : j.session.basePrompt,
                ee = crypto.randomUUID()
              Y.current?.cancel(
                r.CodexRealtimeVoiceStartupFailureReason.CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_SUPERSEDED,
                r.CodexRealtimeVoiceStartupCancellationOrigin
                  .CODEX_REALTIME_VOICE_STARTUP_CANCELLATION_ORIGIN_SUPERSEDED,
              )
              let et = new ef.F6(t, ee, i.source, o)
              ;((Y.current = et), V(N), J(!0), U(null), (H.current = t.get(ep.Fe)), (B.current = t.get(ep.Xz)))
              let ea = new AbortController(),
                ei = !0,
                ev = null
              z.current = (e) => {
                if ((n?.(), ei)) ea.abort()
                else if (!e) return
                return ev?.then((e) => e.stop()).catch(() => {})
              }
              let eA = () => (
                  null != ev ||
                    (ev = ef.F6.trackOperation(
                      et,
                      r.CodexRealtimeVoiceStartupOperation.CODEX_REALTIME_VOICE_STARTUP_OPERATION_MICROPHONE_SETUP,
                      () =>
                        eu.N.start(
                          et.createMediaSetupAnalytics(),
                          () => {
                            if (ei) {
                              if (X.current !== l) throw new DOMException("Voice startup was cancelled", "AbortError")
                              if (R)
                                try {
                                  ;(0, er.qo)(t)
                                } catch {
                                  throw (
                                    ez("user_cancelled"),
                                    new DOMException("Voice startup was cancelled", "AbortError")
                                  )
                                }
                            }
                          },
                          !0,
                          void 0,
                          ea.signal,
                        ),
                    ))
                      .then((e) => {
                        X.current === l &&
                          (et.mark(
                            r.CodexRealtimeVoiceStartupPhase.CODEX_REALTIME_VOICE_STARTUP_PHASE_MICROPHONE_READY,
                          ),
                          e.setMuted(H.current),
                          U(e))
                      })
                      .catch(() => {}),
                  ev
                ),
                eI = () => {
                  ;((0, er.qo)(t),
                    null == n &&
                      (n = t.watch(({ get: e }) => {
                        X.current !== l || "active" === e(ep.Bw) || e(er.VK) || ez("user_cancelled")
                      })))
                }
              ;(R && eI(), (C && !R) || eA())
              let e_ = !1,
                eO = !1,
                eT =
                  r.CodexRealtimeVoiceStartupFailureReason
                    .CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_THREAD_OPEN_OR_CREATE_FAILURE
              await (async () => {
                try {
                  let e = "composer_button_new_thread" === i.source ? i.memoryPreferences : (t.get(en.bz) ?? void 0),
                    n =
                      "composer_button_new_thread" === i.source && void 0 !== i.activeCollaborationMode
                        ? i.activeCollaborationMode
                        : c
                  ;(await (0, ec.x)({
                    scope: t,
                    startupAnalytics: et,
                    activeCollaborationMode:
                      null == n || L || null != v
                        ? n
                        : {
                            mode: "default",
                            settings: {
                              model: n.settings.model,
                              reasoning_effort: n.settings.reasoning_effort,
                              developer_instructions: null,
                            },
                          },
                    activateRealtimeConversation: async (e, n) => {
                      if (C && !R) {
                        if (((R = await (0, ew.VR)(t, { hostId: A, conversationId: e })), X.current !== l))
                          return "app_cancelled"
                        R && eI()
                      }
                      let o =
                        M && "in-window" === i.preferredPresentationSurface && !O
                          ? "main-thread"
                          : i.preferredPresentationSurface
                      ;(et.mark(r.CodexRealtimeVoiceStartupPhase.CODEX_REALTIME_VOICE_STARTUP_PHASE_THREAD_READY),
                        (eT =
                          r.CodexRealtimeVoiceStartupFailureReason
                            .CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_MICROPHONE_OR_MEDIA_FAILURE))
                      let s = await eA().catch((e) => {
                        if (X.current !== l && e instanceof DOMException && "AbortError" === e.name) return null
                        if (N && e instanceof DOMException && "NotAllowedError" === e.name) {
                          let e = Error(ew.zW)
                          throw (
                            et.recordErrorOperation(
                              e,
                              r.CodexRealtimeVoiceStartupOperation
                                .CODEX_REALTIME_VOICE_STARTUP_OPERATION_MICROPHONE_SETUP,
                            ),
                            (0, em.ox)(
                              e,
                              r.CodexRealtimeVoiceStartupMediaFailureReason
                                .CODEX_REALTIME_VOICE_STARTUP_MEDIA_FAILURE_REASON_MICROPHONE_PERMISSION_DENIED,
                            ),
                            e
                          )
                        }
                        throw e
                      })
                      if (
                        null == s ||
                        X.current !== l ||
                        ((eT =
                          r.CodexRealtimeVoiceStartupFailureReason
                            .CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_VOICE_OR_CONFIG_PREPARATION_FAILURE),
                        null != n && (0, en.To)(t, e, n, void 0),
                        (q && C) ||
                          D?.[eS.hW] !== !0 ||
                          (await ef.F6.trackOperation(
                            et,
                            r.CodexRealtimeVoiceStartupOperation
                              .CODEX_REALTIME_VOICE_STARTUP_OPERATION_THREAD_SETTINGS_UPDATE,
                            () => (0, b.V)(t, A).updateThreadSettingsForNextTurn(e, { summary: "detailed" }),
                          )),
                        X.current !== l)
                      )
                        return (
                          et.cancel(
                            r.CodexRealtimeVoiceStartupFailureReason
                              .CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_SUPERSEDED,
                            r.CodexRealtimeVoiceStartupCancellationOrigin
                              .CODEX_REALTIME_VOICE_STARTUP_CANCELLATION_ORIGIN_SUPERSEDED,
                          ),
                          "app_cancelled"
                        )
                      if (R)
                        try {
                          ;(0, er.qo)(t)
                        } catch {
                          return (await ez("user_cancelled"), "app_cancelled")
                        }
                      ;((ei = !1),
                        (eT =
                          r.CodexRealtimeVoiceStartupFailureReason.CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_UNKNOWN))
                      let c = await ed.E.start(t, {
                        analyticsSessionId: ee,
                        codexResponseItemPrefix: j.session.codexResponseItemPrefix,
                        codexResponsesAsItems: j.session.codexResponsesAsItems,
                        conversationId: e,
                        hostId: A,
                        handoffContext: "composer_button_existing_thread" === i.source ? i.handoffContext : void 0,
                        isWorkCall: I,
                        initiallyMicrophoneMuted: H.current,
                        initiallyMuted: B.current,
                        isTransfer: M,
                        microphone: s,
                        outputModality: "audio",
                        onTransfer: async (a, n) => {
                          let o = t.get(eC.qE)?.surface ?? i.preferredPresentationSurface
                          try {
                            if (
                              a.hostId === p.iwv &&
                              (await Promise.all([
                                (0, b.V)(t, a.hostId).loadRecentConversationIds([a.conversationId]),
                                t.query.getOrFetch(eo.cloudAeonByThreadId$, a.conversationId),
                              ]),
                              t.get(ep.uD) !== e)
                            )
                              return
                            ;((G.current = !0),
                              "global-overlay" !== o &&
                                W.O1.dispatchMessage("open-in-main-window", { path: (0, p._RT)(a.conversationId) }),
                              await ed.E.stop(t, e, void 0, { playEndSound: !1, preserveGoal: !0 }),
                              (0, eg.ao)(),
                              await eX({
                                handoffContext: n,
                                isTransfer: !0,
                                locator: a,
                                preferredPresentationSurface: o,
                                source: "composer_button_existing_thread",
                                productExperience: i.productExperience,
                                voiceModeSupported:
                                  a.hostId === A ? F : a.hostId === p.iwv || (0, eE.d)(t.get(E.B0, a.hostId)),
                              }))
                          } catch (t) {
                            let e = { stack: [], error: void 0, hasError: !1 }
                            try {
                              throw (
                                (G.current = !1),
                                (0, Q._)(e, ex.appServices.realtimeVoice?.cancelTransfer(), !1),
                                eB(t),
                                t
                              )
                            } catch (t) {
                              ;((e.error = t), (e.hasError = !0))
                            } finally {
                              ;(0, Z._)(e)
                            }
                          }
                        },
                        preferredPresentationSurface: o,
                        prompt: $,
                        realtimeContinuity: j.session.continuity,
                        realtimeContinuityPrompt: j.session.continuityPrompt,
                        realtimeEndInstructions: q ? j.session.realtimeEndInstructions : void 0,
                        realtimeMemorySummaryEnabled: j.session.memorySummaryEnabled && !0 === t.get(en.Wk, e),
                        realtimeMemorySummaryPrompt: j.session.memorySummaryPrompt,
                        realtimeSessionOverrides: j.session.overrides,
                        realtimeStartInstructions: q ? j.session.realtimeStartInstructions : void 0,
                        source: i.source,
                        miniAppearance: d,
                        miniBuiltInPetId: h,
                        startupAnalytics: et,
                        greetingEnabled: j.session.greetingEnabled,
                        userName: S?.displayName ?? null,
                      })
                      if (((G.current = !1), (eO = "active" === c), "active" !== c)) {
                        if ("user_cancelled" === c || X.current !== l) return c
                        if ("busy" === c)
                          throw (
                            (eT =
                              r.CodexRealtimeVoiceStartupFailureReason
                                .CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_BUSY_OR_HOST_CLAIM_FAILURE),
                            Error(
                              a.formatMessage({
                                id: "avatarOverlay.realtime.sessionAlreadyStarting",
                                defaultMessage: "Voice chat is already active or starting in another window",
                              }),
                            )
                          )
                        throw Error(
                          a.formatMessage({
                            id: "avatarOverlay.realtime.startInterrupted",
                            defaultMessage: "Voice chat was interrupted before the session could start",
                          }),
                        )
                      }
                      return (et.mark(r.CodexRealtimeVoiceStartupPhase.CODEX_REALTIME_VOICE_STARTUP_PHASE_ACTIVE),
                      X.current !== l)
                        ? (ed.E.cancelStart(t), "app_cancelled")
                        : (N && (0, eC._x)({ locator: { conversationId: e, hostId: A }, surface: "main-thread" }),
                          "active")
                    },
                    agentMode: u,
                    currentLocalExecutionCwd: s.cwd ?? "",
                    intent: f,
                    memoryPreferences: e,
                    onStartError: (e) => {
                      N || eB(e)
                    },
                    serviceTier: y.serviceTierForRequest,
                    permissionProfileId: m,
                    projectId: "composer_button_new_thread" === i.source ? i.projectId : void 0,
                    pageCompanion: v,
                    shouldSendPermissionOverrides: g,
                    treatment: j,
                    workspaceRootsForLocalExecution: [],
                  }),
                    eO ||
                      et.cancel(
                        X.current === l
                          ? r.CodexRealtimeVoiceStartupFailureReason
                              .CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_USER_CANCELLED
                          : r.CodexRealtimeVoiceStartupFailureReason
                              .CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_SUPERSEDED,
                        X.current === l
                          ? r.CodexRealtimeVoiceStartupCancellationOrigin
                              .CODEX_REALTIME_VOICE_STARTUP_CANCELLATION_ORIGIN_UNKNOWN
                          : r.CodexRealtimeVoiceStartupCancellationOrigin
                              .CODEX_REALTIME_VOICE_STARTUP_CANCELLATION_ORIGIN_SUPERSEDED,
                      ))
                } catch (e) {
                  throw ((e_ = !0), V(!1), eO || et.fail(eT, e), e)
                }
              })().finally(() => {
                ;(X.current === l && (z.current?.(), (z.current = null), J(!1), e_ || eU()),
                  Y.current === et && (Y.current = null))
              })
            },
            eW = (0, f.useEffectEvent)(eX),
            ez = async (e) => {
              let a = "startup_timeout" === e,
                i = z.current?.(a)
              ;((z.current = null),
                Y.current?.cancel(
                  r.CodexRealtimeVoiceStartupFailureReason.CODEX_REALTIME_VOICE_STARTUP_FAILURE_REASON_USER_CANCELLED,
                  a
                    ? r.CodexRealtimeVoiceStartupCancellationOrigin
                        .CODEX_REALTIME_VOICE_STARTUP_CANCELLATION_ORIGIN_HOST_TIMEOUT
                    : r.CodexRealtimeVoiceStartupCancellationOrigin
                        .CODEX_REALTIME_VOICE_STARTUP_CANCELLATION_ORIGIN_USER_ACTION,
                ),
                (X.current += 1),
                U(null),
                J(!1),
                V(!1))
              let n = t.get(ep.uD)
              ;(ed.E.cancelStart(t, e),
                null == n && (t.resolve(ep.Fe).set(!1), t.resolve(ep.Xz).set(!1)),
                a && (await i))
            },
            eY = (0, f.useEffectEvent)(ez)
          ;((0, f.useEffect)(
            () => () => {
              let e = Y.current
              e?.finishSession("app_unmounted")
              let a = t.get(ep.Bw)
              ;((0, eO.E)(a, "active", "stopping")
                ? ("stopping" === a && (X.current += 1), z.current?.(), (z.current = null))
                : eY("user_cancelled"),
                null != eL.current && window.clearTimeout(eL.current))
            },
            [t],
          ),
            (0, f.useEffect)(() => {
              let e = { stack: [], error: void 0, hasError: !1 }
              try {
                let t = ex.appServices.realtimeVoiceRuntime
                if (null == t || !eF || M) return
                return (
                  (0, Q._)(
                    e,
                    t.registerRealtimeStarter(
                      async (e) => {
                        await eW(e)
                      },
                      async (e) => {
                        await eY(e)
                      },
                      eq,
                    ),
                    !1,
                  ),
                  () => {
                    let e = { stack: [], error: void 0, hasError: !1 }
                    try {
                      ;(0, Q._)(e, t.unregisterRealtimeStarter(), !1)
                    } catch (t) {
                      ;((e.error = t), (e.hasError = !0))
                    } finally {
                      ;(0, Z._)(e)
                    }
                  }
                )
              } catch (t) {
                ;((e.error = t), (e.hasError = !0))
              } finally {
                ;(0, Z._)(e)
              }
            }, [eq, eF, M]))
          let eG = () => {
            V(!1)
          }
          ;((0, W.JX)("avatar-overlay-explicit-pet-opened", eG),
            (0, W.JX)("notch-overlay-expand", eG),
            (0, f.useLayoutEffect)(() => {
              if ("inactive" !== N) {
                $.current = !0
                return
              }
              if (G.current) {
                ;((G.current = !1), ($.current = !1))
                return
              }
              if ($.current) {
                if (K) {
                  $.current = !1
                  return
                }
                ;(($.current = !1), ex.appServices.realtimeVoiceRuntime?.completeRealtimeSession())
              }
            }, [K, N]))
          let e$ = null == _ || "active" !== N,
            eK = N
          return (
            ("active" !== N && "inactive" !== L.phase && null != L.transferDestination) || (K && "inactive" === N)
              ? (eK = "starting")
              : "inactive" === N && F && (eK = "stopping"),
            {
              canStart: ej,
              caption: R,
              conversationId: _,
              isMicrophoneMuted: O,
              isMuted: T,
              phase: eK,
              startError: eP,
              start: async () => {
                if (ej) {
                  eH()
                  try {
                    await ex.appServices.realtimeVoiceRuntime?.requestRealtimeStart(
                      { source: "avatar_overlay_button_new_thread" },
                      void 0,
                    )
                  } catch (e) {
                    ;(eT.v.error("Failed to request realtime voice from the avatar overlay", {
                      safe: {},
                      sensitive: { error: e },
                    }),
                      eB(e))
                  }
                }
              },
              stop: async () => {
                let e = t.get(ep.uD),
                  a = t.get(ep.Bw)
                if (K && (null == e || "active" !== a)) {
                  ;(await ez("user_cancelled"), eU())
                  return
                }
                null != e && "inactive" !== a && (await ed.E.stop(t, e))
              },
              voiceActivity: k,
              toggleMicrophoneMute: () => {
                if (eD) {
                  let e = !t.get(ep.Fe)
                  ;((H.current = e),
                    null == _ ? (q.setMuted(e), t.resolve(ep.Fe).set(e)) : ed.E.toggleMicrophoneMute(t, _))
                  return
                }
                e$ || ((H.current = !t.get(ep.Fe)), ed.E.toggleMicrophoneMute(t, _))
              },
              toggleMute: () => {
                if (eD) {
                  ;((B.current = !t.get(ep.Xz)), null == _ ? t.resolve(ep.Xz).set(B.current) : ed.E.toggleMute(t, _))
                  return
                }
                e$ || ((B.current = !t.get(ep.Xz)), ed.E.toggleMute(t, _))
              },
            }
          )
        })({ selectedAvatar: aP, isPetVisible: ak }),
        aY = ar ?? az,
        aG = (0, d.L7)((0, o.yv)(ev.Rq)),
        a$ = aB && "active" !== aY.phase,
        aK = "inactive" === aY.phase && a$ ? "starting" : aY.phase,
        aQ = (0, d.L7)((0, o.yv)(ey._A)),
        aZ = "inactive" !== aQ.phase && null != aQ.transferDestination,
        aJ = (0, d.L7)((0, o.yv)(eC.qE)),
        a0 = aJ?.surface ?? null,
        a1 = aH && "global-overlay" === a0 && aJ?.handoff != null,
        a2 = null == aQ || "inactive" === aQ.phase ? null : aQ.locator,
        a5 = ar?.isSessionActive ?? (null != aQ && "inactive" !== aQ.phase)
      t1[2] !== aY.conversationId || t1[3] !== aQ || t1[4] !== ar
        ? ((l =
            null == ar
              ? (0, ey.FM)(aQ, aY.conversationId)
              : "active" === ar.phase || ("stopping" === ar.phase && "idle" !== ar.voiceActivity)),
          (t1[2] = aY.conversationId),
          (t1[3] = aQ),
          (t1[4] = ar),
          (t1[5] = l))
        : (l = t1[5])
      let a3 = l,
        a4 = "inactive" !== aK && (a5 || "starting" === aY.phase) && (null == a0 || "global-overlay" === a0),
        [a6, a7] = (0, f.useState)(!1),
        [a8, ie] = (0, f.useState)(null),
        it = ar?.petOpenIntent ?? a6,
        ia = a4 ? aK : "inactive",
        ii = !aL && (aH ? a5 && !a4 && !it : (a5 || a4) && !(aU && (a4 || it))),
        io = aU && a4 && aY.isMuted,
        ir = io ? (aG ?? aY.caption) : null
      t1[6] !== a2 ? ((c = { locator: a2, hideWhileResponding: !0 }), (t1[6] = a2), (t1[7] = c)) : (c = t1[7])
      let il = (0, d.L7)((0, o.WT)(eP.l, c))
      t1[8] !== a5 || t1[9] !== a2 || t1[10] !== aH
        ? ((u = {
            enabled: a5,
            isEligible: !0,
            locator: a2,
            surface: "global-overlay",
            usesNativeOverlayTransition: aH,
          }),
          (t1[8] = a5),
          (t1[9] = a2),
          (t1[10] = aH),
          (t1[11] = u))
        : (u = t1[11])
      let is = (0, eC.cr)(u),
        ic = (0, eC.UB)(a2),
        iu = a2?.hostId
      t1[12] !== a4 || t1[13] !== iu
        ? ((h = { enabled: a4, hostId: iu }), (t1[12] = a4), (t1[13] = iu), (t1[14] = h))
        : (h = t1[14])
      let { data: id } = (0, _.Ad)(h),
        ip = (0, v.A)(),
        ih = (0, d.L7)((0, o.yv)(eN.b_)),
        im = (0, d.L7)(aR),
        ig = (0, d.L7)(aO),
        [iv, iy] = (0, f.useState)(!0),
        iw = (0, d.L7)((0, o.yv)(nT)) ?? (0, eJ.TB)(nO, !0),
        [iC, ib] = (0, f.useState)(null),
        iM = iw || null != iC,
        [iE, ix] = (0, f.useState)(!1),
        [iA] = (0, f.useState)(n5),
        [iI, iS] = (0, f.useState)(!1),
        [i_, iR] = (0, f.useState)(!1),
        iO = ar?.petControlsAppearance ?? p.JCZ,
        [iT, ik] = (0, f.useState)(""),
        iP = (0, f.useRef)(0)
      t1[15] === Symbol.for("react.memo_cache_sentinel") ? ((w = []), (t1[15] = w)) : (w = t1[15])
      let [iN, iL] = (0, f.useState)(w),
        iD = (0, d.L7)((0, o.yv)(V.gy)),
        iF = (0, d.L7)((0, o.yv)(V.PA)),
        iV = (0, d.L7)((0, o.yv)(V.a$)),
        iq = iD.length > 0 || iF.length > 0 || iV.length > 0,
        ij = (0, f.useRef)(0),
        iU = (0, f.useRef)(0)
      t1[16] === Symbol.for("react.memo_cache_sentinel") ? ((M = new Set()), (t1[16] = M)) : (M = t1[16])
      let iH = (0, f.useRef)(M),
        iB = (0, G.Qz)(G.fI),
        [iX, iW] = (0, f.useState)(void 0),
        { activeMode: iz } = (0, j.c)(null)
      t1[17] !== iz.settings.model || t1[18] !== ip || t1[19] !== ax
        ? ((x = { scope: ax, conversationId: null, intl: ip, model: iz.settings.model }),
          (t1[17] = iz.settings.model),
          (t1[18] = ip),
          (t1[19] = ax),
          (t1[20] = x))
        : (x = t1[20])
      let { supportsImageInputs: iY, notifyImageInputUnsupported: iG } = (0, B.I)(x)
      t1[21] !== ip || t1[22] !== iB || t1[23] !== iG || t1[24] !== ax || t1[25] !== iY
        ? ((A = () =>
            (0, F.F)({
              scope: ax,
              attachmentGeneration: iU,
              canceledPendingFileAttachmentIds: iH.current,
              canCopyBrowserFileAttachments: !1,
              composerMode: "local",
              executionHostConfig: iB,
              executionHostId: G.fI,
              intl: ip,
              notifyImageInputUnsupported: iG,
              supportsImageInputs: iY,
              setAddedFiles: (e) => (0, V.Rh)(ax, "addedFiles", e),
              setFileAttachments: (e) => (0, V.Rh)(ax, "fileAttachments", e),
              setImageAttachments: (e) => (0, V.Rh)(ax, "imageAttachments", e),
              setPendingFileAttachments: (e) => ax.resolve(q.UF).set(e),
            })),
          (t1[21] = ip),
          (t1[22] = iB),
          (t1[23] = iG),
          (t1[24] = ax),
          (t1[25] = iY),
          (t1[26] = A))
        : (A = t1[26])
      let i$ = A
      ;(t1[27] !== ax
        ? ((I = () => () => {
            ;((iU.current = iU.current + 1), (ij.current = ij.current + 1), (0, q.Se)(ax))
          }),
          (S = [ax, iU]),
          (t1[27] = ax),
          (t1[28] = I),
          (t1[29] = S))
        : ((I = t1[28]), (S = t1[29])),
        (0, f.useEffect)(I, S),
        t1[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((T = { pendingCaptureCount: 0, response: void 0, startsCollapsed: !1 }), (t1[30] = T))
          : (T = t1[30]))
      let [iK, iZ] = (0, f.useState)(T)
      t1[31] === Symbol.for("react.memo_cache_sentinel") ? ((k = new Map()), (t1[31] = k)) : (k = t1[31])
      let iJ = (0, f.useRef)(k),
        i0 = (0, f.useRef)(0),
        i1 = iT.length > 0 || iN.length > 0 || iq || iK.pendingCaptureCount > 0
      ;(t1[32] === Symbol.for("react.memo_cache_sentinel") ? ((D = []), (t1[32] = D)) : (D = t1[32]),
        t1[33] !== aM ? ((J = { resetRevision: aM, starts: D }), (t1[33] = aM), (t1[34] = J)) : (J = t1[34]))
      let [i2, i5] = (0, f.useState)(J)
      t1[35] !== aM || t1[36] !== i2.resetRevision || t1[37] !== i2.starts
        ? ((eq = i2.resetRevision === aM ? i2.starts : []),
          (t1[35] = aM),
          (t1[36] = i2.resetRevision),
          (t1[37] = i2.starts),
          (t1[38] = eq))
        : (eq = t1[38])
      let i3 = eq
      ;(t1[39] === Symbol.for("react.memo_cache_sentinel") ? ((eU = []), (t1[39] = eU)) : (eU = t1[39]),
        t1[40] !== aM ? ((eH = { resetRevision: aM, flights: eU }), (t1[40] = aM), (t1[41] = eH)) : (eH = t1[41]))
      let [i6, i7] = (0, f.useState)(eH)
      t1[42] !== ac ? ((eB = ac.flatMap(n2)), (t1[42] = ac), (t1[43] = eB)) : (eB = t1[43])
      let i8 = (0, d.L7)((0, o.WT)(eV.iS, eB)),
        [i9, ns] = (0, f.useState)(null),
        [nf, ng] = (0, f.useState)(!1)
      ;(t1[44] === Symbol.for("react.memo_cache_sentinel")
        ? ((eX = () => {
            let e = () => ng(!1)
            return (window.addEventListener("blur", e), () => window.removeEventListener("blur", e))
          }),
          (eW = []),
          (t1[44] = eX),
          (t1[45] = eW))
        : ((eX = t1[44]), (eW = t1[45])),
        (0, f.useEffect)(eX, eW))
      let nv = (0, f.useRef)(null),
        nw = "editor" === i9,
        [nC, nb] = (0, f.useState)(null),
        [nM, nE] = (0, f.useState)(null),
        [nx, nA] = (0, f.useState)(!1),
        [nI, nS] = (0, f.useState)(null),
        [nk, nL] = (0, f.useState)(null)
      t1[46] === Symbol.for("react.memo_cache_sentinel") ? ((ez = []), (t1[46] = ez)) : (ez = t1[46])
      let [nD, nF] = (0, f.useState)(ez)
      t1[47] === Symbol.for("react.memo_cache_sentinel") ? ((eY = {}), (t1[47] = eY)) : (eY = t1[47])
      let [nV, nq] = (0, f.useState)(eY),
        [nj, nU] = (0, f.useState)(0),
        [nH, nB] = (0, f.useState)(null),
        [n4, n6] = (0, f.useState)(n1),
        [n7, n8] = (0, f.useState)(n0),
        [n9, oe] = (0, f.useState)()
      void 0 !== n9 ||
        (void 0 !== t5 && !t5) ||
        aL ||
        null == al ||
        (0, L._I)(al, as) ||
        oe(
          ((t = al),
          (0, eJ.TB)(nR, []).includes(t.id)
            ? null
            : { avatarId: t.id, petName: t.displayName, startedAtMs: Date.now() }),
        )
      let ot =
          null == n9
            ? null
            : (function ({ intl: e, petName: t, startedAtMs: a }) {
                return {
                  action: null,
                  body: e.formatMessage({
                    id: "avatarOverlay.firstAwake.body",
                    defaultMessage: "I'm here to help keep your ChatGPT sessions moving",
                  }),
                  controlTarget: null,
                  expiresAtMs: a + 8e3,
                  id: "first-awake",
                  isLoading: !1,
                  kind: "first-awake",
                  level: "info",
                  localConversationId: null,
                  notificationPreferenceId: null,
                  source: "local",
                  title: e.formatMessage(
                    { id: "avatarOverlay.firstAwake.title", defaultMessage: "Hi, I'm {petName}" },
                    { petName: t },
                  ),
                  turnKey: null,
                  updatedAtMs: a,
                  waitingRequest: null,
                }
              })({ intl: ip, petName: n9.petName, startedAtMs: n9.startedAtMs }),
        oa = (function ({ activities: e, intl: t, nowMs: a = Date.now(), realtimeThreadId: i }) {
          return e.flatMap((e) => {
            var n
            if (null == i || e.realtimeThread.conversationId !== i || a >= $(e)) return []
            let o = (function (e, t) {
              switch (e.kind) {
                case "thread-created":
                  return {
                    body:
                      e.prompt ??
                      t.formatMessage({
                        id: "realtimeVoice.taskCreated.body",
                        defaultMessage: "Working on delegated request",
                      }),
                    title:
                      null == e.taskTitle
                        ? t.formatMessage({ id: "realtimeVoice.taskCreated.title", defaultMessage: "Created chat" })
                        : t.formatMessage(
                            { id: "realtimeVoice.taskCreatedWithTitle.title", defaultMessage: "Created chat: {title}" },
                            { title: e.taskTitle },
                          ),
                  }
                case "thread-message": {
                  let a
                  return (
                    (a =
                      "from-task" === e.direction
                        ? "completed" === e.taskStatus
                          ? null == e.taskTitle
                            ? t.formatMessage({
                                id: "realtimeVoice.taskReturned.title",
                                defaultMessage: "Task returned",
                              })
                            : t.formatMessage(
                                {
                                  id: "realtimeVoice.taskReturnedWithTitle.title",
                                  defaultMessage: "Returned from {title}",
                                },
                                { title: e.taskTitle },
                              )
                          : null == e.taskTitle
                            ? t.formatMessage({ id: "realtimeVoice.taskUpdate.title", defaultMessage: "Task update" })
                            : t.formatMessage(
                                {
                                  id: "realtimeVoice.taskUpdateWithTitle.title",
                                  defaultMessage: "Update from {title}",
                                },
                                { title: e.taskTitle },
                              )
                        : null == e.taskTitle
                          ? t.formatMessage({
                              id: "realtimeVoice.taskMessageSent.title",
                              defaultMessage: "Message sent",
                            })
                          : t.formatMessage(
                              { id: "realtimeVoice.taskMessageSentWithTitle.title", defaultMessage: "Sent to {title}" },
                              { title: e.taskTitle },
                            )),
                    {
                      body:
                        e.message ??
                        (function (e, t) {
                          switch (e.taskStatus) {
                            case "pending":
                            case "running":
                              return t.formatMessage({
                                id: "realtimeVoice.taskUpdate.running",
                                defaultMessage: "Task is still working",
                              })
                            case "completed":
                              return t.formatMessage({
                                id: "realtimeVoice.taskUpdate.completed",
                                defaultMessage: "Task finished",
                              })
                            case "interrupted":
                              return t.formatMessage({
                                id: "realtimeVoice.taskUpdate.interrupted",
                                defaultMessage: "Task was interrupted",
                              })
                            case "failed":
                              return t.formatMessage({
                                id: "realtimeVoice.taskUpdate.failed",
                                defaultMessage: "Task failed",
                              })
                            case "stopped":
                              return t.formatMessage({
                                id: "realtimeVoice.taskUpdate.stopped",
                                defaultMessage: "Task stopped",
                              })
                            case "not-found":
                              return t.formatMessage({
                                id: "realtimeVoice.taskUpdate.notFound",
                                defaultMessage: "Chat is no longer available",
                              })
                            case null:
                              return t.formatMessage({
                                id: "realtimeVoice.taskUpdate.generic",
                                defaultMessage: "Task sent an update",
                              })
                          }
                        })(e, t),
                      title: a,
                    }
                  )
                }
              }
            })(e, t)
            return [
              {
                action: { path: (0, p._RT)(e.task.threadId) },
                body: o.body,
                controlTarget:
                  null == e.task.pendingWorktreeId
                    ? { type: "app-server-conversation", conversationId: e.task.threadId }
                    : null,
                expiresAtMs: $(e),
                id: e.id,
                isLoading: !1,
                kind: "multi-agent",
                level:
                  "thread-created" === (n = e).kind || "to-task" === n.direction
                    ? "info"
                    : "failed" === n.taskStatus || "not-found" === n.taskStatus
                      ? "danger"
                      : "completed" === n.taskStatus
                        ? "success"
                        : "info",
                localConversationId: null == e.task.pendingWorktreeId ? e.task.threadId : null,
                notificationPreferenceId:
                  null == e.task.pendingWorktreeId ? (0, Y.z)(e.task.threadId, e.task.hostId) : null,
                source: e.task.hostId === G.fI ? "local" : "remote-host",
                title: o.title,
                turnKey: e.id,
                updatedAtMs: e.occurredAtMs,
                usesLiveConversationState: !1,
                waitingRequest: null,
              },
            ]
          })
        })({ activities: ih.activities, intl: ip, nowMs: n7, realtimeThreadId: aY.conversationId })
      t1[48] !== ip ||
      t1[49] !== aU ||
      t1[50] !== a4 ||
      t1[51] !== il ||
      t1[52] !== a2 ||
      t1[53] !== id ||
      t1[54] !== ar?.statusText
        ? ((eG =
            ar?.statusText ??
            (aU && a4 && null != a2
              ? (function ({ intl: e, resolvedApps: t, status: a }) {
                  if (null == a) return null
                  let i = (0, K.i)({ intl: e, resolvedApps: t, status: a })
                  if (null == i) return null
                  let { additionalToolsLabel: n, label: o } = i
                  return null == n ? o : `${o} \xb7 ${n}`
                })({ intl: ip, resolvedApps: id, status: il })
              : null)),
          (t1[48] = ip),
          (t1[49] = aU),
          (t1[50] = a4),
          (t1[51] = il),
          (t1[52] = a2),
          (t1[53] = id),
          (t1[54] = ar?.statusText),
          (t1[55] = eG))
        : (eG = t1[55])
      let oi = eG
      t1[56] !== i8 || t1[57] !== n4 || t1[58] !== ac
        ? ((e$ = (function (e, t, a) {
            let i = null
            for (let n of t) {
              let t = null == n.localConversationId ? void 0 : a.get(n.localConversationId)
              null != t &&
                null != n.turnKey &&
                (i ?? e).has(t) &&
                null == (i ?? e).get(t) &&
                (null == i && (i = new Map(e)), i.set(t, n.turnKey))
            }
            return i ?? e
          })(n4, ac, i8)),
          (t1[56] = i8),
          (t1[57] = n4),
          (t1[58] = ac),
          (t1[59] = e$))
        : (e$ = t1[59])
      let on = e$
      ;(on !== n4 && n6(on),
        t1[60] !== ir || t1[61] !== oi || t1[62] !== aD
          ? ((eK = (null != ir && "" !== ir.trim()) || (aD && null != oi && "" !== oi.trim())),
            (t1[60] = ir),
            (t1[61] = oi),
            (t1[62] = aD),
            (t1[63] = eK))
          : (eK = t1[63]))
      let oo = eK
      t1[64] !== ii || t1[65] !== ac
        ? ((eQ = ii ? [] : ac), (t1[64] = ii), (t1[65] = ac), (t1[66] = eQ))
        : (eQ = t1[66])
      let or = (function ({
          clientThreadIdsByConversationId: e,
          dismissedNotificationTurnKeys: t,
          extraNotifications: a = [],
          latestActivityFirst: i = !1,
          mutedNotificationPreferenceIds: n,
          nowMs: o = Date.now(),
          sessions: r,
        }) {
          let l = new Map(
            a
              .flatMap((e) =>
                (null != e.expiresAtMs && o >= e.expiresAtMs) ||
                (null != e.notificationPreferenceId && n.includes(e.notificationPreferenceId)) ||
                t?.get(e.id) === e.turnKey
                  ? []
                  : [
                      {
                        expiresAtMs: e.expiresAtMs,
                        key: e.id,
                        notification: e,
                        notificationPriority: i && "session" === e.kind ? aS.running.priority : a_[e.kind],
                        sortAtMs: e.updatedAtMs,
                        updatedAtMs: e.updatedAtMs,
                      },
                    ],
              )
              .map((e) => [e.notification.id, e]),
          )
          for (let a of r) {
            let r = null == a.localConversationId ? void 0 : e?.get(a.localConversationId)
            if (
              (null != r && ("idle" !== a.status || null != a.turnKey || n.includes(a.key)) && l.delete(r),
              n.includes(a.key))
            )
              continue
            let s = (function (e, t) {
              var a
              let i = aS[e.status]
              if (null == i || !e.showInNotificationTray) return null
              let n = null == i.lifetimeMs ? null : e.updatedAtMs + i.lifetimeMs
              if (null != n && t >= n) return null
              let o = "waiting" === e.status ? e.waitingRequest : null
              return {
                expiresAtMs: n,
                key: e.key,
                notification: {
                  action: { path: e.actionPath },
                  body: e.subtitle,
                  controlTarget: e.controlTarget,
                  expiresAtMs: n,
                  id: e.key,
                  isLoading: "running" === e.status,
                  kind: "session",
                  level: i.level,
                  localConversationId: e.localConversationId,
                  notificationPreferenceId: e.key,
                  source: e.source,
                  title:
                    null == o ? e.title : ((a = e.title), `${o.title} ${o.notificationTitleSeparator ?? "\xb7"} ${a}`),
                  turnKey: e.turnKey,
                  updatedAtMs: e.updatedAtMs,
                  waitingRequest: o,
                },
                notificationPriority: i.priority,
                sortAtMs: e.sortAtMs,
                updatedAtMs: e.updatedAtMs,
              }
            })(a, o)
            null != s &&
              (i && (s.notificationPriority = aS.running.priority),
              (s.notification.id = r ?? s.notification.id),
              t?.get(s.notification.id) !== s.notification.turnKey && l.set(s.notification.id, s))
          }
          let s = [...l.values()]
          return {
            nextNotificationExpiresAtMs: s.reduce(
              (e, t) => (null == t.expiresAtMs || (null != e && e <= t.expiresAtMs) ? e : t.expiresAtMs),
              null,
            ),
            notifications: s
              .sort((e, t) =>
                (function (e, t, a) {
                  let i = e.notificationPriority - t.notificationPriority
                  if (0 !== i) return i
                  let n = a ? t.sortAtMs - e.sortAtMs : t.updatedAtMs - e.updatedAtMs
                  return 0 !== n ? n : e.key.localeCompare(t.key)
                })(e, t, i),
              )
              .map((e) => e.notification),
          }
        })({
          clientThreadIdsByConversationId: i8,
          dismissedNotificationTurnKeys: on,
          extraNotifications: a4
            ? oa
            : ii
              ? []
              : [
                  ...(null == ot ? [] : [ot]),
                  ...i3.map((e) => ({
                    action: null,
                    body: ip.formatMessage(nm.k.creating),
                    controlTarget: null,
                    expiresAtMs: null,
                    id: e.clientThreadId,
                    isLoading: !0,
                    kind: "session",
                    level: "info",
                    localConversationId: null,
                    notificationPreferenceId: null,
                    source: "local",
                    title: e.thread.title,
                    turnKey: null,
                    updatedAtMs: e.startedAtMs,
                    usesLiveConversationState: !1,
                    waitingRequest: null,
                  })),
                ],
          latestActivityFirst: !0,
          mutedNotificationPreferenceIds: aj,
          nowMs: n7,
          sessions: eQ,
        }),
        ol = or.nextNotificationExpiresAtMs,
        os = or.notifications,
        oc = aD || (aW && (aY.canStart || null != aY.startError || a4 || os.length > 0)),
        ou =
          i6.resetRevision === aM && iw
            ? i6.flights.filter((e) =>
                os.some((t) => {
                  let { id: a } = t
                  return a === e.notificationId
                }),
              )
            : []
      ;(i6.resetRevision !== aM || ou.length !== i6.flights.length) && i7({ resetRevision: aM, flights: ou })
      let od = i3.filter(
        (e) =>
          !ac.some(
            (t) =>
              null != t.localConversationId &&
              i8.get(t.localConversationId) === e.clientThreadId &&
              ("idle" !== t.status || null != t.turnKey || aj.includes(t.key)),
          ),
      )
      ;(i2.resetRevision !== aM || od.length !== i3.length) &&
        (eT.v.debug("Quick Chat pending tasks reconciled", {
          safe: { retiredCount: i3.length - od.length, remainingCount: od.length },
        }),
        i5({ resetRevision: aM, starts: od }))
      let op = os.map((e) => ({
        copy: tT({
          completedTurnSummary: aV.get(e.notificationPreferenceId ?? e.id),
          intl: ip,
          latestTurnItems:
            "local" === e.source && !1 !== e.usesLiveConversationState ? t3(e.localConversationId) : void 0,
          notification: e,
          notificationCount: os.length,
          threadDetailLevel: aE,
        }),
        notification: e,
      }))
      t1[67] !== ip || t1[68] !== nk
        ? ((e0 = (e) => {
            let { copy: t, notification: a } = e
            return {
              copy:
                nk?.notificationId === a.id && nk.replacedSubtitle === t.subtitle
                  ? { ...t, subtitle: ip.formatMessage({ id: "avatarOverlay.steering", defaultMessage: "Steering" }) }
                  : t,
              notification: a,
            }
          }),
          (t1[67] = ip),
          (t1[68] = nk),
          (t1[69] = e0))
        : (e0 = t1[69])
      let oh = op.map(e0),
        om = os
          .map((e) =>
            [
              e.id,
              e.title,
              e.body ?? "",
              e.level,
              e.isLoading ? "loading" : "done",
              e.action?.path ?? "",
              null == e.waitingRequest ? "" : tw(e.waitingRequest, ip),
            ].join("\x01"),
          )
          .join("\0")
      t1[70] !== nV
        ? ((e1 = (e) => {
            let { id: t } = e
            return { height: nV[t] ?? p.YMX, id: t }
          }),
          (t1[70] = nV),
          (t1[71] = e1))
        : (e1 = t1[71])
      let of = os.map(e1),
        og = (0, p.jNq)({
          expanded: iE,
          items: of,
          scrollOffset: nj,
          sideSpacingPx: 16,
          viewportRect: { height: ig, left: 0, top: 0, width: p.pFD },
        }),
        ov = ac.some(nJ),
        oy = aD && a4 && "starting" === aK,
        ow =
          iC?.quickChatExpanded === !0 ||
          null != aY.startError ||
          null != i9 ||
          nx ||
          iN.length > 0 ||
          iq ||
          iT.length > 0,
        oC =
          (a4 && !aL) ||
          null != aY.startError ||
          (!aL && (iI || i_ || null != nH)) ||
          ow ||
          (!aL && iM && of.length > 0),
        [ob, oM] = (0, f.useState)(oC)
      ;(oC && !ob && oM(!0),
        t1[72] !== oC || t1[73] !== oy || t1[74] !== iO.compactDismissDelayMs
          ? ((e2 = () => {
              if (oC || oy) return
              let e = window.setTimeout(() => {
                oM(!1)
              }, iO.compactDismissDelayMs)
              return () => window.clearTimeout(e)
            }),
            (e5 = [oC, oy, iO.compactDismissDelayMs]),
            (t1[72] = oC),
            (t1[73] = oy),
            (t1[74] = iO.compactDismissDelayMs),
            (t1[75] = e2),
            (t1[76] = e5))
          : ((e2 = t1[75]), (e5 = t1[76])),
        (0, f.useEffect)(e2, e5))
      let oE = oC || ob,
        ox = (e, t) => {
          let a
          ;(e !== r.CodexMiniQuickChatOpenMethod.CODEX_MINI_QUICK_CHAT_OPEN_METHOD_CLICK || null == nv.current) &&
            ((void 0 !== t && t) || !1 === a8
              ? (a = r.CodexMiniVisibility.CODEX_MINI_VISIBILITY_HIDDEN)
              : null != a8 &&
                (a = oE
                  ? iw && os.length > 0
                    ? r.CodexMiniVisibility.CODEX_MINI_VISIBILITY_EXPANDED_WITH_ACTIVITY_PILLS
                    : r.CodexMiniVisibility.CODEX_MINI_VISIBILITY_EXPANDED
                  : r.CodexMiniVisibility.CODEX_MINI_VISIBILITY_COLLAPSED),
            (nv.current = { openMethod: e, initialVisibility: a }))
        },
        oA = (0, f.useRef)(null),
        oI = (0, f.useRef)(null),
        oS = ex.appServices.avatarOverlay,
        o_ = n_ && null == t2 && null != oS,
        oR = (0, f.useRef)(null),
        oO = (0, f.useRef)(null),
        oT = (0, f.useRef)(null),
        ok = (0, f.useRef)(null),
        oP = (0, f.useRef)(!1),
        oN = (0, f.useRef)(!1),
        oL = (e, t, a, i) => {
          let n = void 0 === i ? iE : i
          t8.logProductEvent(
            r.CodexAvatarOverlayEvent,
            (0, P.y)({
              action: e,
              hasRunningLocalSession: ov,
              isNotificationTrayOpen: n,
              isPetVisible: ak,
              isVisible: a8 ?? void 0,
              notification: a,
              notificationCount: os.length,
              selectedAvatar: aP,
              source: t,
            }),
          )
        },
        oD = (0, f.useEffectEvent)((e) => {
          oL(e, r.CodexAvatarOverlaySource.CODEX_AVATAR_OVERLAY_SOURCE_UNSPECIFIED)
        })
      ;(t1[77] !== n9
        ? ((e3 = () => {
            if (null == n9) return
            let e = (0, eJ.TB)(nR, [])
            e.includes(n9.avatarId) || (0, eJ.jx)(nR, [...e, n9.avatarId])
          }),
          (e4 = [n9]),
          (t1[77] = n9),
          (t1[78] = e3),
          (t1[79] = e4))
        : ((e3 = t1[78]), (e4 = t1[79])),
        (0, f.useEffect)(e3, e4),
        t1[80] !== a8 || t1[81] !== t8 || t1[82] !== oD
          ? ((e6 = () => {
              t8 === z.Cg ||
                null == a8 ||
                (oP.current || ((oP.current = !0), oD(r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_OPENED)),
                a8 &&
                  !oN.current &&
                  ((oN.current = !0), oD(r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_PRESENTED)))
            }),
            (t1[80] = a8),
            (t1[81] = t8),
            (t1[82] = oD),
            (t1[83] = e6))
          : (e6 = t1[83]),
        t1[84] !== a8 || t1[85] !== t8 ? ((e7 = [a8, t8]), (t1[84] = a8), (t1[85] = t8), (t1[86] = e7)) : (e7 = t1[86]),
        (0, f.useEffect)(e6, e7),
        t1[87] === Symbol.for("react.memo_cache_sentinel")
          ? ((e8 = {
              interactiveRegionRef: oI,
              isPaused: () => null != oA.current,
              onInteractiveChange: nZ,
              floatingElementSelectors: nN,
            }),
            (t1[87] = e8))
          : (e8 = t1[87]),
        (0, X.Q)(e8),
        t1[88] !== oS || t1[89] !== iO
          ? ((e9 = () => {
              var e
              if (null == oS) return
              let t =
                  null == (e = oI.current)
                    ? []
                    : nd(e).flatMap((e) => {
                        if (!np(e)) return []
                        let t = ne(e)
                        return null == t ? [] : [t]
                      }),
                a = (function (e, t) {
                  let a = e?.querySelector('[data-avatar-overlay-hit-region="mascot"]')
                  if (null == e || null == a) return []
                  let i = a.getBoundingClientRect(),
                    n = a.offsetWidth ? i.width / a.offsetWidth : 1,
                    o = a.offsetHeight ? i.height / a.offsetHeight : 1,
                    r = Array.from(e.querySelectorAll(nl)).filter((e) => {
                      if (!np(e)) return !1
                      let t = 1
                      for (let a = e; null != a; a = a.parentElement)
                        t *= Number(window.getComputedStyle(a).opacity || 1)
                      return t > 0.01
                    }),
                    l = r.some((e) => "mascot-badge" === e.dataset.avatarOverlayNativeSurfaceId),
                    s = e.querySelector('[data-avatar-overlay-proximity-region="quick-chat"]')
                  return null != s
                    ? [s, ...r.filter((e) => e.dataset.avatarOverlayNativeSurfaceId?.startsWith("activity-"))].flatMap(
                        (e) => {
                          let t = ne(e)
                          return null == t ? [] : [t]
                        },
                      )
                    : r.flatMap((e) => {
                        let a = e.dataset.avatarOverlayNativeSurfaceId
                        if (a?.startsWith("activity-")) {
                          let t = ne(e)
                          return null == t ? [] : [t]
                        }
                        if (!(0, eO.E)(a, "mascot-badge", "voice-controls", "voice-microphone", "voice-output"))
                          return []
                        let r = (0, ae.PO)(t),
                          s = Math.round(t.compactOffsetX) - r / 2,
                          c = Math.round(i.height / o + t.compactOffsetY),
                          u = (0, ae.oO)({
                            controlGap: t.hoverControlGap,
                            controlSize: t.hoverControlSize,
                            mascot: { left: 0, top: 0, width: i.width / n, height: i.height / o },
                            offsetX: t.hoverOffsetX,
                            offsetY: t.hoverOffsetY,
                            showsNotificationBadge: l,
                            surfaceId: a,
                          }),
                          d = Math.min(s, u.x - t.hoverControlSize / 2),
                          p = Math.min(c, u.y)
                        return [
                          {
                            left: i.left + i.width / 2 + d * n,
                            top: i.top + p * o,
                            width: (Math.max(s + r, u.x + t.hoverControlSize / 2) - d) * n,
                            height: (Math.max(c + t.compactControlHeight, u.y + t.hoverControlSize) - p) * o,
                          },
                        ]
                      })
                })(oI.current, iO)
              ;(s()(oO.current, t) && s()(oT.current, a)) ||
                ((oO.current = t), (oT.current = a), oS.setPointerRegions(t, a)[Symbol.dispose]())
            }),
            (t1[88] = oS),
            (t1[89] = iO),
            (t1[90] = e9))
          : (e9 = t1[90]))
      let oF = e9
      t1[91] !== oF
        ? ((te = () => {
            null == ok.current &&
              (ok.current = window.requestAnimationFrame(() => {
                ;((ok.current = null), oF())
              }))
          }),
          (t1[91] = oF),
          (t1[92] = te))
        : (te = t1[92])
      let oV = te,
        oq = (0, f.useEffectEvent)(() => {
          let e = {}
          for (let t of oI.current?.querySelectorAll('[data-avatar-overlay-native-surface-id^="activity-"]') ?? []) {
            let a = t.dataset.avatarOverlayNativeSurfaceId?.slice(9),
              i = t.querySelector("[data-avatar-overlay-activity-content]"),
              n = null == i ? t.offsetHeight : i.offsetHeight + t.offsetHeight - t.clientHeight
            null == a || n <= 0 || nV[a] === n || (e[a] = n)
          }
          if (0 !== Object.keys(e).length) {
            if (
              (eT.v.debug("Avatar overlay activity target heights changed", {
                safe: { changedCount: Object.keys(e).length, maximumHeightPx: Math.max(...Object.values(e)) },
              }),
              iE &&
                null != nI &&
                null != e[nI.notificationId] &&
                os.some((e) => {
                  let { id: t, turnKey: a } = e
                  return t === nI.notificationId && a === nI.turnKey
                }))
            ) {
              let t = (function (e, t, a) {
                let { items: i, maxViewportHeight: n, viewportRect: o } = e,
                  r = 0
                for (let { itemId: e, itemHeight: l, presentationRect: s } of i) {
                  let c = (t[e] ?? l) - l
                  if (((r += c), a === e)) {
                    let e = s.top - o.top,
                      t = e + l,
                      a = t + r - n
                    return c > 0 && t > 0 && e < n && a > 0 ? a + o.top - i[0].presentationRect.top : null
                  }
                }
                return null
              })(og, e, nI.notificationId)
              null != t && nU(t)
            }
            nq((t) => ({ ...t, ...e }))
          }
        }),
        oj = () => {
          var e, t, a, i
          let n = (function (e, { includeInertSurfaces: t = !1 } = {}) {
            if (null == e) return null
            let a = (function (e) {
                if (null == e || nh(e)) return null
                let t = e.getBoundingClientRect()
                return t.width <= 0 || t.height <= 0 ? null : { width: Math.ceil(t.width), height: Math.ceil(t.height) }
              })(e.querySelector(nt)),
              i = (function (e, t) {
                if (null == e || nh(e)) return null
                let a = e.getBoundingClientRect()
                if (a.width <= 0 || a.height <= 0) return null
                let i = e.querySelector(nr),
                  n = i?.getBoundingClientRect(),
                  o = null != i && i.querySelectorAll(nl).length > 1,
                  r = Array.from(e.querySelectorAll(nl))
                    .filter((e) => (t || null == e.closest("[inert]")) && !nh(e))
                    .map((e) =>
                      o && null != n && n.width > 0 && null != e.closest(no) ? n : e.getBoundingClientRect(),
                    ),
                  l = Math.ceil(
                    Math.max(
                      e.offsetWidth > 0 ? e.offsetWidth : a.width,
                      Math.max(a.right, ...r.map((e) => e.right)) - Math.min(a.left, ...r.map((e) => e.left)),
                    ),
                  ),
                  s = e.querySelector(ni),
                  c = e.querySelector(nn)
                if (null == s || null == c) return { height: Math.ceil(a.height), width: l }
                let u = c.getBoundingClientRect(),
                  d = c.scrollHeight
                if (null != i) {
                  let e = Array.from(c.children).filter((e) => e instanceof HTMLElement && !nh(e)),
                    t = Number.parseFloat(window.getComputedStyle(c).rowGap) || 0
                  d = e.reduce((e, t) => e + t.offsetHeight, 0) + Math.max(0, e.length - 1) * t
                }
                return (
                  (d = Math.max(d, null == n ? 0 : n.bottom - u.top)),
                  { height: Math.ceil(s.getBoundingClientRect().height + d), width: l }
                )
              })(e.querySelector(na), t)
            return null == a ? null : { mascot: a, tray: i }
          })(oI.current)
          if (null == n) return
          let o = oo ? (oI.current?.querySelector('[data-avatar-overlay-size="realtime-caption"]') ?? null) : null,
            r = o?.querySelector('[data-avatar-overlay-native-surface-id="realtime-caption"]'),
            l = null == o || null == r ? null : o.getBoundingClientRect().bottom - r.offsetHeight,
            c = oI.current?.querySelector("[data-avatar-overlay-size='mascot']")?.getBoundingClientRect().top,
            u = {
              ...n,
              isGlobalRealtimeVoiceTransitioning: a$,
              isQuickChatLoading: aw,
              petControlsAppearance: iO,
              presentation: aL ? "quick-chat" : void 0,
              quickChat: aD ? { hasNotifications: os.length > 0, isActivityVisible: iM && os.length > 0 } : void 0,
              quickChatFocusRequestId: nM?.requestId,
              realtimeCaptionAboveMascotPx: null == l || null == c ? 0 : Math.max(0, Math.ceil(c - l)),
              showsPetControls: oc && !aL,
            }
          ;((e = oR.current),
            (t = u),
            (null != e &&
              e.isGlobalRealtimeVoiceTransitioning === t.isGlobalRealtimeVoiceTransitioning &&
              e.isQuickChatLoading === t.isQuickChatLoading &&
              s()(e.petControlsAppearance, t.petControlsAppearance) &&
              e.presentation === t.presentation &&
              s()(e.quickChat, t.quickChat) &&
              e.quickChatFocusRequestId === t.quickChatFocusRequestId &&
              e.realtimeCaptionAboveMascotPx === t.realtimeCaptionAboveMascotPx &&
              e.showsPetControls === t.showsPetControls &&
              e.mascot.width === t.mascot.width &&
              e.mascot.height === t.mascot.height &&
              ((a = e.tray),
              a === (i = t.tray) || (null != a && null != i && a.width === i.width && a.height === i.height))) ||
              ((oR.current = u),
              eT.v.debug("Avatar overlay control layout changed", {
                safe: {
                  usesQuickChatBar: aD,
                  requestedPetVisible: ay,
                  isPetVisible: ak,
                  hasPetAccessory: aD && !aL,
                  mascotWidth: n.mascot.width,
                  mascotHeight: n.mascot.height,
                },
              }),
              (0, eD.r)(
                ex.appServices?.avatarOverlay?.setElementSize({
                  isGlobalRealtimeVoiceTransitioning: a$,
                  isQuickChatLoading: aw,
                  mascot: n.mascot,
                  petControlsAppearance: iO,
                  presentation: u.presentation,
                  quickChat: u.quickChat,
                  quickChatFocusRequestId: u.quickChatFocusRequestId,
                  realtimeCaptionAboveMascotPx: u.realtimeCaptionAboveMascotPx,
                  showsPetControls: u.showsPetControls,
                  tray: u.tray,
                }),
              )))
        },
        oU = (0, f.useEffectEvent)(oj),
        oH = (e, t) => {
          var a, i, n, o
          let l,
            s = oA.current
          if (null == s || s.pointerId !== e.pointerId) return
          ;((oA.current = null), nB(null))
          let c = null
          ;(e.currentTarget instanceof HTMLElement
            ? (c = e.currentTarget)
            : e.target instanceof HTMLElement && (c = e.target),
            c?.hasPointerCapture?.(e.pointerId) && c.releasePointerCapture?.(e.pointerId))
          let {
            hasMoved: u,
            releaseSample: d,
            velocity: p,
          } = ((a = t ? tN(e) : void 0),
          (i = !t && s.usesOrbPhysics),
          {
            hasMoved: null == (l = a ?? (i ? s.samples.at(-1) : void 0)) ? s.hasMoved : tL(s, l),
            releaseSample: l,
            velocity:
              null != l && tL((n = s), (o = l))
                ? (function (e) {
                    let t = (function (e) {
                      let t = e.at(-1)
                      if (null == t) return
                      let a = e.length - 1
                      for (; a > 0;) {
                        let i = e[a - 1]
                        if (null == i || Math.abs(t.screenX - i.screenX) >= 4 || Math.abs(t.screenY - i.screenY) >= 4)
                          break
                        a -= 1
                      }
                      return e[a]
                    })(e)
                    if (null == t) return null
                    let a = e.find((e) => t.timeMs - e.timeMs > 0)
                    if (null == a) return null
                    let i = Math.max(t.timeMs - a.timeMs, 8) / 1e3,
                      n = { x: (t.screenX - a.screenX) / i, y: (t.screenY - a.screenY) / i },
                      o = Math.hypot(n.x, n.y)
                    if (o < 320) return null
                    if (o <= 1600) return n
                    let r = 1600 / o
                    return { x: n.x * r, y: n.y * r }
                  })(tD([...n.samples, o]))
                : null,
          })
          ;(s.beganOnQuickChatBar &&
            eT.v.debug("Quick Chat pointer gesture finished", {
              safe: {
                hasMoved: u,
                isPointerRelease: t,
                startedOnButton: null != s.quickChatClickTarget,
                startedOnExpandedEditor: null != s.quickChatEditorFocusTarget,
              },
            }),
            !t ||
              s.beganOnQuickChatBar ||
              u ||
              (oL(
                r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_MASCOT_CLICKED,
                r.CodexAvatarOverlaySource.CODEX_AVATAR_OVERLAY_SOURCE_MASCOT,
              ),
              a4 && null != a2 ? ic?.() : ap()),
            u &&
              !s.hasMoved &&
              null != d &&
              (0, eD.r)(
                ex.appServices?.avatarOverlay?.moveDrag({ pointerScreenX: d.screenX, pointerScreenY: d.screenY }),
              ))
          let h = d ?? s.samples.at(-1) ?? s
          ;((0, eD.r)(
            ex.appServices?.avatarOverlay?.endDrag({
              altKey: t && !s.usesOrbPhysics && e.altKey,
              pointerScreenX: h.screenX,
              pointerScreenY: h.screenY,
            }),
          ),
            t &&
              s.beganOnQuickChatBar &&
              !u &&
              (null != s.quickChatClickTarget
                ? s.quickChatClickTarget.click()
                : null != s.quickChatEditorFocusTarget &&
                  (ox(r.CodexMiniQuickChatOpenMethod.CODEX_MINI_QUICK_CHAT_OPEN_METHOD_CLICK),
                  o2("editor"),
                  s.quickChatEditorFocusTarget.focus())),
            s.usesOrbPhysics &&
              null != p &&
              (0, eD.r)(
                ex.appServices?.avatarOverlay?.releaseDrag({
                  shouldBounce: !0,
                  velocityX: 3 * p.x,
                  velocityY: 3 * p.y,
                }),
              ))
        }
      t1[93] !== aU || t1[94] !== a4 || t1[95] !== aD
        ? ((tt = (e) => {
            if (0 !== e.button || e.ctrlKey || !(e.target instanceof Element) || null != e.target.closest(".no-drag"))
              return
            ;(e.preventDefault(), e.currentTarget.setPointerCapture?.(e.pointerId))
            let t = a4 && !aU
            ;((oA.current = {
              beganOnQuickChatBar: aD && null != e.target.closest("[data-quick-chat-glass-group]"),
              quickChatClickTarget: aD ? e.target.closest("button") : null,
              quickChatEditorFocusTarget: aD
                ? e.target.closest('[data-avatar-overlay-composition-autofocus="true"][tabindex="0"]')
                : null,
              hasMoved: !1,
              pointerId: e.pointerId,
              samples: [tN(e)],
              screenX: e.screenX,
              screenY: e.screenY,
              usesOrbPhysics: t,
            }),
              nB(null),
              (0, eD.r)(
                ex.appServices?.avatarOverlay?.startDrag({
                  pointerScreenX: e.screenX,
                  pointerScreenY: e.screenY,
                  pointerWindowX: e.clientX,
                  pointerWindowY: e.clientY,
                  usesOrbPhysics: t,
                }),
              ))
          }),
          (t1[93] = aU),
          (t1[94] = a4),
          (t1[95] = aD),
          (t1[96] = tt))
        : (tt = t1[96])
      let oB = tt
      t1[97] !== al?.spriteVersionNumber
        ? ((ta = (e) => {
            let t = oA.current
            if (null == t || t.pointerId !== e.pointerId) return
            let a = tN(e)
            t.samples = tD([...t.samples, a])
            let i = a.screenX - t.screenX,
              n = a.screenY - t.screenY
            ;((Math.abs(i) >= 4 || Math.abs(n) >= 4) &&
              ((t.hasMoved = !0),
              (t.screenX = a.screenX),
              (t.screenY = a.screenY),
              t.usesOrbPhysics ||
                nB((e) =>
                  (function ({ deltaX: e, deltaY: t, previousHeading: a, spriteVersionNumber: i }) {
                    let n
                    if (3 !== i) return e >= 4 ? 90 : e <= -4 ? 270 : 90 === a || 270 === a ? a : null
                    if (4 > Math.abs(e) && 4 > Math.abs(t)) return a
                    let o = ((180 / Math.PI) * Math.atan2(e, -t) + 360) % 360
                    return null != a && 25 >= Math.min((n = Math.abs(o - a)), 360 - n)
                      ? a
                      : (45 * Math.round(o / 45)) % 360
                  })({ deltaX: i, deltaY: n, previousHeading: e, spriteVersionNumber: al?.spriteVersionNumber }),
                )),
              t.hasMoved &&
                (0, eD.r)(
                  ex.appServices?.avatarOverlay?.moveDrag({ pointerScreenX: a.screenX, pointerScreenY: a.screenY }),
                ))
          }),
          (t1[97] = al?.spriteVersionNumber),
          (t1[98] = ta))
        : (ta = t1[98])
      let oX = ta,
        oW = (e, t) => {
          ;(null != e.action &&
            (null == t || "open" === t.intent) &&
            oL(
              r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_NOTIFICATION_OPENED,
              r.CodexAvatarOverlaySource.CODEX_AVATAR_OVERLAY_SOURCE_NOTIFICATION_ROW,
              e,
            ),
            af(e, t))
        }
      t1[99] !== ag
        ? ((ti = (e, t) => {
            ag(e, t)
          }),
          (t1[99] = ag),
          (t1[100] = ti))
        : (ti = t1[100])
      let oz = ti,
        oY = (e) => {
          ;(oL(
            r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_NOTIFICATION_DISMISSED,
            r.CodexAvatarOverlaySource.CODEX_AVATAR_OVERLAY_SOURCE_NOTIFICATION_ROW,
            e,
          ),
            n6((t) => {
              if (t.get(e.id) === e.turnKey) return t
              let a = new Map(t)
              return (a.set(e.id, e.turnKey), a)
            }))
        }
      t1[101] !== ax
        ? ((tn = (e) => {
            ;(0, a9.RZ)(ax, e, !1)
          }),
          (t1[101] = ax),
          (t1[102] = tn))
        : (tn = t1[102])
      let oG = tn
      t1[103] !== oG || t1[104] !== ip
        ? ((to = (e) => {
            let t = e.notificationPreferenceId
            null != t &&
              (async function ({ intl: e, onMuteThreadNotifications: t }) {
                document.dispatchEvent(new PointerEvent("pointercancel"))
                let a = await window.showNativeContextMenu?.([
                  { id: "mute-notification-thread", label: e.formatMessage(a9.OD.muteThreadNotifications) },
                ])
                a?.id === "mute-notification-thread" && t()
              })({
                intl: ip,
                onMuteThreadNotifications: () => {
                  oG(t)
                },
              })
          }),
          (t1[103] = oG),
          (t1[104] = ip),
          (t1[105] = to))
        : (to = t1[105])
      let o$ = to,
        oK = () => {
          ;(oL(
            r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_NOTIFICATION_TRAY_OPENED,
            r.CodexAvatarOverlaySource.CODEX_AVATAR_OVERLAY_SOURCE_NOTIFICATION_ROW,
            void 0,
            !0,
          ),
            ix(!0))
        }
      t1[106] !== nU
        ? ((tr = () => {
            ;(ix(!1), nU(0))
          }),
          (t1[106] = nU),
          (t1[107] = tr))
        : (tr = t1[107])
      let oQ = tr
      t1[108] !== oQ || t1[109] !== ax || t1[110] !== ib
        ? ((tl = () => {
            ;(ib(null), oQ(), (0, eJ.jx)(nO, !0), ax.set(nT, !0))
          }),
          (t1[108] = oQ),
          (t1[109] = ax),
          (t1[110] = ib),
          (t1[111] = tl))
        : (tl = t1[111])
      let oZ = tl
      t1[112] === Symbol.for("react.memo_cache_sentinel")
        ? ((ts = (e, t) => {
            nF((a) => (t ? (a.includes(e) ? a : [...a, e]) : a.filter((t) => t !== e)))
          }),
          (t1[112] = ts))
        : (ts = t1[112])
      let oJ = ts,
        o0 = (e) => {
          let t = os.find((t) => {
            let { id: a } = t
            return a === e
          })
          if (null != t) {
            if (!iE && os.length > 1) return void oK()
            oW(t)
          }
        },
        o1 = nQ,
        o2 = (e, t) => {
          ;(ng(!1),
            null != e && nS(null),
            null != e || i1 || (nv.current = null),
            aD && !aT && (ns(e), null != e && null == i9 && nb(null)),
            (null != e && aD && null != i9 && document.hasFocus()) || o1(null != e, t))
        },
        o5 = async (e, t) => {
          let a = e.trim()
          if (!t9 || 0 === a.length || (0, q.lR)(ax, { promptRawOverride: a, onDeferred: () => iW(t) })) return
          if (!iY && ax.get(V.gy).length > 0) return void iG()
          let i = (0, p.xa2)(),
            n = Date.now(),
            o = {
              clientThreadId: i,
              startedAtMs: n,
              thread: { hostId: G.fI, prompt: a, status: "creating", title: a },
            },
            l = {
              prompt: a,
              turnTrigger: "avatar_quick_chat",
              addedFiles: ax.get(V.a$),
              fileAttachments: ax.get(V.PA),
              imageAttachments: ax.get(V.gy),
              appshotContexts: iN,
              ideContext: null,
            },
            s = l.addedFiles.length > 0 || l.fileAttachments.length > 0 || l.imageAttachments.length > 0,
            c = {
              ...(0, P.y)({
                action: r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_QUICK_CHAT_SENT,
                source: r.CodexAvatarOverlaySource.CODEX_AVATAR_OVERLAY_SOURCE_QUICK_CHAT,
                selectedAvatar: aP,
                isPetVisible: ak,
              }),
              quickChatOpenMethod: nv.current?.openMethod,
              quickChatInitialVisibility: nv.current?.initialVisibility,
              quickChatAppshotCount: iN.length,
            }
          ;(eT.v.info("Quick Chat task start submitted", {
            safe: {
              promptLength: a.length,
              attachmentCount: iN.length + l.addedFiles.length + l.fileAttachments.length + l.imageAttachments.length,
            },
            sensitive: { clientThreadId: i },
          }),
            iw || oZ(),
            (0, eV.gI)(ax, i, o.thread),
            i5((e) => ({ resetRevision: aM, starts: [...(e.resetRevision === aM ? e.starts : []), o] })),
            null != t &&
              aD &&
              i7((e) => ({
                resetRevision: aM,
                flights: [
                  ...(e.resetRevision === aM ? e.flights : []),
                  {
                    notificationId: i,
                    origin: t,
                    coveredNotificationId: os[0]?.id ?? null,
                    coveredNotificationWasVisible: iw,
                  },
                ],
              })),
            ik(""))
          let u = iP.current
          iU.current = iU.current + 1
          let d = iU.current
          ;((0, V.Rh)(ax, "addedFiles", []),
            (0, V.Rh)(ax, "fileAttachments", []),
            (0, V.Rh)(ax, "imageAttachments", []),
            nb("submission"),
            iL([]))
          let h = (ij.current = ij.current + 1),
            f = () => {
              ij.current === h &&
                (iP.current === u && ik((e) => (0 === e.length ? a : e)),
                iL((e) => (0 === e.length ? iN : e)),
                iU.current === d &&
                  ((0, V.Rh)(ax, "addedFiles", (e) => (0, m.Y)([...l.addedFiles, ...e])),
                  (0, V.Rh)(ax, "fileAttachments", (e) => (0, m.Y)([...l.fileAttachments, ...e])),
                  (0, V.Rh)(ax, "imageAttachments", (e) => [...l.imageAttachments, ...e])))
            }
          try {
            let e = await av(
              a,
              i,
              iN.length > 0 ? iN : void 0,
              () => t8.logProductEvent(r.CodexAvatarOverlayEvent, c),
              s ? l : void 0,
            )
            ;(eT.v.info("Quick Chat task start settled", {
              safe: { result: e, elapsedMs: Date.now() - n },
              sensitive: { clientThreadId: i },
            }),
              (0, eV.gI)(ax, i, null),
              "cancelled" === e && (f(), i5((e) => ({ ...e, starts: e.starts.filter((e) => e.clientThreadId !== i) }))))
          } catch (t) {
            if (null == ax.get(eV.Pt, i)) return
            let e = null != ax.get(eV.Tl, i)
            ;(eT.v.warning("Quick Chat task start failed", {
              safe: { hasCreatedConversation: e, elapsedMs: Date.now() - n },
              sensitive: { clientThreadId: i, error: t },
            }),
              (0, eV.gI)(ax, i, null),
              i5((e) => ({ ...e, starts: e.starts.filter((e) => e.clientThreadId !== i) })),
              e || f(),
              ax
                .get(H.Id)
                .danger(
                  ip.formatMessage({ id: "avatarOverlay.quickChatBarError", defaultMessage: "Unable to start chat" }),
                  { errorAnalytics: { toastId: "avatarOverlay.quickChatBarError" } },
                ))
          }
        }
      t1[113] !== o5 || t1[114] !== iX
        ? ((tc = (e) => o5(e, iX)), (t1[113] = o5), (t1[114] = iX), (t1[115] = tc))
        : (tc = t1[115])
      let o3 = (0, f.useEffectEvent)(tc)
      ;(t1[116] !== ax || t1[117] !== o3
        ? ((tu = () =>
            (0, q.U_)(ax, (e) => {
              if (null != e.promptRawOverride) return o3(e.promptRawOverride)
            })),
          (t1[116] = ax),
          (t1[117] = o3),
          (t1[118] = tu))
        : (tu = t1[118]),
        t1[119] !== ax ? ((td = [ax]), (t1[119] = ax), (t1[120] = td)) : (td = t1[120]),
        (0, f.useEffect)(tu, td))
      let o4 = (e) => {
          if (iw) {
            if (("controls" !== i9 && o2(null), !0 !== e && iE && os.length > 1)) {
              ;(oL(
                r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_NOTIFICATION_TRAY_CLOSED,
                r.CodexAvatarOverlaySource.CODEX_AVATAR_OVERLAY_SOURCE_NOTIFICATION_ROW,
                void 0,
                !1,
              ),
                oQ())
              return
            }
            ;(os.length > 0 && null != ax.get(aI).tray ? ib({ quickChatExpanded: ow }) : oQ(),
              (0, eJ.jx)(nO, !1),
              ax.set(nT, !1))
          }
        },
        o6 = (e, t) => {
          let a = e.controlTarget,
            i = (t) => {
              nS((a) => (a?.notificationId !== e.id || a.turnKey !== e.turnKey ? a : null == t ? null : { ...a, ...t }))
            }
          switch (t.type) {
            case "close-follow-up":
              ;(nS(null), o1(!1))
              return
            case "follow-up-active-changed":
              return void o1(t.isActive || null != i9)
            case "open-follow-up":
              if (null == a) return
              ;(nS({ caretPoint: null, draft: "", notificationId: e.id, submissionStatus: "idle", turnKey: e.turnKey }),
                o1(!0))
              return
            case "follow-up-editor-changed":
              return void i({ caretPoint: t.caretPoint, draft: t.draft })
            case "stop":
              if (null == a) return
              ;(nS(null),
                null != nI && o1(!1),
                Promise.resolve(am(e, t)).catch(() => {
                  ax.get(H.Id).danger(
                    ip.formatMessage({
                      id: "avatarOverlay.stopNotificationError",
                      defaultMessage: "Unable to stop activity",
                    }),
                    { errorAnalytics: { toastId: "avatarOverlay.stopNotificationError" } },
                  )
                }))
              return
            case "submit-follow-up": {
              let n = t.prompt.trim()
              if (null == a || 0 === n.length) return
              ;(i({ submissionStatus: "submitting" }),
                Promise.resolve(am(e, { type: "submit-follow-up", prompt: n }))
                  .then((t) => {
                    "submitted" === t &&
                      oL(
                        r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_NOTIFICATION_REPLY_SUBMITTED,
                        r.CodexAvatarOverlaySource.CODEX_AVATAR_OVERLAY_SOURCE_NOTIFICATION_REPLY,
                        e,
                      )
                    let n = op.find((t) => {
                      let { notification: a } = t
                      return a.id === e.id
                    })
                    if ("app-server-conversation" === a.type && null != n) {
                      let t = { notificationId: e.id, replacedSubtitle: n.copy.subtitle }
                      ;(nL(t),
                        window.setTimeout(() => {
                          nL((e) => (e === t ? null : e))
                        }, 3e3))
                    }
                    ;(i(null), o1(!1))
                  })
                  .catch(() => {
                    i({ submissionStatus: "error" })
                  }))
              return
            }
          }
        }
      ;(t1[121] === Symbol.for("react.memo_cache_sentinel") ? ((tp = []), (t1[121] = tp)) : (tp = t1[121]),
        (0, W.JX)(
          "avatar-overlay-action",
          (e) => {
            let { action: t } = e
            switch (t.type) {
              case "cancel-quick-chat-focus":
                nM?.requestId === t.requestId &&
                  (i1 || (nv.current = null),
                  (0, g.flushSync)(() => {
                    ;(nE(null), ng(!1), ns(null))
                  }))
                return
              case "focus-quick-chat":
              case "toggle-quick-chat":
                if (aD && !aT)
                  if ("toggle-quick-chat" === t.type && nw)
                    (o2(null, !0), document.activeElement instanceof HTMLElement && document.activeElement.blur())
                  else {
                    if ("focus-quick-chat" === t.type && null != t.requestId) {
                      let e = t.requestId
                      if (nM?.requestId === e) {
                        ;((oR.current = null), oj())
                        return
                      }
                      ;(ox(r.CodexMiniQuickChatOpenMethod.CODEX_MINI_QUICK_CHAT_OPEN_METHOD_SHORTCUT, t.wasHidden),
                        (0, g.flushSync)(() => {
                          ;(ng(!1), nS(null), nE({ requestId: e, layoutRevision: null }), nb("shortcut"), ns("editor"))
                        }))
                      return
                    }
                    ;(ox(r.CodexMiniQuickChatOpenMethod.CODEX_MINI_QUICK_CHAT_OPEN_METHOD_SHORTCUT),
                      (0, g.flushSync)(() => {
                        ;(nb(null), o2("editor"))
                      }),
                      oI.current?.querySelector('[data-avatar-overlay-composition-autofocus="true"]')?.focus())
                  }
                return
              case "close-notification-stack":
                ;(ix(!1), nU(0))
                return
              case "open-notification-stack":
                return void ix(!0)
              case "pet-pointer-proximity-changed":
                return void iR(t.isNear)
              case "hide-activity-pills":
                return void o4(t.automatic)
              case "show-activity-pills":
                return void oZ()
            }
          },
          tp,
        ),
        t1[122] !== nw || t1[123] !== aD
          ? ((th = () => {
              aD &&
                nw &&
                (ng(!0), oI.current?.querySelector('[data-avatar-overlay-composition-autofocus="true"]')?.focus())
            }),
            (t1[122] = nw),
            (t1[123] = aD),
            (t1[124] = th))
          : (th = t1[124]),
        t1[125] === Symbol.for("react.memo_cache_sentinel") ? ((tm = []), (t1[125] = tm)) : (tm = t1[125]),
        (0, W.JX)("avatar-overlay-keyboard-interaction-ready", th, tm),
        t1[126] !== ow || t1[127] !== aL || t1[128] !== ax
          ? ((tf = [ow, aL, ax]), (t1[126] = ow), (t1[127] = aL), (t1[128] = ax), (t1[129] = tf))
          : (tf = t1[129]),
        (0, W.JX)(
          "appshot-shortcut",
          (e) => {
            let { target: t } = e
            if (!aD || null == t || !ax.get(O.L)) return
            let a = Symbol(),
              i = (0, q.Mz)(ax, { hostId: G.fI, id: crypto.randomUUID() }),
              n = i0.current
            null == i9 && ox(r.CodexMiniQuickChatOpenMethod.CODEX_MINI_QUICK_CHAT_OPEN_METHOD_SHORTCUT)
            let o = { operation: i, allowSubmitWithoutCapture: !1 }
            ;(iJ.current.set(a, o),
              (0, g.flushSync)(() => {
                iZ((e) => ({
                  pendingCaptureCount: iJ.current.size,
                  response: 1 === iJ.current.size ? void 0 : e.response,
                  startsCollapsed: 1 === iJ.current.size ? !ow : e.startsCollapsed,
                }))
              }),
              (0, R.g)(ax, {
                animationPresentationStyle: "quick_chat",
                getAnimationDestinationFrame: nK,
                getAttachmentGen: () => ij.current,
                onCaptureAnimationDuration: (e, t) => {
                  n === i0.current &&
                    ((0, g.flushSync)(() => {
                      ;(null != t && o2("editor"),
                        iZ((e) => (0 === e.pendingCaptureCount || void 0 !== e.response ? e : { ...e, response: t })))
                    }),
                    null != t &&
                      oI.current?.querySelector('[data-avatar-overlay-composition-autofocus="true"]')?.focus())
                },
                onAddAppshotContext: (e) => {
                  iL((t) => [...t, e])
                },
                onCaptureSettled: (e, t) => {
                  if (!iJ.current.delete(a)) return
                  let n = iJ.current.size
                  ;((0, g.flushSync)(() => {
                    iZ((e) => ({
                      pendingCaptureCount: n,
                      response: 0 === n ? void 0 : e.response,
                      startsCollapsed: 0 !== n && e.startsCollapsed,
                    }))
                  }),
                    t || o.allowSubmitWithoutCapture ? i.succeed() : i.fail())
                },
                opensMainWindowOnScreenshot: !1,
                source: "hotkey",
                target: t,
              }))
          },
          tf,
        ),
        t1[130] !== i1 || t1[131] !== aI || t1[132] !== ax || t1[133] !== nE
          ? ((tg = (e) => {
              let {
                isGlobalRealtimeVoicePresentation: t,
                isVisible: a,
                layout: i,
                layoutRevision: n,
                petOpenIntent: o,
                quickChatFocusRequestId: r,
                arePresentationAccessoriesVisible: l,
              } = e
              ;(aX(t),
                ie(a),
                ax.set(aI, i),
                a || (ng(!1), i1 || (nv.current = null), ns(null)),
                nE((e) =>
                  a
                    ? null == e || e.requestId !== r || null == n || e.layoutRevision === n
                      ? e
                      : { ...e, layoutRevision: n }
                    : null,
                ),
                a7(o),
                iy(l))
            }),
            (t1[130] = i1),
            (t1[131] = aI),
            (t1[132] = ax),
            (t1[133] = nE),
            (t1[134] = tg))
          : (tg = t1[134]),
        t1[135] === Symbol.for("react.memo_cache_sentinel") ? ((tv = []), (t1[135] = tv)) : (tv = t1[135]),
        (0, W.JX)("avatar-overlay-layout-changed", tg, tv),
        t1[136] !== oS || t1[137] !== o_
          ? ((ty = () => {
              o_ && oS.requestCurrentLayout().catch(n$)
            }),
            (tC = [oS, o_]),
            (t1[136] = oS),
            (t1[137] = o_),
            (t1[138] = ty),
            (t1[139] = tC))
          : ((ty = t1[138]), (tC = t1[139])),
        (0, f.useEffect)(ty, tC),
        t1[140] !== aC || t1[141] !== im
          ? ((tb = () => {
              aC || null == im || ex.appServices.avatarOverlay?.setQuickChatStashed(null)
            }),
            (tM = [im, aC]),
            (t1[140] = aC),
            (t1[141] = im),
            (t1[142] = tb),
            (t1[143] = tM))
          : ((tb = t1[142]), (tM = t1[143])),
        (0, f.useEffect)(tb, tM))
      let o7 = (0, f.useEffectEvent)((e, t) => {
        oH(e, t)
      })
      ;(t1[144] !== o7
        ? ((tE = () => {
            let e = (e) => {
                o7(e, !0)
              },
              t = (e) => {
                o7(e, !1)
              }
            return (
              window.addEventListener("pointerup", e),
              window.addEventListener("pointercancel", t),
              () => {
                ;(window.removeEventListener("pointerup", e), window.removeEventListener("pointercancel", t))
              }
            )
          }),
          (t1[144] = o7),
          (t1[145] = tE))
        : (tE = t1[145]),
        t1[146] === Symbol.for("react.memo_cache_sentinel") ? ((tx = []), (t1[146] = tx)) : (tx = t1[146]),
        (0, f.useEffect)(tE, tx),
        t1[147] !== oS || t1[148] !== oq || t1[149] !== oU || t1[150] !== oF || t1[151] !== oV
          ? ((tA = () => {
              let e = null,
                t = () => {
                  null == e &&
                    (e = window.requestAnimationFrame(() => {
                      ;((e = null), oq(), oU(), oF())
                    }))
                },
                a = new ResizeObserver(t),
                i = oI.current,
                n = null
              if (null != i) {
                for (let e of (a.observe(i), Array.from(i.querySelectorAll(nu.join(", "))))) a.observe(e)
                null != oS &&
                  (n = (function (e, t) {
                    let a = e.ownerDocument,
                      i = new ResizeObserver(t),
                      n = () => {
                        i.disconnect()
                        let t = new Set()
                        for (let a of nd(e))
                          for (let e = a; null != e && !t.has(e); e = e.parentElement) (t.add(e), i.observe(e))
                      },
                      o = new MutationObserver((e) => {
                        ;(e.some(
                          (e) =>
                            "childList" === e.type ||
                            "class" === e.attributeName ||
                            "role" === e.attributeName ||
                            e.attributeName?.startsWith("data-") === !0,
                        ) && n(),
                          t())
                      }),
                      r = () => {
                        t()
                      }
                    for (let e of (n(),
                    o.observe(a.documentElement, { attributes: !0, childList: !0, subtree: !0 }),
                    nc))
                      a.addEventListener(e, r)
                    return (
                      a.addEventListener("scroll", r, !0),
                      () => {
                        for (let e of (i.disconnect(), o.disconnect(), a.removeEventListener("scroll", r, !0), nc))
                          a.removeEventListener(e, r)
                      }
                    )
                  })(i, oV))
              }
              return (
                window.addEventListener("resize", t),
                t(),
                () => {
                  ;(null != e && window.cancelAnimationFrame(e),
                    null != ok.current && (window.cancelAnimationFrame(ok.current), (ok.current = null)),
                    a.disconnect(),
                    n?.(),
                    window.removeEventListener("resize", t))
                }
              )
            }),
            (t1[147] = oS),
            (t1[148] = oq),
            (t1[149] = oU),
            (t1[150] = oF),
            (t1[151] = oV),
            (t1[152] = tA))
          : (tA = t1[152]),
        (0, f.useLayoutEffect)(tA, [oS, oo, om, oF, oV, al?.id]),
        t1[153] !== oU || t1[154] !== oF
          ? ((tI = () => {
              ;(oU(), oF())
            }),
            (t1[153] = oU),
            (t1[154] = oF),
            (t1[155] = tI))
          : (tI = t1[155]),
        (0, f.useLayoutEffect)(tI, [ig, iM, iw, a$, iE, aL, aw, iO, oF, nM?.requestId, ir, oi, al?.id, om, t7, io, oc]),
        t1[156] !== aF || t1[157] !== ol
          ? ((tS = () => {
              if (!aF || null == ol) return
              let e = Math.max(0, ol - Date.now()),
                t = window.setTimeout(() => {
                  n8(nG)
                }, e)
              return () => {
                window.clearTimeout(t)
              }
            }),
            (t_ = [aF, ol]),
            (t1[156] = aF),
            (t1[157] = ol),
            (t1[158] = tS),
            (t1[159] = t_))
          : ((tS = t1[158]), (t_ = t1[159])),
        (0, f.useEffect)(tS, t_),
        t1[160] !== ov || t1[161] !== aF || t1[162] !== ah
          ? ((tR = [ov, aF, ah]), (t1[160] = ov), (t1[161] = aF), (t1[162] = ah), (t1[163] = tR))
          : (tR = t1[163]),
        (0, f.useEffect)(() => {
          if (!aF || !ov) return
          let e = window.setTimeout(() => {
            ;(n8(nY), ah())
          }, 15e3)
          return () => {
            window.clearTimeout(e)
          }
        }, tR),
        t1[164] === Symbol.for("react.memo_cache_sentinel")
          ? ((tO = (0, y.zR)({ id: "petOverlay.hideMini", defaultMessage: "Hide Mini" })), (t1[164] = tO))
          : (tO = t1[164]))
      let o8 = tO,
        o9 = a4 || (null == al && null == as),
        re = null == nM,
        rt = oh.map(nz),
        ra = al ?? void 0,
        ri = o_ && !0 !== a8
      t1[165] !== o9 || t1[166] !== o8 || t1[167] !== ad || t1[168] !== ab || t1[169] !== aY || t1[170] !== oL
        ? ((tk = o9
            ? []
            : [
                {
                  id: "pet-settings",
                  icon: U.dqq,
                  message: (0, y.zR)({ id: "petOverlay.settings", defaultMessage: "Settings" }),
                  selectAfterClose: !0,
                  onSelect: nW,
                },
                {
                  id: "close-avatar",
                  icon: U.GsY,
                  message: ab ? o8 : (0, y.zR)({ id: "petOverlay.closeMini", defaultMessage: "Close Mini" }),
                  onSelect: () => {
                    ;(oL(
                      r.CodexAvatarOverlayAction.CODEX_AVATAR_OVERLAY_ACTION_CLOSE_REQUESTED,
                      r.CodexAvatarOverlaySource.CODEX_AVATAR_OVERLAY_SOURCE_CONTEXT_MENU,
                    ),
                      aY.stop().catch(nX),
                      ad())
                  },
                },
              ]),
          (t1[165] = o9),
          (t1[166] = o8),
          (t1[167] = ad),
          (t1[168] = ab),
          (t1[169] = aY),
          (t1[170] = oL),
          (t1[171] = tk))
        : (tk = t1[171])
      let rn = aH ? iv : void 0
      t1[172] !== t7 ? ((tF = (0, tV.cv)(t7)), (t1[172] = t7), (t1[173] = tF)) : (tF = t1[173])
      let ro = !aH || iv
      ;(t1[174] !== og ||
      t1[175] !== iA ||
      t1[176] !== oQ ||
      t1[177] !== oK ||
      t1[178] !== iE ||
      t1[179] !== aI ||
      t1[180] !== os ||
      t1[181] !== ax ||
      t1[182] !== nU
        ? ((tq = (e) => {
            let t = iA.update({
              deltaY: e,
              timestamp: performance.now(),
              isExpanded: iE,
              notificationCount: os.length,
              expandsUpward: ax.get(aI).placement.startsWith("top"),
              maxScrollOffset: Math.max(0, og.contentHeight - og.viewportRect.height),
            })
            "expand" === t
              ? oK()
              : "collapse" === t
                ? oQ()
                : "scroll" === t &&
                  nU((t) =>
                    (0, p.Tyz)({
                      contentHeight: og.contentHeight,
                      deltaY: e,
                      scrollOffset: t,
                      viewportHeight: og.viewportRect.height,
                    }),
                  )
          }),
          (t1[174] = og),
          (t1[175] = iA),
          (t1[176] = oQ),
          (t1[177] = oK),
          (t1[178] = iE),
          (t1[179] = aI),
          (t1[180] = os),
          (t1[181] = ax),
          (t1[182] = nU),
          (t1[183] = tq))
        : (tq = t1[183]),
        t1[184] !== iC || t1[185] !== iw || t1[186] !== oQ || t1[187] !== ib
          ? ((tU = () => {
              iw || null == iC || (ib(null), oQ())
            }),
            (t1[184] = iC),
            (t1[185] = iw),
            (t1[186] = oQ),
            (t1[187] = ib),
            (t1[188] = tU))
          : (tU = t1[188]),
        t1[189] !== oH || t1[190] !== aD
          ? ((tH = (e) => {
              oH(e, aD && 0 === e.buttons)
            }),
            (t1[189] = oH),
            (t1[190] = aD),
            (t1[191] = tH))
          : (tH = t1[191]),
        t1[192] !== oH
          ? ((tB = (e) => {
              oH(e, !1)
            }),
            (t1[192] = oH),
            (t1[193] = tB))
          : (tB = t1[193]),
        t1[194] !== oH
          ? ((tX = (e) => {
              oH(e, !0)
            }),
            (t1[194] = oH),
            (t1[195] = tX))
          : (tX = t1[195]))
      let rr = null != oS ? oV : void 0,
        rl = null == window.showNativeContextMenu ? void 0 : o$
      ;(t1[196] !== ox || t1[197] !== nb
        ? ((tW = () => {
            ;(nb(null), ox(r.CodexMiniQuickChatOpenMethod.CODEX_MINI_QUICK_CHAT_OPEN_METHOD_CLICK))
          }),
          (t1[196] = ox),
          (t1[197] = nb),
          (t1[198] = tW))
        : (tW = t1[198]),
        t1[199] !== t9 || t1[200] !== ax || t1[201] !== nb || t1[202] !== ik
          ? ((tz = t9
              ? (e) => {
                  ;((0, q.TG)(ax), (iP.current = iP.current + 1), ik(e), e.length > 0 && nb(null))
                }
              : void 0),
            (t1[199] = t9),
            (t1[200] = ax),
            (t1[201] = nb),
            (t1[202] = ik),
            (t1[203] = tz))
          : (tz = t1[203]),
        t1[204] !== iK.pendingCaptureCount || t1[205] !== iN || t1[206] !== ax || t1[207] !== iZ || t1[208] !== iL
          ? ((tY = (e, t) => {
              "voice-return" === t && (0, q.TG)(ax)
              let a = iN.filter((t) => !e.includes(t))
              if ((iL(a), 0 === a.length && ((ij.current = ij.current + 1), "voice-return" !== t)))
                for (let e of iJ.current.values()) e.allowSubmitWithoutCapture = !0
              if ("voice-return" === t) {
                for (let e of (eT.v.info("Quick Chat returned to active voice", {
                  safe: { pendingCaptures: iK.pendingCaptureCount },
                  sensitive: {},
                }),
                (i0.current = i0.current + 1),
                iJ.current.values()))
                  e.operation.fail()
                ;(iJ.current.clear(), iZ({ pendingCaptureCount: 0, response: void 0, startsCollapsed: !1 }))
              }
            }),
            (t1[204] = iK.pendingCaptureCount),
            (t1[205] = iN),
            (t1[206] = ax),
            (t1[207] = iZ),
            (t1[208] = iL),
            (t1[209] = tY))
          : (tY = t1[209]),
        t1[210] !== i7
          ? ((tG = (e) => {
              i7((t) => ({ ...t, flights: t.flights.filter((t) => t.notificationId !== e) }))
            }),
            (t1[210] = i7),
            (t1[211] = tG))
          : (tG = t1[211]),
        t1[212] !== iq ? ((t$ = iq ? (0, i.jsx)(ny, {}) : void 0), (t1[212] = iq), (t1[213] = t$)) : (t$ = t1[213]))
      let rs = iK.pendingCaptureCount > 0,
        rc = null != as || !a4,
        ru = aN ? "quick-chat" : void 0
      ;(t1[214] !== aJ?.handoff ||
      t1[215] !== a0 ||
      t1[216] !== oE ||
      t1[217] !== a3 ||
      t1[218] !== aW ||
      t1[219] !== a5 ||
      t1[220] !== aZ ||
      t1[221] !== iO ||
      t1[222] !== ir ||
      t1[223] !== oi ||
      t1[224] !== aY.canStart ||
      t1[225] !== aY.isMicrophoneMuted ||
      t1[226] !== aY.isMuted ||
      t1[227] !== aY.start ||
      t1[228] !== aY.startError ||
      t1[229] !== aY.stop ||
      t1[230] !== aY.toggleMicrophoneMute ||
      t1[231] !== aY.toggleMute ||
      t1[232] !== aY.voiceActivity ||
      t1[233] !== ia ||
      t1[234] !== is ||
      t1[235] !== it ||
      t1[236] !== aH ||
      t1[237] !== a1
        ? ((tK = aW
            ? {
                activity: aY.voiceActivity,
                arePetControlsExpanded: oE,
                canStart: aY.canStart,
                caption: ir,
                errorMessage: aY.startError,
                handoff: "global-overlay" === a0 ? (aJ?.handoff ?? null) : null,
                isAudioReady: a3,
                isSessionActive: a5,
                isTransferring: aZ,
                microphoneMuted: aY.isMicrophoneMuted,
                muted: aY.isMuted,
                petOpenIntent: it,
                petControlsAppearance: iO,
                phase: ia,
                presentationAnchorRef: is,
                statusText: oi,
                usesPresentationFadeTransition: a1,
                usesNativeStackPresentationTransition: aH,
                onStart: aY.start,
                onStop: aY.stop,
                onToggleMicrophoneMute: aY.toggleMicrophoneMute,
                onToggleMute: aY.toggleMute,
              }
            : void 0),
          (t1[214] = aJ?.handoff),
          (t1[215] = a0),
          (t1[216] = oE),
          (t1[217] = a3),
          (t1[218] = aW),
          (t1[219] = a5),
          (t1[220] = aZ),
          (t1[221] = iO),
          (t1[222] = ir),
          (t1[223] = oi),
          (t1[224] = aY.canStart),
          (t1[225] = aY.isMicrophoneMuted),
          (t1[226] = aY.isMuted),
          (t1[227] = aY.start),
          (t1[228] = aY.startError),
          (t1[229] = aY.stop),
          (t1[230] = aY.toggleMicrophoneMute),
          (t1[231] = aY.toggleMute),
          (t1[232] = aY.voiceActivity),
          (t1[233] = ia),
          (t1[234] = is),
          (t1[235] = it),
          (t1[236] = aH),
          (t1[237] = a1),
          (t1[238] = tK))
        : (tK = t1[238]),
        t1[239] !== og ||
        t1[240] !== iM ||
        t1[241] !== iw ||
        t1[242] !== oE ||
        t1[243] !== nD ||
        t1[244] !== i$ ||
        t1[245] !== o0 ||
        t1[246] !== oY ||
        t1[247] !== o4 ||
        t1[248] !== oB ||
        t1[249] !== oX ||
        t1[250] !== o6 ||
        t1[251] !== oJ ||
        t1[252] !== o2 ||
        t1[253] !== oW ||
        t1[254] !== oZ ||
        t1[255] !== oz ||
        t1[256] !== o5 ||
        t1[257] !== aq ||
        t1[258] !== iE ||
        t1[259] !== nw ||
        t1[260] !== ow ||
        t1[261] !== nx ||
        t1[262] !== aU ||
        t1[263] !== nH ||
        t1[264] !== nI ||
        t1[265] !== os ||
        t1[266] !== iK.response ||
        t1[267] !== iK.startsCollapsed ||
        t1[268] !== iN ||
        t1[269] !== nC ||
        t1[270] !== iT ||
        t1[271] !== t9 ||
        t1[272] !== ou ||
        t1[273] !== nf ||
        t1[274] !== an ||
        t1[275] !== aC ||
        t1[276] !== ab ||
        t1[277] !== iS ||
        t1[278] !== nA ||
        t1[279] !== ao ||
        t1[280] !== tW ||
        t1[281] !== tz ||
        t1[282] !== tY ||
        t1[283] !== tG ||
        t1[284] !== t$ ||
        t1[285] !== rs ||
        t1[286] !== rc ||
        t1[287] !== ru ||
        t1[288] !== tK ||
        t1[289] !== re ||
        t1[290] !== rt ||
        t1[291] !== ra ||
        t1[292] !== ri ||
        t1[293] !== tk ||
        t1[294] !== rn ||
        t1[295] !== tF ||
        t1[296] !== ro ||
        t1[297] !== tq ||
        t1[298] !== tU ||
        t1[299] !== tH ||
        t1[300] !== tB ||
        t1[301] !== tX ||
        t1[302] !== rr ||
        t1[303] !== rl
          ? ((tQ = {
              quickChatFocusRequested: nf,
              animatesQuickChatPresentation: re,
              activityCopies: rt,
              activitySwipeHost: ex.appServices.avatarOverlayScroll,
              activityStackPresentation: og,
              areActivityPillsPresent: iM,
              areActivityPillsVisible: iw,
              avatar: ra,
              petAnimationPaused: ri,
              avatarMenuItems: tk,
              debugWindowBorderVisible: aq,
              interactiveRegionRef: oI,
              isNotificationTrayOpen: iE,
              mascotDragHeading: nH,
              isRealtimeNativeOverlayEnabled: aU,
              cssOrbGlowEnabled: rn,
              expandedNotificationIds: nD,
              mascotStyle: tF,
              notifications: os,
              arePresentationAccessoriesVisible: ro,
              onActivityStackScroll: tq,
              onActivateNotification: o0,
              onHideActivityPills: o4,
              onActivityPillsHidden: tU,
              onMascotLostPointerCapture: tH,
              onMascotPointerCancel: tB,
              onMascotPointerDown: oB,
              onMascotPointerMove: oX,
              onMascotPointerUp: tX,
              onPetAreaHoverChange: iS,
              onNotificationExpansionChange: oJ,
              onGeometryAnimationFrame: rr,
              onDismissNotification: oY,
              onOpenNotificationActions: rl,
              notificationFollowUp: nI,
              onQuickChatFocusChange: o2,
              onQuickChatOpen: tW,
              onQuickChatDraftChange: tz,
              onRemoveQuickChatAppshots: tY,
              onQuickChatVoiceSelectionChange: nA,
              onRunNotificationControl: o6,
              onRunNotificationAction: oW,
              onSubmitQuestionOption: oz,
              onSubmitQuickChat: o5,
              quickChatFlights: ou,
              onQuickChatFlightComplete: tG,
              onShowActivityPills: oZ,
              getQuickChatAttachmentActions: i$,
              quickChatFileAttachments: t$,
              quickChatAppshots: iN,
              quickChatAppshotCapturePending: rs,
              quickChatAppshotCaptureResponse: iK.response,
              quickChatAppshotCaptureStartsCollapsed: iK.startsCollapsed,
              quickChatDraft: iT,
              quickChatEnabled: t9,
              quickChatStashEnabled: aC,
              isQuickChatPetVisible: rc,
              quickChatStyleEnabled: ab,
              quickChatExpanded: ow,
              petControlsExpanded: oE,
              quickChatStashAppearance: an,
              stashAttentionAnimation: ao,
              quickChatEditorActive: nw,
              quickChatCompositionDeferral: nC,
              quickChatVoiceSelected: nx,
              presentation: ru,
              realtimeVoiceSurface: tK,
            }),
            (t1[239] = og),
            (t1[240] = iM),
            (t1[241] = iw),
            (t1[242] = oE),
            (t1[243] = nD),
            (t1[244] = i$),
            (t1[245] = o0),
            (t1[246] = oY),
            (t1[247] = o4),
            (t1[248] = oB),
            (t1[249] = oX),
            (t1[250] = o6),
            (t1[251] = oJ),
            (t1[252] = o2),
            (t1[253] = oW),
            (t1[254] = oZ),
            (t1[255] = oz),
            (t1[256] = o5),
            (t1[257] = aq),
            (t1[258] = iE),
            (t1[259] = nw),
            (t1[260] = ow),
            (t1[261] = nx),
            (t1[262] = aU),
            (t1[263] = nH),
            (t1[264] = nI),
            (t1[265] = os),
            (t1[266] = iK.response),
            (t1[267] = iK.startsCollapsed),
            (t1[268] = iN),
            (t1[269] = nC),
            (t1[270] = iT),
            (t1[271] = t9),
            (t1[272] = ou),
            (t1[273] = nf),
            (t1[274] = an),
            (t1[275] = aC),
            (t1[276] = ab),
            (t1[277] = iS),
            (t1[278] = nA),
            (t1[279] = ao),
            (t1[280] = tW),
            (t1[281] = tz),
            (t1[282] = tY),
            (t1[283] = tG),
            (t1[284] = t$),
            (t1[285] = rs),
            (t1[286] = rc),
            (t1[287] = ru),
            (t1[288] = tK),
            (t1[289] = re),
            (t1[290] = rt),
            (t1[291] = ra),
            (t1[292] = ri),
            (t1[293] = tk),
            (t1[294] = rn),
            (t1[295] = tF),
            (t1[296] = ro),
            (t1[297] = tq),
            (t1[298] = tU),
            (t1[299] = tH),
            (t1[300] = tB),
            (t1[301] = tX),
            (t1[302] = rr),
            (t1[303] = rl),
            (t1[304] = tQ))
          : (tQ = t1[304]))
      let rd = tQ
      return (
        t1[305] !== oj || t1[306] !== oF
          ? ((tZ = () => {
              ;(oj(), oF())
            }),
            (t1[305] = oj),
            (t1[306] = oF),
            (t1[307] = tZ))
          : (tZ = t1[307]),
        t1[308] !== nE
          ? ((tJ = (e) => {
              nE((t) => (t?.requestId === e ? null : t))
            }),
            (t1[308] = nE),
            (t1[309] = tJ))
          : (tJ = t1[309]),
        t1[310] !== rd || t1[311] !== t2 || t1[312] !== nM || t1[313] !== aA || t1[314] !== tZ || t1[315] !== tJ
          ? ((t0 = (0, i.jsx)(iQ, {
              presentation: t2,
              frameProps: rd,
              onLayoutApplied: tZ,
              onQuickChatFocusCompleted: tJ,
              quickChatFocusPreparation: nM,
              runtimeId: aA,
            })),
            (t1[310] = rd),
            (t1[311] = t2),
            (t1[312] = nM),
            (t1[313] = aA),
            (t1[314] = tZ),
            (t1[315] = tJ),
            (t1[316] = t0))
          : (t0 = t1[316]),
        t0
      )
    }
    function nX() {}
    function nW() {
      W.O1.dispatchMessage("show-settings", { section: "pets" })
    }
    function nz(e) {
      let { copy: t } = e
      return t
    }
    function nY(e) {
      return Math.max(Date.now(), e + 1)
    }
    function nG(e) {
      return Math.max(Date.now(), e + 1)
    }
    function n$(e) {
      eT.v.debug("Failed to request the current avatar overlay layout", { safe: {}, sensitive: { error: e } })
    }
    function nK() {
      let e = document.querySelector('[data-avatar-overlay-native-surface-id="composer"]'),
        t = e?.querySelector("[data-avatar-overlay-quick-chat-appshot-destination]")
      if (null == e || null == t) return null
      let a = e.getBoundingClientRect(),
        i = t.getBoundingClientRect(),
        n = Number.parseFloat(e.dataset.avatarOverlayQuickChatTargetLeft ?? ""),
        o = Number.parseFloat(e.dataset.avatarOverlayQuickChatTargetTop ?? ""),
        r = e.offsetWidth > 0 ? a.width / e.offsetWidth : 1,
        l = e.offsetHeight > 0 ? a.height / e.offsetHeight : 1
      return !Number.isFinite(n) || !Number.isFinite(o) || r <= 0 || l <= 0
        ? null
        : {
            ...(0, T.b)(e),
            cornerRadius: Number.parseFloat(window.getComputedStyle(t).borderTopLeftRadius),
            height: i.height / l,
            width: i.width / r,
            x: n + (i.left - a.left) / r,
            y: o + (i.top - a.top) / l,
          }
    }
    function nQ(e, t) {
      ;(0, eD.r)(ex.appServices?.avatarOverlay?.setKeyboardInteraction({ isInteractive: e, restorePreviousFocus: t }))
    }
    function nZ(e) {
      ;(0, eD.r)(ex.appServices?.avatarOverlay?.setPointerInteraction({ isInteractive: e }))
    }
    function nJ(e) {
      return "running" === e.status
    }
    function n0() {
      return Date.now()
    }
    function n1() {
      return new Map()
    }
    function n2(e) {
      let { localConversationId: t } = e
      return null == t ? [] : [t]
    }
    function n5() {
      return new e1()
    }
    function n3(e) {
      let { hostId: t, localConversationId: a, status: i } = e
      return "review" === i && null != t && null != a ? [{ hostId: t, threadId: a }] : []
    }
  },
  LQlv(e, t, a) {
    function i(e, t, a) {
      if (t.length > e.length || !e.includes(t[0]) || !e.includes(t[t.length - 1])) return 0
      let i = []
      for (let a = 0, n = 0; a < e.length && n < t.length; a++) e[a] === t[n] && (i.push(a), n++)
      if (i.length !== t.length) return 0
      for (let a = i.length - 2; a >= 0; a--) {
        let n = i[a + 1] - 1
        i[a] < n && e[n] === t[a] && (i[a] = n)
      }
      let n = a?.segment(e),
        o = (e) => {
          let t = n?.containing(e)
          return t?.isWordLike === !0 && (t.index === e || "_" === t.segment[e - t.index - 1])
        },
        r = i[0],
        l = 0,
        s = 0,
        c = +!!o(r)
      for (let e = 1; e < i.length; e++) {
        let t = i[e] - i[e - 1]
        1 === t ? l++ : ((s += t - 1), (c += +!!o(i[e])))
      }
      return 5 * i.length + 10 * l + 5 * (0 === r) + 15 * c - 5 * s - 0.2 * r
    }
    a.d(
      t,
      {},
      {
        O: function (e, t, a) {
          let n = t.trim().toLocaleLowerCase()
          if (0 === n.length) return e
          let o = "function" == typeof Intl.Segmenter ? new Intl.Segmenter(a, { granularity: "word" }) : null
          return e
            .map((e) => ({
              item: e,
              isConnect: e.key.startsWith("plugin-connect:"),
              score: Math.max(
                0,
                ...[e.detail ? `${e.label} ${e.detail}` : e.label, ...(e.searchTerms ?? [])].map((e) =>
                  i(e.toLowerCase(), n, o),
                ),
              ),
              keywordScore: Math.max(0, ...(e.searchKeywords ?? []).map((e) => i(e.toLowerCase(), n, o))),
            }))
            .filter(({ score: e, keywordScore: t }) => e > 0 || t > 0)
            .sort(
              (e, t) =>
                Number(e.isConnect) - Number(t.isConnect) || t.score - e.score || t.keywordScore - e.keywordScore,
            )
            .slice(0, 50)
            .map(({ item: e }) => e)
        },
      },
    )
  },
  XbQz(e, t, a) {
    let i = (0, a("H5Qk").YK)({
      signIn: { id: "composer.cloudImage.signIn", defaultMessage: "Sign in to upload images to this Cloud chat." },
      prepare: {
        id: "composer.cloudImage.prepare",
        defaultMessage: "This image could not be prepared for upload. Try another image.",
      },
      size: {
        id: "composer.cloudImage.size",
        defaultMessage: "The prepared image is empty or exceeds the 32 MiB limit. Try a smaller image.",
      },
      unsupported: {
        id: "composer.cloudImage.unsupported",
        defaultMessage: "Cloud chat cannot use this image upload for your account.",
      },
      upload: {
        id: "composer.cloudImage.upload",
        defaultMessage: "The image could not be uploaded. Try sending it again.",
      },
    })
    a.d(
      t,
      {},
      {
        T: class extends Error {
          reason
          constructor(e) {
            ;(super(e), (this.reason = e))
          }
        },
        k: i,
      },
    )
  },
  U3zt(e, t, a) {
    var i = a("VDGE"),
      n = a("XbQz")
    a.d(
      t,
      {},
      {
        B: async function (e) {
          if (e.size > 4194304) return !1
          try {
            let { isSingleFrameGif: t } = await a.e(764968).then(() => a("TPR0"))
            return t((await (0, i.No)(e)).buffer)
          } catch {
            return !1
          }
        },
        n: async function (e, t) {
          t.throwIfAborted()
          let a = await createImageBitmap(e).catch(() => {
            throw new n.T("prepare")
          })
          try {
            t.throwIfAborted()
            let i = "image/jpeg" === e.type || "image/webp" === e.type ? e.type : "image/png",
              o = e,
              { width: r, height: l } = a
            for (; o.size > 4194304 || (o === e && e.type !== i);) {
              if (o.size > 4194304) {
                if (1 === r && 1 === l && o !== e) throw new n.T("size")
                let t = Math.min(0.85, Math.sqrt(4194304 / o.size))
                ;((r = Math.max(1, Math.floor(r * t))), (l = Math.max(1, Math.floor(l * t))))
              }
              let s = new OffscreenCanvas(r, l),
                c = s.getContext("2d")
              if (null == c) throw new n.T("prepare")
              ;(c.drawImage(a, 0, 0, r, l), (o = await s.convertToBlob({ type: i })), t.throwIfAborted())
            }
            if (0 === o.size) throw new n.T("size")
            let s = "image/jpeg" === o.type ? "jpg" : o.type.slice(6),
              c = e.name.trim() || "image",
              u = c.match(/\.([^.]+)$/)?.[1]
            if (o === e && (u === s || ("jpg" === s && "jpeg" === u))) return e
            let d = c.replace(/\.[^.]*$/, "") || "image"
            return new File([o], `${d}.${s}`, { type: o.type, lastModified: e.lastModified })
          } finally {
            a.close()
          }
        },
      },
    )
  },
  mt4D(e, t, a) {
    var i = a("LZjH"),
      n = a("HVBu"),
      o = a.n(n),
      r = a("meUz"),
      l = a("guiN"),
      s = a("DD2M"),
      c = a("ASxG"),
      u = a("Dgwo"),
      d = a("C2tN"),
      p = a("kfGJ"),
      h = a("yI91"),
      m = a("bnxy")
    let f = new WeakMap(),
      g = c.rej({
        error: c
          .YjP()
          .optional()
          .transform((e) => e ?? "Unknown error"),
        ok: c.euz(!1),
      }),
      v = c.gMt("ok", [c.rej({ assetId: c.YjP(), ok: c.euz(!0), path: c.YjP() }), g]),
      y = c.gMt("ok", [c.rej({ ok: c.euz(!0) }), g])
    async function w(e, t, a = {}) {
      return Promise.all(
        e.map(async (e) => {
          var n
          let s = e.name.trim() || "attachment",
            c =
              null == a.createAttachmentFromLocalFile
                ? await t({ contents: e.slice(0, e.size, e.type), label: s })
                : await (async function ({ createAttachmentFromLocalFile: e, file: t, fileName: a, label: n }) {
                    let o = (function (e) {
                      let t = v.safeParse(e)
                      if (t.success) return t.data
                      throw Error("Unable to create browser file attachment asset.")
                    })(await (0, d.ML)({ fileName: a, type: i.rlj }))
                    if (!o.ok) throw Error(o.error)
                    let r = !1
                    try {
                      for (let e = 0; e < t.size; e += 18432) {
                        let a = await C(t.slice(e, e + 18432)),
                          n = (function (e) {
                            let t = y.safeParse(e)
                            if (t.success) return t.data
                            throw Error("Unable to update browser file attachment asset.")
                          })(await (0, d.ML)({ assetId: o.assetId, dataBase64: (0, h.i)(a), type: i.$Sx }))
                        if (!n.ok) throw Error(n.error)
                      }
                      let a = (function (e) {
                        let t = v.safeParse(e)
                        if (t.success) return t.data
                        throw Error("Unable to finish browser file attachment asset.")
                      })(await (0, d.ML)({ assetId: o.assetId, type: i._GO }))
                      if (!a.ok) throw Error(a.error)
                      return ((r = !0), await e({ label: n, sourcePath: a.path }))
                    } catch (e) {
                      throw (r || (await (0, d.ML)({ assetId: o.assetId, type: i.zY4 }).catch(() => void 0)), e)
                    } finally {
                      r && (await (0, d.ML)({ assetId: o.assetId, type: i.tUl }).catch(() => void 0))
                    }
                  })({
                    createAttachmentFromLocalFile: a.createAttachmentFromLocalFile,
                    file: e,
                    fileName: s,
                    label: s,
                  }),
            u = (0, l._O)(c, e.size)
          return (
            ((n = e).type.startsWith("image/") || (0, r.DEu)(n.name)) &&
              f.set(
                u,
                o()(async () => {
                  try {
                    return { bytes: await C(e), mimeType: e.type || null }
                  } catch {
                    return null
                  }
                }),
              ),
            u
          )
        }),
      )
    }
    async function C(e) {
      return "function" == typeof e.arrayBuffer
        ? new Uint8Array(await e.arrayBuffer())
        : new Promise((t, a) => {
            let i = new FileReader()
            ;((i.onerror = () => {
              a(i.error ?? Error("Unable to read file"))
            }),
              (i.onload = () => {
                let { result: e } = i
                e instanceof ArrayBuffer ? t(new Uint8Array(e)) : a(Error("Unable to read file"))
              }),
              i.readAsArrayBuffer(e))
          })
    }
    a.d(
      t,
      {},
      {
        Br: async function (e, t) {
          let [a] = await t([e])
          return a?.fsPath ?? null
        },
        Ge: function (e) {
          return f.get(e)?.() ?? Promise.resolve(null)
        },
        HJ: async function (e, { scope: t, hostConfig: a, hostId: i }) {
          let [n] = await (0, u.V)(t, i).uploadLocalFileAttachments({
            attachments: [{ label: (0, m.Q0)(e), path: e, fsPath: e }],
            allowSftpUpload: (0, r.Tim)(a),
          })
          return n?.fsPath ?? null
        },
        createBrowserFileAttachmentDescriptors: w,
        lB: function ({ accept: e, allowMultiple: t = !0, imagesOnly: a } = {}) {
          return new Promise((i) => {
            let n = document.createElement("input")
            ;((n.type = "file"),
              (n.multiple = t),
              (null != e || a) && (n.accept = e?.join(",") ?? "image/*"),
              (n.style.position = "fixed"),
              (n.style.opacity = "0"),
              (n.style.pointerEvents = "none"),
              (n.style.width = "1px"),
              (n.style.height = "1px"))
            let o = (e) => {
              ;(n.remove(), i(e))
            }
            ;(n.addEventListener(
              "change",
              () => {
                o(null == n.files ? [] : Array.from(n.files))
              },
              { once: !0 },
            ),
              n.addEventListener(
                "cancel",
                () => {
                  o([])
                },
                { once: !0 },
              ),
              (document.body ?? document.documentElement).append(n),
              n.click())
          })
        },
        x1: function (e, t, { copyFromLocalFile: a }) {
          return w(
            t,
            (t) => (0, u.V)(e, p.fI).createFileAttachment(t),
            a ? { createAttachmentFromLocalFile: (t) => (0, u.V)(e, p.fI).copyLocalFileAttachment(t) } : void 0,
          )
        },
        xE: function (e) {
          let t
          if (e.name.trim().length > 0) return e.name
          let a = "jpeg" === (t = (e.type || "image/png").split("/")[1] || "png") ? "jpg" : t
          return `pasted-image-${(0, s.A)().slice(0, 8)}.${a}`
        },
      },
    )
  },
  vIXB(e, t, a) {
    a.d(t, { F: () => k, X: () => P })
    var i = a("SZCv"),
      n = a.n(i),
      o = a("meUz"),
      r = a("DD2M"),
      l = a("Dgwo"),
      s = a("FbPV"),
      c = a("l11K"),
      u = a("I1cu"),
      d = a("SGsN"),
      p = a("NMCC"),
      h = a("uGmM"),
      m = a("YYwy"),
      f = a("GaA7")
    a("TpZC")
    var g = a("Sd8U"),
      v = a("kfGJ"),
      y = a("Yscs"),
      w = a("kFKz"),
      C = a("U3zt"),
      b = a("mt4D"),
      M = a("A8Az"),
      E = a("bYHB"),
      x = a("NySd"),
      A = a("Hvvy"),
      I = a("uIyc"),
      S = a("sXdr"),
      _ = a("UBpz"),
      R = a("s3zK"),
      O = a("xa8Q"),
      T = a("arKx")
    function k({
      scope: e,
      attachmentGeneration: t,
      canceledPendingFileAttachmentIds: a,
      canCopyBrowserFileAttachments: i,
      onLocalImageQueued: P,
      composerMode: N,
      getUploadToCloud: L,
      executionHostConfig: D,
      executionHostId: F,
      intl: V,
      notifyImageInputUnsupported: q,
      setAddedFiles: j,
      setFileAttachments: U,
      setImageAttachments: H,
      setPendingFileAttachments: B,
      supportsImageInputs: X,
    }) {
      let W = (t = (0, r.A)(), a, i, n) =>
          (0, I.Mz)(null == i ? e : (0, T.r)(e), {
            hostId: null == i ? F : (0, T.M)(e, F),
            id: t,
            onCancel: a,
            onHostChange: i,
            reservedSlots: n,
          }),
        z = ("cloud" === N) == ("cloud" === e.get(u.YH)),
        Y = (a) => {
          let i = a && null != e.get(u.Ri) ? e.get(u.kV) : null,
            n = t.current
          return {
            onHostChange:
              null == i
                ? void 0
                : (t) => {
                    t.node === e.node && (n += 1)
                  },
            isCurrent: () => t.current === n && (null == i || e.get(u.kV) === i),
          }
        },
        G = (t) => {
          ;((0, p.II)(e, t), H((e) => e.filter((e) => e.id !== t)))
        },
        $ = (t, a, i = e) => {
          ;(0, u.Rh)(i, "imageAttachments", (e) => e.map((e) => (e.id === t ? a(e) : e)))
        },
        K = (t) => (0, b.HJ)(t, { scope: e, hostConfig: D, hostId: F }),
        Q = (a, n, l, c, d, h) => {
          var m
          let g, w, C, E, A, S
          if (!X) return (q(), !1)
          if (0 === a.length) return !0
          let _ = t.current,
            R = e.get(u.kV),
            O = () => t.current === _ && e.get(u.kV) === R && (0, T.M)(e, F) === F,
            k = [],
            L = (e, t) => {
              t.then((t) => {
                O() && null != t && $(e, (e) => ({ ...e, localPath: t }))
              }).catch(() => {})
            },
            V = window.electronBridge?.getPathForFile,
            j = "cloud" === N ? null : D,
            U = (0, o.Tim)(j) ? F : void 0,
            B = !1
          for (let e of a) {
            let t,
              a,
              o,
              s = (0, b.xE)(e),
              u = null,
              p = (0, x.ho)(
                e,
                V,
                j && 1 ? f.appServices.fileAttachments.persistImageFileToTemp : void 0,
                j && F !== v.fI ? (e) => (O() ? K(e) : Promise.resolve(null)) : void 0,
                j && i ? (e) => (0, b.Br)(e, ea) : void 0,
                n,
              ).then(
                (e) => ((u = e), e),
                () => null,
              ),
              m = null == c ? void 0 : (0, r.A)()
            if ("cloud" === N && null != V)
              try {
                null == (0, x.gY)(e, V) && (o = e)
              } catch {}
            let g = (i) => {
              let n = !0
              J(
                async (a) => {
                  t = t ?? (0, y.G)(e)
                  let i = await t,
                    o = O() ? u : null
                  return (
                    (n = null == o),
                    {
                      id: a,
                      referenceKey: h?.referenceKey,
                      src: i,
                      filename: s,
                      ...(null != o && { localPath: o }),
                      localPathHostId: U,
                    }
                  )
                },
                {
                  newImageId: m,
                  portable: !0,
                  uploadFile: o,
                  onPending: (e) => {
                    null != a && (a.isPending = e)
                  },
                  onComplete: (e) => {
                    null != a && ((a.isPending = void 0), "canceled" !== e && (a.restart = void 0))
                  },
                  orderKey: d?.get(e),
                  isAvailable: h && (() => B || !h.signal.aborted),
                  onQueued: (e) => {
                    ;(P?.(e), h?.onQueued(e), B || ((B = !0), l?.()), n && L(e, p), i?.())
                  },
                },
              )
            }
            ;(null != m && ((a = { id: m, restart: g, restoreLocalPath: L.bind(null, m, p) }), k.push(a)), g())
          }
          return (
            null != c &&
              k.length > 0 &&
              c(
                ((m = () => t.current === _),
                (g = (0, s.hj)(e)),
                (w = k),
                (C = []),
                (E = []),
                (A = []),
                (S = (t) => (0, I.ov)(e, t) || e.get(u.gy).some((e) => e.id === t)),
                {
                  hasNewerAppAction: (e) => g(e),
                  canApply: (t) =>
                    m() &&
                    ("undo" === t
                      ? w.some((t) => t.isPending?.() || (!(0, I.ov)(e, t.id) && S(t.id)))
                      : C.some(({ member: e }) => !S(e.id))),
                  undo: () => {
                    g = (0, s.hj)(e)
                    let t = e.get(u.JX)
                    A = t.map(({ attachmentId: e }) => e)
                    let a = e.get(u.gy)
                    for (let i of ((E = e.get(u.CH)), (C = []), w)) {
                      let n = i.isPending?.()
                      if (!n && (0, I.ov)(e, i.id)) continue
                      let o = a.find((e) => e.id === i.id)
                      if (!n && null == o) continue
                      let r = t.find(({ attachmentId: e }) => e === i.id)
                      ;(C.push({ member: i, saved: n ? void 0 : o, comment: r }),
                        n && (0, I.td)(e, i.id),
                        null != r && (0, p.II)(e, i.id))
                    }
                    let i = new Set(C.map(({ member: e }) => e.id))
                    ;(H((e) => e.filter((e) => !i.has(e.id))),
                      (0, u.KZ)(
                        e,
                        Array.from(i, (e) => (0, M.Xq)("image", e)),
                      ))
                  },
                  redo: () => {
                    g = (0, s.hj)(e)
                    let t = C.filter(({ member: e }) => !S(e.id))
                    ;((w = t.map(({ member: e }) => e)),
                      (C = []),
                      (0, u.mt)(
                        e,
                        E,
                        t.map(({ member: e }) => (0, M.Xq)("image", e.id)),
                      ))
                    let a = t.flatMap(({ saved: e }) => e ?? [])
                    a.length > 0 && H((e) => [...e, ...a])
                    let i = A
                    for (let { member: a, saved: n, comment: o } of t) {
                      let t = () => {
                        null == o ||
                          e.get(u.JX).some((e) => e.attachmentId === a.id) ||
                          ((0, p.E$)(e, a.id, o.attachmentSrc),
                          (0, u.Rh)(e, "imageCommentDrafts", (e) => {
                            let t = e.filter((e) => e.attachmentId !== a.id),
                              n = (0, M.a6)(
                                t.map((e) => e.attachmentId),
                                i,
                                [a.id],
                              ).indexOf(a.id)
                            return t.toSpliced(n, 0, o)
                          }))
                      }
                      null == n ? a.restart?.(t) : (a.restoreLocalPath(), t())
                    }
                  },
                }),
              ),
            !0
          )
        }
      function Z({ dataUrl: e, localPath: t, filename: a }, i) {
        J((i) => ({ id: i, src: e, localPath: t, filename: a }), i)
      }
      let J = async (t, a = {}) => {
          let i = (0, g.ah)(e)
          if (a.isAvailable?.() === !1) return void a.onComplete?.("blocked")
          let n = Y(!0 === a.portable),
            l = (t) => e.get(u.gy).find((e) => e.id === t),
            c = l(a.replaceImageId)
          if (null != a.replaceImageId && null == c) return void a.onComplete?.("blocked")
          let p = c?.id ?? a.newImageId ?? (0, r.A)(),
            h = (0, M.Xq)("image", p),
            f = !1,
            v = !1,
            y = (e, t) => {
              v ||
                ((v = !0),
                a.signal?.removeEventListener("abort", w),
                "success" === e
                  ? C.succeed()
                  : (c || (0, u.KZ)(C.scope, [h]), f && n.isCurrent() && (c ? $(p, () => c) : G(p)), C.fail()),
                a.onComplete?.(e, t))
            },
            w = () => y("canceled"),
            C = W(
              p,
              w,
              null == n.onHostChange
                ? void 0
                : (e) => {
                    if (!n.isCurrent()) return void y("canceled")
                    if (f && null != a.uploadPath) {
                      ;($(p, (e) => ({ ...e, localPath: void 0, uploadStatus: "idle" })), y("success"))
                      return
                    }
                    n.onHostChange?.(e)
                  },
            )
          ;((0, u.Ly)(C, h, a.orderKey), a.onPending?.(C.isPending))
          let b = () =>
            !v &&
            (a.signal?.aborted || !n.isCurrent() || ((f || null != c) && !l(p))
              ? (y("canceled"), !1)
              : a.isAvailable?.() !== !1 || (y("blocked"), !1))
          a.signal?.addEventListener("abort", w, { once: !0 })
          try {
            if (!b()) return
            let i = t(p),
              o = i instanceof Promise ? await i : i
            if (!b()) return
            let r = z && null != n.onHostChange ? C.scope : null,
              l = (r?.get(u.YH) ?? N) === "cloud",
              d = { ...o, uploadStatus: l || null != a.uploadPath ? "uploading" : "idle" }
            if (
              ((f = !0),
              c
                ? $(p, () => ({ ...c, uploadStatus: d.uploadStatus }), C.scope)
                : (0, u.Rh)(C.scope, "imageAttachments", (e) => [...e, d]),
              a.onQueued?.(p),
              !b())
            )
              return
            let h = d
            if (l) {
              let t = await (0, R.u)(r, {
                dataUrl: d.uploadSrc ?? d.src,
                filename: d.filename ?? `image-${p}.png`,
                onStep: a.onUploadStep,
                file: a.uploadFile,
              })
              h = { ...d, ...t, localPath: (0, T.M)(e, F) === F ? d.localPath : void 0 }
            } else if (null != a.uploadPath) {
              let t = await K(a.uploadPath).catch(() => null)
              h = { ...d, localPath: (0, T.M)(e, F) === F ? (t ?? void 0) : void 0, uploadStatus: "idle" }
            }
            if (!b()) return
            ;($(p, (e) => ({ ...e, ...h }), C.scope),
              null != c &&
                (d.src !== c.src || d.markupPrompt !== c.markupPrompt) &&
                (0, s.mq)(e, `composer-image-attachments:${(0, g.eL)(e.value)}`),
              y("success"))
          } catch (t) {
            b() &&
              (e
                .get(d.Id)
                .danger(
                  V.formatMessage({ id: "composer.imageUploadFailed", defaultMessage: "Failed to upload image" }),
                  {
                    errorAnalytics: { toastId: "composer.imageUploadFailed" },
                    primaryAction: (0, m.t)(e, {
                      conversationId: i,
                      surface: "codex",
                      operation: "attachment",
                      errorMessage: (0, o.Rt_)(t),
                      occurredAtMs: Date.now(),
                    }),
                  },
                ),
              y("error", t))
          }
        },
        ee = (t, a, i = "added-file") => {
          let n = (e) => {
              let t = (0, E.LL)(e),
                { fsPath: a, startLine: i, endLine: n } = t ?? e
              return JSON.stringify([null == t ? F : v.fI, (0, x.F1)(a), i, n])
            },
            o = new Set([...e.get(u.a$), ...e.get(u.PA)].map(n)),
            r = t.filter((e) => {
              let t = n(e)
              return !o.has(t) && (o.add(t), !0)
            })
          if (null != a) {
            let n = new Set(t.map((e) => a.get(e)))
            ;(0, u.Kk)(e, (t) => {
              let o = new Map((0, M.zv)(t, t).map((e) => [e, e]))
              for (let t of r) {
                let n = (0, M.Jz)(t, i),
                  r = a.get(t)
                null == r && "file" === i
                  ? o.set(n, n)
                  : null != r && o.get(r) === r && ((0, I.P2)(e, r, n), o.has(n) ? o.delete(r) : o.set(r, n))
              }
              t.attachmentOrder = [...o.values()].filter((e) => !n.has(e))
            })
          }
          return 0 !== r.length && (("file" === i ? U : j)((e) => [...e, ...r]), !0)
        },
        et = (t, a, i, n) => {
          if ("cloud" === N || null == e.get(c.um) || L?.()) return t
          let o = [],
            r = []
          for (let e of t) {
            if (null != n && !n.has(e)) {
              r.push(e)
              continue
            }
            ;((0, E.Cp)(e, e), (null != (0, E.LL)(e) ? o : r).push(e))
          }
          return (o.length > 0 && ee(o, a, "file") && i?.(), r)
        },
        ea = (t) => (0, b.x1)(e, t, { copyFromLocalFile: i }),
        ei = async (i, n, s) => {
          let p = (0, g.ah)(e)
          if (L?.()) {
            let a = t.current,
              o = null != e.get(c.um)
            ;(n?.(),
              await (0, O.gv)(e, i, { orderKeys: s, hostId: F, shouldDiscard: () => !o && (t.current !== a || !L()) }))
            return
          }
          if (F === v.fI) {
            ee(i, s, "file") && n?.()
            return
          }
          let f = i.filter((e) => !(0, o.skP)(e))
          for (let t of i)
            if ((0, o.skP)(t)) {
              let a = s?.get(t)
              null != a && (0, u.KZ)(e, [a])
            }
          if (
            (f.length !== i.length &&
              e
                .get(d.Id)
                .danger(
                  V.formatMessage({
                    id: "composer.fileAttachment.remoteFolderUnsupported",
                    defaultMessage: "Folders can only be attached to local conversations",
                  }),
                  { errorAnalytics: { toastId: "composer.fileAttachment.remoteFolderUnsupported" } },
                ),
            0 === f.length)
          )
            return
          let y = f.map((e) => ({
            id: (0, r.A)(),
            label: e.label,
            localPreviewPath: null == e.startLine ? e.fsPath : void 0,
          }))
          for (let [t, a] of y.entries()) {
            let i = (0, M.Xq)("pending", a.id),
              n = f[t],
              o = null == n ? void 0 : s?.get(n)
            null != o ? (0, u.vi)(e, o, i) : (0, u.A5)(e, [i])
          }
          let w = t.current
          ;(B((e) => [...e, ...y]), n?.())
          let C = y.map(({ id: e }) => W(e))
          try {
            let i = await (0, l.V)(e, F).uploadLocalFileAttachments({ attachments: f, allowSftpUpload: (0, o.Tim)(D) })
            if (t.current === w) {
              let t = i.filter((t, i) => {
                let n = y[i],
                  o = null != n && !a.has(n.id)
                return (
                  o &&
                    (null != n.localPreviewPath && A.Y.set(t, { id: n.id, path: n.localPreviewPath }),
                    (0, u.vi)(e, (0, M.Xq)("pending", n.id), (0, M.Jz)(t))),
                  o
                )
              })
              for (let [e, n] of (t.length > 0 && U((e) => [...e, ...t]), y.entries()))
                null == i[e] || a.has(n.id) || C[e]?.succeed()
            }
          } catch (i) {
            if ((0, h.e)(e) && (t.current !== w || y.every(({ id: e }) => a.has(e)))) return
            e.get(d.Id).danger(
              i instanceof Error &&
                "code" in i &&
                "file_attachment_too_large" === i.code &&
                "maximumSizeBytes" in i &&
                "number" == typeof i.maximumSizeBytes
                ? V.formatMessage(
                    {
                      id: "composer.fileAttachment.uploadError.fileTooLarge",
                      defaultMessage: "File is too large to upload (maximum {maximumFileSize, number} MB)",
                    },
                    { maximumFileSize: i.maximumSizeBytes / 1048576 },
                  )
                : V.formatMessage({
                    id: "composer.fileAttachment.uploadError",
                    defaultMessage: "Unable to upload file",
                  }),
              {
                primaryAction: (0, m.t)(e, {
                  conversationId: p,
                  surface: "codex",
                  operation: "attachment",
                  errorMessage: (0, o.Rt_)(i),
                  occurredAtMs: Date.now(),
                }),
                errorAnalytics: { toastId: "composerAttachmentActions.uploadLocalFileAttachments" },
              },
            )
          } finally {
            for (let e of C) e.fail()
            ;(0, S.xm)(e, v.fI, f)
            let t = new Set(y.map((e) => e.id))
            for (let i of ((0, u.KZ)(
              e,
              [...t].map((e) => (0, M.Xq)("pending", e)),
            ),
            B((e) => e.filter((e) => !t.has(e.id))),
            t))
              a.delete(i)
          }
        },
        en = (a, n, r, l, s) => {
          if (0 === a.length) return
          let p = s ?? eo(a)
          if (L?.()) {
            let i = t.current,
              o = null != e.get(c.um)
            ;(r?.(),
              (0, O.gv)(e, a, {
                orderKeys: p,
                directoryFiles:
                  l ??
                  (0, w.p)(n ?? null)
                    .filter(({ isDirectory: e }) => e)
                    .map(({ file: e }) => e),
                hostId: F,
                shouldDiscard: () => !o && (t.current !== i || !L()),
              }))
            return
          }
          let f = window.electronBridge?.getPathForFile,
            y = (0, x.FA)(a, f, n, l),
            C = i ? a.filter((e) => e.size > 0 && null == (0, x.gY)(e, f)) : [],
            b = new Map(),
            E = new Set(),
            A = new Map(y.map((e) => [(0, x.F1)(e.fsPath), e]))
          for (let t of a) {
            let a = f?.(t),
              i = a || (0, x.gY)(t),
              n = i ? A.get((0, x.F1)(i)) : null
            null != n && a && E.add(n)
            let o = p.get(t)
            null != o && (null == n || b.has(n) ? C.includes(t) || (0, u.KZ)(e, [o]) : b.set(n, o))
          }
          if (C.length > 0) {
            let a = W(),
              i = (0, g.ah)(e)
            ;(async () => {
              let n = t.current
              try {
                let i = await ea(C)
                if (t.current !== n) return
                for (let [t, a] of i.entries()) {
                  let i = C[t],
                    n = null == i ? void 0 : p.get(i)
                  null != n && (0, u.vi)(e, n, (0, M.Jz)(a))
                }
                let o = ee(y, b)
                ;(U((e) => [...e, ...i]), a.succeed(), (o || i.length > 0) && r?.())
              } catch (r) {
                if ((0, h.e)(e) && t.current !== n) return
                let a = V.formatMessage({
                  id: "composer.fileAttachment.browserFileCopyError",
                  defaultMessage: "Unable to attach file",
                })
                e.get(d.Id).danger(a, {
                  primaryAction: (0, m.t)(e, {
                    conversationId: i,
                    surface: "codex",
                    operation: "attachment",
                    errorMessage: (0, o.Rt_)(r),
                    occurredAtMs: Date.now(),
                  }),
                  errorAnalytics: { toastId: "composer.fileAttachment.browserFileCopyError" },
                })
              } finally {
                ;(a.fail(), (0, u.KZ)(e, [...p.values()]))
              }
            })()
            return
          }
          let I = et(y, b, r, E)
          if (0 !== I.length) {
            if (F !== v.fI) return void ei(I, r, b)
            ee(I, b) && r?.()
          }
        },
        eo = (t) => {
          let a = new Map(t.map((e) => [e, (0, M.Xq)("pending", (0, r.A)())]))
          return ((0, u.A5)(e, [...a.values()]), a)
        },
        er = (t, a, i, r, l) => {
          let { directoryFiles: s, imageDropHistoryView: c } = l ?? {},
            d =
              s ??
              (0, w.p)(i ?? null)
                .filter((e) => e.isDirectory)
                .map((e) => e.file),
            p = eo(t),
            h = t.filter((e) => !d.includes(e) && (0, o.cb0)(e)),
            m = L?.() ? h.filter((e) => "image/gif" === e.type || /\.gif$/i.test(e.name)) : []
          if (0 === m.length) return void y(h)
          let f = (0, O.Ul)(e),
            g = e.get(u.kV),
            v = W(void 0, void 0, void 0, [...p.values()])
          function y(n) {
            let o = t.filter((e) => !n.includes(e)),
              l = null != c && 0 === o.length ? (0, _.k5)(c, r) : null
            0 === n.length || Q(n, a, l?.onAdded ?? r, l?.record, p) ? en(o, i, r, d, p) : (0, u.KZ)(e, [...p.values()])
          }
          Promise.all(m.map(C.B)).then((t) => {
            if (!v.isPending() || !L?.() || g !== e.get(u.kV) || !n()(f, (0, O.Ul)(e))) {
              ;((0, u.KZ)(e, [...p.values()]), v.fail())
              return
            }
            let a = new Set(m.filter((e, a) => !t[a]))
            ;(y(h.filter((e) => !a.has(e))), v.succeed())
          })
        }
      return {
        addDraggedImage: async (t, a) => {
          let i = (0, M.Xq)("pending", (0, r.A)())
          ;(0, u.A5)(e, [i])
          let n = Y(!0),
            o = W(void 0, void 0, n.onHostChange, [i])
          try {
            let e = await (0, x.Rb)(t)
            null != e && o.isPending() && n.isCurrent() && (Q([e], "drop", a, void 0, new Map([[e, i]])), o.succeed())
          } finally {
            ;(o.fail(), (0, u.KZ)(o.scope, [i]))
          }
        },
        addFiles: er,
        addPickedFiles: async (a, { imagesOnly: i, loadImageDataUrls: n, orderKeys: r }) => {
          let l = t.current,
            s = a.filter((e) => !(0, o.skP)(e) && (0, o.DEu)(e.fsPath || e.path || e.label)),
            d = i ? s : a,
            p = r ?? eo(d),
            h = Y(s.length > 0),
            m = W(
              void 0,
              void 0,
              h.onHostChange,
              s.flatMap((e) => p.get(e) ?? []),
            )
          try {
            let r = i
              ? []
              : et(
                  a.filter((e) => !s.includes(e)),
                  p,
                )
            r.length > 0 && s.length > 0 && null != e.get(c.um) && L?.() && (ei(r, void 0, p), (r = []))
            let u = 0 === s.length ? [] : await n(s)
            if (!m.isPending() || !h.isCurrent()) return
            let d = t.current === l && (0, T.M)(e, F) === F,
              f = 0
            if (u.some((e) => null != e) && !X) q()
            else
              for (let [e, t] of u.entries()) {
                let a = s[e]
                if (null == t || null == a) continue
                f++
                let i = d ? t.localPath : void 0,
                  n = { portable: !0, orderKey: p.get(a), onQueued: P }
                ;(null != i &&
                  "cloud" !== N &&
                  (0, o.$S6)(D) &&
                  ((0, o.o43)(i)?.toLowerCase() === D.distro.toLowerCase()
                    ? (i = (0, o.cB6)(i))
                    : (0, o.NUu)(i) && ((n.uploadPath = i), (i = void 0))),
                  Z({ ...t, localPath: i }, n))
              }
            ;(r.length > 0 && d && (await ei(r, void 0, p)), f === s.length && m.succeed())
          } finally {
            ;(m.fail(), (0, u.KZ)(m.scope, [...p.values()]))
          }
        },
        addFileDescriptorsAsMentions: ee,
        addFileMentionsFromFiles: en,
        addImageDataUrls: (e, t) => {
          for (let a of e)
            Z(a, { portable: a.dataUrl.startsWith("data:image/"), onQueued: "screenshot" === t ? P : void 0 })
          return e.length > 0
        },
        addHomeImage: (e, t) => {
          Q([e], "paste", void 0, void 0, void 0, t)
        },
        addImages: Q,
        addSidebarDroppedFiles: (e, t) => {
          let { directoryFiles: a, files: i } = e
          er(i, "drop", null, t, { directoryFiles: a })
        },
        addImageAttachment: J,
        pickBrowserAttachments: async ({ imagesOnly: a }) => {
          let n = t.current,
            r = L?.(),
            l = await (0, b.lB)({ imagesOnly: a })
          if (t.current !== n || r !== L?.()) return null
          if (r && !i) return (er(a ? l.filter(o.cb0) : l, "picker", null), null)
          let s = eo(l),
            c = W()
          try {
            let a = await ea(l)
            if (t.current !== n) return ((0, u.KZ)(e, [...s.values()]), { files: [] })
            let i = new Map()
            for (let [e, t] of a.entries()) {
              let a = l[e],
                n = null == a ? void 0 : s.get(a)
              null != n && i.set(t, n)
            }
            return (c.succeed(), { files: a, orderKeys: i })
          } catch (t) {
            throw ((0, u.KZ)(e, [...s.values()]), t)
          } finally {
            c.fail()
          }
        },
        uploadImageAttachment: (e, a) => {
          t.current === a &&
            J(() => e, {
              replaceImageId: e.id,
              portable: e.src.startsWith("data:image/"),
              onComplete: (t) => {
                "error" === t && G(e.id)
              },
            })
        },
        uploadLocalFileAttachments: ei,
      }
    }
    function P(e, t, a) {
      let i = (t) => a(t, "paste", void 0, (t) => (0, _.Od)(e.view, t)),
        n = (e, a) => {
          t(e, "paste", a ?? void 0)
        }
      return (
        e.addPastedImagesHandler(i),
        e.addPastedFilesHandler(n),
        () => {
          ;(e.removePastedImagesHandler(i), e.removePastedFilesHandler(n))
        }
      )
    }
  },
  bDfs(e, t, a) {
    let i = (0, a("H5Qk").zR)({ id: "appUndo.attachmentRemoved", defaultMessage: "Attachment restored" })
    a.d(t, {}, { z: i })
  },
  zVqR(e, t, a) {
    var i = a("Bbed")
    let n = (0, i._)(async () => (await a.e(130691).then(() => a("DWXw"))).BrowserComposerDisclaimer)
    ;(0, i._)(async () => () => null)
    let o = (0, i._)(async () => (await a.e(657158).then(() => a("rDhR"))).ComposerWorkHomeFilesControl, {
        propagateLoadError: !0,
        suspendToParent: !0,
      }),
      r = (0, i._)(async () => (await a.e(636310).then(() => a("TOpA"))).WorkCloudProjectUnavailableBanner),
      l = (0, i._)(
        async () => (await Promise.all([a.e(307804), a.e(952451)]).then(() => a("M3Cr"))).PermissionsModeDropdown,
        { propagateLoadError: !0 },
      ),
      s = (0, i._)(async () => (await a.e(113485).then(() => a("CKWz"))).AutoReviewApprovalNudge, {
        propagateLoadError: !0,
      }),
      c = (0, i._)(async () => (await a.e(785118).then(() => a("VWsd"))).CodexMicroMiniGameComposer, {
        propagateLoadError: !0,
      }),
      u = (0, i._)(async () => (await a.e(267937).then(() => a("iSdp"))).ViewOnlySeatBanner),
      d = (0, i._)(async () => (await a.e(383534).then(() => a("W3Gk"))).ComposerHookReview)
    a.d(t, {}, { DC: u, Os: r, Qm: d, VP: l, ig: n, vK: o, vx: c, y1: s })
  },
  E9M9(e, t, a) {
    a.d(t, { F: () => eh })
    var i = a("alUj"),
      n = a("niyd"),
      o = a("RqCy"),
      r = a("iRMi"),
      l = a("on57"),
      s = a("vmPg"),
      c = a("fo2r"),
      u = a("PGrW"),
      d = a("AApV"),
      p = a("ho10"),
      h = a("VsZQ"),
      m = a("Uokk"),
      f = a("BI7S"),
      g = a("zQm0"),
      v = a("Bbed"),
      y = a("GaA7"),
      w = a("eGPX"),
      C = a("hZax"),
      b = a("OMIV")
    let M = (0, v._)(async () => (await a.e(20198).then(() => a("mMjQ"))).BrowserAddressShortcut, {
        propagateLoadError: !0,
      }),
      E = new WeakMap()
    function x(e) {
      let t,
        a = (0, n.c)(2)
      return null == e.browserConversationId || y.appServices?.browserAutocomplete == null
        ? null
        : (a[0] !== e
            ? ((t = (0, i.jsx)(A, { ...e, browserConversationId: e.browserConversationId })), (a[0] = e), (a[1] = t))
            : (t = a[1]),
          t)
    }
    function A(e) {
      let t,
        a = (0, n.c)(2),
        { client: o } = (0, C.cn)()
      return o.checkGate("1711474471", { disableExposureLog: !0 })
        ? (a[0] !== e
            ? ((t = (0, i.jsx)(g.m, { name: "browser.in-app", children: (0, i.jsx)(I, { ...e }) })),
              (a[0] = e),
              (a[1] = t))
            : (t = a[1]),
          t)
        : null
    }
    function I(e) {
      let t,
        a,
        o,
        r,
        l,
        s = (0, n.c)(14),
        { browserConversationId: u, composerController: p, composerId: h, placement: m } = e,
        f = (0, c._U)(b.JW, "1711474471"),
        g = (0, c.Ul)(w.x)
      return (s[0] !== p || s[1] !== f || s[2] !== g
        ? ((t = () => {
            f && p.setBrowserAutocompleteEnabled(!0, g)
          }),
          (a = [p, f, g]),
          (s[0] = p),
          (s[1] = f),
          (s[2] = g),
          (s[3] = t),
          (s[4] = a))
        : ((t = s[3]), (a = s[4])),
      (0, d.useLayoutEffect)(t, a),
      s[5] !== p || s[6] !== f
        ? ((o = () => {
            if (f)
              return (
                E.set(p, (E.get(p) ?? 0) + 1),
                () => {
                  let e = (E.get(p) ?? 1) - 1
                  ;(0 === e ? E.delete(p) : E.set(p, e),
                    queueMicrotask(() => {
                      E.has(p) ||
                        p.view.isDestroyed ||
                        "true" !== p.view.dom.dataset.browserAutocompleteEnabled ||
                        p.setBrowserAutocompleteEnabled(!1)
                    }))
                }
              )
          }),
          (r = [p, f]),
          (s[5] = p),
          (s[6] = f),
          (s[7] = o),
          (s[8] = r))
        : ((o = s[7]), (r = s[8])),
      (0, d.useLayoutEffect)(o, r),
      f)
        ? (s[9] !== u || s[10] !== p || s[11] !== h || s[12] !== m
            ? ((l = (0, i.jsx)(M, { browserConversationId: u, composerController: p, composerId: h, placement: m })),
              (s[9] = u),
              (s[10] = p),
              (s[11] = h),
              (s[12] = m),
              (s[13] = l))
            : (l = s[13]),
          l)
        : null
    }
    var S = a("OBId")
    a("zVqR")
    var _ = a("fUne"),
      R = a("bVeK"),
      O = a("yGJW"),
      T = a("Sd8U"),
      k = a("oEH2"),
      P = a("abq4"),
      N = a("MQZw"),
      L = a("OtM4"),
      D = a("FhiO"),
      F = a("cyb2"),
      V = a("qfej"),
      q = a("Rw2H"),
      j = a("ABl9"),
      U = a("R2HH"),
      H = a("oC9a"),
      B = a("VaJ5"),
      X = a("TYyY"),
      W = a("v5fl"),
      z = a("xAmH"),
      Y = a("KMx9")
    function G(e) {
      let t,
        a,
        o,
        r,
        l = (0, n.c)(13)
      if (
        (l[0] !== e
          ? (({ source: t, typedSitesMentionRef: o, ...a } = e), (l[0] = e), (l[1] = t), (l[2] = a), (l[3] = o))
          : ((t = l[1]), (a = l[2]), (o = l[3])),
        (0, V.Lo)(t))
      ) {
        let e
        return (
          l[4] !== t || l[5] !== a
            ? ((e = (0, i.jsx)(U.Ox, { ...a, source: t })), (l[4] = t), (l[5] = a), (l[6] = e))
            : (e = l[6]),
          e
        )
      }
      if (t?.kind === "at-mention-category" && "spaces" === t.category) {
        let e
        return (l[7] !== a ? ((e = (0, i.jsx)($, { ...a })), (l[7] = a), (l[8] = e)) : (e = l[8]), e)
      }
      return (
        l[9] !== t || l[10] !== a || l[11] !== o
          ? ((r = (0, i.jsx)(K, { ...a, source: t, typedSitesMentionRef: o })),
            (l[9] = t),
            (l[10] = a),
            (l[11] = o),
            (l[12] = r))
          : (r = l[12]),
        r
      )
    }
    function $(e) {
      let t,
        a,
        o,
        r,
        l = (0, n.c)(11)
      l[0] !== e.query
        ? ((t = { category: "spaces", expanded: !0, query: e.query }), (l[0] = e.query), (l[1] = t))
        : (t = l[1])
      let s = (0, q.w)(t)
      return (
        l[2] !== s?.sections ? ((a = s?.sections ?? []), (l[2] = s?.sections), (l[3] = a)) : (a = l[3]),
        l[4] !== e.query || l[5] !== e.rankingContext || l[6] !== a
          ? ((o = (0, B.Zg)(a, e.query, [], !1, e.rankingContext, 20)),
            (l[4] = e.query),
            (l[5] = e.rankingContext),
            (l[6] = a),
            (l[7] = o))
          : (o = l[7]),
        l[8] !== e || l[9] !== o
          ? ((r = (0, i.jsx)(U.yl, { ...e, sections: o })), (l[8] = e), (l[9] = o), (l[10] = r))
          : (r = l[10]),
        r
      )
    }
    function K(e) {
      let t,
        a,
        o,
        r,
        l,
        s,
        u,
        p,
        m,
        f = (0, n.c)(47),
        {
          backgroundAgents: g,
          className: v,
          chromeVariant: y,
          fixedSectionHeaders: w,
          excludedAgentConversationIds: C,
          excludedThreadReferences: b,
          excludedPluginId: M,
          hostId: E,
          isHomeMenu: x,
          keyboardEventTarget: A,
          leadingItems: I,
          pluginHostId: S,
          onAddContext: _,
          onRequestClose: R,
          onUpdateSelectedMention: O,
          placement: k,
          query: P,
          rankingContext: N,
          fileSearchRootPaths: L,
          skillRoots: D,
          threadSearchHostId: V,
          threadSearchRoots: q,
          typedSitesMentionRef: j,
          source: X,
        } = e
      f[0] !== g ? ((t = void 0 === g ? [] : g), (f[0] = g), (f[1] = t)) : (t = f[1])
      let G = t,
        $ = void 0 === y ? "default" : y,
        K = void 0 !== w && w
      f[2] !== C ? ((a = void 0 === C ? [] : C), (f[2] = C), (f[3] = a)) : (a = f[3])
      let Z = a
      f[4] !== b ? ((o = void 0 === b ? [] : b), (f[4] = b), (f[5] = o)) : (o = f[5])
      let J = o,
        ei = void 0 !== x && x,
        en = void 0 === I ? [] : I,
        eo = void 0 === k ? "bottom" : k,
        er = void 0 === V ? E : V,
        el = (0, c.gh)(T.PR),
        es = (0, h.A)(),
        ec = (0, W.a$)(),
        eu = (0, W.lD)(ec, ea),
        ed = (0, d.useRef)(null)
      f[6] !== J || f[7] !== P || f[8] !== er || f[9] !== q
        ? ((r = { excludedThreadReferences: J, hostId: er, query: P, roots: q }),
          (f[6] = J),
          (f[7] = P),
          (f[8] = er),
          (f[9] = q),
          (f[10] = r))
        : (r = f[10])
      let ep = (0, Y.q)(r),
        eh = X?.kind === "at-mention-category" ? X.category : void 0,
        em = null != eu
      f[11] !== G ||
      f[12] !== Z ||
      f[13] !== M ||
      f[14] !== L ||
      f[15] !== E ||
      f[16] !== S ||
      f[17] !== P ||
      f[18] !== N ||
      f[19] !== D ||
      f[20] !== eh ||
      f[21] !== em ||
      f[22] !== ep
        ? ((l = {
            expandedCategory: eh,
            backgroundAgents: G,
            excludedAgentConversationIds: Z,
            excludedPluginId: M,
            hostId: E,
            isTypedAtMention: em,
            pluginHostId: S,
            query: P,
            rankingContext: N,
            roots: L,
            skillRoots: D,
            threadSource: ep,
          }),
          (f[11] = G),
          (f[12] = Z),
          (f[13] = M),
          (f[14] = L),
          (f[15] = E),
          (f[16] = S),
          (f[17] = P),
          (f[18] = N),
          (f[19] = D),
          (f[20] = eh),
          (f[21] = em),
          (f[22] = ep),
          (f[23] = l))
        : (l = f[23])
      let { sections: ef, mentionablePlugins: eg } = (0, z.aw)(l),
        ev =
          "work" === N && X?.kind !== "at-mention-category"
            ? (0, H.P)({
                contextSections: ef.filter(et),
                customGptSection: null,
                items: en,
                locale: es.locale,
                mentionablePlugins: eg,
                pluginItems: [],
                pluginSections: ef.filter(ee),
                query: P,
                source: X,
                systemHintSurface: "tpp",
              })
            : (0, B.Zg)((0, B._d)(ef, X), P, en, !1, N, X?.kind === "at-mention-category" ? 20 : void 0),
        ey = ev.some(Q)
      f[24] !== el
        ? ((s = () => {
            ;(0, F.Q_)(el, {
              action: F.lX.CODEX_APPGEN_INTERACTION_ACTION_MENTION_SUGGESTIONS_LOADED,
              source: F.Mz.CODEX_APPGEN_INTERACTION_SOURCE_AT_MENTION,
            })
          }),
          (f[24] = el),
          (f[25] = s))
        : (s = f[25])
      let ew = (0, d.useEffectEvent)(s)
      return (
        f[26] !== ey || f[27] !== ew || f[28] !== eu || f[29] !== j
          ? ((u = () => {
              if (null == eu || j?.current !== eu) {
                ed.current = null
                return
              }
              ey && ed.current !== eu && ((ed.current = eu), ew())
            }),
            (f[26] = ey),
            (f[27] = ew),
            (f[28] = eu),
            (f[29] = j),
            (f[30] = u))
          : (u = f[30]),
        f[31] !== ey || f[32] !== eu || f[33] !== j
          ? ((p = [ey, eu, j]), (f[31] = ey), (f[32] = eu), (f[33] = j), (f[34] = p))
          : (p = f[34]),
        (0, d.useEffect)(u, p),
        f[35] !== $ ||
        f[36] !== v ||
        f[37] !== K ||
        f[38] !== ei ||
        f[39] !== A ||
        f[40] !== _ ||
        f[41] !== R ||
        f[42] !== O ||
        f[43] !== eo ||
        f[44] !== P ||
        f[45] !== ev
          ? ((m = (0, i.jsx)(U.yl, {
              className: v,
              chromeVariant: $,
              fixedSectionHeaders: K,
              isHomeMenu: ei,
              keyboardEventTarget: A,
              onAddContext: _,
              onRequestClose: R,
              onUpdateSelectedMention: O,
              placement: eo,
              query: P,
              sections: ev,
            })),
            (f[35] = $),
            (f[36] = v),
            (f[37] = K),
            (f[38] = ei),
            (f[39] = A),
            (f[40] = _),
            (f[41] = R),
            (f[42] = O),
            (f[43] = eo),
            (f[44] = P),
            (f[45] = ev),
            (f[46] = m))
          : (m = f[46]),
        m
      )
    }
    function Q(e) {
      return e.items.some(Z)
    }
    function Z(e) {
      let { key: t, searchTerms: a } = e
      return t.startsWith("site:") || t === `plugin:plugin://${j.$n}` || (t.startsWith("app:") && a?.some(J))
    }
    function J(e) {
      return "sites" === e.trim().toLowerCase()
    }
    function ee(e) {
      return "plugins" === e.id || "native-apps" === e.id
    }
    function et(e) {
      return "plugins" !== e.id && "native-apps" !== e.id
    }
    function ea(e) {
      let t = X.Gq.getState(e.view.state)
      return (0, X.v8)(t) && "typed" === t.activation && "at-mention" === t.kind && "@" === t.trigger
        ? (t.range?.from ?? null)
        : null
    }
    var ei = a("m339"),
      en = a("By8V"),
      eo = a("kZDS"),
      er = a("Itrj")
    function el(e) {
      let t,
        a,
        o = (0, n.c)(7),
        { commands: r, onCommandSelect: l } = e
      if (o[0] !== r || o[1] !== l) {
        let e
        t = []
        let a = null,
          n = []
        o[3] !== l
          ? ((e = (e) =>
              (0, i.jsx)(
                er.y,
                {
                  value: e.title,
                  title: e.title,
                  description: e.description,
                  onSelect: () => {
                    l(e)
                  },
                  LeftIcon: e.Icon,
                  leftAccessory: e.leftAccessory,
                  RightIcon: e.RightIcon,
                },
                e.id,
              )),
            (o[3] = l),
            (o[4] = e))
          : (e = o[4])
        let c = e,
          u = () => {
            0 !== n.length &&
              (a
                ? t.push(
                    (0, i.jsx)(
                      s.uB.Group,
                      {
                        heading: (0, i.jsx)(eo.zZ, { children: a }),
                        className: "flex flex-col gap-(--spacing)",
                        children: n.map(c),
                      },
                      `group-${a}`,
                    ),
                  )
                : t.push(...n.map(c)),
              (n = []))
          }
        ;(r.forEach((e) => {
          let t = e.group ?? null
          ;(t !== a && (u(), (a = t)), n.push(e))
        }),
          u(),
          (o[0] = r),
          (o[1] = l),
          (o[2] = t))
      } else t = o[2]
      return 0 === t.length
        ? null
        : (o[5] !== t ? ((a = (0, i.jsx)(i.Fragment, { children: t })), (o[5] = t), (o[6] = a)) : (a = o[6]), a)
    }
    var es = a("QT6E"),
      ec = a("beww"),
      eu = a("Cmxc"),
      ed = a("h0jD")
    a("zFqg")
    let ep = (0, c.un)(T.PR, ({ get: e }) => e(en.vJ).filter((e) => "side" !== e.id))
    function eh(e) {
      let t,
        a,
        c,
        g,
        v,
        y,
        w,
        C,
        b,
        M,
        E,
        A,
        I,
        F,
        V,
        q,
        j,
        U,
        H,
        B,
        z,
        Y,
        $,
        K,
        Q,
        Z,
        J,
        ee,
        et,
        ea,
        eo,
        er,
        eh,
        em,
        ef,
        eg,
        ev,
        ey,
        ew,
        eC,
        eb,
        eM,
        eE = (0, n.c)(143),
        {
          SuggestionOverlay: ex,
          additionalAutocompleteContent: eA,
          browserTabMentionConversationId: eI,
          contextualSuggestions: eS,
          contextualSuggestionUi: e_,
          dispatchSelection: eR,
          hideSideSlashCommand: eO,
          isHomeMenu: eT,
          keyboardVariant: ek,
          onRecordAudio: eP,
          overlayAnchorRef: eN,
          menuPosition: eL,
          showCompletionPreview: eD,
          skillSuggestions: eF,
        } = e,
        eV = void 0 === ex ? S.$ : ex,
        eq = void 0 === eI ? null : eI,
        ej = void 0 !== eT && eT
      eE[0] !== eL ? ((t = void 0 === eL ? (0, N.r)("bottom") : eL), (eE[0] = eL), (eE[1] = t)) : (t = eE[1])
      let eU = t,
        eH = void 0 !== eD && eD,
        eB = (0, o.gh)(T.PR),
        { placement: eX, triggerAnchor: eW } = eU,
        ez = (0, u.L7)((0, o.yv)(f.d_)),
        eY = (0, W.a$)()
      eE[2] !== eY ? ((a = () => ({ controller: eY, active$: (0, L.XN)(eY) })), (eE[2] = eY), (eE[3] = a)) : (a = eE[3])
      let [eG, e$] = (0, d.useState)(a)
      eG.controller !== eY && e$({ controller: eY, active$: (0, L.XN)(eY) })
      let eK = (0, u.L7)((0, o.yv)(eG.active$))
      ;(eE[4] !== eG.active$ || eE[5] !== eB
        ? ((g = () => (0, L.qb)(eB, eG.active$)),
          (c = [eB, eG.active$]),
          (eE[4] = eG.active$),
          (eE[5] = eB),
          (eE[6] = c),
          (eE[7] = g))
        : ((c = eE[6]), (g = eE[7])),
        (0, d.useLayoutEffect)(g, c),
        eE[8] !== eq || eE[9] !== eB.value
          ? ((v = (0, T.oU)(eB.value, eq)), (eE[8] = eq), (eE[9] = eB.value), (eE[10] = v))
          : (v = eE[10]))
      let eQ = v,
        eZ = (0, d.useRef)(null),
        eJ = (0, u.L7)((0, o.yv)(L.H4))
      eE[11] !== e_ || eE[12] !== eJ
        ? ((y = (e) => (eJ || (0, X.v8)(e_)) && (0, en.KJ)(e.getText())), (eE[11] = e_), (eE[12] = eJ), (eE[13] = y))
        : (y = eE[13])
      let e0 = (0, W.lD)(eY, y, "document"),
        e1 = (0, h.A)(),
        [e2, e5] = (0, d.useState)(null),
        e3 = (0, u.L7)((0, o.yv)(L.UE)),
        [e4, e6] = (0, d.useState)(""),
        [e7, e8] = (0, d.useState)(""),
        e9 = (0, l.A)("left-0 right-0", ej ? "z-50" : "z-30"),
        te = ej && "composer-home-top-menu"
      eE[14] !== te ? ((w = (0, l.A)("mb-1.5 origin-bottom", te)), (eE[14] = te), (eE[15] = w)) : (w = eE[15])
      let tt = w
      eE[16] !== eY
        ? ((C = () => {
            requestAnimationFrame(() => {
              eY.focus()
            })
          }),
          (eE[16] = eY),
          (eE[17] = C))
        : (C = eE[17])
      let ta = C
      eE[18] !== ta || eE[19] !== eB
        ? ((b = () => {
            ;(eB.resolve(L.UE).set(null), ta())
          }),
          (eE[18] = ta),
          (eE[19] = eB),
          (eE[20] = b))
        : (b = eE[20])
      let ti = b
      eE[21] === Symbol.for("react.memo_cache_sentinel")
        ? ((M = () => {
            ;(e6(""), e8(""), e5(null))
          }),
          (eE[21] = M))
        : (M = eE[21])
      let tn = M
      eE[22] !== eJ || eE[23] !== eB
        ? ((E = () => {
            ;(eJ || (0, O.yy)(eB, r.CodexSlashCommandsMenuOpened, {}), eB.resolve(L.H4).set(!0))
          }),
          (eE[22] = eJ),
          (eE[23] = eB),
          (eE[24] = E))
        : (E = eE[24])
      let to = E
      eE[25] !== ta || eE[26] !== eB
        ? ((A = () => {
            ;(tn(), eB.resolve(L.H4).set(!1), ta())
          }),
          (eE[25] = ta),
          (eE[26] = eB),
          (eE[27] = A))
        : (A = eE[27])
      let tr = A
      eE[28] !== ta || eE[29] !== to || eE[30] !== eB
        ? ((I = (e) => {
            if ((tn(), "bare" === e.presentation)) {
              ;(eB.resolve(L.UE).set(e.id), eB.resolve(L.H4).set(!1), ta())
              return
            }
            ;(eB.resolve(L.UE).set(null), e5(e), to())
          }),
          (eE[28] = ta),
          (eE[29] = to),
          (eE[30] = eB),
          (eE[31] = I))
        : (I = eE[31])
      let tl = I
      eE[32] !== eY.view || eE[33] !== eB
        ? ((F = (e) => {
            ;(tn(), eB.resolve(L.UE).set(null), eB.resolve(L.H4).set(!1), (0, X.xb)(eY.view, e.id))
          }),
          (eE[32] = eY.view),
          (eE[33] = eB),
          (eE[34] = F))
        : (F = eE[34])
      let ts = F
      eE[35] !== eR ? ((V = !1), (eE[35] = eR), (eE[36] = V)) : (V = eE[36])
      let tc = void 0 !== eO && eO ? ep : en.vJ
      ;(eE[37] !== eJ ? ((q = { dialogOpen: eJ }), (eE[37] = eJ), (eE[38] = q)) : (q = eE[38]),
        eE[39] !== e_ || eE[40] !== e3 || eE[41] !== eK || eE[42] !== eJ
          ? ((j = eJ || null != e3 || eK || (0, X.v8)(e_)),
            (eE[39] = e_),
            (eE[40] = e3),
            (eE[41] = eK),
            (eE[42] = eJ),
            (eE[43] = j))
          : (j = eE[43]),
        eE[44] !== eB
          ? ((U = (e) => {
              ;(0, en.sW)(eB, e, "autocomplete")
            }),
            (eE[44] = eB),
            (eE[45] = U))
          : (U = eE[45]),
        eE[46] !== eY || eE[47] !== tl || eE[48] !== V || eE[49] !== tc || eE[50] !== q || eE[51] !== j || eE[52] !== U
          ? ((H = {
              ...V,
              composerController: eY,
              slashCommands: tc,
              pageCommands: q,
              observeCommands: j,
              onCommandSelect: U,
              onOpenCommandContent: tl,
            }),
            (eE[46] = eY),
            (eE[47] = tl),
            (eE[48] = V),
            (eE[49] = tc),
            (eE[50] = q),
            (eE[51] = j),
            (eE[52] = U),
            (eE[53] = H))
          : (H = eE[53]))
      let tu = (0, ec.H)(H)
      eE[54] !== e3 || eE[55] !== eJ || eE[56] !== tu.ui
        ? ((B = eJ || null != e3 || (0, X.v8)(tu.ui)), (eE[54] = e3), (eE[55] = eJ), (eE[56] = tu.ui), (eE[57] = B))
        : (B = eE[57])
      let td = B,
        tp = (0, en.lQ)(tu.allCommands, e0),
        th = (0, en.uy)(tp, "/")
      eE[58] !== e3 || eE[59] !== tu.allCommands
        ? ((z = e3 ? (tu.allCommands.find((e) => e.id === e3) ?? null) : null),
          (eE[58] = e3),
          (eE[59] = tu.allCommands),
          (eE[60] = z))
        : (z = eE[60])
      let tm = z
      ;(eE[61] !== eB.value ? ((Y = (0, T.q3)(eB.value)), (eE[61] = eB.value), (eE[62] = Y)) : (Y = eE[62]),
        eE[63] !== td ? (($ = { enabled: td }), (eE[63] = td), (eE[64] = $)) : ($ = eE[64]))
      let tf = (0, eu.u)(Y, void 0, $),
        tg = ej && td
      ;(eE[65] !== tf || eE[66] !== eX || eE[67] !== tg
        ? ((K = { element: tf, isEnabled: tg, placement: eX }),
          (eE[65] = tf),
          (eE[66] = eX),
          (eE[67] = tg),
          (eE[68] = K))
        : (K = eE[68]),
        (0, ed.T)(K),
        eE[69] !== eY || eE[70] !== tu
          ? ((Q = (e) => {
              if ((0, X.rK)(e)) {
                if ("browser-autocomplete" === e.kind)
                  return void ("submit" === e.type &&
                  "insert-mention" === e.action &&
                  (0, X.v8)(X.Gq.getState(eY.view.state))
                    ? eY.queueBrowserAutocompleteSubmission(e)
                    : "close" === e.type && eY.clearBrowserAutocompleteSubmission())
                "slash-command" === e.kind && tu.handleSlashCommandEvent(e.type)
              }
            }),
            (eE[69] = eY),
            (eE[70] = tu),
            (eE[71] = Q))
          : (Q = eE[71]))
      let tv = (0, d.useEffectEvent)(Q)
      ;(eE[72] !== eY.view.dom || eE[73] !== eY.view.state
        ? ((Z = () => {
            let e = (e) => {
              "insertText" === e.inputType && "@" === e.data && (eZ.current = eY.view.state.selection.from)
            }
            return (
              eY.view.dom.addEventListener("beforeinput", e, !0),
              () => {
                eY.view.dom.removeEventListener("beforeinput", e, !0)
              }
            )
          }),
          (eE[72] = eY.view.dom),
          (eE[73] = eY.view.state),
          (eE[74] = Z))
        : (Z = eE[74]),
        eE[75] !== eY ? ((J = [eY]), (eE[75] = eY), (eE[76] = J)) : (J = eE[76]),
        (0, d.useEffect)(Z, J),
        eE[77] !== e_?.active
          ? ((ee = () => {
              e_?.active !== !0 && (eZ.current = null)
            }),
            (eE[77] = e_?.active),
            (eE[78] = ee))
          : (ee = eE[78]))
      let ty = e_?.active
      ;(eE[79] !== ty ? ((et = [ty]), (eE[79] = ty), (eE[80] = et)) : (et = eE[80]),
        (0, d.useEffect)(ee, et),
        eE[81] !== eY.eventEmitter || eE[82] !== tv || eE[83] !== eB
          ? ((ea = () => {
              let e = (e) => {
                tv(e)
              }
              return (
                eY.eventEmitter.addListener("composer-suggestion-ui-event", e),
                () => {
                  ;(eY.eventEmitter.removeListener("composer-suggestion-ui-event", e),
                    eB.resolve(L.H4).set(!1),
                    eB.resolve(L.UE).set(null),
                    eB.resolve(L.IH).set(null))
                }
              )
            }),
            (eE[81] = eY.eventEmitter),
            (eE[82] = tv),
            (eE[83] = eB),
            (eE[84] = ea))
          : (ea = eE[84]),
        eE[85] !== eY || eE[86] !== eB ? ((eo = [eY, eB]), (eE[85] = eY), (eE[86] = eB), (eE[87] = eo)) : (eo = eE[87]),
        (0, d.useEffect)(ea, eo),
        eE[88] !== eS?.leadingItems
          ? ((er = eS?.leadingItems ?? []), (eE[88] = eS?.leadingItems), (eE[89] = er))
          : (er = eE[89]))
      let tw = [...er]
      if (e_?.active && "+" === e_.trigger && null != eP) {
        let e
        ;(eE[90] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(R.QM7, {})), (eE[90] = e))
          : (e = eE[90]),
          tw.push({
            type: "action",
            key: "context-action:record-audio",
            label: e1.formatMessage({ id: "composer.contextAction.recordAudio", defaultMessage: "Audio" }),
            detail: e1.formatMessage({
              id: "composer.contextAction.recordAudioDescription",
              defaultMessage: "Record and send audio",
            }),
            iconElement: e,
            searchTerms: ["audio", "record", "dictate"],
            action: eP,
          }))
      }
      let tC = o.Ui,
        tb = k.K
      ;(eE[91] !== eQ ? ((eh = { conversationId: eQ }), (eE[91] = eQ), (eE[92] = eh)) : (eh = eE[92]),
        eE[93] !== eA || eE[94] !== td || eE[95] !== eK
          ? ((em = "function" == typeof eA ? eA(eK || td) : eA),
            (eE[93] = eA),
            (eE[94] = td),
            (eE[95] = eK),
            (eE[96] = em))
          : (em = eE[96]),
        eE[97] !== e_ || eE[98] !== td || eE[99] !== ez || eE[100] !== eX || eE[101] !== eH
          ? ((ef = null), (eE[97] = e_), (eE[98] = td), (eE[99] = ez), (eE[100] = eX), (eE[101] = eH), (eE[102] = ef))
          : (ef = eE[102]),
        eE[103] !== eB.value ? ((eg = (0, T.eL)(eB.value)), (eE[103] = eB.value), (eE[104] = eg)) : (eg = eE[104]),
        eE[105] !== eQ || eE[106] !== eY || eE[107] !== eX || eE[108] !== eg
          ? ((ev = (0, i.jsx)(i.Fragment, {
              children: (0, i.jsx)(x, {
                browserConversationId: eQ,
                composerController: eY,
                composerId: eg,
                placement: eX,
              }),
            })),
            (eE[105] = eQ),
            (eE[106] = eY),
            (eE[107] = eX),
            (eE[108] = eg),
            (eE[109] = ev))
          : (ev = eE[109]))
      let tM = e_?.source?.kind === "mcp-extension"
      eE[110] !== e_ || eE[111] !== eS || eE[112] !== eF?.autocomplete.ui || eE[113] !== tu.ui
        ? ((ey = (null != eS && (0, X.v8)(e_)) || (0, X.v8)(eF?.autocomplete.ui) || (0, X.v8)(tu.ui)),
          (eE[110] = e_),
          (eE[111] = eS),
          (eE[112] = eF?.autocomplete.ui),
          (eE[113] = tu.ui),
          (eE[114] = ey))
        : (ey = eE[114])
      let tE =
        null != eS && e_?.active
          ? (0, i.jsx)(P.s, {
              suggestion: e_,
              triggerAnchor: eW,
              children: (0, i.jsx)(G, {
                ...eS,
                typedSitesMentionRef: eZ,
                leadingItems: (0, D.l)(tp, tw, ts),
                placement: eX,
                query: e_.query,
                source: e_.source,
              }),
            })
          : null
      ;(eE[115] !== ej || eE[116] !== eX || eE[117] !== eF
        ? ((ew = eF?.autocomplete.ui?.active ? (0, i.jsx)(ei.E, { ...eF, isHomeMenu: ej, placement: eX }) : null),
          (eE[115] = ej),
          (eE[116] = eX),
          (eE[117] = eF),
          (eE[118] = ew))
        : (ew = eE[118]),
        eE[119] !== ej || eE[120] !== ek || eE[121] !== eX || eE[122] !== tu
          ? ((eC = tu.ui?.active
              ? (0, i.jsx)(es.D, { autocomplete: tu, isHomeMenu: ej, keyboardVariant: ek, placement: eX })
              : null),
            (eE[119] = ej),
            (eE[120] = ek),
            (eE[121] = eX),
            (eE[122] = tu),
            (eE[123] = eC))
          : (eC = eE[123]),
        eE[124] !== eV ||
        eE[125] !== eU ||
        eE[126] !== eN ||
        eE[127] !== tM ||
        eE[128] !== ey ||
        eE[129] !== tE ||
        eE[130] !== ew ||
        eE[131] !== eC
          ? ((eb = (0, i.jsxs)(eV, {
              ...eU,
              anchorToCompactTrigger: tM,
              anchorRef: eN,
              isActive: ey,
              children: [tE, ew, eC],
            })),
            (eE[124] = eV),
            (eE[125] = eU),
            (eE[126] = eN),
            (eE[127] = tM),
            (eE[128] = ey),
            (eE[129] = tE),
            (eE[130] = ew),
            (eE[131] = eC),
            (eE[132] = eb))
          : (eb = eE[132]))
      let tx =
          eJ && null != tf
            ? (0, i.jsxs)(s.uB.Dialog, {
                title: e1.formatMessage(en.kW),
                container: tf,
                open: !0,
                shouldFilter: e2?.Content != null,
                label: e1.formatMessage({
                  id: "composer.slashCommands.dialogLabel",
                  defaultMessage: "Slash command menu",
                }),
                overlayClassName: "hidden",
                className: tt,
                contentClassName: (0, l.A)(
                  "absolute bottom-0 bg-transparent p-0 shadow-none outline-none focus-visible:outline-none",
                  e9,
                ),
                value: e7,
                onValueChange: e8,
                onOpenChange: (e) => {
                  e || tr()
                },
                children: [
                  (0, i.jsx)(_.L3, { className: "sr-only", children: (0, i.jsx)(m.A, { ...en.kW }) }),
                  (0, i.jsx)(_.rr, {
                    className: "sr-only",
                    children: (0, i.jsx)(m.A, {
                      id: "composer.slashCommands.dialogDescription",
                      defaultMessage: "Search and run slash commands",
                    }),
                  }),
                  (0, i.jsx)(s.uB.Input, {
                    placeholder: e1.formatMessage({
                      id: "composer.slashCommands.inputPlaceholder",
                      defaultMessage: "Search",
                    }),
                    value: e4,
                    onValueChange: e6,
                  }),
                  (0, i.jsxs)(s.uB.List, {
                    children: [
                      e2?.Content
                        ? (0, i.jsx)(e2.Content, { onItemsChanged: () => e8(""), onClose: tr })
                        : (0, i.jsx)(el, {
                            commands: (0, en.RE)(th, e4),
                            onCommandSelect: (e) => {
                              ;(async () => {
                                ;((0, en.sW)(eB, e, "dialog"), e.Content)
                                  ? tl(e)
                                  : e.submenu
                                    ? ts(e)
                                    : (await e.onSelect?.(), tr())
                              })()
                            },
                          }),
                      (0, i.jsx)(s.uB.Empty, {
                        children: (0, i.jsx)(m.A, {
                          id: "composer.slashCommands.noResults",
                          defaultMessage: "No commands",
                        }),
                      }),
                    ],
                  }),
                ],
              })
            : null,
        tA =
          tm?.Content && null != tf
            ? (0, p.createPortal)(
                (0, i.jsx)("div", {
                  className: (0, l.A)(
                    "absolute bottom-0 bg-transparent p-0 shadow-none outline-none focus-visible:outline-none",
                    e9,
                  ),
                  children: (0, i.jsx)("div", {
                    className: tt,
                    children: (0, i.jsx)(tm.Content, { onItemsChanged: () => e8(""), onClose: ti }),
                  }),
                }),
                tf,
              )
            : null
      return (
        eE[133] !== tC ||
        eE[134] !== tb ||
        eE[135] !== eh ||
        eE[136] !== em ||
        eE[137] !== ef ||
        eE[138] !== ev ||
        eE[139] !== eb ||
        eE[140] !== tx ||
        eE[141] !== tA
          ? ((eM = (0, i.jsxs)(tC, { scope: tb, value: eh, children: [em, ef, ev, eb, tx, tA] })),
            (eE[133] = tC),
            (eE[134] = tb),
            (eE[135] = eh),
            (eE[136] = em),
            (eE[137] = ef),
            (eE[138] = ev),
            (eE[139] = eb),
            (eE[140] = tx),
            (eE[141] = tA),
            (eE[142] = eM))
          : (eM = eE[142]),
        eM
      )
    }
  },
  FhiO(e, t, a) {
    var i = a("KUdL"),
      n = a.n(i),
      o = a("By8V")
    let r = [
      "context-action:pick-local-files",
      "context-action:record-audio",
      "context-action:capture-appshot",
      "command:project",
      "command:goal",
      "command:plan-mode",
      "context-action:record-skill",
    ]
    function l(e, t) {
      return (0, o.uy)(e, "@").flatMap((e) => {
        let a = null == e.submenu ? e.onSelect : () => t(e)
        return null == a
          ? []
          : [
              {
                action: a,
                detail: e.description ?? null,
                group: e.group,
                icon: e.Icon,
                iconElement: e.leftAccessory,
                key: `command:${e.id}`,
                label: e.title,
                searchTerms: e.searchAliases,
                type: "action",
              },
            ]
      })
    }
    a.d(
      t,
      {},
      {
        l: function (e, t, a) {
          return n()([...t, ...l(e, a)], (e) => {
            let t = r.indexOf(e.key)
            return -1 === t ? 1 / 0 : t
          })
        },
        p: l,
      },
    )
  },
  oC9a(e, t, a) {
    a.d(t, { P: () => m })
    var i = a("pkoC"),
      n = a.n(i),
      o = a("KUdL"),
      r = a.n(o),
      l = a("i5ac"),
      s = a.n(l),
      c = a("H5Qk"),
      u = a("LQlv"),
      d = a("YWcr"),
      p = a("XNvh"),
      h = a("iiZm")
    function m({
      contextSections: e,
      customGptSection: t,
      items: a,
      locale: i,
      mentionablePlugins: o,
      pluginItems: l,
      pluginSections: f,
      query: g,
      source: v,
      systemHintSurface: y,
    }) {
      let w,
        [C, b] = n()(a, (e) => e.key.startsWith("command:browser-skill-") || e.key.startsWith("command:skill:")),
        [M, E] = n()(b, (e) => e.key.startsWith("command:chatgpt-system-hint:") || "command:sketch" === e.key),
        x = {
          id: "plugins",
          title: (0, c.zR)({ id: "composer.atMentionList.plugins", defaultMessage: "Plugins" }),
          items: s()([...l, ...M, ...f.flatMap((e) => e.items)], (e) => e.key),
          emptyState: f.find((e) => null != e.emptyState)?.emptyState ?? null,
          isError: f.some((e) => e.isError),
          isLoading: f.some((e) => e.isLoading),
        },
        A = {
          id: "chatgpt-context",
          title: (0, c.zR)({ id: "chatgptConversations.composer.contextMenu.add", defaultMessage: "Add" }),
          items: E,
          emptyState: null,
          isLoading: !1,
        },
        I = {
          id: "skills",
          title: (0, c.zR)({ id: "composer.atMentionList.skills", defaultMessage: "Skills" }),
          items: C,
          emptyState: null,
          isLoading: !1,
        },
        S = g.trim().toLowerCase(),
        _ = S.length > 0,
        R = !_ && null == v
      if (R) {
        let e = (function ({ items: e, mentionablePlugins: t, systemHintSurface: a }) {
            let i = "chat" === a ? "connector_openai_deep_research" : "connector_openai_deep_research_workflow",
              n = e.find((e) => e.key === `app:${(0, p.nw)(i)}`)
            if (null != n) return n
            let o = t.find((e) => e.canonicalAppId === i || e.appIds?.includes(i))
            return null == o ? null : (e.find((e) => e.key === `plugin:${(0, d.GL)(o).path}`) ?? null)
          })({ items: [...A.items, ...x.items], mentionablePlugins: o, systemHintSurface: y }),
          a = [
            "chatgpt-context:add-photos",
            "chatgpt-context:add-files",
            "context-action:pick-local-files",
            "chatgpt-context:add-library-files",
            "chatgpt-context:create-image",
            "context-action:record-audio",
            "chatgpt-context:upgrade-to-plus",
            "chatgpt-context:add-browser-tabs",
            "chatgpt-context:web-search",
            "command:project",
            e?.key,
            "chatgpt-context:camera",
          ],
          [i, l] = n()(A.items, (e) => a.includes(e.key)),
          [s, c] = n()(x.items, (e) => a.includes(e.key))
        w = [
          { ...A, id: "chatgpt-primary", items: r()([...i, ...s], (e) => a.indexOf(e.key)) },
          { ...x, items: c.slice(0, 7) },
          { ...A, items: l },
          ...(null == t ? [] : [t]),
          I,
        ]
      } else if (_) {
        let e = (0, h.WE)(g)
        w = [A, x, ...(null == t ? [] : [t]), I].map((t) => ({
          ...t,
          items:
            "plugins" === t.id
              ? (0, u.O)(t.items, g, i)
              : r()(
                  t.items.map((t) => ({
                    item: t,
                    score: Math.max(
                      ...[t.label, t.detail ?? "", ...(t.searchTerms ?? []), ...(t.searchKeywords ?? [])].map(e),
                    ),
                  })),
                  ({ score: e }) => -e,
                )
                  .filter(({ score: e }) => e > 0)
                  .map(({ item: e }) => e),
        }))
      } else w = [A, { ...x, items: x.items.slice(0, 7) }, ...(null == t ? [] : [t]), I]
      let O = w.filter((e) => e.items.length > 0).length,
        T = [],
        k = (e) => {
          if (!_) return e
          let [t, a] = n()(e.items, (e) =>
            [e.label, ...(e.searchTerms ?? [])].some((e) => e.trim().toLowerCase() === S),
          )
          return (T.push(...t), { ...e, items: a })
        },
        P = [
          ...w.map(k).map((e) => {
            let t = "plugins" === e.id ? 3 : 2
            return (
              1 === O && (t = 7),
              { ...e, showTitle: !R && e.showTitle, items: 1 === g.trim().length ? e.items.slice(0, t) : e.items }
            )
          }),
          ...e.map(k).map((e) => (R ? { ...e, showTitle: !1 } : e)),
        ],
        [N, L] = n()(P, (e) => "skills" === e.id)
      return 0 === T.length
        ? [...L, ...N]
        : [{ id: "exact-matches", title: "", showTitle: !1, items: T, emptyState: null, isLoading: !1 }, ...L, ...N]
    }
  },
  Hvvy(e, t, a) {
    let i = new WeakMap()
    a.d(t, {}, { Y: i })
  },
  xa8Q(e, t, a) {
    var i = a("aPIw"),
      n = a("WSqI"),
      o = a("SZCv"),
      r = a.n(o),
      l = a("meUz"),
      s = a("DD2M")
    a("Biv6")
    var c = a("JpbF"),
      u = a("SPnB"),
      d = a("CWeU"),
      p = a("l11K"),
      h = a("SGsN"),
      m = a("svjy"),
      f = a("GaA7"),
      g = a("Sd8U")
    ;(a("tSEg"), a("V3rO"), a("G5p6"))
    var v = a("yI91"),
      y = a("WFY2"),
      w = a("fEwQ")
    a("Bc5r")
    var C = a("uJJN"),
      b = a("A8Az"),
      M = a("bDfs"),
      E = a("I1cu"),
      x = a("uIyc")
    function A(e) {
      return {
        membership: e.get(d.EE),
        accountId: e.get(u.chatGptAuthenticatedAccountId$),
        userId: e.get(u.o8),
        ...false,
      }
    }
    async function I({ scope: e, file: t, expectedIdentity: i, onIdentityChanged: n, shouldDiscard: o, signal: l }) {
      let s = A(e),
        { accountId: c } = s
      if (null == c) throw Error("File upload requires a ChatGPT account")
      let u = new AbortController(),
        d = e.watch((e) => {
          r()(A(e), s) || (u.abort(), n())
        }),
        p = () => {
          if ((l.throwIfAborted(), u.signal.throwIfAborted(), o()))
            throw new DOMException("File attachment canceled", "AbortError")
          if (!r()(A(e), s)) throw new DOMException("File upload identity changed", "AbortError")
        }
      try {
        let { uploadCodexFileAttachment: n } = await a.e(117753).then(() => a("RyQl")),
          o = await n({
            scope: e,
            file: t,
            beforeRequest: p,
            expectedIdentity: i,
            teamId: void 0,
            signal: AbortSignal.any([l, u.signal]),
          })
        return (p(), e.resolve(E.DL).set(s), o)
      } finally {
        d()
      }
    }
    async function S(e) {
      let t = { stack: [], error: void 0, hasError: !1 }
      try {
        if (e instanceof File) return e
        let a = (0, i._)(
          t,
          await f.appServices.workspaceFiles.read({ hostId: "local", path: e.fsPath, representation: "blob" }),
          !1,
        )
        if (!("blob" in a)) throw Error("Attachment contents were not returned as a blob")
        return new File([(0, v.K)(a.blob)], e.label)
      } catch (e) {
        ;((t.error = e), (t.hasError = !0))
      } finally {
        ;(0, n._)(t)
      }
    }
    ;(new WeakMap(),
      a.d(
        t,
        {},
        {
          G3: function (e, t) {
            let a = e.get(E.TM)[t]
            if (null == a) return
            let i = A(e),
              n = e.get(E.CH),
              { fileId: o } = a.upload,
              l = (0, b.Xq)("uploaded-file", o),
              s = (s) => {
                if (!r()(i, A(e))) return
                let c = e.get(E.TM).filter((e) => e.upload.fileId !== o)
                ;(s && c.splice(t, 0, a), (0, E.Rh)(e, "uploadedFileAttachments", c), s && (0, E.mt)(e, n, [l]))
              }
            ;(s(!1),
              (0, c.pA)(e, { label: M.z, transitionQueueKey: `composer-attachments:${(0, g.eL)(e.value)}` }, (e) => {
                e.add({ undo: () => s(!0), redo: () => s(!1) })
              }))
          },
          Ul: A,
          gv: async function (e, t, { hostId: a, shouldDiscard: i, directoryFiles: n = [], orderKeys: o, draft: c }) {
            let u = e.get(m.g),
              d = t.filter((e) => (e instanceof File ? !n.includes(e) : !(0, l.skP)(e)))
            d.length !== t.length &&
              ((0, E.KZ)(
                e,
                t.filter((e) => !d.includes(e)).flatMap((e) => o?.get(e) ?? []),
              ),
              e
                .get(h.Id)
                .danger(
                  u.formatMessage({
                    id: "composer.fileAttachment.remoteFolderUnsupported",
                    defaultMessage: "Folders can only be attached to local conversations",
                    description:
                      "Toast shown when a local folder cannot be attached to a conversation running on a remote host",
                  }),
                  { errorAnalytics: { toastId: "composer.fileAttachment.remoteFolderUnsupported" } },
                ))
            let f = e.get(E.kV),
              g = null == c ? e.get(p.um) : null,
              v = A(e),
              { accountId: y } = v,
              M = d.map((t) => {
                let i = (0, s.A)(),
                  n = new AbortController(),
                  r = (0, x.Mz)(e, {
                    hostId: a,
                    id: i,
                    onCancel: () => n.abort(),
                    onHostChange: null == g ? void 0 : () => {},
                  })
                return (
                  null == c && (0, E.Ly)(r, (0, b.Xq)("pending", i), o?.get(t)),
                  c?.signal.addEventListener("abort", r.fail, { once: !0 }),
                  { file: t, id: i, controller: n, operation: r }
                )
              })
            null == c &&
              e
                .resolve(x.UF)
                .set((e) => [
                  ...e,
                  ...M.map(({ file: e, id: t }) => ({ id: t, label: e instanceof File ? e.name : e.label })),
                ])
            let _ = null != y && null != v.userId ? { accountId: y, userId: v.userId } : void 0,
              R = null == _ ? void 0 : (0, C.Z)(e, _),
              O = (0, w.o)(3),
              T = (e) =>
                i() ||
                (null != g && e.scope.get(p.um) !== g) ||
                !r()(A(e.scope), v) ||
                e.scope.get(E.kV) !== f ||
                !e.isPending(),
              k =
                null == R
                  ? void 0
                  : await Promise.allSettled(
                      M.map(({ file: e, operation: t }) => O(() => (T(t) ? Promise.resolve(void 0) : S(e)))),
                    ),
              P = R?.(
                M.flatMap(({ id: e, controller: t, operation: a }, i) => {
                  let n = k?.[i]
                  return n?.status !== "fulfilled" || null == n.value || T(a)
                    ? []
                    : [{ file: n.value, uploadId: e, signal: t.signal }]
                }),
              )
            await Promise.all(
              M.map(async ({ file: t, id: a, controller: i, operation: n }, o) => {
                let r = () => T(n)
                try {
                  let e = k?.[o]
                  if (e?.status === "rejected") throw e.reason
                  let l = P?.get(a)
                  if (null != R && null == l) return
                  let s = await l,
                    u = await O(async () => {
                      if (r()) return
                      let a = e?.value ?? (await S(t))
                      if (!r())
                        return I({
                          scope: n.scope,
                          file: a,
                          expectedIdentity: null == l ? void 0 : _,
                          onIdentityChanged: n.fail,
                          shouldDiscard: r,
                          signal: i.signal,
                        })
                    })
                  if (null == u || r() || (null != s && (await s(u.fileId), r()))) return
                  ;(null != c
                    ? c.onUploaded(t, u)
                    : ((0, E.vi)(n.scope, (0, b.Xq)("pending", a), (0, b.Xq)("uploaded-file", u.fileId)),
                      (0, E.Rh)(n.scope, "uploadedFileAttachments", (e) => [...e, { upload: u }])),
                    n.succeed())
                } catch (t) {
                  ;(t instanceof DOMException && "AbortError" === t.name) ||
                    r() ||
                    e
                      .get(h.Id)
                      .danger(
                        u.formatMessage({
                          id: "composer.fileAttachment.uploadError",
                          defaultMessage: "Unable to upload file",
                          description: "Toast shown when copying a local file to a remote host fails",
                        }),
                        { errorAnalytics: { toastId: "composer.fileAttachment.uploadError" } },
                      )
                } finally {
                  ;(c?.signal.removeEventListener("abort", n.fail),
                    n.fail(),
                    null == c &&
                      ((0, E.KZ)(n.scope, [(0, b.Xq)("pending", a)]),
                      n.scope.resolve(x.UF).set((e) => (e.some((e) => e.id === a) ? e.filter((e) => e.id !== a) : e))))
                }
              }),
            )
          },
          uploadFileAttachment: I,
          wq: async function (e, t, i) {
            try {
              let { openChatGptFile: i } = await Promise.all([
                a.e(490057),
                a.e(819786),
                a.e(434505),
                a.e(150734),
                a.e(6085),
                a.e(390843),
                a.e(243305),
                a.e(984698),
                a.e(704848),
                a.e(934140),
              ]).then(() => a("HGuJ"))
              ;(e.get(u.chatGptAuthenticatedAccountId$), e.get(u.o8))
              let n = { type: "file-id", fileId: t.fileId }
              await i(e, {
                allowTaskPreview: !0,
                browserPreview: !0,
                conversationId: null,
                fileName: t.fileName,
                tabKey: t.fileId,
                sourceFile: void 0,
                target: n,
              })
            } catch (e) {
              y.v.warning("Uploaded file failed to open", { safe: {}, sensitive: { error: e } })
            }
          },
        },
      ))
  },
  Cmxc(e, t, a) {
    var i = a("niyd"),
      n = a("AApV"),
      o = a("BjWL")
    function r() {
      return null
    }
    let l = new Set(),
      s = null
    function c() {
      return () => {}
    }
    function u(e) {
      return "u" < typeof document
        ? c()
        : (l.add(e),
          null == s &&
            (s = new MutationObserver((e) => {
              if (
                e.some(
                  (e) =>
                    (e.target instanceof Element && e.target.hasAttribute(o.w4)) ||
                    [...e.addedNodes, ...e.removedNodes].some(d),
                )
              )
                for (let e of l) e()
            })).observe(document.body, { childList: !0, subtree: !0 }),
          () => {
            ;(l.delete(e), 0 === l.size && (s?.disconnect(), (s = null)))
          })
    }
    function d(e) {
      return (
        e instanceof Element &&
        (e.hasAttribute(o.w4) || (e.childElementCount > 0 && null != e.querySelector(`[${o.w4}]`)))
      )
    }
    a.d(
      t,
      {},
      {
        u: function (e, t, a) {
          let l,
            s,
            d = (0, i.c)(6)
          d[0] !== a ? ((l = void 0 === a ? {} : a), (d[0] = a), (d[1] = l)) : (l = d[1])
          let { enabled: p } = l,
            h = void 0 === p || p
          d[2] !== t || d[3] !== e || d[4] !== h
            ? ((s = () => (h ? (0, o.Xi)(e, t) : null)), (d[2] = t), (d[3] = e), (d[4] = h), (d[5] = s))
            : (s = d[5])
          let m = s
          return (0, n.useSyncExternalStore)(h ? u : c, m, r)
        },
      },
    )
  },
  V7vi(e, t, a) {
    var i = a("niyd"),
      n = a("RqCy"),
      o = a("PGrW"),
      r = a("AApV"),
      l = a("Dgwo"),
      s = a("Biv6"),
      c = a("m8L3"),
      u = a("YdY0"),
      d = a("aAWW"),
      p = a("Yq5H"),
      h = a("TKsx"),
      m = a("OWtl"),
      f = a("WFY2")
    let g = (0, n.OP)(m.u, (e, t, a) => e.signal$(null, null, { watched: a }), { autoDispose: 6e4 })
    a.d(
      t,
      {},
      {
        c: function (e, t) {
          let a,
            v,
            y,
            w,
            C,
            b,
            M,
            E,
            x,
            A,
            I,
            S,
            _,
            R = (0, i.c)(57),
            O = void 0 === e ? null : e,
            T = (0, n.gh)(m.u),
            k = (0, o.L7)((0, n.WT)(s.aG, O)),
            P = (0, o.L7)((0, n.WT)(s.qX, O)),
            N = (0, p.aU)(O),
            { modelSettings: L } = N,
            D = (0, o.L7)((0, n.yv)(u._)),
            F = (0, o.L7)((0, n.WT)(g, O)),
            { data: V, isFetching: q } = (0, n.S2)(h.aQ, P)
          R[0] !== L.model || R[1] !== L.reasoningEffort
            ? ((a = {
                mode: c.C,
                settings: { model: L.model, reasoning_effort: L.reasoningEffort, developer_instructions: null },
              }),
              (R[0] = L.model),
              (R[1] = L.reasoningEffort),
              (R[2] = a))
            : (a = R[2])
          let j = a,
            U = !q && !L.isLoading,
            H = F?.mode ?? k,
            B = H?.mode ?? D ?? c.C
          if (
            (R[3] !== V ? ((v = V ?? []), (R[3] = V), (R[4] = v)) : (v = R[4]),
            R[5] !== j || R[6] !== L.model || R[7] !== L.reasoningEffort || R[8] !== B || R[9] !== v || R[10] !== H)
          ) {
            let e
            ;(R[13] !== L.model || R[14] !== L.reasoningEffort
              ? ((e = (e) => {
                  if (null == e.mode) return []
                  let t = {
                    mode: e.mode,
                    settings: { model: e.model, reasoning_effort: e.reasoning_effort, developer_instructions: null },
                  }
                  return [{ ...t, settings: { ...t.settings, model: L.model, reasoning_effort: L.reasoningEffort } }]
                }),
                (R[13] = L.model),
                (R[14] = L.reasoningEffort),
                (R[15] = e))
              : (e = R[15]),
              (y = v.flatMap(e)),
              (w = H ?? y.find((e) => e.mode === B) ?? j),
              (R[5] = j),
              (R[6] = L.model),
              (R[7] = L.reasoningEffort),
              (R[8] = B),
              (R[9] = v),
              (R[10] = H),
              (R[11] = y),
              (R[12] = w))
          } else ((y = R[11]), (w = R[12]))
          let X = w,
            W = (void 0 === t ? null : t) ?? X
          R[16] !== j || R[17] !== y
            ? ((C = (e) => (e ? y.find((t) => t.mode === e) : null) ?? j), (R[16] = j), (R[17] = y), (R[18] = C))
            : (C = R[18])
          let z = C
          R[19] !== O || R[20] !== z || R[21] !== P || R[22] !== T
            ? ((b = async (e) => {
                if (O) {
                  try {
                    await (0, l.V)(T, P).updateThreadSettingsForNextTurn(O, { collaborationMode: z(e) })
                  } catch (e) {
                    f.v.error("Failed to set collaboration mode", {
                      safe: { conversationId: O },
                      sensitive: { error: e },
                    })
                  }
                  return
                }
                T.set(u._, e)
              }),
              (R[19] = O),
              (R[20] = z),
              (R[21] = P),
              (R[22] = T),
              (R[23] = b))
            : (b = R[23])
          let Y = b
          R[24] !== O || R[25] !== z || R[26] !== Y || R[27] !== T
            ? ((M = (e) => {
                if (((0, d.e)(), O)) {
                  let t = { mode: z(e) },
                    a = T.resolve(g, O)
                  a.set(t)
                  let i = T.watch((e) => {
                    let { get: t } = e
                    t(g, O)
                  })
                  Y(e).finally(() => {
                    ;(a.set((e) => (e === t ? null : e)), i())
                  })
                  return
                }
                Y(e)
              }),
              (R[24] = O),
              (R[25] = z),
              (R[26] = Y),
              (R[27] = T),
              (R[28] = M))
            : (M = R[28])
          let G = M
          R[29] !== y || R[30] !== Y || R[31] !== B
            ? ((E = () => {
                let e = y.find((e) => e.mode === B)?.mode ?? c.C
                e !== B && Y(e)
              }),
              (R[29] = y),
              (R[30] = Y),
              (R[31] = B),
              (R[32] = E))
            : (E = R[32])
          let $ = (0, r.useEffectEvent)(E)
          ;(R[33] !== U || R[34] !== y.length || R[35] !== $
            ? ((x = () => {
                !U || (y.length > 0 && $())
              }),
              (R[33] = U),
              (R[34] = y.length),
              (R[35] = $),
              (R[36] = x))
            : (x = R[36]),
            R[37] !== U || R[38] !== y ? ((A = [y, U]), (R[37] = U), (R[38] = y), (R[39] = A)) : (A = R[39]),
            (0, r.useEffect)(x, A),
            R[40] !== W.settings || R[41] !== L.model || R[42] !== L.reasoningEffort
              ? ((I = { ...W.settings, model: L.model, reasoning_effort: L.reasoningEffort }),
                (R[40] = W.settings),
                (R[41] = L.model),
                (R[42] = L.reasoningEffort),
                (R[43] = I))
              : (I = R[43]),
            R[44] !== W || R[45] !== I
              ? ((S = { ...W, settings: I }), (R[44] = W), (R[45] = I), (R[46] = S))
              : (S = R[46]))
          let K = !U
          return (
            R[47] !== z ||
            R[48] !== L ||
            R[49] !== y ||
            R[50] !== B ||
            R[51] !== G ||
            R[52] !== N ||
            R[53] !== S ||
            R[54] !== K ||
            R[55] !== X.mode
              ? ((_ = {
                  modes: y,
                  unlockedMode: X.mode,
                  settings: N,
                  modelSettings: L,
                  activeMode: S,
                  selectedMode: B,
                  getModeForSelection: z,
                  setSelectedMode: G,
                  isLoading: K,
                }),
                (R[47] = z),
                (R[48] = L),
                (R[49] = y),
                (R[50] = B),
                (R[51] = G),
                (R[52] = N),
                (R[53] = S),
                (R[54] = K),
                (R[55] = X.mode),
                (R[56] = _))
              : (_ = R[56]),
            _
          )
        },
      },
    )
  },
  zjpG(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      o = a("on57"),
      r = a("Uokk")
    a.d(
      t,
      {},
      {
        a: function (e) {
          let t,
            a,
            l,
            s = (0, n.c)(5),
            { className: c } = e
          return (
            s[0] !== c ? ((t = (0, o.A)("last:hidden", c)), (s[0] = c), (s[1] = t)) : (t = s[1]),
            s[2] === Symbol.for("react.memo_cache_sentinel")
              ? ((a = (0, i.jsx)(r.A, { id: "codex.ui.bulletSeparator", defaultMessage: "\xb7" })), (s[2] = a))
              : (a = s[2]),
            s[3] !== t
              ? ((l = (0, i.jsx)("span", { "aria-hidden": !0, className: t, children: a })), (s[3] = t), (s[4] = l))
              : (l = s[4]),
            l
          )
        },
      },
    )
  },
  rxzY(e, t, a) {
    var i = a("niyd"),
      n = a("AApV")
    let o = []
    a.d(
      t,
      {},
      {
        Q: function (e) {
          let t,
            a,
            r,
            l = (0, i.c)(15),
            {
              activationNonce: s,
              floatingElementSelectors: c,
              includeInteractiveRegion: u,
              interactiveRegionRef: d,
              isPaused: p,
              onInteractiveChange: h,
              publishInitialNonInteractive: m,
            } = e,
            f = void 0 === c ? o : c,
            g = void 0 !== u && u,
            v = void 0 === m || m
          l[0] !== p ? ((t = () => p?.() ?? !1), (l[0] = p), (l[1] = t)) : (t = l[1])
          let y = (0, n.useEffectEvent)(t),
            w = (0, n.useEffectEvent)(h)
          ;(l[2] !== f || l[3] !== g || l[4] !== d || l[5] !== y || l[6] !== v || l[7] !== w
            ? ((a = () => {
                let e,
                  t = null,
                  a = null,
                  i = (e) => {
                    t !== e && ((t = e), w(e))
                  },
                  n = (e) => {
                    let t = (t) => {
                        var a, i, n, o
                        return null == e
                          ? t.matches(":hover")
                          : ((a = e),
                            (i = t),
                            (n = a),
                            (o = i.getBoundingClientRect()),
                            !!(n.x >= o.left) &&
                              !!(n.x <= o.right) &&
                              !!(n.y >= o.top) &&
                              !!(n.y <= o.bottom) &&
                              document.elementsFromPoint(a.x, a.y).some((e) => e === i || i.contains(e)))
                      },
                      a = d.current
                    if ((null == a && null != e) || (g && null != a && t(a))) return !0
                    for (let e of f)
                      for (let a of document.querySelectorAll(e))
                        if (
                          t(a) &&
                          (function (e) {
                            let t = window.getComputedStyle(e)
                            if ("none" === t.display || "hidden" === t.visibility || "none" === t.pointerEvents)
                              return !1
                            let a = e.getBoundingClientRect()
                            return a.width > 0 && a.height > 0
                          })(a)
                        )
                          return !0
                    return !1
                  },
                  o = () => {
                    ;((a = null), void 0 === e || y() || i(null != e && n(e)))
                  },
                  r = () => {
                    void 0 !== e && null == a && (a = requestAnimationFrame(o))
                  },
                  l = (t) => {
                    null == t.relatedTarget && ((e = null), y() || i(!1))
                  },
                  s = () => {
                    !(void 0 !== e || y()) && (n() ? i(!0) : v && document.documentElement.matches(":hover") && i(!1))
                  },
                  c = new MutationObserver(r),
                  u = new AbortController(),
                  { signal: p } = u
                for (let t of (window.addEventListener(
                  "mousemove",
                  (t) => {
                    ;((e = { x: t.clientX, y: t.clientY }), r())
                  },
                  { signal: p },
                ),
                window.addEventListener("mouseout", l, { signal: p }),
                window.addEventListener("mouseleave", l, { signal: p }),
                ["resize", "scroll", "pointerup", "pointercancel"]))
                  window.addEventListener(t, r, { capture: !0, signal: p })
                ;(c.observe(document.body, {
                  attributeFilter: ["aria-hidden", "class", "hidden", "style"],
                  attributes: !0,
                  childList: !0,
                  subtree: !0,
                }),
                  s())
                let h = requestAnimationFrame(s)
                return () => {
                  ;(u.abort(), c.disconnect(), cancelAnimationFrame(h), null != a && cancelAnimationFrame(a), w(!0))
                }
              }),
              (l[2] = f),
              (l[3] = g),
              (l[4] = d),
              (l[5] = y),
              (l[6] = v),
              (l[7] = w),
              (l[8] = a))
            : (a = l[8]),
            l[9] !== s || l[10] !== f || l[11] !== g || l[12] !== d || l[13] !== v
              ? ((r = [s, f, g, d, v]), (l[9] = s), (l[10] = f), (l[11] = g), (l[12] = d), (l[13] = v), (l[14] = r))
              : (r = l[14]),
            (0, n.useEffect)(a, r))
        },
      },
    )
  },
  m88r(e, t, a) {
    a.d(t, { g: () => v, i: () => f })
    var i = a("H5Qk"),
      n = a("qixt"),
      o = a("bnxy"),
      r = a("hNWF"),
      l = a("ivPw")
    let s = new Set([".", "*", "+", "?", "^", "$", "{", "}", "(", ")", "|", "[", "]"])
    function c(e) {
      let t = "",
        a = !1
      for (let n of e) {
        if (a) {
          var i
          if (((i = n), /^[A-Za-z0-9]$/.test(i))) return null
          ;((t += n), (a = !1))
          continue
        }
        if ("\\" === n) {
          a = !0
          continue
        }
        if (s.has(n)) return null
        t += n
      }
      return a ? null : t
    }
    function u([e, ...t], a) {
      return a([p(e), ...t.map(p)])
    }
    function d([e, ...t]) {
      let a = e
      for (let [e, i] of t.entries()) {
        let n = e === t.length - 1 ? (1 === t.length ? " and " : ", and ") : ", "
        a += `${n}${i}`
      }
      return a
    }
    function p(e) {
      return `\u{201C}${e.replace(/^["']+/, "").replace(/["']+$/, "")}\u{201D}`
    }
    var h = a("Z2lA"),
      m = a("pNUK")
    function f({ items: e, threadDetailLevel: t, formatSearchQueryTermList: a }) {
      return (
        g({ items: e, threadDetailLevel: t, formatSearchQueryTermList: a, inProgressOnly: !0 }) ??
        g({ items: e, threadDetailLevel: t, formatSearchQueryTermList: a, inProgressOnly: !1 })
      )
    }
    function g({ items: e, threadDetailLevel: t, formatSearchQueryTermList: a, inProgressOnly: i }) {
      for (let o = e.length - 1; o >= 0; o -= 1) {
        let r = e[o]
        if (r?.type === "exec") {
          var n
          if (!i || ("interrupted" !== (n = r).executionStatus && !n.parsedCmd.isFinished))
            return v({ item: r, threadDetailLevel: t, formatSearchQueryTermList: a })
        }
      }
      return null
    }
    function v({ item: e, threadDetailLevel: t, formatSearchQueryTermList: a }) {
      let i = e.parsedCmd
      if (!(0, r.J)(i)) {
        var s
        let t, a, i, n, o
        return (
          (i = "interrupted" === (s = e).executionStatus)
            ? ((t = y.commandStopped), (a = y.commandStoppedWithDetail))
            : s.parsedCmd.isFinished
              ? ((t = y.commandRan), (a = y.commandRanWithDetail))
              : ((t = y.commandRunning), (a = y.commandRunningWithDetail)),
          (n = s.parsedCmd.cmd.trim()),
          (o = i ? "stop" : "run-command"),
          0 === n.length
            ? { activityKey: s.callId, icon: o, message: t }
            : { activityKey: s.callId, icon: o, message: a, values: { command: n } }
        )
      }
      switch (i.type) {
        case "read": {
          let t = i.displayLabel ?? (0, o.Q0)((0, l.i)(i.path ?? i.name)),
            a = (0, h.$)({ summary: i, cwd: e.cwd }),
            n = a?.isSkillDefinitionFile === !0
          if (null != a && n && (0, m.n)(a))
            return { activityKey: e.callId, icon: "internal-knowledge", message: y.readInternalKnowledge }
          return {
            activityKey: e.callId,
            icon: "run-command",
            message: n ? y.readSkill : y.read,
            values: n ? { skillName: a.skillName } : { target: t },
          }
        }
        case "search": {
          let o = { activityKey: e.callId, icon: "code-searching" },
            r = (0, l.i)(i.path ?? "")
          if (r && "." !== r && "./" !== r) return { ...o, message: y.searchFolder, values: { folder: r } }
          if (!i.query) return { ...o, message: y.searchFiles }
          let s =
            t === n.O$
              ? (function (e, t = d) {
                  let a = (function (e) {
                    let t = (function (e) {
                      let t = [],
                        a = 0,
                        i = !1
                      for (let n = 0; n < e.length; n += 1) {
                        let o = e[n]
                        if (i) {
                          i = !1
                          continue
                        }
                        if ("\\" === o) {
                          i = !0
                          continue
                        }
                        "|" === o && (t.push(e.slice(a, n)), (a = n + 1))
                      }
                      return 0 === t.length ? [] : (t.push(e.slice(a)), t)
                    })(e)
                    if (t.length < 2) return null
                    let a = []
                    for (let e of t) {
                      let t = c(e)
                      if (null == t || 0 === t.length) return null
                      a.push(t)
                    }
                    return (function (e) {
                      let [t, ...a] = e
                      return null == t ? null : [t, ...a]
                    })(a)
                  })(e)
                  return null != a ? u(a, t) : u([c(e) ?? e], t)
                })(i.query, a)
              : i.query
          return { ...o, message: y.searchQuery, values: { query: s } }
        }
        case "list_files":
          if (null == i.path) return { activityKey: e.callId, icon: "list-files", message: y.listFiles }
          return {
            activityKey: e.callId,
            icon: "list-files",
            message: y.listFolder,
            values: { folder: (0, l.i)(i.path) },
          }
      }
    }
    let y = (0, i.YK)({
      read: {
        id: "localConversation.toolActivity.active.read",
        defaultMessage: "<action>Reading</action> <detail>{target}</detail>",
      },
      readSkill: {
        id: "localConversation.toolActivity.active.readSkill",
        defaultMessage: "<action>Reading</action> <detail>{skillName} skill</detail>",
      },
      readInternalKnowledge: {
        id: "localConversation.toolActivity.active.readInternalKnowledge",
        defaultMessage: "<action>Reading</action> <detail>Internal Knowledge</detail>",
      },
      searchFolder: {
        id: "localConversation.toolActivity.active.search.folder",
        defaultMessage: "<action>Searching</action> <detail>files in {folder} folder</detail>",
      },
      searchQuery: {
        id: "localConversation.toolActivity.active.search.query",
        defaultMessage: "<action>Searching</action> <detail>for {query}</detail>",
      },
      searchFiles: {
        id: "localConversation.toolActivity.active.search.files",
        defaultMessage: "<action>Searching</action> <detail>files</detail>",
      },
      listFiles: {
        id: "localConversation.toolActivity.active.list.files",
        defaultMessage: "<action>Listing</action> <detail>files</detail>",
      },
      listFolder: {
        id: "localConversation.toolActivity.active.list.folder",
        defaultMessage: "<action>Listing</action> <detail>files in {folder} folder</detail>",
      },
      commandStopped: {
        id: "localConversation.toolActivity.active.command.stopped",
        defaultMessage: "<action>Stopped command</action>",
      },
      commandStoppedWithDetail: {
        id: "localConversation.toolActivity.active.command.stopped.detail",
        defaultMessage: "<action>Stopped</action> <detail>{command}</detail>",
      },
      commandRan: {
        id: "localConversation.toolActivity.active.command.ran",
        defaultMessage: "<action>Ran command</action>",
      },
      commandRanWithDetail: {
        id: "localConversation.toolActivity.active.command.ran.detail",
        defaultMessage: "<action>Ran</action> <detail>{command}</detail>",
      },
      commandRunning: {
        id: "localConversation.toolActivity.active.command.running",
        defaultMessage: "<action>Running command</action>",
      },
      commandRunningWithDetail: {
        id: "localConversation.toolActivity.active.command.running.detail",
        defaultMessage: "<action>Running</action> <detail>{command}</detail>",
      },
    })
  },
  hNWF(e, t, a) {
    function i(e) {
      return "read" === e.type || "search" === e.type || "list_files" === e.type
    }
    a.d(
      t,
      {},
      {
        J: i,
        K: function (e) {
          return i(e.parsedCmd)
        },
      },
    )
  },
  l4nv(e, t, a) {
    a.d(
      t,
      {},
      {
        w: function (e) {
          let t = []
          if ((null != e.network && t.push({ kind: "network" }), null == e.fileSystem)) return t
          let a = new Set(),
            i = new Set()
          for (let t of e.fileSystem.entries ?? []) {
            let e = (function (e) {
              switch (e.type) {
                case "path":
                  return e.path
                case "glob_pattern":
                  return e.pattern
                case "special":
                  var t = e.value
                  switch (t.kind) {
                    case "root":
                      return "/"
                    case "minimal":
                      return ":minimal"
                    case "project_roots":
                      return null == t.subpath ? ":project_roots" : `:project_roots/${t.subpath}`
                    case "tmpdir":
                      return ":tmpdir"
                    case "slash_tmp":
                      return "/tmp"
                    case "unknown":
                      return null == t.subpath ? t.path : `${t.path}/${t.subpath}`
                  }
                  return
              }
            })(t.path)
            switch (t.access) {
              case "read":
                a.add(e)
                break
              case "write":
                i.add(e)
            }
          }
          let n = Array.from(a),
            o = Array.from(i),
            r = n.filter((e) => i.has(e)),
            l = n.filter((e) => !i.has(e)),
            s = o.filter((e) => !a.has(e))
          return (
            r.length > 0 && t.push({ kind: "fileSystem", access: "readWrite", paths: r }),
            l.length > 0 && t.push({ kind: "fileSystem", access: "read", paths: l }),
            s.length > 0 && t.push({ kind: "fileSystem", access: "write", paths: s }),
            t
          )
        },
      },
    )
  },
  elTP(e, t, a) {
    var i = a("ASxG")
    let n = i.Ikc({ reason: i.YjP().trim().min(1) })
    a.d(
      t,
      {},
      {
        D: function (e, t) {
          let a = e.trim()
          if (null == t) return { title: a, reason: t }
          let i = `Reason: ${t}`
          return (a.endsWith(i) && (a = a.slice(0, -i.length).trim() || a),
          /^tool call needs your approval\.?$/i.test(a))
            ? { title: t, reason: null }
            : { title: a, reason: t }
        },
        g: function (e) {
          return n.safeParse(e).data?.reason ?? null
        },
      },
    )
  },
  Z2lA(e, t, a) {
    var i = a("bnxy"),
      n = a("ivPw"),
      o = a("pNUK")
    function r({ summary: e, cwd: t }) {
      let a = (function ({ summary: e, cwd: t }) {
        switch (e.type) {
          case "read":
            return l({ path: e.path ?? e.name, cwd: t })
          case "list_files":
          case "search":
            if (!e.path) return null
            return l({ path: e.path, cwd: t })
        }
      })({ summary: e, cwd: t })
      return a ? (0, o.F)(a) : null
    }
    function l({ path: e, cwd: t }) {
      if (!e) return null
      let a = (0, n.i)(e)
      return 0 === a.length ? null : null != t ? (0, n.i)((0, i.b0)(t, a)) : a
    }
    a.d(
      t,
      {},
      {
        $: r,
        c: function ({ summary: e, cwd: t }) {
          return r({ summary: e, cwd: t })?.isSkillDefinitionFile === !0
        },
      },
    )
  },
  LBED(e, t, a) {
    var i = a("SZCv"),
      n = a.n(i),
      o = a("fo2r"),
      r = a("SPnB"),
      l = a("iwJw"),
      s = a("x7by"),
      c = a("OWtl"),
      u = a("JYRT"),
      d = a("OMIV"),
      p = a("TYK1")
    function h(e) {
      return "shared" === e.scope || null != e.service_account_account_user_id
    }
    function m(e) {
      let t = e.get(d.M9),
        a = t?.getContext().user
      if (
        null != t &&
        a?.userID != null &&
        a.userID === e.get(r.o8) &&
        a.customIDs?.account_id != null &&
        a.customIDs.account_id === e.get(r.chatGptAuthenticatedAccountId$)
      )
        return t
    }
    let f = (0, o.un)(
      c.u,
      ({ get: e }) => {
        let t = e(s.g_),
          a = e(u.X, "2616866877")
        if (null == t || null == a) return null
        let { value: i } = (0, l.W0)(a.value, e(s.ro))
        return (0, s.Yn)(i, t.session.overrides)
      },
      { isEqual: n() },
    )
    a.d(
      t,
      {},
      {
        NP: m,
        On: function (e, t) {
          let a = e.get(p.cloudAeonByThreadId$, t).data
          return null != a && h(a) ? "INSTANT_CONNECT_DISABLED" : void 0
        },
        eu: f,
        mf: function (e, t = !1) {
          if ("function" != typeof globalThis.RTCPeerConnection?.generateCertificate) return !1
          try {
            if (null == globalThis.indexedDB || navigator.locks?.request == null) return !1
          } catch {
            return !1
          }
          return m(e)?.getLayer("3463455510", { disableExposureLog: !t }).get("persist_prepared_calls", !1) ?? !1
        },
        r9: h,
      },
    )
  },
  TKsx(e, t, a) {
    var i = a("fo2r"),
      n = a("Dgwo"),
      o = a("Biv6"),
      r = a("OWtl"),
      l = a("rvFo")
    let s = ["plan", "default"]
    function c(e, t) {
      return {
        queryKey: ["collaboration-modes", "list", t],
        staleTime: l.D.INFINITE,
        queryFn: async () =>
          (function (e, t) {
            let a = {}
            for (let t of e) {
              let e = (function (e) {
                let t = e.mode
                return null == t || "plan" === t || "default" === t ? e : { ...e, mode: "default" }
              })(t)
              null == e.mode || a[e.mode] || (a[e.mode] = e)
            }
            let i = []
            for (let e of t) {
              let t = a[e]
              t && i.push(t)
            }
            return i
          })((await (0, n.V)(e, t).sendRequest("collaborationMode/list", {})).data, s),
      }
    }
    let u = (0, i.vU)(r.u, (e, { scope: t }) => c(t, e)),
      d = (0, i.RD)(r.u, ({ get: e, scope: t }) => c(t, e(o.Dc)))
    a.d(t, {}, { EW: d, aQ: u })
  },
  HzPY(e, t, a) {
    a.d(t, {}, { S: "codex-realtime-buffered-audio" })
  },
  V3Gm(e, t, a) {
    var i = a("aPIw"),
      n = a("WSqI"),
      o = a("iRMi"),
      r = a("GaA7"),
      l = a("WFY2"),
      s = a("lENN"),
      c = a("ordQ"),
      u = a("SjxA"),
      d = a("HzPY"),
      p = a("pGR9"),
      h = a("vhyw")
    let m = { channelCount: 1, noiseSuppression: !0 }
    class f {
      context
      inputStream
      webRtcStream
      sourceNode
      workletNode
      preference
      nativeMicrophoneMuteEnabled
      assertCanCapture
      analytics
      captureSignal
      static preloadedWorklet
      instantAudioVadBridge
      detectingStartupSpeech = !1
      captureId = 0
      onInputStreamChanged = null
      pendingInputRefresh = Promise.resolve()
      appliedPreference
      isStopped = !1
      stopping = Promise.resolve()
      isMuted = !1
      inputPaused = !1
      pendingInputPause = null
      muteRequestId = 0
      releaseMicrophone
      playback
      constructor(e, t, a, i, n, r, l, s, c, u, d) {
        ;((this.context = e),
          (this.inputStream = t),
          (this.webRtcStream = a),
          (this.sourceNode = i),
          (this.workletNode = n),
          (this.preference = r),
          (this.nativeMicrophoneMuteEnabled = l),
          (this.assertCanCapture = s),
          (this.analytics = c),
          (this.captureSignal = d),
          (this.appliedPreference = r),
          (this.workletNode.port.onmessage = async ({ data: e }) => {
            if ("startup-frame" === e.type) {
              e.captureId === this.captureId &&
                (await this.instantAudioVadBridge?.detectSpeech(e.samples, this.context.sampleRate))
              return
            }
            if ("audio-milestone" === e.type) {
              if (
                ("FIRST_NONQUIET_PLAYBACK" === e.phase && this.playback?.source.disconnect(),
                "FIRST_CAPTURE_BUFFER" !== e.phase && !(await this.playback?.started))
              )
                return
              this.isStopped ||
                u?.(o.CodexRealtimeVoiceStartupPhase[`CODEX_REALTIME_VOICE_STARTUP_PHASE_${e.phase}`], e.observedTs)
            } else if (!this.isStopped && "mute-applied" === e.type && e.requestId === this.muteRequestId)
              for (let t of this.webRtcStream.getAudioTracks()) t.enabled = !this.isMuted && !e.muted
          }),
          navigator.mediaDevices?.addEventListener("devicechange", this.handleDeviceChange))
      }
      static async preloadWorklet(e) {
        if (this.preloadedWorklet || e.aborted || "u" < typeof AudioWorkletNode) return
        let t = (0, c.H)(AudioContext),
          a = (async () => {
            ;("running" === t.state && (await t.suspend()), await t.audioWorklet.addModule(p.A))
          })()
        this.preloadedWorklet = { context: t, workletLoadPromise: a }
        let i = () => {
          this.preloadedWorklet?.context === t && ((this.preloadedWorklet = void 0), t.close().catch(() => {}))
        }
        ;(e.addEventListener("abort", i, { once: !0 }), await a.catch(i))
      }
      static async start(e, t, a = !0, o, l, s, c) {
        l?.throwIfAborted()
        let u = r.appServices.realtimeVoice,
          d = await u?.acquireMicrophone("voice", async () => {})
        if (null != u && null == d) throw new DOMException("Microphone is already in use", "NotReadableError")
        let p = () => {
          let e = { stack: [], error: void 0, hasError: !1 }
          try {
            let t = (0, i._)(e, d, !1)
            ;(0, i._)(e, t?.release(), !1)
          } catch (t) {
            ;((e.error = t), (e.hasError = !0))
          } finally {
            ;(0, n._)(e)
          }
        }
        l?.aborted && (p(), l.throwIfAborted())
        let h = await f.capture(
          e,
          p,
          null == l
            ? t
            : () => {
                ;(l.throwIfAborted(), t?.())
              },
          a,
          o,
          l,
          s,
        )
        if (((h.releaseMicrophone = p), c)) {
          let e = l ?? new AbortController().signal
          try {
            ;((h.instantAudioVadBridge = await c(h.webRtcStream, e)),
              (h.detectingStartupSpeech = !0),
              h.updateVadBridge(),
              h.workletNode.port.postMessage({ type: "release" }))
          } catch {}
        }
        return h
      }
      static async capture(e, t, a, i, n, l, v) {
        let y, w
        e?.record(
          o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_NATIVE_PERMISSION,
          o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_STARTED,
        )
        let C = r.appServices.systemPermissions
        Promise.resolve(
          null == v ? C?.requestMicrophoneAccess() : C?.requestMicrophoneAccess(!0, { readWindowsStatus: !0 }),
        ).then(
          (t) => {
            ;(v?.(t), e?.permissionResolved(t))
          },
          (t) => {
            ;(v?.(void 0),
              e?.record(
                o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_NATIVE_PERMISSION,
                o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_FAILED,
                t,
              ))
          },
        )
        let b = this.preloadedWorklet
        this.preloadedWorklet = void 0
        try {
          ;((y = b?.context ?? (0, c.H)(AudioContext)),
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_AUDIO_CONTEXT,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_SUCCEEDED,
            ))
        } catch (a) {
          throw (
            t(),
            (0, h.ox)(
              a,
              o.CodexRealtimeVoiceStartupMediaFailureReason
                .CODEX_REALTIME_VOICE_STARTUP_MEDIA_FAILURE_REASON_AUDIO_CONTEXT_INITIALIZATION_FAILED,
            ),
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_AUDIO_CONTEXT,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_FAILED,
              a,
            ),
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_MEDIA_SETUP,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_FAILED,
              a,
            ),
            a
          )
        }
        let M = !1,
          E = () => ((M = !0), y.close()),
          x = performance.now(),
          A = y.state,
          I = (t, a) => {
            e?.recordAudioWorkletFailure(t, {
              contextStateAtStart: A,
              contextStateAtFailure: y.state,
              contextCloseRequested: M,
              loadDurationMs: performance.now() - x,
              failureMode: a,
            })
          }
        e?.record(
          o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_AUDIO_WORKLET,
          o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_STARTED,
        )
        try {
          let e = () => y.audioWorklet.addModule(p.A)
          w = b ? b.workletLoadPromise.catch(e) : e()
        } catch (a) {
          throw (
            I(a, "synchronous"),
            (0, h.ox)(
              a,
              o.CodexRealtimeVoiceStartupMediaFailureReason
                .CODEX_REALTIME_VOICE_STARTUP_MEDIA_FAILURE_REASON_AUDIO_WORKLET_INITIALIZATION_FAILED,
            ),
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_AUDIO_WORKLET,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_FAILED,
              a,
            ),
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_MEDIA_SETUP,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_FAILED,
              a,
            ),
            E().catch(() => {}),
            t(),
            a
          )
        }
        ;(w.then(
          () => {
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_AUDIO_WORKLET,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_SUCCEEDED,
            )
          },
          (t) => {
            I(t, "asynchronous")
            try {
              ;(0, h.ox)(
                t,
                o.CodexRealtimeVoiceStartupMediaFailureReason
                  .CODEX_REALTIME_VOICE_STARTUP_MEDIA_FAILURE_REASON_AUDIO_WORKLET_INITIALIZATION_FAILED,
              )
            } catch {}
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_AUDIO_WORKLET,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_FAILED,
              t,
            )
          },
        ),
          e?.record(
            o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_MICROPHONE_PREFERENCE,
            o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_STARTED,
          ))
        let S = (0, u.$)((0, s.rx)(), l)
        S.then(
          () => {
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_MICROPHONE_PREFERENCE,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_SUCCEEDED,
            )
          },
          (t) => {
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_MICROPHONE_PREFERENCE,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_FAILED,
              t,
            )
          },
        )
        let _ = S.then((t) => (0, s.QX)(m, t, void 0, e, a, ...(null == l ? [] : [l])))
        _.catch((e) => {
          try {
            ;(0, h.ox)(
              e,
              o.CodexRealtimeVoiceStartupMediaFailureReason
                .CODEX_REALTIME_VOICE_STARTUP_MEDIA_FAILURE_REASON_MICROPHONE_CAPTURE_FAILED,
            )
          } catch {}
        })
        let R = o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_MEDIA_SETUP
        try {
          let [t, s, , c] = await (0, u.$)(
            Promise.all([_, S, w, r.appServices.realtimeVoice?.isNativeMicrophoneMuteEnabled() ?? !1]),
            l,
          )
          R = o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_AUDIO_GRAPH
          let p = y.createMediaStreamSource(t),
            h = new AudioWorkletNode(y, d.S, {
              channelCount: 1,
              channelCountMode: "explicit",
              outputChannelCount: [1],
              numberOfInputs: null == n ? 1 : 2,
              processorOptions: { bufferInputWhileConnecting: i },
            }),
            m = y.createMediaStreamDestination()
          ;((m.channelCount = 1),
            p.connect(h),
            h.connect(m),
            e?.record(R, o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_SUCCEEDED),
            (R = o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_AUDIO_CONTEXT_RESUME),
            e?.record(R, o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_STARTED),
            await (0, u.$)(y.resume(), l),
            e?.record(R, o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_SUCCEEDED),
            (R = o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_MEDIA_SETUP))
          let g = new f(y, t, m.stream, p, h, s, c, a, e, n, l)
          return (
            e?.setMicrophoneState("buffering"),
            e?.record(R, o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_SUCCEEDED),
            g
          )
        } catch (a) {
          throw (
            (0, h.ox)(
              a,
              o.CodexRealtimeVoiceStartupMediaFailureReason
                .CODEX_REALTIME_VOICE_STARTUP_MEDIA_FAILURE_REASON_AUDIO_CONTEXT_INITIALIZATION_FAILED,
            ),
            R !== o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_MEDIA_SETUP &&
              e?.record(R, o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_FAILED, a),
            e?.record(
              o.CodexRealtimeVoiceMediaSetupStage.CODEX_REALTIME_VOICE_MEDIA_SETUP_STAGE_MEDIA_SETUP,
              o.CodexRealtimeVoiceMediaSetupOutcome.CODEX_REALTIME_VOICE_MEDIA_SETUP_OUTCOME_FAILED,
              a,
            ),
            e?.setMicrophoneState("stopped"),
            E().catch(() => {}),
            await _.then(g, () => {}),
            t(),
            a
          )
        }
      }
      getInputStream() {
        return this.inputStream
      }
      getWebRtcStream() {
        return this.instantAudioVadBridge ? new MediaStream([this.instantAudioVadBridge.track]) : this.webRtcStream
      }
      observePlayback(e, t) {
        if (2 === this.workletNode.numberOfInputs && null == this.playback)
          try {
            let a = this.context.createMediaStreamSource(e)
            ;(a.connect(this.workletNode, 0, 1),
              (this.playback = {
                source: a,
                started: t.then(
                  () => !0,
                  () => (a.disconnect(), !1),
                ),
              }))
          } catch {}
      }
      updateVadBridge() {
        let e = this.isMuted || this.inputPaused
        ;(this.instantAudioVadBridge?.setMuted(e),
          this.detectingStartupSpeech &&
            this.workletNode.port.postMessage({ type: "observe-startup", captureId: ++this.captureId, enabled: !e }))
      }
      release(e) {
        ;(e &&
          this.detectingStartupSpeech &&
          ((this.detectingStartupSpeech = !1),
          this.workletNode.port.postMessage({ type: "observe-startup", captureId: ++this.captureId, enabled: !1 }),
          this.instantAudioVadBridge?.releaseWhenConnected(e)),
          this.isStopped || this.analytics?.setMicrophoneState("released"),
          null == this.captureSignal && (this.assertCanCapture = void 0),
          this.workletNode.port.postMessage({ type: "release" }))
      }
      setMuted(e) {
        if (!this.isStopped) {
          for (let t of (this.isMuted !== e && ((this.isMuted = e), this.updateVadBridge()),
          this.webRtcStream.getAudioTracks()))
            e && (t.enabled = !1)
          for (let t of (this.workletNode.port.postMessage({ type: "mute", muted: e, requestId: ++this.muteRequestId }),
          this.inputStream.getAudioTracks()))
            t.enabled = this.nativeMicrophoneMuteEnabled || !e
        }
      }
      setOnInputStreamChanged(e) {
        this.onInputStreamChanged = e
      }
      setInputPaused(e) {
        if (this.isStopped) return this.stopping
        if (this.inputPaused === e) {
          if (null != this.pendingInputPause) return this.pendingInputPause
          if (e || this.inputStream.active) return Promise.resolve()
        }
        ;((this.inputPaused = e), this.updateVadBridge(), e && (this.sourceNode.disconnect(), g(this.inputStream)))
        let t = (e ? this.pendingInputRefresh : this.refreshInput()).finally(() => {
          this.pendingInputPause === t && (this.pendingInputPause = null)
        })
        return ((this.pendingInputPause = t), t)
      }
      refreshInput(e) {
        if (
          null != e &&
          this.inputStream.active &&
          e.selectedDeviceId === this.appliedPreference.selectedDeviceId &&
          e.selectedDeviceId === this.preference.selectedDeviceId
        )
          return this.pendingInputRefresh
        let t = e ?? this.preference
        this.preference = t
        let a = this.pendingInputRefresh.then(async () => {
          if (this.isStopped || this.inputPaused) return
          this.analytics?.beginReacquisition(null == e ? "device_change" : "preference_change")
          let a = await (0, s.QX)(
            m,
            t,
            void 0,
            this.analytics,
            () => {
              if (this.isStopped || this.inputPaused) throw new DOMException("Microphone was stopped", "AbortError")
              this.assertCanCapture?.()
            },
            ...(null == this.captureSignal ? [] : [this.captureSignal]),
          )
          if (this.isStopped || this.inputPaused) return void g(a)
          if (null != this.captureSignal)
            try {
              this.assertCanCapture?.()
            } catch (e) {
              throw (g(a), e)
            }
          for (let e of a.getAudioTracks()) e.enabled = this.nativeMicrophoneMuteEnabled || !this.isMuted
          let i = this.context.createMediaStreamSource(a)
          i.connect(this.workletNode)
          let n = this.inputStream,
            o = this.sourceNode
          ;((this.appliedPreference = t),
            (this.inputStream = a),
            (this.sourceNode = i),
            o.disconnect(),
            g(n),
            this.onInputStreamChanged?.())
        })
        return ((this.pendingInputRefresh = a.catch(() => {})), a)
      }
      stop() {
        return (
          this.isStopped ||
            ((this.isStopped = !0),
            this.instantAudioVadBridge?.dispose(),
            this.analytics?.setMicrophoneState("stopped"),
            (this.workletNode.port.onmessage = null),
            (this.onInputStreamChanged = null),
            navigator.mediaDevices?.removeEventListener("devicechange", this.handleDeviceChange),
            this.sourceNode.disconnect(),
            this.playback?.source.disconnect(),
            this.workletNode.disconnect(),
            g(this.inputStream),
            g(this.webRtcStream),
            this.context.close().catch(() => {}),
            (this.stopping = this.pendingInputRefresh.then(() => this.releaseMicrophone?.()))),
          this.stopping
        )
      }
      handleDeviceChange = () => {
        this.refreshInput().catch((e) => {
          l.v.warning("Failed to update realtime voice microphone after audio devices changed", {
            safe: {},
            sensitive: { error: e },
          })
        })
      }
    }
    function g(e) {
      for (let t of e.getTracks()) t.stop()
    }
    a.d(t, {}, { N: f })
  },
  QVc9(e, t, a) {
    var i = a("RqCy"),
      n = a("OWtl"),
      o = a("A2am"),
      r = a("XLpU")
    let l = (0, i.Ee)(n.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e,
            a = t(r._A)
          return "inactive" !== a.phase && a.outputMuted
            ? ((e = t(o.r, a.locator).entries.at(-1)),
              e?.type !== "item" || "assistant" !== e.role ? null : e.text.trim() || null)
            : null
        }),
      ),
      s = (0, i.Ee)(n.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(r._A)
          return "inactive" !== e.phase && e.outputMuted
            ? (function (e) {
                for (let t = e.entries.length - 1; t >= 0; t -= 1) {
                  let a = e.entries[t]
                  if ("handoff" === a.type || "session-divider" === a.type) break
                  if ("item" === a.type && "assistant" === a.role) {
                    let e = a.text.trim()
                    if ("" !== e) return e
                  }
                }
                return null
              })(t(o.r, e.locator))
            : null
        }),
      )
    a.d(t, {}, { Rq: s, gL: l })
  },
  mHH7(e, t, a) {
    var i = a("OZum"),
      n = a("alO6"),
      o = a("Hkqr")
    a.d(
      t,
      {},
      {
        i: function ({ intl: e, resolvedApps: t, status: a }) {
          let r
          switch (a.type) {
            case "thinking":
              r =
                a.reasoningSummaryLine ??
                e.formatMessage({ id: "realtimeVoice.codexStatus.thinking", defaultMessage: "Thinking" })
              break
            case "tool":
              switch (a.tool.type) {
                case "command":
                  r = e.formatMessage({
                    id: "realtimeVoice.codexStatus.runningCommand",
                    defaultMessage: "Running command",
                  })
                  break
                case "file-change":
                  r = e.formatMessage(
                    {
                      id: "realtimeVoice.codexStatus.editingFiles",
                      defaultMessage: "Editing {count, plural, =0 {files} one {a file} other {# files}}",
                    },
                    { count: a.tool.fileCount },
                  )
                  break
                case "mcp":
                  if (null == t && null == a.tool.appContext) return null
                  r = (0, n.EP)({
                    pluginId: a.tool.pluginId,
                    appContext: a.tool.appContext,
                    completed: !1,
                    intl: e,
                    matchingApp:
                      null == t
                        ? null
                        : (0, o.Mf)({
                            appContext: a.tool.appContext,
                            apps: t,
                            functionName: a.tool.functionName,
                            serverName: a.tool.invocation.server,
                            toolName: a.tool.invocation.tool,
                          }),
                    serverName: a.tool.invocation.server,
                    source: a.tool.source,
                    toolArguments: a.tool.invocation.arguments,
                    toolName: a.tool.invocation.tool,
                  })
                  break
                case "dynamic":
                  r =
                    "wait_threads" === a.tool.tool
                      ? e.formatMessage({
                          id: "realtimeVoice.codexStatus.waitingForThread",
                          defaultMessage: "Waiting for chat",
                        })
                      : (0, i.g)(a.tool.tool, { style: "sentence" })
                  break
                case "web-search":
                  r = a.tool.query.trim()
                    ? e.formatMessage(
                        {
                          id: "realtimeVoice.codexStatus.searchingWebFor",
                          defaultMessage: "Searching the web for {query}",
                        },
                        { query: a.tool.query },
                      )
                    : e.formatMessage({
                        id: "realtimeVoice.codexStatus.searchingWeb",
                        defaultMessage: "Searching the web",
                      })
              }
          }
          let l = "tool" === a.type ? a.activeToolCount - 1 : 0
          return {
            additionalToolsLabel:
              l > 0
                ? e.formatMessage(
                    { id: "realtimeVoice.codexStatus.additionalTools", defaultMessage: "+{count} more" },
                    { count: l },
                  )
                : null,
            label: r,
          }
        },
      },
    )
  },
  pcVU(e, t, a) {
    a.d(t, { l: () => p })
    var i = a("SZCv"),
      n = a.n(i),
      o = a("fo2r"),
      r = a("hyoK"),
      l = a("OWtl"),
      s = a("Faus"),
      c = a("v1hC"),
      u = a("bwpB")
    function d(e) {
      return (
        ("commandExecution" === e.type ||
          "fileChange" === e.type ||
          "mcpToolCall" === e.type ||
          "dynamicToolCall" === e.type) &&
        "inProgress" === e.status
      )
    }
    let p = (0, o.i1)(
      l.u,
      ({ locator: e, hideWhileResponding: t }, { get: a }) => {
        let i = a(r._2, null == e ? null : { hostId: e.hostId, threadId: e.conversationId }),
          n = a(r.OM, i)
        return null == i || "inProgress" !== n
          ? null
          : (function (e, { hideWhileResponding: t = !0 } = {}) {
              if (e?.status !== "inProgress") return null
              let a = e.items.at(-1),
                i = e.items.filter(d)
              a?.type === "webSearch" && i.push(a)
              let n = i.at(-1)
              if (null != n)
                return {
                  type: "tool",
                  activeToolCount: i.length,
                  tool: (function (e) {
                    switch (e.type) {
                      case "commandExecution":
                        return { type: "command" }
                      case "fileChange":
                        return { type: "file-change", fileCount: e.changes.length }
                      case "mcpToolCall":
                        if ("codex_app" === e.server) return { type: "dynamic", tool: e.tool }
                        return {
                          type: "mcp",
                          appContext: e.appContext,
                          pluginId: e.pluginId,
                          functionName: `${e.server}__${e.tool}`,
                          invocation: { arguments: e.arguments, server: e.server, tool: e.tool },
                          source: (0, u.MO)({ resultMeta: e.result?._meta ?? null, serverName: e.server }),
                        }
                      case "dynamicToolCall":
                        return { type: "dynamic", tool: e.tool }
                      case "webSearch":
                        return { type: "web-search", query: e.query }
                    }
                  })(n),
                }
              if (t && a?.type === "agentMessage" && a.text.trim().length > 0) return null
              for (let t = e.items.length - 1; t >= 0; t -= 1) {
                let a = e.items[t]
                if (a?.type !== "reasoning") continue
                let i = (0, s.S3)((0, c.W)(a.summary))
                if (null != i) return { type: "thinking", reasoningSummaryLine: i }
              }
              return { type: "thinking", reasoningSummaryLine: null }
            })(
              {
                items: (a(r.hm, i) ?? []).flatMap((e) => {
                  let t = a(r.mz, { ...i, itemId: e })
                  return null == t ? [] : [t]
                }),
                status: n,
              },
              { hideWhileResponding: t },
            )
      },
      { isEqual: n() },
    )
  },
  OTgW(e, t, a) {
    var i = a("fo2r"),
      n = a("OWtl"),
      o = a("Nwp9"),
      r = a("l0pH")
    let l = (0, o.m3)("has-seen-realtime-voice-nux-v1", !1),
      s = (0, i.un)(n.u, ({ get: e }) => {
        let t = e(r.x),
          a = e(l)
        return !!t && (null == a ? void 0 : !a)
      })
    a.d(
      t,
      {},
      {
        Yl: l,
        ZZ: function (e) {
          e.set(l, !0)
        },
        gH: s,
      },
    )
  },
  ku2f(e, t, a) {
    var i = a("fo2r"),
      n = a("Kwur"),
      o = a("g2p6"),
      r = a("sLlu"),
      l = a("OWtl"),
      s = a("PLHV"),
      c = a("qiXQ")
    let u = ["chatgpt-settings-voices"],
      d = (0, i.T1)(l.u, (e) => ({ pending: Promise.resolve() }))
    function p(e, t, a) {
      let i = e.get(d, t),
        l = i.pending.then(async () => {
          if (e.get(o.Sk) !== t) throw Error("Account changed before saving voice")
          let i = e.query.snapshot(o.s6)
          ;(await n.Request.safePatch("/settings/account_user_setting", {
            additionalHeaders: { "ChatGPT-Account-ID": t },
            parameters: { query: { feature: "voice_name", value: a } },
          }),
            i.setData((e) => (null == e ? e : { ...e, voiceName: a })),
            await Promise.all([i.invalidate(), (0, r.y)(e.queryClient, u)]))
        })
      return ((i.pending = l.catch(() => {})), l)
    }
    let h = (0, i.vU)(l.u, ({ spoken_language: e, voice_mode: t = "advanced" }, { get: a }) => {
      var i
      let r = null == (i = e ?? a(o.s6).data?.voiceMainLanguage) || "auto" === i ? (0, s.O9)() : i
      return {
        queryKey: [...u, a(o.Sk), t, r],
        queryFn: () =>
          n.Request.safeGet("/settings/voices", { parameters: { query: { spoken_language: r, voice_mode: t } } }),
        select: m,
        staleTime: 0,
        refetchOnMount: "always",
        retryOnMount: !0,
      }
    })
    function m(e) {
      return {
        ...e,
        voices: e.voices.map((e) => ({
          accent: e.accent,
          description: e.description ?? "",
          name: e.name ?? e.voice,
          orbTreatment: "advanced-blue",
          previewUrl: e.preview_url,
          slug: e.voice,
        })),
      }
    }
    a.d(
      t,
      {},
      {
        $g: function (e, t) {
          return t ? "wingman" : "standard" === e || "wingman" === e ? e : "advanced"
        },
        H$: async function (e, t, a) {
          if (null == a) throw Error("Account unavailable when saving voice")
          await p(e, a, (0, c.K)(t))
        },
        R1: p,
        chatGptVoicesQuery$: h,
        fv: u,
      },
    )
  },
  CZ9G(e, t, a) {
    var i = a("fo2r"),
      n = a("OWtl"),
      o = a("ku2f"),
      r = a("qiXQ")
    let l = (0, i.un)(n.u, ({ get: e }) => {
      let { data: t, error: a, refetch: i } = e(o.chatGptVoicesQuery$, { voice_mode: "wingman" })
      try {
        return { data: null == t ? void 0 : (0, r.j)(t.selected, t.voices), error: a, refetch: i }
      } catch (e) {
        return { data: void 0, error: e, refetch: i }
      }
    })
    a.d(t, {}, { z: l })
  },
  qiXQ(e, t, a) {
    let i = [
      { accountVoice: "fathom", realtimeVoice: "arbor" },
      { accountVoice: "glimmer", realtimeVoice: "sol" },
      { accountVoice: "orbit", realtimeVoice: "spruce" },
    ]
    function n(e) {
      return i.find((t) => t.accountVoice === e)?.realtimeVoice ?? e
    }
    a.d(
      t,
      {},
      {
        K: function (e) {
          return i.find(({ realtimeVoice: t }) => t === e)?.accountVoice ?? e
        },
        j: function (e, t) {
          let a = n(e),
            i = t.map((e) => ({ ...e, slug: n(e.slug) })),
            o = i.find((e) => e.slug === a) ?? i[0]
          if (null == o) throw Error("No compatible realtime voices are available")
          return { effectiveVoiceSlug: o.slug, voices: i }
        },
      },
    )
  },
  NolR(e, t, a) {
    var i = a("niyd"),
      n = a("XYHU"),
      o = a("hZax")
    a.d(
      t,
      {},
      {
        w: function () {
          let e,
            t = (0, i.c)(2),
            a = (0, o.Zj)("620613358")
          return (t[0] !== a ? ((e = "macOS" === (0, n.tR)() && a), (t[0] = a), (t[1] = e)) : (e = t[1]), e)
        },
      },
    )
  },
  rnJN(e, t, a) {
    let i
    function n(e) {
      if (void 0 === i) {
        let e = document.createElement("canvas")
        ;((e.width = 1), (e.height = 1), (i = e.getContext("2d", { willReadFrequently: !0 })))
      }
      return null == i
        ? null
        : (i.clearRect(0, 0, 1, 1), (i.fillStyle = e), i.fillRect(0, 0, 1, 1), i.getImageData(0, 0, 1, 1).data)
    }
    a.d(
      t,
      {},
      {
        F: n,
        J: function (e) {
          if (/^rgba?\(/.test(e)) return e
          let t = n(e)
          if (null == t) return e
          let [a, i, o, r] = t
          return `rgba(${a}, ${i}, ${o}, ${r / 255})`
        },
      },
    )
  },
  pGR9(e, t, a) {
    t.A = a.p + "assets/workers/realtime-buffered-audio-worklet.5e28178d.js"
  },
  eT32(e, t, a) {
    let i = (0, a("xvF4").a)({
      name: "checkmark-circle-fill-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
        visualBounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.25, y: 1.25, width: 13.5, height: 13.5 },
        center: { x: 8, y: 8 },
        insets: { top: 1.25, right: 1.25, bottom: 1.25, left: 1.25 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8, y: 8 }, foreground: { x: 8, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M8 1.25c3.725 0 6.75 3.025 6.75 6.75 0 3.725-3.025 6.75-6.75 6.75-3.725 0-6.75-3.025-6.75-6.75 0-3.725 3.025-6.75 6.75-6.75zM10.675 5.475c-0.3375-0.2375-0.8-0.1375-1.0375 0.2l-2.3625 3.525-0.9875-1.0625c-0.2875-0.3-0.7625-0.325-1.0625-0.0375-0.3 0.2875-0.325 0.7625-0.0375 1.0625l1.425 1.525c0.4375 0.4625 1.2 0.4125 1.5625-0.125l2.7125-4.05c0.225-0.3375 0.1375-0.8125-0.2125-1.0375z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { m: i })
  },
  pZuV(e, t, a) {
    let i = (0, a("xvF4").a)({
      name: "stop-fill-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 3.141235, y: 3.141113, width: 9.716797, height: 9.716797 },
        visualBounds: { x: 3.141235, y: 3.141113, width: 9.716797, height: 9.716797 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.141235, y: 3.141113, width: 9.716797, height: 9.716797 },
        center: { x: 7.999634, y: 7.999512 },
        insets: { top: 3.141113, right: 3.141968, bottom: 3.14209, left: 3.141235 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999634, y: 7.999512 }, foreground: { x: 7.999634, y: 7.999512 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M10.4625 3.1375c1.325 0 2.4 1.075 2.4 2.4v4.925c0 1.325-1.075 2.4-2.4 2.4h-4.925c-1.325 0-2.4-1.075-2.4-2.4v-4.925c0-1.325 1.075-2.4 2.4-2.4h4.925z" fill="currentColor"/>',
      ],
    })
    a.d(t, {}, { L: i })
  },
  akWT(e, t, a) {
    a.d(t, { z: () => c })
    var i = a("Cx8O"),
      n = a("AJ58"),
      o = a("AApV"),
      r = a("r5zX"),
      l = a("kCJ5"),
      s = a("rxNx")
    function c(e, t = {}) {
      return (function (e, t = {}) {
        let { isStatic: a } = (0, o.useContext)(r.Q),
          c = () => ((0, i.S)(e) ? e.get() : e)
        if (a) return (0, s.G)(c)
        let u = (0, l.d)(c())
        return ((0, o.useInsertionEffect)(() => (0, n.V)(u, e, t), [u, JSON.stringify(t)]), u)
      })(e, { type: "spring", ...t })
    }
  },
  AJ58(e, t, a) {
    var i = a("iOtI"),
      n = a("TAwx"),
      o = a("Cx8O"),
      r = a("xs0G")
    function l(e, t, a = {}) {
      let i,
        c = e.get(),
        u = null,
        d = c,
        p = "string" == typeof c ? c.replace(/[\d.-]/g, "") : void 0,
        h = () => {
          ;(u && (u.stop(), (u = null)), (e.animation = void 0))
        },
        m = () => {
          ;((() => {
            let t = s(e.get()),
              o = s(d)
            if (t === o) return h()
            let r = u ? u.getGeneratorVelocity() : e.getVelocity()
            ;(h(),
              (u = new n.s({
                keyframes: [t, o],
                velocity: r,
                type: "spring",
                restDelta: 0.001,
                restSpeed: 0.01,
                ...a,
                onUpdate: i,
              })))
          })(),
            (e.animation = u ?? void 0),
            e.events.animationStart?.notify(),
            u?.then(() => {
              ;((e.animation = void 0), e.events.animationComplete?.notify())
            }))
        }
      if (
        (e.attach((e, t) => {
          ;((d = e),
            (i = (e) => {
              var a, i
              return t(((a = e), (i = p) ? a + i : a))
            }),
            r.Gt.postRender(m))
        }, h),
        (0, o.S)(t))
      ) {
        let i = !0 === a.skipInitialAnimation,
          n = t.on("change", (t) => {
            var a, n, o, r
            i ? ((i = !1), e.jump(((a = t), (n = p) ? a + n : a), !1)) : e.set(((o = t), (r = p) ? o + r : o))
          }),
          o = e.on("destroy", n)
        return () => {
          ;(n(), o())
        }
      }
      return h
    }
    function s(e) {
      return "number" == typeof e ? e : parseFloat(e)
    }
    a.d(
      t,
      {},
      {
        R: function (e, t) {
          let a = (0, o.S)(e) ? e.get() : e,
            n = (0, i.OQ)(a)
          return (l(n, e, t), n)
        },
        V: l,
      },
    )
  },
}
//# sourceMappingURL=962706.d693bfdca0.js.map
