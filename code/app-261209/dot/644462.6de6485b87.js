export const __rspack_esm_ids = [644462]
export const __webpack_modules__ = {
  fkqc(e, t, a) {
    a.d(t, { $: () => u, i: () => b })
    var n = a("alUj"),
      r = a("on57"),
      s = a("AApV"),
      l = a("JyyI"),
      o = a("zZLM"),
      i = a("JYAF"),
      c = a("SISV"),
      d = a("pHQt")
    let u = (e) => {
      let {
          type: t = "button",
          color: a = "primary",
          variant: u = "solid",
          pill: p = l.N.pill,
          squircle: m = !p && l.N.squircle,
          uniform: g = !1,
          size: f = "xs",
          iconSize: h,
          gutterSize: x,
          loading: b,
          selected: v,
          block: y,
          opticallyAlign: w,
          children: j,
          className: C,
          onClick: k,
          disabled: A,
          disabledTone: N,
          inert: I = b,
          ..._
        } = e,
        M = A || I,
        [S, D] = (0, s.useState)(b ? "mount" : null)
      b && null == S && D("update")
      let q = (0, s.useCallback)(
        (e) => {
          A || k?.(e)
        },
        [k, A],
      )
      return (0, n.jsxs)("button", {
        type: t,
        className: (0, r.A)("Button-LMbtD0", C),
        "data-color": a,
        "data-variant": u,
        "data-pill": p && !m ? "" : void 0,
        "data-squircle": m ? "" : void 0,
        "data-uniform": g ? "" : void 0,
        "data-size": f,
        "data-gutter-size": x,
        "data-icon-size": h,
        "data-loading": b ? "" : void 0,
        "data-selected": v ? "" : void 0,
        "data-suppress-active-style": !1 === v ? "" : void 0,
        "data-block": y ? "" : void 0,
        "data-optically-align": w,
        onPointerEnter: o.Ny,
        disabled: M,
        "aria-disabled": M,
        tabIndex: M ? -1 : void 0,
        "data-disabled": A ? "" : void 0,
        "data-disabled-tone": A ? N : void 0,
        onClick: q,
        ..._,
        children: [
          null != S &&
            (0, n.jsx)(d.F, {
              className: "ButtonLoader-wd9MLU",
              enterDuration: 250,
              exitDuration: 150,
              preventInitialTransition: "mount" === S,
              children: b && (0, n.jsx)(c.I, {}, "loader"),
            }),
          (0, n.jsx)("span", { className: "ButtonInner-_iphdp", children: (0, i.b)(j) }),
        ],
      })
    }
    var p = a("pdpP")
    async function m(e, t) {
      if (p.w9 && navigator.clipboard)
        try {
          return (await navigator.clipboard.writeText(e), !0)
        } catch {}
      let a = t
      if ((!a && p.Sw && (a = document.body), !a)) return !1
      let n = document.createElement("textarea")
      ;((n.value = e),
        (n.style.position = "fixed"),
        (n.style.top = "0"),
        (n.style.left = "0"),
        (n.style.opacity = "0"),
        a.appendChild(n),
        n.focus(),
        n.select())
      let r = !1
      try {
        r = document.execCommand("copy")
      } catch {}
      return (a.removeChild(n), r)
    }
    var g = a("aRCa"),
      f = a("xTMO"),
      h = a("JyQW"),
      x = a("kVdW")
    let b = ({ children: e, copyValue: t, CopyIcon: a, onClick: r, tooltip: l, tooltipProps: o, ...i }) => {
      let [c, d] = (0, s.useState)(!1),
        b = (0, s.useRef)(null),
        v = a ?? f.Q
      ;(0, s.useEffect)(
        () => () => {
          b.current && clearTimeout(b.current)
        },
        [],
      )
      let y = (0, n.jsxs)(u, {
        ...i,
        onClick: (e) => {
          c ||
            (d(!0),
            r?.(e),
            (async function (e) {
              if ("string" == typeof e) return m(e, void 0)
              try {
                if (p.w9 && "u" > typeof ClipboardItem && navigator.clipboard?.write)
                  return (
                    await navigator.clipboard.write([
                      (function (e) {
                        if ("u" < typeof ClipboardItem)
                          throw Error("ClipboardItem is not available in this environment.")
                        let { "text/plain": t, ...a } = e
                        return new ClipboardItem({
                          ...a,
                          ...(t ? { "text/plain": new Blob([t], { type: "text/plain" }) } : null),
                        })
                      })(e),
                    ]),
                    !0
                  )
                if (e["text/plain"]) return await m(e["text/plain"], void 0)
                return !1
              } catch {
                return !1
              }
            })("function" == typeof t ? t() : t),
            (b.current = window.setTimeout(() => {
              d(!1)
            }, 1300)))
        },
        children: [
          (0, n.jsx)(x.iK, {
            className: "w-[var(--button-icon-size)] h-[var(--button-icon-size)]",
            initial: { scale: 0.6 },
            enter: { scale: 1, delay: 150, duration: 300 },
            exit: { scale: 0.6, duration: 150 },
            forceCompositeLayer: !0,
            children: c ? (0, n.jsx)(g.J, {}, "copied-icon") : (0, n.jsx)(v, {}, "copy-icon"),
          }),
          "function" == typeof e ? e({ copied: c }) : e,
        ],
      })
      return l ? (0, n.jsx)(h.m, { content: l, ...o, children: y }) : y
    }
  },
  aRCa(e, t, a) {
    var n = a("alUj")
    a.d(
      t,
      {},
      {
        J: (e) =>
          (0, n.jsx)("svg", {
            width: "1em",
            height: "1em",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            ...e,
            children: (0, n.jsx)("path", {
              fillRule: "evenodd",
              d: "M18.063 5.674a1 1 0 0 1 .263 1.39l-7.5 11a1 1 0 0 1-1.533.143l-4.5-4.5a1 1 0 1 1 1.414-1.414l3.647 3.647 6.82-10.003a1 1 0 0 1 1.39-.263Z",
              clipRule: "evenodd",
            }),
          }),
      },
    )
  },
  xTMO(e, t, a) {
    var n = a("alUj")
    a.d(
      t,
      {},
      {
        Q: (e) =>
          (0, n.jsx)("svg", {
            width: "1em",
            height: "1em",
            viewBox: "0 0 24 24",
            fill: "currentColor",
            ...e,
            children: (0, n.jsx)("path", {
              d: "M12.7587 2H16.2413C17.0463 1.99999 17.7106 1.99998 18.2518 2.04419C18.8139 2.09012 19.3306 2.18868 19.816 2.43597C20.5686 2.81947 21.1805 3.43139 21.564 4.18404C21.8113 4.66937 21.9099 5.18608 21.9558 5.74817C22 6.28936 22 6.95372 22 7.75868V11.2413C22 12.0463 22 12.7106 21.9558 13.2518C21.9099 13.8139 21.8113 14.3306 21.564 14.816C21.1805 15.5686 20.5686 16.1805 19.816 16.564C19.3306 16.8113 18.8139 16.9099 18.2518 16.9558C17.8906 16.9853 17.4745 16.9951 16.9984 16.9984C16.9951 17.4745 16.9853 17.8906 16.9558 18.2518C16.9099 18.8139 16.8113 19.3306 16.564 19.816C16.1805 20.5686 15.5686 21.1805 14.816 21.564C14.3306 21.8113 13.8139 21.9099 13.2518 21.9558C12.7106 22 12.0463 22 11.2413 22H7.75868C6.95372 22 6.28936 22 5.74818 21.9558C5.18608 21.9099 4.66937 21.8113 4.18404 21.564C3.43139 21.1805 2.81947 20.5686 2.43597 19.816C2.18868 19.3306 2.09012 18.8139 2.04419 18.2518C1.99998 17.7106 1.99999 17.0463 2 16.2413V12.7587C1.99999 11.9537 1.99998 11.2894 2.04419 10.7482C2.09012 10.1861 2.18868 9.66937 2.43597 9.18404C2.81947 8.43139 3.43139 7.81947 4.18404 7.43598C4.66937 7.18868 5.18608 7.09012 5.74817 7.04419C6.10939 7.01468 6.52548 7.00487 7.00162 7.00162C7.00487 6.52548 7.01468 6.10939 7.04419 5.74817C7.09012 5.18608 7.18868 4.66937 7.43598 4.18404C7.81947 3.43139 8.43139 2.81947 9.18404 2.43597C9.66937 2.18868 10.1861 2.09012 10.7482 2.04419C11.2894 1.99998 11.9537 1.99999 12.7587 2ZM9.00176 7L11.2413 7C12.0463 6.99999 12.7106 6.99998 13.2518 7.04419C13.8139 7.09012 14.3306 7.18868 14.816 7.43598C15.5686 7.81947 16.1805 8.43139 16.564 9.18404C16.8113 9.66937 16.9099 10.1861 16.9558 10.7482C17 11.2894 17 11.9537 17 12.7587V14.9982C17.4455 14.9951 17.7954 14.9864 18.089 14.9624C18.5274 14.9266 18.7516 14.8617 18.908 14.782C19.2843 14.5903 19.5903 14.2843 19.782 13.908C19.8617 13.7516 19.9266 13.5274 19.9624 13.089C19.9992 12.6389 20 12.0566 20 11.2V7.8C20 6.94342 19.9992 6.36113 19.9624 5.91104C19.9266 5.47262 19.8617 5.24842 19.782 5.09202C19.5903 4.7157 19.2843 4.40973 18.908 4.21799C18.7516 4.1383 18.5274 4.07337 18.089 4.03755C17.6389 4.00078 17.0566 4 16.2 4H12.8C11.9434 4 11.3611 4.00078 10.911 4.03755C10.4726 4.07337 10.2484 4.1383 10.092 4.21799C9.7157 4.40973 9.40973 4.7157 9.21799 5.09202C9.1383 5.24842 9.07337 5.47262 9.03755 5.91104C9.01357 6.20463 9.00489 6.55447 9.00176 7ZM5.91104 9.03755C5.47262 9.07337 5.24842 9.1383 5.09202 9.21799C4.7157 9.40973 4.40973 9.7157 4.21799 10.092C4.1383 10.2484 4.07337 10.4726 4.03755 10.911C4.00078 11.3611 4 11.9434 4 12.8V16.2C4 17.0566 4.00078 17.6389 4.03755 18.089C4.07337 18.5274 4.1383 18.7516 4.21799 18.908C4.40973 19.2843 4.7157 19.5903 5.09202 19.782C5.24842 19.8617 5.47262 19.9266 5.91104 19.9624C6.36113 19.9992 6.94342 20 7.8 20H11.2C12.0566 20 12.6389 19.9992 13.089 19.9624C13.5274 19.9266 13.7516 19.8617 13.908 19.782C14.2843 19.5903 14.5903 19.2843 14.782 18.908C14.8617 18.7516 14.9266 18.5274 14.9624 18.089C14.9992 17.6389 15 17.0566 15 16.2V12.8C15 11.9434 14.9992 11.3611 14.9624 10.911C14.9266 10.4726 14.8617 10.2484 14.782 10.092C14.5903 9.7157 14.2843 9.40973 13.908 9.21799C13.7516 9.1383 13.5274 9.07337 13.089 9.03755C12.6389 9.00078 12.0566 9 11.2 9H7.8C6.94342 9 6.36113 9.00078 5.91104 9.03755Z",
              fill: "currentColor",
            }),
          }),
      },
    )
  },
  SISV(e, t, a) {
    a.d(t, { I: () => l })
    var n = a("alUj"),
      r = a("on57"),
      s = a("zZLM")
    let l = ({ className: e, size: t, strokeWidth: a, style: l, ...o }) =>
      (0, n.jsx)("div", {
        ...o,
        className: (0, r.A)("LoadingIndicator-w0ICuC", e),
        style: l || (0, s.mW)({ "indicator-size": t, "indicator-stroke": a }),
      })
  },
  JYAF(e, t, a) {
    var n = a("alUj"),
      r = a("AApV")
    a.d(
      t,
      {},
      {
        b: function e(t) {
          let a = (function (e) {
            let t = [],
              a = "",
              n = () => {
                "" !== a && (t.push(a), (a = ""))
              }
            for (let s of r.Children.toArray(e)) {
              if ("string" == typeof s || "number" == typeof s) {
                a += String(s)
                continue
              }
              ;(n(), t.push(s))
            }
            return (n(), t)
          })(t)
          return r.Children.map(a, (t) => {
            if ("string" == typeof t && "" !== t.trim()) return a.length > 1 ? (0, n.jsx)("span", { children: t }) : t
            if ((0, r.isValidElement)(t)) {
              let { children: a, ...n } = t.props
              if (null != a) return (0, r.cloneElement)(t, n, e(a))
            }
            return t
          })
        },
      },
    )
  },
  JIuM(e, t, a) {
    var n = a("niyd"),
      r = a("zHp1"),
      s = a("kK7d")
    let l = ["/backend-api/estuary/content", "/backend-api/estuary/public_content/enc"],
      o = {
        cacheKey: ["profile-picture"],
        resolveAsset: (e) => Promise.resolve({ kind: "available", downloadUrl: e, requestHeaders: { ...(0, s.Jc)() } }),
      }
    function i(e, t) {
      let a,
        s,
        l = (0, n.c)(8),
        { allowExternalUrls: i } = void 0 === t ? {} : t
      l[0] !== e ? ((a = c(e) ? e : ""), (l[0] = e), (l[1] = a)) : (a = l[1])
      let d = a,
        { dataUrl: u, isError: p, isLoading: m, src: g } = (0, r.vM)(d, o)
      if (d) {
        let e,
          t = u ?? g
        return (
          l[2] !== p || l[3] !== m || l[4] !== t
            ? ((e = { isError: p, isLoading: m, src: t }), (l[2] = p), (l[3] = m), (l[4] = t), (l[5] = e))
            : (e = l[5]),
          e
        )
      }
      let f = void 0 === i || i ? (e ?? null) : null
      return (l[6] !== f ? ((s = { isError: !1, isLoading: !1, src: f }), (l[6] = f), (l[7] = s)) : (s = l[7]), s)
    }
    function c(e) {
      if (!e) return !1
      try {
        let t = new URL(e),
          a = t.host.toLowerCase(),
          n = "chatgpt.com" === a || (a.endsWith(".chatgpt.com") && !a.startsWith("ab."))
        return "https:" === t.protocol && n && l.some((e) => t.pathname === e || t.pathname.startsWith(`${e}/`))
      } catch {
        return !1
      }
    }
    a.d(
      t,
      {},
      {
        Dv: function (e, t) {
          return i(e, t).src
        },
        _w: i,
        gj: async function (e, t) {
          return c(t) ? (0, r.il)(e, t, o) : null
        },
      },
    )
  },
  FvYa(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      l = a("meUz"),
      o = a("AApV"),
      i = a("tKuF"),
      c = a("u2dk"),
      d = a("HUHI"),
      u = a("HOLv"),
      p = a("bVeK"),
      m = a("E6P3"),
      g = a("a6Zv")
    function f(e) {
      let t = e?.trim()
      return null == t || 0 === t.length ? null : t.startsWith("/images/") ? new URL(t, l.WaA).href : t
    }
    function h(e) {
      let t,
        a = (0, r.c)(6),
        { className: s, alt: l, connectorLogoRequest: o, fallback: i, monochrome: c } = e,
        u = (0, d.Ai)(o)
      return null == u
        ? i
        : (a[0] !== l || a[1] !== s || a[2] !== i || a[3] !== c || a[4] !== u
            ? ((t = (0, n.jsx)(m.R, { className: s, alt: l, fallback: i, src: u, monochrome: c })),
              (a[0] = l),
              (a[1] = s),
              (a[2] = i),
              (a[3] = c),
              (a[4] = u),
              (a[5] = t))
            : (t = a[5]),
          t)
    }
    a.d(
      t,
      {},
      {
        R: function (e) {
          let t,
            a,
            l,
            d,
            x,
            b,
            v,
            y = (0, r.c)(35),
            {
              alt: w,
              appInfo: j,
              className: C,
              connectorId: k,
              knownAppId: A,
              loadRemote: N,
              logoUrl: I,
              logoDarkUrl: _,
              fallback: M,
              monochrome: S,
              presentation: D,
              preferRemote: q,
              size: R,
            } = e,
            E = void 0 === N || N,
            L = void 0 !== S && S,
            z = void 0 !== q && q,
            P = !0 === (0, g.Y)(),
            U = 20 === R ? "size-5 rounded-sm" : "rounded-2xs"
          y[0] !== C || y[1] !== U ? ((t = (0, s.A)(U, C)), (y[0] = C), (y[1] = U), (y[2] = t)) : (t = y[2])
          let O = t
          y[3] !== j || y[4] !== k || y[5] !== P || y[6] !== A || y[7] !== _ || y[8] !== I || y[9] !== D || y[10] !== R
            ? ((a = (function ({ logoUrl: e, logoDarkUrl: t, isDarkTheme: a }) {
                let n = f(e),
                  r = f(t)
                return a ? (r ?? n) : (n ?? r)
              })({ logoUrl: I ?? j?.logoUrl, logoDarkUrl: _ ?? j?.logoUrlDark, isDarkTheme: P })),
              (l =
                D ??
                (0, i.AC)(k, R) ??
                (null == j ? null : (0, i.VV)(j, R)) ??
                (0, i.AC)((0, c.kk)(a)?.connectorId, R) ??
                (0, i.AC)(A, R)),
              (y[3] = j),
              (y[4] = k),
              (y[5] = P),
              (y[6] = A),
              (y[7] = _),
              (y[8] = I),
              (y[9] = D),
              (y[10] = R),
              (y[11] = a),
              (y[12] = l))
            : ((a = y[11]), (l = y[12]))
          let T = l,
            F = T?.icon
          y[13] !== F || y[14] !== C || y[15] !== O
            ? ((d =
                null == F
                  ? null
                  : (0, n.jsx)(F, { className: F === p.iF1 ? (0, s.A)("rounded-2xs", C) : O, "aria-hidden": !0 })),
              (y[13] = F),
              (y[14] = C),
              (y[15] = O),
              (y[16] = d))
            : (d = y[16])
          let B = d
          if (null != B && !(z && E && null != a)) return B
          let $ = (z && E ? a : null) ?? T?.iconUrl ?? (E ? a : null)
          y[17] !== M || y[18] !== B || y[19] !== O
            ? ((x =
                B ??
                ("asset" in M
                  ? (0, n.jsx)("span", { className: "inline-flex shrink-0", children: (0, n.jsx)(u.I, { ...M }) })
                  : (0, o.cloneElement)(M, { className: (0, s.A)(O, M.props.className) }))),
              (y[17] = M),
              (y[18] = B),
              (y[19] = O),
              (y[20] = x))
            : (x = y[20])
          let W = x
          if (null == $) return W
          y[21] !== $ ? ((b = (0, c.kk)($)), (y[21] = $), (y[22] = b)) : (b = y[22])
          let K = b
          if (null != K) {
            let e
            return (
              y[23] !== w || y[24] !== K || y[25] !== W || y[26] !== O || y[27] !== L
                ? ((e = (0, n.jsx)(h, { className: O, alt: w, connectorLogoRequest: K, fallback: W, monochrome: L })),
                  (y[23] = w),
                  (y[24] = K),
                  (y[25] = W),
                  (y[26] = O),
                  (y[27] = L),
                  (y[28] = e))
                : (e = y[28]),
              e
            )
          }
          return (
            y[29] !== w || y[30] !== W || y[31] !== O || y[32] !== L || y[33] !== $
              ? ((v = (0, n.jsx)(m.R, { className: O, alt: w, src: $, fallback: W, monochrome: L })),
                (y[29] = w),
                (y[30] = W),
                (y[31] = O),
                (y[32] = L),
                (y[33] = $),
                (y[34] = v))
              : (v = y[34]),
            v
          )
        },
      },
    )
  },
  IxWh(e, t, a) {
    var n = a("Vzyk"),
      r = a.n(n)
    function s(e, t = "ltr") {
      let a = Math.max(0, e.scrollWidth - e.clientWidth)
      if ("rtl" === t) return { maximum: 0, minimum: -a }
      let n = e.firstElementChild,
        r = Math.min(a, n instanceof HTMLElement ? Math.max(0, l(e, n, t)) : 0)
      return { maximum: a, minimum: r }
    }
    function l(e, t, a) {
      return "rtl" === a
        ? t.offsetLeft - e.offsetLeft + t.offsetWidth - e.clientWidth + o(e, a)
        : t.offsetLeft - e.offsetLeft - o(e, a)
    }
    function o(e, t) {
      let a = Number.parseFloat(
        "rtl" === t ? getComputedStyle(e).scrollPaddingRight : getComputedStyle(e).scrollPaddingLeft,
      )
      return Number.isNaN(a) ? 0 : a
    }
    a.d(
      t,
      {},
      {
        b: s,
        z: function (e, t, a = "ltr") {
          let { maximum: n, minimum: i } = s(e, a),
            c = "rtl" === a ? -t : t,
            d = r()(e.scrollLeft + c * (e.clientWidth - o(e, a)), i, n),
            u = e.children
          for (let s = 1 === t ? 0 : u.length - 1; s >= 0 && s < u.length; s += t) {
            let t = u.item(s)
            if (!(t instanceof HTMLElement)) continue
            let o = r()(l(e, t, a), i, n)
            if ((1 === c && o >= d - 1) || (-1 === c && o <= d + 1)) return o
          }
          return 1 === c ? n : i
        },
      },
    )
  },
  okCa(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      l = a("AApV"),
      o = a("VsZQ"),
      i = a("wUG1"),
      c = a("BrXf"),
      d = a("bVeK"),
      u = a("UxN3")
    a.d(
      t,
      {},
      {
        s: function (e) {
          let t,
            a,
            p,
            m,
            g,
            f,
            h,
            x,
            b,
            v = (0, r.c)(74),
            {
              id: y,
              inputRef: w,
              className: j,
              "aria-activedescendant": C,
              "aria-autocomplete": k,
              "aria-controls": A,
              "aria-expanded": N,
              autoFocus: I,
              clearLabel: _,
              disabled: M,
              inputKey: S,
              inputRole: D,
              isClearable: q,
              label: R,
              maxLength: E,
              onFocus: L,
              onInput: z,
              onKeyDown: P,
              onSearchQueryChange: U,
              placeholder: O,
              readOnly: T,
              searchQuery: F,
              toolbarIconTone: B,
              statusIndicator: $,
              trailingControl: W,
              variant: K,
            } = e,
            V = void 0 === q || q,
            H = void 0 === B ? "secondary" : B,
            Q = void 0 === K ? "default" : K,
            Z = (0, o.A)(),
            Y = (0, l.useRef)(null),
            G = w ?? Y,
            X = "plugin-search" === Q,
            J =
              "settings-dialog" === Q ||
              "catalog-compact" === Q ||
              "toolbar" === Q ||
              "toolbar-action" === Q ||
              "toolbar-compact" === Q,
            ee = X && "rounded-full border border-primary-outline",
            et = X && "h-8 bg-transparent text-sm leading-5 browser:h-9",
            ea =
              ("default" === Q || "settings" === Q) &&
              "h-page-search gap-2 border border-primary-outline bg-page-search px-2.5",
            en = "default" === Q && "rounded-full",
            er = "settings" === Q && "rounded-button-toolbar",
            es = J && "gap-2 border border-primary-outline bg-transparent text-sm leading-5",
            el = J && "catalog-compact" !== Q && "rounded-full px-3",
            eo = "catalog-compact" === Q && "h-9 rounded-xl px-2",
            ei = "toolbar" === Q && "h-9",
            ec = "settings-dialog" === Q && "h-10",
            ed = "toolbar-action" === Q && "h-token-button-composer",
            eu = "toolbar-compact" === Q && "h-8 browser:h-9",
            ep =
              "sidebar" === Q &&
              "sidebar-item h-[var(--height-token-row)] bg-background-secondary-soft-alpha pe-[var(--padding-row-cell-x,var(--padding-row-x))]",
            em = "sidebar-header" === Q && "h-9 shrink-0 gap-2 rounded-full bg-background-secondary-soft-alpha px-3",
            eg = "catalog" === Q && "h-14 gap-3 rounded-xl border border-primary-outline bg-surface px-5",
            ef =
              "catalog-filter" === Q && "h-12 gap-3 rounded-xl border border-primary-outline bg-surface-secondary px-4",
            eh =
              "discovery" === Q &&
              "h-12.5 gap-2 rounded-full border border-primary-outline bg-surface-card px-3 text-sm leading-5"
          v[0] !== j ||
          v[1] !== el ||
          v[2] !== eo ||
          v[3] !== ei ||
          v[4] !== ec ||
          v[5] !== ed ||
          v[6] !== eu ||
          v[7] !== ep ||
          v[8] !== em ||
          v[9] !== eg ||
          v[10] !== ef ||
          v[11] !== eh ||
          v[12] !== ee ||
          v[13] !== et ||
          v[14] !== ea ||
          v[15] !== en ||
          v[16] !== er ||
          v[17] !== es
            ? ((t = (0, s.A)(
                "no-drag flex items-center py-0 text-base leading-[18px]",
                ee,
                et,
                ea,
                en,
                er,
                es,
                el,
                eo,
                ei,
                ec,
                ed,
                eu,
                ep,
                em,
                eg,
                ef,
                eh,
                j,
              )),
              (v[0] = j),
              (v[1] = el),
              (v[2] = eo),
              (v[3] = ei),
              (v[4] = ec),
              (v[5] = ed),
              (v[6] = eu),
              (v[7] = ep),
              (v[8] = em),
              (v[9] = eg),
              (v[10] = ef),
              (v[11] = eh),
              (v[12] = ee),
              (v[13] = et),
              (v[14] = ea),
              (v[15] = en),
              (v[16] = er),
              (v[17] = es),
              (v[18] = t))
            : (t = v[18])
          let ex = "sidebar-header" === Q || void 0
          ;(v[19] !== X || v[20] !== J || v[21] !== H || v[22] !== Q
            ? ((a =
                "sidebar" === Q
                  ? (0, n.jsx)(c.B, { icon: (0, n.jsx)(i.A, { className: "icon-sm text-secondary" }) })
                  : (0, n.jsxs)("span", {
                      className: (0, s.A)("flex shrink-0 items-center justify-center", X && "aspect-square h-full"),
                      children: [
                        J &&
                          (0, n.jsx)(u.b5, {
                            icon: { 16: d.QmT, 20: d.zcw },
                            className: "tertiary" === H ? "text-tertiary" : "text-secondary",
                          }),
                        "discovery" === Q && (0, n.jsx)(d.zcw, {}),
                        !J &&
                          "discovery" !== Q &&
                          ("sidebar-header" === Q || X
                            ? (0, n.jsx)(d.QmT, { className: "text-secondary" })
                            : (0, n.jsx)(i.A, { className: "icon-sm text-secondary" })),
                      ],
                    })),
              (v[19] = X),
              (v[20] = J),
              (v[21] = H),
              (v[22] = Q),
              (v[23] = a))
            : (a = v[23]),
            v[24] !== y || v[25] !== R
              ? ((p = (0, n.jsx)("label", { className: "sr-only", htmlFor: y, children: R })),
                (v[24] = y),
                (v[25] = R),
                (v[26] = p))
              : (p = v[26]))
          let eb = "discovery" === Q ? "placeholder:text-default" : "placeholder:text-tertiary",
            ev = J || X || "discovery" === Q ? "text-sm leading-5" : "text-base leading-[18px]",
            ey = "discovery" === Q && "tracking-[-0.15px] max-md:text-base"
          return (
            v[27] !== eb || v[28] !== ev || v[29] !== ey
              ? ((m = (0, s.A)(
                  "min-w-0 flex-1 bg-transparent text-default outline-none select-text [&::placeholder]:select-none",
                  eb,
                  ev,
                  ey,
                )),
                (v[27] = eb),
                (v[28] = ev),
                (v[29] = ey),
                (v[30] = m))
              : (m = v[30]),
            v[31] !== U
              ? ((g = (e) => {
                  U(e.target.value)
                }),
                (v[31] = U),
                (v[32] = g))
              : (g = v[32]),
            v[33] !== C ||
            v[34] !== k ||
            v[35] !== A ||
            v[36] !== N ||
            v[37] !== I ||
            v[38] !== M ||
            v[39] !== y ||
            v[40] !== S ||
            v[41] !== D ||
            v[42] !== E ||
            v[43] !== L ||
            v[44] !== z ||
            v[45] !== P ||
            v[46] !== O ||
            v[47] !== T ||
            v[48] !== G ||
            v[49] !== F ||
            v[50] !== m ||
            v[51] !== g
              ? ((f = (0, n.jsx)(
                  "input",
                  {
                    "aria-activedescendant": C,
                    "aria-autocomplete": k,
                    "aria-controls": A,
                    "aria-expanded": N,
                    autoFocus: I,
                    id: y,
                    ref: G,
                    className: m,
                    autoComplete: "off",
                    disabled: M,
                    maxLength: E,
                    readOnly: T,
                    role: D,
                    type: "text",
                    value: F,
                    onChange: g,
                    onFocus: L,
                    onInput: z,
                    onKeyDown: P,
                    placeholder: O,
                  },
                  S,
                )),
                (v[33] = C),
                (v[34] = k),
                (v[35] = A),
                (v[36] = N),
                (v[37] = I),
                (v[38] = M),
                (v[39] = y),
                (v[40] = S),
                (v[41] = D),
                (v[42] = E),
                (v[43] = L),
                (v[44] = z),
                (v[45] = P),
                (v[46] = O),
                (v[47] = T),
                (v[48] = G),
                (v[49] = F),
                (v[50] = m),
                (v[51] = g),
                (v[52] = f))
              : (f = v[52]),
            v[53] !== _ ||
            v[54] !== M ||
            v[55] !== Z ||
            v[56] !== V ||
            v[57] !== X ||
            v[58] !== U ||
            v[59] !== G ||
            v[60] !== F ||
            v[61] !== Q
              ? ((h =
                  V && F.length > 0
                    ? (0, n.jsx)("button", {
                        disabled: M,
                        "aria-label":
                          _ ?? Z.formatMessage({ id: "skills.pageSearchInput.clear", defaultMessage: "Clear search" }),
                        className: (0, s.A)(
                          "flex shrink-0 cursor-interaction items-center justify-center text-secondary hover:text-default",
                          "sidebar" === Q && "size-6",
                          X && "aspect-square h-full rounded-full",
                        ),
                        type: "button",
                        onClick: () => {
                          ;(G.current?.focus(), U(""))
                        },
                        children: (0, n.jsx)(d.YwO, {}),
                      })
                    : null),
                (v[53] = _),
                (v[54] = M),
                (v[55] = Z),
                (v[56] = V),
                (v[57] = X),
                (v[58] = U),
                (v[59] = G),
                (v[60] = F),
                (v[61] = Q),
                (v[62] = h))
              : (h = v[62]),
            v[63] !== W
              ? ((x = null == W ? null : (0, n.jsx)("div", { className: "flex shrink-0 items-center", children: W })),
                (v[63] = W),
                (v[64] = x))
              : (x = v[64]),
            v[65] !== $ ||
            v[66] !== t ||
            v[67] !== ex ||
            v[68] !== a ||
            v[69] !== p ||
            v[70] !== f ||
            v[71] !== h ||
            v[72] !== x
              ? ((b = (0, n.jsxs)("div", {
                  className: t,
                  "data-sidebar-header-search": ex,
                  children: [a, p, f, $, h, x],
                })),
                (v[65] = $),
                (v[66] = t),
                (v[67] = ex),
                (v[68] = a),
                (v[69] = p),
                (v[70] = f),
                (v[71] = h),
                (v[72] = x),
                (v[73] = b))
              : (b = v[73]),
            b
          )
        },
      },
    )
  },
  BrP7(e, t, a) {
    a.d(t, { t: () => A })
    var n = a("alUj"),
      r = a("niyd"),
      s = a("s3Uq"),
      l = a("on57"),
      o = a("HgnK"),
      i = a("nucZ"),
      c = a("AApV"),
      d = a("UxN3"),
      u = a("L8Yo"),
      p = a("Fx3v"),
      m = a("hZax"),
      g = a("v2mk"),
      f = a("ygO2")
    let h = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function x(e) {
      let t,
        a,
        s,
        o,
        i,
        c,
        d,
        u,
        p,
        m,
        g,
        x,
        b = (0, r.c)(26)
      b[0] !== e
        ? (({ children: t, icon: a, size: o, surface: i, labelVisibility: c, ...s } = e),
          (b[0] = e),
          (b[1] = t),
          (b[2] = a),
          (b[3] = s),
          (b[4] = o),
          (b[5] = i),
          (b[6] = c))
        : ((t = b[1]), (a = b[2]), (s = b[3]), (o = b[4]), (i = b[5]), (c = b[6]))
      let v = void 0 === i ? "elevated" : i,
        y = void 0 === c ? "visible" : c,
        w = "large" === o && "visible" === y && "pb-1.5"
      b[7] !== w ? ((d = (0, l.A)("group/labeled-icon flex-col gap-1.5", w)), (b[7] = w), (b[8] = d)) : (d = b[8])
      let j = "elevated" === v ? "border shadow-xs" : "border-hairline",
        C = h[o]
      ;(b[9] !== j || b[10] !== C.icon
        ? ((u = (0, l.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            j,
            C.icon,
          )),
          (b[9] = j),
          (b[10] = C.icon),
          (b[11] = u))
        : (u = b[11]),
        b[12] !== a || b[13] !== u
          ? ((p = (0, n.jsx)("span", { className: u, children: a })), (b[12] = a), (b[13] = u), (b[14] = p))
          : (p = b[14]))
      let k = "hidden" === y ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        A = "visible" === y && h[o].caption
      return (
        b[15] !== A || b[16] !== k ? ((m = (0, l.A)(k, A)), (b[15] = A), (b[16] = k), (b[17] = m)) : (m = b[17]),
        b[18] !== t || b[19] !== m
          ? ((g = (0, n.jsx)("span", { className: m, children: t })), (b[18] = t), (b[19] = m), (b[20] = g))
          : (g = b[20]),
        b[21] !== s || b[22] !== g || b[23] !== d || b[24] !== p
          ? ((x = (0, n.jsxs)(f.$, {
              ...s,
              className: d,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [p, g],
            })),
            (b[21] = s),
            (b[22] = g),
            (b[23] = d),
            (b[24] = p),
            (b[25] = x))
          : (x = b[25]),
        x
      )
    }
    let b = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      v = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${b} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      y = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      w = {
        ...v,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${y} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      j = {
        ...v,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      C = {
        ...v,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      k = {
        text: {
          ...v,
          listClassName: "flex min-w-0 items-center justify-center gap-5",
          tabButtonClassName: "flex min-h-9 min-w-0 items-center font-medium",
          selectedClassName: "text-default font-semibold",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:text-default",
        },
        segmented: {
          closeButtonClassName: "px-1",
          itemClassName: "flex-1",
          listClassName: "border-default flex items-center rounded-lg border",
          segmentedEdges: !0,
          selectedClassName: "bg-text-emphasis/25 text-default",
          selectionIndicator: null,
          tabButtonClassName: "relative flex-1 rounded-none px-4 py-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:bg-text-emphasis/5",
        },
        toolbar: v,
        settings: { ...v, tabButtonClassName: `${b} button-toolbar` },
        search: {
          ...v,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ...v,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ...v,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${v.tabButtonClassName} ring-inset`,
        },
        pill: {
          ...v,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ...v, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: w,
        searchFilter: {
          ...w,
          tabButtonClassName: `${y} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...C, tabButtonClassName: `${C.tabButtonClassName} px-4` },
        sectionFilter: {
          ...w,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${y} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...w,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${y} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ...v,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: C,
        directory: {
          ...v,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: j,
        segmentedPillMuted: {
          ...j,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...j,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ...v,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ...v, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
        underline: {
          closeButtonClassName: "px-1",
          itemClassName: "shrink-0 pb-2",
          listClassName: "border-default flex min-w-0 items-start gap-8 border-b",
          segmentedEdges: !1,
          selectedClassName: "text-default",
          selectionIndicator: "underline",
          tabButtonClassName: "flex min-w-0 gap-1.5 font-medium",
          unselectedTextClassName: "text-secondary",
          unselectedClassName: "hover:text-default",
        },
      }
    function A(e) {
      let t,
        a,
        o,
        i = (0, r.c)(45),
        {
          tabs: h,
          selectedKey: b,
          onSelect: v,
          onTabClick: y,
          onTabHover: w,
          onTabLeave: j,
          className: C,
          fill: A,
          scrollable: _,
          tabListRef: M,
          variant: S,
          ariaLabel: D,
          ariaLabelledBy: q,
          activationMode: R,
          animateSelection: E,
          dividerBefore: L,
        } = e,
        z = void 0 !== A && A,
        P = void 0 !== _ && _,
        U = void 0 === S ? "segmented" : S,
        O = void 0 === R ? "automatic" : R,
        T = void 0 !== E && E,
        F = (0, c.useId)(),
        B = k[U]
      i[0] !== U ? ((t = (0, g.E)(U, "inset", "choice")), (i[0] = U), (i[1] = t)) : (t = i[1])
      let $ = t,
        W = (0, m.Zj)(!$ && "icon" !== U && "text-secondary" === B.unselectedTextClassName && "2200939124")
      i[2] !== T || i[3] !== U
        ? ((a = T && (0, g.E)(U, "segmentedPill", "segmentedPillMuted")), (i[2] = T), (i[3] = U), (i[4] = a))
        : (a = i[4])
      let K = a,
        V = K ? "text-default font-medium" : B.selectedClassName
      if (
        i[5] !== O ||
        i[6] !== K ||
        i[7] !== D ||
        i[8] !== q ||
        i[9] !== C ||
        i[10] !== L ||
        i[11] !== z ||
        i[12] !== v ||
        i[13] !== y ||
        i[14] !== w ||
        i[15] !== j ||
        i[16] !== B.closeButtonClassName ||
        i[17] !== B.itemClassName ||
        i[18] !== B.listClassName ||
        i[19] !== B.segmentedEdges ||
        i[20] !== B.selectionIndicator ||
        i[21] !== B.tabButtonClassName ||
        i[22] !== B.textSizeClassName ||
        i[23] !== B.unselectedClassName ||
        i[24] !== B.unselectedTextClassName ||
        i[25] !== P ||
        i[26] !== V ||
        i[27] !== b ||
        i[28] !== F ||
        i[29] !== M ||
        i[30] !== h ||
        i[31] !== W ||
        i[32] !== $ ||
        i[33] !== U
      ) {
        let e,
          t,
          a = (0, l.A)(W ? "text-tertiary" : B.unselectedTextClassName, B.unselectedClassName),
          r = $ ? f.$ : "button"
        ;(i[35] !== C || i[36] !== z || i[37] !== B.listClassName || i[38] !== P
          ? ((e = (0, l.A)(B.listClassName, { "w-full": z, "hide-scrollbar overflow-x-auto overflow-y-hidden": P }, C)),
            (i[35] = C),
            (i[36] = z),
            (i[37] = B.listClassName),
            (i[38] = P),
            (i[39] = e))
          : (e = i[39]),
          i[40] !== O || i[41] !== v || i[42] !== P || i[43] !== h
            ? ((t = (e) => {
                let t
                if ((0, p.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let a = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  n = a.findIndex((t) => t === e.target)
                if (n < 0 || 0 === a.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let r = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? a.length - 1
                      : (n + (e.key === (r ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + a.length) % a.length),
                  a[t]?.focus(),
                  P && a[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let s = h[t]
                null != s && "automatic" === O && v(s.key, e.timeStamp)
              }),
              (i[40] = O),
              (i[41] = v),
              (i[42] = P),
              (i[43] = h),
              (i[44] = t))
            : (t = i[44]),
          (o = (0, n.jsx)("div", {
            ref: M,
            role: "tablist",
            tabIndex: -1,
            "aria-label": D,
            "aria-labelledby": q,
            className: e,
            onWheel: P ? N : void 0,
            onKeyDown: t,
            children: h.map((e, t) => {
              let o,
                i,
                c = e.key === b,
                p = c ? V : a,
                m = 0 === t,
                g = t === h.length - 1,
                f = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": c,
                  tabIndex: c || (null == b && m) ? 0 : -1,
                  onPointerEnter: null == w ? void 0 : () => w(e.key),
                  onPointerLeave: j,
                  onClick: (t) => {
                    ;((c && "manual" !== O) || v(e.key, t.timeStamp), y?.(e.key))
                  },
                }
              return (
                "inset" === U
                  ? ((o = c ? "segmentedInsetSelected" : "ghost"), (i = "compact"))
                  : "choice" === U && ((o = c ? "choiceSelected" : "outlineGhost"), (i = "dialogAction")),
                (0, n.jsxs)(
                  "div",
                  {
                    className: (0, l.A)("relative flex min-w-0 items-center", B.itemClassName, {
                      "flex-1": z,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      m || e.key !== L
                        ? null
                        : (0, n.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === U
                        ? (0, n.jsx)(x, { ...f, icon: e.icon, size: "large", children: e.name })
                        : (0, n.jsxs)(r, {
                            ...f,
                            className: (0, l.A)(
                              { "min-w-0 flex-1 justify-center": z, "relative isolate": K },
                              !$ && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                B.textSizeClassName ?? "text-sm",
                                B.tabButtonClassName,
                                "browse" === U && (e.iconOnly && !z ? "w-9 justify-center" : "px-4"),
                                P && "ring-inset",
                                B.segmentedEdges && m && "rounded-l-md",
                                B.segmentedEdges && g && "rounded-r-md",
                                "browse" === U && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", c && "ring-1 ring-border-strong"]
                                  : p,
                              ],
                            ),
                            color: o,
                            radius: "choice" === U ? "full" : void 0,
                            size: i,
                            children: [
                              K && c ? (0, n.jsx)(I, { layoutId: F }) : null,
                              null != e.icon
                                ? (0, n.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || z
                                ? (0, n.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === B.selectionIndicator && c
                        ? (0, n.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, n.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, l.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              B.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, n.jsx)(d.bF, {
                              "aria-hidden": !1,
                              asset16: s.Q,
                              legacyIcon: u.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      B.segmentedEdges && !g
                        ? (0, n.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (i[5] = O),
          (i[6] = K),
          (i[7] = D),
          (i[8] = q),
          (i[9] = C),
          (i[10] = L),
          (i[11] = z),
          (i[12] = v),
          (i[13] = y),
          (i[14] = w),
          (i[15] = j),
          (i[16] = B.closeButtonClassName),
          (i[17] = B.itemClassName),
          (i[18] = B.listClassName),
          (i[19] = B.segmentedEdges),
          (i[20] = B.selectionIndicator),
          (i[21] = B.tabButtonClassName),
          (i[22] = B.textSizeClassName),
          (i[23] = B.unselectedClassName),
          (i[24] = B.unselectedTextClassName),
          (i[25] = P),
          (i[26] = V),
          (i[27] = b),
          (i[28] = F),
          (i[29] = M),
          (i[30] = h),
          (i[31] = W),
          (i[32] = $),
          (i[33] = U),
          (i[34] = o))
      } else o = i[34]
      return o
    }
    function N(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function I(e) {
      let t,
        a,
        s = (0, r.c)(5),
        { layoutId: l } = e,
        c = 0.25 * !(0, o.I)()
      return (
        s[0] !== c ? ((t = { type: "spring", duration: c, bounce: 0 }), (s[0] = c), (s[1] = t)) : (t = s[1]),
        s[2] !== l || s[3] !== t
          ? ((a = (0, n.jsx)(i.P.span, {
              "aria-hidden": !0,
              layoutId: l,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (s[2] = l),
            (s[3] = t),
            (s[4] = a))
          : (a = s[4]),
        a
      )
    }
  },
  HMTR(e, t, a) {
    var n = a("RqCy"),
      r = a("SZCv"),
      s = a.n(r),
      l = a("hyoK"),
      o = a("rwp7"),
      i = a("OWtl"),
      c = a("Faus"),
      d = a("v1hC")
    let u = (0, n.Q8)(
        i.u,
        (e, t, { get: a }) =>
          e.derived$(
            null,
            () => {
              let e = a(l.mz, t)
              return e?.type !== "commandExecution"
                ? null
                : {
                    status: e.status,
                    exitCode: e.exitCode,
                    durationMs: e.durationMs,
                    processId: e.processId,
                    deferredOutputTurnId: null == e.aggregatedOutput ? e.deferredOutputTurnId : void 0,
                  }
            },
            { equals: s() },
          ),
        { autoDispose: !0 },
      ),
      p = (0, n.Q8)(i.u, (e, t, { get: a }) =>
        e.derived$(
          null,
          () =>
            null != t &&
            a(l.Ko, { hostId: t.hostId, threadId: t.threadId, entityKey: t.entityKey })
              ?.agentMessageCompletedAtMsById?.[t.itemId] != null,
        ),
      ),
      m = (0, n.Q8)(i.u, (e, t, { get: a }) =>
        e.derived$(null, () => {
          if (null == t) return null
          let e = a(l.mz, t)
          return e?.type === "reasoning" ? (0, c._U)((0, d.W)(e.summary)) : null
        }),
      ),
      g = (0, n.Q8)(i.u, (e, t, { get: a }) =>
        e.derived$(
          null,
          () => {
            if (null == t) return null
            let e = a(l.mz, t)
            if (e?.type !== "agentMessage") return null
            let { content: n } = (0, o.Dk)(e.text, !0, {
              phase: e.phase,
              unwrapPaddedCdataEnvelope: "final_answer" === e.phase,
            })
            return n.trim().length > 0 ? n : null
          },
          { equals: (e, t) => (null == e) == (null == t) },
        ),
      )
    a.d(t, {}, { CZ: m, Dr: u, lV: p, yv: g })
  },
  Faus(e, t, a) {
    var n = a("B8LQ"),
      r = a("BsOx"),
      s = a("aVTP"),
      l = a("ZBE8")
    let o = "\x3c!--"
    function i(e) {
      let t = e.trimEnd().length
      for (; t > 0;) {
        let a = e.lastIndexOf("\n", t - 1),
          r = e.slice(a + 1, t)
        t = a
        let i = r.trim().replace(/^\*\*(?!\s)([^*\\]+)\*?$/, "**$1**")
        if (!(
          !i ||
          "**" === i ||
          (function (e) {
            let t = e
            for (; t.startsWith(o);) {
              let e = t.indexOf("--\x3e")
              if (-1 === e) return !0
              t = t.slice(e + 3).trimStart()
            }
            return !t || o.startsWith(t)
          })(i)
        )) {
          if ((0, l.g)(i)) return i
          try {
            let e = (0, s.d)((0, n.Y)(i)).trim()
            if (e) return e
          } catch {
            continue
          }
        }
      }
      return null
    }
    a.d(
      t,
      {},
      {
        S3: i,
        _U: function (e) {
          let t = null,
            a = !1
          for (let n of e.split(/\r?\n/)) {
            if (/^[ \t]*$/.test(n) || "\x3c!-- --\x3e" === n) {
              a = !1
              continue
            }
            if (/^(?: {4}| *\t)|[\r\0\uFEFF]| {2}$/.test(n)) return i(e)
            let r = n.match(/^ {0,3}#{1,6}[ \t]+([^#`*_~<>[\]\\&]+)$/)?.[1]
            if (r) {
              ;((t = r.trim() || t), (a = !1))
              continue
            }
            let s = n.match(/^ {0,3}\*\*([^`*_~<>[\]\\&]+)\*\*[ \t]*$/)?.[1]
            if (s && !a && s === s.trim()) {
              ;((t = s), (a = !0))
              continue
            }
            if (/[`*_~<>[\]\\&]/.test(n) || /^ {0,3}(?:[#>+=-]|\d+[.)](?:\s|$))/.test(n)) return i(e)
            a = !0
          }
          return t ?? i(e)
        },
        k2: function (e) {
          let t = e.trimStart(),
            a = t.match(/^\*\*[^\n]*?\*\*\s*/)
          if (a) return t.slice(a[0].length).trim()
          let s = e.match(/^#{1,3}[ \t]+([^#\\*_[\]`<>&\r\n]+)(?:\r?\n|$)/)
          if (s?.[1]?.trim()) return e.slice(s[0].length).trim()
          if ((0, l.g)(t)) return e
          try {
            let [t, ...a] = (0, n.Y)(e).children
            if (
              t?.type === "heading" ||
              (t?.type === "paragraph" && 1 === t.children.length && t.children[0]?.type === "strong")
            )
              return (0, r.l)({ type: "root", children: a }).trim()
          } catch {}
          return e
        },
      },
    )
  },
  SuOR(e, t, a) {
    a.d(t, { AdditionalDotDialog: () => eE })
    var n = a("alUj"),
      r = a("niyd")
    let s = (0, a("xvF4").a)({
      name: "scan-document-light-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.807861, y: 1.808594, width: 14.383789, height: 12.382813 },
        visualBounds: { x: 0.807861, y: 1.808594, width: 14.383789, height: 12.382813 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.807861, y: 1.808594, width: 14.383789, height: 12.382813 },
        center: { x: 7.999756, y: 8.000001 },
        insets: { top: 1.808594, right: 0.80835, bottom: 1.808593, left: 0.807861 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 7.999756, y: 8.000001 }, foreground: { x: 7.999756, y: 8.000001 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13 10.475c0.2875 0 0.525 0.2375 0.525 0.525v0.6625c0 1.4-1.125 2.525-2.525 2.525h-6c-1.4 0-2.525-1.125-2.525-2.525v-0.6625c0-0.2875 0.2375-0.525 0.525-0.525 0.2875 0 0.525 0.2375 0.525 0.525v0.6625c0 0.825 0.6625 1.475 1.475 1.475h6c0.8125 0 1.475-0.65 1.475-1.475v-0.6625c0-0.2875 0.2375-0.525 0.525-0.525z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M9.5 1.8125c0.675 0 1.3125 0.2625 1.7875 0.7375l1.5 1.5c0.475 0.4625 0.7375 1.1125 0.7375 1.775v2.3125h1.1375c0.2875 0 0.525 0.2375 0.525 0.525 0 0.2875-0.2375 0.525-0.525 0.525h-13.325c-0.3 0-0.525-0.2375-0.525-0.525 0-0.2875 0.225-0.525 0.525-0.525h1.1375v-3.8c0-1.4 1.125-2.525 2.525-2.525h4.5zM5 2.8625c-0.8125 0-1.475 0.6625-1.475 1.475v3.8h8.95v-1.275h-1.8125c-1.025 0-1.85-0.8375-1.85-1.8625v-2.1375h-3.8125zM9.8625 5c0 0.45 0.3625 0.8125 0.8 0.8125h1.8125c-0.0125-0.3875-0.1625-0.75-0.4375-1.025l-1.4875-1.5c-0.1875-0.1875-0.4375-0.325-0.6875-0.3875v2.1z" fill="currentColor"/>',
      ],
    })
    var l = a("Qj3r"),
      o = a("on57"),
      i = a("fo2r"),
      c = a("AApV"),
      d = a("VsZQ"),
      u = a("Uokk"),
      p = a("ygO2"),
      m = a("fUne"),
      g = a("mUDD"),
      f = a("HOLv"),
      h = a("bVeK"),
      x = a("Bbed"),
      b = a("okCa"),
      v = a("nzx4"),
      y = a("BrP7"),
      w = a("zLIa"),
      j = a("jTFC"),
      C = a("IIBl"),
      k = a("z8vb"),
      A = a("NAxy"),
      N = a("nhJp"),
      I = a("FB0K"),
      _ = a("AWNZ"),
      M = a("SPnB"),
      S = a("OFP1"),
      D = a("gBBO"),
      q = a("h6fL"),
      R = a("SgPg"),
      E = a("OAko"),
      L = a("E6P3"),
      z = a("X3K1"),
      P = a("RNul"),
      U = a("F0xz"),
      O = a("lckR"),
      T = a("w1uk"),
      F = a("SoCf"),
      B = a("cuPz"),
      $ = a("qCmE"),
      W = a("wuZu"),
      K = a("IZAr"),
      V = a("glqn"),
      H = a("CFGX"),
      Q = a("GzOO"),
      Z = a("GEsy")
    function Y(e) {
      let t,
        a = (0, r.c)(5),
        { draft: s } = e,
        { recipients: l } = s
      if (0 === l.length) {
        let e
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)(u.A, { id: "orbit.additionalCreation.onlyYou", defaultMessage: "Only you" })),
              (a[0] = e))
            : (e = a[0]),
          e
        )
      }
      if (l.every(G)) {
        let e
        return (
          a[1] !== l.length
            ? ((e = (0, n.jsx)(u.A, {
                id: "orbit.additionalCreation.peopleAdded",
                defaultMessage: "{count, plural, one {# person added} other {# people added}}",
                values: { count: l.length },
              })),
              (a[1] = l.length),
              (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      return (
        a[3] !== l.length
          ? ((t = (0, n.jsx)(u.A, {
              id: "orbit.additionalCreation.recipientsAdded",
              defaultMessage: "{count, plural, one {# group added} other {# added}}",
              values: { count: l.length },
            })),
            (a[3] = l.length),
            (a[4] = t))
          : (t = a[4]),
        t
      )
    }
    function G(e) {
      let { recipient: t } = e
      return "user" === t.principal_type
    }
    function X(e) {
      let t,
        a,
        s,
        l,
        o,
        i,
        c,
        m,
        g,
        f,
        x,
        b = (0, r.c)(34),
        { draft: v, identity: y, onChange: w } = e,
        j = (0, d.A)(),
        C = (0, q.As)()
      b[0] !== C || b[1] !== y ? ((t = (0, D.s)(C, y) ? C : null), (b[0] = C), (b[1] = y), (b[2] = t)) : (t = b[2])
      let k = t,
        A = k?.nameAtLogin ?? k?.email ?? null,
        N = v.recipients
      b[3] !== j
        ? ((a = (0, F.P)(["role-chatgpt-orbit-user", "role-chatgpt-orbit-owner"], j)), (b[3] = j), (b[4] = a))
        : (a = b[4])
      let I = a
      ;(b[5] !== w || b[6] !== N
        ? ((s = (e) => {
            w({
              recipients: e.map(
                (e) =>
                  N.find((t) => {
                    let { id: a } = t
                    return a === e.id
                  }) ?? { ...e, role: "role-chatgpt-orbit-user" },
              ),
            })
          }),
          (b[5] = w),
          (b[6] = N),
          (b[7] = s))
        : (s = b[7]),
        b[8] !== y.accountId || b[9] !== N || b[10] !== s
          ? ((l = (0, n.jsx)(ee, { accountId: y.accountId, recipients: N, onChange: s })),
            (b[8] = y.accountId),
            (b[9] = N),
            (b[10] = s),
            (b[11] = l))
          : (l = b[11]))
      let _ = k?.profilePictureUrlAtLogin
      ;(b[12] !== y.userId || b[13] !== A || b[14] !== _
        ? ((o = (0, n.jsx)(R.T, { avatarUrl: _, name: A, colorKey: y.userId })),
          (b[12] = y.userId),
          (b[13] = A),
          (b[14] = _),
          (b[15] = o))
        : (o = b[15]),
        b[16] !== A
          ? ((i = A ?? (0, n.jsx)(u.A, { id: "sharedDot.profile.self", defaultMessage: "You" })),
            (b[16] = A),
            (b[17] = i))
          : (i = b[17]))
      let M = k?.email !== A ? k?.email : void 0
      return (
        b[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, n.jsx)("span", {
              className: "text-sm text-secondary",
              children: (0, n.jsx)(T.b, { roleId: "role-chatgpt-orbit-owner" }),
            })),
            (b[18] = c))
          : (c = b[18]),
        b[19] !== o || b[20] !== i || b[21] !== M
          ? ((m = (0, n.jsx)(W.h, { avatar: o, label: i, secondaryLabel: M, trailingContent: c })),
            (b[19] = o),
            (b[20] = i),
            (b[21] = M),
            (b[22] = m))
          : (m = b[22]),
        b[23] !== j || b[24] !== w || b[25] !== N || b[26] !== I
          ? ((g = N.map((e) => {
              let { id: t, label: a, secondaryLabel: r, colorKey: s, avatar: l, recipient: o, role: i } = e
              return (0, n.jsx)(
                W.h,
                {
                  avatar: "group" === o.principal_type ? (0, n.jsx)($.K, { groupId: o.principal_id }) : l,
                  label: a,
                  secondaryLabel: r,
                  colorKey: s,
                  trailingContent: (0, n.jsxs)("div", {
                    role: "group",
                    "aria-label": a,
                    className: "flex items-center",
                    children: [
                      (0, n.jsx)(V.e, {
                        variant: "inline",
                        options: I,
                        value: i,
                        renderLabel: J,
                        onChange: (e) => w({ recipients: N.map((a) => (a.id === t ? { ...a, role: e } : a)) }),
                      }),
                      (0, n.jsx)(p.$, {
                        color: "ghost",
                        size: "icon",
                        "aria-label": j.formatMessage(
                          { id: "sharedDot.sharing.removeSelection", defaultMessage: "Remove {name}" },
                          { name: a },
                        ),
                        onClick: () => w({ recipients: N.filter((e) => e.id !== t) }),
                        children: (0, n.jsx)(h.Gmf, {}),
                      }),
                    ],
                  }),
                },
                t,
              )
            })),
            (b[23] = j),
            (b[24] = w),
            (b[25] = N),
            (b[26] = I),
            (b[27] = g))
          : (g = b[27]),
        b[28] !== m || b[29] !== g
          ? ((f = (0, n.jsxs)(K.p, { children: [m, g] })), (b[28] = m), (b[29] = g), (b[30] = f))
          : (f = b[30]),
        b[31] !== f || b[32] !== l
          ? ((x = (0, n.jsxs)("div", { className: "flex flex-col pt-2", children: [l, f] })),
            (b[31] = f),
            (b[32] = l),
            (b[33] = x))
          : (x = b[33]),
        x
      )
    }
    function J(e) {
      return (0, n.jsx)(T.b, { roleId: e })
    }
    function ee(e) {
      let t,
        a,
        s,
        l = (0, r.c)(12),
        { accountId: o, recipients: d, onChange: p } = e,
        [m, g] = (0, c.useState)("")
      l[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { preview: !1 }), (l[0] = t)) : (t = l[0])
      let { data: f, isLoading: h } = (0, E.YL)(void 0, t),
        x = (0, i.Ul)(M.Kw),
        { data: b, isError: v } = (0, i._U)(S.Jk, o)
      if (h) {
        let e
        return (
          l[1] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, n.jsx)(P.y, {})), (l[1] = e)) : (e = l[1]),
          e
        )
      }
      if (f?.id !== o || !(0, H.V)(f, b, v).canSearchMembers) {
        let e
        return (
          l[2] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, n.jsx)("p", {
                className: "text-sm text-secondary",
                children: (0, n.jsx)(u.A, {
                  id: "sharedDot.sharing.searchUnavailable",
                  defaultMessage: "Your workspace doesn\u2019t allow searching for members",
                }),
              })),
              (l[2] = e))
            : (e = l[2]),
          e
        )
      }
      return (
        l[3] !== f.account_user_id || l[4] !== x
          ? ((a = new Set([x, f.account_user_id].filter(et))), (l[3] = f.account_user_id), (l[4] = x), (l[5] = a))
          : (a = l[5]),
        l[6] !== o || l[7] !== p || l[8] !== m || l[9] !== d || l[10] !== a
          ? ((s = (0, n.jsx)(O.L, {
              accountId: o,
              selfAccountUserIds: a,
              canSearchMembers: !0,
              autoFocus: !0,
              selectionDisplay: "external",
              recipients: d,
              query: m,
              onChange: p,
              onQueryChange: g,
            })),
            (l[6] = o),
            (l[7] = p),
            (l[8] = m),
            (l[9] = d),
            (l[10] = a),
            (l[11] = s))
          : (s = l[11]),
        s
      )
    }
    function et(e) {
      return null != e
    }
    function ea(e) {
      let t,
        a,
        s,
        l,
        o,
        c,
        d = (0, r.c)(23),
        { accountId: p, search: m, selected: g, onChange: f } = e
      d[0] !== m ? ((t = m.trim()), (d[0] = m), (d[1] = t)) : (t = d[1])
      let h = (0, Z.o)(t, 200)
      d[2] !== p || d[3] !== h ? ((a = { accountId: p, query: h }), (d[2] = p), (d[3] = h), (d[4] = a)) : (a = d[4])
      let {
          data: x,
          isError: b,
          isLoading: v,
          refetch: y,
          hasNextPage: w,
          isFetchingNextPage: j,
          fetchNextPage: C,
        } = (0, i._U)(B.px, a),
        k = "" !== h && !x?.length,
        A = !x?.length && !w
      return (
        d[5] !== y ? ((s = () => void y()), (d[5] = y), (d[6] = s)) : (s = d[6]),
        d[7] !== f || d[8] !== x || d[9] !== g
          ? ((l = x?.map((e) =>
              (0, n.jsx)(
                es,
                {
                  name: e.displayName,
                  logo: e.logoPath,
                  description:
                    (null != e.connectorId || (e.requiredAppIds?.length ?? 0) > 0) &&
                    (0, n.jsx)(u.A, {
                      id: "sharedDot.creation.connectionAfterCreation",
                      defaultMessage: "Connect after creation",
                    }),
                  children: (0, n.jsx)(U.l, {
                    ariaLabel: e.displayName,
                    checked: g.some((t) => {
                      let { id: a } = t
                      return a === e.id
                    }),
                    onChange: (t) =>
                      f(
                        t
                          ? [...g, { id: e.id, connectorId: e.connectorId }]
                          : g.filter((t) => {
                              let { id: a } = t
                              return a !== e.id
                            }),
                      ),
                  }),
                },
                e.id,
              ),
            )),
            (d[7] = f),
            (d[8] = x),
            (d[9] = g),
            (d[10] = l))
          : (l = d[10]),
        d[11] !== C || d[12] !== w || d[13] !== j
          ? ((o =
              w &&
              (0, n.jsx)("div", {
                className: "self-start",
                children: (0, n.jsx)(Q.z, {
                  alignment: "content",
                  variant: "ghost",
                  disabled: j,
                  onClick: () => void C(),
                  children: (0, n.jsx)(u.A, { id: "sidebarElectron.showMore", defaultMessage: "Show more" }),
                }),
              })),
            (d[11] = C),
            (d[12] = w),
            (d[13] = j),
            (d[14] = o))
          : (o = d[14]),
        d[15] !== b || d[16] !== v || d[17] !== k || d[18] !== A || d[19] !== s || d[20] !== l || d[21] !== o
          ? ((c = (0, n.jsxs)(en, { noMatches: k, loading: v, failed: b, empty: A, retry: s, children: [l, o] })),
            (d[15] = b),
            (d[16] = v),
            (d[17] = k),
            (d[18] = A),
            (d[19] = s),
            (d[20] = l),
            (d[21] = o),
            (d[22] = c))
          : (c = d[22]),
        c
      )
    }
    function en(e) {
      let t,
        a = (0, r.c)(10),
        { noMatches: s, loading: l, failed: o, empty: i, retry: c, children: d } = e,
        m = d
      if (o) {
        let e, t
        ;(a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(u.A, {
              id: "sharedDot.profile.pluginsLoadError",
              defaultMessage: "Couldn\u2019t load plugins. Retry",
            })),
            (a[0] = e))
          : (e = a[0]),
          a[1] !== c
            ? ((t = (0, n.jsx)(p.$, { color: "ghost", size: "medium", onClick: c, children: e })),
              (a[1] = c),
              (a[2] = t))
            : (t = a[2]),
          (m = t))
      } else if (l) {
        let e
        ;(a[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsxs)("div", {
              role: "status",
              className: "flex flex-col gap-1",
              children: [
                (0, n.jsx)("span", {
                  className: "sr-only",
                  children: (0, n.jsx)(u.A, { id: "plugins.page.loading", defaultMessage: "Loading plugins\u2026" }),
                }),
                [30, 45, 35, 25].map(er),
              ],
            })),
            (a[3] = e))
          : (e = a[3]),
          (m = e))
      } else if (s) {
        let e, t
        ;(a[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)("span", {
              role: "status",
              className: "text-sm text-secondary",
              children: (0, n.jsx)(u.A, {
                id: "sharedDot.profile.pluginCatalogEmpty",
                defaultMessage: "No plugins found",
              }),
            })),
            (a[4] = e))
          : (e = a[4]),
          a[5] !== d ? ((t = (0, n.jsxs)(n.Fragment, { children: [e, d] })), (a[5] = d), (a[6] = t)) : (t = a[6]),
          (m = t))
      } else if (i) {
        let e
        ;(a[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)("span", {
              className: "text-sm text-secondary",
              children: (0, n.jsx)(u.A, {
                id: "orbit.additionalCreation.noPlugins",
                defaultMessage: "No plugins available",
              }),
            })),
            (a[7] = e))
          : (e = a[7]),
          (m = e))
      }
      return (
        a[8] !== m
          ? ((t = (0, n.jsx)("section", { className: "flex flex-col gap-1", children: m })), (a[8] = m), (a[9] = t))
          : (t = a[9]),
        t
      )
    }
    function er(e) {
      return (0, n.jsx)(
        _.ic,
        {
          size: "compact",
          inset: !1,
          controlSizing: "content",
          icon: (0, n.jsx)(z.X, { as: "span", size: "custom", className: "size-5 rounded-sm" }),
          label: (0, n.jsx)(z.X, { size: "sm", widthPercent: e }),
          control: (0, n.jsx)(z.X, { size: "custom", className: "h-5 w-8 rounded-full" }),
        },
        e,
      )
    }
    function es(e) {
      let t,
        a,
        s = (0, r.c)(7),
        { name: l, logo: o, description: i, children: c } = e
      return (
        s[0] !== o
          ? ((t = o
              ? (0, n.jsx)(L.R, { className: "size-5", alt: "", src: o, fallback: (0, n.jsx)(h.wdY, {}) })
              : (0, n.jsx)(h.wdY, {})),
            (s[0] = o),
            (s[1] = t))
          : (t = s[1]),
        s[2] !== c || s[3] !== i || s[4] !== l || s[5] !== t
          ? ((a = (0, n.jsx)(_.ic, {
              size: "compact",
              inset: !1,
              controlSizing: "content",
              label: l,
              description: i,
              icon: t,
              control: c,
            })),
            (s[2] = c),
            (s[3] = i),
            (s[4] = l),
            (s[5] = t),
            (s[6] = a))
          : (a = s[6]),
        a
      )
    }
    var el = a("E1jd"),
      eo = a("PpgJ"),
      ei = a("BSnr"),
      ec = a("ZEx5")
    function ed(e) {
      let t,
        a = (0, r.c)(25),
        {
          accountId: s,
          accounts: l,
          plugin: o,
          search: i,
          choices: c,
          requests: m,
          onRequestsChange: g,
          onChange: f,
        } = e,
        { connections: h } = l,
        x = (0, d.A)()
      if (
        a[0] !== s ||
        a[1] !== l.personal ||
        a[2] !== l.personalSharingAllowed ||
        a[3] !== l.workspace ||
        a[4] !== c ||
        a[5] !== h ||
        a[6] !== x ||
        a[7] !== f ||
        a[8] !== g ||
        a[9] !== o ||
        a[10] !== m ||
        a[11] !== i
      ) {
        let e,
          r,
          d,
          b,
          v = i.trim().toLocaleLowerCase(),
          y = h.filter((e) => {
            let { connectorName: t, accountLabel: a } = e
            return [t, a].some((e) => e.toLocaleLowerCase().includes(v))
          }),
          w = y.filter(ep),
          j = y.filter(eu)
        ;(a[13] !== g || a[14] !== m
          ? ((e = (e) => {
              let { id: t, displayName: a } = e
              m.some((e) => e.id === t) || g([...m, { id: t, displayName: a }])
            }),
            (a[13] = g),
            (a[14] = m),
            (a[15] = e))
          : (e = a[15]),
          a[16] !== l.workspace
            ? ((r = (0, n.jsx)(em, { state: l.workspace })), (a[16] = l.workspace), (a[17] = r))
            : (r = a[17]),
          a[18] !== x || a[19] !== g || a[20] !== m
            ? ((d = m.map((e) => {
                let { id: t, displayName: a } = e
                return (0, n.jsx)(
                  _.ic,
                  {
                    label: (0, n.jsx)(u.A, {
                      id: "sharedDot.creation.requestLabel",
                      defaultMessage: "{plugin} connection request",
                      values: { plugin: a },
                    }),
                    description: (0, n.jsx)(u.A, {
                      id: "sharedDot.creation.requestTiming",
                      defaultMessage: "Complete and send this request after you create the {dot}.",
                      values: { dot: "dot" },
                    }),
                    control: (0, n.jsx)(p.$, {
                      type: "button",
                      color: "ghost",
                      size: "toolbar",
                      "aria-label": x.formatMessage(
                        { id: "sharedDot.creation.removeRequestLabel", defaultMessage: "Remove {plugin} request" },
                        { plugin: a },
                      ),
                      onClick: () => g(m.filter((e) => e.id !== t)),
                      children: (0, n.jsx)(u.A, { id: "sharedDot.creation.removeRequest", defaultMessage: "Remove" }),
                    }),
                  },
                  t,
                )
              })),
              (a[18] = x),
              (a[19] = g),
              (a[20] = m),
              (a[21] = d))
            : (d = a[21]),
          a[22] !== c || a[23] !== f
            ? ((b = (e) =>
                (0, n.jsx)(
                  eo.x,
                  {
                    ...e,
                    checked: "workspace" === c.get(e.linkId),
                    onToggle: (t) => f(e.linkId, t ? "workspace" : null),
                  },
                  e.linkId,
                )),
              (a[22] = c),
              (a[23] = f),
              (a[24] = b))
            : (b = a[24]),
          (t = (0, n.jsxs)("div", {
            className: "flex flex-col gap-4",
            children: [
              (0, n.jsxs)(el.Y2, {
                accountId: s,
                source: "workspace",
                plugin: o,
                onDraftRequest: e,
                children: [
                  r,
                  (0, n.jsxs)(ec.t, { variant: "rows", children: [d, w.map(b)] }),
                  !l.workspace.isError &&
                    !l.workspace.isPending &&
                    0 === w.length &&
                    (0, n.jsx)(ei.X.Footer, {
                      children: (0, n.jsx)(u.A, {
                        id: "sharedDot.connections.workspaceEmpty",
                        defaultMessage: "No workspace connections available",
                      }),
                    }),
                ],
              }),
              l.personalSharingAllowed
                ? (0, n.jsxs)(el.Y2, {
                    accountId: s,
                    source: "personal",
                    plugin: o,
                    onRefresh: () => void l.personal.refetch(),
                    children: [
                      (0, n.jsx)(em, { state: l.personal }),
                      !l.personal.isError &&
                        !l.personal.isPending &&
                        0 === j.length &&
                        (0, n.jsx)(ei.X.Footer, {
                          children: (0, n.jsx)(u.A, {
                            id: "sharedDot.creation.noConnections",
                            defaultMessage: "You have no personal connections available to share.",
                          }),
                        }),
                      (0, n.jsx)(ec.t, {
                        variant: "rows",
                        children: j.map((e) => {
                          let t = c.get(e.linkId)
                          return (0, n.jsx)(
                            eo.x,
                            {
                              ...e,
                              capability: "workspace" === t ? null : (t ?? null),
                              showSharingToggle: !0,
                              onChange: (t) => f(e.linkId, t),
                            },
                            e.linkId,
                          )
                        }),
                      }),
                    ],
                  })
                : (0, n.jsx)(em, { state: l.personal }),
            ],
          })),
          (a[0] = s),
          (a[1] = l.personal),
          (a[2] = l.personalSharingAllowed),
          (a[3] = l.workspace),
          (a[4] = c),
          (a[5] = h),
          (a[6] = x),
          (a[7] = f),
          (a[8] = g),
          (a[9] = o),
          (a[10] = m),
          (a[11] = i),
          (a[12] = t))
      } else t = a[12]
      return t
    }
    function eu(e) {
      return !e.workspaceOwned
    }
    function ep(e) {
      return e.workspaceOwned
    }
    function em(e) {
      let t,
        a,
        s,
        l = (0, r.c)(8),
        { state: o } = e
      return (
        l[0] !== o.isError || l[1] !== o.isPending
          ? ((t =
              o.isPending &&
              !o.isError &&
              (0, n.jsx)("p", {
                role: "status",
                children: (0, n.jsx)(u.A, {
                  id: "sharedDot.profile.linkSharing.loadingAccounts",
                  defaultMessage: "Loading your connections\u2026",
                }),
              })),
            (l[0] = o.isError),
            (l[1] = o.isPending),
            (l[2] = t))
          : (t = l[2]),
        l[3] !== o
          ? ((a =
              o.isError &&
              (0, n.jsx)(p.$, {
                color: "ghost",
                size: "medium",
                onClick: () => void o.refetch(),
                children: (0, n.jsx)(u.A, {
                  id: "sharedDot.creation.retryAccounts",
                  defaultMessage: "Couldn\u2019t load your connections. Retry",
                }),
              })),
            (l[3] = o),
            (l[4] = a))
          : (a = l[4]),
        l[5] !== t || l[6] !== a
          ? ((s = (0, n.jsxs)(n.Fragment, { children: [t, a] })), (l[5] = t), (l[6] = a), (l[7] = s))
          : (s = l[7]),
        s
      )
    }
    var eg = a("BCL9"),
      ef = a("aIId"),
      eh = a("hOO0"),
      ex = a("Kwur"),
      eb = a("Zpwo"),
      ev = a("L8Xn"),
      ey = a("WzdM"),
      ew = a("ygu7"),
      ej = a("qr1N"),
      eC = a("NnK8"),
      ek = a("txYr"),
      eA = a("rvFo")
    function eN(e) {
      return e.refetch()
    }
    function eI(e) {
      return e.isPending
    }
    function e_(e) {
      return e.isError && null == e.data
    }
    function eM(e) {
      return e.catalogAppId
    }
    function eS(e) {
      return e.catalogAppId ?? []
    }
    function eD(e) {
      return "workspace" !== e
    }
    let eq = (0, x._)(
        async () =>
          (await Promise.all([a.e(867300), a.e(432225), a.e(996769), a.e(940934)]).then(() => a("eH6r")))
            .CreationAvatarEditor,
      ),
      eR = "col-start-1 row-start-1 aria-hidden:opacity-0 motion-safe:transition-opacity motion-safe:duration-basic"
    function eE(e) {
      let t,
        a,
        x,
        _,
        S,
        D,
        q,
        R,
        E,
        L,
        z,
        P,
        U,
        O,
        T,
        F,
        $,
        W,
        K,
        V,
        H,
        Q,
        Z,
        G,
        J,
        ee,
        et,
        en,
        er,
        es,
        el,
        eo,
        ei,
        ec,
        eu,
        ep,
        em,
        eE,
        eT,
        eF,
        eB,
        e$,
        eW,
        eK,
        eV,
        eH,
        eQ,
        eZ,
        eY,
        eG,
        eX,
        eJ,
        e0,
        e1,
        e2 = (0, r.c)(213),
        { identity: e5, initialDraft: e3, requestedScope: e4, onConfirm: e7, onClose: e6 } = e,
        e9 = (0, d.A)(),
        { accountId: e8 } = e5,
        te = (0, i._U)(eg.jL, e4) === e5,
        tt = (0, c.useId)(),
        ta = (0, c.useId)(),
        tn = (0, c.useId)(),
        tr = (0, c.useId)(),
        ts = (0, c.useEffectEvent)(e6)
      ;(e2[0] !== ts || e2[1] !== te
        ? ((t = () => {
            te || ts()
          }),
          (e2[0] = ts),
          (e2[1] = te),
          (e2[2] = t))
        : (t = e2[2]),
        e2[3] !== te ? ((a = [te]), (e2[3] = te), (e2[4] = a)) : (a = e2[4]),
        (0, c.useEffect)(t, a))
      let tl = (0, i.Ul)(N.tQ),
        [to, ti] = (0, c.useState)(e3 ?? eg.FS),
        [tc, td] = (0, c.useState)(null)
      ;(e2[5] !== e8 || e2[6] !== e5.userId
        ? ((x = ["dot-workspace-instructions-presence", e8, e5.userId]), (e2[5] = e8), (e2[6] = e5.userId), (e2[7] = x))
        : (x = e2[7]),
        e2[8] !== e5
          ? ((_ = (e) => {
              let { signal: t } = e
              return (0, N.A_)(e5, t)
            }),
            (e2[8] = e5),
            (e2[9] = _))
          : (_ = e2[9]))
      let tu = te && tl && "instructions" === tc
      e2[10] !== x || e2[11] !== _ || e2[12] !== tu
        ? ((S = {
            queryKey: x,
            queryFn: _,
            enabled: tu,
            staleTime: 0,
            gcTime: 0,
            retry: !1,
            refetchOnMount: !0,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
          }),
          (e2[10] = x),
          (e2[11] = _),
          (e2[12] = tu),
          (e2[13] = S))
        : (S = e2[13])
      let { data: tp, isSuccess: tm, isFetching: tg } = (0, l.I)(S),
        tf = tm && !tg && !0 === tp,
        [th, tx] = (0, c.useState)(""),
        tb = (0, c.useRef)(null)
      ;(e2[14] === Symbol.for("react.memo_cache_sentinel")
        ? ((D = () => {
            let e = tb.current
            e?.style.height && (e.style.removeProperty("transition-property"), e.style.removeProperty("height"))
          }),
          (e2[14] = D))
        : (D = e2[14]),
        e2[15] !== tc ? ((q = [tc]), (e2[15] = tc), (e2[16] = q)) : (q = e2[16]),
        (0, c.useLayoutEffect)(D, q))
      let [tv, ty] = (0, c.useState)(null)
      e2[17] !== e3?.connections || e2[18] !== e3?.connections.map
        ? ((R = () => new Map(e3?.connections.map(eU))),
          (e2[17] = e3?.connections),
          (e2[18] = e3?.connections.map),
          (e2[19] = R))
        : (R = e2[19])
      let [tw, tj] = (0, c.useState)(R),
        tC = (function (e, t, a, n) {
          let s,
            o,
            c,
            u,
            p,
            m,
            g,
            f,
            h,
            x,
            b,
            v,
            y = (0, r.c)(40),
            w = (0, d.A)(),
            j = (0, i.Ul)(eC.I),
            C = (0, i.Ul)(B.oY),
            k = (0, i.Ul)(M.Kw)
          y[0] !== n ? ((s = [...n.values()]), (y[0] = n), (y[1] = s)) : (s = y[1])
          let A = s,
            N = A.includes("workspace"),
            I = A.some(eD),
            _ = t && (a || I)
          ;(y[2] !== e.accountId || y[3] !== e.userId
            ? ((o = ["dot-connection-sharing-access", e.accountId, e.userId]),
              (y[2] = e.accountId),
              (y[3] = e.userId),
              (y[4] = o))
            : (o = y[4]),
            y[5] !== e
              ? ((c = (t) => {
                  let { signal: a } = t
                  return ex.Request.safeGet("/aeon/access/connection-sharing", {
                    additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
                    expectedIdentity: e,
                    signal: a,
                  })
                }),
                (y[5] = e),
                (y[6] = c))
              : (c = y[6]),
            y[7] !== _ || y[8] !== o || y[9] !== c
              ? ((u = { queryKey: o, enabled: _, queryFn: c, retry: !1, staleTime: 0, refetchOnWindowFocus: "always" }),
                (y[7] = _),
                (y[8] = o),
                (y[9] = c),
                (y[10] = u))
              : (u = y[10]))
          let S = (0, l.I)(u),
            D = _ && S.isSuccess && !S.isFetching && S.data.allowed,
            q = (0, ek.f)(e, D),
            R = a || N
          y[11] !== e.accountId || y[12] !== e.userId
            ? ((p = ["deployment-workspace-link-choices", e.accountId, e.userId]),
              (y[11] = e.accountId),
              (y[12] = e.userId),
              (y[13] = p))
            : (p = y[13])
          let E = t && R
          ;(y[14] !== e
            ? ((m = (t) => {
                let { signal: a } = t
                return ex.Request.safeGet("/ps/v2/workspace_connections/deployment_choices", {
                  expectedIdentity: e,
                  additionalHeaders: { ...(0, ey.Ac)("codex"), "ChatGPT-Account-ID": e.accountId },
                  signal: a,
                })
              }),
              (y[14] = e),
              (y[15] = m))
            : (m = y[15]),
            y[16] !== p || y[17] !== E || y[18] !== m
              ? ((g = {
                  queryKey: p,
                  enabled: E,
                  queryFn: m,
                  staleTime: eA.D.FIVE_MINUTES,
                  retry: !1,
                  refetchOnWindowFocus: "always",
                }),
                (y[16] = p),
                (y[17] = E),
                (y[18] = m),
                (y[19] = g))
              : (g = y[19]))
          let L = (0, l.I)(g),
            z = L.isError || L.data?.catalog_lookup_failed === !0,
            P = new Map()
          for (let t of D ? (q.data ?? []) : []) {
            let a = (0, eh.$)(t.connector_id)
            if (
              j.has(t.connector_id) ||
              j.has(a) ||
              "connector_openai_orbit_voice" === a ||
              !(0, eh.r)(t, a) ||
              null != t.unavailable_reason ||
              "DISABLED_BY_ADMIN" === t.connector_status ||
              t.owners.some((t) => "WORKSPACE" === t.type && t.id === e.accountId) ||
              !t.owners.some((t) => "USER" === t.type && (t.id === k || t.id === e.userId))
            )
              continue
            let n = t.connector_name || t.name,
              r = (0, eb.wB)(t, n, w.formatMessage(ev.$.accountIdentityFallback), void 0),
              s = (0, eb.Dr)(t, n, void 0),
              l = s && s !== r ? `${s} (${r})` : r
            P.set(t.id, {
              workspaceOwned: !1,
              linkSharingBlocked: t.link_sharing_blocked,
              linkId: t.id,
              connectorId: a,
              connectorName: n,
              catalogAppId: a,
              accountLabel: l,
            })
          }
          for (let e of (y[20] !== L.data?.choices || y[21] !== L.isError
            ? ((f = L.isError ? [] : (L.data?.choices ?? [])),
              (y[20] = L.data?.choices),
              (y[21] = L.isError),
              (y[22] = f))
            : (f = y[22]),
          f)) {
            let t = (0, eh.$)(e.connector_id)
            j.has(e.connector_id) ||
              (null != e.catalog_app_id && j.has(e.catalog_app_id)) ||
              j.has(t) ||
              "connector_openai_orbit_voice" === t ||
              P.set(e.link_id, {
                workspaceOwned: !0,
                linkId: e.link_id,
                connectorId: t,
                connectorName: e.connector_name,
                catalogAppId: void 0 === e.catalog_app_id ? e.connector_id : e.catalog_app_id,
                accountLabel: e.name,
                description: e.description?.trim() || void 0,
              })
          }
          let U = [...P.values()],
            O = a ? U : U.filter((e) => n.has(e.linkId)),
            T = [...new Set(O.flatMap(eS))],
            F = (0, ef.E)({
              queries:
                t && null != C
                  ? T.map((t) =>
                      (0, ew.cO)(t, e.accountId, "codex", {
                        expectedIdentity: { accountId: e.accountId, userId: C },
                        exactAppId: !0,
                      }),
                    )
                  : [],
            }),
            $ = new Set(T.filter((e, t) => F[t]?.data == null)),
            W = new Set(
              T.filter((e, t) => {
                let a = F[t]?.data
                return null != a && "visible" === (0, ej.ZO)(a, j)
              }),
            ),
            K = function (e) {
              let t = e ? L : q,
                a = new Set(O.filter((t) => t.workspaceOwned === e).map(eM)),
                n = F.filter((e, t) => a.has(T[t])),
                r = n.filter(e_)
              return {
                isPending: ((!e || R) && t.isPending) || n.some(eI),
                isError: (e ? R && z : q.isError) || r.length > 0,
                refetch: async () => {
                  await Promise.all([t.refetch(), ...r.map(eN)])
                },
              }
            }
          y[23] !== K ? ((h = K(!0)), (y[23] = K), (y[24] = h)) : (h = y[24])
          let V = h
          y[25] !== S || y[26] !== _ || y[27] !== D || y[28] !== K
            ? ((x = D
                ? K(!1)
                : {
                    isPending: _ && (S.isPending || S.isFetching),
                    isError: _ && S.isError,
                    refetch: async () => {
                      await S.refetch()
                    },
                  }),
              (y[25] = S),
              (y[26] = _),
              (y[27] = D),
              (y[28] = K),
              (y[29] = x))
            : (x = y[29])
          let H = x,
            Q = V.isPending || H.isPending,
            Z = V.isError || H.isError,
            Y =
              n.size > 0 &&
              ((I && (H.isPending || H.isError)) ||
                (N && (L.isPending || L.isError)) ||
                O.some(
                  (e) =>
                    n.has(e.linkId) &&
                    null != e.catalogAppId &&
                    ($.has(e.catalogAppId) || (e.workspaceOwned && z && !W.has(e.catalogAppId))),
                )),
            G = O.filter((e) => null == e.catalogAppId || W.has(e.catalogAppId))
          return (
            y[30] !== Z || y[31] !== Q
              ? ((b = { isPending: Q, isError: Z }), (y[30] = Z), (y[31] = Q), (y[32] = b))
              : (b = y[32]),
            y[33] !== H || y[34] !== D || y[35] !== Y || y[36] !== G || y[37] !== b || y[38] !== V
              ? ((v = {
                  choicesUnresolved: Y,
                  connections: G,
                  workspace: V,
                  personal: H,
                  personalSharingAllowed: D,
                  query: b,
                }),
                (y[33] = H),
                (y[34] = D),
                (y[35] = Y),
                (y[36] = G),
                (y[37] = b),
                (y[38] = V),
                (y[39] = v))
              : (v = y[39]),
            v
          )
        })(e5, te, "connections" === tc, tw)
      e2[20] !== tw
        ? ((E = (e) => {
            let { linkId: t, workspaceOwned: a, linkSharingBlocked: n, accountLabel: r, connectorName: s } = e,
              l = tw.get(t)
            return n || null == l || a !== ("workspace" === l)
              ? []
              : [{ linkId: t, access: l, name: a || s === r ? r : `${s} (${r})` }]
          }),
          (e2[20] = tw),
          (e2[21] = E))
        : (E = e2[21])
      let tk = tC.connections.flatMap(E),
        [tA, tN] = (0, c.useState)(!1)
      if (!te) return null
      let tI = "instructions" !== tc || tl ? tc : null,
        t_ = "connections" === tI ? "plugins" : tI,
        tM = null != tI,
        tS = "instructions" === tI,
        tD = "plugins" === tI || "connections" === tI
      e2[22] !== e9 || e2[23] !== tI
        ? ((L =
            "connections" === tI
              ? e9.formatMessage({
                  id: "orbit.additionalCreation.searchConnectors",
                  defaultMessage: "Search connectors\u2026",
                })
              : e9.formatMessage({
                  id: "sharedDot.profile.pluginSearchPlaceholder",
                  defaultMessage: "Search plugins\u2026",
                })),
          (e2[22] = e9),
          (e2[23] = tI),
          (e2[24] = L))
        : (L = e2[24])
      let tq = L
      e2[25] !== tc
        ? ((z = function (e) {
            if (e === tc) return
            let t = tb.current
            if (null != t) {
              let e = t.offsetHeight
              ;((t.style.transitionProperty = "none"), (t.style.height = `${e}px`))
            }
            ;(tx(""), td(e))
          }),
          (e2[25] = tc),
          (e2[26] = z))
        : (z = e2[26])
      let tR = z
      e2[27] !== t_ || e2[28] !== tR
        ? ((P = function () {
            ;(ty(t_), tR(null))
          }),
          (e2[27] = t_),
          (e2[28] = tR),
          (e2[29] = P))
        : (P = e2[29])
      let tE = P
      e2[30] === Symbol.for("react.memo_cache_sentinel")
        ? ((U = function (e) {
            ti((t) => ({ ...t, ...e }))
          }),
          (e2[30] = U))
        : (U = e2[30])
      let tL = U
      e2[31] === Symbol.for("react.memo_cache_sentinel")
        ? ((O = (0, n.jsx)(u.A, { id: "orbit.customInstructions.title", defaultMessage: "Custom instructions" })),
          (e2[31] = O))
        : (O = e2[31])
      let tz = O
      e2[32] === Symbol.for("react.memo_cache_sentinel")
        ? ((T = (0, n.jsx)(u.A, { id: "sharedDot.profile.plugins", defaultMessage: "Plugins" })), (e2[32] = T))
        : (T = e2[32])
      let tP = T
      e2[33] === Symbol.for("react.memo_cache_sentinel")
        ? ((F = (0, n.jsx)(u.A, { id: "orbit.additionalCreation.access", defaultMessage: "Access" })), (e2[33] = F))
        : (F = e2[33])
      let tU = F
      e2[34] === Symbol.for("react.memo_cache_sentinel")
        ? (($ = (0, n.jsx)(u.A, {
            id: "multiDotSidebar.createDot",
            defaultMessage: "Create {dot}",
            values: { dot: "dot" },
          })),
          (e2[34] = $))
        : ($ = e2[34])
      let tO = $
      e2[35] !== tU || e2[36] !== tz || e2[37] !== tP
        ? ((W = { instructions: tz, plugins: tP, access: tU }),
          (e2[35] = tU),
          (e2[36] = tz),
          (e2[37] = tP),
          (e2[38] = W))
        : (W = e2[38])
      let tT = W
      e2[39] !== e9
        ? ((K = e9.formatMessage({ id: "orbit.additionalCreation.avatar", defaultMessage: "Choose an avatar" })),
          (e2[39] = e9),
          (e2[40] = K))
        : (K = e2[40])
      let tF = K,
        tB = (0, N.Up)(to.instructions),
        t$ = tl && tB > 35e3,
        tW = ((!tM || tS) && t$) || (!tM && tC.choicesUnresolved),
        tK = tk.length,
        tV = to.connectionRequests?.length ?? 0,
        tH = tk.filter(eP).length,
        tQ = tk.filter(ez).length
      e2[41] !== tC.query.isError ||
      e2[42] !== tC.query.isPending ||
      e2[43] !== to.plugins ||
      e2[44] !== tV ||
      e2[45] !== tK ||
      e2[46] !== tH ||
      e2[47] !== tQ
        ? ((V = function () {
            return tC.query.isError
              ? (0, n.jsx)(u.A, {
                  id: "sharedDot.creation.retryAccounts",
                  defaultMessage: "Couldn\u2019t load your connections. Retry",
                })
              : tC.query.isPending
                ? (0, n.jsx)(u.A, {
                    id: "sharedDot.profile.linkSharing.loadingAccounts",
                    defaultMessage: "Loading your connections\u2026",
                  })
                : 0 === tK && (to.plugins.length > 0 || tV > 0)
                  ? null
                  : tH > 0
                    ? (0, n.jsx)(u.A, {
                        id: "sharedDot.creation.connectionsSummary",
                        defaultMessage:
                          "{workspace} workspace \xb7 {personal} personal{writeCount, plural, =0 {} one { \xb7 # with write access} other { \xb7 # with write access}}",
                        values: { workspace: tH, personal: tK - tH, writeCount: tQ },
                      })
                    : tQ > 0
                      ? (0, n.jsx)(u.A, {
                          id: "orbit.additionalCreation.selectedConnectorsWithWriteAccess",
                          defaultMessage:
                            "{count, plural, one {# connector selected} other {# connectors selected}} \xb7 {writeCount} with write access",
                          values: { count: tK, writeCount: tQ },
                        })
                      : (0, n.jsx)(u.A, {
                          id: "orbit.additionalCreation.connectorSummary",
                          defaultMessage:
                            "{count, plural, =0 {Choose plugins and connectors} one {# connector selected} other {# connectors selected}}",
                          values: { count: tK },
                        })
          }),
          (e2[41] = tC.query.isError),
          (e2[42] = tC.query.isPending),
          (e2[43] = to.plugins),
          (e2[44] = tV),
          (e2[45] = tK),
          (e2[46] = tH),
          (e2[47] = tQ),
          (e2[48] = V))
        : (V = e2[48])
      let tZ = V
      if (tA && "string" != typeof to.avatar) {
        let e, t, a
        return (
          e2[49] !== tL ? ((e = (e, t) => tL({ avatar: e, name: t })), (e2[49] = tL), (e2[50] = e)) : (e = e2[50]),
          e2[51] !== tN ? ((t = () => tN(!1)), (e2[51] = tN), (e2[52] = t)) : (t = e2[52]),
          e2[53] !== to.avatar || e2[54] !== to.name || e2[55] !== e || e2[56] !== t
            ? ((a = (0, n.jsx)(eq, { avatar: to.avatar, name: to.name, onChange: e, onClose: t })),
              (e2[53] = to.avatar),
              (e2[54] = to.name),
              (e2[55] = e),
              (e2[56] = t),
              (e2[57] = a))
            : (a = e2[57]),
          a
        )
      }
      ;(e2[58] !== to.avatar || e2[59] !== tN
        ? ((H = "string" == typeof to.avatar ? void 0 : () => tN(!0)),
          (e2[58] = to.avatar),
          (e2[59] = tN),
          (e2[60] = H))
        : (H = e2[60]),
        e2[61] !== to.avatar
          ? ((Q =
              null != to.avatar && "string" != typeof to.avatar
                ? (0, n.jsx)("img", { className: "size-16 object-contain", src: to.avatar.previewSrc, alt: "" })
                : (0, n.jsx)(j.Xm, { className: "size-16", avatar: to.avatar })),
            (e2[61] = to.avatar),
            (e2[62] = Q))
          : (Q = e2[62]),
        e2[63] === Symbol.for("react.memo_cache_sentinel")
          ? ((Z = (0, n.jsx)(k.I, { variant: "hero" })), (e2[63] = Z))
          : (Z = e2[63]),
        e2[64] !== tF || e2[65] !== H || e2[66] !== Q
          ? ((G = (0, n.jsxs)(p.$, {
              type: "button",
              color: "ghostTertiary",
              size: "inline",
              className: "relative",
              "aria-label": tF,
              onClick: H,
              children: [Q, Z],
            })),
            (e2[64] = tF),
            (e2[65] = H),
            (e2[66] = Q),
            (e2[67] = G))
          : (G = e2[67]))
      let tY = G,
        tG = !tM
      ;(e2[68] !== tE || e2[69] !== tM
        ? ((J = {
            "aria-describedby": void 0,
            onOpenAutoFocus: eL,
            onEscapeKeyDown: (e) => {
              tM && (e.preventDefault(), tE())
            },
          }),
          (e2[68] = tE),
          (e2[69] = tM),
          (e2[70] = J))
        : (J = e2[70]),
        e2[71] !== e6
          ? ((ee = (e) => {
              e || e6()
            }),
            (e2[71] = e6),
            (e2[72] = ee))
          : (ee = e2[72]))
      let tX = tS && "h-160",
        tJ = tD && "h-[38rem]"
      e2[73] !== tX || e2[74] !== tJ
        ? ((et = (0, o.A)(
            "min-h-0 [interpolate-size:allow-keywords] motion-safe:transition-[height] motion-safe:duration-250 motion-safe:ease-spring-snappy",
            tX,
            tJ,
          )),
          (e2[73] = tX),
          (e2[74] = tJ),
          (e2[75] = et))
        : (et = e2[75])
      let t0 = tM ? "flex min-h-14 shrink-0 items-center gap-3 ps-6 pe-14" : "sr-only"
      e2[76] !== tE || e2[77] !== tM || e2[78] !== e9
        ? ((en =
            tM &&
            (0, n.jsx)(p.$, {
              color: "ghost",
              size: "icon",
              "aria-label": e9.formatMessage({ id: "orbit.additionalCreation.back", defaultMessage: "Back" }),
              onClick: tE,
              children: (0, n.jsx)(h.tOb, {}),
            })),
          (e2[76] = tE),
          (e2[77] = tM),
          (e2[78] = e9),
          (e2[79] = en))
        : (en = e2[79])
      let t1 = null == t_ ? tO : tT[t_]
      ;(e2[80] !== t1 || e2[81] !== ta
        ? ((er = (0, n.jsx)(m.L3, {
            className: "text-form-title",
            children: (0, n.jsx)("span", { id: ta, children: t1 }),
          })),
          (e2[80] = t1),
          (e2[81] = ta),
          (e2[82] = er))
        : (er = e2[82]),
        e2[83] !== t0 || e2[84] !== en || e2[85] !== er
          ? ((es = (0, n.jsxs)("div", { className: t0, children: [en, er] })),
            (e2[83] = t0),
            (e2[84] = en),
            (e2[85] = er),
            (e2[86] = es))
          : (es = e2[86]),
        e2[87] !== tt ||
        e2[88] !== tD ||
        e2[89] !== th ||
        e2[90] !== tq ||
        e2[91] !== tR ||
        e2[92] !== ta ||
        e2[93] !== tI
          ? ((el =
              tD &&
              (0, n.jsxs)("div", {
                className: "shrink-0 px-6 pt-2 pb-3",
                children: [
                  (0, n.jsx)(b.s, {
                    id: `${tt}-search`,
                    className: "mb-3",
                    inputRole: "searchbox",
                    label: tq,
                    placeholder: tq,
                    searchQuery: th,
                    onSearchQueryChange: tx,
                  }),
                  (0, n.jsx)(y.t, {
                    variant: "inset",
                    fill: !0,
                    ariaLabelledBy: ta,
                    selectedKey: tI,
                    onSelect: tR,
                    tabs: [
                      {
                        key: "plugins",
                        panelId: `${tt}-plugins`,
                        name: (0, n.jsx)(u.A, {
                          id: "orbit.additionalCreation.availablePlugins",
                          defaultMessage: "Available plugins",
                        }),
                      },
                      {
                        key: "connections",
                        panelId: `${tt}-connections`,
                        name: (0, n.jsx)(u.A, {
                          id: "orbit.additionalCreation.yourConnectors",
                          defaultMessage: "Your connectors",
                        }),
                      },
                    ],
                  }),
                ],
              })),
            (e2[87] = tt),
            (e2[88] = tD),
            (e2[89] = th),
            (e2[90] = tq),
            (e2[91] = tR),
            (e2[92] = ta),
            (e2[93] = tI),
            (e2[94] = el))
          : (el = e2[94]))
      let t2 = tD ? tI : null,
        t5 = tD ? "tabpanel" : void 0,
        t3 = tD ? `${tt}-${tI}` : void 0,
        t4 = tD ? `${tt}-${tI}-tab` : void 0,
        t7 = tD && "[scrollbar-gutter:stable]",
        t6 = tM ? "px-6" : "gap-1 px-2"
      ;(e2[95] !== t7 || e2[96] !== t6
        ? ((eo = (0, o.A)("flex min-h-0 flex-1 flex-col overflow-y-auto pb-3", t7, t6)),
          (e2[95] = t7),
          (e2[96] = t6),
          (e2[97] = eo))
        : (eo = e2[97]),
        e2[98] !== to.instructions ||
        e2[99] !== tL ||
        e2[100] !== tS ||
        e2[101] !== tn ||
        e2[102] !== t$ ||
        e2[103] !== e9 ||
        e2[104] !== tf ||
        e2[105] !== ta ||
        e2[106] !== tr
          ? ((ei =
              tS &&
              (0, n.jsxs)("div", {
                className: "flex min-h-0 flex-1 flex-col gap-2 px-2 pt-6",
                children: [
                  (0, n.jsx)(w.TM, {
                    variant: "borderless",
                    autoFocus: !0,
                    "aria-labelledby": ta,
                    "aria-describedby": (0, o.A)(tn, tf && tr),
                    "aria-invalid": t$ || void 0,
                    placeholder: e9.formatMessage(
                      {
                        id: "orbit.additionalCreation.instructionsPlaceholder",
                        defaultMessage: "What should this {dot} know? How would you like it to help?",
                      },
                      { dot: "dot" },
                    ),
                    value: to.instructions,
                    onChange: (e) => tL({ instructions: e.target.value }),
                  }),
                  tf && (0, n.jsx)(I.H, { id: tr }),
                ],
              })),
            (e2[98] = to.instructions),
            (e2[99] = tL),
            (e2[100] = tS),
            (e2[101] = tn),
            (e2[102] = t$),
            (e2[103] = e9),
            (e2[104] = tf),
            (e2[105] = ta),
            (e2[106] = tr),
            (e2[107] = ei))
          : (ei = e2[107]),
        e2[108] !== to || e2[109] !== tL || e2[110] !== e5 || e2[111] !== tI
          ? ((ec = "access" === tI && (0, n.jsx)(X, { draft: to, identity: e5, onChange: tL })),
            (e2[108] = to),
            (e2[109] = tL),
            (e2[110] = e5),
            (e2[111] = tI),
            (e2[112] = ec))
          : (ec = e2[112]),
        e2[113] !== e8 || e2[114] !== to.plugins || e2[115] !== tL || e2[116] !== th || e2[117] !== tI
          ? ((eu =
              "plugins" === tI &&
              (0, n.jsx)(ea, { search: th, accountId: e8, selected: to.plugins, onChange: (e) => tL({ plugins: e }) })),
            (e2[113] = e8),
            (e2[114] = to.plugins),
            (e2[115] = tL),
            (e2[116] = th),
            (e2[117] = tI),
            (e2[118] = eu))
          : (eu = e2[118]),
        e2[119] !== e8 ||
        e2[120] !== tC ||
        e2[121] !== tw ||
        e2[122] !== to.connectionRequests ||
        e2[123] !== tL ||
        e2[124] !== th ||
        e2[125] !== tI
          ? ((ep =
              "connections" === tI &&
              (0, n.jsx)(ed, {
                search: th,
                accountId: e8,
                accounts: tC,
                choices: tw,
                requests: to.connectionRequests ?? [],
                onRequestsChange: (e) => tL({ connectionRequests: e }),
                onChange: (e, t) => {
                  let a = new Map(tw)
                  ;(null == t ? a.delete(e) : a.set(e, t), tj(a))
                },
              })),
            (e2[119] = e8),
            (e2[120] = tC),
            (e2[121] = tw),
            (e2[122] = to.connectionRequests),
            (e2[123] = tL),
            (e2[124] = th),
            (e2[125] = tI),
            (e2[126] = ep))
          : (ep = e2[126]),
        e2[127] !== tU ||
        e2[128] !== tC.query.isError ||
        e2[129] !== tY ||
        e2[130] !== tF ||
        e2[131] !== to ||
        e2[132] !== tL ||
        e2[133] !== tM ||
        e2[134] !== tt ||
        e2[135] !== tl ||
        e2[136] !== tz ||
        e2[137] !== e9 ||
        e2[138] !== tP ||
        e2[139] !== tZ ||
        e2[140] !== tV ||
        e2[141] !== tv ||
        e2[142] !== tK ||
        e2[143] !== tN ||
        e2[144] !== tR ||
        e2[145] !== tA
          ? ((em =
              !tM &&
              (0, n.jsxs)(n.Fragment, {
                children: [
                  (0, n.jsxs)("div", {
                    className: "flex shrink-0 flex-col items-center gap-3 pt-8 pb-4",
                    children: [
                      "string" == typeof to.avatar
                        ? (0, n.jsxs)(v.AM, {
                            open: tA,
                            onOpenChange: tN,
                            children: [
                              (0, n.jsx)(v.Wv, { asChild: !0, children: tY }),
                              (0, n.jsx)(v.hl, {
                                align: "center",
                                size: "large",
                                "aria-label": tF,
                                children: (0, n.jsx)(A.Z, {
                                  className: "grid-cols-6 gap-1 md:grid-cols-6",
                                  compact: !0,
                                  selected: to.avatar,
                                  onChange: (e) => {
                                    ;(tL({ avatar: e }), tN(!1))
                                  },
                                }),
                              }),
                            ],
                          })
                        : tY,
                      (0, n.jsx)(w.pd, {
                        form: tt,
                        variant: "inline",
                        autoSize: !0,
                        spellCheck: !1,
                        maxLength: 24,
                        "aria-label": e9.formatMessage(
                          { id: "orbit.additionalCreation.name", defaultMessage: "Name your {dot}" },
                          { dot: "dot" },
                        ),
                        placeholder: "Dot",
                        value: to.name,
                        onChange: (e) => tL({ name: e.target.value }),
                      }),
                    ],
                  }),
                  tl &&
                    (0, n.jsx)(eO, {
                      icon: (0, n.jsx)(f.I, { asset: s }),
                      label: tz,
                      description:
                        to.instructions.trim() ||
                        (0, n.jsx)(u.A, {
                          id: "orbit.additionalCreation.instructionsHint",
                          defaultMessage: "Tell your {dot} how to help",
                          values: { dot: "dot" },
                        }),
                      restoreFocus: "instructions" === tv,
                      onClick: () => tR("instructions"),
                    }),
                  (0, n.jsx)(eO, {
                    icon: (0, n.jsx)(h.Dli, {}),
                    label: tP,
                    description: (0, n.jsxs)(n.Fragment, {
                      children: [
                        to.plugins.length > 0 &&
                          (0, n.jsx)("span", {
                            className: "block",
                            children: (0, n.jsx)(u.A, {
                              id: "orbit.additionalCreation.selectedPlugins",
                              defaultMessage: "{count, plural, one {# plugin selected} other {# plugins selected}}",
                              values: { count: to.plugins.length },
                            }),
                          }),
                        tZ(),
                        tV > 0 &&
                          (0, n.jsx)("span", {
                            className: "block",
                            children: (0, n.jsx)(u.A, {
                              id: "sharedDot.creation.requestsSummary",
                              defaultMessage:
                                "{count, plural, one {# connection request to send after creation} other {# connection requests to send after creation}}",
                              values: { count: tV },
                            }),
                          }),
                      ],
                    }),
                    restoreFocus: "plugins" === tv,
                    onClick: () => tR(tC.query.isError || tV > 0 ? "connections" : "plugins"),
                  }),
                  (0, n.jsx)(eO, {
                    icon: (0, n.jsx)(h.pYv, {}),
                    label: tU,
                    description: (0, n.jsx)(Y, { draft: to }),
                    restoreFocus: "access" === tv,
                    onClick: () => tR("access"),
                  }),
                  tK > 0 &&
                    to.recipients.length > 0 &&
                    (0, n.jsx)("div", {
                      className: "mx-4",
                      children: (0, n.jsx)("button", {
                        type: "button",
                        className:
                          "inline-flex cursor-interaction items-center gap-1 rounded-sm text-sm text-default hover:underline focus-visible:ring-2 focus-visible:ring-ring",
                        onClick: () => tR("connections"),
                        children: (0, n.jsx)(u.A, {
                          id: "sharedDot.sharing.reviewConnections",
                          defaultMessage: "Review connections",
                        }),
                      }),
                    }),
                ],
              })),
            (e2[127] = tU),
            (e2[128] = tC.query.isError),
            (e2[129] = tY),
            (e2[130] = tF),
            (e2[131] = to),
            (e2[132] = tL),
            (e2[133] = tM),
            (e2[134] = tt),
            (e2[135] = tl),
            (e2[136] = tz),
            (e2[137] = e9),
            (e2[138] = tP),
            (e2[139] = tZ),
            (e2[140] = tV),
            (e2[141] = tv),
            (e2[142] = tK),
            (e2[143] = tN),
            (e2[144] = tR),
            (e2[145] = tA),
            (e2[146] = em))
          : (em = e2[146]),
        e2[147] !== t2 ||
        e2[148] !== t5 ||
        e2[149] !== t3 ||
        e2[150] !== t4 ||
        e2[151] !== eo ||
        e2[152] !== ei ||
        e2[153] !== ec ||
        e2[154] !== eu ||
        e2[155] !== ep ||
        e2[156] !== em
          ? ((eE = (0, n.jsxs)(
              "div",
              { role: t5, id: t3, "aria-labelledby": t4, className: eo, children: [ei, ec, eu, ep, em] },
              t2,
            )),
            (e2[147] = t2),
            (e2[148] = t5),
            (e2[149] = t3),
            (e2[150] = t4),
            (e2[151] = eo),
            (e2[152] = ei),
            (e2[153] = ec),
            (e2[154] = eu),
            (e2[155] = ep),
            (e2[156] = em),
            (e2[157] = eE))
          : (eE = e2[157]),
        e2[158] !== tE ||
        e2[159] !== to ||
        e2[160] !== tM ||
        e2[161] !== tl ||
        e2[162] !== e7 ||
        e2[163] !== e4 ||
        e2[164] !== tk ||
        e2[165] !== tW
          ? ((eT = (e) => {
              ;(e.preventDefault(),
                tW ||
                  (tM
                    ? tE()
                    : e7({
                        ...to,
                        requestedScope: e4,
                        name: (0, C.oI)(to.name),
                        instructions: tl ? to.instructions.trim() : "",
                        connections: tk,
                      })))
            }),
            (e2[158] = tE),
            (e2[159] = to),
            (e2[160] = tM),
            (e2[161] = tl),
            (e2[162] = e7),
            (e2[163] = e4),
            (e2[164] = tk),
            (e2[165] = tW),
            (e2[166] = eT))
          : (eT = e2[166]))
      let t9 = !tS,
        t8 = !tS,
        ae = t$ ? "text-danger" : "text-tertiary"
      ;(e2[167] !== ae
        ? ((eF = (0, o.A)(eR, "justify-self-start text-sm tabular-nums", ae)), (e2[167] = ae), (e2[168] = eF))
        : (eF = e2[168]),
        e2[169] !== tB
          ? ((eB = (0, n.jsx)(u.A, {
              id: "orbit.additionalCreation.instructionsCharacterCount",
              defaultMessage: "{count, number} / {limit, number}",
              values: { count: tB, limit: 35e3 },
            })),
            (e2[169] = tB),
            (e2[170] = eB))
          : (eB = e2[170]),
        e2[171] !== tn || e2[172] !== t9 || e2[173] !== t8 || e2[174] !== eF || e2[175] !== eB
          ? ((e$ = (0, n.jsx)("span", { id: tn, inert: t9, "aria-hidden": t8, className: eF, children: eB })),
            (e2[171] = tn),
            (e2[172] = t9),
            (e2[173] = t8),
            (e2[174] = eF),
            (e2[175] = eB),
            (e2[176] = e$))
          : (e$ = e2[176]),
        e2[177] === Symbol.for("react.memo_cache_sentinel")
          ? ((eW = (0, o.A)(eR, "justify-self-end")), (e2[177] = eW))
          : (eW = e2[177]),
        e2[178] === Symbol.for("react.memo_cache_sentinel")
          ? ((eK = (0, n.jsx)(u.A, { id: "orbit.additionalCreation.cancel", defaultMessage: "Cancel" })),
            (e2[178] = eK))
          : (eK = e2[178]),
        e2[179] !== tM || e2[180] !== e6
          ? ((eV = (0, n.jsx)(p.$, {
              color: "secondary",
              type: "button",
              inert: tM,
              "aria-hidden": tM,
              className: eW,
              onClick: e6,
              children: eK,
            })),
            (e2[179] = tM),
            (e2[180] = e6),
            (e2[181] = eV))
          : (eV = e2[181]),
        e2[182] !== tO || e2[183] !== tM
          ? ((eH = (0, n.jsx)("span", { "aria-hidden": tM, className: eR, children: tO })),
            (e2[182] = tO),
            (e2[183] = tM),
            (e2[184] = eH))
          : (eH = e2[184]))
      let at = !tM
      return (
        e2[185] === Symbol.for("react.memo_cache_sentinel")
          ? ((eQ = (0, n.jsx)(u.A, { id: "orbit.additionalCreation.done", defaultMessage: "Done" })), (e2[185] = eQ))
          : (eQ = e2[185]),
        e2[186] !== at
          ? ((eZ = (0, n.jsx)("span", { "aria-hidden": at, className: eR, children: eQ })),
            (e2[186] = at),
            (e2[187] = eZ))
          : (eZ = e2[187]),
        e2[188] !== eH || e2[189] !== eZ
          ? ((eY = (0, n.jsxs)("span", { className: "grid text-center", children: [eH, eZ] })),
            (e2[188] = eH),
            (e2[189] = eZ),
            (e2[190] = eY))
          : (eY = e2[190]),
        e2[191] !== tW || e2[192] !== eY
          ? ((eG = (0, n.jsx)(p.$, { color: "primary", type: "submit", disabled: tW, children: eY })),
            (e2[191] = tW),
            (e2[192] = eY),
            (e2[193] = eG))
          : (eG = e2[193]),
        e2[194] !== e$ || e2[195] !== eV || e2[196] !== eG
          ? ((eX = (0, n.jsxs)(g.Es, {
              expandSingleButton: !1,
              className: "grid grid-cols-[minmax(0,1fr)_auto]",
              children: [e$, eV, eG],
            })),
            (e2[194] = e$),
            (e2[195] = eV),
            (e2[196] = eG),
            (e2[197] = eX))
          : (eX = e2[197]),
        e2[198] !== tt || e2[199] !== eT || e2[200] !== eX
          ? ((eJ = (0, n.jsx)("form", { id: tt, className: "shrink-0 px-6 pb-5", onSubmit: eT, children: eX })),
            (e2[198] = tt),
            (e2[199] = eT),
            (e2[200] = eX),
            (e2[201] = eJ))
          : (eJ = e2[201]),
        e2[202] !== et || e2[203] !== es || e2[204] !== el || e2[205] !== eE || e2[206] !== eJ
          ? ((e0 = (0, n.jsxs)(g.R4, {
              ref: tb,
              size: "scrollable",
              variant: "chatgpt",
              className: et,
              children: [es, el, eE, eJ],
            })),
            (e2[202] = et),
            (e2[203] = es),
            (e2[204] = el),
            (e2[205] = eE),
            (e2[206] = eJ),
            (e2[207] = e0))
          : (e0 = e2[207]),
        e2[208] !== tG || e2[209] !== J || e2[210] !== ee || e2[211] !== e0
          ? ((e1 = (0, n.jsx)(m.lG, {
              open: !0,
              variant: "chatgpt",
              widthHint: 480,
              animateHeight: !1,
              contentOverflow: "visible",
              showDialogClose: tG,
              contentProps: J,
              onOpenChange: ee,
              children: e0,
            })),
            (e2[208] = tG),
            (e2[209] = J),
            (e2[210] = ee),
            (e2[211] = e0),
            (e2[212] = e1))
          : (e1 = e2[212]),
        e1
      )
    }
    function eL(e) {
      e.currentTarget instanceof HTMLElement && (e.preventDefault(), e.currentTarget.focus({ preventScroll: !0 }))
    }
    function ez(e) {
      return "read_write" === e.access
    }
    function eP(e) {
      return "workspace" === e.access
    }
    function eU(e) {
      let { linkId: t, access: a } = e
      return [t, a]
    }
    function eO(e) {
      let t,
        a,
        s,
        l,
        o = (0, r.c)(11),
        { icon: i, label: c, description: d, restoreFocus: u, onClick: p } = e,
        m = u ? eT : void 0
      return (
        o[0] !== i
          ? ((t = (0, n.jsx)("span", {
              className: "flex size-8 items-center justify-center rounded-md bg-secondary-soft",
              children: i,
            })),
            (o[0] = i),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== d
          ? ((a = (0, n.jsx)("span", { className: "block truncate", children: d })), (o[2] = d), (o[3] = a))
          : (a = o[3]),
        o[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, n.jsx)(h.uM3, { className: "text-tertiary" })), (o[4] = s))
          : (s = o[4]),
        o[5] !== c || o[6] !== p || o[7] !== m || o[8] !== t || o[9] !== a
          ? ((l = (0, n.jsx)("div", {
              className: "shrink-0 overflow-hidden rounded-lg",
              children: (0, n.jsx)(_.kG, {
                ref: m,
                edgeRounding: "surface",
                icon: t,
                label: c,
                description: a,
                trailing: s,
                onClick: p,
              }),
            })),
            (o[5] = c),
            (o[6] = p),
            (o[7] = m),
            (o[8] = t),
            (o[9] = a),
            (o[10] = l))
          : (l = o[10]),
        l
      )
    }
    function eT(e) {
      e?.focus({ preventScroll: !0 })
    }
  },
  z8vb(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      l = a("fo2r"),
      o = a("bVeK"),
      i = a("MVXB")
    a.d(
      t,
      {},
      {
        I: function (e) {
          let t,
            a,
            c,
            d = (0, r.c)(6),
            { identity: u, variant: p } = e,
            m = (0, l._U)(i.Vo, u ?? "orbit-draft"),
            g = null != u && !m && "opacity-0",
            f =
              "hero" === (void 0 === p ? "profile" : p)
                ? "right-0 bottom-0 size-7 text-default"
                : "-top-1 -right-1 size-5 text-codex-description"
          return (
            d[0] !== g || d[1] !== f
              ? ((t = (0, s.A)(
                  "pointer-events-none absolute flex items-center justify-center rounded-full border border-default bg-surface shadow-sm group-hover/avatar:opacity-100 group-focus-visible/avatar:opacity-100",
                  g,
                  f,
                )),
                (d[0] = g),
                (d[1] = f),
                (d[2] = t))
              : (t = d[2]),
            d[3] === Symbol.for("react.memo_cache_sentinel") ? ((a = (0, n.jsx)(o.Npl, {})), (d[3] = a)) : (a = d[3]),
            d[4] !== t ? ((c = (0, n.jsx)("span", { className: t, children: a })), (d[4] = t), (d[5] = c)) : (c = d[5]),
            c
          )
        },
      },
    )
  },
  MVXB(e, t, a) {
    var n = a("SZCv"),
      r = a.n(n),
      s = a("fo2r"),
      l = a("H5Qk"),
      o = a("Biv6"),
      i = a("PiU7"),
      c = a("m22M"),
      d = a("OWtl"),
      u = a("Nwp9"),
      p = a("McR2"),
      m = a("q3j5"),
      g = a("TYK1"),
      f = a("TMjP"),
      h = a("ho8L")
    let x = (0, l.zR)({
        id: "restricted.aeonAppearancePicker.createPetPrompt",
        defaultMessage: "Make a pet avatar for yourself based on something you know about me",
      }),
      b = (0, u.m3)("has-opened-dot-appearance-editor", !1),
      v = (0, s.i1)(d.u, (e, { get: t }) => {
        if ("orbit-draft" === e || t(b)) return !1
        let a = t(h.fR, { hostId: t(o.qX, e), threadId: e })
        if (void 0 === a) return !1
        let n = t(g.cloudAeonByThreadId$, e, { enabled: a }).data
        if (a && null == n) return !1
        let s = n?.display_name ?? t(c.NE, e)
        if (null == s || !(0, m.x)(s) || null != t(f.T, e)) return !1
        let l = t(p.UC, e)
        if (null != l) return r()(l.state, (0, i.gV)("gray"))
        let d = n?.avatar_id ?? n?.avatar
        return (
          (null == d || "default" === d) &&
          (n?.avatar_type == null ||
            "image" === n.avatar_type ||
            ("default" === n.avatar_type && (n.avatar_manifest?.tint ?? "gray") === "gray"))
        )
      })
    a.d(t, {}, { ND: x, Vo: v, s_: b })
  },
  NAxy(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("H5Qk"),
      l = a("VsZQ"),
      o = a("avF5"),
      i = a("bmdO"),
      c = a("jTFC")
    let d = (0, s.YK)({
      sunglasses: {
        id: "restricted.aeonAppearancePicker.avatar.sunglasses",
        defaultMessage: "Use the sunglasses avatar",
      },
      "bow-tie": { id: "restricted.aeonAppearancePicker.avatar.bow-tie", defaultMessage: "Use the bow tie avatar" },
      "balancing-ball": {
        id: "restricted.aeonAppearancePicker.avatar.balancing-ball",
        defaultMessage: "Use the blossom avatar",
      },
      cowboy: { id: "restricted.aeonAppearancePicker.avatar.cowboy", defaultMessage: "Use the cowboy hat avatar" },
      beanie: { id: "restricted.aeonAppearancePicker.avatar.beanie", defaultMessage: "Use the beanie avatar" },
      mustache: { id: "restricted.aeonAppearancePicker.avatar.mustache", defaultMessage: "Use the red avatar" },
      pirate: { id: "restricted.aeonAppearancePicker.avatar.pirate", defaultMessage: "Use the pirate avatar" },
      feather: { id: "restricted.aeonAppearancePicker.avatar.feather", defaultMessage: "Use the feather avatar" },
      monocle: { id: "restricted.aeonAppearancePicker.avatar.monocle", defaultMessage: "Use the monocle avatar" },
      "party-hat": {
        id: "restricted.aeonAppearancePicker.avatar.party-hat",
        defaultMessage: "Use the triangle avatar",
      },
      bowler: { id: "restricted.aeonAppearancePicker.avatar.bowler", defaultMessage: "Use the bowler hat avatar" },
      headphones: { id: "restricted.aeonAppearancePicker.avatar.headphones", defaultMessage: "Use the blob avatar" },
    })
    a.d(
      t,
      {},
      {
        Z: function (e) {
          let t,
            a,
            s,
            u = (0, r.c)(14),
            { className: p, selected: m, onChange: g, compact: f, disabled: h, legacy: x } = e,
            b = void 0 !== f && f,
            v = void 0 !== h && h,
            y = void 0 !== x && x,
            w = (0, l.A)()
          ;(u[0] !== w
            ? ((t = w.formatMessage(
                {
                  id: "restricted.aeonAppearancePicker.avatarGroup.productName.dot",
                  defaultMessage: "Your {productName}\u2019s avatar",
                },
                { productName: "dot" },
              )),
              (u[0] = w),
              (u[1] = t))
            : (t = u[1]),
            u[2] !== b || u[3] !== w || u[4] !== y
              ? ((a = i.ID.map((e, t) => ({
                  id: e,
                  icon: (0, n.jsx)(c.Xm, { className: b ? "size-full p-1" : "size-full", avatar: e }),
                  label: y
                    ? w.formatMessage(
                        { id: "restricted.aeonAppearancePicker.legacyAvatar", defaultMessage: "Use avatar {number}" },
                        { number: t + 1 },
                      )
                    : w.formatMessage(d[e]),
                }))),
                (u[2] = b),
                (u[3] = w),
                (u[4] = y),
                (u[5] = a))
              : (a = u[5]))
          let j = "pet" === m ? null : m
          return (
            u[6] !== p || u[7] !== b || u[8] !== v || u[9] !== g || u[10] !== t || u[11] !== a || u[12] !== j
              ? ((s = (0, n.jsx)(o.f, {
                  className: p,
                  "aria-label": t,
                  variant: "artwork",
                  fillArtwork: b,
                  disabled: v,
                  options: a,
                  selectedId: j,
                  onChange: g,
                })),
                (u[6] = p),
                (u[7] = b),
                (u[8] = v),
                (u[9] = g),
                (u[10] = t),
                (u[11] = a),
                (u[12] = j),
                (u[13] = s))
              : (s = u[13]),
            s
          )
        },
      },
    )
  },
  nhJp(e, t, a) {
    var n = a("fo2r"),
      r = a("Kwur"),
      s = a("OWtl"),
      l = a("OMIV")
    let o = new TextEncoder(),
      i = (0, n.un)(s.u, ({ get: e }) => e(l.JW, "3742526475") && e(l.JW, "534586353"))
    function c(e, t) {
      if (e.dotId !== t) throw Error("Custom instructions response does not match the selected dot")
      return e
    }
    function d(e) {
      return {
        additionalHeaders: { "ChatGPT-Account-ID": e.accountId, "x-openai-use-sheep": "1" },
        expectedIdentity: e,
        expectedErrorStatuses: [403, 404, 409, 422, 503],
        retry: !1,
      }
    }
    a.d(
      t,
      {},
      {
        AK: function (e, t, a) {
          return r.Request.safeRequest("get", "/wham/user-rules", {
            ...d(e),
            parameters: { query: { kind: "custom_instructions", dotId: t } },
            signal: a,
          }).then((e) => c(e, t))
        },
        A_: async function (e, t) {
          let a = await r.Request.safeRequest("get", "/wham/user-rules", {
            ...d(e),
            parameters: { query: { kind: "custom_instructions", workspacePresenceOnly: !0 } },
            signal: t,
          })
          return "hasWorkspaceInstructions" in a && !0 === a.hasWorkspaceInstructions
        },
        Lx: function (e, t, a, n) {
          return r.Request.safeRequest("put", "/wham/user-rules", {
            ...d(e),
            assertRequestCurrent: n,
            requestBody: { kind: "custom_instructions", dotId: t, instructions: a.text, expectedRevision: a.revision },
          }).then((e) => c(e, t))
        },
        Up: function (e) {
          return o.encode(e).byteLength
        },
        tQ: i,
      },
    )
  },
  QoeD(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("RqCy"),
      l = a("PGrW"),
      o = a("AApV"),
      i = a("ho10"),
      c = a("VsZQ"),
      d = a("Uokk"),
      u = a("SPnB"),
      p = a("MM0V"),
      m = a("ygO2"),
      g = a("fUne"),
      f = a("mUDD"),
      h = a("zLIa"),
      x = a("OWtl"),
      b = a("odCE"),
      v = a("VDGE"),
      y = a("gczs"),
      w = a("LBQ7"),
      j = a("nhrr")
    function C(e) {
      let t,
        a,
        u,
        w,
        C,
        A,
        N,
        I,
        _,
        M,
        S,
        D,
        q,
        R,
        E,
        L = (0, r.c)(118),
        { target: z, pluginId: P, pluginName: U, picker: O, onBack: T, onSavingChange: F, userId: B } = e,
        $ = (0, s.gh)(x.u),
        W = (0, c.A)(),
        K = (0, o.useId)(),
        V = (0, l.L7)((0, s.WT)(y.jO, z.accountId)),
        H = null != O
      L[0] !== P || L[1] !== H || L[2] !== z.accountId || L[3] !== z.serviceAccountId || L[4] !== B
        ? ((t = {
            accountId: z.accountId,
            dotServiceAccountId: z.serviceAccountId,
            userId: B,
            pluginId: P,
            useFreshCache: H,
          }),
          (L[0] = P),
          (L[1] = H),
          (L[2] = z.accountId),
          (L[3] = z.serviceAccountId),
          (L[4] = B),
          (L[5] = t))
        : (t = L[5])
      let { data: Q, isStale: Z, isFetchedAfterMount: Y, error: G, refetch: X, isFetching: J } = (0, s.S2)(y.XR, t),
        [ee, et] = (0, o.useState)(),
        [ea, en] = (0, o.useState)("editing"),
        er = (0, o.useRef)(null)
      !ee && Q && !G && (Y || (O && !Z)) && et(k(Q, z.serviceAccountId))
      let es = "saving" === ea,
        el = (V || !1) && null != ee && "saved" !== ea
      L[6] !== ee || L[7] !== el || L[8] !== es || L[9] !== ea
        ? ((a = el && !es && "conflict" !== ea && "" !== ee.reason.trim()),
          (L[6] = ee),
          (L[7] = el),
          (L[8] = es),
          (L[9] = ea),
          (L[10] = a))
        : (a = L[10])
      let eo = a
      L[11] !== eo || L[12] !== ee || L[13] !== F || L[14] !== P || L[15] !== $ || L[16] !== z || L[17] !== B
        ? ((u = function (e) {
            ;(e.preventDefault(),
              e.stopPropagation(),
              eo &&
                B &&
                ((er.current = er.current ?? crypto.randomUUID()),
                F?.(!0),
                en("saving"),
                (0, y.DT)($, {
                  target: z,
                  pluginId: P,
                  userId: B,
                  pending: ee.pending,
                  reason: ee.reason,
                  audience: ee.audience,
                  idempotencyKey: er.current,
                })
                  .then((e) => en(e ? "saved" : "conflict"))
                  .catch((e) => en(e instanceof v.fk && 409 === e.status ? "conflict" : "error"))
                  .finally(() => F?.(!1))))
          }),
          (L[11] = eo),
          (L[12] = ee),
          (L[13] = F),
          (L[14] = P),
          (L[15] = $),
          (L[16] = z),
          (L[17] = B),
          (L[18] = u))
        : (u = L[18])
      let ei = u
      L[19] !== X || L[20] !== z.serviceAccountId
        ? ((w = async function () {
            let e = await X()
            e.isSuccess && (et(k(e.data, z.serviceAccountId)), (er.current = null), en("editing"))
          }),
          (L[19] = X),
          (L[20] = z.serviceAccountId),
          (L[21] = w))
        : (w = L[21])
      let ec = w
      if (V)
        if (ee)
          if ("saved" === ea) {
            let e,
              t = ee.pending ? "update" : "send"
            ;(L[27] !== t
              ? ((e = (0, n.jsx)(p.l, {
                  type: "success",
                  role: "status",
                  content: (0, n.jsx)(d.A, {
                    id: "sharedDot.connectionRequest.saved",
                    defaultMessage:
                      "{action, select, update {Your request has been updated} other {Request sent to your workspace admins}}",
                    values: { action: t },
                  }),
                })),
                (L[27] = t),
                (L[28] = e))
              : (e = L[28]),
              (C = e))
          } else {
            let e, t, a, r, s, l, o, i, c, u, m
            ;(L[29] !== ee.original || L[30] !== ee.pending
              ? ((e =
                  ee.original &&
                  (0, n.jsx)(p.l, {
                    content: (0, n.jsx)(d.A, {
                      id: "sharedDot.connectionRequest.previous",
                      defaultMessage:
                        "{state, select, pending {You already have a pending request for this connection. You can update it below} fulfilled {Your previous request was fulfilled. You can request another connection below} other {Your previous request was closed. You can request another connection below}}",
                      values: { state: ee.pending ? "pending" : ee.original.resolution },
                    }),
                  })),
                (L[29] = ee.original),
                (L[30] = ee.pending),
                (L[31] = e))
              : (e = L[31]),
              L[32] !== ee.original
                ? ((t =
                    ee.original?.closing_note &&
                    (0, n.jsx)("p", {
                      className: "text-sm whitespace-pre-wrap select-text",
                      children: ee.original.closing_note,
                    })),
                  (L[32] = ee.original),
                  (L[33] = t))
                : (t = L[33]))
            let g = O ? "picker" : "dialog"
            L[34] !== g
              ? ((a = (0, n.jsx)(d.A, {
                  id: "sharedDot.connectionRequest.reason",
                  defaultMessage:
                    "{view, select, picker {What access does this {dot} need?} other {Why do you need this connection?}}",
                  values: { view: g, dot: "dot" },
                })),
                (L[34] = g),
                (L[35] = a))
              : (a = L[35])
            let f = !O
            ;(L[36] !== W || L[37] !== O
              ? ((r = O
                  ? void 0
                  : W.formatMessage({ id: "sharedDot.connectionRequest.placeholder", defaultMessage: "Add a reason" })),
                (L[36] = W),
                (L[37] = O),
                (L[38] = r))
              : (r = L[38]),
              L[39] !== ee
                ? ((s = (e) => et({ ...ee, reason: e.target.value })), (L[39] = ee), (L[40] = s))
                : (s = L[40]),
              L[41] !== ee.reason || L[42] !== es || L[43] !== f || L[44] !== r || L[45] !== s
                ? ((l = (0, n.jsx)(h.TM, {
                    autoFocus: f,
                    required: !0,
                    rows: 4,
                    maxLength: 4e3,
                    disabled: es,
                    value: ee.reason,
                    placeholder: r,
                    onChange: s,
                  })),
                  (L[41] = ee.reason),
                  (L[42] = es),
                  (L[43] = f),
                  (L[44] = r),
                  (L[45] = s),
                  (L[46] = l))
                : (l = L[46]),
              L[47] !== l || L[48] !== a
                ? ((o = (0, n.jsxs)("label", {
                    className: "flex flex-col gap-2 text-sm font-medium text-default",
                    children: [a, l],
                  })),
                  (L[47] = l),
                  (L[48] = a),
                  (L[49] = o))
                : (o = L[49]),
              L[50] !== ee || L[51] !== es || L[52] !== z.accountId
                ? ((i =
                    ee.audience &&
                    (0, n.jsx)(
                      j.f,
                      {
                        accountId: z.accountId,
                        disabled: es,
                        value: ee.audience,
                        onChange: (e) => et({ ...ee, audience: e }),
                      },
                      ee.original?.revision,
                    )),
                  (L[50] = ee),
                  (L[51] = es),
                  (L[52] = z.accountId),
                  (L[53] = i))
                : (i = L[53]),
              L[54] !== J || L[55] !== ec || L[56] !== ea
                ? ((c =
                    "conflict" === ea &&
                    (0, n.jsx)(p.l, {
                      type: "error",
                      role: "alert",
                      content: (0, n.jsx)(d.A, {
                        id: "sharedDot.connectionRequest.conflict",
                        defaultMessage:
                          "This request changed while you were editing. Reloading will discard your edits.",
                      }),
                      primaryCtaText: (0, n.jsx)(d.A, {
                        id: "sharedDot.connectionRequest.reload",
                        defaultMessage: "Reload request",
                      }),
                      isPrimaryCtaDisabled: J,
                      onPrimaryCtaClick: () => void ec(),
                    })),
                  (L[54] = J),
                  (L[55] = ec),
                  (L[56] = ea),
                  (L[57] = c))
                : (c = L[57]),
              L[58] !== ea
                ? ((u =
                    "error" === ea &&
                    (0, n.jsx)(p.l, {
                      type: "error",
                      role: "alert",
                      content: (0, n.jsx)(d.A, {
                        id: "sharedDot.connectionRequest.error",
                        defaultMessage: "Couldn't save your request. Please try again",
                      }),
                    })),
                  (L[58] = ea),
                  (L[59] = u))
                : (u = L[59]),
              L[60] !== o || L[61] !== i || L[62] !== c || L[63] !== u || L[64] !== e || L[65] !== t
                ? ((m = (0, n.jsxs)(n.Fragment, { children: [e, t, o, i, c, u] })),
                  (L[60] = o),
                  (L[61] = i),
                  (L[62] = c),
                  (L[63] = u),
                  (L[64] = e),
                  (L[65] = t),
                  (L[66] = m))
                : (m = L[66]),
              (C = m))
          }
        else {
          let e
          ;(L[23] !== G || L[24] !== J || L[25] !== X
            ? ((e = G
                ? (0, n.jsx)(p.l, {
                    type: "error",
                    role: "alert",
                    content: (0, n.jsx)(d.A, {
                      id: "sharedDot.workspaceDraft.loadError",
                      defaultMessage: "Couldn\u2019t load your request",
                    }),
                    primaryCtaText: (0, n.jsx)(d.A, { id: "sharedDot.workspaceDraft.retry", defaultMessage: "Retry" }),
                    isPrimaryCtaDisabled: J,
                    onPrimaryCtaClick: () => void X(),
                  })
                : (0, n.jsx)(b.j, {})),
              (L[23] = G),
              (L[24] = J),
              (L[25] = X),
              (L[26] = e))
            : (e = L[26]),
            (C = e))
        }
      else {
        let e
        ;(L[22] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(d.A, {
              id: "sharedDot.workspaceDraft.unavailable",
              defaultMessage: "Workspace connection requests are unavailable.",
            })),
            (L[22] = e))
          : (e = L[22]),
          (C = e))
      }
      let ed = O ? "back" : "cancel",
        eu = O ? "outline" : "secondary",
        ep = O ? "catalogAction" : void 0,
        em = "saved" === ea ? "done" : ed
      ;(L[67] !== em
        ? ((A = (0, n.jsx)(d.A, {
            id: "sharedDot.connectionRequest.back",
            defaultMessage: "{action, select, done {Done} back {Back} other {Cancel}}",
            values: { action: em },
          })),
          (L[67] = em),
          (L[68] = A))
        : (A = L[68]),
        L[69] !== T || L[70] !== es || L[71] !== eu || L[72] !== ep || L[73] !== A
          ? ((N = (0, n.jsx)(m.$, { type: "button", disabled: es, onClick: T, color: eu, size: ep, children: A })),
            (L[69] = T),
            (L[70] = es),
            (L[71] = eu),
            (L[72] = ep),
            (L[73] = A),
            (L[74] = N))
          : (N = L[74]),
        L[75] !== eo || L[76] !== ee || L[77] !== el || L[78] !== K || L[79] !== O || L[80] !== es
          ? ((I =
              el &&
              (0, n.jsx)(m.$, {
                type: "submit",
                form: K,
                color: "primary",
                disabled: !eo,
                loading: es,
                size: O ? "catalogAction" : void 0,
                className: O ? "flex-1 justify-center" : void 0,
                children: O
                  ? (0, n.jsx)(d.A, {
                      id: "sharedDot.connectionRequest.pickerSubmit",
                      defaultMessage: "{action, select, update {Update request} other {Send request}}",
                      values: { action: ee.pending ? "update" : "send" },
                    })
                  : (0, n.jsx)(d.A, {
                      id: "sharedDot.connectionRequest.dialogSubmit",
                      defaultMessage: "{action, select, update {Save changes} other {Send}}",
                      values: { action: ee.pending ? "update" : "send" },
                    }),
              })),
            (L[75] = eo),
            (L[76] = ee),
            (L[77] = el),
            (L[78] = K),
            (L[79] = O),
            (L[80] = es),
            (L[81] = I))
          : (I = L[81]),
        L[82] !== N || L[83] !== I
          ? ((_ = (0, n.jsxs)(n.Fragment, { children: [N, I] })), (L[82] = N), (L[83] = I), (L[84] = _))
          : (_ = L[84]))
      let eg = _,
        ef = String(!!O?.dotName),
        eh = O?.dotName ?? ""
      L[85] !== U || L[86] !== ef || L[87] !== eh
        ? ((M = (0, n.jsx)(d.A, {
            id: "sharedDot.connectionRequest.description",
            defaultMessage:
              "Ask a workspace admin to set up a {pluginName} connection for {hasDotName, select, true {{dotName}} other {this {dot}}}",
            values: { pluginName: U, hasDotName: ef, dotName: eh, dot: "dot" },
          })),
          (L[85] = U),
          (L[86] = ef),
          (L[87] = eh),
          (L[88] = M))
        : (M = L[88])
      let ex = M
      if (O) {
        let e, t, a, r, s, l
        L[89] !== eg
          ? ((e = (0, n.jsx)("div", {
              className: "-mx-5 flex items-center gap-3 border-t border-subtle px-5 pt-3",
              children: eg,
            })),
            (L[89] = eg),
            (L[90] = e))
          : (e = L[90])
        let o = e
        return (
          L[91] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, n.jsx)("h3", {
                className: "text-base font-medium text-default",
                "data-connection-request-heading": !0,
                tabIndex: -1,
                children: (0, n.jsx)(d.A, {
                  id: "sharedDot.connectionRequest.title",
                  defaultMessage: "Request a connection",
                }),
              })),
              (L[91] = t))
            : (t = L[91]),
          L[92] !== ex
            ? ((a = (0, n.jsxs)("div", {
                children: [t, (0, n.jsx)("p", { className: "mt-1 text-sm text-secondary", children: ex })],
              })),
              (L[92] = ex),
              (L[93] = a))
            : (a = L[93]),
          L[94] !== C || L[95] !== K || L[96] !== ei || L[97] !== a
            ? ((r = (0, n.jsxs)("form", { id: K, onSubmit: ei, className: "flex flex-col gap-4", children: [a, C] })),
              (L[94] = C),
              (L[95] = K),
              (L[96] = ei),
              (L[97] = a),
              (L[98] = r))
            : (r = L[98]),
          L[99] !== o || L[100] !== O.footer
            ? ((s = O.footer ? (0, i.createPortal)(o, O.footer) : o), (L[99] = o), (L[100] = O.footer), (L[101] = s))
            : (s = L[101]),
          L[102] !== r || L[103] !== s
            ? ((l = (0, n.jsxs)(n.Fragment, { children: [r, s] })), (L[102] = r), (L[103] = s), (L[104] = l))
            : (l = L[104]),
          l
        )
      }
      return (
        L[105] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, n.jsx)(g.L3, {
              children: (0, n.jsx)(d.A, {
                id: "sharedDot.connectionRequest.dialogTitle",
                defaultMessage: "Request workspace connection",
              }),
            })),
            (L[105] = S))
          : (S = L[105]),
        L[106] !== ex
          ? ((D = (0, n.jsx)(f.OO, {
              children: (0, n.jsx)(f.c7, {
                titleSize: "base",
                subtitleSize: "sm",
                title: S,
                subtitle: (0, n.jsx)(g.rr, { children: ex }),
              }),
            })),
            (L[106] = ex),
            (L[107] = D))
          : (D = L[107]),
        L[108] !== C
          ? ((q = (0, n.jsx)(f.OO, { children: (0, n.jsx)("div", { className: "flex flex-col gap-4", children: C }) })),
            (L[108] = C),
            (L[109] = q))
          : (q = L[109]),
        L[110] !== eg
          ? ((R = (0, n.jsx)(f.OO, { children: (0, n.jsx)(f.Es, { children: eg }) })), (L[110] = eg), (L[111] = R))
          : (R = L[111]),
        L[112] !== K || L[113] !== ei || L[114] !== D || L[115] !== q || L[116] !== R
          ? ((E = (0, n.jsxs)(f.R4, { as: "form", id: K, size: "viewport", onSubmit: ei, children: [D, q, R] })),
            (L[112] = K),
            (L[113] = ei),
            (L[114] = D),
            (L[115] = q),
            (L[116] = R),
            (L[117] = E))
          : (E = L[117]),
        E
      )
    }
    function k(e, t) {
      let a = e.request,
        n = a?.status === "open" ? a : null
      return { original: a, pending: n, reason: n?.reason ?? "", audience: (0, w.mc)(n, t, e.requested_people_enabled) }
    }
    a.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            a,
            o = (0, r.c)(10),
            i = (0, l.L7)((0, s.yv)(u.o8)),
            { accountId: c, dotId: d, serviceAccountId: p } = e.target
          return (
            o[0] !== c || o[1] !== d || o[2] !== e.pluginId || o[3] !== p || o[4] !== i
              ? ((t = JSON.stringify([c, i, d, p, e.pluginId])),
                (o[0] = c),
                (o[1] = d),
                (o[2] = e.pluginId),
                (o[3] = p),
                (o[4] = i),
                (o[5] = t))
              : (t = o[5]),
            o[6] !== e || o[7] !== t || o[8] !== i
              ? ((a = (0, n.jsx)(C, { ...e, userId: i }, t)), (o[6] = e), (o[7] = t), (o[8] = i), (o[9] = a))
              : (a = o[9]),
            a
          )
        },
      },
    )
  },
  gczs(e, t, a) {
    var n = a("RqCy"),
      r = a("SPnB"),
      s = a("Kwur"),
      l = a("LBQ7"),
      o = a("liTb"),
      i = a("OWtl"),
      c = a("OMIV"),
      d = a("rvFo")
    let u = (0, n.Q8)(i.u, (e, t, { get: a }) =>
      e.derived$(null, () => {
        let e = a(r.PO)
        return (
          a(c.JW, "853110088") &&
          "allowed" === a(r.m0).status &&
          !e.accountLoading &&
          "workspace" === e.accountStructure &&
          e.accountId === t &&
          a(r.chatGptAuthenticatedAccountId$) === t &&
          null != a(r.o8) &&
          a(c.JW, "971852422") &&
          a(c.JW, "2653599419")
        )
      }),
    )
    function p(e, { accountId: t, userId: a }) {
      if (null == a || e.get(r.o8) !== a || !e.get(u, t))
        throw Error("Authenticated request identity changed or is unavailable")
      return a
    }
    function m(e) {
      if (!e.dotServiceAccountId) throw Error("A Dot service account is required")
      return {
        request_type: "workspace_connection",
        target_id: e.pluginId,
        dot_service_account_id: e.dotServiceAccountId,
      }
    }
    let g = (0, n.vU)(i.u, (e, { get: t, scope: a }) => ({
      enabled: t(u, e.accountId) && null != e.userId && t(r.o8) === e.userId,
      queryKey: ["dot-workspace-connection-request", e.accountId, e.pluginId, e.userId, e.dotServiceAccountId],
      queryFn: async ({ signal: t }) => {
        let n = () => p(a, e),
          r = await s.Request.safePost("/admin-requests", {
            additionalHeaders: { "x-openai-use-sheep": "1" },
            expectedIdentity: { accountId: e.accountId, userId: n() },
            requestBody: { request: { operation: "get_latest", subject: m(e) } },
            signal: t,
            retry: !1,
            assertRequestCurrent: n,
          })
        return (t.throwIfAborted(), n(), r)
      },
      refetchOnMount: !!e.useFreshCache || "always",
      refetchOnWindowFocus: "always",
      retry: !1,
      staleTime: d.D.ONE_MINUTE,
    }))
    a.d(
      t,
      {},
      {
        DT: async function (e, t) {
          let { target: a, pluginId: n, userId: r, pending: i, audience: c } = t,
            d = { accountId: a.accountId, dotServiceAccountId: a.serviceAccountId, pluginId: n, userId: r },
            u = () => {
              ;(t.assertCurrent?.(), p(e, d))
            },
            f = m(d),
            h = t.reason.trim(),
            x = (0, l.p6)(c, i)
          u()
          let b = await s.Request.safePost("/admin-requests", {
            additionalHeaders: { "x-openai-use-sheep": "1" },
            expectedIdentity: { accountId: a.accountId, userId: r },
            assertRequestCurrent: u,
            retry: !1,
            requestBody: {
              request: i
                ? { operation: "update", request_id: i.id, revision: i.revision, reason: h, ...x }
                : {
                    operation: "create",
                    subject: f,
                    idempotency_key: t.idempotencyKey,
                    origin_url: `https://chatgpt.com${(0, o.xP)(a.dotId)}`,
                    reason: h,
                    ...x,
                  },
            },
          })
          if ((u(), !b.request)) throw Error("Request response is missing")
          return (await e.query.cancel(g, d), u(), e.query.setData(g, d, b), (0, l.Qz)(b.request, h, c))
        },
        Es: p,
        XR: g,
        jO: u,
      },
    )
  },
  nhrr(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("RqCy"),
      l = a("PGrW"),
      o = a("AApV"),
      i = a("VsZQ"),
      c = a("Uokk"),
      d = a("SPnB"),
      u = a("ygO2"),
      p = a("bVeK"),
      m = a("NRR1"),
      g = a("rTPf"),
      f = a("OWtl"),
      h = a("Z1L7"),
      x = a("ENs9"),
      b = a("wuZu"),
      v = a("IZAr")
    let y = (0, s.Q8)(f.u, (e, t, { get: a }) =>
      e.derived$(null, () => t.map(({ id: e, label: t }) => t ?? a(g.xW, e))),
    )
    function w(e) {
      return { ...(0, h.xP)(e), id: e.account_user_id }
    }
    function j(e) {
      let { id: t } = e
      return t
    }
    a.d(
      t,
      {},
      {
        f: function (e) {
          let t,
            a,
            f,
            h,
            C,
            k,
            A,
            N,
            I,
            _,
            M,
            S,
            D,
            q = (0, r.c)(52),
            { accountId: R, value: E, onChange: L, disabled: z } = e,
            P = (0, i.A)(),
            [U, O] = (0, o.useState)(E.length > 0),
            [T, F] = (0, o.useState)(""),
            B = (0, l.L7)((0, s.yv)(d.Kw)),
            $ = (0, l.L7)((0, s.yv)(d.o8)),
            W = (0, l.L7)((0, s.yv)(m.DO)) === R,
            K = E.length >= 20
          q[0] !== W || q[1] !== K || q[2] !== z || q[3] !== T
            ? ((t = !W || K || z ? "" : T.trim()), (q[0] = W), (q[1] = K), (q[2] = z), (q[3] = T), (q[4] = t))
            : (t = q[4])
          let { data: V, isEnabled: H, isError: Q } = (0, s.S2)(g.DC, t)
          q[5] !== W || q[6] !== E ? ((a = W ? E : []), (q[5] = W), (q[6] = E), (q[7] = a)) : (a = q[7])
          let Z = (0, l.L7)((0, s.WT)(y, a))
          if (!U) {
            let e, t, a, r
            return (
              q[8] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = () => O(!0)),
                  (t = (0, n.jsx)(p.D_h, {})),
                  (a = (0, n.jsx)(c.A, {
                    id: "sharedDot.connectionRequest.addAudience",
                    defaultMessage: "Add people",
                  })),
                  (q[8] = e),
                  (q[9] = t),
                  (q[10] = a))
                : ((e = q[8]), (t = q[9]), (a = q[10])),
              q[11] !== z
                ? ((r = (0, n.jsxs)(u.$, {
                    type: "button",
                    color: "ghostSecondary",
                    className: "self-start",
                    disabled: z,
                    onClick: e,
                    children: [t, a],
                  })),
                  (q[11] = z),
                  (q[12] = r))
                : (r = q[12]),
              r
            )
          }
          q[13] !== P
            ? ((f = P.formatMessage({
                id: "sharedDot.connectionRequest.people",
                defaultMessage: "Who else might need access?",
              })),
              (q[13] = P),
              (q[14] = f))
            : (f = q[14])
          let Y = f
          q[15] !== E ? ((h = new Set(E.map(j))), (q[15] = E), (q[16] = h)) : (h = q[16])
          let G = h,
            X = !W || !H || Q
          q[17] !== B || q[18] !== V || q[19] !== $ || q[20] !== G || q[21] !== X
            ? ((C = X
                ? []
                : V?.filter((e) => e.id !== $ && e.account_user_id !== B && !G.has(e.account_user_id)).map(w)),
              (q[17] = B),
              (q[18] = V),
              (q[19] = $),
              (q[20] = G),
              (q[21] = X),
              (q[22] = C))
            : (C = q[22])
          let J = C,
            ee = X ? "error" : "empty"
          ;(q[23] !== Y
            ? ((k = (0, n.jsx)("span", { className: "font-medium text-default", children: Y })),
              (q[23] = Y),
              (q[24] = k))
            : (k = q[24]),
            q[25] !== P
              ? ((A = P.formatMessage({
                  id: "sharedDot.connectionRequest.peoplePlaceholder",
                  defaultMessage: "Search by name or email",
                })),
                (q[25] = P),
                (q[26] = A))
              : (A = q[26]))
          let et = K ? "limit" : ee
          return (
            q[27] !== et
              ? ((N = (0, n.jsx)(c.A, {
                  id: "sharedDot.connectionRequest.searchStatus",
                  defaultMessage:
                    "{status, select, limit {You can add up to {limit} people.} error {Couldn\u2019t search workspace members.} other {No matching workspace members}}",
                  values: { status: et, limit: 20 },
                })),
                (q[27] = et),
                (q[28] = N))
              : (N = q[28]),
            q[29] !== L || q[30] !== E
              ? ((I = (e) => {
                  let { id: t, label: a } = e
                  return L([...E, { id: t, label: a }])
                }),
                (q[29] = L),
                (q[30] = E),
                (q[31] = I))
              : (I = q[31]),
            q[32] !== z || q[33] !== J || q[34] !== Y || q[35] !== T || q[36] !== I || q[37] !== A || q[38] !== N
              ? ((_ = (0, n.jsx)(x.X, {
                  ariaLabel: Y,
                  disabled: z,
                  loadingSize: "compact",
                  query: T,
                  onQueryChange: F,
                  placeholder: A,
                  options: J,
                  emptyMessage: N,
                  onSelectOption: I,
                })),
                (q[32] = z),
                (q[33] = J),
                (q[34] = Y),
                (q[35] = T),
                (q[36] = I),
                (q[37] = A),
                (q[38] = N),
                (q[39] = _))
              : (_ = q[39]),
            q[40] !== z || q[41] !== P || q[42] !== Z || q[43] !== L || q[44] !== Y || q[45] !== E
              ? ((M =
                  E.length > 0 &&
                  (0, n.jsx)(v.p, {
                    variant: "selection",
                    title: Y,
                    children: E.map((e, t) => {
                      let { id: a, label: r } = e,
                        s =
                          Z[t] ??
                          r ??
                          P.formatMessage(
                            { id: "sharedDot.connectionRequest.unavailablePerson", defaultMessage: "Member {number}" },
                            { number: t + 1 },
                          )
                      return (0, n.jsx)(
                        b.h,
                        {
                          size: "compact",
                          label: s,
                          colorKey: a,
                          trailingContent: (0, n.jsx)(u.$, {
                            type: "button",
                            color: "ghostSecondary",
                            size: "icon",
                            disabled: z,
                            "aria-label": P.formatMessage(
                              { id: "sharedDot.connectionRequest.removePerson", defaultMessage: "Remove {name}" },
                              { name: s },
                            ),
                            onClick: () => L(E.filter((e) => e.id !== a)),
                            children: (0, n.jsx)(p.Gmf, {}),
                          }),
                        },
                        a,
                      )
                    }),
                  })),
                (q[40] = z),
                (q[41] = P),
                (q[42] = Z),
                (q[43] = L),
                (q[44] = Y),
                (q[45] = E),
                (q[46] = M))
              : (M = q[46]),
            q[47] === Symbol.for("react.memo_cache_sentinel")
              ? ((S = (0, n.jsx)("p", {
                  className: "text-secondary",
                  children: (0, n.jsx)(c.A, {
                    id: "sharedDot.connectionRequest.audienceHelp",
                    defaultMessage: "You\u2019re already included. Admins decide who gets access.",
                  }),
                })),
                (q[47] = S))
              : (S = q[47]),
            q[48] !== _ || q[49] !== M || q[50] !== k
              ? ((D = (0, n.jsxs)("div", { className: "flex min-w-0 flex-col gap-2 text-sm", children: [k, _, M, S] })),
                (q[48] = _),
                (q[49] = M),
                (q[50] = k),
                (q[51] = D))
              : (D = q[51]),
            D
          )
        },
      },
    )
  },
  LBQ7(e, t, a) {
    var n = a("SZCv"),
      r = a.n(n)
    function s(e, t) {
      if (null == e) return null
      let a = e.map(({ id: e }) => e)
      return r()(a, t?.requested_account_user_ids ?? []) ? null : { requested_account_user_ids: a }
    }
    a.d(
      t,
      {},
      {
        Qz: function (e, t, a) {
          return "open" === e.status && e.reason === t && null == s(a, e)
        },
        mc: function (e, t, a) {
          return t && !0 === a ? (e?.requested_account_user_ids ?? []).map((e) => ({ id: e })) : null
        },
        p6: s,
      },
    )
  },
  E1jd(e, t, a) {
    a.d(t, { np: () => S, Y2: () => M, Pe: () => D })
    var n = a("alUj"),
      r = a("niyd"),
      s = a("RqCy"),
      l = a("fkqc"),
      o = a("dacT")
    let i = (0, a("xvF4").a)({
      name: "dot-blossie-regular-16",
      canvas: {
        width: 16,
        height: 16,
        viewBox: "0 0 16 16",
        frame: { x: 0, y: 0, width: 16, height: 16 },
        inkBounds: { x: 0.916992, y: 0.916992, width: 14.166199, height: 14.166016 },
        visualBounds: { x: 0.916992, y: 0.916992, width: 14.166199, height: 14.166016 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.916992, y: 0.916992, width: 14.166199, height: 14.166016 },
        center: { x: 8.000092, y: 8 },
        insets: { top: 0.916992, right: 0.916809, bottom: 0.916992, left: 0.916992 },
        anchors: { frame: { x: 8, y: 8 }, ink: { x: 8.000092, y: 8 }, foreground: { x: 8.000092, y: 8 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M5.7375 6.1c0.5375 0 1.05 0.1875 1.4375 0.5375 0.175 0.15 0.25 0.35 0.25 0.5625 0 0.4125-0.325 0.75-0.75 0.75-0.175 0-0.35-0.0625-0.4875-0.1875-0.1125-0.1-0.275-0.1625-0.45-0.1625-0.0375 0-0.075 0-0.125 0.0125-0.225 0.0375-0.4 0.175-0.4875 0.3375-0.1375 0.25-0.3875 0.3875-0.6625 0.3875-0.4125 0-0.75-0.3375-0.75-0.75 0-0.125 0.0375-0.25 0.1-0.3625 0.3875-0.7 1.1375-1.125 1.925-1.125z" fill="currentColor"/> <path d="M10.0625 5.1375c0.5375 0 1.05 0.1875 1.4375 0.5375 0.1625 0.1375 0.25 0.35 0.25 0.5625 0 0.4125-0.3375 0.75-0.75 0.75-0.175 0-0.35-0.0625-0.4875-0.1875-0.1125-0.1-0.275-0.1625-0.45-0.1625-0.0375 0-0.0875 0-0.125 0.0125-0.225 0.0375-0.4 0.175-0.4875 0.3375-0.1375 0.25-0.3875 0.3875-0.6625 0.3875-0.4125 0-0.75-0.3375-0.75-0.75 0-0.125 0.0375-0.25 0.1-0.3625 0.375-0.7 1.1375-1.125 1.925-1.125z" fill="currentColor"/> <path d="M7.125 0.9125c0.9 0 1.7 0.35 2.3625 0.925 0.225-0.05 0.4625-0.0625 0.7125-0.0625 1.0375 0 2.125 0.375 2.8875 1.1375 0.7625 0.7625 1.1375 1.75 1.1375 2.75 0 0.225-0.025 0.4625-0.0625 0.6875 0.5875 0.6875 0.925 1.575 0.925 2.5 0 1.65-1.0375 3.1-2.575 3.6625-0.5625 1.5375-2.0125 2.575-3.6625 2.575-0.925 0-1.8125-0.3375-2.5-0.925-0.225 0.0375-0.4625 0.0625-0.6875 0.0625-2.15 0-3.8875-1.7375-3.8875-3.8875 0-0.2375 0.0125-0.4625 0.0625-0.6875-0.5875-0.6875-0.925-1.575-0.925-2.5 0-1.65 1.0375-3.1 2.575-3.6625 0.55-1.525 2.0125-2.575 3.6375-2.575zM7.125 2.4125c-0.2 0-0.3875 0.0375-0.6 0.0875-0.875 0.2375-1.5125 0.925-1.7125 1.7625l-0.1 0.45-0.45 0.1c-1.0875 0.2625-1.85 1.225-1.85 2.3375 0 0.6625 0.2875 1.2875 0.75 1.7375l0.3375 0.3125c-0.125 0.4125-0.225 0.7125-0.225 1.1375 0 1.3125 1.0625 2.3875 2.3875 2.3875 0.425 0 0.725-0.1 1.1375-0.225l0.3125 0.325c0.45 0.475 1.075 0.7625 1.7375 0.7625 0.2125 0 0.4125-0.025 0.625-0.0875 0.875-0.2375 1.5125-0.925 1.7125-1.7625l0.1-0.45 0.45-0.1c1.0875-0.2625 1.85-1.225 1.85-2.3375 0-0.6625-0.2875-1.2875-0.7625-1.7375l-0.325-0.3125c0.125-0.4125 0.225-0.7125 0.225-1.1375 0-0.6125-0.2375-1.225-0.7-1.6875-0.4625-0.4625-1.1625-0.7-1.8375-0.7-0.4375 0-0.7125 0.1-1.15 0.225l-0.325-0.3375c-0.4625-0.475-0.9875-0.75-1.5875-0.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var c = a("fo2r"),
      d = a("PGrW"),
      u = a("AApV"),
      p = a("H5Qk"),
      m = a("VsZQ"),
      g = a("Uokk"),
      f = a("ygO2"),
      h = a("fUne"),
      x = a("MrQ5"),
      b = a("Ot7V"),
      v = a("bVeK"),
      y = a("SGsN"),
      w = a("QoeD"),
      j = a("gczs"),
      C = a("KOIp"),
      k = a("zlpj"),
      A = a("mYWF"),
      N = a("OWtl"),
      I = a("BSnr")
    let _ = (0, p.YK)({
      workspace: { id: "sharedDot.connections.workspace", defaultMessage: "Workspace connections" },
      personal: { id: "sharedDot.connections.personal", defaultMessage: "Personal connections" },
      request: { id: "sharedDot.connections.request", defaultMessage: "Request" },
      add: { id: "sharedDot.connections.add", defaultMessage: "Add" },
      requestLabel: { id: "sharedDot.connections.requestLabel", defaultMessage: "Request workspace connection" },
      addLabel: { id: "sharedDot.connections.addLabel", defaultMessage: "Add personal connection" },
    })
    function M(e) {
      let t,
        a,
        o,
        i,
        p,
        h,
        x,
        v,
        w,
        M,
        S,
        q,
        R,
        E = (0, r.c)(58),
        {
          accountId: L,
          target: z,
          source: P,
          plugin: U,
          disabled: O,
          onRefresh: T,
          onDraftRequest: F,
          children: B,
        } = e,
        $ = (0, c.gh)(N.u),
        W = (0, m.A)(),
        [K, V] = (0, u.useState)(!1),
        [H, Q] = (0, u.useState)(!1),
        [Z, Y] = (0, u.useState)(null),
        G = "workspace" === P,
        X = (0, d.No)((0, s.WT)(G ? j.jO : null, L))
      E[0] !== G ? ((t = (e) => (G ? (0, C.aU)(e) : null != e.connectorId)), (E[0] = G), (E[1] = t)) : (t = E[1])
      let J = t
      E[2] !== J || E[3] !== F || E[4] !== U || E[5] !== X || E[6] !== z?.serviceAccountId || E[7] !== G
        ? ((a = (!G || (X && (z?.serviceAccountId != null || null != F))) && (null == U || J(U))),
          (E[2] = J),
          (E[3] = F),
          (E[4] = U),
          (E[5] = X),
          (E[6] = z?.serviceAccountId),
          (E[7] = G),
          (E[8] = a))
        : (a = E[8])
      let ee = a
      E[9] !== L || E[10] !== ee || E[11] !== U || E[12] !== z || E[13] !== G
        ? ((o =
            G && ee && z?.serviceAccountId != null && U?.id != null
              ? { accountId: L, dotServiceAccountId: z.serviceAccountId, pluginId: U.id }
              : null),
          (E[9] = L),
          (E[10] = ee),
          (E[11] = U),
          (E[12] = z),
          (E[13] = G),
          (E[14] = o))
        : (o = E[14])
      let et = (0, c._U)(C._d, o)
      E[15] !== et || E[16] !== W || E[17] !== G
        ? ((i = et ? W.formatMessage(C.nX) : W.formatMessage(G ? _.requestLabel : _.addLabel)),
          (E[15] = et),
          (E[16] = W),
          (E[17] = G),
          (E[18] = i))
        : (i = E[18])
      let ea = i
      E[19] !== W || E[20] !== F || E[21] !== $ || E[22] !== G
        ? ((p = async function (e) {
            if (G) null != F && (0, C.aU)(e) ? F(e) : Y(e)
            else if (null != e.connectorId) {
              try {
                let t = await (0, A.Hd)($, { appId: e.connectorId, appName: e.displayName, pluginId: e.id })
                if (
                  (t.searchParams.set("no_universal_links", "1"),
                  (0, b.E0)({
                    href: t.href,
                    disposition: "new-tab",
                    openTarget: "external-browser",
                    openAsWebsite: !0,
                    initiator: "open_in_browser_bridge",
                  }))
                )
                  return void Q(!0)
              } catch {}
              $.get(y.Id).warning(
                W.formatMessage({
                  id: "sharedDot.connections.settingsError",
                  defaultMessage: "Couldn\u2019t open account settings. Try again.",
                }),
              )
            }
          }),
          (E[19] = W),
          (E[20] = F),
          (E[21] = $),
          (E[22] = G),
          (E[23] = p))
        : (p = E[23])
      let en = p
      E[24] !== et || E[25] !== G
        ? ((h = et ? (0, n.jsx)(g.A, { ...C.nX }) : (0, n.jsx)(g.A, { ...(G ? _.request : _.add) })),
          (E[24] = et),
          (E[25] = G),
          (E[26] = h))
        : (h = E[26])
      let er = h,
        es = null
      if (ee) {
        let e
        ;(E[27] !== L ||
        E[28] !== er ||
        E[29] !== K ||
        E[30] !== en ||
        E[31] !== O ||
        E[32] !== J ||
        E[33] !== ea ||
        E[34] !== U
          ? ((e =
              null != U
                ? (0, n.jsx)(f.$, {
                    type: "button",
                    size: "toolbar",
                    color: "ghost",
                    disabled: O,
                    "aria-label": ea,
                    onClick: () => void en(U),
                    children: er,
                  })
                : (0, n.jsx)(k.F, {
                    open: K,
                    onOpenChange: V,
                    accountId: L,
                    include: J,
                    label: ea,
                    triggerButton: (0, n.jsx)(l.$, {
                      color: "secondary",
                      variant: "ghost",
                      size: "xs",
                      opticallyAlign: "end",
                      disabled: O,
                      "aria-label": ea,
                      children: er,
                    }),
                    onSelect: (e) => {
                      ;(V(!1), en(e))
                    },
                  })),
            (E[27] = L),
            (E[28] = er),
            (E[29] = K),
            (E[30] = en),
            (E[31] = O),
            (E[32] = J),
            (E[33] = ea),
            (E[34] = U),
            (E[35] = e))
          : (e = E[35]),
          (es = e))
      }
      let el = _[P]
      return (
        E[36] !== el ? ((x = (0, n.jsx)(g.A, { ...el })), (E[36] = el), (E[37] = x)) : (x = E[37]),
        E[38] !== O || E[39] !== T || E[40] !== H
          ? ((v =
              H &&
              null != T &&
              (0, n.jsx)(f.$, {
                type: "button",
                size: "toolbar",
                color: "ghost",
                disabled: O,
                onClick: T,
                children: (0, n.jsx)(g.A, { id: "sharedDot.connections.refresh", defaultMessage: "Refresh" }),
              })),
            (E[38] = O),
            (E[39] = T),
            (E[40] = H),
            (E[41] = v))
          : (v = E[41]),
        E[42] !== es || E[43] !== v
          ? ((w = (0, n.jsxs)(n.Fragment, { children: [v, es] })), (E[42] = es), (E[43] = v), (E[44] = w))
          : (w = E[44]),
        E[45] !== w || E[46] !== x
          ? ((M = (0, n.jsx)(I.X.Header, { size: "compact", spacing: "compact", title: x, actions: w })),
            (E[45] = w),
            (E[46] = x),
            (E[47] = M))
          : (M = E[47]),
        E[48] !== B ? ((S = (0, n.jsx)(I.X.Content, { children: B })), (E[48] = B), (E[49] = S)) : (S = E[49]),
        E[50] !== Z || E[51] !== X || E[52] !== z
          ? ((q =
              Z?.id != null &&
              X &&
              z?.serviceAccountId != null &&
              (0, n.jsx)(D, {
                target: { ...z, serviceAccountId: z.serviceAccountId },
                pluginId: Z.id,
                pluginName: Z.displayName,
                onClose: () => Y(null),
              })),
            (E[50] = Z),
            (E[51] = X),
            (E[52] = z),
            (E[53] = q))
          : (q = E[53]),
        E[54] !== M || E[55] !== S || E[56] !== q
          ? ((R = (0, n.jsxs)(I.X, { children: [M, S, q] })), (E[54] = M), (E[55] = S), (E[56] = q), (E[57] = R))
          : (R = E[57]),
        R
      )
    }
    function S(e) {
      let t,
        a,
        l,
        c,
        p,
        h,
        b,
        y,
        w,
        k = (0, r.c)(29),
        {
          accountId: A,
          hasPendingRequest: N,
          plugin: I,
          onConnect: _,
          onOpenRequest: M,
          triggerRef: S,
          disabled: D,
        } = e,
        q = (0, m.A)(),
        R = (0, d.L7)((0, s.WT)(j.jO, A)),
        E = (0, u.useRef)(!1),
        L = R && (0, C.aU)(I) ? I : null,
        z = null != L && null != M
      if (null == _ && !z) return null
      ;(k[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            E.current && ((E.current = !1), e.preventDefault())
          }),
          (k[0] = t))
        : (t = k[0]),
        k[1] !== q
          ? ((a = q.formatMessage({
              id: "sharedDot.connections.availableActions",
              defaultMessage: "Connection actions",
            })),
            (k[1] = q),
            (k[2] = a))
          : (a = k[2]),
        k[3] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, n.jsx)(v.xFs, {})), (k[3] = l)) : (l = k[3]),
        k[4] !== D || k[5] !== a || k[6] !== S
          ? ((c = (0, n.jsx)(f.$, {
              ref: S,
              type: "button",
              size: "iconCircle",
              color: "ghostSecondary",
              disabled: D,
              "aria-label": a,
              children: l,
            })),
            (k[4] = D),
            (k[5] = a),
            (k[6] = S),
            (k[7] = c))
          : (c = k[7]),
        k[8] !== _
          ? ((p =
              null != _ &&
              (0, n.jsx)(x.ms.Item, {
                leftIconAsset: i,
                onSelect: () => {
                  ;((E.current = !0), _())
                },
                children: (0, n.jsx)(g.A, {
                  id: "sharedDot.connections.availableActions.connect",
                  defaultMessage: "Connect an account",
                }),
              })),
            (k[8] = _),
            (k[9] = p))
          : (p = k[9]),
        k[10] !== z || k[11] !== N || k[12] !== M || k[13] !== L
          ? ((h =
              z &&
              (0, n.jsx)(x.ms.Item, {
                leftIconAsset: o.i,
                onSelect: () => {
                  ;((E.current = !0), M(L))
                },
                children: N
                  ? (0, n.jsx)(g.A, { ...C.nX })
                  : (0, n.jsx)(g.A, {
                      id: "sharedDot.connections.availableActions.request",
                      defaultMessage: "Request a connection",
                    }),
              })),
            (k[10] = z),
            (k[11] = N),
            (k[12] = M),
            (k[13] = L),
            (k[14] = h))
          : (h = k[14]),
        k[15] !== D || k[16] !== c || k[17] !== p || k[18] !== h
          ? ((b = (0, n.jsxs)(x.Ab, {
              align: "end",
              disabled: D,
              onCloseAutoFocus: t,
              triggerButton: c,
              children: [p, h],
            })),
            (k[15] = D),
            (k[16] = c),
            (k[17] = p),
            (k[18] = h),
            (k[19] = b))
          : (b = k[19]))
      let P = b
      return (
        k[20] !== z || k[21] !== D || k[22] !== N || k[23] !== M || k[24] !== L
          ? ((y =
              z &&
              N &&
              (0, n.jsx)(f.$, {
                type: "button",
                size: "toolbar",
                color: "ghost",
                disabled: D,
                onClick: () => M(L),
                children: (0, n.jsx)(g.A, { ...C.nX }),
              })),
            (k[20] = z),
            (k[21] = D),
            (k[22] = N),
            (k[23] = M),
            (k[24] = L),
            (k[25] = y))
          : (y = k[25]),
        k[26] !== P || k[27] !== y
          ? ((w = (0, n.jsxs)(n.Fragment, { children: [y, P] })), (k[26] = P), (k[27] = y), (k[28] = w))
          : (w = k[28]),
        w
      )
    }
    function D(e) {
      let t,
        a,
        s,
        l,
        o = (0, r.c)(17),
        { target: i, pluginId: d, pluginName: p, onClose: m } = e,
        g = (0, c.gh)(N.u),
        [f, x] = (0, u.useState)(!1)
      o[0] !== m || o[1] !== d || o[2] !== f || o[3] !== g || o[4] !== i
        ? ((t = function () {
            f || ((0, C.g7)(g, i, d), m())
          }),
          (o[0] = m),
          (o[1] = d),
          (o[2] = f),
          (o[3] = g),
          (o[4] = i),
          (o[5] = t))
        : (t = o[5])
      let b = t,
        v = !f
      return (
        o[6] !== b
          ? ((a = (e) => {
              e || b()
            }),
            (o[6] = b),
            (o[7] = a))
          : (a = o[7]),
        o[8] !== b || o[9] !== d || o[10] !== p || o[11] !== i
          ? ((s = (0, n.jsx)(w.f, { target: i, pluginId: d, pluginName: p, onSavingChange: x, onBack: b })),
            (o[8] = b),
            (o[9] = d),
            (o[10] = p),
            (o[11] = i),
            (o[12] = s))
          : (s = o[12]),
        o[13] !== v || o[14] !== a || o[15] !== s
          ? ((l = (0, n.jsx)(h.lG, { open: !0, widthHint: 480, showDialogClose: v, onOpenChange: a, children: s })),
            (o[13] = v),
            (o[14] = a),
            (o[15] = s),
            (o[16] = l))
          : (l = o[16]),
        l
      )
    }
  },
  KOIp(e, t, a) {
    var n = a("fo2r"),
      r = a("H5Qk"),
      s = a("OH43"),
      l = a("SPnB"),
      o = a("Kwur"),
      i = a("gczs"),
      c = a("OWtl"),
      d = a("rvFo")
    let u = (0, n.vU)(c.u, ({ accountId: e, dotId: t }, { get: a, scope: n }) => {
        let r = { accountId: e, userId: a(l.o8) }
        return {
          queryKey: ["pending-dot-plugin-ids", e, r.userId, t],
          queryFn: async ({ signal: a }) => {
            let s = (0, i.Es)(n, r),
              l = await o.Request.safePost("/admin-requests", {
                additionalHeaders: { "x-openai-use-sheep": "1" },
                expectedIdentity: { accountId: e, userId: s },
                requestBody: { request: { operation: "list_pending_plugins_for_dot", dot_id: t } },
                signal: a,
                retry: !1,
                assertRequestCurrent: () => (0, i.Es)(n, r),
              })
            return (a.throwIfAborted(), (0, i.Es)(n, r), l.pending_plugin_ids ?? null)
          },
          retry: !1,
          refetchOnMount: "always",
          staleTime: d.D.ONE_MINUTE,
        }
      }),
      p = (0, r.zR)({ id: "sharedDot.connections.editPendingRequest", defaultMessage: "Edit pending request" }),
      m = (0, n.i1)(c.u, (e, { get: t }) => {
        if (!e || !t(i.jO, e.accountId)) return !1
        let { data: a } = t(i.XR, { ...e, userId: t(l.o8), useFreshCache: !0 })
        return a?.request?.status === "open"
      }),
      g = (0, n.bD)(c.u, (e) => new Set(), void 0, { autoDispose: d.D.ONE_MINUTE }),
      f = (0, n.i1)(c.u, (e, { get: t }) => {
        if (e?.serviceAccountId == null || !t(i.jO, e.accountId)) return new Set()
        let a = t(u, e),
          n = new Set(a.data),
          r = t(l.o8)
        for (let s of t(g, { target: e, userId: r })) {
          let l = t(
              i.XR,
              { accountId: e.accountId, dotServiceAccountId: e.serviceAccountId, userId: r, pluginId: s },
              { enabled: !1 },
            ),
            o = null != a.data && a.dataUpdatedAt >= l.dataUpdatedAt + d.D.ONE_MINUTE
          l.data?.request?.status !== "open" || o || n.add(s)
        }
        return n
      })
    function h(e) {
      return null != e && (0, s.Y)(e.replace(/^plugin_/, ""))
    }
    a.d(
      t,
      {},
      {
        _d: m,
        _t: h,
        aU: function (e) {
          return null != e.id && null != e.connectorId && ![e.id, e.connectorId, e.connectionAppId].some(h)
        },
        g7: function (e, t, a) {
          let n = e.get(l.o8)
          e.set(g, { target: t, userId: n }, (e) => new Set(e).add(a))
        },
        nX: p,
        tf: f,
      },
    )
  },
  PpgJ(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("JyQW"),
      l = a("oo8q"),
      o = a("AApV"),
      i = a("Uokk"),
      c = a("H5Qk"),
      d = a("VsZQ"),
      u = a("FvYa"),
      p = a("ygO2"),
      m = a("MrQ5"),
      g = a("bVeK"),
      f = a("RNul"),
      h = a("F0xz"),
      x = a("AWNZ")
    function b() {
      let e,
        t = (0, r.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, n.jsx)(i.A, {
              id: "sharedDot.connections.personalSharingBlocked",
              defaultMessage: "Your workspace admin has turned off personal connection sharing for this app",
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    let v = ["read_only", "read_write"],
      y = ["off", ...v],
      w = (0, c.YK)({
        off: { id: "sharedDot.connections.off", defaultMessage: "Off" },
        read_only: { id: "sharedDot.connections.readOnly", defaultMessage: "Read-only" },
        read_write: { id: "sharedDot.connections.readWrite", defaultMessage: "Read and write" },
      })
    a.d(
      t,
      {},
      {
        c: b,
        x: function (e) {
          let t,
            a,
            c,
            j = (0, r.c)(112),
            C = (0, d.A)(),
            k = (0, l.useDirection)(),
            A = (0, o.useId)(),
            N = e.accountLabel,
            I =
              e.description ??
              (!1 === e.showConnectorName || e.accountLabel === e.connectorName ? void 0 : e.connectorName)
          if ("checked" in e) {
            let a
            ;(j[0] !== k ||
            j[1] !== e.checked ||
            j[2] !== e.disabled ||
            j[3] !== e.disabledReason ||
            j[4] !== e.onToggle ||
            j[5] !== e.ownershipDescriptionId ||
            j[6] !== A
              ? ((a = (t) =>
                  (0, n.jsxs)(n.Fragment, {
                    children: [
                      null != e.disabledReason && (0, n.jsx)("span", { hidden: !0, id: A, children: e.disabledReason }),
                      (0, n.jsx)(s.m, {
                        content: e.disabledReason,
                        side: "rtl" === k ? "right" : "left",
                        children: (0, n.jsx)(h.l, {
                          ...t,
                          "aria-describedby":
                            [t["aria-describedby"], e.ownershipDescriptionId, null == e.disabledReason ? void 0 : A]
                              .filter(Boolean)
                              .join(" ") || void 0,
                          checked: e.checked,
                          disabled: e.disabled,
                          focusableWhenDisabled: null != e.disabledReason,
                          onChange: e.onToggle,
                        }),
                      }),
                    ],
                  })),
                (j[0] = k),
                (j[1] = e.checked),
                (j[2] = e.disabled),
                (j[3] = e.disabledReason),
                (j[4] = e.onToggle),
                (j[5] = e.ownershipDescriptionId),
                (j[6] = A),
                (j[7] = a))
              : (a = j[7]),
              (t = a))
          } else if (null != e.onReconnect) {
            let a, r, s, l
            ;(j[8] !== C || j[9] !== e
              ? ((a =
                  null == e.capability
                    ? (0, n.jsx)(i.A, {
                        id: "sharedDot.connections.reconnect.share",
                        defaultMessage: "Sign in again to share this account",
                      })
                    : (0, n.jsxs)(n.Fragment, {
                        children: [
                          (0, n.jsx)(i.A, {
                            id: "sharedDot.connections.reconnect.resume",
                            defaultMessage:
                              "Sign in again to restore {access, select, read_only {read-only} other {read and write}} access",
                            values: { access: e.capability },
                          }),
                          " ",
                          (0, n.jsx)(p.$, {
                            type: "button",
                            size: "inline",
                            color: "ghostSecondary",
                            className: "inline-flex align-baseline underline",
                            disabled: e.disabled,
                            "aria-label": C.formatMessage(
                              {
                                id: "sharedDot.connections.reconnect.revokeLabel",
                                defaultMessage: "Remove access to {account}",
                              },
                              { account: e.accountLabel },
                            ),
                            onClick: () => e.onChange(null),
                            children: (0, n.jsx)(i.A, {
                              id: "sharedDot.connections.reconnect.revoke",
                              defaultMessage: "Remove access",
                            }),
                          }),
                        ],
                      })),
                (j[8] = C),
                (j[9] = e),
                (j[10] = a))
              : (a = j[10]),
              (I = a))
            let o = e.disabled,
              c = e.ownershipDescriptionId
            ;(j[11] !== C || j[12] !== e.accountLabel
              ? ((r = C.formatMessage(
                  { id: "sharedDot.connections.reconnect.label", defaultMessage: "Reconnect {account}" },
                  { account: e.accountLabel },
                )),
                (j[11] = C),
                (j[12] = e.accountLabel),
                (j[13] = r))
              : (r = j[13]),
              j[14] === Symbol.for("react.memo_cache_sentinel")
                ? ((s = (0, n.jsx)(i.A, { id: "sharedDot.connections.reconnect.action", defaultMessage: "Reconnect" })),
                  (j[14] = s))
                : (s = j[14]),
              j[15] !== e.disabled || j[16] !== e.onReconnect || j[17] !== e.ownershipDescriptionId || j[18] !== r
                ? ((l = (0, n.jsx)(p.$, {
                    type: "button",
                    color: "secondary",
                    size: "compact",
                    disabled: o,
                    "aria-describedby": c,
                    "aria-label": r,
                    onClick: e.onReconnect,
                    children: s,
                  })),
                  (j[15] = e.disabled),
                  (j[16] = e.onReconnect),
                  (j[17] = e.ownershipDescriptionId),
                  (j[18] = r),
                  (j[19] = l))
                : (l = j[19]),
              (t = l))
          } else {
            let a,
              r,
              s,
              l,
              o,
              c,
              d,
              u,
              x,
              k,
              A,
              _,
              M,
              S,
              D,
              q,
              R,
              E,
              L,
              z,
              P,
              U = e.linkSharingBlocked && e.hasSavedGrant,
              O = e.linkSharingBlocked && !e.hasSavedGrant,
              T = O ? null : e.capability,
              F = T ?? "off",
              B = e.disabled || O
            if (
              j[20] !== T ||
              j[21] !== F ||
              j[22] !== B ||
              j[23] !== C ||
              j[24] !== U ||
              j[25] !== e.accountLabel ||
              j[26] !== e.connectorName ||
              j[27] !== e.ownershipDescriptionId ||
              j[28] !== e.saving ||
              j[29] !== e.showSharingToggle
            ) {
              let t,
                i = C.formatMessage(w[F])
              ;((s =
                U && null != T
                  ? C.formatMessage(
                      { id: "sharedDot.connections.pausedAccess", defaultMessage: "{access} \xb7 Paused" },
                      { access: i },
                    )
                  : i),
                j[45] !== e.accountLabel
                  ? ((t = (0, n.jsx)("span", {
                      className: "block truncate",
                      title: e.accountLabel,
                      children: e.accountLabel,
                    })),
                    (j[45] = e.accountLabel),
                    (j[46] = t))
                  : (t = j[46]),
                (l = t),
                (r = m.Ab),
                (D = "end"),
                (d = B),
                (a = p.$),
                (o = "button"),
                (c = e.showSharingToggle ? "inline" : "toolbar"),
                (u = e.showSharingToggle ? "ghostMuted" : "ghost"),
                (x = e.showSharingToggle ? "small" : void 0),
                (k = e.showSharingToggle ? "max-w-full" : void 0),
                (A = B),
                (_ = e.saving),
                (M = e.ownershipDescriptionId),
                (S = C.formatMessage(
                  {
                    id: "sharedDot.connections.accountAccess",
                    defaultMessage: "{connector} \xb7 {account} \xb7 {access}",
                  },
                  { connector: e.connectorName, account: e.accountLabel, access: s },
                )),
                (j[20] = T),
                (j[21] = F),
                (j[22] = B),
                (j[23] = C),
                (j[24] = U),
                (j[25] = e.accountLabel),
                (j[26] = e.connectorName),
                (j[27] = e.ownershipDescriptionId),
                (j[28] = e.saving),
                (j[29] = e.showSharingToggle),
                (j[30] = a),
                (j[31] = r),
                (j[32] = s),
                (j[33] = l),
                (j[34] = o),
                (j[35] = c),
                (j[36] = d),
                (j[37] = u),
                (j[38] = x),
                (j[39] = k),
                (j[40] = A),
                (j[41] = _),
                (j[42] = M),
                (j[43] = S),
                (j[44] = D))
            } else
              ((a = j[30]),
                (r = j[31]),
                (s = j[32]),
                (l = j[33]),
                (o = j[34]),
                (c = j[35]),
                (d = j[36]),
                (u = j[37]),
                (x = j[38]),
                (k = j[39]),
                (A = j[40]),
                (_ = j[41]),
                (M = j[42]),
                (S = j[43]),
                (D = j[44]))
            ;(j[47] !== s || j[48] !== F || j[49] !== e.accountLabel || j[50] !== e.showSharingToggle
              ? ((q = e.showSharingToggle
                  ? (0, n.jsx)(i.A, {
                      id: "sharedDot.creation.accountAccessSubtitle",
                      defaultMessage: "{account} \xb7 {access, select, read_write {Read and write} other {Read-only}}",
                      values: { account: e.accountLabel, access: F },
                    })
                  : s),
                (j[47] = s),
                (j[48] = F),
                (j[49] = e.accountLabel),
                (j[50] = e.showSharingToggle),
                (j[51] = q))
              : (q = j[51]),
              j[52] !== e.saving
                ? ((R = e.saving ? (0, n.jsx)(f.y, { as: "span", className: "size-4" }) : (0, n.jsx)(g.Aq_, {})),
                  (j[52] = e.saving),
                  (j[53] = R))
                : (R = j[53]),
              j[54] !== a ||
              j[55] !== o ||
              j[56] !== c ||
              j[57] !== q ||
              j[58] !== R ||
              j[59] !== u ||
              j[60] !== x ||
              j[61] !== k ||
              j[62] !== A ||
              j[63] !== _ ||
              j[64] !== M ||
              j[65] !== S
                ? ((E = (0, n.jsxs)(a, {
                    type: o,
                    size: c,
                    color: u,
                    radius: x,
                    className: k,
                    disabled: A,
                    "aria-busy": _,
                    "aria-describedby": M,
                    "aria-label": S,
                    children: [q, R],
                  })),
                  (j[54] = a),
                  (j[55] = o),
                  (j[56] = c),
                  (j[57] = q),
                  (j[58] = R),
                  (j[59] = u),
                  (j[60] = x),
                  (j[61] = k),
                  (j[62] = A),
                  (j[63] = _),
                  (j[64] = M),
                  (j[65] = S),
                  (j[66] = E))
                : (E = j[66]))
            let $ = e.showSharingToggle ? v : y
            if (j[67] !== C || j[68] !== e || j[69] !== $) {
              let t
              ;(j[71] !== C || j[72] !== e
                ? ((t = (t) => {
                    let a = "off" === t ? null : t
                    return (0, n.jsx)(
                      m.ms.RadioItem,
                      {
                        value: t,
                        disabled: e.canChoose?.(a) === !1,
                        onSelect: () => e.onChange(a),
                        children: C.formatMessage(w[t]),
                      },
                      t,
                    )
                  }),
                  (j[71] = C),
                  (j[72] = e),
                  (j[73] = t))
                : (t = j[73]),
                (L = $.map(t)),
                (j[67] = C),
                (j[68] = e),
                (j[69] = $),
                (j[70] = L))
            } else L = j[70]
            ;(j[74] !== F || j[75] !== L
              ? ((z = (0, n.jsx)(m.ms.RadioGroup, { value: F, children: L })), (j[74] = F), (j[75] = L), (j[76] = z))
              : (z = j[76]),
              j[77] !== r || j[78] !== d || j[79] !== E || j[80] !== z || j[81] !== D
                ? ((P = (0, n.jsx)(r, { align: D, disabled: d, triggerButton: E, children: z })),
                  (j[77] = r),
                  (j[78] = d),
                  (j[79] = E),
                  (j[80] = z),
                  (j[81] = D),
                  (j[82] = P))
                : (P = j[82]))
            let W = P
            if (e.showSharingToggle) {
              let a, r, s, o
              ;((N = e.connectorName), (I = null == T ? l : W))
              let i = null == T ? "read_only" : null,
                c = null != T
              ;(j[83] !== B || j[84] !== i || j[85] !== e.canChoose
                ? ((a = B || e.canChoose?.(i) === !1), (j[83] = B), (j[84] = i), (j[85] = e.canChoose), (j[86] = a))
                : (a = j[86]),
                j[87] !== C || j[88] !== e.accountLabel || j[89] !== e.connectorName
                  ? ((r = C.formatMessage(
                      { id: "sharedDot.creation.shareAccount", defaultMessage: "Share {connector} ({account})" },
                      { connector: e.connectorName, account: e.accountLabel },
                    )),
                    (j[87] = C),
                    (j[88] = e.accountLabel),
                    (j[89] = e.connectorName),
                    (j[90] = r))
                  : (r = j[90]),
                j[91] !== e ? ((s = (t) => e.onChange(t ? "read_only" : null)), (j[91] = e), (j[92] = s)) : (s = j[92]),
                j[93] !== c || j[94] !== a || j[95] !== r || j[96] !== s
                  ? ((o = (0, n.jsx)(h.l, { checked: c, disabled: a, ariaLabel: r, onChange: s })),
                    (j[93] = c),
                    (j[94] = a),
                    (j[95] = r),
                    (j[96] = s),
                    (j[97] = o))
                  : (o = j[97]),
                (t = o))
            } else t = W
            if (U) {
              let e
              ;(j[98] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(i.A, {
                    id: "sharedDot.connections.personalSharingPaused",
                    defaultMessage:
                      "Your admin has paused sharing for this app. Access can resume if your admin allows sharing again. Choose Off to revoke access.",
                  })),
                  (j[98] = e))
                : (e = j[98]),
                (I = e))
            } else if (O) {
              let t,
                a,
                r = e.showSharingToggle && l
              ;(j[99] === Symbol.for("react.memo_cache_sentinel")
                ? ((t = (0, n.jsx)(b, {})), (j[99] = t))
                : (t = j[99]),
                j[100] !== r
                  ? ((a = (0, n.jsxs)(n.Fragment, { children: [r, t] })), (j[100] = r), (j[101] = a))
                  : (a = j[101]),
                (I = a))
            }
          }
          return (
            j[102] !== e.connectorId || j[103] !== e.connectorName || j[104] !== e.icon || j[105] !== e.logoUrl
              ? ((a =
                  e.icon ??
                  (0, n.jsx)(u.R, {
                    alt: "",
                    size: 20,
                    connectorId: e.connectorId,
                    knownAppId: e.connectorName,
                    logoUrl: e.logoUrl,
                    fallback: (0, n.jsx)(g.Dli, {}),
                  })),
                (j[102] = e.connectorId),
                (j[103] = e.connectorName),
                (j[104] = e.icon),
                (j[105] = e.logoUrl),
                (j[106] = a))
              : (a = j[106]),
            j[107] !== t || j[108] !== I || j[109] !== N || j[110] !== a
              ? ((c = (0, n.jsx)(x.ic, {
                  controlSizing: "content",
                  size: "compact",
                  inset: !1,
                  label: N,
                  description: I,
                  icon: a,
                  control: t,
                })),
                (j[107] = t),
                (j[108] = I),
                (j[109] = N),
                (j[110] = a),
                (j[111] = c))
              : (c = j[111]),
            c
          )
        },
      },
    )
  },
  zlpj(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("fo2r"),
      l = a("AApV"),
      o = a("VsZQ"),
      i = a("Uokk"),
      c = a("ZZgR"),
      d = a("MrQ5"),
      u = a("bVeK"),
      p = a("E6P3"),
      m = a("RNul"),
      g = a("BiHj"),
      f = a("cuPz"),
      h = a("GEsy")
    a.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            a,
            x,
            b,
            v,
            y,
            w,
            j,
            C,
            k,
            A,
            N,
            I,
            _,
            M,
            S,
            D,
            q,
            R,
            E,
            L = (0, r.c)(72),
            {
              accountId: z,
              open: P,
              onOpenChange: U,
              label: O,
              modal: T,
              triggerButton: F,
              include: B,
              onSelect: $,
              installingId: W,
              children: K,
            } = e,
            V = (0, o.A)(),
            [H, Q] = (0, l.useState)("")
          L[0] !== H ? ((t = H.trim()), (L[0] = H), (L[1] = t)) : (t = L[1])
          let Z = (0, h.o)(t, 200)
          ;(L[2] !== z || L[3] !== Z
            ? ((a = { accountId: z, query: Z }), (L[2] = z), (L[3] = Z), (L[4] = a))
            : (a = L[4]),
            L[5] !== P ? ((x = { enabled: P }), (L[5] = P), (L[6] = x)) : (x = L[6]))
          let {
            data: Y,
            error: G,
            fetchNextPage: X,
            hasNextPage: J,
            isFetchingNextPage: ee,
            isLoading: et,
            refetch: ea,
          } = (0, s._U)(f.px, a, x)
          return (
            L[7] !== K ||
            L[8] !== Y ||
            L[9] !== G ||
            L[10] !== B ||
            L[11] !== W ||
            L[12] !== V ||
            L[13] !== et ||
            L[14] !== O ||
            L[15] !== T ||
            L[16] !== U ||
            L[17] !== $ ||
            L[18] !== P ||
            L[19] !== ea ||
            L[20] !== H ||
            L[21] !== F
              ? ((v = Y?.filter(B)),
                (b = g.i),
                (N = P),
                L[36] !== U
                  ? ((I = (e) => {
                      ;(e && Q(""), U(e))
                    }),
                    (L[36] = U),
                    (L[37] = I))
                  : (I = L[37]),
                (_ = O),
                (M = T),
                (S = H),
                (D = Q),
                L[38] !== V
                  ? ((y = V.formatMessage({
                      id: "sharedDot.profile.pluginSearchPlaceholder",
                      defaultMessage: "Search plugins\u2026",
                    })),
                    (L[38] = V),
                    (L[39] = y))
                  : (y = L[39]),
                (w = F),
                (j = K),
                L[40] !== G || L[41] !== ea
                  ? ((C =
                      null != G
                        ? (0, n.jsx)(c.G.Action, {
                            onClick: () => void ea(),
                            children: (0, n.jsx)(i.A, {
                              id: "sharedDot.profile.pluginCatalogRetryAction",
                              defaultMessage: "Couldn\u2019t load plugins. Retry",
                            }),
                          })
                        : null),
                    (L[40] = G),
                    (L[41] = ea),
                    (L[42] = C))
                  : (C = L[42]),
                L[43] !== et
                  ? ((k = et
                      ? (0, n.jsx)(d.ms.Message, { compact: !0, role: "status", children: (0, n.jsx)(m.y, {}) })
                      : null),
                    (L[43] = et),
                    (L[44] = k))
                  : (k = L[44]),
                (A = v?.map((e) =>
                  (0, n.jsx)(
                    c.G.Item,
                    {
                      value: e.id,
                      disabled: null != W,
                      icon:
                        null == e.logoPath
                          ? (0, n.jsx)(u.Dli, {})
                          : (0, n.jsx)(p.R, {
                              className: "size-full",
                              alt: "",
                              src: e.logoPath,
                              fallback: (0, n.jsx)(u.Dli, {}),
                            }),
                      rightIcon: W === e.id ? (0, n.jsx)(m.y, {}) : (0, n.jsx)(u.xFs, {}),
                      onSelect: () => $(e),
                      children: e.displayName,
                    },
                    e.id,
                  ),
                )),
                (L[7] = K),
                (L[8] = Y),
                (L[9] = G),
                (L[10] = B),
                (L[11] = W),
                (L[12] = V),
                (L[13] = et),
                (L[14] = O),
                (L[15] = T),
                (L[16] = U),
                (L[17] = $),
                (L[18] = P),
                (L[19] = ea),
                (L[20] = H),
                (L[21] = F),
                (L[22] = b),
                (L[23] = v),
                (L[24] = y),
                (L[25] = w),
                (L[26] = j),
                (L[27] = C),
                (L[28] = k),
                (L[29] = A),
                (L[30] = N),
                (L[31] = I),
                (L[32] = _),
                (L[33] = M),
                (L[34] = S),
                (L[35] = D))
              : ((b = L[22]),
                (v = L[23]),
                (y = L[24]),
                (w = L[25]),
                (j = L[26]),
                (C = L[27]),
                (k = L[28]),
                (A = L[29]),
                (N = L[30]),
                (I = L[31]),
                (_ = L[32]),
                (M = L[33]),
                (S = L[34]),
                (D = L[35])),
            L[45] !== v?.length || L[46] !== G || L[47] !== J || L[48] !== et
              ? ((q =
                  et || null != G || J || v?.length !== 0
                    ? null
                    : (0, n.jsx)(d.ms.Message, {
                        compact: !0,
                        role: "status",
                        children: (0, n.jsx)(i.A, {
                          id: "sharedDot.profile.pluginCatalogEmpty",
                          defaultMessage: "No plugins found",
                        }),
                      })),
                (L[45] = v?.length),
                (L[46] = G),
                (L[47] = J),
                (L[48] = et),
                (L[49] = q))
              : (q = L[49]),
            L[50] !== G || L[51] !== X || L[52] !== J || L[53] !== W || L[54] !== ee
              ? ((R =
                  J && null == G
                    ? (0, n.jsx)(c.G.Item, {
                        value: "load-more",
                        disabled: ee || null != W,
                        onSelect: () => void X(),
                        children: (0, n.jsx)(i.A, {
                          id: "sharedDot.profile.pluginCatalogMore",
                          defaultMessage: "Load more",
                        }),
                      })
                    : null),
                (L[50] = G),
                (L[51] = X),
                (L[52] = J),
                (L[53] = W),
                (L[54] = ee),
                (L[55] = R))
              : (R = L[55]),
            L[56] !== b ||
            L[57] !== y ||
            L[58] !== w ||
            L[59] !== j ||
            L[60] !== C ||
            L[61] !== k ||
            L[62] !== A ||
            L[63] !== q ||
            L[64] !== R ||
            L[65] !== N ||
            L[66] !== I ||
            L[67] !== _ ||
            L[68] !== M ||
            L[69] !== S ||
            L[70] !== D
              ? ((E = (0, n.jsxs)(b, {
                  open: N,
                  onOpenChange: I,
                  label: _,
                  modal: M,
                  search: S,
                  onSearchChange: D,
                  searchPlaceholder: y,
                  triggerButton: w,
                  children: [j, C, k, A, q, R],
                })),
                (L[56] = b),
                (L[57] = y),
                (L[58] = w),
                (L[59] = j),
                (L[60] = C),
                (L[61] = k),
                (L[62] = A),
                (L[63] = q),
                (L[64] = R),
                (L[65] = N),
                (L[66] = I),
                (L[67] = _),
                (L[68] = M),
                (L[69] = S),
                (L[70] = D),
                (L[71] = E))
              : (E = L[71]),
            E
          )
        },
      },
    )
  },
  FB0K(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("Uokk"),
      l = a("bVeK")
    a.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            a,
            o,
            i = (0, r.c)(4),
            { id: c } = e
          return (
            i[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, n.jsx)(l.Ko7, { className: "text-warning" })),
                (a = (0, n.jsx)(s.A, {
                  id: "orbit.customInstructions.workspacePriority",
                  defaultMessage:
                    "Workspace instructions take priority. If the combined instructions are too long, some of yours may be left out.",
                })),
                (i[0] = t),
                (i[1] = a))
              : ((t = i[0]), (a = i[1])),
            i[2] !== c
              ? ((o = (0, n.jsxs)("p", {
                  id: c,
                  className: "flex items-start gap-2 text-sm text-secondary",
                  children: [t, a],
                })),
                (i[2] = c),
                (i[3] = o))
              : (o = i[3]),
            o
          )
        },
      },
    )
  },
  rTPf(e, t, a) {
    var n = a("CpsU"),
      r = a.n(n),
      s = a("fo2r"),
      l = a("meUz"),
      o = a("SPnB"),
      i = a("Kwur"),
      c = a("hlkZ"),
      d = a("AOG7"),
      u = a("OWtl"),
      p = a("Wuyk"),
      m = a("rvFo")
    let g = (0, s.T1)(u.u, ({ accountId: e, userId: t, namesOnly: a = !1 }, { scope: n }) => {
        let s = null
        return (o, d) => {
          d.throwIfAborted()
          let u = (0, l.udX)()
          if (s?.account?.signal.aborted || null == s) {
            let l = { lookups: [{ accountUserId: o, signal: d, result: u }] }
            s = l
            let p = (0, c.hI)(n, e, t)
            ;((l.account = p),
              setTimeout(() => {
                s === l && (s = null)
                let t = l.lookups.filter((e) => !e.signal.aborted || (e.result.reject(e.signal.reason), !1))
                Promise.all(
                  r()(t, 50).map(async (t) => {
                    try {
                      p.signal.throwIfAborted()
                      let n = await i.Request.safeGet("/spaces/people", {
                        parameters: {
                          query: {
                            account_id: e,
                            ...(a ? { names_only: !0 } : { include_profile_details: !0 }),
                            account_user_ids: t.map((e) => e.accountUserId),
                            limit: t.length,
                          },
                        },
                        signal: p.signal,
                      })
                      for (let e of (p.signal.throwIfAborted(), t))
                        e.result.resolve(n.items.find((t) => t.account_user_id === e.accountUserId) ?? null)
                    } catch (e) {
                      for (let a of t) a.result.reject(e)
                    }
                  }),
                ).finally(p.stop)
              }, 0))
          } else s.lookups.push({ accountUserId: o, signal: d, result: u })
          return u.promise
        }
      }),
      f = (0, s.vU)(u.u, (e, { get: t }) => {
        let a = t(c.DO),
          n = t(o.chatGptAuthenticatedUserId$),
          r = t(o.kf),
          s = null == a ? null : t(g, { accountId: a, userId: n })
        return {
          enabled: null != a && null != n && "loaded" === r.status && "workspace" === r.structure,
          queryKey: ["space-person", a, n, e],
          staleTime: 3e5,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (null == s) throw Error("account id is required")
            let a = await s(e, t)
            return (t.throwIfAborted(), a)
          },
        }
      }),
      h = (0, s.vU)(u.u, (e, { get: t }) => {
        let a = t(c.DO),
          n = t(o.chatGptAuthenticatedUserId$),
          r = t(o.kf),
          s =
            "loaded" === r.status
              ? "workspace" === r.structure
              : "workspace" === r.structureAtLogin && a === t(o.chatGptAuthenticatedAccountId$)
        return {
          enabled: null != a && null != n && s,
          queryKey: ["space-person-name", a, n, e],
          staleTime: 3e5,
          retry: !1,
          queryFn: async ({ signal: r }) => {
            if (null == a) return null
            let s = t(g, { accountId: a, userId: n, namesOnly: !0 }),
              l = await s(e, r)
            return (r.throwIfAborted(), l?.name?.trim() || null)
          },
        }
      }),
      x = (0, s.i1)(u.u, (e, { get: t }) => {
        if (null == e) return null
        let a = t(f, e, { enabled: !1 }).data?.name?.trim()
        if (a) return a
        let n = t(h, e)
        return n.isError ? t(f, e).data?.name?.trim() || null : (n.data ?? null)
      }),
      b = (0, s.vU)(u.u, (e, { get: t, scope: a }) => {
        let n = t(c.DO),
          r = t(o.chatGptAuthenticatedUserId$)
        return {
          enabled: null != n && n === t(o.Ys) && e.length > 0,
          queryKey: ["space-people", n, r, e],
          staleTime: m.D.THIRTY_SECONDS,
          gcTime: m.D.ONE_MINUTE,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (
              (await new Promise((e, a) => {
                let n = () => {
                    ;(clearTimeout(r), a(new DOMException("Aborted", "AbortError")))
                  },
                  r = setTimeout(() => {
                    ;(t.removeEventListener("abort", n), e())
                  }, 150)
                ;(t.addEventListener("abort", n, { once: !0 }), t.aborted && n())
              }),
              null == n)
            )
              throw Error("account id is required")
            let s = (0, c.hI)(a, n, r),
              l = AbortSignal.any([t, s.signal])
            try {
              l.throwIfAborted()
              let t = await (0, d.We)(n, e, l)
              for (let e of (l.throwIfAborted(), t)) {
                let t = a.query.snapshot(f, e.account_user_id),
                  n = t.getData(),
                  r = e.profile_username === n?.profile_username,
                  s = {
                    ...n,
                    ...e,
                    name: e.name ?? n?.name ?? null,
                    profile_username: r ? n?.profile_username : null,
                    profile_url: r ? n?.profile_url : null,
                  }
                ;((s.avatar_url = s.avatar_url ?? n?.avatar_url),
                  t.setData(s, { updatedAt: r ? (a.queryClient.getQueryState(t.queryKey)?.dataUpdatedAt ?? 0) : 0 }))
              }
              return t.map((e) => ({ ...e, name: e.name ?? null }))
            } finally {
              s.stop()
            }
          },
        }
      }),
      v = (0, s.i1)(u.u, (e, { get: t }) => (null == e || null == t(c.DO) ? null : (t(f, e).data?.avatar_url ?? null))),
      y = (0, s.i1)(u.u, (e, { get: t }) => (null == e ? null : t(f, e).data?.name?.trim() || null))
    a.d(t, {}, { DC: b, Ks: f, ik: y, tg: v, xW: x })
  },
  L8Xn(e, t, a) {
    var n = a("H5Qk"),
      r = a("Zpwo")
    let s = (0, n.YK)({
      noAccountIdentity: {
        id: "plugins.detail.accounts.noAccountIdentity",
        defaultMessage: "{connectorName} (no account linked)",
      },
      accountIdentityFallback: { id: "plugins.detail.accounts.accountIdentityFallback", defaultMessage: "Account" },
      personalizedAccountIdentityFallback: {
        id: "plugins.detail.accounts.personalizedAccountIdentityFallback",
        defaultMessage: "{userName}'s {appName} account",
      },
      holderAccountIdentityFallback: {
        id: "plugins.detail.accounts.holderAccountIdentityFallback",
        defaultMessage: "{userName}'s account",
      },
      appAccountIdentityFallback: {
        id: "plugins.detail.accounts.appAccountIdentityFallback",
        defaultMessage: "{appName} account",
      },
    })
    a.d(
      t,
      {},
      {
        $: s,
        w: function (e, t, { appName: a, userName: n, userId: l }) {
          let o = (0, r.zC)(t, n, l),
            i = (0, r.nA)(t)
          return null != i
            ? i
            : "NONE" === t.auth_type && a
              ? e.formatMessage(s.noAccountIdentity, { connectorName: a })
              : o && a
                ? e.formatMessage(s.personalizedAccountIdentityFallback, { userName: o, appName: a })
                : o
                  ? e.formatMessage(s.holderAccountIdentityFallback, { userName: o })
                  : a
                    ? e.formatMessage(s.appAccountIdentityFallback, { appName: a })
                    : e.formatMessage(s.accountIdentityFallback)
        },
      },
    )
  },
  BiHj(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("ZZgR")
    a.d(
      t,
      {},
      {
        i: function (e) {
          let t,
            a,
            l,
            o,
            i = (0, r.c)(18),
            {
              children: c,
              label: d,
              modal: u,
              onOpenChange: p,
              onSearchChange: m,
              open: g,
              portalContainer: f,
              search: h,
              searchPlaceholder: x,
              triggerButton: b,
            } = e,
            v = u ? "sticky top-0 z-10 bg-surface-elevated-secondary" : void 0
          return (
            i[0] !== m || i[1] !== h || i[2] !== x || i[3] !== v
              ? ((t = (0, n.jsx)(s.G.Input, { className: v, placeholder: x, value: h, onValueChange: m })),
                (i[0] = m),
                (i[1] = h),
                (i[2] = x),
                (i[3] = v),
                (i[4] = t))
              : (t = i[4]),
            i[5] !== c ? ((a = (0, n.jsx)(s.G.List, { children: c })), (i[5] = c), (i[6] = a)) : (a = i[6]),
            i[7] !== d || i[8] !== t || i[9] !== a
              ? ((l = (0, n.jsxs)(s.G.Root, { label: d, children: [t, a] })),
                (i[7] = d),
                (i[8] = t),
                (i[9] = a),
                (i[10] = l))
              : (l = i[10]),
            i[11] !== u || i[12] !== p || i[13] !== g || i[14] !== f || i[15] !== l || i[16] !== b
              ? ((o = (0, n.jsx)(s.A, {
                  modal: u,
                  open: g,
                  onOpenChange: p,
                  align: "end",
                  contentWidth: "panelWide",
                  contentMaxHeight: "list",
                  portalContainer: f,
                  triggerButton: b,
                  children: l,
                })),
                (i[11] = u),
                (i[12] = p),
                (i[13] = g),
                (i[14] = f),
                (i[15] = l),
                (i[16] = b),
                (i[17] = o))
              : (o = i[17]),
            o
          )
        },
      },
    )
  },
  k7G6(e, t, a) {
    var n = a("meUz")
    function r(e) {
      return s({ pluginId: e, pluginName: e, remoteMarketplaceName: n.vT_, hostId: n.iwv })
    }
    function s(e) {
      return (0, n.Ctf)(e)
    }
    ;(a("Ot7V"),
      a("G5p6"),
      a.d(
        t,
        {},
        {
          Ct: s,
          Uz: function (e, t, a) {
            t(r(e), a)
          },
          l$: r,
        },
      ))
  },
  WT8y(e, t, a) {
    var n = a("oo2L")
    a.d(
      t,
      {},
      {
        Q: function (e, t) {
          let a = new URL(`/plugins/${encodeURIComponent(e)}`, "https://chatgpt.com")
          return (
            a.searchParams.set("no_universal_links", "1"),
            1 === t && (a.hash = `settings/Plugins/${encodeURIComponent(e)}?product-sku=CODEX`),
            a.toString()
          )
        },
        x: function ({ appId: e, installUrl: t, remotePluginId: a }) {
          let r = new URL(
            null == a ? "/plugins" : `/plugins/${encodeURIComponent(a)}`,
            t?.trim() || "https://chatgpt.com",
          )
          return (
            r.searchParams.set("no_universal_links", "1"),
            (r.hash =
              null == a
                ? `settings/Connectors?${new URLSearchParams({ connector: e, "product-sku": (0, n.MR)(), referrer: "codex" })}`
                : `settings/Plugins/${encodeURIComponent(a)}?product-sku=CODEX`),
            r.toString()
          )
        },
      },
    )
  },
  mYWF(e, t, a) {
    var n = a("meUz"),
      r = a("oo2L"),
      s = a("hOO0"),
      l = a("ReGc"),
      o = a("WT8y")
    async function i(e, { appId: t, appName: a }) {
      let o = await e.query.getOrFetch(l.a)
      return new URL(
        (0, r.Cj)({ id: (0, s.$)(t), name: a, installUrl: new URL(o.chatGptDesktopAuthOrigin ?? n.WaA).origin }),
      )
    }
    a.d(t, { Hd: () => i, Y2: () => o.x, x1: () => o.Q })
  },
  qr1N(e, t, a) {
    var n = a("CpsU"),
      r = a.n(n),
      s = a("hOO0"),
      l = a("IVVU"),
      o = a("Y6Vd"),
      i = a("NnK8")
    function c({ plugin: e, plugin_id: t }, a) {
      return null != t && a.has(t) ? "hidden" : null == e ? "unavailable" : (0, l.Dl)(e, a) ? "hidden" : "visible"
    }
    a.d(
      t,
      {},
      {
        Nl: function (e) {
          return {
            id: e.id,
            requestedId: e.requestedId,
            name: e.name,
            scope: e.scope,
            discoverability: e.discoverability,
            connectorId: e.connector_id,
            canonicalAppId: e.canonical_app_id,
          }
        },
        ZO: c,
        eM: function (e, t, a, n, d, u, p) {
          let m = e(i.I),
            g = new Map(),
            f = new Map(),
            h = new Map(),
            x = (e) => ((0, l.Dl)(e, m) ? "hidden" : "visible")
          for (let e of n) {
            let t = x(e)
            for (let a of (g.set(e.id, t),
            null != e.requestedId && g.set(e.requestedId, t),
            [e.canonicalAppId, e.connectorId]))
              null != a && h.set((0, s.$)(a), e.id)
          }
          for (let { connectorId: e, pluginId: t } of d) null != t && h.set((0, s.$)(e), t)
          let b = new Set(),
            v = !1,
            y = new Set(),
            w = new Set()
          for (let e of a) {
            let t = (0, s.$)(e.connectorId)
            if (m.has(e.connectorId) || m.has(t)) continue
            let a = e.pluginId ?? h.get(t)
            null == a ? w.add(t) : m.has(a) || g.has(a) || y.add(a)
          }
          for (let a of w) {
            let n = e(o.SN, { identity: t, appId: a })
            void 0 !== n.data
              ? f.set(a, a === p && null == n.data.plugin_id && null == n.data.plugin ? "visible" : c(n.data, m))
              : n.isError
                ? b.add(n.refetch)
                : (v = !0)
          }
          for (let e of r()([...y].sort(), 50)) {
            let t = u(e)
            if (null != t.data)
              for (let a of e) {
                let e = t.data.get(a)
                g.set(a, null == e ? "unavailable" : x(e))
              }
            else t.isError ? b.add(t.refetch) : t.isPending && (v = !0)
          }
          let j = (e) => (m.has(e) ? "hidden" : g.get(e))
          return {
            forPlugin: j,
            forConnection: function (e, t) {
              let a = (0, s.$)(e)
              if (m.has(e) || m.has(a)) return "hidden"
              let n = t ?? h.get(a)
              return null == n ? f.get(a) : j(n)
            },
            isPending: v,
            retries: b,
          }
        },
      },
    )
  },
  txYr(e, t, a) {
    var n = a("niyd"),
      r = a("Qj3r"),
      s = a("uc7r")
    a.d(
      t,
      {},
      {
        f: function (e, t) {
          let a,
            l,
            o = (0, n.c)(5)
          o[0] !== e ? ((a = (0, s.dZ)({ ...e, linkRefreshStrategy: "NONE" })), (o[0] = e), (o[1] = a)) : (a = o[1])
          let i = a,
            c = t && !!i.enabled
          return (
            o[2] !== i || o[3] !== c
              ? ((l = { ...i, staleTime: i.staleTime, enabled: c, refetchOnWindowFocus: "always" }),
                (o[2] = i),
                (o[3] = c),
                (o[4] = l))
              : (l = o[4]),
            (0, r.I)(l)
          )
        },
      },
    )
  },
  avF5(e, t, a) {
    a.d(t, { f: () => x })
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      l = a("AApV"),
      o = a("MrQ5"),
      i = a("v2mk"),
      c = a("VsZQ"),
      d = a("ygO2"),
      u = a("IxWh"),
      p = a("bVeK"),
      m = a("T1PX")
    function g(e) {
      let t,
        a,
        s,
        o,
        i,
        g,
        h,
        x,
        b,
        v,
        y,
        w,
        j,
        C,
        k,
        A,
        N,
        I,
        _,
        M,
        S,
        D,
        q,
        R = (0, r.c)(53)
      R[0] !== e
        ? (({ className: s, heading: i, disabled: o, children: a, itemCount: g, ...t } = e),
          (R[0] = e),
          (R[1] = t),
          (R[2] = a),
          (R[3] = s),
          (R[4] = o),
          (R[5] = i),
          (R[6] = g))
        : ((t = R[1]), (a = R[2]), (s = R[3]), (o = R[4]), (i = R[5]), (g = R[6]))
      let E = (0, c.A)(),
        L = (0, l.useId)(),
        z = (0, l.useId)(),
        P = (0, l.useRef)(null),
        U = (0, m.I)(),
        [O, T] = (0, l.useState)(!1),
        [F, B] = (0, l.useState)(!1)
      R[7] === Symbol.for("react.memo_cache_sentinel")
        ? ((h = function (e) {
            let t = "rtl" === getComputedStyle(e).direction,
              { minimum: a, maximum: n } = (0, u.b)(e, t ? "rtl" : "ltr")
            ;(T(t ? e.scrollLeft < n - 1 : e.scrollLeft > a + 1), B(t ? e.scrollLeft > a + 1 : e.scrollLeft < n - 1))
          }),
          (R[7] = h))
        : (h = R[7])
      let $ = h
      R[8] !== U
        ? ((x = function (e) {
            let t = P.current
            null != t &&
              t.scrollTo({
                left: (0, u.z)(t, e, "rtl" === getComputedStyle(t).direction ? "rtl" : "ltr"),
                behavior: U ? "instant" : "smooth",
              })
          }),
          (R[8] = U),
          (R[9] = x))
        : (x = R[9])
      let W = x
      ;(R[10] !== i || R[11] !== L
        ? ((b = (0, n.jsx)("h3", { id: L, className: "text-sm text-secondary", children: i })),
          (R[10] = i),
          (R[11] = L),
          (R[12] = b))
        : (b = R[12]),
        R[13] !== E
          ? ((v = E.formatMessage({ id: "appearanceOptionGroup.previous", defaultMessage: "Previous options" })),
            (R[13] = E),
            (R[14] = v))
          : (v = R[14]))
      let K = o || !O
      ;(R[15] !== W ? ((y = () => W(-1)), (R[15] = W), (R[16] = y)) : (y = R[16]),
        R[17] === Symbol.for("react.memo_cache_sentinel")
          ? ((w = (0, n.jsx)(p.z_d, { className: "rtl:rotate-180" })), (R[17] = w))
          : (w = R[17]),
        R[18] !== z || R[19] !== v || R[20] !== K || R[21] !== y
          ? ((j = (0, n.jsx)(d.$, {
              type: "button",
              color: "ghost",
              size: "toolbar",
              uniform: !0,
              "aria-controls": z,
              "aria-label": v,
              disabled: K,
              onClick: y,
              children: w,
            })),
            (R[18] = z),
            (R[19] = v),
            (R[20] = K),
            (R[21] = y),
            (R[22] = j))
          : (j = R[22]),
        R[23] !== E
          ? ((C = E.formatMessage({ id: "appearanceOptionGroup.next", defaultMessage: "Next options" })),
            (R[23] = E),
            (R[24] = C))
          : (C = R[24]))
      let V = o || !F
      return (
        R[25] !== W ? ((k = () => W(1)), (R[25] = W), (R[26] = k)) : (k = R[26]),
        R[27] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, n.jsx)(p.uM3, { className: "rtl:rotate-180" })), (R[27] = A))
          : (A = R[27]),
        R[28] !== z || R[29] !== V || R[30] !== k || R[31] !== C
          ? ((N = (0, n.jsx)(d.$, {
              type: "button",
              color: "ghost",
              size: "toolbar",
              uniform: !0,
              "aria-controls": z,
              "aria-label": C,
              disabled: V,
              onClick: k,
              children: A,
            })),
            (R[28] = z),
            (R[29] = V),
            (R[30] = k),
            (R[31] = C),
            (R[32] = N))
          : (N = R[32]),
        R[33] !== N || R[34] !== j
          ? ((I = (0, n.jsxs)("div", { className: "flex items-center", children: [j, N] })),
            (R[33] = N),
            (R[34] = j),
            (R[35] = I))
          : (I = R[35]),
        R[36] !== I || R[37] !== b
          ? ((_ = (0, n.jsxs)("div", { className: "flex items-center justify-between gap-3", children: [b, I] })),
            (R[36] = I),
            (R[37] = b),
            (R[38] = _))
          : (_ = R[38]),
        R[39] !== g
          ? ((M = (e) => {
              if (((P.current = e), null == e)) return
              let t = new ResizeObserver(() => $(e))
              if ((t.observe(e), g > 0)) for (let a of e.children) t.observe(a)
              return () => {
                ;(t.disconnect(), (P.current = null))
              }
            }),
            (R[39] = g),
            (R[40] = M))
          : (M = R[40]),
        R[41] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (e) => $(e.currentTarget)), (R[41] = S))
          : (S = R[41]),
        R[42] !== t || R[43] !== a || R[44] !== s || R[45] !== L || R[46] !== z || R[47] !== M
          ? ((D = (0, n.jsx)("div", {
              ...t,
              id: z,
              ref: M,
              className: s,
              role: "group",
              "aria-labelledby": L,
              onFocusCapture: f,
              onScroll: S,
              children: a,
            })),
            (R[42] = t),
            (R[43] = a),
            (R[44] = s),
            (R[45] = L),
            (R[46] = z),
            (R[47] = M),
            (R[48] = D))
          : (D = R[48]),
        R[49] !== L || R[50] !== _ || R[51] !== D
          ? ((q = (0, n.jsxs)("section", {
              className: "flex min-w-0 shrink-0 flex-col gap-2",
              "aria-labelledby": L,
              children: [_, D],
            })),
            (R[49] = L),
            (R[50] = _),
            (R[51] = D),
            (R[52] = q))
          : (q = R[52]),
        q
      )
    }
    function f(e) {
      e.target.matches(":focus-visible") &&
        e.target.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" })
    }
    let h = new Map([
      [
        "artwork-row",
        "horizontal-scroll-fade-mask hide-scrollbar grid grid-flow-col auto-cols-max gap-1 overflow-x-auto overflow-y-hidden",
      ],
      ["artwork-filled", "grid grid-cols-3 gap-2.5 sm:grid-cols-5"],
      ["artwork", "grid grid-cols-3 gap-2 md:grid-cols-4"],
    ])
    function x(e) {
      let t,
        a,
        c,
        d,
        u,
        p,
        m,
        f,
        x,
        b,
        v,
        y,
        w,
        j,
        C,
        k,
        A = (0, r.c)(40)
      A[0] !== e
        ? (({
            className: a,
            disabled: x,
            options: m,
            selectedId: f,
            variant: y,
            heading: c,
            fullBleed: b,
            fillArtwork: v,
            onChange: u,
            onPreview: p,
            loadingItems: d,
            ...t
          } = e),
          (A[0] = e),
          (A[1] = t),
          (A[2] = a),
          (A[3] = c),
          (A[4] = d),
          (A[5] = u),
          (A[6] = p),
          (A[7] = m),
          (A[8] = f),
          (A[9] = x),
          (A[10] = b),
          (A[11] = v),
          (A[12] = y))
        : ((t = A[1]),
          (a = A[2]),
          (c = A[3]),
          (d = A[4]),
          (u = A[5]),
          (p = A[6]),
          (m = A[7]),
          (f = A[8]),
          (x = A[9]),
          (b = A[10]),
          (v = A[11]),
          (y = A[12]))
      let N = void 0 !== x && x,
        I = void 0 !== b && b,
        _ = void 0 !== v && v,
        M = (0, l.useRef)(null),
        S = (0, l.useRef)(null)
      A[13] !== N || A[14] !== p || A[15] !== m
        ? ((w = function (e) {
            let t = m.find((t) => t.id === e)
            p?.(!N && t && !t.disabled ? t.id : null)
          }),
          (A[13] = N),
          (A[14] = p),
          (A[15] = m),
          (A[16] = w))
        : (w = A[16])
      let D = w
      if ((0, i.E)(y, "artwork", "artwork-row", "artwork-filled")) {
        let e,
          r,
          l = (0, s.A)("flex aspect-square w-full items-center justify-center rounded-2xl border p-2", {
            "bg-secondary-soft dark:bg-secondary-ghost-hover": "artwork-filled" === y,
            relative: _,
          }),
          o = _ && "absolute inset-0",
          i = !_ && ("artwork-filled" === y ? "size-13" : "size-16")
        A[17] !== o || A[18] !== i ? ((e = (0, s.A)(o, i)), (A[17] = o), (A[18] = i), (A[19] = e)) : (e = A[19])
        let p = e,
          x = m.map((e) =>
            (0, n.jsx)(
              "button",
              {
                type: "button",
                "aria-label": e.label,
                "aria-pressed": e.action ? void 0 : f === e.id,
                className: (0, s.A)(
                  l,
                  "cursor-interaction focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50",
                  e.action || f !== e.id
                    ? "border-transparent hover:bg-secondary-ghost-hover"
                    : "border-text ring-1 ring-text ring-inset",
                ),
                disabled: N || e.disabled,
                onPointerEnter: (t) => {
                  N || e.disabled || !t.isPrimary || "touch" === t.pointerType || ((M.current = e.id), D(e.id))
                },
                onPointerLeave: (t) => {
                  t.isPrimary && "touch" !== t.pointerType && M.current === e.id && ((M.current = null), D(S.current))
                },
                onFocus: (t) => {
                  !N && !e.disabled && t.currentTarget.matches(":focus-visible") && ((S.current = e.id), D(e.id))
                },
                onBlur: () => {
                  S.current === e.id && ((S.current = null), D(M.current))
                },
                onPointerDown: (t) => {
                  if (!N && !e.disabled && t.isPrimary) {
                    if ("touch" === t.pointerType) {
                      if (null == M.current && null == S.current) return
                      M.current = null
                    } else if (null == S.current) return
                    ;((S.current = null), D(M.current))
                  }
                },
                onClick: () => u(e.id),
                children: (0, n.jsx)("span", { className: p, children: e.icon }),
              },
              e.id,
            ),
          ),
          b = (0, n.jsxs)(n.Fragment, {
            children: [
              x,
              d &&
                Array.from({ length: d.count }, (e, t) =>
                  (0, n.jsx)(
                    "span",
                    {
                      className: (0, s.A)(l, "border-transparent"),
                      "aria-hidden": !0,
                      inert: !0,
                      children: (0, n.jsx)("span", { className: p, children: d.icon }),
                    },
                    t,
                  ),
                ),
            ],
          })
        A[20] !== a || A[21] !== I || A[22] !== y
          ? ((r = (0, s.A)(h.get(y), a, "artwork-row" === y && I && "-mx-6 scroll-px-6 px-6")),
            (A[20] = a),
            (A[21] = I),
            (A[22] = y),
            (A[23] = r))
          : (r = A[23])
        let v = r,
          w = null != d || void 0
        return "artwork-row" === y && null != c
          ? (0, n.jsx)(g, {
              ...t,
              className: v,
              heading: c,
              disabled: N,
              itemCount: m.length + (d?.count ?? 0),
              "aria-busy": w,
              children: b,
            })
          : (0, n.jsx)("div", { ...t, className: v, role: "group", "aria-busy": w, children: b })
      }
      A[24] !== a
        ? ((j = (0, s.A)("grid grid-cols-[repeat(auto-fit,minmax(36px,1fr))] justify-items-center gap-1", a)),
          (A[24] = a),
          (A[25] = j))
        : (j = A[25])
      let q = f ?? ""
      if (A[26] !== N || A[27] !== u || A[28] !== m || A[29] !== y) {
        let e
        ;(A[31] !== N || A[32] !== u || A[33] !== y
          ? ((e = (e) =>
              (0, n.jsx)(
                o.ms.RadioItem,
                {
                  "aria-label": e.label,
                  className: "swatch" === y ? "data-[state=checked]:ring-1 data-[state=checked]:ring-border" : void 0,
                  disabled: N || e.disabled,
                  value: e.id,
                  variant: y,
                  onSelect: () => u(e.id),
                  children: e.icon,
                },
                e.id,
              )),
            (A[31] = N),
            (A[32] = u),
            (A[33] = y),
            (A[34] = e))
          : (e = A[34]),
          (C = m.map(e)),
          (A[26] = N),
          (A[27] = u),
          (A[28] = m),
          (A[29] = y),
          (A[30] = C))
      } else C = A[30]
      return (
        A[35] !== t || A[36] !== j || A[37] !== q || A[38] !== C
          ? ((k = (0, n.jsx)(o.ms.RadioGroup, { ...t, className: j, value: q, children: C })),
            (A[35] = t),
            (A[36] = j),
            (A[37] = q),
            (A[38] = C),
            (A[39] = k))
          : (k = A[39]),
        k
      )
    }
  },
  BSnr(e, t, a) {
    a.d(t, { X: () => l })
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57")
    let l = Object.assign(
      function (e) {
        let t,
          a,
          l = (0, r.c)(6),
          { children: o, id: i, className: c } = e
        return (
          l[0] !== c ? ((t = (0, s.A)("flex flex-col", c)), (l[0] = c), (l[1] = t)) : (t = l[1]),
          l[2] !== o || l[3] !== i || l[4] !== t
            ? ((a = (0, n.jsx)("section", { id: i, className: t, children: o })),
              (l[2] = o),
              (l[3] = i),
              (l[4] = t),
              (l[5] = a))
            : (a = l[5]),
          a
        )
      },
      {
        Header: function (e) {
          let t,
            a,
            l,
            o,
            i,
            c,
            d,
            u = (0, r.c)(36),
            {
              title: p,
              subtitle: m,
              actions: g,
              actionsAlignment: f,
              className: h,
              size: x,
              showDivider: b,
              titleGap: v,
              spacing: y,
              subtitlePlacement: w,
              subtitleWrap: j,
            } = e,
            C = void 0 === x ? "default" : x,
            k = void 0 === y ? "default" : y,
            A = void 0 === w ? "below-title" : w,
            N = void 0 === j ? "balance" : j,
            I = null != p,
            _ = null != m,
            M = null != g,
            S = "compact" === C
          u[0] !== S || u[1] !== C || u[2] !== m || u[3] !== A || u[4] !== N
            ? ((t = m
                ? (0, n.jsx)("div", {
                    className: (0, s.A)(
                      "font-normal text-secondary group-data-[density=compact]/settings:text-wrap",
                      "balance" === N ? "text-balance" : "text-wrap",
                      S && "text-xs leading-4",
                      "overview" === C && "text-settings-overview-subtitle",
                      !S && "overview" !== C && "text-sm leading-[18px]",
                      "below-header" === A && "w-full",
                    ),
                    children: m,
                  })
                : null),
              (u[0] = S),
              (u[1] = C),
              (u[2] = m),
              (u[3] = A),
              (u[4] = N),
              (u[5] = t))
            : (t = u[5])
          let D = t
          if (!I && !_ && !M) {
            let e
            return (
              u[6] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, n.jsx)(n.Fragment, {})), (u[6] = e))
                : (e = u[6]),
              e
            )
          }
          let q =
              I &&
              (void 0 === b || b) &&
              "overview" !== C &&
              "[[data-settings-panel]_&]:border-b [[data-settings-panel]_&]:border-default",
            R = "below-header" === A ? "flex-wrap gap-x-4 gap-y-0.5" : "gap-4",
            E = _ && "compact" === k && "pb-2",
            L = _ && "compact" !== k && "pb-3",
            z = !_ && "overview" === C && "items-center pb-3"
          u[7] !== h ||
          u[8] !== _ ||
          u[9] !== S ||
          u[10] !== C ||
          u[11] !== k ||
          u[12] !== E ||
          u[13] !== L ||
          u[14] !== z ||
          u[15] !== q ||
          u[16] !== R
            ? ((a = (0, s.A)(
                "flex justify-between group-data-[density=compact]/settings:min-h-0 group-data-[density=compact]/settings:pb-3",
                q,
                R,
                E,
                L,
                z,
                !_ &&
                  "overview" !== C &&
                  (0, s.A)("items-center pb-1.5", "compact" === k ? "min-h-8" : "min-h-toolbar"),
                _ && S && "items-center",
                _ && !S && "items-start",
                h,
              )),
              (u[7] = h),
              (u[8] = _),
              (u[9] = S),
              (u[10] = C),
              (u[11] = k),
              (u[12] = E),
              (u[13] = L),
              (u[14] = z),
              (u[15] = q),
              (u[16] = R),
              (u[17] = a))
            : (a = u[17])
          let P =
            "none" === (void 0 === v ? "default" : v)
              ? "gap-0"
              : "gap-0.5 group-data-[density=compact]/settings:gap-0.75"
          ;(u[18] !== P ? ((l = (0, s.A)("flex min-w-0 flex-1 flex-col", P)), (u[18] = P), (u[19] = l)) : (l = u[19]),
            u[20] !== _ || u[21] !== C || u[22] !== p
              ? ((o = p
                  ? (0, n.jsx)("div", {
                      className: (0, s.A)(
                        "text-default group-data-[density=compact]/settings:text-lg group-data-[density=compact]/settings:leading-5",
                        "overview" === C ? "text-settings-overview-title font-settings-overview" : "font-medium",
                        "compact" === C && "text-sm leading-[18px]",
                        ("large" === C || ("default" === C && _)) && "text-lg",
                        ("base" === C || ("default" === C && !_)) && "text-base",
                      ),
                      children: p,
                    })
                  : null),
                (u[20] = _),
                (u[21] = C),
                (u[22] = p),
                (u[23] = o))
              : (o = u[23]))
          let U = "below-title" === A ? D : null
          ;(u[24] !== l || u[25] !== o || u[26] !== U
            ? ((i = (0, n.jsxs)("div", { className: l, children: [o, U] })),
              (u[24] = l),
              (u[25] = o),
              (u[26] = U),
              (u[27] = i))
            : (i = u[27]),
            u[28] !== g || u[29] !== f
              ? ((c = g
                  ? (0, n.jsx)("div", {
                      className: (0, s.A)("flex items-center gap-2", "end" === f && "self-end"),
                      children: g,
                    })
                  : null),
                (u[28] = g),
                (u[29] = f),
                (u[30] = c))
              : (c = u[30]))
          let O = "below-header" === A ? D : null
          return (
            u[31] !== a || u[32] !== i || u[33] !== c || u[34] !== O
              ? ((d = (0, n.jsxs)("div", { className: a, children: [i, c, O] })),
                (u[31] = a),
                (u[32] = i),
                (u[33] = c),
                (u[34] = O),
                (u[35] = d))
              : (d = u[35]),
            d
          )
        },
        Content: function (e) {
          let t,
            a,
            l = (0, r.c)(5),
            { children: o, className: i } = e
          return (
            l[0] !== i ? ((t = (0, s.A)("flex flex-col gap-1.5", i)), (l[0] = i), (l[1] = t)) : (t = l[1]),
            l[2] !== o || l[3] !== t
              ? ((a = (0, n.jsx)("div", { className: t, children: o })), (l[2] = o), (l[3] = t), (l[4] = a))
              : (a = l[4]),
            a
          )
        },
        Footer: function (e) {
          let t,
            a,
            l = (0, r.c)(6),
            { children: o, className: i, variant: c } = e,
            d =
              "action" === (void 0 === c ? "description" : c)
                ? "pt-4 text-sm leading-5"
                : "px-4 pt-1.5 text-xs leading-4"
          return (
            l[0] !== i || l[1] !== d
              ? ((t = (0, s.A)("text-balance text-secondary", d, i)), (l[0] = i), (l[1] = d), (l[2] = t))
              : (t = l[2]),
            l[3] !== o || l[4] !== t
              ? ((a = (0, n.jsx)("div", { className: t, children: o })), (l[3] = o), (l[4] = t), (l[5] = a))
              : (a = l[5]),
            a
          )
        },
      },
    )
  },
  odCE(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("Uokk"),
      l = a("RNul")
    a.d(
      t,
      {},
      {
        j: function (e) {
          let t,
            a,
            o,
            i = (0, r.c)(5),
            { children: c } = e
          return (
            i[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, n.jsx)(l.y, { className: "icon-xs shrink-0 text-secondary" })), (i[0] = t))
              : (t = i[0]),
            i[1] !== c
              ? ((a =
                  void 0 === c
                    ? (0, n.jsx)(s.A, { id: "settings.panel.loading", defaultMessage: "Loading settings\u2026" })
                    : c),
                (i[1] = c),
                (i[2] = a))
              : (a = i[2]),
            i[3] !== a
              ? ((o = (0, n.jsxs)("div", {
                  className: "flex items-center gap-2 py-2 text-sm text-secondary",
                  role: "status",
                  children: [t, (0, n.jsx)("span", { className: "text-balance", children: a })],
                })),
                (i[3] = a),
                (i[4] = o))
              : (o = i[4]),
            o
          )
        },
      },
    )
  },
  bZug(e, t, a) {
    a.d(
      t,
      {},
      {
        r: "flex flex-col [&>*:not(:last-child)]:relative [&>*:not(:last-child)]:after:pointer-events-none [&>*:not(:last-child)]:after:absolute [&>*:not(:last-child)]:after:inset-x-4 [&>*:not(:last-child)]:after:bottom-0 [&>*:not(:last-child)]:after:h-px [&>*:not(:last-child)]:after:bg-border [&>*:not(:last-child)]:after:content-['']",
        s: "flex flex-col [&>*:not(:last-child)]:border-b [&>*:not(:last-child)]:border-border",
      },
    )
  },
  AWNZ(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      l = a("AApV"),
      o = a("To5n"),
      i = a("bVeK")
    let c = { start: "items-start", center: "items-center" },
      d = {
        default: "text-sm",
        nested: "text-sm",
        stacked: "text-sm",
        featured: "text-base [[data-settings-standard-rows]_&]:text-sm",
        recommendation: "text-[13px] leading-[18.571429px]",
      },
      u = {
        default: { padding: "py-3", gap: "gap-6" },
        large: { padding: "py-4", gap: "gap-6" },
        nested: { padding: "min-h-10 py-0.5", gap: "gap-3" },
      },
      p = {
        compact: {
          regular: "gap-4 py-2",
          featured:
            "gap-6 min-h-11 py-2 [[data-settings-standard-rows]_&]:min-h-0 [[data-settings-standard-rows]_&]:gap-4",
        },
        default: { regular: "gap-6 py-3", featured: "gap-6 py-4 [[data-settings-standard-rows]_&]:py-3" },
      }
    function m(e) {
      return e.preventDefault()
    }
    function g(e) {
      let t,
        a,
        l,
        o,
        i,
        u,
        p,
        m,
        g = (0, r.c)(27),
        {
          label: f,
          labelId: h,
          labelSizing: x,
          description: b,
          descriptionId: v,
          icon: y,
          labelWeight: w,
          variant: j,
          verticalAlignment: C,
        } = e,
        k = c[C],
        A = "grow" === (void 0 === x ? "grow" : x) && "flex-1"
      ;(g[0] !== k || g[1] !== A
        ? ((t = (0, s.A)("flex min-w-0 gap-3", k, A)), (g[0] = k), (g[1] = A), (g[2] = t))
        : (t = g[2]),
        g[3] !== y
          ? ((a = null != y ? (0, n.jsx)("span", { className: "flex shrink-0", children: y }) : null),
            (g[3] = y),
            (g[4] = a))
          : (a = g[4]))
      let N =
          b &&
          "recommendation" !== j &&
          "[[data-settings-panel]_&]:not-in-data-[typography=overview]:gap-1 [[data-settings-panel]_&]:not-in-data-[typography=overview]:py-0.5",
        I = d[j]
      g[5] !== N || g[6] !== I
        ? ((l = (0, s.A)(
            "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[density=compact]/settings:leading-4.5",
            N,
            I,
          )),
          (g[5] = N),
          (g[6] = I),
          (g[7] = l))
        : (l = g[7])
      let _ = ("medium" === w || (null == w && "nested" !== j)) && "font-medium",
        M = null == w && "nested" === j && b && "[[data-settings-panel]_&]:font-medium"
      return (
        g[8] !== M || g[9] !== _
          ? ((o = (0, s.A)(
              "min-w-0 break-words text-default",
              _,
              M,
              "group-data-[typography=overview]/settings-surface:text-settings-overview-label group-data-[typography=overview]/settings-surface:font-settings-overview",
            )),
            (g[8] = M),
            (g[9] = _),
            (g[10] = o))
          : (o = g[10]),
        g[11] !== f || g[12] !== h || g[13] !== o
          ? ((i = (0, n.jsx)("div", { id: h, className: o, children: f })),
            (g[11] = f),
            (g[12] = h),
            (g[13] = o),
            (g[14] = i))
          : (i = g[14]),
        g[15] !== b || g[16] !== v || g[17] !== j
          ? ((u = b
              ? (0, n.jsx)("div", {
                  id: v,
                  className: (0, s.A)(
                    "min-w-0 text-xs leading-4 text-wrap break-words text-secondary group-data-[typography=overview]/settings-surface:font-normal",
                    "recommendation" !== j &&
                      "[[data-settings-panel]_&]:font-normal [[data-settings-panel]_&]:not-in-data-[typography=overview]:[font-size:inherit] [[data-settings-panel]_&]:not-in-data-[typography=overview]:[line-height:inherit]",
                  ),
                  children: b,
                })
              : null),
            (g[15] = b),
            (g[16] = v),
            (g[17] = j),
            (g[18] = u))
          : (u = g[18]),
        g[19] !== i || g[20] !== u || g[21] !== l
          ? ((p = (0, n.jsxs)("div", { className: l, children: [i, u] })),
            (g[19] = i),
            (g[20] = u),
            (g[21] = l),
            (g[22] = p))
          : (p = g[22]),
        g[23] !== p || g[24] !== t || g[25] !== a
          ? ((m = (0, n.jsxs)("div", { className: t, children: [a, p] })),
            (g[23] = p),
            (g[24] = t),
            (g[25] = a),
            (g[26] = m))
          : (m = g[26]),
        m
      )
    }
    a.d(
      t,
      {},
      {
        $5: function (e) {
          let t,
            a,
            l,
            o,
            i,
            c,
            d = (0, r.c)(18),
            { children: u, compactLabelInset: p, label: m, valueAlignment: g, variant: f } = e,
            h = void 0 === p || p,
            x = void 0 === g ? "start" : g,
            b = void 0 === f ? "default" : f,
            v =
              "compact" === b
                ? "h-[1.875rem] w-full grid-cols-[auto_minmax(0,1fr)] gap-x-6 overflow-x-hidden rounded-lg text-base leading-[18px] text-default electron:opacity-75"
                : "min-h-14 gap-1 py-2 ps-[var(--settings-line-item-inset,--spacing(4))] pe-4 sm:grid-cols-[160px_minmax(0,1fr)] sm:gap-[var(--settings-line-item-gap,--spacing(6))]"
          return (
            d[0] !== v ? ((t = (0, s.A)("grid items-center", v)), (d[0] = v), (d[1] = t)) : (t = d[1]),
            d[2] !== h || d[3] !== b
              ? ((a = (0, s.A)(
                  "min-w-0",
                  "compact" === b
                    ? (0, s.A)("flex items-center pe-2 text-start", h && "ps-1")
                    : "text-sm text-secondary",
                )),
                (d[2] = h),
                (d[3] = b),
                (d[4] = a))
              : (a = d[4]),
            d[5] !== m || d[6] !== a
              ? ((l = (0, n.jsx)("div", { className: a, children: m })), (d[5] = m), (d[6] = a), (d[7] = l))
              : (l = d[7]),
            d[8] !== x || d[9] !== b
              ? ((o = (0, s.A)(
                  "min-w-0",
                  "compact" === b
                    ? "flex items-center justify-end justify-self-stretch overflow-hidden"
                    : (0, s.A)("break-words whitespace-normal text-sm text-default", "end" === x && "text-end"),
                )),
                (d[8] = x),
                (d[9] = b),
                (d[10] = o))
              : (o = d[10]),
            d[11] !== u || d[12] !== o
              ? ((i = (0, n.jsx)("div", { className: o, children: u })), (d[11] = u), (d[12] = o), (d[13] = i))
              : (i = d[13]),
            d[14] !== t || d[15] !== l || d[16] !== i
              ? ((c = (0, n.jsxs)("div", { className: t, children: [l, i] })),
                (d[14] = t),
                (d[15] = l),
                (d[16] = i),
                (d[17] = c))
              : (c = d[17]),
            c
          )
        },
        ic: function (e) {
          let t,
            a,
            o,
            i,
            d = (0, r.c)(39),
            {
              label: u,
              labelSizing: m,
              labelWeight: f,
              layout: h,
              description: x,
              control: b,
              controlSizing: v,
              icon: y,
              className: w,
              id: j,
              inset: C,
              ref: k,
              size: A,
              searchAnchor: N,
              variant: I,
              verticalAlignment: _,
            } = e,
            M = void 0 === m ? "grow" : m,
            S = void 0 === h ? "default" : h,
            D = void 0 === v ? "minimum" : v,
            q = void 0 === C || C,
            R = void 0 === A ? "default" : A,
            E = void 0 === I ? "default" : I,
            L = void 0 === _ ? "center" : _,
            z = (0, l.useId)(),
            P = "split" === S && "default" === E,
            U = "default" === S && ("default" === E || "featured" === E || "recommendation" === E),
            O = null != u || null != x || null != y,
            T = "function" == typeof b,
            F = T && null != u ? `${z}-label` : void 0,
            B = T && x ? `${z}-description` : void 0,
            $ = N ?? j,
            W = null == N ? void 0 : -1,
            K = q && !P && "px-[var(--settings-row-padding-inline,--spacing(4))]",
            V =
              q &&
              "nested" === E &&
              "group-data-[density=form]/settings:px-[var(--settings-row-padding-inline,--spacing(5))]",
            H =
              "stacked" === E &&
              "flex flex-col items-stretch gap-1 py-3 group-data-[density=compact]/settings:gap-0.5 group-data-[density=compact]/settings:py-2.5 group-data-[density=compact]/settings:first:pt-3.5 group-data-[density=compact]/settings:last:pb-4",
            Q =
              "nested" === E &&
              "flex min-h-10 justify-between gap-3 py-2 max-sm:min-h-0 max-sm:flex-col max-sm:items-stretch group-data-[density=form]/settings:min-h-12 sm:group-data-[density=form]/settings:py-0",
            Z = "stacked" !== E && c[L],
            Y = P && "grid grid-cols-1 gap-2 px-0 py-4 sm:grid-cols-3"
          return (
            d[0] !== w ||
            d[1] !== U ||
            d[2] !== R ||
            d[3] !== K ||
            d[4] !== V ||
            d[5] !== H ||
            d[6] !== Q ||
            d[7] !== Z ||
            d[8] !== Y ||
            d[9] !== E
              ? ((t = (0, s.A)(
                  "@container/settings-row",
                  K,
                  V,
                  H,
                  Q,
                  Z,
                  Y,
                  U && ["flex justify-between", "featured" === E ? p[R].featured : p[R].regular],
                  "recommendation" === E && "dark:bg-secondary-ghost-hover",
                  w,
                )),
                (d[0] = w),
                (d[1] = U),
                (d[2] = R),
                (d[3] = K),
                (d[4] = V),
                (d[5] = H),
                (d[6] = Q),
                (d[7] = Z),
                (d[8] = Y),
                (d[9] = E),
                (d[10] = t))
              : (t = d[10]),
            d[11] !== x ||
            d[12] !== B ||
            d[13] !== O ||
            d[14] !== y ||
            d[15] !== u ||
            d[16] !== F ||
            d[17] !== M ||
            d[18] !== f ||
            d[19] !== E ||
            d[20] !== L
              ? ((a = O
                  ? (0, n.jsx)(g, {
                      label: u,
                      labelId: F,
                      labelSizing: M,
                      labelWeight: f,
                      description: x,
                      descriptionId: B,
                      icon: y,
                      variant: E,
                      verticalAlignment: L,
                    })
                  : null),
                (d[11] = x),
                (d[12] = B),
                (d[13] = O),
                (d[14] = y),
                (d[15] = u),
                (d[16] = F),
                (d[17] = M),
                (d[18] = f),
                (d[19] = E),
                (d[20] = L),
                (d[21] = a))
              : (a = d[21]),
            d[22] !== b ||
            d[23] !== D ||
            d[24] !== B ||
            d[25] !== T ||
            d[26] !== U ||
            d[27] !== F ||
            d[28] !== P ||
            d[29] !== E
              ? ((o =
                  null != b && !1 !== b
                    ? (0, n.jsx)("div", {
                        className: (0, s.A)(
                          "stacked" === E && "w-full",
                          "nested" === E && "flex min-w-0 flex-1 items-center justify-end max-sm:justify-stretch",
                          P &&
                            (0, s.A)(
                              "flex min-w-0 max-w-full items-center justify-end gap-2",
                              "sm:col-span-2",
                              "grow" === D && "w-full",
                            ),
                          U &&
                            (0, s.A)(
                              "flex max-w-full items-center justify-end gap-2",
                              "grow" === D ? "min-w-0 flex-1" : "shrink-0",
                              "minimum" === D &&
                                "min-w-[min(--spacing(40),40cqw)] empty:min-w-0 group-data-[typography=overview]/settings-surface:min-w-0",
                            ),
                        ),
                        children: T ? b({ "aria-labelledby": F, "aria-describedby": B }) : b,
                      })
                    : null),
                (d[22] = b),
                (d[23] = D),
                (d[24] = B),
                (d[25] = T),
                (d[26] = U),
                (d[27] = F),
                (d[28] = P),
                (d[29] = E),
                (d[30] = o))
              : (o = d[30]),
            d[31] !== k || d[32] !== N || d[33] !== t || d[34] !== a || d[35] !== o || d[36] !== $ || d[37] !== W
              ? ((i = (0, n.jsxs)("div", {
                  ref: k,
                  id: $,
                  "data-settings-search-entry": N,
                  tabIndex: W,
                  className: t,
                  children: [a, o],
                })),
                (d[31] = k),
                (d[32] = N),
                (d[33] = t),
                (d[34] = a),
                (d[35] = o),
                (d[36] = $),
                (d[37] = W),
                (d[38] = i))
              : (i = d[38]),
            i
          )
        },
        jj: function (e) {
          let t,
            a = (0, r.c)(2),
            { children: s } = e
          return (
            a[0] !== s
              ? ((t = (0, n.jsx)("span", { className: "text-xs text-secondary", children: s })), (a[0] = s), (a[1] = t))
              : (t = a[1]),
            t
          )
        },
        kG: function (e) {
          let t,
            a,
            l,
            i,
            c,
            d,
            p,
            f,
            h,
            x,
            b,
            v,
            y,
            w,
            j,
            C,
            k,
            A,
            N,
            I,
            _,
            M,
            S,
            D,
            q,
            R,
            E = (0, r.c)(64)
          E[0] !== e
            ? (({
                actions: t,
                actionsPlacement: v,
                ariaControls: a,
                ariaExpanded: l,
                ariaLabel: i,
                className: c,
                description: d,
                disabled: p,
                edgeRounding: y,
                highlightOnFocus: w,
                icon: f,
                label: x,
                searchAnchor: b,
                size: j,
                trailing: A,
                variant: C,
                wrapActions: k,
                ...h
              } = e),
              (E[0] = e),
              (E[1] = t),
              (E[2] = a),
              (E[3] = l),
              (E[4] = i),
              (E[5] = c),
              (E[6] = d),
              (E[7] = p),
              (E[8] = f),
              (E[9] = h),
              (E[10] = x),
              (E[11] = b),
              (E[12] = v),
              (E[13] = y),
              (E[14] = w),
              (E[15] = j),
              (E[16] = C),
              (E[17] = k),
              (E[18] = A))
            : ((t = E[1]),
              (a = E[2]),
              (l = E[3]),
              (i = E[4]),
              (c = E[5]),
              (d = E[6]),
              (p = E[7]),
              (f = E[8]),
              (h = E[9]),
              (x = E[10]),
              (b = E[11]),
              (v = E[12]),
              (y = E[13]),
              (w = E[14]),
              (j = E[15]),
              (C = E[16]),
              (k = E[17]),
              (A = E[18]))
          let L = void 0 === y ? "row" : y,
            z = void 0 === w || w,
            P = void 0 === j ? "default" : j,
            U = void 0 === C ? "default" : C,
            O = "recommendation" === U,
            T = !p && z,
            F = !p && null != t,
            B = "before-trailing" === (void 0 === v ? "end" : v) && F && null != A,
            $ = void 0 !== k && k && F && !B,
            W = u["nested" === U ? "nested" : P],
            K = $ && "basis-64",
            V = B ? "col-span-full row-start-1 grid grid-cols-subgrid" : "flex"
          E[19] !== c || E[20] !== B || E[21] !== W || E[22] !== K || E[23] !== V || E[24] !== U
            ? ((N = (0, s.A)(
                "min-w-0 flex-1 cursor-interaction items-center rounded-[inherit] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring disabled:cursor-default disabled:opacity-60",
                K,
                V,
                "empty" === U
                  ? "flex-col justify-center gap-4 px-6 py-10 text-center text-base text-tertiary select-none"
                  : (0, s.A)(
                      "px-[var(--settings-row-padding-inline,--spacing(4))] text-start",
                      W.padding,
                      B ? "gap-2" : W.gap,
                    ),
                c,
              )),
              (E[19] = c),
              (E[20] = B),
              (E[21] = W),
              (E[22] = K),
              (E[23] = V),
              (E[24] = U),
              (E[25] = N))
            : (N = E[25])
          let H = N
          ;(E[26] !== d || E[27] !== f || E[28] !== x || E[29] !== U
            ? ((I =
                "empty" === U
                  ? (0, n.jsxs)(n.Fragment, { children: [f, x] })
                  : (0, n.jsx)(g, { label: x, description: d, icon: f, variant: U, verticalAlignment: "center" })),
              (E[26] = d),
              (E[27] = f),
              (E[28] = x),
              (E[29] = U),
              (E[30] = I))
            : (I = E[30]),
            E[31] !== A
              ? ((_ =
                  null != A
                    ? (0, n.jsx)("div", { className: "col-start-3 flex shrink-0 items-center gap-2", children: A })
                    : null),
                (E[31] = A),
                (E[32] = _))
              : (_ = E[32]),
            E[33] !== I || E[34] !== _
              ? ((M = (0, n.jsxs)(n.Fragment, { children: [I, _] })), (E[33] = I), (E[34] = _), (E[35] = M))
              : (M = E[35]))
          let Q = M,
            Z = null == b ? void 0 : -1,
            Y = B ? "grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-2" : "flex",
            G = "row" === L,
            X = !p,
            J = !p && O,
            ee = T && O
          return (
            E[36] !== $ ||
            E[37] !== T ||
            E[38] !== O ||
            E[39] !== Y ||
            E[40] !== G ||
            E[41] !== X ||
            E[42] !== J ||
            E[43] !== ee
              ? ((S = (0, s.A)("group w-full items-center", Y, {
                  "flex-wrap": $,
                  "first:rounded-t-2xl last:rounded-b-2xl": G,
                  "dark:bg-secondary-ghost-hover": O,
                  "hover:bg-secondary-ghost-hover": X,
                  "focus-within:bg-secondary-ghost-hover": T,
                  "dark:hover:bg-background-secondary-soft-alpha": J,
                  "dark:focus-within:bg-background-secondary-soft-alpha": ee,
                })),
                (E[36] = $),
                (E[37] = T),
                (E[38] = O),
                (E[39] = Y),
                (E[40] = G),
                (E[41] = X),
                (E[42] = J),
                (E[43] = ee),
                (E[44] = S))
              : (S = E[44]),
            E[45] !== a || E[46] !== l || E[47] !== i || E[48] !== Q || E[49] !== p || E[50] !== h || E[51] !== H
              ? ((D =
                  null != h.to
                    ? (0, n.jsx)(o.N_, {
                        ...h,
                        className: H,
                        "aria-controls": a,
                        "aria-expanded": l,
                        "aria-label": i,
                        "aria-disabled": p || void 0,
                        tabIndex: p ? -1 : void 0,
                        onClick: p ? m : h.onClick,
                        children: Q,
                      })
                    : (0, n.jsx)("button", {
                        ...h,
                        className: H,
                        "aria-controls": a,
                        "aria-expanded": l,
                        "aria-label": i,
                        disabled: p,
                        type: "button",
                        children: Q,
                      })),
                (E[45] = a),
                (E[46] = l),
                (E[47] = i),
                (E[48] = Q),
                (E[49] = p),
                (E[50] = h),
                (E[51] = H),
                (E[52] = D))
              : (D = E[52]),
            E[53] !== t || E[54] !== $ || E[55] !== B || E[56] !== F
              ? ((q = F
                  ? (0, n.jsx)("div", {
                      className: (0, s.A)(
                        "flex shrink-0 items-center gap-1",
                        $ && "ms-auto max-w-full py-2",
                        B ? "relative col-start-2 row-start-1" : "pe-[var(--settings-row-padding-inline,--spacing(4))]",
                      ),
                      children: t,
                    })
                  : null),
                (E[53] = t),
                (E[54] = $),
                (E[55] = B),
                (E[56] = F),
                (E[57] = q))
              : (q = E[57]),
            E[58] !== b || E[59] !== Z || E[60] !== S || E[61] !== D || E[62] !== q
              ? ((R = (0, n.jsxs)("div", {
                  id: b,
                  "data-settings-search-entry": b,
                  tabIndex: Z,
                  className: S,
                  children: [D, q],
                })),
                (E[58] = b),
                (E[59] = Z),
                (E[60] = S),
                (E[61] = D),
                (E[62] = q),
                (E[63] = R))
              : (R = E[63]),
            R
          )
        },
        kf: function (e) {
          let t,
            a = (0, r.c)(2),
            { children: s } = e
          return (
            a[0] !== s
              ? ((t = (0, n.jsx)("span", { className: "text-tertiary", children: s })), (a[0] = s), (a[1] = t))
              : (t = a[1]),
            t
          )
        },
        lu: function (e) {
          let t,
            a,
            l,
            o,
            c,
            d,
            u,
            p,
            m,
            g,
            f = (0, r.c)(43),
            {
              id: h,
              ariaLabel: x,
              autoFocus: b,
              checked: v,
              description: y,
              highlightSelected: w,
              indicator: j,
              label: C,
              name: k,
              onChange: A,
              onClick: N,
              value: I,
              variant: _,
            } = e,
            M = void 0 === w || w,
            S = void 0 === j ? "radio" : j,
            D = void 0 === _ ? "default" : _
          ;(f[0] !== v || f[1] !== y || f[2] !== M || f[3] !== S || f[4] !== D
            ? ((t = (0, s.A)(
                "relative flex has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-2px] has-[:focus-visible]:outline-ring",
                "default" === D && [
                  "gap-3 px-[var(--settings-row-padding-inline,--spacing(4))] py-3 hover:bg-secondary-ghost-hover",
                  null != y ? "min-h-16 items-start" : "items-center",
                  { "bg-background-neutral-soft-alpha": v && M && "radio" === S },
                ],
                {
                  "items-center gap-4 px-4 py-4 hover:bg-secondary-ghost-hover": "form" === D,
                  "items-center gap-2": "inline" === D,
                  "after:ms-7": "checkmark" === S,
                },
              )),
              (f[0] = v),
              (f[1] = y),
              (f[2] = M),
              (f[3] = S),
              (f[4] = D),
              (f[5] = t))
            : (t = f[5]),
            f[6] !== x || f[7] !== h
              ? ((a = (0, n.jsx)("label", {
                  className: "absolute inset-0 cursor-interaction",
                  "aria-label": x,
                  htmlFor: h,
                })),
                (f[6] = x),
                (f[7] = h),
                (f[8] = a))
              : (a = f[8]),
            f[9] !== S || f[10] !== D
              ? ((l = (0, s.A)(
                  "z-10 cursor-interaction",
                  "checkmark" === S
                    ? "absolute inset-0 size-full opacity-0"
                    : (0, s.A)(
                        "relative shrink-0 appearance-auto accent-current",
                        "default" === D ? "mt-1 size-4" : "size-5",
                      ),
                )),
                (f[9] = S),
                (f[10] = D),
                (f[11] = l))
              : (l = f[11]))
          let q = null != y ? `${h}-description` : void 0
          ;(f[12] !== x ||
          f[13] !== b ||
          f[14] !== v ||
          f[15] !== h ||
          f[16] !== k ||
          f[17] !== A ||
          f[18] !== N ||
          f[19] !== l ||
          f[20] !== q ||
          f[21] !== I
            ? ((o = (0, n.jsx)("input", {
                id: h,
                className: l,
                "aria-label": x,
                "aria-describedby": q,
                autoFocus: b,
                type: "radio",
                name: k,
                value: I,
                checked: v,
                onChange: A,
                onClick: N,
              })),
              (f[12] = x),
              (f[13] = b),
              (f[14] = v),
              (f[15] = h),
              (f[16] = k),
              (f[17] = A),
              (f[18] = N),
              (f[19] = l),
              (f[20] = q),
              (f[21] = I),
              (f[22] = o))
            : (o = f[22]),
            f[23] !== v || f[24] !== S
              ? ((c = "checkmark" === S ? (0, n.jsx)(i.ALZ, { className: (0, s.A)(!v && "invisible") }) : null),
                (f[23] = v),
                (f[24] = S),
                (f[25] = c))
              : (c = f[25]))
          let R = "default" === D ? "text-sm font-medium" : "text-base"
          return (
            f[26] !== R ? ((d = (0, s.A)("text-default", R)), (f[26] = R), (f[27] = d)) : (d = f[27]),
            f[28] !== C || f[29] !== d
              ? ((u = (0, n.jsx)("span", { className: d, children: C })), (f[28] = C), (f[29] = d), (f[30] = u))
              : (u = f[30]),
            f[31] !== y || f[32] !== h
              ? ((p =
                  null != y
                    ? (0, n.jsx)("span", {
                        id: `${h}-description`,
                        className: "text-sm leading-5 text-secondary",
                        children: y,
                      })
                    : null),
                (f[31] = y),
                (f[32] = h),
                (f[33] = p))
              : (p = f[33]),
            f[34] !== u || f[35] !== p
              ? ((m = (0, n.jsxs)("span", {
                  className: "pointer-events-none relative flex min-w-0 flex-col gap-0.5",
                  children: [u, p],
                })),
                (f[34] = u),
                (f[35] = p),
                (f[36] = m))
              : (m = f[36]),
            f[37] !== m || f[38] !== t || f[39] !== a || f[40] !== o || f[41] !== c
              ? ((g = (0, n.jsxs)("div", { className: t, children: [a, o, c, m] })),
                (f[37] = m),
                (f[38] = t),
                (f[39] = a),
                (f[40] = o),
                (f[41] = c),
                (f[42] = g))
              : (g = f[42]),
            g
          )
        },
      },
    )
  },
  ZEx5(e, t, a) {
    a.d(t, { t: () => o })
    var n = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      l = a("bZug")
    function o(e) {
      let t,
        a,
        o,
        i = (0, r.c)(18),
        {
          children: c,
          className: d,
          contentOverflow: u,
          extendPanelRows: p,
          dividers: m,
          variant: g,
          decoration: f,
        } = e,
        h = void 0 !== p && p,
        x = void 0 === m || m,
        b = void 0 === g ? "default" : g,
        v = "overview" === b || "overviewRecommendation" === b,
        y = "default" === b || "boxed" === b,
        w = "flat" === b || "rows" === b ? l.s : l.r,
        j = v ? "overview" : void 0
      return (
        i[0] !== d ||
        i[1] !== u ||
        i[2] !== f ||
        i[3] !== x ||
        i[4] !== h ||
        i[5] !== y ||
        i[6] !== v ||
        i[7] !== w ||
        i[8] !== b
          ? ((t = (0, s.A)(
              x ? w : "flex flex-col",
              "[--settings-row-padding-inline:initial]",
              (v || "recommendation" === b) && "rounded-[20px]",
              !v && "recommendation" !== b && "flat" !== b && "rows" !== b && "outlinedLarge" !== b && "rounded-2xl",
              "outlinedLarge" === b && "rounded-[30px] border border-default bg-transparent",
              "daybreak" === f && "daybreak-VsXdEH",
              "visible" === u ? "overflow-visible" : "overflow-hidden",
              y &&
                "border border-default [--settings-surface-background:initial] group-data-[density=compact]/settings:border-0 group-data-[density=compact]/settings:ring-1 group-data-[density=compact]/settings:ring-inset group-data-[density=compact]/settings:ring-border",
              "default" === b && [
                "[[data-settings-panel]_&]:rounded-none [[data-settings-panel]_&]:border-0 [[data-settings-panel]_&]:ring-0 [[data-settings-panel]_&]:[--settings-surface-background:transparent]",
                h
                  ? "[[data-settings-panel]_&]:-mx-4 [[data-settings-panel]_&>*]:rounded-xl"
                  : "[[data-settings-panel]_&]:[--settings-row-padding-inline:0px]",
                null == u && "[[data-settings-panel]_&]:overflow-visible",
                !h && x && "[[data-settings-panel]_&>*:not(:last-child)]:after:inset-x-0",
              ],
              v && [
                "group/settings-surface ring-1 ring-inset ring-border/80",
                x &&
                  "[&>*:not(:last-child)]:after:origin-bottom [&>*:not(:last-child)]:after:scale-y-50 [&>*:not(:last-child)]:after:opacity-80",
              ],
              "overview" === b && "bg-surface-card",
              "overviewRecommendation" === b &&
                "light:bg-[var(--color-background-security-recommendation,var(--color-surface-secondary))] dark:bg-transparent",
              "metered" === b && "ring-1 ring-inset ring-border-subtle",
              "secondary" === b && "bg-surface-secondary/92",
              "muted" === b && "bg-(--color-background-neutral-soft-alpha)/50 dark:bg-background-neutral-soft-alpha",
              "form" === b &&
                "border border-subtle bg-surface dark:bg-surface-secondary/92 group-data-[density=form]/settings:border-default group-data-[density=form]/settings:bg-transparent dark:group-data-[density=form]/settings:bg-transparent group-data-[density=form]/settings:[&>*:not(:last-child)]:after:inset-x-5 group-data-[density=form]/settings:[&>*:not(:last-child)]:after:h-px group-data-[density=form]/settings:[&>*:not(:last-child)]:after:bg-border-subtle",
              "outlined" === b && "border border-subtle bg-transparent",
              "flat" === b &&
                "relative bg-transparent before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-border before:content-[''] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border after:content-['']",
              "input" === b && "border border-primary-outline bg-primary-soft",
              "recommendation" === b && "border border-default bg-secondary-soft dark:bg-transparent",
              d,
            )),
            (i[0] = d),
            (i[1] = u),
            (i[2] = f),
            (i[3] = x),
            (i[4] = h),
            (i[5] = y),
            (i[6] = v),
            (i[7] = w),
            (i[8] = b),
            (i[9] = t))
          : (t = i[9]),
        i[10] !== y || i[11] !== b
          ? ((a =
              y || "metered" === b
                ? {
                    backgroundColor: y
                      ? "var(--settings-surface-background, var(--color-background-panel, var(--color-background-neutral-soft-alpha)))"
                      : "var(--color-background-panel, var(--color-background-neutral-soft-alpha))",
                  }
                : void 0),
            (i[10] = y),
            (i[11] = b),
            (i[12] = a))
          : (a = i[12]),
        i[13] !== c || i[14] !== j || i[15] !== t || i[16] !== a
          ? ((o = (0, n.jsx)("div", { "data-typography": j, className: t, style: a, children: c })),
            (i[13] = c),
            (i[14] = j),
            (i[15] = t),
            (i[16] = a),
            (i[17] = o))
          : (o = i[17]),
        o
      )
    }
  },
  Rxyo(e, t, a) {
    var n = a("fo2r"),
      r = a("CWeU"),
      s = a("OWtl"),
      l = a("Qg7S"),
      o = a("OMIV")
    let i = d(!0),
      c = d(!1)
    function d(e) {
      return (0, n.SZ)(
        s.u,
        () => !1,
        ({ get: t, set: a }) => {
          let n = t(o.M9),
            s = t(o.RS),
            i = t(r.PO),
            c = () => {
              let t = n?.getContext().user
              a(
                !s &&
                  !i.authLoading &&
                  "chatgpt" === i.authMethod &&
                  !0 === i.hasChatGptToken &&
                  null != i.authenticatedAccountId &&
                  null != i.authenticatedUserId &&
                  t?.userID === i.authenticatedUserId &&
                  t.custom?.account_id === i.authenticatedAccountId &&
                  n?.loadingStatus === "Ready" &&
                  (0, l.z)(n) &&
                  !0 === n.getExperiment("2727645498", { disableExposureLog: e }).get("enabled", !1),
              )
            }
          return (
            c(),
            n?.on("values_updated", c),
            () => {
              n?.off("values_updated", c)
            }
          )
        },
      )
    }
    a.d(t, {}, { A: c, y: i })
  },
  GzOO(e, t, a) {
    var n = a("alUj"),
      r = a("niyd"),
      s = a("fkqc"),
      l = a("on57"),
      o = a("Uokk")
    a.d(
      t,
      {},
      {
        l: function (e) {
          let t,
            a,
            s,
            o,
            i,
            c,
            d,
            u,
            p = (0, r.c)(14)
          p[0] !== e
            ? (({ children: t, className: a, alignment: o, variant: i, hasLoadingRows: c, ...s } = e),
              (p[0] = e),
              (p[1] = t),
              (p[2] = a),
              (p[3] = s),
              (p[4] = o),
              (p[5] = i),
              (p[6] = c))
            : ((t = p[1]), (a = p[2]), (s = p[3]), (o = p[4]), (i = p[5]), (c = p[6]))
          let m = void 0 === o ? "edge" : o,
            g = void 0 === i ? "default" : i,
            f =
              "parent-label" === m
                ? "ps-[var(--sidebar-row-label-inset)]"
                : "nested" === m && ("tableRow" === g ? "ps-[40px]" : "px-8")
          return (
            p[7] !== a || p[8] !== f
              ? ((d = (0, l.A)("flex gap-1 py-1", f, a)), (p[7] = a), (p[8] = f), (p[9] = d))
              : (d = p[9]),
            p[10] !== t || p[11] !== s || p[12] !== d
              ? ((u = (0, n.jsxs)(n.Fragment, {
                  children: [
                    null,
                    (0, n.jsx)(n.Fragment, { children: (0, n.jsx)("div", { ...s, className: d, children: t }) }),
                  ],
                })),
                (p[10] = t),
                (p[11] = s),
                (p[12] = d),
                (p[13] = u))
              : (u = p[13]),
            u
          )
        },
        z: function (e) {
          let t,
            a,
            i,
            c,
            d,
            u,
            p,
            m,
            g = (0, r.c)(17)
          g[0] !== e
            ? (({ alignment: i, children: t, variant: c, ...a } = e),
              (g[0] = e),
              (g[1] = t),
              (g[2] = a),
              (g[3] = i),
              (g[4] = c))
            : ((t = g[1]), (a = g[2]), (i = g[3]), (c = g[4]))
          let f = void 0 === i ? "edge" : i,
            h = void 0 === c ? "ghost" : c,
            x = "edge" === f && "px-[var(--padding-row-cell-x,var(--button-gutter))]"
          g[5] !== x
            ? ((d = (0, l.A)(
                "[--button-font-weight:var(--font-weight-normal)] [--color-text-secondary-ghost:var(--color-text-tertiary)]",
                x,
              )),
              (g[5] = x),
              (g[6] = d))
            : (d = g[6])
          let b = "edge" !== f ? "start" : void 0
          return (
            g[7] !== t
              ? ((u =
                  void 0 === t ? (0, n.jsx)(o.A, { id: "sidebarElectron.showMore", defaultMessage: "Show more" }) : t),
                (g[7] = t),
                (g[8] = u))
              : (u = g[8]),
            g[9] !== u
              ? ((p = (0, n.jsx)("span", { className: "text-base", children: u })), (g[9] = u), (g[10] = p))
              : (p = g[10]),
            g[11] !== a || g[12] !== d || g[13] !== b || g[14] !== p || g[15] !== h
              ? ((m = (0, n.jsx)(s.$, {
                  className: d,
                  color: "secondary",
                  variant: h,
                  pill: !1,
                  size: "xs",
                  opticallyAlign: b,
                  type: "button",
                  ...a,
                  children: p,
                })),
                (g[11] = a),
                (g[12] = d),
                (g[13] = b),
                (g[14] = p),
                (g[15] = h),
                (g[16] = m))
              : (m = g[16]),
            m
          )
        },
      },
    )
  },
  v7NL(e, t, a) {
    var n = a("niyd"),
      r = a("AApV"),
      s = a("jDEJ"),
      l = a("Fx3v"),
      o = a("bIvi")
    function i(e) {
      ;("function" == typeof e.preventDefault && e.preventDefault(),
        "function" == typeof e.stopPropagation && e.stopPropagation())
    }
    a.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            a,
            c,
            d,
            u,
            p,
            m,
            g,
            f,
            h,
            x,
            b,
            v,
            y,
            w,
            j,
            C,
            k,
            A = (0, n.c)(72),
            {
              items: N,
              isActive: I,
              getItemKey: _,
              onSelect: M,
              onHighlight: S,
              onEscape: D,
              autoHighlightFirst: q,
              clearHighlightOnMouseLeave: R,
              captureWindowKeydown: E,
              keyboardEventTarget: L,
              keyboardVariant: z,
              selectOnSpace: P,
              preserveHighlightOnItemsChange: U,
              numberShortcutCount: O,
              selectOnTab: T,
              requireKeyboardNavigationForSelection: F,
              shouldHandleKeyDown: B,
              highlightResetKey: $,
            } = e,
            W = void 0 === q || q,
            K = void 0 !== R && R,
            V = void 0 !== E && E,
            H = void 0 === z ? "default" : z,
            Q = void 0 !== U && U,
            Z = void 0 === O ? 0 : O,
            Y = void 0 !== T && T,
            G = void 0 !== F && F
          A[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, s.Z)()), (A[0] = t)) : (t = A[0])
          let X = t,
            J = (0, r.useRef)(null),
            ee = (0, r.useRef)(null),
            et = (0, r.useRef)(!1),
            ea = (0, r.useRef)(!1),
            en = (0, r.useRef)(null),
            er = null == N ? 0 : N.length,
            [es, el] = (0, r.useState)(W && er > 0 ? 0 : -1),
            eo = I && es >= 0 && es < er ? (N?.[es] ?? null) : null
          A[1] !== _ || A[2] !== eo
            ? ((a = null == eo ? null : (_?.(eo) ?? eo)), (A[1] = _), (A[2] = eo), (A[3] = a))
            : (a = A[3])
          let ei = a
          A[4] !== eo || A[5] !== S
            ? ((c = (e) => {
                S?.(eo, e)
              }),
              (A[4] = eo),
              (A[5] = S),
              (A[6] = c))
            : (c = A[6])
          let ec = (0, r.useEffectEvent)(c)
          ;(A[7] !== W ||
          A[8] !== _ ||
          A[9] !== $ ||
          A[10] !== es ||
          A[11] !== I ||
          A[12] !== N ||
          A[13] !== er ||
          A[14] !== Q
            ? ((d = () => {
                let e = en.current?.items,
                  t = null != en.current && en.current.highlightResetKey !== $
                ;(!I || t) && (ea.current = !1)
                let a = !0 === Q || ("user" === Q && ea.current),
                  n =
                    null == $ || "user" === Q
                      ? null != e && (t || null == N || e.length !== er || e.some((e, t) => e !== N[t]))
                      : null != en.current && en.current.highlightResetKey !== $
                if (((en.current = { items: N, highlightResetKey: $ }), !I || 0 === er)) {
                  ;((et.current = !1), -1 !== es && el(-1))
                  return
                }
                if (es >= 0 && es < er && ((a && null == _) || !n)) return
                let r = e?.[es],
                  s = a && null != _ && null != r ? (N?.findIndex((e) => _(e) === _(r)) ?? -1) : -1,
                  l = W ? 0 : -1
                ;(s >= 0 ? (l = s) : n && (et.current = !1), es !== l && el(l))
              }),
              (u = [W, _, $, es, I, N, er, Q]),
              (A[7] = W),
              (A[8] = _),
              (A[9] = $),
              (A[10] = es),
              (A[11] = I),
              (A[12] = N),
              (A[13] = er),
              (A[14] = Q),
              (A[15] = d),
              (A[16] = u))
            : ((d = A[15]), (u = A[16])),
            (0, r.useLayoutEffect)(d, u),
            A[17] !== es || A[18] !== ei || A[19] !== ec
              ? ((p = () => {
                  ec(null == ei ? -1 : es)
                }),
                (A[17] = es),
                (A[18] = ei),
                (A[19] = ec),
                (A[20] = p))
              : (p = A[20]),
            A[21] !== es || A[22] !== ei ? ((m = [es, ei]), (A[21] = es), (A[22] = ei), (A[23] = m)) : (m = A[23]),
            (0, r.useEffect)(p, m),
            A[24] !== es || A[25] !== I || A[26] !== er
              ? ((g = () => {
                  let e = ee.current === es
                  if (((ee.current = null), !I || e || es < 0 || es >= er)) return
                  let t = J.current
                  if (!t) return
                  let a = t.querySelectorAll('[data-list-navigation-item="true"]').item(es)
                  a?.scrollIntoView({ block: "nearest" })
                }),
                (f = [es, I, er]),
                (A[24] = es),
                (A[25] = I),
                (A[26] = er),
                (A[27] = g),
                (A[28] = f))
              : ((g = A[27]), (f = A[28])),
            (0, r.useEffect)(g, f),
            A[29] !== N || A[30] !== er || A[31] !== M
              ? ((h = (e) => {
                  let t = null != N && e >= 0 && e < er ? N[e] : void 0
                  t && ((et.current = !1), el(e), M(t, e))
                }),
                (A[29] = N),
                (A[30] = er),
                (A[31] = M),
                (A[32] = h))
              : (h = A[32]))
          let ed = (0, o.K)(h)
          A[33] !== es || A[34] !== I || A[35] !== er
            ? ((x = (e) => {
                ;((et.current = !1),
                  I && e >= 0 && e < er && (ea.current = !0),
                  I && e >= 0 && e < er && e !== es && ((ee.current = e), el(e)))
              }),
              (A[33] = es),
              (A[34] = I),
              (A[35] = er),
              (A[36] = x))
            : (x = A[36])
          let eu = (0, o.K)(x)
          A[37] !== er
            ? ((b = (e) => {
                ;((et.current = !0),
                  (ea.current = !0),
                  (ee.current = null),
                  el((t) => {
                    if (0 === er) return -1
                    if (t < 0) return e >= 0 ? 0 : er - 1
                    if (er <= 0) return -1
                    let a = (t + e) % er
                    return a < 0 ? a + er : a
                  }))
              }),
              (A[37] = er),
              (A[38] = b))
            : (b = A[38])
          let ep = b
          A[39] !== W ||
          A[40] !== es ||
          A[41] !== eo ||
          A[42] !== I ||
          A[43] !== er ||
          A[44] !== H ||
          A[45] !== ep ||
          A[46] !== Z ||
          A[47] !== D ||
          A[48] !== G ||
          A[49] !== ed ||
          A[50] !== P ||
          A[51] !== Y ||
          A[52] !== B
            ? ((v = (e) => {
                if (!I) return !1
                let t = "nativeEvent" in e ? e.nativeEvent : e
                if (B?.(t) === !1 || t.isComposing || 229 === t.keyCode) return !1
                let { key: a } = e
                if (0 === er) return "Escape" === a && !!D && (D(), i(e), !0)
                if ("ArrowDown" === a || (X && e.ctrlKey && "n" === a)) return (ep(1), i(e), !0)
                if ("ArrowUp" === a || (X && e.ctrlKey && "p" === a)) return (ep(-1), i(e), !0)
                if (Z > 0 && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-3]$/.test(a) && Number(a) <= Math.min(Z, er))
                  return (ed(Number(a) - 1), i(e), !0)
                if (
                  !(0, l.r)(e) &&
                  ("Enter" === a ||
                    ((Y || "chatgpt" === H) && "Tab" === a) ||
                    ("chatgpt" === H && " " === a && null != eo && P?.(eo)))
                ) {
                  if (G && !et.current) return !1
                  let t = es >= 0 ? es : W ? 0 : -1
                  return t >= 0 && t < er && (ed(t), i(e), !0)
                }
                return "Escape" === a
                  ? !!D && (D(), i(e), !0)
                  : (!G ||
                      (1 !== a.length && "Backspace" !== a && "Delete" !== a) ||
                      e.metaKey ||
                      e.ctrlKey ||
                      e.altKey ||
                      ((et.current = !1), el(-1)),
                    !1)
              }),
              (A[39] = W),
              (A[40] = es),
              (A[41] = eo),
              (A[42] = I),
              (A[43] = er),
              (A[44] = H),
              (A[45] = ep),
              (A[46] = Z),
              (A[47] = D),
              (A[48] = G),
              (A[49] = ed),
              (A[50] = P),
              (A[51] = Y),
              (A[52] = B),
              (A[53] = v))
            : (v = A[53])
          let em = v
          ;(A[54] !== V || A[55] !== em || A[56] !== I || A[57] !== L || A[58] !== G
            ? ((y = () => {
                if (!V || !I) return
                let e = (e) => {
                    em(e)
                  },
                  t = () => {
                    ;((et.current = !1), el(-1))
                  },
                  a = L ?? window
                return (
                  a.addEventListener("keydown", e, !0),
                  G &&
                    (a.addEventListener("beforeinput", t, !0),
                    a.addEventListener("compositionstart", t, !0),
                    a.addEventListener("paste", t, !0)),
                  () => {
                    ;(a.removeEventListener("keydown", e, !0),
                      a.removeEventListener("beforeinput", t, !0),
                      a.removeEventListener("compositionstart", t, !0),
                      a.removeEventListener("paste", t, !0))
                  }
                )
              }),
              (w = [V, em, I, L, G]),
              (A[54] = V),
              (A[55] = em),
              (A[56] = I),
              (A[57] = L),
              (A[58] = G),
              (A[59] = y),
              (A[60] = w))
            : ((y = A[59]), (w = A[60])),
            (0, r.useEffect)(y, w),
            A[61] !== em
              ? ((j = (e) => {
                  let t = void 0 === e ? {} : e
                  return {
                    onKeyDown: (e) => {
                      em(e) || t.onKeyDown?.(e)
                    },
                  }
                }),
                (A[61] = em),
                (A[62] = j))
              : (j = A[62]))
          let eg = j
          A[63] !== K || A[64] !== eu || A[65] !== ed
            ? ((C = (e, t) => {
                let a = void 0 === t ? {} : t
                return {
                  onClick: (t) => {
                    ;(ed(e), a.onClick?.(t))
                  },
                  onMouseMove: (t) => {
                    ;(eu(e), a.onMouseMove?.(t))
                  },
                  onMouseLeave: () => {
                    K && ((et.current = !1), el(-1))
                  },
                  "data-list-navigation-item": "true",
                }
              }),
              (A[63] = K),
              (A[64] = eu),
              (A[65] = ed),
              (A[66] = C))
            : (C = A[66])
          let ef = C
          return (
            A[67] !== eg || A[68] !== ef || A[69] !== em || A[70] !== es
              ? ((k = {
                  highlightedIndex: es,
                  setHighlightedIndex: el,
                  listRef: J,
                  handleKeyDown: em,
                  getInputProps: eg,
                  getItemProps: ef,
                }),
                (A[67] = eg),
                (A[68] = ef),
                (A[69] = em),
                (A[70] = es),
                (A[71] = k))
              : (k = A[71]),
            k
          )
        },
      },
    )
  },
  XghT(e, t, a) {
    var n = a("DNn3")
    let r = { some: 0, all: 1 }
    a.d(
      t,
      {},
      {
        l: function (e, t, { root: a, margin: s, amount: l = "some" } = {}) {
          let o = (0, n.K)(e),
            i = new WeakMap(),
            c = new IntersectionObserver(
              (e) => {
                e.forEach((e) => {
                  let a = i.get(e.target)
                  if (!!a !== e.isIntersecting)
                    if (e.isIntersecting) {
                      let a = t(e.target, e)
                      "function" == typeof a ? i.set(e.target, a) : c.unobserve(e.target)
                    } else "function" == typeof a && (a(e), i.delete(e.target))
                })
              },
              { root: a, rootMargin: s, threshold: "number" == typeof l ? l : r[l] },
            )
          return (o.forEach((e) => c.observe(e)), () => c.disconnect())
        },
      },
    )
  },
  cntB(e, t, a) {
    var n = a("AApV"),
      r = a("XghT")
    a.d(
      t,
      {},
      {
        W: function (e, { root: t, margin: a, amount: s, once: l = !1, initial: o = !1 } = {}) {
          let [i, c] = (0, n.useState)(o)
          return (
            (0, n.useEffect)(() => {
              if (!e.current || (l && i)) return
              let n = { root: (t && t.current) || void 0, margin: a, amount: s }
              return (0, r.l)(e.current, () => (c(!0), l ? void 0 : () => c(!1)), n)
            }, [t, e, a, l, s]),
            i
          )
        },
      },
    )
  },
}
//# sourceMappingURL=644462.6de6485b87.js.map
