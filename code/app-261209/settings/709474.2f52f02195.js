export const __rspack_esm_ids = [709474]
export const __webpack_modules__ = {
  k5W1(e, t, n) {
    var s = n("AApV"),
      i = n("on57"),
      a = n("XAag"),
      l = n("HtX1"),
      r = n("iG6S"),
      o = n("Py75L"),
      u = n("r9xd"),
      c = n("NuT9"),
      d = n("SDcp"),
      m = n("cBlm"),
      g = n("YSrJ"),
      h = n("B35t"),
      f = n("zFvD"),
      p = n("bfTv"),
      x = n("tYHS"),
      y = n("DKTj"),
      b = n("IXUP")
    function _(e, t) {
      var n = Object.keys(e)
      if (Object.getOwnPropertySymbols) {
        var s = Object.getOwnPropertySymbols(e)
        ;(t &&
          (s = s.filter(function (t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
          })),
          n.push.apply(n, s))
      }
      return n
    }
    function v(e) {
      for (var t = 1; t < arguments.length; t++) {
        var n = null != arguments[t] ? arguments[t] : {}
        t % 2
          ? _(Object(n), !0).forEach(function (t) {
              var s, i, a
              ;((s = e),
                (i = t),
                (a = n[t]),
                (i = (function (e) {
                  var t = (function (e, t) {
                    if ("object" != typeof e || !e) return e
                    var n = e[Symbol.toPrimitive]
                    if (void 0 !== n) {
                      var s = n.call(e, t || "default")
                      if ("object" != typeof s) return s
                      throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                  })(e, "string")
                  return "symbol" == typeof t ? t : t + ""
                })(i)) in s
                  ? Object.defineProperty(s, i, { value: a, enumerable: !0, configurable: !0, writable: !0 })
                  : (s[i] = a))
            })
          : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
            : _(Object(n)).forEach(function (t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
              })
      }
      return e
    }
    function A() {
      return (A = Object.assign
        ? Object.assign.bind()
        : function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = arguments[t]
              for (var s in n) ({}).hasOwnProperty.call(n, s) && (e[s] = n[s])
            }
            return e
          }).apply(null, arguments)
    }
    function j(e) {
      var t = (0, d.j)()
      return (
        (0, s.useEffect)(
          () => (
            t((0, c.Xn)(e)),
            () => {
              t((0, c.A$)(e))
            }
          ),
        ),
        null
      )
    }
    function w(e) {
      var t,
        n = e.x1,
        c = e.x2,
        p = e.y1,
        y = e.y2,
        _ = e.className,
        j = e.shape,
        w = e.xAxisId,
        C = e.yAxisId,
        k = (0, h.Y)(),
        S = (0, g.r)(),
        M = (0, d.G)((e) => (0, m.iV)(e, "xAxis", w, S)),
        N = (0, d.G)((e) => (0, m.iV)(e, "yAxis", C, S))
      if (null == M || null == N) return null
      var E = (0, o.vh)(n),
        I = (0, o.vh)(c),
        T = (0, o.vh)(p),
        P = (0, o.vh)(y)
      if (!E && !I && !T && !P && !j) return null
      var R = ((e, t, n, s, i, a, l) => {
        var o,
          u,
          c,
          d,
          m = l.x1,
          g = l.x2,
          h = l.y1,
          f = l.y2
        if (null == i || null == a) return null
        var p = new b.z({ x: i, y: a }),
          x = {
            x: e ? (null != (o = i.map(m, { position: "start" })) ? o : null) : i.rangeMin(),
            y: n ? (null != (u = a.map(h, { position: "start" })) ? u : null) : a.rangeMin(),
          },
          y = {
            x: t ? (null != (c = i.map(g, { position: "end" })) ? c : null) : i.rangeMax(),
            y: s ? (null != (d = a.map(f, { position: "end" })) ? d : null) : a.rangeMax(),
          }
        return "discard" !== l.ifOverflow || (p.isInRange(x) && p.isInRange(y)) ? (0, r.sl)(x, y) : null
      })(E, I, T, P, M, N, e)
      if (!R && !j) return null
      var L = "hidden" === e.ifOverflow
      return s.createElement(
        x.g,
        { zIndex: e.zIndex },
        s.createElement(
          a.W,
          { className: (0, i.$)("recharts-reference-area", _) },
          ((t = v(v({ clipPath: L ? "url(#".concat(k, ")") : void 0 }, (0, f.a)(e)), R)),
          s.isValidElement(j)
            ? s.cloneElement(j, t)
            : "function" == typeof j
              ? j(t)
              : s.createElement(u.M, A({}, t, { className: "recharts-reference-area-rect" }))),
          null != R &&
            s.createElement(
              l.zJ,
              A({}, R, { lowerWidth: R.width, upperWidth: R.width }),
              s.createElement(l._I, { label: e.label }),
              e.children,
            ),
        ),
      )
    }
    var C = {
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      radius: 0,
      fill: "#ccc",
      label: !1,
      fillOpacity: 0.5,
      stroke: "none",
      strokeWidth: 1,
      zIndex: y.I.area,
    }
    function k(e) {
      var t = (0, p.e)(e, C)
      return s.createElement(
        s.Fragment,
        null,
        s.createElement(j, {
          yAxisId: t.yAxisId,
          xAxisId: t.xAxisId,
          ifOverflow: t.ifOverflow,
          x1: t.x1,
          x2: t.x2,
          y1: t.y1,
          y2: t.y2,
        }),
        s.createElement(w, t),
      )
    }
    ;((k.displayName = "ReferenceArea"), n.d(t, {}, { T: k }))
  },
  wJwX(e, t, n) {
    var s = n("AApV"),
      i = n("on57"),
      a = n("XAag"),
      l = n("HtX1"),
      r = n("Py75L"),
      o = n("iG6S"),
      u = n("BNe6"),
      c = n("NuT9"),
      d = n("SDcp"),
      m = n("cBlm"),
      g = n("YSrJ"),
      h = n("B35t"),
      f = n("zFvD"),
      p = n("bfTv"),
      x = n("tYHS"),
      y = n("DKTj"),
      b = n("x2PW"),
      _ = n("IXUP")
    function v(e, t) {
      var n = Object.keys(e)
      if (Object.getOwnPropertySymbols) {
        var s = Object.getOwnPropertySymbols(e)
        ;(t &&
          (s = s.filter(function (t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
          })),
          n.push.apply(n, s))
      }
      return n
    }
    function A(e) {
      for (var t = 1; t < arguments.length; t++) {
        var n = null != arguments[t] ? arguments[t] : {}
        t % 2
          ? v(Object(n), !0).forEach(function (t) {
              var s, i, a
              ;((s = e),
                (i = t),
                (a = n[t]),
                (i = (function (e) {
                  var t = (function (e, t) {
                    if ("object" != typeof e || !e) return e
                    var n = e[Symbol.toPrimitive]
                    if (void 0 !== n) {
                      var s = n.call(e, t || "default")
                      if ("object" != typeof s) return s
                      throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                  })(e, "string")
                  return "symbol" == typeof t ? t : t + ""
                })(i)) in s
                  ? Object.defineProperty(s, i, { value: a, enumerable: !0, configurable: !0, writable: !0 })
                  : (s[i] = a))
            })
          : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
            : v(Object(n)).forEach(function (t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
              })
      }
      return e
    }
    function j() {
      return (j = Object.assign
        ? Object.assign.bind()
        : function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = arguments[t]
              for (var s in n) ({}).hasOwnProperty.call(n, s) && (e[s] = n[s])
            }
            return e
          }).apply(null, arguments)
    }
    function w(e) {
      var t = (0, d.j)()
      return (
        (0, s.useEffect)(
          () => (
            t((0, c.cG)(e)),
            () => {
              t((0, c.hj)(e))
            }
          ),
        ),
        null
      )
    }
    function C(e) {
      var t = e.xAxisId,
        n = e.yAxisId,
        c = e.shape,
        p = e.className,
        y = e.ifOverflow,
        v = (0, g.r)(),
        w = (0, h.Y)(),
        C = (0, d.G)((e) => (0, m.Rl)(e, t)),
        k = (0, d.G)((e) => (0, m.sf)(e, n)),
        S = (0, d.G)((e) => (0, m.iV)(e, "xAxis", t, v)),
        M = (0, d.G)((e) => (0, m.iV)(e, "yAxis", n, v)),
        N = (0, u.sk)()
      if (!w || !N || null == C || null == k || null == S || null == M) return null
      var E = ((e, t, n, s, i, a, l) => {
        var o,
          u,
          c = l.x,
          d = l.y,
          m = l.segment,
          g = l.ifOverflow,
          h = (0, r.vh)(c)
        if ((0, r.vh)(d)) {
          var f = n.x,
            p = n.width,
            x = t.map(d, { position: s })
          if (!(0, b.H)(x) || ("discard" === g && !t.isInRange(x))) return null
          var y = [
            { x: f + p, y: x },
            { x: f, y: x },
          ]
          return "left" === a ? y.reverse() : y
        }
        if (h) {
          var v = n.y,
            A = n.height,
            j = e.map(c, { position: s })
          if (!(0, b.H)(j) || ("discard" === g && !e.isInRange(j))) return null
          var w = [
            { x: j, y: v + A },
            { x: j, y: v },
          ]
          return "top" === i ? w.reverse() : w
        }
        return null != m && 2 === m.length
          ? ((u = [
              (o = new _.z({ x: e, y: t })).mapWithFallback(m[0], { position: s, fallback: "rangeMin" }),
              o.mapWithFallback(m[1], { position: s, fallback: "rangeMax" }),
            ]),
            "discard" === g && u.some((e) => !o.isInRange(e)) ? null : u)
          : null
      })(S, M, N, e.position, C.orientation, k.orientation, e)
      if (!E) return null
      var I = E[0],
        T = E[1]
      if (null == I || null == T) return null
      var P = I.x,
        R = I.y,
        L = T.x,
        U = T.y,
        O = A(
          A({ clipPath: "hidden" === y ? "url(#".concat(w, ")") : void 0 }, (0, f.a)(e)),
          {},
          { x1: P, y1: R, x2: L, y2: U },
        ),
        D = (0, o.vh)({ x1: P, y1: R, x2: L, y2: U })
      return s.createElement(
        x.g,
        { zIndex: e.zIndex },
        s.createElement(
          a.W,
          { className: (0, i.$)("recharts-reference-line", p) },
          ((e, t) => {
            var n
            if (s.isValidElement(e)) n = s.cloneElement(e, t)
            else if ("function" == typeof e) n = e(t)
            else {
              if (!(0, b.H)(t.x1) || !(0, b.H)(t.y1) || !(0, b.H)(t.x2) || !(0, b.H)(t.y2)) return null
              n = s.createElement("line", j({}, t, { className: "recharts-reference-line-line" }))
            }
            return n
          })(c, O),
          s.createElement(
            l.zJ,
            j({}, D, { lowerWidth: D.width, upperWidth: D.width }),
            s.createElement(l._I, { label: e.label }),
            e.children,
          ),
        ),
      )
    }
    var k = {
      ifOverflow: "discard",
      xAxisId: 0,
      yAxisId: 0,
      fill: "none",
      label: !1,
      stroke: "#ccc",
      fillOpacity: 1,
      strokeWidth: 1,
      position: "middle",
      zIndex: y.I.line,
    }
    function S(e) {
      var t = (0, p.e)(e, k)
      return s.createElement(
        s.Fragment,
        null,
        s.createElement(w, {
          yAxisId: t.yAxisId,
          xAxisId: t.xAxisId,
          ifOverflow: t.ifOverflow,
          x: t.x,
          y: t.y,
          segment: t.segment,
        }),
        s.createElement(C, t),
      )
    }
    ;((S.displayName = "ReferenceLine"), n.d(t, {}, { e_: S }))
  },
  IXUP(e, t, n) {
    n.d(
      t,
      {},
      {
        z: class {
          constructor(e) {
            var t = e.x,
              n = e.y
            ;((this.xAxisScale = t), (this.yAxisScale = n))
          }
          map(e, t) {
            var n,
              s,
              i = t.position
            return {
              x: null != (n = this.xAxisScale.map(e.x, { position: i })) ? n : 0,
              y: null != (s = this.yAxisScale.map(e.y, { position: i })) ? s : 0,
            }
          }
          mapWithFallback(e, t) {
            var n,
              s,
              i,
              a,
              l = t.position,
              r = t.fallback
            return (
              (i = "rangeMin" === r ? this.yAxisScale.rangeMin() : "rangeMax" === r ? this.yAxisScale.rangeMax() : 0),
              (a = "rangeMin" === r ? this.xAxisScale.rangeMin() : "rangeMax" === r ? this.xAxisScale.rangeMax() : 0),
              {
                x: null != (n = this.xAxisScale.map(e.x, { position: l })) ? n : a,
                y: null != (s = this.yAxisScale.map(e.y, { position: l })) ? s : i,
              }
            )
          }
          isInRange(e) {
            var t = e.x,
              n = e.y,
              s = null == t || this.xAxisScale.isInRange(t),
              i = null == n || this.yAxisScale.isInRange(n)
            return s && i
          }
        },
      },
    )
  },
  BtfD(e, t, n) {
    var s = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, s.jsx)("svg", {
          width: 16,
          height: 16,
          viewBox: "0 0 16 16",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, s.jsx)("path", {
            d: "M2.66681 1.6416C2.95661 1.64178 3.19123 1.87715 3.19123 2.16699V4.02734C4.3333 2.67207 6.04732 1.80861 7.96466 1.80859C11.4006 1.80869 14.1922 4.57839 14.1922 8.00098C14.1918 11.4232 11.4003 14.1923 7.96466 14.1924C4.86286 14.1924 2.28811 11.9362 1.81525 8.97949C1.7695 8.69318 1.96448 8.42368 2.2508 8.37793C2.53702 8.33234 2.80662 8.52725 2.85236 8.81348C3.24421 11.2641 5.38203 13.1425 7.96466 13.1426C10.8266 13.1425 13.141 10.8371 13.1414 8.00098C13.1414 5.16445 10.8269 2.85947 7.96466 2.85938C6.31988 2.85939 4.85564 3.62099 3.90705 4.80859H5.99982C6.28977 4.80859 6.52521 5.04403 6.52521 5.33398C6.52503 5.62378 6.28966 5.8584 5.99982 5.8584H2.99982C2.5258 5.85836 2.14142 5.47402 2.14142 5V2.16699C2.14142 1.87706 2.37689 1.64164 2.66681 1.6416Z",
            fill: "currentColor",
          }),
        })))
  },
  aTHy(e, t, n) {
    var s = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, s.jsx)("svg", {
          width: 10,
          height: 10,
          viewBox: "0 0 10 10",
          fill: "currentColor",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, s.jsx)("path", {
            d: "M8.46713 1.74129C8.65596 1.8728 8.70244 2.13249 8.57092 2.32133L4.50842 8.15466C4.43793 8.25588 4.32621 8.32067 4.20335 8.33157C4.08048 8.34248 3.9591 8.29839 3.87188 8.21117L1.47604 5.81533C1.31332 5.65262 1.31332 5.3888 1.47604 5.22608C1.63876 5.06336 1.90258 5.06336 2.0653 5.22608L4.1091 7.26988L7.88708 1.84508C8.0186 1.65625 8.27829 1.60978 8.46713 1.74129Z",
            fill: "currentColor",
          }),
        })))
  },
  Y9i8(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("on57"),
      l = n("nucZ"),
      r = n("AApV")
    n.d(
      t,
      {},
      {
        q: function (e) {
          let t,
            n,
            o,
            u,
            c = (0, i.c)(23),
            { ariaLabel: d, className: m, options: g, selectedId: h, animateSelection: f, size: p, onSelect: x } = e,
            y = void 0 === f || f,
            b = void 0 === p ? "default" : p,
            _ = (0, r.useId)(),
            v =
              "compact" === b
                ? "inline-grid gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5"
                : "bg-text/10 inline-grid gap-1 rounded-2xl p-1"
          c[0] !== m || c[1] !== v ? ((t = (0, a.A)(v, m)), (c[0] = m), (c[1] = v), (c[2] = t)) : (t = c[2])
          let A = `repeat(${g.length}, minmax(0, 1fr))`
          if (
            (c[3] !== A ? ((n = { gridTemplateColumns: A }), (c[3] = A), (c[4] = n)) : (n = c[4]),
            c[5] !== y || c[6] !== _ || c[7] !== x || c[8] !== g || c[9] !== h || c[10] !== b)
          ) {
            let e
            ;(c[12] !== y || c[13] !== _ || c[14] !== x || c[15] !== h || c[16] !== b
              ? ((e = (e) => {
                  let t = e.id === h
                  return (0, s.jsxs)(
                    "button",
                    {
                      className: (0, a.A)(
                        "cursor-interaction relative isolate min-w-0 transition-transform duration-basic active:scale-[0.98]",
                        "compact" === b
                          ? "flex h-6 items-center justify-center rounded-lg px-2 py-0 text-xs leading-4 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0"
                          : "rounded-xl px-3 py-1.5 text-sm font-medium",
                        t ? ("compact" === b && "text-default") || "text-black" : "text-secondary",
                      ),
                      type: "button",
                      "aria-label": e.ariaLabel,
                      "aria-pressed": t,
                      onClick: () => {
                        x(e.id)
                      },
                      children: [
                        t
                          ? (0, s.jsx)(l.P.span, {
                              layoutId: y ? _ : void 0,
                              className:
                                "compact" === b
                                  ? "absolute inset-0 -z-10 rounded-lg bg-surface shadow-sm"
                                  : "absolute inset-0 -z-10 rounded-xl bg-white shadow-sm",
                              transition: { type: "spring", duration: 0.28, bounce: 0 },
                            })
                          : null,
                        e.label,
                      ],
                    },
                    e.id,
                  )
                }),
                (c[12] = y),
                (c[13] = _),
                (c[14] = x),
                (c[15] = h),
                (c[16] = b),
                (c[17] = e))
              : (e = c[17]),
              (o = g.map(e)),
              (c[5] = y),
              (c[6] = _),
              (c[7] = x),
              (c[8] = g),
              (c[9] = h),
              (c[10] = b),
              (c[11] = o))
          } else o = c[11]
          return (
            c[18] !== d || c[19] !== t || c[20] !== n || c[21] !== o
              ? ((u = (0, s.jsx)("div", { className: t, role: "group", "aria-label": d, style: n, children: o })),
                (c[18] = d),
                (c[19] = t),
                (c[20] = n),
                (c[21] = o),
                (c[22] = u))
              : (u = c[22]),
            u
          )
        },
      },
    )
  },
  EShr(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("JyQW"),
      l = n("on57"),
      r = n("AApV"),
      o = n("ygO2")
    let u = {
      default: { track: "gap-0.5" },
      mode: { track: "isolate h-9 auto-cols-fr grid-flow-col gap-0 rounded-full select-none" },
      inset: {
        track: "gap-0.5 rounded-[10px] bg-(--segmented-control-background) p-0.5",
        defaultSize: "compact",
        radius: "large",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      field: {
        track: "gap-0 h-8 rounded-lg bg-secondary-soft dark:bg-text/5",
        fixedSize: "fieldSegment",
        selected: "segmentedInsetSelected",
        ring: "default",
      },
      form: {
        track:
          "gap-0 isolate rounded-full bg-background-segmented-form-track dark:inset-shadow-sm dark:inset-ring-1 dark:inset-ring-border-subtle",
        button: "relative min-w-0 flex-1 basis-0 focus-visible:z-20",
        defaultSize: "recoveryAction",
        radius: "full",
        selected: "segmentedFormSelected",
        unselected: "segmentedFormUnselected",
      },
      pricing: { track: "gap-0.5 rounded-[20px] bg-surface-secondary p-1", fixedSize: "dialog", radius: "extraLarge" },
      tabs: {
        track: "gap-1",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostTertiary",
        button: "h-8 px-3 text-[14px] leading-5 font-normal tracking-[-0.15px]",
      },
      filter: {
        track: "gap-0.5",
        fixedSize: "compact",
        radius: "full",
        selected: "secondary",
        unselected: "ghostTertiary",
      },
      viewer: {
        track: "gap-0.5 h-full p-0.5",
        button: "h-full px-2.5",
        fixedSize: "inline",
        radius: "full",
        unselected: "ghostActive",
      },
    }
    function c(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    n.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            n,
            d,
            m,
            g,
            h,
            f,
            p,
            x,
            y,
            b,
            _,
            v,
            A,
            j,
            w = (0, i.c)(72),
            {
              options: C,
              selectedId: k,
              onHover: S,
              onSelect: M,
              size: N,
              className: E,
              buttonClassName: I,
              fullWidth: T,
              wrapLabels: P,
              uniform: R,
              selectedColor: L,
              unselectedColor: U,
              focusRing: O,
              variant: D,
              ariaLabel: F,
              ariaLabelledBy: z,
            } = e
          w[0] !== C ? ((t = void 0 === C ? [] : C), (w[0] = C), (w[1] = t)) : (t = w[1])
          let q = t,
            $ = void 0 !== T && T,
            H = void 0 !== P && P,
            B = void 0 === D ? "default" : D,
            G = (0, r.useRef)(null)
          w[2] !== k ? ((n = (e) => e.id === k), (w[2] = k), (w[3] = n)) : (n = w[3])
          let W = q.findIndex(n)
          w[4] !== q.length || w[5] !== W
            ? ((d =
                -1 === W
                  ? void 0
                  : {
                      "--segmented-form-indicator-width": `${100 / q.length}%`,
                      "--segmented-form-indicator-offset": `${100 * W}%`,
                    }),
              (w[4] = q.length),
              (w[5] = W),
              (w[6] = d))
            : (d = w[6])
          let K = d,
            {
              track: X,
              button: Y,
              defaultSize: V,
              fixedSize: Z,
              radius: Q,
              selected: J,
              unselected: ee,
              ring: et,
            } = u[B],
            en = void 0 === Q ? "default" : Q,
            es = void 0 === J ? (void 0 === L ? "segmentedSelected" : L) : J,
            ei = void 0 === ee ? (void 0 === U ? "ghost" : U) : ee,
            ea = void 0 === et ? "inset" : et,
            el = Z ?? N ?? (void 0 === V ? "default" : V),
            er = R ?? ("icon" === el && q.length > 2)
          if (
            (w[7] === Symbol.for("react.memo_cache_sentinel")
              ? ((m = () => {
                  let e = G.current
                  if (null == e) return
                  let t = () => {
                    let t = e.querySelector('button[aria-pressed="true"], a[aria-current="page"]')
                    if (null == t) return
                    let n = t.offsetLeft,
                      s = n + t.offsetWidth,
                      i = e.scrollLeft,
                      a = i + e.clientWidth
                    n < i ? (e.scrollLeft = n) : s > a && (e.scrollLeft = s - e.clientWidth)
                  }
                  if ("u" < typeof ResizeObserver) return void t()
                  let n = new ResizeObserver(t)
                  for (let t of (n.observe(e), e.querySelectorAll("button, a"))) n.observe(t)
                  return () => {
                    n.disconnect()
                  }
                }),
                (w[7] = m))
              : (m = w[7]),
            w[8] !== q || w[9] !== k ? ((g = [q, k]), (w[8] = q), (w[9] = k), (w[10] = g)) : (g = w[10]),
            (0, r.useLayoutEffect)(m, g),
            w[11] !== F ||
              w[12] !== z ||
              w[13] !== el ||
              w[14] !== E ||
              w[15] !== $ ||
              w[16] !== K ||
              w[17] !== W ||
              w[18] !== X ||
              w[19] !== B)
          ) {
            let e = "compact" === el ? { padding: "p-0.5", inset: "inset-0.5" } : { padding: "p-1", inset: "inset-1" }
            ;((h = G),
              (f = (0, l.A)(
                "relative min-w-0 max-w-full items-center",
                "mode" === B
                  ? [$ ? "grid w-full" : "inline-grid", X]
                  : [$ ? "flex w-full" : "inline-flex", "hide-scrollbar overflow-x-auto overflow-y-hidden", X],
                "form" === B && e.padding,
                E,
              )),
              (p = "group"),
              (x = F),
              (y = z),
              (b = c),
              (_ =
                "form" === B && -1 !== W
                  ? (0, s.jsx)("span", {
                      "aria-hidden": !0,
                      className: (0, l.A)("pointer-events-none absolute z-10 flex forced-colors:hidden", e.inset),
                      style: K,
                      children: (0, s.jsx)("span", {
                        className:
                          "h-full w-(--segmented-form-indicator-width) rounded-full bg-background-segmented-form-selected shadow-md motion-safe:transition-transform motion-safe:duration-basic motion-safe:ease-in-out ltr:translate-x-(--segmented-form-indicator-offset) rtl:-translate-x-(--segmented-form-indicator-offset) dark:shadow-lg-stronger dark:inset-shadow-2xs dark:inset-shadow-border",
                      }),
                    })
                  : null),
              (w[11] = F),
              (w[12] = z),
              (w[13] = el),
              (w[14] = E),
              (w[15] = $),
              (w[16] = K),
              (w[17] = W),
              (w[18] = X),
              (w[19] = B),
              (w[20] = h),
              (w[21] = f),
              (w[22] = p),
              (w[23] = x),
              (w[24] = y),
              (w[25] = b),
              (w[26] = _))
          } else ((h = w[20]), (f = w[21]), (p = w[22]), (x = w[23]), (y = w[24]), (b = w[25]), (_ = w[26]))
          if (
            (w[27] !== B
              ? ((v =
                  "mode" === B
                    ? (0, s.jsx)("span", {
                        "aria-hidden": !0,
                        className:
                          "pointer-events-none absolute inset-x-px top-1/2 z-0 h-8.5 -translate-y-1/2 rounded-full bg-background-mode-toggle-track",
                      })
                    : null),
                (w[27] = B),
                (w[28] = v))
              : (v = w[28]),
            w[29] !== I ||
              w[30] !== Y ||
              w[31] !== el ||
              w[32] !== O ||
              w[33] !== $ ||
              w[34] !== S ||
              w[35] !== M ||
              w[36] !== q ||
              w[37] !== en ||
              w[38] !== ea ||
              w[39] !== es ||
              w[40] !== k ||
              w[41] !== er ||
              w[42] !== ei ||
              w[43] !== B ||
              w[44] !== H)
          ) {
            let e
            ;(w[46] !== I ||
            w[47] !== Y ||
            w[48] !== el ||
            w[49] !== O ||
            w[50] !== $ ||
            w[51] !== S ||
            w[52] !== M ||
            w[53] !== en ||
            w[54] !== ea ||
            w[55] !== es ||
            w[56] !== k ||
            w[57] !== er ||
            w[58] !== ei ||
            w[59] !== B ||
            w[60] !== H
              ? ((e = (e) => {
                  let t = e.id === k,
                    n = e.disabled ?? !1,
                    { id: i, label: r, ariaLabel: u, tooltipContent: c, disabled: d, ...m } = e,
                    g = t
                      ? {
                          color: es,
                          className:
                            "border-mode-toggle-selected bg-background-mode-toggle-selected text-mode-toggle-primary shadow-mode-toggle-selected",
                          current: "page",
                        }
                      : {
                          color: ei,
                          className:
                            "border-transparent text-mode-toggle-inactive hover:text-mode-toggle-primary focus-visible:text-mode-toggle-primary",
                        },
                    h = {
                      unstyled: "mode" === B,
                      color: g.color,
                      focusRing: O ?? ea,
                      size: el,
                      radius: en,
                      onPointerEnter: null == S || n ? void 0 : () => S(i),
                      uniform: er,
                      "aria-label": u,
                      disabled: n,
                      className: (0, l.A)(
                        $ ? "flex-1 justify-center" : "shrink-0",
                        H && "self-stretch py-2",
                        Y,
                        "mode" === B && [
                          "relative z-10 h-full min-w-0 justify-center rounded-full border px-10 text-sm font-medium @max-lg/header-center-actions:px-2.5",
                          g.className,
                        ],
                        I,
                      ),
                      children:
                        "form" === B || H
                          ? (0, s.jsx)("span", {
                              className: (0, l.A)({
                                "relative z-20": "form" === B,
                                "min-w-0 wrap-anywhere whitespace-normal": H,
                              }),
                              children: r,
                            })
                          : r,
                    },
                    f =
                      null != m.to
                        ? (0, s.jsx)(o.z, { ...m, ...h, "aria-current": g.current }, i)
                        : (0, s.jsx)(o.$, { ...h, onClick: () => M?.(i), "aria-pressed": t }, i)
                  return c ? (0, s.jsx)(a.m, { content: c, children: f }, i) : f
                }),
                (w[46] = I),
                (w[47] = Y),
                (w[48] = el),
                (w[49] = O),
                (w[50] = $),
                (w[51] = S),
                (w[52] = M),
                (w[53] = en),
                (w[54] = ea),
                (w[55] = es),
                (w[56] = k),
                (w[57] = er),
                (w[58] = ei),
                (w[59] = B),
                (w[60] = H),
                (w[61] = e))
              : (e = w[61]),
              (A = q.map(e)),
              (w[29] = I),
              (w[30] = Y),
              (w[31] = el),
              (w[32] = O),
              (w[33] = $),
              (w[34] = S),
              (w[35] = M),
              (w[36] = q),
              (w[37] = en),
              (w[38] = ea),
              (w[39] = es),
              (w[40] = k),
              (w[41] = er),
              (w[42] = ei),
              (w[43] = B),
              (w[44] = H),
              (w[45] = A))
          } else A = w[45]
          return (
            w[62] !== h ||
            w[63] !== f ||
            w[64] !== p ||
            w[65] !== x ||
            w[66] !== y ||
            w[67] !== b ||
            w[68] !== _ ||
            w[69] !== v ||
            w[70] !== A
              ? ((j = (0, s.jsxs)("div", {
                  ref: h,
                  className: f,
                  role: p,
                  "aria-label": x,
                  "aria-labelledby": y,
                  onWheel: b,
                  children: [_, v, A],
                })),
                (w[62] = h),
                (w[63] = f),
                (w[64] = p),
                (w[65] = x),
                (w[66] = y),
                (w[67] = b),
                (w[68] = _),
                (w[69] = v),
                (w[70] = A),
                (w[71] = j))
              : (j = w[71]),
            j
          )
        },
      },
    )
  },
  BrP7(e, t, n) {
    n.d(t, { t: () => C })
    var s = n("alUj"),
      i = n("niyd"),
      a = n("s3Uq"),
      l = n("on57"),
      r = n("HgnK"),
      o = n("nucZ"),
      u = n("AApV"),
      c = n("UxN3"),
      d = n("L8Yo"),
      m = n("Fx3v"),
      g = n("hZax"),
      h = n("v2mk"),
      f = n("ygO2")
    let p = {
      medium: { icon: "size-9", caption: "w-9" },
      large: { icon: "size-10", caption: "w-10" },
      xl: { icon: "size-12", caption: "w-12" },
    }
    function x(e) {
      let t,
        n,
        a,
        r,
        o,
        u,
        c,
        d,
        m,
        g,
        h,
        x,
        y = (0, i.c)(26)
      y[0] !== e
        ? (({ children: t, icon: n, size: r, surface: o, labelVisibility: u, ...a } = e),
          (y[0] = e),
          (y[1] = t),
          (y[2] = n),
          (y[3] = a),
          (y[4] = r),
          (y[5] = o),
          (y[6] = u))
        : ((t = y[1]), (n = y[2]), (a = y[3]), (r = y[4]), (o = y[5]), (u = y[6]))
      let b = void 0 === o ? "elevated" : o,
        _ = void 0 === u ? "visible" : u,
        v = "large" === r && "visible" === _ && "pb-1.5"
      y[7] !== v ? ((c = (0, l.A)("group/labeled-icon flex-col gap-1.5", v)), (y[7] = v), (y[8] = c)) : (c = y[8])
      let A = "elevated" === b ? "border shadow-xs" : "border-hairline",
        j = p[r]
      ;(y[9] !== A || y[10] !== j.icon
        ? ((d = (0, l.A)(
            "flex items-center justify-center rounded-full border-default bg-surface text-default group-not-aria-selected/labeled-icon:group-not-disabled/labeled-icon:group-not-aria-disabled/labeled-icon:group-hover/labeled-icon:bg-secondary-ghost-hover group-focus-visible/labeled-icon:ring-2 group-focus-visible/labeled-icon:ring-ring group-aria-selected/labeled-icon:border-transparent group-aria-selected/labeled-icon:bg-accent-solid group-aria-selected/labeled-icon:text-accent-solid",
            A,
            j.icon,
          )),
          (y[9] = A),
          (y[10] = j.icon),
          (y[11] = d))
        : (d = y[11]),
        y[12] !== n || y[13] !== d
          ? ((m = (0, s.jsx)("span", { className: d, children: n })), (y[12] = n), (y[13] = d), (y[14] = m))
          : (m = y[14]))
      let w = "hidden" === _ ? "sr-only" : "text-center text-sm leading-4 whitespace-normal",
        C = "visible" === _ && p[r].caption
      return (
        y[15] !== C || y[16] !== w ? ((g = (0, l.A)(w, C)), (y[15] = C), (y[16] = w), (y[17] = g)) : (g = y[17]),
        y[18] !== t || y[19] !== g
          ? ((h = (0, s.jsx)("span", { className: g, children: t })), (y[18] = t), (y[19] = g), (y[20] = h))
          : (h = y[20]),
        y[21] !== a || y[22] !== h || y[23] !== c || y[24] !== m
          ? ((x = (0, s.jsxs)(f.$, {
              ...a,
              className: c,
              color: "ghostTertiary",
              size: "inline",
              focusRing: "none",
              children: [m, h],
            })),
            (y[21] = a),
            (y[22] = h),
            (y[23] = c),
            (y[24] = m),
            (y[25] = x))
          : (x = y[25]),
        x
      )
    }
    let y = "flex min-w-0 gap-1.5 rounded-md py-1 font-medium",
      b = {
        closeButtonClassName: "flex h-7 w-5 items-center justify-center",
        itemClassName: "shrink-0",
        listClassName: "flex min-w-0 items-center gap-0.5",
        segmentedEdges: !1,
        selectedClassName: "bg-surface-secondary text-default",
        selectionIndicator: null,
        tabButtonClassName: `${y} px-2`,
        unselectedTextClassName: "text-secondary",
        unselectedClassName: "hover:bg-surface-secondary",
      },
      _ = "flex min-w-0 gap-1.5 rounded-full ring-inset",
      v = {
        ...b,
        listClassName: "-ms-3 flex min-w-0 items-center gap-1",
        selectedClassName: "bg-text/5 text-default",
        tabButtonClassName: `${_} min-h-9 px-3 leading-5 font-normal`,
        unselectedClassName: "hover:bg-secondary-ghost-hover",
      },
      A = {
        ...b,
        listClassName: "flex min-w-0 items-center",
        selectedClassName: "bg-secondary-ghost-hover text-default font-medium",
        tabButtonClassName: "flex min-w-0 rounded-full px-4 py-2.25 leading-5 ring-inset",
        unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default",
      },
      j = {
        ...b,
        listClassName: "flex min-w-0 items-center gap-1",
        selectedClassName: "bg-secondary-ghost-hover text-default",
        tabButtonClassName: "flex h-9 min-w-0 rounded-full border border-transparent py-0 font-medium ring-inset",
        unselectedClassName: "hover:bg-background-secondary-ghost-hover/50 hover:text-default",
      },
      w = {
        text: {
          ...b,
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
        toolbar: b,
        settings: { ...b, tabButtonClassName: `${y} button-toolbar` },
        search: {
          ...b,
          textSizeClassName: "text-base",
          listClassName: "flex min-w-0 items-center gap-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
          tabButtonClassName:
            "flex h-8 min-w-0 gap-1.5 rounded-[calc(var(--radius-2xl)-var(--spacing)-1px)] px-3 font-medium",
        },
        inset: {
          ...b,
          listClassName:
            "inline-flex min-w-0 max-w-full items-center gap-0.5 rounded-[10px] bg-surface-secondary/92 p-0.5",
        },
        page: {
          ...b,
          listClassName: "-ms-2 flex min-w-0 items-center gap-2",
          tabButtonClassName: `${b.tabButtonClassName} ring-inset`,
        },
        pill: {
          ...b,
          listClassName: "flex min-w-0 items-center gap-1",
          selectedClassName: "bg-text/5 text-default ring-1 ring-border-strong",
          tabButtonClassName:
            "flex min-w-0 gap-1.5 rounded-full border border-transparent px-4 py-2 font-medium ring-inset",
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        choice: { ...b, listClassName: "flex min-w-0 flex-wrap items-center gap-2" },
        filter: v,
        searchFilter: {
          ...v,
          tabButtonClassName: `${_} min-h-9 px-3 leading-[18px] font-normal tracking-[-0.08px]`,
          textSizeClassName: "text-[13px]",
        },
        globalSearchFilter: { ...j, tabButtonClassName: `${j.tabButtonClassName} px-4` },
        sectionFilter: {
          ...v,
          listClassName: "flex max-w-full min-w-0 flex-wrap items-center gap-2",
          tabButtonClassName: `${_} min-h-9 px-4 py-2 font-medium @lg:min-h-9.5 @lg:py-2.25`,
          textSizeClassName: "text-[0.9375rem]/5 @lg:text-[0.875rem]/5",
        },
        compactFilter: {
          ...v,
          listClassName: "flex min-w-0 items-center gap-1",
          tabButtonClassName: `${_} min-h-8 px-3 py-1.5 font-medium`,
          textSizeClassName: "text-[0.875rem]/5",
        },
        editor: {
          ...b,
          listClassName: "-ms-3 flex min-w-0 items-center gap-1 md:ms-0 md:gap-0",
          selectedClassName: "bg-text/5 text-default",
          tabButtonClassName:
            "flex min-h-9 min-w-0 gap-1.5 rounded-full px-3 leading-5 font-normal ring-inset md:min-h-9.5 md:px-4",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        browse: j,
        directory: {
          ...b,
          listClassName: "flex min-w-0 max-w-full items-center gap-0 p-px",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 min-w-0 rounded-full border border-transparent px-4 py-0 text-sm leading-5 font-medium ring-inset",
          unselectedClassName: "hover:bg-secondary-ghost-hover",
        },
        segmentedPill: A,
        segmentedPillMuted: {
          ...A,
          unselectedTextClassName: "text-tertiary",
          unselectedClassName: "font-normal hover:bg-secondary-ghost-hover hover:text-default dark:text-text/50",
        },
        compactSegmentedPill: {
          ...A,
          listClassName: "flex min-w-0 items-center gap-1 px-0.5",
          tabButtonClassName: "flex h-8 min-w-0 rounded-full px-3 leading-5 ring-inset",
          textSizeClassName: "text-base",
          unselectedClassName: "font-medium hover:bg-secondary-ghost-hover hover:text-default",
          unselectedTextClassName: "text-tertiary",
        },
        profile: {
          ...b,
          itemClassName: "flex-1",
          listClassName: "flex min-w-0 items-center",
          selectedClassName: "bg-secondary-ghost-hover text-default",
          tabButtonClassName:
            "flex h-9 w-full min-w-0 justify-center rounded-full border border-transparent px-3 py-0 font-medium",
          unselectedClassName: "hover:text-default",
        },
        icon: { ...b, listClassName: "flex max-w-full min-w-0 flex-wrap items-start justify-center gap-x-8 gap-y-2" },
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
    function C(e) {
      let t,
        n,
        r,
        o = (0, i.c)(45),
        {
          tabs: p,
          selectedKey: y,
          onSelect: b,
          onTabClick: _,
          onTabHover: v,
          onTabLeave: A,
          className: j,
          fill: C,
          scrollable: M,
          tabListRef: N,
          variant: E,
          ariaLabel: I,
          ariaLabelledBy: T,
          activationMode: P,
          animateSelection: R,
          dividerBefore: L,
        } = e,
        U = void 0 !== C && C,
        O = void 0 !== M && M,
        D = void 0 === E ? "segmented" : E,
        F = void 0 === P ? "automatic" : P,
        z = void 0 !== R && R,
        q = (0, u.useId)(),
        $ = w[D]
      o[0] !== D ? ((t = (0, h.E)(D, "inset", "choice")), (o[0] = D), (o[1] = t)) : (t = o[1])
      let H = t,
        B = (0, g.Zj)(!H && "icon" !== D && "text-secondary" === $.unselectedTextClassName && "2200939124")
      o[2] !== z || o[3] !== D
        ? ((n = z && (0, h.E)(D, "segmentedPill", "segmentedPillMuted")), (o[2] = z), (o[3] = D), (o[4] = n))
        : (n = o[4])
      let G = n,
        W = G ? "text-default font-medium" : $.selectedClassName
      if (
        o[5] !== F ||
        o[6] !== G ||
        o[7] !== I ||
        o[8] !== T ||
        o[9] !== j ||
        o[10] !== L ||
        o[11] !== U ||
        o[12] !== b ||
        o[13] !== _ ||
        o[14] !== v ||
        o[15] !== A ||
        o[16] !== $.closeButtonClassName ||
        o[17] !== $.itemClassName ||
        o[18] !== $.listClassName ||
        o[19] !== $.segmentedEdges ||
        o[20] !== $.selectionIndicator ||
        o[21] !== $.tabButtonClassName ||
        o[22] !== $.textSizeClassName ||
        o[23] !== $.unselectedClassName ||
        o[24] !== $.unselectedTextClassName ||
        o[25] !== O ||
        o[26] !== W ||
        o[27] !== y ||
        o[28] !== q ||
        o[29] !== N ||
        o[30] !== p ||
        o[31] !== B ||
        o[32] !== H ||
        o[33] !== D
      ) {
        let e,
          t,
          n = (0, l.A)(B ? "text-tertiary" : $.unselectedTextClassName, $.unselectedClassName),
          i = H ? f.$ : "button"
        ;(o[35] !== j || o[36] !== U || o[37] !== $.listClassName || o[38] !== O
          ? ((e = (0, l.A)($.listClassName, { "w-full": U, "hide-scrollbar overflow-x-auto overflow-y-hidden": O }, j)),
            (o[35] = j),
            (o[36] = U),
            (o[37] = $.listClassName),
            (o[38] = O),
            (o[39] = e))
          : (e = o[39]),
          o[40] !== F || o[41] !== b || o[42] !== O || o[43] !== p
            ? ((t = (e) => {
                let t
                if ((0, m.r)(e) || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return
                let n = Array.from(e.currentTarget.querySelectorAll('[role="tab"]')),
                  s = n.findIndex((t) => t === e.target)
                if (s < 0 || 0 === n.length) return
                ;(e.preventDefault(), e.stopPropagation())
                let i = "rtl" === getComputedStyle(e.currentTarget).direction
                ;((t =
                  "Home" === e.key
                    ? 0
                    : "End" === e.key
                      ? n.length - 1
                      : (s + (e.key === (i ? "ArrowLeft" : "ArrowRight") ? 1 : -1) + n.length) % n.length),
                  n[t]?.focus(),
                  O && n[t]?.scrollIntoView({ block: "nearest", inline: "nearest" }))
                let a = p[t]
                null != a && "automatic" === F && b(a.key, e.timeStamp)
              }),
              (o[40] = F),
              (o[41] = b),
              (o[42] = O),
              (o[43] = p),
              (o[44] = t))
            : (t = o[44]),
          (r = (0, s.jsx)("div", {
            ref: N,
            role: "tablist",
            tabIndex: -1,
            "aria-label": I,
            "aria-labelledby": T,
            className: e,
            onWheel: O ? k : void 0,
            onKeyDown: t,
            children: p.map((e, t) => {
              let r,
                o,
                u = e.key === y,
                m = u ? W : n,
                g = 0 === t,
                h = t === p.length - 1,
                f = {
                  id: null == e.panelId ? void 0 : `${e.panelId}-tab`,
                  type: "button",
                  role: "tab",
                  "aria-controls": e.panelId,
                  "aria-label": e.ariaLabel,
                  "aria-selected": u,
                  tabIndex: u || (null == y && g) ? 0 : -1,
                  onPointerEnter: null == v ? void 0 : () => v(e.key),
                  onPointerLeave: A,
                  onClick: (t) => {
                    ;((u && "manual" !== F) || b(e.key, t.timeStamp), _?.(e.key))
                  },
                }
              return (
                "inset" === D
                  ? ((r = u ? "segmentedInsetSelected" : "ghost"), (o = "compact"))
                  : "choice" === D && ((r = u ? "choiceSelected" : "outlineGhost"), (o = "dialogAction")),
                (0, s.jsxs)(
                  "div",
                  {
                    className: (0, l.A)("relative flex min-w-0 items-center", $.itemClassName, {
                      "flex-1": U,
                      "group/tab": null != e.onClose,
                    }),
                    children: [
                      g || e.key !== L
                        ? null
                        : (0, s.jsx)("span", { "aria-hidden": !0, className: "mx-2 h-4 w-px shrink-0 bg-border" }),
                      "icon" === D
                        ? (0, s.jsx)(x, { ...f, icon: e.icon, size: "large", children: e.name })
                        : (0, s.jsxs)(i, {
                            ...f,
                            className: (0, l.A)(
                              { "min-w-0 flex-1 justify-center": U, "relative isolate": G },
                              !H && [
                                "cursor-interaction items-center select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
                                $.textSizeClassName ?? "text-sm",
                                $.tabButtonClassName,
                                "browse" === D && (e.iconOnly && !U ? "w-9 justify-center" : "px-4"),
                                O && "ring-inset",
                                $.segmentedEdges && g && "rounded-l-md",
                                $.segmentedEdges && h && "rounded-r-md",
                                "browse" === D && e.highlighted
                                  ? ["bg-yellow/15 text-yellow light:text-default", u && "ring-1 ring-border-strong"]
                                  : m,
                              ],
                            ),
                            color: r,
                            radius: "choice" === D ? "full" : void 0,
                            size: o,
                            children: [
                              G && u ? (0, s.jsx)(S, { layoutId: q }) : null,
                              null != e.icon
                                ? (0, s.jsx)("span", {
                                    "aria-hidden": "true",
                                    className: "icon-xs flex shrink-0 items-center justify-center",
                                    children: e.icon,
                                  })
                                : null,
                              e.iconOnly || U
                                ? (0, s.jsx)("span", {
                                    className: e.iconOnly ? "sr-only" : "truncate",
                                    children: e.name,
                                  })
                                : e.name,
                            ],
                          }),
                      "underline" === $.selectionIndicator && u
                        ? (0, s.jsx)("div", { className: "absolute inset-x-0 bottom-[-1px] h-px bg-neutral-solid" })
                        : null,
                      null != e.onClose
                        ? (0, s.jsx)("button", {
                            type: "button",
                            "aria-label": e.closeLabel,
                            className: (0, l.A)(
                              "cursor-interaction text-tertiary hover:text-default",
                              $.closeButtonClassName,
                            ),
                            onClick: e.onClose,
                            children: (0, s.jsx)(c.bF, {
                              "aria-hidden": !1,
                              asset16: a.Q,
                              legacyIcon: d.A,
                              legacyClassName: "icon-2xs",
                            }),
                          })
                        : null,
                      $.segmentedEdges && !h
                        ? (0, s.jsx)("div", { className: "h-full w-px self-stretch bg-border" })
                        : null,
                    ],
                  },
                  e.key,
                )
              )
            }),
          })),
          (o[5] = F),
          (o[6] = G),
          (o[7] = I),
          (o[8] = T),
          (o[9] = j),
          (o[10] = L),
          (o[11] = U),
          (o[12] = b),
          (o[13] = _),
          (o[14] = v),
          (o[15] = A),
          (o[16] = $.closeButtonClassName),
          (o[17] = $.itemClassName),
          (o[18] = $.listClassName),
          (o[19] = $.segmentedEdges),
          (o[20] = $.selectionIndicator),
          (o[21] = $.tabButtonClassName),
          (o[22] = $.textSizeClassName),
          (o[23] = $.unselectedClassName),
          (o[24] = $.unselectedTextClassName),
          (o[25] = O),
          (o[26] = W),
          (o[27] = y),
          (o[28] = q),
          (o[29] = N),
          (o[30] = p),
          (o[31] = B),
          (o[32] = H),
          (o[33] = D),
          (o[34] = r))
      } else r = o[34]
      return r
    }
    function k(e) {
      let t = e.deltaX || e.deltaY
      0 !== t && (e.currentTarget.scrollLeft = e.currentTarget.scrollLeft + t)
    }
    function S(e) {
      let t,
        n,
        a = (0, i.c)(5),
        { layoutId: l } = e,
        u = 0.25 * !(0, r.I)()
      return (
        a[0] !== u ? ((t = { type: "spring", duration: u, bounce: 0 }), (a[0] = u), (a[1] = t)) : (t = a[1]),
        a[2] !== l || a[3] !== t
          ? ((n = (0, s.jsx)(o.P.span, {
              "aria-hidden": !0,
              layoutId: l,
              initial: !1,
              className: "absolute inset-0 -z-10 rounded-full bg-secondary-ghost-hover",
              transition: t,
            })),
            (a[2] = l),
            (a[3] = t),
            (a[4] = n))
          : (n = a[4]),
        n
      )
    }
  },
  PXhB(e, t, n) {
    function s(e, t, n = "narrowSymbol") {
      return {
        style: "currency",
        currency: e,
        currencyDisplay: n,
        trailingZeroDisplay: "stripIfInteger",
        minimumFractionDigits: t ?? void 0,
        maximumFractionDigits: t ?? void 0,
      }
    }
    n.d(
      t,
      {},
      {
        U: function ({ intl: e, amount: t, currencyCode: n, minorUnitExponent: i }) {
          if (null == t) return null
          let a = n,
            l = e.formatNumberToParts(t, s(n, i, "symbol"))
          if (l.some(({ type: e, value: t }) => "currency" === e && t === n)) {
            let r = e.formatNumberToParts(t, s(n, i))
            r.some(({ type: e, value: t }) => "currency" === e && t !== n) ? (l = r) : (a = null)
          }
          return { currencyCodeLabel: a, formatted: l.map(({ value: e }) => e).join(""), parts: l }
        },
        m: function ({ intl: e, amount: t, currencyCode: n, minorUnitExponent: i }) {
          return null == t ? null : e.formatNumber(t, s(n, i))
        },
      },
    )
  },
  p1QF(e, t, n) {
    var s = n("zoXj"),
      i = n("fo2r"),
      a = n("H5Qk"),
      l = n("SPnB"),
      r = n("g2p6"),
      o = n("OAko"),
      u = n("eFxf"),
      c = n("gPv1"),
      d = n("OWtl"),
      m = n("OMIV"),
      g = n("O666"),
      h = n("rvFo"),
      f = n("kK7d"),
      p = n("eShZ"),
      x = n("smwl"),
      y = n("WXto")
    let b = (0, a.YK)({
        title: {
          id: "settings.usage.credit.chatpass.title",
          defaultMessage: "Allow other apps to use credits after reaching your usage limit",
        },
        description: {
          id: "settings.usage.credit.chatpass.description",
          defaultMessage: "Applies to apps you\u2019ve allowed to use your ChatGPT plan.",
        },
      }),
      _ = { section: "usage", id: "usage-chatpass-credit-preference", title: b.title, description: b.description },
      v = (0, i.vU)(d.u, w),
      A = (0, i.vU)(d.u, (e) => (0, x.bB)({ ...e, authMethod: "chatgpt" })),
      j = (0, i.un)(d.u, ({ get: e }) => {
        let t = e(l.PO)
        if (t.authLoading || null == t.authenticatedAccountId || null == t.userId || !e(l.MS)) return !1
        let n = { accountId: t.authenticatedAccountId, userId: t.userId }
        {
          let s = (0, o.F7)(e(o.LI).data)
          if (s?.id !== n.accountId) return !1
          let i = s.plan_type ?? t.plan,
            a = (0, y.M7)(i) && !e(m.RS) && !0 === e(g.H$, { layer: u.ZL, parameter: u.ZK, disableExposureLog: !0 }),
            l = e(c.Ix).data?.credits?.balance != null,
            r = e(y.fQ, n, { enabled: !1 }).data
          if (
            !(0, y.jJ)({
              authMethod: t.authMethod,
              plan: i,
              isPersonalAccount: !0,
              isFreeOrGoCreditPurchaseEnabled: a,
              hasCreditBalance: l,
              hasStudentCreditAccess: r?.metadata?.enrollment_step === "enrolled",
            }).canViewCreditSettings &&
            e(A, n).data?.isEnabled !== !0
          )
            return !1
        }
        let s = e(v, n).data
        return null != s && s.items.length > 0 && null != e(r.s6).data
      })
    function w({ accountId: e, userId: t }) {
      return (0, s.j)({
        queryKey: ["usage-settings", "chatpass-apps", e, t],
        queryFn: async ({ signal: e }) => {
          try {
            return await f.CodexRequest.safeGet("/wham/usage/chatpass/apps", { signal: e })
          } catch (e) {
            if (e instanceof p.FetchError && (401 === e.status || 403 === e.status || 404 === e.status)) return null
            throw e
          }
        },
        staleTime: h.D.ONE_MINUTE,
        retry: !1,
      })
    }
    n.d(t, {}, { Bd: w, RX: j, qF: _ })
  },
  RRNp(e, t, n) {
    var s = n("fo2r"),
      i = n("H5Qk"),
      a = n("SPnB"),
      l = n("OAko"),
      r = n("OWtl"),
      o = n("UR81")
    let u = (0, i.YK)({
        assistant: {
          id: "settings.usage.resets.agentEnabled.label",
          defaultMessage: "Allow your assistant to use resets",
        },
        resets: { id: "settings.usage.resets.title", defaultMessage: "Usage limit resets" },
      }),
      c = {
        section: "usage",
        id: "usage-assistant-reset",
        title: u.assistant,
        description: (0, i.zR)({
          id: "settings.usage.resets.agentEnabled.description",
          defaultMessage:
            "Allow your assistant to use a reset only when you explicitly request it during a conversation and your current limit has 10% or less remaining. Resets are never used automatically.",
        }),
      },
      d = { section: "usage", id: "usage-limit-resets", title: u.resets },
      m = (0, s.un)(r.u, ({ get: e }) => {
        let t = e(a.PO)
        if (t.authLoading || null == t.authenticatedAccountId) return []
        let n = (0, l.F7)(e(l.LI).data)
        if (n?.id !== t.authenticatedAccountId && t.accountId !== t.authenticatedAccountId) return []
        let s = n?.id === t.authenticatedAccountId ? n.plan_type : t.plan
        return null == s || (0, o.uz)(s) ? [] : [d, c]
      })
    n.d(t, {}, { b: m, dR: c, oU: d })
  },
  DxDO(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("on57"),
      l = n("kCJ5"),
      r = n("rxNx"),
      o = n("nucZ"),
      u = n("VsZQ"),
      c = n("Uokk"),
      d = n("Ol5M"),
      m = n("F9Qp")
    function g(e) {
      return Math.round(e)
    }
    n.d(
      t,
      {},
      {
        I: function (e) {
          let t,
            n,
            h,
            f,
            p,
            x,
            y,
            b,
            _ = (0, i.c)(35),
            {
              accessibleLabel: v,
              description: A,
              fullWidth: j,
              isResetFillActive: w,
              remainingLabel: C,
              remainingPercent: k,
              resetFillAnimation: S,
              resetFillRemainingPercent: M,
            } = e,
            N = void 0 !== j && j,
            E = void 0 !== w && w,
            I = void 0 === C ? "left" : C,
            T = (0, u.A)(),
            P = (0, m.N8)(k),
            R = (0, m.N8)(M ?? k),
            L = (0, l.d)(0),
            U = E && null == M ? void 0 : S,
            O = U?.progress ?? L,
            D = E && null != U && null != M
          _[0] !== R ? ((t = (e) => R + (100 - R) * e), (_[0] = R), (_[1] = t)) : (t = _[1])
          let F = (0, r.G)(O, t),
            z = (0, r.G)(F, g),
            q = D ? 100 : P
          _[2] !== v || _[3] !== T
            ? ((n =
                v ??
                T.formatMessage({ id: "settings.usage.limits.progress.ariaLabel", defaultMessage: "Usage remaining" })),
              (_[2] = v),
              (_[3] = T),
              (_[4] = n))
            : (n = _[4])
          let $ = n,
            H = D
              ? (0, s.jsx)(o.P.span, { children: z }, "remaining-percent")
              : T.formatNumber(P, { maximumFractionDigits: 0 }),
            B = N ? "h-1.5 w-full" : "w-24"
          ;(_[5] !== F || _[6] !== P || _[7] !== q || _[8] !== N || _[9] !== U || _[10] !== $ || _[11] !== D
            ? ((h =
                null == U || (N && !D)
                  ? (0, s.jsx)("progress", {
                      className: (0, a.A)(
                        "h-1.5 overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-text/10",
                        N ? "block w-full" : "w-24",
                        N && P <= 10
                          ? "[&::-moz-progress-bar]:bg-warning-solid [&::-ms-fill]:bg-warning-solid [&::-webkit-progress-value]:bg-warning-solid"
                          : "[&::-moz-progress-bar]:bg-neutral-solid [&::-ms-fill]:bg-neutral-solid [&::-webkit-progress-value]:bg-neutral-solid",
                      ),
                      max: 100,
                      value: P,
                      "aria-label": $,
                    })
                  : (0, s.jsx)(d.I, {
                      accessibleLabel: $,
                      animatedPercent: F,
                      isResetFillActive: D,
                      remainingPercent: q,
                      resetFillAnimation: U,
                      size: N ? "compact" : "default",
                    })),
              (_[5] = F),
              (_[6] = P),
              (_[7] = q),
              (_[8] = N),
              (_[9] = U),
              (_[10] = $),
              (_[11] = D),
              (_[12] = h))
            : (h = _[12]),
            _[13] !== B || _[14] !== h
              ? ((f = (0, s.jsx)("div", { className: B, children: h })), (_[13] = B), (_[14] = h), (_[15] = f))
              : (f = _[15]))
          let G = f,
            W = N ? "ms-auto text-xs leading-4" : "min-w-[72px] whitespace-nowrap text-sm"
          ;(_[16] !== W
            ? ((p = (0, a.A)("text-end text-secondary tabular-nums", W)), (_[16] = W), (_[17] = p))
            : (p = _[17]),
            _[18] !== H || _[19] !== I
              ? ((x =
                  "remaining" === I
                    ? (0, s.jsx)(c.A, {
                        id: "settings.usage.limits.monthly.progress.remaining",
                        defaultMessage: "{remaining}% remaining",
                        values: { remaining: H },
                      })
                    : (0, s.jsx)(c.A, {
                        id: "settings.usage.limits.progress.remaining",
                        defaultMessage: "{remaining}% left",
                        values: { remaining: H },
                      })),
                (_[18] = H),
                (_[19] = I),
                (_[20] = x))
              : (x = _[20]),
            _[21] !== p || _[22] !== x
              ? ((y = (0, s.jsx)("span", { className: p, children: x })), (_[21] = p), (_[22] = x), (_[23] = y))
              : (y = _[23]))
          let K = y
          if (N) {
            let e, t, n
            return (
              _[24] !== A ? ((e = (0, s.jsx)("span", { children: A })), (_[24] = A), (_[25] = e)) : (e = _[25]),
              _[26] !== K || _[27] !== e
                ? ((t = (0, s.jsxs)("div", {
                    className: "flex flex-wrap items-baseline gap-x-1.25 text-xs leading-4 text-secondary",
                    children: [e, K],
                  })),
                  (_[26] = K),
                  (_[27] = e),
                  (_[28] = t))
                : (t = _[28]),
              _[29] !== t || _[30] !== G
                ? ((n = (0, s.jsxs)("div", { className: "flex flex-col gap-1.25", children: [t, G] })),
                  (_[29] = t),
                  (_[30] = G),
                  (_[31] = n))
                : (n = _[31]),
              n
            )
          }
          return (
            _[32] !== K || _[33] !== G
              ? ((b = (0, s.jsxs)("div", { className: "flex items-center gap-2", children: [G, K] })),
                (_[32] = K),
                (_[33] = G),
                (_[34] = b))
              : (b = _[34]),
            b
          )
        },
      },
    )
  },
  Rd02(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("VsZQ"),
      l = n("ppBd"),
      r = n("KEqH"),
      o = n("BhIm")
    n.d(
      t,
      {},
      {
        Qr: function (e) {
          let t,
            n,
            u,
            c,
            d,
            m = (0, i.c)(29),
            {
              hideValues: g,
              orientation: h,
              ticks: f,
              maximumValue: p,
              minimumValue: x,
              showPercentageUnit: y,
              unit: b,
            } = e,
            _ = void 0 !== g && g,
            v = void 0 === h ? "left" : h,
            A = void 0 === x ? 0 : x,
            j = void 0 === y || y,
            w = (0, a.A)(),
            C = A,
            k = p
          if (j && "percent" === b) k = 100
          else if (null != p && (0 !== A || 0 !== p)) {
            let e
            if (m[0] !== _ || m[1] !== p || m[2] !== A || m[3] !== b) {
              let t = (0, l.dG)([A, p], 4, "credits" === b || "usd" === b || _)
              ;((C = t[0] ?? A),
                (e = t.at(-1) ?? p),
                (m[0] = _),
                (m[1] = p),
                (m[2] = A),
                (m[3] = b),
                (m[4] = e),
                (m[5] = C))
            } else ((e = m[4]), (C = m[5]))
            k = e
          }
          let S = "credits" === b || "usd" === b || _
          ;(m[6] !== k || m[7] !== C
            ? ((t = null == k ? void 0 : [C, k]), (m[6] = k), (m[7] = C), (m[8] = t))
            : (t = m[8]),
            m[9] !== v
              ? ((n = {
                  className: "text-xs",
                  fill: "var(--color-text-secondary)",
                  textAnchor: "start",
                  ...("left" === v ? { x: 0 } : {}),
                }),
                (m[9] = v),
                (m[10] = n))
              : (n = m[10]),
            m[11] !== j || m[12] !== f || m[13] !== b
              ? ((u = f ?? (j && "percent" === b ? [0, 33.333333333333336, 66.66666666666667, 100] : void 0)),
                (m[11] = j),
                (m[12] = f),
                (m[13] = b),
                (m[14] = u))
              : (u = m[14]),
            m[15] !== _ || m[16] !== w || m[17] !== j || m[18] !== b
              ? ((c = (e) =>
                  _
                    ? ""
                    : j && "percent" === b
                      ? w.formatNumber(e / 100, { maximumFractionDigits: 0, style: "percent" })
                      : "usd" === b
                        ? (0, o.W)(e, w, !0)
                        : w.formatNumber(e, { maximumFractionDigits: e < 1 ? 2 : 1, notation: "compact" })),
                (m[15] = _),
                (m[16] = w),
                (m[17] = j),
                (m[18] = b),
                (m[19] = c))
              : (c = m[19]))
          let M = 56 * !_
          return (
            m[20] !== _ ||
            m[21] !== v ||
            m[22] !== M ||
            m[23] !== S ||
            m[24] !== t ||
            m[25] !== n ||
            m[26] !== u ||
            m[27] !== c
              ? ((d = (0, s.jsx)(r.h, {
                  orientation: v,
                  allowDecimals: S,
                  axisLine: !1,
                  hide: _,
                  domain: t,
                  interval: 0,
                  tick: n,
                  tickCount: 4,
                  ticks: u,
                  tickFormatter: c,
                  tickLine: !1,
                  width: M,
                })),
                (m[20] = _),
                (m[21] = v),
                (m[22] = M),
                (m[23] = S),
                (m[24] = t),
                (m[25] = n),
                (m[26] = u),
                (m[27] = c),
                (m[28] = d))
              : (d = m[28]),
            d
          )
        },
        kr: function (e) {
          let t,
            n,
            a,
            l,
            r,
            o = (0, i.c)(6),
            { height: u, points: c, width: d, x: m, y: g } = e,
            h = c?.[0]
          o[0] !== c ? ((t = c?.at(-1)), (o[0] = c), (o[1] = t)) : (t = o[1])
          let f = t
          if (null != h && null != f) ((n = h.x), (a = h.y), (l = f.y))
          else {
            if (null == m || null == g || null == d || null == u) return null
            ;((n = m + d / 2), (a = g), (l = g + u))
          }
          return (
            o[2] !== l || o[3] !== a || o[4] !== n
              ? ((r = (0, s.jsx)("line", {
                  x1: n,
                  x2: n,
                  y1: a,
                  y2: l,
                  pointerEvents: "none",
                  stroke: "var(--color-border-strong)",
                })),
                (o[2] = l),
                (o[3] = a),
                (o[4] = n),
                (o[5] = r))
              : (r = o[5]),
            r
          )
        },
        ps: function (e) {
          let t,
            n,
            a = (0, i.c)(9),
            { centerLabels: l, index: r, payload: o, tickFormatter: u, visibleTicksCount: c, x: d, y: m } = e,
            g = void 0 !== l && l,
            h = "middle"
          return (
            g || 0 !== r ? g || r !== c - 1 || (h = "end") : (h = "start"),
            a[0] !== r || a[1] !== o.value || a[2] !== u
              ? ((t = null == u ? o.value : u(o.value, r)), (a[0] = r), (a[1] = o.value), (a[2] = u), (a[3] = t))
              : (t = a[3]),
            a[4] !== t || a[5] !== h || a[6] !== d || a[7] !== m
              ? ((n = (0, s.jsx)("text", {
                  className: "text-xs",
                  dy: 12,
                  fill: "var(--color-text-secondary)",
                  textAnchor: h,
                  x: d,
                  y: m,
                  children: t,
                })),
                (a[4] = t),
                (a[5] = h),
                (a[6] = d),
                (a[7] = m),
                (a[8] = n))
              : (n = a[8]),
            n
          )
        },
      },
    )
  },
  MFyU(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("JyQW"),
      l = n("on57"),
      r = n("c7eY"),
      o = n.n(r),
      u = n("AApV"),
      c = n("Uokk"),
      d = n("H5Qk"),
      m = n("ygO2"),
      g = n("evwP"),
      h = n("xw4A"),
      f = n("nsuH"),
      p = n("ZEx5"),
      x = n("qWrV"),
      y = n("e3HG"),
      b = n("Cbpy")
    function _(e) {
      let { entry: t } = e
      return t.total ?? -1 / 0
    }
    function v(e, t) {
      return { entry: e, index: t }
    }
    function A(e) {
      let t,
        n,
        a = (0, i.c)(4),
        { compact: l, reduceMotion: r } = e,
        o = void 0 !== r && r
      if (void 0 !== l && l) {
        let e
        return (a[0] !== o ? ((e = (0, s.jsx)(w, { reduceMotion: o })), (a[0] = o), (a[1] = e)) : (e = a[1]), e)
      }
      return (
        a[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)("div", { className: "w-11 shrink-0" })), (a[2] = t))
          : (t = a[2]),
        a[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsxs)("div", {
              "aria-hidden": !0,
              className: "flex h-36 gap-3",
              children: [
                t,
                (0, s.jsx)("svg", {
                  className: "min-w-0 flex-1",
                  preserveAspectRatio: "none",
                  viewBox: "0 0 100 144",
                  children: [4, 43, 83, 122].map(j),
                }),
              ],
            })),
            (a[3] = n))
          : (n = a[3]),
        n
      )
    }
    function j(e) {
      return (0, s.jsx)(
        "line",
        { stroke: "var(--color-border-subtle)", vectorEffect: "non-scaling-stroke", x1: 0, x2: 100, y1: e, y2: e },
        e,
      )
    }
    function w(e) {
      let t,
        n,
        a,
        r,
        o = (0, i.c)(7),
        { reduceMotion: u } = e,
        d = !(void 0 !== u && u) && "motion-safe:animate-spin"
      return (
        o[0] !== d ? ((t = (0, l.A)("icon-xs text-secondary", d)), (o[0] = d), (o[1] = t)) : (t = o[1]),
        o[2] !== t
          ? ((n = (0, s.jsx)(h.A, { "aria-hidden": "true", className: t })), (o[2] = t), (o[3] = n))
          : (n = o[3]),
        o[4] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)("span", {
              className: "sr-only",
              children: (0, s.jsx)(c.A, {
                id: "settings.usage.billing.chart.loading",
                defaultMessage: "Loading usage data\u2026",
              }),
            })),
            (o[4] = a))
          : (a = o[4]),
        o[5] !== n
          ? ((r = (0, s.jsxs)("span", { className: "inline-flex items-center", role: "status", children: [n, a] })),
            (o[5] = n),
            (o[6] = r))
          : (r = o[6]),
        r
      )
    }
    function C(e) {
      let t,
        n = (0, i.c)(2),
        { children: a } = e
      return (
        n[0] !== a
          ? ((t = (0, s.jsx)("div", {
              className: "flex h-full items-center justify-center gap-3 text-sm text-tertiary",
              children: a,
            })),
            (n[0] = a),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    function k(e) {
      let t,
        n,
        a = (0, i.c)(13),
        { children: l, emptyMessage: r, fillChartHeight: o, hasData: u, status: d } = e
      if (u) {
        let e
        return (
          a[0] !== l || a[1] !== o
            ? ((e = o ? (0, s.jsx)("div", { className: "absolute inset-0", children: l }) : l),
              (a[0] = l),
              (a[1] = o),
              (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      if (d.isLoading) {
        let e
        return (
          a[3] !== d.reduceMotion
            ? ((e = (0, s.jsx)(A, { reduceMotion: d.reduceMotion })), (a[3] = d.reduceMotion), (a[4] = e))
            : (e = a[4]),
          e
        )
      }
      if (d.isError) {
        let e, t, n
        return (
          a[5] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("span", {
                children: (0, s.jsx)(c.A, {
                  id: "settings.usage.billing.chart.error",
                  defaultMessage: "Could not load usage data",
                }),
              })),
              (a[5] = e))
            : (e = a[5]),
          a[6] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, s.jsx)(c.A, { id: "settings.usage.billing.chart.retry", defaultMessage: "Retry" })), (a[6] = t))
            : (t = a[6]),
          a[7] !== d.onRetry
            ? ((n = (0, s.jsxs)(C, {
                children: [
                  e,
                  (0, s.jsx)(m.$, { color: "secondary", size: "toolbar", onClick: d.onRetry, children: t }),
                ],
              })),
              (a[7] = d.onRetry),
              (a[8] = n))
            : (n = a[8]),
          n
        )
      }
      return (
        a[9] !== r
          ? ((t =
              r ??
              (0, s.jsx)(c.A, { id: "settings.usage.billing.chart.empty", defaultMessage: "No usage recorded yet" })),
            (a[9] = r),
            (a[10] = t))
          : (t = a[10]),
        a[11] !== t ? ((n = (0, s.jsx)(C, { children: t })), (a[11] = t), (a[12] = n)) : (n = a[12]),
        n
      )
    }
    function S(e) {
      let t,
        n,
        a,
        r,
        o,
        c = (0, i.c)(12),
        { children: d, reduceMotion: m } = e,
        [g, h] = (0, u.useState)(null)
      c[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (e) => {
            h(e.contentRect.height)
          }),
          (c[0] = t))
        : (t = c[0])
      let p = (0, f.wY)(t),
        x = !m && "transition-[height] duration-relaxed ease-basic motion-reduce:transition-none"
      return (
        c[1] !== x
          ? ((n = (0, l.A)("-mx-2 -mb-1 mt-1 box-content shrink-0 overflow-hidden px-2 py-1", x)),
            (c[1] = x),
            (c[2] = n))
          : (n = c[2]),
        c[3] !== g ? ((a = null == g ? void 0 : { height: g }), (c[3] = g), (c[4] = a)) : (a = c[4]),
        c[5] !== d || c[6] !== p
          ? ((r = (0, s.jsx)("div", { ref: p, children: d })), (c[5] = d), (c[6] = p), (c[7] = r))
          : (r = c[7]),
        c[8] !== n || c[9] !== a || c[10] !== r
          ? ((o = (0, s.jsx)("div", { className: n, style: a, children: r })),
            (c[8] = n),
            (c[9] = a),
            (c[10] = r),
            (c[11] = o))
          : (o = c[11]),
        o
      )
    }
    n.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            n,
            r,
            m,
            h,
            f,
            j,
            C,
            M,
            N,
            E,
            I = (0, i.c)(73),
            {
              actions: T,
              analyticsChart: P,
              balanceHistory: R,
              totalDescription: L,
              activeSeriesKey: U,
              children: O,
              emptyMessage: D,
              dailyLegend: F,
              estimatedSpendUsd: z,
              fillChartHeight: q,
              hasData: $,
              hideTotal: H,
              onChangeSeriesIsolation: B,
              onHoverSeriesChange: G,
              onToggleSeries: W,
              preservePopulatedCardLayout: K,
              consumerAnalytics: X,
              scope: Y,
              hiddenSeriesKeys: V,
              series: Z,
              singleSelection: Q,
              status: J,
              title: ee,
              total: et,
              totalLabel: en,
            } = e,
            es = void 0 !== R && R,
            ei = void 0 !== q && q,
            ea = void 0 !== H && H,
            el = void 0 !== K && K,
            er = void 0 !== X && X,
            eo = void 0 !== Q && Q,
            eu = (0, u.use)(x.Wj)?.scope ?? null,
            ec = (0, u.useRef)(null),
            ed = (0, u.useRef)(null),
            em = (0, u.useRef)(null),
            eg = () => {
              ;((ed.current = null), G?.(em.current))
            },
            eh = er && ei,
            ef = eh && ea && null == ee,
            ep = J.isLoading && !$,
            ex = !!J.isUpdating,
            ey = ep || ex,
            eb = Z.length > 0 || null != W,
            e_ = null != F && !$ && !J.isLoading
          if (
            (null != et || (J.isLoading && J.preserveEmptyLayout)) &&
            !$ &&
            !J.isError &&
            null != D &&
            !el &&
            (!J.isLoading || J.preserveEmptyLayout)
          ) {
            let e,
              t,
              n,
              i,
              a =
                !J.reduceMotion &&
                "transition-[min-height,padding,gap] duration-relaxed ease-basic motion-reduce:transition-none"
            return (
              I[0] !== a
                ? ((e = (0, l.A)("flex min-h-16 flex-col justify-center", a)), (I[0] = a), (I[1] = e))
                : (e = I[1]),
              I[2] !== D || I[3] !== J.isLoading || I[4] !== J.reduceMotion
                ? ((t = J.isLoading ? (0, s.jsx)(A, { compact: !0, reduceMotion: J.reduceMotion }) : D),
                  (I[2] = D),
                  (I[3] = J.isLoading),
                  (I[4] = J.reduceMotion),
                  (I[5] = t))
                : (t = I[5]),
              I[6] !== t
                ? ((n = (0, s.jsx)(g.W, { layout: "settings-row", children: t })), (I[6] = t), (I[7] = n))
                : (n = I[7]),
              I[8] !== n || I[9] !== e
                ? ((i = (0, s.jsx)(p.t, { children: (0, s.jsx)("div", { className: e, children: n }) })),
                  (I[8] = n),
                  (I[9] = e),
                  (I[10] = i))
                : (i = I[10]),
              i
            )
          }
          let ev = null == W ? "span" : "button",
            eA = Z.map(v),
            ej = null == F ? eA : o()(eA, _, "desc"),
            ew =
              null == F
                ? "flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs leading-4 text-secondary"
                : "-mx-2 grid h-25 grid-cols-2 content-start gap-x-6 gap-y-1 overflow-y-auto px-2 @lg:grid-cols-3 pointer-coarse:h-auto pointer-coarse:min-h-25 pointer-coarse:overflow-visible",
            eC = !er && "mt-2",
            ek = !$ && "min-h-4",
            eS = !J.reduceMotion && "transition-opacity duration-relaxed ease-basic motion-reduce:transition-none",
            eM = ex && "opacity-60"
          I[11] !== eS || I[12] !== eM || I[13] !== ew || I[14] !== eC || I[15] !== ek
            ? ((t = (0, l.A)(ew, eC, ek, eS, eM)),
              (I[11] = eS),
              (I[12] = eM),
              (I[13] = ew),
              (I[14] = eC),
              (I[15] = ek),
              (I[16] = t))
            : (t = I[16])
          let eN = null == F ? void 0 : eg,
            eE = ej.map((e) => {
              let t,
                { entry: n, index: i } = e,
                r = Z.length > 1 && !V?.has(n.key) && Z.every((e) => e.key === n.key || V?.has(e.key)),
                o = F?.shares?.get(n.key)
              t =
                null == o
                  ? (0, s.jsx)(c.A, { id: "consumerUsage.legend.unavailableShare", defaultMessage: "-" })
                  : o > 0 && o < 0.001
                    ? (0, s.jsx)(c.A, {
                        id: "consumerUsage.legend.belowPrecision",
                        defaultMessage: "<{threshold}",
                        values: {
                          threshold: (0, s.jsx)(d.Gr, { value: 0.001, style: "percent", maximumFractionDigits: 1 }),
                        },
                      })
                    : (0, s.jsx)(d.Gr, { value: o, style: "percent", maximumFractionDigits: 1 })
              let u = (0, s.jsxs)(
                ev,
                {
                  className: (0, l.A)(
                    null == F
                      ? "inline-flex items-center gap-1"
                      : "-mx-2 flex h-12 min-w-0 items-center gap-2.5 rounded-md px-2 text-start hover:bg-secondary-ghost-hover focus-visible:bg-secondary-ghost-hover",
                    null != W && "cursor-interaction",
                    null != U && U !== n.key && "opacity-40",
                    V?.has(n.key) && "opacity-50",
                  ),
                  "aria-pressed": null == W ? void 0 : !V?.has(n.key) && (!eo || !!V?.size),
                  onClick:
                    null == W
                      ? void 0
                      : (e) => {
                          ;(null == B || 0 === e.detail || e.detail % 2 == 1) &&
                            ((ec.current = r ? n.key : null),
                            W(n.key),
                            eo && null != P && Z.length > 1 && (0, x.zJ)(eu, P, r ? null : n.key))
                        },
                  onDoubleClick:
                    null == B
                      ? void 0
                      : () => {
                          let e = ec.current === n.key ? null : n.key
                          ;(B(e), !eo && null != P && Z.length > 1 && (0, x.zJ)(eu, P, e))
                        },
                  onPointerEnter:
                    null == F
                      ? void 0
                      : (e) => {
                          "touch" !== e.pointerType && ((ed.current = n.key), G?.(n.key))
                        },
                  onPointerLeave: null == F ? void 0 : eg,
                  onPointerCancel: null == F ? void 0 : eg,
                  onFocus:
                    null == F
                      ? void 0
                      : (e) => {
                          e.currentTarget.matches(":focus-visible") && ((em.current = n.key), G?.(n.key))
                        },
                  onBlur:
                    null == F
                      ? void 0
                      : () => {
                          ;((em.current = null), G?.(ed.current))
                        },
                  type: null == W ? void 0 : "button",
                  children: [
                    (0, s.jsx)(b.z, { color: n.color, index: i, variant: null == F ? "dot" : "bar" }),
                    null == F
                      ? n.name
                      : (0, s.jsxs)("span", {
                          className: "flex min-w-0 flex-col",
                          children: [
                            (0, s.jsx)("span", {
                              className: "truncate text-xs leading-normal font-normal text-default",
                              children: n.name,
                            }),
                            (0, s.jsx)("span", {
                              className: "text-lg leading-snug font-medium text-default tabular-nums",
                              children: t,
                            }),
                          ],
                        }),
                    !er && eo && null != n.total
                      ? (0, s.jsx)("span", { children: (0, s.jsx)(d.Gr, { value: n.total }) })
                      : null,
                  ],
                },
                n.key,
              )
              return null != F || (null == n.tooltip && null == B)
                ? u
                : (0, s.jsx)(
                    a.m,
                    {
                      content: (0, s.jsxs)(s.Fragment, {
                        children: [
                          n.tooltip,
                          null != B
                            ? (0, s.jsx)("div", {
                                children: r
                                  ? (0, s.jsx)(c.A, {
                                      id: "settings.usage.billing.chart.legend.showAll",
                                      defaultMessage: "Double-click to show all",
                                    })
                                  : (0, s.jsx)(c.A, {
                                      id: "settings.usage.billing.chart.legend.isolate",
                                      defaultMessage: "Double-click to isolate",
                                    }),
                              })
                            : null,
                        ],
                      }),
                      children: u,
                    },
                    n.key,
                  )
            })
          I[17] !== t || I[18] !== eN || I[19] !== eE
            ? ((n = (0, s.jsx)("div", { className: t, onScroll: eN, children: eE })),
              (I[17] = t),
              (I[18] = eN),
              (I[19] = eE),
              (I[20] = n))
            : (n = I[20])
          let eI = n
          I[21] !== er || I[22] !== eI || I[23] !== J.reduceMotion
            ? ((r = er ? (0, s.jsx)(S, { reduceMotion: J.reduceMotion, children: eI }) : eI),
              (I[21] = er),
              (I[22] = eI),
              (I[23] = J.reduceMotion),
              (I[24] = r))
            : (r = I[24])
          let eT = r,
            eP = es ? "gap-3" : "gap-2",
            eR = ef ? "pt-6" : "pt-3.5",
            eL = !eh && (!er || eb ? "min-h-64" : "min-h-60"),
            eU =
              !J.reduceMotion &&
              "transition-[min-height,padding,gap] duration-relaxed ease-basic motion-reduce:transition-none"
          ;(I[25] !== eP || I[26] !== eR || I[27] !== eL || I[28] !== eU
            ? ((m = (0, l.A)("@container flex flex-col px-4 pb-3 select-none", eP, eR, eL, eU)),
              (I[25] = eP),
              (I[26] = eR),
              (I[27] = eL),
              (I[28] = eU),
              (I[29] = m))
            : (m = I[29]),
            I[30] !== T ||
            I[31] !== es ||
            I[32] !== z ||
            I[33] !== ea ||
            I[34] !== ep ||
            I[35] !== ey ||
            I[36] !== Y ||
            I[37] !== J.reduceMotion ||
            I[38] !== ee ||
            I[39] !== et ||
            I[40] !== L ||
            I[41] !== en
              ? ((h =
                  null != ee || null != T || !ea || null != en || ey
                    ? (0, s.jsxs)("div", {
                        className: (0, l.A)("flex flex-col gap-0", !es && "mb-2"),
                        children: [
                          (0, s.jsxs)("div", {
                            className: "flex flex-wrap items-center justify-between gap-2",
                            children: [
                              (0, s.jsxs)("span", {
                                className: (0, l.A)(
                                  "text-xs leading-4 text-default",
                                  ey && "inline-flex items-center gap-2",
                                ),
                                children: [
                                  (0, s.jsx)("span", {
                                    className: (0, l.A)(
                                      !J.reduceMotion &&
                                        "transition-opacity duration-relaxed ease-basic motion-reduce:transition-none",
                                      ey && "opacity-60",
                                    ),
                                    children: ee,
                                  }),
                                  ey ? (0, s.jsx)(w, { reduceMotion: J.reduceMotion }) : null,
                                ],
                              }),
                              T,
                            ],
                          }),
                          ea && null == en
                            ? null
                            : (0, s.jsxs)("div", {
                                className: (0, l.A)(
                                  "flex items-baseline gap-1",
                                  !J.reduceMotion &&
                                    "transition-opacity duration-relaxed ease-basic motion-reduce:transition-none",
                                  ey && "opacity-60",
                                ),
                                children: [
                                  ep
                                    ? (0, s.jsx)("div", { "aria-hidden": !0, className: "h-8" })
                                    : (0, s.jsx)("span", {
                                        className: "heading-lg font-medium text-default",
                                        children:
                                          en ??
                                          (null == et
                                            ? null
                                            : (0, s.jsx)(d.Gr, {
                                                value: et,
                                                notation: "workspace" === Y ? "compact" : "standard",
                                                maximumFractionDigits: "workspace" === Y && et < 1e3 ? 0 : 1,
                                              })),
                                      }),
                                  null == z
                                    ? null
                                    : (0, s.jsx)("span", {
                                        className: "text-xs leading-4 text-secondary",
                                        children: (0, s.jsx)(y.j, { usd: z }),
                                      }),
                                ],
                              }),
                          null == L
                            ? null
                            : (0, s.jsx)("div", { className: "text-xs leading-4 text-secondary", children: L }),
                        ],
                      })
                    : null),
                (I[30] = T),
                (I[31] = es),
                (I[32] = z),
                (I[33] = ea),
                (I[34] = ep),
                (I[35] = ey),
                (I[36] = Y),
                (I[37] = J.reduceMotion),
                (I[38] = ee),
                (I[39] = et),
                (I[40] = L),
                (I[41] = en),
                (I[42] = h))
              : (h = I[42]))
          let eO = null == F ? "contents" : "relative flex flex-col gap-2",
            eD = er && !e_ && "relative z-10"
          I[43] !== es ||
          I[44] !== eh ||
          I[45] !== ey ||
          I[46] !== ef ||
          I[47] !== W ||
          I[48] !== el ||
          I[49] !== J.reduceMotion ||
          I[50] !== eD
            ? ((f = (0, l.A)(
                eD,
                eh ? (0, l.A)("shrink-0", { "h-48": es, "h-44": !es && ef, "h-36": !es && !ef }) : "flex-1",
                el && null != W ? "min-h-36" : "min-h-24",
                !J.reduceMotion && "transition-opacity duration-relaxed ease-basic motion-reduce:transition-none",
                ey && "opacity-60",
              )),
              (I[43] = es),
              (I[44] = eh),
              (I[45] = ey),
              (I[46] = ef),
              (I[47] = W),
              (I[48] = el),
              (I[49] = J.reduceMotion),
              (I[50] = eD),
              (I[51] = f))
            : (f = I[51])
          let eF = ex || void 0,
            ez = e_ ? "absolute inset-0" : "contents"
          ;(I[52] !== O || I[53] !== D || I[54] !== ei || I[55] !== $ || I[56] !== J
            ? ((j = (0, s.jsx)(k, { emptyMessage: D, fillChartHeight: ei, hasData: $, status: J, children: O })),
              (I[52] = O),
              (I[53] = D),
              (I[54] = ei),
              (I[55] = $),
              (I[56] = J),
              (I[57] = j))
            : (j = I[57]),
            I[58] !== ez || I[59] !== j
              ? ((C = (0, s.jsx)("div", { className: ez, children: j })), (I[58] = ez), (I[59] = j), (I[60] = C))
              : (C = I[60]),
            I[61] !== f || I[62] !== eF || I[63] !== C
              ? ((M = (0, s.jsx)("div", { className: f, "aria-busy": eF, children: C })),
                (I[61] = f),
                (I[62] = eF),
                (I[63] = C),
                (I[64] = M))
              : (M = I[64]))
          let eq = ($ && (!er || Z.length > 0)) || (el && null != W) ? eT : null
          return (
            I[65] !== eO || I[66] !== M || I[67] !== eq
              ? ((N = (0, s.jsxs)("div", { className: eO, children: [M, eq] })),
                (I[65] = eO),
                (I[66] = M),
                (I[67] = eq),
                (I[68] = N))
              : (N = I[68]),
            I[69] !== m || I[70] !== h || I[71] !== N
              ? ((E = (0, s.jsx)(p.t, {
                  contentOverflow: "visible",
                  children: (0, s.jsxs)("div", { className: m, children: [h, N] }),
                })),
                (I[69] = m),
                (I[70] = h),
                (I[71] = N),
                (I[72] = E))
              : (E = I[72]),
            E
          )
        },
        L: A,
      },
    )
  },
  e3HG(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("VsZQ"),
      l = n("Uokk")
    n.d(
      t,
      {},
      {
        j: function (e) {
          let t,
            n,
            r = (0, i.c)(5),
            { usd: o } = e,
            u = (0, a.A)()
          return (
            r[0] !== u || r[1] !== o
              ? ((t = u.formatNumber(o, {
                  style: "currency",
                  currency: "USD",
                  minimumFractionDigits: 2,
                  maximumFractionDigits: o > 0 && o < 0.01 ? 6 : 2,
                })),
                (r[0] = u),
                (r[1] = o),
                (r[2] = t))
              : (t = r[2]),
            r[3] !== t
              ? ((n = (0, s.jsx)(l.A, {
                  id: "settings.usage.billing.estimatedSpend",
                  defaultMessage: "Est. {value}",
                  values: { value: t },
                })),
                (r[3] = t),
                (r[4] = n))
              : (n = r[4]),
            n
          )
        },
      },
    )
  },
  pWo8(e, t, n) {
    var s = n("FUQo"),
      i = n("ZrsF")
    let a = (0, s.EI)("date")
    n.d(
      t,
      {},
      {
        BN: (e, t) => {
          let n = e?.some((e) => "matched" !== e.status || e.prev.x !== e.next.x || e.prev.width !== e.next.width)
          return (
            e?.flatMap((e) => {
              if ("removed" === e.status) return []
              let s = e.next,
                i = "added" === e.status || n ? null : e.prev,
                a = i?.y ?? s.stackedBarStart,
                l = i?.height ?? 0
              return [{ ...s, y: a + (s.y - a) * t, height: l + (s.height - l) * t }]
            }) ?? []
          )
        },
        X2: (e, t) => {
          let n = e?.flatMap((e) => ("added" === e.status ? [] : [e.prev])) ?? []
          return (
            e?.flatMap((e) => {
              if ("removed" === e.status) return []
              let s = e.next,
                i = s.x
              if (null == i || null == s.y || 0 === n.length) return [s]
              let a = n.findIndex((e) => null != e.x && e.x >= i),
                l = -1 === a ? n.length - 1 : a,
                r = n[Math.max(0, l - 1)],
                o = n[l]
              if (null == r.x || null == r.y || null == o.x || null == o.y) return [s]
              let u = o.x === r.x ? o.y : r.y + ((o.y - r.y) * (i - r.x)) / (o.x - r.x)
              return [{ ...s, y: u + (s.y - u) * t }]
            }) ?? []
          )
        },
        YZ: function (e) {
          let t = e.tooltipWidth || 260,
            n = e.tooltipHeight,
            s = e.tooltipVerticalBounds?.top ?? 0,
            i = e.tooltipVerticalBounds?.bottom ?? (0 === e.chartHeight ? 1 / 0 : e.chartHeight),
            a = e.y + 12,
            l = 0 === n || a + n <= i ? a : e.y - n - 12,
            r = Math.max(s, i - n)
          return { x: Math.max(0, Math.min(e.x + 12, e.chartWidth - t)), y: Math.max(s, Math.min(l, r)) }
        },
        Z5: a,
        jn: function ({ data: e, pointer: t, series: n, xScale: s, yScale: i, yInverseScale: a }) {
          if (null == e || 0 === e.length) return []
          let l = e.findIndex((e) => {
            let n = s(e.date, { position: "middle" })
            return null != n && n >= t.x
          })
          l < 0 && (l = e.length - 1)
          let r = e[Math.max(0, l - 1)],
            o = e[l]
          if (null == r || null == o) return []
          let u = s(r.date, { position: "middle" }),
            c = s(o.date, { position: "middle" })
          if (null == u || null == c) return []
          let d = u === c ? 0 : Math.max(0, Math.min(1, (t.x - u) / (c - u)))
          return n.flatMap((e, n) => {
            let s = e.value(r),
              l = e.value(o)
            if (!Number.isFinite(s) || !Number.isFinite(l)) return []
            let u = s + (l - s) * d,
              c = t.curveYBySeries?.[n] ?? i(u)
            if (null == c || !Number.isFinite(c)) return []
            let m = null == t.curveYBySeries ? void 0 : a?.(c),
              g = "number" == typeof m && Number.isFinite(m) ? m : u
            return [{ key: e.key, name: e.name, color: e.color, value: g, y: c }]
          })
        },
        nV: function (e, t, n = !1) {
          let s,
            { relativeX: a, relativeY: l } = (0, i.X)(e),
            r = e.currentTarget.querySelector(".recharts-tooltip-wrapper"),
            o = e.currentTarget.clientWidth,
            u = e.currentTarget.clientHeight,
            c = t || n ? e.currentTarget.getBoundingClientRect() : void 0,
            d = null == c || 0 === o ? 1 : c.width / o || 1,
            m = null == c || 0 === u ? d : c.height / u || 1,
            g = t ? r?.getBoundingClientRect() : void 0
          if (n && null != c) {
            let t = 0,
              n = window.innerHeight
            for (let s = e.currentTarget.parentElement; null != s; s = s.parentElement)
              if ("visible" !== getComputedStyle(s).overflowY) {
                let e = s.getBoundingClientRect()
                ;((t = Math.max(t, e.top)), (n = Math.min(n, e.bottom)))
              }
            s = { top: (t - c.top) / m, bottom: (n - c.top) / m }
          }
          return {
            x: a,
            y: l,
            chartWidth: o,
            chartHeight: u,
            tooltipWidth: null == g ? (r?.offsetWidth ?? 0) : g.width / d,
            tooltipHeight: null == g ? (r?.offsetHeight ?? 0) : g.height / m,
            tooltipVerticalBounds: s,
            curveYBySeries: t
              ? Array.from(
                  e.currentTarget.querySelectorAll(".recharts-line:not(.opacity-0) .recharts-line-curve"),
                  (e) =>
                    (function (e, t) {
                      if ("function" != typeof e.getTotalLength || "function" != typeof e.getPointAtLength) return null
                      try {
                        let n = 0,
                          s = e.getTotalLength()
                        if (!Number.isFinite(s) || 0 === s) return null
                        let i = e.getPointAtLength(n),
                          a = e.getPointAtLength(s)
                        if (t <= i.x) return i.y
                        if (t >= a.x) return a.y
                        for (let i = 0; i < 11; i += 1) {
                          let i = (n + s) / 2
                          e.getPointAtLength(i).x < t ? (n = i) : (s = i)
                        }
                        return e.getPointAtLength((n + s) / 2).y
                      } catch {
                        return null
                      }
                    })(e, a),
                )
              : void 0,
          }
        },
      },
    )
  },
  O28E(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("dpwz"),
      l = n("Z8kP"),
      r = n("tYHS"),
      o = n("DKTj"),
      u = n("pWo8")
    n.d(
      t,
      {},
      {
        G: function (e) {
          let t,
            n,
            a,
            c,
            d,
            m,
            g,
            h,
            f = (0, i.c)(29),
            { data: p, pointer: x, series: y } = e,
            b = (0, l.oM)(),
            _ = (0, l.Ph)(),
            v = (0, l.AD)(),
            A = (0, l.Sg)()
          if (
            null == x ||
            null == b ||
            null == _ ||
            null == v ||
            x.x < b.x ||
            x.x > b.x + b.width ||
            x.y < b.y ||
            x.y > b.y + b.height
          )
            return null
          if (
            f[0] !== p ||
            f[1] !== b.height ||
            f[2] !== b.y ||
            f[3] !== x ||
            f[4] !== y ||
            f[5] !== _ ||
            f[6] !== A ||
            f[7] !== v
          ) {
            let e,
              i = (0, u.jn)({ data: p, pointer: x, series: y, xScale: _, yScale: v, yInverseScale: A })
            ;((t = r.g), (m = o.I.activeDot), (n = "true"), (a = "none"))
            let l = b.y + b.height
            ;(f[14] !== b.y || f[15] !== x.x || f[16] !== l
              ? ((c = (0, s.jsx)("line", { x1: x.x, x2: x.x, y1: b.y, y2: l, stroke: "var(--color-border-strong)" })),
                (f[14] = b.y),
                (f[15] = x.x),
                (f[16] = l),
                (f[17] = c))
              : (c = f[17]),
              f[18] !== x.x
                ? ((e = (e) =>
                    (0, s.jsx)(
                      "circle",
                      { cx: x.x, cy: e.y, fill: e.color, r: 4, stroke: "var(--color-surface)", strokeWidth: 2 },
                      e.key,
                    )),
                  (f[18] = x.x),
                  (f[19] = e))
                : (e = f[19]),
              (d = i.map(e)),
              (f[0] = p),
              (f[1] = b.height),
              (f[2] = b.y),
              (f[3] = x),
              (f[4] = y),
              (f[5] = _),
              (f[6] = A),
              (f[7] = v),
              (f[8] = t),
              (f[9] = n),
              (f[10] = a),
              (f[11] = c),
              (f[12] = d),
              (f[13] = m))
          } else ((t = f[8]), (n = f[9]), (a = f[10]), (c = f[11]), (d = f[12]), (m = f[13]))
          return (
            f[20] !== n || f[21] !== a || f[22] !== c || f[23] !== d
              ? ((g = (0, s.jsxs)("g", { "aria-hidden": n, pointerEvents: a, children: [c, d] })),
                (f[20] = n),
                (f[21] = a),
                (f[22] = c),
                (f[23] = d),
                (f[24] = g))
              : (g = f[24]),
            f[25] !== t || f[26] !== m || f[27] !== g
              ? ((h = (0, s.jsx)(t, { zIndex: m, children: g })), (f[25] = t), (f[26] = m), (f[27] = g), (f[28] = h))
              : (h = f[28]),
            h
          )
        },
        H: function (e) {
          let t,
            n,
            l,
            r,
            o = (0, i.c)(17),
            {
              children: u,
              isTooltipDismissed: c,
              onResetHover: d,
              onTooltipDismissedChange: m,
              consumerAnalytics: g,
              scope: h,
            } = e,
            f = void 0 !== g && g
          o[0] !== c || o[1] !== m ? ((t = c ? () => m(!1) : void 0), (o[0] = c), (o[1] = m), (o[2] = t)) : (t = o[2])
          let p = t
          o[3] !== d || o[4] !== m || o[5] !== h
            ? ((n =
                "workspace" === h
                  ? void 0
                  : () => {
                      ;(m(!0), d())
                    }),
              (o[3] = d),
              (o[4] = m),
              (o[5] = h),
              (o[6] = n))
            : (n = o[6])
          let x = n
          return (
            o[7] !== f || o[8] !== d || o[9] !== m || o[10] !== p
              ? ((l = f
                  ? (e) => {
                      if ("Escape" === e.key) {
                        let t = e.currentTarget.querySelector(".recharts-tooltip-wrapper")
                        t?.querySelector('[role="status"]') != null &&
                          "visible" === getComputedStyle(t).visibility &&
                          (e.stopPropagation(), m(!0), d())
                      } else p?.()
                    }
                  : p),
                (o[7] = f),
                (o[8] = d),
                (o[9] = m),
                (o[10] = p),
                (o[11] = l))
              : (l = o[11]),
            o[12] !== u || o[13] !== x || o[14] !== p || o[15] !== l
              ? ((r = (0, s.jsx)(a.u, {
                  width: "100%",
                  height: "100%",
                  minHeight: 144,
                  onFocusCapture: p,
                  onKeyDownCapture: l,
                  onMouseLeave: x,
                  onMouseMoveCapture: p,
                  onWheelCapture: x,
                  children: u,
                })),
                (o[12] = u),
                (o[13] = x),
                (o[14] = p),
                (o[15] = l),
                (o[16] = r))
              : (r = o[16]),
            r
          )
        },
      },
    )
  },
  Cbpy(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("o6lh")
    n.d(
      t,
      {},
      {
        z: function (e) {
          let t,
            n = (0, i.c)(4),
            { color: l, index: r, variant: o } = e,
            u = l ?? a.Kj[r % a.Kj.length]
          if ("bar" === (void 0 === o ? "dot" : o)) {
            let e
            return (
              n[0] !== u
                ? ((e = (0, s.jsx)("svg", {
                    "aria-hidden": "true",
                    className: "h-10 w-1 shrink-0",
                    viewBox: "0 0 4 40",
                    children: (0, s.jsx)("rect", { width: 4, height: 40, rx: 2, fill: u }),
                  })),
                  (n[0] = u),
                  (n[1] = e))
                : (e = n[1]),
              e
            )
          }
          return (
            n[2] !== u
              ? ((t = (0, s.jsx)("svg", {
                  "aria-hidden": "true",
                  className: "size-2.5 shrink-0",
                  viewBox: "0 0 10 10",
                  children: (0, s.jsx)("circle", { cx: 5, cy: 5, fill: u, r: 5 }),
                })),
                (n[2] = u),
                (n[3] = t))
              : (t = n[3]),
            t
          )
        },
      },
    )
  },
  qF12(e, t, n) {
    var s = n("o6lh")
    n.d(
      t,
      {},
      {
        AS: function (e) {
          return [...s.Kj.slice(3), ...s.Kj.slice(0, 3)].find((t) => !e.some((e) => e.color === t)) ?? s.Kj[3]
        },
        Ft: function (e, t) {
          return null != e && t.some(({ key: t }) => e.has(t)) && t.some(({ key: t }) => !e.has(t)) ? e : null
        },
        Ib: [4, 4, 0, 0],
        OP: function (e, t, n, s) {
          let i = new Set(e === s ? e : [...(e ?? []), ...[...(s ?? [])].filter((e) => !n.some((t) => t.key === e))])
          return i.has(t) ? (i.delete(t), i) : n.some((e) => e.key !== t && !i.has(e.key)) ? (i.add(t), i) : (e ?? i)
        },
        bG: "__other_usage_series__",
        cc: function (e) {
          let t = e.indexOf(": ")
          if (-1 === t) return e
          let n = e.slice(0, t),
            s = e.slice(t + 2),
            i = `${n} `
          return (s.startsWith(i) && s.slice(i.length)) || s
        },
        vD: function (e, t, n) {
          let s = new Set([...(n ?? []), ...t.map((e) => e.key)])
          return (s.delete(e), s)
        },
      },
    )
  },
  BhIm(e, t, n) {
    n.d(
      t,
      {},
      {
        W: function (e, t, n = !1) {
          let s = Math.abs(e)
          return t.formatNumber(e, {
            style: "currency",
            currency: "USD",
            notation: n ? "compact" : "standard",
            minimumFractionDigits: n && s >= 1e3 ? 0 : 2,
            maximumFractionDigits: 2,
            maximumSignificantDigits: s > 0 && s < 0.01 ? 3 : void 0,
          })
        },
      },
    )
  },
  NiHA(e, t, n) {
    n.d(t, { UsageSettingsPage: () => nN })
    var s = n("alUj"),
      i = n("niyd"),
      a = n("on57"),
      l = n("AApV"),
      r = n("To5n"),
      o = n("uXTt"),
      u = n("WXto"),
      c = n("v4LA"),
      d = n("odCE"),
      m = n("UR81"),
      g = n("QIEU"),
      h = n("Yy67")
    let f = "oai/siwc-credit-referral"
    function p(e) {
      return (window.addEventListener(f, e), () => window.removeEventListener(f, e))
    }
    function x() {
      try {
        let [e, t = "", n] = (sessionStorage.getItem(f) ?? "").split(":")
        if (void 0 === n && Number(e) > Date.now() && /^[A-Za-z0-9_-]{1,255}$/.test(t))
          return { expiresAt: e, appId: t }
      } catch {}
    }
    var y = n("RqCy")
    let b = (0, n("xvF4").a)({
      name: "gauge-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 1.25, y: 2.25, width: 21.503906, height: 18.326416 },
        visualBounds: { x: 1.25, y: 2.25, width: 21.503906, height: 18.326416 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.25, y: 2.25, width: 21.503906, height: 18.326416 },
        center: { x: 12.001953, y: 11.413208 },
        insets: { top: 2.25, right: 1.246094, bottom: 3.423584, left: 1.25 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 12.001953, y: 11.413208 },
          foreground: { x: 12.001953, y: 11.413208 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12 2.25c1.125 0 2.2125 0.16875 3.24375 0.4875 0.39375 0.13125 0.61875 0.5625 0.4875 0.95625-0.13125 0.39375-0.54375 0.6-0.9375 0.4875-0.88125-0.28125-1.81875-0.43125-2.79375-0.43125-5.1 0-9.24375 4.14375-9.24375 9.24375 0 2.45625 0.9375 4.66875 2.475 6.31875 0.28125 0.3 0.28125 0.7875-0.0375 1.06875-0.3 0.28125-0.76875 0.2625-1.05-0.0375-1.8-1.93125-2.8875-4.5-2.8875-7.35 0-5.925 4.8-10.74375 10.74375-10.74375z" fill="currentColor"/> <path d="M21.3375 9.3375c0.39375-0.1125 0.825 0.1125 0.9375 0.50625 0.31875 0.99375 0.4875 2.0625 0.4875 3.15 0 2.85-1.10625 5.41875-2.90625 7.35-0.28125 0.3-0.75 0.31875-1.05 0.0375-0.3-0.28125-0.31875-0.76875-0.0375-1.06875 1.5375-1.65 2.49375-3.8625 2.49375-6.31875 0-0.9375-0.15-1.85625-0.4125-2.71875-0.13125-0.39375 0.09375-0.80625 0.4875-0.9375z" fill="currentColor"/> <path d="M17.83125 6.15c0.28125-0.3 0.76875-0.3 1.05 0 0.3 0.3 0.3 0.76875 0 1.06875l-4.275 4.275c0.2625 0.43125 0.4125 0.95625 0.4125 1.5 0 1.66875-1.35 3.0375-3.01875 3.0375-1.66875 0-3.01875-1.36875-3.01875-3.0375 0-1.66875 1.35-3.01875 3.01875-3.01875 0.58125 0 1.10625 0.16875 1.55625 0.43125l4.275-4.25625zM12 11.475c-0.84375 0-1.51875 0.69375-1.51875 1.51875 0 0.84375 0.675 1.5375 1.51875 1.5375 0.84375 0 1.51875-0.69375 1.51875-1.5375 0-0.825-0.675-1.51875-1.51875-1.51875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var _ = n("fo2r"),
      v = n("PGrW"),
      A = n("Uokk"),
      j = n("h6fL"),
      w = n("ygO2"),
      C = n("HOLv"),
      k = n("smwl"),
      S = n("Qj3r")
    n("vV6o")
    var M = n("i85S"),
      N = n("pdRU"),
      E = n("gPv1"),
      I = n("T1PX"),
      T = n("BSnr"),
      P = n("AWNZ"),
      R = n("ZEx5"),
      L = n("hZax"),
      U = n("rivV"),
      O = n("x7EU"),
      D = n("WnfS"),
      F = n("uSFS"),
      z = n("VsZQ"),
      q = n("Ot7V"),
      $ = n("QpGz"),
      H = n("LjYy"),
      B = n("laUo"),
      G = n("PXhB"),
      W = n("H5SE")
    function K(e) {
      let t,
        n,
        a,
        l,
        r,
        o,
        u,
        c,
        d,
        m,
        g,
        h,
        f = (0, i.c)(30),
        { plan: p } = e,
        x = (0, z.A)()
      f[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { logExposure: !0 }), (f[0] = t)) : (t = f[0])
      let y = (0, $.q)(t),
        b = (0, W.j)(),
        _ = (0, B.m6)(p),
        v = null != _
      f[1] !== v ? ((n = { enabled: v }), (f[1] = v), (f[2] = n)) : (n = f[2])
      let { data: j } = (0, k.zw)(n)
      if (null == _) return null
      let C =
          null != j
            ? (0, G.m)({
                intl: x,
                amount: j.monthlyAmounts[_.pricePlan] ?? null,
                currencyCode: j.currencyCode,
                minorUnitExponent: j.minorUnitExponent,
              })
            : null,
        S = T.X
      ;(f[3] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)(A.A, { id: "settings.usage.plan.title", defaultMessage: "Your plan" })), (f[3] = a))
        : (a = f[3]),
        f[4] !== p
          ? ((l = (0, s.jsx)(T.X.Header, { title: a, subtitle: (0, s.jsx)(X, { plan: p }) })), (f[4] = p), (f[5] = l))
          : (l = f[5]))
      let M = T.X,
        N = R.t,
        E = P.ic,
        I = (function (e) {
          switch (e) {
            case H.x.FREE:
              return (0, s.jsx)(A.A, { id: "settings.usage.plan.free", defaultMessage: "ChatGPT Free" })
            case H.x.GO:
              return (0, s.jsx)(A.A, { id: "settings.usage.plan.go", defaultMessage: "ChatGPT Go" })
            case H.x.PLUS:
              return (0, s.jsx)(A.A, { id: "settings.usage.plan.plus", defaultMessage: "ChatGPT Plus" })
            case H.x.PROLITE:
            case H.x.PRO:
            case H.x.PROMAX:
              return (0, s.jsx)(A.A, {
                id: "settings.usage.plan.pro.numberedTiers",
                defaultMessage: "ChatGPT {plan, select, prolite {Pro 100} pro {Pro 200} promax {Pro 500} other {Pro}}",
                values: { plan: e },
              })
          }
        })(_.pricePlan)
      return (
        f[6] !== C
          ? ((r =
              null != C
                ? (0, s.jsx)(A.A, {
                    id: "settings.usage.plan.monthlyPrice",
                    defaultMessage: "{price} / month",
                    values: { price: C },
                  })
                : null),
            (f[6] = C),
            (f[7] = r))
          : (r = f[7]),
        f[8] !== y || f[9] !== b || f[10] !== _.pricePlan
          ? ((o = (e) => {
              b({ currentPlan: _.pricePlan, event: e, getPricingUrl: y, source: "usage_settings_plan_row" })
            }),
            (f[8] = y),
            (f[9] = b),
            (f[10] = _.pricePlan),
            (f[11] = o))
          : (o = f[11]),
        f[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(A.A, { id: "settings.usage.plan.view", defaultMessage: "View plans" })), (f[12] = u))
          : (u = f[12]),
        f[13] !== o
          ? ((c = (0, s.jsx)(w.$, { color: "secondary", size: "toolbar", onClick: o, children: u })),
            (f[13] = o),
            (f[14] = c))
          : (c = f[14]),
        f[15] !== E || f[16] !== c || f[17] !== I || f[18] !== r
          ? ((d = (0, s.jsx)(E, { className: "gap-6", label: I, description: r, control: c })),
            (f[15] = E),
            (f[16] = c),
            (f[17] = I),
            (f[18] = r),
            (f[19] = d))
          : (d = f[19]),
        f[20] !== N || f[21] !== d
          ? ((m = (0, s.jsx)(N, { children: d })), (f[20] = N), (f[21] = d), (f[22] = m))
          : (m = f[22]),
        f[23] !== m || f[24] !== M.Content
          ? ((g = (0, s.jsx)(M.Content, { children: m })), (f[23] = m), (f[24] = M.Content), (f[25] = g))
          : (g = f[25]),
        f[26] !== S || f[27] !== g || f[28] !== l
          ? ((h = (0, s.jsxs)(S, { children: [l, g] })), (f[26] = S), (f[27] = g), (f[28] = l), (f[29] = h))
          : (h = f[29]),
        h
      )
    }
    function X(e) {
      let t,
        n,
        a,
        l = (0, i.c)(12),
        { plan: r } = e
      ;(l[0] !== r ? ((t = (0, B.gx)(r)), (l[0] = r), (l[1] = t)) : (t = l[1]),
        l[2] !== t ? ((n = { enabled: t }), (l[2] = t), (l[3] = n)) : (n = l[3]))
      let { data: o } = (0, k.TG)(n)
      if (!(0, B.gx)(r)) return null
      let u = (0, B.q8)(o),
        c = "ios" === u ? B.R0 : "android" === u ? B.PI : B.oK
      l[4] !== c
        ? ((a = (e) =>
            (0, s.jsx)("a", {
              className: "cursor-interaction text-link-primary!",
              href: c,
              target: "_blank",
              rel: "noreferrer",
              onClick: (e) => {
                ;(0, q.PQ)({ event: e, href: c, initiator: "open_in_browser_bridge" })
              },
              children: e,
            })),
          (l[4] = c),
          (l[5] = a))
        : (a = l[5])
      let d = a
      switch (u) {
        case null: {
          let e
          return (
            l[6] !== d
              ? ((e = (0, s.jsx)(A.A, {
                  id: "settings.usage.plan.manageOnWebDescription",
                  defaultMessage:
                    "Your subscription is managed through ChatGPT. Go to <cancel>Settings > Billing on Web</cancel> to manage or cancel your plan",
                  values: { cancel: d },
                })),
                (l[6] = d),
                (l[7] = e))
              : (e = l[7]),
            e
          )
        }
        case "ios": {
          let e
          return (
            l[8] !== d
              ? ((e = (0, s.jsx)(A.A, {
                  id: "settings.usage.cancelPlan.appleDescription",
                  defaultMessage:
                    "Your subscription is managed through your Apple account. You'll need to <cancel>cancel via iOS</cancel>",
                  values: { cancel: d },
                })),
                (l[8] = d),
                (l[9] = e))
              : (e = l[9]),
            e
          )
        }
        case "android": {
          let e
          return (
            l[10] !== d
              ? ((e = (0, s.jsx)(A.A, {
                  id: "settings.usage.cancelPlan.googlePlayDescription",
                  defaultMessage:
                    "Your subscription is managed through your Google Play account. You'll need to <cancel>cancel via Android</cancel>",
                  values: { cancel: d },
                })),
                (l[10] = d),
                (l[11] = e))
              : (e = l[11]),
            e
          )
        }
      }
    }
    var Y = n("N1y6"),
      V = n("V6y6"),
      Z = n("wBBm"),
      Q = n("H5Qk"),
      J = n("SPnB"),
      ee = n("TjgH"),
      et = n("MrQ5"),
      en = n("SGsN"),
      es = n("F0xz"),
      ei = n("aTHy"),
      ea = n("OWtl"),
      el = n("SJoA"),
      er = n("I7Ou"),
      eo = n("QyE3"),
      eu = n("SOLA"),
      ec = n("rvFo"),
      ed = n("kK7d")
    let em = (0, Q.YK)({ save: { id: "settings.usage.subscriptionSharing.apps.save", defaultMessage: "Save" } })
    function eg(e) {
      return e.allowed_usage_percent > 0 && e.windows?.some((e) => 0 === e.remaining_percent) === !0
    }
    let eh = (0, Q.YK)({
      limitsUpdated: {
        id: "settings.usage.subscriptionSharing.apps.limitsUpdated",
        defaultMessage: "App limits updated",
      },
      limitsUpdateError: {
        id: "settings.usage.subscriptionSharing.apps.limitsUpdateError",
        defaultMessage: "Couldn't update app limits. Please try again",
      },
    })
    var ef = n("g2p6"),
      ep = n("pO0d"),
      ex = n("p1QF")
    let ey = (0, Q.YK)({
      enabled: {
        id: "settings.usage.subscriptionSharing.credits.enabled",
        defaultMessage: "Credit use for other apps turned on",
      },
      disabled: {
        id: "settings.usage.subscriptionSharing.credits.disabled",
        defaultMessage: "Credit use for other apps turned off",
      },
      updateError: {
        id: "settings.usage.subscriptionSharing.credits.updateError",
        defaultMessage: "Couldn\u2019t update credit preference",
      },
    })
    function eb() {
      let e,
        t,
        n,
        a,
        l,
        r,
        o = (0, i.c)(29),
        u = (0, _.gh)(ea.u),
        c = (0, z.A)(),
        { accountId: d, userId: m } = (0, j.As)(),
        g = (0, V.jE)(),
        { data: h, isError: f, isFetching: p, refetch: x } = (0, _.Ul)(ef.s6)
      ;(o[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((e = ["set-chatpass-credit-preference"]), (o[0] = e))
        : (e = o[0]),
        o[1] !== u ? ((t = (e) => (0, ef.b$)(u, e)), (o[1] = u), (o[2] = t)) : (t = o[2]),
        o[3] !== d || o[4] !== c || o[5] !== g || o[6] !== u || o[7] !== m
          ? ((n = (e, t) => {
              let n = ["usage-settings", "chatpass-apps", d, m]
              ;(g.setQueryData(n, e_),
                g.invalidateQueries({ queryKey: n }),
                u.get(en.Id).success(c.formatMessage(t ? ey.enabled : ey.disabled)))
            }),
            (o[3] = d),
            (o[4] = c),
            (o[5] = g),
            (o[6] = u),
            (o[7] = m),
            (o[8] = n))
          : (n = o[8]),
        o[9] !== c || o[10] !== u
          ? ((a = () => {
              u.get(en.Id).danger(c.formatMessage(ey.updateError), {
                errorAnalytics: { toastId: "settings.usage.subscriptionSharing.credits.updateError" },
              })
            }),
            (o[9] = c),
            (o[10] = u),
            (o[11] = a))
          : (a = o[11]),
        o[12] !== t || o[13] !== n || o[14] !== a
          ? ((l = { mutationKey: e, mutationFn: t, onSuccess: n, onError: a }),
            (o[12] = t),
            (o[13] = n),
            (o[14] = a),
            (o[15] = l))
          : (l = o[15]))
      let { isPending: y, mutate: b } = (0, Z.n)(l)
      if (f && null == h) {
        let e, t, n, i
        return (
          o[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)("span", {
                role: "alert",
                children: (0, s.jsx)(A.A, {
                  id: "settings.usage.subscriptionSharing.credits.loadError",
                  defaultMessage: "Couldn\u2019t load credit preference",
                }),
              })),
              (o[16] = e))
            : (e = o[16]),
          o[17] !== x ? ((t = () => void x()), (o[17] = x), (o[18] = t)) : (t = o[18]),
          o[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, s.jsx)(A.A, { id: "common.retry", defaultMessage: "Retry" })), (o[19] = n))
            : (n = o[19]),
          o[20] !== p || o[21] !== t
            ? ((i = (0, s.jsx)(P.ic, {
                label: e,
                control: (0, s.jsx)(w.$, { color: "secondary", loading: p, size: "toolbar", onClick: t, children: n }),
              })),
              (o[20] = p),
              (o[21] = t),
              (o[22] = i))
            : (i = o[22]),
          i
        )
      }
      if (null == h) {
        let e
        return (
          o[23] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(er.u, {
                children: (0, s.jsx)(A.A, {
                  id: "settings.usage.subscriptionSharing.credits.loading",
                  defaultMessage: "Loading credit preference\u2026",
                }),
              })),
              (o[23] = e))
            : (e = o[23]),
          e
        )
      }
      return (
        o[24] !== c || o[25] !== y || o[26] !== b || o[27] !== h.canConsumePersonalCreditsChatPass
          ? ((r = (0, s.jsx)(ep.GC, {
              entry: ex.qF,
              control: (e) => {
                let { "aria-describedby": t } = e
                return (0, s.jsx)(es.l, {
                  "aria-describedby": t,
                  ariaLabel: c.formatMessage({
                    id: "settings.usage.credit.chatpass.ariaLabel",
                    defaultMessage: "Allow other apps to use credits after reaching your usage limit",
                  }),
                  checked: h.canConsumePersonalCreditsChatPass,
                  disabled: y,
                  onChange: (e) => b(e),
                })
              },
            })),
            (o[24] = c),
            (o[25] = y),
            (o[26] = b),
            (o[27] = h.canConsumePersonalCreditsChatPass),
            (o[28] = r))
          : (r = o[28]),
        r
      )
    }
    function e_(e) {
      return null == e ? e : { ...e, items: e.items.map(ev) }
    }
    function ev(e) {
      return { ...e, credits_enabled: null }
    }
    let eA = ""
    function ej() {
      return eA
    }
    let ew = "siwc-return-reminder-changed"
    function eC(e) {
      return (window.addEventListener(ew, e), () => window.removeEventListener(ew, e))
    }
    function ek({ accountId: e, userId: t }) {
      return "oai/siwc-return-reminder:" + JSON.stringify([e, t])
    }
    function eS({ referral: e }) {
      return JSON.stringify([e.appId, e.expiresAt])
    }
    let eM = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
      eN = () => x()?.appId ?? "",
      eE = () => x()?.expiresAt ?? ""
    function eI(e) {
      var t
      let n,
        a,
        r,
        o,
        u,
        c,
        d,
        m,
        g,
        h,
        f,
        x,
        y,
        b,
        v,
        C,
        k,
        M,
        N,
        I,
        L,
        U,
        O,
        D,
        F,
        q,
        $,
        H,
        B,
        G,
        W = (0, i.c)(121),
        { isPolling: K, showCreditPreference: X } = e,
        Q = (0, _.gh)(ea.u),
        ee = (0, z.A)(),
        et = (0, l.useSyncExternalStore)(p, eE, eR),
        es = (0, _.Ul)(J.MS),
        { data: ei } = (0, _.Ul)(E.Ix)
      W[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = { mutationKey: ["set-chatpass-credit-preference"] }), (W[0] = n))
        : (n = W[0])
      let el = (0, Y.l)(n),
        eo = (0, l.useSyncExternalStore)(p, eN, eP),
        { accountId: ef, userId: ep } = (0, j.As)(),
        ey = (0, V.jE)()
      W[1] !== ef || W[2] !== ep
        ? ((a = ["usage-settings", "chatpass-apps", ef, ep]), (W[1] = ef), (W[2] = ep), (W[3] = a))
        : (a = W[3])
      let e_ = a
      W[4] === Symbol.for("react.memo_cache_sentinel") ? ((r = {}), (W[4] = r)) : (r = W[4])
      let [ev, eM] = (0, l.useState)(r)
      ;(W[5] !== ef || W[6] !== ep
        ? ((o = (0, ex.Bd)({ accountId: ef, userId: ep })), (W[5] = ef), (W[6] = ep), (W[7] = o))
        : (o = W[7]),
        W[8] !== K
          ? ((u = (e) => !!K && ("success" !== e.state.status || null != e.state.data) && ec.D.ONE_MINUTE),
            (W[8] = K),
            (W[9] = u))
          : (u = W[9]),
        W[10] !== K || W[11] !== o || W[12] !== u
          ? ((c = { ...o, staleTime: ec.D.ONE_MINUTE, refetchInterval: u, refetchOnWindowFocus: K }),
            (W[10] = K),
            (W[11] = o),
            (W[12] = u),
            (W[13] = c))
          : (c = W[13]))
      let { data: eI, isError: eU, isFetching: eO, isSuccess: eD, refetch: eF } = (0, S.I)(c)
      ;(W[14] !== ey || W[15] !== e_
        ? ((d = () => ey.cancelQueries({ queryKey: e_ })), (W[14] = ey), (W[15] = e_), (W[16] = d))
        : (d = W[16]),
        W[17] !== ef
          ? ((m = (e) =>
              ed.CodexRequest.safePut("/wham/usage/chatpass/limits", {
                additionalHeaders: null == ef ? void 0 : { "ChatGPT-Account-ID": ef },
                expectedErrorStatuses: [400, 401, 403, 404, 503],
                requestBody: { global_percentage: 100, per_app_percentage: e },
              })),
            (W[17] = ef),
            (W[18] = m))
          : (m = W[18]),
        W[19] !== ey || W[20] !== e_ || W[21] !== Q
          ? ((g = async (e) => {
              ;(await ey.cancelQueries({ queryKey: e_ }),
                ey.setQueryData(e_, (t) =>
                  null == t
                    ? t
                    : {
                        ...t,
                        items: t.items.map((t) => ({
                          ...t,
                          allowed_usage_percent: e.per_app_percentage?.[t.id] ?? 100,
                          plan_available: null,
                          credits_enabled: null,
                        })),
                      },
                ),
                Q.get(en.Id).success((0, s.jsx)(A.A, { ...eh.limitsUpdated })),
                eM({}),
                ey.invalidateQueries({ queryKey: e_ }))
            }),
            (W[19] = ey),
            (W[20] = e_),
            (W[21] = Q),
            (W[22] = g))
          : (g = W[22]),
        W[23] !== Q
          ? ((h = () => {
              Q.get(en.Id).danger((0, s.jsx)(A.A, { ...eh.limitsUpdateError }), {
                errorAnalytics: { toastId: "chatpassAppLimits.onError.limitUpdateError" },
              })
            }),
            (W[23] = Q),
            (W[24] = h))
          : (h = W[24]),
        W[25] !== h || W[26] !== d || W[27] !== m || W[28] !== g
          ? ((f = { onMutate: d, mutationFn: m, onSuccess: g, onError: h }),
            (W[25] = h),
            (W[26] = d),
            (W[27] = m),
            (W[28] = g),
            (W[29] = f))
          : (f = W[29]))
      let { isPending: ez, mutate: eq } = (0, Z.n)(f)
      W[30] !== eI?.items || W[31] !== eI?.items.some || W[32] !== ev
        ? ((x =
            eI?.items.some((e) => {
              let t = ev[e.id]
              return null != t && t !== e.allowed_usage_percent
            }) ?? !1),
          (W[30] = eI?.items),
          (W[31] = eI?.items.some),
          (W[32] = ev),
          (W[33] = x))
        : (x = W[33])
      let e$ = x
      ;((0, eu.iv)("usage.chatpass-app-limits", e$),
        W[34] !== eI?.items || W[35] !== eI?.items.find || W[36] !== eo
          ? ((y = eI?.items.find((e) => e.id === eo)),
            (W[34] = eI?.items),
            (W[35] = eI?.items.find),
            (W[36] = eo),
            (W[37] = y))
          : (y = W[37]))
      let eH = y,
        eB = ei?.user_id === ep && (ei?.account_id === ef || (es && ei?.account_id === "")) && ei?.credits != null,
        eG =
          eB &&
          (ei.credits?.has_credits === !0 || ei.credits?.unlimited === !0) &&
          !ei.spend_control?.reached &&
          !ei.credits?.overage_limit_reached,
        eW = eH?.credits_enabled === !0 && eG
      W[38] !== eW || W[39] !== el || W[40] !== eB || W[41] !== eU || W[42] !== eO || W[43] !== ez || W[44] !== eH
        ? (!eH ||
            0 !== el ||
            ez ||
            eO ||
            eU ||
            (eW || !0 === eH.plan_available
              ? (b = !1)
              : !1 === eH.plan_available &&
                (!1 === eH.credits_enabled || (!0 === eH.credits_enabled && eB)) &&
                (b = !0)),
          (W[38] = eW),
          (W[39] = el),
          (W[40] = eB),
          (W[41] = eU),
          (W[42] = eO),
          (W[43] = ez),
          (W[44] = eH),
          (W[45] = b))
        : (b = W[45])
      let eK =
        (0, l.useSyncExternalStore)(eC, ej, eT) ===
        ek((t = { accountId: ef ?? "", userId: ep ?? "", referral: { appId: eo, expiresAt: et } })) + eS(t) + ":shown"
      if (
        (W[46] !== ef ||
        W[47] !== b ||
        W[48] !== ee ||
        W[49] !== et ||
        W[50] !== eH ||
        W[51] !== eo ||
        W[52] !== Q ||
        W[53] !== ep
          ? ((v = () => {
              ef &&
                ep &&
                eH &&
                void 0 !== b &&
                (function (e) {
                  if (!e.referral.appId || Number(e.referral.expiresAt) <= Date.now()) return !1
                  try {
                    let t = ek(e),
                      n = eS(e),
                      s = sessionStorage.getItem(t),
                      i = s
                    ;(e.blocked && s !== n + ":shown" ? (i = n) : e.blocked || s !== n || (i = n + ":shown"),
                      s !== i && null != i && sessionStorage.setItem(t, i))
                    let a = t + i
                    return (eA !== a && ((eA = a), window.dispatchEvent(new Event(ew))), !e.blocked && s === n)
                  } catch {
                    return !1
                  }
                })({ accountId: ef, userId: ep, referral: { appId: eo, expiresAt: et }, blocked: b }) &&
                Q.get(en.Id).success(
                  ee.formatMessage(
                    {
                      id: "siwcCredits.returnToSource",
                      defaultMessage: "You can close this tab and return to {appName}.",
                    },
                    { appName: eH.name },
                  ),
                  { duration: 10, hasCloseButton: !0, position: "top-right" },
                )
            }),
            (W[46] = ef),
            (W[47] = b),
            (W[48] = ee),
            (W[49] = et),
            (W[50] = eH),
            (W[51] = eo),
            (W[52] = Q),
            (W[53] = ep),
            (W[54] = v))
          : (v = W[54]),
        W[55] !== ef ||
        W[56] !== b ||
        W[57] !== ee ||
        W[58] !== et ||
        W[59] !== eH ||
        W[60] !== eo ||
        W[61] !== Q ||
        W[62] !== ep
          ? ((C = [ef, ep, eH, eo, et, b, Q, ee]),
            (W[55] = ef),
            (W[56] = b),
            (W[57] = ee),
            (W[58] = et),
            (W[59] = eH),
            (W[60] = eo),
            (W[61] = Q),
            (W[62] = ep),
            (W[63] = C))
          : (C = W[63]),
        (0, l.useEffect)(v, C),
        W[64] !== b ||
          W[65] !== eW ||
          W[66] !== eI ||
          W[67] !== ev ||
          W[68] !== e$ ||
          W[69] !== ez ||
          W[70] !== es ||
          W[71] !== eD ||
          W[72] !== eq ||
          W[73] !== eK ||
          W[74] !== eH ||
          W[75] !== eo)
      ) {
        D = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            t,
            n,
            i = eI?.items.toSorted((e, t) => Number(t.id === eH?.id) - Number(e.id === eH?.id))
          if ((eD && null == eI) || eI?.items.length === 0) {
            D = null
            break e
          }
          ;((N = T.X),
            W[84] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, s.jsx)(A.A, {
                  id: "settings.usage.subscriptionSharing.title",
                  defaultMessage: "Connected App Limits",
                })),
                (t = (0, s.jsx)(A.A, {
                  id: "settings.usage.subscriptionSharing.description",
                  defaultMessage: "Set limits for each app\u2019s use of your ChatGPT plan and credits.",
                })),
                (W[84] = e),
                (W[85] = t))
              : ((e = W[84]), (t = W[85])),
            W[86] !== eI || W[87] !== ev || W[88] !== e$ || W[89] !== ez || W[90] !== es || W[91] !== eq
              ? ((n =
                  es && null != eI
                    ? (0, s.jsx)(w.$, {
                        color: e$ ? "primary" : "secondary",
                        size: "toolbar",
                        disabled: !e$ || ez,
                        loading: ez,
                        onClick: () => {
                          e$ &&
                            !ez &&
                            eq(Object.fromEntries(eI.items.map((e) => [e.id, ev[e.id] ?? e.allowed_usage_percent])))
                        },
                        children: (0, s.jsx)(A.A, { ...em.save }),
                      })
                    : null),
                (W[86] = eI),
                (W[87] = ev),
                (W[88] = e$),
                (W[89] = ez),
                (W[90] = es),
                (W[91] = eq),
                (W[92] = n))
              : (n = W[92]),
            W[93] !== n
              ? ((O = (0, s.jsx)(T.X.Header, {
                  className: "select-none",
                  size: "base",
                  title: e,
                  subtitle: t,
                  actions: n,
                })),
                (W[93] = n),
                (W[94] = O))
              : (O = W[94]),
            (M = T.X.Content),
            (U = "gap-4"),
            (k = R.t),
            (I = "select-none"),
            (L = i?.map((e) =>
              (0, s.jsx)(
                eL,
                {
                  app: e,
                  blocked: e.id === eo ? b : eg(e),
                  recovered: e.id === eo && eK,
                  canContinueWithCredits: eW,
                  isReferringApp: e.id === eH?.id,
                  quietLimitBadge: null != eH && e.id !== eH.id,
                  disabled: ez,
                  editable: es,
                  limitPercent: ev[e.id] ?? e.allowed_usage_percent,
                  onLimitChange: (t) => {
                    ez ||
                      eM((n) => {
                        let s = { ...n }
                        return (t === e.allowed_usage_percent ? delete s[e.id] : (s[e.id] = t), s)
                      })
                  },
                },
                e.id,
              ),
            )))
        }
        ;((W[64] = b),
          (W[65] = eW),
          (W[66] = eI),
          (W[67] = ev),
          (W[68] = e$),
          (W[69] = ez),
          (W[70] = es),
          (W[71] = eD),
          (W[72] = eq),
          (W[73] = eK),
          (W[74] = eH),
          (W[75] = eo),
          (W[76] = k),
          (W[77] = M),
          (W[78] = N),
          (W[79] = I),
          (W[80] = L),
          (W[81] = U),
          (W[82] = O),
          (W[83] = D))
      } else ((k = W[76]), (M = W[77]), (N = W[78]), (I = W[79]), (L = W[80]), (U = W[81]), (O = W[82]), (D = W[83]))
      return D !== Symbol.for("react.early_return_sentinel")
        ? D
        : (W[95] !== eU || W[96] !== eO || W[97] !== eF
            ? ((F = eU
                ? (0, s.jsx)(P.ic, {
                    label: (0, s.jsx)("span", {
                      role: "alert",
                      children: (0, s.jsx)(A.A, {
                        id: "settings.usage.subscriptionSharing.apps.loadError",
                        defaultMessage: "Couldn't load app limits",
                      }),
                    }),
                    control: (0, s.jsx)(w.$, {
                      color: "secondary",
                      size: "toolbar",
                      disabled: eO,
                      onClick: () => void eF(),
                      children: (0, s.jsx)(A.A, {
                        id: "settings.usage.subscriptionSharing.apps.retry",
                        defaultMessage: "Retry",
                      }),
                    }),
                  })
                : null),
              (W[95] = eU),
              (W[96] = eO),
              (W[97] = eF),
              (W[98] = F))
            : (F = W[98]),
          W[99] !== eI || W[100] !== eU
            ? ((q =
                eU || null != eI
                  ? null
                  : (0, s.jsx)(er.u, {
                      children: (0, s.jsx)(A.A, {
                        id: "settings.usage.subscriptionSharing.apps.loading",
                        defaultMessage: "Loading app limits\u2026",
                      }),
                    })),
              (W[99] = eI),
              (W[100] = eU),
              (W[101] = q))
            : (q = W[101]),
          W[102] !== k || W[103] !== I || W[104] !== L || W[105] !== F || W[106] !== q
            ? (($ = (0, s.jsxs)(k, { className: I, children: [L, F, q] })),
              (W[102] = k),
              (W[103] = I),
              (W[104] = L),
              (W[105] = F),
              (W[106] = q),
              (W[107] = $))
            : ($ = W[107]),
          W[108] !== eI || W[109] !== es || W[110] !== X
            ? ((H = es && X && null != eI ? (0, s.jsx)(R.t, { children: (0, s.jsx)(eb, {}) }) : null),
              (W[108] = eI),
              (W[109] = es),
              (W[110] = X),
              (W[111] = H))
            : (H = W[111]),
          W[112] !== M || W[113] !== U || W[114] !== $ || W[115] !== H
            ? ((B = (0, s.jsxs)(M, { className: U, children: [$, H] })),
              (W[112] = M),
              (W[113] = U),
              (W[114] = $),
              (W[115] = H),
              (W[116] = B))
            : (B = W[116]),
          W[117] !== N || W[118] !== O || W[119] !== B
            ? ((G = (0, s.jsxs)(N, { children: [O, B] })), (W[117] = N), (W[118] = O), (W[119] = B), (W[120] = G))
            : (G = W[120]),
          G)
    }
    function eT() {
      return ""
    }
    function eP() {
      return ""
    }
    function eR() {
      return ""
    }
    function eL(e) {
      let t,
        n,
        a,
        r,
        o,
        u,
        c,
        d,
        m,
        g = (0, i.c)(38),
        {
          app: h,
          isReferringApp: f,
          blocked: p,
          recovered: x,
          canContinueWithCredits: y,
          quietLimitBadge: b,
          disabled: _,
          editable: v,
          limitPercent: j,
          onLimitChange: w,
        } = e,
        C = (0, z.A)(),
        [k, S] = (0, l.useState)(10),
        M = j > 0,
        N = M ? j : k,
        E = !0 === p,
        I = x && !1 === p,
        T = "bg-secondary-soft dark:bg-primary-ghost-hover"
      ;(E
        ? (T = "bg-danger-soft-alpha dark:bg-danger-soft-alpha!")
        : I && (T = "bg-chart-green/15 dark:bg-chart-green/15!"),
        g[0] !== h || g[1] !== I || g[2] !== y
          ? ((t = eg(h)
              ? (0, s.jsx)("span", {
                  className: "block",
                  children:
                    I && y
                      ? (0, s.jsx)(A.A, {
                          id: "settings.usage.subscriptionSharing.apps.usingCredits.description",
                          defaultMessage:
                            "Used its {limit, number, percent} share of your plan, now using credit balance",
                          values: { limit: h.allowed_usage_percent / 100 },
                        })
                      : (0, s.jsx)(A.A, {
                          id: "settings.usage.subscriptionSharing.apps.limitReached.description",
                          defaultMessage: "Used its {limit, number, percent} share of your plan",
                          values: { limit: h.allowed_usage_percent / 100 },
                        }),
                })
              : null),
            (g[0] = h),
            (g[1] = I),
            (g[2] = y),
            (g[3] = t))
          : (t = g[3]),
        g[4] !== h.name || g[5] !== I
          ? ((n = I
              ? (0, s.jsx)("span", {
                  className: "sr-only",
                  role: "status",
                  children: (0, s.jsx)(A.A, {
                    id: "settings.usage.subscriptionSharing.apps.recovered",
                    defaultMessage: "Access restored for {app}.",
                    values: { app: h.name },
                  }),
                })
              : null),
            (g[4] = h.name),
            (g[5] = I),
            (g[6] = n))
          : (n = g[6]),
        g[7] !== t || g[8] !== n
          ? ((a = (0, s.jsxs)(s.Fragment, { children: [t, n] })), (g[7] = t), (g[8] = n), (g[9] = a))
          : (a = g[9]))
      let R = a,
        L = f ? T : void 0,
        U = f ? "recommendation" : "default"
      return (
        g[10] !== h
          ? ((r = (0, s.jsx)(el.y, { app: { ...h, type: "oai_apps" } })), (g[10] = h), (g[11] = r))
          : (r = g[11]),
        g[12] !== I
          ? ((o = I ? (0, s.jsx)(ei.A, { className: "icon-sm", "aria-hidden": "true" }) : null),
            (g[12] = I),
            (g[13] = o))
          : (o = g[13]),
        g[14] !== E || g[15] !== b
          ? ((u = E
              ? (0, s.jsx)(ee.E, {
                  variant: b ? "outline" : "danger",
                  children: (0, s.jsx)(A.A, {
                    id: "settings.usage.subscriptionSharing.apps.limitReached",
                    defaultMessage: "Limit reached",
                  }),
                })
              : null),
            (g[14] = E),
            (g[15] = b),
            (g[16] = u))
          : (u = g[16]),
        g[17] !== h.name || g[18] !== o || g[19] !== u
          ? ((c = (0, s.jsxs)("span", { className: "flex flex-wrap items-center gap-2", children: [h.name, o, u] })),
            (g[17] = h.name),
            (g[18] = o),
            (g[19] = u),
            (g[20] = c))
          : (c = g[20]),
        g[21] !== h.name ||
        g[22] !== _ ||
        g[23] !== v ||
        g[24] !== k ||
        g[25] !== C ||
        g[26] !== j ||
        g[27] !== w ||
        g[28] !== N ||
        g[29] !== M
          ? ((d = v
              ? (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(et.Ab, {
                      align: "end",
                      contentWidth: "menuNarrow",
                      disabled: !M || _,
                      triggerButton: (0, s.jsx)(eo.vg, {
                        "aria-label": C.formatMessage(
                          {
                            id: "settings.usage.subscriptionSharing.apps.planLimitLabel",
                            defaultMessage: "Plan limit for {app}",
                          },
                          { app: h.name },
                        ),
                        children: (0, s.jsx)(Q.Gr, { value: N / 100, style: "percent" }),
                      }),
                      children: (0, s.jsx)(et.ms.RadioGroup, {
                        value: N.toString(),
                        children: eM.map((e) =>
                          (0, s.jsx)(
                            et.ms.RadioItem,
                            {
                              value: e.toString(),
                              onSelect: () => w(e),
                              children: (0, s.jsx)(Q.Gr, { value: e / 100, style: "percent" }),
                            },
                            e,
                          ),
                        ),
                      }),
                    }),
                    (0, s.jsx)(es.l, {
                      checked: M,
                      disabled: _,
                      "aria-label": C.formatMessage(
                        {
                          id: "settings.usage.subscriptionSharing.apps.usePlanLimitsLabel",
                          defaultMessage: "Allow {app} to use plan limits",
                        },
                        { app: h.name },
                      ),
                      onChange: (e) => {
                        ;(e || S(j), w(e ? k : 0))
                      },
                    }),
                  ],
                })
              : void 0),
            (g[21] = h.name),
            (g[22] = _),
            (g[23] = v),
            (g[24] = k),
            (g[25] = C),
            (g[26] = j),
            (g[27] = w),
            (g[28] = N),
            (g[29] = M),
            (g[30] = d))
          : (d = g[30]),
        g[31] !== R || g[32] !== d || g[33] !== L || g[34] !== U || g[35] !== r || g[36] !== c
          ? ((m = (0, s.jsx)(P.ic, {
              className: L,
              variant: U,
              icon: r,
              label: c,
              description: R,
              controlSizing: "content",
              control: d,
            })),
            (g[31] = R),
            (g[32] = d),
            (g[33] = L),
            (g[34] = U),
            (g[35] = r),
            (g[36] = c),
            (g[37] = m))
          : (m = g[37]),
        m
      )
    }
    function eU(e) {
      let t,
        n = (0, i.c)(4),
        { isPolling: a, showCreditPreference: l } = e,
        r = void 0 === a || a,
        o = void 0 !== l && l,
        u = (0, L.Zj)("185496087"),
        { accountId: c, authMethod: d, userId: m } = (0, j.As)()
      if (!u || "chatgpt" !== d || null == c || null == m) return null
      let g = `${c}:${m}`
      return (
        n[0] !== r || n[1] !== o || n[2] !== g
          ? ((t = (0, s.jsx)(eI, { isPolling: r, showCreditPreference: o }, g)),
            (n[0] = r),
            (n[1] = o),
            (n[2] = g),
            (n[3] = t))
          : (t = n[3]),
        t
      )
    }
    var eO = n("meUz"),
      eD = n("RxZZ"),
      eF = n("RRNp"),
      ez = n("iRMi"),
      eq = n("OAko"),
      e$ = n("evwP"),
      eH = n("BrP7"),
      eB = n("LXBZ"),
      eG = n("yGJW"),
      eW = n("bZug"),
      eK = n("JOAf")
    function eX() {
      let e,
        t,
        n,
        a,
        l,
        r,
        o,
        u = (0, i.c)(27),
        c = (0, z.A)(),
        { userId: d, accountId: m } = (0, j.As)(),
        g = new Intl.DateTimeFormat().resolvedOptions().timeZone
      u[0] !== m || u[1] !== d
        ? ((e = ["rate-limit-reset-credits", "history", d, m]), (u[0] = m), (u[1] = d), (u[2] = e))
        : (e = u[2])
      let h = null != d && null != m
      u[3] !== e || u[4] !== h
        ? ((t = { queryKey: e, enabled: h, staleTime: 6e4, initialPageParam: "", queryFn: eZ, getNextPageParam: eV }),
          (u[3] = e),
          (u[4] = h),
          (u[5] = t))
        : (t = u[5])
      let {
          data: f,
          isPending: p,
          isError: x,
          refetch: y,
          hasNextPage: b,
          fetchNextPage: _,
          isFetchingNextPage: v,
          isFetchNextPageError: C,
        } = (0, eK.q)(t),
        k = f?.pages.flatMap(eY)
      u[6] !== p
        ? ((n = p
            ? (0, s.jsx)(er.u, {
                children: (0, s.jsx)(A.A, {
                  id: "settings.usage.bankedResetHistory.loading",
                  defaultMessage: "Loading banked reset history\u2026",
                }),
              })
            : null),
          (u[6] = p),
          (u[7] = n))
        : (n = u[7])
      let S = k?.map((e) =>
        (0, s.jsx)(
          P.ic,
          {
            label:
              "granted" === e.kind
                ? (0, s.jsx)(A.A, {
                    id: "settings.usage.bankedResetHistory.received",
                    defaultMessage: "Reset received",
                  })
                : (0, s.jsx)(A.A, { id: "settings.usage.bankedResetHistory.redeemed", defaultMessage: "Reset used" }),
            control: (0, s.jsxs)("time", {
              className: "flex flex-col gap-0.5 text-end text-sm",
              dateTime: e.occurred_at,
              children: [
                (0, s.jsx)("span", {
                  children: c.formatDate(e.occurred_at, { month: "short", day: "numeric", timeZone: g }),
                }),
                (0, s.jsx)("span", {
                  className: "text-xs text-secondary",
                  children: c.formatTime(e.occurred_at, {
                    hour: "numeric",
                    minute: "2-digit",
                    timeZone: g,
                    timeZoneName: "short",
                  }),
                }),
              ],
            }),
          },
          e.id,
        ),
      )
      return (
        u[8] !== k?.length
          ? ((a =
              k?.length === 0
                ? (0, s.jsx)(e$.W, {
                    align: "start",
                    layout: "settings-row",
                    children: (0, s.jsx)(A.A, {
                      id: "settings.usage.bankedResetHistory.empty",
                      defaultMessage: "No banked reset activity in the past 30 days",
                    }),
                  })
                : null),
            (u[8] = k?.length),
            (u[9] = a))
          : (a = u[9]),
        u[10] !== _ || u[11] !== x || u[12] !== C || u[13] !== v || u[14] !== y
          ? ((l = x
              ? (0, s.jsx)(P.ic, {
                  label: (0, s.jsx)(A.A, {
                    id: "settings.usage.bankedResetHistory.error",
                    defaultMessage: "Couldn\u2019t load banked reset history",
                  }),
                  control: (0, s.jsx)(w.$, {
                    color: "secondary",
                    loading: v,
                    onClick: () => void (C ? _() : y()),
                    size: "toolbar",
                    children: (0, s.jsx)(A.A, { id: "settings.usage.resets.retry", defaultMessage: "Retry" }),
                  }),
                })
              : null),
            (u[10] = _),
            (u[11] = x),
            (u[12] = C),
            (u[13] = v),
            (u[14] = y),
            (u[15] = l))
          : (l = u[15]),
        u[16] !== _ || u[17] !== b || u[18] !== x || u[19] !== v
          ? ((r =
              !x && b
                ? (0, s.jsx)(P.ic, {
                    label: null,
                    control: (0, s.jsx)(w.$, {
                      color: "secondary",
                      loading: v,
                      onClick: () => void _(),
                      size: "toolbar",
                      children: (0, s.jsx)(A.A, {
                        id: "settings.usage.bankedResetHistory.more",
                        defaultMessage: "Show more",
                      }),
                    }),
                  })
                : null),
            (u[16] = _),
            (u[17] = b),
            (u[18] = x),
            (u[19] = v),
            (u[20] = r))
          : (r = u[20]),
        u[21] !== n || u[22] !== S || u[23] !== a || u[24] !== l || u[25] !== r
          ? ((o = (0, s.jsxs)(s.Fragment, { children: [n, S, a, l, r] })),
            (u[21] = n),
            (u[22] = S),
            (u[23] = a),
            (u[24] = l),
            (u[25] = r),
            (u[26] = o))
          : (o = u[26]),
        o
      )
    }
    function eY(e) {
      return e.events
    }
    function eV(e) {
      return e.next_cursor ?? void 0
    }
    function eZ(e) {
      let { pageParam: t, signal: n } = e
      return ed.CodexRequest.safeGet("/wham/rate-limit-reset-credits/history", {
        parameters: { query: { cursor: t || void 0 } },
        signal: n,
      })
    }
    function eQ(e) {
      let t,
        n,
        a = (0, i.c)(3),
        { headingRef: l } = e
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(A.A, { ...eF.oU.title })), (a[0] = t))
          : (t = a[0]),
        a[1] !== l
          ? ((n = (0, s.jsx)("span", { ref: l, tabIndex: -1, children: t })), (a[1] = l), (a[2] = n))
          : (n = a[2]),
        n
      )
    }
    function eJ(e) {
      let t,
        n,
        a,
        r,
        o,
        u,
        c,
        d,
        m,
        g = (0, i.c)(31),
        { activeCreditId: h, credit: f, isConfirming: p, isResetting: x, onUseReset: y } = e,
        b = (0, z.A)(),
        _ = (0, l.useId)(),
        v = (0, l.useId)(),
        j = (0, l.useId)(),
        C = f?.id,
        k = f?.expires_at
      g[0] !== k || g[1] !== b
        ? ((t =
            null == k
              ? null
              : b.formatDate(k, {
                  day: "numeric",
                  hour: "numeric",
                  minute: "2-digit",
                  month: "short",
                  timeZoneName: "short",
                })),
          (g[0] = k),
          (g[1] = b),
          (g[2] = t))
        : (t = g[2])
      let S = t
      ;(g[3] !== f?.title
        ? ((n =
            f?.title?.trim() ||
            (0, s.jsx)(A.A, { id: "settings.usage.resets.fallbackTitle", defaultMessage: "Usage reset" })),
          (g[3] = f?.title),
          (g[4] = n))
        : (n = g[4]),
        g[5] !== v || g[6] !== n
          ? ((a = (0, s.jsx)("span", { id: v, children: n })), (g[5] = v), (g[6] = n), (g[7] = a))
          : (a = g[7]),
        g[8] !== j || g[9] !== S
          ? ((r =
              null == S
                ? null
                : (0, s.jsx)("span", {
                    id: j,
                    children: (0, s.jsx)(A.A, {
                      id: "settings.usage.resets.expiresWithTimeZone",
                      defaultMessage: "Expires {date}",
                      values: { date: S },
                    }),
                  })),
            (g[8] = j),
            (g[9] = S),
            (g[10] = r))
          : (r = g[10]))
      let M = null == S ? void 0 : j,
        N = `${_} ${v}`,
        E = p ? "primary" : "secondary",
        I = h === (C ?? "automatic")
      return (
        g[11] !== C || g[12] !== y
          ? ((o = () => {
              y(C)
            }),
            (g[11] = C),
            (g[12] = y),
            (g[13] = o))
          : (o = g[13]),
        g[14] !== p
          ? ((u = p
              ? (0, s.jsx)(A.A, { id: "settings.usage.resets.confirmReset", defaultMessage: "Confirm" })
              : (0, s.jsx)(A.A, { id: "settings.usage.resets.useReset", defaultMessage: "Use reset" })),
            (g[14] = p),
            (g[15] = u))
          : (u = g[15]),
        g[16] !== _ || g[17] !== u
          ? ((c = (0, s.jsx)("span", { id: _, children: u })), (g[16] = _), (g[17] = u), (g[18] = c))
          : (c = g[18]),
        g[19] !== x || g[20] !== c || g[21] !== M || g[22] !== N || g[23] !== E || g[24] !== I || g[25] !== o
          ? ((d = (0, s.jsx)(w.$, {
              "aria-describedby": M,
              "aria-labelledby": N,
              color: E,
              disabled: x,
              loading: I,
              onClick: o,
              size: "toolbar",
              children: c,
            })),
            (g[19] = x),
            (g[20] = c),
            (g[21] = M),
            (g[22] = N),
            (g[23] = E),
            (g[24] = I),
            (g[25] = o),
            (g[26] = d))
          : (d = g[26]),
        g[27] !== d || g[28] !== a || g[29] !== r
          ? ((m = (0, s.jsx)(P.ic, { label: a, description: r, control: d })),
            (g[27] = d),
            (g[28] = a),
            (g[29] = r),
            (g[30] = m))
          : (m = g[30]),
        m
      )
    }
    function e0(e) {
      let t,
        n,
        a,
        r,
        o = (0, i.c)(22),
        { activeCreditId: u, credits: c, isResetFillActive: d, isResetting: m, onUseReset: g, retryCreditId: h } = e,
        [f, p] = (0, l.useState)(null)
      o[0] !== f || o[1] !== g
        ? ((t = async (e) => {
            let t = e ?? "automatic"
            f !== t ? p(t) : (p(null), await g(e))
          }),
          (o[0] = f),
          (o[1] = g),
          (o[2] = t))
        : (t = o[2])
      let x = t
      if (
        (o[3] !== c ? ((n = 0 === c.length ? [null] : c), (o[3] = c), (o[4] = n)) : (n = o[4]),
        o[5] !== u || o[6] !== f || o[7] !== x || o[8] !== d || o[9] !== m || o[10] !== h || o[11] !== n)
      ) {
        let e
        ;(o[13] !== u || o[14] !== f || o[15] !== x || o[16] !== d || o[17] !== m || o[18] !== h
          ? ((e = (e) => {
              let t = e?.id ?? "automatic"
              return (0, s.jsx)(
                eJ,
                {
                  activeCreditId: u,
                  credit: e,
                  isConfirming: f === t,
                  isResetting: d || m || (null != h && h !== t),
                  onUseReset: x,
                },
                t,
              )
            }),
            (o[13] = u),
            (o[14] = f),
            (o[15] = x),
            (o[16] = d),
            (o[17] = m),
            (o[18] = h),
            (o[19] = e))
          : (e = o[19]),
          (a = n.map(e)),
          (o[5] = u),
          (o[6] = f),
          (o[7] = x),
          (o[8] = d),
          (o[9] = m),
          (o[10] = h),
          (o[11] = n),
          (o[12] = a))
      } else a = o[12]
      return (o[20] !== a ? ((r = (0, s.jsx)(s.Fragment, { children: a })), (o[20] = a), (o[21] = r)) : (r = o[21]), r)
    }
    function e1(e) {
      let t,
        n,
        a,
        r,
        o,
        u = (0, i.c)(36),
        { isResetFillActive: c, onResetAttemptCancel: d, onResetAttemptStart: m, onResetComplete: g } = e,
        h = (0, _.gh)(ea.u),
        f = (0, z.A)(),
        p = (0, l.useRef)(null),
        x = (0, l.useId)(),
        [y, b] = (0, l.useState)(null),
        [v] = (0, l.useState)(eB.A),
        [j, C] = (0, l.useState)(null),
        { data: k, error: S, isPending: M, refetch: N } = (0, eq.Gh)(),
        E = (0, eq.U1)()
      u[0] !== k?.credits ? ((t = k?.credits?.filter(e5)), (u[0] = k?.credits), (u[1] = t)) : (t = u[1])
      let I = t,
        L = k?.available_count ?? 0,
        U = k?.history_enabled ?? !1
      U && null == y && b(0 === L ? "history" : "available")
      let O = j?.credits ?? I,
        D = j?.availableCount ?? L,
        F = E.isPending ? (E.variables?.creditId ?? "automatic") : null
      u[2] !== E.mutateAsync ||
      u[3] !== f ||
      u[4] !== d ||
      u[5] !== m ||
      u[6] !== g ||
      u[7] !== j ||
      u[8] !== v ||
      u[9] !== h ||
      u[10] !== D ||
      u[11] !== O
        ? ((n = async (e) => {
            let t = e ?? "automatic"
            if ((null != j && j.creditId !== t) || null == O) return
            null == j && m?.()
            let n = await v.redeem({ availableCount: D, consume: E.mutateAsync, creditId: e })
            switch (n.status) {
              case "in_flight":
                return
              case "transport_error":
                ;(C({ availableCount: D, creditId: n.creditId ?? "automatic", credits: O }),
                  h
                    .get(en.Id)
                    .danger(
                      f.formatMessage({
                        id: "codex.rateLimitResetModal.error",
                        defaultMessage: "Couldn\u2019t reset usage. Please try again",
                      }),
                      { errorAnalytics: { toastId: "codex.rateLimitResetModal.error" } },
                    ))
                return
              case "rejected":
                ;(C(null),
                  d?.(),
                  h
                    .get(en.Id)
                    .danger((0, eB.M)(n.code, f), {
                      errorAnalytics: { toastId: "resetSettingsGroupContent.handleUseReset" },
                    }))
                return
              case "reset": {
                C(null)
                let e = Math.max(n.availableCountBefore - 1, 0)
                ;((0, eG.yy)(h, ez.CodexRateLimitResetCreditRedeemed, {
                  availableCountBefore: n.availableCountBefore,
                  componentType: "settings",
                  redemptionMethod: null == n.creditId ? "automatic" : "selected_credit",
                  remainingCount: e,
                }),
                  h
                    .get(en.Id)
                    .success(
                      f.formatMessage({ id: "settings.usage.resets.success", defaultMessage: "Usage limits reset" }),
                    ),
                  g?.(),
                  p.current?.focus())
              }
            }
          }),
          (u[2] = E.mutateAsync),
          (u[3] = f),
          (u[4] = d),
          (u[5] = m),
          (u[6] = g),
          (u[7] = j),
          (u[8] = v),
          (u[9] = h),
          (u[10] = D),
          (u[11] = O),
          (u[12] = n))
        : (n = u[12])
      let q = n
      if (null == j && M && null == k) {
        let e
        ;(u[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(er.u, {
              children: (0, s.jsx)(A.A, {
                id: "settings.usage.resets.loading",
                defaultMessage: "Loading usage limit resets\u2026",
              }),
            })),
            (u[13] = e))
          : (e = u[13]),
          (a = e))
      } else if (null == j && null != S && null == k) {
        let e, t, n, i
        ;(u[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(A.A, {
              id: "settings.usage.resets.loadError",
              defaultMessage: "Couldn\u2019t load usage limit resets",
            })),
            (u[14] = e))
          : (e = u[14]),
          u[15] !== N
            ? ((t = () => {
                N()
              }),
              (u[15] = N),
              (u[16] = t))
            : (t = u[16]),
          u[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, s.jsx)(A.A, { id: "settings.usage.resets.retry", defaultMessage: "Retry" })), (u[17] = n))
            : (n = u[17]),
          u[18] !== t
            ? ((i = (0, s.jsx)(P.ic, {
                label: e,
                control: (0, s.jsx)(w.$, { color: "secondary", onClick: t, size: "toolbar", children: n }),
              })),
              (u[18] = t),
              (u[19] = i))
            : (i = u[19]),
          (a = i))
      } else if (null == O || (0 === O.length && 0 === D)) {
        let e
        ;(u[20] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(e$.W, {
              align: "start",
              layout: "settings-row",
              children: (0, s.jsx)(A.A, { id: "settings.usage.resets.empty", defaultMessage: "No resets available" }),
            })),
            (u[20] = e))
          : (e = u[20]),
          (a = e))
      } else {
        let e,
          t = j?.creditId ?? null
        ;(u[21] !== F || u[22] !== E.isPending || u[23] !== q || u[24] !== c || u[25] !== t || u[26] !== O
          ? ((e = (0, s.jsx)(e0, {
              activeCreditId: F,
              credits: O,
              isResetFillActive: c,
              isResetting: E.isPending,
              onUseReset: q,
              retryCreditId: t,
            })),
            (u[21] = F),
            (u[22] = E.isPending),
            (u[23] = q),
            (u[24] = c),
            (u[25] = t),
            (u[26] = O),
            (u[27] = e))
          : (e = u[27]),
          (a = e))
      }
      return (
        u[28] === Symbol.for("react.memo_cache_sentinel")
          ? ((r = (0, s.jsx)(ep.ek, {
              entry: eF.oU,
              children: (0, s.jsx)(T.X.Header, {
                title: (0, s.jsx)(eQ, { headingRef: p }),
                subtitle: (0, s.jsx)(A.A, {
                  id: "settings.usage.resets.description",
                  defaultMessage: "Use a reset to restore your 5-hour limit, weekly limit, or both",
                }),
              }),
            })),
            (u[28] = r))
          : (r = u[28]),
        u[29] !== a || u[30] !== U || u[31] !== f || u[32] !== x || u[33] !== y || u[34] !== D
          ? ((o = (0, s.jsxs)(T.X, {
              children: [
                r,
                (0, s.jsx)(T.X.Content, {
                  children: (0, s.jsx)(R.t, {
                    children: U
                      ? (0, s.jsxs)(s.Fragment, {
                          children: [
                            (0, s.jsx)(P.ic, {
                              label: (0, s.jsx)(eH.t, {
                                ariaLabel: f.formatMessage({
                                  id: "settings.usage.resets.tabs.label",
                                  defaultMessage: "Usage limit resets",
                                }),
                                selectedKey: y ?? "available",
                                onSelect: b,
                                variant: "toolbar",
                                tabs: [
                                  {
                                    key: "available",
                                    panelId: `${x}-available`,
                                    name: (0, s.jsx)("span", {
                                      className: "inline-flex items-center gap-1.5",
                                      children: (0, s.jsx)(A.A, {
                                        id: "settings.usage.resets.tabs.available.label",
                                        defaultMessage: "Available <count>{availableCount}</count>",
                                        values: { availableCount: f.formatNumber(D), count: e2 },
                                      }),
                                    }),
                                  },
                                  {
                                    key: "history",
                                    panelId: `${x}-history`,
                                    name: (0, s.jsx)(A.A, {
                                      id: "settings.usage.resets.tabs.history",
                                      defaultMessage: "History",
                                    }),
                                  },
                                ],
                              }),
                              control:
                                "history" === y
                                  ? (0, s.jsx)("span", {
                                      className: "text-xs text-secondary",
                                      children: (0, s.jsx)(A.A, {
                                        id: "settings.usage.bankedResetHistory.period",
                                        defaultMessage: "Past 30 days",
                                      }),
                                    })
                                  : null,
                            }),
                            (0, s.jsx)("div", {
                              id: `${x}-${y}`,
                              className: eW.r,
                              role: "tabpanel",
                              "aria-labelledby": `${x}-${y}-tab`,
                              tabIndex: 0,
                              children: "history" === y ? (0, s.jsx)(eX, {}) : a,
                            }),
                          ],
                        })
                      : a,
                  }),
                }),
              ],
            })),
            (u[29] = a),
            (u[30] = U),
            (u[31] = f),
            (u[32] = x),
            (u[33] = y),
            (u[34] = D),
            (u[35] = o))
          : (o = u[35]),
        o
      )
    }
    function e2(e) {
      return (0, s.jsx)("span", { className: "font-normal text-secondary", children: e })
    }
    function e5(e) {
      return "available" === e.status
    }
    function e3(e) {
      let t,
        n,
        a = (0, i.c)(6),
        { isResetFillActive: l, onResetAttemptCancel: r, onResetAttemptStart: o, onResetComplete: u } = e
      return (
        a[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(s.Fragment, { children: (0, s.jsx)(e4, {}) })), (a[0] = t))
          : (t = a[0]),
        a[1] !== l || a[2] !== r || a[3] !== o || a[4] !== u
          ? ((n = (0, s.jsxs)(s.Fragment, {
              children: [
                t,
                (0, s.jsx)(e1, {
                  isResetFillActive: l,
                  onResetAttemptCancel: r,
                  onResetAttemptStart: o,
                  onResetComplete: u,
                }),
              ],
            })),
            (a[1] = l),
            (a[2] = r),
            (a[3] = o),
            (a[4] = u),
            (a[5] = n))
          : (n = a[5]),
        n
      )
    }
    function e4() {
      let e,
        t = (0, i.c)(4),
        n = (0, _.gh)(ea.u),
        a = (0, z.A)(),
        l = (0, eD.iK)(eO.U6S.agentUsageResetEnabled)
      return (
        t[0] !== l || t[1] !== a || t[2] !== n
          ? ((e = (0, s.jsx)(T.X, {
              children: (0, s.jsx)(T.X.Content, {
                children: (0, s.jsx)(R.t, {
                  children: (0, s.jsx)(ep.GC, {
                    entry: eF.dR,
                    control: (e) =>
                      (0, s.jsx)(es.l, {
                        ...e,
                        checked: l,
                        onChange: (e) => {
                          ;(0, eD.gc)(n, eO.U6S.agentUsageResetEnabled, e).catch(() => {
                            n.get(en.Id).danger(
                              a.formatMessage({
                                id: "settings.usage.resets.agentEnabled.error",
                                defaultMessage: "Couldn\u2019t update usage reset setting",
                              }),
                              { errorAnalytics: { toastId: "settings.usage.resets.agentEnabled.error" } },
                            )
                          })
                        },
                      }),
                  }),
                }),
              }),
            })),
            (t[0] = l),
            (t[1] = a),
            (t[2] = n),
            (t[3] = e))
          : (e = t[3]),
        e
      )
    }
    var e6 = n("zLIa"),
      e7 = n("Myba"),
      e8 = n("rGeA"),
      e9 = n("LH8k"),
      te = n("F9Qp"),
      tt = n("iH1J"),
      tn = n("hQzs"),
      ts = n("eShZ")
    function ti(e) {
      let t,
        n,
        a,
        l,
        r,
        o,
        u,
        c,
        d,
        m,
        g,
        h,
        f = (0, i.c)(38),
        {
          isUsdWorkspace: p,
          isPolling: x,
          limitAmount: y,
          remainingPercent: b,
          resetLabel: _,
          usedAmount: v,
          usageLabel: j,
        } = e,
        w = void 0 === x || x,
        C = (0, z.A)(),
        k = p ? 0 : (y ?? 0),
        S = !p && null != v && null != y && y > 0
      f[0] !== w || f[1] !== k || f[2] !== S
        ? ((t = { isPolling: w, credits: k, enabled: S }), (f[0] = w), (f[1] = k), (f[2] = S), (f[3] = t))
        : (t = f[3])
      let { data: M } = (0, e7.Q4)(t),
        N = M?.estimated_usage_usd_micros == null ? null : M.estimated_usage_usd_micros / 1e6,
        E = null == v || null == y || y <= 0 || null == N ? null : (v / y) * N
      f[4] !== C
        ? ((n = (e) =>
            C.formatNumber(e, {
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0,
              maximumFractionDigits: 2,
            })),
          (f[4] = C),
          (f[5] = n))
        : (n = f[5])
      let I = n
      ;(f[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((a = (0, s.jsx)("span", {
            className: "text-sm font-medium text-default",
            children: (0, s.jsx)(A.A, {
              id: "settings.usage.limits.monthly.billingLabel",
              defaultMessage: "Monthly limit",
            }),
          })),
          (f[6] = a))
        : (a = f[6]),
        f[7] !== C || f[8] !== b
          ? ((l = C.formatNumber(b, { maximumFractionDigits: 0 })), (f[7] = C), (f[8] = b), (f[9] = l))
          : (l = f[9]),
        f[10] !== l
          ? ((r = (0, s.jsxs)("div", {
              className: "flex items-center justify-between gap-3",
              children: [
                a,
                (0, s.jsx)("span", {
                  className: "text-xs text-secondary tabular-nums",
                  children: (0, s.jsx)(A.A, {
                    id: "settings.usage.limits.progress.remaining",
                    defaultMessage: "{remaining}% left",
                    values: { remaining: l },
                  }),
                }),
              ],
            })),
            (f[10] = l),
            (f[11] = r))
          : (r = f[11]))
      let T = 100 - b
      return (
        f[12] !== C || f[13] !== p
          ? ((o = p
              ? C.formatMessage({
                  id: "settings.usage.limits.monthly.usdProgressAriaLabel",
                  defaultMessage: "Monthly spend used",
                })
              : C.formatMessage({
                  id: "settings.usage.limits.monthly.billingProgressAriaLabel",
                  defaultMessage: "Monthly credits used",
                })),
            (f[12] = C),
            (f[13] = p),
            (f[14] = o))
          : (o = f[14]),
        f[15] !== o || f[16] !== T
          ? ((u = (0, s.jsx)("progress", {
              max: 100,
              value: T,
              "aria-label": o,
              className:
                "h-1.5 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-neutral-solid [&::-ms-fill]:bg-neutral-solid [&::-webkit-progress-bar]:bg-text/10 [&::-webkit-progress-value]:bg-neutral-solid",
            })),
            (f[15] = o),
            (f[16] = T),
            (f[17] = u))
          : (u = f[17]),
        f[18] !== _ ? ((c = (0, s.jsx)("span", { children: _ })), (f[18] = _), (f[19] = c)) : (c = f[19]),
        f[20] !== N ||
        f[21] !== E ||
        f[22] !== I ||
        f[23] !== C ||
        f[24] !== p ||
        f[25] !== y ||
        f[26] !== j ||
        f[27] !== v
          ? ((d =
              p || null == j || null == v || null == y || null == E || null == N
                ? j
                : (0, s.jsx)(A.A, {
                    id: "settings.usage.limits.monthly.creditsAndEstimatedSpendUsed",
                    defaultMessage: "{used} of {limit} credits used \xb7 Est. {usedCost} of {limitCost} used",
                    values: {
                      used: C.formatNumber(v, { maximumFractionDigits: 0 }),
                      limit: C.formatNumber(y, { maximumFractionDigits: 0 }),
                      usedCost: I(E),
                      limitCost: I(N),
                    },
                  })),
            (f[20] = N),
            (f[21] = E),
            (f[22] = I),
            (f[23] = C),
            (f[24] = p),
            (f[25] = y),
            (f[26] = j),
            (f[27] = v),
            (f[28] = d))
          : (d = f[28]),
        f[29] !== d
          ? ((m = (0, s.jsx)("span", { className: "tabular-nums", children: d })), (f[29] = d), (f[30] = m))
          : (m = f[30]),
        f[31] !== c || f[32] !== m
          ? ((g = (0, s.jsxs)("div", {
              className: "flex items-center justify-between gap-3 text-xs text-tertiary",
              children: [c, m],
            })),
            (f[31] = c),
            (f[32] = m),
            (f[33] = g))
          : (g = f[33]),
        f[34] !== u || f[35] !== g || f[36] !== r
          ? ((h = (0, s.jsxs)("div", { className: "flex flex-col gap-2 p-4 select-none", children: [r, u, g] })),
            (f[34] = u),
            (f[35] = g),
            (f[36] = r),
            (f[37] = h))
          : (h = f[37]),
        h
      )
    }
    var ta = n("BhIm"),
      tl = n("KIKs")
    function tr(e) {
      let t,
        n,
        a,
        l = (0, i.c)(22),
        { resetAt: r } = e,
        o = (0, z.A)(),
        u = (0, tl.wv)(),
        c = Math.max(0, Math.ceil((r.getTime() - u.getTime()) / 6e4)),
        d = Math.floor(c / 1440),
        m = Math.floor((c % 1440) / 60)
      if (
        c > 0 &&
        "function" == typeof Intl.DurationFormat &&
        Intl.DurationFormat.supportedLocalesOf(o.locale).length > 0 &&
        (o.locale === o.defaultLocale || o.messages["settings.usage.personalLimits.resetsInDuration"]?.length)
      ) {
        let e, n
        l[0] !== d || l[1] !== m || l[2] !== o.locale || l[3] !== c
          ? ((e = new Intl.DurationFormat(o.locale, {
              style: "en" === new Intl.Locale(o.locale).language ? "narrow" : "short",
              hoursDisplay: d > 0 ? "always" : "auto",
              minutesDisplay: 0 === d ? "always" : "auto",
            }).format(d > 0 ? { days: d, hours: m } : { hours: m, minutes: c % 60 })),
            (l[0] = d),
            (l[1] = m),
            (l[2] = o.locale),
            (l[3] = c),
            (l[4] = e))
          : (e = l[4])
        let i = e
        ;(l[5] !== i
          ? ((n = (0, s.jsx)(A.A, {
              id: "settings.usage.personalLimits.resetsInDuration",
              defaultMessage: "Resets in {duration}",
              values: { duration: i },
            })),
            (l[5] = i),
            (l[6] = n))
          : (n = l[6]),
          (t = n))
      } else if (d > 0) {
        let e
        ;(l[7] !== d || l[8] !== m
          ? ((e = (0, s.jsx)(A.A, {
              id: "settings.usage.personalLimits.resetsInDaysHours",
              defaultMessage: "Resets in {days}d {hours}h",
              values: { days: d, hours: m },
            })),
            (l[7] = d),
            (l[8] = m),
            (l[9] = e))
          : (e = l[9]),
          (t = e))
      } else if (m > 0) {
        let e,
          n = c % 60
        ;(l[10] !== m || l[11] !== n
          ? ((e = (0, s.jsx)(A.A, {
              id: "settings.usage.personalLimits.resetsInHoursMinutes",
              defaultMessage: "Resets in {hours}h {minutes}m",
              values: { hours: m, minutes: n },
            })),
            (l[10] = m),
            (l[11] = n),
            (l[12] = e))
          : (e = l[12]),
          (t = e))
      } else if (c > 0) {
        let e
        ;(l[13] !== c
          ? ((e = (0, s.jsx)(A.A, {
              id: "settings.usage.personalLimits.resetsInMinutes",
              defaultMessage: "Resets in {minutes}m",
              values: { minutes: c },
            })),
            (l[13] = c),
            (l[14] = e))
          : (e = l[14]),
          (t = e))
      } else {
        let e
        ;(l[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(A.A, { id: "settings.usage.personalLimits.resetsNow", defaultMessage: "Resets now" })),
            (l[15] = e))
          : (e = l[15]),
          (t = e))
      }
      return (
        l[16] !== o || l[17] !== r
          ? ((n = o.formatDate(r, { dateStyle: "full", timeStyle: "long" })), (l[16] = o), (l[17] = r), (l[18] = n))
          : (n = l[18]),
        l[19] !== t || l[20] !== n
          ? ((a = (0, s.jsx)("span", { title: n, children: t })), (l[19] = t), (l[20] = n), (l[21] = a))
          : (a = l[21]),
        a
      )
    }
    var to = n("mBJV"),
      tu = n("JyQW"),
      tc = n("NlFW"),
      td = n("Cm1Y"),
      tm = n("YzhQ"),
      tg = n("JQNV"),
      th = n("BtfD")
    function tf(e) {
      let t,
        n,
        a,
        l,
        o,
        u,
        c,
        d,
        m,
        g,
        h = (0, i.c)(20),
        { rateLimitStatus: f } = e,
        p = (0, _.gh)(ea.u),
        x = (0, z.A)(),
        y = (0, r.zy)(),
        b = (0, M.b)(),
        { data: v } = (0, eq.YL)(),
        { data: j, isError: k } = (0, eq.Gh)(),
        S = (0, td.ai)(v?.structure === "personal" ? "personal" : v?.id, "use_embedded_credit_checkout", !0)
      if (
        k ||
        j?.immediate_reset_purchase_eligible !== !0 ||
        v?.structure !== "personal" ||
        v.id !== f?.account_id ||
        !(0, tm.Ss)(f).some(tp)
      )
        return null
      h[0] !== y || h[1] !== b || h[2] !== f || h[3] !== p || h[4] !== S
        ? ((t = (e) => {
            ;((0, eG.yy)(p, to.EBm, { surface: "chatgpt_usage_settings" }),
              b((0, tg.Rw)(), e) ||
                S({
                  getUrl: tg.Rw,
                  state: {
                    rateLimitResetCheckout: {
                      accountId: f.account_id,
                      conversationId: null,
                      returnTo: `${y.pathname}${y.search}${y.hash}`,
                      turnId: null,
                    },
                  },
                }) ||
                (0, q.PQ)({
                  event: e,
                  href: (0, tg.Rw)(),
                  initiator: "open_in_browser_bridge",
                  useExternalBrowser: !0,
                }))
          }),
          (h[0] = y),
          (h[1] = b),
          (h[2] = f),
          (h[3] = p),
          (h[4] = S),
          (h[5] = t))
        : (t = h[5])
      let N = t
      return (
        h[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, s.jsx)(th.A, { "aria-hidden": !0, className: "icon-sm -scale-x-100 transform text-default" })),
            (h[6] = n))
          : (n = h[6]),
        h[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)("span", {
              className: "truncate",
              children: (0, s.jsx)(A.A, {
                id: "settings.usage.limits.buyReset.label",
                defaultMessage: "Reset your usage limits now",
              }),
            })),
            (h[7] = a))
          : (a = h[7]),
        h[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(A.A, {
              id: "settings.usage.limits.buyReset.tooltip",
              defaultMessage: "This is not a banked reset. Buying an instant reset will reset your limits immediately.",
            })),
            (h[8] = l))
          : (l = h[8]),
        h[9] !== x
          ? ((o = x.formatMessage({
              id: "settings.usage.limits.buyReset.tooltipLabel",
              defaultMessage: "How buying a reset works",
            })),
            (h[9] = x),
            (h[10] = o))
          : (o = h[10]),
        h[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((u = (0, s.jsx)(C.I, { asset: tc.q, "aria-hidden": !0 })), (h[11] = u))
          : (u = h[11]),
        h[12] !== o
          ? ((c = (0, s.jsxs)("span", {
              className: "flex min-w-0 items-center gap-1 select-none",
              children: [
                a,
                (0, s.jsx)(tu.m, {
                  side: "bottom",
                  content: l,
                  children: (0, s.jsx)(w.$, { "aria-label": o, color: "ghostTertiary", size: "inline", children: u }),
                }),
              ],
            })),
            (h[12] = o),
            (h[13] = c))
          : (c = h[13]),
        h[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, s.jsx)(A.A, {
              id: "settings.usage.limits.buyReset.button",
              defaultMessage: "Buy an instant reset",
            })),
            (h[14] = d))
          : (d = h[14]),
        h[15] !== N
          ? ((m = (0, s.jsx)(w.$, { color: "ghostAccent", onClick: N, size: "composerSm", children: d })),
            (h[15] = N),
            (h[16] = m))
          : (m = h[16]),
        h[17] !== c || h[18] !== m
          ? ((g = (0, s.jsx)("div", {
              className: "-mt-5 rounded-b-2xl bg-secondary-soft-alpha pt-4",
              children: (0, s.jsx)(P.ic, { icon: n, label: c, control: m, size: "compact" }),
            })),
            (h[17] = c),
            (h[18] = m),
            (h[19] = g))
          : (g = h[19]),
        g
      )
    }
    function tp(e) {
      let { usedPercent: t } = e
      return t > 0
    }
    var tx = n("DxDO")
    function ty(e) {
      let t,
        n,
        a,
        l,
        r = (0, i.c)(26),
        {
          header: o,
          fullWidth: u,
          isPolling: c,
          isUsdWorkspace: d,
          isResetFillActive: m,
          rateLimitStatus: g,
          resetFillAnimation: h,
          resetFillRateLimitStatus: f,
          showEnterpriseMonthlyUsageLimit: p,
          showMonthlyUsageLimit: x,
          showResetPurchase: y,
          showUsageBillingLayout: b,
          canRequestEnterpriseMonthlyUsageLimit: _,
          workspaceRequestPolicy: v,
          workspaceMonthlyUsage: j,
          workspaceAdminRequests: C,
          isWorkspaceAdminRequestsLoading: k,
          isSavingWorkspaceAdminRequest: S,
          saveWorkspaceAdminRequest: M,
        } = e,
        N = void 0 !== u && u,
        E = void 0 === c || c,
        I = void 0 !== d && d,
        L = void 0 !== m && m,
        U = void 0 !== p && p,
        D = void 0 === x || x,
        F = void 0 !== y && y,
        z = void 0 !== b && b,
        $ = void 0 !== _ && _,
        H = void 0 === j ? null : j,
        B = void 0 === C ? null : C,
        G = void 0 !== k && k,
        W = void 0 !== S && S,
        K = L && null != f ? f : g
      if (
        r[0] !== $ ||
        r[1] !== N ||
        r[2] !== o ||
        r[3] !== E ||
        r[4] !== L ||
        r[5] !== W ||
        r[6] !== I ||
        r[7] !== G ||
        r[8] !== g ||
        r[9] !== h ||
        r[10] !== f ||
        r[11] !== M ||
        r[12] !== U ||
        r[13] !== D ||
        r[14] !== F ||
        r[15] !== z ||
        r[16] !== K ||
        r[17] !== B ||
        r[18] !== H ||
        r[19] !== v
      ) {
        a = Symbol.for("react.early_return_sentinel")
        e: {
          var X, Y, V
          let e,
            i = (0, tn.mO)(K),
            l = tC(i, null),
            r =
              L && null != f
                ? new Map(tC((0, tn.mO)(f), null).map((e) => [e.key, (0, te.rU)(e.bucket.usedPercent ?? 0)]))
                : null,
            u = U
              ? ((X = H),
                (Y = K),
                null == (e = (0, O.Li)(X))
                  ? null
                  : {
                      key: "workspace-monthly",
                      remainingPercent: e.remainingPercent,
                      resetAt:
                        (Y?.spend_control?.individual_limit?.unit ?? "credit") === (X?.balance_unit ?? "credit") &&
                        Number(Y?.spend_control?.individual_limit?.limit) === e.limit
                          ? (Y?.spend_control?.individual_limit?.reset_at ?? null)
                          : null,
                      usedAmount: String(e.used),
                      limitAmount: String(e.limit),
                    })
              : (function ({ rateLimitStatus: e, coreUsageLimitRows: t }) {
                  let n = e?.spend_control?.individual_limit ?? null
                  if (null != n)
                    return {
                      key: "spend-control-monthly",
                      remainingPercent: n.remaining_percent,
                      resetAt: n.reset_at,
                      usedAmount: n.used,
                      limitAmount: n.limit,
                    }
                  let s = t.find(tS) ?? null
                  if (null == s) return null
                  let i = s.bucket.usedPercent ?? 0
                  return {
                    key: s.key,
                    remainingPercent: (0, te.rU)(i),
                    resetAt: s.bucket.resetsAt ?? null,
                    usedAmount: null,
                    limitAmount: null,
                  }
                })({ rateLimitStatus: K, coreUsageLimitRows: l })
          D || (u = null)
          let c = D && null == u ? l : l.filter(tb),
            d = tC(i, "gpt-5.3-codex-spark"),
            m = U && $,
            p = v?.kind === "custom" ? v.request_url : null,
            x = U && null == u
          if (null == u && 0 === c.length && 0 === d.length && !x && !m) {
            a = null
            break e
          }
          ;((t =
            null != u || c.length > 0 || x || m
              ? (0, s.jsxs)(T.X, {
                  children: [
                    o ??
                      (0, s.jsx)(T.X.Header, {
                        title: z
                          ? (0, s.jsx)(A.A, { id: "settings.usage.limits.plan.title", defaultMessage: "Plan limits" })
                          : (0, s.jsx)(A.A, {
                              id: "settings.usage.limits.title",
                              defaultMessage: "General usage limits",
                            }),
                        subtitle: z
                          ? (0, s.jsx)(A.A, {
                              id: "settings.usage.limits.plan.subtitle",
                              defaultMessage:
                                "Shared across Chat, Codex, Work, Workspace Agents, ChatGPT for Excel, and ChatGPT for PowerPoint.",
                            })
                          : null,
                      }),
                    (0, s.jsxs)(T.X.Content, {
                      children: [
                        x
                          ? (0, s.jsx)(t_, {
                              isPolling: E,
                              currentMonthUsage: H?.current_month_usage ?? null,
                              isUsdWorkspace: I,
                              showEstimatedSpend: z && !I,
                            })
                          : null,
                        null != u || c.length > 0
                          ? (0, s.jsxs)(R.t, {
                              className: F ? "relative z-10" : void 0,
                              dividers: !N,
                              variant: N ? "metered" : "default",
                              children: [
                                null != u
                                  ? (0, s.jsx)(
                                      tj,
                                      {
                                        isPolling: E,
                                        fullWidth: N,
                                        isResetFillActive: L,
                                        isUsdWorkspace: I,
                                        resetFillAnimation: h,
                                        resetFillRemainingPercent: r?.get(u.key),
                                        showUsageBillingLayout: z,
                                        usageLimit: u,
                                      },
                                      u.key,
                                    )
                                  : null,
                                c.map((e) =>
                                  (0, s.jsx)(
                                    tw,
                                    {
                                      fullWidth: N,
                                      isResetFillActive: L,
                                      rateLimitRow: e,
                                      resetFillAnimation: h,
                                      resetFillRemainingPercent: r?.get(e.key),
                                    },
                                    e.key,
                                  ),
                                ),
                              ],
                            })
                          : null,
                        F ? (0, s.jsx)(s.Fragment, { children: (0, s.jsx)(tf, { rateLimitStatus: g }) }) : null,
                        m && v?.kind === "openai_native"
                          ? (0, s.jsx)(tA, {
                              pendingRequest:
                                ((V = B),
                                V?.items.find((e) => "pending" === e.status && null != (e.payloads.find(tk) ?? null)) ??
                                  null),
                              isLoading: G,
                              isSaving: W,
                              saveWorkspaceAdminRequest: M,
                            })
                          : null,
                        m && v?.kind === "custom"
                          ? (0, s.jsx)(R.t, {
                              className: "mt-2",
                              children: (0, s.jsx)(P.ic, {
                                label: null,
                                description:
                                  null != v.instructions
                                    ? (0, s.jsx)("span", {
                                        className: "leading-relaxed whitespace-pre-wrap",
                                        children: v.instructions,
                                      })
                                    : null,
                                control:
                                  null != p
                                    ? (0, s.jsx)(w.$, {
                                        color: "primary",
                                        size: "medium",
                                        className: "rounded-full",
                                        onClick: (e) => {
                                          ;(0, q.PQ)({ event: e, href: p, initiator: "open_in_browser_bridge" })
                                        },
                                        children: (0, s.jsx)(A.A, {
                                          id: "settings.usage.limits.customRequestIncrease",
                                          defaultMessage: "Request more usage",
                                        }),
                                      })
                                    : null,
                              }),
                            })
                          : null,
                      ],
                    }),
                  ],
                })
              : null),
            (n =
              d.length > 0
                ? (0, s.jsxs)(T.X, {
                    children: [
                      (0, s.jsx)(T.X.Header, {
                        title: (0, s.jsx)(A.A, {
                          id: "settings.usage.limits.spark.title",
                          defaultMessage: "GPT-5.3-Codex-Spark usage limits",
                        }),
                      }),
                      (0, s.jsx)(T.X.Content, {
                        children: (0, s.jsx)(R.t, {
                          dividers: !N,
                          variant: N ? "metered" : "default",
                          children: d.map((e) =>
                            (0, s.jsx)(
                              tw,
                              {
                                fullWidth: N,
                                isResetFillActive: !1,
                                rateLimitRow: e,
                                resetFillAnimation: void 0,
                                resetFillRemainingPercent: void 0,
                              },
                              e.key,
                            ),
                          ),
                        }),
                      }),
                    ],
                  })
                : null))
        }
        ;((r[0] = $),
          (r[1] = N),
          (r[2] = o),
          (r[3] = E),
          (r[4] = L),
          (r[5] = W),
          (r[6] = I),
          (r[7] = G),
          (r[8] = g),
          (r[9] = h),
          (r[10] = f),
          (r[11] = M),
          (r[12] = U),
          (r[13] = D),
          (r[14] = F),
          (r[15] = z),
          (r[16] = K),
          (r[17] = B),
          (r[18] = H),
          (r[19] = v),
          (r[20] = t),
          (r[21] = n),
          (r[22] = a))
      } else ((t = r[20]), (n = r[21]), (a = r[22]))
      return a !== Symbol.for("react.early_return_sentinel")
        ? a
        : (r[23] !== t || r[24] !== n
            ? ((l = (0, s.jsxs)(s.Fragment, { children: [t, n] })), (r[23] = t), (r[24] = n), (r[25] = l))
            : (l = r[25]),
          l)
    }
    function tb(e) {
      return !tS(e)
    }
    function t_(e) {
      let t,
        n,
        a,
        l,
        r = (0, i.c)(14),
        { currentMonthUsage: o, isPolling: u, isUsdWorkspace: c, noLimitLabel: d, showEstimatedSpend: m } = e,
        g = (0, z.A)(),
        h = o ?? 0,
        f = m && null != o && o > 0
      r[0] !== u || r[1] !== h || r[2] !== f
        ? ((t = { isPolling: u, credits: h, enabled: f }), (r[0] = u), (r[1] = h), (r[2] = f), (r[3] = t))
        : (t = r[3])
      let { data: p } = (0, e7.Q4)(t),
        x = m && p?.estimated_usage_usd_micros != null ? p.estimated_usage_usd_micros / 1e6 : null
      return (
        r[4] !== d ? ((n = (0, s.jsx)(tv, { label: d })), (r[4] = d), (r[5] = n)) : (n = r[5]),
        r[6] !== o || r[7] !== x || r[8] !== g || r[9] !== c
          ? ((a =
              null == o
                ? null
                : (0, s.jsx)(P.ic, {
                    label: (0, s.jsx)(A.A, {
                      id: "settings.usage.limits.monthly.currentUsage",
                      defaultMessage: "Your usage this month",
                    }),
                    control: (0, s.jsxs)("span", {
                      className: "text-sm text-secondary tabular-nums",
                      children: [
                        c
                          ? (0, s.jsx)(Q.Gr, {
                              value: Math.max(o, 0),
                              style: "currency",
                              currency: "USD",
                              minimumFractionDigits: 2,
                              maximumFractionDigits: 6,
                            })
                          : null,
                        c || null != x
                          ? null
                          : (0, s.jsx)(A.A, {
                              id: "settings.usage.limits.monthly.currentUsageCredits",
                              defaultMessage: "{credits, plural, one {# credit} other {# credits}}",
                              values: { credits: Math.max(o, 0) },
                            }),
                        c || null == x
                          ? null
                          : (0, s.jsx)(A.A, {
                              id: "settings.usage.limits.monthly.currentUsageCreditsAndEstimatedSpend",
                              defaultMessage: "{credits, plural, one {# credit} other {# credits}} \xb7 Est. {cost}",
                              values: {
                                credits: Math.max(o, 0),
                                cost: g.formatNumber(x, {
                                  style: "currency",
                                  currency: "USD",
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: x > 0 && x < 0.01 ? 6 : 2,
                                }),
                              },
                            }),
                      ],
                    }),
                  })),
            (r[6] = o),
            (r[7] = x),
            (r[8] = g),
            (r[9] = c),
            (r[10] = a))
          : (a = r[10]),
        r[11] !== n || r[12] !== a
          ? ((l = (0, s.jsxs)(R.t, { children: [n, a] })), (r[11] = n), (r[12] = a), (r[13] = l))
          : (l = r[13]),
        l
      )
    }
    function tv(e) {
      let t,
        n,
        a,
        l = (0, i.c)(5),
        { label: r } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(e8.A, { "aria-hidden": !0, className: "icon-sm text-tertiary" })), (l[0] = t))
          : (t = l[0]),
        l[1] !== r
          ? ((n =
              r ??
              (0, s.jsx)(A.A, {
                id: "settings.usage.limits.monthly.none",
                defaultMessage: "Your admin hasn\u2019t set a usage limit",
              })),
            (l[1] = r),
            (l[2] = n))
          : (n = l[2]),
        l[3] !== n
          ? ((a = (0, s.jsx)(P.ic, {
              icon: t,
              label: (0, s.jsx)("span", { className: "font-normal text-secondary", children: n }),
              control: null,
            })),
            (l[3] = n),
            (l[4] = a))
          : (a = l[4]),
        a
      )
    }
    function tA(e) {
      let t,
        n,
        a,
        r,
        o,
        u,
        c,
        d = (0, i.c)(28),
        { pendingRequest: m, isLoading: g, isSaving: h, saveWorkspaceAdminRequest: f } = e,
        p = (0, _.gh)(ea.u),
        x = (0, z.A)(),
        [y, b] = (0, l.useState)(!1),
        [v, j] = (0, l.useState)(m?.justification ?? "")
      d[0] !== x || d[1] !== v || d[2] !== m || d[3] !== f || d[4] !== p
        ? ((t = () => {
            let e = v.trim()
            0 === e.length
              ? p
                  .get(en.Id)
                  .warning(
                    x.formatMessage({
                      id: "settings.usage.limits.requestMissingJustification",
                      defaultMessage: "Enter a justification to submit your request",
                    }),
                  )
              : f?.({ justification: e, requestId: m?.id })
                  .then(() => {
                    ;(p
                      .get(en.Id)
                      .success(
                        x.formatMessage(
                          null == m
                            ? {
                                id: "settings.usage.limits.requestSaved",
                                defaultMessage: "Request submitted",
                                description: "Toast shown when a workspace usage limit request is submitted",
                              }
                            : {
                                id: "settings.usage.limits.requestUpdated",
                                defaultMessage: "Request updated",
                                description: "Toast shown when a workspace usage limit request is updated",
                              },
                        ),
                      ),
                      b(!1))
                  })
                  .catch((e) => {
                    null == m &&
                    e instanceof ts.FetchError &&
                    409 === e.status &&
                    (0, e9.d)(e)?.message === "A pending workspace admin request already exists."
                      ? p
                          .get(en.Id)
                          .warning(
                            x.formatMessage({
                              id: "settings.usage.limits.requestAlreadyPending",
                              defaultMessage: "You already have a usage request pending admin review.",
                            }),
                          )
                      : p
                          .get(en.Id)
                          .danger(
                            x.formatMessage({
                              id: "settings.usage.limits.requestSaveError",
                              defaultMessage: "Could not save your request. Please try again",
                            }),
                            { errorAnalytics: { toastId: "settings.usage.limits.requestSaveError" } },
                          )
                  })
          }),
          (d[0] = x),
          (d[1] = v),
          (d[2] = m),
          (d[3] = f),
          (d[4] = p),
          (d[5] = t))
        : (t = d[5])
      let C = t
      d[6] !== m
        ? ((n =
            null != m
              ? (0, s.jsx)("div", {
                  className: "text-sm text-secondary",
                  children: (0, s.jsx)(A.A, {
                    id: "settings.usage.limits.requestPending",
                    defaultMessage: "Your request is pending admin review.",
                  }),
                })
              : null),
          (d[6] = m),
          (d[7] = n))
        : (n = d[7])
      let k = null == f
      return (
        d[8] !== m?.justification
          ? ((a = () => {
              ;(j(m?.justification ?? ""), b(!0))
            }),
            (d[8] = m?.justification),
            (d[9] = a))
          : (a = d[9]),
        d[10] !== m
          ? ((r =
              null == m
                ? (0, s.jsx)(A.A, { id: "settings.usage.limits.requestIncrease", defaultMessage: "Request more usage" })
                : (0, s.jsx)(A.A, {
                    id: "settings.usage.limits.updatePendingRequest",
                    defaultMessage: "Update pending request",
                  })),
            (d[10] = m),
            (d[11] = r))
          : (r = d[11]),
        d[12] !== g || d[13] !== k || d[14] !== a || d[15] !== r
          ? ((o = (0, s.jsx)(w.$, {
              color: "primary",
              size: "medium",
              className: "self-start rounded-full",
              loading: g,
              disabled: k,
              onClick: a,
              children: r,
            })),
            (d[12] = g),
            (d[13] = k),
            (d[14] = a),
            (d[15] = r),
            (d[16] = o))
          : (o = d[16]),
        d[17] !== C || d[18] !== x || d[19] !== y || d[20] !== h || d[21] !== v || d[22] !== m
          ? ((u = y
              ? (0, s.jsx)(R.t, {
                  className: "mt-1 w-full",
                  children: (0, s.jsxs)("div", {
                    className: "flex flex-col gap-3 p-3",
                    children: [
                      (0, s.jsxs)("label", {
                        className: "flex flex-col gap-1.5 text-sm font-medium text-default",
                        children: [
                          (0, s.jsx)(A.A, {
                            id: "settings.usage.limits.requestJustificationLabel",
                            defaultMessage: "Justification",
                          }),
                          (0, s.jsx)(e6.TM, {
                            value: v,
                            rows: 3,
                            placeholder: x.formatMessage({
                              id: "settings.usage.limits.requestJustificationPlaceholder",
                              defaultMessage: "Tell your admin why you need more usage",
                            }),
                            onChange: (e) => {
                              j(e.target.value)
                            },
                          }),
                        ],
                      }),
                      (0, s.jsxs)("div", {
                        className: "flex justify-end gap-2",
                        children: [
                          (0, s.jsx)(w.$, {
                            color: "secondary",
                            size: "default",
                            onClick: () => {
                              b(!1)
                            },
                            children: (0, s.jsx)(A.A, {
                              id: "settings.usage.limits.requestCancel",
                              defaultMessage: "Cancel",
                            }),
                          }),
                          (0, s.jsx)(w.$, {
                            color: "primary",
                            size: "default",
                            loading: h,
                            onClick: C,
                            children:
                              null == m
                                ? (0, s.jsx)(A.A, {
                                    id: "settings.usage.limits.requestSave",
                                    defaultMessage: "Submit request",
                                  })
                                : (0, s.jsx)(A.A, {
                                    id: "settings.usage.limits.requestUpdate",
                                    defaultMessage: "Update request",
                                  }),
                          }),
                        ],
                      }),
                    ],
                  }),
                })
              : null),
            (d[17] = C),
            (d[18] = x),
            (d[19] = y),
            (d[20] = h),
            (d[21] = v),
            (d[22] = m),
            (d[23] = u))
          : (u = d[23]),
        d[24] !== n || d[25] !== o || d[26] !== u
          ? ((c = (0, s.jsxs)("div", { className: "mt-2 flex flex-col items-start gap-2", children: [n, o, u] })),
            (d[24] = n),
            (d[25] = o),
            (d[26] = u),
            (d[27] = c))
          : (c = d[27]),
        c
      )
    }
    function tj(e) {
      let t,
        n,
        a,
        l,
        r,
        o,
        u,
        c,
        d = (0, i.c)(40),
        {
          fullWidth: m,
          isPolling: g,
          isResetFillActive: h,
          isUsdWorkspace: f,
          resetFillAnimation: p,
          resetFillRemainingPercent: x,
          showUsageBillingLayout: y,
          usageLimit: b,
        } = e,
        _ = void 0 !== m && m,
        v = void 0 !== h && h,
        j = (0, z.A)()
      d[0] !== b.remainingPercent
        ? ((t = (0, te.N8)(b.remainingPercent)), (d[0] = b.remainingPercent), (d[1] = t))
        : (t = d[1])
      let w = t
      d[2] !== b.resetAt
        ? ((a = null == (n = (0, te.tB)(b.resetAt)) ? null : (0, te.h6)(n)), (d[2] = b.resetAt), (d[3] = n), (d[4] = a))
        : ((n = d[3]), (a = d[4]))
      let C = a,
        k = null
      if (null != b.usedAmount && null != b.limitAmount) {
        let e
        ;(d[5] !== j || d[6] !== f || d[7] !== b.limitAmount || d[8] !== b.usedAmount
          ? ((e = f
              ? j.formatMessage(
                  { id: "settings.usage.limits.monthly.usdUsed", defaultMessage: "{used} of {limit} used" },
                  { used: (0, ta.W)(Number(b.usedAmount), j), limit: (0, ta.W)(Number(b.limitAmount), j) },
                )
              : j.formatMessage(
                  { id: "settings.usage.limits.monthly.creditsUsed", defaultMessage: "{used} of {limit} credits used" },
                  { used: tN(j, b.usedAmount), limit: tN(j, b.limitAmount) },
                )),
            (d[5] = j),
            (d[6] = f),
            (d[7] = b.limitAmount),
            (d[8] = b.usedAmount),
            (d[9] = e))
          : (e = d[9]),
          (k = e))
      }
      let S = null
      if (_ && null != n) {
        let e
        ;(d[10] !== n ? ((e = (0, s.jsx)(tr, { resetAt: n })), (d[10] = n), (d[11] = e)) : (e = d[11]), (S = e))
      } else if (null != C) {
        let e
        ;(d[12] !== C
          ? ((e = (0, s.jsx)(A.A, {
              id: "settings.usage.limits.window.resetAt",
              defaultMessage: "Resets {time}",
              values: { time: C },
            })),
            (d[12] = C),
            (d[13] = e))
          : (e = d[13]),
          (S = e))
      }
      if (y) {
        let e,
          t = null == b.limitAmount ? null : Number(b.limitAmount),
          n = null == b.usedAmount ? null : Number(b.usedAmount)
        return (
          d[14] !== g || d[15] !== f || d[16] !== w || d[17] !== S || d[18] !== t || d[19] !== n || d[20] !== k
            ? ((e = (0, s.jsx)(ti, {
                isPolling: g,
                isUsdWorkspace: f,
                limitAmount: t,
                remainingPercent: w,
                resetLabel: S,
                usedAmount: n,
                usageLabel: k,
              })),
              (d[14] = g),
              (d[15] = f),
              (d[16] = w),
              (d[17] = S),
              (d[18] = t),
              (d[19] = n),
              (d[20] = k),
              (d[21] = e))
            : (e = d[21]),
          e
        )
      }
      d[22] !== S || d[23] !== k
        ? ((l =
            null != k || null != S
              ? (0, s.jsxs)("span", {
                  className: "flex flex-wrap gap-x-2",
                  children: [
                    null != k ? (0, s.jsx)("span", { children: k }) : null,
                    null != S ? (0, s.jsx)("span", { children: S }) : null,
                  ],
                })
              : null),
          (d[22] = S),
          (d[23] = k),
          (d[24] = l))
        : (l = d[24])
      let M = l,
        N = _ ? "stacked" : "default"
      d[25] === Symbol.for("react.memo_cache_sentinel")
        ? ((r = (0, s.jsx)(A.A, { id: "settings.usage.limits.monthly.label", defaultMessage: "Monthly usage limit" })),
          (d[25] = r))
        : (r = d[25])
      let E = _ ? null : M,
        I = _ ? M : void 0
      return (
        d[26] !== j
          ? ((o = j.formatMessage({
              id: "settings.usage.limits.monthly.progress.remainingAriaLabel",
              defaultMessage: "Monthly usage remaining",
            })),
            (d[26] = j),
            (d[27] = o))
          : (o = d[27]),
        d[28] !== _ || d[29] !== v || d[30] !== w || d[31] !== p || d[32] !== x || d[33] !== o || d[34] !== I
          ? ((u = (0, s.jsx)(tx.I, {
              fullWidth: _,
              description: I,
              accessibleLabel: o,
              isResetFillActive: v,
              remainingLabel: "remaining",
              remainingPercent: w,
              resetFillAnimation: p,
              resetFillRemainingPercent: x,
            })),
            (d[28] = _),
            (d[29] = v),
            (d[30] = w),
            (d[31] = p),
            (d[32] = x),
            (d[33] = o),
            (d[34] = I),
            (d[35] = u))
          : (u = d[35]),
        d[36] !== u || d[37] !== N || d[38] !== E
          ? ((c = (0, s.jsx)(P.ic, { variant: N, label: r, description: E, control: u })),
            (d[36] = u),
            (d[37] = N),
            (d[38] = E),
            (d[39] = c))
          : (c = d[39]),
        c
      )
    }
    function tw(e) {
      var t, n, a
      let l,
        r,
        o,
        u,
        c,
        d,
        m,
        g = (0, i.c)(27),
        {
          fullWidth: h,
          isResetFillActive: f,
          rateLimitRow: p,
          resetFillAnimation: x,
          resetFillRemainingPercent: y,
        } = e,
        b = void 0 !== h && h,
        _ = (0, z.A)()
      g[0] !== _ || g[1] !== p.bucket.resetsAt || g[2] !== p.bucket.windowDurationMins
        ? ((o =
            null == (r = (0, te.tB)(p.bucket.resetsAt ?? null))
              ? null
              : tM(p.bucket.windowDurationMins ?? 0, 10080)
                ? _.formatDate(r, { dateStyle: "medium", timeStyle: "short" })
                : (0, te.h6)(r)),
          (g[0] = _),
          (g[1] = p.bucket.resetsAt),
          (g[2] = p.bucket.windowDurationMins),
          (g[3] = r),
          (g[4] = o))
        : ((r = g[3]), (o = g[4]))
      let v = null
      if (b && null != r) {
        let e
        ;(g[5] !== r ? ((e = (0, s.jsx)(tr, { resetAt: r })), (g[5] = r), (g[6] = e)) : (e = g[6]), (v = e))
      } else if (null != o) {
        let e
        ;(g[7] !== o
          ? ((e = (0, s.jsx)(A.A, {
              id: "settings.usage.limits.window.resetAt",
              defaultMessage: "Resets {time}",
              values: { time: o },
            })),
            (g[7] = o),
            (g[8] = e))
          : (e = g[8]),
          (v = e))
      }
      let j = p.bucket.usedPercent ?? 0
      g[9] !== j ? ((u = (0, te.rU)(j)), (g[9] = j), (g[10] = u)) : (u = g[10])
      let w = u,
        C = b ? "stacked" : "default"
      g[11] !== b || g[12] !== _ || g[13] !== p
        ? ((t = p),
          (n = b),
          (a = _),
          (l = t.bucket.windowDurationMins ?? 0),
          (c = tS(t)
            ? (0, s.jsx)(A.A, { id: "settings.usage.limits.monthly.label", defaultMessage: "Monthly usage limit" })
            : tM(l, 300)
              ? n
                ? (0, s.jsx)(A.A, { id: "settings.usage.personalLimits.fiveHour", defaultMessage: "5-hour limit" })
                : (0, s.jsx)(A.A, { id: "settings.usage.limits.fiveHour.label", defaultMessage: "5 hour usage limit" })
              : tM(l, 10080)
                ? n
                  ? (0, s.jsx)(A.A, { id: "settings.usage.personalLimits.weekly", defaultMessage: "Weekly limit" })
                  : (0, s.jsx)(A.A, { id: "settings.usage.limits.week.label", defaultMessage: "Weekly usage limit" })
                : tM(l, 1440)
                  ? (0, s.jsx)(A.A, { id: "settings.usage.limits.day.label", defaultMessage: "Daily usage limit" })
                  : (0, s.jsx)(A.A, {
                      id: "settings.usage.limits.customWindow.label",
                      defaultMessage: "{duration} usage limit",
                      values: { duration: (0, te.He)({ intl: a, minutes: l }) },
                    })),
          (g[11] = b),
          (g[12] = _),
          (g[13] = p),
          (g[14] = c))
        : (c = g[14])
      let k = b ? void 0 : v,
        S = b ? v : void 0
      return (
        g[15] !== b || g[16] !== f || g[17] !== w || g[18] !== x || g[19] !== y || g[20] !== S
          ? ((d = (0, s.jsx)(tx.I, {
              fullWidth: b,
              description: S,
              isResetFillActive: f,
              remainingPercent: w,
              resetFillAnimation: x,
              resetFillRemainingPercent: y,
            })),
            (g[15] = b),
            (g[16] = f),
            (g[17] = w),
            (g[18] = x),
            (g[19] = y),
            (g[20] = S),
            (g[21] = d))
          : (d = g[21]),
        g[22] !== C || g[23] !== c || g[24] !== k || g[25] !== d
          ? ((m = (0, s.jsx)(P.ic, { variant: C, label: c, description: k, control: d })),
            (g[22] = C),
            (g[23] = c),
            (g[24] = k),
            (g[25] = d),
            (g[26] = m))
          : (m = g[26]),
        m
      )
    }
    function tC(e, t) {
      let n = null == t ? (e.find((e) => null == e.limitName) ?? null) : (0, tn.nW)(e, t)
      return null == n ? [] : (0, tt.m)({ entry: n, keyPrefix: t ?? "core" })
    }
    function tk(e) {
      return (
        "spend_limit" === e.kind &&
        "account_user_spend_controls" === e.target.source &&
        "account_user.credit_limits" === e.target.source_id
      )
    }
    function tS(e) {
      return tM(e.bucket.windowDurationMins ?? 0, 43200)
    }
    function tM(e, t) {
      return !!Number.isFinite(e) && !(e <= 0) && Math.abs(e - t) <= 0.05 * t
    }
    function tN(e, t) {
      let n = Number(t)
      return Number.isFinite(n)
        ? e.formatNumber(Math.max(n, 0), { minimumFractionDigits: 0, maximumFractionDigits: 0 })
        : t
    }
    var tE = n("iwfv"),
      tI = n("k5W1"),
      tT = n("udvD"),
      tP = n("wJwX"),
      tR = n("AJ5E"),
      tL = n("lF64"),
      tU = n("fsM1"),
      tO = n("r9xd"),
      tD = n("Y9i8"),
      tF = n("bVeK"),
      tz = n("o6lh"),
      tq = n("Rd02"),
      t$ = n("MFyU"),
      tH = n("O28E")
    function tB(e) {
      let t,
        n,
        a,
        l,
        r,
        o,
        u = (0, i.c)(14),
        { rateLimitStatus: c, reduceMotion: d } = e,
        m = (0, j.As)()
      if (u[0] !== m || u[1] !== c) {
        r = Symbol.for("react.early_return_sentinel")
        e: {
          let e,
            s = (0, tn.mO)(c).find(tW),
            i = null == s ? [] : (0, tt.m)({ entry: s, keyPrefix: "core" }),
            o = []
          for (let t of (u[7] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = [300, 10080]), (u[7] = e))
            : (e = u[7]),
          e))
            i.some((e) => {
              let { bucket: n } = e
              return 1 >= Math.abs((n.windowDurationMins ?? 0) - t)
            }) && o.push(t)
          if (
            null == m.accountId ||
            null == m.userId ||
            ("chatgpt" !== m.authMethod && "chatgptAuthTokens" !== m.authMethod) ||
            0 === o.length
          ) {
            r = null
            break e
          }
          ;((t = tK), (n = `${m.accountId}:${m.userId}`), (a = o), (l = i.map(tG)))
        }
        ;((u[0] = m), (u[1] = c), (u[2] = t), (u[3] = n), (u[4] = a), (u[5] = l), (u[6] = r))
      } else ((t = u[2]), (n = u[3]), (a = u[4]), (l = u[5]), (r = u[6]))
      return r !== Symbol.for("react.early_return_sentinel")
        ? r
        : (u[8] !== t || u[9] !== d || u[10] !== n || u[11] !== a || u[12] !== l
            ? ((o = (0, s.jsx)(t, { availableWindows: a, currentWindows: l, reduceMotion: d }, n)),
              (u[8] = t),
              (u[9] = d),
              (u[10] = n),
              (u[11] = a),
              (u[12] = l),
              (u[13] = o))
            : (o = u[13]),
          o)
    }
    function tG(e) {
      let { bucket: t } = e
      return t
    }
    function tW(e) {
      let { limitName: t } = e
      return null == t
    }
    function tK(e) {
      let t,
        n,
        a,
        o,
        u,
        c,
        d,
        m,
        g,
        h,
        f,
        p,
        x,
        y,
        b,
        _,
        v,
        C,
        k,
        M,
        N,
        E,
        I,
        P,
        R,
        L,
        U,
        O,
        D,
        F,
        q,
        $,
        H,
        B,
        G,
        W,
        K,
        X,
        Y,
        V = (0, i.c)(118),
        { currentWindows: Z, now: J, availableWindows: ee, reduceMotion: et } = e,
        en = (0, l.useId)(),
        es = new Intl.DateTimeFormat().resolvedOptions().timeZone,
        ei = (0, j.As)(),
        ea = (0, z.A)(),
        el = (0, r.KC)(),
        [er, eo] = (0, l.useState)(300)
      V[0] !== ee || V[1] !== er
        ? ((t = ee.includes(er) ? er : (ee[0] ?? 10080)), (V[0] = ee), (V[1] = er), (V[2] = t))
        : (t = V[2])
      let eu = t
      V[3] !== eu ? ((n = (e) => 1 >= Math.abs((e.windowDurationMins ?? 0) - eu)), (V[3] = eu), (V[4] = n)) : (n = V[4])
      let em = Z.find(n),
        [eg, eh] = (0, l.useState)(!1),
        [ef, ep] = (0, l.useState)(null),
        [ex, ey] = (0, l.useState)(!1)
      V[5] !== ei || V[6] !== eu
        ? ((a = (function ({ accountId: e, userId: t, authMethod: n }, s) {
            return {
              queryKey: ["plan-limit-balance-history", e, t, s],
              enabled: ("chatgpt" === n || "chatgptAuthTokens" === n) && null != e && null != t,
              queryFn: async ({ signal: e }) => {
                let t
                do {
                  e.throwIfAborted()
                  try {
                    let n = await ed.CodexRequest.safeGet("/wham/usage/plan_limit_balance_history", {
                      parameters: { query: { window_minutes: s, cursor: t?.next_cursor } },
                      signal: e,
                      expectedErrorStatuses: [404, 409],
                    })
                    null == t ? (t = n) : (t.points.push(...n.points), (t.next_cursor = n.next_cursor))
                  } catch (e) {
                    if (e instanceof ts.FetchError && 404 === e.status) return null
                    throw e
                  }
                } while (null != t.next_cursor)
                return t
              },
              retry: (e, t) => e < 1 && t instanceof ts.FetchError && 409 === t.status,
              staleTime: ec.D.FIVE_MINUTES,
              refetchOnWindowFocus: !1,
            }
          })(ei, eu)),
          (V[5] = ei),
          (V[6] = eu),
          (V[7] = a))
        : (a = V[7])
      let { data: eb, dataUpdatedAt: e_, isSuccess: ev, isPending: eA, isError: ej, refetch: ew } = (0, S.I)(a),
        eC = eb?.points.at(-1),
        ek = eb?.points[0]
      V[8] !== ek ? ((o = null == ek ? void 0 : Date.parse(ek.observed_at)), (V[8] = ek), (V[9] = o)) : (o = V[9])
      let eS = o,
        eM = eb?.data_as_of ?? eC?.observed_at,
        eN = null == eM ? void 0 : Date.parse(eM)
      V[10] !== e_ || V[11] !== J
        ? ((u = (e) => J ?? Math.max(e.getTime(), e_)), (V[10] = e_), (V[11] = J), (V[12] = u))
        : (u = V[12])
      let eE = (0, tl.wv)(u)
      if (ev && null == eb) return null
      let eI = eb?.points.flatMap((e, t) => {
          let n = eb.points[t - 1]
          if (null == n || n.plan_type !== e.plan_type) return []
          let s = Date.parse(n.estimated_reset_at)
          return s > Date.parse(n.observed_at) &&
            s <= Date.parse(e.observed_at) &&
            Date.parse(e.estimated_reset_at) - s > 6e4
            ? [s]
            : []
        }),
        eT = 0,
        eP =
          null == eb || null == eS || null == eN
            ? void 0
            : Array.from({ length: 64 }, (e, t) => {
                let n = eS + ((eE - eS) * t) / 63
                if (n > eN) return { timestamp: n, remaining: null }
                for (; eT + 1 < eb.points.length && Date.parse(eb.points[eT + 1].observed_at) <= n;) eT += 1
                let s = eb.points[eT],
                  i = Date.parse(s.observed_at),
                  a = eI?.find((e) => e > i && e <= n)
                return { timestamp: n, remaining: null == a ? s.remaining_basis_points / 100 : 100 }
              }),
        eR = eP?.find((e) => !eg && e.timestamp === ef && null != e.remaining),
        eL = T.X
      ;(V[13] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = (0, s.jsx)(A.A, { id: "settings.usage.balanceHistory.title", defaultMessage: "Recent plan usage" })),
          (d = (0, s.jsx)(A.A, {
            id: "settings.usage.balanceHistory.description",
            defaultMessage: "How your activity draws down your allowance",
          })),
          (V[13] = c),
          (V[14] = d))
        : ((c = V[13]), (d = V[14])),
        V[15] !== ee || V[16] !== ea || V[17] !== et || V[18] !== eu
          ? ((m =
              ee.length > 1
                ? (0, s.jsx)(tD.q, {
                    ariaLabel: ea.formatMessage({
                      id: "settings.usage.balanceHistory.window",
                      defaultMessage: "Plan limit window",
                    }),
                    selectedId: String(eu),
                    size: "compact",
                    animateSelection: !et,
                    options: ee.map(tZ),
                    onSelect: (e) => eo("300" === e ? 300 : 10080),
                  })
                : null),
            (V[15] = ee),
            (V[16] = ea),
            (V[17] = et),
            (V[18] = eu),
            (V[19] = m))
          : (m = V[19]),
        V[20] !== m
          ? ((g = (0, s.jsx)(T.X.Header, { title: c, subtitle: d, actions: m })), (V[20] = m), (V[21] = g))
          : (g = V[21]))
      let eU = T.X,
        eO = t$.G
      V[22] === Symbol.for("react.memo_cache_sentinel") ? ((h = []), (V[22] = h)) : (h = V[22])
      let eD = (eP?.length ?? 0) > 0,
        eF =
          null == eC
            ? null
            : (0, s.jsx)(tu.m, {
                content: (0, s.jsx)(A.A, {
                  id: "settings.usage.balanceHistory.carriedBalanceHelp",
                  defaultMessage:
                    "Updated daily. Bars carry the last observed balance forward between samples and estimate full allowance at resets. Balances and reset times are approximate.",
                }),
                children: (0, s.jsx)("span", {
                  children:
                    null != eR
                      ? ea.formatDate(eR.timestamp, {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                          timeZone: es,
                        })
                      : (0, s.jsx)(A.A, {
                          id: "settings.usage.balanceHistory.historyThroughCaption",
                          defaultMessage: "History through {time}",
                          values: {
                            time: ea.formatDate(eM, {
                              month: "short",
                              day: "numeric",
                              hour: "numeric",
                              minute: "2-digit",
                              timeZone: es,
                            }),
                          },
                        }),
                }),
              }),
        ez,
        eq =
          null == em
            ? null
            : (0, s.jsx)(Q.Gr, {
                value: (eR?.remaining ?? (0, te.rU)(em.usedPercent)) / 100,
                style: "percent",
                maximumFractionDigits: +(null != eR),
              })
      ;(V[23] !== ew
        ? ((f = () => {
            ew()
          }),
          (V[23] = ew),
          (V[24] = f))
        : (f = V[24]),
        V[25] !== ej || V[26] !== eA || V[27] !== et || V[28] !== f
          ? ((p = { isLoading: eA, isError: ej, reduceMotion: et, onRetry: f }),
            (V[25] = ej),
            (V[26] = eA),
            (V[27] = et),
            (V[28] = f),
            (V[29] = p))
          : (p = V[29]),
        V[30] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, s.jsx)(A.A, {
              id: "settings.usage.balanceHistory.empty",
              defaultMessage: "Balance history isn\u2019t available yet",
            })),
            (V[30] = x))
          : (x = V[30]))
      let e$ = tH.H
      V[31] === Symbol.for("react.memo_cache_sentinel") ? ((y = () => ep(null)), (V[31] = y)) : (y = V[31])
      let eH = tE.E
      ;(V[32] === Symbol.for("react.memo_cache_sentinel")
        ? ((b = (e) => ep(null == e.activeLabel ? null : Number(e.activeLabel))),
          (_ = () => ep(null)),
          (V[32] = b),
          (V[33] = _))
        : ((b = V[32]), (_ = V[33])),
        V[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = { top: 32, right: 0, bottom: 0, left: 0 }), (V[34] = v))
          : (v = V[34]),
        V[35] !== eg
          ? ((C = eg
              ? (0, s.jsx)("rect", { width: 8, height: 8, fill: "var(--color-background-secondary-ghost-hover)" })
              : null),
            (V[35] = eg),
            (V[36] = C))
          : (C = V[36]),
        V[37] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, s.jsx)("path", {
              d: "M-2 2L2-2M0 8L8 0M6 10L10 6",
              stroke: "var(--color-text-secondary)",
              strokeOpacity: 0.2,
            })),
            (V[37] = k))
          : (k = V[37]),
        V[38] !== en || V[39] !== C
          ? ((M = (0, s.jsx)("defs", {
              children: (0, s.jsxs)("pattern", {
                id: en,
                width: 8,
                height: 8,
                patternUnits: "userSpaceOnUse",
                children: [C, k],
              }),
            })),
            (V[38] = en),
            (V[39] = C),
            (V[40] = M))
          : (M = V[40]),
        V[41] !== eN || V[42] !== eE || V[43] !== en
          ? ((N =
              null != eN && eN < eE
                ? (0, s.jsx)(tI.T, {
                    x1: eN,
                    x2: eE,
                    y1: 0,
                    y2: 100,
                    fill: `url(#${en})`,
                    fillOpacity: 1,
                    stroke: "none",
                    shape: (0, s.jsx)(tQ, { onHoverChange: eh }),
                  })
                : null),
            (V[41] = eN),
            (V[42] = eE),
            (V[43] = en),
            (V[44] = N))
          : (N = V[44]),
        V[45] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (0, s.jsx)(tT.d, { vertical: !1, stroke: "var(--color-border-subtle)" })), (V[45] = E))
          : (E = V[45]),
        V[46] === Symbol.for("react.memo_cache_sentinel")
          ? ((I = (0, s.jsx)(tq.Qr, { unit: "percent", orientation: "right", ticks: [0, 50, 100] })), (V[46] = I))
          : (I = V[46]))
      let eB = eI?.map((e) => {
        let t = eP?.findIndex((t) => t.timestamp >= e)
        if (null == eP || null == t || t <= 0) return null
        let n = (eP[t - 1].timestamp + eP[t].timestamp) / 2
        return (0, s.jsx)(
          tP.e_,
          {
            segment: [
              { x: n, y: 0 },
              { x: n, y: 110 },
            ],
            ifOverflow: "visible",
            stroke: "var(--color-text-tertiary)",
            strokeDasharray: "3 3",
            label: {
              value: ea.formatMessage({ id: "settings.usage.balanceHistory.reset", defaultMessage: "Reset" }),
              position: "top",
              offset: 8,
              fill: "var(--color-text-tertiary)",
              className: "text-xs",
            },
          },
          e,
        )
      })
      V[47] !== eE || V[48] !== eS
        ? ((P = null != eS && null != eE ? [eS, (eS + eE) / 2, eE] : void 0), (V[47] = eE), (V[48] = eS), (V[49] = P))
        : (P = V[49])
      let eG = eS ?? "dataMin"
      ;(V[50] !== eE || V[51] !== eG ? ((R = [eG, eE]), (V[50] = eE), (V[51] = eG), (V[52] = R)) : (R = V[52]),
        V[53] !== eE || V[54] !== ea || V[55] !== es
          ? ((L = (e) =>
              e === eE
                ? ea.formatMessage({ id: "settings.usage.balanceHistory.now", defaultMessage: "Now" })
                : ea.formatDate(e, { month: "short", day: "numeric", timeZone: es })),
            (V[53] = eE),
            (V[54] = ea),
            (V[55] = es),
            (V[56] = L))
          : (L = V[56]),
        V[57] !== P || V[58] !== R || V[59] !== L
          ? ((U = (0, s.jsx)(tR.W, {
              ticks: P,
              dataKey: "timestamp",
              type: "number",
              scale: "time",
              domain: R,
              axisLine: !1,
              tickLine: !1,
              interval: 0,
              tick: tY,
              tickFormatter: L,
            })),
            (V[57] = P),
            (V[58] = R),
            (V[59] = L),
            (V[60] = U))
          : (U = V[60]))
      let eW = !ex && !eg && void 0
      return (
        V[61] !== eg ? ((O = !eg && (0, s.jsx)(tq.kr, {})), (V[61] = eg), (V[62] = O)) : (O = V[62]),
        V[63] !== ea || V[64] !== eP || V[65] !== es
          ? ((D = (e) => {
              let { active: t, label: n } = e,
                i = eP?.find((e) => e.timestamp === Number(n))
              return t && null != i
                ? (0, s.jsxs)("div", {
                    className: "sr-only",
                    role: "status",
                    children: [
                      (0, s.jsx)("div", {
                        children: ea.formatDate(i.timestamp, {
                          month: "short",
                          day: "numeric",
                          hour: "numeric",
                          minute: "2-digit",
                          timeZone: es,
                        }),
                      }),
                      null == i.remaining
                        ? (0, s.jsx)(A.A, {
                            id: "settings.usage.balanceHistory.pendingAggregation",
                            defaultMessage: "Recent usage isn\u2019t available yet",
                          })
                        : (0, s.jsx)(Q.Gr, { value: i.remaining / 100, style: "percent", maximumFractionDigits: 1 }),
                    ],
                  })
                : null
            }),
            (V[63] = ea),
            (V[64] = eP),
            (V[65] = es),
            (V[66] = D))
          : (D = V[66]),
        V[67] !== eW || V[68] !== O || V[69] !== D
          ? ((F = (0, s.jsx)(tL.m, { active: eW, cursor: O, filterNull: !1, content: D })),
            (V[67] = eW),
            (V[68] = O),
            (V[69] = D),
            (V[70] = F))
          : (F = V[70]),
        V[71] === Symbol.for("react.memo_cache_sentinel") ? ((q = [2, 2, 0, 0]), (V[71] = q)) : (q = V[71]),
        V[72] !== eR || V[73] !== eP
          ? (($ = (0, s.jsx)(tU.yP, {
              dataKey: "remaining",
              name: "remaining",
              fill: tz.sh,
              maxBarSize: 44,
              isAnimationActive: !1,
              radius: q,
              shape: (e) =>
                (0, s.jsx)(tO.M, {
                  ...e,
                  pointerEvents: "none",
                  fillOpacity: null == eR || eP?.[e.originalDataIndex]?.timestamp === eR.timestamp ? 1 : 0.5,
                }),
            })),
            (V[72] = eR),
            (V[73] = eP),
            (V[74] = $))
          : ($ = V[74]),
        V[75] !== eH ||
        V[76] !== eP ||
        V[77] !== tV ||
        V[78] !== b ||
        V[79] !== _ ||
        V[80] !== v ||
        V[81] !== M ||
        V[82] !== N ||
        V[83] !== E ||
        V[84] !== I ||
        V[85] !== eB ||
        V[86] !== U ||
        V[87] !== F ||
        V[88] !== $
          ? ((H = (0, s.jsxs)(eH, {
              data: eP,
              onMouseDown: tV,
              onMouseMove: b,
              onMouseLeave: _,
              accessibilityLayer: !0,
              margin: v,
              children: [M, N, E, I, eB, U, F, $],
            })),
            (V[75] = eH),
            (V[76] = eP),
            (V[77] = tV),
            (V[78] = b),
            (V[79] = _),
            (V[80] = v),
            (V[81] = M),
            (V[82] = N),
            (V[83] = E),
            (V[84] = I),
            (V[85] = eB),
            (V[86] = U),
            (V[87] = F),
            (V[88] = $),
            (V[89] = H))
          : (H = V[89]),
        V[90] !== e$ || V[91] !== ey || V[92] !== y || V[93] !== H || V[94] !== ex
          ? ((B = (0, s.jsx)(e$, {
              consumerAnalytics: !0,
              scope: "consumer",
              isTooltipDismissed: ex,
              onTooltipDismissedChange: ey,
              onResetHover: y,
              children: H,
            })),
            (V[90] = e$),
            (V[91] = ey),
            (V[92] = y),
            (V[93] = H),
            (V[94] = ex),
            (V[95] = B))
          : (B = V[95]),
        V[96] !== eO ||
        V[97] !== h ||
        V[98] !== eD ||
        V[99] !== eF ||
        V[100] !== ez ||
        V[101] !== eq ||
        V[102] !== p ||
        V[103] !== x ||
        V[104] !== B
          ? ((G = (0, s.jsx)(eO, {
              activeSeriesKey: null,
              balanceHistory: !0,
              consumerAnalytics: !0,
              fillChartHeight: !0,
              scope: "consumer",
              series: h,
              hasData: eD,
              title: null,
              totalDescription: eF,
              total: ez,
              totalLabel: eq,
              status: p,
              emptyMessage: x,
              children: B,
            })),
            (V[96] = eO),
            (V[97] = h),
            (V[98] = eD),
            (V[99] = eF),
            (V[100] = ez),
            (V[101] = eq),
            (V[102] = p),
            (V[103] = x),
            (V[104] = B),
            (V[105] = G))
          : (G = V[105]),
        V[106] !== eU.Content || V[107] !== G
          ? ((W = (0, s.jsx)(eU.Content, { children: G })), (V[106] = eU.Content), (V[107] = G), (V[108] = W))
          : (W = V[108]),
        V[109] !== el
          ? ((K = el?.visibleSettingsSections.some(tX)
              ? (0, s.jsxs)(w.$, {
                  className: "underline-offset-2 hover:underline focus-visible:underline",
                  color: "ghostMuted",
                  size: "inline",
                  onClick: () => el.onSelectSection("analytics"),
                  children: [
                    (0, s.jsx)(A.A, {
                      id: "settings.usage.balanceHistory.viewHistory",
                      defaultMessage: "View usage history",
                    }),
                    (0, s.jsx)(tF.$XR, {}),
                  ],
                })
              : null),
            (V[109] = el),
            (V[110] = K))
          : (K = V[110]),
        V[111] !== K
          ? ((X = (0, s.jsx)(T.X.Footer, { variant: "action", children: K })), (V[111] = K), (V[112] = X))
          : (X = V[112]),
        V[113] !== eL || V[114] !== W || V[115] !== X || V[116] !== g
          ? ((Y = (0, s.jsxs)(eL, { children: [g, W, X] })),
            (V[113] = eL),
            (V[114] = W),
            (V[115] = X),
            (V[116] = g),
            (V[117] = Y))
          : (Y = V[117]),
        Y
      )
    }
    function tX(e) {
      let { slug: t } = e
      return "analytics" === t
    }
    function tY(e) {
      return (0, s.jsx)(tq.ps, { ...e })
    }
    function tV(e, t) {
      return t.preventDefault()
    }
    function tZ(e) {
      return {
        id: String(e),
        label: (0, s.jsx)(A.A, {
          id: "settings.usage.balanceHistory.windowLabel",
          defaultMessage: "{minutes, select, 300 {5-hour} other {Weekly}}",
          values: { minutes: e },
        }),
      }
    }
    function tQ(e) {
      let t,
        n,
        a,
        l,
        r = (0, i.c)(12),
        { x: o, y: u, width: c, height: d, fill: m, onHoverChange: g } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(A.A, {
              id: "settings.usage.balanceHistory.pendingAggregation",
              defaultMessage: "Recent usage isn\u2019t available yet",
            })),
            (r[0] = t))
          : (t = r[0]),
        r[1] !== g
          ? ((n = () => g(!0)), (a = () => g(!1)), (r[1] = g), (r[2] = n), (r[3] = a))
          : ((n = r[2]), (a = r[3])),
        r[4] !== m || r[5] !== d || r[6] !== n || r[7] !== a || r[8] !== c || r[9] !== o || r[10] !== u
          ? ((l = (0, s.jsx)(tu.m, {
              side: "top",
              align: "end",
              openDelay: 0,
              content: t,
              children: (0, s.jsx)("rect", {
                x: o,
                y: u,
                width: c,
                height: d,
                fill: m,
                pointerEvents: "all",
                onPointerEnter: n,
                onPointerLeave: a,
              }),
            })),
            (r[4] = m),
            (r[5] = d),
            (r[6] = n),
            (r[7] = a),
            (r[8] = c),
            (r[9] = o),
            (r[10] = u),
            (r[11] = l))
          : (l = r[11]),
        l
      )
    }
    n("qF12")
    var tJ = n("jdiu"),
      t0 = n("eFxf")
    function t1() {
      let e,
        t,
        n,
        a = (0, i.c)(10),
        l = (0, _.gh)(ea.u),
        r = (0, M.b)(),
        { accountId: o } = (0, j.As)(),
        { data: u } = (0, eq.YL)(),
        c = (0, L.AS)(),
        d = (0, _.Ul)(tJ.jc)
      return (
        a[0] !== o || a[1] !== u || a[2] !== r || a[3] !== l || a[4] !== c
          ? ((e = (e) => {
              ;((0, t0.Ih)(c),
                (0, t0.uS)(l, {
                  audience: "workspace",
                  checkoutKind: "standalone_credit",
                  entryPoint: "usage_settings_purchase_cta",
                }),
                (0, tJ.nZ)({
                  scope: l,
                  navigateToPurchase: r,
                  accountId: o,
                  currentAccount: u,
                  event: e,
                  statsigClient: c,
                }))
            }),
            (a[0] = o),
            (a[1] = u),
            (a[2] = r),
            (a[3] = l),
            (a[4] = c),
            (a[5] = e))
          : (e = a[5]),
        a[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(A.A, {
              id: "settings.usage.credit.balance.addBusinessCredits",
              defaultMessage: "Add more",
            })),
            (a[6] = t))
          : (t = a[6]),
        a[7] !== d || a[8] !== e
          ? ((n = (0, s.jsx)(w.$, {
              color: "secondary",
              disabled: d,
              loading: d,
              size: "toolbar",
              onClick: e,
              children: t,
            })),
            (a[7] = d),
            (a[8] = e),
            (a[9] = n))
          : (n = a[9]),
        n
      )
    }
    var t2 = n("LfMl"),
      t5 = n("WePE"),
      t3 = n("Kwur")
    function t4(e) {
      let t,
        n = (0, i.c)(6),
        { canPurchaseCredits: a, renderCreditBalance: l } = e,
        r = void 0 === a || a,
        { accountId: o, authMethod: u, userId: c } = (0, j.As)(),
        { data: d } = (0, eq.YL)()
      if (
        "chatgpt" !== u ||
        null == o ||
        null == c ||
        d?.id !== o ||
        "workspace" !== d.structure ||
        "account-owner" !== d.account_user_role ||
        !(0, m.Hw)(d.plan_type)
      ) {
        let e
        return (n[0] !== l ? ((e = l?.(0) ?? null), (n[0] = l), (n[1] = e)) : (e = n[1]), e)
      }
      return (
        n[2] !== o || n[3] !== r || n[4] !== l
          ? ((t = (0, s.jsx)(t6, { accountId: o, canPurchaseCredits: r, renderCreditBalance: l }, o)),
            (n[2] = o),
            (n[3] = r),
            (n[4] = l),
            (n[5] = t))
          : (t = n[5]),
        t
      )
    }
    function t6(e) {
      let t,
        n,
        a,
        r,
        o,
        u,
        c,
        d,
        m,
        g,
        h,
        f,
        p,
        x,
        y,
        b,
        v,
        C,
        N,
        E,
        I,
        T = (0, i.c)(80),
        { accountId: R, canPurchaseCredits: U, renderCreditBalance: O } = e,
        F = (0, _.gh)(ea.u),
        q = (0, z.A)(),
        { authMethod: $, userId: H } = (0, j.As)(),
        { data: B } = (0, eq.YL)(),
        G = (0, L.AS)(),
        W = (0, M.b)(),
        [K, X] = (0, l.useState)(!1)
      ;(T[0] !== R || T[1] !== $ || T[2] !== H
        ? ((t = ["workspace-auto-reload-policy", $, H, R]), (T[0] = R), (T[1] = $), (T[2] = H), (T[3] = t))
        : (t = T[3]),
        T[4] !== R
          ? ((n = (e) => {
              let { signal: t } = e
              return t3.Request.safeGet("/pageConfigs/billing", { additionalHeaders: { [eO.zBc]: R }, signal: t })
            }),
            (T[4] = R),
            (T[5] = n))
          : (n = T[5]),
        T[6] !== t || T[7] !== n
          ? ((a = { queryKey: t, queryFn: n, staleTime: ec.D.ONE_MINUTE, refetchOnWindowFocus: "always" }),
            (T[6] = t),
            (T[7] = n),
            (T[8] = a))
          : (a = T[8]))
      let { data: Y, isPending: V, isError: Z, refetch: Q } = (0, S.I)(a),
        J =
          Y?.credits.eligible === !0 &&
          Y.credits.credit_policy?.kind === "business" &&
          !0 === Y.credits.credit_policy.can_manage_auto_reload
      T[9] !== J
        ? ((r = { enabled: J, includePaymentMethod: !0, refetchOnWindowFocus: "always" }), (T[9] = J), (T[10] = r))
        : (r = T[10])
      let { data: ee, isPending: et, isError: en, refetch: ei } = (0, k.q7)(r)
      T[11] !== J ? ((o = { enabled: J, refetchOnWindowFocus: "always" }), (T[11] = J), (T[12] = o)) : (o = T[12])
      let { data: el, isPending: er, isError: eo, refetch: eu } = (0, k.Ko)(o)
      T[13] !== J ? ((u = { enabled: J }), (T[13] = J), (T[14] = u)) : (u = T[14])
      let { data: ed } = (0, _._U)(k.pb, J || U ? R : null, u)
      T[15] === Symbol.for("react.memo_cache_sentinel")
        ? ((c = { analyticsSurface: "wham_usage_dashboard" }), (T[15] = c))
        : (c = T[15])
      let em = (0, k.MU)(c),
        eg = !ee?.isEnabled && ee?.paymentMethod == null,
        eh = V || (!Z && J && (et || (!en && eg && er))),
        ef = !Z && J && null != ee && !en && !(eg && (eo || (el?.payment_methods.length ?? 0) === 0))
      T[16] !== U || T[17] !== ef || T[18] !== ed
        ? ((d = (ef || U) && ed?.balance != null && Number.isFinite(Number(ed.balance))),
          (T[16] = U),
          (T[17] = ef),
          (T[18] = ed),
          (T[19] = d))
        : (d = T[19])
      let ep = d
      ;(T[20] !== R || T[21] !== $ || T[22] !== ep || T[23] !== H
        ? ((m = (0, k.tj)({ accountId: R, authMethod: $, userId: H, enabled: ep })),
          (T[20] = R),
          (T[21] = $),
          (T[22] = ep),
          (T[23] = H),
          (T[24] = m))
        : (m = T[24]),
        T[25] !== R
          ? ((g = async (e) => {
              let { signal: t } = e
              return (
                await t3.Request.safeGet("/subscriptions/credits/discount-offer", {
                  additionalHeaders: { [eO.zBc]: R },
                  signal: t,
                })
              ).offer
            }),
            (T[25] = R),
            (T[26] = g))
          : (g = T[26]),
        T[27] !== g || T[28] !== m ? ((h = { ...m, queryFn: g }), (T[27] = g), (T[28] = m), (T[29] = h)) : (h = T[29]))
      let { data: ex, isError: ey, isFetching: eb } = (0, S.I)(h),
        e_ = !ep || ey || eb ? null : ex
      T[30] !== e_?.auto_reload || T[31] !== ef || T[32] !== ee?.isEnabled
        ? ((f = ef && ee?.isEnabled === !1 ? (e_?.auto_reload?.tiers.reduce(t8, 0) ?? 0) : 0),
          (T[30] = e_?.auto_reload),
          (T[31] = ef),
          (T[32] = ee?.isEnabled),
          (T[33] = f))
        : (f = T[33])
      let ev = f
      if (T[34] !== e_ || T[35] !== U || T[36] !== eh || T[37] !== ev || T[38] !== O) {
        let e = U && !eh && 0 === ev ? (e_?.one_time.tiers.reduce(t7, 0) ?? 0) : 0
        ;((p = O?.(e)), (T[34] = e_), (T[35] = U), (T[36] = eh), (T[37] = ev), (T[38] = O), (T[39] = p))
      } else p = T[39]
      let eA = p
      if (Z || (J && (en || (eg && eo)))) {
        let e, t, n, i, a
        return (
          T[40] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(A.A, {
                id: "settings.usage.autoTopUp.workspace.loadError",
                defaultMessage: "Could not load automatic reload settings",
              })),
              (T[40] = e))
            : (e = T[40]),
          T[41] !== J || T[42] !== eg || T[43] !== Q || T[44] !== eu || T[45] !== ei
            ? ((t = () => {
                ;(Q(), J && (ei(), eg && eu()))
              }),
              (T[41] = J),
              (T[42] = eg),
              (T[43] = Q),
              (T[44] = eu),
              (T[45] = ei),
              (T[46] = t))
            : (t = T[46]),
          T[47] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, s.jsx)(A.A, { id: "settings.usage.load.retry", defaultMessage: "Retry" })), (T[47] = n))
            : (n = T[47]),
          T[48] !== t
            ? ((i = (0, s.jsx)(P.ic, {
                label: e,
                control: (0, s.jsx)(w.$, { color: "secondary", size: "toolbar", onClick: t, children: n }),
              })),
              (T[48] = t),
              (T[49] = i))
            : (i = T[49]),
          T[50] !== eA || T[51] !== i
            ? ((a = (0, s.jsxs)(s.Fragment, { children: [eA, i] })), (T[50] = eA), (T[51] = i), (T[52] = a))
            : (a = T[52]),
          a
        )
      }
      return ef && null != ee
        ? (T[53] === Symbol.for("react.memo_cache_sentinel")
            ? ((x = (0, s.jsx)(A.A, {
                id: "settings.usage.credit.balance.autoReloadLabel",
                defaultMessage: "Automatic reload",
              })),
              (T[53] = x))
            : (x = T[53]),
          T[54] !== ev
            ? ((y = ev > 0 ? (0, s.jsx)(D.u1, { discountPercent: ev }) : null), (T[54] = ev), (T[55] = y))
            : (y = T[55]),
          T[56] !== q || T[57] !== ee.isEnabled
            ? ((b = ee.isEnabled
                ? q.formatMessage({
                    id: "settings.usage.credit.balance.manageAutoReload",
                    defaultMessage: "Manage auto-reload",
                  })
                : q.formatMessage({
                    id: "settings.usage.credit.balance.setupAutoReload",
                    defaultMessage: "Set up auto-reload",
                  })),
              (T[56] = q),
              (T[57] = ee.isEnabled),
              (T[58] = b))
            : (b = T[58]),
          T[59] === Symbol.for("react.memo_cache_sentinel") ? ((v = () => X(!0)), (T[59] = v)) : (v = T[59]),
          T[60] !== ee.isEnabled || T[61] !== b
            ? ((C = (0, s.jsx)(es.l, { checked: ee.isEnabled, ariaLabel: b, onChange: v })),
              (T[60] = ee.isEnabled),
              (T[61] = b),
              (T[62] = C))
            : (C = T[62]),
          T[63] !== y || T[64] !== C
            ? ((N = (0, s.jsx)(P.ic, { label: x, control: (0, s.jsxs)(s.Fragment, { children: [y, C] }) })),
              (T[63] = y),
              (T[64] = C),
              (T[65] = N))
            : (N = T[65]),
          T[66] !== R ||
          T[67] !== B ||
          T[68] !== K ||
          T[69] !== em ||
          T[70] !== W ||
          T[71] !== F ||
          T[72] !== ee ||
          T[73] !== G ||
          T[74] !== ed?.balance
            ? ((E = K
                ? (0, s.jsx)(D.bH, {
                    open: !0,
                    showCreditDiscounts: !0,
                    serverState: ee,
                    creditBalance: ed?.balance,
                    paymentAccountId: R,
                    creditPurchaseUrl: `https://chatgpt.com/pricing/credits?account_id=${encodeURIComponent(R)}&audience=workspace`,
                    ...em,
                    onOpenChange: X,
                    onPurchaseCredits: (e) => {
                      ;(e.preventDefault(),
                        (0, t0.Ih)(G),
                        (0, tJ.nZ)({
                          scope: F,
                          navigateToPurchase: W,
                          accountId: R,
                          currentAccount: B,
                          event: e,
                          statsigClient: G,
                        }))
                    },
                  })
                : null),
              (T[66] = R),
              (T[67] = B),
              (T[68] = K),
              (T[69] = em),
              (T[70] = W),
              (T[71] = F),
              (T[72] = ee),
              (T[73] = G),
              (T[74] = ed?.balance),
              (T[75] = E))
            : (E = T[75]),
          T[76] !== eA || T[77] !== N || T[78] !== E
            ? ((I = (0, s.jsxs)(s.Fragment, { children: [eA, N, E] })),
              (T[76] = eA),
              (T[77] = N),
              (T[78] = E),
              (T[79] = I))
            : (I = T[79]),
          I)
        : (eA ?? null)
    }
    function t7(e, t) {
      return Math.max(e, t.percent_off)
    }
    function t8(e, t) {
      return Math.max(e, t.percent_off)
    }
    var t9 = n("X4FU")
    function ne(e) {
      let t,
        n,
        a,
        l,
        r,
        o,
        u,
        c,
        d = (0, i.c)(62),
        { canPurchaseCredits: m, isPolling: g, rateLimitStatus: h } = e,
        f = (0, _.gh)(ea.u),
        { accountId: p, userId: x } = (0, j.As)(),
        y = (0, _.Ul)(J.o8),
        b = (0, _._U)(t5.Wx, p),
        { data: v, isError: C, isLoading: S } = (0, eq.YL)(),
        M = v?.id ?? null
      d[0] !== p || d[1] !== C || d[2] !== S || d[3] !== h || d[4] !== M || d[5] !== x
        ? ((t = (0, O.jV)({
            authAccountId: p,
            authUserId: x,
            currentAccountId: M,
            isCurrentAccountError: C,
            isCurrentAccountLoading: S,
            rateLimitStatus: h,
          })),
          (d[0] = p),
          (d[1] = C),
          (d[2] = S),
          (d[3] = h),
          (d[4] = M),
          (d[5] = x),
          (d[6] = t))
        : (t = d[6])
      let N = t,
        E = C || v?.id !== p ? null : v.account_user_role,
        I = "account-owner" === E,
        L = I || "account-admin" === E,
        U = h?.spend_control?.individual_limit,
        D = h?.credits?.has_credits === !1,
        F = null != E && !L && null != U && 0 >= Number(U.remaining),
        z = N && F
      d[7] !== p || d[8] !== z ? ((n = { accountId: p, enabled: z }), (d[7] = p), (d[8] = z), (d[9] = n)) : (n = d[9])
      let { data: $, isError: H, isLoading: B, refetch: G } = (0, k.sl)(n),
        W = U?.reset_at ?? null
      d[10] !== W ? ((a = (0, te.tB)(W)), (d[10] = W), (d[11] = a)) : (a = d[11])
      let K = a,
        X = F && $?.kind === "custom" ? $.instructions : null
      d[12] !== p || d[13] !== N || d[14] !== y || d[15] !== x
        ? ((l = N && null != p && null != y ? { accountId: p, userId: x, requestUserId: y } : null),
          (d[12] = p),
          (d[13] = N),
          (d[14] = y),
          (d[15] = x),
          (d[16] = l))
        : (l = d[16])
      let Y = l,
        V = (0, _._U)(t5.R6, Y),
        Z = V.hasPendingRequest
      if (
        d[17] !== E ||
        d[18] !== F ||
        d[19] !== I ||
        d[20] !== U?.source ||
        d[21] !== h?.rate_limit_upsell ||
        d[22] !== $?.kind ||
        d[23] !== Y ||
        d[24] !== b ||
        d[25] !== D
      ) {
        if (((r = null), null != Y && null != E && !I && (D || (F && $?.kind === "openai_native")) && !0 === b)) {
          let e
          d[27] !== h?.rate_limit_upsell?.ctas || d[28] !== h?.rate_limit_upsell?.ctas.find
            ? ((e = h?.rate_limit_upsell?.ctas.find(nt)?.reason),
              (d[27] = h?.rate_limit_upsell?.ctas),
              (d[28] = h?.rate_limit_upsell?.ctas.find),
              (d[29] = e))
            : (e = d[29])
          let t = e
          null != t
            ? (r = t)
            : F && U?.source === "account_user_spend_controls"
              ? (r = "INDIVIDUAL_SPEND_LIMIT_REACHED")
              : F && U?.source === "workspace_spend_controls"
                ? (r = "SEAT_TYPE_SPEND_LIMIT_REACHED")
                : D && (r = "WORKSPACE_CREDITS_EXHAUSTED")
        }
        ;((d[17] = E),
          (d[18] = F),
          (d[19] = I),
          (d[20] = U?.source),
          (d[21] = h?.rate_limit_upsell),
          (d[22] = $?.kind),
          (d[23] = Y),
          (d[24] = b),
          (d[25] = D),
          (d[26] = r))
      } else r = d[26]
      return N && null != h && (null != U || I || D)
        ? (d[30] !== E || d[31] !== L || d[32] !== U || d[33] !== D
            ? ((o =
                null == E || L || null == U
                  ? (0, s.jsx)(A.A, {
                      id: "settings.usage.businessCredits.description",
                      defaultMessage:
                        "Shared workspace credits let you keep using Work and Codex beyond included usage.",
                    })
                  : D
                    ? (0, s.jsx)(A.A, {
                        id: "settings.usage.businessCredits.member.unavailableDescription",
                        defaultMessage:
                          "Shared workspace credits let you keep using Work and Codex beyond included usage. Monthly credit limits are set by your workspace owner.",
                      })
                    : (0, s.jsx)(A.A, {
                        id: "settings.usage.businessCredits.member.description",
                        defaultMessage: "Monthly credit limits are set by your workspace owner.",
                      })),
              (d[30] = E),
              (d[31] = L),
              (d[32] = U),
              (d[33] = D),
              (d[34] = o))
            : (o = d[34]),
          d[35] !== p ||
          d[36] !== E ||
          d[37] !== L ||
          d[38] !== m ||
          d[39] !== F ||
          d[40] !== X ||
          d[41] !== I ||
          d[42] !== g ||
          d[43] !== H ||
          d[44] !== B ||
          d[45] !== U ||
          d[46] !== G ||
          d[47] !== $ ||
          d[48] !== K ||
          d[49] !== f ||
          d[50] !== Z ||
          d[51] !== o ||
          d[52] !== Y ||
          d[53] !== r ||
          d[54] !== V.disabled ||
          d[55] !== V.isSubmitting ||
          d[56] !== b ||
          d[57] !== D
            ? ((u = (e) => {
                let { actions: t } = e,
                  n = null
                if (L)
                  n = (0, s.jsx)(w.$, {
                    color: "secondary",
                    size: "toolbar",
                    onClick: (e) => {
                      t.increase_spend_cap.onClick(e)
                    },
                    children: (0, s.jsx)(A.A, {
                      id: "settings.usage.businessCredits.increaseLimit",
                      defaultMessage: "Increase monthly limit",
                    }),
                  })
                else if (F && ($?.kind === "openai_native" || ($?.kind === "custom" && $.request_url))) {
                  let e = "custom" !== $.kind && (null != r ? V.disabled : t.request_increase.disabled)
                  n = (0, s.jsx)(w.$, {
                    color: "secondary",
                    size: "toolbar",
                    disabled: e,
                    loading: "custom" !== $.kind && (!1 !== b ? V.isSubmitting : e),
                    onClick: (e) => {
                      "custom" === $.kind && $.request_url
                        ? (0, q.PQ)({ event: e, href: $.request_url, initiator: "open_in_browser_bridge" })
                        : null != Y && null != r
                          ? (0, t5.Zu)(f, Y, r, { surface: "CHATGPT_WORKSPACE_USAGE_REQUEST_SURFACE_SETTINGS" })
                          : t.request_increase.onClick(e)
                    },
                    children:
                      "custom" !== $.kind && Z
                        ? (0, s.jsx)(A.A, { ...t5.bV.requested })
                        : (0, s.jsx)(A.A, { ...ns.requestUsage }),
                  })
                }
                return (0, s.jsxs)(T.X, {
                  children: [
                    (0, s.jsx)(T.X.Header, { title: (0, s.jsx)(A.A, { ...t9.z.title }), subtitle: o }),
                    (0, s.jsx)(T.X.Content, {
                      children: (0, s.jsxs)(R.t, {
                        children: [
                          null != U
                            ? (0, s.jsx)(P.ic, {
                                label: (0, s.jsx)(A.A, {
                                  id: "settings.usage.businessCredits.monthlyRemaining",
                                  defaultMessage: "{remaining, number} of {limit, number} monthly credits left",
                                  values: {
                                    remaining: Math.max(0, Math.ceil(Number(U.remaining))),
                                    limit: Number(U.limit),
                                  },
                                }),
                                description:
                                  null != K || null != X
                                    ? (0, s.jsxs)(s.Fragment, {
                                        children: [
                                          null != K
                                            ? (0, s.jsx)("div", { children: (0, s.jsx)(tr, { resetAt: K }) })
                                            : null,
                                          null != X
                                            ? (0, s.jsx)("span", {
                                                className: "leading-relaxed whitespace-pre-wrap",
                                                children: X,
                                              })
                                            : null,
                                        ],
                                      })
                                    : null,
                                control: n,
                              })
                            : null,
                          F && (H || B)
                            ? (0, s.jsx)(P.ic, {
                                label: H
                                  ? (0, s.jsx)(A.A, {
                                      id: "settings.usage.businessCredits.requestPolicy.error",
                                      defaultMessage: "Couldn\u2019t load usage request settings",
                                    })
                                  : (0, s.jsx)(A.A, {
                                      id: "settings.usage.businessCredits.requestPolicy.loading",
                                      defaultMessage: "Loading usage request settings\u2026",
                                    }),
                                control: H
                                  ? (0, s.jsx)(w.$, {
                                      color: "secondary",
                                      size: "toolbar",
                                      onClick: () => void G(),
                                      children: (0, s.jsx)(A.A, {
                                        id: "settings.usage.load.retry",
                                        defaultMessage: "Retry",
                                      }),
                                    })
                                  : null,
                              })
                            : null,
                          I && null != p
                            ? (0, s.jsx)(
                                t4,
                                {
                                  canPurchaseCredits: m,
                                  renderCreditBalance: (e) =>
                                    (0, s.jsx)(nn, {
                                      accountId: p,
                                      canPurchaseCredits: m,
                                      isPolling: g,
                                      discountPercent: e,
                                    }),
                                },
                                p,
                              )
                            : null,
                          !I && D
                            ? (0, s.jsx)(P.ic, {
                                label: (0, s.jsx)(A.A, {
                                  id: "settings.usage.businessCredits.unavailable",
                                  defaultMessage: "Workspace credits are unavailable",
                                }),
                                control:
                                  null != E
                                    ? (0, s.jsx)(w.$, {
                                        color: "secondary",
                                        size: "toolbar",
                                        disabled: null != r ? V.disabled : t.notify_owner.disabled,
                                        loading: !1 !== b ? V.isSubmitting : t.notify_owner.disabled,
                                        onClick: (e) => {
                                          null != Y && null != r
                                            ? (0, t5.Zu)(f, Y, r, {
                                                surface: "CHATGPT_WORKSPACE_USAGE_REQUEST_SURFACE_SETTINGS",
                                              })
                                            : t.notify_owner.onClick(e)
                                        },
                                        children: Z
                                          ? (0, s.jsx)(A.A, { ...t5.bV.requested })
                                          : (0, s.jsx)(A.A, { ...ns.requestUsage }),
                                      })
                                    : null,
                              })
                            : null,
                        ],
                      }),
                    }),
                  ],
                })
              }),
              (d[35] = p),
              (d[36] = E),
              (d[37] = L),
              (d[38] = m),
              (d[39] = F),
              (d[40] = X),
              (d[41] = I),
              (d[42] = g),
              (d[43] = H),
              (d[44] = B),
              (d[45] = U),
              (d[46] = G),
              (d[47] = $),
              (d[48] = K),
              (d[49] = f),
              (d[50] = Z),
              (d[51] = o),
              (d[52] = Y),
              (d[53] = r),
              (d[54] = V.disabled),
              (d[55] = V.isSubmitting),
              (d[56] = b),
              (d[57] = D),
              (d[58] = u))
            : (u = d[58]),
          d[59] !== h || d[60] !== u
            ? ((c = (0, s.jsx)(t2.u, { rateLimitStatus: h, source: "usage_settings_purchase_cta", children: u })),
              (d[59] = h),
              (d[60] = u),
              (d[61] = c))
            : (c = d[61]),
          c)
        : null
    }
    function nt(e) {
      return "request_usage" === e.action
    }
    function nn(e) {
      let t,
        n,
        a,
        r,
        o,
        u = (0, i.c)(14),
        { accountId: c, canPurchaseCredits: d, isPolling: m, discountPercent: g } = e,
        [h, f] = (0, l.useState)(!1),
        p = m || !h
      u[0] !== p ? ((t = { enabled: p }), (u[0] = p), (u[1] = t)) : (t = u[1])
      let { data: x, isLoading: y, isSuccess: b, isError: v } = (0, _._U)(k.pb, c, t)
      !h && (b || v) && f(!0)
      let j = x?.balance == null ? null : Number(x.balance)
      if (y) {
        let e
        ;(u[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(A.A, {
              id: "settings.usage.businessCredits.loading",
              defaultMessage: "Loading workspace credits\u2026",
            })),
            (u[2] = e))
          : (e = u[2]),
          (n = e))
      } else if (null != j && Number.isFinite(j)) {
        let e,
          t = Math.max(0, Math.ceil(j))
        ;(u[3] !== t
          ? ((e = (0, s.jsx)(A.A, {
              id: "settings.usage.businessCredits.balance.count",
              defaultMessage: "{balance, plural, one {# workspace credit} other {# workspace credits}}",
              values: { balance: t },
            })),
            (u[3] = t),
            (u[4] = e))
          : (e = u[4]),
          (n = e))
      } else {
        let e
        ;(u[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(A.A, {
              id: "settings.usage.businessCredits.balanceUnknown",
              defaultMessage: "Workspace credit balance unavailable",
            })),
            (u[5] = e))
          : (e = u[5]),
          (n = e))
      }
      return (
        u[6] !== n ? ((a = (0, s.jsx)("span", { role: "status", children: n })), (u[6] = n), (u[7] = a)) : (a = u[7]),
        u[8] !== d || u[9] !== g
          ? ((r = d
              ? (0, s.jsxs)("div", {
                  className: "flex min-w-0 flex-wrap items-center justify-end gap-2",
                  children: [g > 0 ? (0, s.jsx)(D.u1, { discountPercent: g }) : null, (0, s.jsx)(t1, {})],
                })
              : null),
            (u[8] = d),
            (u[9] = g),
            (u[10] = r))
          : (r = u[10]),
        u[11] !== a || u[12] !== r
          ? ((o = (0, s.jsx)(P.ic, { label: a, control: r })), (u[11] = a), (u[12] = r), (u[13] = o))
          : (o = u[13]),
        o
      )
    }
    let ns = (0, Q.YK)({
      requestUsage: { id: "settings.usage.businessCredits.requestUsage", defaultMessage: "Request more usage" },
    })
    var ni = n("AKNp")
    function na(e) {
      let t,
        n = (0, i.c)(3),
        { plan: a, showUnifiedUsage: l } = e,
        r = void 0 !== l && l
      return (
        n[0] !== a || n[1] !== r
          ? ((t = (0, s.jsxs)(s.Fragment, {
              children: [
                (0, s.jsx)(s.Fragment, {
                  children: (0, s.jsx)(nl, { plan: a, showUnifiedUsage: r, respectUpsellSuppression: !1 }),
                }),
                null,
              ],
            })),
            (n[0] = a),
            (n[1] = r),
            (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    function nl(e) {
      let t,
        n,
        a,
        l,
        r,
        o,
        u,
        c = (0, i.c)(20),
        { plan: d, respectUpsellSuppression: m, showUnifiedUsage: g } = e
      c[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { logExposure: !0 }), (c[0] = t)) : (t = c[0])
      let h = (0, $.q)(t),
        f = (0, W.j)()
      c[1] !== d ? ((n = (0, B.m6)(d)), (c[1] = d), (c[2] = n)) : (n = c[2])
      let p = n,
        x = (0, L.AS)(),
        y = (0, L.Zj)("940478851")
      if (null != p && null != (0, B.N8)(d) && (!m || (0, ni.ku)(x, "Agent usage settings upgrade link"))) {
        let e, t
        c[3] !== h || c[4] !== f || c[5] !== p
          ? ((e = (e) =>
              (0, s.jsx)("span", {
                className: "inline-flex",
                children: (0, s.jsx)(w.$, {
                  color: "ghostAccent",
                  size: "inline",
                  onClick: (e) => {
                    f({ currentPlan: p.pricePlan, event: e, getPricingUrl: h, source: "usage_settings_plan_row" })
                  },
                  children: e,
                }),
              })),
            (c[3] = h),
            (c[4] = f),
            (c[5] = p),
            (c[6] = e))
          : (e = c[6])
        let n = e
        ;(c[7] !== g || c[8] !== n
          ? ((t = g
              ? (0, s.jsx)(A.A, {
                  id: "settings.usage.personalLimits.upgradeDescription.unified",
                  defaultMessage:
                    "Shared across all of ChatGPT and Codex. For more usage, <upgrade>upgrade your plan</upgrade>.",
                  values: { upgrade: n },
                })
              : (0, s.jsx)(A.A, {
                  id: "settings.usage.personalLimits.upgradeDescription",
                  defaultMessage:
                    "Shared across Codex, Work, Workspace Agents, and ChatGPT for Excel. Chat conversations are not included. To increase usage, <upgrade>upgrade your plan</upgrade>",
                  values: { upgrade: n },
                })),
            (c[7] = g),
            (c[8] = n),
            (c[9] = t))
          : (t = c[9]),
          (a = t))
      } else {
        let e
        ;(c[10] !== g
          ? ((e = g
              ? (0, s.jsx)(A.A, {
                  id: "settings.usage.personalLimits.sharedDescription.unified",
                  defaultMessage: "Shared across all of ChatGPT and Codex.",
                })
              : (0, s.jsx)(A.A, {
                  id: "settings.usage.personalLimits.sharedDescription",
                  defaultMessage:
                    "Shared across Codex, Work, Workspace Agents, and ChatGPT for Excel. Chat conversations are not included.",
                })),
            (c[10] = g),
            (c[11] = e))
          : (e = c[11]),
          (a = e))
      }
      return (
        c[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, s.jsx)(A.A, { id: "settings.usage.personalLimits.title", defaultMessage: "Plan limits" })),
            (c[12] = l))
          : (l = c[12]),
        c[13] !== y
          ? ((r = y
              ? (0, s.jsx)(ee.E, {
                  variant: "promotion",
                  className: "select-none",
                  children: (0, s.jsx)(A.A, {
                    id: "settings.usage.personalLimits.doubleUsageBadge",
                    defaultMessage: "2\xd7 usage through Dec 31",
                  }),
                })
              : null),
            (c[13] = y),
            (c[14] = r))
          : (r = c[14]),
        c[15] !== r
          ? ((o = (0, s.jsxs)("span", { className: "flex flex-wrap items-center gap-2", children: [l, r] })),
            (c[15] = r),
            (c[16] = o))
          : (o = c[16]),
        c[17] !== a || c[18] !== o
          ? ((u = (0, s.jsx)(T.X.Header, { title: o, subtitle: a, showDivider: !1 })),
            (c[17] = a),
            (c[18] = o),
            (c[19] = u))
          : (u = c[19]),
        u
      )
    }
    var nr = n("b28n")
    let no = () => x()?.appId ?? ""
    function nu() {
      let e,
        t,
        n,
        a = (0, i.c)(13),
        l = (0, v.L7)((0, y.yv)(nr.F))
      if (null == l) return null
      if (null == l.limit) {
        let e,
          { name: t, retry: n } = l
        return (
          a[0] !== t || a[1] !== n
            ? ((e =
                null == n
                  ? (0, s.jsx)(d.j, {
                      children: (0, s.jsx)(A.A, {
                        id: "settings.usage.gateway.loading",
                        defaultMessage: "Loading spending for {provider}\u2026",
                        values: { provider: t },
                      }),
                    })
                  : (0, s.jsx)(nf, {
                      label: (0, s.jsx)(A.A, {
                        id: "settings.usage.gateway.error",
                        defaultMessage: "Couldn\u2019t load spending for {provider}.",
                        values: { provider: t },
                      }),
                      onRetry: () => void n(),
                    })),
              (a[0] = t),
              (a[1] = n),
              (a[2] = e))
            : (e = a[2]),
          e
        )
      }
      let { name: r, limit: o } = l
      return (
        a[3] !== r ? ((e = (0, s.jsx)(T.X.Header, { title: r })), (a[3] = r), (a[4] = e)) : (e = a[4]),
        a[5] !== o.limit || a[6] !== o.remainingPercent || a[7] !== o.resetsAt || a[8] !== o.used
          ? ((t = (0, s.jsx)(T.X.Content, {
              children:
                "unlimited" === o.limit
                  ? (0, s.jsx)(t_, {
                      currentMonthUsage: Number(o.used),
                      isPolling: !1,
                      isUsdWorkspace: !0,
                      showEstimatedSpend: !1,
                      noLimitLabel: (0, s.jsx)(A.A, {
                        id: "settings.usage.gateway.noLimit",
                        defaultMessage: "No limit \xb7 Resets {date, date, medium} at {date, time, short}",
                        values: { date: 1e3 * o.resetsAt },
                      }),
                    })
                  : (0, s.jsx)(R.t, {
                      children: (0, s.jsx)(tj, {
                        isPolling: !1,
                        isUsdWorkspace: !0,
                        showUsageBillingLayout: !0,
                        usageLimit: {
                          remainingPercent: o.remainingPercent,
                          resetAt: o.resetsAt,
                          usedAmount: o.used,
                          limitAmount: o.limit,
                        },
                      }),
                    }),
            })),
            (a[5] = o.limit),
            (a[6] = o.remainingPercent),
            (a[7] = o.resetsAt),
            (a[8] = o.used),
            (a[9] = t))
          : (t = a[9]),
        a[10] !== e || a[11] !== t
          ? ((n = (0, s.jsxs)(T.X, { children: [e, t] })), (a[10] = e), (a[11] = t), (a[12] = n))
          : (n = a[12]),
        n
      )
    }
    function nc(e) {
      let t,
        n,
        a,
        o,
        c,
        g,
        h,
        y,
        b,
        v,
        C,
        T,
        R,
        z,
        q,
        $,
        H,
        B,
        G,
        W,
        X,
        Y,
        V,
        Z,
        Q,
        J,
        ee,
        et,
        en,
        es,
        ei,
        ea = (0, i.c)(151),
        { isPolling: el } = e,
        { search: er } = (0, r.zy)(),
        eo = (0, M.b)()
      ;(ea[0] !== er
        ? ((t = () =>
            (function (e) {
              let t = new URLSearchParams(e)
              if (!t.has("initiator_client_id")) return
              let n = t.getAll("initiator_client_id"),
                s = n[0] ?? ""
              try {
                if (1 === n.length && /^[A-Za-z0-9_-]{1,255}$/.test(s)) {
                  let [e, t] = (sessionStorage.getItem(f) ?? "").split(":")
                  if (t === s) {
                    let t = performance.getEntriesByType("navigation")[0]
                    if (Number(e) > performance.timeOrigin || t?.type !== "navigate") return
                  }
                  sessionStorage.setItem(f, `${Date.now() + 36e5}:${s}`)
                } else sessionStorage.removeItem(f)
                window.dispatchEvent(new Event(f))
              } catch {}
            })(er)),
          (n = [er]),
          (ea[0] = er),
          (ea[1] = t),
          (ea[2] = n))
        : ((t = ea[1]), (n = ea[2])),
        (0, l.useEffect)(t, n))
      let { data: eu, isLoading: ec, isError: ed } = (0, _.Ul)(E.Ix),
        {
          autoReloadSettings: em,
          canManageCreditSettings: eg,
          canPurchaseBusinessCredits: eh,
          canViewCreditSettings: ef,
          isUsageSettingsVisible: ep,
          isUsageSettingsAccessLoading: ex,
          plan: ey,
        } = (0, u.AH)(eu?.credits?.balance != null, "usage"),
        eb = el && ep
      ea[3] !== eb ? ((a = { enabled: eb }), (ea[3] = eb), (ea[4] = a)) : (a = ea[4])
      let { refetch: e_ } = (0, _.Ul)(E.qR, a),
        ev = (0, l.useSyncExternalStore)(p, no, ng),
        { accountId: eA, authMethod: ej, userId: ew } = (0, j.As)(),
        eC = (0, L.Zj)("185496087"),
        ek = (0, L.Zj)("2523809281"),
        { data: eS, isPending: eM } = (function () {
          let e,
            t = (0, i.c)(3),
            { accountId: n, userId: s } = (0, j.As)()
          return (
            t[0] !== n || t[1] !== s
              ? ((e = { queryKey: ["usage-settings", "chatpass-apps", n, s], enabled: !1, staleTime: 1 / 0 }),
                (t[0] = n),
                (t[1] = s),
                (t[2] = e))
              : (e = t[2]),
            (0, S.I)(e)
          )
        })(),
        eN = eC && "chatgpt" === ej && null != eA && null != ew
      ea[5] !== eS?.items || ea[6] !== eS?.items.some || ea[7] !== eN || ea[8] !== ev
        ? ((o = eN && !!eS?.items.some((e) => e.id === ev)),
          (ea[5] = eS?.items),
          (ea[6] = eS?.items.some),
          (ea[7] = eN),
          (ea[8] = ev),
          (ea[9] = o))
        : (o = ea[9])
      let eE = o
      ea[10] !== eA || ea[11] !== eN || ea[12] !== ev || ea[13] !== ew
        ? ((c = null), (ea[10] = eA), (ea[11] = eN), (ea[12] = ev), (ea[13] = ew), (ea[14] = c))
        : (c = ea[14])
      let eI = c
      ea[15] !== eI ? ((g = { key: eI, complete: !1 }), (ea[15] = eI), (ea[16] = g)) : (g = ea[16])
      let [eT, eP] = (0, l.useState)(g)
      ;(eT.key !== eI ? eP({ key: eI, complete: !1 }) : eM || eT.complete || eP({ key: eI, complete: !0 }),
        ea[17] !== eI || ea[18] !== eT.complete || ea[19] !== eM
          ? ((h = () => {
              if (null == eI || !eM || eT.complete) return
              let e = window.setTimeout(() => {
                eP({ key: eI, complete: !0 })
              }, 700)
              return () => window.clearTimeout(e)
            }),
            (y = [eI, eM, eT.complete]),
            (ea[17] = eI),
            (ea[18] = eT.complete),
            (ea[19] = eM),
            (ea[20] = h),
            (ea[21] = y))
          : ((h = ea[20]), (y = ea[21])),
        (0, l.useEffect)(h, y))
      let eR = null != eI && eM && !(eT.key === eI && eT.complete)
      ea[22] !== eE || ea[23] !== ek || ea[24] !== ev || ea[25] !== er
        ? ((b = !1), (ea[22] = eE), (ea[23] = ek), (ea[24] = ev), (ea[25] = er), (ea[26] = b))
        : (b = ea[26])
      let eL = b
      ea[27] !== eS?.items || ea[28] !== eS?.items.find || ea[29] !== eN || ea[30] !== eo
        ? ((v = (e) => {
            let t = x()
            return (eS?.items.find((e) => e.id === t?.appId), !1)
          }),
          (ea[27] = eS?.items),
          (ea[28] = eS?.items.find),
          (ea[29] = eN),
          (ea[30] = eo),
          (ea[31] = v))
        : (v = ea[31])
      let eO = v,
        eD = (0, I.I)(),
        eF = (0, L.AS)(),
        ez = (0, L.Zj)("1405076622"),
        eq = (0, L.Zj)("1748121887"),
        e$ = (0, N.k)(eD),
        [eH, eB] = (0, l.useState)(null),
        [eG, eW] = (0, l.useState)(null)
      ea[32] !== ey ? ((C = (0, m.uz)(ey)), (ea[32] = ey), (ea[33] = C)) : (C = ea[33])
      let eK = C
      ea[34] !== ez || ea[35] !== ey
        ? ((T = (0, U.U9)(ey, ez)), (ea[34] = ez), (ea[35] = ey), (ea[36] = T))
        : (T = ea[36])
      let eX = T,
        eY = (eq || !1) && eX,
        eV = eK && ep && !ex
      ea[37] !== eg ? ((R = { enabled: eg }), (ea[37] = eg), (ea[38] = R)) : (R = ea[38])
      let { data: eZ } = (0, k.sD)(R)
      ea[39] !== eZ?.one_time.tiers || ea[40] !== eZ?.one_time.tiers.reduce
        ? ((z = eZ?.one_time.tiers.reduce(nm, 0) ?? 0),
          (ea[39] = eZ?.one_time.tiers),
          (ea[40] = eZ?.one_time.tiers.reduce),
          (ea[41] = z))
        : (z = ea[41])
      let eQ = z
      ea[42] !== eZ?.auto_reload?.tiers || ea[43] !== eZ?.auto_reload?.tiers.reduce
        ? ((q = eZ?.auto_reload?.tiers.reduce(nd, 0) ?? 0),
          (ea[42] = eZ?.auto_reload?.tiers),
          (ea[43] = eZ?.auto_reload?.tiers.reduce),
          (ea[44] = q))
        : (q = ea[44])
      let eJ = q
      ea[45] !== eg
        ? (($ = { enabled: eg, refetchOnWindowFocus: "always" }), (ea[45] = eg), (ea[46] = $))
        : ($ = ea[46])
      let { data: e0, isPending: e1 } = (0, k.Ko)($),
        e2 = (e0?.payment_methods.length ?? 0) > 0,
        e5 =
          (0, F.wO)({
            canManageCreditSettings: eg,
            hasPaymentMethodsInventory: null != e0,
            hasSavedPaymentMethod: e2,
          }) && (0, L.XM)(eF, F.pl).get("enabled", !1),
        e4 = { canManageCreditSettings: eg, canAddFirstPaymentMethod: e5, hasSavedPaymentMethod: e2 },
        e6 = (0, F.bF)(e4),
        {
          data: e7,
          isPending: e8,
          isError: e9,
          refetch: te,
        } = (0, k.q7)({ enabled: e6, includePaymentMethod: !0, refetchOnWindowFocus: "always" }),
        tt = (0, F._K)(e4, e7)
      ea[47] !== eV || ea[48] !== el
        ? ((H = { isPolling: el, enabled: eV }), (ea[47] = eV), (ea[48] = el), (ea[49] = H))
        : (H = ea[49])
      let { data: tn, isLoading: ts, isError: ti, refetch: ta } = (0, k.Xb)(H)
      ea[50] !== tn
        ? ((B = null != (0, O.Li)(tn) && tn?.effective_monthly_limit?.enforcement_mode === "HARD_CAP"),
          (ea[50] = tn),
          (ea[51] = B))
        : (B = ea[51])
      let tl = B,
        tr = eV && tl
      ea[52] !== tr ? ((G = { enabled: tr }), (ea[52] = tr), (ea[53] = G)) : (G = ea[53])
      let { data: to, isLoading: tu, isError: tc, refetch: td } = (0, k.sl)(G),
        tm = to?.kind === "openai_native",
        tg = eV && tl && tm
      ea[54] !== tg ? ((W = { enabled: tg }), (ea[54] = tg), (ea[55] = W)) : (W = ea[55])
      let { data: th, isLoading: tf, isError: tp, refetch: tx } = (0, k.w8)(W),
        tb = (0, k.wU)()
      ea[56] === Symbol.for("react.memo_cache_sentinel")
        ? ((X = { analyticsSurface: "wham_usage_dashboard" }), (ea[56] = X))
        : (X = ea[56])
      let { enableAutoTopUpMutation: t_, updateAutoTopUpMutation: tv, disableAutoTopUpMutation: tA } = (0, k.MU)(X)
      if (!ep && !ex) return null
      let tj = eK ? (ts && null == tn) || (tr && tu && null == to) || (tl && tm && tf && null == th) : ec && null == eu,
        tw = eK ? (ti && null == tn) || (tr && tc && null == to) || (tl && tm && tp && null == th) : ed && null == eu
      ea[57] !== tl ||
      ea[58] !== eK ||
      ea[59] !== e_ ||
      ea[60] !== tx ||
      ea[61] !== ta ||
      ea[62] !== td ||
      ea[63] !== tm
        ? ((Y = () => {
            eK ? (ta(), tl && (td(), tm && tx())) : e_()
          }),
          (ea[57] = tl),
          (ea[58] = eK),
          (ea[59] = e_),
          (ea[60] = tx),
          (ea[61] = ta),
          (ea[62] = td),
          (ea[63] = tm),
          (ea[64] = Y))
        : (Y = ea[64])
      let tC = Y
      ea[65] !== eu
        ? ((V = () => {
            eB((e) => e ?? eu ?? null)
          }),
          (ea[65] = eu),
          (ea[66] = V))
        : (V = ea[66])
      let tk = V
      ea[67] === Symbol.for("react.memo_cache_sentinel")
        ? ((Z = () => {
            eB(null)
          }),
          (ea[67] = Z))
        : (Z = ea[67])
      let tS = Z
      ea[68] !== eu || ea[69] !== eH || ea[70] !== e$
        ? ((Q = () => {
            let e = { animationComplete: !1, rateLimitStatus: eH ?? eu ?? null, refreshComplete: !1 }
            ;(eB(null),
              eW(e),
              e$.start(() => {
                eW((t) => (t === e ? { ...t, animationComplete: !0 } : t))
              }))
          }),
          (ea[68] = eu),
          (ea[69] = eH),
          (ea[70] = e$),
          (ea[71] = Q))
        : (Q = ea[71])
      let tM = Q
      ea[72] !== eu || ea[73] !== eG
        ? ((J =
            null != eG &&
            (function (e, t) {
              return (
                nx(e?.rate_limit?.primary_window, t?.rate_limit?.primary_window) ||
                nx(e?.rate_limit?.secondary_window, t?.rate_limit?.secondary_window) ||
                (!np(e) && !np(t))
              )
            })(eG.rateLimitStatus, eu ?? null)),
          (ea[72] = eu),
          (ea[73] = eG),
          (ea[74] = J))
        : (J = ea[74])
      let tN = J
      null != eG && eG.animationComplete && !eG.refreshComplete && tN && eW({ ...eG, refreshComplete: !0 })
      let tE = null != eG && !eG.refreshComplete && (!eG.animationComplete || !tN)
      if (!ex && tw) {
        let e, t
        return (
          ea[75] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(A.A, {
                id: "settings.usage.load.error",
                defaultMessage: "Could not load usage settings.",
              })),
              (ea[75] = e))
            : (e = ea[75]),
          ea[76] !== tC ? ((t = (0, s.jsx)(nf, { label: e, onRetry: tC })), (ea[76] = tC), (ea[77] = t)) : (t = ea[77]),
          t
        )
      }
      if (ex || tj) {
        let e
        return (
          ea[78] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, s.jsx)(d.j, {
                children: (0, s.jsx)(A.A, {
                  id: "settings.usage.load.loading",
                  defaultMessage: "Loading usage settings\u2026",
                }),
              })),
              (ea[78] = e))
            : (e = ea[78]),
          e
        )
      }
      let tI = eu?.show_unified_usage_in_settings === !0
      ea[79] !== e7 || ea[80] !== tt || ea[81] !== e9 || ea[82] !== te
        ? ((ee =
            tt && null == e7
              ? (0, s.jsx)(P.ic, {
                  label: e9
                    ? (0, s.jsx)(A.A, {
                        id: "settings.usage.autoTopUp.load.error",
                        defaultMessage: "Could not load automatic reload settings",
                      })
                    : (0, s.jsx)(d.j, {
                        children: (0, s.jsx)(A.A, {
                          id: "settings.usage.autoTopUp.load.loading",
                          defaultMessage: "Loading automatic reload settings\u2026",
                        }),
                      }),
                  control: e9
                    ? (0, s.jsx)(w.$, {
                        color: "secondary",
                        size: "toolbar",
                        onClick: () => void te(),
                        children: (0, s.jsx)(A.A, { id: "settings.usage.load.retry", defaultMessage: "Retry" }),
                      })
                    : void 0,
                })
              : null),
          (ea[79] = e7),
          (ea[80] = tt),
          (ea[81] = e9),
          (ea[82] = te),
          (ea[83] = ee))
        : (ee = ea[83])
      let tT = ee,
        tP = null
      if ((0, m.Hw)(ey)) {
        let e,
          t = eu ?? null
        ;(ea[84] !== eh || ea[85] !== el || ea[86] !== t
          ? ((e = (0, s.jsx)(ne, { canPurchaseCredits: eh, isPolling: el, rateLimitStatus: t })),
            (ea[84] = eh),
            (ea[85] = el),
            (ea[86] = t),
            (ea[87] = e))
          : (e = ea[87]),
          (tP = e))
      } else if ((tt && null != e7) || (eg && eL)) {
        let e,
          t = tt ? e7 : void 0,
          n = eu?.credits ?? null
        ;(ea[88] !== tT ||
        ea[89] !== tA ||
        ea[90] !== t_ ||
        ea[91] !== e2 ||
        ea[92] !== eR ||
        ea[93] !== eJ ||
        ea[94] !== eQ ||
        ea[95] !== eO ||
        ea[96] !== ey ||
        ea[97] !== eL ||
        ea[98] !== tI ||
        ea[99] !== t ||
        ea[100] !== n ||
        ea[101] !== tv
          ? ((e = (0, s.jsx)(D.be, {
              comparePlansPlan: ey,
              showUnifiedUsage: tI,
              showCreditPurchase: eL,
              onPurchaseCredits: eO,
              isCreditPurchasePending: eR,
              serverState: t,
              hasSavedPaymentMethod: e2,
              maximumCreditPurchaseDiscountPercent: eQ,
              maximumAutoReloadDiscountPercent: eJ,
              creditDetails: n,
              enableAutoTopUpMutation: t_,
              updateAutoTopUpMutation: tv,
              disableAutoTopUpMutation: tA,
              children: tT,
            })),
            (ea[88] = tT),
            (ea[89] = tA),
            (ea[90] = t_),
            (ea[91] = e2),
            (ea[92] = eR),
            (ea[93] = eJ),
            (ea[94] = eQ),
            (ea[95] = eO),
            (ea[96] = ey),
            (ea[97] = eL),
            (ea[98] = tI),
            (ea[99] = t),
            (ea[100] = n),
            (ea[101] = tv),
            (ea[102] = e))
          : (e = ea[102]),
          (tP = e))
      } else if (ef) {
        let e,
          t,
          n = eg && (e1 || (e6 && e8))
        ea[103] !== eg || ea[104] !== tA || ea[105] !== em
          ? ((e =
              eg || null == em
                ? void 0
                : { isEnabled: em.isEnabled, isPending: tA.isPending, onDisable: tA.mutateAsync }),
            (ea[103] = eg),
            (ea[104] = tA),
            (ea[105] = em),
            (ea[106] = e))
          : (e = ea[106])
        let i = n ? 0 : eQ,
          a = eu?.credits ?? null,
          l = null == e0 ? void 0 : e2
        ;(ea[107] !== tT ||
        ea[108] !== eg ||
        ea[109] !== eR ||
        ea[110] !== eO ||
        ea[111] !== ey ||
        ea[112] !== tI ||
        ea[113] !== e ||
        ea[114] !== i ||
        ea[115] !== a ||
        ea[116] !== l
          ? ((t = (0, s.jsx)(D.CK, {
              comparePlansPlan: ey,
              showUnifiedUsage: tI,
              onPurchaseCredits: eO,
              isCreditPurchasePending: eR,
              autoReload: e,
              canPurchaseCredits: eg,
              maximumCreditPurchaseDiscountPercent: i,
              creditDetails: a,
              hasSavedPaymentMethod: l,
              children: tT,
            })),
            (ea[107] = tT),
            (ea[108] = eg),
            (ea[109] = eR),
            (ea[110] = eO),
            (ea[111] = ey),
            (ea[112] = tI),
            (ea[113] = e),
            (ea[114] = i),
            (ea[115] = a),
            (ea[116] = l),
            (ea[117] = t))
          : (t = ea[117]),
          (tP = t))
      }
      ea[118] !== el || ea[119] !== ef
        ? ((et = (0, s.jsx)(eU, { isPolling: el, showCreditPreference: ef }, "chatpass-settings")),
          (ea[118] = el),
          (ea[119] = ef),
          (ea[120] = et))
        : (et = ea[120])
      let tR = et,
        tL = eE ? tR : null
      ;(ea[121] !== tl ||
      ea[122] !== eK ||
      ea[123] !== el ||
      ea[124] !== tE ||
      ea[125] !== tf ||
      ea[126] !== ey ||
      ea[127] !== eu ||
      ea[128] !== eH ||
      ea[129] !== eD ||
      ea[130] !== e$ ||
      ea[131] !== eG?.rateLimitStatus ||
      ea[132] !== eY ||
      ea[133] !== tI ||
      ea[134] !== tb ||
      ea[135] !== th ||
      ea[136] !== tn ||
      ea[137] !== to
        ? ((en = eK
            ? (0, s.jsx)(ty, {
                isPolling: el,
                isUsdWorkspace: (0, m.Vb)(ey),
                rateLimitStatus: eu ?? null,
                showEnterpriseMonthlyUsageLimit: !0,
                showUsageBillingLayout: eY,
                canRequestEnterpriseMonthlyUsageLimit: tl,
                workspaceRequestPolicy: to,
                workspaceMonthlyUsage: tn ?? null,
                workspaceAdminRequests: th ?? null,
                isWorkspaceAdminRequestsLoading: tf,
                isSavingWorkspaceAdminRequest: tb.isPending,
                saveWorkspaceAdminRequest: tb.mutateAsync,
              })
            : (0, s.jsxs)(s.Fragment, {
                children: [
                  tI ? (0, s.jsx)(nh, {}) : null,
                  (0, s.jsx)(K, { plan: ey }),
                  (0, s.jsx)(ty, {
                    isPolling: el,
                    header: (0, s.jsx)(na, { plan: ey, showUnifiedUsage: tI }),
                    fullWidth: !0,
                    showMonthlyUsageLimit: !(0, m.Hw)(ey),
                    isResetFillActive: tE,
                    rateLimitStatus: eu ?? null,
                    resetFillAnimation: e$,
                    resetFillRateLimitStatus: eG?.rateLimitStatus,
                    showResetPurchase: null == eH && !tE,
                  }),
                  (0, s.jsx)(tB, { rateLimitStatus: eu ?? null, reduceMotion: eD }),
                ],
              })),
          (ea[121] = tl),
          (ea[122] = eK),
          (ea[123] = el),
          (ea[124] = tE),
          (ea[125] = tf),
          (ea[126] = ey),
          (ea[127] = eu),
          (ea[128] = eH),
          (ea[129] = eD),
          (ea[130] = e$),
          (ea[131] = eG?.rateLimitStatus),
          (ea[132] = eY),
          (ea[133] = tI),
          (ea[134] = tb),
          (ea[135] = th),
          (ea[136] = tn),
          (ea[137] = to),
          (ea[138] = en))
        : (en = ea[138]),
        ea[139] !== tP || ea[140] !== tk || ea[141] !== tM || ea[142] !== eK || ea[143] !== tE
          ? ((es = eK
              ? null
              : (0, s.jsxs)(s.Fragment, {
                  children: [
                    (0, s.jsx)(e3, {
                      isResetFillActive: tE,
                      onResetAttemptCancel: tS,
                      onResetAttemptStart: tk,
                      onResetComplete: tM,
                    }),
                    tP,
                  ],
                })),
            (ea[139] = tP),
            (ea[140] = tk),
            (ea[141] = tM),
            (ea[142] = eK),
            (ea[143] = tE),
            (ea[144] = es))
          : (es = ea[144]))
      let tU = eE ? null : tR
      return (
        ea[145] !== tL || ea[146] !== en || ea[147] !== es || ea[148] !== tU || null !== ea[149]
          ? ((ei = (0, s.jsxs)(s.Fragment, { children: [tL, en, es, tU, null] })),
            (ea[145] = tL),
            (ea[146] = en),
            (ea[147] = es),
            (ea[148] = tU),
            (ea[149] = null),
            (ea[150] = ei))
          : (ei = ea[150]),
        ei
      )
    }
    function nd(e, t) {
      return Math.max(e, t.percent_off)
    }
    function nm(e, t) {
      return Math.max(e, t.percent_off)
    }
    function ng() {
      return ""
    }
    function nh() {
      let e,
        t,
        n,
        a,
        l = (0, i.c)(4)
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, s.jsx)(C.I, { asset: b })),
            (t = (0, s.jsx)(A.A, {
              id: "settings.usage.unifiedMeter.notice.title",
              defaultMessage: "One usage meter across all of ChatGPT",
            })),
            (n = (0, s.jsx)(A.A, {
              id: "settings.usage.unifiedMeter.notice.description",
              defaultMessage: "Agentic usage and chat limits are now unified in a single plan allowance.",
            })),
            (l[0] = e),
            (l[1] = t),
            (l[2] = n))
          : ((e = l[0]), (t = l[1]), (n = l[2])),
        l[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((a = (0, s.jsx)(R.t, {
              children: (0, s.jsx)(P.ic, {
                icon: e,
                label: t,
                description: n,
                control: (0, s.jsx)(w.z, {
                  href: h.yC,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  color: "secondary",
                  children: (0, s.jsx)(A.A, {
                    id: "settings.usage.unifiedMeter.notice.learnMore",
                    defaultMessage: "Learn more",
                  }),
                }),
              }),
            })),
            (l[3] = a))
          : (a = l[3]),
        a
      )
    }
    function nf(e) {
      let t,
        n,
        a,
        l = (0, i.c)(6),
        { label: r, onRetry: o } = e
      return (
        l[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, s.jsx)(A.A, { id: "settings.usage.load.retry", defaultMessage: "Retry" })), (l[0] = t))
          : (t = l[0]),
        l[1] !== o
          ? ((n = (0, s.jsx)(w.$, { color: "secondary", size: "toolbar", onClick: o, children: t })),
            (l[1] = o),
            (l[2] = n))
          : (n = l[2]),
        l[3] !== r || l[4] !== n
          ? ((a = (0, s.jsx)(T.X, {
              children: (0, s.jsx)(T.X.Content, {
                children: (0, s.jsx)(R.t, { children: (0, s.jsx)(P.ic, { className: "gap-6", label: r, control: n }) }),
              }),
            })),
            (l[3] = r),
            (l[4] = n),
            (l[5] = a))
          : (a = l[5]),
        a
      )
    }
    function np(e) {
      return e?.rate_limit?.primary_window != null || e?.rate_limit?.secondary_window != null
    }
    function nx(e, t) {
      return null == e || null == t
        ? null != e || null != t
        : e.used_percent !== t.used_percent ||
            e.reset_at !== t.reset_at ||
            e.limit_window_seconds !== t.limit_window_seconds
    }
    var ny = n("RQya"),
      nb = n("EShr"),
      n_ = n("jxU8")
    function nv(e) {
      let t,
        n,
        a,
        l,
        o,
        u,
        c,
        d = (0, i.c)(19)
      d[0] !== e ? (({ section: n, ...t } = e), (d[0] = e), (d[1] = t), (d[2] = n)) : ((t = d[1]), (n = d[2]))
      let m = void 0 === n ? "usage" : n,
        g = (0, r.KC)()
      d[3] !== g?.visibleSettingsSections || d[4] !== g?.visibleSettingsSections.filter
        ? ((a = g?.visibleSettingsSections.filter(nj).map(nA)),
          (d[3] = g?.visibleSettingsSections),
          (d[4] = g?.visibleSettingsSections.filter),
          (d[5] = a))
        : (a = d[5])
      let h = a,
        f = "analytics" === m,
        p = g?.showUsageOnlyLabel
      ;(d[6] !== p
        ? ((l = (0, s.jsx)(eo.gl, { slug: "usage", showUsageOnlyLabel: p, showChatGptDataControlsLabel: !1 })),
          (d[6] = p),
          (d[7] = l))
        : (l = d[7]),
        d[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, s.jsx)(A.A, {
              id: "settings.usage.overview.help",
              defaultMessage: "Track your usage and check your limits",
            })),
            (d[8] = o))
          : (o = d[8]))
      let x = null != h && h.length > 1 ? "default" : t.density
      return (
        d[9] !== m || d[10] !== h
          ? ((u = null != h && h.length > 1 ? (0, s.jsx)(nw, { tabs: h, section: m }) : void 0),
            (d[9] = m),
            (d[10] = h),
            (d[11] = u))
          : (u = d[11]),
        d[12] !== t || d[13] !== m || d[14] !== f || d[15] !== l || d[16] !== x || d[17] !== u
          ? ((c = (0, s.jsx)(n_.P, {
              ...t,
              containTouchOverscroll: f,
              scrollResetKey: m,
              title: l,
              subtitle: void 0,
              overview: o,
              density: x,
              subtitleClassName: "whitespace-normal",
              stickyControls: u,
            })),
            (d[12] = t),
            (d[13] = m),
            (d[14] = f),
            (d[15] = l),
            (d[16] = x),
            (d[17] = u),
            (d[18] = c))
          : (c = d[18]),
        c
      )
    }
    function nA(e) {
      let { slug: t } = e
      return {
        id: t,
        label:
          "usage" === t
            ? (0, s.jsx)(A.A, { id: "settings.usage.overviewTab", defaultMessage: "Overview" })
            : (0, s.jsx)(eo.s, { slug: t }),
      }
    }
    function nj(e) {
      let { slug: t } = e
      return (0, g.yk)(t)
    }
    function nw(e) {
      let t,
        n,
        a,
        o,
        u,
        c = (0, i.c)(14),
        { tabs: d, section: m } = e,
        { onSelectSection: g, restoreUsageTabFocus: h } = (0, r.KC)(),
        f = (0, l.useRef)(null)
      ;(c[0] !== h
        ? ((t = () => {
            let e = requestAnimationFrame(() => h(f.current))
            return () => cancelAnimationFrame(e)
          }),
          (c[0] = h),
          (c[1] = t))
        : (t = c[1]),
        c[2] !== h || c[3] !== m ? ((n = [h, m]), (c[2] = h), (c[3] = m), (c[4] = n)) : (n = c[4]),
        (0, l.useLayoutEffect)(t, n))
      let p = (0, z.A)()
      return (
        c[5] !== g
          ? ((a = (e) => {
              g(e, !0)
            }),
            (c[5] = g),
            (c[6] = a))
          : (a = c[6]),
        c[7] !== p
          ? ((o = p.formatMessage({ id: "settings.usage.tabsLabel", defaultMessage: "Usage sections" })),
            (c[7] = p),
            (c[8] = o))
          : (o = c[8]),
        c[9] !== m || c[10] !== a || c[11] !== o || c[12] !== d
          ? ((u = (0, s.jsx)("div", {
              ref: f,
              children: (0, s.jsx)(nb.T, { options: d, selectedId: m, size: "toolbar", onSelect: a, ariaLabel: o }),
            })),
            (c[9] = m),
            (c[10] = a),
            (c[11] = o),
            (c[12] = d),
            (c[13] = u))
          : (u = c[13]),
        u
      )
    }
    var nC = n("sQDv")
    let nk = {
      usage: ez.CodexAppSettingsTab.CODEX_APP_SETTINGS_TAB_USAGE,
      analytics: ez.CodexAppSettingsTab.CODEX_APP_SETTINGS_TAB_ANALYTICS,
      "consumer-view": ez.CodexAppSettingsTab.CODEX_APP_SETTINGS_TAB_CONSUMER_VIEW,
      "usage-code-review": ez.CodexAppSettingsTab.CODEX_APP_SETTINGS_TAB_CODE_REVIEW,
    }
    function nS(e) {
      let t,
        n = (0, i.c)(3),
        { section: a } = e,
        l = null == a ? void 0 : nk[a],
        r = null != a
      return (
        n[0] !== l || n[1] !== r
          ? ((t = (0, s.jsx)(nC.V, { routeTemplate: "/settings/usage", settingsTab: l, enabled: r })),
            (n[0] = l),
            (n[1] = r),
            (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    let nM = {
      usage: function (e) {
        let t,
          n,
          a = (0, i.c)(3),
          { isPolling: l } = e,
          r = void 0 === l || l
        return (
          a[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, s.jsx)(nu, {})), (a[0] = t)) : (t = a[0]),
          a[1] !== r
            ? ((n = (0, s.jsxs)(s.Fragment, { children: [null, t, (0, s.jsx)(nc, { isPolling: r })] })),
              (a[1] = r),
              (a[2] = n))
            : (n = a[2]),
          n
        )
      },
      analytics: (0, c.e)(
        async () =>
          (await Promise.all([n.e(817089), n.e(22207), n.e(401799)]).then(() => n("Qpbb"))).UsageAnalyticsSettings,
      ),
      "consumer-view": (0, c.e)(
        async () =>
          (await Promise.all([n.e(817089), n.e(22207), n.e(105805)]).then(() => n("vbFU"))).ConsumerViewSettings,
      ),
      "usage-code-review": (0, c.e)(
        async () => (await Promise.all([n.e(817089), n.e(295444)]).then(() => n("JKAM"))).UsageCodeReviewSettings,
      ),
    }
    function nN(e) {
      let t = (0, i.c)(3),
        { visibleSettingsSections: n } = (0, r.KC)(),
        [c] = (0, r.ok)(),
        h = (0, r.zy)(),
        f = (0, g.yx)(c.get("tab")),
        p = n.map(nI).filter(g.yk),
        { plan: x } = (0, u.AH)(),
        y = "usage" !== f || 1 !== p.length || null == x || (0, m.uz)(x) ? "default" : "compact",
        b = (0, g.Qm)(f, h.search)
      if (`${h.pathname}${h.search}` !== b) {
        let e,
          n = `${b}${h.hash}`
        return (
          t[0] !== h.state || t[1] !== n
            ? ((e = (0, s.jsx)(r.C5, { to: n, state: h.state, replace: !0 })), (t[0] = h.state), (t[1] = n), (t[2] = e))
            : (e = t[2]),
          e
        )
      }
      return (0, s.jsxs)(nv, {
        section: f,
        density: y,
        children: [
          (0, s.jsx)(s.Fragment, { children: (0, s.jsx)(nS, { section: p.includes(f) ? f : null }) }),
          p.map((e) => {
            let t = nM[e]
            return (0, s.jsx)(
              "div",
              {
                hidden: e !== f,
                children: (0, s.jsx)("div", {
                  className: (0, a.A)("flex flex-col", "compact" === y ? "gap-5.5" : "gap-10"),
                  children: (0, s.jsx)(o.t, {
                    name: "UsageSettingsPanel",
                    fallback: nE,
                    children: (0, s.jsx)(l.Suspense, {
                      fallback: (0, s.jsx)(d.j, {}),
                      children: (0, s.jsx)(ny.Z, {
                        section: e,
                        isSelected: e === f,
                        children: (0, s.jsx)(t, { isPolling: e === f }),
                      }),
                    }),
                  }),
                }),
              },
              e,
            )
          }),
        ],
      })
    }
    function nE(e) {
      return (0, s.jsx)(o.j, { error: e.error, resetError: () => e.resetError(), stayOnPage: !0 })
    }
    function nI(e) {
      let { slug: t } = e
      return t
    }
  },
  b28n(e, t, n) {
    var s = n("RqCy"),
      i = n("JPUz"),
      a = n("OWtl"),
      l = n("vTR8")
    n("G5p6")
    let r = "local",
      o = { hostId: r, threadId: null },
      u = (0, s.Ee)(a.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(i.fe, o)
          if (null == e) return e
          let { data: n, status: s, fetchStatus: a, refetch: l } = e
          if ("success" === s) return n
          let r = n?.name ?? t(c)
          return null == r
            ? "pending" === s
              ? void 0
              : null
            : { name: r, limit: null, retry: "error" === s && "idle" === a ? l : null }
        }),
      ),
      c = (0, s.Ee)(a.u, (e, { get: t }) =>
        e.derived$(null, () => {
          let e = t(i.gd, r)
          if (null == e) return null
          let n = e.model_provider ?? "openai",
            s = (0, l.YV)((0, l.YV)(e.model_providers)[n])
          return (0, l.r$)(s.usage_url).trim() ? (0, l.r$)(s.name) || n : null
        }),
      )
    n.d(t, {}, { F: u })
  },
  Myba(e, t, n) {
    var s = n("niyd"),
      i = n("Qj3r"),
      a = n("zoXj"),
      l = n("h6fL"),
      r = n("rvFo"),
      o = n("kK7d")
    let u = ["usage-settings", "usage-billing"],
      c = {
        desktop: ["CODEX_DESKTOP_APP", "CODEX_WORK_DESKTOP"],
        cli: ["CODEX_CLI"],
        vscode: ["CODEX_IDE_VSCODE"],
        web: ["CODEX_WEB"],
        workWeb: ["CODEX_WORK_WEB"],
        mobile: ["CODEX_WORK_MOBILE"],
        codeReview: ["CODEX_GITHUB"],
      }
    function d(e, t) {
      let n,
        a,
        c,
        d,
        g,
        h,
        f = (0, s.c)(27),
        { days: p, enabled: x, isPolling: y, scope: _ } = t,
        v = void 0 === _ ? "workspace" : _,
        C = (0, l.As)()
      f[0] !== p ? ((n = A(p)), (f[0] = p), (f[1] = n)) : (n = f[1])
      let { endDate: k, startDate: S } = n
      return (
        f[2] !== e || f[3] !== C.accountId || f[4] !== C.userId || f[5] !== k || f[6] !== v || f[7] !== S
          ? ((a = [...u, e, C.accountId, C.userId, v, S, k]),
            (f[2] = e),
            (f[3] = C.accountId),
            (f[4] = C.userId),
            (f[5] = k),
            (f[6] = v),
            (f[7] = S),
            (f[8] = a))
          : (a = f[8]),
        f[9] !== e || f[10] !== k || f[11] !== v || f[12] !== S
          ? ((c = () =>
              "skills" === e
                ? o.CodexRequest.safeGet("/wham/analytics/daily-skill-usage-metrics", {
                    parameters: {
                      query: {
                        start_date: S,
                        end_date: k,
                        group_by: "day",
                        top_skill_limit: "workspace" === v ? 6 : 10,
                        workspace_user: !0,
                      },
                    },
                  })
                : o.CodexRequest.safeGet("/wham/analytics/daily-plugin-usage-metrics", {
                    parameters: {
                      query: {
                        start_date: S,
                        end_date: k,
                        group_by: "day",
                        top_plugin_limit: "workspace" === v ? 8 : 10,
                        workspace_user: !0,
                      },
                    },
                  })),
            (f[9] = e),
            (f[10] = k),
            (f[11] = v),
            (f[12] = S),
            (f[13] = c))
          : (c = f[13]),
        f[14] !== k || f[15] !== v || f[16] !== S
          ? ((d = (e) => {
              var t, n, s, i
              let a, l, r, o
              return (
                (t = e),
                (n = S),
                (s = k),
                (i = v),
                (a = new Map()),
                (l = new Map()),
                (r = new Map(t.data.map((e) => [e.date, e]))),
                {
                  total: (o = j(n, s).map((e) => {
                    let t = r.get(e)
                    if (null == t) return { date: e, total: 0, values: {} }
                    let n = "skill_usage_overviews" in t ? t.skill_usage_overviews : t.plugin_usage_overviews,
                      s = {}
                    for (let e of n) {
                      if ("workspace" !== i && 0 === e.invocation_counts) continue
                      let t = "workspace" !== i && "skill_name" in e ? e.skill_name : e.display_name
                      if ("workspace" !== i) {
                        let n = (function (e) {
                          let t = e
                              .normalize("NFKC")
                              .replace(/[\u200B-\u200F\u202A-\u202E\u2066-\u2069]/gu, "")
                              .replace(/^connector\s+/iu, "")
                              .replace(/\s+/gu, " ")
                              .trim()
                              .toLowerCase(),
                            n = t.indexOf(":")
                          if (n < 0) return t
                          let s = t.slice(0, n).trim(),
                            i = t.slice(n + 1).trim()
                          return i === s ||
                            i.startsWith(`${s.split(" ")[0]} `) ||
                            ("openai library" === s && "library" === i)
                            ? i
                            : t
                        })(e.display_name)
                        ;((t = "" === n || "other" === n || "other" === t.toLowerCase() ? "other" : (l.get(n) ?? t)),
                          l.set(n, t))
                      }
                      let n = a.get(t)
                      ;(b(s, t, e.invocation_counts),
                        a.set(t, {
                          key: t,
                          name: n?.name ?? e.display_name,
                          total: (n?.total ?? 0) + e.invocation_counts,
                        }))
                    }
                    return { date: t.date, total: w(s), values: s }
                  })).reduce((e, t) => e + t.total, 0),
                  dataFreshnessTimestamp: t.data_freshness_ts ?? null,
                  series: Array.from(a.values()).sort(
                    (e, t) =>
                      Number("workspace" !== i && "other" === e.key) - Number("workspace" !== i && "other" === t.key) ||
                      t.total - e.total ||
                      ("workspace" === i ? 0 : e.key.localeCompare(t.key)),
                  ),
                  data: o,
                }
              )
            }),
            (f[14] = k),
            (f[15] = v),
            (f[16] = S),
            (f[17] = d))
          : (d = f[17]),
        f[18] !== C || f[19] !== x || f[20] !== y
          ? ((g = m({ auth: C, enabled: x, isPolling: y })), (f[18] = C), (f[19] = x), (f[20] = y), (f[21] = g))
          : (g = f[21]),
        f[22] !== a || f[23] !== c || f[24] !== d || f[25] !== g
          ? ((h = { queryKey: a, queryFn: c, select: d, ...g, staleTime: r.D.ONE_MINUTE }),
            (f[22] = a),
            (f[23] = c),
            (f[24] = d),
            (f[25] = g),
            (f[26] = h))
          : (h = f[26]),
        (0, i.I)(h)
      )
    }
    function m(e) {
      let { auth: t, enabled: n, isPolling: s = !0, refetchInterval: i = r.D.ONE_MINUTE, retry: a = !1 } = e
      return {
        enabled: n && "chatgpt" === t.authMethod && null != t.accountId && null != t.userId,
        refetchInterval: !!s && i,
        refetchOnWindowFocus: !1,
        retry: a,
      }
    }
    function g(e, t) {
      return o.CodexRequest.safeGet("/wham/usage/daily-workspace-user-token-usage-breakdown", {
        additionalHeaders: { "x-openai-codex-usage-categories": "1" },
        parameters: { query: { start_date: e, end_date: t, group_by: "day" } },
      })
    }
    function h(e) {
      let t = f(
          e.data.map(({ date: e, models: t }) => {
            let n = {}
            for (let { credits: e, model: s } of t ?? []) b(n, s, e)
            return { date: e, values: n }
          }),
          e.units,
          e.data_freshness_ts ?? null,
        ),
        n = new Set(
          "credits" === e.units
            ? []
            : t.series
                .filter(({ key: e, total: n }) => n > 0 && ("other" === e.toLowerCase() || 100 * n < t.total))
                .map(({ key: e }) => e),
        ),
        s =
          0 === n.size
            ? t
            : f(
                t.data.map(({ date: e, values: t }) => {
                  let s = {}
                  for (let [e, i] of Object.entries(t)) b(s, n.has(e) ? "other" : e, i)
                  return { date: e, values: s }
                }),
                t.units,
                t.dataFreshnessTimestamp,
              )
      return {
        attribution: e.data,
        ...f(
          e.data.map(({ date: e, product_surface_usage_values: t }) => {
            let n = {}
            for (let [e, s] of Object.entries(t)) b(n, x(e), s)
            return { date: e, values: n }
          }),
          e.units,
          e.data_freshness_ts ?? null,
        ),
        byModel: {
          ...s,
          series: s.series
            .filter(({ total: e }) => e > 0)
            .sort(
              (e, t) =>
                Number(n.size > 0 && "other" === e.key) - Number(n.size > 0 && "other" === t.key) ||
                t.total - e.total ||
                e.key.localeCompare(t.key),
            ),
        },
      }
    }
    function f(e, t, n) {
      let s = {}
      for (let { values: t } of e) for (let [e, n] of Object.entries(t)) b(s, e, n)
      return {
        total: w(s),
        units: t,
        dataFreshnessTimestamp: n,
        series: Object.entries(s).map(([e, t]) => ({ key: e, label: e, total: t })),
        data: e,
      }
    }
    function p({ auth: e, days: t, enabled: n = !0, isPolling: s, refetchInterval: i, retry: a, scope: l }, o) {
      let { endDate: c, startDate: d } = A(t)
      return {
        query: { start_date: d, end_date: c, group_by: "day", workspace_user: !0 },
        queryKey: [...u, o, e.accountId, e.userId, l, d, c],
        ...m({ auth: e, enabled: n, isPolling: s, refetchInterval: i, retry: a }),
        staleTime: r.D.ONE_MINUTE,
      }
    }
    function x(e) {
      return e.startsWith("work_") ? "work" : "codex"
    }
    function y(e) {
      let t = e.trim().toLowerCase()
      return "codex-auto-review" === t || "other" === t ? "other" : e
    }
    function b(e, t, n) {
      e[t] = (e[t] ?? 0) + n
    }
    function _(e, t) {
      let n = w(e),
        s = Math.max(0, (t ?? n) - n)
      s > 0 && b(e, "other", s)
    }
    function v(e, t) {
      return {
        total: e.reduce((e, t) => e + t.total, 0),
        dataFreshnessTimestamp: null,
        series: t
          .map((t) => ({ key: t, name: t, total: e.reduce((e, n) => e + (n.values[t] ?? 0), 0) }))
          .filter(({ total: e }) => e > 0),
        data: e,
      }
    }
    function A(e, t = 0) {
      let n = new Date()
      n.setUTCDate(n.getUTCDate() - t)
      let s = new Date(n)
      return (
        s.setUTCDate(s.getUTCDate() - e + 1),
        { endDate: n.toISOString().slice(0, 10), startDate: s.toISOString().slice(0, 10) }
      )
    }
    function j(e, t) {
      let n = new Date(`${e}T00:00:00.000Z`),
        s = []
      for (; n.toISOString().slice(0, 10) <= t;)
        (s.push(n.toISOString().slice(0, 10)), n.setUTCDate(n.getUTCDate() + 1))
      return s
    }
    function w(e) {
      return Object.values(e).reduce((e, t) => e + t, 0)
    }
    n.d(
      t,
      {},
      {
        BV: function (e) {
          let t,
            n,
            a,
            c,
            d,
            h,
            f = (0, s.c)(22),
            { days: p, enabled: x, isPolling: _, scope: v } = e,
            w = void 0 === v ? "workspace" : v,
            C = (0, l.As)()
          f[0] !== p ? ((t = A(p)), (f[0] = p), (f[1] = t)) : (t = f[1])
          let { endDate: k, startDate: S } = t
          ;(f[2] !== C.accountId || f[3] !== C.userId || f[4] !== k || f[5] !== w || f[6] !== S
            ? ((n =
                "business" === w
                  ? [...u, "business-usage", C.accountId, C.userId, S, k]
                  : [...u, "token-history", C.accountId, C.userId, w, S, k]),
              (f[2] = C.accountId),
              (f[3] = C.userId),
              (f[4] = k),
              (f[5] = w),
              (f[6] = S),
              (f[7] = n))
            : (n = f[7]),
            f[8] !== k || f[9] !== w || f[10] !== S
              ? ((a = () =>
                  "business" === w
                    ? g(S, k)
                    : o.CodexRequest.safeGet("/wham/usage/daily-workspace-user-token-usage-breakdown", {
                        additionalHeaders: { "x-openai-codex-usage-categories": "1" },
                        parameters: {
                          query: {
                            start_date: S,
                            end_date: k,
                            group_by: "day",
                            breakdown_by: ["model"],
                            modes: ["codex", "work"],
                          },
                        },
                      })),
                (c = (e) => {
                  var t, n, s, i
                  let a, l, r, o
                  return (
                    (t = e),
                    (n = S),
                    (s = k),
                    (i = "workspace" !== w),
                    (a = {}),
                    (l = new Map(t.data.map((e) => [e.date, e]))),
                    (r = 0),
                    (o = j(n, s).map((e) => {
                      let t = l.get(e),
                        n = t?.groups ?? t?.models ?? [],
                        s = {},
                        o = 0,
                        u = 0,
                        c = 0
                      for (let e of n) {
                        let t
                        ;((t = "model" in e ? e.model : e.is_other ? "other" : e.dimensions.model), i && (t = y(t)))
                        let n = s[t] ?? {
                            uncachedInputTokens: 0,
                            cachedInputTokens: 0,
                            outputTokens: 0,
                            totalTokens: 0,
                          },
                          l = e.uncached_text_input_tokens ?? 0,
                          d = e.cached_text_input_tokens ?? 0,
                          m = e.text_output_tokens ?? 0,
                          g = ("model" in e ? e.text_total_tokens : void 0) || l + d + m
                        ;((n.uncachedInputTokens += l),
                          (n.cachedInputTokens += d),
                          (n.outputTokens += m),
                          (n.totalTokens += g),
                          (s[t] = n),
                          b(a, t, g),
                          (r += g),
                          (o += l),
                          (u += d),
                          (c += m))
                      }
                      return {
                        date: e,
                        uncachedInputTokens: o,
                        cachedInputTokens: u,
                        outputTokens: c,
                        tokensByModel: s,
                      }
                    })),
                    {
                      total: r,
                      dataFreshnessTimestamp: t.data_freshness_ts ?? null,
                      models: Object.entries(a)
                        .map(([e, t]) => ({ key: e, total: t }))
                        .sort(
                          (e, t) =>
                            Number(i && "other" === e.key) - Number(i && "other" === t.key) || t.total - e.total,
                        ),
                      data: o,
                    }
                  )
                }),
                (f[8] = k),
                (f[9] = w),
                (f[10] = S),
                (f[11] = a),
                (f[12] = c))
              : ((a = f[11]), (c = f[12])))
          let M = x && "consumer" !== w
          return (
            f[13] !== C || f[14] !== _ || f[15] !== M
              ? ((d = m({ auth: C, enabled: M, isPolling: _ })), (f[13] = C), (f[14] = _), (f[15] = M), (f[16] = d))
              : (d = f[16]),
            f[17] !== n || f[18] !== a || f[19] !== c || f[20] !== d
              ? ((h = { queryKey: n, queryFn: a, select: c, ...d, staleTime: r.D.ONE_MINUTE }),
                (f[17] = n),
                (f[18] = a),
                (f[19] = c),
                (f[20] = d),
                (f[21] = h))
              : (h = f[21]),
            (0, i.I)(h)
          )
        },
        EN: function (e) {
          let { query: t, ...n } = p(e, "code-review")
          return (0, a.j)({
            ...n,
            queryFn: () =>
              o.CodexRequest.safeGet("/wham/analytics/daily-code-review-metrics", { parameters: { query: t } }),
            enabled: n.enabled && "workspace" !== e.scope,
          })
        },
        F7: function (e) {
          let { query: t, ...n } = p(e, "turns")
          return (0, a.j)({
            ...n,
            queryFn: () =>
              o.CodexRequest.safeGet("/wham/analytics/daily-workspace-usage-counts", { parameters: { query: t } }),
            select: (e) =>
              (function (e, t, n) {
                let s = new Map(e.data.map((e) => [e.date, e])),
                  i = j(t, n).filter((e) => e !== n || s.has(e)),
                  a = {},
                  l = new Map()
                for (let t of e.data) {
                  let e = {}
                  for (let n of t.models ?? []) b(e, y(n.model), n.turns ?? 0)
                  for (let [n, s] of (_(e, t.totals?.turns), l.set(t.date, e), Object.entries(e))) b(a, n, s)
                }
                let r = Object.entries(a)
                    .filter(([, e]) => e > 0)
                    .sort(
                      ([e, t], [n, s]) => Number("other" === e) - Number("other" === n) || s - t || e.localeCompare(n),
                    )
                    .map(([e]) => e),
                  o = i.map((e) => {
                    let t = l.get(e),
                      n = Object.fromEntries(r.map((e) => [e, t?.[e] ?? 0]))
                    return { date: e, total: w(n), values: n }
                  }),
                  u = i.map((e) => {
                    let t = s.get(e),
                      n = Object.fromEntries(
                        Object.entries(c).map(([e, n]) => [
                          e,
                          t?.clients.reduce((e, t) => e + (n.includes(t.client_id) ? t.turns : 0), 0) ?? 0,
                        ]),
                      )
                    return (_(n, t?.totals?.turns), { date: e, total: w(n), values: n })
                  }),
                  d = Object.keys(c)
                return (
                  u.some(({ values: e }) => null != e.other) && d.push("other"),
                  { byModel: v(o, r), bySurface: v(u, d) }
                )
              })(e, t.start_date, t.end_date),
            enabled: n.enabled && "workspace" !== e.scope,
          })
        },
        Iu: function (e) {
          return d("skills", e)
        },
        Q4: function (e) {
          let t,
            n,
            a,
            c,
            d = (0, s.c)(14),
            { credits: g, enabled: h, isPolling: f } = e,
            p = (0, l.As)(),
            x = r.D.THIRTY_SECONDS,
            y = Math.round(1e6 * g) / 1e6
          ;(d[0] !== p.accountId || d[1] !== p.userId || d[2] !== y
            ? ((t = [...u, "credit-estimate", p.accountId, p.userId, y]),
              (d[0] = p.accountId),
              (d[1] = p.userId),
              (d[2] = y),
              (d[3] = t))
            : (t = d[3]),
            d[4] !== y
              ? ((n = async () => {
                  try {
                    return await o.CodexRequest.safePost("/wham/usage/credits/estimate", {
                      requestBody: { credits: y },
                    })
                  } catch {
                    return null
                  }
                }),
                (d[4] = y),
                (d[5] = n))
              : (n = d[5]))
          let b = h && y > 0
          return (
            d[6] !== p || d[7] !== f || d[8] !== b
              ? ((a = m({ auth: p, enabled: b, isPolling: f, refetchInterval: x })),
                (d[6] = p),
                (d[7] = f),
                (d[8] = b),
                (d[9] = a))
              : (a = d[9]),
            d[10] !== t || d[11] !== n || d[12] !== a
              ? ((c = { queryKey: t, queryFn: n, ...a, staleTime: x }),
                (d[10] = t),
                (d[11] = n),
                (d[12] = a),
                (d[13] = c))
              : (c = d[13]),
            (0, i.I)(c)
          )
        },
        X6: function (e) {
          let t,
            n,
            a,
            c,
            d,
            h,
            p = (0, s.c)(29),
            { balanceUnit: y, breakdown: _, days: v, enabled: w, isPolling: C, scope: k } = e,
            S = void 0 === k ? "workspace" : k,
            M = (0, l.As)()
          p[0] !== v ? ((t = A(v)), (p[0] = v), (p[1] = t)) : (t = p[1])
          let { endDate: N, startDate: E } = t
          return (
            p[2] !== M.accountId ||
            p[3] !== M.userId ||
            p[4] !== y ||
            p[5] !== _ ||
            p[6] !== N ||
            p[7] !== S ||
            p[8] !== E
              ? ((n =
                  "business" === S
                    ? [...u, "business-usage", M.accountId, M.userId, E, N]
                    : [
                        ...u,
                        "credit-history",
                        M.accountId,
                        M.userId,
                        S,
                        ...("consumer" === S ? [] : [E, N, _]),
                        ...("workspace" === S && null != y ? [y] : []),
                      ]),
                (p[2] = M.accountId),
                (p[3] = M.userId),
                (p[4] = y),
                (p[5] = _),
                (p[6] = N),
                (p[7] = S),
                (p[8] = E),
                (p[9] = n))
              : (n = p[9]),
            p[10] !== y || p[11] !== _ || p[12] !== N || p[13] !== S || p[14] !== E
              ? ((a = async () => {
                  if ("consumer" === S)
                    return o.CodexRequest.safeGet("/wham/usage/credit-usage-events", {
                      additionalHeaders: { "x-openai-codex-usage-categories": "1" },
                    })
                  if ("business" === S) return g(E, N)
                  let e = await o.CodexRequest.safeGet("/wham/usage/daily-workspace-user-credit-usage", {
                    parameters: {
                      query: {
                        start_date: E,
                        end_date: N,
                        breakdown: "reasoning" === _ ? "reasoning_effort" : _,
                        ...(null == y ? {} : { balance_unit: y }),
                      },
                    },
                  })
                  if ((e.unit ?? "credit") !== (y ?? "credit"))
                    throw Error("Usage history response has an unexpected balance unit")
                  return e
                }),
                (p[10] = y),
                (p[11] = _),
                (p[12] = N),
                (p[13] = S),
                (p[14] = E),
                (p[15] = a))
              : (a = p[15]),
            p[16] !== _ || p[17] !== N || p[18] !== E
              ? ((c = (e) =>
                  (function (e, t, n, s) {
                    let i
                    if ("series" in e) {
                      let s = new Map(e.data.map((e) => [e.date, e.values]))
                      return {
                        total: e.series.reduce((e, t) => e + t.total, 0),
                        dataFreshnessTimestamp: e.data_freshness_ts ?? null,
                        series: e.series,
                        data: j(t, n).map((e) => ({ date: e, values: s.get(e) ?? {} })),
                      }
                    }
                    let a = new Map()
                    for (let l of e.data) {
                      let e = l.date.slice(0, 10)
                      if (e < t || e > n) continue
                      let r = a.get(e) ?? {}
                      if ("credit_amount" in l) b(r, x(l.product_surface), l.credit_amount)
                      else {
                        let e = l.models ?? []
                        if (((i = (i ?? 0) + e.reduce((e, t) => e + (t.on_demand_credits ?? 0), 0)), "product" === s))
                          for (let [e, t] of Object.entries(l.premium_usage_values?.credit_usage_credits ?? {}))
                            b(r, x(e), t)
                        else
                          for (let t of e)
                            b(r, "speed" === s ? (t.speed ?? "unknown") : t.model, t.on_demand_credits ?? 0)
                      }
                      a.set(e, r)
                    }
                    let l = f(
                      j(t, n).map((e) => ({ date: e, values: a.get(e) ?? {} })),
                      "credits",
                      "data_freshness_ts" in e ? (e.data_freshness_ts ?? null) : null,
                    )
                    return null == i ? l : { ...l, paidModelTotal: i }
                  })(e, E, N, _)),
                (p[16] = _),
                (p[17] = N),
                (p[18] = E),
                (p[19] = c))
              : (c = p[19]),
            p[20] !== M || p[21] !== w || p[22] !== C
              ? ((d = m({ auth: M, enabled: w, isPolling: C })), (p[20] = M), (p[21] = w), (p[22] = C), (p[23] = d))
              : (d = p[23]),
            p[24] !== n || p[25] !== a || p[26] !== c || p[27] !== d
              ? ((h = { queryKey: n, queryFn: a, select: c, ...d, staleTime: r.D.ONE_MINUTE }),
                (p[24] = n),
                (p[25] = a),
                (p[26] = c),
                (p[27] = d),
                (p[28] = h))
              : (h = p[28]),
            (0, i.I)(h)
          )
        },
        ZY: function (e) {
          let t,
            n,
            a,
            c,
            d,
            g = (0, s.c)(19),
            { days: f, enabled: p, isPolling: x, offsetDays: y } = e,
            b = void 0 === y ? 0 : y,
            _ = (0, l.As)()
          g[0] !== f || g[1] !== b ? ((t = A(f, b)), (g[0] = f), (g[1] = b), (g[2] = t)) : (t = g[2])
          let { endDate: v, startDate: j } = t
          return (
            g[3] !== _.accountId || g[4] !== _.userId || g[5] !== v || g[6] !== j
              ? ((n = [...u, "personal-history", _.accountId, _.userId, j, v]),
                (g[3] = _.accountId),
                (g[4] = _.userId),
                (g[5] = v),
                (g[6] = j),
                (g[7] = n))
              : (n = g[7]),
            g[8] !== v || g[9] !== j
              ? ((a = () =>
                  o.CodexRequest.safeGet("/wham/usage/daily-token-usage-breakdown", {
                    additionalHeaders: { "x-openai-codex-usage-categories": "1" },
                    parameters: { query: { start_date: j, end_date: v, group_by: "day" } },
                  })),
                (g[8] = v),
                (g[9] = j),
                (g[10] = a))
              : (a = g[10]),
            g[11] !== _ || g[12] !== p || g[13] !== x
              ? ((c = m({ auth: _, enabled: p, isPolling: x })), (g[11] = _), (g[12] = p), (g[13] = x), (g[14] = c))
              : (c = g[14]),
            g[15] !== n || g[16] !== a || g[17] !== c
              ? ((d = { queryKey: n, queryFn: a, select: h, ...c, staleTime: r.D.ONE_MINUTE }),
                (g[15] = n),
                (g[16] = a),
                (g[17] = c),
                (g[18] = d))
              : (d = g[18]),
            (0, i.I)(d)
          )
        },
        eU: function (e) {
          return d("plugins", e)
        },
        mV: A,
        my: function (e) {
          let { query: t, ...n } = p(e, "lines-of-code")
          return (0, a.j)({
            ...n,
            queryFn: () =>
              o.CodexRequest.safeGet("/wham/analytics/code-attribution", {
                parameters: { query: { ...t, group: "workspace" } },
              }),
            select: (e) =>
              v(
                e.data.map(({ code_attribution: e, date: t }) => ({
                  date: t,
                  total: e.lines_of_code.added,
                  values: { linesOfCode: e.lines_of_code.added },
                })),
                ["linesOfCode"],
              ),
            enabled: n.enabled && "business" === e.scope,
          })
        },
      },
    )
  },
  qWrV(e, t, n) {
    var s = n("mBJV"),
      i = n("AApV"),
      a = n("yGJW")
    let l = {
        usage_history: "CHATGPT_CODEX_USAGE_ANALYTICS_CHART_USAGE_HISTORY",
        tokens: "CHATGPT_CODEX_USAGE_ANALYTICS_CHART_TOKENS",
        product_activity: "CHATGPT_CODEX_USAGE_ANALYTICS_CHART_PRODUCT_ACTIVITY",
        tool_activity: "CHATGPT_CODEX_USAGE_ANALYTICS_CHART_TOOL_ACTIVITY",
        code_review_priority: "CHATGPT_CODEX_USAGE_ANALYTICS_CHART_CODE_REVIEW_PRIORITY",
        code_review_reactions: "CHATGPT_CODEX_USAGE_ANALYTICS_CHART_CODE_REVIEW_REACTIONS",
        code_review: "CHATGPT_CODEX_USAGE_ANALYTICS_CHART_CODE_REVIEW",
      },
      r = (0, i.createContext)(null)
    function o(e, t, n, i) {
      null != e && (0, a.yy)(e, s.Y8j, { chart: l[t], action: n, selection: i })
    }
    n.d(
      t,
      {},
      {
        $c: function (e, t, n) {
          o(
            e,
            t,
            "CHATGPT_CODEX_USAGE_ANALYTICS_ACTION_DATE_RANGE_CHANGED",
            7 === n
              ? "CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_SEVEN_DAYS"
              : "CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_THIRTY_DAYS",
          )
        },
        K2: l,
        Wj: r,
        to: function (e, t, n) {
          o(
            e,
            t,
            "CHATGPT_CODEX_USAGE_ANALYTICS_ACTION_BREAKDOWN_CHANGED",
            {
              model: "CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_BY_MODEL",
              product: "CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_BY_PRODUCT",
              surface: "CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_BY_SURFACE",
            }[n],
          )
        },
        zJ: function (e, t, n) {
          o(
            e,
            t,
            "CHATGPT_CODEX_USAGE_ANALYTICS_ACTION_SERIES_FILTER_CHANGED",
            null == n
              ? "CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_SERIES_CLEARED"
              : "CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_SERIES_SELECTED",
          )
        },
      },
    )
  },
  RQya(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("mBJV"),
      l = n("MVHH"),
      r = n("fo2r"),
      o = n("AApV"),
      u = n("SPnB"),
      c = n("h6fL"),
      d = n("OAko"),
      m = n("yGJW"),
      g = n("OWtl"),
      h = n("qWrV")
    function f(e) {
      let t,
        n,
        s,
        a = (0, i.c)(9),
        { identity: u, section: c } = e,
        d = (0, r.gh)(g.u),
        h = (0, o.useRef)(null)
      a[0] !== d
        ? ((t = (e) => {
            ;(0, m.yy)(d, l.$K, { tab: e })
          }),
          (a[0] = d),
          (a[1] = t))
        : (t = a[1])
      let f = (0, o.useEffectEvent)(t)
      return (
        a[2] !== u || a[3] !== f || a[4] !== c
          ? ((n = () => {
              if (null == u) {
                h.current = null
                return
              }
              let e = JSON.stringify([u, c])
              e !== h.current &&
                ((h.current = e),
                ("usage" === c || "analytics" === c) &&
                  f("usage" === c ? "CHATGPT_WEB_SETTINGS_TAB_USAGE" : "CHATGPT_WEB_SETTINGS_TAB_ANALYTICS"))
            }),
            (a[2] = u),
            (a[3] = f),
            (a[4] = c),
            (a[5] = n))
          : (n = a[5]),
        a[6] !== u || a[7] !== c ? ((s = [u, c]), (a[6] = u), (a[7] = c), (a[8] = s)) : (s = a[8]),
        (0, o.useEffect)(n, s),
        null
      )
    }
    function p(e) {
      return [e.dataUpdatedAt, e.errorUpdatedAt]
    }
    function x(e) {
      return "error" === e.status
    }
    function y(e) {
      return "pending" !== e.status && "idle" === e.fetchStatus
    }
    n.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            n,
            s,
            l,
            r,
            u = (0, i.c)(20),
            { chart: c, queries: d } = e,
            g = (0, o.use)(h.Wj),
            f = g?.identity ?? null,
            b = (0, o.useRef)(null)
          u[0] !== d ? ((t = d.length > 0 && d.every(y)), (u[0] = d), (u[1] = t)) : (t = u[1])
          let _ = t,
            v = d.some(x)
              ? "CHATGPT_CODEX_ANALYTICS_CHART_LOAD_OUTCOME_ERROR"
              : "CHATGPT_CODEX_ANALYTICS_CHART_LOAD_OUTCOME_SUCCESS"
          u[2] !== c || u[3] !== f || u[4] !== v || u[5] !== d
            ? ((n = JSON.stringify([f, c, v, d.map(p)])), (u[2] = c), (u[3] = f), (u[4] = v), (u[5] = d), (u[6] = n))
            : (n = u[6])
          let A = n
          u[7] !== g || u[8] !== c || u[9] !== v
            ? ((s = () => {
                null != g && (0, m.yy)(g.scope, a.av6, { chart: h.K2[c], outcome: v })
              }),
              (u[7] = g),
              (u[8] = c),
              (u[9] = v),
              (u[10] = s))
            : (s = u[10])
          let j = (0, o.useEffectEvent)(s)
          return (
            u[11] !== f || u[12] !== j || u[13] !== A || u[14] !== _
              ? ((l = () => {
                  null != f && _ && b.current !== A && ((b.current = A), j())
                }),
                (u[11] = f),
                (u[12] = j),
                (u[13] = A),
                (u[14] = _),
                (u[15] = l))
              : (l = u[15]),
            u[16] !== f || u[17] !== A || u[18] !== _
              ? ((r = [f, A, _]), (u[16] = f), (u[17] = A), (u[18] = _), (u[19] = r))
              : (r = u[19]),
            (0, o.useEffect)(l, r),
            null
          )
        },
        Z: function (e) {
          let t,
            n,
            a,
            l,
            o = (0, i.c)(20),
            { section: m, isSelected: p, children: x } = e,
            y = (0, r.gh)(g.u),
            { accountId: b, userId: _, authMethod: v, isLoading: A } = (0, c.As)(),
            { data: j } = (0, d.YL)(),
            w = (0, r.Ul)(u.mZ)
          o[0] !== b ||
          o[1] !== v ||
          o[2] !== j?.id ||
          o[3] !== j?.plan_type ||
          o[4] !== w ||
          o[5] !== A ||
          o[6] !== p ||
          o[7] !== m ||
          o[8] !== _
            ? ((t = null),
              (o[0] = b),
              (o[1] = v),
              (o[2] = j?.id),
              (o[3] = j?.plan_type),
              (o[4] = w),
              (o[5] = A),
              (o[6] = p),
              (o[7] = m),
              (o[8] = _),
              (o[9] = t))
            : (t = o[9])
          let C = t
          return (
            o[10] !== C || o[11] !== y
              ? ((n = null == C ? null : { scope: y, identity: C }), (o[10] = C), (o[11] = y), (o[12] = n))
              : (n = o[12]),
            o[13] !== C || o[14] !== m
              ? ((a = (0, s.jsx)(f, { identity: C, section: m })), (o[13] = C), (o[14] = m), (o[15] = a))
              : (a = o[15]),
            o[16] !== x || o[17] !== n || o[18] !== a
              ? ((l = (0, s.jsxs)(h.Wj, { value: n, children: [a, x] })),
                (o[16] = x),
                (o[17] = n),
                (o[18] = a),
                (o[19] = l))
              : (l = o[19]),
            l
          )
        },
      },
    )
  },
  LXBZ(e, t, n) {
    n.d(
      t,
      {},
      {
        A: function () {
          let e,
            t = !1
          return {
            async redeem({ availableCount: n, consume: s, creditId: i }) {
              if (t) return { status: "in_flight" }
              null == e &&
                (e = { availableCount: n, creditId: i, hasTransportFailure: !1, redeemRequestId: crypto.randomUUID() })
              let a = e
              t = !0
              try {
                let t = await s({ creditId: a.creditId, redeemRequestId: a.redeemRequestId })
                if (((e = void 0), "reset" === t.code || (a.hasTransportFailure && "already_redeemed" === t.code)))
                  return {
                    availableCountBefore: a.availableCount,
                    creditId: a.creditId,
                    resetType: t.credit?.reset_type ?? null,
                    status: "reset",
                  }
                return { code: t.code, status: "rejected" }
              } catch {
                return ((a.hasTransportFailure = !0), { creditId: a.creditId, status: "transport_error" })
              } finally {
                t = !1
              }
            },
          }
        },
        M: function (e, t) {
          switch (e) {
            case "already_redeemed":
              return t.formatMessage({
                id: "codex.rateLimitResetModal.alreadyRedeemed",
                defaultMessage: "This reset was already used",
              })
            case "no_credit":
              return t.formatMessage({
                id: "codex.rateLimitResetModal.noCredit",
                defaultMessage: "No resets are available",
              })
            case "nothing_to_reset":
              return t.formatMessage({
                id: "codex.rateLimitResetModal.nothingToReset",
                defaultMessage: "Your usage does not need a reset right now",
              })
          }
        },
      },
    )
  },
  vTR8(e, t, n) {
    var s = n("mdqK"),
      i = n("ASxG")
    let a = i.g1P(i.YjP(), i.Pq9()),
      l = new Set(["OpenAI", "Amazon Bedrock", "Amazon Bedrock Runtime", "Google Cloud Vertex AI"]),
      r = new Set(["openai", "gcp", "ollama", "lmstudio", "amazon-bedrock", "amazon-bedrock-runtime"])
    function o(e) {
      let t = a.safeParse(e)
      return t.success ? t.data : {}
    }
    function u(e) {
      return "amazon-bedrock" === e || "amazon-bedrock-runtime" === e
    }
    function c(e) {
      return "string" == typeof e ? e : ""
    }
    function d(e) {
      return { name: e.name.trim(), baseUrl: e.baseUrl.trim(), envKey: "envKey" === e.auth ? g(e.envKey) : null }
    }
    function m(e) {
      return `model_providers.${JSON.stringify(e)}`
    }
    function g(e) {
      let t = e.trim(),
        n = /^\$(?:\{([A-Za-z_][A-Za-z0-9_]*)\}|([A-Za-z_][A-Za-z0-9_]*))$/u.exec(t)
      return n?.[1] ?? n?.[2] ?? t
    }
    n.d(
      t,
      {},
      {
        AT: function (e, t = e?.type ?? "custom") {
          let n = e?.config ?? {},
            s = o(n.aws),
            i = e ? "none" : "envKey"
          return (
            n.env_key && (i = "envKey"),
            u(t) && ((i = e?.savedAuth ? "saved" : "environment"), s.profile && (i = "profile")),
            "gcp" === t && (i = c(n.credential_file).trim() ? "credentialFile" : "adc"),
            e?.external && (i = "external"),
            {
              type: t,
              name: e?.name ?? "",
              baseUrl: c(n.base_url),
              auth: i,
              envKey: c(n.env_key),
              region: c(s.region),
              profile: c(s.profile),
              apiKey: "",
              accessKeyId: "",
              secretAccessKey: "",
              sessionToken: "",
              gcp: { projectId: c(n.project_id), location: c(n.location), credentialFile: c(n.credential_file) },
            }
          )
        },
        Ay: function (e, t, n) {
          let i = o(e.config.model_providers),
            a = o(t?.modelProviders),
            l = new Set([...Object.keys(i), ...Object.keys(a)]),
            r = t?.modelProvider ?? e.config.model_provider
          return (
            null != r && "openai" !== r && l.add(r),
            [...l]
              .filter((e) => "openai" !== e && (!["ollama", "lmstudio"].includes(e) || e === r))
              .map((t) => {
                let l,
                  r = u(t) || "gcp" === t ? t : "custom",
                  d = { ...o(i[t]), ...o(a[t]) },
                  m = o(d.aws)
                ;("bedrockApiKey" === n && (l = "apiKey"), "bedrockAccessKeys" === n && (l = "accessKeys"))
                let g = (0, s.yI)(e.origins, `model_providers.${t}`)
                return {
                  id: t,
                  type: r,
                  config: d,
                  name: (function (e, t, n) {
                    switch (t) {
                      case "amazon-bedrock":
                        return "Amazon Bedrock Mantle"
                      case "amazon-bedrock-runtime":
                        return "Amazon Bedrock Runtime"
                      case "gcp":
                        return "Google Cloud"
                      case "custom":
                        return c(n) || e
                    }
                  })(t, r, d.name),
                  savedAuth: l,
                  managed:
                    ["ollama", "lmstudio"].includes(t) ||
                    null != a[t] ||
                    (null != g && ((0, s.IH)(g.name) || "enterpriseManaged" === g.name.type)),
                  external:
                    [
                      d.auth,
                      d.gateway_oauth,
                      d.http_headers,
                      d.env_http_headers,
                      d.experimental_bearer_token,
                      m.credential_export,
                      m.auth_refresh,
                    ].some((e) => null != e) ||
                    ("custom" === r && null != d.aws) ||
                    !0 === d.requires_openai_auth ||
                    (null != d.wire_api && "responses" !== d.wire_api) ||
                    ("custom" !== r && null != d.base_url),
                }
              })
          )
        },
        BE: function (e, t) {
          let n =
              t
                .trim()
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "") || "gateway",
            s = new Set([...r, ...e]),
            i = n,
            a = 2
          for (; s.has(i);) i = `${n}-${a++}`
          return i
        },
        Ic: function (e, t) {
          let n
          if ("custom" === t.type) {
            let { name: e, baseUrl: s, envKey: i } = d(t)
            n = { name: e, base_url: s, wire_api: "responses", env_key: i }
          } else if (u(t.type))
            n = { "aws.region": t.region.trim(), "aws.profile": "profile" === t.auth ? t.profile.trim() : null }
          else throw Error("Google Cloud configuration uses the provider setup RPCs")
          return Object.entries(n).map(([t, n]) => ({ keyPath: `${m(e)}.${t}`, value: n, mergeStrategy: "replace" }))
        },
        Li: d,
        Mx: function (e) {
          return "custom" === e.type
            ? e.baseUrl
            : e.region
              ? "amazon-bedrock" === e.type
                ? `https://bedrock-mantle.${e.region}.api.aws/openai/v1`
                : `https://bedrock-runtime.${e.region}.amazonaws.com/openai/v1`
              : ""
        },
        PT: u,
        T$: function (e, t = "create") {
          if ("external" === e.auth) return ["external"]
          let n = []
          if ("gcp" === e.type)
            return (
              e.gcp.projectId.trim() || n.push("projectRequired"),
              "credentialFile" !== e.auth || e.gcp.credentialFile?.trim() || n.push("credentialFileRequired"),
              n
            )
          if (u(e.type))
            return (
              e.region.trim()
                ? /^[a-z]{2}(?:-[a-z]+)+-\d+$/.test(e.region.trim()) || n.push("regionInvalid")
                : n.push("regionRequired"),
              "profile" !== e.auth || e.profile.trim() || n.push("profileRequired"),
              "apiKey" !== e.auth || e.apiKey.trim() || n.push("apiKeyRequired"),
              "accessKeys" === e.auth &&
                (e.accessKeyId.trim() || n.push("accessKeyRequired"),
                e.secretAccessKey.trim() || n.push("secretKeyRequired")),
              n
            )
          if (
            (e.name.trim() ? "create" === t && l.has(e.name.trim()) && n.push("nameReserved") : n.push("nameRequired"),
            e.baseUrl.trim())
          )
            try {
              let s = new URL(e.baseUrl.trim())
              ;(["http:", "https:"].includes(s.protocol) || n.push("urlScheme"),
                (s.username || s.password) && n.push("urlCredentials"),
                "create" === t && /^[^#]*\?/u.test(s.href) && n.push("urlQuery"),
                (s.hash || ("create" === t && s.href.includes("#"))) && n.push("urlFragment"))
            } catch {
              n.push("urlInvalid")
            }
          else n.push("urlRequired")
          return (
            "envKey" === e.auth &&
              (e.envKey.trim()
                ? /^[A-Za-z_][A-Za-z0-9_]*$/.test(g(e.envKey)) || n.push("envInvalid")
                : n.push("envRequired")),
            n
          )
        },
        YV: o,
        a2: m,
        eL: function (e, t) {
          let n = (0, s.yI)(e.origins, "model_provider")
          return t?.modelProvider != null || (0, s.IH)(n?.name) || n?.name.type === "enterpriseManaged"
        },
        r$: c,
      },
    )
  },
  SJoA(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("UZd9"),
      l = n("pMWZ"),
      r = n("U3Ha"),
      o = n("bWux"),
      u = n("Bbn6"),
      c = n("on57"),
      d = n("AApV"),
      m = n("HOLv"),
      g = n("bVeK")
    let h = new Set([
        "assets.chatgpt.site",
        "auth-cdn.oaistatic.com",
        "cdn.openai.com",
        "cdn.oaistatic.com",
        "files.openai.com",
        "persistent.oaistatic.com",
      ]),
      f = {
        preview: { image: "size-5", frame: "size-5 rounded-md" },
        list: { image: "size-6", frame: "size-8 rounded-lg" },
        detail: { image: "size-10", frame: "size-12 rounded-xl" },
      }
    function p(e) {
      let t,
        n,
        a = (0, i.c)(6),
        { children: l, size: r, borderless: o } = e,
        u = !(void 0 !== o && o) && "border border-default",
        d = f[void 0 === r ? "list" : r]
      return (
        a[0] !== u || a[1] !== d.frame
          ? ((t = (0, c.A)("flex shrink-0 items-center justify-center select-none", u, d.frame)),
            (a[0] = u),
            (a[1] = d.frame),
            (a[2] = t))
          : (t = a[2]),
        a[3] !== l || a[4] !== t
          ? ((n = (0, s.jsx)("span", { className: t, "aria-hidden": !0, children: l })),
            (a[3] = l),
            (a[4] = t),
            (a[5] = n))
          : (n = a[5]),
        n
      )
    }
    n.d(
      t,
      {},
      {
        O: function (e) {
          let t,
            n,
            l = (0, i.c)(10),
            { app: r, borderless: o } = e,
            u = void 0 !== o && o
          switch (r.type) {
            case "apple": {
              let e
              ;(l[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(g.YEY, {})), (l[0] = e))
                : (e = l[0]),
                (t = e))
              break
            }
            case "codex_cli": {
              let e
              ;(l[1] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(m.I, { asset: a.E })), (l[1] = e))
                : (e = l[1]),
                (t = e))
              break
            }
            case "oai_apps": {
              let e
              ;(l[2] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, s.jsx)(g.HUG, {})), (l[2] = e))
                : (e = l[2]),
                (t = e))
              break
            }
            case "kakao_talk":
            case "viber": {
              let e, n
              ;(l[3] !== r.name
                ? ((e = Array.from(r.name.trim())[0]?.toUpperCase()), (l[3] = r.name), (l[4] = e))
                : (e = l[4]),
                l[5] !== e
                  ? ((n = (0, s.jsx)("span", { className: "text-sm font-medium text-secondary", children: e })),
                    (l[5] = e),
                    (l[6] = n))
                  : (n = l[6]),
                (t = n))
            }
          }
          return (
            l[7] !== u || l[8] !== t
              ? ((n = (0, s.jsx)(p, { borderless: u, children: t })), (l[7] = u), (l[8] = t), (l[9] = n))
              : (n = l[9]),
            n
          )
        },
        y: function (e) {
          let t,
            n,
            a,
            g,
            x = (0, i.c)(23),
            { app: y, size: b, borderless: _ } = e,
            v = void 0 === b ? "list" : b,
            A = void 0 !== _ && _,
            j = "codex_generated_site" === y.client_app_type,
            w = "ads" === y.client_app_type
          x[0] !== y.logo_uri
            ? ((t = (function (e) {
                if (null == e || "" === e.trim()) return null
                try {
                  let t = new URL(e.trim())
                  return "https:" === t.protocol && h.has(t.hostname) ? t.href : null
                } catch {
                  return null
                }
              })(y.logo_uri)),
              (x[0] = y.logo_uri),
              (x[1] = t))
            : (t = x[1])
          let C = t,
            [k, S] = (0, d.useState)(null),
            [M, N] = (0, d.useState)(null),
            E = null != C && M === C,
            I = null != C && k === C && !E
          if (j) {
            let e,
              t = "detail" === v ? u.g : o.t
            ;(x[2] !== t
              ? ((e = (0, s.jsx)(m.I, { className: "shrink-0", asset: t, focusable: "false" })), (x[2] = t), (x[3] = e))
              : (e = x[3]),
              (n = e))
          } else if (w) {
            let e,
              t = "detail" === v ? r.o : l.T
            ;(x[4] !== t
              ? ((e = (0, s.jsx)(m.I, { className: "shrink-0", asset: t, focusable: "false" })), (x[4] = t), (x[5] = e))
              : (e = x[5]),
              (n = e))
          } else {
            let e,
              t,
              i,
              a = "detail" === v ? "text-xl" : "text-sm"
            ;(x[6] !== a ? ((e = (0, c.A)("font-medium text-secondary", a)), (x[6] = a), (x[7] = e)) : (e = x[7]),
              x[8] !== y.name
                ? ((t = Array.from(y.name.trim())[0]?.toUpperCase()), (x[8] = y.name), (x[9] = t))
                : (t = x[9]),
              x[10] !== e || x[11] !== t
                ? ((i = (0, s.jsx)("span", { className: e, children: t })), (x[10] = e), (x[11] = t), (x[12] = i))
                : (i = x[12]),
              (n = i))
          }
          let T = !I && n
          return (
            x[13] !== E || x[14] !== I || x[15] !== C || x[16] !== v
              ? ((a =
                  null == C || E
                    ? null
                    : (0, s.jsx)(
                        "img",
                        {
                          className: (0, c.A)(f[v].image, "object-contain", !I && "hidden"),
                          alt: "",
                          src: C,
                          referrerPolicy: "no-referrer",
                          onLoad: () => {
                            ;(S(C), N(null))
                          },
                          onError: () => N(C),
                        },
                        C,
                      )),
                (x[13] = E),
                (x[14] = I),
                (x[15] = C),
                (x[16] = v),
                (x[17] = a))
              : (a = x[17]),
            x[18] !== A || x[19] !== v || x[20] !== T || x[21] !== a
              ? ((g = (0, s.jsxs)(p, { size: v, borderless: A, children: [T, a] })),
                (x[18] = A),
                (x[19] = v),
                (x[20] = T),
                (x[21] = a),
                (x[22] = g))
              : (g = x[22]),
            g
          )
        },
      },
    )
  },
  I7Ou(e, t, n) {
    var s = n("alUj"),
      i = n("niyd"),
      a = n("RNul"),
      l = n("AWNZ")
    n.d(
      t,
      {},
      {
        u: function (e) {
          let t,
            n,
            r = (0, i.c)(3),
            { children: o } = e
          return (
            r[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, s.jsx)(a.y, { className: "icon-xs shrink-0 text-secondary" })), (r[0] = t))
              : (t = r[0]),
            r[1] !== o
              ? ((n = (0, s.jsx)("div", {
                  role: "status",
                  children: (0, s.jsx)(l.ic, {
                    label: (0, s.jsxs)("span", {
                      className: "flex items-center gap-2 font-normal text-secondary",
                      children: [t, (0, s.jsx)("span", { className: "text-balance", children: o })],
                    }),
                    control: null,
                  }),
                })),
                (r[1] = o),
                (r[2] = n))
              : (n = r[2]),
            n
          )
        },
      },
    )
  },
  rivV(e, t, n) {
    var s = n("CpsU"),
      i = n.n(s),
      a = n("fo2r"),
      l = n("OWtl"),
      r = n("rvFo"),
      o = n("kK7d"),
      u = n("LjYy"),
      c = n("UR81"),
      d = n("VDGE")
    let m = ["none", "minimal", "low", "medium", "high", "xhigh", "max", "ultra"],
      g = ["fast", "ultrafast", "standard"],
      h = (0, a.vU)(
        l.u,
        ({
          accountId: e,
          balanceUnit: t = "credit",
          conversationIds: n,
          taskThreadIds: s,
          includeCreditsAvailability: a = null != s,
        }) => ({
          enabled: null != e && n.length > 0,
          queryKey: [
            "thread-usage",
            e,
            ...("usd" === t ? ["usd"] : []),
            ...(a ? [{ includeCreditsAvailability: a }] : []),
            ...n,
          ],
          queryFn: async ({ signal: e }) => {
            let t = async (n) => {
                try {
                  return await o.CodexRequest.safePost("/wham/usage/thread_usage/query", {
                    parameters: a ? { query: { include_credits_availability: !0 } } : void 0,
                    requestBody: { thread_ids: n },
                    signal: e,
                  })
                } catch (e) {
                  if (e instanceof d.fk) {
                    if (503 === e.status && e.message.includes("Thread usage is incomplete.")) {
                      if (1 === n.length) return { threads: [] }
                      let e = Math.ceil(n.length / 2),
                        s = [await t(n.slice(0, e)), await t(n.slice(e))]
                      return s.some((e) => null == e) ? null : { threads: s.flatMap((e) => e?.threads ?? []) }
                    }
                    if ([401, 403, 404, 503].includes(e.status)) return null
                  }
                  throw e
                }
              },
              s = []
            for (let e of i()(i()(n, 100), 2)) s.push(...(await Promise.all(e.map(t))))
            return s.some((e) => null == e) ? null : { threads: s.flatMap((e) => e?.threads ?? []) }
          },
          select: (e) => {
            var n, i, l
            let r
            return null == e
              ? null
              : new Map(
                  (null == s
                    ? e.threads
                    : ((n = e.threads),
                      (i = s),
                      (l = t),
                      (r = new Map(n.map((e) => [e.thread_id, e]))),
                      i.flatMap((e) => {
                        let t = e[0]
                        if (null == t) return []
                        let n = 0,
                          s = 0,
                          i = 0,
                          a = []
                        for (let t of e) {
                          let e = r.get(t)
                          if (null == e) return []
                          if ("usd" === l) {
                            if (null == e.native_usage_usd_micros) return []
                            s += e.native_usage_usd_micros
                          } else {
                            if (!1 === e.credits_available || null == e.estimated_usage_credits_micros) return []
                            n += e.estimated_usage_credits_micros
                          }
                          ;((i =
                            null != i && null != e.estimated_usage_usd_micros
                              ? i + e.estimated_usage_usd_micros
                              : null),
                            a.push(...(e.groups ?? [])))
                        }
                        return [
                          {
                            thread_id: t,
                            estimated_usage_credits_micros: n,
                            estimated_usage_usd_micros: i,
                            native_usage_usd_micros: s,
                            groups: a,
                          },
                        ]
                      }))
                  ).flatMap((e) => {
                    let n = "usd" === t ? e.native_usage_usd_micros : e.estimated_usage_credits_micros,
                      i = e.task_credit_status
                    if (
                      null == n ||
                      (a &&
                        null == s &&
                        "credit" === t &&
                        null == i &&
                        (!1 === e.credits_available || (null == e.credits_available && 0 === n)))
                    )
                      return []
                    let l = "usd" === t ? n : e.estimated_usage_usd_micros
                    return [
                      [
                        e.thread_id,
                        {
                          balanceUnit: "usd" === t ? "usd" : void 0,
                          ...(i && { taskCreditStatus: i }),
                          conversationId: e.thread_id,
                          costUsd: null == l ? null : l / 1e6,
                          creditsUsed: "usd" === t ? 0 : n / 1e6,
                          groups: e.groups ?? [],
                        },
                      ],
                    ]
                  }),
                )
          },
          retry: !1,
          refetchInterval: (e) => ((s?.length ?? n.length) === 1 || null != e.state.data) && r.D.ONE_MINUTE,
          refetchIntervalInBackground: (s?.length ?? n.length) === 1,
          refetchOnMount: s?.length === 1 ? "always" : 1 === n.length,
          staleTime: r.D.ONE_MINUTE,
        }),
      )
    n.d(
      t,
      {},
      {
        U9: function (e, t) {
          return (
            e === u.x.ENTERPRISE_CBP ||
            e === u.x.ENTERPRISE_CBP_USAGE_BASED ||
            e === u.x.ENTERPRISE_CBP_AUTOMATION ||
            (0, c.Vb)(e) ||
            (e === u.x.EDUCATION_CBP && t)
          )
        },
        Xz: function (e, t, n = "credit") {
          let s = new Map()
          for (let i of e) {
            let e = "usd" === n ? i.native_usage_usd_micros : i.estimated_usage_credits_micros
            if (null == e || e < 0) continue
            let a = "model" === t && "other" === i.model ? null : i[t],
              l = s.get(a)
            if (null == l) {
              s.set(a, {
                value: a,
                amountMicros: e,
                netNewInputTokens: i.net_new_input_tokens,
                cachedInputTokens: i.cached_input_tokens,
                outputTokens: i.output_tokens,
              })
              continue
            }
            ;((l.amountMicros += e),
              (l.netNewInputTokens =
                null != l.netNewInputTokens && null != i.net_new_input_tokens
                  ? l.netNewInputTokens + i.net_new_input_tokens
                  : null),
              (l.cachedInputTokens =
                null != l.cachedInputTokens && null != i.cached_input_tokens
                  ? l.cachedInputTokens + i.cached_input_tokens
                  : null),
              (l.outputTokens =
                null != l.outputTokens && null != i.output_tokens ? l.outputTokens + i.output_tokens : null))
          }
          let i = "reasoning_effort" === t ? m : "speed" === t ? g : null
          return Array.from(s.values()).sort((e, t) => {
            if (null == i) return t.amountMicros - e.amountMicros
            let n = i.indexOf(e.value ?? ""),
              s = i.indexOf(t.value ?? "")
            return (n < 0 ? i.length : n) - (s < 0 ? i.length : s)
          })
        },
        yy: h,
      },
    )
  },
  iH1J(e, t, n) {
    var s = n("F9Qp")
    n.d(
      t,
      {},
      {
        m: function ({ entry: e, keyPrefix: t }) {
          let n = [
            { bucket: e.snapshot.primary, role: "primary" },
            { bucket: e.snapshot.secondary, role: "secondary" },
          ]
            .filter((e) => (0, s._m)(e.bucket))
            .sort((e, t) => (e.bucket.windowDurationMins ?? 0) - (t.bucket.windowDurationMins ?? 0))
          if (0 === n.length) return []
          let i = new Map()
          return n.map(({ bucket: n, role: s }, a) => {
            var l, r, o
            let u,
              c =
                ((l = n),
                (r = s),
                (o = a),
                1 >= Math.abs((u = l.windowDurationMins ?? 0) - 300)
                  ? "five-hour"
                  : 1 >= Math.abs(u - 10080)
                    ? "weekly"
                    : 1 >= Math.abs(u - 43200)
                      ? "monthly"
                      : `${r}-${o}-${u}`),
              d = i.get(c) ?? 0
            i.set(c, d + 1)
            let m = 0 === d ? c : `${c}-${s}`
            return { key: `${t}-${m}`, bucket: n, limitName: e.limitName }
          })
        },
      },
    )
  },
  o6lh(e, t, n) {
    var s = n("mU3b")
    let i = { "--visualize-paint-gutter": "5px" },
      a = { dark: "#83c3ff", light: "#339cff" },
      l = `var(--vscode-charts-blue, light-dark(${a.light}, ${a.dark}))`,
      r = {
        dark: ["#f08fc0", "#6aa3ff", "#74d58b", "#f59a55", "#f5d45f", "#59cbc2", "#aa91ef", "#63c7e5"],
        light: ["#e879b0", "#4f8df7", "#62c87a", "#f08a42", "#f2c94c", "#43b8b0", "#9a7be8", "#4fbad9"],
      },
      o = "light-dark(rgb(255 255 255), rgb(24 24 24))"
    function u(e, t, n, s, i) {
      let a = e.getPropertyValue(n).trim()
      if (0 === a.length) return i
      t.style[s] = `var(${n})`
      let l = getComputedStyle(t)[s].trim()
      return l.length > 0 && l !== `var(${n})` && !l.includes("var(") ? l : a.includes("var(") ? i : a
    }
    function c(e) {
      let t = (e) => (e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4),
        n = t(Number.parseInt(e.slice(1, 3), 16) / 255),
        s = t(Number.parseInt(e.slice(3, 5), 16) / 255),
        i = t(Number.parseInt(e.slice(5, 7), 16) / 255),
        a = Math.cbrt(0.4122214708 * n + 0.5363325363 * s + 0.0514459929 * i),
        l = Math.cbrt(0.2119034982 * n + 0.6806995451 * s + 0.1073969566 * i),
        r = Math.cbrt(0.0883024619 * n + 0.2817188376 * s + 0.6299787005 * i),
        o = 1.9779984951 * a - 2.428592205 * l + 0.4505937099 * r,
        u = 0.0259040371 * a + 0.7827717662 * l - 0.808675766 * r
      return {
        chroma: Math.hypot(o, u),
        hue: ((180 * Math.atan2(u, o)) / Math.PI + 360) % 360,
        lightness: 0.2104542553 * a + 0.793617785 * l - 0.0040720468 * r,
      }
    }
    function d({ chroma: e, hue: t, lightness: n }) {
      let s = (t * Math.PI) / 180,
        i = e * Math.cos(s),
        a = e * Math.sin(s),
        l = (n + 0.3963377774 * i + 0.2158037573 * a) ** 3,
        r = (n - 0.1055613458 * i - 0.0638541728 * a) ** 3,
        o = (n - 0.0894841775 * i - 1.291485548 * a) ** 3,
        u = (e) => (e <= 0.0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - 0.055)
      return [
        u(4.0767416621 * l - 3.3077115913 * r + 0.2309699292 * o),
        u(-1.2684380046 * l + 2.6097574011 * r - 0.3413193965 * o),
        u(-0.0041960863 * l - 0.7034186147 * r + 1.707614701 * o),
      ]
    }
    function m(e, t) {
      return Math.min(Math.abs(e - t), 360 - Math.abs(e - t))
    }
    function g(e, t, n) {
      return Math.max(t, Math.min(n, e))
    }
    n.d(
      t,
      { Kj: () => s.K },
      {
        SH: o,
        r8: function ({
          backgroundColorToken: e = "--color-surface",
          includePageTypography: t = !1,
          includeReviewColors: n = !1,
          includeViewerPanelColors: s = !1,
          pageHeaderDensity: l,
          variant: h = "inline",
        } = {}) {
          let f = getComputedStyle(document.documentElement),
            p = "dark" === document.documentElement.dataset.theme ? "dark" : "light",
            x = document.createElement("div")
          ;((x.style.display = "none"), x.setAttribute("aria-hidden", "true"), document.body.appendChild(x))
          try {
            let y,
              b,
              _,
              v,
              A,
              j,
              w,
              C,
              k,
              S,
              M,
              N,
              E,
              I,
              T,
              P,
              R,
              L,
              U,
              O,
              D,
              F,
              z,
              q,
              $,
              H,
              B,
              G,
              W,
              K,
              X,
              Y,
              V,
              Z,
              Q,
              J,
              ee,
              et,
              en,
              es,
              ei,
              ea,
              el,
              er,
              eo,
              eu,
              ec,
              ed,
              em,
              eg,
              eh,
              ef,
              ep,
              ex,
              ey = u(f, x, "--text-base", "fontSize", "14px"),
              eb = u(f, x, "--codex-chat-font-size", "fontSize", ey),
              e_ = u(f, x, "--text-sm", "fontSize", "14px"),
              ev = u(f, x, "--text-sm--line-height", "lineHeight", "20px"),
              eA =
                ((y = "--color-surface-elevated-secondary"),
                (b = "light-dark(rgb(255 255 255), rgb(45 45 45))"),
                u(f, x, y, "backgroundColor", b)),
              ej = ((_ = "--color-text"), (v = "light-dark(rgb(26 28 31), rgb(255 255 255))"), u(f, x, _, "color", v)),
              ew =
                ((A = "--codex-theme-accent-text"),
                (j = "light-dark(rgb(51 156 255), rgb(131 195 255))"),
                u(f, x, A, "color", j)),
              eC = (function (e, t) {
                let n = (function (e) {
                    let t = e.trim().match(/^#([\da-f]{6})(?:[\da-f]{2})?$/i)?.[1]
                    if (null != t) return `#${t.toLowerCase()}`
                    let n = e.trim().match(/^rgba?\((.*)\)$/i)?.[1],
                      s = e.trim().match(/^color\(\s*srgb\s+(.*)\)$/i)?.[1],
                      i = (n ?? s)
                        ?.split("/")[0]
                        ?.trim()
                        .split(/[,\s]+/)
                        .filter(Boolean)
                        .slice(0, 3)
                        .map(Number)
                    if (i?.length !== 3 || i.some(Number.isNaN)) return null
                    let a = null == s ? 1 : 255
                    return `#${i
                      .map((e) =>
                        Math.round(g(e * a, 0, 255))
                          .toString(16)
                          .padStart(2, "0"),
                      )
                      .join("")}`
                  })(e),
                  s = c(n ?? a[t]),
                  i = 0.96 + 0.12 * g((s.chroma - 0.06) / 0.16, 0, 1),
                  l = r[t].map(c).map((e) => ({ ...e, chroma: e.chroma * i })),
                  o = l.reduce((e, t) => (m(t.hue, s.hue) < m(e.hue, s.hue) ? t : e))
                function u(i) {
                  let r = l[i]
                  return s.chroma >= 0.04 && r === o && m(r.hue, s.hue) < m(s.hue, 25)
                    ? null == n
                      ? a[t]
                      : e
                    : (function (e) {
                        let t = { ...e }
                        for (; !d(t).every((e) => e >= -1e-4 && e <= 1.0001) && t.chroma > 0.005;) t.chroma *= 0.96
                        return `#${d(t)
                          .map((e) =>
                            Math.round(255 * g(e, 0, 1))
                              .toString(16)
                              .padStart(2, "0"),
                          )
                          .join("")}`
                      })(r)
                }
                return {
                  "--viz-series-1": u(1),
                  "--viz-series-2": u(3),
                  "--viz-series-3": u(2),
                  "--viz-series-4": u(0),
                  "--viz-series-5": u(6),
                  "--viz-series-6": u(5),
                }
              })(ew, p),
              ek = u(f, x, "--radius-lg", "borderRadius", "10px")
            return {
              ...(t && {
                "--color-background-text-selection":
                  ((w = "--color-background-text-selection"), (C = "Highlight"), u(f, x, w, "backgroundColor", C)),
                "--font-content": f.getPropertyValue("--font-content").trim(),
                "--text-page-body": f.getPropertyValue("--text-page-body").trim(),
              }),
              ...(null != l && {
                "--page-header-clearance":
                  ((ex = "compact" === l ? "--viewer-header-height-compact" : "--viewer-header-height"),
                  u(f, x, ex, "paddingInlineStart", "0px")),
              }),
              ...(s && {
                "--color-background-secondary-ghost-hover":
                  ((k = "--color-background-secondary-ghost-hover"), u(f, x, k, "backgroundColor", "")),
                "--color-background-viewer-control":
                  ((S = "--color-background-viewer-control"), (M = eA), u(f, x, S, "backgroundColor", M)),
                "--color-surface-elevated":
                  ((N = "--color-surface-elevated"), (E = eA), u(f, x, N, "backgroundColor", E)),
                "--color-text-secondary": ((I = "--color-text-secondary"), (T = ej), u(f, x, I, "color", T)),
              }),
              ...(n && {
                "--color-background-info-solid":
                  ((P = "--color-background-info-solid"), (R = "#339cff"), u(f, x, P, "backgroundColor", R)),
                "--color-text-info": ((L = "--color-text-info"), (U = "#339cff"), u(f, x, L, "color", U)),
              }),
              "--accent":
                ((O = "--codex-theme-accent-background-subtle"),
                (D = "light-dark(rgb(229 242 255), rgb(13 39 63))"),
                u(f, x, O, "backgroundColor", D)),
              "--accent-foreground": ew,
              "--background": "live" === h ? eA : ((F = e), (z = o), u(f, x, F, "backgroundColor", z)),
              "--border":
                ((q = "--color-border"),
                ($ = "light-dark(rgb(26 28 31 / 8%), rgb(255 255 255 / 8.2%))"),
                u(f, x, q, "color", $)),
              "--border-strong":
                ((H = "--color-border-strong"),
                (B = "light-dark(rgb(26 28 31 / 12%), rgb(255 255 255 / 12%))"),
                u(f, x, H, "color", B)),
              "--card": `color-mix(in oklab, ${ej} 5%, transparent)`,
              "--card-foreground": ej,
              "--corner-shape": f.getPropertyValue("--codex-corner-shape").trim() || "round",
              "--control-spacing": u(f, x, "--spacing-button-toolbar-inline", "paddingInlineStart", "12px"),
              "--cursor-interaction":
                getComputedStyle(document.body).getPropertyValue("--cursor-interaction").trim() || "default",
              "--destructive":
                ((G = "--color-text-warning"),
                (W = "light-dark(rgb(226 85 7), rgb(255 133 73))"),
                u(f, x, G, "color", W)),
              "--font-mono": u(
                f,
                x,
                "--font-mono",
                "fontFamily",
                'ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace',
              ),
              "--font-sans": u(f, x, "--font-sans", "fontFamily", '-apple-system, system-ui, "Segoe UI", sans-serif'),
              "--font-size-base": "live" === h ? e_ : eb,
              "--font-weight-normal": "live" === h ? "400" : u(f, x, "--font-ui-weight", "fontWeight", "400"),
              ...("live" === h && {
                "--font-line-height-base": ev,
                "--font-size-small": `max(11px, ${u(f, x, "--text-xs", "fontSize", "12px")})`,
                "--icon-size": "18px",
              }),
              "--foreground": ej,
              "--input":
                ((K = "--color-border-primary-outline"),
                (X = "light-dark(rgb(26 28 31 / 11.8%), color-mix(in oklab, rgb(0 0 0) 10%, transparent))"),
                u(f, x, K, "color", X)),
              "--muted": `color-mix(in srgb, ${ej} 10%, transparent)`,
              "--muted-foreground":
                ((Y = "--color-codex-description"),
                (V = "light-dark(rgb(26 28 31 / 49.4%), rgb(255 255 255 / 49.8%))"),
                u(f, x, Y, "color", V)),
              "--popover": eA,
              "--popover-foreground": ((Z = "--color-text"), (Q = ej), u(f, x, Z, "color", Q)),
              "--primary": ew,
              "--primary-foreground":
                ((J = "--color-text-inverse"),
                (ee = "light-dark(rgb(255 255 255), rgb(13 13 13))"),
                u(f, x, J, "color", ee)),
              "--radius": ek,
              "--radius-2xl": u(f, x, "--radius-2xl", "borderRadius", "16px"),
              "--radius-lg": ek,
              "--radius-md": u(f, x, "--radius-md", "borderRadius", "8px"),
              "--radius-sm": u(f, x, "--radius-sm", "borderRadius", "6px"),
              "--ring":
                ((et = "--color-ring"),
                (en = "light-dark(rgb(51 156 255), rgb(131 195 255 / 76%))"),
                u(f, x, et, "color", en)),
              "--secondary":
                ((es = "--color-background-primary-soft-alpha"),
                (ei = "light-dark(rgb(243 243 243), rgb(48 48 48))"),
                u(f, x, es, "backgroundColor", ei)),
              "--secondary-foreground": ej,
              "--blue":
                ((ea = "--color-chart-blue"),
                (el = "light-dark(rgb(51 156 255), rgb(51 156 255))"),
                u(f, x, ea, "color", el)),
              "--orange":
                ((er = "--color-chart-orange"),
                (eo = "light-dark(rgb(226 85 7), rgb(251 106 34))"),
                u(f, x, er, "color", eo)),
              "--green":
                ((eu = "--color-chart-green"),
                (ec = "light-dark(rgb(0 162 64), rgb(64 201 119))"),
                u(f, x, eu, "color", ec)),
              "--red":
                ((ed = "--color-chart-red"),
                (em = "light-dark(rgb(224 46 42), rgb(255 103 100))"),
                u(f, x, ed, "color", em)),
              "--purple":
                ((eg = "--color-chart-purple"),
                (eh = "light-dark(rgb(146 79 247), rgb(173 123 249))"),
                u(f, x, eg, "color", eh)),
              "--yellow":
                ((ef = "--color-chart-yellow"),
                (ep = "light-dark(rgb(255 195 0), rgb(255 210 64))"),
                u(f, x, ef, "color", ep)),
              ...i,
              ...eC,
            }
          } finally {
            x.remove()
          }
        },
        sh: l,
      },
    )
  },
  NlFW(e, t, n) {
    let s = (0, n("xvF4").a)({
      name: "circle-info-light-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 1.019531, y: 1.019531, width: 9.960938, height: 9.960938 },
        visualBounds: { x: 1.019531, y: 1.019531, width: 9.960938, height: 9.960938 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "circular",
        bounds: { x: 1.019531, y: 1.019531, width: 9.960938, height: 9.960938 },
        center: { x: 6, y: 6 },
        insets: { top: 1.019531, right: 1.019531, bottom: 1.019531, left: 1.019531 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6, y: 6 }, foreground: { x: 6, y: 6 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M6 5.521875c0.2625 0 0.478125 0.215625 0.478125 0.478125v1.996875c0 0.271875-0.215625 0.4875-0.478125 0.4875-0.2625 0-0.478125-0.215625-0.478125-0.4875v-1.996875c0-0.2625 0.215625-0.478125 0.478125-0.478125z" fill="currentColor"/> <path d="M6.121875 3.590625c0.28125 0.05625 0.4875 0.3 0.4875 0.590625 0 0.3375-0.271875 0.61875-0.609375 0.61875-0.290625 0-0.54375-0.215625-0.6-0.4875l-0.009375-0.13125 0.009375-0.121875c0.05625-0.271875 0.309375-0.4875 0.6-0.4875l0.121875 0.01875z" fill="currentColor"/> <path d="M6 1.021875c2.746875 0 4.978125 2.23125 4.978125 4.978125 0 2.746875-2.23125 4.978125-4.978125 4.978125-2.746875 0-4.978125-2.23125-4.978125-4.978125 0-2.746875 2.23125-4.978125 4.978125-4.978125zM6 1.978125c-2.221875 0-4.021875 1.8-4.021875 4.021875 0 2.221875 1.8 4.021875 4.021875 4.021875 2.221875 0 4.021875-1.8 4.021875-4.021875 0-2.221875-1.8-4.021875-4.021875-4.021875z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { q: s })
  },
  pMWZ(e, t, n) {
    let s = (0, n("xvF4").a)({
      name: "megaphone-regular-20",
      canvas: {
        width: 20,
        height: 20,
        viewBox: "0 0 20 20",
        frame: { x: 0, y: 0, width: 20, height: 20 },
        inkBounds: { x: 1.208496, y: 2.350342, width: 17.166992, height: 16.024658 },
        visualBounds: { x: 1.208496, y: 2.350342, width: 17.166992, height: 16.024658 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.208496, y: 2.350342, width: 17.166992, height: 16.024658 },
        center: { x: 9.791992, y: 10.362671 },
        insets: { top: 2.350342, right: 1.624512, bottom: 1.625, left: 1.208496 },
        anchors: {
          frame: { x: 10, y: 10 },
          ink: { x: 9.791992, y: 10.362671 },
          foreground: { x: 9.791992, y: 10.362671 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M14.95313 2.51563c1.65625-0.625 3.42187 0.60937 3.42187 2.375v9.04687c0 1.73438-1.70312 2.95313-3.34375 2.40625l-2.90625-0.96875v0.04688c0 0.79687-0.23437 1.54687-0.78125 2.10937-0.5625 0.57813-1.32812 0.84375-2.17187 0.84375-0.85938 0-1.625-0.26562-2.17188-0.84375-0.54687-0.5625-0.79687-1.3125-0.79687-2.10937v-2.01563c-0.0625-0.01562-0.14063-0.03125-0.21875-0.03125h-2.23438c-1.40625 0-2.54687-1.14062-2.54687-2.54687v-2.5c0-1.40625 1.14062-2.53125 2.54687-2.53125h2.20313c0.09375 0 0.1875-0.01563 0.26562-0.0625l8.73438-3.21875zM7.95313 15.42188c0 0.45312 0.14062 0.73437 0.29687 0.89062 0.15625 0.17188 0.4375 0.3125 0.92188 0.3125 0.46875 0 0.75-0.14062 0.90625-0.3125 0.15625-0.15625 0.29687-0.4375 0.29687-0.89062v-0.625l-2.42187-0.8125v1.4375zM16.625 4.89063c0-0.54688-0.54687-0.9375-1.0625-0.73438l-8.64062 3.1875v4.45313l8.65625 2.89062c0.51562 0.17188 1.04687-0.20312 1.04687-0.75v-9.04687zM3.75 7.54688c-0.4375 0-0.79687 0.34375-0.79687 0.78125v2.5c0 0.4375 0.35937 0.79687 0.79687 0.79687h1.42188v-4.07812h-1.42188z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { T: s })
  },
  U3Ha(e, t, n) {
    let s = (0, n("xvF4").a)({
      name: "megaphone-regular-32",
      canvas: {
        width: 32,
        height: 32,
        viewBox: "0 0 32 32",
        frame: { x: 0, y: 0, width: 32, height: 32 },
        inkBounds: { x: 2.083496, y: 3.910889, width: 27.166992, height: 25.339111 },
        visualBounds: { x: 2.083496, y: 3.910889, width: 27.166992, height: 25.339111 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.083496, y: 3.910889, width: 27.166992, height: 25.339111 },
        center: { x: 15.666992, y: 16.580444 },
        insets: { top: 3.910889, right: 2.749512, bottom: 2.75, left: 2.083496 },
        anchors: {
          frame: { x: 16, y: 16 },
          ink: { x: 15.666992, y: 16.580444 },
          foreground: { x: 15.666992, y: 16.580444 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M23.975 4.15c2.55-0.95 5.275 0.95 5.275 3.675v14.475c0 2.675-2.625 4.55-5.15 3.725l-4.85-1.625v0.275c0 1.25-0.375 2.425-1.225 3.275-0.85 0.875-2.025 1.3-3.35 1.3-1.35 0-2.525-0.425-3.375-1.3-0.85-0.85-1.225-2.025-1.225-3.275v-3.325l-0.05-0.025c-0.15-0.05-0.3-0.075-0.45-0.075h-3.575c-2.175 0-3.925-1.75-3.925-3.925v-4c0-2.15 1.775-3.9 3.925-3.9h3.525c0.175 0 0.325-0.05 0.5-0.1l13.95-5.175zM12.575 24.675c0 0.75 0.225 1.25 0.525 1.55 0.275 0.275 0.775 0.525 1.575 0.525 0.8 0 1.275-0.25 1.55-0.525 0.3-0.3 0.525-0.8 0.525-1.55v-1.1l-4.175-1.4v2.5zM26.75 7.825c0-0.975-0.975-1.675-1.9-1.325l-13.775 5.1v7.45l13.8 4.6c0.925 0.3 1.875-0.375 1.875-1.35v-14.475zM6 11.925c-0.775 0-1.425 0.625-1.425 1.4v4c0 0.8 0.65 1.425 1.425 1.425h2.575v-6.825h-2.575z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { o: s })
  },
  e2Qa(e, t, n) {
    var s = n("Db1a"),
      i = n("YAwX"),
      a = n("DZhG"),
      l = n("dQbG"),
      r = n("Rjuc"),
      o = n("lCw0")
    n.d(
      t,
      {},
      {
        A: function (e, t, n) {
          var u = null,
            c = (0, i.A)(!0),
            d = null,
            m = a.A,
            g = null,
            h = (0, r.i)(f)
          function f(i) {
            var a,
              l,
              r,
              o,
              f,
              p = (i = (0, s.A)(i)).length,
              x = !1,
              y = Array(p),
              b = Array(p)
            for (null == d && (g = m((f = h()))), a = 0; a <= p; ++a) {
              if (!(a < p && c((o = i[a]), a, i)) === x)
                if ((x = !x)) ((l = a), g.areaStart(), g.lineStart())
                else {
                  for (g.lineEnd(), g.lineStart(), r = a - 1; r >= l; --r) g.point(y[r], b[r])
                  ;(g.lineEnd(), g.areaEnd())
                }
              x && ((y[a] = +e(o, a, i)), (b[a] = +t(o, a, i)), g.point(u ? +u(o, a, i) : y[a], n ? +n(o, a, i) : b[a]))
            }
            if (f) return ((g = null), f + "" || null)
          }
          function p() {
            return (0, l.A)().defined(c).curve(m).context(d)
          }
          return (
            (e = "function" == typeof e ? e : void 0 === e ? o.x : (0, i.A)(+e)),
            (t = "function" == typeof t ? t : void 0 === t ? (0, i.A)(0) : (0, i.A)(+t)),
            (n = "function" == typeof n ? n : void 0 === n ? o.y : (0, i.A)(+n)),
            (f.x = function (t) {
              return arguments.length ? ((e = "function" == typeof t ? t : (0, i.A)(+t)), (u = null), f) : e
            }),
            (f.x0 = function (t) {
              return arguments.length ? ((e = "function" == typeof t ? t : (0, i.A)(+t)), f) : e
            }),
            (f.x1 = function (e) {
              return arguments.length ? ((u = null == e ? null : "function" == typeof e ? e : (0, i.A)(+e)), f) : u
            }),
            (f.y = function (e) {
              return arguments.length ? ((t = "function" == typeof e ? e : (0, i.A)(+e)), (n = null), f) : t
            }),
            (f.y0 = function (e) {
              return arguments.length ? ((t = "function" == typeof e ? e : (0, i.A)(+e)), f) : t
            }),
            (f.y1 = function (e) {
              return arguments.length ? ((n = null == e ? null : "function" == typeof e ? e : (0, i.A)(+e)), f) : n
            }),
            (f.lineX0 = f.lineY0 =
              function () {
                return p().x(e).y(t)
              }),
            (f.lineY1 = function () {
              return p().x(e).y(n)
            }),
            (f.lineX1 = function () {
              return p().x(u).y(t)
            }),
            (f.defined = function (e) {
              return arguments.length ? ((c = "function" == typeof e ? e : (0, i.A)(!!e)), f) : c
            }),
            (f.curve = function (e) {
              return arguments.length ? ((m = e), null != d && (g = m(d)), f) : m
            }),
            (f.context = function (e) {
              return arguments.length ? (null == e ? (d = g = null) : (g = m((d = e))), f) : d
            }),
            f
          )
        },
      },
    )
  },
  vbRY(e, t, n) {
    function s(e, t, n) {
      e._context.bezierCurveTo(
        (2 * e._x0 + e._x1) / 3,
        (2 * e._y0 + e._y1) / 3,
        (e._x0 + 2 * e._x1) / 3,
        (e._y0 + 2 * e._y1) / 3,
        (e._x0 + 4 * e._x1 + t) / 6,
        (e._y0 + 4 * e._y1 + n) / 6,
      )
    }
    function i(e) {
      this._context = e
    }
    ;((i.prototype = {
      areaStart: function () {
        this._line = 0
      },
      areaEnd: function () {
        this._line = 0 / 0
      },
      lineStart: function () {
        ;((this._x0 = this._x1 = this._y0 = this._y1 = 0 / 0), (this._point = 0))
      },
      lineEnd: function () {
        switch (this._point) {
          case 3:
            s(this, this._x1, this._y1)
          case 2:
            this._context.lineTo(this._x1, this._y1)
        }
        ;((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
          (this._line = 1 - this._line))
      },
      point: function (e, t) {
        switch (((e *= 1), (t *= 1), this._point)) {
          case 0:
            ;((this._point = 1), this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t))
            break
          case 1:
            this._point = 2
            break
          case 2:
            ;((this._point = 3), this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6))
          default:
            s(this, e, t)
        }
        ;((this._x0 = this._x1), (this._x1 = e), (this._y0 = this._y1), (this._y1 = t))
      },
    }),
      n.d(
        t,
        {},
        {
          Ay: function (e) {
            return new i(e)
          },
          xO: i,
          zx: s,
        },
      ))
  },
  Rb9v(e, t, n) {
    var s = n("Qstg"),
      i = n("vbRY")
    function a(e) {
      this._context = e
    }
    ;((a.prototype = {
      areaStart: s.A,
      areaEnd: s.A,
      lineStart: function () {
        ;((this._x0 =
          this._x1 =
          this._x2 =
          this._x3 =
          this._x4 =
          this._y0 =
          this._y1 =
          this._y2 =
          this._y3 =
          this._y4 =
            0 / 0),
          (this._point = 0))
      },
      lineEnd: function () {
        switch (this._point) {
          case 1:
            ;(this._context.moveTo(this._x2, this._y2), this._context.closePath())
            break
          case 2:
            ;(this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3),
              this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3),
              this._context.closePath())
            break
          case 3:
            ;(this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4))
        }
      },
      point: function (e, t) {
        switch (((e *= 1), (t *= 1), this._point)) {
          case 0:
            ;((this._point = 1), (this._x2 = e), (this._y2 = t))
            break
          case 1:
            ;((this._point = 2), (this._x3 = e), (this._y3 = t))
            break
          case 2:
            ;((this._point = 3),
              (this._x4 = e),
              (this._y4 = t),
              this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6))
            break
          default:
            ;(0, i.zx)(this, e, t)
        }
        ;((this._x0 = this._x1), (this._x1 = e), (this._y0 = this._y1), (this._y1 = t))
      },
    }),
      n.d(
        t,
        {},
        {
          A: function (e) {
            return new a(e)
          },
        },
      ))
  },
  bX2U(e, t, n) {
    var s = n("vbRY")
    function i(e) {
      this._context = e
    }
    ;((i.prototype = {
      areaStart: function () {
        this._line = 0
      },
      areaEnd: function () {
        this._line = 0 / 0
      },
      lineStart: function () {
        ;((this._x0 = this._x1 = this._y0 = this._y1 = 0 / 0), (this._point = 0))
      },
      lineEnd: function () {
        ;((this._line || (0 !== this._line && 3 === this._point)) && this._context.closePath(),
          (this._line = 1 - this._line))
      },
      point: function (e, t) {
        switch (((e *= 1), (t *= 1), this._point)) {
          case 0:
            this._point = 1
            break
          case 1:
            this._point = 2
            break
          case 2:
            this._point = 3
            var n = (this._x0 + 4 * this._x1 + e) / 6,
              i = (this._y0 + 4 * this._y1 + t) / 6
            this._line ? this._context.lineTo(n, i) : this._context.moveTo(n, i)
            break
          case 3:
            this._point = 4
          default:
            ;(0, s.zx)(this, e, t)
        }
        ;((this._x0 = this._x1), (this._x1 = e), (this._y0 = this._y1), (this._y1 = t))
      },
    }),
      n.d(
        t,
        {},
        {
          A: function (e) {
            return new i(e)
          },
        },
      ))
  },
  GJI9(e, t, n) {
    class s {
      constructor(e, t) {
        ;((this._context = e), (this._x = t))
      }
      areaStart() {
        this._line = 0
      }
      areaEnd() {
        this._line = 0 / 0
      }
      lineStart() {
        this._point = 0
      }
      lineEnd() {
        ;((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
          (this._line = 1 - this._line))
      }
      point(e, t) {
        switch (((e *= 1), (t *= 1), this._point)) {
          case 0:
            ;((this._point = 1), this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t))
            break
          case 1:
            this._point = 2
          default:
            this._x
              ? this._context.bezierCurveTo((this._x0 = (this._x0 + e) / 2), this._y0, this._x0, t, e, t)
              : this._context.bezierCurveTo(this._x0, (this._y0 = (this._y0 + t) / 2), e, this._y0, e, t)
        }
        ;((this._x0 = e), (this._y0 = t))
      }
    }
    n.d(
      t,
      {},
      {
        dJ: function (e) {
          return new s(e, !0)
        },
        kl: function (e) {
          return new s(e, !1)
        },
      },
    )
  },
  DZhG(e, t, n) {
    function s(e) {
      this._context = e
    }
    ;((s.prototype = {
      areaStart: function () {
        this._line = 0
      },
      areaEnd: function () {
        this._line = 0 / 0
      },
      lineStart: function () {
        this._point = 0
      },
      lineEnd: function () {
        ;((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
          (this._line = 1 - this._line))
      },
      point: function (e, t) {
        switch (((e *= 1), (t *= 1), this._point)) {
          case 0:
            ;((this._point = 1), this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t))
            break
          case 1:
            this._point = 2
          default:
            this._context.lineTo(e, t)
        }
      },
    }),
      n.d(
        t,
        {},
        {
          A: function (e) {
            return new s(e)
          },
        },
      ))
  },
  GTr4(e, t, n) {
    var s = n("Qstg")
    function i(e) {
      this._context = e
    }
    ;((i.prototype = {
      areaStart: s.A,
      areaEnd: s.A,
      lineStart: function () {
        this._point = 0
      },
      lineEnd: function () {
        this._point && this._context.closePath()
      },
      point: function (e, t) {
        ;((e *= 1),
          (t *= 1),
          this._point ? this._context.lineTo(e, t) : ((this._point = 1), this._context.moveTo(e, t)))
      },
    }),
      n.d(
        t,
        {},
        {
          A: function (e) {
            return new i(e)
          },
        },
      ))
  },
  tusw(e, t, n) {
    function s(e, t, n) {
      var s = e._x1 - e._x0,
        i = t - e._x1,
        a = (e._y1 - e._y0) / (s || (i < 0 && -0)),
        l = (n - e._y1) / (i || (s < 0 && -0))
      return (
        ((a < 0 ? -1 : 1) + (l < 0 ? -1 : 1)) *
          Math.min(Math.abs(a), Math.abs(l), 0.5 * Math.abs((a * i + l * s) / (s + i))) || 0
      )
    }
    function i(e, t) {
      var n = e._x1 - e._x0
      return n ? ((3 * (e._y1 - e._y0)) / n - t) / 2 : t
    }
    function a(e, t, n) {
      var s = e._x0,
        i = e._y0,
        a = e._x1,
        l = e._y1,
        r = (a - s) / 3
      e._context.bezierCurveTo(s + r, i + r * t, a - r, l - r * n, a, l)
    }
    function l(e) {
      this._context = e
    }
    function r(e) {
      this._context = new o(e)
    }
    function o(e) {
      this._context = e
    }
    ;((l.prototype = {
      areaStart: function () {
        this._line = 0
      },
      areaEnd: function () {
        this._line = 0 / 0
      },
      lineStart: function () {
        ;((this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = 0 / 0), (this._point = 0))
      },
      lineEnd: function () {
        switch (this._point) {
          case 2:
            this._context.lineTo(this._x1, this._y1)
            break
          case 3:
            a(this, this._t0, i(this, this._t0))
        }
        ;((this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
          (this._line = 1 - this._line))
      },
      point: function (e, t) {
        var n = 0 / 0
        if (((t *= 1), (e *= 1) !== this._x1 || t !== this._y1)) {
          switch (this._point) {
            case 0:
              ;((this._point = 1), this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t))
              break
            case 1:
              this._point = 2
              break
            case 2:
              ;((this._point = 3), a(this, i(this, (n = s(this, e, t))), n))
              break
            default:
              a(this, this._t0, (n = s(this, e, t)))
          }
          ;((this._x0 = this._x1), (this._x1 = e), (this._y0 = this._y1), (this._y1 = t), (this._t0 = n))
        }
      },
    }),
      ((r.prototype = Object.create(l.prototype)).point = function (e, t) {
        l.prototype.point.call(this, t, e)
      }),
      (o.prototype = {
        moveTo: function (e, t) {
          this._context.moveTo(t, e)
        },
        closePath: function () {
          this._context.closePath()
        },
        lineTo: function (e, t) {
          this._context.lineTo(t, e)
        },
        bezierCurveTo: function (e, t, n, s, i, a) {
          this._context.bezierCurveTo(t, e, s, n, a, i)
        },
      }),
      n.d(
        t,
        {},
        {
          G: function (e) {
            return new l(e)
          },
          N: function (e) {
            return new r(e)
          },
        },
      ))
  },
  tbbF(e, t, n) {
    function s(e) {
      this._context = e
    }
    function i(e) {
      var t,
        n,
        s = e.length - 1,
        i = Array(s),
        a = Array(s),
        l = Array(s)
      for (i[0] = 0, a[0] = 2, l[0] = e[0] + 2 * e[1], t = 1; t < s - 1; ++t)
        ((i[t] = 1), (a[t] = 4), (l[t] = 4 * e[t] + 2 * e[t + 1]))
      for (i[s - 1] = 2, a[s - 1] = 7, l[s - 1] = 8 * e[s - 1] + e[s], t = 1; t < s; ++t)
        ((n = i[t] / a[t - 1]), (a[t] -= n), (l[t] -= n * l[t - 1]))
      for (i[s - 1] = l[s - 1] / a[s - 1], t = s - 2; t >= 0; --t) i[t] = (l[t] - i[t + 1]) / a[t]
      for (a[s - 1] = (e[s] + i[s - 1]) / 2, t = 0; t < s - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1]
      return [i, a]
    }
    ;((s.prototype = {
      areaStart: function () {
        this._line = 0
      },
      areaEnd: function () {
        this._line = 0 / 0
      },
      lineStart: function () {
        ;((this._x = []), (this._y = []))
      },
      lineEnd: function () {
        var e = this._x,
          t = this._y,
          n = e.length
        if (n)
          if ((this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), 2 === n))
            this._context.lineTo(e[1], t[1])
          else
            for (var s = i(e), a = i(t), l = 0, r = 1; r < n; ++l, ++r)
              this._context.bezierCurveTo(s[0][l], a[0][l], s[1][l], a[1][l], e[r], t[r])
        ;((this._line || (0 !== this._line && 1 === n)) && this._context.closePath(),
          (this._line = 1 - this._line),
          (this._x = this._y = null))
      },
      point: function (e, t) {
        ;(this._x.push(+e), this._y.push(+t))
      },
    }),
      n.d(
        t,
        {},
        {
          A: function (e) {
            return new s(e)
          },
        },
      ))
  },
  MTEf(e, t, n) {
    function s(e, t) {
      ;((this._context = e), (this._t = t))
    }
    ;((s.prototype = {
      areaStart: function () {
        this._line = 0
      },
      areaEnd: function () {
        this._line = 0 / 0
      },
      lineStart: function () {
        ;((this._x = this._y = 0 / 0), (this._point = 0))
      },
      lineEnd: function () {
        ;(0 < this._t && this._t < 1 && 2 === this._point && this._context.lineTo(this._x, this._y),
          (this._line || (0 !== this._line && 1 === this._point)) && this._context.closePath(),
          this._line >= 0 && ((this._t = 1 - this._t), (this._line = 1 - this._line)))
      },
      point: function (e, t) {
        switch (((e *= 1), (t *= 1), this._point)) {
          case 0:
            ;((this._point = 1), this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t))
            break
          case 1:
            this._point = 2
          default:
            if (this._t <= 0) (this._context.lineTo(this._x, t), this._context.lineTo(e, t))
            else {
              var n = this._x * (1 - this._t) + e * this._t
              ;(this._context.lineTo(n, this._y), this._context.lineTo(n, t))
            }
        }
        ;((this._x = e), (this._y = t))
      },
    }),
      n.d(
        t,
        {},
        {
          Ay: function (e) {
            return new s(e, 0.5)
          },
          Ko: function (e) {
            return new s(e, 0)
          },
          Ps: function (e) {
            return new s(e, 1)
          },
        },
      ))
  },
  dQbG(e, t, n) {
    var s = n("Db1a"),
      i = n("YAwX"),
      a = n("DZhG"),
      l = n("Rjuc"),
      r = n("lCw0")
    n.d(
      t,
      {},
      {
        A: function (e, t) {
          var n = (0, i.A)(!0),
            o = null,
            u = a.A,
            c = null,
            d = (0, l.i)(m)
          function m(i) {
            var a,
              l,
              r,
              m = (i = (0, s.A)(i)).length,
              g = !1
            for (null == o && (c = u((r = d()))), a = 0; a <= m; ++a)
              (!(a < m && n((l = i[a]), a, i)) === g && ((g = !g) ? c.lineStart() : c.lineEnd()),
                g && c.point(+e(l, a, i), +t(l, a, i)))
            if (r) return ((c = null), r + "" || null)
          }
          return (
            (e = "function" == typeof e ? e : void 0 === e ? r.x : (0, i.A)(e)),
            (t = "function" == typeof t ? t : void 0 === t ? r.y : (0, i.A)(t)),
            (m.x = function (t) {
              return arguments.length ? ((e = "function" == typeof t ? t : (0, i.A)(+t)), m) : e
            }),
            (m.y = function (e) {
              return arguments.length ? ((t = "function" == typeof e ? e : (0, i.A)(+e)), m) : t
            }),
            (m.defined = function (e) {
              return arguments.length ? ((n = "function" == typeof e ? e : (0, i.A)(!!e)), m) : n
            }),
            (m.curve = function (e) {
              return arguments.length ? ((u = e), null != o && (c = u(o)), m) : u
            }),
            (m.context = function (e) {
              return arguments.length ? (null == e ? (o = c = null) : (c = u((o = e))), m) : o
            }),
            m
          )
        },
      },
    )
  },
  Qstg(e, t, n) {
    n.d(t, {}, { A: function () {} })
  },
  IHxH(e, t, n) {
    var s = n("Oves")
    n.d(
      t,
      {},
      {
        A: function (e, t) {
          if ((i = e.length) > 0) {
            for (var n, i, a, l = 0, r = e[0].length; l < r; ++l) {
              for (a = n = 0; n < i; ++n) a += e[n][l][1] || 0
              if (a) for (n = 0; n < i; ++n) e[n][l][1] /= a
            }
            ;(0, s.A)(e, t)
          }
        },
      },
    )
  },
  Oves(e, t, n) {
    n.d(
      t,
      {},
      {
        A: function (e, t) {
          if ((i = e.length) > 1)
            for (var n, s, i, a = 1, l = e[t[0]], r = l.length; a < i; ++a)
              for (s = l, l = e[t[a]], n = 0; n < r; ++n) l[n][1] += l[n][0] = isNaN(s[n][1]) ? s[n][0] : s[n][1]
        },
      },
    )
  },
  jCc0(e, t, n) {
    n.d(
      t,
      {},
      {
        A: function (e) {
          for (var t = e.length, n = Array(t); --t >= 0;) n[t] = t
          return n
        },
      },
    )
  },
  Rjuc(e, t, n) {
    n.d(t, { i: () => o })
    let s = Math.PI,
      i = 2 * s,
      a = i - 1e-6
    function l(e) {
      this._ += e[0]
      for (let t = 1, n = e.length; t < n; ++t) this._ += arguments[t] + e[t]
    }
    class r {
      constructor(e) {
        ;((this._x0 = this._y0 = this._x1 = this._y1 = null),
          (this._ = ""),
          (this._append =
            null == e
              ? l
              : (function (e) {
                  let t = Math.floor(e)
                  if (!(t >= 0)) throw Error(`invalid digits: ${e}`)
                  if (t > 15) return l
                  let n = 10 ** t
                  return function (e) {
                    this._ += e[0]
                    for (let t = 1, s = e.length; t < s; ++t) this._ += Math.round(arguments[t] * n) / n + e[t]
                  }
                })(e)))
      }
      moveTo(e, t) {
        this._append`M${(this._x0 = this._x1 = +e)},${(this._y0 = this._y1 = +t)}`
      }
      closePath() {
        null !== this._x1 && ((this._x1 = this._x0), (this._y1 = this._y0), this._append`Z`)
      }
      lineTo(e, t) {
        this._append`L${(this._x1 = +e)},${(this._y1 = +t)}`
      }
      quadraticCurveTo(e, t, n, s) {
        this._append`Q${+e},${+t},${(this._x1 = +n)},${(this._y1 = +s)}`
      }
      bezierCurveTo(e, t, n, s, i, a) {
        this._append`C${+e},${+t},${+n},${+s},${(this._x1 = +i)},${(this._y1 = +a)}`
      }
      arcTo(e, t, n, i, a) {
        if (((e *= 1), (t *= 1), (n *= 1), (i *= 1), (a *= 1) < 0)) throw Error(`negative radius: ${a}`)
        let l = this._x1,
          r = this._y1,
          o = n - e,
          u = i - t,
          c = l - e,
          d = r - t,
          m = c * c + d * d
        if (null === this._x1) this._append`M${(this._x1 = e)},${(this._y1 = t)}`
        else if (m > 1e-6)
          if (Math.abs(d * o - u * c) > 1e-6 && a) {
            let g = n - l,
              h = i - r,
              f = o * o + u * u,
              p = Math.sqrt(f),
              x = Math.sqrt(m),
              y = a * Math.tan((s - Math.acos((f + m - (g * g + h * h)) / (2 * p * x))) / 2),
              b = y / x,
              _ = y / p
            ;(Math.abs(b - 1) > 1e-6 && this._append`L${e + b * c},${t + b * d}`,
              this._append`A${a},${a},0,0,${+(d * g > c * h)},${(this._x1 = e + _ * o)},${(this._y1 = t + _ * u)}`)
          } else this._append`L${(this._x1 = e)},${(this._y1 = t)}`
      }
      arc(e, t, n, l, r, o) {
        if (((e *= 1), (t *= 1), (n *= 1), (o = !!o), n < 0)) throw Error(`negative radius: ${n}`)
        let u = n * Math.cos(l),
          c = n * Math.sin(l),
          d = e + u,
          m = t + c,
          g = 1 ^ o,
          h = o ? l - r : r - l
        ;(null === this._x1
          ? this._append`M${d},${m}`
          : (Math.abs(this._x1 - d) > 1e-6 || Math.abs(this._y1 - m) > 1e-6) && this._append`L${d},${m}`,
          n &&
            (h < 0 && (h = (h % i) + i),
            h > a
              ? this
                  ._append`A${n},${n},0,1,${g},${e - u},${t - c}A${n},${n},0,1,${g},${(this._x1 = d)},${(this._y1 = m)}`
              : h > 1e-6 &&
                this
                  ._append`A${n},${n},0,${+(h >= s)},${g},${(this._x1 = e + n * Math.cos(r))},${(this._y1 = t + n * Math.sin(r))}`))
      }
      rect(e, t, n, s) {
        this._append`M${(this._x0 = this._x1 = +e)},${(this._y0 = this._y1 = +t)}h${(n *= 1)}v${+s}h${-n}Z`
      }
      toString() {
        return this._
      }
    }
    function o(e) {
      let t = 3
      return (
        (e.digits = function (n) {
          if (!arguments.length) return t
          if (null == n) t = null
          else {
            let e = Math.floor(n)
            if (!(e >= 0)) throw RangeError(`invalid digits: ${n}`)
            t = e
          }
          return e
        }),
        () => new r(t)
      )
    }
    r.prototype
  },
  lCw0(e, t, n) {
    n.d(
      t,
      {},
      {
        x: function (e) {
          return e[0]
        },
        y: function (e) {
          return e[1]
        },
      },
    )
  },
  IJX4(e, t, n) {
    var s = n("Db1a"),
      i = n("YAwX"),
      a = n("Oves"),
      l = n("jCc0")
    function r(e, t) {
      return e[t]
    }
    function o(e) {
      let t = []
      return ((t.key = e), t)
    }
    n.d(
      t,
      {},
      {
        A: function () {
          var e = (0, i.A)([]),
            t = l.A,
            n = a.A,
            u = r
          function c(i) {
            var a,
              l,
              r = Array.from(e.apply(this, arguments), o),
              c = r.length,
              d = -1
            for (let e of i) for (a = 0, ++d; a < c; ++a) (r[a][d] = [0, +u(e, r[a].key, d, i)]).data = e
            for (a = 0, l = (0, s.A)(t(r)); a < c; ++a) r[l[a]].index = a
            return (n(r, l), r)
          }
          return (
            (c.keys = function (t) {
              return arguments.length ? ((e = "function" == typeof t ? t : (0, i.A)(Array.from(t))), c) : e
            }),
            (c.value = function (e) {
              return arguments.length ? ((u = "function" == typeof e ? e : (0, i.A)(+e)), c) : u
            }),
            (c.order = function (e) {
              return arguments.length
                ? ((t = null == e ? l.A : "function" == typeof e ? e : (0, i.A)(Array.from(e))), c)
                : t
            }),
            (c.offset = function (e) {
              return arguments.length ? ((n = null == e ? a.A : e), c) : n
            }),
            c
          )
        },
      },
    )
  },
}
//# sourceMappingURL=709474.2f52f02195.js.map
