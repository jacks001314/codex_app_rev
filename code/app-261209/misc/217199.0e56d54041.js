export const __rspack_esm_ids = [217199]
export const __webpack_modules__ = {
  VuTF(e, t, a) {
    a.d(t, { F: () => m })
    var i = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      n = a("AApV"),
      l = a("UIGa"),
      o = a("qCJF"),
      d = a("E19a"),
      c = a("nzt1"),
      u = a("MSTl")
    let m = (e) => {
        let t,
          a,
          d,
          c,
          u,
          m,
          f,
          h,
          v,
          g,
          b,
          w,
          y,
          x,
          C,
          _,
          j,
          M,
          k,
          S,
          I,
          E = (0, r.c)(43)
        E[0] !== e
          ? (({
              color: v,
              variant: g,
              title: b,
              description: u,
              actions: t,
              actionsPlacement: d,
              indicator: m,
              className: c,
              actionsClassName: a,
              ref: f,
              ...h
            } = e),
            (E[0] = e),
            (E[1] = t),
            (E[2] = a),
            (E[3] = d),
            (E[4] = c),
            (E[5] = u),
            (E[6] = m),
            (E[7] = f),
            (E[8] = h),
            (E[9] = v),
            (E[10] = g),
            (E[11] = b))
          : ((t = E[1]),
            (a = E[2]),
            (d = E[3]),
            (c = E[4]),
            (u = E[5]),
            (m = E[6]),
            (f = E[7]),
            (h = E[8]),
            (v = E[9]),
            (g = E[10]),
            (b = E[11]))
        let T = void 0 === v ? "primary" : v,
          N = void 0 === g ? "outline" : g,
          R = (0, n.useRef)(null),
          A = (0, n.useRef)(null),
          [L, P] = (0, n.useState)("end"),
          { width: O } = (0, o.wY)({ ref: R })
        ;(E[12] !== O
          ? ((w = () => {
              let e = A.current?.clientWidth ?? 0
              e && O && P(e > O / 3 ? "bottom" : "end")
            }),
            (y = [O]),
            (E[12] = O),
            (E[13] = w),
            (E[14] = y))
          : ((w = E[13]), (y = E[14])),
          (0, n.useEffect)(w, y))
        let D = (0, l.P)([f, R])
        E[15] !== c ? ((x = (0, s.A)("Alert-UizFd1", c)), (E[15] = c), (E[16] = x)) : (x = E[16])
        let F = "danger" === T ? "alert" : void 0,
          H = d ?? L
        return (
          E[17] !== T || E[18] !== m
            ? ((C =
                !1 === m
                  ? null
                  : (0, i.jsx)("div", { className: "Indicator-ZuoGNb", children: m ?? (0, i.jsx)(p, { color: T }) })),
              (E[17] = T),
              (E[18] = m),
              (E[19] = C))
            : (C = E[19]),
          E[20] !== b
            ? ((_ = b && (0, i.jsx)("div", { className: "Title-vwEWDS", children: b })), (E[20] = b), (E[21] = _))
            : (_ = E[21]),
          E[22] !== u
            ? ((j = u && (0, i.jsx)("div", { className: "Description-Ibf6KR", children: u })), (E[22] = u), (E[23] = j))
            : (j = E[23]),
          E[24] !== _ || E[25] !== j
            ? ((M = (0, i.jsxs)("div", { className: "Message-u4PErR", children: [_, j] })),
              (E[24] = _),
              (E[25] = j),
              (E[26] = M))
            : (M = E[26]),
          E[27] !== t || E[28] !== a
            ? ((k = t && (0, i.jsx)("div", { className: (0, s.A)("Actions-ecKAcr", a), ref: A, children: t })),
              (E[27] = t),
              (E[28] = a),
              (E[29] = k))
            : (k = E[29]),
          E[30] !== M || E[31] !== k
            ? ((S = (0, i.jsxs)("div", { className: "Content-bfM8Fz", children: [M, k] })),
              (E[30] = M),
              (E[31] = k),
              (E[32] = S))
            : (S = E[32]),
          E[33] !== T ||
          E[34] !== h ||
          E[35] !== S ||
          E[36] !== D ||
          E[37] !== x ||
          E[38] !== F ||
          E[39] !== H ||
          E[40] !== C ||
          E[41] !== N
            ? ((I = (0, i.jsxs)("div", {
                ref: D,
                className: x,
                "data-variant": N,
                "data-color": T,
                role: F,
                "data-actions-placement": H,
                ...h,
                children: [C, S],
              })),
              (E[33] = T),
              (E[34] = h),
              (E[35] = S),
              (E[36] = D),
              (E[37] = x),
              (E[38] = F),
              (E[39] = H),
              (E[40] = C),
              (E[41] = N),
              (E[42] = I))
            : (I = E[42]),
          I
        )
      },
      p = (e) => {
        let t = (0, r.c)(3),
          { color: a } = e
        switch (a) {
          case "warning":
          case "caution":
          case "danger": {
            let e
            return (
              t[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(u.default, {})), (t[0] = e))
                : (e = t[0]),
              e
            )
          }
          case "success": {
            let e
            return (
              t[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(d.default, {})), (t[1] = e))
                : (e = t[1]),
              e
            )
          }
          default: {
            let e
            return (
              t[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, i.jsx)(c.default, {})), (t[2] = e))
                : (e = t[2]),
              e
            )
          }
        }
      }
  },
  SRgp(e, t, a) {
    a.d(t, { E: () => o })
    var i = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      n = a("TakC"),
      l = a("hZuK")
    let o = (e) => {
      let t,
        a,
        o,
        d,
        c,
        u,
        m,
        p,
        f,
        h,
        v = (0, r.c)(20)
      v[0] !== e
        ? (({ children: t, className: a, variant: d, color: c, size: u, pill: m, ...o } = e),
          (v[0] = e),
          (v[1] = t),
          (v[2] = a),
          (v[3] = o),
          (v[4] = d),
          (v[5] = c),
          (v[6] = u),
          (v[7] = m))
        : ((t = v[1]), (a = v[2]), (o = v[3]), (d = v[4]), (c = v[5]), (u = v[6]), (m = v[7]))
      let g = void 0 === d ? "soft" : d,
        b = void 0 === c ? "secondary" : c,
        w = void 0 === u ? "sm" : u,
        y = void 0 === m ? n.N.pill : m
      v[8] !== a ? ((p = (0, s.A)("Badge-_iijmO", a)), (v[8] = a), (v[9] = p)) : (p = v[9])
      let x = y ? "" : void 0
      return (
        v[10] !== t ? ((f = (0, l.b)(t)), (v[10] = t), (v[11] = f)) : (f = v[11]),
        v[12] !== b || v[13] !== o || v[14] !== w || v[15] !== p || v[16] !== x || v[17] !== f || v[18] !== g
          ? ((h = (0, i.jsx)("div", {
              className: p,
              "data-color": b,
              "data-size": w,
              "data-pill": x,
              "data-variant": g,
              ...o,
              children: f,
            })),
            (v[12] = b),
            (v[13] = o),
            (v[14] = w),
            (v[15] = p),
            (v[16] = x),
            (v[17] = f),
            (v[18] = g),
            (v[19] = h))
          : (h = v[19]),
        h
      )
    }
  },
  E19a(e, t, a) {
    var i = a("alUj"),
      r = a("niyd")
    t.default = (e) => {
      let t,
        a,
        s = (0, r.c)(3)
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)("path", {
              d: "M12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4ZM2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12ZM16.0755 7.93219C16.5272 8.25003 16.6356 8.87383 16.3178 9.32549L11.5678 16.0755C11.3931 16.3237 11.1152 16.4792 10.8123 16.4981C10.5093 16.517 10.2142 16.3973 10.0101 16.1727L7.51006 13.4227C7.13855 13.014 7.16867 12.3816 7.57733 12.0101C7.98598 11.6386 8.61843 11.6687 8.98994 12.0773L10.6504 13.9039L14.6822 8.17451C15 7.72284 15.6238 7.61436 16.0755 7.93219Z",
              fill: "currentColor",
            })),
            (s[0] = t))
          : (t = s[0]),
        s[1] !== e
          ? ((a = (0, i.jsx)("svg", {
              width: "1em",
              height: "1em",
              viewBox: "0 0 24 24",
              fill: "currentColor",
              ...e,
              children: t,
            })),
            (s[1] = e),
            (s[2] = a))
          : (a = s[2]),
        a
      )
    }
  },
  Scta(e, t, a) {
    var i = a("alUj"),
      r = a("niyd")
    t.default = (e) => {
      let t,
        a,
        s = (0, r.c)(3)
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)("path", {
              fillRule: "evenodd",
              d: "M12 5a1 1 0 0 1 1 1v5h5a1 1 0 1 1 0 2h-5v5a1 1 0 1 1-2 0v-5H6a1 1 0 1 1 0-2h5V6a1 1 0 0 1 1-1Z",
              clipRule: "evenodd",
            })),
            (s[0] = t))
          : (t = s[0]),
        s[1] !== e
          ? ((a = (0, i.jsx)("svg", {
              width: "1em",
              height: "1em",
              viewBox: "0 0 24 24",
              fill: "currentColor",
              ...e,
              children: t,
            })),
            (s[1] = e),
            (s[2] = a))
          : (a = s[2]),
        a
      )
    }
  },
  WDXP(e, t, a) {
    var i = a("alUj"),
      r = a("niyd")
    t.default = (e) => {
      let t,
        a,
        s = (0, r.c)(3)
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M10.5555 4C10.099 4 9.70052 4.30906 9.58693 4.75114L9.29382 5.8919H14.715L14.4219 4.75114C14.3083 4.30906 13.9098 4 13.4533 4H10.5555ZM16.7799 5.8919L16.3589 4.25342C16.0182 2.92719 14.8226 2 13.4533 2H10.5555C9.18616 2 7.99062 2.92719 7.64985 4.25342L7.22886 5.8919H4C3.44772 5.8919 3 6.33961 3 6.8919C3 7.44418 3.44772 7.8919 4 7.8919H4.10069L5.31544 19.3172C5.47763 20.8427 6.76455 22 8.29863 22H15.7014C17.2354 22 18.5224 20.8427 18.6846 19.3172L19.8993 7.8919H20C20.5523 7.8919 21 7.44418 21 6.8919C21 6.33961 20.5523 5.8919 20 5.8919H16.7799ZM17.888 7.8919H6.11196L7.30423 19.1057C7.3583 19.6142 7.78727 20 8.29863 20H15.7014C16.2127 20 16.6417 19.6142 16.6958 19.1057L17.888 7.8919ZM10 10C10.5523 10 11 10.4477 11 11V16C11 16.5523 10.5523 17 10 17C9.44772 17 9 16.5523 9 16V11C9 10.4477 9.44772 10 10 10ZM14 10C14.5523 10 15 10.4477 15 11V16C15 16.5523 14.5523 17 14 17C13.4477 17 13 16.5523 13 16V11C13 10.4477 13.4477 10 14 10Z",
            })),
            (s[0] = t))
          : (t = s[0]),
        s[1] !== e
          ? ((a = (0, i.jsx)("svg", {
              width: "1em",
              height: "1em",
              viewBox: "0 0 24 24",
              fill: "currentColor",
              ...e,
              children: t,
            })),
            (s[1] = e),
            (s[2] = a))
          : (a = s[2]),
        a
      )
    }
  },
  PGMm(e, t, a) {
    var i = a("alUj"),
      r = a("niyd")
    t.default = (e) => {
      let t,
        a,
        s = (0, r.c)(3)
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)("path", {
              d: "M17.089 5.03755C16.6389 5.00078 16.0566 5 15.2 5H11.5002C11.5001 5.07155 11.4924 5.1442 11.4762 5.21693L10.9179 7.72906C10.9086 7.77108 10.8994 7.81276 10.8903 7.85409C10.7588 8.44955 10.6432 8.97304 10.3675 9.41399C10.1262 9.80009 9.80009 10.1262 9.41399 10.3675C8.97304 10.6432 8.44955 10.7588 7.85409 10.8903C7.81276 10.8994 7.77108 10.9086 7.72906 10.9179L5.21693 11.4762C5.1442 11.4924 5.07155 11.5001 5 11.5002V15.2C5 16.0566 5.00078 16.6389 5.03755 17.089C5.07337 17.5274 5.1383 17.7516 5.21799 17.908C5.40973 18.2843 5.7157 18.5903 6.09202 18.782C6.24842 18.8617 6.47262 18.9266 6.91104 18.9624C7.36113 18.9992 7.94342 19 8.8 19H9.94175C10.494 19 10.9418 19.4477 10.9418 20C10.9418 20.5523 10.494 21 9.94175 21H8.75868C7.95372 21 7.28937 21 6.74818 20.9558C6.18608 20.9099 5.66937 20.8113 5.18404 20.564C4.43139 20.1805 3.81947 19.5686 3.43597 18.816C3.18868 18.3306 3.09012 17.8139 3.04419 17.2518C2.99998 16.7106 2.99999 16.0463 3 15.2413L3 11C3 8.92477 4.02755 6.93324 5.48039 5.48039C6.93324 4.02755 8.92477 3 11 3L15.2413 3C16.0463 2.99999 16.7106 2.99998 17.2518 3.04419C17.8139 3.09012 18.3306 3.18868 18.816 3.43597C19.5686 3.81947 20.1805 4.43139 20.564 5.18404C20.8113 5.66937 20.9099 6.18608 20.9558 6.74817C21 7.28936 21 7.95372 21 8.75868V10C21 10.5523 20.5523 11 20 11C19.4477 11 19 10.5523 19 10V8.8C19 7.94342 18.9992 7.36113 18.9624 6.91104C18.9266 6.47262 18.8617 6.24842 18.782 6.09202C18.5903 5.7157 18.2843 5.40973 17.908 5.21799C17.7516 5.1383 17.5274 5.07337 17.089 5.03755ZM5.28014 9.41335L7.2952 8.96556C8.08861 8.78925 8.24308 8.74089 8.35381 8.67166C8.48251 8.59121 8.59121 8.48251 8.67166 8.35381C8.74089 8.24308 8.78925 8.08861 8.96556 7.2952L9.41335 5.28014C8.51014 5.59289 7.63524 6.15398 6.89461 6.89461C6.15398 7.63524 5.59289 8.51014 5.28014 9.41335ZM18 14C18.5523 14 19 14.4477 19 15V17H21C21.5523 17 22 17.4477 22 18C22 18.5523 21.5523 19 21 19H19V21C19 21.5523 18.5523 22 18 22C17.4477 22 17 21.5523 17 21V19H15C14.4477 19 14 18.5523 14 18C14 17.4477 14.4477 17 15 17H17V15C17 14.4477 17.4477 14 18 14Z",
              fill: "currentColor",
            })),
            (s[0] = t))
          : (t = s[0]),
        s[1] !== e
          ? ((a = (0, i.jsx)("svg", {
              width: "1em",
              height: "1em",
              viewBox: "0 0 24 24",
              fill: "currentColor",
              ...e,
              children: t,
            })),
            (s[1] = e),
            (s[2] = a))
          : (a = s[2]),
        a
      )
    }
  },
  MSTl(e, t, a) {
    var i = a("alUj"),
      r = a("niyd")
    t.default = (e) => {
      let t,
        a,
        s,
        n = (0, r.c)(4)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, i.jsx)("path", {
              d: "M10.42 2.006a4 4 0 0 1 3.159 0c.674.29 1.188.822 1.667 1.456.474.627 1 1.473 1.653 2.523l3.542 5.696c.72 1.16 1.3 2.09 1.682 2.854.384.766.654 1.517.59 2.292a4 4 0 0 1-1.604 2.886c-.625.463-1.405.63-2.258.709-.85.078-1.945.078-3.311.078H8.46c-1.366 0-2.46 0-3.31-.078-.854-.078-1.634-.246-2.26-.71a4 4 0 0 1-1.603-2.885c-.064-.775.206-1.526.59-2.292.383-.764.961-1.694 1.682-2.854l3.542-5.696c.653-1.05 1.18-1.896 1.653-2.523.48-.634.993-1.166 1.667-1.456Zm2.37 1.838a2 2 0 0 0-1.58 0c-.192.083-.448.28-.86.825-.413.544-.891 1.312-1.577 2.415l-3.488 5.61c-.755 1.214-1.283 2.066-1.62 2.737-.34.678-.402 1.02-.385 1.232a2 2 0 0 0 .802 1.443c.171.127.494.255 1.25.324.748.069 1.75.07 3.18.07h6.976c1.43 0 2.432-.001 3.18-.07.756-.069 1.079-.197 1.25-.324a2 2 0 0 0 .802-1.443c.017-.212-.045-.554-.385-1.232-.337-.671-.865-1.523-1.62-2.737l-3.488-5.61c-.686-1.103-1.164-1.87-1.576-2.415-.413-.546-.67-.742-.861-.825",
            })),
            (a = (0, i.jsx)("path", {
              d: "M12 7.5a1 1 0 0 1 1 1v3a1 1 0 1 1-2 0v-3a1 1 0 0 1 1-1M10.851 15a1.15 1.15 0 1 1 2.3 0 1.15 1.15 0 0 1-2.3 0",
            })),
            (n[0] = t),
            (n[1] = a))
          : ((t = n[0]), (a = n[1])),
        n[2] !== e
          ? ((s = (0, i.jsxs)("svg", {
              width: "1em",
              height: "1em",
              viewBox: "0 0 24 24",
              fill: "currentColor",
              ...e,
              children: [t, a],
            })),
            (n[2] = e),
            (n[3] = s))
          : (s = n[3]),
        s
      )
    }
  },
  RRg4(e, t, a) {
    a.d(t, { aF: () => g })
    var i = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      n = a("t6CX"),
      l = a("AApV"),
      o = a("TakC"),
      d = a("IvW5"),
      c = a("riQe"),
      u = a("Y8kU"),
      m = a("TE73"),
      p = a("RkCl"),
      f = a("HDKf")
    let h = (0, l.createContext)(null),
      v = () => {
        let e = (0, l.use)(h)
        if (!e) throw Error("Modal components or hooks must be wrapped in <Modal />")
        return e
      }
    a("ho10")
    let g = (e) => {
      let t,
        a,
        s,
        o,
        d,
        c = (0, r.c)(16),
        { open: m, defaultOpen: p, onOpenChange: f, children: v } = e,
        [g, b] = (0, l.useState)(void 0 !== p && p),
        [w, y] = (0, l.useState)(!1)
      c[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Set()), (c[0] = t)) : (t = c[0])
      let x = (0, l.useRef)(t),
        C = m ?? g,
        _ = (0, u.Y)(f)
      c[1] !== m || c[2] !== C || c[3] !== _
        ? ((a = (e) => {
            C !== e && (e || y(!1), _.current?.(e), "boolean" != typeof m && b(e))
          }),
          (c[1] = m),
          (c[2] = C),
          (c[3] = _),
          (c[4] = a))
        : (a = c[4])
      let j = a
      c[5] !== j || c[6] !== C || c[7] !== w
        ? ((s = { open: C, setOpen: j, shake: w, setShake: y, checkAllowClose: x }),
          (c[5] = j),
          (c[6] = C),
          (c[7] = w),
          (c[8] = s))
        : (s = c[8])
      let M = s
      return (
        c[9] !== v || c[10] !== j || c[11] !== C
          ? ((o = (0, i.jsx)(n.Root, { open: C, onOpenChange: j, modal: !1, children: v })),
            (c[9] = v),
            (c[10] = j),
            (c[11] = C),
            (c[12] = o))
          : (o = c[12]),
        c[13] !== M || c[14] !== o
          ? ((d = (0, i.jsx)(h, { value: M, children: o })), (c[13] = M), (c[14] = o), (c[15] = d))
          : (d = c[15]),
        d
      )
    }
    ;((g.Trigger = (e) => {
      let t,
        a = (0, r.c)(3),
        { children: s, ref: l } = e
      return (
        a[0] !== s || a[1] !== l
          ? ((t = (0, i.jsx)(n.Trigger, { asChild: !0, ref: l, children: s })), (a[0] = s), (a[1] = l), (a[2] = t))
          : (t = a[2]),
        t
      )
    }),
      (g.Content = ({
        children: e,
        className: t,
        maxWidth: a,
        scroll: r = "inside",
        backdrop: u = o.N.backdropStyle,
        onCloseAutoFocus: h,
        onOpenAutoFocus: g,
      }) => {
        let b = !(0, d.d)("md"),
          { open: w, setOpen: y, shake: x, checkAllowClose: C } = v(),
          [_, j] = (0, l.useState)(null),
          M = (0, p.jS)()
        ;((0, c.r)(w, () => {
          for (let e of C.current) if ("deny" === e()) return
          y(!1)
        }),
          (0, l.useEffect)(() => {
            !_ || _?.contains(document.activeElement) || _.focus({ preventScroll: !0 })
          }, [_]))
        let k = (0, l.useCallback)(
          (e) => {
            if (
              ((e) => {
                if (!(e instanceof Element)) return !1
                let t = e.hasAttribute("data-grammarly-shadow-root"),
                  a = "COM-1PASSWORD-BUTTON" === e.tagName,
                  i = null != e.closest("[data-sonner-toast], [data-sonner-toaster]"),
                  r = null != e.closest("[data-puik-ignore-outside-interaction]")
                return t || a || i || r
              })(e.target) ||
              "dismissableLayer.focusOutside" === e.type ||
              "dismissableLayer.blurOutside" === e.type
            )
              return void e.preventDefault()
            for (let t of C.current) if ("deny" === t()) return void e.preventDefault()
          },
          [C],
        )
        return (0, i.jsx)(n.Portal, {
          forceMount: !0,
          container: M,
          children: (0, i.jsx)(f.F, {
            enterDuration: 600,
            exitDuration: 300,
            className: "ModalPortal-S6OVW3",
            children:
              w &&
              (0, i.jsxs)(
                "div",
                {
                  className: "ModalPortalInner-NdIF4O",
                  "data-backdrop": u,
                  children: [
                    (0, i.jsx)("div", { className: "ModalBackdrop-Gf_Ouc" }, "overlay"),
                    (0, i.jsx)("div", {
                      className: "ModalContainer-YZymhv",
                      "data-modal-scroll": b ? "inside" : r,
                      children: (0, i.jsx)("div", {
                        className: "ModalContainerInner-eF8N9f",
                        children: (0, i.jsx)(n.Content, {
                          forceMount: !0,
                          ref: j,
                          className: (0, s.A)("Modal-W9wYjS", t),
                          style: (0, m.mW)({ "modal-max-width": a }),
                          "data-animate": x ? "shake" : void 0,
                          onOpenAutoFocus: (e) => {
                            ;(e.preventDefault(), g?.(e))
                          },
                          onCloseAutoFocus: h,
                          onEscapeKeyDown: m.iB,
                          onKeyDown: (e) => {
                            if (_ && e.target === _ && "Tab" === e.key && e.shiftKey) {
                              ;(e.preventDefault(), e.stopPropagation())
                              let t = (0, m.mr)(_),
                                a = t[t.length - 1]
                              a?.focus()
                            }
                          },
                          onPointerDownOutside: k,
                          onInteractOutside: k,
                          children: e,
                        }),
                      }),
                    }),
                  ],
                },
                "modal",
              ),
          }),
        })
      }),
      (g.Form = (e) => {
        let t,
          a,
          n,
          l,
          o,
          d = (0, r.c)(10)
        return (
          d[0] !== e
            ? (({ children: t, className: a, ...n } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = n))
            : ((t = d[1]), (a = d[2]), (n = d[3])),
          d[4] !== a ? ((l = (0, s.A)("Form-A_bznt", a)), (d[4] = a), (d[5] = l)) : (l = d[5]),
          d[6] !== t || d[7] !== n || d[8] !== l
            ? ((o = (0, i.jsx)("form", { className: l, ...n, children: t })),
              (d[6] = t),
              (d[7] = n),
              (d[8] = l),
              (d[9] = o))
            : (o = d[9]),
          o
        )
      }),
      (g.Header = (e) => {
        let t,
          a = (0, r.c)(2),
          { children: s } = e
        return (
          a[0] !== s
            ? ((t = (0, i.jsx)("div", { className: "Header-p0xDDZ", children: s })), (a[0] = s), (a[1] = t))
            : (t = a[1]),
          t
        )
      }),
      (g.Body = (e) => {
        let t,
          a,
          n,
          o,
          d,
          c = (0, r.c)(12)
        c[0] !== e
          ? (({ children: t, className: a, ...n } = e), (c[0] = e), (c[1] = t), (c[2] = a), (c[3] = n))
          : ((t = c[1]), (a = c[2]), (n = c[3]))
        let u = (0, l.useRef)(null),
          { isScrollable: m, isAtStart: p } = ((e) => {
            let t,
              a,
              i,
              s = (0, r.c)(7),
              [n, o] = (0, l.useState)(!1),
              [d, c] = (0, l.useState)(!0),
              [u, m] = (0, l.useState)(!1)
            return (
              s[0] !== e
                ? ((t = () => {
                    let t = e.current
                    if (!t) return
                    let a = () => {
                      let { scrollHeight: e, clientHeight: a, scrollTop: i } = t
                      ;(o(e > a), c(0 === i), m(i + a >= e))
                    }
                    ;(a(), t.addEventListener("scroll", a, { passive: !0 }))
                    let i = new ResizeObserver(a)
                    i.observe(t)
                    let r = t.ownerDocument.fonts
                    return (
                      r?.addEventListener("loadingdone", a),
                      () => {
                        ;(t.removeEventListener("scroll", a), i.disconnect(), r?.removeEventListener("loadingdone", a))
                      }
                    )
                  }),
                  (a = [e]),
                  (s[0] = e),
                  (s[1] = t),
                  (s[2] = a))
                : ((t = s[1]), (a = s[2])),
              (0, l.useEffect)(t, a),
              s[3] !== u || s[4] !== d || s[5] !== n
                ? ((i = { isScrollable: n, isAtStart: d, isAtEnd: u }), (s[3] = u), (s[4] = d), (s[5] = n), (s[6] = i))
                : (i = s[6]),
              i
            )
          })(u)
        return (
          c[4] !== a ? ((o = (0, s.A)("Body-mbC012", a)), (c[4] = a), (c[5] = o)) : (o = c[5]),
          c[6] !== t || c[7] !== p || c[8] !== m || c[9] !== n || c[10] !== o
            ? ((d = (0, i.jsx)("div", {
                ref: u,
                className: o,
                "data-scrollable": m,
                "data-scroll-at-top": p,
                ...n,
                children: t,
              })),
              (c[6] = t),
              (c[7] = p),
              (c[8] = m),
              (c[9] = n),
              (c[10] = o),
              (c[11] = d))
            : (d = c[11]),
          d
        )
      }),
      (g.Footer = (e) => {
        let t,
          a,
          n,
          l,
          o,
          d = (0, r.c)(10)
        return (
          d[0] !== e
            ? (({ children: t, className: a, ...n } = e), (d[0] = e), (d[1] = t), (d[2] = a), (d[3] = n))
            : ((t = d[1]), (a = d[2]), (n = d[3])),
          d[4] !== a ? ((l = (0, s.A)("Footer-l_gkeY", a)), (d[4] = a), (d[5] = l)) : (l = d[5]),
          d[6] !== t || d[7] !== n || d[8] !== l
            ? ((o = (0, i.jsx)("div", { className: l, ...n, children: t })),
              (d[6] = t),
              (d[7] = n),
              (d[8] = l),
              (d[9] = o))
            : (o = d[9]),
          o
        )
      }),
      (g.Title = (e) => {
        let t,
          a,
          l,
          o,
          d,
          c = (0, r.c)(10)
        return (
          c[0] !== e
            ? (({ children: t, className: a, ...l } = e), (c[0] = e), (c[1] = t), (c[2] = a), (c[3] = l))
            : ((t = c[1]), (a = c[2]), (l = c[3])),
          c[4] !== a ? ((o = (0, s.A)("Title-__dt7W", a)), (c[4] = a), (c[5] = o)) : (o = c[5]),
          c[6] !== t || c[7] !== l || c[8] !== o
            ? ((d = (0, i.jsx)(n.Title, { className: o, ...l, children: t })),
              (c[6] = t),
              (c[7] = l),
              (c[8] = o),
              (c[9] = d))
            : (d = c[9]),
          d
        )
      }),
      (g.Description = (e) => {
        let t,
          a,
          l = (0, r.c)(6),
          { visuallyHidden: o, children: d, className: c } = e
        l[0] !== c ? ((t = (0, s.A)("Description-x9kEP9", c)), (l[0] = c), (l[1] = t)) : (t = l[1])
        let u = void 0 !== o && o ? "" : void 0
        return (
          l[2] !== d || l[3] !== t || l[4] !== u
            ? ((a = (0, i.jsx)(n.Description, { className: t, "data-visually-hidden": u, children: d })),
              (l[2] = d),
              (l[3] = t),
              (l[4] = u),
              (l[5] = a))
            : (a = l[5]),
          a
        )
      }),
      (g.Close = (e) => {
        let t,
          a = (0, r.c)(7),
          { children: s } = e,
          l = (() => {
            let e,
              t = (0, r.c)(2),
              { setOpen: a } = v()
            return (t[0] !== a ? ((e = () => a(!1)), (t[0] = a), (t[1] = e)) : (e = t[1]), e)
          })()
        if ("function" == typeof s) {
          let e, t
          return (
            a[0] !== s || a[1] !== l ? ((e = s({ close: l })), (a[0] = s), (a[1] = l), (a[2] = e)) : (e = a[2]),
            a[3] !== e ? ((t = (0, i.jsx)(i.Fragment, { children: e })), (a[3] = e), (a[4] = t)) : (t = a[4]),
            t
          )
        }
        return (
          a[5] !== s ? ((t = (0, i.jsx)(n.Close, { asChild: !0, children: s })), (a[5] = s), (a[6] = t)) : (t = a[6]),
          t
        )
      }))
  },
  x9wV(e, t, a) {
    a.d(t, { d: () => S })
    var i = a("alUj"),
      r = a("niyd"),
      s = a("on57"),
      n = a("AApV"),
      l = a("kUVq"),
      o = a("JIN0"),
      d = a("MX4S"),
      c = a("qAKv"),
      u = a("CrIL"),
      m = a("JEaY"),
      p = Object.defineProperty,
      f = (e, t) => p(e, "name", { value: t, configurable: !0 }),
      h = "Switch",
      [v, g] = (0, d.A)(h),
      [b, w] = v(h)
    function y(e) {
      let {
          __scopeSwitch: t,
          checked: a,
          children: r,
          defaultChecked: s,
          disabled: l,
          form: o,
          name: d,
          onCheckedChange: u,
          required: m,
          value: p = "on",
          internal_do_not_use_render: f,
        } = e,
        [v, g] = (0, c.i)({ prop: a, defaultProp: s ?? !1, onChange: u, caller: h }),
        [w, y] = n.useState(null),
        [x, C] = n.useState(null),
        _ = n.useRef(!1),
        [j, k] = n.useReducer((e) => e + 1, 0),
        S = !w || !!o || !!w.closest("form"),
        I = {
          checked: v,
          setChecked: g,
          disabled: l,
          control: w,
          setControl: y,
          name: d,
          form: o,
          value: p,
          hasConsumerStoppedPropagationRef: _,
          userInteractionCount: j,
          onUserInteraction: k,
          required: m,
          defaultChecked: s,
          isFormControl: S,
          bubbleInput: x,
          setBubbleInput: C,
        }
      return (0, i.jsx)(b, { scope: t, ...I, children: M(f) ? f(I) : r })
    }
    f(y, "SwitchProvider")
    var x = n.forwardRef(
        f(function ({ __scopeSwitch: e, onClick: t, ...a }, r) {
          let {
              control: s,
              form: d,
              value: c,
              disabled: u,
              checked: p,
              required: h,
              setControl: v,
              setChecked: g,
              hasConsumerStoppedPropagationRef: b,
              onUserInteraction: y,
              isFormControl: x,
              bubbleInput: C,
            } = w("SwitchTrigger", e),
            _ = (0, o.s)(r, v),
            j = n.useRef(p)
          return (
            n.useEffect(() => {
              let e = d ? s?.ownerDocument.getElementById(d) : s?.form
              if (e instanceof HTMLFormElement) {
                let t = f(() => g(j.current), "reset")
                return (e.addEventListener("reset", t), () => e.removeEventListener("reset", t))
              }
            }, [s, d, g]),
            (0, i.jsx)(m.sG.button, {
              type: "button",
              role: "switch",
              "aria-checked": p,
              "aria-required": h,
              "data-state": k(p),
              "data-disabled": u ? "" : void 0,
              disabled: u,
              value: c,
              ...a,
              ref: _,
              onClick: (0, l.mK)(t, (e) => {
                ;(y(),
                  g((e) => !e),
                  C && x && ((b.current = e.isPropagationStopped()), b.current || e.stopPropagation()))
              }),
            })
          )
        }, "SwitchTrigger"),
      ),
      C = n.forwardRef(
        f(function (e, t) {
          let {
            __scopeSwitch: a,
            name: r,
            checked: s,
            defaultChecked: n,
            required: l,
            disabled: o,
            value: d,
            onCheckedChange: c,
            form: u,
            ...m
          } = e
          return (0, i.jsx)(y, {
            __scopeSwitch: a,
            checked: s,
            defaultChecked: n,
            disabled: o,
            required: l,
            onCheckedChange: c,
            name: r,
            form: u,
            value: d,
            internal_do_not_use_render: ({ isFormControl: e }) =>
              (0, i.jsxs)(i.Fragment, {
                children: [(0, i.jsx)(x, { ...m, ref: t, __scopeSwitch: a }), e && (0, i.jsx)(j, { __scopeSwitch: a })],
              }),
          })
        }, "Switch"),
      ),
      _ = n.forwardRef(
        f(function (e, t) {
          let { __scopeSwitch: a, ...r } = e,
            s = w("SwitchThumb", a)
          return (0, i.jsx)(m.sG.span, {
            "data-state": k(s.checked),
            "data-disabled": s.disabled ? "" : void 0,
            ...r,
            ref: t,
          })
        }, "SwitchThumb"),
      ),
      j = n.forwardRef(
        f(function ({ __scopeSwitch: e, onClick: t, ...a }, r) {
          let {
              control: s,
              hasConsumerStoppedPropagationRef: d,
              userInteractionCount: c,
              checked: p,
              defaultChecked: f,
              required: h,
              disabled: v,
              name: g,
              value: b,
              form: y,
              bubbleInput: x,
              setBubbleInput: C,
            } = w("SwitchBubbleInput", e),
            _ = (0, o.s)(r, C),
            j = (0, u.X)(s),
            M = n.useRef(!1),
            k = n.useRef(p),
            S = n.useRef(c)
          n.useEffect(() => {
            if (!x) return
            let e = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "checked").set,
              t = c !== S.current
            S.current = c
            let a = k.current !== p
            k.current = p
            let i = !(t && d.current)
            if (a && e) {
              M.current = !t
              let a = new Event("click", { bubbles: i })
              ;(e.call(x, p), x.dispatchEvent(a), (M.current = !1))
            }
          }, [x, p, d, c])
          let I = n.useRef(p)
          return (0, i.jsx)(m.sG.input, {
            type: "checkbox",
            "aria-hidden": !0,
            defaultChecked: f ?? I.current,
            required: h,
            disabled: v,
            name: g,
            value: b,
            form: y,
            ...a,
            tabIndex: -1,
            ref: _,
            onClick: (0, l.mK)(t, (e) => {
              M.current && e.stopPropagation()
            }),
            style: {
              ...a.style,
              ...j,
              position: "absolute",
              pointerEvents: "none",
              opacity: 0,
              margin: 0,
              transform: "translateX(-100%)",
            },
          })
        }, "SwitchBubbleInput"),
      )
    function M(e) {
      return "function" == typeof e
    }
    function k(e) {
      return e ? "checked" : "unchecked"
    }
    ;(f(M, "isFunction"), f(k, "getState"))
    let S = (e) => {
      let t,
        a,
        l,
        o,
        d,
        c,
        u,
        m,
        p,
        f,
        h,
        v,
        g = (0, r.c)(27)
      g[0] !== e
        ? (({ className: t, label: o, id: d, disabled: a, inert: l, labelPosition: u, ...c } = e),
          (g[0] = e),
          (g[1] = t),
          (g[2] = a),
          (g[3] = l),
          (g[4] = o),
          (g[5] = d),
          (g[6] = c),
          (g[7] = u))
        : ((t = g[1]), (a = g[2]), (l = g[3]), (o = g[4]), (d = g[5]), (c = g[6]), (u = g[7]))
      let b = void 0 === u ? "end" : u,
        w = (0, n.useId)(),
        y = d ?? w
      g[8] !== t ? ((m = (0, s.A)("Container-sA8fZl", t)), (g[8] = t), (g[9] = m)) : (m = g[9])
      let x = a ? "" : void 0,
        j = o ? "" : void 0
      return (
        g[10] === Symbol.for("react.memo_cache_sentinel")
          ? ((p = (0, i.jsx)(_, { className: "Thumb-wDaaG7" })), (g[10] = p))
          : (p = g[10]),
        g[11] !== a || g[12] !== y || g[13] !== l || g[14] !== c
          ? ((f = (0, i.jsx)(C, { id: y, className: "Track-bMH4NQ", disabled: a, inert: l, ...c, children: p })),
            (g[11] = a),
            (g[12] = y),
            (g[13] = l),
            (g[14] = c),
            (g[15] = f))
          : (f = g[15]),
        g[16] !== y || g[17] !== o
          ? ((h = o && (0, i.jsx)("label", { htmlFor: y, className: "Label-GHP8qY", children: o })),
            (g[16] = y),
            (g[17] = o),
            (g[18] = h))
          : (h = g[18]),
        g[19] !== l || g[20] !== b || g[21] !== m || g[22] !== x || g[23] !== j || g[24] !== f || g[25] !== h
          ? ((v = (0, i.jsxs)("div", {
              className: m,
              "data-disabled": x,
              "data-has-label": j,
              "data-label-position": b,
              inert: l,
              children: [f, h],
            })),
            (g[19] = l),
            (g[20] = b),
            (g[21] = m),
            (g[22] = x),
            (g[23] = j),
            (g[24] = f),
            (g[25] = h),
            (g[26] = v))
          : (v = g[26]),
        v
      )
    }
  },
  IvW5(e, t, a) {
    var i = a("niyd"),
      r = a("qCJF"),
      s = a("FPHf")
    let n = new Map(),
      l = null,
      o = { xs: 380, sm: 576, md: 768, lg: 1024, xl: 1280, "2xl": 1536 }
    a.d(
      t,
      {},
      {
        d: (e, t) => {
          let a,
            d = (0, i.c)(2)
          return (
            d[0] !== e
              ? ((a = ((e) => {
                  if (!s.Sw || "function" != typeof getComputedStyle) {
                    let t = e in o ? e : "lg"
                    return o[t]
                  }
                  if (!n.has(e)) {
                    let t = parseInt(
                      (l ||= getComputedStyle(document.documentElement))
                        .getPropertyValue(`--breakpoint-${e}`)
                        .trim()
                        .replace("px", ""),
                      10,
                    )
                    if (!t) {
                      s.Cu &&
                        console.warn(`--breakpoint-${e} is not defined in :root. Falling back to default breakpoint map.
This usually means your postcss breakpoints and PlatformUIKit.Breakpoint types are out of sync.`)
                      let t = e in o ? e : "lg"
                      return o[t]
                    }
                    n.set(e, t)
                  }
                  return n.get(e)
                })(e)),
                (d[0] = e),
                (d[1] = a))
              : (a = d[1]),
            (0, r.Ub)(`(min-width: ${a}px)`, t)
          )
        },
      },
    )
  },
  cZk2(e, t, a) {
    var i = a("alUj"),
      r = a("niyd"),
      s = a("AApV"),
      n = a("Uokk"),
      l = a("fUne"),
      o = a("mUDD")
    a.d(
      t,
      {},
      {
        k: function (e) {
          let t,
            a,
            d,
            c,
            u = (0, r.c)(17),
            {
              open: m,
              onOpenChange: p,
              onCloseAutoFocus: f,
              title: h,
              failed: v,
              embedded: g,
              size: b,
              children: w,
              dialogComponent: y,
              restoreFocusOnUnmount: x,
            } = e,
            C = void 0 !== v && v,
            _ = void 0 !== g && g,
            j = void 0 === y ? l.lG : y,
            M = (0, s.useRef)(m)
          ;(u[0] !== m
            ? ((t = () => {
                M.current = m
              }),
              (a = [m]),
              (u[0] = m),
              (u[1] = t),
              (u[2] = a))
            : ((t = u[1]), (a = u[2])),
            (0, s.useLayoutEffect)(t, a))
          let k = _ ? "h2" : l.L3
          u[3] !== k || u[4] !== w || u[5] !== C || u[6] !== h
            ? ((d =
                w ??
                (0, i.jsx)(o.R4, {
                  children: (0, i.jsx)(o.OO, {
                    className: "select-none",
                    children: (0, i.jsx)(o.c7, {
                      title: (0, i.jsx)(k, { children: h }),
                      subtitle: C
                        ? (0, i.jsx)(n.A, {
                            id: "codex.dialogLoadState.reload",
                            defaultMessage: "Reload the app and try again",
                          })
                        : void 0,
                    }),
                  }),
                })),
              (u[3] = k),
              (u[4] = w),
              (u[5] = C),
              (u[6] = h),
              (u[7] = d))
            : (d = u[7])
          let S = d
          return (
            u[8] !== j ||
            u[9] !== S ||
            u[10] !== _ ||
            u[11] !== f ||
            u[12] !== p ||
            u[13] !== m ||
            u[14] !== x ||
            u[15] !== b
              ? ((c = _
                  ? S
                  : (0, i.jsx)(j, {
                      open: m,
                      size: b,
                      onOpenChange: (e) => {
                        ;((M.current = e), p(e))
                      },
                      contentProps: {
                        "aria-describedby": void 0,
                        onCloseAutoFocus: (e) => {
                          M.current && !x?.() ? e.preventDefault() : f?.(e)
                        },
                      },
                      children: S,
                    })),
                (u[8] = j),
                (u[9] = S),
                (u[10] = _),
                (u[11] = f),
                (u[12] = p),
                (u[13] = m),
                (u[14] = x),
                (u[15] = b),
                (u[16] = c))
              : (c = u[16]),
            c
          )
        },
      },
    )
  },
  bia9(e, t, a) {
    var i = a("H5Qk")
    let r = (0, i.YK)({
        success: {
          id: "admin-invite.inviteSuccessCount",
          defaultMessage: "Invited {count, plural, one {# user} other {# users}} to {workspaceName}",
        },
        title: { id: "codex.workspaceInvite.title", defaultMessage: "Invite members" },
      }),
      s = (0, i.YK)({
        email: { id: "admin-invite.inviteTableHeaderEmail", defaultMessage: "Email" },
        role: { id: "admin-invite.inviteTableHeaderRole", defaultMessage: "Role" },
        seatType: { id: "WorkspaceMembers.seatType", defaultMessage: "Seat type" },
      })
    a.d(t, {}, { Q: s, t: r })
  },
  G7nz(e, t, a) {
    a.d(t, { HomeInviteDialog: () => tr })
    var i = a("alUj"),
      r = a("niyd"),
      s = a("E2yB"),
      n = a("LA5s"),
      l = a("MnTr"),
      o = a("AApV"),
      d = a("VuTF"),
      c = a("SRgp"),
      u = a("BNR2"),
      m = a("Scta"),
      p = a("WDXP"),
      f = a("PGMm"),
      h = a("oN3w"),
      v = a("Awn0"),
      g = a("RRg4"),
      b = a("H7JM"),
      w = a("x9wV"),
      y = a("ZpWd"),
      x = a("HDKf"),
      C = (e) =>
        (0, i.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          viewBox: "0 0 24 24",
          fill: "currentColor",
          ...e,
          children: [
            (0, i.jsx)("path", {
              d: "M17.7988 15.5273C18.213 15.5273 18.5488 15.8631 18.5488 16.2773V18.5273H20.7988C21.213 18.5273 21.5488 18.8631 21.5488 19.2773C21.5486 19.6913 21.2129 20.0273 20.7988 20.0273H18.5488V22.2773C18.5486 22.6913 18.2129 23.0273 17.7988 23.0273C17.3848 23.0273 17.0491 22.6913 17.0488 22.2773V20.0273H14.7988C14.3848 20.0273 14.0491 19.6913 14.0488 19.2773C14.0488 18.8631 14.3846 18.5273 14.7988 18.5273H17.0488V16.2773C17.0488 15.8631 17.3846 15.5273 17.7988 15.5273Z",
              fill: "currentColor",
            }),
            (0, i.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M14.2578 2.75C15.2522 2.75012 16.206 3.14548 16.9092 3.84863L19.1514 6.09082C19.8545 6.79397 20.2499 7.74779 20.25 8.74219V12C20.25 12.4142 19.9142 12.75 19.5 12.75C19.0858 12.75 18.75 12.4142 18.75 12V10.25H16C14.4812 10.25 13.25 9.01878 13.25 7.5V4.25H7.5C6.25736 4.25 5.25 5.25736 5.25 6.5V17.5C5.25 18.7426 6.25736 19.75 7.5 19.75H10.5C10.9142 19.75 11.25 20.0858 11.25 20.5C11.25 20.9142 10.9142 21.25 10.5 21.25H7.5C5.42893 21.25 3.75 19.5711 3.75 17.5V6.5C3.75 4.42893 5.42893 2.75 7.5 2.75H14.2578ZM14.75 7.5C14.75 8.19036 15.3096 8.75 16 8.75H18.75V8.74219C18.7499 8.14561 18.5127 7.57322 18.0908 7.15137L15.8486 4.90918C15.5449 4.60544 15.1627 4.39936 14.75 4.30664V7.5Z",
              fill: "currentColor",
            }),
          ],
        }),
      _ = "SelectField-agCBGb"
    let j = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u
    function M(e) {
      let t = e.trim()
      return t.length <= 512 && j.test(t)
    }
    function k(e, t) {
      if (t?.allow_external_domain_invites !== !1 || 0 === t.verified_domains.length) return !0
      let a = e.trim().toLowerCase().split("@")[1]
      return t.verified_domains.some((e) => e.toLowerCase() === a)
    }
    function S(e) {
      let t = e?.trim() ?? ""
      return t.startsWith("'") && t.endsWith("'") ? t.slice(1, -1).trim() : t
    }
    let I = {
      id: "workspace-members-groups-roles.members.seat.premium-unavailable",
      defaultMessage: "Start with Standard seats. Add Premium seats or upgrade existing seats later.",
      description:
        "Guidance shown with a disabled Premium seat option when a Business workspace has only pay-as-you-go Codex seats and no paid seat subscription.",
    }
    function E(e) {
      return Number.isSafeInteger(e) && e >= 0
    }
    function T(e) {
      return void 0 !== e && [e.paid, e.renewal_requested, e.available].every(E)
    }
    function N(e, t, a, i) {
      if ("self_serve_business" !== t.render_mode || void 0 === t.subscription) throw Error("seat_capacity_unavailable")
      let r = a.filter((e) => !i.has(e.id)),
        s = r.reduce(
          (e, t) => ({
            standard: e.standard + +("default" === t.seatType),
            premium: e.premium + +("prolite" === t.seatType),
          }),
          { standard: 0, premium: 0 },
        )
      if (!s.standard && !s.premium) return { rows: r, plan: null }
      let n = t.page_configs?.invite_prepurchase
      if (t.subscription && n?.workspace_id === e && !0 === n.skip_invite_prepurchase) return { rows: r, plan: null }
      if (!t.subscription) {
        if (s.premium) throw Error("premium_seat_unavailable")
        return { rows: r, plan: { kind: "first-paid", introducedStandardSeatCount: s.standard } }
      }
      let l = (function (e, t) {
        let a,
          i,
          r = e.subscription
        if (!r || ![t.standard, t.premium].every(E)) throw Error("seat_capacity_unavailable")
        let s =
          ((a = r.seat_capacity.find((e) => "default" === e.type)),
          (i = r.seat_capacity.find((e) => "prolite" === e.type)),
          2 === r.seat_capacity.length && T(a) && T(i) ? { standard: a, premium: i } : null)
        if (!s) throw Error("seat_capacity_unavailable")
        let { standard: n, premium: l } = s,
          o = { standard: Math.max(0, t.standard - n.available), premium: Math.max(0, t.premium - l.available) }
        if (!o.standard && !o.premium) return null
        let d = { standard: n.renewal_requested, premium: l.renewal_requested },
          c = { standard: d.standard + o.standard, premium: d.premium + o.premium },
          u = 0,
          m = n.pending_unoccupied_removal ?? 0,
          p = l.pending_unoccupied_removal ?? 0
        if (o.standard > 0 && !E(m)) throw Error("seat_capacity_unavailable")
        if (o.premium > 0) {
          let e = l.pending_unoccupied_downgrades ?? []
          if (!E(p) || e.some((e) => !E(e.quantity))) throw Error("seat_capacity_unavailable")
          let t = e.filter((e) => "default" === e.to_type).reduce((e, t) => e + t.quantity, 0)
          if ((u = Math.min(Math.max(0, o.premium - p), t)) > c.standard) throw Error("seat_capacity_unavailable")
          c.standard -= u
        }
        return {
          intent: { kind: "capacity", counts: c },
          shortfall: o,
          canceledRemovals: (E(m) ? Math.min(o.standard, m) : 0) + (E(p) ? Math.min(o.premium, p) : 0),
          canceledDowngrades: u,
        }
      })(t, s)
      return {
        rows: r,
        plan: l ? { kind: "existing-paid", intent: l.intent } : null,
        ...(l ? { capacityReview: l } : {}),
      }
    }
    function R(e) {
      let t,
        a,
        s,
        n,
        l = (0, r.c)(12),
        { review: o, FormattedMessage: d, Banner: c } = e,
        u = o.shortfall.standard + o.shortfall.premium,
        m = o.canceledRemovals + o.canceledDowngrades,
        p =
          m === u
            ? o.canceledDowngrades === u
              ? "downgrade"
              : o.canceledRemovals === u
                ? "removal"
                : "change"
            : m > 0
              ? "mixed"
              : "additional"
      return (
        l[0] !== u || l[1] !== p ? ((t = { count: u, kind: p }), (l[0] = u), (l[1] = p), (l[2] = t)) : (t = l[2]),
        l[3] !== d || l[4] !== t
          ? ((a = (0, i.jsx)(d, {
              id: "workspace-members-groups-roles.invite.seat-capacity-warning.title",
              defaultMessage:
                "{kind, select, downgrade {{count, plural, one {One scheduled downgrade may be canceled} other {# scheduled downgrades may be canceled}}} removal {{count, plural, one {One scheduled removal may be canceled} other {# scheduled removals may be canceled}}} change {{count, plural, one {One scheduled seat change may be canceled} other {# scheduled seat changes may be canceled}}} mixed {Seat capacity changes may be needed} other {{count, plural, one {# additional seat may be needed} other {# additional seats may be needed}}}}",
              description:
                "Provisional warning title in the Business invitation dialog. Count is estimated from entered emails and the last loaded seat capacity; existing members and invitations have not yet been verified. The change and count must remain conditional in translation.",
              values: t,
            })),
            (l[3] = d),
            (l[4] = t),
            (l[5] = a))
          : (a = l[5]),
        l[6] !== d
          ? ((s = (0, i.jsx)(d, {
              id: "workspace-members-groups-roles.invite.seat-capacity-warning.description",
              defaultMessage:
                "We\u2019ll check existing members, invitations, and seat capacity before sending invites. You\u2019ll review any required seat changes.",
              description:
                "Explains why the Business invitation dialog's seat warning is provisional. The invitation preflight checks whether the recipients already belong to the workspace or have invitations and confirms current seat capacity; any required seat changes are reviewed before invitations are sent.",
            })),
            (l[6] = d),
            (l[7] = s))
          : (s = l[7]),
        l[8] !== c || l[9] !== a || l[10] !== s
          ? ((n = (0, i.jsx)(c, { color: "warning", title: a, description: s })),
            (l[8] = c),
            (l[9] = a),
            (l[10] = s),
            (l[11] = n))
          : (n = l[11]),
        n
      )
    }
    let A = {
        id: "workspace-members-groups-roles.invite.business-allowed-domains",
        defaultMessage: "Only users from the following emails can be added to this workspace:",
        description: "Guidance in the Business invitation dialog when external-domain invites are disabled.",
      },
      L = {
        id: "workspace-members-groups-roles.invite.domains.show-more",
        defaultMessage: "{count, plural, one {Show # more domain} other {Show # more domains}}",
        description: "Expand the remaining verified email domains in the invite dialog.",
      },
      P = {
        id: "workspace-members-groups-roles.invite.domains.show-fewer",
        defaultMessage: "Show fewer domains",
        description: "Collapse the remaining verified email domains in the invite dialog.",
      }
    function O(e) {
      let t,
        a = (0, r.c)(15),
        { intl: s, domains: n } = e,
        [l, d] = (0, o.useState)(!1),
        c = (0, o.useId)()
      if (a[0] !== n || a[1] !== l || a[2] !== c || a[3] !== s) {
        let e,
          r,
          o,
          m,
          p = n.slice(3)
        ;(a[5] !== s ? ((e = s.formatMessage(A)), (a[5] = s), (a[6] = e)) : (e = a[6]),
          a[7] !== n ? ((r = n.slice(0, 3).join(", ")), (a[7] = n), (a[8] = r)) : (r = a[8]),
          a[9] !== r
            ? ((o = (0, i.jsx)("b", { className: "ms-1 break-all", children: r })), (a[9] = r), (a[10] = o))
            : (o = a[10]))
        let f =
          p.length > 0
            ? (0, i.jsx)(u.$, {
                "aria-controls": c,
                "aria-expanded": l,
                className: "ms-1 h-auto min-h-0 px-1 py-0 underline",
                color: "secondary",
                size: "sm",
                variant: "ghost",
                onClick: () => d(F),
                children: s.formatMessage(l ? P : L, { count: p.length }),
              })
            : null
        ;(a[11] !== e || a[12] !== o || a[13] !== f
          ? ((m = (0, i.jsxs)("p", { children: [e, o, f] })), (a[11] = e), (a[12] = o), (a[13] = f), (a[14] = m))
          : (m = a[14]),
          (t = (0, i.jsxs)("div", {
            className: "text-secondary text-sm",
            children: [
              m,
              p.length > 0
                ? (0, i.jsx)("div", {
                    id: c,
                    hidden: !l,
                    className: "mt-2 max-h-40 overflow-y-auto",
                    children: l ? (0, i.jsx)("ul", { className: "space-y-1", children: p.map(D) }) : null,
                  })
                : null,
            ],
          })),
          (a[0] = n),
          (a[1] = l),
          (a[2] = c),
          (a[3] = s),
          (a[4] = t))
      } else t = a[4]
      return t
    }
    function D(e) {
      return (0, i.jsx)("li", { className: "break-all", children: e }, e)
    }
    function F(e) {
      return !e
    }
    var H = a("OYwU")
    function V(e) {
      let t,
        a,
        s,
        n = (0, r.c)(4),
        { children: l } = e,
        d = (0, o.useRef)(null),
        c = (0, o.useRef)(null)
      return (
        n[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = () => {
              let e = d.current,
                t = c.current
              if (!e || !t || "u" < typeof ResizeObserver) return
              let a = t.offsetHeight
              e.style.height = `${a}px`
              let i = new ResizeObserver(() => {
                let i = t.offsetHeight
                i !== a && ((e.dataset.resizing = i > a ? "expand" : "collapse"), (e.style.height = `${i}px`), (a = i))
              })
              return (i.observe(t, { box: "border-box" }), () => i.disconnect())
            }),
            (a = []),
            (n[0] = t),
            (n[1] = a))
          : ((t = n[0]), (a = n[1])),
        (0, o.useLayoutEffect)(t, a),
        n[2] !== l
          ? ((s = (0, i.jsx)("div", {
              className: H.A.DialogViewport,
              ref: d,
              children: (0, i.jsx)("div", { className: H.A.DialogContent, ref: c, children: l }),
            })),
            (n[2] = l),
            (n[3] = s))
          : (s = n[3]),
        s
      )
    }
    var z = a("O9zu")
    function G(e) {
      let t,
        a,
        s,
        n,
        l,
        o,
        d = (0, r.c)(17),
        { intl: c, value: u, onChange: m, disabled: p } = e
      return (
        d[0] !== c
          ? ((t = c.formatMessage({
              id: "workspace.members.inviteMethod.label",
              defaultMessage: "Invitation method",
              description: "Accessible label for the choice between inviting by email or by link.",
            })),
            (d[0] = c),
            (d[1] = t))
          : (t = d[1]),
        d[2] !== c
          ? ((a = c.formatMessage({
              id: "workspace.members.inviteMethod.email",
              defaultMessage: "Invite by email",
              description: "Select the email invitation form in the Invite members dialog.",
            })),
            (d[2] = c),
            (d[3] = a))
          : (a = d[3]),
        d[4] !== a
          ? ((s = (0, i.jsx)(z.I.Option, { value: "email", children: a })), (d[4] = a), (d[5] = s))
          : (s = d[5]),
        d[6] !== c
          ? ((n = c.formatMessage({
              id: "workspace.members.inviteMethod.link",
              defaultMessage: "Invite by link",
              description: "Select the shareable invitation link in the Invite members dialog.",
            })),
            (d[6] = c),
            (d[7] = n))
          : (n = d[7]),
        d[8] !== n
          ? ((l = (0, i.jsx)(z.I.Option, { value: "link", children: n })), (d[8] = n), (d[9] = l))
          : (l = d[9]),
        d[10] !== p || d[11] !== m || d[12] !== t || d[13] !== s || d[14] !== l || d[15] !== u
          ? ((o = (0, i.jsxs)(z.I, {
              "aria-label": t,
              className: H.A.MethodPicker,
              pill: !0,
              size: "3xl",
              disabled: p,
              value: u,
              onChange: m,
              children: [s, l],
            })),
            (d[10] = p),
            (d[11] = m),
            (d[12] = t),
            (d[13] = s),
            (d[14] = l),
            (d[15] = u),
            (d[16] = o))
          : (o = d[16]),
        o
      )
    }
    function U(...e) {
      return e.filter(Boolean).join(" ")
    }
    let B = new Set()
    function q(e) {
      let t,
        a,
        s,
        n,
        l = (0, r.c)(13),
        { children: o, hasLinkMethod: d, hasDescription: c, className: u } = e
      l[0] !== c ? ((t = !c && { "aria-describedby": void 0 }), (l[0] = c), (l[1] = t)) : (t = l[1])
      let m = d && "Dialog-hlu0dM"
      l[2] !== u || l[3] !== m ? ((a = U(m, u)), (l[2] = u), (l[3] = m), (l[4] = a)) : (a = l[4])
      let p = d ? 560 : 720
      return (
        l[5] !== o || l[6] !== d
          ? ((s = d ? (0, i.jsx)(V, { children: o }) : o), (l[5] = o), (l[6] = d), (l[7] = s))
          : (s = l[7]),
        l[8] !== t || l[9] !== a || l[10] !== p || l[11] !== s
          ? ((n = (0, i.jsx)(g.aF.Content, { ...t, className: a, maxWidth: p, children: s })),
            (l[8] = t),
            (l[9] = a),
            (l[10] = p),
            (l[11] = s),
            (l[12] = n))
          : (n = l[12]),
        n
      )
    }
    function W(e) {
      let t,
        a,
        i,
        s = (0, r.c)(5),
        { children: n } = e,
        [l, d] = (0, o.useState)(!1)
      return (
        s[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = () => d(!0)), (a = []), (s[0] = t), (s[1] = a))
          : ((t = s[0]), (a = s[1])),
        (0, o.useEffect)(t, a),
        s[2] !== n || s[3] !== l ? ((i = l ? n() : null), (s[2] = n), (s[3] = l), (s[4] = i)) : (i = s[4]),
        i
      )
    }
    let Z = {
        id: "workspace-members-groups-roles.invite.add-more",
        defaultMessage: "Add more",
        description: "Button that adds another email row to the invite members dialog.",
      },
      K = {
        id: "workspace-members-groups-roles.members.role.admin",
        defaultMessage: "Admin",
        description: "Workspace admin role label.",
      },
      Q = {
        id: "workspace-members-groups-roles.members.role.analytics",
        defaultMessage: "Analytics viewer",
        description: "Workspace analytics viewer role label.",
      },
      J = {
        id: "workspace-members-groups-roles.cancel",
        defaultMessage: "Cancel",
        description: "Cancel button in a combined workspace page dialog.",
      },
      Y = {
        id: "workspace-members-groups-roles.invite.csv-file-too-large",
        defaultMessage: "File is too large. Please upload a CSV file smaller than 25MB.",
        description: "Error shown when an invite CSV file is larger than 25 megabytes.",
      },
      X = {
        id: "workspace-members-groups-roles.invite.csv-invalid-file-type",
        defaultMessage: "Please upload a CSV file.",
        description: "Error shown when an invite upload is not a CSV file.",
      },
      $ = {
        id: "workspace-members-groups-roles.invite.csv-invalid-rows",
        defaultMessage:
          "{count, plural, one {Skipped # row with a missing or invalid email address. Fix the CSV and re-upload to include it.} other {Skipped # rows with missing or invalid email addresses. Fix the CSV and re-upload to include them.}}",
        description: "Warning above the valid invitation rows imported from a CSV with invalid email addresses.",
      },
      ee = {
        id: "workspace-members-groups-roles.invite.csv-limit",
        defaultMessage: "You can invite up to {limit} people at a time. Extra emails were not added.",
        description: "Warning shown when an invite CSV file exceeds the invitation row limit.",
      },
      et = {
        id: "workspace-members-groups-roles.invite.csv-no-valid-emails",
        defaultMessage: "No valid email addresses were found in this CSV file.",
        description: "Error shown when an invite CSV file contains no valid email addresses.",
      },
      ea = {
        id: "workspace-members-groups-roles.invite.duplicate-email",
        defaultMessage: "This email is a duplicate.",
        description: "Validation error for a duplicate email address in the invitation dialog.",
      },
      ei = {
        id: "workspace-members-groups-roles.invite.allowed-domains",
        defaultMessage: "You can invite people with email addresses at: {domains}",
        description:
          "Guidance in the invitation dialog when external-domain invites are disabled. Domains is a comma-separated list of verified email domains.",
      },
      er = {
        id: "workspace-members-groups-roles.invite.outside-allowed-domains",
        defaultMessage: "Use an email address from one of the allowed domains.",
        description: "Validation error below an invitation email whose domain is not allowed by this workspace.",
      },
      es = {
        id: "workspace-members-groups-roles.invite.emails-placeholder",
        defaultMessage: "Email",
        description: "Placeholder for one email address in the invite members dialog.",
      },
      en = {
        id: "workspace-members-groups-roles.invite.invalid-emails",
        defaultMessage: "Please enter a valid email address.",
        description: "Validation error for one invalid email address in the invitation dialog.",
      },
      el = {
        id: "workspace-members-groups-roles.invite.seat.default",
        defaultMessage: "ChatGPT",
        description: "Default seat option in the invite members dialog.",
      },
      eo = {
        id: "workspace-members-groups-roles.invite.seat.standard",
        defaultMessage: "Standard",
        description: "Default paid seat option in the Business invite members dialog when Premium seats are available.",
      },
      ed = {
        id: "workspace-members-groups-roles.invite.seat.workspace-default",
        defaultMessage: "Workspace default",
        description: "Seat option that lets the workspace choose the default seat for this invitee.",
      },
      ec = {
        id: "workspace-members-groups-roles.invite.seat.available",
        defaultMessage: "{count, plural, one {# available} other {# available}}",
        description: "Number of seats available for a specific research workspace seat type in the invitation menu.",
      },
      eu = {
        id: "workspace-members-groups-roles.invite.seat.availability-unknown",
        defaultMessage: "Availability unknown",
        description: "Shown beside a research workspace seat type when the available count is unknown.",
      },
      em = {
        id: "workspace-members-groups-roles.invite.seat.selection-unavailable",
        defaultMessage: "Seat selection is unavailable. Reopen this dialog to start a new invitation.",
        description:
          "Shown when a previously selected research seat can no longer be requested from this invitation dialog.",
      },
      ep = {
        id: "workspace-members-groups-roles.invite.seat.exceeds-availability",
        defaultMessage:
          "There aren\u2019t enough seats in the selected tiers for everyone to join. You can add seats in Manage seats before they accept.",
        description:
          "Informational message when more people are invited to a research seat type than there are seats available. Manage seats is the title of the seat management dialog.",
      },
      ef = {
        id: "workspace-members-groups-roles.invite.email-column",
        defaultMessage: "Email",
        description: "Column label and accessible label for an email in the invite members dialog.",
      },
      eh = {
        id: "workspace-members-groups-roles.invite.uncertain",
        defaultMessage:
          "We couldn't confirm these invitations. They may still be processing. Close this dialog and check Pending invites and Active members before sending them again.",
        description:
          "Warning after an invitation request has an unknown outcome. Sending again is disabled in this dialog to avoid duplicate invitations.",
      },
      ev = {
        id: "workspace-members-groups-roles.invite.confirmed-count",
        defaultMessage:
          "{count, plural, one {# invitation confirmed.} other {# invitations confirmed.}} Confirmed addresses have been removed from this form.",
        description:
          "Summary of acknowledged invitations after a partially completed submission. Does not claim that email was delivered.",
      },
      eg = {
        id: "workspace-members-groups-roles.invite.partial",
        defaultMessage: "Some invitations could not be sent. Review the addresses and try again.",
        description: "Toast shown when some workspace invitations are rejected.",
      },
      eb = {
        id: "workspace-members-groups-roles.invite.request-failed",
        defaultMessage:
          "We couldn\u2019t complete the invitation request. Your remaining invitations are saved here. Try again.",
        description:
          "In-dialog error when an invitation request fails unexpectedly; completed invitations are not retried.",
      },
      ew = {
        id: "workspace-members-groups-roles.members.role.member",
        defaultMessage: "Member",
        description: "Workspace member role label.",
      },
      ey = {
        id: "workspace-members-groups-roles.members.role.owner",
        defaultMessage: "Owner",
        description: "Workspace owner role label.",
      },
      ex = {
        id: "workspace-members-groups-roles.members.seat.premium",
        defaultMessage: "Premium",
        description: "Label for a premium workspace seat.",
      },
      eC = {
        id: "workspace-members-groups-roles.invite.rejected-item",
        defaultMessage: "{email}: {error}",
        description: "One rejected workspace invitation email address and its error.",
      },
      e_ = {
        id: "workspace-members-groups-roles.invite.rejected-list",
        defaultMessage: "Review these email addresses and try again:",
        description: "Heading above rejected workspace invitation email addresses.",
      },
      ej = {
        id: "workspace-members-groups-roles.invite.remove-row",
        defaultMessage: "Remove {email}",
        description:
          "Accessible label for removing one invite row. The email value may be the localized Email placeholder when the row is empty.",
      },
      eM = {
        id: "workspace-members-groups-roles.invite.reupload-csv",
        defaultMessage: "Re-upload CSV",
        description: "Button that replaces invite rows with rows from another CSV file.",
      },
      ek = {
        id: "workspace-members-groups-roles.members.role-filter",
        defaultMessage: "Role",
        description: "Default label and accessible label for the member role filter.",
      },
      eS = {
        id: "workspace-members-groups-roles.members.seat-type",
        defaultMessage: "Seat type",
        description: "Seat type column in the combined workspace members table.",
      },
      eI = {
        id: "workspace-members-groups-roles.invite.submit",
        defaultMessage: "Send invites",
        description: "Submit button in the combined page invitation dialog.",
      },
      eE = {
        id: "workspace-members-groups-roles.invite.auto-purchase.submit",
        defaultMessage: "Invite and buy seats if needed",
        description: "Submit button when the owner has authorized automatic seat purchases for these invites.",
      },
      eT = {
        id: "workspace-members-groups-roles.invite.continue-to-seat-review",
        defaultMessage: "Continue",
        description:
          "Primary invitation button when the selected paid seats require a capacity review before any invitations can be sent. The review may cancel a scheduled removal instead of purchasing new seats.",
      },
      eN = {
        id: "workspace-members-groups-roles.invite.upload-csv",
        defaultMessage: "Upload CSV",
        description: "Button that imports invite rows from a CSV file.",
      },
      eR = {
        id: "workspace-members-groups-roles.invite.upload-csv-help",
        defaultMessage: "Upload a CSV file. Your file must include an email on each line.",
        description: "Accessible guidance for the Upload CSV button in the invite members dialog.",
      },
      eA = {
        id: "workspace-members-groups-roles.members.seat.usage",
        defaultMessage: "Codex",
        description:
          "Option and current-value label for the usage-based seat type in the combined workspace members table and invitation dialog.",
      }
    function eL(e, t) {
      return Array.from({ length: e }, (e, a) => ({
        id: `invite-row-${a}`,
        email: 0 === a && t && M(t) ? t.trim() : "",
        role: "standard-user",
        seatType: "default",
      }))
    }
    function eP({
      intl: e,
      FormattedMessage: t,
      Banner: a = d.F,
      Plus: r = m.default,
      X: s = h.default,
      cn: n = U,
      EmailDomainCompletion: l,
      parseCsv: x,
      inviteMethod: j,
      polished: E = !1,
      header: T,
      className: A,
      submitOnEnter: L = !1,
      adminGrantBlocked: P = !1,
      adminDisclosure: D,
      RoleField: F,
      TableSelect: H = b.l6,
      Suggestions: V,
      sciSeats: z,
      completionDomain: eD,
      trackInvite: eF,
      purchaseMode: eH,
      fullWidthSubmit: eV = "prepurchase" !== eH,
      purchaseDetailsLoading: ez,
      seatPrices: eG,
      pricesLoading: eU = !1,
      formatAmount: eB,
      workspaceId: eq,
      billing: eW,
      businessSelfServe: eZ = !1,
      canInviteByEmail: eK = !0,
      inviteLink: eQ,
      canSelectPremiumSeat: eJ,
      canSelectRole: eY = !1,
      enableBusinessRolePicker: eX = !1,
      canSelectSeat: e$,
      canSelectUsageBasedSeat: e1 = !1,
      domainPolicy: e0,
      initialEmail: e2,
      completedRowIds: e5 = B,
      isLoading: e4,
      onClose: e7,
      onSubmit: e8,
      open: e3,
      premiumSeatUnavailable: e9 = !1,
      sciSeatAvailability: e6,
      suspended: te = !1,
    }) {
      let [tt] = (0, o.useState)(E),
        ta = eZ && null == e6,
        ti = ta && eX && eY ? (tt ? "polished" : "table") : void 0,
        tr = !!F && ((!tt && !ta) || void 0 !== ti),
        ts = tr && eY,
        { initialMethod: tn, method: tl, setMethod: to, showingLink: td } = j,
        tc = "prepurchase" !== eH,
        tu = (0, o.useId)(),
        [tm, tp] = (0, o.useState)(!0),
        tf = ez || ("buy_on_join" === eH && tm && !eG && eU),
        th = (0, o.useRef)(void 0),
        tv = (0, o.useRef)(null),
        tg = tt ? 3 : 1,
        tb = (0, o.useRef)(new Map()),
        [tw, ty] = (0, o.useState)(null),
        tx = e$ || null != e6,
        tC = tt ? b.l6 : H,
        t_ = (0, o.useRef)(tg),
        [tj, tM] = (0, o.useState)(() => eL(tg, e2)),
        [tk, tS] = (0, o.useState)(() => new Map()),
        [tI, tE] = (0, o.useState)(!1),
        [tT, tN] = (0, o.useState)(!1),
        tR = tj.filter((e) => tk.get(e.id) === e.email).length,
        [tA, tL] = (0, o.useState)(() => new Set()),
        [tP, tO] = (0, o.useState)(null),
        tD = (0, o.useRef)(!1),
        [tF, tH] = (0, o.useState)(!1),
        tV = e4 || tF,
        [tz, tG] = (0, o.useState)(null),
        [tU, tB] = (0, o.useState)(!1),
        [tq, tW] = (0, o.useState)([]),
        [tZ, tK] = (0, o.useState)(0),
        [tQ, tJ] = (0, o.useState)([])
      ;((0, o.useEffect)(() => {
        e3 &&
          (to(tn),
          (t_.current = tg),
          tM(eL(tg, e2)),
          tS(new Map()),
          tE(!1),
          tL(new Set()),
          tO(null),
          tG(null),
          tB(!1),
          tp(!0),
          (th.current = void 0),
          tW([]),
          tK(0),
          tJ([]))
      }, [e2, tn, tg, e3, to]),
        (0, o.useEffect)(() => {
          0 !== e5.size && tM((e) => e.filter((e) => !e5.has(e.id)))
        }, [e5]))
      let tY = (e) => (e$ && ("prolite" !== e || (eJ && !e9)) && ("usage_based" !== e || e1) ? e : "default"),
        tX = (e) => ({
          email: e?.email ?? "",
          id: `invite-row-${t_.current++}`,
          role: ts && !ta ? (e?.role ?? "standard-user") : "standard-user",
          seatType: tY(e?.seatType ?? "default"),
        })
      ;(0, o.useEffect)(() => {
        if (null === tw || td || !e3) return
        let e = requestAnimationFrame(() => {
          let e = tb.current.get(tw)
          ;(e?.focus({ preventScroll: !0 }), e?.scrollIntoView({ block: "nearest" }), ty(null))
        })
        return () => cancelAnimationFrame(e)
      }, [tw, e3, td, tj])
      let t$ = () => {
          if (tV || tj.length >= 1e3) return
          let e = tX()
          ;(tM((t) => [...t, e]), ty(e.id))
        },
        t1 = tj.map((e) => (e5.has(e.id) ? "" : e.email.trim().toLowerCase())),
        t0 = (() => {
          if (tc || !ta || !eW) return null
          let e = new Set(),
            t = tj.flatMap((t) => {
              let a = t.email.trim().toLowerCase()
              return !M(a) || !k(a, e0) || e5.has(t.id) || e.has(a)
                ? []
                : (e.add(a), [{ ...t, email: a, seatType: tY(t.seatType) }])
            })
          if (0 === t.length) return null
          try {
            return N(eq, eW, t, B)
          } catch {
            return null
          }
        })(),
        t2 = (t) => {
          let a = t1[t]
          return a
            ? M(a)
              ? k(a, e0)
                ? t1.indexOf(a) !== t
                  ? e.formatMessage(ea)
                  : null
                : e.formatMessage(er)
              : e.formatMessage(en)
            : null
        },
        t5 = null == e6 && tj.some((e) => null != e.sciSeatType && !e5.has(e.id)),
        t4 = new Map(),
        t7 =
          null != e6 &&
          tj.some((e, t) => {
            if (!e.sciSeatType || e5.has(e.id)) return !1
            let a = e6[e.sciSeatType]
            if (0 === a) return !0
            if (null == a || !t1[t] || t2(t)) return !1
            let i = (t4.get(e.sciSeatType) ?? 0) + 1
            return (t4.set(e.sciSeatType, i), i > a)
          }),
        t8 =
          "buy_on_join" === eH && eG
            ? tj.reduce((e, t, a) => {
                if (!t1[a] || t2(a)) return e
                let i = tY(t.seatType)
                return "default" === i ? e + eG.standard : "prolite" === i ? e + eG.premium : e
              }, 0)
            : 0,
        t3 = eG && t8 > 0 ? eB?.(t8, eG.currency) : void 0,
        t9 = (e) =>
          tL((t) => {
            if (!t.has(e)) return t
            let a = new Set(t)
            return (a.delete(e), a)
          }),
        t6 = ts && tj.some((e) => "account-admin" === e.role && "" !== e.email.trim() && !e5.has(e.id)),
        ae = t6 && P,
        at = async () => {
          if (tq.length > 0 || tV || tf || tD.current || ae || t5) return
          let t = tj.filter((e) => "" !== e.email.trim() && !e5.has(e.id)),
            a = new Set(tj.filter((e, t) => t2(t)).map((e) => e.id))
          if ((tL(a), 0 !== t.length && !(a.size > 0))) {
            ;(tO(null), tG(null), tJ([]), (tD.current = !0), tH(!0))
            try {
              let a,
                i = t.map((e) => ({
                  ...e,
                  email: e.email.trim().toLowerCase(),
                  role: ts ? e.role : "standard-user",
                  seatType: tY(e.seatType),
                }))
              if ("buy_on_join" === eH) {
                let e = i.map(({ id: e, email: t, role: a, seatType: i }) => JSON.stringify([e, t, a, i])),
                  t = th.current
                if (t?.choice.purchaseSeatsIfNeeded === tm && t.fromCsv === tU && e.every((e) => t.recipients.has(e)))
                  a = t.choice
                else {
                  let t = crypto.randomUUID(),
                    i = !1
                  th.current = {
                    choice: (a = {
                      mode: eH,
                      purchaseSeatsIfNeeded: tm,
                      submissionId: t,
                      onDispatched: () => {
                        i ||
                          ((i = !0),
                          eF?.({
                            action: "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_PURCHASE_AUTHORIZATION_SUBMITTED",
                            emailInputSource: tU
                              ? "CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_BULK"
                              : "CHATGPT_WORKSPACE_INVITE_EMAIL_INPUT_SOURCE_MANUAL",
                            submissionId: t,
                            purchaseSeatsIfNeeded: tm,
                          }))
                      },
                    }),
                    fromCsv: tU,
                    recipients: new Set(e),
                  }
                }
              } else "prepurchase" !== eH && (a = { mode: eH })
              let r = await e8(i, t0?.capacityReview?.intent, tU, ...(a ? [a] : []))
              if (null === r) return
              if (
                (tJ(r.rejectedInvites),
                tW(r.uncertainRows ?? []),
                tK((e) => e + r.successfulCount),
                r.retainedRows.length > 0)
              ) {
                ;(tM(r.retainedRows),
                  tL(new Set()),
                  tO(r.uncertainRows?.length ? null : e.formatMessage(r.hadRequestFailure ? eb : eg)))
                return
              }
              ;(r.hadPartialResponse || r.hadRequestFailure) &&
                tO(r.uncertainRows?.length ? null : e.formatMessage(r.hadRequestFailure ? eb : eg))
            } catch {
              tO(e.formatMessage(eb))
            } finally {
              ;((tD.current = !1), tH(!1))
            }
          }
        },
        aa = (0, i.jsxs)(i.Fragment, {
          children: [
            (0, i.jsxs)("div", {
              className: n("flex justify-between gap-4", tt ? "Header-pmUQsG" : "items-start"),
              children: [
                (0, i.jsx)(g.aF.Title, {
                  className: n("min-w-0 flex-1", tt && "Title-QXqCs3"),
                  children:
                    T?.title ??
                    e.formatMessage({
                      id: "workspace.members.inviteMethod.dialogTitle",
                      defaultMessage: "Invite team members",
                      description: "Title of the invite dialog in Workspace Settings and Admin Console.",
                    }),
                }),
                (0, i.jsx)(g.aF.Close, {
                  children: (0, i.jsx)(u.$, {
                    "aria-label": e.formatMessage(J),
                    className: n("-me-2 -mt-1 shrink-0", tt && "Close-WaZcfm"),
                    color: "secondary",
                    disabled: tV,
                    uniform: !0,
                    variant: "ghost",
                    children: (0, i.jsx)(s, {
                      "aria-hidden": "true",
                      className: "size-5",
                      "data-no-autosize": tt ? "" : void 0,
                    }),
                  }),
                }),
              ],
            }),
            T && (0, i.jsx)(g.aF.Description, { className: "text-secondary text-sm", children: T.description }),
            eQ && eK && (0, i.jsx)(G, { intl: e, value: tl, onChange: to, disabled: tV }),
          ],
        }),
        ai = e6
          ? [
              { label: e.formatMessage(ed), value: "workspace_default" },
              ...(z ?? []).map(({ value: t, label: a }) => {
                let i = e6[t]
                return {
                  value: t,
                  label: a,
                  description: null == i ? e.formatMessage(eu) : e.formatMessage(ec, { count: i }),
                }
              }),
            ]
          : [
              { label: e.formatMessage(ta && eJ ? eo : el), value: "default" },
              ...(eJ ? [{ disabled: e9, label: e.formatMessage(ex), value: "prolite" }] : []),
              ...(e1 ? [{ label: e.formatMessage(eA), value: "usage_based" }] : []),
            ],
        ar = (0, i.jsx)(y.m_, {
          content: e.formatMessage(eR),
          side: "top",
          children: (0, i.jsx)(y.m_.TriggerDecorator, {
            children: (0, i.jsxs)(u.$, {
              className: tt ? "CsvButton-K1TCgZ" : "gap-2",
              color: "secondary",
              disabled: tV || tT,
              variant: "ghost",
              onClick: () => {
                ;(tv.current?.value && (tv.current.value = ""), tv.current?.click())
              },
              children: [
                tt
                  ? (0, i.jsx)(C, { "aria-hidden": "true", className: "CsvIcon-v7q0KL", "data-no-autosize": !0 })
                  : (0, i.jsx)(f.default, { "aria-hidden": "true", className: "size-4" }),
                (0, i.jsx)(t, { ...(tU ? eM : eN) }),
              ],
            }),
          }),
        }),
        as = (0, i.jsx)(i.Fragment, {
          children:
            !td &&
            eK &&
            (0, i.jsxs)(g.aF.Footer, {
              className: n("justify-between", tt && "Footer-LfW5G7", eV && "flex-col items-stretch"),
              children: [
                !eV && ar,
                (0, i.jsx)(u.$, {
                  className: n(tt && "SendButton-zTt_hH", eV && "w-full"),
                  size: tt ? "2xl" : void 0,
                  color: "primary",
                  disabled: tf || tq.length > 0 || tV || ae || t5 || tj.every((e) => "" === e.email.trim()),
                  loading: tV,
                  onClick: () => void at(),
                  children:
                    "buy_on_join" === eH
                      ? (0, i.jsx)(t, { ...(tm ? eE : eI) })
                      : tk.size > 0 && !t0?.plan
                        ? (0, i.jsx)(t, {
                            id: "workspace-members.invite-suggestions.send-count",
                            defaultMessage: "{count, plural, one {Send # invite} other {Send # invites}}",
                            description: "Send the currently populated recipient rows after reviewing suggestions.",
                            values: { count: t1.filter(Boolean).length },
                          })
                        : (0, i.jsx)(t, { ...(t0?.plan ? eT : eI) }),
                }),
                "buy_on_join" === eH &&
                  (0, i.jsxs)("div", {
                    className: "bg-surface-secondary flex items-center justify-between gap-4 rounded-xl p-4 text-start",
                    children: [
                      (0, i.jsxs)("div", {
                        className: "min-w-0",
                        children: [
                          (0, i.jsxs)("div", {
                            className: "flex flex-wrap items-center gap-2 text-sm font-medium",
                            children: [
                              (0, i.jsx)("span", {
                                id: tu,
                                children: (0, i.jsx)(t, {
                                  id: "workspace-members-groups-roles.invite.auto-purchase.buy-seats-label",
                                  defaultMessage: "Buy seats if needed",
                                  description:
                                    "Label for the optional switch that authorizes a seat purchase when someone accepts this invitation and no seat of their type is available.",
                                }),
                              }),
                              (0, i.jsx)(c.E, {
                                color: "success",
                                pill: !0,
                                size: "sm",
                                variant: "soft",
                                children: (0, i.jsx)(t, {
                                  id: "workspace-members-groups-roles.invite.auto-purchase.recommendation",
                                  defaultMessage: "Recommended",
                                  description:
                                    "Badge recommending the optional seat purchase switch in the workspace invitation form.",
                                }),
                              }),
                            ],
                          }),
                          (0, i.jsx)("p", {
                            id: tu + "-description",
                            className: "text-secondary mt-1 text-sm",
                            children: (0, i.jsx)(t, {
                              id: "workspace-members-groups-roles.invite.auto-purchase.description-with-optional-estimate",
                              defaultMessage:
                                "Automatically purchase a seat when one of these invited teammates joins if no seats are available.{hasEstimate, select, true { With current settings, this could authorize a purchase for up to {amount}{tax, select, exclusive { + tax} other {}}.} other {}}",
                              description:
                                "Explains the automatic seat purchase switch. The second sentence is shown only when an estimate is available. Amount is the localized estimated total if all invited teammates need a paid seat. Exclusive means applicable tax is added to the amount.",
                              values: {
                                hasEstimate: String(void 0 !== t3),
                                amount: t3 ?? "",
                                tax: eG?.tax_behavior ?? "inclusive",
                              },
                            }),
                          }),
                        ],
                      }),
                      (0, i.jsx)(w.d, {
                        "aria-labelledby": tu,
                        "aria-describedby": tu + "-description",
                        checked: tm,
                        disabled: tV,
                        onCheckedChange: tp,
                      }),
                    ],
                  }),
              ],
            }),
        })
      return (0, i.jsx)(g.aF, {
        open: e3 && !te,
        onOpenChange: (e) => !e && !te && !tV && e7(),
        children: (0, i.jsx)(W, {
          children: () =>
            (0, i.jsx)(q, {
              hasLinkMethod: tt,
              hasDescription: void 0 !== T,
              className: A,
              children: (0, i.jsxs)(eO, {
                header: aa,
                link: td ? eQ : null,
                polished: tt,
                footer: as,
                children: [
                  V && !tV && !tU && eK && (tR > 0 || tj.every((e) => "" === e.email.trim()))
                    ? (0, i.jsx)(V, {
                        onAction: (e) =>
                          void eF?.({
                            action:
                              "shown" === e
                                ? "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_SHOWN"
                                : "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_SUGGEST_TEAMMATES_CLICKED",
                          }),
                        empty: tI,
                        suggestedCount: tR,
                        onPendingChange: tN,
                        workspaceId: eq,
                        onSuggestions: (e) => {
                          let t = [...new Set(e.map((e) => e.trim().toLowerCase()))]
                            .filter((e) => M(e) && k(e, e0))
                            .slice(0, 5)
                          if (!t.length) return (tE(!0), tM((e) => e.slice(0, 1)), 0)
                          let a = t.map((e) => tX({ email: e }))
                          return (
                            tS(new Map(a.map((e) => [e.id, e.email]))),
                            tM((e) => (e.every((e) => "" === e.email.trim()) ? a : e)),
                            tO(null),
                            a.length
                          )
                        },
                      })
                    : null,
                  e0?.allow_external_domain_invites === !1 && e0.verified_domains.length > 0
                    ? ta
                      ? (0, i.jsx)(O, { intl: e, domains: e0.verified_domains })
                      : (0, i.jsx)("p", {
                          className: "text-secondary text-sm",
                          children: (0, i.jsx)(t, { ...ei, values: { domains: e0.verified_domains.join(", ") } }),
                        })
                    : null,
                  tz ? (0, i.jsx)("p", { className: "text-secondary text-sm", role: "status", children: tz }) : null,
                  (0, i.jsx)("input", {
                    ref: tv,
                    accept: ".csv,text/csv",
                    "aria-label": e.formatMessage(eR),
                    className: "hidden",
                    type: "file",
                    onChange: (t) => {
                      let a = t.currentTarget.files?.[0]
                      ;((t.currentTarget.value = ""),
                        a &&
                          (async (t) => {
                            let a
                            if (t.size > 0x1900000) return void tO(e.formatMessage(Y))
                            if ("text/csv" !== t.type && !t.name.toLowerCase().endsWith(".csv"))
                              return void tO(e.formatMessage(X))
                            try {
                              a = (function (e, t) {
                                let a = t(e, {
                                    bom: !0,
                                    record_delimiter: ["\r\n", "\n", "\r"],
                                    relax_column_count: !0,
                                    relax_quotes: !0,
                                    skip_empty_lines: !0,
                                    trim: !0,
                                  }),
                                  i = new Set(),
                                  r = [],
                                  s = 0
                                for (let [e, [t, n, l]] of a.entries()) {
                                  let a = S(t).toLowerCase()
                                  if (0 !== e || "email" !== a) {
                                    if (!M(a)) {
                                      s++
                                      continue
                                    }
                                    i.has(a) ||
                                      (i.add(a),
                                      r.push({
                                        email: a,
                                        role: (function (e) {
                                          let t = S(e).toLowerCase().replaceAll("-", "_").replaceAll(" ", "_")
                                          return "owner" === t || "account_owner" === t
                                            ? "account-owner"
                                            : "admin" === t || "account_admin" === t
                                              ? "account-admin"
                                              : "analytics_viewer" === t
                                                ? "analytics-viewer"
                                                : "standard-user"
                                        })(n),
                                        seatType: (function (e) {
                                          let t = S(e).toLowerCase().replaceAll("-", "_").replaceAll(" ", "_")
                                          return "codex" === t || "usage_based" === t
                                            ? "usage_based"
                                            : "premium" === t || "prolite" === t
                                              ? "prolite"
                                              : "default"
                                        })(l),
                                      }))
                                  }
                                }
                                return { rows: r, invalidRowCount: s }
                              })(await t.text(), x)
                            } catch {
                              tO(e.formatMessage(X))
                              return
                            }
                            let { rows: i, invalidRowCount: r } = a
                            if (0 === i.length) return void tO(e.formatMessage(et))
                            ;(tM(i.slice(0, 1e3).map((e) => tX(e))), tL(new Set()), tJ([]), tO(null))
                            let s = []
                            ;(r > 0 && s.push(e.formatMessage($, { count: r })),
                              i.length > 1e3 && s.push(e.formatMessage(ee, { limit: 1e3 })),
                              tG(s.join(" ")),
                              tB(!0))
                          })(a))
                    },
                  }),
                  (0, i.jsx)("div", {
                    className: n("overflow-x-auto", tt ? "Rows-vVsE6z" : "border-divider border-y"),
                    children: (0, i.jsxs)("table", {
                      className: n("w-full table-fixed text-sm", !tt && "min-w-[590px]"),
                      children: [
                        (0, i.jsxs)("colgroup", {
                          children: [
                            (0, i.jsx)("col", {}),
                            tr ? (0, i.jsx)("col", { className: "w-40" }) : null,
                            tx ? (0, i.jsx)("col", { className: e6 ? "w-48" : "w-[24%]" }) : null,
                            (0, i.jsx)("col", { className: "w-[6%]" }),
                          ],
                        }),
                        (0, i.jsx)("thead", {
                          className: tt ? "sr-only" : void 0,
                          children: (0, i.jsxs)("tr", {
                            className: "border-b border-[var(--color-border-subtle)]",
                            children: [
                              (0, i.jsx)("th", {
                                className: "px-0 py-2 text-start font-medium",
                                children: (0, i.jsx)(t, { ...ef }),
                              }),
                              tr
                                ? (0, i.jsx)("th", {
                                    className: "px-3 py-2 text-start font-medium",
                                    children: (0, i.jsx)(t, { ...ek }),
                                  })
                                : null,
                              tx
                                ? (0, i.jsx)("th", {
                                    className: "px-3 py-2 text-start font-medium",
                                    children: (0, i.jsx)(t, { ...eS }),
                                  })
                                : null,
                              (0, i.jsx)("th", { "aria-hidden": "true" }),
                            ],
                          }),
                        }),
                        (0, i.jsx)("tbody", {
                          "aria-busy": tT || void 0,
                          inert: tT || void 0,
                          children: tj.map((t, a) => {
                            let r = tA.has(t.id) ? t2(a) : null,
                              s = (e) => {
                                ;(t9(t.id),
                                  tM((a) => a.map((a) => (a.id === t.id ? { ...a, email: e } : a))),
                                  tO(null),
                                  tJ([]))
                              },
                              o = `${t.id}-error`
                            return (0, i.jsxs)(
                              "tr",
                              {
                                className: n(
                                  tt ? "Row-pYhiUh" : "border-b border-[var(--color-border-subtle)] last:border-b-0",
                                ),
                                "data-has-role": tr || void 0,
                                "data-has-seat": tx || void 0,
                                children: [
                                  (0, i.jsxs)("td", {
                                    className: n(
                                      tt ? "EmailField-gkMWVD" : "py-2 align-top",
                                      "table" === ti && "pe-2",
                                      tk.has(t.id) && "SuggestedEmail-DZrTPd",
                                    ),
                                    style: tk.has(t.id) ? { "--invite-reveal-delay": `${55 * a}ms` } : void 0,
                                    children: [
                                      (0, i.jsx)(l, {
                                        value: t.email,
                                        domain: eD,
                                        isValidEmail: M,
                                        onAccept: (e) => {
                                          ;(s(e),
                                            eF?.({
                                              action:
                                                "CHATGPT_WORKSPACE_INVITE_ACTION_TYPE_EMAIL_DOMAIN_COMPLETION_ACCEPTED",
                                            }))
                                        },
                                        children: (l) =>
                                          (0, i.jsxs)("div", {
                                            className: "relative",
                                            children: [
                                              (0, i.jsx)(v.p, {
                                                "aria-describedby": r ? o : void 0,
                                                "aria-invalid": !!r || void 0,
                                                invalid: !!r,
                                                "aria-label": e.formatMessage(ef),
                                                autoFocus: !tt && 0 === a,
                                                ref: (e) => {
                                                  e ? tb.current.set(t.id, e) : tb.current.delete(t.id)
                                                },
                                                className: tt ? "EmailInput-lO6fx7" : void 0,
                                                type: "email",
                                                autoComplete: "off",
                                                autoCapitalize: "none",
                                                spellCheck: !1,
                                                onPaste: tt
                                                  ? (t) => {
                                                      let a = t.clipboardData
                                                        .getData("text")
                                                        .split(/[,;\n\t]+/)
                                                        .map((e) => e.trim())
                                                        .filter(Boolean)
                                                      a.length > 1 &&
                                                        (t.preventDefault(),
                                                        ((t) => {
                                                          if (tV) return
                                                          let a = tj.filter((e) => "" !== e.email.trim()),
                                                            i = new Set(a.map((e) => e.email.trim().toLowerCase())),
                                                            r = [],
                                                            s = !1
                                                          for (let e of t) {
                                                            let t = e.trim().toLowerCase()
                                                            if (!(!t || i.has(t))) {
                                                              if ((i.add(t), a.length + r.length >= 1e3)) {
                                                                s = !0
                                                                continue
                                                              }
                                                              r.push(tX({ email: e.trim() }))
                                                            }
                                                          }
                                                          let n = r[0]
                                                          if (n) {
                                                            let e = [...a, ...r]
                                                            for (; e.length < tg;) e.push(tX())
                                                            ;(tM(e), ty(n.id), tO(null), tJ([]))
                                                          }
                                                          tG(s ? e.formatMessage(ee, { limit: 1e3 }) : null)
                                                        })(a))
                                                    }
                                                  : void 0,
                                                onKeyDown: tt
                                                  ? (e) => {
                                                      e.nativeEvent.isComposing ||
                                                        ("Enter" !== e.key && "," !== e.key) ||
                                                        (e.preventDefault(),
                                                        "Enter" === e.key && L
                                                          ? at()
                                                          : ((e, t) => {
                                                              let a = e.email.trim().toLowerCase()
                                                              if (
                                                                !M(a) ||
                                                                !k(a, e0) ||
                                                                t1.some((e, i) => i !== t && e === a)
                                                              )
                                                                return
                                                              let i = tj[t + 1]
                                                              i ? ty(i.id) : t$()
                                                            })(t, a))
                                                    }
                                                  : void 0,
                                                size: "md",
                                                disabled: tV,
                                                "data-dd-privacy": "mask",
                                                placeholder: tT ? void 0 : e.formatMessage(es),
                                                value: t.email,
                                                onChange: (e) => s(e.currentTarget.value),
                                              }),
                                              tT &&
                                                !t.email &&
                                                (0, i.jsx)("span", {
                                                  "aria-hidden": "true",
                                                  className: "EmailSkeleton-H9sc8k",
                                                }),
                                              l &&
                                                (0, i.jsxs)("span", {
                                                  "aria-hidden": "true",
                                                  dir: "ltr",
                                                  "data-dd-privacy": "mask",
                                                  className: n(
                                                    "CompletionHint-DphMhb",
                                                    tt && "LargeCompletionHint-aiHYmL",
                                                  ),
                                                  children: [
                                                    (0, i.jsx)("span", {
                                                      className: "invisible shrink-0",
                                                      children: t.email,
                                                    }),
                                                    l,
                                                  ],
                                                }),
                                            ],
                                          }),
                                      }),
                                      r
                                        ? (0, i.jsx)("p", {
                                            className: "mt-1 text-xs text-red-500",
                                            id: o,
                                            role: "alert",
                                            children: r,
                                          })
                                        : null,
                                    ],
                                  }),
                                  tr && F
                                    ? (0, i.jsx)("td", {
                                        className: tt ? _ : "px-3 py-2 align-top",
                                        children: (0, i.jsx)(F, {
                                          businessInviteLayout: ti,
                                          accessibleLabel: e.formatMessage(ek),
                                          disabled: tV,
                                          adminLabel: e.formatMessage(K),
                                          analyticsLabel: e.formatMessage(Q),
                                          canSelectRole: ts,
                                          memberLabel: e.formatMessage(ew),
                                          ownerLabel: e.formatMessage(ey),
                                          value: t.role,
                                          onChange: (e) =>
                                            tM((a) => a.map((a) => (a.id === t.id ? { ...a, role: e } : a))),
                                        }),
                                      })
                                    : null,
                                  tx
                                    ? (0, i.jsx)("td", {
                                        className: tt ? _ : "px-3 py-2 align-top",
                                        children: (0, i.jsx)("div", {
                                          className: "flex items-center",
                                          children: (0, i.jsx)(tC, {
                                            triggerClassName: tt ? "RowSelect-uLbV_6" : void 0,
                                            dropdownIconType: tt ? "chevronDown" : void 0,
                                            "aria-label": e.formatMessage(eS),
                                            disabled: tV,
                                            options: ai,
                                            value: e6 ? (t.sciSeatType ?? "workspace_default") : t.seatType,
                                            onChange: ({ value: e }) => {
                                              let a = e6
                                                ? { sciSeatType: z?.find((t) => t.value === e)?.value }
                                                : { seatType: e }
                                              tM((e) => e.map((e) => (e.id === t.id ? { ...e, ...a } : e)))
                                            },
                                          }),
                                        }),
                                      })
                                    : null,
                                  (0, i.jsx)("td", {
                                    className: tt ? "RemoveField-EopHDl" : "py-2 text-right align-top",
                                    children: (0, i.jsx)("button", {
                                      "aria-label": e.formatMessage(ej, {
                                        email: t.email.trim() || e.formatMessage(es),
                                      }),
                                      className:
                                        "text-secondary hover:bg-surface-secondary hover:text-default ms-auto flex size-8 items-center justify-center rounded-md transition-colors",
                                      disabled: tV,
                                      type: "button",
                                      onClick: () => {
                                        ;(tM((e) => e.filter((e) => e.id !== t.id)), t9(t.id))
                                      },
                                      children: (0, i.jsx)(p.default, { "aria-hidden": "true", className: "size-4" }),
                                    }),
                                  }),
                                ],
                              },
                              t.id,
                            )
                          }),
                        }),
                      ],
                    }),
                  }),
                  t5
                    ? (0, i.jsx)("p", {
                        className: "text-secondary text-sm",
                        role: "alert",
                        children: (0, i.jsx)(t, { ...em }),
                      })
                    : null,
                  t7
                    ? (0, i.jsx)("p", {
                        className: "text-secondary text-sm",
                        role: "status",
                        children: (0, i.jsx)(t, { ...ep }),
                      })
                    : null,
                  e9
                    ? (0, i.jsx)("p", { className: "text-secondary text-sm", children: (0, i.jsx)(t, { ...I }) })
                    : null,
                  (0, i.jsxs)("div", {
                    className: eV ? "flex flex-wrap items-baseline justify-between gap-2" : void 0,
                    children: [
                      tj.length < 1e3
                        ? (0, i.jsxs)(u.$, {
                            className: tt ? "AddMore-QWLQjA" : "gap-2",
                            color: "secondary",
                            disabled: tV || tT,
                            size: "sm",
                            variant: "outline",
                            onClick: t$,
                            children: [
                              (0, i.jsx)(r, {
                                "aria-hidden": "true",
                                className: tt ? "size-6" : "size-4",
                                "data-no-autosize": tt ? "" : void 0,
                              }),
                              (0, i.jsx)(t, { ...Z }),
                            ],
                          })
                        : null,
                      eV && ar,
                    ],
                  }),
                  t0?.capacityReview &&
                    0 === tq.length &&
                    (0, i.jsx)("div", {
                      className: tt ? "mt-4" : void 0,
                      children: (0, i.jsx)(R, { Banner: a, FormattedMessage: t, review: t0.capacityReview }),
                    }),
                  tZ > 0
                    ? (0, i.jsx)("p", {
                        className: "text-secondary text-sm",
                        role: "status",
                        children: (0, i.jsx)(t, { ...ev, values: { count: tZ } }),
                      })
                    : null,
                  tq.length > 0
                    ? (0, i.jsx)(a, {
                        title: (0, i.jsx)(t, { ...eh }),
                        description: (0, i.jsx)("ul", {
                          className: "mt-2 list-disc space-y-1 ps-5",
                          "data-dd-privacy": "mask",
                          children: tq.map((e) => (0, i.jsx)("li", { children: e.email }, e.id)),
                        }),
                        indicator: !1,
                      })
                    : null,
                  tP ? (0, i.jsx)("p", { className: "text-sm text-red-500", role: "alert", children: tP }) : null,
                  t6 && D
                    ? (0, i.jsx)("p", { className: "text-secondary text-sm", role: "status", children: D })
                    : null,
                  tQ.length > 0
                    ? (0, i.jsx)(a, {
                        className: "text-sm leading-5",
                        description: (0, i.jsx)("ul", {
                          className: "mt-2 list-disc space-y-1 ps-5",
                          children: tQ.map((t) =>
                            (0, i.jsx)(
                              "li",
                              {
                                "data-dd-privacy": "mask",
                                children: e.formatMessage(eC, { email: t.email_address, error: t.error }),
                              },
                              t.email_address,
                            ),
                          ),
                        }),
                        indicator: !1,
                        title: (0, i.jsx)(t, { ...e_ }),
                      })
                    : null,
                ],
              }),
            }),
        }),
      })
    }
    function eO(e) {
      let t,
        a,
        s,
        n,
        l,
        d,
        c,
        u = (0, r.c)(23),
        { header: m, link: p, children: f, polished: h, footer: v } = e,
        [b, w] = (0, o.useState)(!1)
      if (
        (u[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = () => {
              let e = window.matchMedia("(prefers-reduced-motion: reduce)"),
                t = () => w(e.matches)
              return (t(), e.addEventListener("change", t), () => e.removeEventListener("change", t))
            }),
            (a = []),
            (u[0] = t),
            (u[1] = a))
          : ((t = u[0]), (a = u[1])),
        (0, o.useEffect)(t, a),
        !h)
      ) {
        let e,
          t,
          a = p ?? f
        return (
          u[2] !== m || u[3] !== a
            ? ((e = (0, i.jsxs)(g.aF.Body, { className: "space-y-4", children: [m, a] })),
              (u[2] = m),
              (u[3] = a),
              (u[4] = e))
            : (e = u[4]),
          u[5] !== v || u[6] !== e
            ? ((t = (0, i.jsxs)(i.Fragment, { children: [e, v] })), (u[5] = v), (u[6] = e), (u[7] = t))
            : (t = u[7]),
          t
        )
      }
      u[8] !== m
        ? ((s = (0, i.jsx)("div", { className: "HeaderAndTabs-dXB2LB", children: m })), (u[8] = m), (u[9] = s))
        : (s = u[9])
      let y = p ? "link" : "email"
      return (
        u[10] !== f || u[11] !== v || u[12] !== p
          ? ((n = p ?? (0, i.jsxs)(i.Fragment, { children: [f, v] })),
            (u[10] = f),
            (u[11] = v),
            (u[12] = p),
            (u[13] = n))
          : (n = u[13]),
        u[14] !== y || u[15] !== n
          ? ((l = (0, i.jsx)("div", { className: "Panel-t9Ty_f", children: n }, y)),
            (u[14] = y),
            (u[15] = n),
            (u[16] = l))
          : (l = u[16]),
        u[17] !== b || u[18] !== l
          ? ((d = (0, i.jsx)("div", {
              className: "PanelTransition-XnNOj8",
              children: (0, i.jsx)(x.F, {
                as: "div",
                className: "PanelFrame-Aa42X2",
                enterDuration: 150,
                exitDuration: 150,
                enterMountDelay: 150,
                disableAnimations: b,
                preventInitialTransition: !0,
                children: l,
              }),
            })),
            (u[17] = b),
            (u[18] = l),
            (u[19] = d))
          : (d = u[19]),
        u[20] !== s || u[21] !== d
          ? ((c = (0, i.jsxs)(g.aF.Body, { className: "Body-AeyC4v", children: [s, d] })),
            (u[20] = s),
            (u[21] = d),
            (u[22] = c))
          : (c = u[22]),
        c
      )
    }
    var eD = a("Qj3r"),
      eF = a("otI6"),
      eH = a("fo2r"),
      eV = a("VsZQ"),
      ez = a("Uokk"),
      eG = a("h6fL"),
      eU = a("tvcH"),
      eB = a("Kwur"),
      eq = a("OAko"),
      eW = a("cZk2"),
      eZ = a("SGsN"),
      eK = a("smwl"),
      eQ = a("z1SE"),
      eJ = a("J3fE"),
      eY = a("N0MG"),
      eX = a("bia9"),
      e$ = a("zYeY"),
      e1 = a("MHmn"),
      e0 = a("H3ts"),
      e2 = a("w7KI"),
      e5 = a("OWtl"),
      e4 = a("hZax"),
      e7 = a("VSSi"),
      e8 = a("soaw"),
      e3 = a("zdnx"),
      e9 = a("eH3k"),
      e6 = a("eShZ"),
      te = a("VQa3"),
      tt = a("BzGI")
    function ta(e, t) {
      let a = (0, tt.zf)(
        e.map((e) => ({ email: e.email, seatType: "prolite" === e.seatType ? "prolite" : "default", status: "ready" })),
        t,
      )
      return new Set(e.filter((e, t) => a[t]?.status !== "ready").map((e) => e.id))
    }
    function ti(e, t, a, i) {
      let { subscription: r } = t,
        s = a
      if (!r) throw Error("Subscription unavailable")
      let n = t.invitations.filter((e) => i?.get(e.email_address?.toLowerCase() ?? "") !== e.id)
      if (i) {
        let e = new Map(
          t.invitations
            .filter((e) => i.get(e.email_address?.toLowerCase() ?? "") === e.id && [2, 5, 6].includes(e.status))
            .map((e) => [e.email_address?.toLowerCase(), e.seat_type]),
        )
        s = s.filter((t) => e.get(t.email) === t.seatType)
      }
      let l = { ...t, invitations: n },
        o = { render_mode: "self_serve_business", subscription: r, page_configs: { invite_prepurchase: e.policy } },
        d = ta(s, l),
        { capacityReview: c } = N(e.identity.workspaceId, o, s, d)
      return {
        purchase: c
          ? {
              subscription: r,
              counts: c.intent.counts,
              shortfall: c.shortfall,
              restoresSeat: c.canceledRemovals > 0 || c.canceledDowngrades > 0,
            }
          : null,
        present: d,
      }
    }
    function tr(e) {
      let t,
        d,
        c,
        u,
        m,
        p,
        f,
        h,
        v,
        g,
        b,
        w,
        y,
        x,
        C,
        _,
        j,
        M,
        k,
        S,
        I,
        E,
        T,
        N,
        R,
        A,
        L,
        P,
        O,
        D,
        F,
        H,
        V,
        z = (0, r.c)(135),
        { identity: G, workspace: U, surface: B, onInvited: q, onClose: W } = e,
        Z = (0, eH.gh)(e5.u),
        K = (0, eV.A)(),
        { workspaceId: Q, userId: J } = G,
        [Y, X] = (0, o.useState)(!1)
      z[0] !== Z || z[1] !== B || z[2] !== U
        ? ((t = () => (0, e1.p)(Z, U, B)), (z[0] = Z), (z[1] = B), (z[2] = U), (z[3] = t))
        : (t = z[3])
      let [$] = (0, o.useState)(t),
        ee = (0, e8.a)(),
        et = (0, eG.As)()
      z[4] !== G || z[5] !== Z
        ? ((d = () => (0, e3.L)(G) && (0, e2.mQ)(Z, G, !0)), (z[4] = G), (z[5] = Z), (z[6] = d))
        : (d = z[6])
      let ea = d
      z[7] !== ea || z[8] !== ee ? ((c = () => ee() && ea()), (z[7] = ea), (z[8] = ee), (z[9] = c)) : (c = z[9])
      let ei = c
      z[10] !== et.accountId || z[11] !== et.userId || z[12] !== ea || z[13] !== J || z[14] !== Q
        ? ((u = et.accountId === Q && et.userId === J && ea()),
          (z[10] = et.accountId),
          (z[11] = et.userId),
          (z[12] = ea),
          (z[13] = J),
          (z[14] = Q),
          (z[15] = u))
        : (u = z[15])
      let er = u
      ;(z[16] !== er || z[17] !== W
        ? ((m = () => {
            er || W()
          }),
          (p = [er, W]),
          (z[16] = er),
          (z[17] = W),
          (z[18] = m),
          (z[19] = p))
        : ((m = z[18]), (p = z[19])),
        (0, o.useEffect)(m, p))
      let es = (0, e4.AS)(),
        en = (0, e4.XR)(),
        el = (0, eH.Ul)(e7.Q)
      z[20] === Symbol.for("react.memo_cache_sentinel") ? ((f = { preview: !1 }), (z[20] = f)) : (f = z[20])
      let { data: eo } = (0, eq.YL)(void 0, f)
      z[21] !== eo ||
      z[22] !== er ||
      z[23] !== es ||
      z[24] !== el ||
      z[25] !== en ||
      z[26] !== B ||
      z[27] !== J ||
      z[28] !== Q
        ? ((h =
            er && !en && el === Q && eo?.id === Q && (0, eJ.ok)(es, eo, { disableExposureLog: !0 })
              ? (0, i.jsx)(eY.r, { workspaceId: Q, userId: J, origin: (0, e$.R)(eo), isWorkspaceOwner: !0, surface: B })
              : void 0),
          (z[21] = eo),
          (z[22] = er),
          (z[23] = es),
          (z[24] = el),
          (z[25] = en),
          (z[26] = B),
          (z[27] = J),
          (z[28] = Q),
          (z[29] = h))
        : (h = z[29])
      let ed = h
      z[30] !== er || z[31] !== ed || z[32] !== Y
        ? ((v = { open: er, suspended: Y, inviteLink: ed }), (z[30] = er), (z[31] = ed), (z[32] = Y), (z[33] = v))
        : (v = z[33])
      let ec = (function (e) {
          let t,
            a,
            i,
            s = (0, r.c)(9),
            { open: n, suspended: l, inviteLink: d, canInviteByEmail: c, initialMethod: u } = e,
            m = void 0 === c || c,
            p = void 0 === u ? "email" : u,
            [f, h] = (0, o.useState)(p)
          ;(s[0] !== d || s[1] !== f
            ? ((t = () => {
                d || "link" !== f || h("email")
              }),
              (a = [d, f]),
              (s[0] = d),
              (s[1] = f),
              (s[2] = t),
              (s[3] = a))
            : ((t = s[2]), (a = s[3])),
            (0, o.useEffect)(t, a))
          let v = !!d && (!m || "link" === f),
            g = n && !(void 0 !== l && l) && m && !v
          return (
            s[4] !== p || s[5] !== f || s[6] !== v || s[7] !== g
              ? ((i = { initialMethod: p, method: f, setMethod: h, showingLink: v, emailVisible: g }),
                (s[4] = p),
                (s[5] = f),
                (s[6] = v),
                (s[7] = g),
                (s[8] = i))
              : (i = s[8]),
            i
          )
        })(v),
        { emailVisible: eu } = ec
      z[34] !== J || z[35] !== Q
        ? ((g = { accountId: Q, userId: J }), (z[34] = J), (z[35] = Q), (z[36] = g))
        : (g = z[36])
      let em = g
      ;(z[37] !== J || z[38] !== Q
        ? ((b = ["owner-home-invite-policy", Q, J]), (z[37] = J), (z[38] = Q), (z[39] = b))
        : (b = z[39]),
        z[40] !== em || z[41] !== Q
          ? ((w = async (e) => {
              let { signal: t } = e,
                a = await eB.Request.safeGet("/pageConfigs/billing", {
                  ...(0, e0.M)(em),
                  signal: t,
                  parameters: { query: { invite_email_open: !0 } },
                })
              if (a.invite_prepurchase?.workspace_id !== Q) throw Error("Missing invite policy")
              return a.invite_prepurchase
            }),
            (z[40] = em),
            (z[41] = Q),
            (z[42] = w))
          : (w = z[42]),
        z[43] !== eu || z[44] !== b || z[45] !== w
          ? ((y = {
              queryKey: b,
              enabled: eu,
              retry: !1,
              gcTime: 0,
              staleTime: 0,
              refetchOnWindowFocus: !1,
              queryFn: w,
            }),
            (z[43] = eu),
            (z[44] = b),
            (z[45] = w),
            (z[46] = y))
          : (y = z[46]))
      let ep = (0, eD.I)(y),
        ef = ep.data
      if (z[47] !== ef || z[48] !== Q)
        ((x =
          ef?.workspace_id === Q &&
          ("offer_after_send" === ef.invite_purchase_mode ||
            "buy_on_join" === ef.invite_purchase_mode ||
            "send_only" === ef.invite_purchase_mode)
            ? ef.invite_purchase_mode
            : "prepurchase"),
          (z[47] = ef),
          (z[48] = Q),
          (z[49] = x))
      else x = z[49]
      let eh = x
      ;(z[50] !== J || z[51] !== Q ? ((C = (0, eK.Ie)(Q, J)), (z[50] = J), (z[51] = Q), (z[52] = C)) : (C = z[52]),
        z[53] !== eu || z[54] !== C
          ? ((_ = { ...C, staleTime: 0, retryOnMount: !0, refetchOnMount: tl, enabled: eu }),
            (z[53] = eu),
            (z[54] = C),
            (z[55] = _))
          : (_ = z[55]))
      let ev = (0, eD.I)(_)
      ;(z[56] !== es ? ((j = (e) => (0, e4.XM)(es, "3768341700").get(e, !1)), (z[56] = es), (z[57] = j)) : (j = z[57]),
        z[58] !== ev.data || z[59] !== j || z[60] !== Q
          ? ((M = (0, eQ.gN)(Q, ev.data, j, 4e3)), (z[58] = ev.data), (z[59] = j), (z[60] = Q), (z[61] = M))
          : (M = z[61]))
      let eg = M,
        eb = eu && "buy_on_join" === eh && eg.enabled
      z[62] !== eg || z[63] !== eb
        ? ((k = { ...eg, staleTime: 3e4, enabled: eb }), (z[62] = eg), (z[63] = eb), (z[64] = k))
        : (k = z[64])
      let ew = (0, eD.I)(k)
      ;(z[65] !== J || z[66] !== Q
        ? ((S = ["owner-home-invite-domains", Q, J]), (z[65] = J), (z[66] = Q), (z[67] = S))
        : (S = z[67]),
        z[68] !== em || z[69] !== Q
          ? ((I = (e) => {
              let { signal: t } = e
              return eB.Request.safeGet("/accounts/{account_id}/identity", {
                ...(0, e0.M)(em),
                signal: t,
                parameters: { path: { account_id: Q } },
              })
            }),
            (z[68] = em),
            (z[69] = Q),
            (z[70] = I))
          : (I = z[70]),
        z[71] !== eu || z[72] !== S || z[73] !== I
          ? ((E = { queryKey: S, staleTime: 0, enabled: eu, retry: !1, queryFn: I }),
            (z[71] = eu),
            (z[72] = S),
            (z[73] = I),
            (z[74] = E))
          : (E = z[74]))
      let { data: ey } = (0, eD.I)(E),
        ex = (ey?.workspace_verified_domains ?? ey?.domains)?.filter(tn).map(ts) ?? [],
        eC = ey?.allow_external_domain_invites,
        e_ = (0, eJ.p9)(Q, U.account.plan_type),
        ej = eu && e_.eligible ? J : null
      z[75] !== ej || z[76] !== Q
        ? ((T = { accountId: Q, userId: ej }), (z[75] = ej), (z[76] = Q), (z[77] = T))
        : (T = z[77])
      let { data: eM } = (0, eH._U)(eU.km, T),
        ek = (0, s.ob)(
          eM?.email ?? et.email,
          eM?.email_domain_type,
          null == eC ? void 0 : { allowExternal: eC, verifiedDomains: ex },
        ),
        eS = eu && (ep.isError || (!ev.isFetching && (ev.isError || (ev.isSuccess && null == ev.data))))
      if (
        ((0, eJ.nU)(Q, eu && !eS && e_.eligible && null != ek),
        z[78] !== ev.data || z[79] !== $ || z[80] !== U
          ? ((N = () => $.updateContext(U, ev.data)),
            (R = [$, U, ev.data]),
            (z[78] = ev.data),
            (z[79] = $),
            (z[80] = U),
            (z[81] = N),
            (z[82] = R))
          : ((N = z[81]), (R = z[82])),
        (0, o.useEffect)(N, R),
        !er)
      )
        return null
      if (eS) {
        let e, t, a
        return (
          z[83] !== W
            ? ((e = (e) => {
                e || W()
              }),
              (z[83] = W),
              (z[84] = e))
            : (e = z[84]),
          z[85] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(ez.A, { ...eX.t.title })), (z[85] = t))
            : (t = z[85]),
          z[86] !== e
            ? ((a = (0, i.jsx)(eW.k, { open: !0, failed: !0, onOpenChange: e, title: t })), (z[86] = e), (z[87] = a))
            : (a = z[87]),
          a
        )
      }
      let eI = e_.treatment ? ek : void 0
      ;(z[88] !== eC || z[89] !== ex
        ? ((A = null == eC ? void 0 : { allow_external_domain_invites: eC, verified_domains: ex }),
          (z[88] = eC),
          (z[89] = ex),
          (z[90] = A))
        : (A = z[90]),
        z[91] !== ef ? ((L = { invite_prepurchase: ef }), (z[91] = ef), (z[92] = L)) : (L = z[92]),
        z[93] !== ev.data || z[94] !== L
          ? ((P = { render_mode: "self_serve_business", subscription: ev.data, page_configs: L }),
            (z[93] = ev.data),
            (z[94] = L),
            (z[95] = P))
          : (P = z[95]))
      let eE = ep.isPending || ep.isFetching || ev.isError || !ev.data,
        eT = ew.isFetching
      return (
        z[96] !== ew.data || z[97] !== ev.data
          ? ((O = (function (e, t) {
              if (
                !t ||
                e?.non_profit_org_discount_applied !== !1 ||
                !1 !== e.use_non_profit_pricing ||
                !(0, eQ.BJ)(e, t) ||
                ("yearly" !== e.billing_period && "monthly" !== e.billing_period)
              )
                return
              let a = "yearly" === e.billing_period ? "year" : "month",
                i = t.currency_config,
                r = i.business?.[a],
                s = i.business_prolite?.[a]
              if (!r || !s || r.tax !== s.tax || !r.tax) return
              let n = "year" === a ? 12 : 1
              return { standard: r.amount * n, premium: s.amount * n, currency: i.symbol_code, tax_behavior: r.tax }
            })(ev.data, ew.data)),
            (z[96] = ew.data),
            (z[97] = ev.data),
            (z[98] = O))
          : (O = z[98]),
        z[99] !== K
          ? ((D = (e, t) => K.formatNumber(e, { style: "currency", currency: t, minimumFractionDigits: 0 })),
            (z[99] = K),
            (z[100] = D))
          : (D = z[100]),
        z[101] !== W || z[102] !== $
          ? ((F = () => {
              ;($.cancel(), $.exit(), W())
            }),
            (z[101] = W),
            (z[102] = $),
            (z[103] = F))
          : (F = z[103]),
        z[104] !== G ||
        z[105] !== K ||
        z[106] !== ei ||
        z[107] !== ea ||
        z[108] !== eh ||
        z[109] !== W ||
        z[110] !== q ||
        z[111] !== ef ||
        z[112] !== Z ||
        z[113] !== ev.data ||
        z[114] !== ev.isError ||
        z[115] !== B ||
        z[116] !== $ ||
        z[117] !== U.account.name
          ? ((H = async (e, t, i, r) => {
              if (!ei()) return null
              if (!ef || (r?.mode ?? "prepurchase") !== eh || !ev.data || ev.isError)
                throw Error("Unavailable invite billing")
              let s = await (function (e, t, i) {
                let { scope: r, identity: s, isCurrent: n, isOwnerCurrent: l, policy: o } = e,
                  d = { accountId: s.workspaceId, userId: s.userId },
                  c = new Map(),
                  u = new Set()
                if (
                  o?.workspace_id !== s.workspaceId ||
                  t.some((e) => "standard-user" !== e.role || ("default" !== e.seatType && "prolite" !== e.seatType))
                )
                  throw Error("Invalid owner invite")
                let m = async (t, i) => {
                  let o = null != i,
                    m = o ? l : n
                  if (!m()) return !1
                  let p = async () => {
                      let a = ti(e, await (0, te.readInvitationInventory)(s, r.queryClient), t, o ? c : void 0)
                      return (o || (u = a.present), a.purchase)
                    },
                    f = i ? ti(e, i, t).purchase : await p()
                  if (!m()) return !1
                  if (!f) return !0
                  let { reviewInviteSeats: h } = await Promise.all([a.e(898586), a.e(664489)]).then(() => a("DBMH"))
                  if (!m()) return !1
                  n() && e.setReviewing(!0)
                  try {
                    return await h(r, d, p, m, o, f)
                  } finally {
                    n() && e.setReviewing(!1)
                  }
                }
                return (async function ({ choice: e, prepare: t, send: a, isCurrent: i }) {
                  let r
                  if (!i()) return null
                  let s = (e) => {
                      let t = r
                      ;((r = void 0), i() && t?.(e))
                    },
                    n = await t(
                      e?.mode === "offer_after_send"
                        ? (e) => {
                            r = e
                          }
                        : !!e,
                    )
                  if (null === n || !i()) return null
                  let l = await a(n, () => s())
                  return i() ? (l && l.successfulCount > 0 && s(l.successfulRows), l) : null
                })({
                  choice: i,
                  isCurrent: l,
                  prepare: async (a) => {
                    if (!n()) return null
                    if (a) {
                      let i = await (0, te.readInvitationInventory)(s, r.queryClient)
                      ;((u = ta(t, i)),
                        "function" == typeof a &&
                          a((t) => {
                            let a = t?.filter((e) => c.has(e.email))
                            a?.length &&
                              m(a, i).catch(() => {
                                l() && e.onOfferError()
                              })
                          }))
                    } else if (!(await m(t))) return null
                    return n() ? t.filter((e) => !u.has(e.id)) : null
                  },
                  send: async (a) => {
                    if (!n()) return null
                    let r = i?.mode === "buy_on_join" ? i : void 0,
                      o = r?.submissionId ?? crypto.randomUUID(),
                      m = {
                        retainedRows: [],
                        successfulRows: [],
                        successfulCount: 0,
                        alreadyMemberRows: t.filter((e) => u.has(e.id)),
                        uncertainRows: [],
                        rejectedInvites: [],
                        hadRequestFailure: !1,
                        hadPartialResponse: !1,
                      }
                    if (!a.length) return m
                    let p = e.telemetry.start(
                        t.map((e) => ({
                          ...e,
                          role: "member",
                          seatType: "prolite" === e.seatType ? "prolite" : "default",
                        })),
                      ),
                      f = !1,
                      h = !1
                    for (let t of ["default", "prolite"]) {
                      let i = a.filter((e) => e.seatType === t)
                      for (let a = 0; a < i.length; a += 50) {
                        let l = i.slice(a, a + 50)
                        if (!n()) break
                        f || ((f = !0), r?.onDispatched())
                        try {
                          let a = await (0, e9.k)(
                              s.workspaceId,
                              {
                                email_addresses: l.map((e) => e.email),
                                role: "standard-user",
                                seat_type: t,
                                resend_emails: !1,
                                flow_id: p.flowId,
                                submission_id: o,
                                ...(r
                                  ? {
                                      purchase_seats_if_needed: r.purchaseSeatsIfNeeded,
                                      ...(!r.purchaseSeatsIfNeeded && { purchase_authorization_choice: "off" }),
                                    }
                                  : {}),
                                entry_surface: (0, eJ.i)(e.surface).email,
                                submission_surface: "chatgpt_invite_modal",
                              },
                              "owner_setup",
                              d,
                            ),
                            i = new Map(a.errored_emails?.map((e) => [e.email_address.toLowerCase(), e])),
                            n = new Set(a.already_member_emails?.map((e) => e.toLowerCase())),
                            u = new Map(a.account_invites?.map((e) => [e.email_address?.toLowerCase(), e]))
                          for (let e of l) {
                            let a = i.get(e.email),
                              r = u.get(e.email)
                            a
                              ? (m.rejectedInvites.push(a), m.retainedRows.push(e))
                              : n.has(e.email)
                                ? m.alreadyMemberRows.push(e)
                                : r?.id && [2, 3, 5, 6].includes(r.status) && r.seat_type === t
                                  ? (m.successfulRows.push(e), 3 !== r.status && c.set(e.email, r.id))
                                  : m.uncertainRows?.push(e)
                          }
                        } catch (e) {
                          ;((m.hadRequestFailure = !0),
                            e instanceof e6.FetchError && (0, e9.n)(e)
                              ? ((h = !0), m.retainedRows.push(...l))
                              : m.uncertainRows?.push(...l))
                        }
                      }
                    }
                    return ((m.successfulCount = m.successfulRows.length),
                    (m.hadPartialResponse = m.retainedRows.length > 0 || !!m.uncertainRows?.length),
                    p.finish(m.successfulCount, !m.uncertainRows?.length, m.alreadyMemberRows.length, !!h || void 0),
                    l())
                      ? (m.successfulCount > 0 && e.onInvited(), m)
                      : null
                  },
                })
              })(
                {
                  scope: Z,
                  identity: G,
                  surface: B,
                  policy: ef,
                  telemetry: $,
                  isCurrent: ei,
                  isOwnerCurrent: ea,
                  onInvited: q,
                  onOfferError: () =>
                    Z.get(eZ.Id).info(
                      K.formatMessage({
                        id: "workspaceOwnerHomeCards.invite.optionalOfferUnavailable",
                        defaultMessage: "Invites sent. Couldn\u2019t review seats. Check seats in workspace settings.",
                      }),
                    ),
                  setReviewing: X,
                },
                e,
                r,
              )
              return ei() && s
                ? (s.successfulCount > 0 &&
                    Z.get(eZ.Id).success(
                      K.formatMessage(eX.t.success, { count: s.successfulCount, workspaceName: U.account.name ?? "" }),
                    ),
                  s.alreadyMemberRows.length &&
                    Z.get(eZ.Id).info(
                      K.formatMessage(
                        {
                          id: "workspaceOwnerHomeCards.invite.alreadyPresent",
                          defaultMessage:
                            "{count, plural, one {# person already belongs to this workspace or has a pending invitation} other {# people already belong to this workspace or have pending invitations}}",
                        },
                        { count: s.alreadyMemberRows.length },
                      ),
                    ),
                  s.hadPartialResponse || s.hadRequestFailure || W(),
                  s)
                : null
            }),
            (z[104] = G),
            (z[105] = K),
            (z[106] = ei),
            (z[107] = ea),
            (z[108] = eh),
            (z[109] = W),
            (z[110] = q),
            (z[111] = ef),
            (z[112] = Z),
            (z[113] = ev.data),
            (z[114] = ev.isError),
            (z[115] = B),
            (z[116] = $),
            (z[117] = U.account.name),
            (z[118] = H))
          : (H = z[118]),
        z[119] !== K ||
        z[120] !== ed ||
        z[121] !== ec ||
        z[122] !== eh ||
        z[123] !== ew.isFetching ||
        z[124] !== Y ||
        z[125] !== eI ||
        z[126] !== A ||
        z[127] !== P ||
        z[128] !== eE ||
        z[129] !== O ||
        z[130] !== D ||
        z[131] !== F ||
        z[132] !== H ||
        z[133] !== Q
          ? ((V = (0, i.jsx)(l.C, {
              className: "z-50",
              children: (0, i.jsx)(eP, {
                intl: K,
                FormattedMessage: ez.A,
                EmailDomainCompletion: n.M,
                parseCsv: eF.parse,
                open: !0,
                suspended: Y,
                inviteLink: ed,
                inviteMethod: ec,
                workspaceId: Q,
                businessSelfServe: !0,
                polished: !0,
                submitOnEnter: !0,
                canSelectSeat: !0,
                canSelectPremiumSeat: !0,
                completionDomain: eI,
                domainPolicy: A,
                billing: P,
                purchaseMode: eh,
                purchaseDetailsLoading: eE,
                pricesLoading: eT,
                seatPrices: O,
                formatAmount: D,
                isLoading: !1,
                onClose: F,
                onSubmit: H,
              }),
            })),
            (z[119] = K),
            (z[120] = ed),
            (z[121] = ec),
            (z[122] = eh),
            (z[123] = ew.isFetching),
            (z[124] = Y),
            (z[125] = eI),
            (z[126] = A),
            (z[127] = P),
            (z[128] = eE),
            (z[129] = O),
            (z[130] = D),
            (z[131] = F),
            (z[132] = H),
            (z[133] = Q),
            (z[134] = V))
          : (V = z[134]),
        V
      )
    }
    function ts(e) {
      return e.hostname
    }
    function tn(e) {
      return "verified" === e.status
    }
    function tl(e) {
      return "error" === e.state.status || null == e.state.data
    }
  },
  VQa3(e, t, a) {
    var i = a("Kwur"),
      r = a("smwl"),
      s = a("zdnx"),
      n = a("BzGI")
    async function l(e, t) {
      let a = [],
        r = 0
      for (;;) {
        ;(0, s.M)(e)
        let n = await i.Request.safeGet("/accounts/{account_id}/invites", {
          parameters: {
            path: { account_id: e.workspaceId },
            query: { limit: 100, offset: r, include_pending: !0, include_requests: !1, include_expired: !1 },
          },
          expectedIdentity: { accountId: e.workspaceId, userId: e.userId },
          signal: t,
        })
        if (((0, s.M)(e), a.push(...n.items), (r += n.items.length) >= n.total)) return a
        if (0 === n.items.length) throw Error("Workspace invitation pagination did not advance")
      }
    }
    a.d(
      t,
      {},
      {
        measureInvitationSeatSnapshot: function (e, t, a) {
          return (0, n.QZ)(
            { ...e, invitations: [...e.invitations, ...t] },
            a.map((e) => ({ ...e, status: "uncertain" })),
          )
        },
        readInvitationInventory: async function (e, t, a) {
          ;(0, s.M)(e)
          let [n, o, d] = await Promise.all([
            t.fetchQuery((0, r.Ie)(e.workspaceId, e.userId)),
            (async function (e, t) {
              let a = [],
                r = 0
              for (;;) {
                ;(0, s.M)(e)
                let n = await i.Request.safeGet("/accounts/{account_id}/users", {
                  parameters: {
                    path: { account_id: e.workspaceId },
                    query: { limit: 100, offset: r, include_total: !0, include_service_accounts: !1 },
                  },
                  expectedIdentity: { accountId: e.workspaceId, userId: e.userId },
                  signal: t,
                })
                if (
                  ((0, s.M)(e),
                  a.push(...n.items),
                  (r += n.items.length),
                  !("has_more" in n ? n.has_more : r < n.total))
                )
                  return a
                if (0 === n.items.length) throw Error("Workspace member pagination did not advance")
              }
            })(e, a),
            l(e, a),
          ])
          return ((0, s.M)(e), { subscription: n, members: o, invitations: d })
        },
        readInvitations: l,
      },
    )
  },
  BzGI(e, t, a) {
    var i = a("E2yB"),
      r = a("v2mk")
    function s(e, t) {
      let a = new Set(
          t.members
            .filter((e) => null == e.deactivated_time)
            .flatMap((e) => (null == e.email ? [] : [e.email.trim().toLowerCase()])),
        ),
        i = new Map(
          t.invitations
            .filter((e) => [2, 5, 6].includes(e.status))
            .flatMap((e) => (null == e.email_address ? [] : [[e.email_address.trim().toLowerCase(), e.id]])),
        )
      return e.map((e) =>
        "invited" === e.status
          ? e
          : a.has(e.email)
            ? { ...e, status: "member", pendingInviteId: void 0 }
            : i.has(e.email)
              ? "failed" === e.status
                ? { ...e, pendingInviteId: i.get(e.email) }
                : { ...e, status: "uncertain" === e.status ? "invited" : "pending" }
              : (0, r.E)(e.status, "member", "pending")
                ? { ...e, status: "ready", pendingInviteId: void 0 }
                : e,
      )
    }
    function n(e, t) {
      let a = e.subscription?.seat_capacity,
        i = new Set(
          e.members.flatMap((e) =>
            null == e.deactivated_time && null != e.email ? [e.email.trim().toLowerCase()] : [],
          ),
        ),
        r = e.invitations.filter(
          (e) =>
            [2, 5, 6].includes(e.status) && null != e.email_address && !i.has(e.email_address.trim().toLowerCase()),
        ),
        s = { default: null, prolite: null }
      if (null == a || 0 === a.length || r.some((e) => null == e.seat_type)) return s
      for (let e of ["default", "prolite"]) {
        let n = a.find((t) => t.type === e)
        if (null == n) {
          s[e] = 0
          continue
        }
        if (null == n.available) continue
        let l = new Set(
          r
            .filter((t) => t.seat_type === e)
            .flatMap((e) => (null == e.email_address ? [] : [e.email_address.trim().toLowerCase()])),
        )
        for (let a of t)
          a.seatType !== e ||
            ("invited" !== a.status && ("failed" !== a.status || null == a.pendingInviteId)) ||
            i.has(a.email) ||
            r.some((e) => e.email_address?.trim().toLowerCase() === a.email) ||
            l.add(a.email)
        s[e] = Math.max(0, n.available - l.size)
      }
      return s
    }
    function l(e) {
      return (0, r.E)(e.status, "invited", "member", "pending")
    }
    function o(e, t) {
      return (
        !l(e) &&
        ("failed" !== e.status || null == e.pendingInviteId) &&
        !t?.invitations.some((t) => [2, 5, 6].includes(t.status) && t.email_address?.trim().toLowerCase() === e.email)
      )
    }
    a.d(
      t,
      {},
      {
        Am: function (e, t) {
          let a = e.trim()
          if (null == t || i.WL.test(a)) return
          let [r, s = "", n] = a.split("@")
          if (null != n || !t.startsWith(s.toLowerCase())) return
          let l = `${r}@${t}`
          return i.WL.test(l) ? l : void 0
        },
        H: function (e, t) {
          let a = e.map((e) => ({ email: "", status: "ready", seatType: null, ...e }))
          if (null == t) return a
          let i = s(
              a.map((e) => ({ ...e, email: e.email.trim().toLowerCase(), seatType: e.seatType ?? "default" })),
              t,
            ),
            l = n(t, i),
            d = { prolite: l.prolite ?? 0, default: l.default ?? 0 },
            c = []
          for (let [e, r] of i.entries()) {
            let i = a[e]
            null != i && r.email && o(r, t) && (null == i.seatType ? c.push(i) : d[i.seatType]--)
          }
          function u() {
            return d.prolite > 0 ? "prolite" : d.default > 0 ? "default" : null
          }
          for (let e of c) {
            let t = u()
            null != t && ((e.seatType = t), d[t]--)
          }
          let m = u()
          for (let e of a) !e.email.trim() && null != e.seatType && d[e.seatType]--
          return a.map((e, t) => {
            let a = i[t]?.status
            if ((0, r.E)(a, "member", "pending")) return { ...e, seatType: m }
            if (!e.email.trim() && null == e.seatType) {
              let t = u()
              return (null != t && d[t]--, { ...e, seatType: t })
            }
            return e
          })
        },
        L8: n,
        QZ: function (e, t) {
          let a = s(t, e),
            i = n(e, a)
          for (let e of a) "uncertain" === e.status && (i[e.seatType] = null)
          return i
        },
        Tn: l,
        Wx: function (e) {
          let t = [],
            a = new Map(),
            r = e.map(() => void 0)
          return (
            e.forEach((e, s) => {
              let n = e?.email.trim().toLowerCase()
              if (null == e || !n) return
              if (!i.WL.test(n)) {
                r[s] = "invalid"
                return
              }
              let l = a.get(n)
              if (null != l) {
                ;((r[l] = "duplicate"), (r[s] = "duplicate"))
                return
              }
              ;(a.set(n, s), t.push({ ...e, email: n }))
            }),
            { rows: t, rowErrors: r }
          )
        },
        Zp: function (e, t, a) {
          if (null == e) return Math.min(null != t ? t - 1 : (a ?? 4), 5)
          let i = n(e, []),
            r = (i.default ?? 0) + (i.prolite ?? 0)
          return Math.min(null == i.default || null == i.prolite ? Math.max(r, 4) : r, 5)
        },
        bo: function (e) {
          let t,
            a = new Set(e.map((e) => e.email.trim().toLowerCase())),
            r = new Map(),
            s = 1
          for (let e of a) {
            if (!i.WL.test(e)) continue
            let a = e.slice(e.lastIndexOf("@") + 1),
              n = (r.get(a) ?? 0) + 1
            ;(r.set(a, n), n > s ? ((s = n), (t = a)) : n === s && (t = void 0))
          }
          return t
        },
        q$: o,
        zf: s,
      },
    )
  },
  dS6X(e, t, a) {
    var i = a("UP8A"),
      r = a("v5Cs"),
      s = TypeError
    e.exports = function (e) {
      if (i(e)) return e
      throw new s(r(e) + " is not a function")
    }
  },
  aRew(e, t, a) {
    var i = a("dBSE"),
      r = String,
      s = TypeError
    e.exports = function (e) {
      if (i(e)) return e
      throw new s(r(e) + " is not an object")
    }
  },
  M4Rs(e, t, a) {
    var i = a("lbJk"),
      r = i({}.toString),
      s = i("".slice)
    e.exports = function (e) {
      return s(r(e), 8, -1)
    }
  },
  Szsi(e) {
    e.exports = function (e, t) {
      return { enumerable: !(1 & e), configurable: !(2 & e), writable: !(4 & e), value: t }
    }
  },
  FgJi(e, t, a) {
    var i = a("vlAc"),
      r = Object.defineProperty
    e.exports = function (e, t) {
      try {
        r(i, e, { value: t, configurable: !0, writable: !0 })
      } catch (a) {
        i[e] = t
      }
      return t
    }
  },
  ritu(e, t, a) {
    e.exports = !a("MGoG")(function () {
      return (
        7 !==
        Object.defineProperty({}, 1, {
          get: function () {
            return 7
          },
        })[1]
      )
    })
  },
  be5s(e, t, a) {
    var i = a("vlAc"),
      r = a("dBSE"),
      s = i.document,
      n = r(s) && r(s.createElement)
    e.exports = function (e) {
      return n ? s.createElement(e) : {}
    }
  },
  RpEq(e, t, a) {
    var i = a("vlAc").navigator,
      r = i && i.userAgent
    e.exports = r ? String(r) : ""
  },
  cOJA(e, t, a) {
    var i,
      r,
      s = a("vlAc"),
      n = a("RpEq"),
      l = s.process,
      o = s.Deno,
      d = (l && l.versions) || (o && o.version),
      c = d && d.v8
    ;(c && (r = (i = c.split("."))[0] > 0 && i[0] < 4 ? 1 : +(i[0] + i[1])),
      !r && n && (!(i = n.match(/Edge\/(\d+)/)) || i[1] >= 74) && (i = n.match(/Chrome\/(\d+)/)) && (r = +i[1]),
      (e.exports = r))
  },
  MGoG(e) {
    e.exports = function (e) {
      try {
        return !!e()
      } catch (e) {
        return !0
      }
    }
  },
  kRXN(e, t, a) {
    e.exports = !a("MGoG")(function () {
      var e = function () {}.bind()
      return "function" != typeof e || e.hasOwnProperty("prototype")
    })
  },
  z7cn(e, t, a) {
    var i = a("kRXN"),
      r = Function.prototype.call
    e.exports = i
      ? r.bind(r)
      : function () {
          return r.apply(r, arguments)
        }
  },
  lbJk(e, t, a) {
    var i = a("kRXN"),
      r = Function.prototype,
      s = r.call,
      n = i && r.bind.bind(s, s)
    e.exports = i
      ? n
      : function (e) {
          return function () {
            return s.apply(e, arguments)
          }
        }
  },
  lcaZ(e, t, a) {
    var i = a("vlAc"),
      r = a("UP8A")
    e.exports = function (e, t) {
      var a
      return arguments.length < 2 ? (r((a = i[e])) ? a : void 0) : i[e] && i[e][t]
    }
  },
  Dg3G(e, t, a) {
    var i = a("dS6X"),
      r = a("sFRP")
    e.exports = function (e, t) {
      var a = e[t]
      return r(a) ? void 0 : i(a)
    }
  },
  vlAc(e, t, a) {
    var i = function (e) {
      return e && e.Math === Math && e
    }
    e.exports =
      i("object" == typeof globalThis && globalThis) ||
      i("object" == typeof window && window) ||
      i("object" == typeof self && self) ||
      i("object" == typeof a.g && a.g) ||
      i("object" == typeof this && this) ||
      (function () {
        return this
      })() ||
      Function("return this")()
  },
  QKnk(e, t, a) {
    var i = a("lbJk"),
      r = a("fuV1"),
      s = i({}.hasOwnProperty)
    e.exports =
      Object.hasOwn ||
      function (e, t) {
        return s(r(e), t)
      }
  },
  QqHG(e, t, a) {
    var i = a("ritu"),
      r = a("MGoG"),
      s = a("be5s")
    e.exports =
      !i &&
      !r(function () {
        return (
          7 !==
          Object.defineProperty(s("div"), "a", {
            get: function () {
              return 7
            },
          }).a
        )
      })
  },
  EzAB(e, t, a) {
    var i = a("lbJk"),
      r = a("MGoG"),
      s = a("M4Rs"),
      n = Object,
      l = i("".split)
    e.exports = r(function () {
      return !n("z").propertyIsEnumerable(0)
    })
      ? function (e) {
          return "String" === s(e) ? l(e, "") : n(e)
        }
      : n
  },
  UP8A(e) {
    var t = "object" == typeof document && document.all
    e.exports =
      void 0 === t && void 0 !== t
        ? function (e) {
            return "function" == typeof e || e === t
          }
        : function (e) {
            return "function" == typeof e
          }
  },
  sFRP(e) {
    e.exports = function (e) {
      return null == e
    }
  },
  dBSE(e, t, a) {
    var i = a("UP8A")
    e.exports = function (e) {
      return "object" == typeof e ? null !== e : i(e)
    }
  },
  kPrk(e) {
    e.exports = !1
  },
  vJHk(e, t, a) {
    var i = a("lcaZ"),
      r = a("UP8A"),
      s = a("RmRk"),
      n = a("pyD8"),
      l = Object
    e.exports = n
      ? function (e) {
          return "symbol" == typeof e
        }
      : function (e) {
          var t = i("Symbol")
          return r(t) && s(t.prototype, l(e))
        }
  },
  oP4q(e, t, a) {
    var i = a("ritu"),
      r = a("QqHG"),
      s = a("Q5Uw"),
      n = a("aRew"),
      l = a("Quqj"),
      o = TypeError,
      d = Object.defineProperty,
      c = Object.getOwnPropertyDescriptor,
      u = "enumerable",
      m = "configurable",
      p = "writable"
    t.f = i
      ? s
        ? function (e, t, a) {
            if (
              (n(e), (t = l(t)), n(a), "function" == typeof e && "prototype" === t && "value" in a && p in a && !a[p])
            ) {
              var i = c(e, t)
              i &&
                i[p] &&
                ((e[t] = a.value),
                (a = { configurable: m in a ? a[m] : i[m], enumerable: u in a ? a[u] : i[u], writable: !1 }))
            }
            return d(e, t, a)
          }
        : d
      : function (e, t, a) {
          if ((n(e), (t = l(t)), n(a), r))
            try {
              return d(e, t, a)
            } catch (e) {}
          if ("get" in a || "set" in a) throw new o("Accessors not supported")
          return ("value" in a && (e[t] = a.value), e)
        }
  },
  aNGg(e, t, a) {
    var i = a("ritu"),
      r = a("z7cn"),
      s = a("cyXn"),
      n = a("Szsi"),
      l = a("MV5a"),
      o = a("Quqj"),
      d = a("QKnk"),
      c = a("QqHG"),
      u = Object.getOwnPropertyDescriptor
    t.f = i
      ? u
      : function (e, t) {
          if (((e = l(e)), (t = o(t)), c))
            try {
              return u(e, t)
            } catch (e) {}
          if (d(e, t)) return n(!r(s.f, e, t), e[t])
        }
  },
  RmRk(e, t, a) {
    e.exports = a("lbJk")({}.isPrototypeOf)
  },
  cyXn(e, t) {
    var a = {}.propertyIsEnumerable,
      i = Object.getOwnPropertyDescriptor
    t.f =
      i && !a.call({ 1: 2 }, 1)
        ? function (e) {
            var t = i(this, e)
            return !!t && t.enumerable
          }
        : a
  },
  mGId(e, t, a) {
    var i = a("z7cn"),
      r = a("UP8A"),
      s = a("dBSE"),
      n = TypeError
    e.exports = function (e, t) {
      var a, l
      if (
        ("string" === t && r((a = e.toString)) && !s((l = i(a, e)))) ||
        (r((a = e.valueOf)) && !s((l = i(a, e)))) ||
        ("string" !== t && r((a = e.toString)) && !s((l = i(a, e))))
      )
        return l
      throw new n("Can't convert object to primitive value")
    }
  },
  Rim5(e, t, a) {
    var i = a("sFRP"),
      r = TypeError
    e.exports = function (e) {
      if (i(e)) throw new r("Can't call method on " + e)
      return e
    }
  },
  r60i(e, t, a) {
    var i = a("kPrk"),
      r = a("vlAc"),
      s = a("FgJi"),
      n = "__core-js_shared__",
      l = (e.exports = r[n] || s(n, {}))
    ;(l.versions || (l.versions = [])).push({
      version: "3.46.0",
      mode: i ? "pure" : "global",
      copyright: "\xa9 2014-2025 Denis Pushkarev (zloirock.ru), 2025 CoreJS Company (core-js.io)",
      license: "https://github.com/zloirock/core-js/blob/v3.46.0/LICENSE",
      source: "https://github.com/zloirock/core-js",
    })
  },
  AGIv(e, t, a) {
    var i = a("r60i")
    e.exports = function (e, t) {
      return i[e] || (i[e] = t || {})
    }
  },
  mPJy(e, t, a) {
    var i = a("cOJA"),
      r = a("MGoG"),
      s = a("vlAc").String
    e.exports =
      !!Object.getOwnPropertySymbols &&
      !r(function () {
        var e = Symbol("symbol detection")
        return !s(e) || !(Object(e) instanceof Symbol) || (!Symbol.sham && i && i < 41)
      })
  },
  MV5a(e, t, a) {
    var i = a("EzAB"),
      r = a("Rim5")
    e.exports = function (e) {
      return i(r(e))
    }
  },
  fuV1(e, t, a) {
    var i = a("Rim5"),
      r = Object
    e.exports = function (e) {
      return r(i(e))
    }
  },
  NuUD(e, t, a) {
    var i = a("z7cn"),
      r = a("dBSE"),
      s = a("vJHk"),
      n = a("Dg3G"),
      l = a("mGId"),
      o = a("eUVA"),
      d = TypeError,
      c = o("toPrimitive")
    e.exports = function (e, t) {
      if (!r(e) || s(e)) return e
      var a,
        o = n(e, c)
      if (o) {
        if ((void 0 === t && (t = "default"), !r((a = i(o, e, t))) || s(a))) return a
        throw new d("Can't convert object to primitive value")
      }
      return (void 0 === t && (t = "number"), l(e, t))
    }
  },
  Quqj(e, t, a) {
    var i = a("NuUD"),
      r = a("vJHk")
    e.exports = function (e) {
      var t = i(e, "string")
      return r(t) ? t : t + ""
    }
  },
  v5Cs(e) {
    var t = String
    e.exports = function (e) {
      try {
        return t(e)
      } catch (e) {
        return "Object"
      }
    }
  },
  JZZs(e, t, a) {
    var i = a("lbJk"),
      r = 0,
      s = Math.random(),
      n = i((1.1).toString)
    e.exports = function (e) {
      return "Symbol(" + (void 0 === e ? "" : e) + ")_" + n(++r + s, 36)
    }
  },
  pyD8(e, t, a) {
    e.exports = a("mPJy") && !Symbol.sham && "symbol" == typeof Symbol.iterator
  },
  Q5Uw(e, t, a) {
    var i = a("ritu"),
      r = a("MGoG")
    e.exports =
      i &&
      r(function () {
        return 42 !== Object.defineProperty(function () {}, "prototype", { value: 42, writable: !1 }).prototype
      })
  },
  eUVA(e, t, a) {
    var i = a("vlAc"),
      r = a("AGIv"),
      s = a("QKnk"),
      n = a("JZZs"),
      l = a("mPJy"),
      o = a("pyD8"),
      d = i.Symbol,
      c = r("wks"),
      u = o ? d.for || d : (d && d.withoutSetter) || n
    e.exports = function (e) {
      return (s(c, e) || (c[e] = l && s(d, e) ? d[e] : u("Symbol." + e)), c[e])
    }
  },
}
//# sourceMappingURL=217199.0e56d54041.js.map
