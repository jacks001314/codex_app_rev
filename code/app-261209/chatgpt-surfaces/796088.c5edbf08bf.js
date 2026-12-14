/**
 * @license React
 * use-sync-external-store-shim.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

/**
 * @license React
 * use-sync-external-store-shim/with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
export const __rspack_esm_ids = [796088]
export const __webpack_modules__ = {
  fsM1(e, t, n) {
    n.d(t, { yP: () => ec, LP: () => es })
    var a = n("AApV"),
      i = n("on57"),
      o = n("XAag"),
      r = n("Yaqg"),
      l = n("eYl0"),
      s = n("Py75L"),
      c = n("Uwnb"),
      d = n("UF79"),
      u = n("CYaK"),
      p = n("pQlJ"),
      m = n("r9xd"),
      g = n("eIJP"),
      f = ["option"],
      h = m.M
    function v(e) {
      var t = e.option,
        n = (function (e, t) {
          if (null == e) return {}
          var n,
            a,
            i = (function (e, t) {
              if (null == e) return {}
              var n = {}
              for (var a in e)
                if ({}.hasOwnProperty.call(e, a)) {
                  if (-1 !== t.indexOf(a)) continue
                  n[a] = e[a]
                }
              return n
            })(e, t)
          if (Object.getOwnPropertySymbols) {
            var o = Object.getOwnPropertySymbols(e)
            for (a = 0; a < o.length; a++)
              ((n = o[a]), -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]))
          }
          return i
        })(e, f)
      return a.createElement(g.y, {
        option: t,
        DefaultShape: h,
        shapeProps: n,
        activeClassName: "recharts-active-bar",
        inActiveClassName: "recharts-inactive-bar",
      })
    }
    var b = function (e) {
        var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0
        return (n, a) => {
          if ((0, s.Et)(e)) return e
          var i = (0, s.Et)(n) || (0, s.uy)(n)
          return i
            ? e(n, a)
            : (i ||
                (0, p.A)(
                  !1,
                  "minPointSize callback function received a value with type of ".concat(
                    typeof n,
                    ". Currently only numbers or null/undefined are supported.",
                  ),
                ),
              t)
        }
      },
      y = n("GV1F"),
      x = n("vqql"),
      A = n("FAhN"),
      I = n("v3uy"),
      C = n("BNe6"),
      O = n("ASo1"),
      k = n("SDcp"),
      w = n("YSrJ"),
      _ = n("T2rh"),
      S = n("utRE"),
      N = n("bfTv"),
      E = n("mUEJ"),
      j = n("zooD"),
      M = n("AyPk"),
      T = n("cmPc"),
      P = n("FUQo"),
      R = n("tYHS"),
      D = n("DKTj"),
      L = n("x2PW"),
      U = n("tsMC"),
      z = n("U6nZ"),
      F = ["onMouseEnter", "onMouseLeave", "onClick"],
      B = ["value", "background", "tooltipPosition"],
      q = ["id"],
      G = ["onMouseEnter", "onClick", "onMouseLeave"]
    function V(e, t) {
      return (
        (function (e) {
          if (Array.isArray(e)) return e
        })(e) ||
        (function (e, t) {
          var n = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"]
          if (null != n) {
            var a,
              i,
              o,
              r,
              l = [],
              s = !0,
              c = !1
            try {
              if (((o = (n = n.call(e)).next), 0 === t)) {
                if (Object(n) !== n) return
                s = !1
              } else for (; !(s = (a = o.call(n)).done) && (l.push(a.value), l.length !== t); s = !0);
            } catch (e) {
              ;((c = !0), (i = e))
            } finally {
              try {
                if (!s && null != n.return && ((r = n.return()), Object(r) !== r)) return
              } finally {
                if (c) throw i
              }
            }
            return l
          }
        })(e, t) ||
        (function (e, t) {
          if (e) {
            if ("string" == typeof e) return W(e, t)
            var n = {}.toString.call(e).slice(8, -1)
            return (
              "Object" === n && e.constructor && (n = e.constructor.name),
              "Map" === n || "Set" === n
                ? Array.from(e)
                : "Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                  ? W(e, t)
                  : void 0
            )
          }
        })(e, t) ||
        (function () {
          throw TypeError(
            "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
          )
        })()
      )
    }
    function W(e, t) {
      ;(null == t || t > e.length) && (t = e.length)
      for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n]
      return a
    }
    function K() {
      return (K = Object.assign
        ? Object.assign.bind()
        : function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = arguments[t]
              for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
            }
            return e
          }).apply(null, arguments)
    }
    function Y(e, t) {
      var n = Object.keys(e)
      if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e)
        ;(t &&
          (a = a.filter(function (t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
          })),
          n.push.apply(n, a))
      }
      return n
    }
    function H(e) {
      for (var t = 1; t < arguments.length; t++) {
        var n = null != arguments[t] ? arguments[t] : {}
        t % 2
          ? Y(Object(n), !0).forEach(function (t) {
              var a, i, o
              ;((a = e),
                (i = t),
                (o = n[t]),
                (i = (function (e) {
                  var t = (function (e, t) {
                    if ("object" != typeof e || !e) return e
                    var n = e[Symbol.toPrimitive]
                    if (void 0 !== n) {
                      var a = n.call(e, t || "default")
                      if ("object" != typeof a) return a
                      throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                  })(e, "string")
                  return "symbol" == typeof t ? t : t + ""
                })(i)) in a
                  ? Object.defineProperty(a, i, { value: o, enumerable: !0, configurable: !0, writable: !0 })
                  : (a[i] = o))
            })
          : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
            : Y(Object(n)).forEach(function (t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
              })
      }
      return e
    }
    function X(e, t) {
      if (null == e) return {}
      var n,
        a,
        i = (function (e, t) {
          if (null == e) return {}
          var n = {}
          for (var a in e)
            if ({}.hasOwnProperty.call(e, a)) {
              if (-1 !== t.indexOf(a)) continue
              n[a] = e[a]
            }
          return n
        })(e, t)
      if (Object.getOwnPropertySymbols) {
        var o = Object.getOwnPropertySymbols(e)
        for (a = 0; a < o.length; a++)
          ((n = o[a]), -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]))
      }
      return i
    }
    var Z = a.memo((e) => {
      var t = e.dataKey,
        n = e.stroke,
        i = e.strokeWidth,
        o = e.fill,
        r = e.name,
        l = e.hide,
        c = e.unit,
        u = e.formatter,
        p = e.tooltipType,
        m = e.id,
        g = {
          dataDefinedOnItem: void 0,
          getPosition: s.lQ,
          settings: {
            stroke: n,
            strokeWidth: i,
            fill: o,
            dataKey: t,
            nameKey: void 0,
            name: (0, d.uM)(r, t),
            hide: l,
            type: p,
            color: o,
            unit: c,
            formatter: u,
            graphicalItemId: m,
          },
        }
      return a.createElement(x.r, { tooltipEntrySettings: g })
    })
    function Q(e) {
      var t,
        n = (0, k.G)(_.A2),
        i = e.data,
        o = e.dataKey,
        r = e.background,
        l = e.allOtherBarProps,
        s = l.onMouseEnter,
        c = l.onMouseLeave,
        d = l.onClick,
        p = X(l, F),
        m = (0, y.Cj)(s, o, l.id),
        g = (0, y.Pg)(c),
        f = (0, y.Ub)(d, o, l.id)
      if (!r || null == i) return null
      var h = (0, M.ic)(r)
      return a.createElement(
        R.g,
        {
          zIndex:
            ((t = D.I.barBackground),
            r && "object" == typeof r && "zIndex" in r && "number" == typeof r.zIndex && (0, L.H)(r.zIndex)
              ? r.zIndex
              : t),
        },
        i.map((e, t) => {
          e.value
          var i = e.background,
            l = (e.tooltipPosition, X(e, B))
          if (!i) return null
          var s = m(e, e.originalDataIndex),
            c = g(e, e.originalDataIndex),
            d = f(e, e.originalDataIndex),
            b = H(
              H(
                H(H(H({ option: r, isActive: String(e.originalDataIndex) === n }, l), {}, { fill: "#eee" }, i), h),
                (0, u.XC)(p, e, t),
              ),
              {},
              {
                onMouseEnter: s,
                onMouseLeave: c,
                onClick: d,
                dataKey: o,
                index: t,
                className: "recharts-bar-background-rectangle",
              },
            )
          return a.createElement(v, K({ key: "background-bar-".concat(t) }, b))
        }),
      )
    }
    function J(e) {
      var t = e.showLabels,
        n = e.children,
        i = e.rects,
        o =
          null == i
            ? void 0
            : i.map((e) => {
                var t = { x: e.x, y: e.y, width: e.width, lowerWidth: e.width, upperWidth: e.width, height: e.height }
                return H(
                  H({}, t),
                  {},
                  { value: e.value, payload: e.payload, parentViewBox: e.parentViewBox, viewBox: t, fill: e.fill },
                )
              })
      return a.createElement(l.h8, { value: t ? o : void 0 }, n)
    }
    function $(e) {
      var t,
        n = e.shape,
        i = e.activeBar,
        o = e.baseProps,
        r = e.entry,
        l = e.index,
        s = e.dataKey,
        c = (0, k.G)(_.A2),
        d = (0, k.G)(_.Xb),
        u = i && String(r.originalDataIndex) === c && (null == d || s === d),
        p = V((0, a.useState)(!1), 2),
        m = p[0],
        g = p[1],
        f = V((0, a.useState)(!1), 2),
        h = f[0],
        b = f[1]
      ;(0, a.useEffect)(() => {
        var e
        return (
          u
            ? (g(!0),
              (e = requestAnimationFrame(() => {
                b(!0)
              })))
            : b(!1),
          () => {
            cancelAnimationFrame(e)
          }
        )
      }, [u])
      var y = (0, a.useCallback)(() => {
          u || g(!1)
        }, [u]),
        x = u && h,
        A = u || m
      t = u ? (!0 === i ? n : i) : n
      var I = a.createElement(
        v,
        K({}, o, { name: String(o.name) }, r, {
          isActive: x,
          option: t,
          index: l,
          dataKey: s,
          animationElapsedTime: e.animationElapsedTime,
          isAnimating: e.isAnimating,
          isEntrance: e.isEntrance,
          onTransitionEnd: y,
        }),
      )
      return A
        ? a.createElement(R.g, { zIndex: D.I.activeBar }, a.createElement(z.RW, { index: r.originalDataIndex }, I))
        : I
    }
    function ee(e) {
      var t = e.shape,
        n = e.baseProps,
        i = e.entry,
        o = e.index,
        r = e.dataKey
      return a.createElement(
        v,
        K({}, n, { name: String(n.name) }, i, {
          isActive: !1,
          option: t,
          index: o,
          dataKey: r,
          animationElapsedTime: e.animationElapsedTime,
          isAnimating: e.isAnimating,
          isEntrance: e.isEntrance,
        }),
      )
    }
    function et(e) {
      var t,
        n = e.data,
        i = e.props,
        o = e.animationElapsedTime,
        r = e.isAnimating,
        l = e.isEntrance,
        s = null != (t = (0, M.uZ)(i)) ? t : {},
        c = s.id,
        d = X(s, q),
        p = i.shape,
        m = i.dataKey,
        g = i.activeBar,
        f = i.onMouseEnter,
        h = i.onClick,
        v = i.onMouseLeave,
        b = X(i, G),
        x = (0, y.Cj)(f, m, c),
        A = (0, y.Pg)(v),
        I = (0, y.Ub)(h, m, c)
      return n
        ? a.createElement(
            a.Fragment,
            null,
            n.map((e, t) =>
              a.createElement(
                z.RW,
                K(
                  {
                    index: e.originalDataIndex,
                    key: "rectangle-"
                      .concat(null == e ? void 0 : e.x, "-")
                      .concat(null == e ? void 0 : e.y, "-")
                      .concat(null == e ? void 0 : e.value, "-")
                      .concat(t),
                    className: "recharts-bar-rectangle",
                  },
                  (0, u.XC)(b, e, t),
                  {
                    onMouseEnter: x(e, e.originalDataIndex),
                    onMouseLeave: A(e, e.originalDataIndex),
                    onClick: I(e, e.originalDataIndex),
                  },
                ),
                g
                  ? a.createElement($, {
                      shape: p,
                      activeBar: g,
                      baseProps: d,
                      entry: e,
                      index: t,
                      dataKey: m,
                      animationElapsedTime: o,
                      isAnimating: r,
                      isEntrance: l,
                    })
                  : a.createElement(ee, {
                      shape: p,
                      baseProps: d,
                      entry: e,
                      index: t,
                      dataKey: m,
                      animationElapsedTime: o,
                      isAnimating: r,
                      isEntrance: l,
                    }),
              ),
            ),
          )
        : null
    }
    function en(e) {
      var t = e.props,
        n = e.previousRectanglesRef,
        i = t.data,
        r = t.isAnimationActive,
        s = t.animationBegin,
        c = t.animationDuration,
        d = t.animationEasing,
        u = t.animationInterpolateFn,
        p = t.layout,
        m = (0, T.I)(t.onAnimationStart, t.onAnimationEnd),
        g = m.isAnimating,
        f = m.handleAnimationStart,
        h = m.handleAnimationEnd
      return a.createElement(
        J,
        { showLabels: !g, rects: i },
        a.createElement(
          T.U,
          {
            animationInput: i,
            animationIdPrefix: "recharts-bar-",
            items: i,
            previousItemsRef: n,
            isAnimationActive: r,
            animationBegin: s,
            animationDuration: c,
            animationEasing: d,
            onAnimationStart: f,
            onAnimationEnd: h,
            animationInterpolateFn: u,
            animationMatchBy: t.animationMatchBy,
            layout: p,
          },
          (e, n, i) =>
            a.createElement(
              o.W,
              null,
              a.createElement(et, {
                props: t,
                data: e,
                animationElapsedTime: n,
                isAnimating: g || n < 1,
                isEntrance: i,
              }),
            ),
        ),
        a.createElement(l.qY, { label: t.label }),
        t.children,
      )
    }
    function ea(e) {
      var t = (0, a.useRef)(null)
      return a.createElement(en, { previousRectanglesRef: t, props: e })
    }
    var ei = (e, t) => {
      var n = Array.isArray(e.value) ? e.value[1] : e.value
      return { x: e.x, y: e.y, value: n, errorVal: (0, d.kr)(e, t) }
    }
    class eo extends a.PureComponent {
      render() {
        var e = this.props,
          t = e.hide,
          n = e.data,
          r = e.dataKey,
          l = e.className,
          s = e.xAxisId,
          c = e.yAxisId,
          d = e.needClip,
          u = e.background,
          p = e.id
        if (t || null == n) return null
        var m = (0, i.$)("recharts-bar", l)
        return a.createElement(
          o.W,
          { className: m, id: p },
          d && a.createElement("defs", null, a.createElement(I.Q, { clipPathId: p, xAxisId: s, yAxisId: c })),
          a.createElement(
            o.W,
            { className: "recharts-bar-rectangles", clipPath: d ? "url(#clipPath-".concat(p, ")") : void 0 },
            a.createElement(Q, { data: n, dataKey: r, background: u, allOtherBarProps: this.props }),
            a.createElement(ea, this.props),
          ),
        )
      }
    }
    var er = {
      activeBar: !1,
      animationBegin: 0,
      animationDuration: 400,
      animationEasing: "ease",
      animationInterpolateFn: (e, t, n) =>
        null == e
          ? []
          : 1 === t
            ? e.flatMap((e) => ("removed" === e.status ? [] : [e.next]))
            : e.flatMap((e) => {
                if ("removed" === e.status)
                  return "horizontal" === n
                    ? [
                        H(
                          H({}, e.prev),
                          {},
                          {
                            height: (0, s.GW)(e.prev.height, 0, t),
                            y: (0, s.GW)(e.prev.y, e.prev.y + e.prev.height, t),
                          },
                        ),
                      ]
                    : [H(H({}, e.prev), {}, { width: (0, s.GW)(e.prev.width, 0, t) })]
                if ("matched" === e.status)
                  return [
                    H(
                      H({}, e.next),
                      {},
                      {
                        x: (0, s.GW)(e.prev.x, e.next.x, t),
                        y: (0, s.GW)(e.prev.y, e.next.y, t),
                        width: (0, s.GW)(e.prev.width, e.next.width, t),
                        height: (0, s.GW)(e.prev.height, e.next.height, t),
                      },
                    ),
                  ]
                var a = e.next
                return "horizontal" === n
                  ? [H(H({}, a), {}, { height: (0, s.GW)(0, a.height, t), y: (0, s.GW)(a.stackedBarStart, a.y, t) })]
                  : [H(H({}, a), {}, { width: (0, s.GW)(0, a.width, t), x: (0, s.GW)(a.stackedBarStart, a.x, t) })]
              }),
      animationMatchBy: P.Um,
      background: !1,
      hide: !1,
      isAnimationActive: "auto",
      label: !1,
      legendType: "rect",
      minPointSize: 0,
      shape: h,
      xAxisId: 0,
      yAxisId: 0,
      zIndex: D.I.bar,
    }
    function el(e) {
      var t,
        n = e.xAxisId,
        i = e.yAxisId,
        o = e.hide,
        l = e.legendType,
        s = e.minPointSize,
        d = e.activeBar,
        u = e.animationBegin,
        p = e.animationDuration,
        m = e.animationEasing,
        g = e.isAnimationActive,
        f = (0, I.l)(n, i).needClip,
        h = (0, C.WX)(),
        v = (0, w.r)(),
        b = (0, c.aS)(e.children, r.f),
        y = (0, k.G)((t) => (0, O.OS)(t, e.id, v, b))
      if ("vertical" !== h && "horizontal" !== h) return null
      var x = null == y ? void 0 : y[0]
      return (
        (t = null == x || null == x.height || null == x.width ? 0 : "vertical" === h ? x.height / 2 : x.width / 2),
        a.createElement(
          A.zk,
          { xAxisId: n, yAxisId: i, data: y, dataPointFormatter: ei, errorBarOffset: t },
          a.createElement(
            eo,
            K({}, e, {
              layout: h,
              needClip: f,
              data: y,
              xAxisId: n,
              yAxisId: i,
              hide: o,
              legendType: l,
              minPointSize: s,
              activeBar: d,
              animationBegin: u,
              animationDuration: p,
              animationEasing: m,
              isAnimationActive: g,
            }),
          ),
        )
      )
    }
    function es(e) {
      var t = e.layout,
        n = e.barSettings,
        a = n.dataKey,
        i = n.minPointSize,
        o = n.hasCustomShape,
        r = e.pos,
        l = e.bandSize,
        c = e.xAxis,
        u = e.yAxis,
        p = e.xAxisTicks,
        m = e.yAxisTicks,
        g = e.stackedData,
        f = e.displayedData,
        h = e.offset,
        v = e.cells,
        y = e.parentViewBox,
        x = e.dataStartIndex,
        A = "horizontal" === t ? u : c,
        I = g ? A.scale.domain() : null,
        C = (0, d.DW)({ numericAxis: A }),
        O = A.scale.map(C)
      return f
        .map((e, n) => {
          if (g) {
            var f = g[n + x]
            if (null == f) return null
            k = (0, d._f)(f, I)
          } else Array.isArray((k = (0, d.kr)(e, a))) || (k = [C, k])
          var A = b(i, 0)(k[1], n)
          if ("horizontal" === t) {
            var k,
              w,
              _,
              S,
              N,
              E,
              j,
              M = u.scale.map(k[0]),
              T = u.scale.map(k[1])
            if (null == M || null == T) return null
            ;((w = (0, d.y2)({ axis: c, ticks: p, bandSize: l, offset: r.offset, entry: e, index: n })),
              (_ = null != (j = null != T ? T : M) ? j : void 0),
              (S = r.size))
            var P = M - T
            if (
              ((N = (0, s.M8)(P) ? 0 : P),
              (E = { x: w, y: h.top, width: S, height: h.height }),
              Math.abs(A) > 0 && Math.abs(N) < Math.abs(A))
            ) {
              var R = (0, s.sA)(N || A) * (Math.abs(A) - Math.abs(N))
              ;((_ -= R), (N += R))
            }
          } else {
            var D = c.scale.map(k[0]),
              L = c.scale.map(k[1])
            if (null == D || null == L) return null
            if (
              ((w = D),
              (_ = (0, d.y2)({ axis: u, ticks: m, bandSize: l, offset: r.offset, entry: e, index: n })),
              (S = L - D),
              (N = r.size),
              (E = { x: h.left, y: _, width: h.width, height: N }),
              Math.abs(A) > 0 && Math.abs(S) < Math.abs(A))
            ) {
              var U = (0, s.sA)(S || A) * (Math.abs(A) - Math.abs(S))
              S += U
            }
          }
          return null != w && null != _ && null != S && null != N && (o || (0 !== S && 0 !== N))
            ? H(
                H({}, e),
                {},
                {
                  stackedBarStart: O,
                  x: w,
                  y: _,
                  width: S,
                  height: N,
                  value: g ? k : k[1],
                  payload: e,
                  background: E,
                  tooltipPosition: { x: w + S / 2, y: _ + N / 2 },
                  parentViewBox: y,
                  originalDataIndex: n,
                },
                v && v[n] && v[n].props,
              )
            : null
        })
        .filter(Boolean)
    }
    var ec = a.memo(function (e) {
      var t = (0, N.e)(e, er),
        n = (0, z.Jy)(t.stackId),
        i = (0, w.r)()
      return a.createElement(E.x, { id: t.id, type: "bar" }, (e) => {
        var o, r, l, s
        return a.createElement(
          a.Fragment,
          null,
          a.createElement(S.A, {
            legendPayload:
              ((o = t.dataKey),
              (r = t.name),
              (l = t.fill),
              (s = t.legendType),
              [{ inactive: t.hide, dataKey: o, type: s, color: l, value: (0, d.uM)(r, o), payload: t }]),
          }),
          a.createElement(Z, {
            dataKey: t.dataKey,
            stroke: t.stroke,
            strokeWidth: t.strokeWidth,
            fill: t.fill,
            name: t.name,
            hide: t.hide,
            unit: t.unit,
            formatter: t.formatter,
            tooltipType: t.tooltipType,
            id: e,
          }),
          a.createElement(j.p, {
            type: "bar",
            id: e,
            data: void 0,
            xAxisId: t.xAxisId,
            yAxisId: t.yAxisId,
            zAxisId: 0,
            dataKey: t.dataKey,
            stackId: n,
            hide: t.hide,
            barSize: t.barSize,
            minPointSize: t.minPointSize,
            maxBarSize: t.maxBarSize,
            isPanorama: i,
            hasCustomShape: null != t.shape && t.shape !== h,
          }),
          a.createElement(R.g, { zIndex: t.zIndex }, a.createElement(el, K({}, t, { id: e }))),
        )
      })
    }, U.P)
    ec.displayName = "Bar"
  },
  U6nZ(e, t, n) {
    n.d(t, { A_: () => S, RW: () => w, Jy: () => C })
    var a = n("AApV"),
      i = n("UF79"),
      o = n("wphl"),
      r = n("bfTv"),
      l = n("SDcp"),
      s = n("eQWv"),
      c = n("cBlm"),
      d = n("ASo1"),
      u = (e, t) => t,
      p = (e, t, n) => n,
      m = (0, s.Mz)([u, c.ld, p], (e, t, n) =>
        t
          .filter((e) => "bar" === e.type)
          .filter((t) => t.stackId === e)
          .filter((e) => e.isPanorama === n)
          .filter((e) => !e.hide),
      ),
      g = (0, s.Mz)([m], (e) => e.map((e) => e.id)),
      f = (0, s.Mz)([(e) => e, u, p], (e, t, n) => {
        var a = g(e, t, n),
          i = []
        return (
          a.forEach((t) => {
            var a = (0, d.OS)(e, t, n, void 0)
            null == a ||
              a.forEach((e) => {
                var t = e.originalDataIndex
                i[t] = ((e, t) => {
                  if (!e) return t
                  if (!t) return e
                  var n = Math.min(e.x, e.x + e.width, t.x, t.x + t.width),
                    a = Math.min(e.y, e.y + e.height, t.y, t.y + t.height)
                  return {
                    x: n,
                    y: a,
                    width: Math.max(e.x, e.x + e.width, t.x, t.x + t.width) - n,
                    height: Math.max(e.y, e.y + e.height, t.y, t.y + t.height) - a,
                  }
                })(i[t], e)
              })
          }),
          i
        )
      }),
      h = n("YSrJ"),
      v = n("XAag"),
      b = n("r9xd"),
      y = n("tsMC"),
      x = ["index"]
    function A() {
      return (A = Object.assign
        ? Object.assign.bind()
        : function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = arguments[t]
              for (var a in n) ({}).hasOwnProperty.call(n, a) && (e[a] = n[a])
            }
            return e
          }).apply(null, arguments)
    }
    var I = (0, a.createContext)(void 0),
      C = (e) => {
        var t = (0, a.useContext)(I)
        return null != t ? t.stackId : null != e ? (0, i.$8)(e) : void 0
      },
      O = { radius: 0 },
      k = (e, t) => "recharts-bar-stack-clip-path-".concat(e, "-").concat(t),
      w = (e) => {
        var t = e.index,
          n = (function (e, t) {
            if (null == e) return {}
            var n,
              a,
              i = (function (e, t) {
                if (null == e) return {}
                var n = {}
                for (var a in e)
                  if ({}.hasOwnProperty.call(e, a)) {
                    if (-1 !== t.indexOf(a)) continue
                    n[a] = e[a]
                  }
                return n
              })(e, t)
            if (Object.getOwnPropertySymbols) {
              var o = Object.getOwnPropertySymbols(e)
              for (a = 0; a < o.length; a++)
                ((n = o[a]), -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]))
            }
            return i
          })(e, x),
          i = ((e) => {
            var t = (0, a.useContext)(I)
            if (null != t) {
              var n = t.stackId
              return "url(#".concat(k(n, e), ")")
            }
          })(t)
        return a.createElement(v.W, A({ className: "recharts-bar-stack-layer", clipPath: i }, n))
      },
      _ = (e) => {
        var t = e.stackId,
          n = e.radius,
          i = (0, h.r)(),
          o = (0, l.G)((e) => f(e, t, i))
        return null == o || 0 === o.length
          ? null
          : a.createElement(
              "defs",
              null,
              o.map((e, i) => {
                if (null == e) return null
                var o = k(t, i)
                return a.createElement(
                  "clipPath",
                  { key: o, id: o },
                  a.createElement(b.M, {
                    isAnimationActive: !1,
                    isUpdateAnimationActive: !1,
                    x: e.x,
                    y: e.y,
                    width: e.width,
                    height: e.height,
                    radius: n,
                  }),
                )
              }),
            )
      },
      S = a.memo((e) => {
        var t = (0, o.Y)("recharts-bar-stack", (0, i.$8)(e.stackId)),
          n = (0, r.e)(e, O),
          l = n.children,
          s = n.radius,
          c = (0, a.useMemo)(() => ({ stackId: t, radius: s }), [t, s])
        return a.createElement(I.Provider, { value: c }, a.createElement(_, { stackId: t, radius: s }), l)
      }, y.P)
  },
  iwfv(e, t, n) {
    var a = n("AApV"),
      i = n("FXRT"),
      o = n("LOmI"),
      r = ["axis", "item"],
      l = (0, a.forwardRef)((e, t) =>
        a.createElement(o.P, {
          chartName: "BarChart",
          defaultTooltipEventType: "axis",
          validateTooltipEventTypes: r,
          tooltipPayloadSearcher: i.uN,
          categoricalChartProps: e,
          ref: t,
        }),
      )
    n.d(t, {}, { E: l })
  },
  Yaqg(e, t, n) {
    var a = (e) => null
    ;((a.displayName = "Cell"), n.d(t, {}, { f: a }))
  },
  FAhN(e, t, n) {
    var a = n("AApV"),
      i = ["children"],
      o = (0, a.createContext)({
        data: [],
        xAxisId: "xAxis-0",
        yAxisId: "yAxis-0",
        dataPointFormatter: () => ({ x: 0, y: 0, value: 0 }),
        errorBarOffset: 0,
      })
    n.d(
      t,
      {},
      {
        zk: function (e) {
          var t = e.children,
            n = (function (e, t) {
              if (null == e) return {}
              var n,
                a,
                i = (function (e, t) {
                  if (null == e) return {}
                  var n = {}
                  for (var a in e)
                    if ({}.hasOwnProperty.call(e, a)) {
                      if (-1 !== t.indexOf(a)) continue
                      n[a] = e[a]
                    }
                  return n
                })(e, t)
              if (Object.getOwnPropertySymbols) {
                var o = Object.getOwnPropertySymbols(e)
                for (a = 0; a < o.length; a++)
                  ((n = o[a]), -1 === t.indexOf(n) && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]))
              }
              return i
            })(e, i)
          return a.createElement(o.Provider, { value: n }, t)
        },
      },
    )
  },
  GV1F(e, t, n) {
    var a = n("SDcp"),
      i = n("aq8y")
    n.d(
      t,
      {},
      {
        Cj: (e, t, n) => {
          var o = (0, a.j)()
          return (a, r) => (l) => {
            ;(null == e || e(a, r, l),
              o(
                (0, i.RD)({
                  activeIndex: String(r),
                  activeDataKey: t,
                  activeCoordinate: a.tooltipPosition,
                  activeGraphicalItemId: n,
                }),
              ))
          }
        },
        Pg: (e) => {
          var t = (0, a.j)()
          return (n, a) => (o) => {
            ;(null == e || e(n, a, o), t((0, i.oP)()))
          }
        },
        Ub: (e, t, n) => {
          var o = (0, a.j)()
          return (a, r) => (l) => {
            ;(null == e || e(a, r, l),
              o(
                (0, i.ML)({
                  activeIndex: String(r),
                  activeDataKey: t,
                  activeCoordinate: a.tooltipPosition,
                  activeGraphicalItemId: n,
                }),
              ))
          }
        },
      },
    )
  },
  ASo1(e, t, n) {
    n.d(t, { OS: () => S })
    var a = n("eQWv"),
      i = n("cBlm"),
      o = n("Py75L"),
      r = n("UF79"),
      l = n("fsM1"),
      s = n("BNe6"),
      c = n("eq4j"),
      d = n("guUY"),
      u = n("Wnhc"),
      p = n("N89X")
    function m(e, t) {
      ;(null == t || t > e.length) && (t = e.length)
      for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n]
      return a
    }
    var g = (e, t, n) => {
        var a = null != n ? n : e
        if (!(0, o.uy)(a)) return (0, o.F4)(a, t, 0)
      },
      f = n("x2PW")
    function h(e, t) {
      var n = Object.keys(e)
      if (Object.getOwnPropertySymbols) {
        var a = Object.getOwnPropertySymbols(e)
        ;(t &&
          (a = a.filter(function (t) {
            return Object.getOwnPropertyDescriptor(e, t).enumerable
          })),
          n.push.apply(n, a))
      }
      return n
    }
    function v(e) {
      for (var t = 1; t < arguments.length; t++) {
        var n = null != arguments[t] ? arguments[t] : {}
        t % 2
          ? h(Object(n), !0).forEach(function (t) {
              var a, i, o
              ;((a = e),
                (i = t),
                (o = n[t]),
                (i = (function (e) {
                  var t = (function (e, t) {
                    if ("object" != typeof e || !e) return e
                    var n = e[Symbol.toPrimitive]
                    if (void 0 !== n) {
                      var a = n.call(e, t || "default")
                      if ("object" != typeof a) return a
                      throw TypeError("@@toPrimitive must return a primitive value.")
                    }
                    return ("string" === t ? String : Number)(e)
                  })(e, "string")
                  return "symbol" == typeof t ? t : t + ""
                })(i)) in a
                  ? Object.defineProperty(a, i, { value: o, enumerable: !0, configurable: !0, writable: !0 })
                  : (a[i] = o))
            })
          : Object.getOwnPropertyDescriptors
            ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
            : h(Object(n)).forEach(function (t) {
                Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
              })
      }
      return e
    }
    var b = n("cfNr"),
      y = n("ceHR"),
      x = (0, a.Mz)([i.ld, (e, t) => t], (e, t) => e.filter((e) => "bar" === e.type).find((e) => e.id === t)),
      A = (0, a.Mz)([x], (e) => (null == e ? void 0 : e.maxBarSize)),
      I = (0, a.Mz)([s.fz, i.ld, y.W, y.B, (e, t, n) => n], (e, t, n, a, i) =>
        t
          .filter((t) => ("horizontal" === e ? t.xAxisId === n : t.yAxisId === a))
          .filter((e) => e.isPanorama === i)
          .filter((e) => !1 === e.hide)
          .filter((e) => "bar" === e.type),
      ),
      C = (0, a.Mz)(
        [
          I,
          u.x3,
          (e, t) => {
            var n = (0, s.fz)(e),
              a = (0, y.W)(e, t),
              o = (0, y.B)(e, t)
            if (null != a && null != o) return "horizontal" === n ? (0, i.BQ)(e, "xAxis", a) : (0, i.BQ)(e, "yAxis", o)
          },
        ],
        (e, t, n) => {
          var a = e.filter(p.g),
            i = e.filter((e) => null == e.stackId),
            o = Object.entries(
              a.reduce((e, t) => {
                var n = e[t.stackId]
                return (null == n && (n = []), n.push(t), (e[t.stackId] = n), e)
              }, {}),
            ).map((e) => {
              var a,
                i =
                  (function (e) {
                    if (Array.isArray(e)) return e
                  })(e) ||
                  (function (e) {
                    var t = null == e ? null : ("u" > typeof Symbol && e[Symbol.iterator]) || e["@@iterator"]
                    if (null != t) {
                      var n,
                        a,
                        i,
                        o,
                        r = [],
                        l = !0,
                        s = !1
                      try {
                        ;((i = (t = t.call(e)).next), !1)
                        for (; !(l = (n = i.call(t)).done) && (r.push(n.value), 2 !== r.length); l = !0);
                      } catch (e) {
                        ;((s = !0), (a = e))
                      } finally {
                        try {
                          if (!l && null != t.return && ((o = t.return()), Object(o) !== o)) return
                        } finally {
                          if (s) throw a
                        }
                      }
                      return r
                    }
                  })(e) ||
                  (function (e) {
                    if (e) {
                      if ("string" == typeof e) return m(e, 2)
                      var t = {}.toString.call(e).slice(8, -1)
                      return (
                        "Object" === t && e.constructor && (t = e.constructor.name),
                        "Map" === t || "Set" === t
                          ? Array.from(e)
                          : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
                            ? m(e, 2)
                            : void 0
                      )
                    }
                  })(e) ||
                  (function () {
                    throw TypeError(
                      "Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.",
                    )
                  })(),
                o = i[0],
                r = i[1]
              return {
                stackId: o,
                dataKeys: r.map((e) => e.dataKey),
                barSize: g(t, n, null == (a = r[0]) ? void 0 : a.barSize),
              }
            }),
            r = i.map((e) => ({
              stackId: void 0,
              dataKeys: [e.dataKey].filter((e) => null != e),
              barSize: g(t, n, e.barSize),
            }))
          return [...o, ...r]
        },
      ),
      O = (e, t, n) => {
        var a,
          o,
          l = (0, s.fz)(e),
          c = (0, y.W)(e, t),
          d = (0, y.B)(e, t)
        if (null != c && null != d)
          return (
            "horizontal" === l
              ? ((a = (0, i.Gx)(e, "xAxis", c, n)), (o = (0, i.CR)(e, "xAxis", c, n)))
              : ((a = (0, i.Gx)(e, "yAxis", d, n)), (o = (0, i.CR)(e, "yAxis", d, n))),
            (0, r.Hj)(a, o)
          )
      },
      k = (0, a.Mz)(
        [
          C,
          u.JN,
          u._5,
          u.gY,
          (e, t, n) => {
            var a,
              l,
              c,
              d,
              p = x(e, t)
            if (null == p) return 0
            var m = (0, y.W)(e, t),
              g = (0, y.B)(e, t)
            if (null == m || null == g) return 0
            var f = (0, s.fz)(e),
              h = (0, u.JN)(e),
              v = p.maxBarSize,
              b = (0, o.uy)(v) ? h : v
            return (
              "horizontal" === f
                ? ((c = (0, i.Gx)(e, "xAxis", m, n)), (d = (0, i.CR)(e, "xAxis", m, n)))
                : ((c = (0, i.Gx)(e, "yAxis", g, n)), (d = (0, i.CR)(e, "yAxis", g, n))),
              null != (a = null != (l = (0, r.Hj)(c, d, !0)) ? l : b) ? a : 0
            )
          },
          O,
          A,
        ],
        (e, t, n, a, i, r, l) => {
          var s = (function (e, t, n, a, i) {
            var r,
              l,
              s = a.length
            if (!(s < 1)) {
              var c = (0, o.F4)(e, n, 0, !0),
                d = []
              if ((0, f.H)(null == (r = a[0]) ? void 0 : r.barSize)) {
                var u = !1,
                  p = n / s,
                  m = a.reduce((e, t) => e + (t.barSize || 0), 0)
                ;((m += (s - 1) * c) >= n && ((m -= (s - 1) * c), (c = 0)),
                  m >= n && p > 0 && ((u = !0), (p *= 0.9), (m = s * p)))
                var g = { offset: Math.round((n - m) / 2) - c, size: 0 }
                l = a.reduce((e, t) => {
                  var n,
                    a = {
                      stackId: t.stackId,
                      dataKeys: t.dataKeys,
                      position: { offset: g.offset + g.size + c, size: u ? p : null != (n = t.barSize) ? n : 0 },
                    },
                    i = [...e, a]
                  return ((g = a.position), i)
                }, d)
              } else {
                var h = (0, o.F4)(t, n, 0, !0)
                n - 2 * h - (s - 1) * c <= 0 && (c = 0)
                var v = (n - 2 * h - (s - 1) * c) / s
                v > 1 && (v = Math.round(v))
                var b = (0, f.H)(i) ? Math.min(v, i) : v
                l = a.reduce(
                  (e, t, n) => [
                    ...e,
                    {
                      stackId: t.stackId,
                      dataKeys: t.dataKeys,
                      position: { offset: h + (v + c) * n + (v - b) / 2, size: b },
                    },
                  ],
                  d,
                )
              }
              return l
            }
          })(n, a, i !== r ? i : r, e, (0, o.uy)(l) ? t : l)
          return (
            i !== r &&
              null != s &&
              (s = s.map((e) =>
                v(v({}, e), {}, { position: v(v({}, e.position), {}, { offset: e.position.offset - i / 2 }) }),
              )),
            s
          )
        },
      ),
      w = (0, a.Mz)([k, x], (e, t) => {
        if (null != e && null != t) {
          var n = e.find((e) => e.stackId === t.stackId && null != t.dataKey && e.dataKeys.includes(t.dataKey))
          if (null != n) return n.position
        }
      }),
      _ = (0, a.Mz)(
        [
          (e, t, n) => {
            var a = (0, s.fz)(e),
              o = (0, y.W)(e, t),
              r = (0, y.B)(e, t)
            if (null != o && null != r)
              return "horizontal" === a ? (0, i.TC)(e, "yAxis", r, n) : (0, i.TC)(e, "xAxis", o, n)
          },
          x,
        ],
        (e, t) => {
          var n = (0, b.x)(t)
          if (!e || null == n || null == t) return
          var a = t.stackId
          if (null != a) {
            var i = e[a]
            if (i) {
              var o = i.stackedData
              if (o) return o.find((e) => e.key === n)
            }
          }
        },
      ),
      S = (0, a.Mz)(
        [
          d.HZ,
          d.c2,
          (e, t, n) => {
            var a = (0, y.W)(e, t)
            if (null != a) return (0, i.Gx)(e, "xAxis", a, n)
          },
          (e, t, n) => {
            var a = (0, y.B)(e, t)
            if (null != a) return (0, i.Gx)(e, "yAxis", a, n)
          },
          (e, t, n) => {
            var a = (0, y.W)(e, t)
            if (null != a) return (0, i.CR)(e, "xAxis", a, n)
          },
          (e, t, n) => {
            var a = (0, y.B)(e, t)
            if (null != a) return (0, i.CR)(e, "yAxis", a, n)
          },
          w,
          s.fz,
          c.rN,
          O,
          _,
          x,
          (e, t, n, a) => a,
        ],
        (e, t, n, a, i, o, r, s, c, d, u, p, m) => {
          var g,
            f = c.chartData,
            h = c.dataStartIndex,
            v = c.dataEndIndex
          if (
            null != p &&
            null != r &&
            null != t &&
            ("horizontal" === s || "vertical" === s) &&
            null != n &&
            null != a &&
            null != i &&
            null != o &&
            null != d
          ) {
            var b = p.data
            if (null != (g = null != b && b.length > 0 ? b : null == f ? void 0 : f.slice(h, v + 1)))
              return (0, l.LP)({
                layout: s,
                barSettings: p,
                pos: r,
                parentViewBox: t,
                bandSize: d,
                xAxis: n,
                yAxis: a,
                xAxisTicks: i,
                yAxisTicks: o,
                stackedData: u,
                displayedData: g,
                offset: e,
                cells: m,
                dataStartIndex: h,
              })
          }
        },
      )
  },
  DK2G(e, t, n) {
    var a = n("AApV"),
      i =
        "function" == typeof Object.is
          ? Object.is
          : function (e, t) {
              return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t)
            },
      o = a.useState,
      r = a.useEffect,
      l = a.useLayoutEffect,
      s = a.useDebugValue
    function c(e) {
      var t = e.getSnapshot
      e = e.value
      try {
        var n = t()
        return !i(e, n)
      } catch (e) {
        return !0
      }
    }
    var d =
      "u" < typeof window || void 0 === window.document || void 0 === window.document.createElement
        ? function (e, t) {
            return t()
          }
        : function (e, t) {
            var n = t(),
              a = o({ inst: { value: n, getSnapshot: t } }),
              i = a[0].inst,
              d = a[1]
            return (
              l(
                function () {
                  ;((i.value = n), (i.getSnapshot = t), c(i) && d({ inst: i }))
                },
                [e, n, t],
              ),
              r(
                function () {
                  return (
                    c(i) && d({ inst: i }),
                    e(function () {
                      c(i) && d({ inst: i })
                    })
                  )
                },
                [e],
              ),
              s(n),
              n
            )
          }
    t.useSyncExternalStore = void 0 !== a.useSyncExternalStore ? a.useSyncExternalStore : d
  },
  pduU(e, t, n) {
    var a = n("AApV"),
      i = n("DDeO"),
      o =
        "function" == typeof Object.is
          ? Object.is
          : function (e, t) {
              return (e === t && (0 !== e || 1 / e == 1 / t)) || (e != e && t != t)
            },
      r = i.useSyncExternalStore,
      l = a.useRef,
      s = a.useEffect,
      c = a.useMemo,
      d = a.useDebugValue
    t.useSyncExternalStoreWithSelector = function (e, t, n, a, i) {
      var u = l(null)
      if (null === u.current) {
        var p = { hasValue: !1, value: null }
        u.current = p
      } else p = u.current
      var m = r(
        e,
        (u = c(
          function () {
            function e(e) {
              if (!s) {
                if (((s = !0), (r = e), (e = a(e)), void 0 !== i && p.hasValue)) {
                  var t = p.value
                  if (i(t, e)) return (l = t)
                }
                return (l = e)
              }
              if (((t = l), o(r, e))) return t
              var n = a(e)
              return void 0 !== i && i(t, n) ? ((r = e), t) : ((r = e), (l = n))
            }
            var r,
              l,
              s = !1,
              c = void 0 === n ? null : n
            return [
              function () {
                return e(t())
              },
              null === c
                ? void 0
                : function () {
                    return e(c())
                  },
            ]
          },
          [t, n, a, i],
        ))[0],
        u[1],
      )
      return (
        s(
          function () {
            ;((p.hasValue = !0), (p.value = m))
          },
          [m],
        ),
        d(m),
        m
      )
    }
  },
  DDeO(e, t, n) {
    e.exports = n("DK2G")
  },
  I69u(e, t, n) {
    e.exports = n("pduU")
  },
  ghCo(e, t, n) {
    e.exports = n.p + "assets/computer-use-plugin-icon.4695bfc94d.png"
  },
  lv51(e, t, n) {
    var a = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, a.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 24,
          height: 24,
          fill: "none",
          viewBox: "0 0 24 24",
          ...e,
          children: [
            (0, a.jsx)("path", {
              fill: "#2E9EFF",
              d: "M22 9v4H2V7c0-2.35 1.65-4 4-4h2.637c2.988 0 2.75 2 4.613 2H18c2.35 0 4 1.65 4 4Z",
            }),
            (0, a.jsx)("path", {
              fill: "#68C4FF",
              d: "M18 21c2.35 0 4-1.65 4-4v-5a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v5c0 2.35 1.65 4 4 4h12Z",
            }),
          ],
        })))
  },
  tcN2(e, t, n) {
    var a = n("alUj")
    ;(n("AApV"),
      (t.A = (e) =>
        (0, a.jsx)("svg", {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, a.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            transform: "translate(2.48805 1.532)",
            d: "M10.2207 0.000976562C11.1145 0.00109689 11.9405 0.477458 12.3867 1.25195L13.5264 3.23047H15.8115C16.7043 3.23076 17.5301 3.70724 17.9766 4.48047L18.6855 5.70898C19.1319 6.48231 19.1319 7.43565 18.6855 8.20898L17.542 10.1865L18.6875 12.1641C19.1352 12.9378 19.1362 13.8928 18.6894 14.667L17.9805 15.8945C17.5339 16.6679 16.7084 17.1444 15.8154 17.1445H13.5303L12.3906 19.123C11.9443 19.8976 11.1186 20.376 10.2246 20.376L8.80566 20.375C7.91404 20.3748 7.0895 19.8995 6.64257 19.1279L5.49316 17.1445H3.208C2.31498 17.1444 1.48952 16.6679 1.04296 15.8945L0.334955 14.667C-0.111975 13.8928 -0.111654 12.9388 0.335931 12.165L1.48046 10.1875L0.338861 8.20898C-0.107664 7.43552 -0.107664 6.48245 0.338861 5.70898L1.04785 4.48047C1.49416 3.70752 2.31935 3.23103 3.21191 3.23047L5.49511 3.22852L6.63867 1.25C7.08527 0.476602 7.91061 -1.95133e-07 8.80371 0L10.2207 0.000976562ZM9.51074 7.18945C7.85394 7.18945 6.51083 8.53268 6.51074 10.1895C6.51074 11.8463 7.85388 13.1895 9.51074 13.1895C11.1676 13.1894 12.5107 11.8463 12.5107 10.1895C12.5106 8.53269 11.1675 7.18946 9.51074 7.18945Z",
            fill: "currentColor",
          }),
        })))
  },
  pCvK(e, t, n) {
    var a = n("aNWx"),
      i = n("ASxG"),
      o = n("A5O4"),
      r = n("GaA7")
    let l = i.rej({ outcome: i.euz("completed"), url: i.OZ5() }).transform((e) => ({ ...e, output: "" })),
      s = i.rej({ accepted: i.euz(!0), result: i.KCZ([a.c3, l]) }),
      c = i.Ikc({ type: i.euz("text"), text: i.YjP() })
    n.d(
      t,
      {},
      {
        N: function (e) {
          let t
          if (e.tool !== a.Ru || "completed" !== e.status) return null
          if ("dynamicToolCall" === e.type) {
            if ("codex_app" !== e.namespace || !0 !== e.success) return null
            t = e.contentItems?.find((e) => "inputText" === e.type)?.text
          } else {
            if ("codex_app" !== e.server || null != e.error || null == e.result) return null
            for (let n of e.result.content) {
              let e = c.safeParse(n)
              if (e.success) {
                t = e.data.text
                break
              }
            }
          }
          if (null == t) return null
          try {
            let e = JSON.parse(t),
              n = s.safeParse(e)
            return n.success ? n.data.result : null
          } catch {
            return null
          }
        },
        V: async function ({ scope: e, argumentsValue: t, conversationId: n, hostId: a }) {
          let i = r.appServices.conversationalOnboarding
          if (null == i) return null
          let l = await i.completeTask({ argumentsValue: t, conversationId: n, hostId: a })
          return null == l
            ? null
            : ("completed" === l.completion.outcome
                ? (0, o.d_)(e, l.selectedTask, { isRevert: l.isRevert })
                : (0, o.wW)(e, l.selectedTask, { isRevert: l.isRevert }),
              l.completion)
        },
      },
    )
  },
  MAjT(e, t, n) {
    n.d(t, { n: () => O })
    var a = n("alUj"),
      i = n("niyd"),
      o = n("fo2r"),
      r = n("AApV"),
      l = n("Uokk"),
      s = n("n5iL"),
      c = n("tsTf"),
      d = n("RltM"),
      u = n("JyQW"),
      p = n("hdtQ"),
      m = n("VsZQ"),
      g = n("ygO2"),
      f = n("AxFa"),
      h = n("MrQ5"),
      v = n("bVeK")
    let b =
      "min-w-0 overflow-hidden @max-md/approval-card:flex-1 @max-md/approval-card:justify-center @max-md/approval-card:ps-6"
    function y(e) {
      let t,
        n,
        o,
        r,
        s = (0, i.c)(18),
        { content: c, body: d, actions: u, autoFocus: y, approveButtonRef: A, approveShortcut: I, denyShortcut: C } = e,
        O = (0, m.A)(),
        k = u.leadingAction,
        w = u.scopedApproveAction
      s[0] !== u.approveLabel
        ? ((t =
            u.approveLabel ?? (0, a.jsx)(l.A, { id: "approvalRequestCard.allowOnce", defaultMessage: "Allow once" })),
          (s[0] = u.approveLabel),
          (s[1] = t))
        : (t = s[1])
      let _ = t
      return (
        s[2] !== c
          ? ((n = (0, a.jsx)("div", {
              className:
                "flex max-h-80 min-h-0 min-w-0 flex-col gap-2 overflow-y-auto overscroll-contain px-4 pt-4 pb-3",
              children: c,
            })),
            (s[2] = c),
            (s[3] = n))
          : (n = s[3]),
        s[4] !== u ||
        s[5] !== A ||
        s[6] !== _ ||
        s[7] !== I ||
        s[8] !== y ||
        s[9] !== C ||
        s[10] !== O ||
        s[11] !== k ||
        s[12] !== w
          ? ((o =
              null != u.onApprove || null != u.onDeny || null != k
                ? (0, a.jsxs)("form", {
                    className:
                      "flex shrink-0 items-center gap-2 px-4 pt-2 pb-4 @max-md/approval-card:flex-col @max-md/approval-card:items-stretch",
                    onSubmit: (e) => {
                      ;(e.preventDefault(),
                        !0 !== u.disabled &&
                          !0 !== u.isLoading &&
                          !0 !== u.approveDisabled &&
                          u.onApprove?.(e.timeStamp))
                    },
                    children: [
                      null != k &&
                        "menu" in k &&
                        (0, a.jsx)(h.Ab, {
                          align: "start",
                          disabled: u.disabled || u.isLoading,
                          triggerButton: (0, a.jsxs)(g.$, {
                            allowShrink: !0,
                            className: "max-w-full @max-md/approval-card:justify-center",
                            color: "outline",
                            size: "composer",
                            children: [
                              (0, a.jsx)("span", { className: "truncate", children: k.label }),
                              (0, a.jsx)(v.HIf, { "aria-hidden": "true", className: "icon-sm" }),
                            ],
                          }),
                          children: k.menu,
                        }),
                      null != k && "onClick" in k && (0, a.jsx)(x, { action: k, disabled: u.disabled || u.isLoading }),
                      (0, a.jsxs)("div", {
                        className:
                          "ms-auto flex min-w-0 items-center gap-2 @max-md/approval-card:ms-0 @max-md/approval-card:w-full @max-md/approval-card:flex-col @max-md/approval-card:items-stretch",
                        children: [
                          null != u.onDeny
                            ? (0, a.jsxs)(g.$, {
                                className: "@max-md/approval-card:justify-center",
                                color: "outline",
                                disabled: u.disabled || u.isLoading,
                                size: "composer",
                                onClick: (e) => u.onDeny?.(e.timeStamp),
                                children: [
                                  u.denyLabel ??
                                    (0, a.jsx)(l.A, { id: "approvalRequestCard.deny", defaultMessage: "Deny" }),
                                  C,
                                ],
                              })
                            : null,
                          null != u.onApprove &&
                            (null != w
                              ? (0, a.jsxs)(f._, {
                                  autoFocus: y,
                                  primaryButtonRef: A,
                                  className: "min-w-0 @max-md/approval-card:w-full",
                                  color: "primary",
                                  disabled: u.disabled,
                                  dropdownAlign: "end",
                                  loading: u.isLoading,
                                  primaryClassName: b,
                                  primaryDisabled: u.approveDisabled,
                                  secondaryAriaLabel: O.formatMessage({
                                    id: "approvalRequestCard.approvalOptions",
                                    defaultMessage: "Approval options",
                                  }),
                                  size: "composer",
                                  dropdownContent: (0, a.jsxs)(a.Fragment, {
                                    children: [
                                      (0, a.jsx)(h.ms.Item, {
                                        disabled: u.disabled || u.approveDisabled,
                                        onSelect: () => u.onApprove?.(),
                                        children: _,
                                      }),
                                      (0, a.jsx)(h.ms.Item, {
                                        disabled: u.disabled,
                                        rightIconAsset: null == w.infoTooltip ? void 0 : p.c,
                                        tooltipText: w.infoTooltip,
                                        onSelect: w.onClick,
                                        children:
                                          w.label ??
                                          (0, a.jsx)(l.A, {
                                            id: "approvalRequestCard.allowConversation",
                                            defaultMessage: "Allow this conversation",
                                          }),
                                      }),
                                    ],
                                  }),
                                  onClick: (e) => u.onApprove?.(e.timeStamp),
                                  children: [(0, a.jsx)("span", { className: "truncate", children: _ }), I],
                                })
                              : (0, a.jsxs)(g.$, {
                                  autoFocus: y,
                                  ref: A,
                                  allowShrink: !0,
                                  className: "max-w-full @max-md/approval-card:justify-center",
                                  color: "primary",
                                  disabled: u.disabled || u.approveDisabled,
                                  loading: u.isLoading,
                                  size: "composer",
                                  type: "submit",
                                  children: [(0, a.jsx)("span", { className: "truncate", children: _ }), I],
                                })),
                        ],
                      }),
                    ],
                  })
                : null),
            (s[4] = u),
            (s[5] = A),
            (s[6] = _),
            (s[7] = I),
            (s[8] = y),
            (s[9] = C),
            (s[10] = O),
            (s[11] = k),
            (s[12] = w),
            (s[13] = o))
          : (o = s[13]),
        s[14] !== d || s[15] !== n || s[16] !== o
          ? ((r = (0, a.jsxs)(a.Fragment, { children: [n, d, o] })), (s[14] = d), (s[15] = n), (s[16] = o), (s[17] = r))
          : (r = s[17]),
        r
      )
    }
    function x(e) {
      let t,
        n,
        o,
        r,
        s,
        c = (0, i.c)(30),
        { action: d, disabled: p } = e,
        v = (0, m.A)()
      c[0] !== d.label
        ? ((t = d.label ?? (0, a.jsx)(l.A, { id: "approvalRequestCard.alwaysAllow", defaultMessage: "Always allow" })),
          (c[0] = d.label),
          (c[1] = t))
        : (t = c[1])
      let y = t
      if (null != d.scopedAction) {
        let e,
          t,
          n,
          i,
          o,
          r = d.tooltipContent
        return (
          c[2] !== d ? ((e = (e) => d.onClick(e.timeStamp)), (c[2] = d), (c[3] = e)) : (e = c[3]),
          c[4] !== v
            ? ((t = v.formatMessage({
                id: "approvalRequestCard.alwaysAllowOptions",
                defaultMessage: "Always allow options",
              })),
              (c[4] = v),
              (c[5] = t))
            : (t = c[5]),
          c[6] !== d.scopedAction.label || c[7] !== d.scopedAction.onClick || c[8] !== p
            ? ((n = (0, a.jsx)(h.ms.Item, {
                disabled: p,
                onSelect: d.scopedAction.onClick,
                children: d.scopedAction.label,
              })),
              (c[6] = d.scopedAction.label),
              (c[7] = d.scopedAction.onClick),
              (c[8] = p),
              (c[9] = n))
            : (n = c[9]),
          c[10] !== y
            ? ((i = (0, a.jsx)("span", { className: "truncate", children: y })), (c[10] = y), (c[11] = i))
            : (i = c[11]),
          c[12] !== d.tooltipContent || c[13] !== p || c[14] !== e || c[15] !== t || c[16] !== n || c[17] !== i
            ? ((o = (0, a.jsx)(f._, {
                className: "min-w-0 @max-md/approval-card:w-full",
                primaryClassName: b,
                color: "outline",
                size: "composer",
                disabled: p,
                tooltipContent: r,
                onClick: e,
                secondaryAriaLabel: t,
                dropdownContent: n,
                children: i,
              })),
              (c[12] = d.tooltipContent),
              (c[13] = p),
              (c[14] = e),
              (c[15] = t),
              (c[16] = n),
              (c[17] = i),
              (c[18] = o))
            : (o = c[18]),
          o
        )
      }
      return (
        c[19] !== d ? ((n = (e) => d.onClick(e.timeStamp)), (c[19] = d), (c[20] = n)) : (n = c[20]),
        c[21] !== y
          ? ((o = (0, a.jsx)("span", { className: "truncate", children: y })), (c[21] = y), (c[22] = o))
          : (o = c[22]),
        c[23] !== p || c[24] !== n || c[25] !== o
          ? ((r = (0, a.jsx)(g.$, {
              allowShrink: !0,
              className: "max-w-full @max-md/approval-card:justify-center",
              color: "outline",
              size: "composer",
              disabled: p,
              onClick: n,
              children: o,
            })),
            (c[23] = p),
            (c[24] = n),
            (c[25] = o),
            (c[26] = r))
          : (r = c[26]),
        c[27] !== d.tooltipContent || c[28] !== r
          ? ((s = (0, a.jsx)(u.m, { content: d.tooltipContent, children: r })),
            (c[27] = d.tooltipContent),
            (c[28] = r),
            (c[29] = s))
          : (s = c[29]),
        s
      )
    }
    var A = n("r8HE"),
      I = n("Y5qM"),
      C = n("KRWX")
    function O(e) {
      let t,
        n,
        l,
        d,
        u,
        p,
        m,
        g,
        f,
        h,
        v,
        b = (0, i.c)(32)
      b[0] !== e
        ? (({ body: n, actions: t, ...l } = e), (b[0] = e), (b[1] = t), (b[2] = n), (b[3] = l))
        : ((t = b[1]), (n = b[2]), (l = b[3]))
      let x = (0, C.f)(),
        I = (0, o._U)(s.X1, "approval.approve"),
        O = (0, o._U)(s.X1, "approval.decline")
      b[4] !== t.disabled || b[5] !== x
        ? ((d =
            x &&
            !0 !== t.disabled &&
            document.activeElement?.closest("input, textarea, [contenteditable]:not([contenteditable='false' i])") ==
              null),
          (b[4] = t.disabled),
          (b[5] = x),
          (b[6] = d))
        : (d = b[6])
      let w = d,
        _ = x && !0 !== t.disabled && !0 !== t.disableHotkeys && !0 !== t.isLoading,
        S = (0, r.useRef)(!1)
      b[7] !== _
        ? ((u = function (e) {
            if (null == e || S.current || ((S.current = !0), !_ || e.disabled)) return
            let { activeElement: t, body: n } = e.ownerDocument,
              a =
                t?.matches('[aria-current="page"]') &&
                t.matches("[data-interactive-row-button], [data-interactive-row-link]") &&
                !t.matches(":focus-visible") &&
                null == t.closest('[contenteditable], dialog, [role="dialog"], [role="alertdialog"], [role="menu"]')
            ;(t === n || a) && e.focus({ preventScroll: !0 })
          }),
          (b[7] = _),
          (b[8] = u))
        : (u = b[8])
      let N = u
      b[9] !== t.approveDisabled || b[10] !== I || b[11] !== _
        ? ((p =
            _ && !0 !== t.approveDisabled && null != I
              ? (0, a.jsx)("span", {
                  className: "@max-md/approval-card:hidden",
                  children: (0, a.jsx)(A.$, { variant: "primary", children: I }),
                })
              : null),
          (b[9] = t.approveDisabled),
          (b[10] = I),
          (b[11] = _),
          (b[12] = p))
        : (p = b[12])
      let E = p
      return (
        b[13] !== t
          ? ((m = (e) => {
              !0 !== t.approveDisabled && t.onApprove(e)
            }),
            (b[13] = t),
            (b[14] = m))
          : (m = b[14]),
        b[15] !== t.onDeny || b[16] !== _ || b[17] !== m
          ? ((g = { enabled: _, onApprove: m, onDecline: t.onDeny }),
            (b[15] = t.onDeny),
            (b[16] = _),
            (b[17] = m),
            (b[18] = g))
          : (g = b[18]),
        (0, c.r)(g),
        b[19] !== l ? ((f = (0, a.jsx)(k, { ...l, announce: !0 })), (b[19] = l), (b[20] = f)) : (f = b[20]),
        b[21] !== _ || b[22] !== O
          ? ((h =
              _ && null != O
                ? (0, a.jsx)("span", {
                    className: "@max-md/approval-card:hidden",
                    children: (0, a.jsx)(A.$, { variant: "secondary", children: O }),
                  })
                : null),
            (b[21] = _),
            (b[22] = O),
            (b[23] = h))
          : (h = b[23]),
        b[24] !== t || b[25] !== E || b[26] !== n || b[27] !== N || b[28] !== w || b[29] !== f || b[30] !== h
          ? ((v = (0, a.jsx)(A.A, {
              className: "@container/approval-card",
              "data-codex-approval-surface": !0,
              children: (0, a.jsx)(y, {
                content: f,
                body: n,
                actions: t,
                autoFocus: w,
                approveButtonRef: N,
                approveShortcut: E,
                denyShortcut: h,
              }),
            })),
            (b[24] = t),
            (b[25] = E),
            (b[26] = n),
            (b[27] = N),
            (b[28] = w),
            (b[29] = f),
            (b[30] = h),
            (b[31] = v))
          : (v = b[31]),
        v
      )
    }
    function k(e) {
      let t,
        n,
        o,
        r,
        s,
        c = (0, i.c)(17),
        { headerContent: u, headingAction: p, title: m, subtitle: g, reason: f, details: h, announce: v } = e,
        b = void 0 !== v && v,
        y = b || void 0,
        x = b ? "alert" : void 0
      return (
        c[0] !== u || c[1] !== g || c[2] !== m
          ? ((t = (0, a.jsx)(I.Q, { headerContent: u, subtitle: g, title: m })),
            (c[0] = u),
            (c[1] = g),
            (c[2] = m),
            (c[3] = t))
          : (t = c[3]),
        c[4] !== y || c[5] !== x || c[6] !== t
          ? ((n = (0, a.jsx)("div", { className: "min-w-0 flex-1", "aria-atomic": y, role: x, children: t })),
            (c[4] = y),
            (c[5] = x),
            (c[6] = t),
            (c[7] = n))
          : (n = c[7]),
        c[8] !== p || c[9] !== n
          ? ((o = (0, a.jsxs)("div", { className: "flex items-start gap-2", children: [n, p] })),
            (c[8] = p),
            (c[9] = n),
            (c[10] = o))
          : (o = c[10]),
        c[11] !== h || c[12] !== f
          ? ((r =
              null != f || null != h
                ? (0, a.jsxs)("div", {
                    className: "flex flex-col gap-1",
                    children: [
                      null == f
                        ? null
                        : (0, a.jsx)(d.S, {
                            label: (0, a.jsx)(l.A, { id: "approvalRequestCard.reasonLabel", defaultMessage: "Reason" }),
                            children: f,
                          }),
                      h,
                    ],
                  })
                : null),
            (c[11] = h),
            (c[12] = f),
            (c[13] = r))
          : (r = c[13]),
        c[14] !== o || c[15] !== r
          ? ((s = (0, a.jsxs)(a.Fragment, { children: [o, r] })), (c[14] = o), (c[15] = r), (c[16] = s))
          : (s = c[16]),
        s
      )
    }
  },
  y358(e, t, n) {
    var a = n("AApV"),
      i = n("X6Vn"),
      o = n("N34f")
    let r = (0, a.lazy)(async () => ({
      default: (await Promise.all([n.e(82301), n.e(879640)]).then(() => n("oBy1"))).ExternalAgentImportSetupModal,
    }))
    n.d(
      t,
      {},
      {
        r: function (e, { initialTab: t, onEvent: n, restoreFocusFallback: a }) {
          if (!0 === e.get(o.I) || (0, i.oY)(e, r)) return
          let l = document.activeElement,
            s = l instanceof HTMLElement && l !== document.body && l !== document.documentElement ? l : null
          ;(0, i.qf)(e, r, {
            initialTab: t,
            onEvent: n,
            restoreFocus: () => {
              s?.isConnected ? s.focus() : a?.()
            },
          })
        },
      },
    )
  },
  ltay(e, t, n) {
    var a = n("kjzf"),
      i = n("fo2r"),
      o = n("GaA7"),
      r = n("q77y"),
      l = n("OWtl"),
      s = n("rvFo"),
      c = n("Igx9")
    let d = (0, i.vU)(l.u, (e) => {
      let t = o.appServices?.externalAgentImport
      return {
        queryKey: [c.Tt, e],
        queryFn:
          null == t
            ? a.hT
            : ({ signal: n }) => (0, r.P)(t.readImportedConnectors({ hostId: e, providers: ["claude-cowork"] }), n),
        retry: !1,
        staleTime: s.D.FIVE_MINUTES,
      }
    })
    function u(e) {
      return null != e.logoUrl || null != e.logoUrlDark
    }
    n.d(
      t,
      {},
      {
        M: d,
        p: function ({ apps: e, candidates: t }) {
          let n = new Map(),
            a = new Map()
          for (let t of e) {
            n.set(t.id, t)
            let e = t.name.trim().toLowerCase(),
              i = a.get(e)
            ;(null == i || (!u(i) && u(t))) && a.set(e, t)
          }
          for (let e of t)
            if (null != e.codexAppId) {
              let t = n.get(e.codexAppId)
              null != t && a.set(e.name.trim().toLowerCase(), t)
            }
          let i = new Map()
          for (let { codexAppId: e, name: o } of t) {
            let t = (null == e ? void 0 : n.get(e)) ?? a.get(o.trim().toLowerCase())
            null == t || i.has(t.id) || i.set(t.id, t)
          }
          return [...i.values()]
        },
      },
    )
  },
  U2Lm(e, t, n) {
    var a = n("hOO0"),
      i = n("C3Kr"),
      o = n("ueue"),
      r = n("ltay")
    function l(e, t) {
      return (
        (0, o._s)(t.marketplaceName) &&
        (null != t.canonicalAppId ? (0, a.$)(t.canonicalAppId) === (0, a.$)(e.id) : (0, i.Y)(e, t.plugin))
      )
    }
    n.d(
      t,
      {},
      {
        R: function ({ candidates: e, directoryApps: t, plugins: n, runtimeApps: a, useCanonicalAppIds: s = !1 }) {
          let c = [],
            d = [],
            u = new Map(a.map((e) => [e.id, e])),
            p = new Set()
          for (let a of (0, r.p)({ apps: t, candidates: e })) {
            let e = n.filter((e) => (s ? l(a, e) : (0, o._s)(e.marketplaceName) && (0, i.Y)(a, e.plugin))),
              t = e[0]
            if (null == t || e.some((e) => e.plugin.installed)) {
              u.get(a.id)?.isAccessible || c.push(a)
              continue
            }
            p.has(t.plugin.id) || (p.add(t.plugin.id), d.push({ app: a, plugin: t }))
          }
          return { appsRequiringConnection: c, importedPlugins: d }
        },
        k: l,
      },
    )
  },
  agQ0(e, t, n) {
    n.d(t, { u: () => E })
    var a = n("fo2r"),
      i = n("HUHI"),
      o = n("OiCI"),
      r = n("Epxj"),
      l = n("Gg2s"),
      s = n("OWtl"),
      c = n("kfGJ"),
      d = n("oeej"),
      u = n("ltay"),
      p = n("CpsU"),
      m = n.n(p),
      g = n("i5ac"),
      f = n.n(g),
      h = n("hOO0"),
      v = n("OFP1"),
      b = n("ygu7"),
      y = n("EEop"),
      x = n("Buqh"),
      A = n("mq2k"),
      I = n("ueue"),
      C = n("ndjw"),
      O = n("rvFo"),
      k = n("U2Lm")
    let w = (0, a.i1)(s.u, ({ hostId: e, apps: t }, { get: n }) => {
        let a,
          i = (0, r.hE)(e),
          l = n(o.tT),
          s = !!i || n(A.Y, e)
        if (null == s || (i && null == l) || (!i && e === c.fI && n(v.$S).authLoading))
          return { status: "loading", data: void 0 }
        let d = []
        if (!i) {
          let t = n(C.FM, { hostId: e }),
            i = n(C.lE, { hostId: e })
          d.push(t, i)
          let o = S(d)
          if (null != o) return o
          a = (0, I.vZ)({ hostId: e, workspaceRoots: t.data?.roots, codexHome: i.data?.codexHome })
        }
        let u = n(r.qF, { accountId: i ? l : null, hostId: e, roots: a }),
          p = i ? null : n(x.M, e)
        ;(d.push(u), null != p && d.push(p))
        let m = S(d)
        if (null != m) return m
        let g = f()([...(u.data ?? []), ...(p?.data?.plugins ?? [])], ({ plugin: e }) => e.id),
          b = t.filter((e) => !g.some((t) => (0, k.k)(e, t))),
          y =
            s && null != l && b.length > 0 ? n(_, { hostId: e, appIds: b.map((e) => (0, h.$)(e.id)), roots: a }) : null
        if (null != y) {
          let e = S([y])
          if (null != e) return e
        }
        let O = new Map(g.map((e) => [e.plugin.id, e]))
        for (let e of y?.data ?? []) {
          let t = O.get(e.plugin.id)
          O.set(
            e.plugin.id,
            t?.plugin.installed
              ? {
                  ...e,
                  plugin: {
                    ...e.plugin,
                    installed: !0,
                    installedAt: t.plugin.installedAt,
                    enabled: t.plugin.enabled,
                    installPolicy: t.plugin.installPolicy,
                    installPolicySource: t.plugin.installPolicySource,
                    localVersion: t.plugin.localVersion,
                    remotePluginId: e.plugin.remotePluginId ?? t.plugin.remotePluginId,
                  },
                }
              : e,
          )
        }
        return {
          status: "ready",
          data: { plugins: Array.from(O.values()), isFetching: d.some((e) => e.isFetching) || y?.isFetching === !0 },
        }
      }),
      _ = (0, a.vU)(s.u, ({ hostId: e, appIds: t, roots: n }, { get: a, scope: i }) => {
        let r = a(o.tT)
        return {
          queryKey: ["plugins", "imported-details", e, r, t, n],
          queryFn: async ({ signal: a }) => {
            let o = []
            for (let l of m()(t, 4)) {
              a.throwIfAborted()
              let t = await Promise.all(
                l.map(async (t) => {
                  let { plugin_id: o } = await i.queryClient.fetchQuery((0, b.cO)(t, r))
                  if (null == o) return null
                  a.throwIfAborted()
                  let l = await i.queryClient.fetchQuery({
                    ...i.query.getOptions(y.Pc, (0, y.N$)({ hostId: e, pluginId: o, remotePluginId: o, roots: n })),
                    retry: !1,
                  })
                  return { ...(0, I.qA)(l), canonicalAppId: t }
                }),
              )
              o.push(...t.filter((e) => null != e))
            }
            return (a.throwIfAborted(), o)
          },
          retry: !1,
          staleTime: O.D.ONE_MINUTE,
        }
      })
    function S(e) {
      return e.some((e) => null != e.error)
        ? {
            status: "error",
            data: void 0,
            retry: () => {
              for (let t of e) t.refetch()
            },
          }
        : e.some((e) => null == e.data)
          ? { status: "loading", data: void 0 }
          : null
    }
    let N = (0, a.vU)(s.u, (e, { get: t, scope: n }) => (0, i.bK)(n, e, void 0)),
      E = (0, a.i1)(s.u, (e, { get: t }) => {
        let n = e === c.fI,
          a = n ? t(u.M, e) : null,
          o = t(d.Vh, e),
          s = n ? a?.data?.connectors : [],
          p = o.data
        if (null == p || (null == s && (a?.error != null || 0 === p.length)))
          return a?.error != null || null != o.error
            ? {
                data: void 0,
                status: "error",
                retry: () => {
                  ;(a?.refetch(), o.refetch())
                },
              }
            : { data: void 0, status: "loading" }
        let m = [...(s ?? []), ...p]
        if (0 === m.length)
          return {
            data: { kind: "complete", setup: { appsRequiringConnection: [], importedPlugins: [] } },
            status: "ready",
          }
        let g = t(l.u9, e),
          f = g.data
        if (null == f)
          return null != g.error
            ? {
                data: void 0,
                status: "error",
                retry: () => {
                  g.refetch()
                },
              }
            : { data: void 0, status: "loading" }
        if (!f.some((e) => "apps" === e.name && e.enabled))
          return {
            data: { kind: "complete", setup: { appsRequiringConnection: [], importedPlugins: [] } },
            status: "ready",
          }
        let h = t(N, e),
          v = h.data
        if (null == v)
          return null != h.error
            ? {
                data: void 0,
                status: "error",
                retry: () => {
                  h.refetch()
                },
              }
            : { data: void 0, status: "loading" }
        let b = (0, u.p)({ apps: v, candidates: m })
        if (0 === b.length)
          return {
            data: { kind: "complete", setup: { appsRequiringConnection: [], importedPlugins: [] } },
            status: "ready",
          }
        let y = t(i.lb, e),
          x = y.data
        if (null == x)
          return null != y.error
            ? {
                data: void 0,
                status: "error",
                retry: () => {
                  y.refetch()
                },
              }
            : { data: void 0, status: "loading" }
        if (f.find((e) => "plugins" === e.name)?.enabled === !1) {
          let e = new Map(x.map((e) => [e.id, e]))
          return {
            data: {
              kind: "complete",
              setup: { appsRequiringConnection: b.filter((t) => !e.get(t.id)?.isAccessible), importedPlugins: [] },
            },
            status: "ready",
          }
        }
        if (e === c.fI || (0, r.hE)(e)) {
          let n = t(w, { hostId: e, apps: b })
          return "ready" !== n.status
            ? n
            : {
                status: "ready",
                data: {
                  kind: "targeted-plugins",
                  ...n.data,
                  setup: (0, k.R)({
                    candidates: m,
                    directoryApps: v,
                    plugins: n.data.plugins,
                    runtimeApps: x,
                    useCanonicalAppIds: !0,
                  }),
                },
              }
        }
        return {
          data: { candidates: m, directoryApps: v, kind: "plugin-directory", runtimeApps: x, setup: null },
          status: "ready",
        }
      })
  },
  W38p(e, t, n) {
    var a = n("niyd"),
      i = n("fo2r"),
      o = n("B81s")
    n("G5p6")
    var r = n("oeej"),
      l = n("ltay"),
      s = n("agQ0")
    function c(e) {
      return e.successes.some(p)
    }
    function d(e) {
      return "claude-cowork" !== e
    }
    function u(e) {
      return "SESSIONS" === e.itemType
    }
    function p(e) {
      return "MCP_SERVER_CONFIG" === e.itemType || "PLUGINS" === e.itemType
    }
    function m({
      allowUnknownProviderNames: e,
      appsRequiringConnection: t,
      connectors: n,
      histories: a,
      importedPlugins: i,
    }) {
      let o = (e) =>
          e
            .trim()
            .toLowerCase()
            .replaceAll(/[^a-z0-9]+/g, ""),
        r = new Set(
          a
            .filter((t) => "claude-cowork" !== t.providerId && (e || null != t.providerId))
            .flatMap((e) =>
              e.successes.flatMap((e) =>
                p(e)
                  ? [e.source, e.target, e.title].flatMap((e) => (null == e ? [] : [o(e), o(e.split("@")[0] ?? e)]))
                  : [],
              ),
            ),
        )
      for (let { codexAppId: e, name: t } of n) (r.add(o(t)), null != e && r.add(o(e)))
      let l = (...e) => e.some((e) => null != e && r.has(o(e)))
      return {
        appsRequiringConnection: t.filter((e) => l(e.id, e.name, ...e.pluginDisplayNames)),
        importedPlugins: i.filter(({ app: e, plugin: t }) =>
          l(
            e.id,
            e.name,
            ...e.pluginDisplayNames,
            t.plugin.id,
            t.plugin.name,
            t.plugin.interface?.displayName,
            t.displayName,
          ),
        ),
      }
    }
    n.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            n,
            g,
            f,
            h,
            v,
            b,
            y,
            x,
            A,
            I,
            C,
            O,
            k,
            w,
            _,
            S,
            N,
            E,
            j,
            M,
            T,
            P = (0, a.c)(63),
            { enabled: R, foregroundImport: D } = e
          P[0] !== R ? ((t = { enabled: R }), (P[0] = R), (P[1] = t)) : (t = P[1])
          let { data: L, error: U, isFetching: z, refetch: F } = (0, i._U)(r.ej, "local", t)
          P[2] !== L ? ((n = L ?? []), (P[2] = L), (P[3] = n)) : (n = P[3])
          let B = n
          P[4] !== B || P[5] !== D
            ? ((g =
                null == D
                  ? B
                  : B.filter(
                      (e) =>
                        Number(e.completedAtMs) >= D.startedAtMs &&
                        (null == e.providerId || D.providerIds.some((t) => t === e.providerId)),
                    )),
              (P[4] = B),
              (P[5] = D),
              (P[6] = g))
            : (g = P[6])
          let q = g
          P[7] !== D || P[8] !== q
            ? ((f =
                null != D &&
                q.some(
                  (e) =>
                    ("claude-code" === e.providerId ||
                      (null == e.providerId && 1 === D.providerIds.length && "claude-code" === D.providerIds[0])) &&
                    e.successes.some(u),
                )),
              (P[7] = D),
              (P[8] = q),
              (P[9] = f))
            : (f = P[9])
          let G = f,
            V = R && G
          P[10] !== V ? ((h = { enabled: V }), (P[10] = V), (P[11] = h)) : (h = P[11])
          let { data: W } = (0, i._U)(r.Vh, "local", h)
          P[12] !== W || P[13] !== G ? ((v = G ? (W ?? []) : []), (P[12] = W), (P[13] = G), (P[14] = v)) : (v = P[14])
          let K = v,
            Y = K.length > 0
          P[15] !== D?.providerIds || P[16] !== D?.providerIds.includes
            ? ((b = D?.providerIds.includes("claude-cowork")),
              (P[15] = D?.providerIds),
              (P[16] = D?.providerIds.includes),
              (P[17] = b))
            : (b = P[17])
          let H = !0 === b,
            X = R && H && !0
          P[18] !== X ? ((y = { enabled: X }), (P[18] = X), (P[19] = y)) : (y = P[19])
          let { data: Z, error: Q, isFetching: J } = (0, i._U)(l.M, "local", y),
            $ =
              X && null != D
                ? (Z?.connectors ?? []).filter(
                    (e) =>
                      "remoteMcpServersConfig" === e.source &&
                      "importedAtMs" in e &&
                      "number" == typeof e.importedAtMs &&
                      e.importedAtMs >= D.startedAtMs,
                  )
                : [],
            ee =
              Y ||
              q.some((e) =>
                e.successes.some(
                  (t) =>
                    p(t) ||
                    ("SESSIONS" === t.itemType &&
                      ("claude-cowork" === e.providerId || null == e.providerId) &&
                      $.length > 0),
                ),
              ),
            et = null == D || ee,
            en = R && et
          P[20] !== en ? ((x = { enabled: en }), (P[20] = en), (P[21] = x)) : (x = P[21])
          let ea = (0, i._U)(s.u, "local", x),
            ei = en && null != D && ea.data?.kind === "targeted-plugins" && ea.data.isFetching ? "loading" : ea.status
          P[22] !== q ? ((A = (0, r.eB)(q)), (P[22] = q), (P[23] = A)) : (A = P[23])
          let eo = A,
            er = R && eo
          P[24] !== er ? ((I = { enabled: er }), (P[24] = er), (P[25] = I)) : (I = P[25])
          let { data: el, error: es, isFetching: ec, refetch: ed } = (0, i._U)(o.lt, "local", I),
            eu = ea.data?.setup
          ;(P[26] !== eu?.appsRequiringConnection
            ? ((C = eu?.appsRequiringConnection ?? []), (P[26] = eu?.appsRequiringConnection), (P[27] = C))
            : (C = P[27]),
            P[28] !== eu?.importedPlugins
              ? ((O = eu?.importedPlugins ?? []), (P[28] = eu?.importedPlugins), (P[29] = O))
              : (O = P[29]))
          let ep = { appsRequiringConnection: C, importedPlugins: O },
            { appsRequiringConnection: em, importedPlugins: eg } =
              null == D
                ? ep
                : m({
                    ...ep,
                    allowUnknownProviderNames: D.providerIds.some(d),
                    connectors: [...$, ...K],
                    histories: q,
                  }),
            ef = et && (em.length > 0 || eg.length > 0)
          P[30] !== el?.data ? ((k = el?.data ?? []), (P[30] = el?.data), (P[31] = k)) : (k = P[31])
          let eh = k
          P[32] !== q || P[33] !== eh
            ? ((w = (0, r.W$)({ histories: q, mcpServerStatuses: eh })), (P[32] = q), (P[33] = eh), (P[34] = w))
            : (w = P[34])
          let ev = w
          P[35] !== H
            ? ((_ = (e) => (null == e.providerId ? !H : "claude-cowork" !== e.providerId)), (P[35] = H), (P[36] = _))
            : (_ = P[36])
          let eb = q.filter(_),
            ey = m({
              allowUnknownProviderNames: !1,
              appsRequiringConnection: em,
              connectors: K,
              histories: eb,
              importedPlugins: eg,
            }),
            ex = (0, r.W$)({ histories: eb, mcpServerStatuses: eh }).length > 0,
            eA = Y || eb.some(c),
            eI =
              ("ready" === ei && (ey.appsRequiringConnection.length > 0 || ey.importedPlugins.length > 0)) ||
              ex ||
              (eA && "error" === ea.status),
            eC = null == Z && null == Q,
            eO = X && (J || eC)
          P[37] !== q ? ((S = (0, r.uD)(q)), (P[37] = q), (P[38] = S)) : (S = P[38])
          let ek = S,
            ew = "ready"
          eo && null == el && (ew = null == es ? "loading" : "error")
          let e_ =
              R &&
              ((null == L && null == U) ||
                (null != D && z) ||
                (eO && !eI) ||
                (en && "loading" === ei && !(null != D && eC && "loading" === ea.status && ex)) ||
                (eo && !(null != D && ef) && ((null != D && ec) || "loading" === ew))),
            eS = null
          ;(!e_ &&
            (ef
              ? (eS = "apps")
              : ev.length > 0
                ? (eS = "mcps")
                : null != D && ee && "error" === ea.status && (eS = "apps")),
            P[39] !== ea
              ? ((N = () => {
                  "error" === ea.status && ea.retry()
                }),
                (P[39] = ea),
                (P[40] = N))
              : (N = P[40]),
            P[41] !== F
              ? ((E = () => {
                  F()
                }),
                (P[41] = F),
                (P[42] = E))
              : (E = P[42]),
            P[43] !== ed
              ? ((j = () => {
                  ed()
                }),
                (P[43] = ed),
                (P[44] = j))
              : (j = P[44]))
          let eN = en ? ei : "ready",
            eE = null == U ? "ready" : "error"
          return (
            P[45] !== ew || P[46] !== eN || P[47] !== eE
              ? ((M = { apps: eN, hooks: eE, mcps: ew }), (P[45] = ew), (P[46] = eN), (P[47] = eE), (P[48] = M))
              : (M = P[48]),
            P[49] !== em ||
            P[50] !== ee ||
            P[51] !== ek ||
            P[52] !== eo ||
            P[53] !== q ||
            P[54] !== eg ||
            P[55] !== eS ||
            P[56] !== e_ ||
            P[57] !== ev ||
            P[58] !== N ||
            P[59] !== E ||
            P[60] !== j ||
            P[61] !== M
              ? ((T = {
                  appsRequiringConnection: em,
                  hasImportedConnectorSetup: ee,
                  hasImportedHooks: ek,
                  hasImportedMcpServers: eo,
                  histories: q,
                  importedPlugins: eg,
                  initialTab: eS,
                  isLoading: e_,
                  mcpServerNamesRequiringAuthentication: ev,
                  retryImportedApps: N,
                  retryImportHistories: E,
                  retryMcpServerStatuses: j,
                  tabStatus: M,
                }),
                (P[49] = em),
                (P[50] = ee),
                (P[51] = ek),
                (P[52] = eo),
                (P[53] = q),
                (P[54] = eg),
                (P[55] = eS),
                (P[56] = e_),
                (P[57] = ev),
                (P[58] = N),
                (P[59] = E),
                (P[60] = j),
                (P[61] = M),
                (P[62] = T))
              : (T = P[62]),
            T
          )
        },
      },
    )
  },
  rxTW(e, t, n) {
    var a = n("niyd"),
      i = n("V6y6"),
      o = n("Qj3r"),
      r = n("wBBm"),
      l = n("fo2r"),
      s = n("OWtl"),
      c = n("ndjw"),
      d = n("kfGJ"),
      u = n("ZgQ4"),
      p = n("RIh2"),
      m = n("obo5"),
      g = n("N34f")
    let f = [],
      h = []
    function v(e) {
      return null != e.cwd && "" !== e.cwd
    }
    function b(e) {
      return null == e.cwd || "" === e.cwd
    }
    n.d(
      t,
      {},
      {
        e: function (e) {
          let t,
            n,
            y,
            x,
            A,
            I,
            C,
            O,
            k,
            w,
            _,
            S,
            N,
            E,
            j,
            M,
            T,
            P,
            R,
            D = (0, a.c)(78),
            {
              cacheDiscovery: L,
              detectedItems: U,
              enabled: z,
              hostId: F,
              providers: B,
              refetchOnWindowFocus: q,
              retry: G,
              sessionLimits: V,
              source: W,
              workspaceRoots: K,
            } = e,
            Y = void 0 !== L && L,
            H = void 0 === F ? d.fI : F,
            X = void 0 === W ? "settings" : W,
            Z = (0, l.gh)(s.u),
            Q = (0, l.Ul)(g.I),
            J = (0, i.jE)()
          D[0] !== H ? ((t = { hostId: H }), (D[0] = H), (D[1] = t)) : (t = D[1])
          let $ = z && !Q
          D[2] !== $ ? ((n = { enabled: $ }), (D[2] = $), (D[3] = n)) : (n = D[3])
          let { data: ee } = (0, l._U)(c.FM, t, n),
            et = ee?.roots
          if (D[4] !== Y || D[5] !== H || D[6] !== B || D[7] !== V || D[8] !== K) {
            let e = (0, p.EA)({ hostId: H, providers: B, sessionLimits: V, workspaceRoots: K })
            ;((x = o.I),
              (y = Y ? [...e, "cached"] : e),
              (D[4] = Y),
              (D[5] = H),
              (D[6] = B),
              (D[7] = V),
              (D[8] = K),
              (D[9] = y),
              (D[10] = x))
          } else ((y = D[9]), (x = D[10]))
          let en = !!Y || "always",
            ea = !Q && z && null == U,
            ei = !0 === q ? "always" : q
          ;(D[11] !== G ? ((A = null == G ? {} : { retry: G }), (D[11] = G), (D[12] = A)) : (A = D[12]),
            D[13] !== Y || D[14] !== H || D[15] !== Q || D[16] !== B || D[17] !== V || D[18] !== K
              ? ((I = async () =>
                  Q
                    ? { items: [], unsupportedProjects: [] }
                    : (0, p.Sq)({
                        cache: Y,
                        hostId: H,
                        includeHome: !0,
                        providers: B,
                        sessionLimits: V,
                        workspaceRoots: K,
                      })),
                (D[13] = Y),
                (D[14] = H),
                (D[15] = Q),
                (D[16] = B),
                (D[17] = V),
                (D[18] = K),
                (D[19] = I))
              : (I = D[19]),
            D[20] !== ea || D[21] !== ei || D[22] !== A || D[23] !== I || D[24] !== y || D[25] !== en
              ? ((C = {
                  queryKey: y,
                  staleTime: 6e4,
                  refetchOnMount: en,
                  enabled: ea,
                  refetchOnWindowFocus: ei,
                  ...A,
                  queryFn: I,
                }),
                (D[20] = ea),
                (D[21] = ei),
                (D[22] = A),
                (D[23] = I),
                (D[24] = y),
                (D[25] = en),
                (D[26] = C))
              : (C = D[26]))
          let { data: eo, isError: er, isFetching: el, refetch: es } = x(C),
            ec = Q ? f : (U ?? eo?.items ?? f)
          D[27] !== ec || D[28] !== B
            ? ((O = ec.every((e) => B.includes(e.providerId)) ? ec : ec.filter((e) => B.includes(e.providerId))),
              (D[27] = ec),
              (D[28] = B),
              (D[29] = O))
            : (O = D[29])
          let ed = O,
            eu = !Q && null == U,
            ep = eu ? (eo?.unsupportedProjects ?? h) : h
          D[30] !== ed ? ((k = ed.filter(b)), (D[30] = ed), (D[31] = k)) : (k = D[31])
          let em = k
          D[32] !== ed ? ((w = ed.filter(v)), (D[32] = ed), (D[33] = w)) : (w = D[33])
          let eg = w
          D[34] !== em || D[35] !== eg
            ? ((_ = (0, u.pH)({ homeItems: em, projectItems: eg })), (D[34] = em), (D[35] = eg), (D[36] = _))
            : (_ = D[36])
          let ef = _
          D[37] !== et || D[38] !== ef
            ? ((S = null == ef ? [] : (0, u.w_)(ef, et)), (D[37] = et), (D[38] = ef), (D[39] = S))
            : (S = D[39])
          let eh = S
          D[40] !== ef
            ? ((N = (e) => (null == ef ? [] : (0, u.Li)({ model: ef, selection: e }))), (D[40] = ef), (D[41] = N))
            : (N = D[41])
          let ev = N
          D[42] !== H || D[43] !== B || D[44] !== Z || D[45] !== V || D[46] !== X
            ? ((E = {
                mutationFn: (e) => {
                  let { importAttemptId: t, items: n } = e
                  return (0, p.gu)(Z, {
                    hostId: H,
                    importAttemptId: t,
                    items: n.filter((e) => B.includes(e.providerId)),
                    sessionLimits: V,
                    source: X,
                  })
                },
              }),
              (D[42] = H),
              (D[43] = B),
              (D[44] = Z),
              (D[45] = V),
              (D[46] = X),
              (D[47] = E))
            : (E = D[47])
          let eb = (0, r.n)(E),
            ey = !Q && z && null == U && el,
            ex = null != ef || ep.length > 0,
            eA = null != ef
          ;(D[48] !== ev || D[49] !== eb
            ? ((j = (e, t) => eb.mutateAsync({ importAttemptId: t, items: ev(e) })),
              (D[48] = ev),
              (D[49] = eb),
              (D[50] = j))
            : (j = D[50]),
            D[51] !== eb
              ? ((M = (e, t) => eb.mutateAsync({ importAttemptId: t, items: e })), (D[51] = eb), (D[52] = M))
              : (M = D[52]))
          let eI = ey && null == ef,
            eC = eu && er && null == ef,
            eO = eu && er
          return (
            D[53] !== Q || D[54] !== es
              ? ((T = async () => {
                  if (Q) return f
                  let e = await es()
                  return e.data?.items ?? f
                }),
                (D[53] = Q),
                (D[54] = es),
                (D[55] = T))
              : (T = D[55]),
            D[56] !== Q || D[57] !== U || D[58] !== J || D[59] !== es
              ? ((P = async () => {
                  if (Q) return f
                  if (null != U) return U
                  ;(0, m.c)(J)
                  let e = await es()
                  return e.data?.items ?? f
                }),
                (D[56] = Q),
                (D[57] = U),
                (D[58] = J),
                (D[59] = es),
                (D[60] = P))
              : (P = D[60]),
            D[61] !== eh ||
            D[62] !== ed ||
            D[63] !== ey ||
            D[64] !== et ||
            D[65] !== ev ||
            D[66] !== eb.isPending ||
            D[67] !== ex ||
            D[68] !== eA ||
            D[69] !== j ||
            D[70] !== M ||
            D[71] !== eI ||
            D[72] !== eC ||
            D[73] !== eO ||
            D[74] !== T ||
            D[75] !== P ||
            D[76] !== ep
              ? ((R = {
                  choices: eh,
                  detectedItems: ed,
                  existingProjectRoots: et,
                  unsupportedProjects: ep,
                  getSelectedItems: ev,
                  hasDetectedItems: ex,
                  hasImportableItems: eA,
                  importSelected: j,
                  importItems: M,
                  isDetecting: eI,
                  isDetectionFetching: ey,
                  isDetectionError: eC,
                  hasDetectionRefreshError: eO,
                  isImporting: eb.isPending,
                  refetchDetectedItems: T,
                  refreshDetectedItemsAfterImport: P,
                }),
                (D[61] = eh),
                (D[62] = ed),
                (D[63] = ey),
                (D[64] = et),
                (D[65] = ev),
                (D[66] = eb.isPending),
                (D[67] = ex),
                (D[68] = eA),
                (D[69] = j),
                (D[70] = M),
                (D[71] = eI),
                (D[72] = eC),
                (D[73] = eO),
                (D[74] = T),
                (D[75] = P),
                (D[76] = ep),
                (D[77] = R))
              : (R = D[77]),
            R
          )
        },
      },
    )
  },
  RltM(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      o = n("CtJU"),
      r = n("V7Gd")
    let l = /\bhttps?:\/\/[^\s"'<>]+/giu,
      s = /[),.;:!?]+$/u
    function c(e) {
      let t,
        n,
        o = (0, i.c)(4),
        { children: r } = e
      return (
        o[0] !== r
          ? ((t = (function (e) {
              let t = [],
                n = 0
              for (let a of e.matchAll(l)) {
                let i = a[0],
                  o = a.index,
                  r = i.replace(s, "")
                0 !== r.length &&
                  (o > n && t.push({ index: n, kind: "text", text: e.slice(n, o) }),
                  t.push({ href: r, index: o, kind: "link" }),
                  (n = o + r.length))
              }
              return (n < e.length && t.push({ index: n, kind: "text", text: e.slice(n) }), t)
            })(r).map(d)),
            (o[0] = r),
            (o[1] = t))
          : (t = o[1]),
        o[2] !== t ? ((n = (0, a.jsx)(a.Fragment, { children: t })), (o[2] = t), (o[3] = n)) : (n = o[3]),
        n
      )
    }
    function d(e) {
      switch (e.kind) {
        case "text":
          return (0, a.jsx)("span", { children: e.text }, `text-${e.index}`)
        case "link":
          return (0, a.jsx)(r.t, { href: e.href, children: e.href }, `link-${e.index}`)
      }
    }
    n.d(
      t,
      {},
      {
        S: function (e) {
          let t,
            n,
            r = (0, i.c)(5),
            { label: l, children: s } = e
          return (
            r[0] !== s
              ? ((t =
                  "string" == typeof s
                    ? (0, a.jsx)("span", { className: "min-w-0", children: (0, a.jsx)(c, { children: s }) })
                    : s),
                (r[0] = s),
                (r[1] = t))
              : (t = r[1]),
            r[2] !== l || r[3] !== t
              ? ((n = (0, a.jsx)("dl", {
                  className: "@container",
                  children: (0, a.jsx)(o.l, {
                    className: "[--detail-row-font-size:var(--codex-chat-font-size)]",
                    label: l,
                    children: t,
                  }),
                })),
                (r[2] = l),
                (r[3] = t),
                (r[4] = n))
              : (n = r[4]),
            n
          )
        },
        i: c,
      },
    )
  },
  W27Y(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      o = n("RqCy"),
      r = n("AO1f"),
      l = n("PGrW"),
      s = n("I3F6"),
      c = n("AApV"),
      d = n("VsZQ"),
      u = n("Uokk"),
      p = n("Dgwo"),
      m = n("ghCo"),
      g = n("HOLv"),
      f = n("OWtl"),
      h = n("kpIY"),
      v = n("J75w")
    n.d(
      t,
      {},
      {
        I: function (e) {
          let t,
            n,
            b,
            y,
            x,
            A,
            I,
            C,
            O,
            k,
            w,
            _,
            S = (0, i.c)(42),
            { ApprovalCard: N, conversationId: E, hostId: j, onRequestSettled: M, request: T, requestId: P } = e,
            R = (0, o.gh)(f.u),
            D = (0, d.A)(),
            L = (0, l.L7)((0, o.yv)(v.f)) ?? (0, h.TB)(v.A, !1)
          S[0] !== E || S[1] !== j || S[2] !== P
            ? ((t = JSON.stringify([j, E, P])), (S[0] = E), (S[1] = j), (S[2] = P), (S[3] = t))
            : (t = S[3])
          let U = t,
            z = (0, c.useRef)(null),
            [F, B] = (0, c.useState)(null),
            q = "high" === T.riskLevel
          S[4] !== L || S[5] !== D || S[6] !== T.subtitle
            ? ((n =
                [
                  !1 === L
                    ? D.formatMessage({
                        id: "composer.computerUseAppApproval.disclosure",
                        defaultMessage:
                          "Computer Use lets ChatGPT use apps on your computer. It may take screenshots of app contents while working. You can choose which apps ChatGPT can access, stop actions at any time, and control whether screenshots are used for training.",
                      })
                    : void 0,
                  T.subtitle,
                ]
                  .filter(Boolean)
                  .join("\n\n") || void 0),
              (S[4] = L),
              (S[5] = D),
              (S[6] = T.subtitle),
              (S[7] = n))
            : (n = S[7])
          let G = n
          S[8] !== E || S[9] !== j || S[10] !== M || S[11] !== P || S[12] !== U || S[13] !== R
            ? ((b = (e, t) => {
                let n = void 0 === t ? null : t
                z.current !== U &&
                  ((z.current = U),
                  B(U),
                  "accept" === e && R.set(v.f, !0),
                  (0, p.V)(R, j)
                    .replyWithMcpServerElicitationResponse(
                      E,
                      P,
                      (0, s.Se)(e, "accept" === e && null != n ? { persist: n } : null),
                    )
                    .then(
                      () => M(e),
                      () => {
                        z.current === U && ((z.current = null), B(null))
                      },
                    ))
              }),
              (S[8] = E),
              (S[9] = j),
              (S[10] = M),
              (S[11] = P),
              (S[12] = U),
              (S[13] = R),
              (S[14] = b))
            : (b = S[14])
          let V = b
          ;(S[15] !== q || S[16] !== T.connectorName
            ? ((y = q
                ? (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)(g.I, { className: "shrink-0 text-warning", "aria-hidden": !1, asset: r.h }),
                      (0, a.jsx)("span", {
                        className: "font-medium text-warning",
                        children: (0, a.jsx)(u.A, {
                          id: "composer.mcpToolCallApproval.elevatedRiskLabel",
                          defaultMessage: "Elevated Risk",
                        }),
                      }),
                    ],
                  })
                : (0, a.jsxs)(a.Fragment, {
                    children: [
                      (0, a.jsx)("img", {
                        alt: "",
                        className: "icon-sm rounded-[3px] object-contain",
                        draggable: !1,
                        src: m,
                      }),
                      (0, a.jsx)("span", { children: T.connectorName }),
                    ],
                  })),
              (S[15] = q),
              (S[16] = T.connectorName),
              (S[17] = y))
            : (y = S[17]),
            S[18] !== T.appDisplayName
              ? ((x = (0, a.jsx)(u.A, {
                  id: "composer.computerUseAppApproval.title.chatgpt",
                  defaultMessage: "Allow ChatGPT to use {appDisplayName}?",
                  values: { appDisplayName: T.appDisplayName },
                })),
                (S[18] = T.appDisplayName),
                (S[19] = x))
              : (x = S[19]),
            S[20] !== G
              ? ((A = G && (0, a.jsx)("span", { className: "whitespace-pre-line", children: G })),
                (S[20] = G),
                (S[21] = A))
              : (A = S[21]))
          let W = F === U
          return (
            S[22] !== V || S[23] !== T.persistModes
              ? ((I = T.persistModes.includes("always")
                  ? {
                      label: (0, a.jsx)(u.A, {
                        id: "composer.computerUseAppApproval.action.alwaysApprove",
                        defaultMessage: "Always allow",
                      }),
                      onClick: () => V("accept", "always"),
                    }
                  : void 0),
                (S[22] = V),
                (S[23] = T.persistModes),
                (S[24] = I))
              : (I = S[24]),
            S[25] === Symbol.for("react.memo_cache_sentinel")
              ? ((C = (0, a.jsx)(u.A, {
                  id: "composer.computerUseAppApproval.action.approve",
                  defaultMessage: "Allow this conversation",
                })),
                (S[25] = C))
              : (C = S[25]),
            S[26] !== V || S[27] !== T.persistModes
              ? ((O = () => {
                  V("accept", T.persistModes.includes("session") ? "session" : null)
                }),
                (S[26] = V),
                (S[27] = T.persistModes),
                (S[28] = O))
              : (O = S[28]),
            S[29] !== V
              ? ((k = () => {
                  V("decline")
                }),
                (S[29] = V),
                (S[30] = k))
              : (k = S[30]),
            S[31] !== O || S[32] !== k || S[33] !== W || S[34] !== I
              ? ((w = { isLoading: W, leadingAction: I, approveLabel: C, onApprove: O, onDeny: k }),
                (S[31] = O),
                (S[32] = k),
                (S[33] = W),
                (S[34] = I),
                (S[35] = w))
              : (w = S[35]),
            S[36] !== N || S[37] !== w || S[38] !== y || S[39] !== x || S[40] !== A
              ? ((_ = (0, a.jsx)(N, { headerContent: y, title: x, subtitle: A, actions: w })),
                (S[36] = N),
                (S[37] = w),
                (S[38] = y),
                (S[39] = x),
                (S[40] = A),
                (S[41] = _))
              : (_ = S[41]),
            _
          )
        },
      },
    )
  },
  gOnr(e, t, n) {
    var a = n("niyd"),
      i = n("RqCy"),
      o = n("PGrW"),
      r = n("AApV"),
      l = n("I1cu"),
      s = n("ipIJ"),
      c = n("Sd8U"),
      d = n("tSEg"),
      u = n("qZWE")
    n.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            n,
            p,
            m = (0, a.c)(11)
          m[0] !== e ? ((t = void 0 === e ? {} : e), (m[0] = e), (m[1] = t)) : (t = m[1])
          let { transcript: g, blockedWidgetSource: f, shouldBlockExternalEgress: h } = t,
            v = void 0 !== h && h,
            b = (0, i.gh)(d.GD),
            y = (0, i.gh)(c.PR),
            x = (0, o.L7)((0, i.yv)(u.tA)),
            A = (0, o.L7)((0, i.yv)(l.ib))
          return (
            m[2] !== A || m[3] !== f || m[4] !== y || m[5] !== x || m[6] !== b || m[7] !== v || m[8] !== g
              ? ((n = () => {
                  for (let [e, t] of ("chatgpt-thread" === b.value.routeKind &&
                    (0, s.EQ)(
                      y,
                      A.filter((e) => v || (null != f && (e.widgetSource ?? "descriptor") === f)),
                    ),
                  x))
                    (v ||
                      (null != f && (t.content.mcpAppScope.widgetSource ?? "descriptor") === f) ||
                      (null != g &&
                        t.hostedInThreadScrollLayout &&
                        t.content.conversationId === g.conversationId &&
                        !g.mcpAppIds.has(e))) &&
                      (0, u.$u)(b, e)
                }),
                (p = [A, f, g, y, x, b, v]),
                (m[2] = A),
                (m[3] = f),
                (m[4] = y),
                (m[5] = x),
                (m[6] = b),
                (m[7] = v),
                (m[8] = g),
                (m[9] = n),
                (m[10] = p))
              : ((n = m[9]), (p = m[10])),
            (0, r.useLayoutEffect)(n, p),
            null
          )
        },
      },
    )
  },
  JyWv(e, t, n) {
    var a = n("ASxG"),
      i = n("Lz8z"),
      o = n("b5As"),
      r = n("pdFc"),
      l = n("v2mk")
    let s = ["enable_notifications", "create_automation", "triage_github_prs", "catch_up_linear"],
      c = [
        "enable_notifications",
        "create_automation",
        "summarize_inbox",
        "catch_up_updates_and_blockers",
        "summarize_current_priorities",
      ],
      d = {
        product_management: "review_roadmaps_and_projects",
        design: "review_design_briefs",
        marketing: "review_campaigns",
        sales: "review_account_plans",
        finance: "review_forecasts",
        operations: "review_operating_plans",
        people_hr: "review_people_plans_and_policies",
        legal: "review_contracts_and_policies",
        student: "review_class_materials",
      },
      u = a.YOg(a.YjP().min(1))
    function p(e) {
      return (null == e ? void 0 : d[e]) ?? "review_business_and_project_plans"
    }
    function m(e, t) {
      return [...((0, r.JJ)(e) ? s : c), p(t)]
    }
    function g({
      canEnableNotifications: e,
      candidateItemIds: t,
      hideGoogleWorkspaceItems: n,
      mailProvider: a,
      plan: r,
      taskDefinitions: s,
    }) {
      let c = (0, i.tN)(a, r)
      return Array.from(new Set(t))
        .filter((t) => {
          if ("enable_notifications" === t) return e
          if (
            (0, l.E)(
              t,
              "create_project",
              "install_accounting_plugin",
              "explore_codex",
              "claude_import",
              "finish_connecting_imported_tools",
            )
          )
            return !0
          let a = s[t]
          return (
            null != a &&
            ("google" !== c || !Object.values(a.pluginSlots ?? {}).some((e) => !(0, o.sM)(e, r) || (n && o.nt.has(e))))
          )
        })
        .slice(0, 10)
    }
    n.d(
      t,
      {},
      {
        B8: "2214619544",
        OE: g,
        PL: p,
        Yx: function (e, t) {
          for (let n of null == t ? ["general"] : [t, "general"]) {
            let t = u.safeParse(e.get(n, []))
            if (t.success && t.data.length > 0) return { parameter: n, taskIds: t.data }
          }
          return null
        },
        pi: function ({
          assignmentParameter: e,
          canEnableNotifications: t,
          generalAssignment: n,
          hideGoogleWorkspaceItems: a,
          mailProvider: i,
          plan: o,
          representativeRole: r,
          roleAssignment: l,
          roles: s,
          taskDefinitions: c,
        }) {
          let d,
            p = u.safeParse(l),
            f = u.safeParse(n),
            h = p.success && p.data.length > 0 ? p.data : null,
            v = f.success && f.data.length > 0 ? f.data : null,
            b = void 0 === e ? r : e,
            y = null
          null != b && null != h ? ((y = b), (d = h)) : null != v ? ((y = "general"), (d = v)) : (d = m(s, r))
          let x = g({
            canEnableNotifications: t,
            candidateItemIds: d,
            hideGoogleWorkspaceItems: a,
            mailProvider: i,
            plan: o,
            taskDefinitions: c,
          })
          return x.length > 0
            ? { exposureParameter: y, itemIds: x }
            : {
                exposureParameter: y,
                itemIds: g({
                  canEnableNotifications: t,
                  candidateItemIds: m(s, r),
                  hideGoogleWorkspaceItems: a,
                  mailProvider: i,
                  plan: o,
                  taskDefinitions: c,
                }),
              }
        },
      },
    )
  },
  gKHu(e, t, n) {
    var a = n("H5Qk")
    let i = {
      explore_codex: {
        origin: "checked_in",
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.exploreCodex",
            defaultMessage: "Explore what your assistant can do",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.exploreCodex.prompt",
            defaultMessage: "Help me explore what you can do and suggest three useful ways to get started",
          }),
        },
      },
      create_automation: {
        origin: "checked_in",
        pluginSlots: { chatApp: "slack", mailApp: "gmail" },
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.createAutomation",
            defaultMessage: "Set up a daily update",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.createAutomation.providerPrompt",
            defaultMessage: `Create a Scheduled Task called "Weekday Morning Brief" that runs every weekday at 7:30 AM in my local time zone.

First, make a lightweight read from {chatApp} and {mailApp}. If either needs access, open its connection flow instead of asking me to connect in chat. Once connected, retry and continue.

Once both sources are connected, generate today's real brief immediately using live connected sources. If live source data is unavailable, say which source is unavailable instead of generating a dummy brief.

For the first-run output only, start with a short, celebratory confirmation that I've created my first Scheduled Task. Briefly explain what a Scheduled Task is and summarize this task's name, schedule, timezone, and connected sources in a clear, polished format. Then transition into today's brief. Keep this introduction concise, and do not repeat it on future runs.

For each run:
- Search since the last successful run, or the past 3 days if this is the first run.
- Do not rescan older items unless needed to understand a thread, document, or citation.
- For {mailApp}, search the primary inbox only. Exclude junk, deleted items, and promotional or social categories.
- For {chatApp}, prioritize DMs, mentions, threads I'm in, and high-signal channels only.
- Stop once you have enough candidates to identify the top 3\u{2013}5 important items.
- Do not perform exhaustive searches.
- Do not show connector checks, tool details, search notes, or process commentary.
- Return exactly one final response when done.

Brief format:

# Morning Brief

## Key items
- Include only the top 3\u{2013}5 items likely to need attention today.
- Combine {chatApp} and {mailApp} into one list.
- For each item, include: what it is, why it matters, suggested action, urgency, and a direct link or citation.

## Later / FYI
- Optional, max 3 bullets, only if useful.

If there are no important items in the lookback window, say: "No urgent items found."

Keep it fast, concise, and skimmable. No calendar section. No process notes.`,
          }),
        },
      },
      summarize_inbox: {
        origin: "checked_in",
        pluginSlots: { mailApp: "gmail" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({ id: "sidebarOnboardingChecklist.summarizeInbox", defaultMessage: "Summarize my inbox" }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.summarizeInbox.prompt",
            defaultMessage: "Summarize my unread emails and draft responses",
          }),
        },
      },
      triage_github_prs: {
        origin: "checked_in",
        pluginSlots: { codeHost: "github" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({ id: "sidebarOnboardingChecklist.triageGithubPrs", defaultMessage: "Triage GitHub PRs" }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.triageGithubPrs.prompt",
            defaultMessage: "Inspect PRs, triage issues, debug failing checks, and prepare code changes for review",
          }),
        },
      },
      catch_up_updates_and_blockers: {
        origin: "checked_in",
        pluginSlots: { chatApp: "slack" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.catchUpUpdatesAndBlockers",
            defaultMessage: "Catch me up on updates and blockers",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.catchUpUpdatesAndBlockers.prompt",
            defaultMessage: "catch me up on recent decisions and open questions.",
          }),
        },
      },
      catch_up_linear: {
        origin: "checked_in",
        pluginSlots: { projectTracker: "linear" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({ id: "sidebarOnboardingChecklist.catchUpLinear", defaultMessage: "Catch me up on Linear" }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.catchUpLinear.prompt",
            defaultMessage:
              "Summarize recent activity on my assigned Linear issues. Highlight decisions, blockers, changed priorities, and anything waiting on me. Suggest next steps.",
          }),
        },
      },
      summarize_current_priorities: {
        origin: "checked_in",
        pluginSlots: { workspaceApp: "notion" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.summarizeCurrentPriorities",
            defaultMessage: "Summarize current priorities",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.summarizeCurrentPriorities.prompt",
            defaultMessage: "Create a Notion doc summarizing my current priorities and next steps",
          }),
        },
      },
      review_business_and_project_plans: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans",
            defaultMessage: "Review the latest plans",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.prompt",
            defaultMessage: "review the latest business or project results and plans, and flag opportunities",
          }),
        },
      },
      review_roadmaps_and_projects: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.productManagement",
            defaultMessage: "Review roadmaps and projects",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.productManagement.prompt",
            defaultMessage:
              "review recent roadmap docs, specs, research summaries, metrics, and planning docs. Summarize changes, risks, open questions, and recommended product decisions.",
          }),
        },
      },
      review_design_briefs: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.design",
            defaultMessage: "Review design briefs",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.design.prompt",
            defaultMessage:
              "review recent briefs, research summaries, brand guidelines, and launch docs. Summarize goals, constraints, feedback, risks, and next design moves.",
          }),
        },
      },
      review_campaigns: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.marketing",
            defaultMessage: "Review campaigns",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.marketing.prompt",
            defaultMessage:
              "review recent campaign briefs, messaging docs, creative assets, content calendars, and performance readouts. Summarize changes, opportunities, risks, and next actions.",
          }),
        },
      },
      review_account_plans: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.sales",
            defaultMessage: "Review account plans",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.sales.prompt",
            defaultMessage:
              "review recent account plans, call notes, proposals, QBR decks, and pipeline reviews. Summarize deal changes, risks, and next sales actions.",
          }),
        },
      },
      review_forecasts: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.finance",
            defaultMessage: "Review forecasts",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.finance.prompt",
            defaultMessage:
              "review recent forecasts, budgets, models, business reviews, and performance readouts. Summarize changes, assumptions, risks, and recommended finance actions.",
          }),
        },
      },
      review_operating_plans: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.operations",
            defaultMessage: "Review operating plans",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.operations.prompt",
            defaultMessage:
              "review recent trackers, project plans, SOPs, status reports, and operating reviews. Summarize changes, blockers, risks, owners, and next actions.",
          }),
        },
      },
      review_people_plans_and_policies: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.peopleHr",
            defaultMessage: "Review plans and policies",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.peopleHr.prompt",
            defaultMessage:
              "review recent hiring plans, onboarding docs, policy drafts, survey summaries, and manager guides. Summarize changes, gaps, risks, and next People actions.",
          }),
        },
      },
      review_contracts_and_policies: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.legal",
            defaultMessage: "Review contracts and policies",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.legal.prompt",
            defaultMessage:
              "review recent contracts, redlines, policy drafts, negotiation notes, and approval docs. Summarize key changes, obligations, risks, and next legal actions.",
          }),
        },
      },
      review_class_materials: {
        origin: "checked_in",
        pluginSlots: { fileStorageApp: "google-drive" },
        prependPluginMentions: !0,
        messages: {
          label: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.student",
            defaultMessage: "Review class materials",
          }),
          prompt: (0, a.zR)({
            id: "sidebarOnboardingChecklist.reviewLatestPlans.student.prompt",
            defaultMessage:
              "review recent lecture notes, readings, assignments, project docs, and shared class materials. Summarize key points, deadlines, gaps, and next study steps.",
          }),
        },
      },
    }
    n.d(t, {}, { i: i })
  },
  k6B9(e, t, n) {
    var a = n("meUz"),
      i = n("HJEB"),
      o = n("H5Qk"),
      r = n("YWcr"),
      l = n("rS3J"),
      s = n("Lz8z"),
      c = n("JyWv"),
      d = n("gKHu"),
      u = n("WUxr")
    let p = { "chatgpt-for-finance": "ChatGPT Financial Services" },
      m = "Plugin_60db802073a48191b7256d1c268d7a47",
      g = [
        {
          id: "install_accounting_plugin",
          action: "install_accounting_plugin",
          message: (0, o.zR)({
            id: "sidebarOnboardingChecklist.installAccountingPlugin",
            defaultMessage: "Install the Accounting plugin",
          }),
        },
        {
          id: "enable_notifications",
          action: "enable_notifications",
          message: (0, o.zR)({
            id: "sidebarOnboardingChecklist.enableNotifications",
            defaultMessage: "Enable notifications",
          }),
        },
        {
          id: "create_project",
          action: "create_project",
          message: (0, o.zR)({ id: "sidebarOnboardingChecklist.createProject", defaultMessage: "Create a project" }),
        },
        {
          id: "claude_import",
          action: "import_claude",
          message: (0, o.zR)({
            id: "sidebarOnboardingChecklist.importFromClaude",
            defaultMessage: "Import from Claude",
          }),
        },
      ],
      f = {
        install_accounting_plugin: "sidebar_accounting_plugin",
        create_project: "sidebar_project",
        import_claude: "sidebar_claude_import",
        enable_notifications: "sidebar_notification",
      }
    function h(e, t) {
      return "string" == typeof e.message ? e.message : t.formatMessage(e.message)
    }
    function v(e) {
      return (0, l.xR)(e.label, (0, r.vt)(e.pluginId))
    }
    function b(e, t, n) {
      return "string" != typeof e.prompt ? t.formatMessage(e.prompt, n) : y(e.prompt, n)
    }
    function y(e, t) {
      let n = e
      for (let [e, a] of Object.entries(t ?? {})) n = n.replaceAll(`{${e}}`, a)
      return n
    }
    n.d(
      t,
      {},
      {
        EU: function (e, t) {
          let n = b(e, t, e.promptValues)
          return !0 !== e.prependPluginMentions || null == e.pluginMentions
            ? n
            : `${e.pluginMentions.map(v).join(" ")} ${n}`
        },
        HV: function ({ items: e, remotePluginIdsByName: t }) {
          let n = new Map()
          for (let i of e)
            if ("start_prompt" === i.action)
              for (let e of i.pluginMentions ?? []) {
                let i = (0, a.zAW)(e.pluginId),
                  o = null == i ? e.pluginId : e.pluginId.slice(0, -i.length - 1),
                  r = t?.[e.pluginId] ?? t?.[o]
                null != r && n.set(e.pluginId, r)
              }
          return n
        },
        N3: h,
        S_: function ({
          items: e,
          locale: t,
          mailProvider: n,
          plan: o = null,
          representativeRole: r = null,
          taskDefinitions: l,
        }) {
          let m = [],
            h = (0, s.tN)(n, o)
          for (let n of e) {
            let e,
              o,
              b,
              y,
              x,
              { id: A } = n,
              I = g.find((e) => e.id === A)
            if (null != I) {
              m.push({ ...I, message: n.snapshot?.type === f[I.action] ? n.snapshot.label : I.message })
              continue
            }
            let C = "review_latest_plans" === A ? (0, c.PL)(r) : A,
              O = "explore_codex" === A ? d.i.explore_codex : l[C],
              k = "review_latest_plans" === A || n.snapshot?.type !== "sidebar" ? null : n.snapshot,
              w = !1
            if (null != k)
              ((o = k.instructions),
                (b = !0 === k.isAutoSubmitEnabled),
                (e = k.label),
                (y = k.pluginSlots),
                (w = !0 === k.prependPluginMentions),
                (x = k.prompt))
            else {
              if (null == O) continue
              ;((e = (0, u.oy)(O, "label", t)),
                (o = "remote" === O.origin ? O.instructions : void 0),
                (b = "remote" !== O.origin || !1 !== O.is_auto_submit_enabled),
                (y = O.pluginSlots),
                (w = "checked_in" === O.origin && !0 === O.prependPluginMentions),
                (x = (0, u.oy)(O, "prompt", t)))
            }
            let _ = {
              action: "start_prompt",
              id: A,
              instructions: o,
              isAutoSubmitEnabled: b,
              message: e,
              pluginSlots: y,
              prependPluginMentions: w,
              prompt: x,
            }
            if (null == y) {
              m.push(_)
              continue
            }
            let S = {},
              N = []
            for (let [e, t] of Object.entries(y)) {
              let n = (function (e) {
                let t = (0, a.zAW)(e),
                  n = null == t ? e : e.slice(0, -t.length - 1)
                return { label: `@${p[n] ?? (0, i.l)(n)}`, pluginId: null == t ? `${e}@${a.xiH}` : e }
              })((0, s.H3)(t, h))
              ;((S[e] = v(n)), N.push(n))
            }
            m.push({ ..._, pluginMentions: N, promptValues: S })
          }
          return m
        },
        _5: m,
        dk: function (e) {
          return null == e.instructions ? void 0 : y(e.instructions, e.promptValues)
        },
        jd: function (e, t) {
          if ("start_prompt" !== e.action) return { type: f[e.action], label: h(e, t) }
          let n =
            null == e.pluginSlots ? void 0 : Object.fromEntries(Object.keys(e.pluginSlots).map((e) => [e, `{${e}}`]))
          return {
            type: "sidebar",
            isAutoSubmitEnabled: !1 !== e.isAutoSubmitEnabled,
            instructions: e.instructions,
            label: h(e, t),
            pluginSlots: e.pluginSlots,
            prependPluginMentions: !0 === e.prependPluginMentions || void 0,
            prompt: b(e, t, n),
          }
        },
        r1: function ({ disabledRemotePluginIds: e, enabled: t, items: n, remotePluginIds: a }) {
          return t
            ? n.filter(
                (t) =>
                  "start_prompt" !== t.action ||
                  !t.pluginMentions?.some(({ pluginId: t }) => {
                    let n = a.get(t)
                    return null != n && e.has(n)
                  }),
              )
            : n
        },
        vI: function (e) {
          if ("install_accounting_plugin" === e.action) return m
          if ("start_prompt" !== e.action || e.pluginMentions?.length !== 1) return null
          let [t] = e.pluginMentions,
            n = (0, a.zAW)(t.pluginId)
          return null == n ? t.pluginId : t.pluginId.slice(0, -n.length - 1)
        },
      },
    )
  },
  WUxr(e, t, n) {
    var a = n("ASxG"),
      i = n("lphL"),
      o = n("OTo7")
    n("gKHu")
    let r = new Set([
        "create_project",
        "enable_notifications",
        "explore_codex",
        "finish_connecting_imported_tools",
        "install_accounting_plugin",
        "review_latest_plans",
        "claude_import",
        ...o.wJ,
      ]),
      l = a.Ikc({
        id: a.YjP().min(1),
        defaultMessage: a.YjP().min(1),
        description: a.YjP().min(1),
        translations: a.g1P(a.YjP(), a.YjP().min(1)).optional(),
      }),
      s = a
        .Ikc({
          kind: a.euz("prompt").optional(),
          is_auto_submit_enabled: a.zMY().optional(),
          instructions: a.YjP().min(1).optional(),
          remotePluginIds: a
            .g1P(a.YjP().min(1), a.YjP().min(1))
            .optional()
            .catch(void 0),
          pluginSlots: a.g1P(a.YjP().min(1), a.YjP().min(1)).optional(),
          messages: a.Ikc({ label: l, prompt: l }),
        })
        .superRefine((e, t) => {
          ;[e.messages.label.defaultMessage, ...Object.values(e.messages.label.translations ?? {})].some(
            (e) => d(e)?.size !== 0,
          ) &&
            t.addIssue({ code: "custom", message: "Label copy cannot contain variables", path: ["messages", "label"] })
          let n = new Set(Object.keys(e.pluginSlots ?? {})),
            a = d(e.instructions ?? ""),
            i = [e.messages.prompt.defaultMessage, ...Object.values(e.messages.prompt.translations ?? {})]
          ;(null == a ||
            i.some((e) => {
              let t = d(e)
              if (null == t) return !0
              let i = new Set([...a, ...t])
              return i.size !== n.size || Array.from(n).some((e) => !i.has(e))
            })) &&
            t.addIssue({
              code: "custom",
              message: "Prompt and instruction variables must exactly match pluginSlots",
              path: ["pluginSlots"],
            })
        }),
      c = a.g1P(a.YjP().min(1), a.L5J())
    function d(e) {
      let t = new Set(),
        n = e.replace(/\{([A-Za-z][A-Za-z0-9_]*)\}/g, (e, n) => (t.add(n), ""))
      return /[{}]/.test(n) ? null : t
    }
    n.d(
      t,
      {},
      {
        GX: function (e) {
          return Object.fromEntries(
            Object.values(e).flatMap((e) => ("remote" === e.origin ? Object.entries(e.remotePluginIds ?? {}) : [])),
          )
        },
        oy: function (e, t, n) {
          if ("checked_in" === e.origin) return e.messages[t]
          let a = e.messages[t]
          return {
            id: `${a.id}.statsig.${n}`,
            defaultMessage: a.translations?.[i.X[n] ?? n] ?? a.defaultMessage,
            description: a.description,
          }
        },
        rP: function (e) {
          let t = c.safeParse(e)
          if (!t.success) return {}
          let n = {}
          for (let [e, a] of Object.entries(t.data)) {
            if (r.has(e)) continue
            let t = s.safeParse(a)
            t.success && (n[e] = { ...t.data, origin: "remote" })
          }
          return n
        },
      },
    )
  },
  kEpr(e, t, n) {
    var a = n("fo2r"),
      i = n("OWtl")
    let o = (0, a.vP)(i.u, !1),
      r = (0, a.vP)(i.u, !1)
    n.d(t, {}, { i: r, s: o })
  },
  WWNi(e, t, n) {
    let a
    var i = n("fo2r"),
      o = n("OWtl"),
      r = n("kEpr")
    let l = (0, i.vP)(o.u, "not-determined")
    function s() {
      ;(clearTimeout(a), (a = void 0))
    }
    n.d(
      t,
      {},
      {
        l7: function (e) {
          ;(e.set(l, "disabled"),
            s(),
            (a = setTimeout(() => {
              ;((a = void 0), e.set(r.i, !1), e.set(r.s, !0))
            }, 2e3)))
        },
        mt: l,
        uZ: function (e) {
          ;(s(), e.set(r.i, !1), e.set(r.s, !0))
        },
      },
    )
  },
  lphL(e, t, n) {
    n.d(
      t,
      {},
      {
        X: {
          "bg-BG": "bg",
          "bn-BD": "bn",
          "bs-BA": "bs",
          "ca-ES": "ca",
          "cs-CZ": "cs",
          "da-DK": "da",
          "de-DE": "de",
          "el-GR": "el",
          "es-419": "es-419",
          "es-ES": "es",
          "et-EE": "et",
          "fi-FI": "fi",
          "fr-CA": "fr-CA",
          "fr-FR": "fr",
          "gu-IN": "gu",
          "hi-IN": "hi",
          "hr-HR": "hr",
          "hu-HU": "hu",
          "hy-AM": "hy",
          "id-ID": "id",
          "is-IS": "is",
          "it-IT": "it",
          "ja-JP": "ja",
          "ka-GE": "ka",
          "kn-IN": "kn",
          "ko-KR": "ko",
          "lv-LV": "lv",
          "mk-MK": "mk",
          "mr-IN": "mr",
          "ms-MY": "ms",
          "my-MM": "my",
          "nb-NO": "nb",
          "nl-NL": "nl",
          "pl-PL": "pl",
          "pt-BR": "pt",
          "pt-PT": "pt-PT",
          "ro-RO": "ro",
          "ru-RU": "ru",
          "sk-SK": "sk",
          "sl-SI": "sl",
          "so-SO": "so",
          "sq-AL": "sq",
          "sr-RS": "sr",
          "sv-SE": "sv",
          "sw-TZ": "sw",
          "ta-IN": "ta",
          "te-IN": "te",
          "th-TH": "th",
          "tr-TR": "tr",
          "uk-UA": "uk",
          "vi-VN": "vi",
          "zh-CN": "zh",
          "zh-HK": "zh-HK",
          "zh-TW": "zh-Hant",
        },
      },
    )
  },
  Lz8z(e, t, n) {
    var a = n("fo2r"),
      i = n("GaA7"),
      o = n("q77y"),
      r = n("OWtl"),
      l = n("rvFo"),
      s = n("vw1R")
    let c = {
        gmail: "outlook-email",
        "google-calendar": "outlook-calendar",
        "google-drive": "sharepoint",
        slack: "teams",
      },
      d = ["mail-provider", "email-domain"],
      u = (0, a.vU)(r.u, (e) => ({
        enabled: null != e,
        queryKey: [...d, e],
        queryFn: ({ signal: t }) => {
          let n = i.appServices?.mailProvider
          return null == e || null == n ? Promise.resolve(null) : (0, o.P)(n.getForEmailDomain(e), t)
        },
        retry: 2,
        staleTime: l.D.FIVE_MINUTES,
      }))
    n.d(
      t,
      {},
      {
        H3: function (e, t) {
          return "microsoft" !== t ? e : (c[e] ?? e)
        },
        dm: u,
        lp: function ({ debugOverride: e, detectedProvider: t, emailDomain: n, isError: a }) {
          return e ?? t ?? (null === t || null == n || a ? "other" : null)
        },
        rm: function (e) {
          if (null == e) return null
          let t = e.lastIndexOf("@")
          if (t <= 0) return null
          let n = e
            .slice(t + 1)
            .trim()
            .toLowerCase()
          return 0 === n.length ? null : n
        },
        tN: function (e, t) {
          return "other" !== e ? e : (0, s.o)(t) ? "microsoft" : "google"
        },
      },
    )
  },
  b5As(e, t, n) {
    var a = n("LjYy")
    let i = new Set(["gmail", "google-calendar", "google-drive"]),
      o = new Set([a.x.FREE, a.x.GO])
    n.d(
      t,
      {},
      {
        Po: function (e, t) {
          return "chatgpt" === t || (0 === e.apps.length && 0 === e.appTemplates.length)
        },
        nt: i,
        sM: function (e, t) {
          return !("google-drive" === e && null != t && o.has(t))
        },
      },
    )
  },
  Mnx9(e, t, n) {
    n.d(
      t,
      {},
      {
        n: function (e, t = e) {
          let n = globalThis.window?.electronBridge?.desktopUserAgent,
            a =
              null != e &&
              null != t &&
              (e.length > 0 || t.length > 0) &&
              [e, t].every((e) => e.length <= 100 && e.every((e) => /^[A-Za-z0-9_-]+$/.test(e)))
                ? `${e.join(",")};${t.join(",")}`
                : null
          return {
            "x-openai-use-sheep": "1",
            ...(n && null != a && a.length <= 4096 ? { "x-openai-project-tracker-experiment-v1": a } : {}),
            ...(n ? { "User-Agent": n } : {}),
          }
        },
      },
    )
  },
  BHkq(e, t, n) {
    var a = n("alUj"),
      i = n("niyd")
    n.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            n,
            o,
            r = (0, i.c)(7),
            { answer: l, attachment: s } = e
          return (
            r[0] !== s ? ((t = null != s && (0, a.jsx)(s, {})), (r[0] = s), (r[1] = t)) : (t = r[1]),
            r[2] !== l
              ? ((n = (0, a.jsx)("div", {
                  className: "flex w-full justify-end",
                  children: (0, a.jsx)("span", { className: "rounded-3xl bg-text/5 px-3 py-2", children: l }),
                })),
                (r[2] = l),
                (r[3] = n))
              : (n = r[3]),
            r[4] !== t || r[5] !== n
              ? ((o = (0, a.jsxs)("div", { className: "flex flex-col gap-2", children: [t, n] })),
                (r[4] = t),
                (r[5] = n),
                (r[6] = o))
              : (o = r[6]),
            o
          )
        },
      },
    )
  },
  S1hE(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      o = n("AApV"),
      r = n("GwrJ")
    n.d(
      t,
      {},
      {
        H: function (e) {
          let t,
            n,
            l,
            s,
            c,
            d,
            u = (0, i.c)(25),
            {
              animate: p,
              children: m,
              className: g,
              completionFallbackMs: f,
              components: h,
              fadeSegmentDelayMs: v,
              onComplete: b,
            } = e,
            y = void 0 === f ? 2500 : f,
            x = void 0 === v ? 24 : v,
            A = (0, o.useRef)(null)
          u[0] !== b
            ? ((t = () => {
                b?.()
              }),
              (u[0] = b),
              (u[1] = t))
            : (t = u[1])
          let I = (0, o.useEffectEvent)(t),
            C = null != b
          return (
            u[2] !== p || u[3] !== I || u[4] !== y || u[5] !== C
              ? ((n = () => {
                  if (!p || !C) return
                  let e = window.setTimeout(() => {
                    A.current === e && ((A.current = null), I())
                  }, y)
                  return (
                    (A.current = e),
                    () => {
                      ;(window.clearTimeout(e), A.current === e && (A.current = null))
                    }
                  )
                }),
                (u[2] = p),
                (u[3] = I),
                (u[4] = y),
                (u[5] = C),
                (u[6] = n))
              : (n = u[6]),
            u[7] !== p || u[8] !== m || u[9] !== y || u[10] !== C
              ? ((l = [p, m, y, C]), (u[7] = p), (u[8] = m), (u[9] = y), (u[10] = C), (u[11] = l))
              : (l = u[11]),
            (0, o.useEffect)(n, l),
            u[12] !== p || u[13] !== C || u[14] !== b
              ? ((s = (e) => {
                  if (!p || !C || null == A.current || !(e.target instanceof HTMLElement)) return
                  let t = e.target.style.getPropertyValue("--fade-delay")
                  if ("" === t) return
                  let n = Number.parseFloat(t)
                  Array.from(e.currentTarget.querySelectorAll('[style*="--fade-delay"]')).some(
                    (e) => Number.parseFloat(e.style.getPropertyValue("--fade-delay")) > n,
                  ) || (window.clearTimeout(A.current), (A.current = null), b())
                }),
                (u[12] = p),
                (u[13] = C),
                (u[14] = b),
                (u[15] = s))
              : (s = u[15]),
            u[16] !== p || u[17] !== m || u[18] !== g || u[19] !== h || u[20] !== x
              ? ((c = (0, a.jsx)(r.K, {
                  className: g,
                  components: h,
                  fadeSegmentDelayMs: x,
                  fadeSegmentMaxDelayMs: 800,
                  isStreaming: p,
                  children: m,
                })),
                (u[16] = p),
                (u[17] = m),
                (u[18] = g),
                (u[19] = h),
                (u[20] = x),
                (u[21] = c))
              : (c = u[21]),
            u[22] !== s || u[23] !== c
              ? ((d = (0, a.jsx)("div", { onAnimationEnd: s, children: c })), (u[22] = s), (u[23] = c), (u[24] = d))
              : (d = u[24]),
            d
          )
        },
      },
    )
  },
  UbHS(e, t, n) {
    var a = n("fo2r"),
      i = n("OWtl"),
      o = n("HriZ")
    let r = (0, a.z8)("OnboardingScope", { parent: i.u }),
      l = (0, a.vP)(r, () => o.bJ.Start),
      s = (0, a.vP)(r, () => null),
      c = (0, a.vP)(r, () => null),
      d = (0, a.vP)(r, !1),
      u = (0, a.vP)(r, !1),
      p = (0, a.vP)(r, () => null),
      m = (0, a.vP)(r, () => null)
    n.d(t, {}, { Cj: s, KI: u, MD: r, Xp: p, iq: m, u6: d, w3: c, zG: l })
  },
  HriZ(e, t, n) {
    var a = n("ASxG"),
      i = n("j6in"),
      o = n("OTo7"),
      r = n("IZMR")
    let l = [
        "default",
        "engineering",
        "product_management",
        "finance",
        "marketing",
        "sales",
        "operations",
        "people_hr",
        "legal",
        "data_science",
        "design",
        "student",
        "something_else",
      ],
      s = ["coding", "non_coding"],
      c = a.Ikc({
        roleSelectionSkipped: a.euz(!0).optional(),
        state: a.Ikc({
          completedOnboardingEntrypoint: a.euz("life_sciences").optional(),
          completedConversationalOnboarding: a.euz(!0).optional(),
          completedConversationalOnboardingTaskId: o.Ll.nullable().optional(),
          completedConversationalOnboardingTaskSnapshot: o.MV.nullable().optional(),
          conversationalOnboardingSkipped: a.zMY().optional(),
          onboardingCreditRewardWarningShown: a.zMY().optional(),
          roles: a.YOg(a.k5n(l)),
          personalizedSuggestionsEnabled: a.zMY(),
          workMode: a.k5n(s).nullable(),
        }),
        options: a.Ikc({ focusComposer: a.zMY().optional(), prefillPrompt: a.YjP().optional() }).optional(),
      }),
      d = {
        Start: "start",
        WelcomeAnimation: "welcome-animation",
        FinanceWelcome: "finance-welcome",
        RosalindWelcome: "rosalind-welcome",
        TeenWelcome: "teen-welcome",
        TeenInterests: "teen-interests",
        TeenPrompts: "teen-prompts",
        ConversationalOnboarding: "conversational-onboarding",
        RoleSelection: "role-selection",
        AgentMigrationSourceSelection: "agent-migration-source-selection",
        AgentMigrationItemSelection: "agent-migration-item-selection",
        Complete: "complete",
      },
      u = a.Ikc({ step: a.euz(d.FinanceWelcome) }),
      p = a.Ikc({ step: a.euz(d.RosalindWelcome), continueWithoutLifeSciencesRole: a.euz(!0).optional() }),
      m = a.Ikc({ step: a.euz(d.TeenWelcome) }),
      g = a.Ikc({ step: a.euz(d.TeenInterests), interests: a.YOg(a.k5n(r.Z)) }),
      f = a.Ikc({ step: a.euz(d.TeenPrompts), completion: c }),
      h = a.Ikc({
        step: a.euz(d.ConversationalOnboarding),
        completedOnboardingEntrypoint: a.euz("life_sciences").optional(),
        completedConversationalOnboardingTaskId: o.Ll.nullable(),
        completedConversationalOnboardingTaskSnapshot: o.MV.nullable(),
        onboardingCreditRewardWarningShown: a.zMY(),
        roles: a.YOg(a.k5n(l)),
        personalizedSuggestionsEnabled: a.zMY(),
        skipRemainingOnboarding: a.zMY(),
        conversationalOnboardingSkipped: a.zMY().optional(),
        workMode: a.k5n(s).nullable(),
      }),
      v = a.Ikc({
        step: a.euz(d.RoleSelection),
        roles: a.YOg(a.k5n(l)),
        personalizedSuggestionsEnabled: a.zMY(),
        skipped: a.euz(!0).optional(),
        workMode: a.k5n(s).nullable(),
      }),
      b = a.Ikc({
        step: a.euz(d.AgentMigrationSourceSelection),
        providerIds: a.YOg(a.k5n(i.t_)),
        skipped: a.zMY().optional(),
      }),
      y = a.Ikc({ step: a.euz(d.AgentMigrationItemSelection), action: a.k5n(["imported", "skipped"]) }),
      x = a.gMt("step", [u, p, m, g, f, h, v, b, y])
    n.d(t, {}, { Ev: x, bJ: d })
  },
  IZMR(e, t, n) {
    n.d(
      t,
      {},
      {
        J: function (e, t) {
          return e.includes(t) ? e.filter((e) => e !== t) : [...e, t]
        },
        Z: [
          "animals",
          "fitness",
          "school",
          "art_creative",
          "beauty_style",
          "science",
          "money",
          "gaming",
          "music",
          "sports",
          "coding",
          "other",
        ],
      },
    )
  },
  P8f7(e, t, n) {
    n.d(
      t,
      {},
      {
        F: function ({
          platform: e,
          getComputerUseStatus: t,
          computerUseAvailable: n,
          computerHistoryAvailable: a,
          getComputerHistoryStatus: i,
          isComputerHistoryAvailabilityLoading: o,
          localFilesAvailable: r,
          getLocalFilesStatus: l,
        }) {
          return [
            {
              id: "computer-history",
              status: "macOS" === e && a ? i() : "macOS" === e && o ? "checking" : "unavailable",
            },
            { id: "computer-use", status: n ? t() : "unavailable" },
            { id: "local-files", status: r ? l() : "unavailable" },
          ]
        },
        R: function (e) {
          return e.some(({ status: e }) => "checking" === e)
            ? null
            : e.filter(({ status: e }) => "enabled" !== e && "unavailable" !== e).map(({ id: e }) => e)
        },
      },
    )
  },
  A5O4(e, t, n) {
    var a = n("iRMi"),
      i = n("yGJW"),
      o = n("WFY2")
    let r = new WeakMap(),
      l = new WeakMap()
    function s(e) {
      return l.get(e.node)
    }
    function c(e, t) {
      u(
        e,
        t,
        a.CodexConversationalOnboardingFailureKind.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_PLUGIN_UNAVAILABLE,
      )
    }
    function d({ scope: e, action: t, failureKind: n, selectedTask: o }) {
      ;(0, i.yy)(e, a.CodexConversationalOnboardingLifecycleEvent, {
        action: t,
        failureKind: n,
        sourceAttributionId: s(e),
        taskId: o ?? void 0,
        taskType: null == o ? void 0 : f(o),
      })
    }
    function u(e, t, n, i = "task") {
      p({
        scope: e,
        accessType: g(t),
        action:
          "capability" === i
            ? a.CodexConversationalOnboardingAccessAction.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_FAILED
            : a.CodexConversationalOnboardingAccessAction.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FAILED,
        failureKind: n,
        task: t,
      })
    }
    function p({ scope: e, accessType: t, action: n, failureKind: o, task: r }) {
      ;(0, i.yy)(e, a.CodexConversationalOnboardingAccessEvent, {
        accessType: t,
        action: n,
        failureKind: o,
        sourceAttributionId: s(e),
        taskId: r,
        taskType: null == r ? void 0 : f(r),
      })
    }
    function m({ scope: e, action: t, failureKind: n, task: o }) {
      ;(0, i.yy)(e, a.CodexConversationalOnboardingExecutionEvent, {
        action: t,
        failureKind: n,
        sourceAttributionId: s(e),
        taskId: o,
        taskType: f(o),
      })
    }
    function g(e) {
      switch (e) {
        case "computer_use":
          return a.CodexConversationalOnboardingAccessType.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_COMPUTER_USE
        case "desktop_note":
          return a.CodexConversationalOnboardingAccessType.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_DESKTOP
        case "csv_chart":
        case "data_science_csv_chart":
          return a.CodexConversationalOnboardingAccessType.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_CSV_PICKER
        case "hold_next_free_hour":
        case "hold_next_free_hour_personalized":
          return a.CodexConversationalOnboardingAccessType.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_CALENDAR_APP
        case "send_message_to_self":
        case "send_message_to_self_personalized":
          return a.CodexConversationalOnboardingAccessType.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_MESSAGING_APP
        default:
          return a.CodexConversationalOnboardingAccessType.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_UNSPECIFIED
      }
    }
    function f(e) {
      switch (e) {
        case "computer_use":
          return a.CodexConversationalOnboardingTaskType.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_COMPUTER_USE
        case "desktop_note":
          return a.CodexConversationalOnboardingTaskType.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_DESKTOP_NOTE
        case "csv_chart":
        case "data_science_csv_chart":
          return a.CodexConversationalOnboardingTaskType.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_CSV_CHART
        case "hold_next_free_hour":
        case "hold_next_free_hour_personalized":
          return a.CodexConversationalOnboardingTaskType.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_HOLD_NEXT_FREE_HOUR
        case "send_message_to_self":
        case "send_message_to_self_personalized":
          return a.CodexConversationalOnboardingTaskType.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_SEND_MESSAGE_TO_SELF
        default:
          return a.CodexConversationalOnboardingTaskType.CODEX_CONVERSATIONAL_ONBOARDING_TASK_TYPE_UNSPECIFIED
      }
    }
    n.d(
      t,
      {},
      {
        $e: function (e, t) {
          ;(0, i.yy)(e, a.CodexConversationalOnboardingRoleEvent, {
            action: a.CodexConversationalOnboardingRoleAction.CODEX_CONVERSATIONAL_ONBOARDING_ROLE_ACTION_SELECTED,
            roleType: t,
            sourceAttributionId: s(e),
          })
        },
        $z: function (e, t, n) {
          m({
            scope: e,
            action:
              n?.isRevert === !0
                ? a.CodexConversationalOnboardingExecutionAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_REVERT_STARTED
                : a.CodexConversationalOnboardingExecutionAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_STARTED,
            task: t,
          })
        },
        BZ: function (e) {
          ;(l.set(e.node, crypto.randomUUID()),
            d({
              scope: e,
              action:
                a.CodexConversationalOnboardingLifecycleAction.CODEX_CONVERSATIONAL_ONBOARDING_LIFECYCLE_ACTION_STARTED,
            }))
        },
        CQ: function (e, t, n = "task") {
          u(
            e,
            t,
            a.CodexConversationalOnboardingFailureKind.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_REQUEST_FAILED,
            n,
          )
        },
        I_: function (e, t) {
          ;(0, i.yy)(e, a.CodexConversationalOnboardingTaskEvent, {
            action: a.CodexConversationalOnboardingTaskAction.CODEX_CONVERSATIONAL_ONBOARDING_TASK_ACTION_SELECTED,
            sourceAttributionId: s(e),
            taskType: f(t),
            taskId: t,
          })
        },
        J4: function (e, t, n = "task") {
          p({
            scope: e,
            accessType: g(t),
            action:
              "capability" === n
                ? a.CodexConversationalOnboardingAccessAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_COMPLETED
                : a.CodexConversationalOnboardingAccessAction.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_COMPLETED,
            task: t,
          })
        },
        Kj: function (e, t) {
          m({
            scope: e,
            action:
              a.CodexConversationalOnboardingExecutionAction.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_FAILED,
            failureKind:
              a.CodexConversationalOnboardingFailureKind
                .CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_COMPLETION_MISSING,
            task: t,
          })
        },
        Lu: function (e, t) {
          m({
            scope: e,
            action:
              a.CodexConversationalOnboardingExecutionAction.CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_CANCELLED,
            task: t,
          })
        },
        OY: function (e, t, n) {
          let a = r.get(e.node)
          ;(null == a && ((a = new Set()), r.set(e.node, a)),
            a.has(t) ||
              (a.add(t),
              o.v.info("Conversational onboarding plugin task hidden", { safe: { pluginName: n, task: t } }),
              c(e, t)))
        },
        S1: function (e, t) {
          d({
            scope: e,
            action:
              a.CodexConversationalOnboardingLifecycleAction.CODEX_CONVERSATIONAL_ONBOARDING_LIFECYCLE_ACTION_SKIPPED,
            selectedTask: t,
          })
        },
        Sj: function (e, t) {
          ;(0, i.yy)(e, a.CodexConversationalOnboardingTaskEvent, {
            action:
              a.CodexConversationalOnboardingTaskAction.CODEX_CONVERSATIONAL_ONBOARDING_TASK_ACTION_REVERT_CLICKED,
            sourceAttributionId: s(e),
            taskType: f(t),
            taskId: t,
          })
        },
        Uc: function (e, t, n, i) {
          p({
            scope: e,
            accessType:
              "computer-history" === t
                ? a.CodexConversationalOnboardingAccessType.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_COMPUTER_HISTORY
                : a.CodexConversationalOnboardingAccessType.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_TYPE_LOCAL_FILES,
            action: {
              requested:
                a.CodexConversationalOnboardingAccessAction
                  .CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_REQUESTED,
              completed:
                a.CodexConversationalOnboardingAccessAction
                  .CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_COMPLETED,
              denied:
                a.CodexConversationalOnboardingAccessAction
                  .CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_DENIED,
              failed:
                a.CodexConversationalOnboardingAccessAction
                  .CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_FAILED,
            }[n],
            failureKind:
              "failed" === n
                ? (i ??
                  a.CodexConversationalOnboardingFailureKind
                    .CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_REQUEST_FAILED)
                : void 0,
          })
        },
        ZT: function (e, t) {
          p({
            scope: e,
            accessType: g(t),
            action: a.CodexConversationalOnboardingAccessAction.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_DENIED,
            task: t,
          })
        },
        c9: function (e, t, n = "task") {
          p({
            scope: e,
            accessType: g(t),
            action:
              "capability" === n
                ? a.CodexConversationalOnboardingAccessAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_FOLLOW_UP_REQUESTED
                : a.CodexConversationalOnboardingAccessAction.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_REQUESTED,
            task: t,
          })
        },
        dE: function (e, t, n) {
          m({
            scope: e,
            action:
              n?.isRevert === !0
                ? a.CodexConversationalOnboardingExecutionAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_REVERT_FAILED
                : a.CodexConversationalOnboardingExecutionAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_FAILED,
            failureKind:
              a.CodexConversationalOnboardingFailureKind.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_START_FAILED,
            task: t,
          })
        },
        d_: function (e, t, n) {
          m({
            scope: e,
            action:
              n?.isRevert === !0
                ? a.CodexConversationalOnboardingExecutionAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_REVERT_COMPLETED
                : a.CodexConversationalOnboardingExecutionAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_COMPLETED,
            task: t,
          })
        },
        lD: function (e, t) {
          d({
            scope: e,
            action:
              a.CodexConversationalOnboardingLifecycleAction.CODEX_CONVERSATIONAL_ONBOARDING_LIFECYCLE_ACTION_COMPLETED,
            selectedTask: t,
          })
        },
        ln: s,
        nP: function (e, t, n) {
          ;(0, i.yy)(e, a.CodexConversationalOnboardingTaskEvent, {
            action:
              "access" === n
                ? a.CodexConversationalOnboardingTaskAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_TASK_ACTION_ACCESS_FAILURE_RECOVERY_CLICKED
                : a.CodexConversationalOnboardingTaskAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_TASK_ACTION_EXECUTION_FAILURE_RECOVERY_CLICKED,
            sourceAttributionId: s(e),
            taskType: f(t),
            taskId: t,
          })
        },
        pL: function (e, t) {
          d({
            scope: e,
            action:
              a.CodexConversationalOnboardingLifecycleAction.CODEX_CONVERSATIONAL_ONBOARDING_LIFECYCLE_ACTION_FAILED,
            failureKind:
              a.CodexConversationalOnboardingFailureKind.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_START_FAILED,
            selectedTask: t,
          })
        },
        pf: function (e, t) {
          u(
            e,
            t,
            a.CodexConversationalOnboardingFailureKind
              .CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_HOST_SERVICE_UNAVAILABLE,
          )
        },
        rf: c,
        t6: function (e, t) {
          p({
            scope: e,
            accessType: g(t),
            action: a.CodexConversationalOnboardingAccessAction.CODEX_CONVERSATIONAL_ONBOARDING_ACCESS_ACTION_STARTED,
            task: t,
          })
        },
        wW: function (e, t, n) {
          m({
            scope: e,
            action:
              n?.isRevert === !0
                ? a.CodexConversationalOnboardingExecutionAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_REVERT_FAILED
                : a.CodexConversationalOnboardingExecutionAction
                    .CODEX_CONVERSATIONAL_ONBOARDING_EXECUTION_ACTION_FAILED,
            failureKind:
              a.CodexConversationalOnboardingFailureKind.CODEX_CONVERSATIONAL_ONBOARDING_FAILURE_KIND_UNSPECIFIED,
            task: t,
          })
        },
      },
    )
  },
  skUx(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      o = n("FAPe"),
      r = n("VsZQ"),
      l = n("Uokk"),
      s = n("FvYa"),
      c = n("ygO2"),
      d = n("HOLv"),
      u = n("S1hE"),
      p = n("h5BB")
    function m(e) {
      let t,
        n,
        o,
        r,
        l = (0, i.c)(16),
        {
          declinedMessage: s,
          intro: c,
          permissionStatus: d,
          request: p,
          requestError: m,
          requestFailed: g,
          showRequest: f,
          onIntroComplete: h,
        } = e
      if ("denied" === d) {
        let e
        return (l[0] !== s ? ((e = (0, a.jsx)(a.Fragment, { children: s })), (l[0] = s), (l[1] = e)) : (e = l[1]), e)
      }
      return "allowed" === d
        ? null
        : (l[2] !== c || l[3] !== h
            ? ((t = (0, a.jsx)(u.H, { animate: !0, onComplete: h, children: c })), (l[2] = c), (l[3] = h), (l[4] = t))
            : (t = l[4]),
          l[5] !== p || l[6] !== f
            ? ((n = f ? (0, a.jsx)("div", { className: "w-full max-w-[536px]", children: p }) : null),
              (l[5] = p),
              (l[6] = f),
              (l[7] = n))
            : (n = l[7]),
          l[8] !== m || l[9] !== g || l[10] !== f
            ? ((o = f && g ? (0, a.jsx)("p", { className: "text-sm", children: m }) : null),
              (l[8] = m),
              (l[9] = g),
              (l[10] = f),
              (l[11] = o))
            : (o = l[11]),
          l[12] !== t || l[13] !== n || l[14] !== o
            ? ((r = (0, a.jsxs)(a.Fragment, { children: [t, n, o] })),
              (l[12] = t),
              (l[13] = n),
              (l[14] = o),
              (l[15] = r))
            : (r = l[15]),
          r)
    }
    n.d(
      t,
      {},
      {
        BZ: function (e) {
          let t,
            n,
            u,
            g,
            f,
            h,
            v,
            b,
            y,
            x,
            A,
            I,
            C,
            O,
            k = (0, i.c)(40),
            { app: w, connection: _, permissionStatus: S, pluginName: N, showRequest: E, onIntroComplete: j } = e,
            M = "connecting" === _.phase,
            T = (0, r.A)()
          ;(k[0] !== w.name
            ? ((t = (0, a.jsx)("p", {
                children: (0, a.jsx)(l.A, {
                  id: "electron.onboarding.conversationalOnboarding.appAccessDeclined",
                  defaultMessage: "No problem \u2014 you can connect {appName} later. You\u2019re all set.",
                  values: { appName: w.name },
                }),
              })),
              (k[0] = w.name),
              (k[1] = t))
            : (t = k[1]),
            k[2] !== w.name || k[3] !== T
              ? ((n = T.formatMessage(
                  {
                    id: "electron.onboarding.conversationalOnboarding.appPermissionIntro",
                    defaultMessage: "I can do that, but I\u2019ll need access to {appName}. Mind connecting it?",
                  },
                  { appName: w.name },
                )),
                (k[2] = w.name),
                (k[3] = T),
                (k[4] = n))
              : (n = k[4]))
          let P = M ? _.onCancel : _.onDismiss
          ;(k[5] !== M
            ? ((u = M
                ? (0, a.jsx)(l.A, {
                    id: "electron.onboarding.conversationalOnboarding.appPermissionCancel",
                    defaultMessage: "Cancel",
                  })
                : (0, a.jsx)(l.A, {
                    id: "electron.onboarding.conversationalOnboarding.appPermissionNotNow",
                    defaultMessage: "Not now",
                  })),
              (k[5] = M),
              (k[6] = u))
            : (u = k[6]),
            k[7] !== P || k[8] !== u
              ? ((g = (0, a.jsx)(c.$, { color: "secondary", size: "medium", onClick: P, children: u })),
                (k[7] = P),
                (k[8] = u),
                (k[9] = g))
              : (g = k[9]))
          let R = M ? void 0 : _.onConnect
          ;(k[10] !== M
            ? ((f = M
                ? (0, a.jsx)(l.A, {
                    id: "electron.onboarding.conversationalOnboarding.appPermissionConnecting",
                    defaultMessage: "Connecting\u2026",
                  })
                : (0, a.jsx)(l.A, {
                    id: "electron.onboarding.conversationalOnboarding.appPermissionConnect",
                    defaultMessage: "Connect",
                  })),
              (k[10] = M),
              (k[11] = f))
            : (f = k[11]),
            k[12] !== M || k[13] !== R || k[14] !== f
              ? ((h = (0, a.jsx)(c.$, { color: "primary", loading: M, size: "medium", onClick: R, children: f })),
                (k[12] = M),
                (k[13] = R),
                (k[14] = f),
                (k[15] = h))
              : (h = k[15]),
            k[16] !== g || k[17] !== h
              ? ((v = (0, a.jsxs)(a.Fragment, { children: [g, h] })), (k[16] = g), (k[17] = h), (k[18] = v))
              : (v = k[18]),
            k[19] === Symbol.for("react.memo_cache_sentinel")
              ? ((b = (0, a.jsx)("span", {
                  className: "inline-flex items-center justify-center",
                  children: (0, a.jsx)(d.I, { "aria-hidden": !1, asset: o.k }),
                })),
                (k[19] = b))
              : (b = k[19]),
            k[20] !== N
              ? ((y = (0, a.jsx)(s.R, { alt: "", className: "size-6", knownAppId: N, fallback: b })),
                (k[20] = N),
                (k[21] = y))
              : (y = k[21]),
            k[22] !== w.name
              ? ((x = (0, a.jsx)(l.A, {
                  id: "electron.onboarding.conversationalOnboarding.appPermissionDescription",
                  defaultMessage: "Use {appName} to complete this task",
                  values: { appName: w.name },
                })),
                (k[22] = w.name),
                (k[23] = x))
              : (x = k[23]),
            k[24] !== w.name
              ? ((A = (0, a.jsx)(l.A, {
                  id: "electron.onboarding.conversationalOnboarding.connectNamedApp",
                  defaultMessage: "Connect {appName}",
                  values: { appName: w.name },
                })),
                (k[24] = w.name),
                (k[25] = A))
              : (A = k[25]),
            k[26] !== y || k[27] !== x || k[28] !== A || k[29] !== v
              ? ((I = (0, a.jsx)(p.B, { actions: v, icon: y, subtitle: x, title: A })),
                (k[26] = y),
                (k[27] = x),
                (k[28] = A),
                (k[29] = v),
                (k[30] = I))
              : (I = k[30]),
            k[31] === Symbol.for("react.memo_cache_sentinel")
              ? ((C = (0, a.jsx)(l.A, {
                  id: "electron.onboarding.conversationalOnboarding.appConnectFailed",
                  defaultMessage: "I couldn\u2019t finish that connection. Try again or connect it later in Settings.",
                })),
                (k[31] = C))
              : (C = k[31]))
          let D = "needs-connection" === _.phase && _.requestFailed
          return (
            k[32] !== j || k[33] !== S || k[34] !== E || k[35] !== t || k[36] !== I || k[37] !== D || k[38] !== n
              ? ((O = (0, a.jsx)(m, {
                  declinedMessage: t,
                  intro: n,
                  permissionStatus: S,
                  request: I,
                  requestError: C,
                  requestFailed: D,
                  showRequest: E,
                  onIntroComplete: j,
                })),
                (k[32] = j),
                (k[33] = S),
                (k[34] = E),
                (k[35] = t),
                (k[36] = I),
                (k[37] = D),
                (k[38] = n),
                (k[39] = O))
              : (O = k[39]),
            O
          )
        },
        W_: function (e) {
          let t,
            n,
            o,
            r,
            s = (0, i.c)(8),
            { onRetry: d, onChooseAnotherTask: u } = e
          return (
            s[0] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)("p", {
                  children: (0, a.jsx)(l.A, {
                    id: "electron.onboarding.conversationalOnboarding.startError",
                    defaultMessage: "ChatGPT couldn\u2019t start that task",
                  }),
                })),
                (s[0] = t))
              : (t = s[0]),
            s[1] !== u
              ? ((n =
                  null == u
                    ? null
                    : (0, a.jsx)(c.$, {
                        color: "outline",
                        size: "medium",
                        onClick: u,
                        children: (0, a.jsx)(l.A, {
                          id: "electron.onboarding.conversationalOnboarding.chooseAnotherTask",
                          defaultMessage: "Choose another task",
                        }),
                      })),
                (s[1] = u),
                (s[2] = n))
              : (n = s[2]),
            s[3] !== d
              ? ((o =
                  null == d
                    ? null
                    : (0, a.jsx)(c.$, {
                        color: "primary",
                        size: "medium",
                        onClick: d,
                        children: (0, a.jsx)(l.A, {
                          id: "electron.onboarding.conversationalOnboarding.tryAgain",
                          defaultMessage: "Try again",
                        }),
                      })),
                (s[3] = d),
                (s[4] = o))
              : (o = s[4]),
            s[5] !== n || s[6] !== o
              ? ((r = (0, a.jsxs)("div", { className: "flex items-center gap-3", children: [t, n, o] })),
                (s[5] = n),
                (s[6] = o),
                (s[7] = r))
              : (r = s[7]),
            r
          )
        },
        gf: m,
      },
    )
  },
  h5BB(e, t, n) {
    n.d(t, { B: () => r })
    var a = n("alUj"),
      i = n("niyd")
    let o = {
      default: {
        card: "flex w-full min-w-0 flex-wrap items-center gap-4 rounded-2xl border border-default bg-surface p-4 shadow-[0_2px_6px_-1px_rgba(0,0,0,0.03)]",
        icon: "flex size-11 shrink-0 items-center justify-center rounded-lg bg-background-secondary-soft text-secondary",
        copy: "max-w-full flex-1 basis-[min(60%,10rem)] wrap-break-word",
        title: "min-h-6 content-center text-lg/[normal] text-default",
        subtitle: "min-h-5 content-center text-base/[normal] text-tertiary",
        actions:
          "ms-auto flex max-w-full flex-wrap items-center justify-end gap-2 [&_button]:min-h-8 [&_button]:max-w-full [&_button]:scroll-mb-14 [&_button]:justify-center [&_button]:px-3 [&_button]:py-1 [&_button]:text-lg/[normal] [&_button]:whitespace-normal",
      },
      system: {
        card: "systemCard-v3zv6g",
        icon: "systemIcon-cIBARk",
        copy: "min-w-0 flex-1",
        title: "systemTitle-xVKu5D",
        subtitle: "systemSubtitle-6oaAis",
        actions: "flex shrink-0 items-center gap-2",
      },
    }
    function r(e) {
      let t,
        n,
        r,
        l,
        s,
        c,
        d = (0, i.c)(21),
        { actions: u, icon: p, subtitle: m, title: g, variant: f } = e,
        h = o[void 0 === f ? "default" : f]
      return (
        d[0] !== h.icon || d[1] !== p
          ? ((t = (0, a.jsx)("div", { className: h.icon, children: p })), (d[0] = h.icon), (d[1] = p), (d[2] = t))
          : (t = d[2]),
        d[3] !== h.title || d[4] !== g
          ? ((n = (0, a.jsx)("div", { className: h.title, children: g })), (d[3] = h.title), (d[4] = g), (d[5] = n))
          : (n = d[5]),
        d[6] !== h.subtitle || d[7] !== m
          ? ((r = null == m ? null : (0, a.jsx)("div", { className: h.subtitle, children: m })),
            (d[6] = h.subtitle),
            (d[7] = m),
            (d[8] = r))
          : (r = d[8]),
        d[9] !== h.copy || d[10] !== n || d[11] !== r
          ? ((l = (0, a.jsxs)("div", { className: h.copy, children: [n, r] })),
            (d[9] = h.copy),
            (d[10] = n),
            (d[11] = r),
            (d[12] = l))
          : (l = d[12]),
        d[13] !== u || d[14] !== h.actions
          ? ((s = (0, a.jsx)("div", { className: h.actions, children: u })),
            (d[13] = u),
            (d[14] = h.actions),
            (d[15] = s))
          : (s = d[15]),
        d[16] !== h.card || d[17] !== t || d[18] !== l || d[19] !== s
          ? ((c = (0, a.jsxs)("div", { className: h.card, children: [t, l, s] })),
            (d[16] = h.card),
            (d[17] = t),
            (d[18] = l),
            (d[19] = s),
            (d[20] = c))
          : (c = d[20]),
        c
      )
    }
  },
  QWBF(e, t, n) {
    n.d(t, { r: () => g })
    var a = n("alUj"),
      i = n("niyd"),
      o = n("MSmu"),
      r = n("AApV"),
      l = n("VsZQ"),
      s = n("Uokk"),
      c = n("ygO2"),
      d = n("HOLv"),
      u = n("wwME"),
      p = n("S1hE"),
      m = n("bnxy")
    function g(e) {
      let t,
        n,
        g,
        f,
        h,
        v,
        b,
        y,
        x,
        A,
        I,
        C,
        O,
        k,
        w,
        _,
        S,
        N,
        E,
        j,
        M,
        T,
        P = (0, i.c)(67),
        {
          animate: R,
          completionMessage: D,
          filePath: L,
          icon: U,
          introMessage: z,
          preview: F,
          typeLabel: B,
          onCompletionComplete: q,
          onIntroComplete: G,
          onOpen: V,
          onReveal: W,
        } = e,
        K = void 0 === R || R,
        Y = (0, l.A)(),
        [H, X] = (0, r.useState)(!1),
        { platform: Z } = (0, u.V)()
      if (P[0] !== K || P[1] !== L || P[2] !== Y || P[3] !== z || P[4] !== G || P[5] !== Z || P[6] !== F) {
        let e
        ;((g = (0, m.Q0)(L)),
          P[16] !== Y || P[17] !== Z
            ? ((e =
                "macOS" === Z
                  ? Y.formatMessage({
                      id: "electron.onboarding.conversationalOnboarding.openInFinder",
                      defaultMessage: "Open in Finder",
                    })
                  : "windows" === Z
                    ? Y.formatMessage({
                        id: "electron.onboarding.conversationalOnboarding.openInFileExplorer",
                        defaultMessage: "Open in File Explorer",
                      })
                    : Y.formatMessage({
                        id: "electron.onboarding.conversationalOnboarding.openInFileManager",
                        defaultMessage: "Open in File Manager",
                      })),
              (P[16] = Y),
              (P[17] = Z),
              (P[18] = e))
            : (e = P[18]),
          (n = e),
          (t =
            "macOS" === Z
              ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAADmRJREFUeAGtWgmQXVWZ/s659229pqE7SRsInUAiiaY0GQsGlGFGhmXchhlLi6nAWFMDU1NTY2lZUi6FJW7ljiKWpZQlVFzQlIoLhagICBYiYkpDNpAQIEaydSfdr9/r99695xz//z/n3vf6dXcSoE/XyXnvvrP8+//950Zh/qZCt3c8+uiZyYqxt9Qqp11wuGnPrSVqZdOoNDW2mDoM8By8lOacirRuRBGmS0ChrN3+4bLe21edeLC15093/9+bLn060CKz5yO0u0XUzY40/Y97kujWh55s9RWmAG2o0x+c9aucW2D5i+Ii30spDassLB1Vj2OsO0u3rlwyc8Preno+CyahS2DdFETOOf1th2e2PtIc7WkoB620omHRaH0hzcvbVq1TG19Rmnn3CEZPV6pGz0w2pZOsaNy53s9P2ckn/5CkhUjFi0E0b2FIZhMth/6KQjGaj0YH4xQMkdVIHCyNPZFCpRgU7eVn6st19N218bllpZ7KmIjDPvGNN95oP3fcTe59rGUKJR1jEZqiU+stYNVyi1vPLWJA6xPOZ1qb9O9R43D/RIofPWFhEo1ez0jUewjpVSrdQ4IezDSROav7lnP77ry3ubJQVBqL1Kx1eNmwwhdeWcSLaWzs3ziU4HvbDJb2kW8whwZ25YZi/TMjqp9pF2J3pemV3/tNc4zMhj0Is7oLI/Mp7hPG7nnz9PEZhQ+uf/HKZOKuXVbA+y+KcajqnzmKJLu3N3vvS8z12Rx3VyO6rVRTJDCyP2tndWfCmFqRaDZ2z5uzjvpwv8VIl9m4kxA93++X9MV4+0ZgmozGkXn1WOXufF5/lKfHN23duuLBJ9IlMRmss3rBDd0JDpivNVPg8tV21j5O/hT9uXwfSTYd61Q+KnRS85+jRfxsZ5MmRzxf796Tlm+993dr9eiF//RmN2799kFyi9GnZiwuXa47iGdCldgxRxwbOn92HT1/TvNTWeNZLVN/03qFetPv38vnjIz9qz6MgddGzSCGRezlksPqsrf/NDx2Qew8nrQHzpnpNGjh/KUF1Bt+swJxeCweuiweb2KddXipgGBWI+Fg4xlOTIAlqbKRCTpVGzQ+fnAoFkelvpTkoWP2MS2A4PlpszyuttRKR8nDnerGp9CqM2T/Y7HIJA2H2yAgIQovoLHBa49virSyR5OppX5PyjFL42aiErHRU+CA5xQoq5imkejkM0jXJHqW0LBxiZ5LvGv7Q04f23OsUUssEepFrjJGndcAgiC4RRJs/F6NVGmdpm7YUu5m1Up4nDOGz9QLPUX86WvXY3zno7QJOVva/i1bw3ydvdShjxQvGrDefGR0npnOjjTFxZdvRpEAXEp5lWGECb/JfLTHIJ/2eaka0ElKAiGbUsSiIqLmjtRpU+7ELo7+Zgu2b3k/okpBdmaU2rmmQebzz2crBF8TaeUE81Ednam58+4H8PAjO3Dfw9uI8JSeW49GJSc5vy5ojrWg6Xl2Xit1LrZBx051WOY8wZ9VZkxE4EOjUOqHoTBp2JmYDt22jWrD4eKXFcWMMqI1a0tCippjbqUyBUgSu4piNEn0Bdo/yjKAdsKQpvSbWauPUi6PVrFjbydCrMZJsxQ7e6Qimm9E1byW4aDtIGyYSpxlZNN1i1yCKTPJcb4r1DGhScrE80jSJwZcxObmjV+n3uNdRELg9fzZ+lzCWzn6IKHCEI6NJD+2/XLOyM5FBUatYbFs6TmwiRXzMKnLMyvRgtdvoOgAdmQrjPnkZIV03RV/2EzOXr0Sdmo3Vp45Kiai4CMOb06sCV28mHj00DO1PgpZL7jYiaFGeRi1wft51K79nTepHazhDbc9j2TGIanPIIpjDww4etCcSaL8srNjgRFsXmK77CNa5TbcVqcnbNWaMdRaTRyskdGxdkN2zqyImY/IhFgrbOacXbIaQTTgBKB5e1JdJpopPA99qoDG8ZbYoKaSwYWoghBRC1GKNf1FTCde+mJCUoq4eczTOzFZDg63DO0XCdFsbpq4ZkY8PSygIExeQxOc8czz2bGEJTpIRf5AlqjtgFyqS+0ur6Gc2DWbAZtXSkRuGmNJkeqNJg1Y8S0/f4ESI5dM1JaYIPEoDxysXKbLKK7avPQlD4hzkQmxYTm2UeMt3oVdnLJ+E+Xmd4qcGb9mqq5xxSs0JlMtqs3jfCdlaIOzBVtgSmcXI0H60P4c3tuIbSrZNfbeQF867EflDq1mAeDusc2Npphs8HfLS5iuwyNK0xF1OgVxioCc05PmSGQ88WySaUCsynri2cliY332i1S2dZv4jBkxVzV7zFN+mLd2ueILDDrESibN2MtJdp51CBE4OSByUn153TnvS5H1RNtQEbLsYy3lH2ObDjtV3s7yW5gMVmbfQxXiggI4fK5boVFt2dxslMqmSSryeN+EBRk8PVHLISwXNpx9QywV+BG0m7CGrA0x1XpfyMpI1x45wcifCXO6Rk3+8tvdKYpcu1MSs9Qd9wIDLu1xvfVxn+lIiLCEGDphtzx6OGFCMhThGB9aXYAYcbY5Q9a84MDssfOLW2BsNjTedlMD56xQFE69jUxNO3z86jJqx712RVgIWjyZL4QQapS/EVTKdkAJnwM4K8c+JQeTeYmtRFJ/7mB+OsbpJoGU4KEBMtv1B53MlYOVkmA9xmnBAzmX06ukwI89N9bn6QUdax7Qf4KD88/WQ4g0lGVSL2exfAEWstDBvzOMMGy6TkumEMyV4Wv2KZ+JPZhzC4A5RxC3NNRH6NMgbSQShTgknkpVld1ysAbYBBheZAmqe30I9RhZFuHwIeNDcQhF7GMcMIzNihk/SrUm4dk43zlEGa+mbIx7+vDYB1diz08+jGJfma76Uh/KOuZ1r2k/y0AeYSdyZi6A6FpeElHKcT3rpCG6EcRz+5/Bhesuw76n98uaNOzFc4wkSJtXePzZiBMbpbxj+Pie5RrBmLIBcT50DqZ//wX8cfIveNU7bic8VBcI7DXhZenCmmytPDMuaMCHQmu9RAV+wEMQ/nzacIT7f/Fb3HbLVyghpjht5HQ0qWyN4wL5gJFMLPVFkLyvibWATIJQLuVbYZv6zj8aho3cOdwRxHzNO+9DNPZmNJ/4Ph799KuQJtO0kEhKfIHN60y4yMlG+Wx90rIkykSkTRmbKJBQSsxwmBwa0bjp41/C1794M8bHJ7D1vrvp6sSFEtTI2HJKzNAGgXomyEeIM01o7pgksxxYeficfeU+M17HhqvvwPDrb0bzyB7sumUtnv7FpyTEcI3ATCjjpdO5Vllv8C0xAUaepPaWz+ZDwzH++Ps/4Lq3/hd+fc89WL7iLGy55y5MTMwQUbQnZXW/hrREgjJJ7BkQu+K9qTKkKicuaRStPFjAE5UWM2lNz2DZxs0YXvdG7LzjbTj2yGdQ2/5V9K5/B4Y3XYf+ZavFLEzLBNjgfC0QMFapTPmBLrqOHK7hoZ/fjwd+9hNMHDlE950N/P8Nn8CGTa/Gkb9OoliqkGNGggxSKcY5lHJFZoWWZlPnZWVBq6NxJTL7UxuNqO4bp1kI1InNaZa06sOrr3sIk89uxzP3vhv1x25BbcfXEPWNojR6AYojG1EePAdxpZ8kF+OXvwKe+vMEDu5/CvuefBxHnj+AmRkqhoq9+Per/xf/8C9X4PhEFdXJBuJihWiMJMMyptIBirJwFV1oaRvjeM2ip6gFlgxWzFQ8XHFP0ddN897MdaTknBcqZNJaHT1Dq7DhmnvRrB7B0T0/wrEnfojqnrtR2PVDxJSJqUZHT7mC9/50AAPDQ+QzZQyevhwbX3cFzvvHN+Cs1aswebyKiaPTKBTIWaM4j1gZYLQiea9FNtMGOdgMod2e2GtgxaA+EA+46oOpG3w7QsSQtW7umFtUBkbptaJpsr1WsPSV12B007USZZL6MSTTR4mSaTIPgy3vG8XBiT4MntaPKKK7zVoTaauFyWN1csKiZFrWrs3AYmiaTT0Or5AUF+8au/alZDYcKKzgpVVDMw/GyXO77qqb1355gPQknGbS7h6DRaEjCQniDDaethritHFUQTRwhvjANFExtmoAR6spGnWO4U2ZGxdKUifzBgJurQ9coYbigOkhBOcA2V9jbBT48p1N9JcjYbZFAcRO7P2Bfu+1lzy7Zk2xTmnaSg1rwguMBUbm3oZubPu+TG7zSSvEAdlrRAPJjCVMVGnCSEwQ19FaXr9pfz1ifKFisnwjY6in+UUKh3eKNuWCxfY/t3DwqJJE2GpZd9GFRfzPW87byUpTm//efLg6QxxIeanDdcgJxtDlPsnq/PpEAFaYY9gFSd/PHmCtWClILDIYnL0HyG7f/BWm8xHSd9qXc0WJiB/sdfjYFh4942kB7l0XJzcHI/BlypXfcFP7d8700DaRNyWH+cZZASr3kYXnsgZuv6EHD2xL5OJgToAA5ruEIkhu8fIzYuze18JHbrdYMeIvClqJMldtrqgbzufKX+CTtGjvXtd3+a3p8cFWwldHi/KalRsXL6cPWHz0v8uSiZstN6ew99Cf3yGztrSAnT37Lb758wQHxynp9fvihXw/XX9+Id56TWEVCeg5dF1WRvuabs2lH0p2D6aUM93iMcHtyHGHkSUKS/r5erINfbN7PUMO26QsPVVXqJLDlynD9pX9WtY0QSSz7rxitPWaeD0R/yRCUdqNaqMdO/YPfuh3Zxx4fFut1M8igV2098YvtLG9E2POlhQ2v7XS+sAFjbVKVQ5ggf9qkDXxie88Xr9+ywOVT+7c1YoGi4ZujWVLtP/t3OJk9VV3W2CN8/HMKF/wmGKMC8+PzfVvtF96ebnwHoT/iNK900InSFV3y3ceO7deWvlvf6n2XHTomDtzuqWHm4nrTYwq0QuGl/RmSm7eyFBJ0aoQo1EsuPpgL6pnLsWzZw01H17i9v34qktes62Tnu49/ga7VMivBx+KzQAAAABJRU5ErkJggg=="
              : "windows" === Z
                ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAsCAYAAAAjFjtnAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAB9VJREFUeAHVWUuLHUUU/qpuz51JZpIYE51ofAR0ERGCuHARHyhKVFAUd+JGFHQTUNCN/gB1IQgSJAvd6CaQpUQjCC6CySZGA5JkETExZjLETJJ5ZO7Nvd11rO6ux6nq6psJyIDFbar71Os75zvnVHddsWsHJvd9KE8v9rCFCCsuAlAdifMHjuKLt/eoT7Qo01eOVS7iyj45O7eIzRpMR4ibG6wVpqk1EJvvFvjw8+L2j/fjshYXWMWSLfQwrcHjZsGXRY8R1/rA/CkqPnpXXuxDrf1sP4ZYRSbEn1/JhuOUuhCrrWxUyQn5PdvQ6z6j1mMV3Umc3CtvwvNHFymhNkzi1JbX1INYndLJ+gP8Z0V7lOj1sf3K16AT53CmN0A20jVFeC9S8vSwbNNGcWrHbnpKHPnUMhA7zArvS4RVJdBbKjB160Y8+MQr6K6dBKmi6lPj0RGvlK6G9aVycw11MshDWdUn1/2NrGy3Ti3qtWfOzqrfTsz9rBkw0wc5NHFf4WVyUQIT1bjhgLC8THjosUexbecLUDO/AktzWimqx5Aq4esh5XhVPVcXSrnScv9s+1eKC51d5Ji+kzU+20dL7n1gm4SQj2f9ocD8lRwbNk5CZp0QOwK8oWL6VulJuxNdbNu+Hfc9sgsyn0f+1yE9b2Y7ODAOsFOCQtBBGx9TG6FUnsx9KRssLmLL1k3ILs0VeOmt97HurvsNXYisT26SuigmK6sB6No/oMu/Q6mBBj/OQBGbx05hxqVYjgzEBtXgrbBUqPImzd6FQ2/Q9B3aX69d0BLNgKatoq7yN1MbBQgJqsnuW3U/4tbj1q4snGgz7RSxwfu0M6OQTd8+rsHPaF+bqHcmSA+8qlGDFNZywlzK7H7CTebiiChkr1KsKXPMxmyRvw/HsblNLYvenAY/zoAJb1EK/TC5uGMnbkOiDSFgapkPLUol+mey0wEcZJ6Mw8GEeGF468Zt1FSw3QhIzM3mRXqMbc+ctRs7Do0AHzEzAiDdQBlKMoqRBuN9Mw64FFXpUiAxkc0+Cu2uA4x0qxEuGLcJalMuZD2L921iFDUmJ4XR7qFC+kf1XQlA1jepeM2AMbkDHdeJiYz7UGLDabNoLCPQCtwOkQGZ4qELEZrFyBpZSIXWbVjQtrdkL4rigka0BZsmJVnLvOPH+CntQvHkwaaUdoeYudggTUXTjKbcqnYhEmyj4q6DxqREbYtyC7YocyO/X4kLRm2ZdxUOHg1q0+DD1wVqWC6MkdDvVRpgK+C0UTKGHGG+xQrBt1hnRIzEYxqspJhtYSbzQl5aqE2Cj4NWoRE3nJ2UwqkYccqodrdrMOCsjibwpPWijBQH4ojgs1d7zKgbj/UMgH0tJuhqyUjUYCT1Ch3JkXpOA4ytHawdZCGYdmZ9rCCYhHmmSM7HCmatFEARJwD3rZEaoxrKZL4Tc6GUIjCL6M9ERQrpoAzjwCrmv2c5iGYwl8oKAbS5U8oAURCbOuEySp8oDPXpFeUDdNWCPoccGL1TgUctrKQDvJQXJNEv1lanG5n2i0zW7NANMlJWL4LI6ggWygsN/nofa4rzODi3Ez8uPozZ6+sgq+MQZY5LfI2y1kcqREyuzEd99aFfGFbqqxRNj1/Frs3H8fI9R3GlfxtUNzNKxIYJmRT5sRcpYCBynbz8muxfxPGrd2LX6b2YH2xEN7uKDgYeWDmxOYGgwn7PwrVXiigDwslQ11b5oT7WW16LDWMz+OHJ97Bj0yzyznqMZVQfuyRPNCoFXqCG9a3P60Xz/jwOz92Hp09+g9smT2vD1u7kLGIBWaAVSApZUSZdOmW8UuQMUMvLr/Dexa04+Pyb2Dl9Bp3uBDrSGCeIh1op2XwZU67TIFdY6i/j6VNfYnrdaRTKq+gWdRuNHe5fs314GQA2uMkYzBrBYtC/Qs85ufkMnvtuj465IfrD0V91MgwQtvnoibr5RXzw925MTixgWAgG2gc+WdBODgbOKOgAe9A1C6HcKjLQbiunlvDOsdcwJearA7QwCXgMElHas4FXukknX8KBhccx0Vn0C1vrS30YUF4dfmlCZX0sQ9WxoKz7lc9S1M9OXv8pUcmrKZVPHvrqjOm1zz2qs931Cgu1bHRZOdAcSQUBXFr0Oo1hqbgFXSwx6lW9+Nk/2OZHzgWEskCMv5lasGdytWFifALF+JrqZJC72fJgnWa+NEwEnqXqzOVV8OyDaoKisMmDWb9Ud3EB9NP3wNR6d5oh7be1OT32x0uxXATH6NUR2dgElh54SGeU3OCzeUXqmNC7gWQxGp3qZSElMFzYQFR+q+dZZHIKeH23/g8mZ1mIorxPPjOlslKwd2gD9PssmAn1KRWBp0x+sVMJ5nvglvZuwYO2qorcKxPn8yAtmsXdfqGM4diGZxV0S7o8xwoFwUssiP2rBPP/uthUaLMGy9lB2lQsbVKQacix53HY/wTcPFHGAldACMRBG7++y2xcWP9A2+uuC1bLlKJwMQY6nTa5G7b3bxqfHfc0MpCibpdIzsz2DuggIWcq5ofSWUj5VwW7TxgQFOV6QoucuBu0KxniN1FOhjW4eCD97w/NXqJv5dZnj7w4P6RfZMbB18ErMu4iCn7DodCVDA0+FcNkHelBCHv+Ks1/ECb/C2ZoaftSmY+r9k5Wi61RyrXHOor0n0qH73q1eAn/9/IvOen1B2ZxWQEAAAAASUVORK5CYII="
                : null),
          (b = "flex w-full flex-col gap-4"),
          P[19] !== K || P[20] !== z || P[21] !== G
            ? ((y =
                null != z
                  ? (0, a.jsx)(p.H, {
                      animate: K,
                      onComplete: () => {
                        ;(X(!0), G?.())
                      },
                      children: z,
                    })
                  : null),
              (P[19] = K),
              (P[20] = z),
              (P[21] = G),
              (P[22] = y))
            : (y = P[22]),
          (x = F),
          (v =
            "group/resource-card relative flex w-full max-w-[536px] min-w-0 items-center gap-4 self-start overflow-hidden rounded-2xl border border-default bg-surface p-4 shadow-[0_2px_6px_-1px_rgba(0,0,0,0.03)]"),
          (f = "button"),
          (h = Y.formatMessage(
            { id: "electron.onboarding.conversationalOnboarding.openArtifactFile", defaultMessage: "Open {filename}" },
            { filename: g },
          )),
          (P[0] = K),
          (P[1] = L),
          (P[2] = Y),
          (P[3] = z),
          (P[4] = G),
          (P[5] = Z),
          (P[6] = F),
          (P[7] = t),
          (P[8] = n),
          (P[9] = g),
          (P[10] = f),
          (P[11] = h),
          (P[12] = v),
          (P[13] = b),
          (P[14] = y),
          (P[15] = x))
      } else
        ((t = P[7]),
          (n = P[8]),
          (g = P[9]),
          (f = P[10]),
          (h = P[11]),
          (v = P[12]),
          (b = P[13]),
          (y = P[14]),
          (x = P[15]))
      return (
        P[23] !== V || P[24] !== f || P[25] !== h
          ? ((A = (0, a.jsx)("button", {
              type: f,
              "aria-label": h,
              className:
                "peer/resource-card absolute inset-0 cursor-interaction bg-transparent group-hover/resource-card:bg-background-secondary-ghost-hover/30 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset",
              onClick: V,
            })),
            (P[23] = V),
            (P[24] = f),
            (P[25] = h),
            (P[26] = A))
          : (A = P[26]),
        P[27] !== U
          ? ((I = (0, a.jsx)("div", {
              className: "pointer-events-none relative z-10",
              children: (0, a.jsx)("span", {
                className:
                  "flex size-11 shrink-0 items-center justify-center rounded-lg bg-background-secondary-soft text-secondary",
                children: U,
              }),
            })),
            (P[27] = U),
            (P[28] = I))
          : (I = P[28]),
        P[29] !== g
          ? ((C = (0, a.jsx)("div", { className: "truncate text-lg leading-6 text-default", children: g })),
            (P[29] = g),
            (P[30] = C))
          : (C = P[30]),
        P[31] !== B
          ? ((O = (0, a.jsx)("span", { className: "end-resource-default-subtitle", children: B })),
            (P[31] = B),
            (P[32] = O))
          : (O = P[32]),
        P[33] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, a.jsx)("span", {
              className: "end-resource-hover-subtitle hidden",
              children: (0, a.jsx)(s.A, {
                id: "electron.onboarding.conversationalOnboarding.openArtifactFileLabel",
                defaultMessage: "Open file",
              }),
            })),
            (P[33] = k))
          : (k = P[33]),
        P[34] !== O
          ? ((w = (0, a.jsxs)("div", {
              className:
                "truncate text-base leading-5 text-tertiary peer-hover/resource-card:[&_.end-resource-default-subtitle]:hidden peer-hover/resource-card:[&_.end-resource-hover-subtitle]:inline-flex",
              children: [O, k],
            })),
            (P[34] = O),
            (P[35] = w))
          : (w = P[35]),
        P[36] !== C || P[37] !== w
          ? ((_ = (0, a.jsxs)("div", {
              className: "pointer-events-none relative z-10 min-w-0 flex-1",
              children: [C, w],
            })),
            (P[36] = C),
            (P[37] = w),
            (P[38] = _))
          : (_ = P[38]),
        P[39] !== g || P[40] !== Y
          ? ((S = Y.formatMessage(
              {
                id: "electron.onboarding.conversationalOnboarding.openArtifact",
                defaultMessage: "Reveal {filename} in its folder",
              },
              { filename: g },
            )),
            (P[39] = g),
            (P[40] = Y),
            (P[41] = S))
          : (S = P[41]),
        P[42] !== t
          ? ((N =
              null == t
                ? (0, a.jsx)(d.I, { asset: o.M })
                : (0, a.jsx)("img", { alt: "", "aria-hidden": !0, className: "size-4", src: t })),
            (P[42] = t),
            (P[43] = N))
          : (N = P[43]),
        P[44] !== n || P[45] !== W || P[46] !== S || P[47] !== N
          ? ((E = (0, a.jsx)("div", {
              className:
                "pointer-events-auto relative z-10 flex shrink-0 items-center gap-2 [&_button]:h-8 [&_button]:w-fit [&_button]:px-3 [&_button]:py-0 [&_button]:text-lg [&_button]:leading-6",
              children: (0, a.jsxs)(c.$, {
                type: "button",
                "aria-label": S,
                color: "outline",
                size: "medium",
                onClick: W,
                children: [N, n],
              }),
            })),
            (P[44] = n),
            (P[45] = W),
            (P[46] = S),
            (P[47] = N),
            (P[48] = E))
          : (E = P[48]),
        P[49] !== _ || P[50] !== E || P[51] !== v || P[52] !== A || P[53] !== I
          ? ((j = (0, a.jsxs)("div", { className: v, children: [A, I, _, E] })),
            (P[49] = _),
            (P[50] = E),
            (P[51] = v),
            (P[52] = A),
            (P[53] = I),
            (P[54] = j))
          : (j = P[54]),
        P[55] !== K || P[56] !== D || P[57] !== H || P[58] !== z || P[59] !== q
          ? ((M =
              (!K || H || null == z) && null != D ? (0, a.jsx)(p.H, { animate: K, onComplete: q, children: D }) : null),
            (P[55] = K),
            (P[56] = D),
            (P[57] = H),
            (P[58] = z),
            (P[59] = q),
            (P[60] = M))
          : (M = P[60]),
        P[61] !== j || P[62] !== M || P[63] !== b || P[64] !== y || P[65] !== x
          ? ((T = (0, a.jsxs)("div", { className: b, children: [y, x, j, M] })),
            (P[61] = j),
            (P[62] = M),
            (P[63] = b),
            (P[64] = y),
            (P[65] = x),
            (P[66] = T))
          : (T = P[66]),
        T
      )
    }
  },
  cT32(e, t, n) {
    n.d(t, { C: () => W })
    var a = n("alUj"),
      i = n("niyd"),
      o = n("fo2r"),
      r = n("meUz"),
      l = n("VsZQ"),
      s = n("Uokk"),
      c = n("Biv6"),
      d = n("hyoK"),
      u = n("FOks"),
      p = n("FkWE"),
      m = n("wbOy"),
      g = n("KfMR"),
      f = n("qYBv"),
      h = n("gOnr"),
      v = n("S1hE"),
      b = n("B81s"),
      y = n("OWtl"),
      x = n("qixt"),
      A = n("v2mk"),
      I = n("v0rv"),
      C = n("ser0"),
      O = n("cRg6"),
      k = n("rN8n"),
      w = n("Zg6g"),
      _ = n("FAPe"),
      S = n("I3F6"),
      N = n("Dgwo"),
      E = n("MAjT"),
      j = n("FvYa"),
      M = n("ygO2"),
      T = n("HOLv"),
      P = n("Mrfa"),
      R = n("W27Y"),
      D = n("atrt")
    function L(e) {
      let t,
        n,
        c,
        d,
        u,
        p,
        m,
        g,
        f,
        h,
        b,
        x,
        A,
        I,
        C,
        O,
        k = (0, i.c)(62),
        { appInfo: w, conversationId: L, hostId: G, pendingRequest: V, onDecline: W, onRetry: K } = e,
        Y = (0, o.gh)(y.u),
        H = (0, l.A)()
      k[0] !== L || k[1] !== G || k[2] !== V.requestId || k[3] !== Y
        ? ((t = async (e) => {
            await (0, N.V)(Y, G).replyWithMcpServerElicitationResponse(L, V.requestId, (0, S.Se)(e))
          }),
          (k[0] = L),
          (k[1] = G),
          (k[2] = V.requestId),
          (k[3] = Y),
          (k[4] = t))
        : (t = k[4])
      let X = t
      k[5] !== K || k[6] !== X
        ? ((n =
            null == K
              ? void 0
              : () => {
                  X("decline").then(K).catch(B)
                }),
          (k[5] = K),
          (k[6] = X),
          (k[7] = n))
        : (n = k[7])
      let Z = n
      if ("connectorAuth" === V.elicitation.kind) {
        let e
        return (
          k[8] !== L || k[9] !== G || k[10] !== V.elicitation || k[11] !== V.requestId
            ? ((e = (0, a.jsx)(D.S, { auth: V.elicitation, conversationId: L, hostId: G, requestId: V.requestId })),
              (k[8] = L),
              (k[9] = G),
              (k[10] = V.elicitation),
              (k[11] = V.requestId),
              (k[12] = e))
            : (e = k[12]),
          e
        )
      }
      if ("mcpToolCall" !== V.elicitation.kind || V.elicitation.approveDisabled || "high" === V.elicitation.riskLevel) {
        let e
        return (k[13] !== Z ? ((e = (0, a.jsx)(q, { onRetry: Z })), (k[13] = Z), (k[14] = e)) : (e = k[14]), e)
      }
      let Q = V.elicitation.approval.connector_id,
        J = V.request.params.serverName
      if (
        k[15] !== w ||
        k[16] !== Q ||
        k[17] !== L ||
        k[18] !== G ||
        k[19] !== W ||
        k[20] !== V.elicitation ||
        k[21] !== V.requestId ||
        k[22] !== J
      ) {
        c = Symbol.for("react.early_return_sentinel")
        e: {
          let e = null == w && Q === r.t_C && ((0, r.qOc)(J) || "computer-use" === J) ? (0, P.m)(V.elicitation) : null
          if (null != e) {
            let t, n
            k[24] !== W
              ? ((t = (e) => {
                  "decline" === e && W?.()
                }),
                (k[24] = W),
                (k[25] = t))
              : (t = k[25])
            let i = { ...e, persistModes: e.persistModes.filter(F) }
            ;(k[26] !== L || k[27] !== G || k[28] !== V.requestId || k[29] !== t || k[30] !== i
              ? ((n = (0, a.jsx)(R.I, {
                  ApprovalCard: E.n,
                  conversationId: L,
                  hostId: G,
                  onRequestSettled: t,
                  request: i,
                  requestId: V.requestId,
                })),
                (k[26] = L),
                (k[27] = G),
                (k[28] = V.requestId),
                (k[29] = t),
                (k[30] = i),
                (k[31] = n))
              : (n = k[31]),
              (c = n))
            break e
          }
        }
        ;((k[15] = w),
          (k[16] = Q),
          (k[17] = L),
          (k[18] = G),
          (k[19] = W),
          (k[20] = V.elicitation),
          (k[21] = V.requestId),
          (k[22] = J),
          (k[23] = c))
      } else c = k[23]
      if (c !== Symbol.for("react.early_return_sentinel")) return c
      if (null == w || Q === r.t_C || Q !== w.id) {
        let e
        return (k[32] !== Z ? ((e = (0, a.jsx)(q, { onRetry: Z })), (k[32] = Z), (k[33] = e)) : (e = k[33]), e)
      }
      return (
        k[34] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)("span", {
              className: "inline-flex items-center justify-center",
              children: (0, a.jsx)(T.I, { className: "shrink-0", "aria-hidden": !1, asset: _.k }),
            })),
            (k[34] = d))
          : (d = k[34]),
        k[35] !== w
          ? ((u = (0, a.jsx)(j.R, { alt: "", appInfo: w, className: "size-6 shrink-0 object-contain", fallback: d })),
            (k[35] = w),
            (k[36] = u))
          : (u = k[36]),
        k[37] !== w.name || k[38] !== H
          ? ((p = H.formatMessage(
              {
                id: "electron.onboarding.conversationalOnboarding.mcpApprovalTitle",
                defaultMessage: "Allow {appName} to complete this action?",
              },
              { appName: w.name },
            )),
            (k[37] = w.name),
            (k[38] = H),
            (k[39] = p))
          : (p = k[39]),
        k[40] !== p ? ((m = (0, a.jsx)(v.H, { animate: !0, children: p })), (k[40] = p), (k[41] = m)) : (m = k[41]),
        k[42] !== u || k[43] !== m
          ? ((g = (0, a.jsxs)("div", {
              className: "flex max-w-[448px] items-start gap-2 text-[16px] leading-6 text-default",
              children: [u, m],
            })),
            (k[42] = u),
            (k[43] = m),
            (k[44] = g))
          : (g = k[44]),
        k[45] !== W || k[46] !== X
          ? ((f = () => {
              X("decline").then(W).catch(z)
            }),
            (k[45] = W),
            (k[46] = X),
            (k[47] = f))
          : (f = k[47]),
        k[48] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, a.jsx)(s.A, {
              id: "electron.onboarding.conversationalOnboarding.mcpApprovalDecline",
              defaultMessage: "Cancel",
            })),
            (k[48] = h))
          : (h = k[48]),
        k[49] !== f
          ? ((b = (0, a.jsx)(M.$, { color: "outline", size: "medium", onClick: f, children: h })),
            (k[49] = f),
            (k[50] = b))
          : (b = k[50]),
        k[51] !== X
          ? ((x = () => {
              X("accept").catch(U)
            }),
            (k[51] = X),
            (k[52] = x))
          : (x = k[52]),
        k[53] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, a.jsx)(s.A, {
              id: "electron.onboarding.conversationalOnboarding.mcpApprovalAllow",
              defaultMessage: "Allow",
            })),
            (k[53] = A))
          : (A = k[53]),
        k[54] !== x
          ? ((I = (0, a.jsx)(M.$, { color: "primary", size: "medium", onClick: x, children: A })),
            (k[54] = x),
            (k[55] = I))
          : (I = k[55]),
        k[56] !== b || k[57] !== I
          ? ((C = (0, a.jsxs)("div", {
              className:
                "flex justify-end gap-2 [&_button]:h-8 [&_button]:px-3 [&_button]:py-0 [&_button]:text-lg [&_button]:leading-6",
              children: [b, I],
            })),
            (k[56] = b),
            (k[57] = I),
            (k[58] = C))
          : (C = k[58]),
        k[59] !== C || k[60] !== g
          ? ((O = (0, a.jsxs)("div", {
              className:
                "flex w-full max-w-[536px] flex-col gap-4 self-start overflow-hidden rounded-[20px] bg-surface p-4 shadow-[0_2px_6px_-1px_rgba(0,0,0,0.03)] ring-1 ring-border ring-inset",
              children: [g, C],
            })),
            (k[59] = C),
            (k[60] = g),
            (k[61] = O))
          : (O = k[61]),
        O
      )
    }
    function U() {}
    function z() {}
    function F(e) {
      return "session" === e
    }
    function B() {}
    function q(e) {
      let t,
        n,
        o,
        r = (0, i.c)(5),
        { onRetry: l } = e
      return (
        r[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, a.jsx)(s.A, {
              id: "electron.onboarding.conversationalOnboarding.mcpApprovalError",
              defaultMessage: "ChatGPT couldn\u2019t complete that action",
            })),
            (r[0] = t))
          : (t = r[0]),
        r[1] !== l
          ? ((n =
              null == l
                ? null
                : (0, a.jsx)(M.$, {
                    color: "primary",
                    size: "medium",
                    onClick: l,
                    children: (0, a.jsx)(s.A, {
                      id: "electron.onboarding.conversationalOnboarding.mcpApprovalRetry",
                      defaultMessage: "Try again",
                    }),
                  })),
            (r[1] = l),
            (r[2] = n))
          : (n = r[2]),
        r[3] !== n
          ? ((o = (0, a.jsxs)("div", {
              className:
                "flex w-full max-w-[536px] items-center justify-between gap-4 self-start rounded-[20px] border border-default bg-surface p-4",
              children: [t, n],
            })),
            (r[3] = n),
            (r[4] = o))
          : (o = r[4]),
        o
      )
    }
    let G = (0, r.DIv)(r.m20),
      V = (0, o.i1)(y.u, (e, { get: t }) => {
        let n = t(d.hm, e)
        return null == e || null == n
          ? null
          : n.flatMap((n) => {
              let a = t(d.mz, { ...e, itemId: n })
              return null == a ? [] : [a]
            })
      })
    function W(e) {
      let t,
        n,
        r,
        s,
        m,
        y,
        I,
        _,
        S,
        N,
        E,
        j = (0, i.c)(63),
        {
          appInfo: M,
          appPluginName: T,
          conversation: P,
          completionLinkLabel: R,
          completionMessage: D,
          computerUseUndo: U,
          hasAdvancedCapabilitiesSetup: z,
          onChooseAnotherTask: F,
          onCompletionComplete: B,
          onRetryTask: q,
        } = e,
        W = void 0 !== z && z,
        X = P.conversationId
      j[0] !== P.hostId || j[1] !== X
        ? ((t = { hostId: P.hostId, threadId: X }), (j[0] = P.hostId), (j[1] = X), (j[2] = t))
        : (t = j[2])
      let Z = (0, o._U)(d._2, t),
        Q = (0, o._U)(d.Ko, Z),
        J = (0, o._U)(V, Z),
        $ = null == Q || null == J ? null : { ...Q, items: J },
        ee = (0, o._U)(C.NX, X),
        et = (0, o._U)(c.dA, X),
        en = (0, o._U)(c.be, X),
        ea = (0, l.A)(),
        ei = en?.type === "mcpServerElicitation" ? en : null,
        eo = (0, o._U)(c.jR, X),
        er =
          null == $ || null == et
            ? null
            : (0, p.fW)(
                $,
                et.filter((e) => null != $.turnId && "turnId" in e.params && e.params.turnId === $.turnId),
                { openAIFormElicitationsEnabled: !0 },
              ),
        el = er?.items.some(Y) ?? !1,
        { data: es } = (0, o._U)(b.pu, P.hostId, { enabled: el }),
        ec = er?.items.filter((e) => "mcp-tool-call" === e.type && (0, f.kT)({ item: e, mcpServerStatuses: es })) ?? [],
        ed = ec.length > 0,
        eu = ed ? ec : (er?.items.filter(K) ?? []),
        ep = eu.length > 0,
        em = ep
          ? eu
          : (er?.items.filter((e) =>
              "mcp-tool-call" === e.type
                ? (0, f.kT)({ item: e, mcpServerStatuses: es })
                : !(0, A.E)(e.type, "user-message", "exec", "patch", "dynamic-tool-call", "turn-diff", "web-search") &&
                  (null == ei || "mcp-server-elicitation" !== e.type || e.requestId !== ei.requestId),
            ) ?? [])
      j[3] !== ee || j[4] !== D || j[5] !== ep || j[6] !== ea
        ? ((n = ee?.outcome === "completed" && ep ? (0, k.b)(ea, D, ee.output) : null),
          (j[3] = ee),
          (j[4] = D),
          (j[5] = ep),
          (j[6] = ea),
          (j[7] = n))
        : (n = j[7])
      let eg = n
      if (null != ee && ("not_completed" === ee.outcome || !ep)) {
        let e
        if (null == M) {
          let e, t
          if (U?.isRestoring === !0 && null != U.originalTurnId && U.originalTurnId === $?.turnId) {
            let e
            return (
              j[8] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(H, {})), (j[8] = e)) : (e = j[8]),
              e
            )
          }
          return (
            j[9] !== U || j[10] !== $?.status
              ? ((e =
                  null == U
                    ? void 0
                    : { isRestored: U.isRestoring, onUndo: $?.status === "inProgress" ? void 0 : U.onUndo }),
                (j[9] = U),
                (j[10] = $?.status),
                (j[11] = e))
              : (e = j[11]),
            j[12] !== ee || j[13] !== W || j[14] !== F || j[15] !== B || j[16] !== q || j[17] !== e
              ? ((t = (0, a.jsx)(O.W, {
                  completion: ee,
                  hasAdvancedCapabilitiesSetup: W,
                  undo: e,
                  onChooseAnotherTask: F,
                  onCompletionComplete: B,
                  onRetryTask: q,
                })),
                (j[12] = ee),
                (j[13] = W),
                (j[14] = F),
                (j[15] = B),
                (j[16] = q),
                (j[17] = e),
                (j[18] = t))
              : (t = j[18]),
            t
          )
        }
        return (
          j[19] !== M ||
          j[20] !== T ||
          j[21] !== ee ||
          j[22] !== R ||
          j[23] !== D ||
          j[24] !== F ||
          j[25] !== B ||
          j[26] !== q
            ? ((e = (0, a.jsx)(w.TD, {
                appInfo: M,
                appPluginName: T,
                completion: ee,
                linkLabel: R,
                message: D,
                onCompletionComplete: B,
                onChooseAnotherTask: F,
                onRetryTask: q,
              })),
              (j[19] = M),
              (j[20] = T),
              (j[21] = ee),
              (j[22] = R),
              (j[23] = D),
              (j[24] = F),
              (j[25] = B),
              (j[26] = q),
              (j[27] = e))
            : (e = j[27]),
          e
        )
      }
      if (null == $ || null == er) {
        let e
        return (
          j[28] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(H, {})), (j[28] = e)) : (e = j[28]),
          e
        )
      }
      let ef = $.turnId ?? "conversational-onboarding-live-activity"
      return (
        j[29] !== ef ? ((r = { turnKey: ef }), (j[29] = ef), (j[30] = r)) : (r = j[30]),
        j[31] !== M ? ((s = null == M ? [] : [M]), (j[31] = M), (j[32] = s)) : (s = j[32]),
        j[33] !== er || j[34] !== em
          ? ((m = { ...er, items: em }), (j[33] = er), (j[34] = em), (j[35] = m))
          : (m = j[35]),
        j[36] !== P.conversationId || j[37] !== P.hostId || j[38] !== $ || j[39] !== eo || j[40] !== s || j[41] !== m
          ? ((y = (0, a.jsx)(g.K, {
              conversationDetailLevel: x.O$,
              conversationId: P.conversationId,
              cwd: G,
              hostId: P.hostId,
              isMostRecentTurn: !0,
              isProjectlessConversation: !0,
              isReadOnly: !0,
              modelProvider: eo,
              renderMcpApps: !0,
              resolvedApps: s,
              turn: $,
              turnSearchKey: "conversational-onboarding-live-activity",
              turnState: m,
            })),
            (j[36] = P.conversationId),
            (j[37] = P.hostId),
            (j[38] = $),
            (j[39] = eo),
            (j[40] = s),
            (j[41] = m),
            (j[42] = y))
          : (y = j[42]),
        j[43] !== r || j[44] !== y
          ? ((I = (0, a.jsx)(o.Ui, { scope: u.$, value: r, children: y })), (j[43] = r), (j[44] = y), (j[45] = I))
          : (I = j[45]),
        j[46] !== ed ? ((_ = ed ? (0, a.jsx)(h.r, {}) : null), (j[46] = ed), (j[47] = _)) : (_ = j[47]),
        j[48] !== eg || j[49] !== B
          ? ((S = null == eg ? null : (0, a.jsx)(v.H, { animate: !0, onComplete: B, children: eg })),
            (j[48] = eg),
            (j[49] = B),
            (j[50] = S))
          : (S = j[50]),
        j[51] !== M || j[52] !== P.conversationId || j[53] !== P.hostId || j[54] !== ei || j[55] !== F || j[56] !== q
          ? ((N =
              null == ei
                ? null
                : (0, a.jsx)(L, {
                    appInfo: M,
                    conversationId: P.conversationId,
                    hostId: P.hostId,
                    pendingRequest: ei,
                    onDecline: F,
                    onRetry: q,
                  })),
            (j[51] = M),
            (j[52] = P.conversationId),
            (j[53] = P.hostId),
            (j[54] = ei),
            (j[55] = F),
            (j[56] = q),
            (j[57] = N))
          : (N = j[57]),
        j[58] !== _ || j[59] !== S || j[60] !== N || j[61] !== I
          ? ((E = (0, a.jsxs)("div", {
              "data-mcp-app-portal-target": "true",
              className: "relative flex w-full flex-col gap-4",
              children: [I, _, S, N],
            })),
            (j[58] = _),
            (j[59] = S),
            (j[60] = N),
            (j[61] = I),
            (j[62] = E))
          : (E = j[62]),
        E
      )
    }
    function K(e) {
      return "assistant-message" === e.type && (0, I.GF)(e.content)
    }
    function Y(e) {
      return (
        "mcp-tool-call" === e.type &&
        null == e.mcpAppResourceUri &&
        (e.result?.type === "success" || (!e.completed && null == e.result))
      )
    }
    function H() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(m.N, {
              className: "text-lg leading-6",
              children: (0, a.jsx)(s.A, {
                id: "electron.onboarding.conversationalOnboarding.executionThinking",
                defaultMessage: "Thinking",
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
  },
  wsDK(e, t, n) {
    var a = n("fo2r"),
      i = n("OWtl")
    let o = (0, a.bD)(i.u, (e) => null, void 0, { key: ({ hostId: e, threadId: t }) => `${e}:${t}` })
    n.d(t, {}, { c: o })
  },
  ser0(e, t, n) {
    n.d(t, { a7: () => H, G6: () => G, gh: () => B, NX: () => F, K: () => V, OK: () => q, e_: () => Y, sm: () => K })
    var a = n("ianF"),
      i = n("fo2r"),
      o = n("meUz"),
      r = n("aNWx"),
      l = n("yJfM"),
      s = n("Dgwo"),
      c = n("pCvK"),
      d = n("binO"),
      u = n("Biv6"),
      p = n("hyoK"),
      m = n("lqHG"),
      g = n("VvpR"),
      f = n("wCOm"),
      h = n("SPnB"),
      v = n("QX7Q"),
      b = n("NF58"),
      y = n("ay73"),
      x = n("GaA7"),
      A = n("OWtl"),
      I = n("PLHV"),
      C = n("wsDK"),
      O = n("ASxG"),
      k = n("kpIY"),
      w = n("OTo7")
    let _ = "electron:conversational-onboarding-conversation",
      S = "electron:conversational-onboarding-conversation-ids",
      N = O.YOg(O.YjP().min(1).transform(o.JXB)),
      E = O.rej({
        appPluginName: O.YjP().nullable().default(null),
        approvedWritableRoot: O.YjP().min(1).nullable(),
        conversationId: O.YjP().min(1).transform(o.JXB),
        hostId: O.YjP().min(1),
        selectedTask: w.Ll,
      }).refine(({ approvedWritableRoot: e, selectedTask: t }) => "desktop_note" !== t || null != e, {
        error: "Local file onboarding requires an approved writable root",
        path: ["approvedWritableRoot"],
      })
    function j(e, t = (0, k.TB)(_, null)) {
      let n = E.safeParse(t)
      return n.success && n.data.hostId === e ? n.data : null
    }
    function M(e) {
      let t = T()
      t.includes(e) || (0, k.jx)(S, [...t, e])
    }
    function T() {
      return N.catch([]).parse((0, k.TB)(S, []))
    }
    let P = `Execute the selected conversational onboarding task immediately. Do not invoke an onboarding skill or interactive onboarding tool. Do not ask follow-up questions or offer task choices. Use a sensible default when optional details are unavailable. Immediately acknowledge the task before calling any tool, using one short user-visible sentence. Always write natural-language text in the user's app language ({locale}), including progress updates and final responses. Give brief progress updates in an ELI5 style without being patronizing. Use one short plain-language sentence describing the user-visible goal, not the implementation. Never mention commands, tools, code, paths, API parameters, filename checks, validation steps, or fallback logic. Do not repeat acknowledgements. Prefer the simplest reliable local toolchain already available and do not install packages. Honor every writable root approved before this conversation. Before the final response, call ${r.Ru} with exactly one terminal outcome. Write completion tool output in the user's app language ({locale}) using that locale's conventions for dates, times, weekday and month names, numbers, and punctuation. Localize task-specific output examples instead of copying their language or formatting. Use {"outcome":"completed","output":"<task-specific output>","url":"<created or affected resource URL>"} when the intended action happened, following any selected task output instruction exactly. Use {"outcome":"not_completed","output":"<friendly first-person sentence>"} when execution succeeded but the intended result could not be achieved. Focus a not_completed output on the user's goal. Omit technical details, tool names, raw constraints, time zones, and error text. Authentication, connector, tool, and runtime errors are execution failures; explain them briefly and stop without calling the completion tool. If the completion tool rejects a terminal result, correct it and retry. After it succeeds, do not call it again. Give one concise final response and stop`,
      R = new Map(),
      D = new Map(),
      L = new Map(),
      U = (0, i.vP)(A.u, null),
      z = (0, i.vU)(A.u, (e, { get: t }) => {
        let n = x.appServices.conversationalOnboarding,
          a = t(h.chatGptAuthenticatedAccountId$),
          i = t(h.chatGptAuthenticatedUserId$)
        return {
          enabled: null != n && null != a && null != i,
          queryKey: ["conversational-onboarding-completion", e, a, i],
          queryFn: async () =>
            (await n?.getTaskCompletionState({ hostId: "local", conversationId: e })) ?? { status: "unavailable" },
          staleTime: 0,
        }
      }),
      F = (0, i.i1)(A.u, (e, { get: t, scope: n }) => {
        if (null == e) return null
        if (null != x.appServices.conversationalOnboarding) {
          let n = t(z, e).data
          if (n?.status === "completed") return n.completion
          if (n?.status !== "absent") return null
        }
        let a = t(p.M, { hostId: t(u.qX, e), threadId: e })
        if (null == a) return null
        let i = t(U) === e ? Math.max(0, a.length - 1) : 0
        for (let e = a.length - 1; e >= i; e -= 1) {
          let i = a[e]
          t(p.hm, i)
          let o = (0, p.od)(n, i)
          if (null != o)
            for (let e = o.items.length - 1; e >= 0; e -= 1) {
              let n = o.items[e]
              if ((n?.type !== "dynamicToolCall" && n?.type !== "mcpToolCall") || n.tool !== r.Ru) continue
              let a = t(p.mz, { ...i, itemId: n.id })
              if (a?.type !== "dynamicToolCall" && a?.type !== "mcpToolCall") continue
              let l = (0, c.N)(a)
              if (null != l) return l
            }
        }
        return null
      }),
      B = (0, i.i1)(A.u, (e, { get: t }) => {
        if (null == e) return !1
        let n = t(u.VY, e)
        return null != n && "inProgress" !== n && null == t(F, e)
      })
    async function q(e, t, n) {
      if (null != x.appServices.conversationalOnboarding) {
        let i = e.query.snapshot(z, t)
        for (await i.cancel(); ;) {
          n.throwIfAborted()
          try {
            let e = await i.fetch()
            if ("completed" === e.status) return e.completion
            if ("absent" === e.status) break
            return null
          } catch (e) {
            if (!(e instanceof a.cc)) throw e
          }
        }
      }
      return e.get(F, t)
    }
    async function G(e, t) {
      let n = await W(e, t),
        a = D.get(n.conversationId)
      return (
        null != a && (await a, D.get(n.conversationId) === a && D.delete(n.conversationId)),
        e.set(U, n.conversationId),
        K(e, t)
      )
    }
    function V(e, t) {
      return W(e, t)
    }
    function W(e, t) {
      let n = L.get(t.hostId) ?? 0,
        a = j(t.hostId)
      if (a?.appPluginName === t.appPluginName && a.selectedTask === t.selectedTask) return Promise.resolve(a)
      let i = R.get(t.hostId),
        r = t.appPluginName
      if (i?.appPluginName === r && i?.generation === n && i.selectedTask === t.selectedTask) return i.promise
      if (i?.generation === n)
        return Promise.reject(Error("Another conversational onboarding task is already starting"))
      let l = (async function (e, t, n) {
        let a = j(t.hostId)
        null != a && (await X(e, a))
        let i = await (async function (
          e,
          {
            agentMode: t,
            loadModelConfig: n,
            hostId: a,
            permissionProfileId: i,
            permissionsRequirements: r,
            projectRoot: l,
            prompt: c,
            serviceTier: d,
            shouldSendPermissionOverrides: u,
          },
        ) {
          let p = await n(),
            g = Z(c),
            h = [l],
            y = (0, b.wW)(h),
            x = await (0, b.fO)(h, { prompt: g }),
            A = x.cwd ?? l
          if (y && null == x.projectlessOutputDirectory) throw Error("No projectless output directory found")
          let { config: C } = await (0, s.V)(e, a).sendRequest(
              "config/read",
              { includeLayers: !1, cwd: A },
              { priority: "critical" },
            ),
            O = (0, v.k)({
              addedFiles: [],
              additionalDeveloperInstructions: P.replaceAll("{locale}", (0, I.O9)()),
              agentMode: (0, o.Jhm)("granular", r) ? "granular" : t,
              permissionProfileId: i,
              shouldSendPermissionOverrides: u,
              collaborationMode: null,
              config: (0, f.Y$)(C),
              configOverrides: { model: p.model, model_reasoning_effort: p.reasoning_effort },
              cwd: A,
              fileAttachments: [],
              input: [],
              model: p.model,
              projectlessOutputDirectory: x.projectlessOutputDirectory,
              reasoningEffort: p.reasoning_effort,
              serviceTier: d,
              threadSource: "conversational_onboarding",
              turnTrigger: "conversational_onboarding",
              threadStartKind: "conversational_onboarding",
              workspaceKind: y ? "projectless" : "project",
              workspaceRoots: x.workspaceRoots,
            }),
            k = await (0, m.g3)(e, a, O)
          "created" === k.status && M(k.conversationId)
          let w = (0, m.c2)(e, k)
          if (null != w) throw w
          if ("created" !== k.status) throw Error("Task creation is not confirmed")
          return k.conversationId
        })(e, t)
        if ((L.get(t.hostId) ?? 0) !== n)
          throw (
            (0, d.F)(e, { conversationId: i, hostId: t.hostId, initiatedBy: "system" }),
            await x.appServices.conversationalOnboarding?.clearTaskCompletionExpectation({
              conversationId: i,
              hostId: t.hostId,
            }),
            Error("Conversational onboarding start was cancelled")
          )
        let r = {
          appPluginName: t.appPluginName,
          approvedWritableRoot: null,
          conversationId: i,
          hostId: t.hostId,
          selectedTask: t.selectedTask,
        }
        return ((0, k.jx)(_, r), M(r.conversationId), r)
      })(e, t, n)
      R.set(t.hostId, { appPluginName: r, generation: n, promise: l, selectedTask: t.selectedTask })
      let c = () => {
        R.get(t.hostId)?.promise === l && R.delete(t.hostId)
      }
      return (l.then(c, c), l)
    }
    async function K(e, t) {
      let n = L.get(t.hostId) ?? 0,
        a = await W(e, t)
      if (
        (!0 === t.requiresCodexAppsReady &&
          (await (async function (e, t, n) {
            let a = { hostId: t, threadId: n },
              i = null
            try {
              let t = await Promise.race([
                e
                  .when((e) => {
                    let t = e.get(C.c, a)
                    return null != t && "starting" !== t.status
                  })
                  .then(() => e.get(C.c, a)),
                new Promise((e) => {
                  i = setTimeout(() => e(null), 35e3)
                }),
              ])
              if (t?.status !== "ready") throw Error("Codex Apps did not become ready for onboarding")
            } finally {
              null != i && clearTimeout(i)
            }
          })(e, t.hostId, a.conversationId)),
        (L.get(t.hostId) ?? 0) !== n)
      )
        throw Error("Conversational onboarding start was cancelled")
      let i = D.get(a.conversationId)
      if (null != i) return (await i, a)
      let o = (async () => {
        if (
          !0 !==
            (await x.appServices.conversationalOnboarding?.expectTaskCompletion({
              conversationId: a.conversationId,
              hostId: t.hostId,
              isRevert: t.isRevert,
              selectedTask: t.selectedTask,
            })) ||
          (L.get(t.hostId) ?? 0) !== n
        )
          throw Error("Conversational onboarding start was cancelled")
        ;(e.queryClient.setQueriesData(
          { queryKey: ["conversational-onboarding-completion", a.conversationId] },
          { status: "pending" },
        ),
          await (0, g.MT)(e, t.hostId, a.conversationId, {
            request: {
              turnTrigger: t.isRevert ? "conversational_onboarding_revert" : "conversational_onboarding",
              threadId: a.conversationId,
              input: [...(null == t.skill ? [] : [t.skill]), { type: "text", text: Z(t.prompt), text_elements: [] }],
              serviceTier: t.serviceTier,
            },
          }))
      })()
      D.set(a.conversationId, o)
      try {
        await o
      } catch (e) {
        throw (D.delete(a.conversationId), e)
      }
      return a
    }
    function Y(e, t) {
      L.set(t, (L.get(t) ?? 0) + 1)
      let n = j(t)
      null != n && X(e, n).catch(() => void 0)
    }
    async function H(e, t) {
      ;(await Promise.all(
        T().map((n) =>
          (0, s.V)(e, t)
            .archiveConversation(n, { useAppServerPins: e.get(y.XF), source: "conversational-onboarding-complete" })
            .then(async () => {
              await x.appServices.conversationalOnboarding?.clearTaskCompletionExpectation({
                hostId: t,
                conversationId: n,
              })
            }),
        ),
      ),
        (0, k.jx)(S, []))
    }
    async function X(e, t) {
      let n
      ;((n = j(t.hostId)),
        n?.conversationId === t.conversationId &&
          ((0, k.jx)(_, null), 1) &&
          (D.delete(t.conversationId),
          (0, d.F)(e, { conversationId: t.conversationId, hostId: t.hostId, initiatedBy: "system" }),
          await x.appServices.conversationalOnboarding?.clearTaskCompletionExpectation({
            conversationId: t.conversationId,
            hostId: t.hostId,
          })))
    }
    function Z(e) {
      return (0, l.Ry)({
        addedFiles: [],
        fileAttachments: [],
        ideContext: null,
        imageAttachments: [],
        prompt: "function" == typeof e ? e() : e,
      })
    }
  },
  Yg8P(e, t, n) {
    let a = [
      { online: 184, retail: 96, corporate: 42 },
      { online: 196, retail: 102, corporate: 38 },
      { online: 231, retail: 110, corporate: 47 },
      { online: 218, retail: 121, corporate: 44 },
      { online: 256, retail: 134, corporate: 53 },
      { online: 247, retail: 146, corporate: 57 },
      { online: 279, retail: 162, corporate: 49 },
      { online: 305, retail: 179, corporate: 66 },
      { online: 402, retail: 265, corporate: 81 },
      { online: 386, retail: 281, corporate: 76 },
      { online: 574, retail: 398, corporate: 109 },
      { online: 641, retail: 432, corporate: 126 },
    ]
    n.d(
      t,
      {},
      {
        k: function (e) {
          let t = a.map((t, n) => {
            let a = new Date(Date.UTC(2026, n, 1))
            return {
              ...t,
              month: e.formatDate(a, { month: "short", timeZone: "UTC" }),
              monthLong: e.formatDate(a, { month: "long", timeZone: "UTC" }),
              total: t.online + t.retail + t.corporate,
            }
          })
          return {
            title: e.formatMessage({
              id: "electron.onboarding.conversationalOnboarding.sampleChart.title",
              defaultMessage: "SnapDock monthly sales orders by channel",
            }),
            subtitle: e.formatMessage({
              id: "electron.onboarding.conversationalOnboarding.sampleChart.subtitle",
              defaultMessage:
                "The chart makes the September retail expansion and November\u2013December holiday surge immediately visible",
            }),
            ordersLabel: e.formatMessage({
              id: "electron.onboarding.conversationalOnboarding.sampleChart.orders",
              defaultMessage: "Orders",
            }),
            accessibilityDescription: e.formatMessage(
              {
                id: "electron.onboarding.conversationalOnboarding.sampleChart.accessibilityDescription",
                defaultMessage:
                  "Stacked monthly columns show direct online, retail partner, and corporate orders. Total orders rise from {startTotal} in {startMonth} to {endTotal} in {endMonth}, with the sharpest growth during the holiday season.",
              },
              {
                startTotal: e.formatNumber(t[0]?.total ?? 0),
                startMonth: t[0]?.monthLong,
                endTotal: e.formatNumber(t.at(-1)?.total ?? 0),
                endMonth: t.at(-1)?.monthLong,
              },
            ),
            data: t,
            series: [
              {
                key: "online",
                label: e.formatMessage({
                  id: "electron.onboarding.conversationalOnboarding.sampleChart.directOnline",
                  defaultMessage: "Direct online",
                }),
                color: "#0b6fc9",
              },
              {
                key: "retail",
                label: e.formatMessage({
                  id: "electron.onboarding.conversationalOnboarding.sampleChart.retailPartners",
                  defaultMessage: "Retail partners",
                }),
                color: "#fac936",
              },
              {
                key: "corporate",
                label: e.formatMessage({
                  id: "electron.onboarding.conversationalOnboarding.sampleChart.corporate",
                  defaultMessage: "Corporate",
                }),
                color: "#e369ad",
              },
            ],
          }
        },
      },
    )
  },
  ifyC(e, t, n) {
    var a = n("Yg8P")
    let i = [1200, 900, 600, 300, 0]
    function o(e) {
      return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;")
    }
    n.d(
      t,
      {},
      {
        d: function (e) {
          let t = (0, a.k)(e),
            n = t.series
              .map(
                ({ label: e }, t) =>
                  `<span class="legend-item"><span class="legend-swatch series-${t + 1}"></span>${o(e)}</span>`,
              )
              .join(""),
            r = t.data
              .map((n) => {
                let a = (n.total / 1300) * 100,
                  i = t.series
                    .map(
                      ({ key: t, label: a }, i) =>
                        `<div class="tooltip-row"><span><span class="tooltip-swatch series-${i + 1}"></span>${o(a)}</span><strong>${o(e.formatNumber(n[t]))}</strong></div>`,
                    )
                    .join(""),
                  r = e.formatMessage(
                    {
                      id: "electron.onboarding.conversationalOnboarding.sampleVisualization.barAccessibilityLabel",
                      defaultMessage:
                        "{month}: {total, number} orders. Direct online: {online, number}. Retail partners: {retail, number}. Corporate: {corporate, number}",
                    },
                    { corporate: n.corporate, month: n.monthLong, online: n.online, retail: n.retail, total: n.total },
                  ),
                  l = e.formatMessage(
                    {
                      id: "electron.onboarding.conversationalOnboarding.sampleVisualization.tooltipTitle",
                      defaultMessage: "{month} \xb7 {total, number} orders",
                    },
                    { month: n.monthLong, total: n.total },
                  )
                return `<div class="bar" role="img" tabindex="0" aria-label="${o(r)}" style="--bar-height:${a}%">
  <span class="total">${o(e.formatNumber(n.total))}</span>
  <span class="stack" aria-hidden="true">
    ${t.series.map(({ key: e }, t) => `<span class="segment series-${t + 1}" style="--series-value:${n[e]}"></span>`).join("")}
  </span>
  <span class="month" aria-hidden="true">${o(n.month)}</span>
  <template>
    <div class="tooltip-title">${o(l)}</div>
    ${i}
  </template>
</div>`
              })
              .join(""),
            l = i
              .map((t) => `<span style="--tick-position:${((1300 - t) / 1300) * 100}%">${o(e.formatNumber(t))}</span>`)
              .join(""),
            s = i
              .filter((e) => e > 0)
              .map((e) => `<span class="grid-line" style="--tick-position:${((1300 - e) / 1300) * 100}%"></span>`)
              .join("")
          return {
            fragment: `<style>
.sample-sales-chart{box-sizing:border-box;width:100%;padding:20px 18px 14px;color:var(--foreground);font-family:var(--font-sans);background:var(--background)}
.chart-heading{display:flex;flex-wrap:wrap;align-items:start;justify-content:space-between;gap:12px;margin-bottom:18px}
.chart-title{margin:0;font-size:24px;line-height:1.2;font-weight:700}.chart-subtitle{margin:5px 0 0;max-width:560px;color:var(--muted-foreground);font-size:14px;line-height:1.4}
.legend{display:flex;flex-wrap:wrap;gap:8px 16px;padding-top:4px;color:var(--muted-foreground);font-size:13px}.legend-item{display:inline-flex;align-items:center;gap:6px}.legend-swatch,.tooltip-swatch{display:inline-block;width:10px;height:10px;border-radius:3px}
.series-1{background:var(--viz-series-1)}.series-2{background:var(--viz-series-2)}.series-3{background:var(--viz-series-3)}
.chart-scroll{overflow:visible;padding:8px 0 4px}.plot-layout{display:grid;grid-template-columns:48px minmax(0,1fr)}
.y-axis{position:relative;height:360px;color:var(--muted-foreground);font-size:12px}.y-axis span{position:absolute;right:10px;top:var(--tick-position);transform:translateY(-50%)}
.plot{position:relative;height:360px;border-bottom:1px solid var(--border);border-left:1px solid var(--border)}.grid-line{position:absolute;right:0;left:0;top:var(--tick-position);border-top:1px solid var(--border);pointer-events:none}
.bars{position:absolute;inset:0 12px;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:clamp(6px,1vw,12px)}
.bar{position:relative;display:flex;height:100%;min-width:0;cursor:default;align-items:stretch;justify-content:flex-end;border:0;padding:0;color:var(--foreground);font:inherit;background:transparent;outline:none}
.bar:focus-visible{border-radius:4px;box-shadow:0 0 0 2px var(--ring)}.bar:hover .stack,.bar:focus-visible .stack{filter:brightness(1.06);transform:translateY(-2px)}
.stack{position:absolute;inset:auto 0 0;display:flex;height:var(--bar-height);min-height:2px;flex-direction:column-reverse;overflow:hidden;border-radius:4px 4px 0 0;transition:transform 120ms ease,filter 120ms ease}.segment{min-height:1px;flex:var(--series-value)}
.total{position:absolute;bottom:calc(var(--bar-height) + 6px);left:50%;transform:translateX(-50%);font-size:11px;font-weight:600;white-space:nowrap}.month{position:absolute;top:calc(100% + 9px);left:50%;transform:translateX(-50%);color:var(--muted-foreground);font-size:12px;white-space:nowrap}
.tooltip{position:absolute;z-index:5;min-width:180px;max-width:240px;border:1px solid var(--border);border-radius:10px;padding:10px 12px;color:var(--popover-foreground);font-size:12px;background:var(--popover);box-shadow:0 8px 24px color-mix(in srgb,var(--foreground) 14%,transparent);pointer-events:none;transform:translateX(-50%)}
.tooltip[hidden]{display:none}.tooltip-title{margin-bottom:7px;font-weight:700}.tooltip-row{display:flex;align-items:center;justify-content:space-between;gap:18px;margin-top:4px}.tooltip-row>span{display:flex;align-items:center;gap:6px}.tooltip-swatch{width:8px;height:8px}
.axis-caption{margin-top:26px;text-align:center;color:var(--muted-foreground);font-size:12px}
@media(max-width:560px){.sample-sales-chart{padding-inline:8px}.chart-title{font-size:20px}}
</style>
<section class="sample-sales-chart" aria-label="${o(t.accessibilityDescription)}">
  <header class="chart-heading">
    <div><h2 class="chart-title">${o(t.title)}</h2><p class="chart-subtitle">${o(t.subtitle)}</p></div>
    <div class="legend" aria-label="${o(t.title)}">${n}</div>
  </header>
  <div class="chart-scroll">
    <div class="plot-layout">
      <div class="y-axis" aria-hidden="true">${l}</div>
      <div class="plot"><div aria-hidden="true">${s}</div><div class="bars">${r}</div><div class="tooltip" role="status" hidden></div></div>
    </div>
  </div>
  <div class="axis-caption">${o(t.ordersLabel)}</div>
</section>
<script>
(() => {
  const script = document.currentScript;
  const root = script?.previousElementSibling;
  const viewport = root?.querySelector('.chart-scroll');
  const plot = root?.querySelector('.plot');
  const tooltip = root?.querySelector('.tooltip');
  if (!(viewport instanceof HTMLElement) || !(plot instanceof HTMLElement) || !(tooltip instanceof HTMLElement)) return;
  let active = null;
  const hide = (trigger) => {
    if (active !== trigger) return;
    active = null;
    tooltip.hidden = true;
  };
  const show = (trigger, clientX) => {
    const template = trigger.querySelector('template');
    if (!(template instanceof HTMLTemplateElement)) return;
    active = trigger;
    tooltip.replaceChildren(template.content.cloneNode(true));
    tooltip.hidden = false;
    const plotRect = plot.getBoundingClientRect();
    const viewportRect = viewport.getBoundingClientRect();
    const triggerRect = trigger.getBoundingClientRect();
    const stackRect = trigger.querySelector('.stack')?.getBoundingClientRect() ?? triggerRect;
    const desiredX = clientX ?? triggerRect.left + triggerRect.width / 2;
    const tooltipRect = tooltip.getBoundingClientRect();
    const visibleLeft = Math.max(0, viewportRect.left - plotRect.left);
    const visibleRight = Math.min(plotRect.width, viewportRect.right - plotRect.left);
    const x = Math.max(visibleLeft + tooltipRect.width / 2 + 8, Math.min(visibleRight - tooltipRect.width / 2 - 8, desiredX - plotRect.left));
    const stackTop = stackRect.top - plotRect.top;
    const above = stackTop - tooltipRect.height - 8;
    const preferredY = above >= 8 ? above : stackTop + 8;
    const y = Math.max(8, Math.min(plotRect.height - tooltipRect.height - 8, preferredY));
    tooltip.style.left = x + 'px';
    tooltip.style.top = y + 'px';
  };
  for (const trigger of root.querySelectorAll('.bar')) {
    trigger.addEventListener('pointerenter', (event) => show(trigger, event.clientX));
    trigger.addEventListener('pointermove', (event) => show(trigger, event.clientX));
    trigger.addEventListener('pointerleave', () => hide(trigger));
    trigger.addEventListener('focus', () => show(trigger));
    trigger.addEventListener('blur', () => hide(trigger));
  }
})();
<\/script>`,
            title: t.title,
          }
        },
      },
    )
  },
  YxgN(e, t, n) {
    var a = n("ASxG"),
      i = n("Kwur"),
      o = n("Mnx9"),
      r = n("IwWv"),
      l = n("OTo7")
    n.d(
      t,
      {},
      {
        B: async function ({
          accountId: e,
          userId: t,
          locale: n,
          mailProvider: s,
          role: c,
          mode: d,
          signal: u,
          assignedTaskIds: p,
          generalTaskIds: m,
        }) {
          let g,
            f = { provider_id: "codex-starter-tasks", role: c, mail_provider: s },
            h = {
              additionalHeaders: {
                ...(0, o.n)("generic" === d ? p : void 0, "generic" === d ? m : void 0),
                "oai-language": n,
              },
              expectedErrorStatuses: [404, 503],
              expectedIdentity: { accountId: e, userId: t },
              signal: AbortSignal.any([u, AbortSignal.timeout("cached" === d ? 2e3 : 1e4)]),
            }
          if (
            "pending" ===
            (g =
              "prewarm" === d
                ? await i.Request.safePost("/onboarding/recommendations", { ...h, requestBody: f })
                : "cached" === d
                  ? await i.Request.safeGet("/onboarding/recommendations/status", { ...h, parameters: { query: f } })
                  : await i.Request.safeGet("/onboarding/recommendations", {
                      ...h,
                      parameters: { query: { ...f, default: !0 } },
                    })).status
          )
            return null
          if ("codex-starter-tasks" !== g.provider_id) throw Error("Unexpected onboarding recommendation provider")
          return {
            role: c,
            assignment_source: g.assignment_source,
            personalized_task_fallbacks: g.personalized_task_fallbacks,
            task_ids: a.YOg(l.Ll).parse(g.task_ids),
            task_definitions: (0, r.YL)({ tasks: g.tasks }).tasks,
          }
        },
      },
    )
  },
  vDbA(e, t, n) {
    var a = n("fo2r"),
      i = n("svjy"),
      o = n("OWtl"),
      r = n("YxgN")
    let l = (0, a.vU)(o.u, (e) => ({
      queryKey: ["starter-task-personalization-prewarm", e],
      enabled: !1,
      staleTime: 1 / 0,
      gcTime: 1 / 0,
      retry: !1,
      queryFn: ({ signal: t }) => (0, r.B)({ ...e, role: null, mailProvider: null, mode: "prewarm", signal: t }),
    }))
    n.d(
      t,
      {},
      {
        K: function (e, t, n) {
          let a = e.personalized_task_fallbacks
          if (null == t || null == a) return e
          let i = { ...e.task_definitions },
            o = e.task_ids.map((o) => {
              let r = n.find((e) => e === o || a[e] === o),
                l = null == r ? void 0 : t.task_definitions[r],
                s = e.task_definitions[o]
              return null != r &&
                r !== o &&
                t.task_ids.includes(r) &&
                null != l &&
                null != s &&
                l.pluginName === s.pluginName &&
                l.pluginId === s.pluginId
                ? ((i[r] = l), r)
                : o
            })
          return { ...e, task_ids: o, task_definitions: i }
        },
        _: function (e, t, n) {
          t.isLoading ||
            n.isLoading ||
            "chatgpt" !== t.authMethod ||
            null == t.accountId ||
            null == t.userId ||
            !n.shouldShowStandardOnboarding ||
            !n.shouldShowConversationalOnboarding ||
            n.shouldShowTeenOnboarding ||
            e.query
              .getOrFetch(l, { accountId: t.accountId, userId: t.userId, locale: e.get(i.g).locale })
              .catch(() => void 0)
        },
      },
    )
  },
  IwWv(e, t, n) {
    n.d(t, { lj: () => p, YL: () => g, qu: () => m })
    var a = n("niyd"),
      i = n("meUz"),
      o = n("ASxG"),
      r = n("hZax"),
      l = n("H5Qk")
    let s = {
        tasks: {
          computer_use: n("Dtac").o,
          hold_next_free_hour: {
            microsoftPluginId: "plugin_connector_1p_fd0f4f41caa88191a9456514bbffa06d",
            pluginId: "plugin_connector_1p_f8509de903288191b14a160c6c5d20b0",
            pluginName: "google-calendar",
            prompt:
              "Use the available Google Calendar integration to find the user's first available 30-minute block during normal working hours in the next 7 days. Use the user's primary calendar without asking follow-up questions. Create one native Google Calendar Focus Time event titled `Focus time` for that block. Call create_event with calendar_id `primary`, event_type `focusTime`, attendees `[]`, self_attendance `omit`, add_google_meet `false`, auto_decline_mode `declineNone`, chat_status `doNotDisturb`, and transparency `opaque`. Make only one native Focus Time attempt; if Google rejects it, create one standard busy event for the same block with event_type `default`, attendees `[]`, self_attendance `omit`, add_google_meet `false`, and transparency `opaque` instead of retrying other Focus Time variations. If no valid block is available in the next 7 days, do not create an event. When reporting a completed result, set output to a concise, human-readable start date and time such as `Fri, Jun 26 at 10:30 AM`; omit the end time and time zone",
            microsoftPrompt:
              "Use the available Outlook Calendar integration to find the user's first available 30-minute block during normal working hours in the next 7 days. Use the user's primary calendar without asking follow-up questions. Create a calendar event titled `Focus time` for that block to hold it. If no valid block is available in the next 7 days, do not create an event. When reporting a completed result, set output to a concise, human-readable start date and time such as `Fri, Jun 26 at 10:30 AM`; omit the end time and time zone",
            messages: {
              completionLinkLabel: (0, l.zR)({
                id: "electron.onboarding.conversationalOnboarding.pluginTasks.calendar.completionLinkLabel",
                defaultMessage: "Focus Block",
              }),
              completionMessage: (0, l.zR)({
                id: "electron.onboarding.conversationalOnboarding.pluginTasks.calendar.completionMessage",
                defaultMessage:
                  "{hasText, select, yes {I scheduled a 30-minute block: {text}} other {Your focus block is scheduled}}\nHere\u2019s a link: {link}\nNow you\u2019ve got focus time on the books. That\u2019s our first task done. You\u2019re ready to go.",
              }),
              label: (0, l.zR)({
                id: "electron.onboarding.conversationalOnboarding.pluginTasks.calendar.label",
                defaultMessage: "Schedule a focus block",
              }),
            },
          },
          send_message_to_self: {
            microsoftPluginId: "plugin_connector_1p_eba8b52fe53881918408d4b46b957644",
            pluginId: "plugin_asdk_app_69a1d78e929881919bba0dbda1f6436d",
            pluginName: "slack",
            prompt:
              "Use the available Slack integration to read the current user's profile, then send a direct message to that same Slack user. Send exactly `Hi from your ChatGPT assistant!` and no additional message text. Do not ask the user to identify themselves or choose a recipient",
            microsoftPrompt:
              "Use the available Microsoft Teams integration to send the current user a note to self. Prefer an existing self-chat; otherwise create a one-member group chat containing only the caller. Send exactly `Hi from your agent!` and no additional message text. Do not ask the user to identify themselves or choose a recipient",
            messages: {
              completionLinkLabel: (0, l.zR)({
                id: "electron.onboarding.conversationalOnboarding.pluginTasks.messaging.completionLinkLabel.default",
                defaultMessage: "Slack DM",
              }),
              completionMessage: (0, l.zR)({
                id: "electron.onboarding.conversationalOnboarding.pluginTasks.messaging.completionMessage",
                defaultMessage:
                  "Message sent\nHere\u2019s a link: {link}\nThat\u2019s our first task done. When you\u2019re ready, I can take it further: recurring reminders, scheduled updates, automations that run on their own. You\u2019re all set.",
              }),
              label: (0, l.zR)({
                id: "electron.onboarding.conversationalOnboarding.pluginTasks.messaging.label",
                defaultMessage: "Send a message to myself",
              }),
              microsoftCompletionLinkLabel: (0, l.zR)({
                id: "electron.onboarding.conversationalOnboarding.pluginTasks.messaging.completionLinkLabel.microsoft",
                defaultMessage: "Teams chat",
              }),
            },
          },
        },
      },
      c = o.Ikc({
        id: o.YjP().min(1),
        defaultMessage: o.YjP().min(1),
        description: o.YjP().min(1).optional(),
        translations: o.g1P(o.YjP(), o.YjP().min(1)).optional(),
      }),
      d = o.Ikc({
        completionLinkLabel: c,
        completionMessage: c.refine(
          ({ defaultMessage: e, translations: t }) =>
            [e, ...Object.values(t ?? {})].every(
              (t) =>
                2 === t.split("{link}").length &&
                t.split("{text}").length <= 2 &&
                t.includes("{text}") === e.includes("{text}"),
            ),
          "Expected exactly one {link} and at most one {text}",
        ),
        label: c,
        microsoftCompletionLinkLabel: c.optional(),
      }),
      u = o.Ikc({
        connectorResolved: o.zMY().optional(),
        messages: d,
        microsoftPluginId: o.YjP().min(1).optional(),
        microsoftPrompt: o.YjP().min(1).optional(),
        pluginId: o.YjP().min(1).optional(),
        pluginName: o.YjP().min(1),
        prompt: o.YjP().min(1),
        revertPrompt: o.YjP().min(1).optional(),
      }),
      p = o.Ikc({ tasks: o.g1P(o.YjP().min(1), u) }).parse(s)
    function m(e) {
      let t,
        n,
        i,
        o = (0, a.c)(6)
      o[0] !== e ? ((t = void 0 === e ? {} : e), (o[0] = e), (o[1] = t)) : (t = o[1])
      let { disableExposureLog: l } = t,
        s = void 0 !== l && l
      o[2] !== s ? ((n = { disableExposureLog: s }), (o[2] = s), (o[3] = n)) : (n = o[3])
      let { value: c } = (0, r.Fj)("1242950165", n)
      return (o[4] !== c ? ((i = g(c)), (o[4] = c), (o[5] = i)) : (i = o[5]), i)
    }
    function g(e) {
      let t = o.g1P(o.YjP().min(1), o.L5J()).safeParse(e.tasks)
      return t.success
        ? {
            tasks: Object.fromEntries(
              Object.entries(t.data).flatMap(([e, t]) => {
                if ("computer_use" === e) return []
                let n = u.safeParse(t)
                return n.success && n.data.pluginName !== i.t_C ? [[e, n.data]] : []
              }),
            ),
          }
        : { tasks: {} }
    }
  },
  OTo7(e, t, n) {
    var a = n("ASxG")
    let i = a.YjP().min(1),
      o = a.k5n(["desktop_note", "csv_chart", "data_science_csv_chart", "view_protein_structure"]),
      r = a.Ikc({
        remotePluginId: a.YjP().min(1).optional(),
        iconAppId: a.YjP().min(1).optional(),
        label: a.YjP().min(1),
      })
    n.d(
      t,
      {},
      { Ll: i, MV: r, u8: o, wJ: ["desktop_note", "csv_chart", "hold_next_free_hour", "send_message_to_self"] },
    )
  },
  NJKr(e, t, n) {
    n.d(t, {
      zq: () => W,
      Oi: () => en,
      Dw: () => J,
      Cx: () => $,
      $P: () => B,
      K$: () => Y,
      ci: () => ee,
      SM: () => Z,
      lT: () => Q,
      Bd: () => K,
      hv: () => et,
      wG: () => F,
      x$: () => H,
      S: () => V,
      oe: () => G,
      qL: () => q,
    })
    var a = n("niyd"),
      i = n("Qj3r"),
      o = n("T4l2"),
      r = n.n(o),
      l = n("fo2r"),
      s = n("meUz"),
      c = n("AApV"),
      d = n("VsZQ"),
      u = n("h6fL"),
      p = n("wwME"),
      m = n("Lz8z"),
      g = n("b5As"),
      f = n("hZax"),
      h = n("YxgN"),
      v = n("vDbA"),
      b = n("IwWv"),
      y = n("OTo7"),
      x = n("aLZ2"),
      A = n("Lru8"),
      I = n("Rccn"),
      C = n("DvNy"),
      O = n("EOWJ"),
      k = n("alUj"),
      w = n("Pyfq"),
      _ = n("a1F5"),
      S = n("BGqp"),
      N = n("gOnr"),
      E = n("Sd8U"),
      j = n("vLpE"),
      M = n("CMJl"),
      T = n("gchn")
    let P = y.Ll.array().catch([]),
      R = { desktop_note: I.Ue, csv_chart: A.SQ },
      D = {
        ...R,
        data_science_csv_chart: A.GO,
        view_protein_structure: function (e, t, n) {
          let i = (0, O.P)({ ...e, pluginName: "structure-viewer" }, t, n)
          return {
            ...i,
            reset(e) {
              ;(i.reset(e), e.set(M.e, null))
            },
            retry: (e, t, n) => (e.set(M.e, null), i.retry(e, t, n)),
            View: function (e) {
              var t, n
              let o,
                r,
                s,
                c,
                d,
                u,
                p,
                m,
                g,
                f,
                h,
                v,
                b,
                y = (0, a.c)(44),
                x = (0, l.Ul)(M.e),
                A = (0, l.Ul)(C.s7)
              if (null == x || null == A) {
                let t
                return (y[0] !== e ? ((t = (0, k.jsx)(i.View, { ...e })), (y[0] = e), (y[1] = t)) : (t = y[1]), t)
              }
              y[2] !== e.context
                ? ((t = e.context),
                  (n = i),
                  (o = t.remotePlugins?.find((e) => e.pluginId === n.pluginId)?.plugin),
                  (y[2] = e.context),
                  (y[3] = o))
                : (o = y[3])
              let I = o,
                O = I?.logoPath ?? null,
                T = I?.logoDarkPath ?? null
              ;(y[4] === Symbol.for("react.memo_cache_sentinel")
                ? ((r = ["structure-viewer"]), (y[4] = r))
                : (r = y[4]),
                y[5] !== x.app.description ||
                y[6] !== x.app.id ||
                y[7] !== x.app.installUrl ||
                y[8] !== x.app.name ||
                y[9] !== O ||
                y[10] !== T
                  ? ((s = {
                      appMetadata: null,
                      branding: null,
                      description: x.app.description,
                      distributionChannel: null,
                      iconAssets: null,
                      iconDarkAssets: null,
                      id: x.app.id,
                      installUrl: x.app.installUrl,
                      isAccessible: !1,
                      isEnabled: !0,
                      labels: null,
                      logoUrl: O,
                      logoUrlDark: T,
                      name: x.app.name,
                      pluginDisplayNames: r,
                    }),
                    (y[5] = x.app.description),
                    (y[6] = x.app.id),
                    (y[7] = x.app.installUrl),
                    (y[8] = x.app.name),
                    (y[9] = O),
                    (y[10] = T),
                    (y[11] = s))
                  : (s = y[11]))
              let P = s,
                R = `/welcome/conversational-onboarding/${A.conversationId}`
              return (
                y[12] !== A.conversationId || y[13] !== A.hostId || y[14] !== R
                  ? ((c = {
                      conversationId: A.conversationId,
                      hostId: A.hostId,
                      pathname: R,
                      projectContext: null,
                      routeKind: "local-thread",
                      routeTemplate: "/welcome/conversational-onboarding/:conversationId",
                      search: "",
                    }),
                    (y[12] = A.conversationId),
                    (y[13] = A.hostId),
                    (y[14] = R),
                    (y[15] = c))
                  : (c = y[15]),
                y[16] !== A.conversationId || y[17] !== A.hostId
                  ? ((d = (0, k.jsx)(w.$, { conversationId: A.conversationId, hostId: A.hostId })),
                    (y[16] = A.conversationId),
                    (y[17] = A.hostId),
                    (y[18] = d))
                  : (d = y[18]),
                y[19] !== A.conversationId
                  ? ((u = (0, E.p)(A.conversationId, "main", A.conversationId)),
                    (y[19] = A.conversationId),
                    (y[20] = u))
                  : (u = y[20]),
                y[21] !== x.item ? ((p = [x.item]), (y[21] = x.item), (y[22] = p)) : (p = y[22]),
                y[23] !== P || y[24] !== A.conversationId || y[25] !== A.hostId || y[26] !== p
                  ? ((m = (0, k.jsx)(_.g, {
                      conversationId: A.conversationId,
                      hostId: A.hostId,
                      items: p,
                      appInfoOverride: P,
                      shouldInitialize: !0,
                    })),
                    (y[23] = P),
                    (y[24] = A.conversationId),
                    (y[25] = A.hostId),
                    (y[26] = p),
                    (y[27] = m))
                  : (m = y[27]),
                y[28] !== P || y[29] !== A.conversationId || y[30] !== A.hostId || y[31] !== x.item
                  ? ((g = (0, k.jsx)(S.T, {
                      conversationId: A.conversationId,
                      hostId: A.hostId,
                      item: x.item,
                      appInfoOverride: P,
                      shouldAutoExpandMcpApp: !0,
                    })),
                    (y[28] = P),
                    (y[29] = A.conversationId),
                    (y[30] = A.hostId),
                    (y[31] = x.item),
                    (y[32] = g))
                  : (g = y[32]),
                y[33] === Symbol.for("react.memo_cache_sentinel")
                  ? ((f = (0, k.jsx)(N.r, {})), (y[33] = f))
                  : (f = y[33]),
                y[34] !== m || y[35] !== g
                  ? ((h = (0, k.jsxs)("div", {
                      "data-mcp-app-portal-target": "true",
                      className: "relative flex w-full flex-col gap-4",
                      children: [m, g, f],
                    })),
                    (y[34] = m),
                    (y[35] = g),
                    (y[36] = h))
                  : (h = y[36]),
                y[37] !== h || y[38] !== u
                  ? ((v = (0, k.jsx)(l.Ui, { scope: E.PR, value: u, children: h })),
                    (y[37] = h),
                    (y[38] = u),
                    (y[39] = v))
                  : (v = y[39]),
                y[40] !== v || y[41] !== c || y[42] !== d
                  ? ((b = (0, k.jsxs)(j.R, { route: c, children: [d, v] })),
                    (y[40] = v),
                    (y[41] = c),
                    (y[42] = d),
                    (y[43] = b))
                  : (b = y[43]),
                b
              )
            },
          }
        },
      },
      L = (0, l.vP)(C.Dx, () => ({
        entries: new Map(),
        pluginIds: new Map(),
        pluginNames: new Map(),
        visibleTaskIds: null,
      })),
      U = (0, l.vP)(C.Dx, void 0),
      z = (0, l.vP)(C.Dx, null),
      F = (0, l.vP)(C.Dx, []),
      B = (0, l.un)(C.Dx, ({ get: e }) => {
        let t = e(L)
        if (null == t.visibleTaskIds || null == e(U)) return null
        let n = e(Y),
          a = e(F)
        return t.visibleTaskIds.filter((e) => t.pluginNames.has(e) && !n.has(e) && !a.includes(e))
      }),
      q = (0, l.un)(C.Dx, ({ get: e }) => {
        let t = e(L).visibleTaskIds,
          n = e(B)
        if (null == t || null == n) return null
        let a = t.filter((e) => !n.includes(e))
        for (let e of Object.keys(R)) {
          if (a.length >= 2) break
          a.includes(e) || a.push(e)
        }
        return a
      }),
      G = (0, l.un)(C.Dx, ({ get: e }) => Array.from(new Set(e(L).pluginNames.values()))),
      V = (0, l.un)(C.Dx, ({ get: e }) => Array.from(new Set(e(L).pluginIds.values()))),
      W = (0, l.i1)(C.Dx, (e, { get: t }) => t(L).entries.get(e) ?? null),
      K = (0, l.i1)(C.Dx, (e, { get: t }) => {
        if (null == e) return null
        let n = t(z)
        return n?.taskId === e ? n.entry : t(W, e)
      }),
      Y = (0, l.un)(C.Dx, ({ get: e }) => {
        let t = new Map(),
          n = e(U)
        if (null == n) return t
        for (let [a, i] of e(L).pluginIds) {
          let e = n.find((e) => e.plugin.remotePluginId === i)
          null != e && t.set(a, e)
        }
        return t
      })
    function H(e, t) {
      let n,
        o,
        s,
        b,
        x,
        A,
        I,
        C,
        O,
        k,
        w,
        _,
        S = (0, a.c)(52),
        {
          computerUseAvailable: N,
          isComputerUseAvailabilityLoading: E,
          mailProvider: j,
          plan: M,
          plugins: D,
          selectedRole: z,
        } = t,
        { accountId: F, authMethod: B, userId: G } = (0, u.As)(),
        { locale: V } = (0, d.A)(),
        { platform: W, isLoading: K } = (0, p.V)(),
        Y = (0, f.Ou)("2165992955"),
        H = (0, f.Ou)("1852804523")
      S[0] === Symbol.for("react.memo_cache_sentinel") ? ((n = { disableExposureLog: !0 }), (S[0] = n)) : (n = S[0])
      let Z = (0, f.Ou)("2165992955", n),
        Q = (0, l.Ul)(q)
      S[1] !== Z || S[2] !== z
        ? ((o = P.parse(Z.get("general", []))),
          (s = null == z ? null : P.parse(Z.get(z, o))),
          (S[1] = Z),
          (S[2] = z),
          (S[3] = o),
          (S[4] = s))
        : ((o = S[3]), (s = S[4]))
      let $ = s,
        et = "chatgpt" === B && null != z && null != j && null != F && null != G && !K && !E
      ;(S[5] !== F ||
      S[6] !== N ||
      S[7] !== o ||
      S[8] !== V ||
      S[9] !== j ||
      S[10] !== W ||
      S[11] !== $ ||
      S[12] !== z ||
      S[13] !== G
        ? ((b = ["conversational-onboarding-task-catalog", F, G, N, W, V, j, z, o, $]),
          (S[5] = F),
          (S[6] = N),
          (S[7] = o),
          (S[8] = V),
          (S[9] = j),
          (S[10] = W),
          (S[11] = $),
          (S[12] = z),
          (S[13] = G),
          (S[14] = b))
        : (b = S[14]),
        S[15] !== F || S[16] !== o || S[17] !== V || S[18] !== j || S[19] !== $ || S[20] !== z || S[21] !== G
          ? ((x = async (e) => {
              let { signal: t } = e
              if (null == j || null == z || null == F || null == G)
                throw Error("Missing backend onboarding task context")
              try {
                let e = { accountId: F, userId: G, locale: V, mailProvider: j, role: z, signal: t },
                  [n, a] = await Promise.all([
                    (0, h.B)({ ...e, mode: "generic", assignedTaskIds: $ ?? o, generalTaskIds: o }),
                    (0, h.B)({ ...e, role: null, mailProvider: null, mode: "cached" }).catch(
                      () => (t.throwIfAborted(), null),
                    ),
                  ])
                return null == n ? X(z) : (0, v.K)(n, a, "general" === n.assignment_source ? o : ($ ?? o))
              } catch {
                return (t.throwIfAborted(), X(z))
              }
            }),
            (S[15] = F),
            (S[16] = o),
            (S[17] = V),
            (S[18] = j),
            (S[19] = $),
            (S[20] = z),
            (S[21] = G),
            (S[22] = x))
          : (x = S[22]),
        S[23] !== et || S[24] !== b || S[25] !== x
          ? ((A = { enabled: et, queryKey: b, queryFn: x, staleTime: 1 / 0, retry: !1 }),
            (S[23] = et),
            (S[24] = b),
            (S[25] = x),
            (S[26] = A))
          : (A = S[26]))
      let { data: en } = (0, i.I)(A)
      ;(S[27] !== B ||
      S[28] !== en ||
      S[29] !== N ||
      S[30] !== E ||
      S[31] !== K ||
      S[32] !== V ||
      S[33] !== j ||
      S[34] !== M ||
      S[35] !== W ||
      S[36] !== e ||
      S[37] !== z ||
      S[38] !== H
        ? ((I = () => {
            if (null == z || null == j || K || E) return
            let t = "chatgpt" === B ? en : X(z)
            if (null == t) return
            let { catalog: n } = (function ({
              computerUseAvailable: e = !0,
              platform: t,
              config: n,
              taskIds: a,
              locale: i,
              mailProvider: o,
              plan: l,
              randomizeOrder: s,
            }) {
              let c = new Map(),
                d = new Map(),
                u = new Map(),
                p = (0, m.tN)(o, l),
                f = (a) => {
                  for (let o of a) {
                    if (c.size >= 8) break
                    if (c.has(o) || ("computer_use" === o && (!e || "macOS" !== t))) continue
                    let a = J(o, n, i, p)
                    if (null != a) {
                      if (ee(a)) {
                        let e = a.pluginName
                        if (!(0, g.sM)(e, l)) continue
                        ;(null != a.pluginId && d.set(o, a.pluginId), u.set(o, e))
                      }
                      c.set(o, a)
                    }
                  }
                }
              f(a)
              let h = c.size > 0
              return (
                h || f(y.wJ),
                {
                  catalog: {
                    entries: new Map([...Object.entries(R), ...c]),
                    pluginIds: d,
                    pluginNames: u,
                    visibleTaskIds: s ? r()(Array.from(c.keys())) : Array.from(c.keys()),
                  },
                  hasAssignedTasks: h,
                }
              )
            })({
              computerUseAvailable: N,
              platform: W,
              config: { tasks: t.task_definitions },
              taskIds: t.task_ids,
              locale: V,
              mailProvider: j,
              plan: M,
              randomizeOrder: H.get("randomize_order", !1),
            })
            !(function (e, t) {
              e.set(L, t)
              let n = e.get(T.hu)
              if (null == n) return
              let a = n.declinedTasks.filter((e) => t.entries.has(e))
              if ("capabilities" === n.phase || null == n.selectedTask || t.entries.has(n.selectedTask)) {
                a.length !== n.declinedTasks.length && e.set(T.hu, { ...n, declinedTasks: a })
                return
              }
              e.set(T.hu, {
                ...n,
                declinedTasks: a,
                phase: "task",
                selectedTask: null,
                permissionStatus: "not-requested",
              })
            })(e, n)
          }),
          (C = [B, en, N, V, j, E, K, W, M, e, z, H]),
          (S[27] = B),
          (S[28] = en),
          (S[29] = N),
          (S[30] = E),
          (S[31] = K),
          (S[32] = V),
          (S[33] = j),
          (S[34] = M),
          (S[35] = W),
          (S[36] = e),
          (S[37] = z),
          (S[38] = H),
          (S[39] = I),
          (S[40] = C))
        : ((I = S[39]), (C = S[40])),
        (0, c.useEffect)(I, C),
        S[41] !== en || S[42] !== et || S[43] !== Y || S[44] !== z || S[45] !== Q
          ? ((O = () => {
              null != z && et && null != en && null != Q && 0 !== Q.length && (Y.get("general", []), Y.get(z, null))
            }),
            (k = [en, et, Y, z, Q]),
            (S[41] = en),
            (S[42] = et),
            (S[43] = Y),
            (S[44] = z),
            (S[45] = Q),
            (S[46] = O),
            (S[47] = k))
          : ((O = S[46]), (k = S[47])),
        (0, c.useEffect)(O, k),
        S[48] !== D || S[49] !== e
          ? ((w = () => {
              var t, n
              ;((t = e), (n = D), t.set(U, n))
            }),
            (_ = [D, e]),
            (S[48] = D),
            (S[49] = e),
            (S[50] = w),
            (S[51] = _))
          : ((w = S[50]), (_ = S[51])),
        (0, c.useEffect)(w, _))
    }
    function X(e) {
      return { role: e, task_ids: [...y.wJ], task_definitions: b.lj.tasks }
    }
    function Z(e, t) {
      e.set(F, (e) => (e.includes(t) ? e : [...e, t]))
    }
    function Q(e) {
      e.set(F, (e) => (0 === e.length ? e : []))
    }
    function J(e, t, n, a) {
      let i
      if ("computer_use" !== e && t.tasks[e]?.pluginName === s.t_C) return null
      let o = $(e)
      if (null != o) return o
      let r = y.u8.safeParse(e)
      if (r.success) {
        let i = D[r.data]
        if ("function" == typeof i) {
          let o = t.tasks[e] ?? b.lj.tasks[e]
          return null == o ? null : i(o, n, a)
        }
      }
      if (Object.hasOwn(t.tasks, e)) {
        i = t.tasks[e]
        let n = b.lj.tasks[e]
        n?.pluginName === i.pluginName &&
          (i = {
            ...i,
            microsoftPluginId: i.microsoftPluginId ?? n.microsoftPluginId,
            pluginId: i.pluginId ?? n.pluginId,
          })
      } else Object.hasOwn(b.lj.tasks, e) && (i = b.lj.tasks[e])
      return null == i ? null : (0, O.P)(i, n, a)
    }
    function $(e) {
      if ("computer_use" === e) return (0, x.Sp)()
      let t = y.u8.safeParse(e)
      if (!t.success) return null
      let n = D[t.data]
      return "function" == typeof n ? null : n
    }
    function ee(e) {
      return null != e && "pluginName" in e
    }
    function et(e, t) {
      let n = e.get(W, t)
      if (null == n) throw Error(`Unknown conversational onboarding task: ${t}`)
      return (e.set(z, { entry: n, taskId: t }), n)
    }
    function en(e) {
      e.set(z, null)
    }
  },
  SKMC(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      o = n("on57"),
      r = n("Zm2g"),
      l = n("wwME"),
      s = n("tcN2")
    n.d(
      t,
      {},
      {
        P: function (e) {
          let t,
            n,
            c,
            d = (0, i.c)(9),
            { className: u } = e,
            { platform: p } = (0, l.V)(),
            m = "macOS" === p ? "/System/Applications/System Settings.app" : null
          d[0] !== m ? ((t = { appPath: m, size: "medium" }), (d[0] = m), (d[1] = t)) : (t = d[1])
          let { iconMedium: g } = (0, r.x)(t)
          if (null != g) {
            let e
            return (
              d[2] !== u || d[3] !== g
                ? ((e = (0, a.jsx)("img", { alt: "", "aria-hidden": !0, className: u, src: g })),
                  (d[2] = u),
                  (d[3] = g),
                  (d[4] = e))
                : (e = d[4]),
              e
            )
          }
          return (
            d[5] !== u ? ((n = (0, o.A)("text-tertiary", u)), (d[5] = u), (d[6] = n)) : (n = d[6]),
            d[7] !== n ? ((c = (0, a.jsx)(s.A, { className: n })), (d[7] = n), (d[8] = c)) : (c = d[8]),
            c
          )
        },
      },
    )
  },
  qmqG(e, t, n) {
    var a = n("fo2r"),
      i = n("meUz"),
      o = n("Dgwo"),
      r = n("OF5O"),
      l = n("md5w"),
      s = n("B81s"),
      c = n("GaA7"),
      d = n("TpZC"),
      u = n("c1Td")
    n("WFY2")
    var p = n("DvNy"),
      m = n("TfgZ")
    let g = (0, a.vP)(p.Dx, !1),
      f = (0, a.vP)(p.Dx, !1),
      h = (0, a.vP)(p.Dx, 0)
    n.d(
      t,
      {},
      {
        Gn: async function (e, t, n, a) {
          let p = (await t.refetchLocalPlugins())?.find((e) => e.plugin.name === i.t_C)
          if (!n.isActive()) return { status: "cancelled" }
          if (null == p) return { status: "unavailable" }
          if ((await a?.(), !n.isActive())) return { status: "cancelled" }
          if (
            ((n.accessStage = "enable-bundled-plugin-installation"),
            await (0, r.U)(e, i.Q2Y.COMPUTER_USE_BUNDLED_PLUGIN_AUTO_INSTALL_DISABLED, !1),
            !p.plugin.installed)
          ) {
            if (
              ((n.accessStage = "install-plugin"),
              !(
                await (0, m.Vu)({
                  scope: e,
                  hostId: t.hostId,
                  pluginNames: [i.t_C],
                  plugins: [p],
                  refetchLocalPlugins: t.refetchLocalPlugins,
                })
              ).includes(i.t_C))
            )
              throw Error("The bundled computer-use plugin could not be installed")
            if (
              ((n.accessStage = "refresh-installed-plugin"),
              null == (p = (await t.refetchLocalPlugins())?.find((e) => e.plugin.name === i.t_C)))
            )
              throw Error("The bundled computer-use plugin was not installed")
          }
          if (!p.plugin.enabled) {
            n.accessStage = "read-plugin-config"
            let a = await (0, s.dG)(e, t.queryClient, t.hostId)
            ;((n.accessStage = "enable-plugin"),
              await (0, o.V)(e, t.hostId).sendRequest("config/batchWrite", {
                edits: (0, l.g)({ enabled: !0, pluginId: p.plugin.id }),
                expectedVersion: a?.expectedVersion ?? null,
                filePath: a?.filePath ?? null,
                reloadUserConfig: !0,
              }),
              (n.accessStage = "refresh-enabled-plugin"),
              (p = (await t.refetchLocalPlugins())?.find((e) => e.plugin.name === i.t_C)))
          }
          if (!p?.plugin.installed || !p.plugin.enabled)
            throw Error("The bundled computer-use plugin could not be enabled")
          if (
            ((n.accessStage = "sync-computer-use-runtime"),
            await c.appServices.browserPluginConfig?.syncAfterPluginChange(),
            !n.isActive())
          )
            return { status: "cancelled" }
          n.accessStage = "load-computer-use-skill"
          let { data: g } = await (0, u.b)(e, t.hostId, [t.projectRoot], { forceReload: !0 }),
            f = g.flatMap(({ skills: e }) => e).find(({ name: e }) => e === `${i.t_C}:${i.t_C}`)
          if (!n.isActive()) return { status: "cancelled" }
          if (null == c.appServices.conversationalOnboarding)
            throw Error("Computer Use permission setup is unavailable")
          for (n.accessStage = "request-native-permissions"; ;) {
            let e = await c.appServices.conversationalOnboarding.requestComputerUsePermissions()
            if (!n.isActive()) return { status: "cancelled" }
            if ("granted" === e) break
          }
          return (
            (0, d.r)(c.appServices?.desktopApplication?.showMainWindow({ stealFocus: !0 })),
            { status: "ready", skill: f?.enabled ? { type: "skill", name: f.name, path: f.path } : null }
          )
        },
        Jx: function (e, t) {
          if (e.get(g)) return null
          let n = e.get(h) + 1
          ;(e.set(h, n), e.set(g, !0), e.set(f, !1))
          let a = () => e.get(h) === n && t()
          return {
            accessStage: "refresh-plugin-list",
            isActive: a,
            fail() {
              a() && e.set(f, !0)
            },
            finish() {
              e.get(h) === n && e.set(g, !1)
            },
          }
        },
        TB: function (e) {
          ;(e.set(h, e.get(h) + 1), e.set(g, !1), e.set(f, !1))
        },
        jI: g,
        xM: f,
      },
    )
  },
  cRg6(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      o = n("AApV"),
      r = n("VsZQ"),
      l = n("Uokk"),
      s = n("ygO2"),
      c = n("S1hE"),
      d = n("h5BB"),
      u = n("SKMC")
    n.d(
      t,
      {},
      {
        W: function (e) {
          let t,
            n,
            p,
            m,
            g,
            f,
            h,
            v,
            b,
            y,
            x = (0, i.c)(39),
            {
              animate: A,
              completion: I,
              hasAdvancedCapabilitiesSetup: C,
              undo: O,
              onChooseAnotherTask: k,
              onCompletionComplete: w,
              onRetryTask: _,
            } = e,
            S = void 0 === A || A,
            N = void 0 !== C && C,
            E = (0, r.A)(),
            [j, M] = (0, o.useState)(!1)
          if ("not_completed" === I.outcome) {
            let e, t, n
            return (
              x[0] !== S || x[1] !== I.output
                ? ((e = (0, a.jsx)(c.H, { animate: S, children: I.output })), (x[0] = S), (x[1] = I.output), (x[2] = e))
                : (e = x[2]),
              x[3] !== k || x[4] !== _
                ? ((t =
                    null != _ || null != k
                      ? (0, a.jsxs)("div", {
                          className: "flex gap-3",
                          children: [
                            null == _
                              ? null
                              : (0, a.jsx)(s.$, {
                                  color: "secondary",
                                  size: "medium",
                                  onClick: _,
                                  children: (0, a.jsx)(l.A, {
                                    id: "electron.onboarding.conversationalOnboarding.tryAgain",
                                    defaultMessage: "Try again",
                                  }),
                                }),
                            null == k
                              ? null
                              : (0, a.jsx)(s.$, {
                                  color: "primary",
                                  size: "medium",
                                  onClick: k,
                                  children: (0, a.jsx)(l.A, {
                                    id: "electron.onboarding.conversationalOnboarding.chooseAnotherTask",
                                    defaultMessage: "Choose another task",
                                  }),
                                }),
                          ],
                        })
                      : null),
                  (x[3] = k),
                  (x[4] = _),
                  (x[5] = t))
                : (t = x[5]),
              x[6] !== e || x[7] !== t
                ? ((n = (0, a.jsxs)("div", { className: "flex flex-col items-start gap-4", children: [e, t] })),
                  (x[6] = e),
                  (x[7] = t),
                  (x[8] = n))
                : (n = x[8]),
              n
            )
          }
          return (
            x[9] !== w || x[10] !== O?.isRestored
              ? ((t = () => {
                  ;(M(!0), O?.isRestored && w?.())
                }),
                (x[9] = w),
                (x[10] = O?.isRestored),
                (x[11] = t))
              : (t = x[11]),
            x[12] !== E || x[13] !== O?.isRestored
              ? ((n = O?.isRestored
                  ? E.formatMessage({
                      id: "electron.onboarding.conversationalOnboarding.computerUse.restoredConfirmation",
                      defaultMessage: "Done. I restored your system theme.",
                    })
                  : E.formatMessage({
                      id: "electron.onboarding.conversationalOnboarding.computerUse.changedConfirmation",
                      defaultMessage: "Done. I changed your computer theme.",
                    })),
                (x[12] = E),
                (x[13] = O?.isRestored),
                (x[14] = n))
              : (n = x[14]),
            x[15] !== S || x[16] !== t || x[17] !== n
              ? ((p = (0, a.jsx)(c.H, { animate: S, onComplete: t, children: n })),
                (x[15] = S),
                (x[16] = t),
                (x[17] = n),
                (x[18] = p))
              : (p = x[18]),
            x[19] !== O
              ? ((m =
                  null == O || O.isRestored
                    ? null
                    : (0, a.jsx)(s.$, {
                        color: "outline",
                        disabled: null == O.onUndo,
                        size: "medium",
                        onClick: O.onUndo,
                        children: (0, a.jsx)(l.A, {
                          id: "electron.onboarding.conversationalOnboarding.computerUse.revertTheme",
                          defaultMessage: "Revert theme",
                        }),
                      })),
                (x[19] = O),
                (x[20] = m))
              : (m = x[20]),
            x[21] === Symbol.for("react.memo_cache_sentinel")
              ? ((g = (0, a.jsx)(u.P, { className: "size-6" })),
                (f = (0, a.jsx)(l.A, {
                  id: "electron.onboarding.conversationalOnboarding.computerUse.completedSubtitle",
                  defaultMessage: "Settings",
                })),
                (x[21] = g),
                (x[22] = f))
              : ((g = x[21]), (f = x[22])),
            x[23] !== O?.isRestored
              ? ((h = O?.isRestored
                  ? (0, a.jsx)(l.A, {
                      id: "electron.onboarding.conversationalOnboarding.computerUse.restored",
                      defaultMessage: "Theme restored",
                    })
                  : (0, a.jsx)(l.A, {
                      id: "electron.onboarding.conversationalOnboarding.computerUse.completed",
                      defaultMessage: "Theme changed",
                    })),
                (x[23] = O?.isRestored),
                (x[24] = h))
              : (h = x[24]),
            x[25] !== m || x[26] !== h
              ? ((v = (0, a.jsx)(d.B, { actions: m, icon: g, subtitle: f, title: h })),
                (x[25] = m),
                (x[26] = h),
                (x[27] = v))
              : (v = x[27]),
            x[28] !== S || x[29] !== N || x[30] !== E || x[31] !== j || x[32] !== w || x[33] !== O?.isRestored
              ? ((b =
                  j && !O?.isRestored
                    ? (0, a.jsx)(c.H, {
                        animate: S,
                        onComplete: w,
                        children: N
                          ? E.formatMessage({
                              id: "electron.onboarding.conversationalOnboarding.computerUseFollowUp.taskCompleted",
                              defaultMessage: "And just like that, we did something on your computer.",
                            })
                          : E.formatMessage({
                              id: "electron.onboarding.conversationalOnboarding.computerUse.completedWithoutFollowUp",
                              defaultMessage:
                                "And just like that, we did something on your computer.\n\nYou\u2019re all set.",
                            }),
                      })
                    : null),
                (x[28] = S),
                (x[29] = N),
                (x[30] = E),
                (x[31] = j),
                (x[32] = w),
                (x[33] = O?.isRestored),
                (x[34] = b))
              : (b = x[34]),
            x[35] !== v || x[36] !== b || x[37] !== p
              ? ((y = (0, a.jsxs)("div", { className: "flex w-full flex-col gap-4", children: [p, v, b] })),
                (x[35] = v),
                (x[36] = b),
                (x[37] = p),
                (x[38] = y))
              : (y = x[38]),
            y
          )
        },
      },
    )
  },
  aLZ2(e, t, n) {
    n.d(t, { Jf: () => Z, Sp: () => J, zx: () => $ })
    var a = n("alUj"),
      i = n("niyd"),
      o = n("fo2r"),
      r = n("meUz"),
      l = n("H5Qk"),
      s = n("VsZQ"),
      c = n("Uokk"),
      d = n("Pyfq"),
      u = n("Biv6"),
      p = n("ghCo"),
      m = n("FvYa"),
      g = n("ygO2"),
      f = n("wbOy"),
      h = n("BHkq"),
      v = n("S1hE"),
      b = n("GaA7"),
      y = n("Sd8U"),
      x = n("vLpE"),
      A = n("BxtS"),
      I = n("WFY2"),
      C = n("A5O4"),
      O = n("skUx"),
      k = n("h5BB"),
      w = n("cT32"),
      _ = n("ser0"),
      S = n("WFVe"),
      N = n("DvNy"),
      E = n("os5G"),
      j = n("cOfv"),
      M = n("CMd7"),
      T = n("AApV"),
      P = n("wD9O"),
      R = n("nCH5"),
      D = n("TpZC"),
      L = n("hZax")
    function U() {
      let e,
        t,
        n = (0, i.c)(4),
        a = (0, L.Zj)("188145323"),
        o = (0, P.dz)()
      return (
        n[0] !== a || n[1] !== o
          ? ((e = () => {
              if (!a || null == b.appServices.remoteHostedPIP) return
              let e = (0, R.v)(o)
              return () => {
                e.stop()
              }
            }),
            (t = [a, o]),
            (n[0] = a),
            (n[1] = o),
            (n[2] = e),
            (n[3] = t))
          : ((e = n[2]), (t = n[3])),
        (0, T.useEffect)(e, t),
        null
      )
    }
    function z(e) {
      let t,
        n,
        a = (0, i.c)(4),
        { conversationId: o } = e,
        r = (0, L.Zj)("188145323")
      return (
        a[0] !== o || a[1] !== r
          ? ((t = () => {
              let e = b.appServices.remoteHostedPIP
              if (r && null != e)
                return (
                  (0, D.r)(e.showTask(o, { initialMaxDisplaySize: 280 })),
                  (0, D.r)(e.setActiveThread(o)),
                  () => {
                    ;(0, D.r)(e.setActiveThread(null))
                  }
                )
            }),
            (n = [o, r]),
            (a[0] = o),
            (a[1] = r),
            (a[2] = t),
            (a[3] = n))
          : ((t = a[2]), (n = a[3])),
        (0, T.useEffect)(t, n),
        null
      )
    }
    var F = n("SKMC"),
      B = n("qmqG"),
      q = n("cRg6"),
      G = n("Dtac")
    let V = (0, o.vP)(N.Dx, !1),
      W = (0, o.vP)(N.Dx, null),
      K = (0, o.vP)(N.Dx, null),
      Y = (0, o.vP)(N.Dx, !1),
      H = (0, o.vP)(N.Dx, !1),
      X = (0, o.vP)(N.Dx, null)
    function Z(e) {
      let t,
        n,
        o = (0, i.c)(3)
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(U, {})), (o[0] = t)) : (t = o[0]),
        o[1] !== e
          ? ((n = (0, a.jsxs)(a.Fragment, { children: [t, (0, a.jsx)(ee, { ...e })] })), (o[1] = e), (o[2] = n))
          : (n = o[2]),
        n
      )
    }
    function Q(e) {
      let t,
        n,
        o = (0, i.c)(4)
      return (
        o[0] !== e.context.hostId
          ? ((t = (t, n) => $(t, e.context.hostId, n)), (o[0] = e.context.hostId), (o[1] = t))
          : (t = o[1]),
        (0, j.w)("computer_use", t),
        o[2] !== e ? ((n = (0, a.jsx)(Z, { ...e })), (o[2] = e), (o[3] = n)) : (n = o[3]),
        n
      )
    }
    function J() {
      let e = G.o.messages.label,
        t = (0, A.PN)()
      return (
        "light" === t
          ? (e = (0, l.zR)({
              id: "electron.onboarding.conversationalOnboarding.pluginTasks.computerUse.switchToDarkMode",
              defaultMessage: "Change my theme to dark mode",
            }))
          : "dark" === t &&
            (e = (0, l.zR)({
              id: "electron.onboarding.conversationalOnboarding.pluginTasks.computerUse.switchToLightMode",
              defaultMessage: "Change my theme to light mode",
            })),
        {
          getDeclinedRetryPrompt: (e) =>
            e.formatMessage({
              id: "electron.onboarding.conversationalOnboarding.computerUse.declinedRetry",
              defaultMessage: "Got it. I won\u2019t change your system theme. Want to try another quick example?",
            }),
          option: { Icon: F.P, label: e },
          prepare: (e, t, n) => $(e, n.hostId, (0, j.V)(e, "computer_use")),
          reset: er,
          retry(e, t, n) {
            ;(0, _.e_)(e, n.hostId)
            let a = $(e, n.hostId, (0, j.V)(e, "computer_use"))
            return (ea(e, t, n), a)
          },
          View: Q,
        }
      )
    }
    function $(e, t, n) {
      let a,
        i = (0, E.a)({
          start: (t) => {
            ;((0, S.gM)(e, "computer_use", t, n),
              er(e),
              (a = (0, M.Z)(e, t, (e, t) =>
                e.get(N.M8) ? { status: "failed" } : null == t ? null : { status: t.outcome, output: t.output },
              )))
          },
          onCancel: (n, a) => {
            ;(er(e), (0, _.e_)(e, t), n.finish({ status: a }))
          },
          onSettled: () => a?.(),
        })
      return (i.start(), i)
    }
    function ee(e) {
      let t,
        n,
        l,
        u,
        b,
        A,
        I,
        C,
        E,
        j,
        M,
        T,
        P,
        R = (0, i.c)(96),
        { context: D, hasAdvancedCapabilitiesSetup: L, task: U, onChooseAnotherTask: F, onRetryTask: K } = e,
        H = void 0 !== L && L,
        Z = (0, o.gh)(N.Dx),
        Q = (0, s.A)(),
        J = (0, o.Ul)(S.Cd),
        $ = (0, o.Ul)(N.s7),
        ee = (0, o.Ul)(N.rK),
        eo = (0, o.Ul)(N.M8),
        er = (0, o.Ul)(V),
        el = (0, o.Ul)(B.jI),
        es = (0, o.Ul)(B.xM),
        ec = (0, o.Ul)(W),
        ed = (0, o.Ul)(Y),
        eu = (0, o.Ul)(X),
        ep = (0, o._U)(_.gh, $?.conversationId ?? null)
      R[0] !== D || R[1] !== K || R[2] !== Z || R[3] !== U || R[4] !== ed
        ? ((t = ed
            ? () => {
                ei(Z, U, D)
              }
            : K),
          (R[0] = D),
          (R[1] = K),
          (R[2] = Z),
          (R[3] = U),
          (R[4] = ed),
          (R[5] = t))
        : (t = R[5])
      let em = t
      R[6] !== D.localPlugins ? ((n = D.localPlugins?.find(et)), (R[6] = D.localPlugins), (R[7] = n)) : (n = R[7])
      let eg = n
      if (eo || ep) {
        let e, t, n
        return (
          R[8] !== Q
            ? ((e = Q.formatMessage({
                id: "electron.onboarding.conversationalOnboarding.startError",
                defaultMessage: "ChatGPT couldn\u2019t start that task",
              })),
              (R[8] = Q),
              (R[9] = e))
            : (e = R[9]),
          R[10] !== e ? ((t = { outcome: "not_completed", output: e }), (R[10] = e), (R[11] = t)) : (t = R[11]),
          R[12] !== F || R[13] !== em || R[14] !== t
            ? ((n = (0, a.jsx)(q.W, { completion: t, onChooseAnotherTask: F, onRetryTask: em })),
              (R[12] = F),
              (R[13] = em),
              (R[14] = t),
              (R[15] = n))
            : (n = R[15]),
          n
        )
      }
      if (!ee) {
        let e, t, n, i, o, r, l, s, d, u, f, h, v, b, y, x
        ;(R[16] === Symbol.for("react.memo_cache_sentinel") ? ((e = (0, a.jsx)(en, {})), (R[16] = e)) : (e = R[16]),
          R[17] !== Q
            ? ((t = Q.formatMessage({
                id: "electron.onboarding.conversationalOnboarding.computerUse.permissionIntro",
                defaultMessage:
                  "I can do that, but I\u2019ll need access to your screen and accessibility settings. Mind allowing that?",
              })),
              (R[17] = Q),
              (R[18] = t))
            : (t = R[18]),
          R[19] === Symbol.for("react.memo_cache_sentinel")
            ? ((n = (0, a.jsx)(c.A, {
                id: "electron.onboarding.conversationalOnboarding.computerUse.notNow",
                defaultMessage: "Not now",
              })),
              (R[19] = n))
            : (n = R[19]),
          R[20] !== el || R[21] !== F
            ? ((i = (0, a.jsx)(g.$, { color: "outline", disabled: el, size: "medium", onClick: F, children: n })),
              (R[20] = el),
              (R[21] = F),
              (R[22] = i))
            : (i = R[22]))
        let A = el || D.isConfigDataPending || D.isModelsLoading || D.isPluginsLoading
        ;(R[23] !== D || R[24] !== Z || R[25] !== U
          ? ((o = () => {
              ea(Z, U, D)
            }),
            (R[23] = D),
            (R[24] = Z),
            (R[25] = U),
            (R[26] = o))
          : (o = R[26]),
          R[27] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)(c.A, {
                id: "electron.onboarding.conversationalOnboarding.computerUse.allowAccess",
                defaultMessage: "Allow access",
              })),
              (R[27] = r))
            : (r = R[27]),
          R[28] !== el || R[29] !== A || R[30] !== o
            ? ((l = (0, a.jsx)(g.$, {
                color: "primary",
                disabled: A,
                loading: el,
                size: "medium",
                onClick: o,
                children: r,
              })),
              (R[28] = el),
              (R[29] = A),
              (R[30] = o),
              (R[31] = l))
            : (l = R[31]),
          R[32] !== l || R[33] !== i
            ? ((s = (0, a.jsxs)(a.Fragment, { children: [i, l] })), (R[32] = l), (R[33] = i), (R[34] = s))
            : (s = R[34]))
        let I = eg?.logoDarkPath,
          C = eg?.logoPath
        return (
          R[35] === Symbol.for("react.memo_cache_sentinel")
            ? ((d = (0, a.jsx)("img", { alt: "", className: "size-6", draggable: !1, src: p })), (R[35] = d))
            : (d = R[35]),
          R[36] !== I || R[37] !== C
            ? ((u = (0, a.jsx)(m.R, { alt: "", className: "size-6", logoDarkUrl: I, logoUrl: C, fallback: d })),
              (R[36] = I),
              (R[37] = C),
              (R[38] = u))
            : (u = R[38]),
          R[39] === Symbol.for("react.memo_cache_sentinel")
            ? ((f = (0, a.jsx)(c.A, {
                id: "electron.onboarding.conversationalOnboarding.computerUse.accessRequested",
                defaultMessage: "Access requested",
              })),
              (h = (0, a.jsx)(c.A, {
                id: "electron.onboarding.conversationalOnboarding.computerUse.permissionTitle",
                defaultMessage: "Screen and accessibility",
              })),
              (R[39] = f),
              (R[40] = h))
            : ((f = R[39]), (h = R[40])),
          R[41] !== s || R[42] !== u
            ? ((v = (0, a.jsx)(k.B, { actions: s, icon: u, subtitle: f, title: h })),
              (R[41] = s),
              (R[42] = u),
              (R[43] = v))
            : (v = R[43]),
          R[44] === Symbol.for("react.memo_cache_sentinel")
            ? ((b = (0, a.jsx)(c.A, {
                id: "electron.onboarding.conversationalOnboarding.computerUse.accessFailed",
                defaultMessage:
                  "I couldn\u2019t enable computer access. Check your system privacy settings, then try again.",
              })),
              (R[44] = b))
            : (b = R[44]),
          R[45] !== Z ? ((y = () => Z.set(V, !0)), (R[45] = Z), (R[46] = y)) : (y = R[46]),
          R[47] !== J || R[48] !== es || R[49] !== er || R[50] !== v || R[51] !== y || R[52] !== t
            ? ((x = (0, a.jsx)(O.gf, {
                declinedMessage: e,
                intro: t,
                permissionStatus: J,
                request: v,
                requestError: b,
                requestFailed: es,
                showRequest: er,
                onIntroComplete: y,
              })),
              (R[47] = J),
              (R[48] = es),
              (R[49] = er),
              (R[50] = v),
              (R[51] = y),
              (R[52] = t),
              (R[53] = x))
            : (x = R[53]),
          x
        )
      }
      if (null == $) {
        let e
        return (
          R[54] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(f.N, {
                className: "text-lg leading-6",
                children: (0, a.jsx)(c.A, {
                  id: "electron.onboarding.conversationalOnboarding.executionThinking",
                  defaultMessage: "Thinking",
                }),
              })),
              (R[54] = e))
            : (e = R[54]),
          e
        )
      }
      let ef = `/welcome/conversational-onboarding/${$.conversationId}`
      return (
        R[55] !== $.conversationId || R[56] !== $.hostId || R[57] !== ef
          ? ((l = {
              conversationId: $.conversationId,
              hostId: $.hostId,
              pathname: ef,
              projectContext: null,
              routeKind: "local-thread",
              routeTemplate: "/welcome/conversational-onboarding/:conversationId",
              search: "",
            }),
            (R[55] = $.conversationId),
            (R[56] = $.hostId),
            (R[57] = ef),
            (R[58] = l))
          : (l = R[58]),
        R[59] !== $.conversationId || R[60] !== $.hostId
          ? ((u = (0, a.jsx)(d.$, { conversationId: $.conversationId, hostId: $.hostId })),
            (R[59] = $.conversationId),
            (R[60] = $.hostId),
            (R[61] = u))
          : (u = R[61]),
        R[62] !== $.conversationId
          ? ((b = (0, a.jsx)(z, { conversationId: $.conversationId })), (R[62] = $.conversationId), (R[63] = b))
          : (b = R[63]),
        R[64] !== $.conversationId
          ? ((A = (0, y.p)($.conversationId, "main", $.conversationId)), (R[64] = $.conversationId), (R[65] = A))
          : (A = R[65]),
        R[66] !== Q || R[67] !== ed
          ? ((I = ed
              ? (0, a.jsxs)(a.Fragment, {
                  children: [
                    (0, a.jsx)(v.H, {
                      animate: !1,
                      children: Q.formatMessage({
                        id: "electron.onboarding.conversationalOnboarding.computerUse.changedConfirmation",
                        defaultMessage: "Done. I changed your computer theme.",
                      }),
                    }),
                    (0, a.jsx)(h.W, {
                      answer: (0, a.jsx)(c.A, {
                        id: "electron.onboarding.conversationalOnboarding.computerUse.revertTheme",
                        defaultMessage: "Revert theme",
                      }),
                    }),
                  ],
                })
              : null),
            (R[66] = Q),
            (R[67] = ed),
            (R[68] = I))
          : (I = R[68]),
        R[69] !== D || R[70] !== ec || R[71] !== Z || R[72] !== U || R[73] !== eu || R[74] !== ed
          ? ((C =
              null != ec
                ? {
                    isRestoring: ed,
                    originalTurnId: eu,
                    onUndo: () => {
                      ei(Z, U, D)
                    },
                  }
                : void 0),
            (R[69] = D),
            (R[70] = ec),
            (R[71] = Z),
            (R[72] = U),
            (R[73] = eu),
            (R[74] = ed),
            (R[75] = C))
          : (C = R[75]),
        R[76] !== Z ? ((E = () => Z.set(N.uM, !0)), (R[76] = Z), (R[77] = E)) : (E = R[77]),
        R[78] !== $ || R[79] !== H || R[80] !== F || R[81] !== em || R[82] !== C || R[83] !== E
          ? ((j = (0, a.jsx)(w.C, {
              appInfo: null,
              appPluginName: r.t_C,
              completionLinkLabel: G.o.messages.completionLinkLabel,
              completionMessage: G.o.messages.completionMessage,
              conversation: $,
              hasAdvancedCapabilitiesSetup: H,
              computerUseUndo: C,
              onChooseAnotherTask: F,
              onCompletionComplete: E,
              onRetryTask: em,
            })),
            (R[78] = $),
            (R[79] = H),
            (R[80] = F),
            (R[81] = em),
            (R[82] = C),
            (R[83] = E),
            (R[84] = j))
          : (j = R[84]),
        R[85] !== j || R[86] !== I
          ? ((M = (0, a.jsxs)("div", { className: "flex w-full flex-col gap-4", children: [I, j] })),
            (R[85] = j),
            (R[86] = I),
            (R[87] = M))
          : (M = R[87]),
        R[88] !== M || R[89] !== A
          ? ((T = (0, a.jsx)(o.Ui, { scope: y.PR, value: A, children: M })), (R[88] = M), (R[89] = A), (R[90] = T))
          : (T = R[90]),
        R[91] !== T || R[92] !== l || R[93] !== u || R[94] !== b
          ? ((P = (0, a.jsxs)(x.R, { route: l, children: [u, b, T] })),
            (R[91] = T),
            (R[92] = l),
            (R[93] = u),
            (R[94] = b),
            (R[95] = P))
          : (P = R[95]),
        P
      )
    }
    function et(e) {
      return e.plugin.name === r.t_C
    }
    function en() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("p", {
              children: (0, a.jsx)(c.A, {
                id: "electron.onboarding.conversationalOnboarding.computerUse.accessDeclined",
                defaultMessage: "No problem \u2014 you can allow computer access later",
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    async function ea(e, t, n) {
      let a = (0, B.Jx)(e, () => (0, S.xx)(e)?.isActive() ?? !1)
      if (null != a) {
        ;(0, C.c9)(e, t)
        try {
          let i = await (0, B.Gn)(e, n, a, async () => {
            ;((a.accessStage = "check-model-availability"), await n.loadModelConfig())
          })
          if (!a.isActive() || "cancelled" === i.status) return
          if ("unavailable" === i.status) return void n.onPluginUnavailable(t)
          ;((0, S.Sv)(e), (0, C.J4)(e, t), (a.accessStage = "capture-system-appearance"))
          let o = (await b.appServices.conversationalOnboarding?.getSystemAppearance()) ?? null
          if (!a.isActive()) return
          let r = i.skill
          ;(e.set(W, o), e.set(K, r), e.set(N.rK, !0), e.set(N.M8, !1), (0, C.$z)(e, t))
          let l = eo(n, t, G.o.prompt, r)
          a.accessStage = "prepare-conversation"
          let s = await (0, _.K)(e, l)
          if (!a.isActive()) return
          ;(e.set(N.s7, s),
            (a.accessStage = "start-conversation"),
            (0, S.xx)(e)?.onExecutionStarted?.(),
            await (0, _.sm)(e, l))
        } catch (n) {
          if (!a.isActive()) return
          ;(I.v.error("Failed to start the computer-use onboarding task", {
            safe: { accessStage: a.accessStage, task: t },
            sensitive: { error: n },
          }),
            "allowed" === e.get(S.Cd)
              ? (e.set(N.rK, !1), e.set(N.M8, !0), (0, C.dE)(e, t), (0, C.pL)(e, t))
              : (a.fail(), (0, C.CQ)(e, t)))
        } finally {
          a.finish()
        }
      }
    }
    async function ei(e, t, n) {
      let a = e.get(W),
        i = e.get(K),
        o = e.get(N.s7),
        r = (0, S.xx)(e)
      if (!(null == a || null == o || e.get(H)) && r?.isSelected()) {
        ;(e.set(N.uM, !1),
          e.set(H, !0),
          e.set(X, e.get(u.SG, o.conversationId)),
          e.set(Y, !0),
          e.set(N.M8, !1),
          (0, C.Sj)(e, t),
          (0, C.$z)(e, t, { isRevert: !0 }))
        try {
          ;(r.onExecutionStarted?.(),
            await (0, _.G6)(
              e,
              eo(
                n,
                t,
                `${G.o.revertPrompt}

The user's original system appearance was: ${a}.`,
                i,
                !0,
              ),
            ))
        } catch (n) {
          if (!r.isSelected()) return
          ;(I.v.error("Failed to restore the computer-use onboarding appearance", {
            safe: { task: t },
            sensitive: { error: n },
          }),
            e.set(N.M8, !0),
            (0, C.dE)(e, t, { isRevert: !0 }))
        } finally {
          r.isSelected() && e.set(H, !1)
        }
      }
    }
    function eo(e, t, n, a, i) {
      return {
        agentMode: e.agentMode,
        loadModelConfig: e.loadModelConfig,
        appPluginName: r.t_C,
        hostId: e.hostId,
        isRevert: i,
        permissionProfileId: e.permissionProfileId,
        permissionsRequirements: e.permissionsRequirements,
        projectRoot: e.projectRoot,
        prompt: n,
        selectedTask: t,
        serviceTier: e.serviceTier,
        skill: a ?? void 0,
        shouldSendPermissionOverrides: e.shouldSendPermissionOverrides,
      }
    }
    function er(e) {
      ;(e.set(V, !1), (0, B.TB)(e), e.set(W, null), e.set(K, null), e.set(Y, !1), e.set(H, !1), e.set(X, null))
    }
  },
  Dtac(e, t, n) {
    var a = n("meUz"),
      i = n("H5Qk")
    let o = {
      pluginName: a.t_C,
      prompt: `Demonstrate your ability to use this computer by changing the system's
light/dark appearance.

Use computer-use tools only. Do not use a terminal, shell commands,
automation scripts, or other programmatic shortcuts.

Only interact with macOS System Settings (com.apple.systempreferences), and
only to view or change Appearance. Do not change other settings or use other apps.

Do not create, delegate to, message, or otherwise use agents or subagents. Complete the task yourself using computer-use tools only.

As you work, narrate what you are actually seeing and doing in short,
friendly, first-person progress messages. Send each message as you reach
that step, not all at the end. Be a little excited and natural, without
being overly wordy. For example:

\u{201C}I can see your desktop. Let me find your system settings.\u{201D}
\u{201C}Found it! I\u{2019}m opening your appearance settings.\u{201D}
\u{201C}Your computer is currently using light mode. Let\u{2019}s try dark.\u{201D}
\u{201C}And just like that, your system theme is changed!\u{201D}

Follow these steps:

1. Find and open the system settings.
2. Bring its window to the foreground. If possible, position it on the
   same monitor as the Codex app so the user can clearly see what is
   happening.
3. Do not attempt to interact with, move, or close the Codex app.
4. Open the system light/dark appearance settings.
5. Identify the original appearance setting, including whether it is
   Light, Dark, Auto, or Custom if available. Determine whether the
   system currently appears light or dark.
6. Select the opposite of the currently visible light/dark appearance.
7. Verify that the appearance actually changed.
8. Leave the new appearance selected and the system settings visible.

Do not switch the theme back. Do not claim that a step succeeded unless
you have verified it.

When reporting successful completion, set the required completion-tool URL to
https://codex.invalid/computer-use. This URL is an internal placeholder; never
display or mention it to the user.`,
      revertPrompt: `Restore the user's original system light/dark appearance.

Use computer-use tools only. Do not use a terminal, shell commands,
automation scripts, or other programmatic shortcuts.

Only interact with macOS System Settings (com.apple.systempreferences), and
only to view or change Appearance. Do not change other settings or use other apps.
Do not create, delegate to, message, or otherwise use agents or subagents.

Restore the exact original appearance provided with this task. If the original
appearance was Auto, select Auto; do not simply toggle the current appearance.

Bring the system settings window to the foreground, open the appearance
settings, select the original appearance, and verify that it was restored.
Leave the system settings visible.

As you work, narrate what you are actually seeing and doing in short, friendly,
first-person progress messages. Send each message as you reach that step.
Do not interact with, move, or close the Codex app.

Do not claim that the original appearance was restored unless you have verified
it.

When reporting successful completion, set the required completion-tool URL to
https://codex.invalid/computer-use. This URL is an internal placeholder; never
display or mention it to the user.`,
      messages: {
        completionLinkLabel: (0, i.zR)({
          id: "electron.onboarding.conversationalOnboarding.pluginTasks.computerUse.completionLinkLabel",
          defaultMessage: "System appearance",
        }),
        completionMessage: (0, i.zR)({
          id: "electron.onboarding.conversationalOnboarding.pluginTasks.computerUse.completionMessage",
          defaultMessage: "System appearance changed: {link}",
        }),
        label: (0, i.zR)({
          id: "electron.onboarding.conversationalOnboarding.pluginTasks.computerUse.label",
          defaultMessage: "Toggle system light/dark mode",
        }),
      },
    }
    n.d(t, {}, { o: o })
  },
  WGT4(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      o = n("H6Ep"),
      r = n("meUz"),
      l = n("AApV"),
      s = n("VsZQ"),
      c = n("Uokk"),
      d = n("HOLv"),
      u = n("SGwI"),
      p = n("B09n"),
      m = n("YeiR"),
      g = n("bnxy"),
      f = n("QWBF"),
      h = n("ifyC")
    let v = (0, r.DIv)(r.m20),
      b = (0, l.lazy)(async () => {
        let { VisualizationDirectiveRenderer: e } = await Promise.all([
          n.e(854102),
          n.e(257536),
          n.e(857687),
          n.e(652320),
          n.e(560779),
        ]).then(() => n("D4N2"))
        return { default: e }
      })
    function y(e) {
      let t,
        n,
        o,
        r,
        d,
        u = (0, i.c)(12),
        { filePath: p, hostId: m } = e,
        f = (0, s.A)()
      u[0] !== f ? ((t = (0, h.d)(f)), (u[0] = f), (u[1] = t)) : (t = u[1])
      let v = t
      return (
        u[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)("div", {
              role: "status",
              className: "p-8 text-center text-secondary",
              children: (0, a.jsx)(c.A, {
                id: "electron.onboarding.conversationalOnboarding.loadingInteractiveChart",
                defaultMessage: "Loading interactive chart",
              }),
            })),
            (u[2] = n))
          : (n = u[2]),
        u[3] !== p ? ((o = (0, g.Q0)(p)), (u[3] = p), (u[4] = o)) : (o = u[4]),
        u[5] !== o ? ((r = { file: o }), (u[5] = o), (u[6] = r)) : (r = u[6]),
        u[7] !== m || u[8] !== r || u[9] !== v.fragment || u[10] !== v.title
          ? ((d = (0, a.jsx)(l.Suspense, {
              fallback: n,
              children: (0, a.jsx)(b, {
                attributes: r,
                embeddedHtml: v.fragment,
                hostId: m,
                title: v.title,
                variant: "inline",
              }),
            })),
            (u[7] = m),
            (u[8] = r),
            (u[9] = v.fragment),
            (u[10] = v.title),
            (u[11] = d))
          : (d = u[11]),
        d
      )
    }
    n.d(
      t,
      {},
      {
        V: function (e) {
          let t,
            n,
            r,
            g,
            h,
            b,
            x,
            A,
            I = (0, i.c)(31),
            { animate: C, resourceOnly: O, filePath: k, format: w, hostId: _, onCompletionComplete: S } = e,
            N = void 0 === C || C,
            E = void 0 !== O && O,
            j = (0, s.A)(),
            M = "html" === w
          if (!E) {
            let e
            ;(I[0] !== j || I[1] !== M
              ? ((e = M
                  ? j.formatMessage({
                      id: "electron.onboarding.conversationalOnboarding.csvInteractiveArtifactCompleted",
                      defaultMessage: "Done. I turned the data into an interactive chart",
                    })
                  : j.formatMessage({
                      id: "electron.onboarding.conversationalOnboarding.csvArtifactCompleted",
                      defaultMessage: "Done. I turned the CSV into a chart and saved it to your computer.",
                    })),
                (I[0] = j),
                (I[1] = M),
                (I[2] = e))
              : (e = I[2]),
              (t = e))
          }
          return (
            I[3] !== j || I[4] !== E
              ? ((n = E
                  ? void 0
                  : j.formatMessage({
                      id: "electron.onboarding.conversationalOnboarding.csvTaskCompleted",
                      defaultMessage:
                        "That\u2019s our first task done. I can also drop it into a presentation, organize your spreadsheets, build a report, and more. You\u2019re all set.",
                    })),
                (I[3] = j),
                (I[4] = E),
                (I[5] = n))
              : (n = I[5]),
            I[6] !== k || I[7] !== M
              ? ((r = M
                  ? (0, a.jsx)(d.I, { "aria-hidden": !1, asset: o.w })
                  : (0, l.createElement)((0, u.I3)(k), { className: "size-6" })),
                (I[6] = k),
                (I[7] = M),
                (I[8] = r))
              : (r = I[8]),
            I[9] !== k || I[10] !== _ || I[11] !== j || I[12] !== M
              ? ((g = M
                  ? (0, a.jsx)(y, { filePath: k, hostId: _ })
                  : (0, a.jsx)("img", {
                      alt: j.formatMessage({
                        id: "electron.onboarding.conversationalOnboarding.csvChartPreview",
                        defaultMessage: "Preview of the chart created from your CSV",
                      }),
                      className: "max-h-[220px] w-fit max-w-full rounded-xl border border-default object-contain",
                      src: (0, m.B)(k),
                    })),
                (I[9] = k),
                (I[10] = _),
                (I[11] = j),
                (I[12] = M),
                (I[13] = g))
              : (g = I[13]),
            I[14] !== M
              ? ((h = M
                  ? (0, a.jsx)(c.A, {
                      id: "electron.onboarding.conversationalOnboarding.interactiveChartArtifact",
                      defaultMessage: "Interactive chart",
                    })
                  : (0, a.jsx)(c.A, {
                      id: "electron.onboarding.conversationalOnboarding.imageArtifact",
                      defaultMessage: "Image",
                    })),
                (I[14] = M),
                (I[15] = h))
              : (h = I[15]),
            I[16] !== k || I[17] !== _
              ? ((b = () => {
                  ;(0, p.openWorkspaceFile)({ path: k, cwd: v, hostId: _, target: "systemDefault" })
                }),
                (x = () => {
                  ;(0, p.openWorkspaceFile)({ path: k, cwd: v, hostId: _, target: "fileManager" })
                }),
                (I[16] = k),
                (I[17] = _),
                (I[18] = b),
                (I[19] = x))
              : ((b = I[18]), (x = I[19])),
            I[20] !== N ||
            I[21] !== k ||
            I[22] !== t ||
            I[23] !== S ||
            I[24] !== n ||
            I[25] !== r ||
            I[26] !== g ||
            I[27] !== h ||
            I[28] !== b ||
            I[29] !== x
              ? ((A = (0, a.jsx)(
                  f.r,
                  {
                    animate: N,
                    completionMessage: n,
                    filePath: k,
                    icon: r,
                    introMessage: t,
                    preview: g,
                    typeLabel: h,
                    onCompletionComplete: S,
                    onOpen: b,
                    onReveal: x,
                  },
                  k,
                )),
                (I[20] = N),
                (I[21] = k),
                (I[22] = t),
                (I[23] = S),
                (I[24] = n),
                (I[25] = r),
                (I[26] = g),
                (I[27] = h),
                (I[28] = b),
                (I[29] = x),
                (I[30] = A))
              : (A = I[30]),
            A
          )
        },
      },
    )
  },
  Lru8(e, t, n) {
    n.d(t, { XV: () => $, YM: () => G, SQ: () => Y, GO: () => H, E8: () => en })
    var a = n("alUj"),
      i = n("niyd"),
      o = n("nucZ"),
      r = n("fo2r"),
      l = n("AApV"),
      s = n("H5Qk"),
      c = n("VsZQ"),
      d = n("Uokk"),
      u = n("SGwI"),
      p = n("H9fW"),
      m = (e) =>
        (0, a.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 24,
          height: 24,
          fill: "none",
          viewBox: "0 0 24 24",
          ...e,
          children: [
            (0, a.jsx)("path", {
              fill: "url(#a)",
              d: "M13 2.594c.267 0 .538.074.813.224.274.15.583.393.924.726l4.95 4.9c.542.541.813 1.091.813 1.65v7.45c0 .725-.179 1.396-.537 2.013a4.001 4.001 0 0 1-1.463 1.449 3.87 3.87 0 0 1-2 .538h-9c-.725 0-1.396-.18-2.013-.538a4.031 4.031 0 0 1-1.45-1.45 3.937 3.937 0 0 1-.537-2.012V6.594c0-.725.179-1.392.537-2a4.002 4.002 0 0 1 1.45-1.463A3.936 3.936 0 0 1 7.5 2.594H13Z",
            }),
            (0, a.jsx)("path", {
              fill: "url(#b)",
              d: "M14.672 8.594H9.328c-1.01 0-1.828.818-1.828 1.828v5.344c0 1.01.818 1.828 1.828 1.828h5.344c1.01 0 1.828-.819 1.828-1.828v-5.344c0-1.01-.819-1.828-1.828-1.828Z",
            }),
            (0, a.jsx)("path", {
              fill: "url(#c)",
              fillOpacity: 0.3,
              d: "M14.672 8.594H9.328c-1.01 0-1.828.818-1.828 1.828v5.344c0 1.01.818 1.828 1.828 1.828h5.344c1.01 0 1.828-.819 1.828-1.828v-5.344c0-1.01-.819-1.828-1.828-1.828Z",
            }),
            (0, a.jsx)("path", {
              fill: "#fff",
              d: "M14.366 15.665h-1.388l-.87-1.639a4.799 4.799 0 0 1-.073-.136 4.771 4.771 0 0 1-.046-.122h-.015a1.188 1.188 0 0 1-.06.14c-.02.036-.042.08-.069.133l-.903 1.624H9.634l1.57-2.575-1.463-2.568h1.37l.774 1.464.079.157c.024.043.047.095.071.155h.015l.079-.165.086-.162.803-1.449h1.304l-1.484 2.529 1.528 2.614Z",
            }),
            (0, a.jsx)("path", {
              fill: "url(#d)",
              d: "M13 2.594c.267 0 .537.075.813.225.274.15.583.391.925.725l4.95 4.9c.541.541.812 1.091.812 1.65h-4.787c-.834 0-1.496-.242-1.988-.725C13.242 8.877 13 8.215 13 7.38V2.594Z",
            }),
            (0, a.jsxs)("defs", {
              children: [
                (0, a.jsxs)("radialGradient", {
                  id: "b",
                  cx: 0,
                  cy: 0,
                  r: 1,
                  gradientTransform: "matrix(8.99998 8.99998 -25.62054 25.62054 7.5 8.594)",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { stopColor: "#20A85E" }),
                    (0, a.jsx)("stop", { offset: 0.944, stopColor: "#09442A" }),
                  ],
                }),
                (0, a.jsxs)("radialGradient", {
                  id: "c",
                  cx: 0,
                  cy: 0,
                  r: 1,
                  gradientTransform: "matrix(0 6.3 -7.25625 0 12 13.994)",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { offset: 0.58, stopColor: "#33A662", stopOpacity: 0 }),
                    (0, a.jsx)("stop", { offset: 0.974, stopColor: "#98F0B0" }),
                  ],
                }),
                (0, a.jsxs)("linearGradient", {
                  id: "a",
                  x1: 4.5,
                  x2: 16,
                  y1: 20.594,
                  y2: 7.094,
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { offset: 0.178, stopColor: "#4AA647" }),
                    (0, a.jsx)("stop", { offset: 1, stopColor: "#13551B" }),
                  ],
                }),
                (0, a.jsxs)("linearGradient", {
                  id: "d",
                  x1: 16.5,
                  x2: 13.5,
                  y1: 6.094,
                  y2: 9.594,
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { stopColor: "#B5E480" }),
                    (0, a.jsx)("stop", { offset: 0.851, stopColor: "#5FC34C" }),
                  ],
                }),
              ],
            }),
          ],
        }),
      g = (e) =>
        (0, a.jsxs)("svg", {
          xmlns: "http://www.w3.org/2000/svg",
          width: 24,
          height: 24,
          fill: "none",
          viewBox: "0 0 24 24",
          ...e,
          children: [
            (0, a.jsx)("path", {
              fill: "url(#a)",
              d: "M13 2.594c.267 0 .538.074.813.224.274.15.583.393.924.726l4.95 4.9c.542.541.813 1.091.813 1.65v7.45c0 .725-.179 1.396-.537 2.013a4.001 4.001 0 0 1-1.463 1.449 3.87 3.87 0 0 1-2 .538h-9c-.725 0-1.396-.18-2.013-.538a4.031 4.031 0 0 1-1.45-1.45 3.937 3.937 0 0 1-.537-2.012V6.594c0-.725.179-1.392.537-2a4.002 4.002 0 0 1 1.45-1.463A3.936 3.936 0 0 1 7.5 2.594H13Z",
            }),
            (0, a.jsx)("path", {
              fill: "url(#b)",
              d: "M14.672 8.594H9.328c-1.01 0-1.828.818-1.828 1.828v5.344c0 1.01.818 1.828 1.828 1.828h5.344c1.01 0 1.828-.819 1.828-1.828v-5.344c0-1.01-.819-1.828-1.828-1.828Z",
            }),
            (0, a.jsx)("path", {
              fill: "url(#c)",
              fillOpacity: 0.3,
              d: "M14.672 8.594H9.328c-1.01 0-1.828.818-1.828 1.828v5.344c0 1.01.818 1.828 1.828 1.828h5.344c1.01 0 1.828-.819 1.828-1.828v-5.344c0-1.01-.819-1.828-1.828-1.828Z",
            }),
            (0, a.jsx)("path", {
              fill: "#fff",
              d: "M14.366 15.665h-1.388l-.87-1.639a4.799 4.799 0 0 1-.073-.136 4.771 4.771 0 0 1-.046-.122h-.015a1.188 1.188 0 0 1-.06.14c-.02.036-.042.08-.069.133l-.903 1.624H9.634l1.57-2.575-1.463-2.568h1.37l.774 1.464.079.157c.024.043.047.095.071.155h.015l.079-.165.086-.162.803-1.449h1.304l-1.484 2.529 1.528 2.614Z",
            }),
            (0, a.jsx)("path", {
              fill: "url(#d)",
              d: "M13 2.594c.267 0 .537.075.813.225.274.15.583.391.925.725l4.95 4.9c.541.541.812 1.091.812 1.65h-4.787c-.834 0-1.496-.242-1.988-.725C13.242 8.877 13 8.215 13 7.38V2.594Z",
            }),
            (0, a.jsxs)("defs", {
              children: [
                (0, a.jsxs)("radialGradient", {
                  id: "b",
                  cx: 0,
                  cy: 0,
                  r: 1,
                  gradientTransform: "matrix(8.99998 8.99998 -25.62054 25.62054 7.5 8.594)",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { stopColor: "#20A85E" }),
                    (0, a.jsx)("stop", { offset: 0.944, stopColor: "#09442A" }),
                  ],
                }),
                (0, a.jsxs)("radialGradient", {
                  id: "c",
                  cx: 0,
                  cy: 0,
                  r: 1,
                  gradientTransform: "matrix(0 6.3 -7.25625 0 12 13.994)",
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { offset: 0.58, stopColor: "#33A662", stopOpacity: 0 }),
                    (0, a.jsx)("stop", { offset: 0.974, stopColor: "#98F0B0" }),
                  ],
                }),
                (0, a.jsxs)("linearGradient", {
                  id: "a",
                  x1: 4.5,
                  x2: 16,
                  y1: 20.594,
                  y2: 7.094,
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { offset: 0.207, stopColor: "#349037" }),
                    (0, a.jsx)("stop", { offset: 1, stopColor: "#13551B" }),
                  ],
                }),
                (0, a.jsxs)("linearGradient", {
                  id: "d",
                  x1: 16.5,
                  x2: 13.5,
                  y1: 6.094,
                  y2: 9.594,
                  gradientUnits: "userSpaceOnUse",
                  children: [
                    (0, a.jsx)("stop", { stopColor: "#B5E480" }),
                    (0, a.jsx)("stop", { offset: 0.851, stopColor: "#5FC34C" }),
                  ],
                }),
              ],
            }),
          ],
        }),
      f = (e) =>
        (0, a.jsx)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: (0, a.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M15.001 2.66827C16.749 2.66827 18.166 4.08533 18.166 5.83331V14.1663C18.166 15.9143 16.749 17.3314 15.001 17.3314H5.00098C3.253 17.3314 1.83594 15.9143 1.83594 14.1663V5.83331C1.83594 4.08533 3.253 2.66827 5.00098 2.66827H15.001ZM3.16602 8.99835V14.1663C3.16602 15.1798 3.98753 16.0013 5.00098 16.0013H6.83594V8.99835H3.16602ZM8.16602 8.99835V16.0013H15.001C16.0144 16.0013 16.8359 15.1798 16.8359 14.1663V8.99835H8.16602ZM5.00098 3.99835C3.98753 3.99835 3.16602 4.81987 3.16602 5.83331V7.66827H6.83594V3.99835H5.00098ZM8.16602 7.66827H16.8359V5.83331C16.8359 4.81987 16.0144 3.99835 15.001 3.99835H8.16602V7.66827Z",
            fill: "#8F8F8F",
          }),
        }),
      h = n("svjy"),
      v = n("wbOy"),
      b = n("NF58"),
      y = n("GaA7")
    n("V8uZ")
    var x = n("WFY2"),
      A = n("a6Zv"),
      I = n("A5O4"),
      C = n("skUx"),
      O = n("ho10"),
      k = n("f45R"),
      w = n("ZHbY"),
      _ = n("iwfv"),
      S = n("udvD"),
      N = n("AJ5E"),
      E = n("KEqH"),
      j = n("fsM1"),
      M = n("eYl0"),
      T = n("Yg8P")
    let P = [0, 300, 600, 900, 1200]
    function R() {
      let e,
        t,
        n,
        o,
        r,
        l,
        s,
        d,
        u,
        p,
        m,
        g,
        f,
        h,
        v,
        b,
        y,
        x = (0, i.c)(43),
        A = (0, c.A)()
      if (x[0] !== A) {
        let i, c, b
        ;((t = (0, T.k)(A)),
          (e = _.E),
          (n = !0),
          (o = 1496),
          (d = 970),
          (u = t.title),
          (p = 8),
          (m = t.data),
          x[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((g = { top: 322, right: 25, bottom: 0, left: 20 }), (x[16] = g))
            : (g = x[16]),
          (f = "img"),
          x[17] === Symbol.for("react.memo_cache_sentinel")
            ? ((h = { backgroundColor: "#ffffff", fontFamily: "Arial, Helvetica, sans-serif" }),
              (v = (0, a.jsx)(S.d, { vertical: !1, stroke: "#e6e6e6" })),
              (x[17] = h),
              (x[18] = v))
            : ((h = x[17]), (v = x[18])),
          x[19] === Symbol.for("react.memo_cache_sentinel") ? ((i = { stroke: "#888888" }), (x[19] = i)) : (i = x[19]),
          x[20] === Symbol.for("react.memo_cache_sentinel")
            ? ((r = (0, a.jsx)(N.W, {
                dataKey: "month",
                axisLine: i,
                height: 63,
                interval: 0,
                padding: { left: -8, right: -8 },
                tick: { fill: "#888888", fontSize: 24 },
                tickLine: !1,
                tickMargin: 17,
              })),
              (x[20] = r))
            : (r = x[20]),
          x[21] === Symbol.for("react.memo_cache_sentinel")
            ? ((c = [0, 1200]), (b = { fill: "#888888", fontSize: 24 }), (x[21] = c), (x[22] = b))
            : ((c = x[21]), (b = x[22])))
        let y = (e) =>
          0 === e
            ? A.formatNumber(e)
            : A.formatMessage(
                {
                  id: "electron.onboarding.conversationalOnboarding.sampleChart.thousandsOfOrders",
                  defaultMessage: "{value}k",
                },
                { value: A.formatNumber(e / 1e3, { maximumFractionDigits: 1 }) },
              )
        ;(x[23] !== y
          ? ((l = (0, a.jsx)(E.h, {
              width: 95,
              axisLine: !1,
              domain: c,
              tick: b,
              tickFormatter: y,
              tickLine: !1,
              ticks: P,
            })),
            (x[23] = y),
            (x[24] = l))
          : (l = x[24]),
          (s = t.series.map((e, n) => {
            let { color: i, key: o } = e
            return (0, a.jsx)(
              j.yP,
              {
                dataKey: o,
                fill: i,
                isAnimationActive: !1,
                stackId: "orders",
                children:
                  n === t.series.length - 1
                    ? (0, a.jsx)(M.Ze, { dataKey: "total", content: (0, a.jsx)(L, { formatNumber: A.formatNumber }) })
                    : null,
              },
              o,
            )
          })),
          (x[0] = A),
          (x[1] = e),
          (x[2] = t),
          (x[3] = n),
          (x[4] = o),
          (x[5] = r),
          (x[6] = l),
          (x[7] = s),
          (x[8] = d),
          (x[9] = u),
          (x[10] = p),
          (x[11] = m),
          (x[12] = g),
          (x[13] = f),
          (x[14] = h),
          (x[15] = v))
      } else
        ((e = x[1]),
          (t = x[2]),
          (n = x[3]),
          (o = x[4]),
          (r = x[5]),
          (l = x[6]),
          (s = x[7]),
          (d = x[8]),
          (u = x[9]),
          (p = x[10]),
          (m = x[11]),
          (g = x[12]),
          (f = x[13]),
          (h = x[14]),
          (v = x[15]))
      return (
        x[25] !== t ? ((b = (0, a.jsx)(D, { model: t })), (x[25] = t), (x[26] = b)) : (b = x[26]),
        x[27] !== e ||
        x[28] !== n ||
        x[29] !== o ||
        x[30] !== r ||
        x[31] !== l ||
        x[32] !== s ||
        x[33] !== b ||
        x[34] !== d ||
        x[35] !== u ||
        x[36] !== p ||
        x[37] !== m ||
        x[38] !== g ||
        x[39] !== f ||
        x[40] !== h ||
        x[41] !== v
          ? ((y = (0, a.jsxs)(e, {
              accessibilityLayer: n,
              width: o,
              height: d,
              "aria-label": u,
              barCategoryGap: p,
              data: m,
              margin: g,
              role: f,
              style: h,
              children: [v, r, l, s, b],
            })),
            (x[27] = e),
            (x[28] = n),
            (x[29] = o),
            (x[30] = r),
            (x[31] = l),
            (x[32] = s),
            (x[33] = b),
            (x[34] = d),
            (x[35] = u),
            (x[36] = p),
            (x[37] = m),
            (x[38] = g),
            (x[39] = f),
            (x[40] = h),
            (x[41] = v),
            (x[42] = y))
          : (y = x[42]),
        y
      )
    }
    function D(e) {
      let t,
        n,
        o,
        r,
        l,
        s,
        c,
        d,
        u = (0, i.c)(21),
        { model: p } = e
      u[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = [19, 253, 512]), (u[0] = t)) : (t = u[0])
      let m = t
      if (
        (u[1] !== p.title
          ? ((n = (0, a.jsx)("title", { children: p.title })), (u[1] = p.title), (u[2] = n))
          : (n = u[2]),
        u[3] !== p.accessibilityDescription
          ? ((o = (0, a.jsx)("desc", { children: p.accessibilityDescription })),
            (u[3] = p.accessibilityDescription),
            (u[4] = o))
          : (o = u[4]),
        u[5] !== p.title
          ? ((r = (0, a.jsx)("text", {
              x: 20,
              y: 56,
              fill: "#171717",
              fontSize: 34,
              fontWeight: 700,
              children: p.title,
            })),
            (u[5] = p.title),
            (u[6] = r))
          : (r = u[6]),
        u[7] !== p.subtitle
          ? ((l = (0, a.jsx)("text", { x: 20, y: 118, fill: "#171717", fontSize: 28, children: p.subtitle })),
            (u[7] = p.subtitle),
            (u[8] = l))
          : (l = u[8]),
        u[9] !== p.series)
      ) {
        let e
        ;(u[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (e, t) => {
              let { color: n, key: i, label: o } = e
              return (0, a.jsxs)(
                "g",
                {
                  transform: `translate(${m[t]} 163)`,
                  children: [
                    (0, a.jsx)("rect", { width: 20, height: 20, rx: 5, fill: n }),
                    (0, a.jsx)("text", { x: 34, y: 19, fill: "#171717", fontSize: 28, children: o }),
                  ],
                },
                i,
              )
            }),
            (u[11] = e))
          : (e = u[11]),
          (s = p.series.map(e)),
          (u[9] = p.series),
          (u[10] = s))
      } else s = u[10]
      return (
        u[12] !== p.ordersLabel
          ? ((c = (0, a.jsx)("text", { x: 115, y: 247, fill: "#888888", fontSize: 24, children: p.ordersLabel })),
            (u[12] = p.ordersLabel),
            (u[13] = c))
          : (c = u[13]),
        u[14] !== n || u[15] !== o || u[16] !== r || u[17] !== l || u[18] !== s || u[19] !== c
          ? ((d = (0, a.jsxs)("g", { children: [n, o, r, l, s, c] })),
            (u[14] = n),
            (u[15] = o),
            (u[16] = r),
            (u[17] = l),
            (u[18] = s),
            (u[19] = c),
            (u[20] = d))
          : (d = u[20]),
        d
      )
    }
    function L(e) {
      let t,
        n,
        o = (0, i.c)(7),
        { formatNumber: r, value: l, width: s, x: c, y: d } = e
      if ("number" != typeof l || "number" != typeof s || "number" != typeof c || "number" != typeof d) return null
      let u = c + s / 2,
        p = d - 13
      return (
        o[0] !== r || o[1] !== l ? ((t = r(l)), (o[0] = r), (o[1] = l), (o[2] = t)) : (t = o[2]),
        o[3] !== u || o[4] !== p || o[5] !== t
          ? ((n = (0, a.jsx)("text", { x: u, y: p, fill: "#171717", fontSize: 26, textAnchor: "middle", children: t })),
            (o[3] = u),
            (o[4] = p),
            (o[5] = t),
            (o[6] = n))
          : (n = o[6]),
        n
      )
    }
    var U = n("ifyC"),
      z = n("gchn"),
      F = n("DvNy"),
      B = n("os5G"),
      q = n("WGT4")
    let G = (0, r.vP)(F.Dx, null),
      V = (0, r.vP)(F.Dx, !0),
      W = (0, r.vP)(F.Dx, "minimum-generation-elapsed"),
      K = (0, s.zR)({
        id: "electron.onboarding.conversationalOnboarding.taskPicker.csvChart.v2",
        defaultMessage: "Turn this spreadsheet into a chart",
      }),
      Y = X("png"),
      H = X("html")
    function X(e) {
      function t(t, n, a) {
        let i = en(t, n, a.projectRoot, e)
        return {
          ...i,
          start: () => {
            ;(0, z.BK)(t, n) && ((0, z.a7)(t), i.start())
          },
        }
      }
      return {
        getDeclinedRetryPrompt: (e) =>
          e.formatMessage({
            id: "electron.onboarding.conversationalOnboarding.csvTaskDeclinedRetry",
            defaultMessage: "Got it. We can skip the CSV for now. Want to try another quick example?",
          }),
        option: { Icon: Q, SelectionAttachment: Z, label: K },
        prepare: t,
        reset: ea,
        retry(e, n, a) {
          let i = t(e, n, a)
          return (i.start(), i)
        },
        View: (t) =>
          (0, a.jsx)($, {
            hostId: t.context.hostId,
            format: e,
            onChooseAnotherTask: () => t.onChooseAnotherTaskAfterFailure("execution"),
            onRetryTask: t.onRetryTask,
          }),
      }
    }
    function Z() {
      let e,
        t,
        n,
        o = (0, i.c)(7),
        r = (0, c.A)()
      o[0] !== r
        ? ((e = r.formatMessage({
            id: "electron.onboarding.conversationalOnboarding.sampleCsv.filename",
            defaultMessage: "SnapDock Sales Orders",
          })),
          (o[0] = r),
          (o[1] = e))
        : (e = o[1])
      let s = `${e}.csv`
      return (
        o[2] !== s
          ? ((t = (0, l.createElement)((0, u.I3)(s), { className: "size-6" })), (o[2] = s), (o[3] = t))
          : (t = o[3]),
        o[4] !== s || o[5] !== t
          ? ((n = (0, a.jsx)("div", {
              className: "flex w-full justify-end",
              children: (0, a.jsxs)("span", {
                className: "flex items-center gap-2 rounded-3xl border border-default bg-surface px-3 py-2",
                children: [t, s],
              }),
            })),
            (o[4] = s),
            (o[5] = t),
            (o[6] = n))
          : (n = o[6]),
        n
      )
    }
    function Q(e) {
      let t,
        n = (0, i.c)(3),
        { className: o } = e,
        r = !0 === (0, A.Y)() ? m : g
      return (
        n[0] !== r || n[1] !== o
          ? ((t = (0, a.jsx)(r, { className: o })), (n[0] = r), (n[1] = o), (n[2] = t))
          : (t = n[2]),
        t
      )
    }
    async function J(e) {
      let t = await (0, b.fO)([e], { prompt: "" })
      if (null == t.projectlessOutputDirectory) throw Error("No projectless output directory found")
      return t.projectlessOutputDirectory
    }
    function $(e) {
      let t,
        n,
        o,
        l = (0, i.c)(16),
        { hostId: s, format: c, onChooseAnotherTask: d, onRetryTask: u } = e,
        p = (0, r.gh)(F.Dx),
        m = (0, r.Ul)(G),
        g = (0, r.Ul)(V),
        f = (0, r.Ul)(W),
        h = (0, r.Ul)(F.rK)
      if ((0, r.Ul)(F.M8)) {
        let e
        return (
          l[0] !== d || l[1] !== u
            ? ((e = (0, a.jsx)(C.W_, { onRetry: u, onChooseAnotherTask: d })), (l[0] = d), (l[1] = u), (l[2] = e))
            : (e = l[2]),
          e
        )
      }
      if (!h) return null
      if (!g) {
        let e
        return (
          l[3] !== p ? ((e = (0, a.jsx)(ee, { onComplete: () => p.set(V, !0) })), (l[3] = p), (l[4] = e)) : (e = l[4]),
          e
        )
      }
      return (
        l[5] !== c || l[6] !== s || l[7] !== p
          ? ((t = (e) =>
              (0, a.jsx)(q.V, { filePath: e, format: c, hostId: s, onCompletionComplete: () => p.set(F.uM, !0) })),
            (l[5] = c),
            (l[6] = s),
            (l[7] = p),
            (l[8] = t))
          : (t = l[8]),
        l[9] !== p
          ? ((n = () => {
              let e = "reading" === p.get(W) ? "generating" : "minimum-generation-elapsed"
              p.set(W, e)
            }),
            (l[9] = p),
            (l[10] = n))
          : (n = l[10]),
        l[11] !== m || l[12] !== f || l[13] !== t || l[14] !== n
          ? ((o = (0, a.jsx)(et, { completion: m, phase: f, renderCompletion: t, onPhaseComplete: n })),
            (l[11] = m),
            (l[12] = f),
            (l[13] = t),
            (l[14] = n),
            (l[15] = o))
          : (o = l[15]),
        o
      )
    }
    function ee(e) {
      let t,
        n,
        r,
        l,
        s,
        c = (0, i.c)(6),
        { onComplete: u } = e
      return (
        c[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = { opacity: 0 }), (c[0] = t)) : (t = c[0]),
        c[1] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = { opacity: 1 }), (r = { delay: 2, duration: 0.2 }), (c[1] = n), (c[2] = r))
          : ((n = c[1]), (r = c[2])),
        c[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(v.N, {
              children: (0, a.jsx)(d.A, {
                id: "electron.onboarding.conversationalOnboarding.csvExecutionThinking",
                defaultMessage: "Thinking",
              }),
            })),
            (c[3] = l))
          : (l = c[3]),
        c[4] !== u
          ? ((s = (0, a.jsx)(o.P.div, {
              animate: t,
              className: "text-lg leading-6",
              initial: n,
              transition: r,
              onAnimationComplete: u,
              children: l,
            })),
            (c[4] = u),
            (c[5] = s))
          : (s = c[5]),
        s
      )
    }
    function et(e) {
      let t,
        n,
        r,
        l,
        s,
        c,
        u,
        m = (0, i.c)(19),
        { completion: g, phase: h, renderCompletion: b, onPhaseComplete: y } = e,
        x = "reading" === h,
        A = x ? f : p.A
      ;(m[0] !== A
        ? ((t = (0, a.jsx)(A, {
            "aria-hidden": !0,
            className:
              "size-6 shrink-0 text-[color-mix(in_srgb,var(--color-codex-description)_55%,transparent)] dark:text-[color-mix(in_srgb,var(--color-codex-description)_45%,transparent)]",
          })),
          (m[0] = A),
          (m[1] = t))
        : (t = m[1]),
        m[2] !== x
          ? ((n = (0, a.jsx)(v.N, {
              children: x
                ? (0, a.jsx)(d.A, {
                    id: "electron.onboarding.conversationalOnboarding.readingCsv",
                    defaultMessage: "Reading CSV file",
                  })
                : (0, a.jsx)(d.A, {
                    id: "electron.onboarding.conversationalOnboarding.generatingChart",
                    defaultMessage: "Generating chart",
                  }),
            })),
            (m[2] = x),
            (m[3] = n))
          : (n = m[3]),
        m[4] !== t || m[5] !== n
          ? ((r = (0, a.jsxs)(a.Fragment, { children: [t, n] })), (m[4] = t), (m[5] = n), (m[6] = r))
          : (r = m[6]))
      let I = r
      if ("minimum-generation-elapsed" === h) {
        let e
        if (null != g) {
          let e
          return (m[7] !== g || m[8] !== b ? ((e = b(g)), (m[7] = g), (m[8] = b), (m[9] = e)) : (e = m[9]), e)
        }
        return (
          m[10] !== I
            ? ((e = (0, a.jsx)("div", {
                role: "status",
                className: "flex items-center gap-2 text-lg leading-6",
                children: I,
              })),
              (m[10] = I),
              (m[11] = e))
            : (e = m[11]),
          e
        )
      }
      return (
        m[12] === Symbol.for("react.memo_cache_sentinel") ? ((l = { opacity: 0 }), (m[12] = l)) : (l = m[12]),
        m[13] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = { opacity: 1 }), (c = { delay: 2, duration: 0.2 }), (m[13] = s), (m[14] = c))
          : ((s = m[13]), (c = m[14])),
        m[15] !== y || m[16] !== h || m[17] !== I
          ? ((u = (0, a.jsx)(
              o.P.div,
              {
                animate: l,
                role: "status",
                className: "flex items-center gap-2 text-lg leading-6",
                initial: s,
                transition: c,
                onAnimationComplete: y,
                children: I,
              },
              h,
            )),
            (m[15] = y),
            (m[16] = h),
            (m[17] = I),
            (m[18] = u))
          : (u = m[18]),
        u
      )
    }
    function en(e, t, i, o) {
      return (
        ea(e),
        e.set(V, !1),
        e.set(W, "reading"),
        (0, B.a)({
          start: (r) => {
            ;(async function (e, t, i, o, r) {
              ;(r?.throwIfAborted(), e.set(F.rK, !0), e.set(F.M8, !1), (0, I.$z)(e, t))
              try {
                let t = await (
                  "html" === o
                    ? async function (e, t) {
                        let a = y.appServices.conversationalOnboarding
                        if (null == a) throw Error("CSV chart onboarding is unavailable")
                        let [i, { getStandaloneVisualizationHtml: o }] = await Promise.all([
                            J(t),
                            Promise.all([n.e(88096), n.e(623644)]).then(() => n("joof")),
                          ]),
                          r = e.get(h.g),
                          l = (0, U.d)(r),
                          { path: s } = await a.createSampleChart({
                            bytes: new TextEncoder().encode(o(l.fragment, { locale: r.locale, title: l.title })),
                            fileStem: r.formatMessage({
                              id: "electron.onboarding.conversationalOnboarding.sampleVisualization.filename",
                              defaultMessage: "SnapDock Monthly Sales Visualization",
                            }),
                            format: "html",
                            parentPath: i,
                          })
                        return s
                      }
                    : async function (e, t) {
                        let n = y.appServices.conversationalOnboarding
                        if (null == n) throw Error("CSV chart onboarding is unavailable")
                        let i = await J(t),
                          o = e.get(h.g),
                          { path: r } = await n.createSampleChart({
                            bytes: await (async function (e) {
                              let t = document.createElement("div"),
                                n = (0, k.createRoot)(t)
                              ;(0, O.flushSync)(() => {
                                n.render((0, a.jsx)(w.Kq, { value: e, children: (0, a.jsx)(R, {}) }))
                              })
                              try {
                                let e = t.querySelector("svg")
                                if (null == e) throw Error("Sample sales chart did not render an SVG")
                                let n = URL.createObjectURL(
                                  new Blob([new XMLSerializer().serializeToString(e)], {
                                    type: "image/svg+xml;charset=utf-8",
                                  }),
                                )
                                try {
                                  let t = new Image()
                                  ;((t.src = n), await t.decode())
                                  let a = document.createElement("canvas")
                                  ;((a.width = e.width.baseVal.value), (a.height = e.height.baseVal.value))
                                  let i = a.getContext("2d")
                                  if (null == i) throw Error("Sample sales chart canvas is unavailable")
                                  ;((i.fillStyle = "#ffffff"),
                                    i.fillRect(0, 0, a.width, a.height),
                                    i.drawImage(t, 0, 0))
                                  let o = await new Promise((e, t) => {
                                    a.toBlob((n) => {
                                      null == n ? t(Error("Sample sales chart PNG encoding failed")) : e(n)
                                    }, "image/png")
                                  })
                                  return new Uint8Array(await o.arrayBuffer())
                                } finally {
                                  URL.revokeObjectURL(n)
                                }
                              } finally {
                                n.unmount()
                              }
                            })(o),
                            fileStem: o.formatMessage({
                              id: "electron.onboarding.conversationalOnboarding.sampleChart.filename",
                              defaultMessage: "SnapDock Monthly Sales Chart",
                            }),
                            parentPath: i,
                          })
                        return r
                      }
                )(e, i)
                return (r?.aborted || e.set(G, t), t)
              } catch (n) {
                throw (
                  r?.aborted ||
                    (x.v.error("Failed to create conversational onboarding CSV chart", {
                      safe: {},
                      sensitive: { error: n },
                    }),
                    (0, I.dE)(e, t),
                    (0, I.pL)(e, t),
                    e.set(F.M8, !0)),
                  n
                )
              }
            })(e, t, i, o, r.signal).then(
              (e) => r.finish({ status: "completed", output: e }),
              () => {
                let e = "cancelled" === r.signal.reason ? "cancelled" : "interrupted"
                r.finish({ status: r.signal.aborted ? e : "failed" })
              },
            )
          },
          onCancel: () => {},
        })
      )
    }
    function ea(e) {
      ;(e.set(G, null), e.set(V, !0), e.set(W, "minimum-generation-elapsed"))
    }
  },
  Rccn(e, t, n) {
    n.d(t, { p8: () => V, v6: () => U, Qb: () => E, Ue: () => D, hW: () => L })
    var a = n("alUj"),
      i = n("niyd")
    let o = (0, n("xvF4").a)({
      name: "page-text-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 3.75, y: 2.75, width: 16.5, height: 18.5 },
        visualBounds: { x: 3.75, y: 2.75, width: 16.5, height: 18.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 3.75, y: 2.75, width: 16.5, height: 18.5 },
        center: { x: 12, y: 12 },
        insets: { top: 2.75, right: 3.75, bottom: 2.75, left: 3.75 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12.99375 13.25625c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-3.99375c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h3.99375z" fill="currentColor"/> <path d="M15 9.24375c0.4125 0 0.75 0.3375 0.75 0.75 0 0.4125-0.3375 0.75-0.75 0.75h-6c-0.4125 0-0.75-0.3375-0.75-0.75 0-0.4125 0.3375-0.75 0.75-0.75h6z" fill="currentColor"/> <path d="M16.70625 2.75625c1.95 0 3.54375 1.575 3.54375 3.54375v11.4c0 1.96875-1.59375 3.54375-3.54375 3.54375h-9.4125c-1.95 0-3.54375-1.575-3.54375-3.54375v-11.4c0-1.96875 1.59375-3.54375 3.54375-3.54375h9.4125zM7.29375 4.25625c-1.125 0-2.04375 0.91875-2.04375 2.04375v11.4c0 1.125 0.91875 2.04375 2.04375 2.04375h9.4125c1.125 0 2.04375-0.91875 2.04375-2.04375v-11.4c0-1.125-0.91875-2.04375-2.04375-2.04375h-9.4125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    var r = n("nucZ"),
      l = n("fo2r"),
      s = n("meUz"),
      c = n("H5Qk"),
      d = n("VsZQ"),
      u = n("Uokk"),
      p = n("CTWI"),
      m = n("ygO2"),
      g = n("HOLv"),
      f = n("B09n"),
      h = n("lv51"),
      v = n("svjy"),
      b = n("wbOy"),
      y = n("GaA7")
    n("V8uZ")
    var x = n("WFY2"),
      A = n("A5O4"),
      I = n("skUx"),
      C = n("h5BB"),
      O = n("QWBF"),
      k = n("WFVe"),
      w = n("DvNy"),
      _ = n("os5G"),
      S = n("cOfv")
    let N = (0, s.DIv)(s.m20),
      E = (0, l.vP)(w.Dx, null),
      j = (0, l.vP)(w.Dx, "complete"),
      M = (0, l.vP)(w.Dx, void 0),
      T = (0, l.vP)(w.Dx, !1),
      P = (0, l.vP)(w.Dx, !1),
      R = (0, l.vP)(w.Dx, !1),
      D = {
        getDeclinedRetryPrompt: (e) =>
          e.formatMessage({
            id: "electron.onboarding.conversationalOnboarding.desktopTaskDeclinedRetry",
            defaultMessage: "Got it. I won\u2019t leave a note on your Desktop. Want to try another quick example?",
          }),
        option: {
          Icon: function (e) {
            let t,
              n = (0, i.c)(2),
              { className: o } = e
            return (n[0] !== o ? ((t = (0, a.jsx)(h.A, { className: o })), (n[0] = o), (n[1] = t)) : (t = n[1]), t)
          },
          label: (0, c.zR)({
            id: "electron.onboarding.conversationalOnboarding.taskPicker.desktopNote",
            defaultMessage: "Leave a note on my Desktop",
          }),
        },
        prepare: (e) => L(e, (0, S.V)(e, "desktop_note")),
        reset: function (e) {
          ;(e.set(E, null), e.set(j, "writing"), e.set(M, void 0), e.set(T, !1), e.set(P, !1), e.set(R, !1))
        },
        retry(e) {
          let t = L(e, (0, S.V)(e, "desktop_note"))
          ;(e.set(E, null), e.set(j, "writing"), e.set(w.uM, !1), e.set(w.M8, !1))
          let n = e.get(M)
          return (null == n ? q(e) : G(e, n), t)
        },
        View: function (e) {
          let t,
            n,
            o,
            r = (0, i.c)(6)
          return (
            r[0] !== e ? (({ context: t, ...n } = e), (r[0] = e), (r[1] = t), (r[2] = n)) : ((t = r[1]), (n = r[2])),
            (0, S.w)("desktop_note", L),
            r[3] !== t.hostId || r[4] !== n
              ? ((o = (0, a.jsx)(U, { hostId: t.hostId, ...n })), (r[3] = t.hostId), (r[4] = n), (r[5] = o))
              : (o = r[5]),
            o
          )
        },
      }
    function L(e, t) {
      let n = !1,
        a = (0, _.a)({
          start: (a) =>
            (0, k.gM)(e, "desktop_note", a, {
              ...t,
              onExecutionStarted: () => {
                ;((n = !0), t?.onExecutionStarted?.())
              },
            }),
          onCancel: (e, t) => {
            n || e.finish({ status: t })
          },
        })
      return (a.start(), a)
    }
    function U(e) {
      let t,
        n,
        o,
        r,
        s,
        c,
        p,
        m,
        g,
        f,
        h,
        v,
        b = (0, i.c)(43),
        {
          hostId: y,
          hasAdvancedCapabilitiesSetup: x,
          onChooseAnotherTask: A,
          onChooseAnotherTaskAfterFailure: C,
          onRetryTask: O,
        } = e,
        _ = void 0 !== x && x,
        S = (0, l.gh)(w.Dx),
        N = (0, d.A)(),
        M = (0, l.Ul)(k.Cd),
        D = (0, l.Ul)(E),
        L = (0, l.Ul)(j),
        U = (0, l.Ul)(w.rK),
        G = (0, l.Ul)(w.M8),
        W = (0, l.Ul)(T),
        K = (0, l.Ul)(P),
        Y = (0, l.Ul)(R)
      if (G) {
        let e, t
        return (
          b[0] !== C ? ((e = null == C ? void 0 : () => C("execution")), (b[0] = C), (b[1] = e)) : (e = b[1]),
          b[2] !== O || b[3] !== e
            ? ((t = (0, a.jsx)(I.W_, { onRetry: O, onChooseAnotherTask: e })), (b[2] = O), (b[3] = e), (b[4] = t))
            : (t = b[4]),
          t
        )
      }
      ;(b[5] === Symbol.for("react.memo_cache_sentinel") ? ((t = (0, a.jsx)(z, {})), (b[5] = t)) : (t = b[5]),
        b[6] !== N
          ? ((n = N.formatMessage({
              id: "electron.onboarding.conversationalOnboarding.permissionIntro",
              defaultMessage:
                "I can do that, but I\u2019ll need access to your Desktop to put the note there. Mind allowing that?",
            })),
            (b[6] = N),
            (b[7] = n))
          : (n = b[7]))
      let H = K && null != C
      ;(b[8] !== S
        ? ((o = () => {
            q(S)
          }),
          (b[8] = S),
          (b[9] = o))
        : (o = b[9]),
        b[10] !== A || b[11] !== C || b[12] !== K
          ? ((r = K && null != C ? () => C("access") : A), (b[10] = A), (b[11] = C), (b[12] = K), (b[13] = r))
          : (r = b[13]),
        b[14] !== W || b[15] !== H || b[16] !== o || b[17] !== r
          ? ((s = (0, a.jsx)(B, { isRequesting: W, requestFailed: H, onAllow: o, onDismiss: r })),
            (b[14] = W),
            (b[15] = H),
            (b[16] = o),
            (b[17] = r),
            (b[18] = s))
          : (s = b[18]),
        b[19] === Symbol.for("react.memo_cache_sentinel")
          ? ((c = (0, a.jsx)(u.A, {
              id: "electron.onboarding.conversationalOnboarding.folderAccessFailed",
              defaultMessage:
                "I couldn\u2019t access your Desktop. Check your system privacy settings, then try again.",
            })),
            (b[19] = c))
          : (c = b[19]),
        b[20] !== S ? ((p = () => S.set(R, !0)), (b[20] = S), (b[21] = p)) : (p = b[21]),
        b[22] !== M || b[23] !== K || b[24] !== Y || b[25] !== n || b[26] !== s || b[27] !== p
          ? ((m = (0, a.jsx)(I.gf, {
              declinedMessage: t,
              intro: n,
              permissionStatus: M,
              request: s,
              requestError: c,
              requestFailed: K,
              showRequest: Y,
              onIntroComplete: p,
            })),
            (b[22] = M),
            (b[23] = K),
            (b[24] = Y),
            (b[25] = n),
            (b[26] = s),
            (b[27] = p),
            (b[28] = m))
          : (m = b[28]))
      let X = m
      return U
        ? (b[29] !== _ || b[30] !== y || b[31] !== S
            ? ((g = (e) =>
                (0, a.jsx)(V, {
                  filePath: e,
                  hostId: y,
                  hasAdvancedCapabilitiesSetup: _,
                  onCompletionComplete: () => S.set(w.uM, !0),
                })),
              (b[29] = _),
              (b[30] = y),
              (b[31] = S),
              (b[32] = g))
            : (g = b[32]),
          b[33] !== S
            ? ((f = () => {
                let e = "writing" === S.get(j) ? "saving" : "complete"
                S.set(j, e)
              }),
              (b[33] = S),
              (b[34] = f))
            : (f = b[34]),
          b[35] !== D || b[36] !== L || b[37] !== g || b[38] !== f
            ? ((h = (0, a.jsx)(F, { completion: D, phase: L, renderCompletion: g, onPhaseComplete: f })),
              (b[35] = D),
              (b[36] = L),
              (b[37] = g),
              (b[38] = f),
              (b[39] = h))
            : (h = b[39]),
          b[40] !== X || b[41] !== h
            ? ((v = (0, a.jsxs)(a.Fragment, { children: [X, h] })), (b[40] = X), (b[41] = h), (b[42] = v))
            : (v = b[42]),
          v)
        : X
    }
    function z() {
      let e,
        t = (0, i.c)(1)
      return (
        t[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)("p", {
              children: (0, a.jsx)(u.A, {
                id: "electron.onboarding.conversationalOnboarding.desktopAccessDeclined",
                defaultMessage: "No problem \u2014 you can allow Desktop access later. You\u2019re all set.",
              }),
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      )
    }
    function F(e) {
      let t,
        n,
        o,
        l,
        s,
        c = (0, i.c)(14),
        { completion: d, phase: p, renderCompletion: m, onPhaseComplete: g } = e,
        f = "writing" === p
      c[0] !== f
        ? ((t = (0, a.jsx)(b.N, {
            children: f
              ? (0, a.jsx)(u.A, {
                  id: "electron.onboarding.conversationalOnboarding.writingNote",
                  defaultMessage: "Writing note",
                })
              : (0, a.jsx)(u.A, {
                  id: "electron.onboarding.conversationalOnboarding.savingNoteToDesktop",
                  defaultMessage: "Saving to Desktop",
                }),
          })),
          (c[0] = f),
          (c[1] = t))
        : (t = c[1])
      let h = t
      if ("complete" === p) {
        let e
        if (null != d) {
          let e
          return (c[2] !== d || c[3] !== m ? ((e = m(d)), (c[2] = d), (c[3] = m), (c[4] = e)) : (e = c[4]), e)
        }
        return (
          c[5] !== h
            ? ((e = (0, a.jsx)("div", { role: "status", className: "text-lg leading-6", children: h })),
              (c[5] = h),
              (c[6] = e))
            : (e = c[6]),
          e
        )
      }
      return (
        c[7] === Symbol.for("react.memo_cache_sentinel") ? ((n = { opacity: 0 }), (c[7] = n)) : (n = c[7]),
        c[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = { opacity: 1 }), (l = { delay: 2, duration: 0.2 }), (c[8] = o), (c[9] = l))
          : ((o = c[8]), (l = c[9])),
        c[10] !== g || c[11] !== p || c[12] !== h
          ? ((s = (0, a.jsx)(
              r.P.div,
              {
                animate: n,
                role: "status",
                className: "text-lg leading-6",
                initial: o,
                transition: l,
                onAnimationComplete: g,
                children: h,
              },
              p,
            )),
            (c[10] = g),
            (c[11] = p),
            (c[12] = h),
            (c[13] = s))
          : (s = c[13]),
        s
      )
    }
    function B(e) {
      let t,
        n,
        o,
        r,
        l,
        s,
        c,
        d,
        p,
        g = (0, i.c)(22),
        { isRequesting: f, requestFailed: v, onAllow: b, onDismiss: y } = e
      return (
        g[0] !== v
          ? ((t = v
              ? (0, a.jsx)(u.A, {
                  id: "electron.onboarding.conversationalOnboarding.chooseAnotherTask",
                  defaultMessage: "Choose another task",
                })
              : (0, a.jsx)(u.A, {
                  id: "electron.onboarding.conversationalOnboarding.folderPermissionNotNow",
                  defaultMessage: "Not now",
                })),
            (g[0] = v),
            (g[1] = t))
          : (t = g[1]),
        g[2] !== f || g[3] !== y || g[4] !== t
          ? ((n = (0, a.jsx)(m.$, { color: "outline", disabled: f, size: "medium", onClick: y, children: t })),
            (g[2] = f),
            (g[3] = y),
            (g[4] = t),
            (g[5] = n))
          : (n = g[5]),
        g[6] !== f
          ? ((o = f
              ? (0, a.jsx)(u.A, {
                  id: "electron.onboarding.conversationalOnboarding.folderPermissionRequesting",
                  defaultMessage: "Requesting\u2026",
                })
              : (0, a.jsx)(u.A, {
                  id: "electron.onboarding.conversationalOnboarding.folderPermissionAllow",
                  defaultMessage: "Allow access",
                })),
            (g[6] = f),
            (g[7] = o))
          : (o = g[7]),
        g[8] !== f || g[9] !== b || g[10] !== o
          ? ((r = (0, a.jsx)(m.$, { color: "primary", disabled: f, size: "medium", onClick: b, children: o })),
            (g[8] = f),
            (g[9] = b),
            (g[10] = o),
            (g[11] = r))
          : (r = g[11]),
        g[12] !== n || g[13] !== r
          ? ((l = (0, a.jsxs)(a.Fragment, { children: [n, r] })), (g[12] = n), (g[13] = r), (g[14] = l))
          : (l = g[14]),
        g[15] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, a.jsx)(h.A, { className: "size-6", "aria-hidden": !0 })), (g[15] = s))
          : (s = g[15]),
        g[16] !== v
          ? ((c = v
              ? null
              : (0, a.jsx)(u.A, {
                  id: "electron.onboarding.conversationalOnboarding.folderAccessRequested",
                  defaultMessage: "Folder access requested",
                })),
            (g[16] = v),
            (g[17] = c))
          : (c = g[17]),
        g[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((d = (0, a.jsx)(u.A, {
              id: "electron.onboarding.conversationalOnboarding.desktopFolderName",
              defaultMessage: "Desktop",
            })),
            (g[18] = d))
          : (d = g[18]),
        g[19] !== l || g[20] !== c
          ? ((p = (0, a.jsx)(C.B, { actions: l, icon: s, subtitle: c, title: d })),
            (g[19] = l),
            (g[20] = c),
            (g[21] = p))
          : (p = g[21]),
        p
      )
    }
    async function q(e) {
      let t = (0, k.xx)(e)
      if (!(!t?.isActive() || e.get(T))) {
        if (null == y.appServices.conversationalOnboarding) {
          ;(e.set(P, !0), (0, A.pf)(e, "desktop_note"))
          return
        }
        ;(e.set(T, !0), e.set(P, !1), e.set(k.Cd, "pending"), (0, A.c9)(e, "desktop_note"))
        try {
          let n = await y.appServices.conversationalOnboarding.requestDesktopRoot()
          if (!t.isActive()) return
          ;(e.set(M, n), (0, k.Sv)(e), (0, A.J4)(e, "desktop_note"), G(e, n))
        } catch {
          t.isActive() && ((0, A.ZT)(e, "desktop_note"), e.set(P, !0))
        } finally {
          t.isActive() && e.set(T, !1)
        }
      }
    }
    async function G(e, t) {
      let n = (0, k.xx)(e)
      if (null != n && n.isActive()) {
        ;(e.set(w.rK, !0), e.set(w.M8, !1), (0, A.$z)(e, "desktop_note"))
        try {
          n.onExecutionStarted?.()
          let a = await (async function (e, t) {
            let n = y.appServices.conversationalOnboarding
            if (null == n) throw Error("Desktop note onboarding is unavailable")
            let a = e.get(v.g),
              { path: i } = await n.createDesktopNote({
                content: a.formatMessage(
                  {
                    id: "electron.onboarding.conversationalOnboarding.desktopNote.content",
                    defaultMessage:
                      "Hello from {appName}.{paragraphBreak}You ask. I can do \u2013 now directly on your computer, too.",
                  },
                  { appName: p.C, paragraphBreak: "\n\n" },
                ),
                fileStem: a.formatMessage(
                  {
                    id: "electron.onboarding.conversationalOnboarding.desktopNote.filename",
                    defaultMessage: "Note from {appName}",
                  },
                  { appName: p.C },
                ),
                parentPath: t,
              })
            return i
          })(e, t)
          ;(n.isActive() && e.set(E, a), n.attempt.finish({ status: "completed", output: a }))
        } catch (t) {
          ;(n.isActive() &&
            (x.v.error("Failed to create conversational onboarding Desktop note", {
              safe: {},
              sensitive: { error: t },
            }),
            (0, A.dE)(e, "desktop_note"),
            (0, A.pL)(e, "desktop_note"),
            e.set(w.M8, !0)),
            n.attempt.finish({ status: (0, _.S)(n.attempt.signal) }))
        }
      }
    }
    function V(e) {
      let t,
        n,
        r,
        l,
        s,
        c,
        p,
        m = (0, i.c)(19),
        { filePath: h, hostId: v, animate: b, hasAdvancedCapabilitiesSetup: y, onCompletionComplete: x } = e,
        A = void 0 === b || b,
        I = void 0 !== y && y,
        C = (0, d.A)()
      return (
        m[0] !== I || m[1] !== C
          ? ((t = I
              ? C.formatMessage({
                  id: "electron.onboarding.conversationalOnboarding.desktopFollowUp.artifactCompleted",
                  defaultMessage: "And just like that, we did something on your computer.",
                })
              : C.formatMessage(
                  {
                    id: "electron.onboarding.conversationalOnboarding.documentTaskCompleted",
                    defaultMessage:
                      "And just like that, we did something on your computer.{paragraphBreak}You\u2019re all set.",
                  },
                  { paragraphBreak: "\n\n" },
                )),
            (m[0] = I),
            (m[1] = C),
            (m[2] = t))
          : (t = m[2]),
        m[3] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)(g.I, { asset: o })), (m[3] = n))
          : (n = m[3]),
        m[4] !== C
          ? ((r = C.formatMessage({
              id: "electron.onboarding.conversationalOnboarding.desktopArtifactCompleted",
              defaultMessage: "Done. I dropped this note on your Desktop. Try opening it.",
            })),
            (m[4] = C),
            (m[5] = r))
          : (r = m[5]),
        m[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((l = (0, a.jsx)(u.A, {
              id: "electron.onboarding.conversationalOnboarding.documentArtifact",
              defaultMessage: "Document",
            })),
            (m[6] = l))
          : (l = m[6]),
        m[7] !== h || m[8] !== v
          ? ((s = () => {
              ;(0, f.openWorkspaceFile)({ path: h, cwd: N, hostId: v, target: "systemDefault" })
            }),
            (c = () => {
              ;(0, f.openWorkspaceFile)({ path: h, cwd: N, hostId: v, target: "fileManager" })
            }),
            (m[7] = h),
            (m[8] = v),
            (m[9] = s),
            (m[10] = c))
          : ((s = m[9]), (c = m[10])),
        m[11] !== A || m[12] !== h || m[13] !== x || m[14] !== t || m[15] !== r || m[16] !== s || m[17] !== c
          ? ((p = (0, a.jsx)(
              O.r,
              {
                animate: A,
                completionMessage: t,
                filePath: h,
                icon: n,
                introMessage: r,
                typeLabel: l,
                onCompletionComplete: x,
                onOpen: s,
                onReveal: c,
              },
              h,
            )),
            (m[11] = A),
            (m[12] = h),
            (m[13] = x),
            (m[14] = t),
            (m[15] = r),
            (m[16] = s),
            (m[17] = c),
            (m[18] = p))
          : (p = m[18]),
        p
      )
    }
  },
  WfU0(e, t, n) {
    let a = { view_protein_structure: n("CMJl").r }
    function i(e) {
      return null != e && Object.hasOwn(a, e)
    }
    n.d(
      t,
      {},
      {
        o: i,
        p: function (e, t, n, o, r) {
          if (!i(t.selectedTask)) throw Error("Unknown hardcoded plugin onboarding task")
          return a[t.selectedTask](e, t, n, o, r)
        },
      },
    )
  },
  WFVe(e, t, n) {
    var a = n("fo2r"),
      i = n("A5O4"),
      o = n("DvNy")
    let r = new WeakMap(),
      l = (0, a.vP)(o.Dx, "pending")
    function s(e) {
      return r.get(e.node)
    }
    n.d(
      t,
      {},
      {
        Cd: l,
        Sv: function (e) {
          ;(e.set(l, "allowed"), s(e)?.onAccessAllowed?.())
        },
        gM: function (e, t, n, a) {
          let o = {
            attempt: n,
            isActive: () => s(e) === o && !n.signal.aborted && !n.settled && (a?.isActive?.() ?? !0),
            isSelected: () => s(e) === o && !n.signal.aborted && (a?.isSelected?.() ?? !0),
            onAccessAllowed: a?.onAccessAllowed,
            onExecutionStarted: a?.onExecutionStarted,
          }
          ;(s(e)?.attempt.cancel(), r.set(e.node, o), e.set(l, a?.permissionStatus ?? "pending"), (0, i.t6)(e, t))
        },
        xx: s,
      },
    )
  },
  os5G(e, t, n) {
    var a = n("meUz")
    function i(e) {
      return e.aborted ? ("cancelled" === e.reason ? "cancelled" : "interrupted") : "failed"
    }
    n.d(
      t,
      {},
      {
        S: i,
        a: function (e) {
          let t = new AbortController(),
            n = (0, a.udX)(),
            o = (0, a.udX)(),
            r = !1,
            l = !1,
            s = {
              started: n.promise,
              result: o.promise,
              signal: t.signal,
              get settled() {
                return l
              },
              finish: (n) => {
                l || ((l = !0), "completed" !== n.status && t.abort(n.status), e.onSettled?.(n), o.resolve(n))
              },
              start: () => {
                r ||
                  t.signal.aborted ||
                  l ||
                  ((r = !0),
                  (async () => {
                    try {
                      await e.start(s)
                    } catch {
                      s.finish({ status: i(t.signal) })
                    } finally {
                      n.resolve(void 0)
                    }
                  })())
              },
              cancel: (a = "interrupted") => {
                l ||
                  t.signal.aborted ||
                  (t.abort(a),
                  r
                    ? null != e.onCancel
                      ? e.onCancel(s, a)
                      : s.finish({ status: a })
                    : (n.resolve(void 0), s.finish({ status: a })))
              },
            }
          return s
        },
      },
    )
  },
  DvNy(e, t, n) {
    var a = n("fo2r"),
      i = n("UbHS")
    let o = (0, a.z8)("ConversationalOnboardingTaskScope", { parent: i.MD }),
      r = (0, a.vP)(o, !1),
      l = (0, a.vP)(o, null),
      s = (0, a.vP)(o, !1),
      c = (0, a.vP)(o, !1)
    n.d(
      t,
      {},
      {
        CL: function (e) {
          ;(e.set(r, !1), e.set(l, null), e.set(s, !1), e.set(c, !1))
        },
        Dx: o,
        M8: c,
        rK: s,
        s7: l,
        uM: r,
      },
    )
  },
  rN8n(e, t, n) {
    function a(e, t, n) {
      if ("string" != typeof t) return e.formatMessage(t, n)
      try {
        let a = e.formatters.getMessageFormat(t, e.locale, void 0, { ignoreTag: !0 }).format(n)
        return Array.isArray(a) ? a.join("") : a
      } catch {
        return null
      }
    }
    let i = "__CONVERSATIONAL_ONBOARDING_LINK__",
      o = "__CONVERSATIONAL_ONBOARDING_TEXT__"
    n.d(
      t,
      {},
      {
        M: a,
        b: function (e, t, n) {
          let r = a(e, t, { hasText: n?.trim() ? "yes" : "no", link: i, ...(null == n ? {} : { text: o }) })
          return null == r
            ? null
            : (function (e, t) {
                let n = e.indexOf(i)
                if (-1 === n) return e.replace(o, () => t).trim()
                let a = e.lastIndexOf("\n", n - 1) + 1,
                  r = e.indexOf("\n", n + i.length),
                  l = -1 === r ? e.length : r,
                  s = e.slice(a, l)
                return (
                  s.includes(o)
                    ? `${e.slice(0, a)}${s.replace(i, "").replace(/\s*(?:[-\u2013\u2014:|]\s*|\(\s*\)|\[\s*\])$/, "")}${e.slice(l)}`
                    : `${e.slice(0, a)}${e.slice(-1 === r ? e.length : r + 1)}`
                )
                  .replace(o, () => t)
                  .trim()
              })(r, n ?? "")
        },
      },
    )
  },
  TfgZ(e, t, n) {
    var a = n("iRMi"),
      i = n("mfKi"),
      o = n("meUz")
    n("x1Sp")
    var r = n("CLax"),
      l = n("SPnB"),
      s = n("IkoU"),
      c = n("q9zg"),
      d = n("K4kL"),
      u = n("a0aG"),
      p = n("loz7"),
      m = n("v70x"),
      g = n("M3gf"),
      f = n("ueue"),
      h = n("yGJW"),
      v = n("WFY2"),
      b = n("A5O4")
    let y = new Map()
    function x(e, t) {
      y.delete(I(e, t))
    }
    async function A({
      scope: e,
      hostId: t,
      installAttemptId: n,
      marketplaceAnalytics: r = u.F.onboarding,
      plugin: s,
      pluginName: p,
    }) {
      if (await (0, c.QT)(e, t, [s.plugin.id, s.plugin.remotePluginId, s.plugin.shareContext?.remotePluginId]))
        return null
      let x = I(t, s)
      try {
        let c = y.get(x)
        if (null == c) {
          let u = n ?? crypto.randomUUID(),
            A = { ...(0, f.R9)(s), installAttemptId: u },
            I = performance.now()
          try {
            ;(0, m.v6)(e, {
              action: i.CodexPluginActionType.CODEX_PLUGIN_ACTION_TYPE_INSTALL,
              ...r,
              installAttemptId: u,
              plugin: s.plugin,
              result: i.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_INITIATED,
              sourceAttributionId: (0, b.ln)(e),
            })
          } catch (e) {
            v.v.error("Failed to log conversational onboarding plugin install", {
              safe: { pluginName: p },
              sensitive: { error: e },
            })
          }
          let C = ({ errorType: t, outcome: n, result: o }) => {
              let l = Math.max(0, Math.round(performance.now() - I))
              try {
                ;((0, m.v6)(e, {
                  action: i.CodexPluginActionType.CODEX_PLUGIN_ACTION_TYPE_INSTALL,
                  errorType: t,
                  ...r,
                  installAttemptId: u,
                  plugin: s.plugin,
                  result: o,
                }),
                  (0, h.yy)(e, a.CodexPluginInstall, {
                    flowOutcome: n,
                    installAttemptId: u,
                    outcome: n,
                    pluginId: s.plugin.id,
                    pluginInstallFlowDurationMs: l,
                    pluginInstallRpcDurationMs: l,
                    remotePluginId: (0, m.pX)(s.plugin),
                    rpcOutcome: n,
                  }))
              } catch (e) {
                v.v.error("Failed to log conversational onboarding plugin install", {
                  safe: { pluginName: p },
                  sensitive: { error: e },
                })
              }
            },
            O = e.get(l.chatGptAuthenticatedAccountId$),
            k = e.get(l.chatGptAuthenticatedUserId$)
          ;((c = (0, g.KI)(e, t, A)
            .then(() => {
              ;((0, l.MI)(e, { accountId: O, userId: k }) && (0, d.jg)(e, t, s.plugin.id, s.plugin.remotePluginId),
                C({
                  outcome: a.CodexPluginInstallOutcome.CODEX_PLUGIN_INSTALL_OUTCOME_SUCCEEDED,
                  result: i.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_SUCCESS,
                }))
            })
            .catch((e) => {
              throw (
                C({
                  errorType: (0, o.VZO)(e),
                  outcome: a.CodexPluginInstallOutcome.CODEX_PLUGIN_INSTALL_OUTCOME_FAILED,
                  result: i.CodexPluginActionResult.CODEX_PLUGIN_ACTION_RESULT_FAILURE,
                }),
                e
              )
            })),
            y.set(x, c))
        }
        return (await c, p)
      } catch (e) {
        return (
          y.delete(x),
          v.v.error("Failed to install conversational onboarding plugin", {
            safe: { pluginName: p },
            sensitive: { error: e },
          }),
          null
        )
      }
    }
    function I(e, t) {
      return `${e}:${t.marketplaceName}:${(0, f.R9)(t).pluginName}`
    }
    n.d(
      t,
      {},
      {
        Vu: async function ({ scope: e, hostId: t, pluginNames: n, plugins: a, refetchLocalPlugins: i }) {
          let o = []
          for (let e of n) {
            let n = a.find((t) => t.plugin.name === e)
            if (null != n) {
              if (n.plugin.installed && n.plugin.enabled) {
                y.delete(I(t, n))
                continue
              }
              o.push({ plugin: n, pluginName: e })
            }
          }
          if (0 === o.length) return []
          let r = Promise.all(
              o.map(({ plugin: n, pluginName: a }) => A({ scope: e, hostId: t, plugin: n, pluginName: a })),
            ).then((e) => ({ pluginNames: e.filter((e) => null != e), source: "install-response" })),
            l = !1
          try {
            let e = (async function ({ isPollingStopped: e, pluginsToInstall: t, refetchLocalPlugins: n }) {
                for (let a = 0; a < 30 && !e(); a += 1) {
                  try {
                    let e = await n()
                    if (
                      t.every(({ plugin: t }) =>
                        e?.some(
                          (e) =>
                            e.plugin.id === t.plugin.id &&
                            e.marketplaceName === t.marketplaceName &&
                            e.marketplacePath === t.marketplacePath &&
                            e.plugin.installed &&
                            e.plugin.enabled,
                        ),
                      )
                    )
                      return t.map(({ pluginName: e }) => e)
                  } catch {}
                  await new Promise((e) => {
                    setTimeout(e, 500)
                  })
                }
                return null
              })({ isPollingStopped: () => l, pluginsToInstall: o, refetchLocalPlugins: i }).then((e) =>
                null == e ? r : { pluginNames: e, source: "persisted-state" },
              ),
              t = await Promise.race([r, e])
            if ("persisted-state" === t.source)
              v.v.info("Conversational onboarding plugin readiness observed before install response", {
                safe: { pluginNames: t.pluginNames },
              })
            else if (t.pluginNames.length > 0)
              try {
                await i()
              } catch (e) {
                throw (
                  v.v.error("Failed to refresh conversational onboarding plugins after install", {
                    safe: { pluginNames: t.pluginNames },
                    sensitive: { error: e },
                  }),
                  e
                )
              }
            return t.pluginNames
          } finally {
            l = !0
          }
        },
        l5: function (e, t) {
          return y.get(I(e, t))
        },
        oK: x,
        q$: async function ({
          scope: e,
          hostId: t,
          installAttemptId: n,
          marketplaceAnalytics: a,
          plugin: i,
          retainCompletedInstallation: l = !1,
        }) {
          if (i.plugin.installed && i.plugin.enabled) return !0
          let c = (0, m.pX)(i.plugin) ?? i.plugin.id,
            d = (0, s.iy)(e, c)
          if ("loading" === d.kind || "retryable" === d.kind) {
            let { identity: n } = d,
              a = (0, o.udX)(),
              l = setTimeout(() => a.resolve(!1), 3e4),
              u = !1,
              m = new Set(),
              g = e.watch((o) => {
                let l = o.get(p.Tx)
                if (
                  !(0, s.KH)(o, n) ||
                  ("closed" !== l.kind &&
                    l.hostId === t &&
                    (l.plugin.plugin.id === i.plugin.id ||
                      (null != i.plugin.remotePluginId && l.plugin.plugin.remotePluginId === i.plugin.remotePluginId)))
                )
                  return void a.resolve(!1)
                let d = (0, s.iy)(o, c)
                if ("eligible" === d.kind || "ineligible" === d.kind) a.resolve(null != d.identity)
                else if (d.needsAccountRefresh && !u) {
                  u = !0
                  let t = e.query.getOptions(r.sE, n.accountId)
                  e.queryClient.fetchQuery({ ...t, staleTime: 0 }).catch(() => {})
                } else null == d.refreshSettings || m.has(d.kind) || (m.add(d.kind), d.refreshSettings())
              }),
              f = await a.promise
            if ((clearTimeout(l), g(), !f || !(0, s.KH)(e, n))) return !1
          }
          let u = await A({
            scope: e,
            hostId: t,
            installAttemptId: n,
            marketplaceAnalytics: a,
            plugin: i,
            pluginName: i.plugin.name,
          })
          return ((l && null != u) || x(t, i), null != u)
        },
      },
    )
  },
  rmL9(e, t, n) {
    n.d(t, { uS: () => O, e8: () => x, oA: () => I, ON: () => C, oU: () => k, rC: () => w })
    var a = n("fo2r"),
      i = n("mGK9"),
      o = n("a0aG"),
      r = n("loz7"),
      l = n("B81s"),
      s = n("WFY2"),
      c = n("A5O4"),
      d = n("b5As"),
      u = n("kK7d"),
      p = n("VDGE"),
      m = n("ser0"),
      g = n("DvNy"),
      f = n("os5G"),
      h = n("CMd7"),
      v = n("TfgZ")
    let b = { app: null, phase: "failed" },
      y = new WeakMap(),
      x = (0, a.vP)(g.Dx, N()),
      A = (0, a.vP)(g.Dx, null),
      I = (0, a.un)(g.Dx, ({ get: e }) => {
        let t = e(A)
        if (null != t) return t
        let n = e(g.s7),
          a = e(m.NX, n?.conversationId ?? null)
        return null != a
          ? _(a)
          : "failed" === e(x).phase || e(g.M8)
            ? { status: "failed" }
            : e(g.uM)
              ? { status: "completed" }
              : null
      })
    function C(e, t, n, a, C, O) {
      var k, w, N, M, T, P
      let R, D, L
      if (null == a || O?.aborted)
        return {
          started: Promise.resolve(),
          result: Promise.resolve({ status: O?.aborted ? "interrupted" : "not_completed" }),
          cancel: () => {},
        }
      let U =
        ((k = e),
        (w = a),
        (N = C),
        (M = n),
        (T = t),
        (P = O),
        y.get(k.node)?.attempt.cancel(),
        (0, m.e_)(k, M.hostId),
        (0, g.CL)(k),
        k.set(A, null),
        (D = () => L.attempt.cancel(P?.reason === "cancelled" ? "cancelled" : "interrupted")),
        (L = {
          attempt: (0, f.a)({
            start: () => {
              if (((R = (0, h.Z)(k, L.attempt, (e, t) => (null == t ? e.get(I) : _(t)))), !L.attempt.settled))
                return (async function (e, t, n, a) {
                  let { selection: m, execution: g } = a
                  ;(0, c.t6)(e, t)
                  let f = m.appPluginName,
                    h = a.attempt.signal,
                    y = () => {
                      ;((0, c.rf)(e, t), a.attempt.finish({ status: "not_completed" }), g.onUnavailable?.())
                    }
                  try {
                    var A, I, C, O, k, w
                    let t = m.pluginId
                    if (null == t) {
                      ;(s.v.error("Conversational onboarding task is missing a remote plugin ID", {
                        safe: { pluginName: f },
                      }),
                        y())
                      return
                    }
                    let _ = n.remotePlugins?.find((e) => e.pluginId === t)
                    if (null == _)
                      try {
                        let e = await n.refetchRemotePlugins()
                        ;(h.throwIfAborted(), (_ = e?.find((e) => e.pluginId === t)))
                      } catch (n) {
                        if (h.aborted) return
                        if (E(n)) throw n
                        ;(s.v.error("Failed to refresh conversational onboarding remote plugins", {
                          safe: { pluginId: t },
                          sensitive: { error: n },
                        }),
                          (function (e, t) {
                            S(e, t, b)
                          })(e, a))
                        return
                      }
                    if ((h.throwIfAborted(), null == _)) {
                      ;(s.v.error("Conversational onboarding remote plugin missing after refresh", {
                        safe: { pluginId: t },
                      }),
                        y())
                      return
                    }
                    ;((a.selection = { ...m, appPluginName: _.plugin.plugin.name }),
                      S(e, a, { app: null, phase: "checking-connection" }))
                    let N = await (async function ({ authMethod: e, pluginDetail: t, queryClient: n }) {
                      let a
                      if (!(0, d.Po)(t, e)) return null
                      let i = t.summary.name,
                        o = t.apps.length,
                        r = (function (e) {
                          if (
                            e.apps.length > 0 ||
                            e.appTemplates.length > 0 ||
                            (0 === e.mcpServers.length &&
                              !e.skills.some((e) => e.enabled) &&
                              "remote" !== e.summary.source.type)
                          )
                            return null
                          let t = e.summary.interface
                          return {
                            category: t?.category ?? null,
                            description: t?.shortDescription ?? e.description,
                            id: e.summary.id,
                            installUrl: null,
                            name: t?.displayName ?? e.summary.name,
                          }
                        })(t),
                        l = 1 === o ? t.apps[0] : r
                      if (null == l)
                        return (
                          s.v.error("Conversational onboarding plugin has invalid app metadata", {
                            safe: { appCount: o, pluginName: i },
                          }),
                          null
                        )
                      if (null != r) return { app: l, isConnected: !0 }
                      try {
                        var c
                        a = await n.fetchQuery(
                          ((c = l.id),
                          {
                            queryKey: ["conversational-onboarding", "app-connection", c],
                            queryFn: () =>
                              (async function (e) {
                                return (
                                  null !=
                                  (
                                    await u.CodexRequest.safeGet("/aip/connectors/{connector_id}/link", {
                                      surface: "onboarding",
                                      parameters: { path: { connector_id: e } },
                                    })
                                  ).link
                                )
                              })(c),
                            retry: (e, t) => t instanceof p.fk && 401 === t.status && e < 5,
                            retryDelay: 500,
                            staleTime: 0,
                          }),
                        )
                      } catch (e) {
                        throw (
                          s.v.error("Failed to check conversational onboarding app connection", {
                            safe: { appId: l.id, pluginName: i },
                            sensitive: { error: e },
                          }),
                          e
                        )
                      }
                      return { app: l, isConnected: a }
                    })({ authMethod: await (0, i.s)(e, n.hostId), pluginDetail: _.detail, queryClient: n.queryClient })
                    if ((h.throwIfAborted(), null == N)) return void y()
                    let M = await (async function (e, t, n) {
                      let a = t.attempt.signal
                      return (
                        a.throwIfAborted(),
                        !n.isConnected &&
                          (S(e, t, {
                            app: n.app,
                            phase: "needs-connection",
                            pluginName: t.selection.appPluginName,
                            requestFailed: !1,
                          }),
                          await new Promise((e) => {
                            let n = () => {
                              ;((t.confirmConnection = null), a.removeEventListener("abort", n), e())
                            }
                            ;((t.confirmConnection = n), a.addEventListener("abort", n, { once: !0 }))
                          }),
                          a.throwIfAborted(),
                          !0)
                      )
                    })(e, a, N)
                    ;((A = e),
                      (I = n),
                      (C = a),
                      (O = N.app),
                      (k = _.plugin),
                      (w = M),
                      (a.installation =
                        k.plugin.installed && k.plugin.enabled && !w
                          ? Promise.resolve(!0)
                          : ((C.installationStarted = !0),
                            S(
                              A,
                              C,
                              w
                                ? { app: O, phase: "connecting", pluginName: C.selection.appPluginName }
                                : { app: null, phase: "installing" },
                            ),
                            (0, c.c9)(A, C.selection.selectedTask),
                            new Promise((e) => {
                              let t = C.attempt.signal,
                                n = () => e(!1)
                              t.addEventListener("abort", n, { once: !0 })
                              let a = () => {
                                  let a = I.installPlugin(k, {
                                      hostId: I.hostId,
                                      requiresAppSetup: w,
                                      requestedConnectorId: w ? O.id : void 0,
                                      marketplaceAnalytics: o.F.onboarding,
                                      sourceAttributionId: (0, c.ln)(A),
                                      onCancel: () => {
                                        ;(t.removeEventListener("abort", n),
                                          e(!1),
                                          t.aborted ||
                                            (C.attempt.cancel("cancelled"), C.execution.onInstallCancelled?.()))
                                      },
                                      onError: () => {
                                        ;(t.removeEventListener("abort", n),
                                          e(!1),
                                          t.aborted ||
                                            ((function (e, t) {
                                              S(e, t, b)
                                            })(A, C),
                                            C.attempt.cancel()))
                                      },
                                      onSuccess: () => {
                                        ;(t.removeEventListener("abort", n),
                                          w &&
                                            !t.aborted &&
                                            S(A, C, {
                                              app: O,
                                              phase: "starting",
                                              pluginName: C.selection.appPluginName,
                                            }),
                                          e(!t.aborted))
                                      },
                                    }),
                                    i = A.get(r.Tx)
                                  ;(a &&
                                    "closed" !== i.kind &&
                                    ((C.installRequestId = i.requestId), t.aborted && j(A, C)),
                                    a || (t.removeEventListener("abort", n), e(!1)))
                                },
                                i = w ? void 0 : (0, v.l5)(I.hostId, k)
                              null == i
                                ? a()
                                : i.then(
                                    () => {
                                      ;(t.removeEventListener("abort", n), e(!t.aborted))
                                    },
                                    () => {
                                      t.aborted || a()
                                    },
                                  )
                            }))),
                      await (async function (e, t, n, a, i, o, r, d) {
                        ;(o.throwIfAborted(),
                          "connecting" !== e.get(x).phase &&
                            S(e, i, { app: n, phase: "starting", pluginName: t.appPluginName }))
                        let [u, p] = await Promise.all([
                          i.installation,
                          !d.requiresModel ||
                            (async function (e, t, n, a, i) {
                              try {
                                await n.loadModelConfig()
                              } catch (n) {
                                if ((i.throwIfAborted(), E(n))) throw n
                                return (
                                  s.v.error("Failed to load the onboarding model", {
                                    safe: { task: t.selectedTask },
                                    sensitive: { error: n },
                                  }),
                                  (0, c.dE)(e, t.selectedTask),
                                  (0, c.pL)(e, t.selectedTask),
                                  (function (e, t) {
                                    S(e, t, b)
                                  })(e, a),
                                  !1
                                )
                              }
                              return (i.throwIfAborted(), !0)
                            })(e, t, a, i, o),
                        ])
                        ;(o.throwIfAborted(), u)
                          ? p &&
                            ((i.installationStarted || d.requiresModel) &&
                              (await a.queryClient.invalidateQueries({
                                queryKey: [...l.ey, a.hostId],
                                refetchType: "none",
                              })),
                            S(e, i, { app: n, phase: "executing", pluginName: t.appPluginName }),
                            (0, c.J4)(e, t.selectedTask),
                            await d.start(t, n, o))
                          : r()
                      })(e, a.selection, N.app, n, a, h, y, g))
                  } catch (t) {
                    if (h.aborted) return
                    if (E(t))
                      return void (function (e, t) {
                        S(e, t, b)
                      })(e, a)
                    ;(s.v.error("Failed to prepare conversational onboarding plugin task", {
                      safe: { pluginName: f },
                      sensitive: { error: t },
                    }),
                      (function (e, t) {
                        S(e, t, b)
                      })(e, a))
                  }
                })(k, T, M, L)
            },
            onSettled: (e) => {
              ;(R?.(),
                P?.removeEventListener("abort", D),
                k.set(A, e),
                "completed" !== e.status &&
                  (j(k, L),
                  "not_completed" !== e.status && (0, m.e_)(k, M.hostId),
                  "failed" === e.status && k.set(g.M8, !0)))
            },
          }),
          installRequestId: void 0,
          confirmConnection: null,
          installation: null,
          installationStarted: !1,
          selection: w,
          execution: N,
        }),
        y.set(k.node, L),
        S(k, L, { app: null, phase: "installing" }),
        P?.addEventListener("abort", D, { once: !0 }),
        L)
      return (U.attempt.start(), U.attempt)
    }
    function O(e) {
      y.get(e.node)?.confirmConnection?.()
    }
    function k(e, t = "interrupted") {
      let n = y.get(e.node)
      ;(n?.attempt.cancel(t), y.delete(e.node), e.set(x, N()))
    }
    async function w(e, t, n, a, i) {
      ;(e.set(g.rK, !0), e.set(g.M8, !1), (0, c.$z)(e, t.selectedTask))
      try {
        let o = {
            agentMode: n.agentMode,
            loadModelConfig: n.loadModelConfig,
            hostId: n.hostId,
            permissionProfileId: n.permissionProfileId,
            permissionsRequirements: n.permissionsRequirements,
            projectRoot: n.projectRoot,
            requiresCodexAppsReady: !1,
            serviceTier: n.serviceTier,
            shouldSendPermissionOverrides: n.shouldSendPermissionOverrides,
            ...t,
          },
          r = await (0, m.K)(e, o)
        ;(a.throwIfAborted(), e.set(g.s7, r), i?.(), await (0, m.sm)(e, o), a.throwIfAborted())
      } catch (n) {
        if (a.aborted) return
        if (E(n) || (n instanceof Error && "Conversational onboarding start was cancelled" === n.message))
          return void e.set(g.M8, !0)
        ;(s.v.error("Failed to start conversational onboarding task", {
          safe: { task: t.selectedTask },
          sensitive: { error: n },
        }),
          (0, c.dE)(e, t.selectedTask),
          (0, c.pL)(e, t.selectedTask),
          e.set(g.M8, !0))
      }
    }
    function _(e) {
      return { status: e.outcome, output: e.output, url: "completed" === e.outcome ? e.url : void 0, connected: !0 }
    }
    function S(e, t, n) {
      ;(t.attempt.signal.throwIfAborted(), e.set(x, n))
    }
    function N() {
      return { app: null, phase: "idle" }
    }
    function E(e) {
      return e instanceof DOMException && "AbortError" === e.name
    }
    function j(e, t) {
      e.set(r.Tx, (e) =>
        "closed" !== e.kind && null != t.installRequestId && e.requestId === t.installRequestId ? (0, r.Fi)(e) : e,
      )
    }
  },
  EOWJ(e, t, n) {
    n.d(t, { E: () => w, P: () => k })
    var a = n("alUj"),
      i = n("niyd"),
      o = n("fo2r"),
      r = n("Uokk"),
      l = n("Pyfq"),
      s = n("FvYa"),
      c = n("w31X"),
      d = n("wbOy"),
      u = n("lphL"),
      p = n("Lz8z"),
      m = n("loz7"),
      g = n("Sd8U"),
      f = n("vLpE"),
      h = n("skUx")
    function v(e) {
      let t,
        n = (0, i.c)(2),
        { appName: o } = e
      return (
        n[0] !== o
          ? ((t = (0, a.jsx)(d.N, {
              className: "text-lg leading-6",
              children: (0, a.jsx)(r.A, {
                id: "electron.onboarding.conversationalOnboarding.installingApp",
                defaultMessage: "Installing {appName} Plugin",
                values: { appName: o },
              }),
            })),
            (n[0] = o),
            (n[1] = t))
          : (t = n[1]),
        t
      )
    }
    var b = n("cT32"),
      y = n("ser0"),
      x = n("gchn"),
      A = n("DvNy"),
      I = n("rmL9"),
      C = n("WfU0")
    let O = (0, o.vP)(A.Dx, !1)
    function k(e, t, n) {
      let r = e.connectorResolved ? e.pluginName : (0, p.H3)(e.pluginName, n),
        l = {
          completionLinkLabel: N(
            (r === e.pluginName ? e.messages.completionLinkLabel : e.messages.microsoftCompletionLinkLabel) ??
              e.messages.completionLinkLabel,
            t,
          ),
          completionMessage: N(e.messages.completionMessage, t),
          label: N(e.messages.label, t),
          pluginId: (e.connectorResolved || "microsoft" !== n ? e.pluginId : e.microsoftPluginId) ?? e.pluginId ?? null,
          pluginName: r,
          prompt: (r === e.pluginName ? e.prompt : e.microsoftPrompt) ?? e.prompt,
        }
      function s(e, t, n) {
        var a
        return (
          (a = { appPluginName: l.pluginName, pluginId: l.pluginId, prompt: l.prompt, selectedTask: t }),
          {
            ...(0, I.ON)(e, t, n, a, {
              onUnavailable: () => n.onPluginUnavailable(t),
              onInstallCancelled: () => n.onPluginInstallCancelled(t),
              requiresModel: !(0, C.o)(t),
              start: async (a, i, o) => {
                ;((0, x.$J)(e, "allowed"),
                  (0, C.o)(t) ? await (0, C.p)(e, a, i, n, o) : await (0, I.rC)(e, a, n, o, () => (0, x.a7)(e)))
              },
            }),
            start: () => {},
          }
        )
      }
      return {
        ...l,
        getDeclinedRetryPrompt: (e) =>
          e.formatMessage({
            id: "electron.onboarding.conversationalOnboarding.appTaskDeclinedRetry",
            defaultMessage: "Got it. I won\u2019t use that app right now. Want to try another quick example?",
          }),
        option: { Icon: E, label: l.label },
        prepare: s,
        reset: j,
        retry: (e, t, n) => ((0, y.e_)(e, n.hostId), e.set(A.s7, null), e.set(A.M8, !1), j(e), s(e, t, n)),
        View: function (e) {
          let t,
            n,
            r = (0, i.c)(8),
            s = (0, o.gh)(A.Dx),
            c = (0, o.Ul)(x.hu),
            d = c?.permissionStatus === "not-requested" ? "pending" : (c?.permissionStatus ?? "pending")
          return (
            r[0] !== s ? ((t = () => s.set(A.uM, !0)), (r[0] = s), (r[1] = t)) : (t = r[1]),
            r[2] !== e.context.remotePlugins ||
            r[3] !== e.onChooseAnotherTask ||
            r[4] !== e.onRetryTask ||
            r[5] !== d ||
            r[6] !== t
              ? ((n = (0, a.jsx)(w, {
                  remotePlugins: e.context.remotePlugins,
                  permissionStatus: d,
                  definition: l,
                  onCompletionComplete: t,
                  onChooseAnotherTask: e.onChooseAnotherTask,
                  onRetryTask: e.onRetryTask,
                })),
                (r[2] = e.context.remotePlugins),
                (r[3] = e.onChooseAnotherTask),
                (r[4] = e.onRetryTask),
                (r[5] = d),
                (r[6] = t),
                (r[7] = n))
              : (n = r[7]),
            n
          )
        },
      }
    }
    function w(e) {
      let t,
        n,
        l,
        s = (0, i.c)(50),
        {
          remotePlugins: c,
          permissionStatus: u,
          definition: p,
          onCompletionComplete: g,
          onChooseAnotherTask: f,
          onRetryTask: b,
        } = e,
        x = (0, o.gh)(A.Dx),
        C = (0, o.Ul)(A.s7),
        k = (0, o.Ul)(A.M8),
        w = (0, o.Ul)(I.e8),
        N = (0, o.Ul)(O),
        E = (0, o._U)(y.gh, C?.conversationId ?? null)
      s[0] !== p || s[1] !== c
        ? ((t = c?.find((e) => e.pluginId === p.pluginId)?.plugin ?? null),
          (n = t?.displayName?.trim() || p.pluginName),
          (s[0] = p),
          (s[1] = c),
          (s[2] = t),
          (s[3] = n))
        : ((t = s[2]), (n = s[3]))
      let j = n
      if ("failed" === w.phase || k || E) {
        let e
        ;(s[4] !== b ? ((e = (0, a.jsx)(h.W_, { onRetry: b })), (s[4] = b), (s[5] = e)) : (e = s[5]), (l = e))
      } else
        switch (w.phase) {
          case "idle":
            l = null
            break
          case "installing": {
            let e
            ;(s[6] !== j
              ? ((e = null == j ? null : (0, a.jsx)(v, { appName: j })), (s[6] = j), (s[7] = e))
              : (e = s[7]),
              (l = e))
            break
          }
          case "checking-connection": {
            let e
            ;(s[8] !== j
              ? ((e = (0, a.jsx)(d.N, {
                  className: "text-lg leading-6",
                  children: (0, a.jsx)(r.A, {
                    id: "electron.onboarding.conversationalOnboarding.checkingAppConnection",
                    defaultMessage: "Checking {appName} connection",
                    values: { appName: j },
                  }),
                })),
                (s[8] = j),
                (s[9] = e))
              : (e = s[9]),
              (l = e))
            break
          }
          case "starting": {
            let e
            ;(s[10] !== j
              ? ((e = (0, a.jsx)(d.N, {
                  className: "text-lg leading-6",
                  children: (0, a.jsx)(r.A, {
                    id: "electron.onboarding.conversationalOnboarding.finishingAppConnection",
                    defaultMessage: "Finishing connection to {appName}\u2026",
                    values: { appName: j },
                  }),
                })),
                (s[10] = j),
                (s[11] = e))
              : (e = s[11]),
              (l = e))
            break
          }
          case "executing": {
            let e
            ;(s[12] !== t ||
            s[13] !== C ||
            s[14] !== p ||
            s[15] !== f ||
            s[16] !== g ||
            s[17] !== b ||
            s[18] !== w.app ||
            s[19] !== w.pluginName
              ? ((e =
                  null == C
                    ? (0, a.jsx)(d.N, {
                        className: "text-lg leading-6",
                        children: (0, a.jsx)(r.A, {
                          id: "electron.onboarding.conversationalOnboarding.executionThinking",
                          defaultMessage: "Thinking",
                        }),
                      })
                    : (0, a.jsx)(S, {
                        app: w.app,
                        appPlugin: t,
                        completionLinkLabel: p.completionLinkLabel,
                        completionMessage: p.completionMessage,
                        conversation: C,
                        pluginName: w.pluginName,
                        onCompletionComplete: g,
                        onChooseAnotherTask: f,
                        onRetryTask: b,
                      })),
                (s[12] = t),
                (s[13] = C),
                (s[14] = p),
                (s[15] = f),
                (s[16] = g),
                (s[17] = b),
                (s[18] = w.app),
                (s[19] = w.pluginName),
                (s[20] = e))
              : (e = s[20]),
              (l = e))
            break
          }
          case "needs-connection": {
            let e, t, n, i, o
            ;(s[21] !== x ? ((e = () => (0, I.uS)(x)), (s[21] = x), (s[22] = e)) : (e = s[22]),
              s[23] !== f || s[24] !== x
                ? ((t = () => {
                    ;((0, I.oU)(x, "cancelled"), f?.())
                  }),
                  (s[23] = f),
                  (s[24] = x),
                  (s[25] = t))
                : (t = s[25]),
              s[26] !== w.requestFailed || s[27] !== e || s[28] !== t
                ? ((n = { phase: "needs-connection", requestFailed: w.requestFailed, onConnect: e, onDismiss: t }),
                  (s[26] = w.requestFailed),
                  (s[27] = e),
                  (s[28] = t),
                  (s[29] = n))
                : (n = s[29]),
              s[30] !== x ? ((i = () => x.set(O, !0)), (s[30] = x), (s[31] = i)) : (i = s[31]),
              s[32] !== w.app || s[33] !== w.pluginName || s[34] !== u || s[35] !== N || s[36] !== n || s[37] !== i
                ? ((o = (0, a.jsx)(h.BZ, {
                    app: w.app,
                    connection: n,
                    permissionStatus: u,
                    pluginName: w.pluginName,
                    showRequest: N,
                    onIntroComplete: i,
                  })),
                  (s[32] = w.app),
                  (s[33] = w.pluginName),
                  (s[34] = u),
                  (s[35] = N),
                  (s[36] = n),
                  (s[37] = i),
                  (s[38] = o))
                : (o = s[38]),
              (l = o))
            break
          }
          case "connecting": {
            let e, t, n
            ;(s[39] !== x
              ? ((e = { phase: "connecting", onCancel: () => x.set(m.Tx, _) }), (s[39] = x), (s[40] = e))
              : (e = s[40]),
              s[41] !== x ? ((t = () => x.set(O, !0)), (s[41] = x), (s[42] = t)) : (t = s[42]),
              s[43] !== w.app || s[44] !== w.pluginName || s[45] !== u || s[46] !== N || s[47] !== e || s[48] !== t
                ? ((n = (0, a.jsx)(h.BZ, {
                    app: w.app,
                    connection: e,
                    permissionStatus: u,
                    pluginName: w.pluginName,
                    showRequest: N,
                    onIntroComplete: t,
                  })),
                  (s[43] = w.app),
                  (s[44] = w.pluginName),
                  (s[45] = u),
                  (s[46] = N),
                  (s[47] = e),
                  (s[48] = t),
                  (s[49] = n))
                : (n = s[49]),
              (l = n))
          }
        }
      return l
    }
    function _(e) {
      return (0, m.Fi)(e)
    }
    function S(e) {
      var t, n, r
      let s,
        c,
        d,
        u,
        p,
        m,
        h,
        v = (0, i.c)(29),
        {
          app: y,
          appPlugin: x,
          completionLinkLabel: A,
          completionMessage: I,
          conversation: C,
          pluginName: O,
          onCompletionComplete: k,
          onChooseAnotherTask: w,
          onRetryTask: _,
        } = e
      v[0] !== y || v[1] !== x || v[2] !== O
        ? ((t = y),
          (n = O),
          (r = x),
          (s = {
            appMetadata: null,
            branding: null,
            description: t.description,
            distributionChannel: null,
            id: t.id,
            installUrl: t.installUrl,
            isAccessible: !1,
            isEnabled: !0,
            labels: null,
            logoUrl: r?.logoPath ?? null,
            logoUrlDark: r?.logoDarkPath ?? null,
            iconAssets: null,
            iconDarkAssets: null,
            name: t.name,
            pluginDisplayNames: [n],
          }),
          (v[0] = y),
          (v[1] = x),
          (v[2] = O),
          (v[3] = s))
        : (s = v[3])
      let S = s,
        N = `/welcome/conversational-onboarding/${C.conversationId}`
      return (
        v[4] !== C.conversationId || v[5] !== C.hostId || v[6] !== N
          ? ((c = {
              conversationId: C.conversationId,
              hostId: C.hostId,
              pathname: N,
              projectContext: null,
              routeKind: "local-thread",
              routeTemplate: "/welcome/conversational-onboarding/:conversationId",
              search: "",
            }),
            (v[4] = C.conversationId),
            (v[5] = C.hostId),
            (v[6] = N),
            (v[7] = c))
          : (c = v[7]),
        v[8] !== C.conversationId || v[9] !== C.hostId
          ? ((d = (0, a.jsx)(l.$, { conversationId: C.conversationId, hostId: C.hostId })),
            (v[8] = C.conversationId),
            (v[9] = C.hostId),
            (v[10] = d))
          : (d = v[10]),
        v[11] !== C.conversationId
          ? ((u = (0, g.p)(C.conversationId, "main", C.conversationId)), (v[11] = C.conversationId), (v[12] = u))
          : (u = v[12]),
        v[13] !== S ||
        v[14] !== A ||
        v[15] !== I ||
        v[16] !== C ||
        v[17] !== w ||
        v[18] !== k ||
        v[19] !== _ ||
        v[20] !== O
          ? ((p = (0, a.jsx)(b.C, {
              appInfo: S,
              appPluginName: O,
              completionLinkLabel: A,
              completionMessage: I,
              conversation: C,
              onCompletionComplete: k,
              onChooseAnotherTask: w,
              onRetryTask: _,
            })),
            (v[13] = S),
            (v[14] = A),
            (v[15] = I),
            (v[16] = C),
            (v[17] = w),
            (v[18] = k),
            (v[19] = _),
            (v[20] = O),
            (v[21] = p))
          : (p = v[21]),
        v[22] !== u || v[23] !== p
          ? ((m = (0, a.jsx)(o.Ui, { scope: g.PR, value: u, children: p })), (v[22] = u), (v[23] = p), (v[24] = m))
          : (m = v[24]),
        v[25] !== c || v[26] !== d || v[27] !== m
          ? ((h = (0, a.jsxs)(f.R, { route: c, children: [d, m] })), (v[25] = c), (v[26] = d), (v[27] = m), (v[28] = h))
          : (h = v[28]),
        h
      )
    }
    function N(e, t) {
      return { id: e.id, defaultMessage: e.translations?.[u.X[t] ?? t] ?? e.defaultMessage, description: e.description }
    }
    function E(e) {
      let t,
        n,
        o = (0, i.c)(8),
        { appPlugin: r, className: l } = e,
        d = r?.plugin.name,
        u = r?.logoDarkPath,
        p = r?.logoPath
      return (
        o[0] !== l ? ((t = (0, a.jsx)(c.A, { className: l })), (o[0] = l), (o[1] = t)) : (t = o[1]),
        o[2] !== l || o[3] !== d || o[4] !== u || o[5] !== p || o[6] !== t
          ? ((n = (0, a.jsx)(s.R, { alt: "", className: l, knownAppId: d, logoDarkUrl: u, logoUrl: p, fallback: t })),
            (o[2] = l),
            (o[3] = d),
            (o[4] = u),
            (o[5] = p),
            (o[6] = t),
            (o[7] = n))
          : (n = o[7]),
        n
      )
    }
    function j(e) {
      ;((0, I.oU)(e), e.set(O, !1))
    }
  },
  Zg6g(e, t, n) {
    var a = n("alUj"),
      i = n("niyd"),
      o = n("ryri"),
      r = n("HgnK"),
      l = n("nucZ"),
      s = n("AApV"),
      c = n("VsZQ"),
      d = n("Uokk"),
      u = n("FvYa"),
      p = n("ygO2"),
      m = n("Ot7V"),
      g = n("HOLv"),
      f = n("S1hE"),
      h = n("V8uZ"),
      v = n("rN8n")
    let b = "__CONVERSATIONAL_ONBOARDING_LINK__"
    function y(e) {
      let t,
        n,
        o,
        r,
        l = (0, i.c)(12),
        { animate: s, output: u, onChooseAnotherTask: m, onRetryTask: g } = e,
        h = void 0 === s || s,
        v = (0, c.A)()
      return (
        l[0] !== v || l[1] !== u
          ? ((t =
              u ??
              v.formatMessage({
                id: "electron.onboarding.conversationalOnboarding.incompleteTask",
                defaultMessage: "ChatGPT couldn\u2019t complete that task",
              })),
            (l[0] = v),
            (l[1] = u),
            (l[2] = t))
          : (t = l[2]),
        l[3] !== h || l[4] !== t
          ? ((n = (0, a.jsx)(f.H, { animate: h, children: t })), (l[3] = h), (l[4] = t), (l[5] = n))
          : (n = l[5]),
        l[6] !== m || l[7] !== g
          ? ((o =
              null != g || null != m
                ? (0, a.jsxs)("div", {
                    className: "flex gap-3",
                    children: [
                      null == g
                        ? null
                        : (0, a.jsx)(p.$, {
                            color: "secondary",
                            size: "medium",
                            onClick: g,
                            children: (0, a.jsx)(d.A, {
                              id: "electron.onboarding.conversationalOnboarding.tryAgain",
                              defaultMessage: "Try again",
                            }),
                          }),
                      null == m
                        ? null
                        : (0, a.jsx)(p.$, {
                            color: "primary",
                            size: "medium",
                            onClick: m,
                            children: (0, a.jsx)(d.A, {
                              id: "electron.onboarding.conversationalOnboarding.chooseAnotherTask",
                              defaultMessage: "Choose another task",
                            }),
                          }),
                    ],
                  })
                : null),
            (l[6] = m),
            (l[7] = g),
            (l[8] = o))
          : (o = l[8]),
        l[9] !== n || l[10] !== o
          ? ((r = (0, a.jsxs)("div", { className: "flex flex-col items-start gap-4", children: [n, o] })),
            (l[9] = n),
            (l[10] = o),
            (l[11] = r))
          : (r = l[11]),
        r
      )
    }
    function x(e) {
      let t,
        n,
        d,
        y,
        x,
        A,
        I,
        C,
        O,
        k,
        w,
        _,
        S,
        N,
        E,
        j,
        M,
        T,
        P,
        R = (0, i.c)(63),
        {
          animate: D,
          appInfo: L,
          appPluginName: U,
          fallbackText: z,
          omitUnavailableLink: F,
          output: B,
          url: q,
          linkLabel: G,
          message: V,
          onCompletionComplete: W,
        } = e,
        K = void 0 !== F && F,
        Y = (0, c.A)()
      if (
        (R[0] !== B ? ((t = B?.trim() ? "yes" : "no"), (R[0] = B), (R[1] = t)) : (t = R[1]),
        R[2] !== Y || R[3] !== V || R[4] !== K || R[5] !== B || R[6] !== t || R[7] !== q)
      ) {
        let e = { hasText: t, link: b, ...(null == B ? {} : { text: B }) }
        ;((d = (n = K && null == q) ? (0, v.b)(Y, V, B) : (0, v.M)(Y, V, e)),
          (R[2] = Y),
          (R[3] = V),
          (R[4] = K),
          (R[5] = B),
          (R[6] = t),
          (R[7] = q),
          (R[8] = n),
          (R[9] = d))
      } else ((n = R[8]), (d = R[9]))
      let H = d
      R[10] !== z || R[11] !== B ? ((y = B?.trim() || z || ""), (R[10] = z), (R[11] = B), (R[12] = y)) : (y = R[12])
      let X = y
      R[13] !== X || R[14] !== H || R[15] !== n
        ? ((x = H || (n ? X : [X, b].filter(Boolean).join("\n"))), (R[13] = X), (R[14] = H), (R[15] = n), (R[16] = x))
        : (x = R[16])
      let Z = x
      if (R[17] !== Z) {
        let [e, t] = Z.split(b),
          n = void 0 === e ? "" : e,
          a = void 0 === t ? "" : t,
          i = n.lastIndexOf("\n"),
          o = a.indexOf("\n"),
          r = n
        ;((I = ""), (O = ""))
        let l = a
        ;((-1 !== i || -1 !== o) &&
          ((r = -1 === i ? "" : n.slice(0, i)),
          (I = n.slice(i + 1)),
          (O = -1 === o ? a : a.slice(0, o)),
          (l = -1 === o ? "" : a.slice(o + 1))),
          (A = r.trim()),
          (C = I.trim()),
          (k = O.trim()),
          (w = l.trim()),
          (R[17] = Z),
          (R[18] = A),
          (R[19] = I),
          (R[20] = C),
          (R[21] = O),
          (R[22] = k),
          (R[23] = w))
      } else ((A = R[18]), (I = R[19]), (C = R[20]), (O = R[21]), (k = R[22]), (w = R[23]))
      let Q = w,
        J = (0, r.I)(),
        $ = !(void 0 === D || D) || !0 === J,
        ee = (0, s.useRef)(!1)
      R[24] !== A || R[25] !== $
        ? ((_ = () => ($ ? "complete" : A.length > 0 ? "before-link" : "link")), (R[24] = A), (R[25] = $), (R[26] = _))
        : (_ = R[26])
      let [et, en] = (0, s.useState)(_),
        ea = $ ? "complete" : et
      R[27] !== W
        ? ((S = function () {
            ee.current || ((ee.current = !0), en("complete"), W?.())
          }),
          (R[27] = W),
          (R[28] = S))
        : (S = R[28])
      let ei = S
      if (!Z.includes(b)) {
        let e,
          t = !$
        return (
          R[29] !== ei || R[30] !== t || R[31] !== Z
            ? ((e = (0, a.jsx)(f.H, { animate: t, onComplete: ei, children: Z })),
              (R[29] = ei),
              (R[30] = t),
              (R[31] = Z),
              (R[32] = e))
            : (e = R[32]),
          e
        )
      }
      R[33] !== L || R[34] !== U || R[35] !== G || R[36] !== q
        ? ((N =
            null == q
              ? G
              : (0, a.jsxs)(p.$, {
                  className: "gap-1.5 font-medium hover:underline",
                  color: "ghostMuted",
                  size: "inline",
                  onClick: (e) => {
                    ;(0, m.PQ)({ event: e, href: q, initiator: "mcp_app_resource", openTarget: "external-browser" })
                  },
                  children: [
                    (0, a.jsx)(u.R, {
                      alt: "",
                      appInfo: L,
                      className: "object-contain",
                      size: 20,
                      fallback: (0, a.jsx)("span", {
                        className: "inline-flex items-center justify-center",
                        children: (0, a.jsx)(g.I, { "aria-hidden": !1, asset: o.m }),
                      }),
                      knownAppId: U,
                    }),
                    (0, a.jsx)("span", { className: "min-w-0 whitespace-normal", children: G }),
                  ],
                })),
          (R[33] = L),
          (R[34] = U),
          (R[35] = G),
          (R[36] = q),
          (R[37] = N))
        : (N = R[37])
      let eo = N
      return (
        R[38] !== ei || R[39] !== $
          ? ((E = $
              ? (e) => {
                  null != e && ei()
                }
              : void 0),
            (R[38] = ei),
            (R[39] = $),
            (R[40] = E))
          : (E = R[40]),
        R[41] !== A || R[42] !== ea
          ? ((j =
              A.length > 0
                ? (0, a.jsx)(f.H, { animate: "before-link" === ea, onComplete: () => en("link"), children: A })
                : null),
            (R[41] = A),
            (R[42] = ea),
            (R[43] = j))
          : (j = R[43]),
        R[44] !== Q.length ||
        R[45] !== ei ||
        R[46] !== eo ||
        R[47] !== I ||
        R[48] !== C ||
        R[49] !== O ||
        R[50] !== k ||
        R[51] !== ea ||
        R[52] !== q
          ? ((M =
              "before-link" !== ea
                ? (0, a.jsx)(l.P.p, {
                    animate: { opacity: 1 },
                    className: "flex items-center gap-1.5",
                    initial: "complete" !== ea && { opacity: 0 },
                    transition: { duration: 0.4, ease: h.Wu },
                    onAnimationComplete:
                      "link" === ea
                        ? () => {
                            Q.length > 0 ? en("after-link") : ei()
                          }
                        : void 0,
                    children:
                      null == q
                        ? (0, a.jsxs)("span", { children: [I, eo, O] })
                        : (0, a.jsxs)(a.Fragment, { children: ["" === C ? null : C, eo, "" === k ? null : k] }),
                  })
                : null),
            (R[44] = Q.length),
            (R[45] = ei),
            (R[46] = eo),
            (R[47] = I),
            (R[48] = C),
            (R[49] = O),
            (R[50] = k),
            (R[51] = ea),
            (R[52] = q),
            (R[53] = M))
          : (M = R[53]),
        R[54] !== Q || R[55] !== ei || R[56] !== ea
          ? ((T =
              Q.length > 0 && ("after-link" === ea || "complete" === ea)
                ? (0, a.jsx)(f.H, { animate: "after-link" === ea, onComplete: ei, children: Q })
                : null),
            (R[54] = Q),
            (R[55] = ei),
            (R[56] = ea),
            (R[57] = T))
          : (T = R[57]),
        R[58] !== E || R[59] !== j || R[60] !== M || R[61] !== T
          ? ((P = (0, a.jsxs)("div", { className: "flex flex-col gap-4", ref: E, children: [j, M, T] })),
            (R[58] = E),
            (R[59] = j),
            (R[60] = M),
            (R[61] = T),
            (R[62] = P))
          : (P = R[62]),
        P
      )
    }
    n.d(
      t,
      {},
      {
        Ag: x,
        TD: function (e) {
          let t,
            n,
            o = (0, i.c)(17),
            {
              appInfo: r,
              appPluginName: l,
              completion: s,
              linkLabel: d,
              message: u,
              onCompletionComplete: p,
              onChooseAnotherTask: m,
              onRetryTask: g,
            } = e,
            f = (0, c.A)()
          if ("not_completed" === s.outcome) {
            let e
            return (
              o[0] !== s.output || o[1] !== m || o[2] !== g
                ? ((e = (0, a.jsx)(y, { output: s.output, onChooseAnotherTask: m, onRetryTask: g })),
                  (o[0] = s.output),
                  (o[1] = m),
                  (o[2] = g),
                  (o[3] = e))
                : (e = o[3]),
              e
            )
          }
          let h = s.output,
            v = s.url
          return (
            o[4] !== r.name || o[5] !== l || o[6] !== f || o[7] !== d
              ? ((t = f.formatMessage(d, { appName: r.name, pluginName: l })),
                (o[4] = r.name),
                (o[5] = l),
                (o[6] = f),
                (o[7] = d),
                (o[8] = t))
              : (t = o[8]),
            o[9] !== r ||
            o[10] !== l ||
            o[11] !== s.output ||
            o[12] !== s.url ||
            o[13] !== u ||
            o[14] !== p ||
            o[15] !== t
              ? ((n = (0, a.jsx)(x, {
                  appInfo: r,
                  appPluginName: l,
                  output: h,
                  url: v,
                  linkLabel: t,
                  message: u,
                  onCompletionComplete: p,
                })),
                (o[9] = r),
                (o[10] = l),
                (o[11] = s.output),
                (o[12] = s.url),
                (o[13] = u),
                (o[14] = p),
                (o[15] = t),
                (o[16] = n))
              : (n = o[16]),
            n
          )
        },
        ZK: y,
      },
    )
  },
  cOfv(e, t, n) {
    var a = n("niyd"),
      i = n("fo2r"),
      o = n("AApV"),
      r = n("gchn"),
      l = n("WFVe"),
      s = n("DvNy")
    function c(e, t) {
      let { permissionStatus: n } = (0, r.h8)(e)
      return {
        isActive: () => (0, r.BK)(e, t),
        isSelected: () => (0, r.h8)(e).selectedTask === t,
        permissionStatus: "not-requested" === n ? "pending" : n,
        onAccessAllowed: () => (0, r.$J)(e, "allowed"),
        onExecutionStarted: () => (0, r.a7)(e),
      }
    }
    n.d(
      t,
      {},
      {
        V: c,
        w: function (e, t) {
          let n,
            r,
            d = (0, a.c)(5),
            u = (0, i.gh)(s.Dx)
          ;(d[0] !== t || d[1] !== u || d[2] !== e
            ? ((n = () => {
                null == (0, l.xx)(u) && t(u, c(u, e))
              }),
              (r = [u, e, t]),
              (d[0] = t),
              (d[1] = u),
              (d[2] = e),
              (d[3] = n),
              (d[4] = r))
            : ((n = d[3]), (r = d[4])),
            (0, o.useLayoutEffect)(n, r))
        },
      },
    )
  },
  CMJl(e, t, n) {
    var a = n("kjzf"),
      i = n("S9iZ"),
      o = n("fo2r"),
      r = n("ASxG"),
      l = n("Dgwo"),
      s = n("mnR8"),
      c = n("C4Sc"),
      d = n("B81s"),
      u = n("WFY2"),
      p = n("A5O4"),
      m = n("ser0"),
      g = n("gchn"),
      f = n("DvNy")
    let h = "structure.open_from_chat",
      v = (0, o.vP)(f.Dx, null)
    n.d(
      t,
      {},
      {
        e: v,
        r: async function (e, t, n, o, b) {
          ;(e.set(f.rK, !0), e.set(f.M8, !1), (0, g.a7)(e), (0, p.$z)(e, t.selectedTask))
          try {
            let u = (0, m.K)(e, {
                agentMode: o.agentMode,
                loadModelConfig: o.loadModelConfig,
                hostId: o.hostId,
                permissionProfileId: o.permissionProfileId,
                permissionsRequirements: o.permissionsRequirements,
                projectRoot: o.projectRoot,
                requiresCodexAppsReady: !1,
                serviceTier: o.serviceTier,
                shouldSendPermissionOverrides: o.shouldSendPermissionOverrides,
                ...t,
              }),
              [g, y] = await Promise.all([
                u,
                (async function (e, { app: t, conversation: n, context: o, signal: u }) {
                  let p = (0, l.V)(e, o.hostId),
                    m = [...d.ey, o.hostId, "toolsAndAuthOnly"],
                    g = [...m.slice(0, -1), "full"],
                    f = (e) =>
                      e?.data.find(
                        (e) =>
                          "structure-viewer" === e.name &&
                          e.pluginId === t.id &&
                          (0, s.hU)(e.tools).some((e) => e.name === h),
                      ),
                    v =
                      o.localPlugins?.some(({ plugin: e }) => e.id === t.id && e.installed && e.enabled) === !0 ||
                      o.remotePlugins?.some(
                        ({ plugin: e }) => e.plugin.id === t.id && e.plugin.installed && e.plugin.enabled,
                      ) === !0
                        ? [g, m]
                            .map((e) => {
                              let t = o.queryClient.getQueryState(e)
                              return t?.isInvalidated === !0 ? void 0 : t?.data
                            })
                            .find(f)
                        : void 0
                  if (null == v) {
                    let e,
                      t,
                      n = async (e = null) => {
                        let t = await p.listMcpServers(
                          { cursor: e, detail: "toolsAndAuthOnly", limit: 100 },
                          { priority: "interactive" },
                        )
                        return (
                          u.throwIfAborted(),
                          null == t.nextCursor
                            ? t
                            : { ...t, data: [...t.data, ...(await n(t.nextCursor)).data], nextCursor: null }
                        )
                      },
                      r = o.queryClient.getQueryCache().subscribe((n) => {
                        if ((0, a.MK)({ queryKey: g, exact: !0 }, n.query)) {
                          if (
                            "removed" === n.type ||
                            ("updated" === n.type &&
                              ("invalidate" === n.action.type ||
                                ("success" === n.action.type && !0 === n.action.manual)))
                          ) {
                            e = void 0
                            return
                          }
                          "updated" === n.type &&
                            "success" === n.action.type &&
                            ((e = o.queryClient.getQueryData(g)), t?.())
                        }
                      })
                    u.addEventListener("abort", r, { once: !0 })
                    try {
                      if ((u.throwIfAborted(), (v = await n()), null == f(v))) {
                        o.queryClient.setQueryData(m, v)
                        let a = new i.$(o.queryClient, { queryFn: () => n(), queryKey: m, retry: !1, staleTime: 1 / 0 })
                        v = await new Promise((n, i) => {
                          let r = AbortSignal.any([u, AbortSignal.timeout(1e4)]),
                            l = () =>
                              i(
                                new DOMException(
                                  "Protein structure viewer startup was cancelled or timed out",
                                  u.aborted ? "AbortError" : "TimeoutError",
                                ),
                              ),
                            s = () => {
                              let t,
                                a =
                                  ((t = o.queryClient.getQueryState(g)),
                                  t?.isInvalidated === !1 && t.data === e && null != f(t.data) ? t.data : void 0)
                              return null != a && (r.removeEventListener("abort", l), n(a), !0)
                            }
                          ;(r.addEventListener("abort", l, { once: !0 }), r.aborted)
                            ? l()
                            : ((t = s),
                              a.subscribe(({ data: e, error: t }) => {
                                s() ||
                                  (null != t
                                    ? (r.removeEventListener("abort", l), i(t))
                                    : null != e &&
                                      o.queryClient.getQueryState(m)?.isInvalidated !== !0 &&
                                      null != f(e) &&
                                      (r.removeEventListener("abort", l), n(e)))
                              }),
                              s() || a.refetch())
                        }).finally(() => a.destroy())
                      }
                    } finally {
                      ;(u.removeEventListener("abort", r), r())
                    }
                    o.queryClient.setQueryData(m, v)
                  }
                  ;(u.throwIfAborted(),
                    v !== o.queryClient.getQueryData(g) && o.queryClient.setQueryData(g, v, { updatedAt: 0 }))
                  let b = f(v),
                    y = null != b ? (0, s.hU)(b.tools).find((e) => e.name === h) : void 0,
                    x = r.Ikc({ visibility: r.YOg(r.k5n(["app", "model"])).optional() }).safeParse(y?._meta?.ui)
                  if (
                    null == b ||
                    y?.annotations?.readOnlyHint !== !0 ||
                    !0 === y.annotations.destructiveHint ||
                    !0 === y.annotations.openWorldHint ||
                    !x.success ||
                    x.data.visibility?.includes("app") !== !0
                  )
                    throw Error("Protein structure viewer is unavailable or unsafe")
                  let { conversationId: A } = await n
                  u.throwIfAborted()
                  let I = { exampleId: "gfp-1ema", openIntentId: crypto.randomUUID(), presentation: "inline" },
                    C = performance.now(),
                    O = await p.callMcpTool(
                      { arguments: I, server: b.name, threadId: A, tool: y.name },
                      { priority: "interactive" },
                    )
                  if ((u.throwIfAborted(), !0 === O.isError)) throw Error("Protein structure viewer returned an error")
                  return {
                    callId: crypto.randomUUID(),
                    completed: !0,
                    durationMs: performance.now() - C,
                    functionName: y.name,
                    invocation: { arguments: I, server: b.name, tool: y.name },
                    mcpAppResourceUri: void 0,
                    pluginId: b.pluginId,
                    result: (0, c.gv)(
                      { _meta: O._meta ?? null, content: O.content, structuredContent: O.structuredContent ?? null },
                      null,
                      void 0,
                    ),
                    source: null,
                    threadId: A,
                    type: "mcp-tool-call",
                  }
                })(e, { app: n, context: o, conversation: u, signal: b }),
              ])
            ;(b.throwIfAborted(),
              e.set(f.s7, g),
              e.set(v, { app: n, item: y }),
              e.set(f.uM, !0),
              (0, p.d_)(e, t.selectedTask))
          } catch (n) {
            if (b.aborted || (n instanceof DOMException && "AbortError" === n.name)) return
            ;(u.v.error("Failed to start protein structure onboarding task", {
              safe: { task: t.selectedTask },
              sensitive: { error: n },
            }),
              (0, p.dE)(e, t.selectedTask),
              (0, p.pL)(e, t.selectedTask),
              e.set(f.M8, !0))
          }
        },
      },
    )
  },
  CMd7(e, t, n) {
    var a = n("WFY2"),
      i = n("ser0"),
      o = n("DvNy")
    n.d(
      t,
      {},
      {
        Z: function (e, t, n) {
          let r = !1,
            l = e.watch((l) => {
              let s = l.get(o.s7),
                c = l.get(i.NX, s?.conversationId ?? null),
                d = n(l, c)
              null != d
                ? t.finish(d)
                : null != s &&
                  l.get(i.gh, s.conversationId) &&
                  !r &&
                  ((r = !0),
                  (0, i.OK)(e, s.conversationId, t.signal)
                    .then((a) => {
                      if (t.settled) return
                      let o = n(e, a)
                      null != o ? t.finish(o) : e.get(i.gh, s.conversationId) && t.finish({ status: "failed" })
                    })
                    .catch((e) => {
                      t.settled ||
                        t.signal.aborted ||
                        (a.v.error("Failed to confirm onboarding task completion", {
                          safe: {},
                          sensitive: { error: e },
                        }),
                        t.finish({ status: "failed" }))
                    })
                    .finally(() => {
                      r = !1
                    }))
            })
          return (t.settled && l(), l)
        },
      },
    )
  },
  Reo0(e, t, n) {
    var a = n("niyd"),
      i = n("fo2r"),
      o = n("meUz"),
      r = n("OiCI"),
      l = n("rO8L"),
      s = n("b5As"),
      c = n("SaEY"),
      d = n("C0re"),
      u = n("EEop"),
      p = n("ueue"),
      m = n("OWtl"),
      g = n("G5p6"),
      f = n("WFY2"),
      h = n("rvFo"),
      v = n("VDGE")
    async function b(e, { authMethod: t, hostId: n, plan: a, pluginId: i }) {
      let r = await e.queryClient.fetchQuery({
        ...e.query.getOptions(u.Pc, { hostId: n, marketplacePath: null, pluginName: i, remoteMarketplaceName: o.xiH }),
        staleTime: 0,
        retry: (e, t) =>
          e < 5 &&
          (t instanceof v.fk
            ? 401 === t.status
            : /\b(?:HTTP|status) 401\b/i.test(t.message) ||
              t.message.endsWith("chatgpt authentication required for remote plugin catalog")),
        retryDelay: 500,
      })
      if (r.summary.remotePluginId !== i && r.summary.name !== i)
        throw Error("Remote plugin detail did not match the requested plugin")
      if (null != (0, c.jX)(r.summary) || null != r.summary.disabledReason || !(0, s.sM)(r.summary.name, a)) return null
      if (r.apps.length > 1) throw Error("Remote plugin detail has invalid app metadata")
      return (0, s.Po)(r, t) ? { detail: r, plugin: (0, p.qA)(r), pluginId: i } : null
    }
    let y = (0, i.vU)(m.u, ({ authMethod: e, hostId: t, plan: n, pluginIds: a }, { get: i, scope: o }) => ({
      queryKey: [...(0, d.AE)(t, "conversational-onboarding-remote"), a, n, e, (0, g.I)(t) ? i(r.vh) : null],
      queryFn: async () =>
        (
          await Promise.all(
            Array.from(new Set(a)).map(async (a) => {
              try {
                return await b(o, { authMethod: e, hostId: t, plan: n, pluginId: a })
              } catch (e) {
                return (
                  f.v.error("Failed to load conversational onboarding remote plugin", {
                    safe: { pluginId: a },
                    sensitive: { error: e },
                  }),
                  null
                )
              }
            }),
          )
        ).filter((e) => null != e),
      staleTime: h.D.SIX_HOURS,
    }))
    n.d(
      t,
      {},
      {
        bC: b,
        hb: function (e) {
          let t,
            n,
            o,
            r = (0, a.c)(9),
            { authMethod: s, enabled: c, hostId: d, plan: u, pluginIds: p } = e
          r[0] !== d ? ((t = { hostId: d }), (r[0] = d), (r[1] = t)) : (t = r[1])
          let m = (0, l.J)(t)
          r[2] !== s || r[3] !== d || r[4] !== u || r[5] !== p
            ? ((n = { authMethod: s, hostId: d, plan: u, pluginIds: p }),
              (r[2] = s),
              (r[3] = d),
              (r[4] = u),
              (r[5] = p),
              (r[6] = n))
            : (n = r[6])
          let g = c && p.length > 0 && m
          return (r[7] !== g ? ((o = { enabled: g }), (r[7] = g), (r[8] = o)) : (o = r[8]), (0, i._U)(y, n, o))
        },
        k1: y,
      },
    )
  },
  gchn(e, t, n) {
    var a = n("kpIY"),
      i = n("Nwp9"),
      o = n("P8f7")
    let r = "electron:conversational-onboarding-workflow",
      l = {
        declinedTasks: [],
        phase: "role",
        selectedRole: null,
        selectedTask: null,
        permissionStatus: "not-requested",
      },
      s = (0, i.m3)(r, l)
    function c(e) {
      return e.get(s) ?? (0, a.TB)(r, l)
    }
    n.d(
      t,
      {},
      {
        $J: function (e, t) {
          let n = c(e)
          e.set(s, {
            ...n,
            permissionStatus: t,
            computerUseAccessGranted:
              ("computer_use" === n.selectedTask && "allowed" === t) || n.computerUseAccessGranted,
          })
        },
        BK: function (e, t) {
          let n = c(e)
          return "capabilities" !== n.phase && n.selectedTask === t
        },
        E4: function (e, t) {
          e.set(s, {
            declinedTasks: [],
            phase: "task",
            selectedRole: t,
            selectedTask: null,
            permissionStatus: "not-requested",
          })
        },
        JB: function (e, t) {
          let n = "csv_chart" !== t && "data_science_csv_chart" !== t
          e.set(s, {
            ...c(e),
            advancedCapabilitiesStatus: void 0,
            advancedCapabilitiesToSetup: void 0,
            advancedCapabilitiesVisitId: void 0,
            phase: n ? "permission" : "execution",
            selectedTask: t,
            permissionStatus: n ? "pending" : "not-requested",
          })
        },
        Ki: function (e, t) {
          let n = c(e)
          if ("execution" !== n.phase || null == n.selectedTask) return
          let a = n.advancedCapabilitiesToSetup ?? (0, o.R)(t)
          null != a &&
            e.set(s, {
              ...n,
              phase: "capabilities",
              advancedCapabilitiesToSetup: a,
              advancedCapabilitiesVisitId: crypto.randomUUID(),
              advancedCapabilitiesStatus: 0 === a.length ? "completed" : (n.advancedCapabilitiesStatus ?? "pending"),
            })
        },
        a7: function (e) {
          e.set(s, { ...c(e), phase: "execution" })
        },
        h8: c,
        hu: s,
        kq: function (e) {
          e.set(s, l)
        },
        yP: function (e, t) {
          let n = c(e)
          e.set(s, {
            ...n,
            declinedTasks: null == t ? n.declinedTasks : [...(n.declinedTasks ?? []), t],
            advancedCapabilitiesStatus: void 0,
            advancedCapabilitiesToSetup: void 0,
            advancedCapabilitiesVisitId: void 0,
            phase: "task",
            selectedTask: null,
            permissionStatus: "not-requested",
          })
        },
        zt: function (e) {
          let t = c(e)
          "capabilities" === t.phase && e.set(s, { ...t, advancedCapabilitiesStatus: "completed" })
        },
      },
    )
  },
  nCH5(e, t, n) {
    var a = n("TNWb"),
      i = n("GaA7"),
      o = n("TpZC"),
      r = n("IAYR")
    let l = `[${r.t4}="${r.bw}"]`,
      s = `[${r.Cd}]`,
      c = `[${r.Km}]`,
      d = `${l},${s},${c},${a.sC}`
    function u(e, t = !1) {
      if (e.hidden || "hidden" === window.getComputedStyle(e).visibility) return null
      let n = e.getBoundingClientRect()
      return n.width <= 0 || (!t && n.height <= 0) ? null : { height: n.height, width: n.width, x: n.left, y: n.top }
    }
    function p(e) {
      if ("attributes" === e.type) return !0
      for (let t of e.addedNodes) if (m(t)) return !0
      for (let t of e.removedNodes) if (m(t)) return !0
      return !1
    }
    function m(e) {
      return e instanceof HTMLElement && (e.matches(d) || null != e.querySelector(d))
    }
    n.d(
      t,
      {},
      {
        v: function (e) {
          let t = i.appServices?.remoteHostedPIP
          if (null == t || null == document.body) return { setCodexHomeAvailable() {}, stop() {} }
          let n = Number.isFinite(e) && e > 0 ? e : 1,
            m = null,
            g = !1,
            f = null,
            h = null,
            v = [],
            b = [],
            y = [],
            x = new ResizeObserver(k),
            A = new MutationObserver((e) => {
              e.some(p) && (w(), k())
            }),
            I = new MutationObserver(k)
          function C(e) {
            var n
            let a = JSON.stringify({
              anchors: (n = e).anchors,
              anchorRect: n.anchorRect,
              hostId: n.hostId,
              homeSurfaceWidth: n.homeSurfaceWidth,
              isCodexHomeAvailable: n.isCodexHomeAvailable,
              presentationScope: n.presentationScope,
            })
            if (a === h) return
            let i = f?.anchorRect != null && null != e.anchorRect,
              r = { ...e, animated: i }
            ;((f = r), (h = a), (0, o.r)(t?.setHostLayout(r)))
          }
          function O() {
            C({
              anchors: null,
              anchorRect: null,
              animated: !1,
              hostId: r.bw,
              homeSurfaceWidth: null,
              isCodexHomeAvailable: !1,
              interactionPassthroughRect: null,
              presentationScope: "thread",
            })
          }
          function k() {
            null == m &&
              (m = window.requestAnimationFrame(() => {
                ;((m = null),
                  (function () {
                    if ((0, a.zf)()) return O()
                    let e = null
                    for (let t of v) if (null != (e = u(t))) break
                    if (null == e) return O()
                    let t = []
                    for (let e of b) {
                      let n = u(e)
                      null != n && t.push(n)
                    }
                    let i = null
                    for (let e of y)
                      if (null != (i = u(e, !0))) {
                        i.width = e.offsetWidth * n
                        break
                      }
                    C(
                      (0, r.kL)({
                        homeSurfaceRect: i,
                        hostId: r.bw,
                        hostRect: e,
                        isCodexHomeAvailable: g,
                        obstacleRects: t,
                      }),
                    )
                  })())
              }))
          }
          function w() {
            ;(x.disconnect(), I.disconnect())
            let e = Array.from(document.querySelectorAll(d))
            for (let t of ((v = e.filter((e) => e.matches(l))),
            (b = e.filter((e) => e.matches(c))),
            (y = e.filter((e) => e.matches(s))),
            e))
              (x.observe(t), I.observe(t, { attributeFilter: ["class", "hidden", "style"], attributes: !0 }))
          }
          return (
            A.observe(document.body, {
              attributeFilter: [r.t4, r.Cd, r.Km],
              attributes: !0,
              childList: !0,
              subtree: !0,
            }),
            window.addEventListener("resize", k),
            document.addEventListener("scroll", k, !0),
            w(),
            k(),
            {
              setCodexHomeAvailable(e) {
                g !== e && ((g = e), k())
              },
              stop() {
                ;(null != m && window.cancelAnimationFrame(m),
                  x.disconnect(),
                  A.disconnect(),
                  I.disconnect(),
                  window.removeEventListener("resize", k),
                  document.removeEventListener("scroll", k, !0),
                  O())
              },
            }
          )
        },
      },
    )
  },
  IAYR(e, t, n) {
    let a = { height: 250, width: 250 },
      i = ["top-left", "top-right", "bottom-left", "bottom-right"]
    function o(e, t, n) {
      let a = t.reduce((t, n) => t + c(e.rect, n), 0)
      return 1e9 * (a > 0) + 1e4 * a + 1e6 * e.priority + (e.rect.left - n.left) ** 2 + (e.rect.top - n.top) ** 2
    }
    function r(e, t, n) {
      switch (e) {
        case "top-left":
          return { x: t.x + n.left, y: t.y + n.top }
        case "top-right":
          return { x: t.x + n.right, y: t.y + n.top }
        case "bottom-left":
          return { x: t.x + n.left, y: t.y + n.bottom }
        case "bottom-right":
          return { x: t.x + n.right, y: t.y + n.bottom }
      }
    }
    function l(e, t) {
      return s(
        d(e.left, 24, Math.max(24, t.width - e.width - 24)),
        d(e.top, 24, Math.max(24, t.height - e.height - 24)),
        e,
      )
    }
    function s(e, t, n) {
      return { bottom: t + n.height, height: n.height, left: e, right: e + n.width, top: t, width: n.width }
    }
    function c(e, t) {
      let n = Math.min(e.right, t.right) - Math.max(e.left, t.left),
        a = Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top)
      return n <= 0 || a <= 0 ? 0 : n * a
    }
    function d(e, t, n) {
      return Math.min(Math.max(e, t), n)
    }
    n.d(
      t,
      {},
      {
        Cd: "data-pip-home-surface",
        Km: "data-pip-obstacle",
        bw: "codex-main-thread",
        kL: function ({ homeSurfaceRect: e, hostId: t, hostRect: n, isCodexHomeAvailable: d, obstacleRects: u }) {
          var p, m
          let g,
            f,
            h = u.map((e) => {
              var t, a
              return (
                (t = n),
                (function ({ bottom: e, left: t, right: n, top: a }) {
                  return { bottom: e, height: e - a, left: t, right: n, top: a, width: n - t }
                })({
                  bottom: (a = e).y - t.y + a.height + 12,
                  left: a.x - t.x - 12,
                  right: a.x - t.x + a.width + 12,
                  top: a.y - t.y - 12,
                })
              )
            }),
            v =
              d && null != e ? ((p = n), (g = (m = e).x - p.x + m.width), (f = m.y - p.y), s(g - a.width, f, a)) : null
          return {
            anchorRect: n,
            anchors: i.map((e) =>
              (function (e, t, n, i) {
                if (null != i) return { alignment: e, point: r(e, t, i) }
                let d = l(
                    (function (e, t) {
                      switch (e) {
                        case "top-left":
                          return s(24, 24, a)
                        case "top-right":
                          return s(t.width - a.width - 24, 24, a)
                        case "bottom-left":
                          return s(24, t.height - a.height - 24, a)
                        case "bottom-right":
                          return s(t.width - a.width - 24, t.height - a.height - 24, a)
                      }
                    })(e, t),
                    t,
                  ),
                  u = d
                for (let a = 0; a < 6; a += 1) {
                  let a = (function (e, t) {
                    for (let n of t) if (c(e, n) > 0) return n
                    return null
                  })(u, n)
                  if (null == a) break
                  u = (function ({ alignment: e, hostRect: t, obstacle: n, obstacles: a, rect: i, sourceRect: r }) {
                    let c = (function (e, t, n) {
                        let a = s(t.left, n.bottom, t),
                          i = s(t.left, n.top - t.height, t),
                          o = s(n.right, t.top, t),
                          r = s(n.left - t.width, t.top, t)
                        switch (e) {
                          case "top-left":
                            return [
                              { priority: 0, rect: a },
                              { priority: 1, rect: o },
                              { priority: 2, rect: r },
                              { priority: 3, rect: i },
                            ]
                          case "top-right":
                            return [
                              { priority: 0, rect: a },
                              { priority: 1, rect: r },
                              { priority: 2, rect: o },
                              { priority: 3, rect: i },
                            ]
                          case "bottom-left":
                            return [
                              { priority: 0, rect: i },
                              { priority: 1, rect: o },
                              { priority: 2, rect: r },
                              { priority: 3, rect: a },
                            ]
                          case "bottom-right":
                            return [
                              { priority: 0, rect: i },
                              { priority: 1, rect: r },
                              { priority: 2, rect: o },
                              { priority: 3, rect: a },
                            ]
                        }
                      })(e, i, n).map((e) => ({ priority: e.priority, rect: l(e.rect, t) })),
                      d = c[0],
                      u = null == d ? 1 / 0 : o(d, a, r)
                    for (let e of c.slice(1)) {
                      let t = o(e, a, r)
                      t < u && ((d = e), (u = t))
                    }
                    return d?.rect ?? i
                  })({ alignment: e, hostRect: t, obstacle: a, obstacles: n, rect: u, sourceRect: d })
                }
                return { alignment: e, point: r(e, t, u) }
              })(e, n, h, "top-right" === e ? v : null),
            ),
            animated: !1,
            hostId: t,
            homeSurfaceWidth: e?.width ?? null,
            isCodexHomeAvailable: d,
            interactionPassthroughRect: null,
            presentationScope: "thread",
          }
        },
        t4: "data-pip-anchor-host",
      },
    )
  },
  H6Ep(e, t, n) {
    let a = (0, n("xvF4").a)({
      name: "bar-chart-light-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        visualBounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 2.25, y: 2.25, width: 19.5, height: 19.5 },
        center: { x: 12, y: 12 },
        insets: { top: 2.25, right: 2.25, bottom: 2.25, left: 2.25 },
        anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M13.5 2.25c1.2375 0 2.25 1.0125 2.25 2.25v2.23125h3.75c1.2375 0 2.25 0.99375 2.25 2.25v9.99375c0 1.51875-1.2375 2.75625-2.75625 2.75625h-3.80625c-0.075 0-0.13125 0.01875-0.1875 0.01875-0.075 0-0.13125-0.01875-0.1875-0.01875h-5.625c-0.075 0-0.13125 0.01875-0.1875 0.01875-0.075 0-0.13125-0.01875-0.1875-0.01875h-3.80625c-1.51875 0-2.75625-1.2375-2.75625-2.75625v-5.49375c0-1.25625 1.0125-2.25 2.25-2.25h3.75v-6.73125c0-1.2375 1.0125-2.25 2.25-2.25h3zM15.75 20.23125h3.24375c0.69375 0 1.25625-0.5625 1.25625-1.25625v-9.99375c0-0.4125-0.3375-0.75-0.75-0.75h-3.75v12zM10.5 3.75c-0.4125 0-0.75 0.3375-0.75 0.75v15.73125h4.5v-15.73125c0-0.4125-0.3375-0.75-0.75-0.75h-3zM4.5 12.73125c-0.4125 0-0.75 0.3375-0.75 0.75v5.49375c0 0.69375 0.5625 1.25625 1.25625 1.25625h3.24375v-7.5h-3.75z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { w: a })
  },
  pQlJ(e, t, n) {
    n.d(
      t,
      {},
      {
        A: function (e, t) {
          if (!e) throw Error("Invariant failed")
        },
      },
    )
  },
}
//# sourceMappingURL=796088.c5edbf08bf.js.map
