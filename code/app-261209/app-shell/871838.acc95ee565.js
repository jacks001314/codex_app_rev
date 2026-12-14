export const __rspack_esm_ids = [871838]
export const __webpack_modules__ = {
  SgPg(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      i = n("JIuM"),
      o = n("LhhH"),
      l = n("ISnp")
    n.d(
      t,
      {},
      {
        T: function (e) {
          let t,
            n = (0, a.c)(10),
            {
              avatarUrl: s,
              colorKey: c,
              fadeIn: d,
              initialsAppearance: u,
              loading: p,
              loadingFallback: f,
              muted: h,
              name: g,
              size: m,
            } = e,
            y = void 0 === m ? "md" : m,
            { isProfileVisible: v } = (0, l.D)(),
            { src: x, isError: _ } = (0, i._w)(v ? s : null),
            w = v && (p || (null != s && null == x && !_)) ? f : void 0
          return (
            n[0] !== c ||
            n[1] !== d ||
            n[2] !== u ||
            n[3] !== f ||
            n[4] !== h ||
            n[5] !== g ||
            n[6] !== y ||
            n[7] !== x ||
            n[8] !== w
              ? ((t = (0, r.jsx)(o.e, {
                  alt: "",
                  colorKey: c,
                  fadeIn: d,
                  initialsAppearance: u,
                  fallback: w,
                  loadingFallback: f,
                  muted: h,
                  name: g,
                  size: y,
                  src: x,
                })),
                (n[0] = c),
                (n[1] = d),
                (n[2] = u),
                (n[3] = f),
                (n[4] = h),
                (n[5] = g),
                (n[6] = y),
                (n[7] = x),
                (n[8] = w),
                (n[9] = t))
              : (t = n[9]),
            t
          )
        },
      },
    )
  },
  JN0s(e, t, n) {
    n.d(t, { F: () => Z })
    var r = n("alUj"),
      a = n("niyd"),
      i = n("AApV"),
      o = n("JEaY"),
      l = n("qd1w"),
      s = n("MX4S"),
      c = n("JIN0"),
      d = n("hxxl"),
      u = n("oo8q"),
      p = n("PnVQ"),
      f = n("duD4"),
      h = n("kUVq"),
      g = Object.defineProperty,
      m = (e, t) => g(e, "name", { value: t, configurable: !0 })
    function y(e, t) {
      return i.useReducer((e, n) => t[e][n] ?? e, e)
    }
    m(y, "useStateMachine")
    var v = "ScrollArea",
      [x, _] = (0, s.A)(v),
      [w, b] = x(v),
      k = i.forwardRef(
        m(function (e, t) {
          let { __scopeScrollArea: n, type: a = "hover", dir: l, scrollHideDelay: s = 600, ...d } = e,
            [p, f] = i.useState(null),
            [h, g] = i.useState(null),
            [m, y] = i.useState(null),
            [v, x] = i.useState(null),
            [_, b] = i.useState(null),
            [k, S] = i.useState(0),
            [C, I] = i.useState(0),
            [A, E] = i.useState(!1),
            [T, R] = i.useState(!1),
            j = (0, c.s)(t, f),
            M = (0, u.useDirection)(l)
          return (0, r.jsx)(w, {
            scope: n,
            type: a,
            dir: M,
            scrollHideDelay: s,
            scrollArea: p,
            viewport: h,
            onViewportChange: g,
            content: m,
            onContentChange: y,
            scrollbarX: v,
            onScrollbarXChange: x,
            scrollbarXEnabled: A,
            onScrollbarXEnabledChange: E,
            scrollbarY: _,
            onScrollbarYChange: b,
            scrollbarYEnabled: T,
            onScrollbarYEnabledChange: R,
            onCornerWidthChange: S,
            onCornerHeightChange: I,
            children: (0, r.jsx)(o.sG.div, {
              dir: M,
              ...d,
              ref: j,
              style: {
                position: "relative",
                "--radix-scroll-area-corner-width": k + "px",
                "--radix-scroll-area-corner-height": C + "px",
                ...e.style,
              },
            }),
          })
        }, "ScrollArea"),
      ),
      S = i.forwardRef(
        m(function (e, t) {
          let { __scopeScrollArea: n, children: a, nonce: l, ...s } = e,
            d = b("ScrollAreaViewport", n),
            u = i.useRef(null),
            p = (0, c.s)(t, u, d.onViewportChange)
          return (0, r.jsxs)(r.Fragment, {
            children: [
              (0, r.jsx)(C, { nonce: l }),
              (0, r.jsx)(o.sG.div, {
                "data-radix-scroll-area-viewport": "",
                ...s,
                ref: p,
                style: {
                  overflowX: d.scrollbarXEnabled ? "scroll" : "hidden",
                  overflowY: d.scrollbarYEnabled ? "scroll" : "hidden",
                  ...e.style,
                },
                children: (0, r.jsx)("div", {
                  ref: d.onContentChange,
                  style: { minWidth: "100%", display: "table" },
                  children: a,
                }),
              }),
            ],
          })
        }, "ScrollAreaViewport"),
      ),
      C = i.memo(
        m(function ({ nonce: e }) {
          return (0, r.jsx)("style", {
            dangerouslySetInnerHTML: {
              __html:
                "[data-radix-scroll-area-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-scroll-area-viewport]::-webkit-scrollbar{display:none}",
            },
            nonce: e,
          })
        }, "ScrollAreaViewportStyle"),
        (e, t) => e.nonce === t.nonce,
      ),
      I = "ScrollAreaScrollbar",
      A = i.forwardRef(
        m(function (e, t) {
          let { forceMount: n, ...a } = e,
            o = b(I, e.__scopeScrollArea),
            { onScrollbarXEnabledChange: l, onScrollbarYEnabledChange: s } = o,
            c = "horizontal" === e.orientation
          return (
            i.useEffect(
              () => (
                c ? l(!0) : s(!0),
                () => {
                  c ? l(!1) : s(!1)
                }
              ),
              [c, l, s],
            ),
            "hover" === o.type
              ? (0, r.jsx)(E, { ...a, ref: t, forceMount: n })
              : "scroll" === o.type
                ? (0, r.jsx)(T, { ...a, ref: t, forceMount: n })
                : "auto" === o.type
                  ? (0, r.jsx)(R, { ...a, ref: t, forceMount: n })
                  : "always" === o.type
                    ? (0, r.jsx)(j, { ...a, ref: t, "data-state": "visible" })
                    : null
          )
        }, "ScrollAreaScrollbar"),
      ),
      E = i.forwardRef(
        m(function (e, t) {
          let { forceMount: n, ...a } = e,
            o = b(I, e.__scopeScrollArea),
            [s, c] = i.useState(!1)
          return (
            i.useEffect(() => {
              let e = o.scrollArea,
                t = 0
              if (e) {
                let n = m(() => {
                    ;(window.clearTimeout(t), c(!0))
                  }, "handlePointerEnter"),
                  r = m(() => {
                    t = window.setTimeout(() => c(!1), o.scrollHideDelay)
                  }, "handlePointerLeave")
                return (
                  e.addEventListener("pointerenter", n),
                  e.addEventListener("pointerleave", r),
                  () => {
                    ;(window.clearTimeout(t),
                      e.removeEventListener("pointerenter", n),
                      e.removeEventListener("pointerleave", r))
                  }
                )
              }
            }, [o.scrollArea, o.scrollHideDelay]),
            (0, r.jsx)(l.C, {
              present: n || s,
              children: (0, r.jsx)(R, { "data-state": s ? "visible" : "hidden", ...a, ref: t }),
            })
          )
        }, "ScrollAreaScrollbarHover"),
      ),
      T = i.forwardRef(
        m(function (e, t) {
          let { forceMount: n, ...a } = e,
            o = b(I, e.__scopeScrollArea),
            s = "horizontal" === e.orientation,
            c = V(() => u("SCROLL_END"), 100),
            [d, u] = y("hidden", {
              hidden: { SCROLL: "scrolling" },
              scrolling: { SCROLL_END: "idle", POINTER_ENTER: "interacting" },
              interacting: { SCROLL: "interacting", POINTER_LEAVE: "idle" },
              idle: { HIDE: "hidden", SCROLL: "scrolling", POINTER_ENTER: "interacting" },
            })
          return (
            i.useEffect(() => {
              if ("idle" === d) {
                let e = window.setTimeout(() => u("HIDE"), o.scrollHideDelay)
                return () => window.clearTimeout(e)
              }
            }, [d, o.scrollHideDelay, u]),
            i.useEffect(() => {
              let e = o.viewport,
                t = s ? "scrollLeft" : "scrollTop"
              if (e) {
                let n = e[t],
                  r = m(() => {
                    let r = e[t]
                    ;(n !== r && (u("SCROLL"), c()), (n = r))
                  }, "handleScroll")
                return (e.addEventListener("scroll", r), () => e.removeEventListener("scroll", r))
              }
            }, [o.viewport, s, u, c]),
            (0, r.jsx)(l.C, {
              present: n || "hidden" !== d,
              children: (0, r.jsx)(j, {
                "data-state": "hidden" === d ? "hidden" : "visible",
                ...a,
                ref: t,
                onPointerEnter: (0, h.mK)(e.onPointerEnter, () => u("POINTER_ENTER")),
                onPointerLeave: (0, h.mK)(e.onPointerLeave, () => u("POINTER_LEAVE")),
              }),
            })
          )
        }, "ScrollAreaScrollbarScroll"),
      ),
      R = i.forwardRef(
        m(function (e, t) {
          let n = b(I, e.__scopeScrollArea),
            { forceMount: a, ...o } = e,
            [s, c] = i.useState(!1),
            d = "horizontal" === e.orientation,
            u = V(() => {
              if (n.viewport) {
                let e = n.viewport.offsetWidth < n.viewport.scrollWidth,
                  t = n.viewport.offsetHeight < n.viewport.scrollHeight
                c(d ? e : t)
              }
            }, 10)
          return (
            Y(n.viewport, u),
            Y(n.content, u),
            (0, r.jsx)(l.C, {
              present: a || s,
              children: (0, r.jsx)(j, { "data-state": s ? "visible" : "hidden", ...o, ref: t }),
            })
          )
        }, "ScrollAreaScrollbarAuto"),
      ),
      j = i.forwardRef(
        m(function (e, t) {
          let { orientation: n = "vertical", ...a } = e,
            o = b(I, e.__scopeScrollArea),
            l = i.useRef(null),
            s = i.useRef(0),
            [c, d] = i.useState({ content: 0, viewport: 0, scrollbar: { size: 0, paddingStart: 0, paddingEnd: 0 } }),
            u = H(c.viewport, c.content),
            p = {
              ...a,
              sizes: c,
              onSizesChange: d,
              hasThumb: !!(u > 0 && u < 1),
              onThumbChange: m((e) => (l.current = e), "onThumbChange"),
              onThumbPointerUp: m(() => (s.current = 0), "onThumbPointerUp"),
              onThumbPointerDown: m((e) => (s.current = e), "onThumbPointerDown"),
            }
          function f(e, t) {
            return K(e, s.current, c, t)
          }
          return (m(f, "getScrollPosition"), "horizontal" === n)
            ? (0, r.jsx)(M, {
                ...p,
                ref: t,
                onThumbPositionChange: () => {
                  if (o.viewport && l.current) {
                    let e = B(o.viewport.scrollLeft, c, o.dir)
                    l.current.style.transform = `translate3d(${e}px, 0, 0)`
                  }
                },
                onWheelScroll: (e) => {
                  o.viewport && (o.viewport.scrollLeft = e)
                },
                onDragScroll: (e) => {
                  o.viewport && (o.viewport.scrollLeft = f(e, o.dir))
                },
              })
            : "vertical" === n
              ? (0, r.jsx)(D, {
                  ...p,
                  ref: t,
                  onThumbPositionChange: () => {
                    if (o.viewport && l.current) {
                      let e = B(o.viewport.scrollTop, c)
                      l.current.style.transform = `translate3d(0, ${e}px, 0)`
                    }
                  },
                  onWheelScroll: (e) => {
                    o.viewport && (o.viewport.scrollTop = e)
                  },
                  onDragScroll: (e) => {
                    o.viewport && (o.viewport.scrollTop = f(e))
                  },
                })
              : null
        }, "ScrollAreaScrollbarVisible"),
      ),
      M = i.forwardRef(
        m(function (e, t) {
          let { sizes: n, onSizesChange: a, ...o } = e,
            l = b(I, e.__scopeScrollArea),
            [s, d] = i.useState(),
            u = i.useRef(null),
            p = (0, c.s)(t, u, l.onScrollbarXChange)
          return (
            i.useEffect(() => {
              u.current && d(getComputedStyle(u.current))
            }, [u]),
            (0, r.jsx)(L, {
              "data-orientation": "horizontal",
              ...o,
              ref: p,
              sizes: n,
              style: {
                bottom: 0,
                left: "rtl" === l.dir ? "var(--radix-scroll-area-corner-width)" : 0,
                right: "ltr" === l.dir ? "var(--radix-scroll-area-corner-width)" : 0,
                "--radix-scroll-area-thumb-width": W(n) + "px",
                ...e.style,
              },
              onThumbPointerDown: (t) => e.onThumbPointerDown(t.x),
              onDragScroll: (t) => e.onDragScroll(t.x),
              onWheelScroll: (t, n) => {
                if (l.viewport) {
                  let r = l.viewport.scrollLeft + t.deltaX
                  ;(e.onWheelScroll(r), G(r, n) && t.preventDefault())
                }
              },
              onResize: () => {
                u.current &&
                  l.viewport &&
                  s &&
                  a({
                    content: l.viewport.scrollWidth,
                    viewport: l.viewport.offsetWidth,
                    scrollbar: {
                      size: u.current.clientWidth,
                      paddingStart: z(s.paddingLeft),
                      paddingEnd: z(s.paddingRight),
                    },
                  })
              },
            })
          )
        }, "ScrollAreaScrollbarX"),
      ),
      D = i.forwardRef(
        m(function (e, t) {
          let { sizes: n, onSizesChange: a, ...o } = e,
            l = b(I, e.__scopeScrollArea),
            [s, d] = i.useState(),
            u = i.useRef(null),
            p = (0, c.s)(t, u, l.onScrollbarYChange)
          return (
            i.useEffect(() => {
              u.current && d(getComputedStyle(u.current))
            }, [u]),
            (0, r.jsx)(L, {
              "data-orientation": "vertical",
              ...o,
              ref: p,
              sizes: n,
              style: {
                top: 0,
                right: "ltr" === l.dir ? 0 : void 0,
                left: "rtl" === l.dir ? 0 : void 0,
                bottom: "var(--radix-scroll-area-corner-height)",
                "--radix-scroll-area-thumb-height": W(n) + "px",
                ...e.style,
              },
              onThumbPointerDown: (t) => e.onThumbPointerDown(t.y),
              onDragScroll: (t) => e.onDragScroll(t.y),
              onWheelScroll: (t, n) => {
                if (l.viewport) {
                  let r = l.viewport.scrollTop + t.deltaY
                  ;(e.onWheelScroll(r), G(r, n) && t.preventDefault())
                }
              },
              onResize: () => {
                u.current &&
                  l.viewport &&
                  s &&
                  a({
                    content: l.viewport.scrollHeight,
                    viewport: l.viewport.offsetHeight,
                    scrollbar: {
                      size: u.current.clientHeight,
                      paddingStart: z(s.paddingTop),
                      paddingEnd: z(s.paddingBottom),
                    },
                  })
              },
            })
          )
        }, "ScrollAreaScrollbarY"),
      ),
      [P, q] = x(I),
      L = i.forwardRef(
        m(function (e, t) {
          let {
              __scopeScrollArea: n,
              sizes: a,
              hasThumb: l,
              onThumbChange: s,
              onThumbPointerUp: u,
              onThumbPointerDown: p,
              onThumbPositionChange: f,
              onDragScroll: g,
              onWheelScroll: y,
              onResize: v,
              ...x
            } = e,
            _ = b(I, n),
            [w, k] = i.useState(null),
            S = (0, c.s)(t, k),
            C = i.useRef(null),
            A = i.useRef(""),
            E = _.viewport,
            T = a.content - a.viewport,
            R = (0, d.c)(y),
            j = (0, d.c)(f),
            M = V(v, 10)
          function D(e) {
            C.current &&
              g({
                x: ((e.clientX - C.current.left) * w.offsetWidth) / C.current.width,
                y: ((e.clientY - C.current.top) * w.offsetHeight) / C.current.height,
              })
          }
          return (
            m(D, "handleDragScroll"),
            i.useEffect(() => {
              let e = m((e) => {
                let t = e.target
                w?.contains(t) && R(e, T)
              }, "handleWheel")
              return (
                document.addEventListener("wheel", e, { passive: !1 }),
                () => document.removeEventListener("wheel", e, { passive: !1 })
              )
            }, [E, w, T, R]),
            i.useEffect(j, [a, j]),
            Y(w, M),
            Y(_.content, M),
            (0, r.jsx)(P, {
              scope: n,
              scrollbar: w,
              hasThumb: l,
              onThumbChange: (0, d.c)(s),
              onThumbPointerUp: (0, d.c)(u),
              onThumbPositionChange: j,
              onThumbPointerDown: (0, d.c)(p),
              children: (0, r.jsx)(o.sG.div, {
                ...x,
                ref: S,
                style: { position: "absolute", ...x.style },
                onPointerDown: (0, h.mK)(e.onPointerDown, (e) => {
                  0 === e.button &&
                    (e.target.setPointerCapture(e.pointerId),
                    (C.current = w.getBoundingClientRect()),
                    (A.current = document.body.style.webkitUserSelect),
                    (document.body.style.webkitUserSelect = "none"),
                    _.viewport && (_.viewport.style.scrollBehavior = "auto"),
                    D(e))
                }),
                onPointerMove: (0, h.mK)(e.onPointerMove, D),
                onPointerUp: (0, h.mK)(e.onPointerUp, (e) => {
                  let t = e.target
                  ;(t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId),
                    (document.body.style.webkitUserSelect = A.current),
                    _.viewport && (_.viewport.style.scrollBehavior = ""),
                    (C.current = null))
                }),
              }),
            })
          )
        }, "ScrollAreaScrollbarImpl"),
      ),
      N = "ScrollAreaThumb",
      U = i.forwardRef(
        m(function (e, t) {
          let { forceMount: n, ...a } = e,
            i = q(N, e.__scopeScrollArea)
          return (0, r.jsx)(l.C, { present: n || i.hasThumb, children: (0, r.jsx)(O, { ref: t, ...a }) })
        }, "ScrollAreaThumb"),
      ),
      O = i.forwardRef(
        m(function (e, t) {
          let { __scopeScrollArea: n, style: a, ...l } = e,
            s = b(N, n),
            d = q(N, n),
            { onThumbPositionChange: u } = d,
            p = (0, c.s)(t, d.onThumbChange),
            f = i.useRef(void 0),
            g = V(() => {
              f.current && (f.current(), (f.current = void 0))
            }, 100)
          return (
            i.useEffect(() => {
              let e = s.viewport
              if (e) {
                let t = m(() => {
                  ;(g(), f.current || ((f.current = $(e, u)), u()))
                }, "handleScroll")
                return (
                  u(),
                  e.addEventListener("scroll", t),
                  () => {
                    ;(e.removeEventListener("scroll", t), f.current?.(), (f.current = void 0))
                  }
                )
              }
            }, [s.viewport, g, u]),
            (0, r.jsx)(o.sG.div, {
              "data-state": d.hasThumb ? "visible" : "hidden",
              ...l,
              ref: p,
              style: {
                width: "var(--radix-scroll-area-thumb-width)",
                height: "var(--radix-scroll-area-thumb-height)",
                ...a,
              },
              onPointerDownCapture: (0, h.mK)(e.onPointerDownCapture, (e) => {
                let t = e.target.getBoundingClientRect(),
                  n = d.scrollbar,
                  r = n.getBoundingClientRect(),
                  a = ((e.clientX - t.left) * n.offsetWidth) / r.width,
                  i = ((e.clientY - t.top) * n.offsetHeight) / r.height
                d.onThumbPointerDown({ x: a, y: i })
              }),
              onPointerUp: (0, h.mK)(e.onPointerUp, d.onThumbPointerUp),
            })
          )
        }, "ScrollAreaThumbImpl"),
      )
    function z(e) {
      return e ? parseInt(e, 10) : 0
    }
    function H(e, t) {
      let n = e / t
      return isNaN(n) ? 0 : n
    }
    function W(e) {
      let t = H(e.viewport, e.content),
        n = e.scrollbar.paddingStart + e.scrollbar.paddingEnd
      return Math.max((e.scrollbar.size - n) * t, 18)
    }
    function K(e, t, n, r = "ltr") {
      let a = W(n),
        i = t || a / 2,
        o = n.scrollbar.paddingStart + i,
        l = n.scrollbar.size - n.scrollbar.paddingEnd - (a - i),
        s = n.content - n.viewport
      return F([o, l], "ltr" === r ? [0, s] : [-1 * s, 0])(e)
    }
    function B(e, t, n = "ltr") {
      let r = W(t),
        a = t.scrollbar.paddingStart + t.scrollbar.paddingEnd,
        i = t.scrollbar.size - a,
        o = t.content - t.viewport,
        l = (0, f.q)(e, "ltr" === n ? [0, o] : [-1 * o, 0])
      return F([0, o], [0, i - r])(l)
    }
    function F(e, t) {
      return (n) => {
        if (e[0] === e[1] || t[0] === t[1]) return t[0]
        let r = (t[1] - t[0]) / (e[1] - e[0])
        return t[0] + r * (n - e[0])
      }
    }
    function G(e, t) {
      return e > 0 && e < t
    }
    ;(m(z, "toInt"),
      m(H, "getThumbRatio"),
      m(W, "getThumbSize"),
      m(K, "getScrollPositionFromPointer"),
      m(B, "getThumbOffsetFromScroll"),
      m(F, "linearScale"),
      m(G, "isScrollingWithinScrollbarBounds"))
    var $ = m((e, t = () => {}) => {
      let n = { left: e.scrollLeft, top: e.scrollTop },
        r = 0
      return (
        m(function a() {
          let i = { left: e.scrollLeft, top: e.scrollTop },
            o = n.left !== i.left,
            l = n.top !== i.top
          ;((o || l) && t(), (n = i), (r = window.requestAnimationFrame(a)))
        }, "loop")(),
        () => window.cancelAnimationFrame(r)
      )
    }, "addUnlinkedScrollListener")
    function V(e, t) {
      let n = (0, d.c)(e),
        r = i.useRef(0)
      return (
        i.useEffect(() => () => window.clearTimeout(r.current), []),
        i.useCallback(() => {
          ;(window.clearTimeout(r.current), (r.current = window.setTimeout(n, t)))
        }, [n, t])
      )
    }
    function Y(e, t) {
      let n = (0, d.c)(t)
      ;(0, p.N)(() => {
        let t = 0
        if (e) {
          let r = new ResizeObserver(() => {
            ;(cancelAnimationFrame(t), (t = window.requestAnimationFrame(n)))
          })
          return (
            r.observe(e),
            () => {
              ;(window.cancelAnimationFrame(t), r.unobserve(e))
            }
          )
        }
      }, [e, n])
    }
    ;(m(V, "useDebounceCallback"), m(Y, "useResizeObserver"))
    var Q = n("on57")
    function Z(e) {
      let t,
        n,
        i,
        o,
        l,
        s,
        c,
        d = (0, a.c)(13)
      return (
        d[0] !== e
          ? (({ className: n, children: t, ...i } = e), (d[0] = e), (d[1] = t), (d[2] = n), (d[3] = i))
          : ((t = d[1]), (n = d[2]), (i = d[3])),
        d[4] !== n ? ((o = (0, Q.A)("relative min-h-0 overflow-hidden", n)), (d[4] = n), (d[5] = o)) : (o = d[5]),
        d[6] !== t || d[7] !== i
          ? ((l = (0, r.jsx)(S, { className: "size-full overscroll-contain", tabIndex: 0, ...i, children: t })),
            (d[6] = t),
            (d[7] = i),
            (d[8] = l))
          : (l = d[8]),
        d[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, r.jsx)(A, {
              className: "flex w-2 touch-none p-0.5 select-none",
              orientation: "vertical",
              children: (0, r.jsx)(U, {
                className:
                  "relative flex-1 rounded-full bg-token-scrollbar-slider-background hover:bg-token-scrollbar-slider-hover-background active:bg-token-scrollbar-slider-active-background",
              }),
            })),
            (d[9] = s))
          : (s = d[9]),
        d[10] !== o || d[11] !== l
          ? ((c = (0, r.jsxs)(k, { className: o, type: "hover", children: [l, s] })),
            (d[10] = o),
            (d[11] = l),
            (d[12] = c))
          : (c = d[12]),
        c
      )
    }
  },
  aDEf(e, t, n) {
    var r = n("fo2r")
    n("gbrq")
    var a = n("SPnB")
    n("P1uk")
    var i = n("OWtl"),
      o = n("dGxW")
    ;((0, r.vP)(i.u, () => null),
      n.d(
        t,
        {},
        {
          S: function (e, t, n, r) {
            let i = e.get(o.vA, n),
              l = e.get(a.PO),
              s = void 0 === i ? l.authenticatedUserId : i
            return !!s && l.authenticatedAccountId === n && ((0, o.Ul)(e, n, s, r), !0)
          },
        },
      ))
  },
  dGxW(e, t, n) {
    var r = n("fo2r")
    n("PFjh")
    var a = n("CLax"),
      i = n("SPnB"),
      o = n("Ot7V"),
      l = n("Bbed")
    n("X6Vn")
    var s = n("zYeY"),
      c = n("OWtl"),
      d = n("OMIV"),
      u = n("UR81")
    ;(0, l._)(
      async () => (await Promise.all([n.e(898586), n.e(426743), n.e(954209)]).then(() => n("Oo1z"))).JoinRequestsDialog,
    )
    let p = (0, r.i1)(c.u, (e, { get: t }) => {
        if (null == e) return null
        let n = t(i.PO)
        if (n.authLoading || n.accountLoading) return
        if (
          "chatgpt" !== n.authMethod ||
          n.authenticatedAccountId !== e ||
          n.accountId !== e ||
          !n.authenticatedUserId ||
          !(0, u.Hw)(n.plan)
        )
          return null
        let r = t(a.sE, e)
        if (!r.isPending)
          return r.data?.accounts[e]?.account.account_user_role !== "account-owner" ? null : n.authenticatedUserId
      }),
      f = (0, r.i1)(c.u, (e, { get: t }) => {
        let n = t(p, e)
        if (null == n) return n
        if (t(d.RS)) return
        let r = t(d.M9),
          a = t(i.PO)
        return a.userId &&
          r?.getContext().user.userID === a.userId &&
          r?.getContext().user.customIDs?.workspace_id === e &&
          r.getLayer("2076331205", { disableExposureLog: !0 }).get("enabled", !1)
          ? n
          : null
      })
    function h(e, t, n, r) {
      let a = e.queryClient.getQueryData(["accounts", "check"])?.accounts?.find((e) => e.id === t)
      ;(0, s.V)(e, a).then((a) => {
        if (r) {
          let r = e.get(i.PO)
          if (r.authenticatedAccountId !== t || r.authenticatedUserId !== n) return
        } else if (e.get(f, t) !== n) return
        let l = new URL(`/workspace/${encodeURIComponent(t)}/join-requests`, a)
        ;(r && l.searchParams.set("notification", r),
          (0, o.E0)({
            href: l.href,
            initiator: "open_in_browser_bridge",
            openAsWebsite: !0,
            openTarget: "external-browser",
          }))
      })
    }
    n.d(
      t,
      {},
      {
        QK: function (e, t, n) {},
        Ul: h,
        aD: f,
        iB: function (e, t, n, r) {
          let a = e.get(f, t)
          return !!a && (h(e, t, a), !0)
        },
        vA: p,
      },
    )
  },
  IyAC(e, t, n) {
    var r = n("To5n"),
      a = n("gbrq"),
      i = n("Ot7V"),
      o = n("DAA7"),
      l = n("nlNF"),
      s = n("P1uk"),
      c = n("PC7y"),
      d = n("Qm3q"),
      u = n("lmYi")
    n.d(
      t,
      {},
      {
        E: function (e, t, n) {
          let i = n.destination
          if ("detail" !== i.type || !i.usageRequestId) return !1
          let o = e.get(s.DX),
            d = e.get(l.x2)
          if (!o || !d) return !1
          let p = (0, r.tW)(u.c, { accountId: o.accountId, requestId: i.usageRequestId }),
            f = o.openerKey,
            h = (0, c.p0)(d)?.origin === f && null != (0, r.B6)(u.c, d.pathname)
          return (
            e.get(s.d9) || (0, a.is)(e, !1),
            t(p, {
              replace: h,
              state: {
                activityInbox: o,
                activityPage: { origin: f, pathname: p, notificationId: n.id },
                sidebarPrimaryContent: !0,
              },
            }),
            !0
          )
        },
        T: function (e, t, n) {
          let r = (0, d.c)(t, n).href
          ;(0, o.WF)({
            scope: e,
            accountId: t,
            legacyUrl: r,
            onNavigate: (e) => {
              ;(0, i.Rh)({ href: e ?? r, initiator: "open_in_browser_bridge", openAsWebsite: !0 })
            },
          })
        },
      },
    )
  },
  Qm3q(e, t, n) {
    var r = n("aTcy")
    n.d(
      t,
      {},
      {
        c: function (e, t) {
          let n = new URL("/admin/members", r.e)
          return (
            n.searchParams.set("tab", "requests"),
            n.searchParams.set("account_id", e),
            n.searchParams.set("request_id", t),
            n
          )
        },
      },
    )
  },
  jTnN(e, t, n) {
    var r = n("v2mk")
    function a(e) {
      if (null == e || ("string" == typeof e && "" === e.trim())) return null
      let t = Number(e)
      return Number.isFinite(t) ? t : null
    }
    function i(e) {
      return (0, r.E)(e, "STANDARD_SEAT_REQUESTED", "PREMIUM_SEAT_REQUESTED")
    }
    function o(e) {
      return (0, r.E)(
        e,
        "INDIVIDUAL_SPEND_LIMIT_REACHED",
        "SEAT_TYPE_SPEND_LIMIT_REACHED",
        "WORKSPACE_CREDITS_EXHAUSTED",
      )
    }
    n.d(
      t,
      {},
      {
        Hh: i,
        ML: function (e) {
          return "INCLUDED_USAGE_EXHAUSTED" === e || o(e)
        },
        mT: function (e) {
          if (!e) return []
          let t = "reason" in e ? e.reason : void 0,
            n = a(e.workspace_credits),
            o = e.current_usage?.credits,
            l = a(o?.used),
            s = a(o?.limit)
          return e.recovery_actions.filter((e) =>
            "add_workspace_credits" === e.kind
              ? !i(t) && (null == n || n <= 0 || "WORKSPACE_CREDITS_LOW" === t)
              : "increase_individual_spend_limit" !== e.kind ||
                (!o?.unlimited &&
                  ((0, r.E)(
                    t,
                    "SEAT_TYPE_SPEND_LIMIT_APPROACHING",
                    "SEAT_TYPE_SPEND_LIMIT_REACHED",
                    "INDIVIDUAL_SPEND_LIMIT_APPROACHING",
                  ) ||
                    null == l ||
                    l < 0 ||
                    null == s ||
                    s <= 0 ||
                    l >= s)),
          )
        },
        qS: o,
        vj: a,
      },
    )
  },
  YklL(e, t, n) {
    var r = n("fo2r"),
      a = n("nlNF"),
      i = n("k6J1"),
      o = n("OWtl"),
      l = n("PC7y"),
      s = n("BVar")
    let c = (0, r.vP)(o.u, null),
      d = (0, r.i1)(
        o.u,
        ({ pageId: e, requestId: t }, { get: n }) => {
          let r = n(c)
          if (r?.pageId !== e || n(i.h7)?.accountUserId !== r.seat) return null
          let o = n(a.x2)
          return t === r.key || o?.state?.inboxClickKey === r.key || (0, l.p0)(o)?.clickKey === r.key ? r : null
        },
        { autoDispose: !0 },
      )
    function u(e, t, n, r) {
      e.get(c)?.cancel()
      let a = {
        startedAt: performance.now(),
        tags: { notification_kind: (0, s.qK)(t), inbox_surface: r, experiment_cohort: (0, s.RY)(e), destination: n },
      }
      return ((0, s.WE)(e, "notification_clicked", a.tags), a)
    }
    n.d(
      t,
      {},
      {
        CT: d,
        h$: function (e, t) {
          let n = "page"
          return (
            "workspace_join_requested" === t.kind
              ? (n = "workspace_join_requests")
              : "space-share" === t.destination.type
                ? (n = "space")
                : "detail" === t.destination.type && (n = "detail"),
            u(e, t.kind, n, "sidebar")
          )
        },
        ln: function (e, t, n, r) {
          let o,
            d = r ?? crypto.randomUUID(),
            u = e.get(i.h7)?.accountUserId,
            p = e.get(a.x2)?.key,
            f = {
              pageId: n,
              key: d,
              seat: u,
              click: t,
              cancel() {
                ;(o?.(), e.get(c) === f && e.set(c, null))
              },
            }
          e.set(c, f)
          let h = !1
          return (
            (o = e.watch(({ get: e }) => {
              let t = e(a.x2),
                n = t?.state?.inboxClickKey === d || (0, l.p0)(t)?.clickKey === d
              ;((e(i.h7)?.accountUserId !== u || (!n && (h || t?.key !== p))) && f.cancel(), (h = h || n))
            })),
            null == r && (0, s.WE)(e, "page_navigation_started", t.tags),
            d
          )
        },
        m0: u,
        sv: function (e, t) {
          ;(0, s.WE)(e, "destination_shown", t.tags, {
            click_to_shown_ms: Math.max(0, Math.round(performance.now() - t.startedAt)),
          })
        },
      },
    )
  },
  FRRI(e, t, n) {
    var r = n("fo2r"),
      a = n("SPnB"),
      i = n("NRR1"),
      o = n("OWtl"),
      l = n("Nwp9"),
      s = n("ZAqb")
    let c = { category: "all", unreadOnly: !1 },
      d = (0, r.un)(o.u, ({ get: e }) => {
        let t = e(i.DO),
          n = e(a.chatGptAuthenticatedUserId$)
        return null == t || null == n ? null : JSON.stringify([t, n])
      }),
      u = (0, l.Kn)((e) => `activity-filters:${e}`, c)
    n.d(
      t,
      {},
      {
        DL: u,
        S7: c,
        UT: function (e) {
          return Object.hasOwn(s.gx, e)
        },
        kv: d,
      },
    )
  },
  ZAqb(e, t, n) {
    n.d(t, { gx: () => l, Wd: () => g, LM: () => d, bB: () => c, Go: () => y, oh: () => p })
    var r = n("N8kH"),
      a = n("H5Qk"),
      i = n("jTnN"),
      o = n("pyQg")
    let l = (0, a.YK)({
      all: { id: "codex.activity.type.all", defaultMessage: "All types" },
      mentions: { id: "codex.activity.type.mentions", defaultMessage: "Mentions" },
      shares: { id: "codex.activity.type.shares", defaultMessage: "Shared with you" },
    })
    function s(e, t) {
      let n = e[t]
      return "string" == typeof n && n.trim() ? n : null
    }
    function c(e) {
      return "page_mention" === e || "page_reply" === e || "page_comment" === e
    }
    function d(e, t, n, r = "sidebar") {
      let a,
        o,
        { notification_kind: l, payload: p } = e,
        f = s(p, "resource_kind"),
        h = s(p, "resource_id"),
        g = t?.page_id ?? s(p, "page_id") ?? ("page" === f ? h : null),
        m = "page" === f || (null == f && null != g),
        y = t?.block_id ?? s(p, "block_id") ?? void 0,
        v = t?.actor_display_name ?? s(p, "actor_display_name"),
        x = s(p, "title"),
        _ = "all",
        w = s(p, "context")
      if (c(l)) {
        _ = "mentions"
        let r = t?.thread_id ?? s(p, "thread_id") ?? void 0
        ;((o = {
          type: "page",
          navigationTarget: {
            openComments: "page_mention" !== l || null != r || void 0,
            requestId: e.notification_id,
            blockId: y,
            mentionId: t?.mention_id || s(p, "mention_id") || void 0,
            threadId: r,
            messageId: t?.message_id ?? s(p, "message_id") ?? void 0,
          },
        }),
          (a = n.formatMessage(
            {
              id: "codex.activity.page.headline",
              defaultMessage:
                "{actor} {kind, select, page_comment {commented on your page} page_reply {replied to a comment} other {mentioned you}}",
            },
            { actor: v ?? n.formatMessage({ id: "codex.activity.unknownActor", defaultMessage: "Someone" }), kind: l },
          )))
      } else if ("workspace_usage_requested" === l) {
        var b, k
        let e, t
        ;((o = { type: "detail", usageRequestId: s(p, "request_id") ?? void 0 }),
          ({ headline: a, context: w } =
            ((b = s(p, "reason")),
            (k = "compact" === r),
            (e = n.formatMessage(
              {
                id: "codex.activity.usageRequests.title",
                defaultMessage: `{showName, select, true {{name} \xb7 } other {}}{reason, select,
        INCLUDED_USAGE_EXHAUSTED {Usage limit hit}
        INCLUDED_USAGE_LOW {Nearing usage limit}
        INDIVIDUAL_SPEND_LIMIT_REACHED {Monthly spend limit reached}
        SEAT_TYPE_SPEND_LIMIT_REACHED {Monthly spend limit reached}
        INDIVIDUAL_SPEND_LIMIT_APPROACHING {Nearing monthly spend limit}
        SEAT_TYPE_SPEND_LIMIT_APPROACHING {Nearing monthly spend limit}
        WORKSPACE_CREDITS_EXHAUSTED {Workspace out of credits}
        WORKSPACE_CREDITS_LOW {Workspace credits running low}
        STANDARD_SEAT_REQUESTED {Standard seat requested}
        PREMIUM_SEAT_REQUESTED {Premium seat requested}
        other {Usage request}
      }`,
              },
              { showName: k && !!v, name: v, reason: b ?? "other" },
            )),
            (t = "other"),
            v ? ((0, i.Hh)(b) || (0, i.ML)(b)) && (t = "review") : (t = "unnamed"),
            {
              headline: e,
              context: n.formatMessage(
                {
                  id: "codex.activity.usageRequests.requestContext",
                  defaultMessage:
                    "{kind, select, review {Review {name}\u2019s request} unnamed {Review this member\u2019s request} other {{name} requested more usage}}",
                },
                { name: v, kind: t },
              ),
            })))
      } else if ("workspace_join_requested" === l) ((o = { type: "detail" }), (a = u(n, 1, v)))
      else if ("direct_share" === l)
        ((_ = "shares"),
          (o = m
            ? { type: "page-share", invitationId: s(p, "invitation_id") ?? void 0 }
            : "space" === f && null != h && /^[a-z0-9_-]+$/i.test(h) && "new" !== h.toLowerCase()
              ? { type: "space-share", spaceId: h, invitationId: s(p, "invitation_id") ?? void 0 }
              : { type: "detail" }),
          (a =
            x ??
            (v
              ? n.formatMessage(
                  {
                    id: "codex.pages.activity.directShare.fromActor",
                    defaultMessage:
                      "{actor} shared {resource, select, page {a page} space {a space} file {a file} folder {a folder} other {an item}} with you",
                  },
                  { actor: v, resource: f ?? "other" },
                )
              : n.formatMessage(
                  {
                    id: "codex.pages.activity.directShare",
                    defaultMessage:
                      "{resource, select, page {A page} space {A space} file {A file} folder {A folder} other {An item}} was shared with you",
                  },
                  { resource: f ?? "other" },
                ))))
      else if ("access_request" === l) {
        o = m ? { type: "page-access-review", reviewPath: s(p, "review_path") ?? void 0 } : { type: "detail" }
        let e = s(p, "beneficiary_display_name")
        a =
          e && !x
            ? n.formatMessage(
                {
                  id: "codex.pages.activity.accessRequest.forBeneficiary",
                  defaultMessage:
                    "Access for {beneficiary} requested by {hasActor, select, yes {{actor}} other {someone}}",
                },
                { actor: v, hasActor: v ? "yes" : "no", beneficiary: e },
              )
            : (x ??
              (v
                ? n.formatMessage(
                    {
                      id: "codex.pages.activity.accessRequest.fromActor",
                      defaultMessage:
                        "{actor} requested access to {resource, select, page {your page} space {your space} other {an item you own}}",
                    },
                    { actor: v, resource: f ?? "other" },
                  )
                : n.formatMessage(
                    {
                      id: "codex.pages.activity.accessRequest",
                      defaultMessage:
                        "Someone requested access to {resource, select, page {your page} space {your space} other {an item you own}}",
                    },
                    { resource: f ?? "other" },
                  )))
      } else
        ((o = { type: "detail" }),
          (a =
            x ??
            n.formatMessage({
              id: "codex.pages.activity.generalNotification",
              defaultMessage: "You have a new notification",
            })))
      return {
        id: e.notification_id,
        kind: l,
        createdAt: e.created_at,
        unread: null == e.read_at,
        category: _,
        actor: v,
        resourceId: h ?? void 0,
        resourceKind: f,
        actorId: t?.actor_account_user_id ?? s(p, "actor_account_user_id"),
        headline: a,
        context:
          t?.page_title ||
          s(p, "resource_title") ||
          w ||
          (f
            ? n.formatMessage(
                {
                  id: "codex.activity.resourceType",
                  defaultMessage: "{kind, select, page {Page} space {Space} file {File} folder {Folder} other {}}",
                },
                { kind: f },
              )
            : ""),
        body: s(p, "body") ?? "",
        pageId: g,
        blockId: y,
        destination: o,
      }
    }
    function u(e, t, n) {
      return n
        ? e.formatMessage(
            { id: "codex.activity.workspaceJoinRequestedBy", defaultMessage: "{name} asked to join your workspace" },
            { name: n },
          )
        : e.formatMessage(
            {
              id: "codex.activity.workspaceJoinRequests.headline",
              defaultMessage:
                "{count, plural, =1 {Someone asked to join your workspace} one {# person asked to join your workspace} other {# people asked to join your workspace}}",
            },
            { count: t },
          )
    }
    function p(e, t) {
      let n = (1 === e.pending_count && e.actor_display_name?.trim()) || null
      return {
        id: `group:${e.group_kind}`,
        kind: "workspace_join_requested",
        createdAt: e.latest_created_at,
        unread: null != e.read_token,
        groupReadToken: e.read_token,
        category: "all",
        actor: n,
        actorId: null,
        resourceKind: null,
        headline: u(t, e.pending_count, n),
        context: t.formatMessage({
          id: "codex.activity.workspaceJoinRequests.reviewAction",
          defaultMessage: "Review requests",
        }),
        body: "",
        pageId: null,
        destination: { type: "detail" },
      }
    }
    let f = r.h
    function h(e) {
      let t = 0,
        n = 0
      return e.map((e) =>
        "string" == typeof e ? { key: `text:${n++}`, text: e } : { key: `author:${t++}`, text: e.text, emphasized: !0 },
      )
    }
    function g(e) {
      if (e.groupedHeadline) return e.groupedHeadline
      let { actor: t, headline: n } = e
      return "workspace_usage_requested" === e.kind
        ? h([{ text: n }])
        : t && n.startsWith(t)
          ? h([{ text: t }, n.slice(t.length)])
          : h([n])
    }
    let m = (0, a.YK)({
      headline: {
        id: "codex.activity.page.groupedHeadlineByAuthors",
        defaultMessage: `<authors>{namedCount, plural,
      =0 {{authorCount, plural, one {Someone} other {# people}}}
      =1 {{others, plural, =0 {{first}} one {{first} and one other} other {{first} and # others}}}
      other {{others, plural, =0 {{first} and {second}} one {{first}, {second}, and one other} other {{first}, {second}, and # others}}}
    }</authors> {activity, select, page_mention {mentioned you} page_comment {commented on your page} page_reply {replied to a comment} other {joined the discussion}}`,
      },
      context: {
        id: "codex.activity.page.groupedUnreadSummary",
        defaultMessage: `{page} \xb7 {types, select,
      mentions {{mentions, plural, one {# mention} other {# mentions}}}
      comments {{comments, plural, one {# comment} other {# comments}}}
      replies {{replies, plural, one {# reply} other {# replies}}}
      mentions_comments {{mentions, plural, one {# mention} other {# mentions}}, {comments, plural, one {# comment} other {# comments}}}
      mentions_replies {{mentions, plural, one {# mention} other {# mentions}}, {replies, plural, one {# reply} other {# replies}}}
      comments_replies {{comments, plural, one {# comment} other {# comments}}, {replies, plural, one {# reply} other {# replies}}}
      other {{mentions, plural, one {# mention} other {# mentions}}, {comments, plural, one {# comment} other {# comments}}, {replies, plural, one {# reply} other {# replies}}}
    }`,
      },
    })
    function y(e, t, n, r) {
      let { authors: a, latest_event: i, unread_counts: l } = e,
        s = a.recent.map((e) => ({
          person: e,
          dotConversationId:
            "agent" === e.actor_type && "o" === e.agent_kind && e.account_user_id === n
              ? (e.actor_conversation_id ?? void 0)
              : void 0,
        })),
        c = s.flatMap(({ person: e, dotConversationId: n }) =>
          "agent" === e.actor_type
            ? [(null != n ? r?.(n, e.display_name ?? void 0) : void 0) ?? (0, o.g)(t, e.agent_kind, e.display_name)]
            : e.display_name?.trim() || [],
        ),
        { mentions: d, comments: u, replies: p } = l,
        g = i.kind
      d > 0 ? (g = "page_mention") : u > 0 ? (g = p > 0 ? "discussion" : "page_comment") : p > 0 && (g = "page_reply")
      let y = f({ ...t, defaultRichTextElements: void 0 }, t.formatters, m.headline, {
          namedCount: c.length,
          authorCount: a.count,
          others: a.count - c.length,
          first: c[0] ?? "",
          second: c[1] ?? "",
          activity: g,
          authors: (e) => ({ text: e.map((e) => ("string" == typeof e ? e : e.text)).join("") }),
        }),
        v = h(Array.isArray(y) ? y : [y]),
        x = a.recent[0],
        _ = `page:${e.page_id}`
      return {
        id: _,
        pageId: e.page_id,
        destination: {
          type: "page",
          navigationTarget: {
            requestId: _,
            openComments: e.has_thread_mention || u > 0 || p > 0 || "page_mention" !== g || void 0,
          },
        },
        kind: i.kind,
        category: "mentions",
        createdAt: i.created_at,
        unread: null != e.read_token,
        groupReadToken: e.read_token,
        resourceKind: "page",
        actor: c[0] ?? null,
        actorId: x?.actor_type === "user" ? x.account_user_id : null,
        avatarUrl: a.avatar_url ?? null,
        agentAuthor: x?.actor_type === "agent" ? x : void 0,
        dotConversationId: s[0]?.dotConversationId,
        avatarName: x?.display_name?.trim() || null,
        groupedHeadline: v,
        headline: v.map((e) => e.text).join(""),
        context:
          d + u + p > 1
            ? t.formatMessage(m.context, {
                page: e.page_title,
                types: ["mentions", "comments", "replies"].filter((e) => l[e] > 0).join("_"),
                ...l,
              })
            : e.page_title,
        body: "",
      }
    }
  },
  nFUu(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      i = n("AApV"),
      o = n("rmk3"),
      l = n("bpnf"),
      s = n("IZV1")
    function c(e) {
      let t,
        n,
        i,
        o,
        l,
        c,
        u,
        p,
        f,
        h,
        g = (0, a.c)(27)
      if (g[0] !== e) {
        let { row: r, "aria-expanded": a, ...i } = e
        ;((n = r), (t = i), (g[0] = e), (g[1] = t), (g[2] = n))
      } else ((t = g[1]), (n = g[2]))
      let { inlineSlotRef: m } = n,
        y = !!m || void 0
      return (
        g[3] !== n.parts
          ? ((i = 1 !== n.parts.length || n.parts[0].emphasized ? n.parts.map(d) : n.parts[0].text),
            (g[3] = n.parts),
            (g[4] = i))
          : (i = g[4]),
        g[5] !== i
          ? ((o = (0, r.jsx)(s.E, {
              dir: "auto",
              animateOnGroupHover: !0,
              className: "col-start-2 row-start-1 text-sm leading-5 tracking-[-0.2px]",
              children: i,
            })),
            (g[5] = i),
            (g[6] = o))
          : (o = g[6]),
        g[7] !== n.item.context
          ? ((l =
              n.item.context &&
              (0, r.jsx)("span", {
                className:
                  "col-span-2 col-start-2 row-start-2 min-w-0 pe-3 text-[13px] leading-[18px] text-(--color-text-activity-context)",
                children: (0, r.jsx)(s.E, { dir: "auto", animateOnGroupHover: !0, children: n.item.context }),
              })),
            (g[7] = n.item.context),
            (g[8] = l))
          : (l = g[8]),
        g[9] !== n.item.createdAt || g[10] !== n.time
          ? ((c = (0, r.jsx)("time", {
              dateTime: n.item.createdAt,
              className:
                "col-start-3 row-start-1 justify-self-end text-xs leading-5 whitespace-nowrap text-(--color-text-activity-context) tabular-nums",
              children: n.time,
            })),
            (g[9] = n.item.createdAt),
            (g[10] = n.time),
            (g[11] = c))
          : (c = g[11]),
        g[12] !== n.unreadLabel
          ? ((u =
              null != n.unreadLabel &&
              (0, r.jsx)("span", {
                role: "img",
                "aria-label": n.unreadLabel,
                className: "col-start-3 row-start-2 mt-[5px] size-2 justify-self-end rounded-full bg-info-solid",
              })),
            (g[12] = n.unreadLabel),
            (g[13] = u))
          : (u = g[13]),
        g[14] !== t || g[15] !== n.avatar || g[16] !== y || g[17] !== o || g[18] !== l || g[19] !== c || g[20] !== u
          ? ((p = (0, r.jsxs)("button", {
              ...t,
              "aria-expanded": y,
              type: "button",
              children: [n.avatar, o, l, c, u],
            })),
            (g[14] = t),
            (g[15] = n.avatar),
            (g[16] = y),
            (g[17] = o),
            (g[18] = l),
            (g[19] = c),
            (g[20] = u),
            (g[21] = p))
          : (p = g[21]),
        g[22] !== m ? ((f = m && (0, r.jsx)("div", { ref: m })), (g[22] = m), (g[23] = f)) : (f = g[23]),
        g[24] !== p || g[25] !== f
          ? ((h = (0, r.jsxs)(r.Fragment, { children: [p, f] })), (g[24] = p), (g[25] = f), (g[26] = h))
          : (h = g[26]),
        h
      )
    }
    function d(e) {
      return e.emphasized ? (0, r.jsx)("strong", { className: "font-semibold", children: e.text }, e.key) : e.text
    }
    function u(e) {
      let t,
        n,
        l,
        s,
        c = (0, a.c)(10),
        { rows: d, children: u, empty: f } = e,
        h = (0, i.useRef)(void 0)
      ;(c[0] !== d
        ? ((t = () => d.find((e) => e.item.id === h.current)?.getMenuItems() ?? []), (c[0] = d), (c[1] = t))
        : (t = c[1]),
        c[2] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (e) => {
              let t = e.target instanceof Element ? e.target.closest("button[data-activity-id]") : null
              ;((h.current = t?.dataset.activityId), null == h.current && e.preventDefault())
            }),
            (c[2] = n))
          : (n = c[2]))
      let g = f ? "status" : void 0,
        m = f ? "px-4 py-8 text-center text-(--color-text-activity-context)" : "contents"
      return (
        c[3] !== u || c[4] !== g || c[5] !== m
          ? ((l = (0, r.jsx)("div", { onKeyDown: p, onContextMenu: n, role: g, className: m, children: u })),
            (c[3] = u),
            (c[4] = g),
            (c[5] = m),
            (c[6] = l))
          : (l = c[6]),
        c[7] !== t || c[8] !== l
          ? ((s = (0, r.jsx)(o.t, { getItems: t, children: l })), (c[7] = t), (c[8] = l), (c[9] = s))
          : (s = c[9]),
        s
      )
    }
    function p(e) {
      let t = e.target
      if (
        e.defaultPrevented ||
        !(t instanceof HTMLButtonElement) ||
        !t.hasAttribute("data-activity-id") ||
        !(0, l.yz)(e) ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      )
        return
      ;(e.preventDefault(), e.stopPropagation())
      let n = t.getBoundingClientRect()
      t.dispatchEvent(
        new MouseEvent("contextmenu", { bubbles: !0, cancelable: !0, clientX: n.left, clientY: n.bottom }),
      )
    }
    n.d(
      t,
      {},
      {
        F6: "absolute -end-0.5 -bottom-0.5 grid size-[17px] place-items-center rounded-full bg-(--color-background-activity-soft) text-[9px] leading-none text-default ring-[1.5px] ring-surface-elevated",
        Fv: "relative col-start-1 row-span-2 row-start-1 flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-secondary text-secondary",
        _0: function (e) {
          let t,
            n,
            i,
            o,
            l = (0, a.c)(13),
            { rows: s, loaded: d, empty: p } = e
          if (l[0] !== d || l[1] !== s) {
            let e
            ;(l[3] !== d
              ? ((e = (e) =>
                  (0, r.jsx)(
                    c,
                    {
                      ref: e.observe,
                      row: e,
                      className: e.className,
                      "data-activity-id": e.item.id,
                      "data-rail-activity-ready": d ? "filled" : void 0,
                      "aria-current": e.selected ? "page" : void 0,
                      onClick: e.onClick,
                      onDoubleClick: e.onDoubleClick,
                    },
                    e.item.id,
                  )),
                (l[3] = d),
                (l[4] = e))
              : (e = l[4]),
              (t = s.map(e)),
              (l[0] = d),
              (l[1] = s),
              (l[2] = t))
          } else t = l[2]
          let f = t
          return (
            l[5] !== f || l[6] !== s
              ? ((n = (0, r.jsx)(u, { rows: s, children: f })), (l[5] = f), (l[6] = s), (l[7] = n))
              : (n = l[7]),
            l[8] !== p
              ? ((i =
                  null != p &&
                  (0, r.jsxs)("div", {
                    role: "status",
                    className: "px-4 py-8 text-center text-(--color-text-activity-context)",
                    children: [
                      p.icon,
                      (0, r.jsx)("h3", {
                        "data-rail-activity-ready": p.ready ? "empty" : void 0,
                        className: "mb-1 text-[15px] leading-[1.45] font-medium text-default",
                        children: p.title,
                      }),
                      null != p.message &&
                        (0, r.jsx)("p", { className: "text-[13px] leading-[1.6]", children: p.message }),
                    ],
                  })),
                (l[8] = p),
                (l[9] = i))
              : (i = l[9]),
            l[10] !== n || l[11] !== i
              ? ((o = (0, r.jsxs)(r.Fragment, { children: [n, i] })), (l[10] = n), (l[11] = i), (l[12] = o))
              : (o = l[12]),
            o
          )
        },
        vs: u,
      },
    )
  },
  RaVl(e, t, n) {
    var r = n("meUz"),
      a = n("WoME"),
      i = n("G4E3"),
      o = n("To5n"),
      l = n("SPnB"),
      s = n("SGsN"),
      c = n("svjy"),
      d = n("heYt"),
      u = n("nlNF"),
      p = n("Zgpy"),
      f = n("rpnz"),
      h = n("BWJF"),
      g = n("e1xH"),
      m = n("m2t2"),
      y = n("hlkZ"),
      v = n("atZq"),
      x = n("hEJC"),
      _ = n("k6J1"),
      w = n("eShZ"),
      b = n("YklL"),
      k = n("P1uk"),
      S = n("RO6a"),
      C = n("PC7y"),
      I = n("BVar")
    function A(e, t, n, r) {
      let i = (0, o.Rr)(t ?? ""),
        l = new URLSearchParams(i.search).get("account_id")
      if (null != l && l !== n && !("personal" === l && r)) return null
      let s = e
      if (null != t) {
        let e = (0, o.B6)("/space/:pageId", i.pathname ?? "")?.params.pageId
        if (null == e || (null != s && e !== s)) return null
        s = e
      }
      if (null == s || !a.bS.test(s)) return null
      let c = new URLSearchParams({ review_access_requests: "1", review_access_requests_scope: "page" })
      return (null != l && c.set("account_id", l), { pageId: s, search: c })
    }
    function E(e, { destination: t }) {
      return "space-share" === t.type && e.get(g.pagesEnabled$) ? `/spaces/${encodeURIComponent(t.spaceId)}` : null
    }
    function T(e, t) {
      let n,
        { destination: r } = t
      if ("detail" === r.type || "space-share" === r.type) return null
      let i = "page-share" === r.type ? r.invitationId : void 0,
        s = t.pageId
      if ("page-access-review" === r.type) {
        let t = A(s, r.reviewPath, e.get(_.h7)?.accountId, e.get(l.MS))
        if (null == t) return null
        ;({ pageId: s, search: n } = t)
      } else null != i && (n = new URLSearchParams({ invitation_id: i }))
      if (null == s || !a.bS.test(s)) return null
      let c = "page" === r.type ? r.navigationTarget : void 0,
        { pathname: d, search: u } = (0, o.Rr)((0, a.yl)(s, c))
      return null == d || (0, x.uv)(d) !== s
        ? null
        : {
            pageId: s,
            pathname: d,
            pageSearch: u,
            navigationTarget: c,
            standalone: e.get(g.wc, d),
            invitationId: i,
            search: n,
          }
    }
    function R(e, { pageId: t, invitationId: n, standalone: r }) {
      let a = e.get(y.T5, t),
        i = e.get(y.QE, t, { enabled: !1 }),
        o = i.error ?? (null == i.data ? e.get(y.VB, t, { enabled: !1 }).error : null)
      return (
        a?.deleted_at != null ||
        (a?.access.can_read === !1 && null == n) ||
        (a?.site_project_id != null && (r || !e.get(g.bd))) ||
        M(o, null != n)
      )
    }
    function j(e) {
      return e.get(p.Ek) && "unavailable" !== e.get(d.v0)
    }
    function M(e, t) {
      return e instanceof w.FetchError && (410 === e.status || (!t && [403, 404].includes(e.status)))
    }
    n.d(
      t,
      {},
      {
        GO: A,
        Lg: function (e, t, n, r, a) {
          let i,
            o = e.get(k.DX),
            l = o?.openerKey ?? null
          if ("popover" !== r && null == l) return !1
          let d = T(e, n)
          if (null == d || ("preview" === r && (d.standalone || !e.get(k.d9) || R(e, d)))) return !1
          if ("page-access-review" === n.destination.type && !j(e))
            return (
              "preview" !== r &&
              (e
                .get(s.Id)
                .info(
                  e
                    .get(c.g)
                    .formatMessage({
                      id: "codex.pages.mentions.accessReviewUnavailable",
                      defaultMessage: "Page access request review is unavailable",
                      description:
                        "Toast shown when an Activity notification cannot open a Page access request for review",
                    }),
                ),
              !1)
            )
          let {
            pageId: p,
            pathname: f,
            pageSearch: y,
            navigationTarget: _,
            invitationId: w,
            search: I,
            standalone: A,
          } = d
          if (!A && !e.get(g.pagesEnabled$)) return !1
          let E = (0, C.p0)(e.get(u.x2)),
            M = "popover" !== r && E?.origin === l
          if ("preview" === r && M && E.notificationId === n.id)
            return (null != a && null != E.clickKey && (0, b.ln)(e, a, p, E.clickKey), !0)
          let D = "popover" !== r && null != o
          i =
            A || null != I || D
              ? {
                  pathname: D && e.get(v.kJ) ? (0, x.xB)(p, `activity-${o.openerKey}`) : f,
                  search: I?.toString() ?? y,
                  hash: A && n.blockId ? `#${encodeURIComponent(n.blockId)}` : void 0,
                }
              : (0, h.E)(e, p, { navigationTarget: _ })
          let P = {
            sidebarPrimaryContent: !0,
            ...(D && "preview" === r ? { activityInbox: o } : {}),
            activityPage: {
              origin: "preview" === r ? l : null,
              pathname: i.pathname ?? f,
              notificationId: n.id,
              ...(null == a ? {} : { clickKey: (0, b.ln)(e, a, p) }),
              invitationId: w,
            },
          }
          return (
            (0, m.J1)(e, p, { navigate: t, to: i, state: P, replace: M }),
            "popover" !== r && n.unread && "page-access-review" === n.destination.type && (0, S.$)(e, n),
            !0
          )
        },
        wT: function (e, t) {
          let { destination: n } = t
          if ("detail" === n.type)
            return ("workspace_join_requested" === t.kind && null != e.get(y.DO)) || null != n.usageRequestId
              ? {}
              : null
          if ("space-share" === n.type) {
            let a = E(e, t)
            if (null == a) return null
            let { data: i, error: o } = e.get(y.ZQ, n.spaceId, { enabled: !1 })
            return i?.deleted_at != null || M(o, null != n.invitationId) ? null : { href: new URL(a, r.WaA).href }
          }
          let a = T(e, t)
          if (null == a || (!a.standalone && !e.get(g.pagesEnabled$)) || ("page-access-review" === n.type && !j(e)))
            return null
          let { pageId: o, pageSearch: l } = a
          if (R(e, a)) return null
          if ((0, f.sD)(o)) return {}
          let s = new URL((0, i.fM)(o, t.blockId))
          return ("page" === n.type && (s.search = l ?? ""), { href: s.href })
        },
        wU: function (e, t, n, r) {
          let a = E(e, n)
          return (
            null != a &&
            ((0, I.WE)(e, "destination_handoff", r.tags), t(a, { state: { sidebarPrimaryContent: !0 } }), !0)
          )
        },
      },
    )
  },
  RO6a(e, t, n) {
    var r = n("Bl5Q"),
      a = n("SPnB"),
      i = n("Kwur"),
      o = n("SGsN"),
      l = n("svjy"),
      s = n("e1xH"),
      c = n("hlkZ"),
      d = n("eShZ"),
      u = n("ZAqb"),
      p = n("rLnD"),
      f = n("yYNr")
    async function h(e, t, n = "all", g = !0) {
      let m = e.get(c.DO),
        y = e.get(a.chatGptAuthenticatedUserId$),
        v = e.get(a.o8)
      if (null == m || null == y || null == v) return
      let x = (0, c.hI)(e, m, y),
        _ = { ...(0, f.HC)(m, v), signal: x.signal },
        w = ["space", "notifications-inbox", m, y],
        b = new Date().toISOString(),
        k = new Set()
      try {
        let a =
          g && "all" === n && e.get(p.fy)
            ? e.queryClient.getQueryData(["space", "notifications-grouped-inbox", m, y])
            : void 0
        if (a?.pages[0] != null || t?.groupReadToken !== void 0)
          return void (await (async function (e, t, n, a) {
            let o = new Map()
            function l(e) {
              for (let t of e?.items ?? [])
                if ("page_activity" === t.type && null != t.read_token) {
                  let e = `page:${t.page_id}`
                  o.has(e) ||
                    o.set(e, { id: e, kind: t.latest_event.kind, pageId: t.page_id, groupReadToken: t.read_token })
                } else if ("notification_group" === t.type && null != t.read_token) {
                  let e = `group:${t.group_kind}`
                  o.has(e) || o.set(e, { id: e, kind: "workspace_join_requested", groupReadToken: t.read_token })
                } else
                  "notification" === t.type &&
                    null == t.read_at &&
                    o.set(t.notification_id, { id: t.notification_id, kind: t.notification_kind })
            }
            if (a) o.set(a.id, a)
            else {
              n.forEach(l)
              let e = n.at(-1)?.next_cursor
              for (; e;) {
                let n = await (0, f.yG)(t, e, { includeDisplayDetails: !1 })
                ;(l(n), (e = n.next_cursor))
              }
            }
            if (!o.size) return
            let s = !1
            try {
              await (0, r.Ay)(
                o.values(),
                async (e) => {
                  if (void 0 !== e.groupReadToken) {
                    if (!e.groupReadToken) return
                    try {
                      "workspace_join_requested" === e.kind
                        ? ((s = !0),
                          await i.Request.safePost("/notifications/groups/workspace_join_requests/read", {
                            ...t,
                            requestBody: { read_token: e.groupReadToken },
                          }))
                        : e.pageId &&
                          (await i.Request.safePost("/notifications/pages/{page_id}/read", {
                            ...t,
                            parameters: { path: { page_id: e.pageId } },
                            requestBody: { read_token: e.groupReadToken },
                          }))
                    } catch (e) {
                      if (!(e instanceof d.FetchError && 409 === e.status)) throw e
                      s = !0
                      return
                    }
                  } else
                    await i.Request.safePost("/notifications/{notification_id}/read", {
                      ...t,
                      parameters: { path: { notification_id: e.id } },
                    })
                  s = !0
                },
                { concurrency: 4, stopOnError: !1, signal: t.signal },
              )
            } finally {
              if (s && !t.signal.aborted) {
                e.query.invalidate(f.e)
                let n = await e.get(f.Ux).refetch(),
                  r = n.data?.pages[0]?.counts.unread_count
                n.isSuccess &&
                  null != r &&
                  !t.signal.aborted &&
                  e.get(f.rJ).dataUpdatedAt <= n.dataUpdatedAt &&
                  e.query.setData(f.rJ, r)
              }
            }
          })(e, _, a?.pages ?? [], t))
        let o = new Map()
        if (null != t) o.set(t.id, t.kind)
        else {
          let t = e.queryClient.getQueryData(w)?.pages
          if (null == t || 0 === t.length) return
          function S(e) {
            for (let t of e.items)
              null != t.read_at ||
                ("all" !== n && (0, u.bB)(t.notification_kind)) ||
                o.set(t.notification_id, t.notification_kind)
          }
          t.forEach(S)
          let r = new Set(),
            a = t.at(-1)?.next_cursor ?? void 0
          for (; null != a;) {
            if (r.has(a)) throw Error("Repeated notification inbox cursor")
            r.add(a)
            let e = await (0, f.Ct)(_, a, { includeDisplayDetails: !1 })
            ;(S(e), (a = e.next_cursor ?? void 0))
          }
        }
        await (0, r.Ay)(
          o,
          async ([t, n]) => {
            let r = { ..._, parameters: { path: { notification_id: t } } }
            try {
              await i.Request.safePost("/notifications/{notification_id}/read", r)
            } catch (t) {
              if (!(0, f.DV)(t) || !(0, u.bB)(n) || !e.get(s.pagesEnabled$)) throw t
              await i.Request.safePost("/pages/mentions/inbox/{notification_id}/read", r)
            }
            k.add(t)
          },
          { concurrency: 4, stopOnError: !1, signal: x.signal },
        )
      } catch {
        x.signal.aborted ||
          e
            .get(o.Id)
            .danger(
              e
                .get(l.g)
                .formatMessage({
                  id: "codex.activity.markReadError",
                  defaultMessage: "Couldn\u2019t mark notifications as read. Try again.",
                  description: "Error when one or more Activity inbox read updates fail",
                }),
              { errorAnalytics: { toastId: "codex.activity.markReadError" } },
            )
      } finally {
        x.stop()
      }
      if (x.signal.aborted || 0 === k.size) return
      let C =
          e.queryClient
            .getQueryData(w)
            ?.pages.flatMap((e) => e.items)
            .filter((e) => null == e.read_at && k.has(e.notification_id)).length ?? 0,
        I = (e) => (k.has(e.notification_id) && null == e.read_at ? { ...e, read_at: b } : e)
      for (let t of (e.query.setData(f.dH, (e) =>
        null == e ? e : { ...e, pages: e.pages.map((e) => ({ ...e, items: e.items.map(I) })) },
      ),
      [!1, !0]))
        e.query.setData(f.Uv, t, (e) =>
          null == e
            ? e
            : {
                ...e,
                pages: e.pages.map((e) => ({
                  ...e,
                  items: t ? e.items.filter((e) => !k.has(e.notification_id)) : e.items.map(I),
                })),
              },
        )
      if (
        (e.query.setData(f.rJ, (e) => (null == e ? e : Math.max(0, e - C))),
        e.queryClient.setQueriesData({ queryKey: ["space", "comment-notifications", m, y] }, (e) =>
          e?.some((e) => k.has(e.notification_id)) ? e.filter((e) => !k.has(e.notification_id)) : void 0,
        ),
        e.query.invalidate(f.e),
        !g && (t?.kind === "workspace_join_requested" || t?.kind === "workspace_usage_requested") && e.get(p.fy))
      ) {
        let t = e.get(f.Ux)
        t.data?.pages[0] != null && (await t.refetch())
      }
      if ("all" === n && (null == t || C < k.size)) {
        let t = ["space", "notifications-unread-count", m, y],
          n = e.queryClient.getQueryState(t)?.dataUpdatedAt
        try {
          let { unread_count: r } = await i.Request.safeGet("/notifications/counts", _)
          e.queryClient.getQueryState(t)?.dataUpdatedAt === n && e.queryClient.setQueryData(t, r)
        } catch {
          e.queryClient.invalidateQueries({ queryKey: t, exact: !0 })
        }
      }
    }
    n.d(
      t,
      {},
      {
        $: async function (e, t, { useGroupedInbox: n = !0 } = {}) {
          await h(e, t, "all", n)
        },
        K: async function (e, t = "all") {
          await h(e, void 0, t)
        },
      },
    )
  },
  MxKL(e, t, n) {
    n.d(t, { ActivityEmptyDetail: () => eM, ActivitySidebar: () => eq, DesktopActivityRoute: () => ej })
    var r = n("alUj"),
      a = n("niyd"),
      i = n("RqCy"),
      o = n("QBk8"),
      l = n("JyQW"),
      s = n("fVtZ"),
      c = n("L0Hk")
    let d = (0, n("xvF4").a)({
      name: "exclamation-mark-triangle-regular-12",
      canvas: {
        width: 12,
        height: 12,
        viewBox: "0 0 12 12",
        frame: { x: 0, y: 0, width: 12, height: 12 },
        inkBounds: { x: 0.780762, y: 1.417969, width: 10.438721, height: 9.082031 },
        visualBounds: { x: 0.780762, y: 1.417969, width: 10.438721, height: 9.082031 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 0.780762, y: 1.417969, width: 10.438721, height: 9.082031 },
        center: { x: 6.000123, y: 5.958985 },
        insets: { top: 1.417969, right: 0.780517, bottom: 1.5, left: 0.780762 },
        anchors: { frame: { x: 6, y: 6 }, ink: { x: 6.000123, y: 5.958985 }, foreground: { x: 6.000123, y: 5.958985 } },
      },
      capabilities: ["icon"],
      body: [
        '<path fill-rule="evenodd" clip-rule="evenodd" d="M6 7.434375c0.39375 0 0.721875 0.31875 0.721875 0.7125 0 0.403125-0.328125 0.721875-0.721875 0.721875-0.39375 0-0.721875-0.31875-0.721875-0.721875 0-0.39375 0.328125-0.7125 0.721875-0.7125z" fill="currentColor"/> <path d="M6 4.246875c0.271875 0 0.496875 0.225 0.496875 0.50625v1.621875c0 0.271875-0.225 0.496875-0.496875 0.496875-0.271875 0-0.496875-0.225-0.496875-0.496875v-1.621875c0-0.28125 0.225-0.50625 0.496875-0.50625z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M4.715625 2.1375c0.590625-0.95625 1.978125-0.95625 2.56875 0l3.7125 6.084375c0.609375 0.99375-0.1125 2.278125-1.284375 2.278125h-7.425c-1.171875 0-1.89375-1.284375-1.284375-2.278125l3.7125-6.084375zM6.43125 2.653125c-0.196875-0.31875-0.665625-0.31875-0.8625 0l-3.7125 6.084375c-0.20625 0.3375 0.0375 0.759375 0.43125 0.759375h7.425c0.39375 0 0.6375-0.421875 0.43125-0.759375l-3.7125-6.084375z" fill="currentColor"/>',
      ],
    })
    var u = n("UM4X"),
      p = n("zLxM"),
      f = n("yi0u"),
      h = n("on57"),
      g = n("fo2r"),
      m = n("PGrW"),
      y = n("AApV"),
      v = n("ho10"),
      x = n("H5Qk"),
      _ = n("VsZQ"),
      w = n("To5n"),
      b = n("rLEB"),
      k = n("SPnB"),
      S = n("ygO2"),
      C = n("MrQ5"),
      I = n("tWaO"),
      A = n("xs0e"),
      E = n("HOLv"),
      T = n("bVeK"),
      R = n("FrrB"),
      j = n("okCa"),
      M = n("JN0s"),
      D = n("zWqe"),
      P = n("UxN3"),
      q = n("KIKs"),
      L = n("aDEf"),
      N = n("IyAC"),
      U = (e) =>
        (0, r.jsxs)("svg", {
          width: 20,
          height: 20,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          ...e,
          children: [
            (0, r.jsx)("path", {
              d: "M4.06639 5.4835C4.25551 4.87895 4.35007 4.57667 4.53238 4.35282C4.69334 4.15518 4.90201 4.00182 5.13869 3.90721C5.40676 3.80005 5.72348 3.80005 6.35692 3.80005H13.6431C14.2765 3.80005 14.5932 3.80005 14.8613 3.90721C15.098 4.00182 15.3067 4.15518 15.4676 4.35282C15.6499 4.57667 15.7445 4.87895 15.9336 5.4835L17.3176 9.90744C17.3858 10.1256 17.4199 10.2347 17.4439 10.3459C17.4652 10.4448 17.4805 10.5448 17.4897 10.6455C17.5 10.7588 17.5 10.8731 17.5 11.1017V12.33C17.5 13.7301 17.5 14.4302 17.2275 14.965C16.9878 15.4354 16.6054 15.8178 16.135 16.0575C15.6002 16.33 14.9001 16.33 13.5 16.33H6.5C5.09987 16.33 4.3998 16.33 3.86502 16.0575C3.39462 15.8178 3.01217 15.4354 2.77248 14.965C2.5 14.4302 2.5 13.7301 2.5 12.33V11.1017C2.5 10.8731 2.5 10.7588 2.51033 10.6455C2.51952 10.5448 2.5348 10.4448 2.55609 10.3459C2.58006 10.2347 2.61418 10.1256 2.68244 9.90744L4.06639 5.4835Z",
              stroke: "currentColor",
              strokeWidth: 1.33,
            }),
            (0, r.jsx)("path", {
              d: "M2.5 10.66H5.96448C6.62751 10.66 7.26339 10.9234 7.73223 11.3923L8.29289 11.9529C8.74564 12.4056 9.35971 12.66 10 12.66C10.6403 12.66 11.2544 12.4056 11.7071 11.9529L12.2678 11.3923C12.7366 10.9234 13.3725 10.66 14.0355 10.66H17.5",
              stroke: "currentColor",
              strokeWidth: 1.33,
            }),
          ],
        }),
      O = n("svjy"),
      z = n("NRR1"),
      H = n("NcGW"),
      W = n("VilR"),
      K = n("UOwN"),
      B = n("zOWn"),
      F = n("s9n8"),
      G = n("Ih0z"),
      $ = n("hlkZ"),
      V = n("AAxy"),
      Y = n("yGJW"),
      Q = n("k6J1"),
      Z = n("OWtl"),
      X = n("akkX"),
      J = n("jc85"),
      ee = n("sMz9"),
      et = n("bIvi"),
      en = n("Qj3r"),
      er = n("meUz"),
      ea = n("HNZf"),
      ei = n("ISnp"),
      eo = n("rvFo"),
      el = n("kK7d")
    function es(e) {
      let t,
        n,
        r,
        i,
        o,
        l = (0, a.c)(14),
        s = (0, g.gh)(Z.u),
        c = (0, g.Ul)(k.chatGptAuthenticatedAccountId$),
        d = (0, g.Ul)(k.chatGptAuthenticatedUserId$),
        u = (0, g.Ul)(k.kf),
        { isProfileVisible: p } = (0, ei.D)(),
        f =
          null != c && null != d
            ? { expectedIdentity: { accountId: c, userId: d }, additionalHeaders: { [er.zBc]: c } }
            : null,
        h = p && null != f,
        m = "loaded" === u.status && "workspace" === u.structure,
        y = e.filter(ed),
        v = `__${c}`
      l[0] !== v
        ? ((t = (e) => {
            let { actorId: t } = e
            return t?.endsWith(v) ? [t.slice(0, -v.length)] : []
          }),
          (l[0] = v),
          (l[1] = t))
        : (t = l[1])
      let x = [...new Set(y.flatMap(t))].slice(0, 100).sort(),
        _ = (0, en.I)({
          queryKey: ["activity-workspace-photos", c, d, x],
          enabled: h && m && x.length > 0,
          queryFn: async (e) => {
            let { signal: t } = e
            return null == c || null == f
              ? []
              : (
                  await el.CodexRequest.safeGet("/accounts/{account_id}/users", {
                    ...f,
                    parameters: {
                      path: { account_id: c },
                      query: {
                        selected_ids: x,
                        offset: 0,
                        limit: x.length,
                        include_total: !1,
                        include_profile_photos: !0,
                      },
                    },
                    signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
                  })
                ).items
          },
          staleTime: eo.D.THIRTY_SECONDS,
          retry: !1,
        })
      l[2] !== m || l[3] !== _ ? ((n = m && _.isSuccess ? _.data : []), (l[2] = m), (l[3] = _), (l[4] = n)) : (n = l[4])
      let w = new Map(n.flatMap(ec))
      l[5] !== c || l[6] !== d ? ((r = ["activity-page-photos", c, d]), (l[5] = c), (l[6] = d), (l[7] = r)) : (r = l[7])
      let b =
        h &&
        !(m && x.length > 0 && _.isPending) &&
        y.some((e) => {
          let { actorId: t, pageId: n } = e
          return null != t && null != n && !w.has(t)
        })
      ;(l[8] !== f
        ? ((i = async (e) => {
            let { signal: t } = e
            return null == f
              ? { items: [] }
              : el.CodexRequest.safeGet("/pages/catalog", {
                  ...f,
                  parameters: {
                    query: {
                      limit: 50,
                      include_shared_with_me: !0,
                      include_identity_details: !0,
                      include_sharing_details: !0,
                    },
                  },
                  signal: t,
                })
          }),
          (l[8] = f),
          (l[9] = i))
        : (i = l[9]),
        l[10] !== r || l[11] !== b || l[12] !== i
          ? ((o = { queryKey: r, enabled: b, queryFn: i, staleTime: eo.D.THIRTY_SECONDS, retry: !1 }),
            (l[10] = r),
            (l[11] = b),
            (l[12] = i),
            (l[13] = o))
          : (o = l[13]))
      let S = (0, en.I)(o),
        C = new Map()
      for (let { id: t, actorId: n, pageId: r, resourceId: a, resourceKind: i, groupReadToken: o, avatarUrl: l } of e) {
        if (null == n || !h) continue
        if (void 0 !== o) {
          l && !l.startsWith("https://cdn.auth0.com/avatars/") && C.set(t, l)
          continue
        }
        let e = S.isSuccess ? S.data.items.find((e) => e.id === r) : void 0,
          c = [e?.owner, e?.shared_by].find((e) => e?.kind === "user" && e.id === n),
          d = w.get(n) ?? c?.avatar_url,
          u = r ?? ("space" === i ? a : null)
        if (null == d && null != u) {
          let { queryKey: e } = s.query.snapshot(ea.e2, { type: null == r ? "space" : "page", id: u }),
            t = s.queryClient.getQueryCache().find({ queryKey: e, exact: !0 })
          t?.state.status !== "success" ||
            t.isStaleByTime(eo.D.THIRTY_SECONDS) ||
            (d = t.state.data?.shares.find(
              (e) =>
                "active" === e.status &&
                "principal" === e.recipient.recipient_type &&
                "user" === e.recipient.principal_type &&
                e.recipient.principal_id === n,
            )?.recipient_avatar_url)
        }
        d && !d.startsWith("https://cdn.auth0.com/avatars/") && C.set(t, d)
      }
      return C
    }
    function ec(e) {
      return e.profile_picture_url && !e.profile_picture_url.startsWith("https://cdn.auth0.com/avatars/")
        ? [[e.account_user_id, e.profile_picture_url]]
        : []
    }
    function ed(e) {
      return void 0 === e.groupReadToken
    }
    var eu = n("YklL"),
      ep = n("FRRI"),
      ef = n("ZAqb"),
      eh = n("nFUu"),
      eg = n("P1uk"),
      em = n("RaVl"),
      ey = n("RO6a"),
      ev = n("PC7y"),
      ex = n("RU3e")
    function e_(e) {
      let t,
        n,
        i,
        o = (0, a.c)(4),
        { className: l } = e,
        s = void 0 === l ? "size-[18px]" : l
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)("path", {
              d: "M12.498 6.90887C12.7094 6.60867 13.1245 6.53642 13.4248 6.74774C13.7249 6.95913 13.7971 7.37424 13.5859 7.6745L9.62695 13.2995C9.51084 13.4644 9.32628 13.5681 9.125 13.5807C8.94863 13.5918 8.77583 13.5319 8.64453 13.4167L8.59082 13.364L6.50781 11.072L6.42773 10.9645C6.26956 10.6986 6.31486 10.3488 6.55273 10.1325C6.79045 9.91663 7.14198 9.9053 7.3916 10.0876L7.49219 10.1774L9.0166 11.8542L12.498 6.90887Z",
            })),
            (n = (0, r.jsx)("path", {
              fillRule: "evenodd",
              clipRule: "evenodd",
              d: "M10.3333 2.08496C14.7046 2.08496 18.2483 5.62867 18.2483 10C18.2483 14.3713 14.7046 17.915 10.3333 17.915C5.96192 17.915 2.41821 14.3713 2.41821 10C2.41821 5.62867 5.96192 2.08496 10.3333 2.08496ZM10.3333 3.41504C6.69646 3.41504 3.74829 6.3632 3.74829 10C3.74829 13.6368 6.69646 16.585 10.3333 16.585C13.97 16.585 16.9182 13.6368 16.9182 10C16.9182 6.3632 13.97 3.41504 10.3333 3.41504Z",
            })),
            (o[0] = t),
            (o[1] = n))
          : ((t = o[0]), (n = o[1])),
        o[2] !== s
          ? ((i = (0, r.jsxs)("svg", {
              "aria-hidden": !0,
              className: s,
              fill: "currentColor",
              viewBox: "0 0 20 20",
              children: [t, n],
            })),
            (o[2] = s),
            (o[3] = i))
          : (i = o[3]),
        i
      )
    }
    function ew(e) {
      let t,
        n,
        i = (0, a.c)(3),
        { className: o } = e,
        l = void 0 === o ? "size-[18px]" : o
      return (
        i[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((t = (0, r.jsx)("path", {
              d: "M14.0857 8.74999C14.0857 5.80355 11.6972 3.41503 8.75073 3.41503C5.80429 3.41503 3.41577 5.80355 3.41577 8.74999C3.41577 11.6964 5.80429 14.085 8.75073 14.085C11.6972 14.085 14.0857 11.6964 14.0857 8.74999ZM15.4158 8.74999C15.4158 10.3539 14.848 11.8245 13.9041 12.9746L13.9705 13.0303L16.9705 16.0303L17.0564 16.1338C17.2269 16.3919 17.1977 16.7434 16.9705 16.9707C16.7432 17.1975 16.3925 17.226 16.1345 17.0557L16.03 16.9707L13.03 13.9707L12.9753 13.9033C11.8253 14.8472 10.3547 15.415 8.75073 15.415C5.06975 15.415 2.08569 12.431 2.08569 8.74999C2.08569 5.06901 5.06975 2.08495 8.75073 2.08495C12.4317 2.08495 15.4158 5.06901 15.4158 8.74999Z",
            })),
            (i[0] = t))
          : (t = i[0]),
        i[1] !== l
          ? ((n = (0, r.jsx)("svg", {
              "aria-hidden": !0,
              className: l,
              fill: "currentColor",
              viewBox: "0 0 20 20",
              children: t,
            })),
            (i[1] = l),
            (i[2] = n))
          : (n = i[2]),
        n
      )
    }
    var eb = n("eIeP"),
      ek = n("rLnD"),
      eS = n("yYNr"),
      eC = n("BVar"),
      eI = n("TkkN")
    let eA =
        "mx-0! min-h-8! h-auto! px-[9px]! py-1.5! rounded-[7px]! text-[13px]! font-normal! leading-[18px]! data-highlighted:bg-(--color-background-activity-hover)!",
      eE = (0, x.YK)({
        home: { id: "codex.activity.backHome", defaultMessage: "Back to chats" },
        readAll: { id: "codex.activity.readAll", defaultMessage: "Mark all as read" },
        filters: { id: "codex.activity.filters", defaultMessage: "Filter notifications" },
        type: { id: "codex.activity.filters.type", defaultMessage: "Notification type" },
        search: { id: "codex.activity.search", defaultMessage: "Search notifications" },
        close: { id: "codex.activity.closeSearch", defaultMessage: "Close search" },
        unread: { id: "codex.activity.unreadOnly", defaultMessage: "Unread only" },
        caughtUp: { id: "codex.activity.caughtUp", defaultMessage: "You\u2019re all caught up" },
        empty: { id: "codex.activity.none", defaultMessage: "No notifications yet" },
        emptyDescription: {
          id: "codex.activity.empty.description",
          defaultMessage: "New workspace notifications will appear here",
        },
        searchHint: { id: "codex.activity.empty.searchHint", defaultMessage: "Try another name or keyword." },
        filterHint: {
          id: "codex.activity.empty.filterHint",
          defaultMessage: "Try choosing a different notification filter",
        },
        caughtUpDescription: {
          id: "codex.activity.empty.unreadHint",
          defaultMessage: "New notifications will appear here.",
        },
        now: { id: "codex.activity.row.now", defaultMessage: "Now" },
        goTo: { id: "codex.activity.row.goTo", defaultMessage: "Go to" },
        copyLink: { id: "codex.activity.row.copyLink", defaultMessage: "Copy link" },
        unreadDot: { id: "codex.activity.row.unread", defaultMessage: "Unread" },
        noMatches: { id: "codex.activity.noMatches", defaultMessage: "No matching notifications" },
        more: { id: "codex.activity.more", defaultMessage: "Show more" },
        loading: { id: "codex.activity.loading", defaultMessage: "Loading notifications\u2026" },
        error: { id: "codex.activity.loadError", defaultMessage: "Couldn\u2019t load notifications" },
        openSpace: { id: "codex.activity.detail.openSpace", defaultMessage: "Open Space" },
        openPage: { id: "codex.activity.detail.openPage", defaultMessage: "Open Page" },
        reviewRequest: { id: "codex.activity.detail.reviewRequest", defaultMessage: "Review request" },
        destinationUnavailable: {
          id: "codex.activity.detail.destinationUnavailable",
          defaultMessage: "This destination is unavailable.",
        },
        retry: { id: "codex.activity.retry", defaultMessage: "Try again" },
      }),
      eT = "button[data-activity-id]",
      eR = (0, g.un)(Z.u, ({ get: e }) => {
        let t,
          n = e(eS.eI)
        if (null == n) return []
        let r = e(O.g),
          a = e(k.chatGptAuthenticatedAccountId$),
          i = e(k.chatGptAuthenticatedUserId$)
        if (n.grouped) {
          let a = e(k.MS) ? e(k.o8) : e(z.jv)
          t =
            n.query.data?.pages.flatMap(
              (t) =>
                t?.items.map((t) => {
                  switch (t.type) {
                    case "notification_group":
                      return (0, ef.oh)(t, r)
                    case "page_activity":
                      return (0, ef.Go)(t, r, a, (t, n) => e(V.bx, { conversationId: t, ownerName: n }))
                    case "notification":
                      return (0, ef.LM)(t, void 0, r)
                  }
                }) ?? [],
            ) ?? []
        } else {
          let a = new Map(e(eS.Uv, !1).data?.pages.flatMap((e) => e.items.map((e) => [e.notification_id, e])))
          t = n.query.data?.pages.flatMap((e) => e.items.map((e) => (0, ef.LM)(e, a.get(e.notification_id), r))) ?? []
        }
        let o = new Set()
        return t
          .filter((e) => !o.has(e.id) && (o.add(e.id), !0))
          .map((t) => {
            if (!a || !i) return t
            let { destination: n } = t
            if ("page" === t.resourceKind && "page-access-review" === n.type) {
              let r = (0, em.GO)(t.pageId, n.reviewPath, a, e(k.MS))
              if (null == r) return t
              let i = e($.VB, r.pageId),
                o = i.isSuccess ? i.data?.metadata : null
              if (o?.access.can_read && null == o.deleted_at && o.title?.trim()) return { ...t, context: o.title }
            } else if (
              ("space-share" === n.type || ("page" === t.resourceKind && "page-share" === n.type)) &&
              n.invitationId
            ) {
              let r
              if ("space-share" === n.type) r = { kind: "space", id: n.spaceId }
              else {
                if (!t.pageId) return t
                r = { kind: "page", id: t.pageId }
              }
              let { data: o, isSuccess: l } = e(W.x, {
                accountId: a,
                userId: i,
                target: r,
                invitationId: n.invitationId,
              })
              if (!l || null == o) return t
              let { resource_appearance: s, resource_name: c } = o,
                { title: d, emoji: u } = null == s && c ? (0, f.OdJ)(c) : { title: c }
              return {
                ...t,
                context: d?.trim() || t.context,
                resourceSymbol: (0, G.rL)(s) ?? (u ? { kind: "emoji", value: u } : void 0),
              }
            }
            return t
          })
      })
    function ej() {
      let e,
        t = (0, a.c)(4),
        n = (0, w.zy)(),
        i = n.state?.activityInbox,
        o = (0, g.Ul)(Q.h7),
        l = (0, g.Ul)(ek.fy)
      return (
        t[0] !== i || t[1] !== l || t[2] !== o
          ? ((e = l && (0, ev.IC)(i, o) ? (0, r.jsx)(eD, {}) : (0, r.jsx)(w.C5, { to: "/", replace: !0 })),
            (t[0] = i),
            (t[1] = l),
            (t[2] = o),
            (t[3] = e))
          : (e = t[3]),
        e
      )
    }
    function eM() {
      let e,
        t = (0, a.c)(2),
        n = (0, g.Ul)(eg.Lc)
      return (
        t[0] !== n ? ((e = n ? (0, r.jsx)(eU, { ...n }) : (0, r.jsx)(eD, {})), (t[0] = n), (t[1] = e)) : (e = t[1]),
        e
      )
    }
    function eD() {
      let e,
        t,
        n,
        o = (0, a.c)(6),
        l = (0, _.A)(),
        s = (0, m.L7)((0, i.yv)(eS.Sp))
      return (
        o[0] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, r.jsx)(U, {
              "aria-hidden": "true",
              className: "size-24 text-tertiary [&_path]:[vector-effect:non-scaling-stroke]",
            })),
            (o[0] = e))
          : (e = o[0]),
        o[1] !== s || o[2] !== l
          ? ((t =
              null == s
                ? null
                : l.formatMessage(
                    {
                      id: "codex.activity.unselected.unreadCount",
                      defaultMessage:
                        "{count, plural, =0 {No unread notifications} one {# unread notification} other {# unread notifications}}",
                    },
                    { count: s },
                  )),
            (o[1] = s),
            (o[2] = l),
            (o[3] = t))
          : (t = o[3]),
        o[4] !== t
          ? ((n = (0, r.jsx)(R.A, { layout: "page", title: null, illustration: e, description: t })),
            (o[4] = t),
            (o[5] = n))
          : (n = o[5]),
        n
      )
    }
    function eP(e, t) {
      "Escape" === t.key &&
        null != e.get(eg.Lc) &&
        (t.stopPropagation(),
        t.currentTarget.ownerDocument
          .querySelector('button[data-activity-id][aria-current="page"]')
          ?.focus({ preventScroll: !0 }),
        (0, eg.Zv)(e, null))
    }
    function eq(e) {
      let t,
        n,
        d,
        u,
        p,
        f,
        x,
        b,
        k,
        A,
        E,
        R,
        L,
        N,
        U,
        O,
        z,
        H,
        W,
        K,
        B,
        G,
        V,
        Q,
        en,
        er,
        ea,
        ei,
        eo,
        el,
        ec,
        ed,
        eb,
        ek,
        ej,
        eM,
        eD,
        eq,
        eN,
        eK,
        eF,
        eG,
        e$,
        eV,
        eY,
        eQ,
        eZ,
        eX,
        eJ,
        e0,
        e1,
        e2,
        e5,
        e3,
        e7,
        e8,
        e4,
        e6,
        e9,
        te,
        tt,
        tn,
        tr,
        ta,
        ti,
        to,
        tl,
        ts,
        tc,
        td,
        tu,
        tp,
        tf,
        th,
        tg,
        tm,
        ty,
        tv,
        tx = (0, a.c)(243),
        { showBack: t_, NativeList: tw } = e,
        tb = (0, g.gh)(Z.u),
        tk = tw ?? eh._0,
        tS = (0, _.A)(),
        tC = (0, w.Zp)(),
        tI = (0, w.zy)(),
        tA = (0, q.wv)(),
        tE = (0, g.Ul)($.DO),
        tT = (0, g.Ul)(eS.eI)?.query,
        tR = (0, m.L7)((0, i.yv)(eS.Sp)),
        tj = (0, g.Ul)(eR),
        tM = (0, g.Ul)(ep.kv),
        { category: tD, unreadOnly: tP } = (0, g._U)(null == tM ? null : ep.DL, tM ?? "") ?? ep.S7,
        [tq, tL] = (0, y.useState)(null),
        tN = (0, g.Ul)(eg.Lc),
        tU = !(0, g.Ul)(eg.d9) && null != tN,
        [tO, tz] = (0, y.useState)(null),
        tH = (0, g.Ul)(eg.T3),
        tW = (0, y.useRef)(null),
        [tK, tB] = (0, y.useState)(null),
        [tF, tG] = (0, y.useState)(!1),
        [t$, tV] = (0, y.useState)(0),
        tY = (0, y.useRef)(null),
        tQ = (0, y.useRef)(null),
        tZ = (0, y.useRef)(null),
        tX = (0, y.useRef)(null),
        tJ = tq?.trim().toLocaleLowerCase() ?? "",
        t0 = tP ? `${tD}:${tJ}` : null,
        [t1, t2] = (0, y.useState)(null),
        t5 = t1?.key === t0 ? t1.ids : null,
        t3 = tj.filter(
          (e) =>
            (!tP || e.unread || t5?.has(e.id)) &&
            ("all" === tD || tD === e.category) &&
            (!tJ || [e.headline, e.context, e.body].some((e) => e.toLocaleLowerCase().includes(tJ))),
        )
      null == t0
        ? null != t1 && t2(null)
        : (t5?.size !== t3.length || t3.some((e) => !t5.has(e.id))) && t2({ key: t0, ids: new Set(t3.map(eL)) })
      let t7 = es(t3)
      ;(tx[0] !== tK || tx[1] !== tI || tx[2] !== tC || tx[3] !== tH
        ? ((t = () => {
            let e = (0, ev.p0)(tI)
            if (e?.origin == null || e.notificationId !== tK || tH !== tK) return
            let { pathname: t, search: n, hash: r } = tI
            tC(
              { pathname: t, search: n, hash: r },
              { replace: !0, state: { ...tI.state, activityInbox: void 0, activityPage: { ...e, origin: null } } },
            )
          }),
          (n = [tK, tI, tC, tH]),
          (tx[0] = tK),
          (tx[1] = tI),
          (tx[2] = tC),
          (tx[3] = tH),
          (tx[4] = t),
          (tx[5] = n))
        : ((t = tx[4]), (n = tx[5])),
        (0, y.useEffect)(t, n))
      let t8 = tj[0]?.id,
        t4 = tj[0]?.kind === "workspace_join_requested" ? tj[0].createdAt : void 0,
        t6 = (0, y.useRef)(null)
      ;(tx[6] !== tb
        ? ((d = () => {
            let e = t6.current
            if (null != e)
              return (0, eC.lb)(tb, e, () => {
                ;((0, eC.WE)(tb, "new_ui_visible", { inbox_surface: "sidebar" }),
                  (0, eC.WE)(tb, "inbox_visible", { inbox_surface: "sidebar" }))
              })
          }),
          (u = [tb]),
          (tx[6] = tb),
          (tx[7] = d),
          (tx[8] = u))
        : ((d = tx[7]), (u = tx[8])),
        (0, y.useEffect)(d, u),
        tx[9] !== tb
          ? ((p = () => {
              var e
              let t, n
              return (
                (e = (e) => (0, Y.yy)(tb, o.CodexSpacesNotificationRowEngagement, e)),
                (t = new Map()),
                (n = new Map()),
                {
                  observe(r) {
                    let a = r?.dataset.activityId
                    if (null == r || null == a || t.has(a)) return
                    let i = (function (e, t, n) {
                      let r
                      if ("u" < typeof IntersectionObserver) return
                      let a = t.ownerDocument,
                        i = !1,
                        o = new IntersectionObserver(
                          (e) => {
                            ;((r = e.at(-1)), s())
                          },
                          { threshold: 0.5 },
                        ),
                        l = e.watch(({ get: e }) => {
                          !0 === e(ex.$O) && s()
                        })
                      function s() {
                        !i &&
                          r?.isIntersecting === !0 &&
                          !(r.intersectionRatio < 0.5) &&
                          "hidden" !== a.visibilityState &&
                          t.isConnected &&
                          t.checkVisibility?.({ checkOpacity: !0, visibilityProperty: !0 }) &&
                          !0 === e.get(ex.$O) &&
                          null == t.closest('[inert], [hidden], [aria-hidden="true"]') &&
                          (d(), n())
                      }
                      function c() {
                        ;((r = void 0),
                          o.disconnect(),
                          o.takeRecords(),
                          i || "visible" !== a.visibilityState || o.observe(t))
                      }
                      function d() {
                        i || ((i = !0), o.disconnect(), a.removeEventListener("visibilitychange", c), l())
                      }
                      return (
                        a.addEventListener("visibilitychange", c),
                        c(),
                        {
                          dispose: d,
                          flushPending() {
                            let e = o.takeRecords().at(-1)
                            null != e && ((r = e), s())
                          },
                        }
                      )
                    })(tb, r, () => {
                      if ((n.delete(a), t.has(a))) return
                      let r = crypto.randomUUID()
                      ;(t.set(a, { id: r, clicked: !1 }), e({ action: "impression", impressionId: r }))
                    })
                    if (null != i)
                      return (
                        n.set(a, i),
                        () => {
                          ;(n.get(a) === i && n.delete(a), i.dispose())
                        }
                      )
                  },
                  click(r) {
                    n.get(r)?.flushPending()
                    let a = t.get(r)
                    null == a || a.clicked || ((a.clicked = !0), e({ action: "click", impressionId: a.id }))
                  },
                  reset() {
                    for (let e of n.values()) e.dispose()
                    ;(n.clear(), t.clear())
                  },
                }
              )
            }),
            (tx[9] = tb),
            (tx[10] = p))
          : (p = tx[10]))
      let [t9] = (0, y.useState)(p)
      ;(tx[11] !== t9.reset ? ((f = () => t9.reset), (tx[11] = t9.reset), (tx[12] = f)) : (f = tx[12]),
        tx[13] !== t9 ? ((x = [t9]), (tx[13] = t9), (tx[14] = x)) : (x = tx[14]),
        (0, y.useLayoutEffect)(f, x))
      let ne = t3[0]?.id,
        nt = t3[0]?.kind
      ;(tx[15] !== ne || tx[16] !== nt || tx[17] !== tb
        ? ((b = () => {
            let e = tY.current?.querySelector(eT)
            if (null != ne && null != nt && null != e) return (0, eC.jW)(tb, e, nt, "sidebar")
          }),
          (k = [tb, ne, nt]),
          (tx[15] = ne),
          (tx[16] = nt),
          (tx[17] = tb),
          (tx[18] = b),
          (tx[19] = k))
        : ((b = tx[18]), (k = tx[19])),
        (0, y.useEffect)(b, k))
      let nn = t3[0]?.unread === !0,
        nr = t3[0]?.id === t8 ? tT?.data?.pages[0]?.items[0] : void 0
      ;(tx[20] !== tb || tx[21] !== nr || tx[22] !== nn
        ? ((A = () => {
            let e = tY.current?.querySelector(eT)
            if (null != nr && null != e) return (0, eC.nn)(tb, nr, e, nn)
          }),
          (E = [tb, nr, nn]),
          (tx[20] = tb),
          (tx[21] = nr),
          (tx[22] = nn),
          (tx[23] = A),
          (tx[24] = E))
        : ((A = tx[23]), (E = tx[24])),
        (0, y.useEffect)(A, E),
        tx[25] !== tj || tx[26] !== tN || tx[27] !== t4 || tx[28] !== t8
          ? ((R = () => {
              let e = tY.current,
                t = tQ.current
              if (t?.top && t8 && (null != tN || (e?.scrollTop ?? 0) > 32)) {
                let n =
                  t.top !== t8
                    ? tj.findIndex((e) => e.id === t.top)
                    : Number(null != t4 && null != t.latestJoin && Date.parse(t4) > Date.parse(t.latestJoin))
                n > 0 && (tV((e) => e + n), null != e && (e.scrollTop = e.scrollTop + (e.scrollHeight - t.height)))
              }
              tQ.current = { top: t8, latestJoin: t4, height: e?.scrollHeight ?? 0 }
            }),
            (L = [tj, tN, t8, t4]),
            (tx[25] = tj),
            (tx[26] = tN),
            (tx[27] = t4),
            (tx[28] = t8),
            (tx[29] = R),
            (tx[30] = L))
          : ((R = tx[29]), (L = tx[30])),
        (0, y.useLayoutEffect)(R, L),
        tx[31] !== tb
          ? ((N = () => {
              ;((0, eg.Zv)(tb, null), tV(0), tY.current?.scrollTo({ top: 0 }))
            }),
            (tx[31] = tb),
            (tx[32] = N))
          : (N = tx[32]))
      let na = N
      tx[33] !== tb
        ? ((U = () => {
            ;(tG(!0), (0, ey.K)(tb).finally(() => tG(!1)))
          }),
          (tx[33] = tb),
          (tx[34] = U))
        : (U = tx[34])
      let ni = U
      tx[35] !== t9 || tx[36] !== tb
        ? ((O = (e) => {
            t9.click(e.id)
            let t = (0, eu.h$)(tb, e)
            return (e.unread && "page-access-review" !== e.destination.type && (0, ey.$)(tb, e), t)
          }),
          (tx[35] = t9),
          (tx[36] = tb),
          (tx[37] = O))
        : (O = tx[37])
      let no = O
      tx[38] !== tE || tx[39] !== no || tx[40] !== tC || tx[41] !== t3 || tx[42] !== tb
        ? ((z = (e, t, n) => {
            let r = t3.find((t) => t.id === e)
            if (null == r || !tb.get(eg.oz) || tb.get($.DO) !== tE || !n()) return
            let a = (0, em.wT)(tb, r)
            null != a &&
              ("go-to" === t
                ? eW(tb, tC, r, no(r))
                : null != a.href &&
                  (0, ee.lW)(a.href).then((e) => {
                    e && n() && (0, X.o)(tb)
                  }))
          }),
          (tx[38] = tE),
          (tx[39] = no),
          (tx[40] = tC),
          (tx[41] = t3),
          (tx[42] = tb),
          (tx[43] = z))
        : (z = tx[43])
      let nl = (0, et.K)(z)
      tx[44] !== tE || tx[45] !== tb || tx[46] !== nl
        ? ((H = (e) => {
            let t = tb.get(eg.DX),
              n = () => null != t && tb.get(eg.DX) === t && tb.get($.DO) === tE,
              r = n() ? (0, em.wT)(tb, e) : null
            if (null == r) return []
            let a = [{ id: "go-to", message: eE.goTo, icon: T.GRR, onSelect: () => nl(e.id, "go-to", n) }]
            return (
              null != r.href &&
                a.push({
                  id: "copy-link",
                  message: eE.copyLink,
                  icon: T.ibM,
                  onSelect: () => nl(e.id, "copy-link", n),
                }),
              a
            )
          }),
          (tx[44] = tE),
          (tx[45] = tb),
          (tx[46] = nl),
          (tx[47] = H))
        : (H = tx[47])
      let ns = H,
        nc = eE.empty,
        nd = eE.emptyDescription,
        nu = T.pNW,
        np = tT?.isSuccess && !tT.isPlaceholderData && null != tT.data.pages[0],
        nf = null == tT || tT.isPending
      tT?.isError
        ? (nc = eE.error)
        : tJ || "all" !== tD
          ? ((nc = eE.noMatches), (nd = tJ ? eE.searchHint : eE.filterHint), (nu = tJ ? ew : T.uG0))
          : tP && ((nc = eE.caughtUp), (nd = eE.caughtUpDescription), (nu = e_))
      let nh = tS.formatMessage
      tx[48] !== nh ? ((W = nh(eE.home)), (tx[48] = nh), (tx[49] = W)) : (W = tx[49])
      let ng = W
      tx[50] !== nh ? ((K = nh(eE.readAll)), (tx[50] = nh), (tx[51] = K)) : (K = tx[51])
      let nm = K
      if (
        tx[52] !== tj.length ||
        tx[53] !== ng ||
        tx[54] !== tD ||
        tx[55] !== tR ||
        tx[56] !== tS ||
        tx[57] !== nh ||
        tx[58] !== tI.key ||
        tx[59] !== tF ||
        tx[60] !== tC ||
        tx[61] !== ni ||
        tx[62] !== nm ||
        tx[63] !== tb ||
        tx[64] !== tq ||
        tx[65] !== t_ ||
        tx[66] !== tP
      ) {
        let e,
          t,
          n,
          a,
          i = nh(eE.filters),
          o = (eo = null != tq) ? eE.close : eE.search
        ;(tx[90] !== nh || tx[91] !== o ? ((e = nh(o)), (tx[90] = nh), (tx[91] = o), (tx[92] = e)) : (e = tx[92]),
          (ei = e),
          (ea = tP || "all" !== tD))
        let d = [i]
        ;(tP && d.push(nh(eE.unread)),
          "all" !== tD && d.push(nh(ef.gx[tD])),
          (eF = tI.key),
          tx[93] !== nh ? ((eG = nh(eI.v)), (tx[93] = nh), (tx[94] = eG)) : (eG = tx[94]),
          (e$ = "flex h-full min-h-0 min-w-0 flex-col overflow-hidden font-openai-sans"),
          (er = J.ic),
          (en = J.SQ),
          tx[95] !== ng || tx[96] !== tC || tx[97] !== tb || tx[98] !== t_
            ? ((eN =
                t_ &&
                (0, r.jsx)(l.m, {
                  content: ng,
                  children: (0, r.jsx)(J.sH, {
                    uniform: !0,
                    "aria-label": ng,
                    onClick: () => (0, eg.MC)(tb, tC),
                    children: (0, r.jsx)(P.b5, { icon: { 16: T.tOb, 20: T.mSV } }),
                  }),
                })),
              (tx[95] = ng),
              (tx[96] = tC),
              (tx[97] = tb),
              (tx[98] = t_),
              (tx[99] = eN))
            : (eN = tx[99]),
          tx[100] !== nh ? ((t = nh(eI.v)), (tx[100] = nh), (tx[101] = t)) : (t = tx[101]),
          tx[102] !== t
            ? ((eK = (0, r.jsx)("h2", {
                ref: t6,
                className: "flex min-w-0 flex-1",
                children: (0, r.jsx)(J.Pr, { as: "span", children: t }),
              })),
              (tx[102] = t),
              (tx[103] = eK))
            : (eK = tx[103]),
          (Q = J.vi))
        let u = !tR || 0 === tj.length || tF
        ;(tx[104] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, r.jsx)(P.b5, { icon: { assets: { 16: s.t, 20: c.Y }, ariaHidden: !0 } })), (tx[104] = n))
          : (n = tx[104]),
          tx[105] !== ni || tx[106] !== nm || tx[107] !== u
            ? ((a = (0, r.jsx)(J.sH, { uniform: !0, "aria-label": nm, disabled: u, onClick: ni, children: n })),
              (tx[105] = ni),
              (tx[106] = nm),
              (tx[107] = u),
              (tx[108] = a))
            : (a = tx[108]),
          tx[109] !== nm || tx[110] !== a
            ? ((eq = (0, r.jsx)(l.m, { content: nm, children: a })), (tx[109] = nm), (tx[110] = a), (tx[111] = eq))
            : (eq = tx[111]),
          (V = C.Ab),
          (eb = "end"),
          (ek = "bottom"),
          (ej = 6),
          (eM = "opaque"),
          (eD =
            "w-[184px]! m-0! p-1! border border-border-subtle! rounded-xl! bg-surface-elevated! font-(family-name:--font-openai-sans) [--app-menu-gutter:4px] [--app-menu-separator-gutter:0px] [--app-menu-separator-inset:0px] light:shadow-[0_16px_48px_#0000000d,0_2px_8px_#00000008]"),
          (G = l.m),
          (ed = i),
          (B = J.sH),
          (el = !0),
          (ec = tS.formatList(d, { type: "unit" })),
          (tx[52] = tj.length),
          (tx[53] = ng),
          (tx[54] = tD),
          (tx[55] = tR),
          (tx[56] = tS),
          (tx[57] = nh),
          (tx[58] = tI.key),
          (tx[59] = tF),
          (tx[60] = tC),
          (tx[61] = ni),
          (tx[62] = nm),
          (tx[63] = tb),
          (tx[64] = tq),
          (tx[65] = t_),
          (tx[66] = tP),
          (tx[67] = B),
          (tx[68] = G),
          (tx[69] = V),
          (tx[70] = Q),
          (tx[71] = en),
          (tx[72] = er),
          (tx[73] = ea),
          (tx[74] = ei),
          (tx[75] = eo),
          (tx[76] = el),
          (tx[77] = ec),
          (tx[78] = ed),
          (tx[79] = eb),
          (tx[80] = ek),
          (tx[81] = ej),
          (tx[82] = eM),
          (tx[83] = eD),
          (tx[84] = eq),
          (tx[85] = eN),
          (tx[86] = eK),
          (tx[87] = eF),
          (tx[88] = eG),
          (tx[89] = e$))
      } else
        ((B = tx[67]),
          (G = tx[68]),
          (V = tx[69]),
          (Q = tx[70]),
          (en = tx[71]),
          (er = tx[72]),
          (ea = tx[73]),
          (ei = tx[74]),
          (eo = tx[75]),
          (el = tx[76]),
          (ec = tx[77]),
          (ed = tx[78]),
          (eb = tx[79]),
          (ek = tx[80]),
          (ej = tx[81]),
          (eM = tx[82]),
          (eD = tx[83]),
          (eq = tx[84]),
          (eN = tx[85]),
          (eK = tx[86]),
          (eF = tx[87]),
          (eG = tx[88]),
          (e$ = tx[89]))
      let ny = ea || void 0
      ;(tx[112] === Symbol.for("react.memo_cache_sentinel")
        ? ((eV = (0, r.jsx)(P.b5, { icon: { 16: T.uG0, 20: T.FuZ } })), (tx[112] = eV))
        : (eV = tx[112]),
        tx[113] !== B || tx[114] !== el || tx[115] !== ec || tx[116] !== ny
          ? ((eY = (0, r.jsx)(B, { uniform: el, "aria-label": ec, selected: ny, children: eV })),
            (tx[113] = B),
            (tx[114] = el),
            (tx[115] = ec),
            (tx[116] = ny),
            (tx[117] = eY))
          : (eY = tx[117]),
        tx[118] !== G || tx[119] !== ed || tx[120] !== eY
          ? ((eQ = (0, r.jsx)(G, { content: ed, children: eY })),
            (tx[118] = G),
            (tx[119] = ed),
            (tx[120] = eY),
            (tx[121] = eQ))
          : (eQ = tx[121]),
        tx[122] !== tM || tx[123] !== tb
          ? ((eZ = (e) => {
              null != tM && tb.set(ep.DL, tM, (t) => ({ ...t, unreadOnly: !0 === e }))
            }),
            (tx[122] = tM),
            (tx[123] = tb),
            (tx[124] = eZ))
          : (eZ = tx[124]),
        tx[125] !== nh ? ((eX = nh(eE.unread)), (tx[125] = nh), (tx[126] = eX)) : (eX = tx[126]),
        tx[127] !== eZ || tx[128] !== eX || tx[129] !== tP
          ? ((eJ = (0, r.jsx)(C.ms.CheckboxItem, {
              checked: tP,
              indicator: "switch",
              className: eA,
              switchClassName:
                "h-[14px]! w-[23px]! px-0.5 bg-(--color-text-activity-context)! data-[state=checked]:justify-end data-[state=checked]:bg-text!",
              switchThumbClassName: "static! size-2.5! translate-none! border-0! bg-surface-elevated! shadow-none!",
              onCheckedChange: eZ,
              children: eX,
            })),
            (tx[127] = eZ),
            (tx[128] = eX),
            (tx[129] = tP),
            (tx[130] = eJ))
          : (eJ = tx[130]),
        tx[131] === Symbol.for("react.memo_cache_sentinel")
          ? ((e0 = (0, r.jsx)("div", { "aria-hidden": !0, className: "my-[3px] h-px bg-border-subtle" })),
            (tx[131] = e0))
          : (e0 = tx[131]),
        tx[132] !== nh ? ((e1 = nh(eE.type)), (tx[132] = nh), (tx[133] = e1)) : (e1 = tx[133]),
        tx[134] !== tM || tx[135] !== tb
          ? ((e2 = (e) => {
              null != tM && (0, ep.UT)(e) && tb.set(ep.DL, tM, (t) => ({ ...t, category: e }))
            }),
            (tx[134] = tM),
            (tx[135] = tb),
            (tx[136] = e2))
          : (e2 = tx[136]),
        tx[137] !== nh ? ((e5 = nh(eE.type)), (tx[137] = nh), (tx[138] = e5)) : (e5 = tx[138]),
        tx[139] !== e5
          ? ((e3 = (0, r.jsx)(C.ms.SectionLabel, {
              className:
                "m-0! px-[9px]! pt-1.5! pb-0.5! text-[11px]! leading-4! font-normal! text-(--color-text-activity-context)!",
              children: e5,
            })),
            (tx[139] = e5),
            (tx[140] = e3))
          : (e3 = tx[140]),
        tx[141] !== nh
          ? ((e7 = Object.entries(ef.gx).map((e) => {
              let [t, n] = e
              return (0, r.jsx)(C.ms.RadioItem, { value: t, variant: "chatgpt", className: eA, children: nh(n) }, t)
            })),
            (tx[141] = nh),
            (tx[142] = e7))
          : (e7 = tx[142]),
        tx[143] !== tD || tx[144] !== e1 || tx[145] !== e2 || tx[146] !== e3 || tx[147] !== e7
          ? ((e8 = (0, r.jsxs)(C.ms.RadioGroup, {
              "aria-label": e1,
              value: tD,
              onValueChange: e2,
              children: [e3, e7],
            })),
            (tx[143] = tD),
            (tx[144] = e1),
            (tx[145] = e2),
            (tx[146] = e3),
            (tx[147] = e7),
            (tx[148] = e8))
          : (e8 = tx[148]),
        tx[149] !== V ||
        tx[150] !== eb ||
        tx[151] !== ek ||
        tx[152] !== ej ||
        tx[153] !== eM ||
        tx[154] !== eD ||
        tx[155] !== eQ ||
        tx[156] !== eJ ||
        tx[157] !== e8
          ? ((e4 = (0, r.jsxs)(V, {
              align: eb,
              side: ek,
              sideOffset: ej,
              surface: eM,
              contentClassName: eD,
              triggerButton: eQ,
              children: [eJ, e0, e8],
            })),
            (tx[149] = V),
            (tx[150] = eb),
            (tx[151] = ek),
            (tx[152] = ej),
            (tx[153] = eM),
            (tx[154] = eD),
            (tx[155] = eQ),
            (tx[156] = eJ),
            (tx[157] = e8),
            (tx[158] = e4))
          : (e4 = tx[158]),
        tx[159] !== eo
          ? ((e6 = () => {
              eo ? tL(null) : (tL(""), requestAnimationFrame(() => tZ.current?.focus()))
            }),
            (tx[159] = eo),
            (tx[160] = e6))
          : (e6 = tx[160]),
        tx[161] === Symbol.for("react.memo_cache_sentinel")
          ? ((e9 = (0, r.jsx)(P.b5, { icon: { 16: T.QmT, 20: T.zcw } })), (tx[161] = e9))
          : (e9 = tx[161]),
        tx[162] !== ei || tx[163] !== eo || tx[164] !== e6
          ? ((te = (0, r.jsx)(J.sH, {
              uniform: !0,
              ref: tX,
              "aria-label": ei,
              "aria-pressed": eo,
              selected: eo,
              onClick: e6,
              children: e9,
            })),
            (tx[162] = ei),
            (tx[163] = eo),
            (tx[164] = e6),
            (tx[165] = te))
          : (te = tx[165]),
        tx[166] !== ei || tx[167] !== te
          ? ((tt = (0, r.jsx)(l.m, { content: ei, children: te })), (tx[166] = ei), (tx[167] = te), (tx[168] = tt))
          : (tt = tx[168]),
        tx[169] !== Q || tx[170] !== eq || tx[171] !== e4 || tx[172] !== tt
          ? ((tn = (0, r.jsxs)(Q, { children: [eq, e4, tt] })),
            (tx[169] = Q),
            (tx[170] = eq),
            (tx[171] = e4),
            (tx[172] = tt),
            (tx[173] = tn))
          : (tn = tx[173]),
        tx[174] !== en || tx[175] !== eN || tx[176] !== eK || tx[177] !== tn
          ? ((tr = (0, r.jsxs)(en, { children: [eN, eK, tn] })),
            (tx[174] = en),
            (tx[175] = eN),
            (tx[176] = eK),
            (tx[177] = tn),
            (tx[178] = tr))
          : (tr = tx[178]),
        tx[179] !== er || tx[180] !== tr
          ? ((ta = (0, r.jsx)("header", { children: (0, r.jsx)(er, { children: tr }) })),
            (tx[179] = er),
            (tx[180] = tr),
            (tx[181] = ta))
          : (ta = tx[181]),
        tx[182] !== nh || tx[183] !== tq
          ? ((ti =
              null != tq &&
              (0, r.jsx)(j.s, {
                id: "activity-sidebar-search",
                variant: "sidebar-header",
                className: "mx-3.5 mb-1.5",
                inputRef: tZ,
                inputRole: "searchbox",
                label: nh(eE.search),
                placeholder: nh(eE.search),
                searchQuery: tq,
                onSearchQueryChange: tL,
                onKeyDown: (e) => {
                  "Escape" === e.key && (tL(null), tX.current?.focus())
                },
              })),
            (tx[182] = nh),
            (tx[183] = tq),
            (tx[184] = ti))
          : (ti = tx[184]),
        tx[185] !== tS || tx[186] !== t$ || tx[187] !== na
          ? ((to =
              t$ > 0 &&
              (0, r.jsx)(S.$, {
                size: "compact",
                color: "secondary",
                className: "mx-auto",
                onClick: na,
                children: tS.formatMessage(
                  {
                    id: "codex.activity.newArrivals",
                    defaultMessage: "{count, plural, one {# new notification} other {# new notifications}} \u2191",
                  },
                  { count: t$ },
                ),
              })),
            (tx[185] = tS),
            (tx[186] = t$),
            (tx[187] = na),
            (tx[188] = to))
          : (to = tx[188]))
      let nv = M.F
      tx[189] === Symbol.for("react.memo_cache_sentinel")
        ? ((tl = { overflowAnchor: "none" }), (tx[189] = tl))
        : (tl = tx[189])
      let nx = tU ? "" : void 0
      ;(tx[190] !== tb
        ? ((ts = (e) => {
            ;(eP(tb, e),
              (function (e) {
                if (
                  ("ArrowDown" !== e.key && "ArrowUp" !== e.key) ||
                  e.altKey ||
                  e.ctrlKey ||
                  e.metaKey ||
                  e.shiftKey ||
                  e.defaultPrevented
                )
                  return
                let t = Array.from(e.currentTarget.querySelectorAll(eT)),
                  n = t.findIndex((t) => t === e.target)
                if (0 === t.length || (-1 === n && e.target !== e.currentTarget)) return
                ;(e.preventDefault(), e.stopPropagation())
                let r = "ArrowDown" === e.key,
                  a = -1 === n ? t.at(r ? 0 : -1) : t[n + (r ? 1 : -1)]
                null != a && (a.focus({ preventScroll: !0 }), (0, F.z)(e.currentTarget, a))
              })(e))
          }),
          (tx[190] = tb),
          (tx[191] = ts))
        : (ts = tx[191]),
        tx[192] === Symbol.for("react.memo_cache_sentinel")
          ? ((tc = (e) => {
              e.currentTarget.scrollTop <= 32 && tV(0)
            }),
            (tx[192] = tc))
          : (tc = tx[192]))
      let n_ = !0 === np,
        nw = t3.map((e, t) => {
          var n, a
          return {
            item: e,
            parts: (0, ef.Wd)(e),
            selected: tH === e.id,
            inlineSlotRef: tU && tH === e.id ? tz : void 0,
            observe: t9.observe,
            getMenuItems: () => ns(e),
            unreadLabel: e.unread ? nh(eE.unreadDot) : null,
            className: (0, h.A)(
              "group grid min-h-[68px] w-full grid-cols-[32px_minmax(0,1fr)_minmax(2ch,max-content)] content-start items-start gap-x-[9px] gap-y-[3px] text-start hover:bg-(--color-background-activity-hover) focus-visible:outline focus-visible:-outline-offset-3 focus-visible:outline-ring aria-[current=page]:bg-(--color-background-activity-current)",
              "px-3.5 py-[13px]",
              t > 0 && "border-t border-border-subtle",
            ),
            onClick: (t) => {
              if ((t.detail > 1 && tW.current === e.id) || !tb.get(eg.oz) || tb.get($.DO) !== tE) return
              ;((tW.current = e.id), tB(null))
              let n = no(e)
              if ("workspace_join_requested" === e.kind) return void eW(tb, tC, e, n)
              let r = (0, em.Lg)(tb, tC, e, "preview", n)
              ;(0, eg.Zv)(tb, r ? null : { item: e, click: n })
            },
            onDoubleClick: () => {
              if ("workspace_join_requested" === e.kind) return
              let t = tb.get(eg.Lc)
              t?.item.id === e.id ? eW(tb, tC, t.item, t.click) : tW.current === e.id && tB(e.id)
            },
            ...((n = e),
            (a = t7.get(e.id)),
            null != tw &&
            null == n.resourceSymbol &&
            "workspace_join_requested" !== n.kind &&
            "workspace_usage_requested" !== n.kind &&
            null == n.actorId &&
            null == a &&
            null == n.agentAuthor &&
            null == n.dotConversationId
              ? { avatar: null, resourceIcon: eH(n), initialsName: eO(n) ? ez(n) : void 0 }
              : { avatar: (0, r.jsx)(eB, { item: n, avatarUrl: a }) }),
            time: tA.getTime() - Date.parse(e.createdAt) < 6e4 ? nh(eE.now) : (0, I.H)(tS, e.createdAt, tA, "calendar"),
          }
        })
      return (
        tx[193] !== nu ||
        tx[194] !== nd ||
        tx[195] !== nc ||
        tx[196] !== tT ||
        tx[197] !== nh ||
        tx[198] !== np ||
        tx[199] !== nf ||
        tx[200] !== t3.length
          ? ((td =
              nf || 0 !== t3.length
                ? null
                : {
                    icon: (0, r.jsx)(nu, { "aria-hidden": !0, className: "mx-auto mb-3 block size-7" }),
                    ready: !0 === np && nc === eE.empty,
                    title: nh(nc),
                    message: tT.isError ? null : nh(nd),
                  }),
            (tx[193] = nu),
            (tx[194] = nd),
            (tx[195] = nc),
            (tx[196] = tT),
            (tx[197] = nh),
            (tx[198] = np),
            (tx[199] = nf),
            (tx[200] = t3.length),
            (tx[201] = td))
          : (td = tx[201]),
        tx[202] !== tk || tx[203] !== n_ || tx[204] !== nw || tx[205] !== td
          ? ((tu = (0, r.jsx)(tk, { loaded: n_, rows: nw, empty: td })),
            (tx[202] = tk),
            (tx[203] = n_),
            (tx[204] = nw),
            (tx[205] = td),
            (tx[206] = tu))
          : (tu = tx[206]),
        tx[207] !== nh || tx[208] !== nf
          ? ((tp = nf && (0, r.jsx)(D.W, { loadingLabel: nh(eE.loading) })),
            (tx[207] = nh),
            (tx[208] = nf),
            (tx[209] = tp))
          : (tp = tx[209]),
        tx[210] !== tT || tx[211] !== nh
          ? ((tf =
              tT?.isError &&
              (0, r.jsx)(S.$, {
                color: "ghost",
                size: "compact",
                loading: tT.isFetching,
                onClick: () => {
                  tT.isFetchNextPageError ? tT.fetchNextPage() : tT.refetch()
                },
                children: nh(eE.retry),
              })),
            (tx[210] = tT),
            (tx[211] = nh),
            (tx[212] = tf))
          : (tf = tx[212]),
        tx[213] !== tR || tx[214] !== tT || tx[215] !== nh || tx[216] !== tP
          ? ((th =
              tT?.hasNextPage &&
              !tT.isError &&
              (!tP || 0 !== tR) &&
              (0, r.jsx)(S.$, {
                color: "ghost",
                size: "compact",
                loading: tT.isFetchingNextPage,
                onClick: () => {
                  tT.fetchNextPage()
                },
                children: nh(eE.more),
              })),
            (tx[213] = tR),
            (tx[214] = tT),
            (tx[215] = nh),
            (tx[216] = tP),
            (tx[217] = th))
          : (th = tx[217]),
        tx[218] !== nv ||
        tx[219] !== tl ||
        tx[220] !== nx ||
        tx[221] !== ts ||
        tx[222] !== tc ||
        tx[223] !== tu ||
        tx[224] !== tp ||
        tx[225] !== tf ||
        tx[226] !== th
          ? ((tg = (0, r.jsxs)(nv, {
              ref: tY,
              className: "flex-1",
              style: tl,
              "data-activity-inline-preview": nx,
              onKeyDown: ts,
              onScroll: tc,
              children: [tu, tp, tf, th],
            })),
            (tx[218] = nv),
            (tx[219] = tl),
            (tx[220] = nx),
            (tx[221] = ts),
            (tx[222] = tc),
            (tx[223] = tu),
            (tx[224] = tp),
            (tx[225] = tf),
            (tx[226] = th),
            (tx[227] = tg))
          : (tg = tx[227]),
        tx[228] !== eF ||
        tx[229] !== eG ||
        tx[230] !== e$ ||
        tx[231] !== ta ||
        tx[232] !== ti ||
        tx[233] !== to ||
        tx[234] !== tg
          ? ((tm = (0, r.jsxs)("section", {
              "data-rail-activity-visit": eF,
              "aria-label": eG,
              className: e$,
              children: [ta, ti, to, tg],
            })),
            (tx[228] = eF),
            (tx[229] = eG),
            (tx[230] = e$),
            (tx[231] = ta),
            (tx[232] = ti),
            (tx[233] = to),
            (tx[234] = tg),
            (tx[235] = tm))
          : (tm = tx[235]),
        tx[236] !== tN || tx[237] !== tU || tx[238] !== tO
          ? ((ty = tU && tO && (0, v.createPortal)((0, r.jsx)(eU, { ...tN, inline: !0 }), tO)),
            (tx[236] = tN),
            (tx[237] = tU),
            (tx[238] = tO),
            (tx[239] = ty))
          : (ty = tx[239]),
        tx[240] !== tm || tx[241] !== ty
          ? ((tv = (0, r.jsxs)(r.Fragment, { children: [tm, ty] })), (tx[240] = tm), (tx[241] = ty), (tx[242] = tv))
          : (tv = tx[242]),
        tv
      )
    }
    function eL(e) {
      return e.id
    }
    let eN = (0, i.Ee)(Z.u, (e, { get: t }) =>
      e.derived$(null, () => {
        var e
        let n = t(eg.Lc)?.item
        return n && (0, em.wT)({ get: t }, n)
          ? "space-share" === (e = n).destination.type
            ? eE.openSpace
            : "page-access-review" === e.destination.type || "detail" === e.destination.type
              ? eE.reviewRequest
              : eE.openPage
          : null
      }),
    )
    function eU(e) {
      let t,
        n,
        o,
        l,
        s,
        c,
        d,
        u,
        p,
        f,
        v,
        x,
        b,
        k,
        C = (0, a.c)(45),
        { item: I, click: E, inline: T } = e,
        R = (0, g.gh)(Z.u),
        { formatMessage: j } = (0, _.A)(),
        M = (0, w.Zp)()
      C[0] !== I ? ((t = [I]), (C[0] = I), (C[1] = t)) : (t = C[1])
      let D = es(t),
        P = (0, y.useRef)(null),
        q = (0, y.useRef)(null),
        L = (0, m.L7)((0, i.yv)(eN)),
        N =
          null == L &&
          ("detail" !== I.destination.type ||
            "direct_share" === I.kind ||
            "access_request" === I.kind ||
            "workspace_usage_requested" === I.kind)
      ;(C[2] !== E || C[3] !== R || C[4] !== N
        ? ((n = () => {
            if (null != P.current && q.current !== E)
              return (0, eC.lb)(R, P.current, () => {
                ;((q.current = E),
                  N
                    ? (0, eC.WE)(R, "destination_unavailable", { ...E.tags, reason: "target_unavailable" })
                    : "page" === E.tags.destination || "space" === E.tags.destination
                      ? (0, eC.WE)(R, "notification_summary_visible", E.tags)
                      : (0, eu.sv)(R, E))
              })
          }),
          (o = [E, R, N]),
          (C[2] = E),
          (C[3] = R),
          (C[4] = N),
          (C[5] = n),
          (C[6] = o))
        : ((n = C[5]), (o = C[6])),
        (0, y.useEffect)(n, o))
      let U =
        void 0 !== T && T
          ? "border-t border-border-subtle bg-surface-secondary px-4 py-4"
          : "mx-auto h-full w-full max-w-3xl overflow-auto p-8"
      return (
        C[7] !== U
          ? ((l = (0, h.A)("flex min-h-0 flex-col items-start gap-3", U)), (C[7] = U), (C[8] = l))
          : (l = C[8]),
        C[9] !== D || C[10] !== I.id ? ((s = D.get(I.id)), (C[9] = D), (C[10] = I.id), (C[11] = s)) : (s = C[11]),
        C[12] !== I || C[13] !== s
          ? ((c = (0, r.jsx)(eB, { avatarUrl: s, item: I })), (C[12] = I), (C[13] = s), (C[14] = c))
          : (c = C[14]),
        C[15] !== I.headline
          ? ((d = (0, r.jsx)("h3", { ref: P, className: "text-lg font-semibold", children: I.headline })),
            (C[15] = I.headline),
            (C[16] = d))
          : (d = C[16]),
        C[17] !== I.context
          ? ((u = I.context && (0, r.jsx)("p", { className: "text-sm text-secondary", children: I.context })),
            (C[17] = I.context),
            (C[18] = u))
          : (u = C[18]),
        C[19] !== I.createdAt
          ? ((p = (0, r.jsx)(A.A, { dateString: I.createdAt, format: "relative" })), (C[19] = I.createdAt), (C[20] = p))
          : (p = C[20]),
        C[21] !== I.createdAt || C[22] !== p
          ? ((f = (0, r.jsx)("time", { dateTime: I.createdAt, className: "text-xs text-tertiary", children: p })),
            (C[21] = I.createdAt),
            (C[22] = p),
            (C[23] = f))
          : (f = C[23]),
        C[24] !== I.body
          ? ((v = I.body && (0, r.jsx)("p", { className: "text-sm", children: I.body })), (C[24] = I.body), (C[25] = v))
          : (v = C[25]),
        C[26] !== L || C[27] !== E || C[28] !== j || C[29] !== I || C[30] !== M || C[31] !== R
          ? ((x =
              null != L &&
              (0, r.jsx)(S.$, {
                size: "compact",
                color: "secondary",
                onKeyDown: (e) => eP(R, e),
                onClick: () => R.get(eg.Lc)?.item === I && eW(R, M, I, E),
                children: j(L),
              })),
            (C[26] = L),
            (C[27] = E),
            (C[28] = j),
            (C[29] = I),
            (C[30] = M),
            (C[31] = R),
            (C[32] = x))
          : (x = C[32]),
        C[33] !== j || C[34] !== N
          ? ((b =
              N && (0, r.jsx)("p", { className: "text-sm text-secondary", children: j(eE.destinationUnavailable) })),
            (C[33] = j),
            (C[34] = N),
            (C[35] = b))
          : (b = C[35]),
        C[36] !== u ||
        C[37] !== f ||
        C[38] !== v ||
        C[39] !== x ||
        C[40] !== b ||
        C[41] !== l ||
        C[42] !== c ||
        C[43] !== d
          ? ((k = (0, r.jsxs)("div", { className: l, children: [c, d, u, f, v, x, b] })),
            (C[36] = u),
            (C[37] = f),
            (C[38] = v),
            (C[39] = x),
            (C[40] = b),
            (C[41] = l),
            (C[42] = c),
            (C[43] = d),
            (C[44] = k))
          : (k = C[44]),
        k
      )
    }
    function eO(e) {
      return null != e.groupedHeadline || null != e.actor || null != e.actorId
    }
    function ez(e) {
      return void 0 === e.avatarName ? e.actor : e.avatarName
    }
    function eH(e) {
      switch (e.resourceKind) {
        case "page":
          return T.oQS
        case "space":
          return T.i2
        case "file":
          return T.Z1A
        case "folder":
          return T.efV
        default:
          return null != e.pageId ? T.oQS : T.k2u
      }
    }
    function eW(e, t, n, r) {
      if (!(0, em.wT)(e, n)) return
      let a = e.get($.DO)
      if ("workspace_join_requested" === n.kind && null != a) {
        ;((0, eC.WE)(e, "destination_handoff", r.tags), (0, L.S)(e, t, a, n.id) || (0, b.Af)(a))
        return
      }
      ;(0, N.E)(e, t, n)
        ? (0, eC.WE)(e, "destination_handoff", r.tags)
        : (0, em.wU)(e, t, n, r) || (0, em.Lg)(e, t, n, "destination", r)
    }
    function eK(e) {
      let t,
        n = (0, a.c)(10),
        { item: i, badge: o } = e,
        l = void 0 !== o && o
      if ("workspace_join_requested" === i.kind) {
        let e
        return (
          n[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, r.jsx)(E.I, { asset: p.P })), (n[0] = e))
            : (e = n[0]),
          e
        )
      }
      if ("workspace_usage_requested" === i.kind) {
        let e,
          t = l ? d : u.p
        return (
          n[1] !== t
            ? ((e = (0, r.jsx)(E.I, { asset: t, className: "text-chart-orange" })), (n[1] = t), (n[2] = e))
            : (e = n[2]),
          e
        )
      }
      n[3] !== i ? ((t = (0, y.createElement)(eH(i))), (n[3] = i), (n[4] = t)) : (t = n[4])
      let s = t
      if (("page" === i.resourceKind || "space" === i.resourceKind) && null != i.resourceSymbol) {
        let e,
          t = l && "emoji" === i.resourceSymbol.kind ? "-translate-y-[0.5px]" : void 0,
          a = l ? 12 : 16
        return (
          n[5] !== s || n[6] !== i.resourceSymbol || n[7] !== t || n[8] !== a
            ? ((e = (0, r.jsx)(H.h, { symbol: i.resourceSymbol, className: t, defaultIcon: s, size: a })),
              (n[5] = s),
              (n[6] = i.resourceSymbol),
              (n[7] = t),
              (n[8] = a),
              (n[9] = e))
            : (e = n[9]),
          e
        )
      }
      return s
    }
    function eB(e) {
      let t,
        n,
        i,
        o = (0, a.c)(13),
        { avatarUrl: l, item: s } = e
      o[0] !== s ? ((t = ez(s)), (o[0] = s), (o[1] = t)) : (t = o[1])
      let c = t
      if (null != s.dotConversationId) {
        let e
        ;(o[2] !== s.dotConversationId
          ? ((e = (0, r.jsx)(B.r, { className: "size-8", conversationId: s.dotConversationId })),
            (o[2] = s.dotConversationId),
            (o[3] = e))
          : (e = o[3]),
          (n = e))
      } else if (s.agentAuthor) {
        let e
        ;(o[4] !== s.agentAuthor.agent_kind
          ? ((e = (0, r.jsx)(eb.K, { agentKind: s.agentAuthor.agent_kind })),
            (o[4] = s.agentAuthor.agent_kind),
            (o[5] = e))
          : (e = o[5]),
          (n = e))
      } else {
        let e
        ;(o[6] !== c || o[7] !== l || o[8] !== s.actorId
          ? ((e = (0, r.jsx)(K.Y, {
              initialsAppearance: "activity",
              accountUserId: s.actorId,
              avatarUrl: l,
              name: c,
              size: "md",
            })),
            (o[6] = c),
            (o[7] = l),
            (o[8] = s.actorId),
            (o[9] = e))
          : (e = o[9]),
          (n = e))
      }
      return (
        o[10] !== n || o[11] !== s
          ? ((i = (0, r.jsx)("span", {
              "aria-hidden": !0,
              className: eh.Fv,
              children: eO(s)
                ? (0, r.jsxs)(r.Fragment, {
                    children: [
                      n,
                      (0, r.jsx)("span", {
                        className: (0, h.A)(eh.F6, "workspace_usage_requested" !== s.kind && "[&_svg]:size-[13px]"),
                        children: (0, r.jsx)(eK, { item: s, badge: !0 }),
                      }),
                    ],
                  })
                : (0, r.jsx)(eK, { item: s }),
            })),
            (o[10] = n),
            (o[11] = s),
            (o[12] = i))
          : (i = o[12]),
        i
      )
    }
  },
  pyQg(e, t, n) {
    n.d(
      t,
      {},
      {
        g: function (e, t, n) {
          let r = n?.trim().split(/\s+/u)[0]
          return e.formatMessage(
            {
              id: "codex.pages.activity.agentActorName",
              defaultMessage:
                "{isDot, select, true {{hasOwner, select, true {{owner}\u2019s {dot}} other {{dot}}}} other {ChatGPT}}",
            },
            { isDot: "o" === t, hasOwner: !!r, owner: r, dot: "dot" },
          )
        },
      },
    )
  },
  eIeP(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      i = n("IWSp"),
      o = n("zOWn")
    n.d(
      t,
      {},
      {
        K: function (e) {
          let t,
            n = (0, a.c)(2),
            { agentKind: l } = e
          return (
            n[0] !== l
              ? ((t =
                  "o" === l
                    ? (0, r.jsx)(o.r, { className: "size-8", conversationId: void 0 })
                    : (0, r.jsx)(i.A, { "aria-hidden": !0, className: "size-8" })),
                (n[0] = l),
                (n[1] = t))
              : (t = n[1]),
            t
          )
        },
      },
    )
  },
  UOwN(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      i = n("fo2r"),
      o = n("SgPg"),
      l = n("LhhH"),
      s = n("ISnp"),
      c = n("oXsw"),
      d = n("rTPf")
    n.d(
      t,
      {},
      {
        Y: function (e) {
          let t,
            n,
            u,
            p,
            f = (0, a.c)(18),
            {
              accountUserId: h,
              avatarUrl: g,
              fadeIn: m,
              initialsAppearance: y,
              loading: v,
              showPlaceholder: x,
              muted: _,
              name: w,
              profileQueryEnabled: b,
              size: k,
            } = e,
            S = void 0 === b || b,
            C = void 0 === k ? "sm" : k,
            { isProfileVisible: I } = (0, s.D)()
          f[0] !== h || f[1] !== I ? ((t = I && null != h ? [h] : []), (f[0] = h), (f[1] = I), (f[2] = t)) : (t = f[2])
          let A = (0, i._U)(c.H, t)
          f[3] !== S ? ((n = { enabled: S }), (f[3] = S), (f[4] = n)) : (n = f[4])
          let E = (0, i._U)(d.tg, null == A.url && null == g ? h : null, n),
            T = A.url ?? g ?? E,
            R = h ?? void 0,
            j = v || (A.loading && null == g)
          return (
            f[5] !== x || f[6] !== C
              ? ((u = x ? (0, r.jsx)(l.V, { size: C }) : void 0), (f[5] = x), (f[6] = C), (f[7] = u))
              : (u = f[7]),
            f[8] !== m ||
            f[9] !== y ||
            f[10] !== _ ||
            f[11] !== w ||
            f[12] !== C ||
            f[13] !== T ||
            f[14] !== R ||
            f[15] !== j ||
            f[16] !== u
              ? ((p = (0, r.jsx)(o.T, {
                  avatarUrl: T,
                  colorKey: R,
                  fadeIn: m,
                  initialsAppearance: y,
                  loading: j,
                  loadingFallback: u,
                  muted: _,
                  name: w,
                  size: C,
                })),
                (f[8] = m),
                (f[9] = y),
                (f[10] = _),
                (f[11] = w),
                (f[12] = C),
                (f[13] = T),
                (f[14] = R),
                (f[15] = j),
                (f[16] = u),
                (f[17] = p))
              : (p = f[17]),
            p
          )
        },
      },
    )
  },
  zOWn(e, t, n) {
    var r = n("alUj"),
      a = n("niyd"),
      i = n("fo2r"),
      o = n("meUz"),
      l = n("oz6U"),
      s = n("jTFC")
    n.d(
      t,
      {},
      {
        r: function (e) {
          let t,
            n,
            c = (0, a.c)(6),
            { className: d, conversationId: u } = e
          c[0] !== u ? ((t = null == u ? null : (0, o.JXB)(u)), (c[0] = u), (c[1] = t)) : (t = c[1])
          let p = t,
            f = (0, i._U)(l.Hx, p),
            h = f?.avatar ?? null,
            g = p ?? "orbit-draft"
          return (
            c[2] !== d || c[3] !== h || c[4] !== g
              ? ((n = (0, r.jsx)(s.Xm, { className: d, avatar: h, identity: g, animated: !1 })),
                (c[2] = d),
                (c[3] = h),
                (c[4] = g),
                (c[5] = n))
              : (n = c[5]),
            n
          )
        },
      },
    )
  },
  oXsw(e, t, n) {
    var r = n("fo2r"),
      a = n("SPnB"),
      i = n("wVQa"),
      o = n("bvo3"),
      l = n("OWtl")
    let s = (0, r.vU)(l.u, (e, { get: t }) => {
        let n = t(a.chatGptAuthenticatedAccountId$)
        return (0, o.PS)({
          accountId: n,
          userId: t(a.chatGptAuthenticatedUserId$),
          isProfileVisible: t(i.H),
          enabled: null != n,
        })
      }),
      c = (0, r.i1)(l.u, (e, { get: t }) => {
        let n = t(a.chatGptAuthenticatedUserId$),
          r = e.find((e) => null != n && e.split("__")[0] === n.split("__")[0]) ?? null
        if (null == r) return { accountUserId: r, url: null, loading: !1 }
        let i = t(s, null),
          o = i.data?.imageUrl
        return {
          accountUserId: r,
          url: o?.startsWith("https://cdn.auth0.com/avatars/") ? null : (o ?? null),
          loading: i.isLoading,
        }
      })
    n.d(t, {}, { H: c })
  },
  rTPf(e, t, n) {
    var r = n("CpsU"),
      a = n.n(r),
      i = n("fo2r"),
      o = n("meUz"),
      l = n("SPnB"),
      s = n("Kwur"),
      c = n("hlkZ"),
      d = n("AOG7"),
      u = n("OWtl"),
      p = n("Wuyk"),
      f = n("rvFo")
    let h = (0, i.T1)(u.u, ({ accountId: e, userId: t, namesOnly: n = !1 }, { scope: r }) => {
        let i = null
        return (l, d) => {
          d.throwIfAborted()
          let u = (0, o.udX)()
          if (i?.account?.signal.aborted || null == i) {
            let o = { lookups: [{ accountUserId: l, signal: d, result: u }] }
            i = o
            let p = (0, c.hI)(r, e, t)
            ;((o.account = p),
              setTimeout(() => {
                i === o && (i = null)
                let t = o.lookups.filter((e) => !e.signal.aborted || (e.result.reject(e.signal.reason), !1))
                Promise.all(
                  a()(t, 50).map(async (t) => {
                    try {
                      p.signal.throwIfAborted()
                      let r = await s.Request.safeGet("/spaces/people", {
                        parameters: {
                          query: {
                            account_id: e,
                            ...(n ? { names_only: !0 } : { include_profile_details: !0 }),
                            account_user_ids: t.map((e) => e.accountUserId),
                            limit: t.length,
                          },
                        },
                        signal: p.signal,
                      })
                      for (let e of (p.signal.throwIfAborted(), t))
                        e.result.resolve(r.items.find((t) => t.account_user_id === e.accountUserId) ?? null)
                    } catch (e) {
                      for (let n of t) n.result.reject(e)
                    }
                  }),
                ).finally(p.stop)
              }, 0))
          } else i.lookups.push({ accountUserId: l, signal: d, result: u })
          return u.promise
        }
      }),
      g = (0, i.vU)(u.u, (e, { get: t }) => {
        let n = t(c.DO),
          r = t(l.chatGptAuthenticatedUserId$),
          a = t(l.kf),
          i = null == n ? null : t(h, { accountId: n, userId: r })
        return {
          enabled: null != n && null != r && "loaded" === a.status && "workspace" === a.structure,
          queryKey: ["space-person", n, r, e],
          staleTime: 3e5,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (null == i) throw Error("account id is required")
            let n = await i(e, t)
            return (t.throwIfAborted(), n)
          },
        }
      }),
      m = (0, i.vU)(u.u, (e, { get: t }) => {
        let n = t(c.DO),
          r = t(l.chatGptAuthenticatedUserId$),
          a = t(l.kf),
          i =
            "loaded" === a.status
              ? "workspace" === a.structure
              : "workspace" === a.structureAtLogin && n === t(l.chatGptAuthenticatedAccountId$)
        return {
          enabled: null != n && null != r && i,
          queryKey: ["space-person-name", n, r, e],
          staleTime: 3e5,
          retry: !1,
          queryFn: async ({ signal: a }) => {
            if (null == n) return null
            let i = t(h, { accountId: n, userId: r, namesOnly: !0 }),
              o = await i(e, a)
            return (a.throwIfAborted(), o?.name?.trim() || null)
          },
        }
      }),
      y = (0, i.i1)(u.u, (e, { get: t }) => {
        if (null == e) return null
        let n = t(g, e, { enabled: !1 }).data?.name?.trim()
        if (n) return n
        let r = t(m, e)
        return r.isError ? t(g, e).data?.name?.trim() || null : (r.data ?? null)
      }),
      v = (0, i.vU)(u.u, (e, { get: t, scope: n }) => {
        let r = t(c.DO),
          a = t(l.chatGptAuthenticatedUserId$)
        return {
          enabled: null != r && r === t(l.Ys) && e.length > 0,
          queryKey: ["space-people", r, a, e],
          staleTime: f.D.THIRTY_SECONDS,
          gcTime: f.D.ONE_MINUTE,
          retry: p.kh,
          refetchOnMount: !0,
          queryFn: async ({ signal: t }) => {
            if (
              (await new Promise((e, n) => {
                let r = () => {
                    ;(clearTimeout(a), n(new DOMException("Aborted", "AbortError")))
                  },
                  a = setTimeout(() => {
                    ;(t.removeEventListener("abort", r), e())
                  }, 150)
                ;(t.addEventListener("abort", r, { once: !0 }), t.aborted && r())
              }),
              null == r)
            )
              throw Error("account id is required")
            let i = (0, c.hI)(n, r, a),
              o = AbortSignal.any([t, i.signal])
            try {
              o.throwIfAborted()
              let t = await (0, d.We)(r, e, o)
              for (let e of (o.throwIfAborted(), t)) {
                let t = n.query.snapshot(g, e.account_user_id),
                  r = t.getData(),
                  a = e.profile_username === r?.profile_username,
                  i = {
                    ...r,
                    ...e,
                    name: e.name ?? r?.name ?? null,
                    profile_username: a ? r?.profile_username : null,
                    profile_url: a ? r?.profile_url : null,
                  }
                ;((i.avatar_url = i.avatar_url ?? r?.avatar_url),
                  t.setData(i, { updatedAt: a ? (n.queryClient.getQueryState(t.queryKey)?.dataUpdatedAt ?? 0) : 0 }))
              }
              return t.map((e) => ({ ...e, name: e.name ?? null }))
            } finally {
              i.stop()
            }
          },
        }
      }),
      x = (0, i.i1)(u.u, (e, { get: t }) => (null == e || null == t(c.DO) ? null : (t(g, e).data?.avatar_url ?? null))),
      _ = (0, i.i1)(u.u, (e, { get: t }) => (null == e ? null : t(g, e).data?.name?.trim() || null))
    n.d(t, {}, { DC: v, Ks: g, ik: _, tg: x, xW: y })
  },
  s9n8(e, t, n) {
    n.d(
      t,
      {},
      {
        z: function (e, t, n = 0, r, a = "instant") {
          let i = e.getBoundingClientRect()
          if (0 === e.offsetHeight || 0 === i.height) return
          let o = t.getBoundingClientRect()
          if (t instanceof Range) {
            let e = t.startContainer.parentElement?.closest("[data-code-block-source]")
            if (null != e && e.scrollWidth > e.clientWidth) {
              let t = e.getBoundingClientRect(),
                n = o.left - t.left,
                r = n < 0 ? n : Math.max(0, Math.min(o.right - t.right, n))
              e.scrollLeft += r / (e.currentCSSZoom || 1)
            }
          }
          let l = i.height / e.offsetHeight,
            s = getComputedStyle(e),
            c = Number.parseFloat(s.scrollPaddingTop) || 0,
            d = Number.parseFloat(s.scrollPaddingBottom) || 0,
            u = i.top + (e.clientTop + c + n) * l,
            p = i.top + (e.clientTop + e.clientHeight - d) * l
          o.height > p - u && null != r && (o = r.getBoundingClientRect())
          let f = o.top < u ? o.top - u : Math.max(0, Math.min(o.bottom - p, o.top - u))
          0 !== f && e.scrollTo({ top: e.scrollTop + f / l, behavior: a })
        },
      },
    )
  },
  AAxy(e, t, n) {
    var r = n("fo2r"),
      a = n("meUz"),
      i = n("svjy"),
      o = n("q3j5"),
      l = n("TYK1"),
      s = n("rTPf"),
      c = n("OWtl"),
      d = n("fEVS")
    let u = (0, r.i1)(c.u, ({ ownerName: e, conversationId: t, mention: n = !1 }, { get: r }) => {
        let s = null == t ? null : r(l.cloudAeonByThreadId$, (0, a.JXB)(t)).data
        if (null != s && !(0, o.x)(s.display_name)) return (n ? "@" : "") + s.display_name
        let c = e?.trim().split(/\s+/u)[0]
        return r(i.g).formatMessage(
          {
            id: "codex.page.dot.ownerLabel.productName",
            defaultMessage:
              "{mention, select, true {@} other {}}{hasOwner, select, true {{name}\u2019s {dot}} other {{dot}}}",
            description:
              "Shared Page label for a dot, an always-on agent, using the responsible person's first name when known. dot is a common noun for the agent and must remain untranslated. Mention labels start with @. Never use the agent's private nickname.",
          },
          { mention: n, hasOwner: !!c, name: c, dot: "dot" },
        )
      }),
      p = (0, r.i1)(c.u, ({ owner: e, ownerName: t, viewer: n, orbit: r }, { get: a }) => {
        let o = a(s.ik, e) ?? t,
          l = o === e ? void 0 : o?.trim().split(/\s+/u)[0]
        if (null != r) return a(u, { ownerName: l, conversationId: e === n ? r.threadId : void 0, mention: !0 })
        let c = a(i.g)
        return e !== n && l
          ? c.formatMessage(
              {
                id: "codex.page.taskMention.ownerLabel",
                defaultMessage: "@{name}\u2019s ChatGPT",
                description: "ChatGPT task mention shown to someone other than its owner, using the owner's first name",
              },
              { name: l },
            )
          : c.formatMessage({
              id: "codex.page.taskMention.selfLabel",
              defaultMessage: "@ChatGPT",
              description:
                "ChatGPT task mention shown to its owner or when the owner\u2019s name is unavailable; keep the product name",
            })
      }),
      f = (0, r.i1)(
        c.u,
        ({ sources: e, viewer: t }, { get: n }) => {
          if (!e.length) return
          let r = {}
          for (let a of e) {
            let e = (0, d.FD)(a)[0]
            if (null != e) {
              let { owner: i, ownerName: o, orbit: l } = e
              r[a] = n(p, { owner: i, ownerName: o, orbit: l, viewer: t })
            }
          }
          return r
        },
        { autoDispose: !0 },
      )
    n.d(
      t,
      {},
      {
        GD: p,
        bx: u,
        f9: f,
        ft: function (e) {
          let t = new Set()
          for (let n of e) if (n.includes("](task")) for (let { from: e, to: r } of (0, d.FD)(n)) t.add(n.slice(e, r))
          return [...t].sort()
        },
      },
    )
  },
  AOG7(e, t, n) {
    var r = n("niyd"),
      a = n("Qj3r"),
      i = n("jwbD"),
      o = n("h6fL"),
      l = n("rvFo"),
      s = n("kK7d"),
      c = n("GEsy"),
      d = n("eShZ")
    async function u(e, t, n, { includeProfilePhotos: r = !1, includeTotal: a, limit: i = 10 } = {}) {
      return (
        await s.CodexRequest.safeGet("/accounts/{account_id}/users", {
          parameters: {
            path: { account_id: e },
            query: { limit: i, offset: 0, query: t, include_profile_photos: r, include_total: a },
          },
          signal: n,
        })
      ).items
    }
    n.d(
      t,
      {},
      {
        AB: u,
        C4: async function (e, t, n) {
          let r = t.trim().toLowerCase(),
            a = await u(e, r, n)
          return a.find((e) => e.email?.trim().toLowerCase() === r)?.account_user_id
        },
        Nc: function (e, t) {
          let n,
            d,
            u,
            p,
            f,
            h,
            g,
            m = (0, r.c)(23)
          m[0] !== t ? ((n = void 0 === t ? {} : t), (m[0] = t), (m[1] = n)) : (n = m[1])
          let { includeMemberCounts: y } = n,
            v = void 0 !== y && y,
            { accountId: x, authMethod: _ } = (0, o.As)()
          m[2] !== e ? ((d = e.trim()), (m[2] = e), (m[3] = d)) : (d = m[3])
          let w = d,
            b = (0, c.o)(w, 150)
          return (
            m[4] !== v ? ((u = v ? ["member-counts"] : []), (m[4] = v), (m[5] = u)) : (u = m[5]),
            m[6] !== x || m[7] !== w || m[8] !== u
              ? ((p = ["workspace-groups", x, w, ...u]), (m[6] = x), (m[7] = w), (m[8] = u), (m[9] = p))
              : (p = m[9]),
            m[10] !== x || m[11] !== _ || m[12] !== b || m[13] !== w
              ? ((f = (0, i.TE)(_) && null != x && w.length > 0 && w === b),
                (m[10] = x),
                (m[11] = _),
                (m[12] = b),
                (m[13] = w),
                (m[14] = f))
              : (f = m[14]),
            m[15] !== x || m[16] !== v || m[17] !== w
              ? ((h = async (e) => {
                  let { signal: t } = e
                  if (null == x) throw Error("account id is required")
                  return (
                    await s.CodexRequest.safeGet("/accounts/{account_id}/groups", {
                      parameters: {
                        path: { account_id: x },
                        query: { limit: 10, offset: 0, query: w, include_member_counts: v, include_total: !1 },
                      },
                      signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
                    })
                  ).items
                }),
                (m[15] = x),
                (m[16] = v),
                (m[17] = w),
                (m[18] = h))
              : (h = m[18]),
            m[19] !== p || m[20] !== f || m[21] !== h
              ? ((g = {
                  queryKey: p,
                  enabled: f,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: h,
                  staleTime: l.D.ONE_MINUTE,
                }),
                (m[19] = p),
                (m[20] = f),
                (m[21] = h),
                (m[22] = g))
              : (g = m[22]),
            (0, a.I)(g)
          )
        },
        Nv: function (e, t) {
          let n,
            s,
            d,
            p,
            f,
            h,
            g,
            m = (0, r.c)(23)
          m[0] !== t ? ((n = void 0 === t ? {} : t), (m[0] = t), (m[1] = n)) : (n = m[1])
          let { includeProfilePhotos: y } = n,
            v = void 0 !== y && y,
            { accountId: x, authMethod: _ } = (0, o.As)()
          m[2] !== e ? ((s = e.trim()), (m[2] = e), (m[3] = s)) : (s = m[3])
          let w = s,
            b = (0, c.o)(w, 150)
          return (
            m[4] !== v ? ((d = v ? ["profile-photos"] : []), (m[4] = v), (m[5] = d)) : (d = m[5]),
            m[6] !== x || m[7] !== w || m[8] !== d
              ? ((p = ["workspace-users", x, w, ...d]), (m[6] = x), (m[7] = w), (m[8] = d), (m[9] = p))
              : (p = m[9]),
            m[10] !== x || m[11] !== _ || m[12] !== b || m[13] !== w
              ? ((f = (0, i.TE)(_) && null != x && w.length > 0 && w === b),
                (m[10] = x),
                (m[11] = _),
                (m[12] = b),
                (m[13] = w),
                (m[14] = f))
              : (f = m[14]),
            m[15] !== x || m[16] !== v || m[17] !== w
              ? ((h = (e) => {
                  let { signal: t } = e
                  if (null == x) throw Error("account id is required")
                  return u(x, w, AbortSignal.any([t, AbortSignal.timeout(15e3)]), { includeProfilePhotos: v })
                }),
                (m[15] = x),
                (m[16] = v),
                (m[17] = w),
                (m[18] = h))
              : (h = m[18]),
            m[19] !== p || m[20] !== f || m[21] !== h
              ? ((g = {
                  queryKey: p,
                  enabled: f,
                  networkMode: "always",
                  refetchOnReconnect: !0,
                  retry: !1,
                  queryFn: h,
                  staleTime: l.D.ONE_MINUTE,
                }),
                (m[19] = p),
                (m[20] = f),
                (m[21] = h),
                (m[22] = g))
              : (g = m[22]),
            (0, a.I)(g)
          )
        },
        We: async function (e, t, n) {
          try {
            return (
              await s.CodexRequest.safeGet("/spaces/people", {
                parameters: { query: { account_id: e, query: t, limit: 10, offset: 0 } },
                signal: n,
              })
            ).items
          } catch (e) {
            if (!(e instanceof d.FetchError && 404 === e.status)) throw e
          }
          return u(e, t, n)
        },
      },
    )
  },
  GEsy(e, t, n) {
    var r = n("niyd"),
      a = n("AApV")
    n.d(
      t,
      {},
      {
        o: function (e, t) {
          let n,
            i,
            o = (0, r.c)(4),
            [l, s] = (0, a.useState)(e)
          return (
            o[0] !== t || o[1] !== e
              ? ((n = () => {
                  let n = window.setTimeout(() => s(e), t)
                  return () => window.clearTimeout(n)
                }),
                (i = [e, t]),
                (o[0] = t),
                (o[1] = e),
                (o[2] = n),
                (o[3] = i))
              : ((n = o[2]), (i = o[3])),
            (0, a.useEffect)(n, i),
            l
          )
        },
      },
    )
  },
  L0Hk(e, t, n) {
    let r = (0, n("xvF4").a)({
      name: "checkmark-circle-light-20",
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
        '<path d="M12.28125 7.1875c0.20313-0.3125 0.60938-0.39062 0.92188-0.1875 0.29687 0.20313 0.375 0.625 0.17187 0.92188l-3.42187 5.125c-0.32813 0.5-1.03125 0.54687-1.4375 0.125l-1.82813-1.96875c-0.25-0.26563-0.23437-0.6875 0.03125-0.9375 0.26563-0.25 0.6875-0.23438 0.9375 0.03125l1.46875 1.57812 3.15625-4.6875z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M10 1.82813c4.51563 0 8.17188 3.65625 8.17188 8.17187 0 4.51563-3.65625 8.17188-8.17188 8.17188-4.51562 0-8.17187-3.65625-8.17187-8.17188 0-4.51562 3.65625-8.17187 8.17187-8.17187zM10 3.17188c-3.78125 0-6.82812 3.04687-6.82812 6.82812 0 3.78125 3.04687 6.82813 6.82812 6.82813 3.78125 0 6.82813-3.04688 6.82813-6.82813 0-3.78125-3.04688-6.82812-6.82813-6.82812z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { Y: r })
  },
  UM4X(e, t, n) {
    let r = (0, n("xvF4").a)({
      name: "exclamation-mark-triangle-regular-24",
      canvas: {
        width: 24,
        height: 24,
        viewBox: "0 0 24 24",
        frame: { x: 0, y: 0, width: 24, height: 24 },
        inkBounds: { x: 1.561035, y: 2.835938, width: 20.877563, height: 18.164063 },
        visualBounds: { x: 1.561035, y: 2.835938, width: 20.877563, height: 18.164063 },
      },
      paint: { kind: "monochrome" },
      optical: {
        shape: "non-circular",
        bounds: { x: 1.561035, y: 2.835938, width: 20.877563, height: 18.164063 },
        center: { x: 11.999817, y: 11.91797 },
        insets: { top: 2.835938, right: 1.561402, bottom: 2.999999, left: 1.561035 },
        anchors: {
          frame: { x: 12, y: 12 },
          ink: { x: 11.999817, y: 11.91797 },
          foreground: { x: 11.999817, y: 11.91797 },
        },
      },
      capabilities: ["icon"],
      body: [
        '<path d="M12 14.86875c0.7875 0 1.44375 0.6375 1.44375 1.425 0 0.80625-0.65625 1.44375-1.44375 1.44375-0.7875 0-1.44375-0.6375-1.44375-1.44375 0-0.7875 0.65625-1.425 1.44375-1.425z" fill="currentColor"/> <path d="M12 8.49375c0.54375 0 0.99375 0.45 0.99375 1.0125v3.24375c0 0.54375-0.45 0.99375-0.99375 0.99375-0.54375 0-0.99375-0.45-0.99375-0.99375v-3.24375c0-0.5625 0.45-1.0125 0.99375-1.0125z" fill="currentColor"/> <path fill-rule="evenodd" clip-rule="evenodd" d="M9.43125 4.275c1.18125-1.9125 3.95625-1.9125 5.11875 0l7.44375 12.16875c1.21875 1.9875-0.225 4.55625-2.56875 4.55625h-14.85c-2.34375 0-3.7875-2.56875-2.56875-4.55625l7.425-12.16875zM12.8625 5.30625c-0.39375-0.6375-1.33125-0.6375-1.725 0l-7.425 12.16875c-0.4125 0.675 0.075 1.51875 0.8625 1.51875h14.85c0.7875 0 1.275-0.84375 0.8625-1.51875l-7.425-12.16875z" fill="currentColor"/>',
      ],
    })
    n.d(t, {}, { p: r })
  },
  duD4(e, t, n) {
    function r(e, [t, n]) {
      return Math.min(n, Math.max(t, e))
    }
    ;((0, Object.defineProperty)(r, "name", { value: "clamp", configurable: !0 }), n.d(t, {}, { q: r }))
  },
}
//# sourceMappingURL=871838.acc95ee565.js.map
