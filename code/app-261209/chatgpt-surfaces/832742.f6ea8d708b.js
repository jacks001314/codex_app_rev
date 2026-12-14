export const __rspack_esm_ids = [832742]
export const __webpack_modules__ = {
  BsAN(e, t, n) {
    var r = n("alUj"),
      o = n("niyd"),
      l = n("Snxv"),
      a = n("on57"),
      s = n("AApV")
    let i = new Set(["ArrowDown", "ArrowLeft", "ArrowRight", "ArrowUp", "End", "Home", "PageDown", "PageUp"])
    n.d(
      t,
      {},
      {
        F: function (e) {
          let t,
            n,
            c,
            u,
            d,
            f,
            m,
            h,
            p,
            g,
            b,
            v,
            x,
            w,
            y,
            _,
            S,
            k,
            D,
            j,
            M,
            E,
            C,
            P,
            R,
            T,
            z,
            N = (0, o.c)(73),
            {
              "aria-label": A,
              className: U,
              disabled: V,
              forceExpanded: L,
              min: I,
              max: O,
              name: F,
              title: K,
              preserveTextFocus: B,
              value: H,
              onValueChange: q,
              onInteractionStart: G,
              onInteractionEnd: W,
            } = e,
            $ = void 0 !== B && B,
            [Q, Z] = (0, s.useState)(!1),
            [X, J] = (0, s.useState)(!1),
            [Y, ee] = (0, s.useState)(!1),
            et = !V && ((void 0 !== L && L) || Q || X || Y),
            en = (0, s.useRef)(null),
            er = (0, s.useRef)(null),
            eo = (0, s.useRef)(null)
          N[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = new Set()), (N[0] = t)) : (t = N[0])
          let el = (0, s.useRef)(t),
            ea = (0, s.useRef)(null)
          N[1] !== W
            ? ((n = (e) => {
                if (eo.current === e) {
                  if (((eo.current = null), "pointer" === e)) {
                    J(!1)
                    let e = ea.current
                    ;((ea.current = null),
                      e?.textarea.isConnected &&
                        e.slider.contains(e.textarea.ownerDocument.activeElement) &&
                        e.textarea.focus({ preventScroll: !0 }))
                  }
                  W?.()
                }
              }),
              (N[1] = W),
              (N[2] = n))
            : (n = N[2])
          let es = n
          N[3] !== G
            ? ((c = (e) => {
                null == eo.current && ((eo.current = e), "pointer" === e && J(!0), G?.())
              }),
              (N[3] = G),
              (N[4] = c))
            : (c = N[4])
          let ei = c
          N[5] !== W
            ? ((u = () => {
                null != eo.current && ((eo.current = null), el.current.clear(), (ea.current = null), W?.())
              }),
              (N[5] = W),
              (N[6] = u))
            : (u = N[6])
          let ec = (0, s.useEffectEvent)(u)
          ;(N[7] !== ec ? ((d = () => () => ec()), (N[7] = ec), (N[8] = d)) : (d = N[8]),
            N[9] === Symbol.for("react.memo_cache_sentinel") ? ((f = []), (N[9] = f)) : (f = N[9]),
            (0, s.useEffect)(d, f),
            N[10] !== Y
              ? ((h = () => {
                  let e = en.current?.ownerDocument
                  if (!Y || null == e) return
                  let t = () => ee(!1)
                  return (e.addEventListener("pointerdown", t, !0), () => e.removeEventListener("pointerdown", t, !0))
                }),
                (m = [Y]),
                (N[10] = Y),
                (N[11] = m),
                (N[12] = h))
              : ((m = N[11]), (h = N[12])),
            (0, s.useEffect)(h, m),
            N[13] !== V
              ? ((p = (e) => {
                  let t = er.current?.getBoundingClientRect()
                  Z(!V && "touch" !== e.pointerType && null != t && e.clientX >= t.left && e.clientX <= t.right)
                }),
                (N[13] = V),
                (N[14] = p))
              : (p = N[14]))
          let eu = p,
            ed = V ? "cursor-not-allowed" : "cursor-ns-resize",
            ef = V && "opacity-50"
          N[15] !== U || N[16] !== ed || N[17] !== ef
            ? ((g = (0, a.A)(
                "relative flex h-48 w-8 touch-none items-center justify-center select-none browser:h-56 browser:w-12",
                ed,
                ef,
                U,
              )),
              (N[15] = U),
              (N[16] = ed),
              (N[17] = ef),
              (N[18] = g))
            : (g = N[18])
          let em = $ || void 0,
            eh = Math.min(Math.max(H, I), O)
          ;(N[19] !== eh ? ((b = [eh]), (N[19] = eh), (N[20] = b)) : (b = N[20]),
            N[21] !== es
              ? ((v = () => {
                  ;(ee(!1), el.current.clear(), es("keyboard"))
                }),
                (N[21] = es),
                (N[22] = v))
              : (v = N[22]),
            N[23] === Symbol.for("react.memo_cache_sentinel")
              ? ((x = (e) => {
                  ee("pointer" !== eo.current && e.target.matches(":focus-visible"))
                }),
                (N[23] = x))
              : (x = N[23]),
            N[24] === Symbol.for("react.memo_cache_sentinel") ? ((w = () => Z(!1)), (N[24] = w)) : (w = N[24]),
            N[25] !== ei || N[26] !== V || N[27] !== es || N[28] !== $
              ? ((y = (e) => {
                  if (V || 0 !== e.button) return void e.preventDefault()
                  ;(ee(!1), el.current.clear(), es("keyboard"))
                  let t = e.currentTarget.ownerDocument.activeElement
                  ;((ea.current =
                    $ && t instanceof HTMLTextAreaElement && null != t.closest("[data-sketch-canvas-surface]")
                      ? { textarea: t, slider: e.currentTarget }
                      : null),
                    ei("pointer"))
                }),
                (N[25] = ei),
                (N[26] = V),
                (N[27] = es),
                (N[28] = $),
                (N[29] = y))
              : (y = N[29]),
            N[30] !== es
              ? ((_ = () => es("pointer")),
                (S = () => es("pointer")),
                (k = () => es("pointer")),
                (N[30] = es),
                (N[31] = _),
                (N[32] = S),
                (N[33] = k))
              : ((_ = N[31]), (S = N[32]), (k = N[33])),
            N[34] !== ei || N[35] !== V
              ? ((D = (e) => {
                  !V && "pointer" !== eo.current && i.has(e.key) && (ee(!0), el.current.add(e.key), ei("keyboard"))
                }),
                (N[34] = ei),
                (N[35] = V),
                (N[36] = D))
              : (D = N[36]),
            N[37] !== es
              ? ((j = (e) => {
                  i.has(e.key) && (el.current.delete(e.key), 0 === el.current.size && es("keyboard"))
                }),
                (N[37] = es),
                (N[38] = j))
              : (j = N[38]),
            N[39] !== V || N[40] !== q
              ? ((M = (e) => {
                  let [t] = e
                  V || null == t || q(t)
                }),
                (N[39] = V),
                (N[40] = q),
                (N[41] = M))
              : (M = N[41]))
          let ep = et
            ? "polygon(10% 0%, 90% 0%, calc(50% + 1px) 100%, calc(50% - 1px) 100%)"
            : "polygon(calc(50% - 1px) 0%, calc(50% + 1px) 0%, calc(50% + 1px) 100%, calc(50% - 1px) 100%)"
          ;(N[42] !== ep
            ? ((E = (0, r.jsx)("div", {
                ref: er,
                "aria-hidden": !0,
                className:
                  "pointer-events-none absolute inset-y-4 start-1/2 w-6 -translate-x-1/2 rtl:translate-x-1/2 browser:w-10",
                children: (0, r.jsx)("div", {
                  className: "absolute h-full w-full bg-[#8f8f8f]/40 dark:bg-[#afafaf]/40",
                  style: { clipPath: ep },
                }),
              })),
              (N[42] = ep),
              (N[43] = E))
            : (E = N[43]),
            N[44] === Symbol.for("react.memo_cache_sentinel")
              ? ((C = (0, r.jsx)(l.CC, { className: "relative h-[calc(100%_-_2rem)] w-full bg-transparent" })),
                (N[44] = C))
              : (C = N[44]))
          let eg = !V && Y && "outline outline-2 outline-offset-2 outline-[#2c67c5]",
            eb = et ? "scale-110" : "scale-100"
          return (
            N[45] !== eg || N[46] !== eb
              ? ((P = (0, a.A)(
                  "pointer-events-none block size-4 rounded-full border border-black/20 bg-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] browser:size-5",
                  eg,
                  eb,
                )),
                (N[45] = eg),
                (N[46] = eb),
                (N[47] = P))
              : (P = N[47]),
            N[48] !== P
              ? ((R = (0, r.jsx)("span", { "aria-hidden": !0, className: P })), (N[48] = P), (N[49] = R))
              : (R = N[49]),
            N[50] !== A || N[51] !== R
              ? ((T = (0, r.jsx)(l.zi, {
                  "aria-label": A,
                  className: "relative flex size-8 items-center justify-center rounded-full focus:outline-none",
                  children: R,
                })),
                (N[50] = A),
                (N[51] = R),
                (N[52] = T))
              : (T = N[52]),
            N[53] !== V ||
            N[54] !== O ||
            N[55] !== I ||
            N[56] !== F ||
            N[57] !== g ||
            N[58] !== em ||
            N[59] !== b ||
            N[60] !== v ||
            N[61] !== y ||
            N[62] !== _ ||
            N[63] !== S ||
            N[64] !== k ||
            N[65] !== D ||
            N[66] !== j ||
            N[67] !== M ||
            N[68] !== E ||
            N[69] !== T ||
            N[70] !== K ||
            N[71] !== eu
              ? ((z = (0, r.jsxs)(l.bL, {
                  ref: en,
                  className: g,
                  "data-sketch-preserve-text-focus": em,
                  disabled: V,
                  min: I,
                  max: O,
                  name: F,
                  title: K,
                  orientation: "vertical",
                  step: 1,
                  value: b,
                  onBlur: v,
                  onFocus: x,
                  onPointerEnter: eu,
                  onPointerMove: eu,
                  onPointerLeave: w,
                  onPointerDown: y,
                  onPointerUp: _,
                  onPointerCancel: S,
                  onLostPointerCapture: k,
                  onKeyDown: D,
                  onKeyUp: j,
                  onValueChange: M,
                  children: [E, C, T],
                })),
                (N[53] = V),
                (N[54] = O),
                (N[55] = I),
                (N[56] = F),
                (N[57] = g),
                (N[58] = em),
                (N[59] = b),
                (N[60] = v),
                (N[61] = y),
                (N[62] = _),
                (N[63] = S),
                (N[64] = k),
                (N[65] = D),
                (N[66] = j),
                (N[67] = M),
                (N[68] = E),
                (N[69] = T),
                (N[70] = K),
                (N[71] = eu),
                (N[72] = z))
              : (z = N[72]),
            z
          )
        },
      },
    )
  },
  kxZW(e, t, n) {
    var r = n("alUj"),
      o = n("niyd"),
      l = n("on57"),
      a = n("AApV"),
      s = n("VsZQ"),
      i = n("Uokk"),
      c = n("ZzFq")
    let u = [
        { color: "#000000", message: c.D.black },
        { color: "#6b7280", message: c.D.gray },
        { color: "#92400e", message: c.D.brown },
        { color: "#dc2626", message: c.D.red },
        { color: "#f97316", message: c.D.orange },
        { color: "#f59e0b", message: c.D.yellow },
        { color: "#16a34a", message: c.D.green },
        { color: "#0d9488", message: c.D.teal },
        { color: "#06b6d4", message: c.D.cyan },
        { color: "#2563eb", message: c.D.blue },
        { color: "#4f46e5", message: c.D.indigo },
        { color: "#9333ea", message: c.D.purple },
        { color: "#db2777", message: c.D.pink },
      ],
      d = [{ color: "#ffffff", message: c.D.white }, ...u.slice(1)]
    n.d(
      t,
      {},
      {
        l: function (e) {
          let t,
            n,
            f,
            m,
            h,
            p,
            g,
            b,
            v,
            x,
            w,
            y,
            _,
            S,
            k,
            D,
            j,
            M,
            E,
            C,
            P,
            R,
            T,
            z,
            N,
            A,
            U = (0, o.c)(93),
            {
              editor: V,
              snapshot: L,
              disabled: I,
              isDarkMode: O,
              open: F,
              dismissalBoundary: K,
              onOpenChange: B,
              compact: H,
              preserveTextFocus: q,
              onBeforeChange: G,
              onPresetSelect: W,
            } = e,
            $ = void 0 !== q && q,
            Q = (0, s.A)(),
            Z = (0, a.useId)(),
            X = (0, a.useId)(),
            J = (0, a.useRef)(0),
            Y = (0, a.useRef)(void 0),
            ee = (0, a.useRef)(null),
            et = (0, a.useRef)(null),
            en = (0, a.useRef)(null),
            er = (0, a.useRef)(null),
            eo = O ? d : u
          U[0] !== eo || U[1] !== L
            ? ((t = () =>
                eo.some((e) => {
                  let { color: t } = e
                  return t === L.style.color
                })
                  ? null
                  : L.style.color),
              (U[0] = eo),
              (U[1] = L),
              (U[2] = t))
            : (t = U[2])
          let [el, ea] = (0, a.useState)(t)
          if (U[3] !== eo || U[4] !== L) {
            let e
            ;(U[6] !== L
              ? ((e = (e) => {
                  let { color: t } = e
                  return t === L.style.color
                }),
                (U[6] = L),
                (U[7] = e))
              : (e = U[7]),
              (n = eo.some(e)),
              (U[3] = eo),
              (U[4] = L),
              (U[5] = n))
          } else n = U[5]
          let es = !n,
            ei = es ? L.style.color : el
          U[8] !== V || U[9] !== G
            ? ((f = (e, t) => {
                ;(G?.(), V.setStyle({ color: e }, { historyGroup: t }))
                let n = V.getSnapshot()
                ;("eraser" === n.activeTool || ("select" === n.activeTool && null == n.selectionId)) && V.setTool("pen")
              }),
              (U[8] = V),
              (U[9] = G),
              (U[10] = f))
            : (f = U[10])
          let ec = f
          U[11] === Symbol.for("react.memo_cache_sentinel")
            ? ((m = () => {
                ;(er.current?.(), (er.current = null), (Y.current = void 0))
              }),
              (U[11] = m))
            : (m = U[11])
          let eu = m
          U[12] !== B
            ? ((h = () => {
                null != Y.current && (eu(), B(!1))
              }),
              (U[12] = B),
              (U[13] = h))
            : (h = U[13])
          let ed = h
          U[14] !== ed || U[15] !== K || U[16] !== Z || U[17] !== B
            ? ((p = () => {
                ;(eu(), (Y.current = `${Z}-${(J.current = J.current + 1)}`), B(!0))
                let e = ee.current?.ownerDocument.defaultView,
                  t = (e) => {
                    let t = e.target
                    if (t instanceof Node && et.current?.contains(t)) return
                    let n = K ?? en.current
                    ;(((t instanceof Element && null != t.closest("[data-sketch-canvas-surface]")) ||
                      (null != n && !(t instanceof Node && n.contains(t)))) &&
                      (e.preventDefault(), e.stopPropagation()),
                      ed())
                  }
                ;(e?.addEventListener("pointerdown", t, !0),
                  (er.current = () => e?.removeEventListener("pointerdown", t, !0)))
              }),
              (U[14] = ed),
              (U[15] = K),
              (U[16] = Z),
              (U[17] = B),
              (U[18] = p))
            : (p = U[18])
          let ef = p
          U[19] !== ec
            ? ((g = (e) => {
                ;(ea(e), ec(e, Y.current))
              }),
              (U[19] = ec),
              (U[20] = g))
            : (g = U[20])
          let em = g,
            eh = (0, a.useEffectEvent)(eu),
            ep = (0, a.useEffectEvent)(ed),
            eg = (0, a.useEffectEvent)(em)
          ;(U[21] !== eg || U[22] !== ep || U[23] !== eh
            ? ((b = () => {
                let e = ee.current,
                  t = () => ep(),
                  n = () => {
                    ;(null != e && eg(e.value), ep())
                  }
                return (
                  e?.addEventListener("cancel", t),
                  e?.addEventListener("change", n),
                  () => {
                    ;(e?.removeEventListener("cancel", t), e?.removeEventListener("change", n), eh())
                  }
                )
              }),
              (U[21] = eg),
              (U[22] = ep),
              (U[23] = eh),
              (U[24] = b))
            : (b = U[24]),
            U[25] === Symbol.for("react.memo_cache_sentinel") ? ((v = []), (U[25] = v)) : (v = U[25]),
            (0, a.useEffect)(b, v),
            U[26] !== I || U[27] !== eh || U[28] !== F
              ? ((x = () => {
                  ;(!F || I) && eh()
                }),
                (U[26] = I),
                (U[27] = eh),
                (U[28] = F),
                (U[29] = x))
              : (x = U[29]),
            U[30] !== I || U[31] !== F ? ((w = [I, F]), (U[30] = I), (U[31] = F), (U[32] = w)) : (w = U[32]),
            (0, a.useEffect)(x, w))
          let eb = void 0 !== H && H ? "grid grid-cols-7 p-0" : "flex px-1 py-1 browser:py-1.5"
          ;(U[33] !== eb
            ? ((y = (0, l.A)("pointer-events-auto mx-auto w-max items-center gap-2 border-0 select-none", eb)),
              (U[33] = eb),
              (U[34] = y))
            : (y = U[34]),
            U[35] !== Q ? ((_ = Q.formatMessage(c.D.colors)), (U[35] = Q), (U[36] = _)) : (_ = U[36]),
            U[37] === Symbol.for("react.memo_cache_sentinel")
              ? ((S = (0, r.jsx)("legend", { className: "sr-only", children: (0, r.jsx)(i.A, { ...c.D.colors }) })),
                (U[37] = S))
              : (S = U[37]),
            U[38] === Symbol.for("react.memo_cache_sentinel")
              ? ((k = (0, r.jsx)("span", { className: "sr-only", children: (0, r.jsx)(i.A, { ...c.D.customColor }) })),
                (U[38] = k))
              : (k = U[38]))
          let ev = `sketch-custom-color-${Z}`,
            ex = ei ?? "#a855f7"
          ;(U[39] !== ei || U[40] !== ef || U[41] !== ec
            ? ((D = (e) => {
                ;(e.stopPropagation(), ef(), null != ei && ec(ei, Y.current))
              }),
              (U[39] = ei),
              (U[40] = ef),
              (U[41] = ec),
              (U[42] = D))
            : (D = U[42]),
            U[43] !== ef || U[44] !== em
              ? ((j = (e) => {
                  ;(null == Y.current && ef(), em(e.currentTarget.value))
                }),
                (U[43] = ef),
                (U[44] = em),
                (U[45] = j))
              : (j = U[45]),
            U[46] !== I || U[47] !== X || U[48] !== ev || U[49] !== ex || U[50] !== D || U[51] !== j
              ? ((M = (0, r.jsx)("input", {
                  ref: ee,
                  "aria-describedby": X,
                  className:
                    "peer absolute inset-0 z-20 m-0 h-full w-full cursor-interaction touch-manipulation border-0 bg-transparent p-0 opacity-0 disabled:cursor-not-allowed",
                  disabled: I,
                  name: ev,
                  type: "color",
                  value: ex,
                  onClick: D,
                  onInput: j,
                })),
                (U[46] = I),
                (U[47] = X),
                (U[48] = ev),
                (U[49] = ex),
                (U[50] = D),
                (U[51] = j),
                (U[52] = M))
              : (M = U[52]))
          let ew = es
              ? "ring-2 ring-[#2c67c5] ring-offset-2"
              : "peer-enabled:peer-hover:scale-105 peer-enabled:peer-hover:ring-2 peer-enabled:peer-hover:ring-black/15 dark:peer-enabled:peer-hover:ring-white/25",
            ey = O ? "ring-offset-[#212121]" : "ring-offset-white"
          if (
            (U[53] !== ew || U[54] !== ey
              ? ((E = (0, l.A)(
                  "pointer-events-none relative z-10 size-full rounded-full bg-[conic-gradient(from_210deg,#ff375f_0deg,#ff9f0a_48deg,#ffd60a_92deg,#30d158_142deg,#64d2ff_202deg,#0a84ff_242deg,#5e5ce6_282deg,#bf5af2_324deg,#ff375f_360deg)] shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2c67c5] peer-disabled:opacity-50",
                  ew,
                  ey,
                )),
                (U[53] = ew),
                (U[54] = ey),
                (U[55] = E))
              : (E = U[55]),
            U[56] !== ei
              ? ((C =
                  null != ei &&
                  (0, r.jsxs)(r.Fragment, {
                    children: [
                      (0, r.jsx)("span", { className: "absolute inset-[3px] rounded-full bg-white" }),
                      (0, r.jsx)("span", {
                        className:
                          "absolute inset-[5px] rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,0.18)] dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]",
                        style: { backgroundColor: ei },
                      }),
                    ],
                  })),
                (U[56] = ei),
                (U[57] = C))
              : (C = U[57]),
            U[58] !== E || U[59] !== C
              ? ((P = (0, r.jsx)("span", { "aria-hidden": !0, className: E, children: C })),
                (U[58] = E),
                (U[59] = C),
                (U[60] = P))
              : (P = U[60]),
            U[61] !== M || U[62] !== P
              ? ((R = (0, r.jsxs)("label", {
                  ref: et,
                  className: "relative flex size-5 shrink-0 items-center justify-center rounded-full browser:size-6",
                  children: [k, M, P],
                })),
                (U[61] = M),
                (U[62] = P),
                (U[63] = R))
              : (R = U[63]),
            U[64] !== es
              ? ((T = es
                  ? (0, r.jsx)(i.A, {
                      id: "chatgpt.sketch.composer_modal.color.custom.selected",
                      defaultMessage: "Selected",
                    })
                  : (0, r.jsx)(i.A, {
                      id: "chatgpt.sketch.composer_modal.color.custom.not_selected",
                      defaultMessage: "Not selected",
                    })),
                (U[64] = es),
                (U[65] = T))
              : (T = U[65]),
            U[66] !== X || U[67] !== T
              ? ((z = (0, r.jsx)("span", { id: X, className: "sr-only", children: T })),
                (U[66] = X),
                (U[67] = T),
                (U[68] = z))
              : (z = U[68]),
            U[69] !== I ||
              U[70] !== Q ||
              U[71] !== O ||
              U[72] !== W ||
              U[73] !== eo ||
              U[74] !== $ ||
              U[75] !== ec ||
              U[76] !== L)
          ) {
            let e
            ;(U[78] !== I || U[79] !== Q || U[80] !== O || U[81] !== W || U[82] !== $ || U[83] !== ec || U[84] !== L
              ? ((e = (e) => {
                  let { color: t, message: n } = e
                  return (0, r.jsx)(
                    "button",
                    {
                      className: (0, l.A)(
                        "size-5 shrink-0 cursor-interaction rounded-full border border-black/20 shadow-[0_1px_3px_0_rgba(0,0,0,0.1),0_1px_2px_-1px_rgba(0,0,0,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2c67c5] disabled:cursor-not-allowed disabled:opacity-50 browser:size-6 dark:border-white/25",
                        L.style.color === t
                          ? "ring-2 ring-[#2c67c5] ring-offset-2"
                          : "enabled:hover:scale-105 enabled:hover:ring-2 enabled:hover:ring-black/15 dark:enabled:hover:ring-white/25",
                        O ? "ring-offset-[#212121]" : "ring-offset-white",
                      ),
                      "aria-label": Q.formatMessage(n),
                      "aria-pressed": L.style.color === t,
                      disabled: I,
                      style: { backgroundColor: t },
                      type: "button",
                      onPointerDown: (e) => {
                        $ && e.preventDefault()
                      },
                      onClick: () => {
                        ;(ec(t), W?.())
                      },
                    },
                    t,
                  )
                }),
                (U[78] = I),
                (U[79] = Q),
                (U[80] = O),
                (U[81] = W),
                (U[82] = $),
                (U[83] = ec),
                (U[84] = L),
                (U[85] = e))
              : (e = U[85]),
              (N = eo.map(e)),
              (U[69] = I),
              (U[70] = Q),
              (U[71] = O),
              (U[72] = W),
              (U[73] = eo),
              (U[74] = $),
              (U[75] = ec),
              (U[76] = L),
              (U[77] = N))
          } else N = U[77]
          return (
            U[86] !== I || U[87] !== y || U[88] !== _ || U[89] !== R || U[90] !== z || U[91] !== N
              ? ((A = (0, r.jsxs)("fieldset", {
                  ref: en,
                  className: y,
                  "aria-label": _,
                  disabled: I,
                  children: [S, R, z, N],
                })),
                (U[86] = I),
                (U[87] = y),
                (U[88] = _),
                (U[89] = R),
                (U[90] = z),
                (U[91] = N),
                (U[92] = A))
              : (A = U[92]),
            A
          )
        },
      },
    )
  },
  RiwP(e, t, n) {
    n.d(t, { SketchComposerHost: () => $, t: () => Q })
    var r = n("alUj"),
      o = n("niyd"),
      l = n("AApV"),
      a = n("Uokk"),
      s = n("ygO2"),
      i = n("fUne"),
      c = n("mUDD"),
      u = n("T1PX"),
      d = n("fo2r"),
      f = n("ho10"),
      m = n("wD9O"),
      h = n("eGPX"),
      p = n("v2mk")
    function g(e) {
      let t,
        n,
        a,
        s,
        i,
        c = (0, o.c)(19),
        { onComplete: u, transition: g } = e,
        x = (0, d.Ul)(h.x),
        w = (0, m.dz)(),
        y = (0, l.useRef)(null)
      return (c[0] !== u || c[1] !== x || c[2] !== g || c[3] !== w
        ? ((t = () => {
            if (x) return void u(g)
            let e = y.current,
              t = e?.ownerDocument.defaultView
            if (null == e || null == t) return void u(g)
            let n = null,
              r = !1,
              o = !1,
              l = null,
              a = null,
              s = null,
              i = null,
              c = !1,
              d = null,
              f = null,
              m = null,
              h = "",
              _ = () => {
                r || o || ((o = !0), u(g))
              },
              S = (e) => {
                n = t.requestAnimationFrame(e)
              },
              k = (t) => {
                var u, x, y, D, j, M, E
                let C, P
                if (((n = null), r || o)) return
                let R = (function (e, t) {
                  for (let n of e.querySelectorAll("[data-attachment-transition-target]"))
                    if (n.dataset.attachmentTransitionTarget === t) return n
                  return null
                })(e.ownerDocument, g.targetUploadId)
                if (
                  (null != R &&
                    R !== m &&
                    (null != m && (m.style.visibility = h),
                    (m = R),
                    (h = R.style.visibility),
                    (R.style.visibility = "hidden")),
                  null != R &&
                    null == a &&
                    !c &&
                    ((c = !0),
                    (function (e, t) {
                      let n = e.parentElement
                      for (; null != n;) {
                        let r = n.ownerDocument.defaultView?.getComputedStyle(n)
                        if ((0, p.E)(r?.overflowX, "auto", "scroll") && n.scrollWidth > n.clientWidth) {
                          let r = e.getBoundingClientRect(),
                            o = n.getBoundingClientRect(),
                            l = 0
                          if (
                            (r.left < o.left ? (l = r.left - o.left) : r.right > o.right && (l = r.right - o.right),
                            0 === l)
                          )
                            return !1
                          let a = n.scrollLeft
                          return ((n.scrollLeft += l / t), n.scrollLeft !== a)
                        }
                        n = n.parentElement
                      }
                      return !1
                    })(R, w)))
                )
                  return void S(k)
                let T =
                  null == R
                    ? null
                    : (function (e, t) {
                        let n = e.getBoundingClientRect()
                        if (n.width <= 0 || n.height <= 0) return null
                        let r = e.ownerDocument.defaultView,
                          o = r?.visualViewport,
                          l = r?.getComputedStyle(e),
                          a = Number.parseFloat(l?.borderTopLeftRadius ?? "")
                        return {
                          left: (n.left + (o?.offsetLeft ?? 0)) / t,
                          top: (n.top + (o?.offsetTop ?? 0)) / t,
                          width: n.width / t,
                          height: n.height / t,
                          borderRadius: Number.isFinite(a) && a >= 0 ? a : 18,
                          cornerShape: l?.getPropertyValue("corner-shape") || "round",
                        }
                      })(R, w)
                if (null == T && null == a) return (null == l && (l = t), t - l >= 500) ? void _() : void S(k)
                if (null == T) {
                  if ((null == i && (i = t), null == f || t - i >= 100)) return void _()
                } else i = null
                let z = T ?? f
                if (null == z) return void _()
                if (null == a) {
                  let n, r
                  ;((a = t),
                    (s = t + 400),
                    (u = g.source),
                    (x = z),
                    (n = u.left + u.width / 2),
                    (r = x.left + x.width / 2),
                    (d = {
                      arcHeight: Math.min(24, Math.max(10, 0.08 * Math.abs(x.top - u.top))),
                      direction: r >= n ? 1 : -1,
                    }),
                    (f = z),
                    v(e, 400),
                    b(e, z))
                } else {
                  if (
                    null != T &&
                    null != f &&
                    ((y = f),
                    (D = T),
                    y.cornerShape !== D.cornerShape ||
                      Math.abs(y.borderRadius - D.borderRadius) > 0.5 ||
                      Math.abs(y.height - D.height) > 0.5 ||
                      Math.abs(y.left - D.left) > 0.5 ||
                      Math.abs(y.top - D.top) > 0.5 ||
                      Math.abs(y.width - D.width) > 0.5)
                  ) {
                    let n = Math.max(48, a + 400 - t)
                    ;(v(e, n, "linear"), b(e, T), (s = Math.max(s ?? 0, t + n)), (f = T))
                  }
                }
                null == a || null == s || null == d || null == f
                  ? _()
                  : ((j = e),
                      (M = d),
                      (C = Math.sin((E = Math.min(1, (t - a) / 400)) * Math.PI) * M.arcHeight),
                      (P = -2.5 * Math.sin(E * Math.PI) * M.direction),
                      (j.style.transform = "translateY(" + String(-C) + "px) rotate(" + String(P) + "deg)"),
                      t >= s && null != T)
                    ? S(() => _())
                    : S(k)
              }
            return (
              S(k),
              () => {
                ;((r = !0), null != m && (m.style.visibility = h), null != n && t.cancelAnimationFrame(n))
              }
            )
          }),
          (n = [u, x, g, w]),
          (c[0] = u),
          (c[1] = x),
          (c[2] = g),
          (c[3] = w),
          (c[4] = t),
          (c[5] = n))
        : ((t = c[4]), (n = c[5])),
      (0, l.useLayoutEffect)(t, n),
      x)
        ? null
        : (c[6] !== g.source.backgroundColor ||
          c[7] !== g.source.borderRadius ||
          c[8] !== g.source.height ||
          c[9] !== g.source.left ||
          c[10] !== g.source.top ||
          c[11] !== g.source.width ||
          c[12] !== w
            ? ((a = {
                zoom: w,
                backgroundColor: g.source.backgroundColor,
                borderRadius: g.source.borderRadius,
                height: g.source.height,
                left: g.source.left,
                top: g.source.top,
                transformOrigin: "center",
                width: g.source.width,
                willChange: "border-radius, corner-shape, height, left, top, transform, width",
              }),
              (c[6] = g.source.backgroundColor),
              (c[7] = g.source.borderRadius),
              (c[8] = g.source.height),
              (c[9] = g.source.left),
              (c[10] = g.source.top),
              (c[11] = g.source.width),
              (c[12] = w),
              (c[13] = a))
            : (a = c[13]),
          c[14] !== g.imageUrl
            ? ((s = (0, r.jsx)("img", {
                alt: "",
                className: "h-full w-full object-cover",
                decoding: "sync",
                draggable: !1,
                src: g.imageUrl,
              })),
              (c[14] = g.imageUrl),
              (c[15] = s))
            : (s = c[15]),
          c[16] !== a || c[17] !== s
            ? ((i = (0, f.createPortal)(
                (0, r.jsx)("div", {
                  ref: y,
                  className:
                    "pointer-events-none fixed z-50 overflow-hidden shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]",
                  "aria-hidden": "true",
                  style: a,
                  children: s,
                }),
                document.body,
              )),
              (c[16] = a),
              (c[17] = s),
              (c[18] = i))
            : (i = c[18]),
          i)
    }
    function b(e, t) {
      ;(e.style.setProperty("corner-shape", t.cornerShape),
        Object.assign(e.style, {
          borderRadius: String(t.borderRadius) + "px",
          height: String(t.height) + "px",
          left: String(t.left) + "px",
          top: String(t.top) + "px",
          width: String(t.width) + "px",
        }))
    }
    function v(e, t, n = "cubic-bezier(0.25, 0.46, 0.45, 0.94)") {
      Object.assign(e.style, {
        transitionDuration: String(t) + "ms",
        transitionProperty: "border-radius, corner-shape, height, left, top, width",
        transitionTimingFunction: n,
      })
    }
    var x = n("VKZQ"),
      w = n("VsZQ"),
      y = n("bVeK"),
      _ = n("UxN3"),
      S = n("GQB6"),
      k = n("tO3J"),
      D = n("kxZW"),
      j = n("nNy5"),
      M = n("ZzFq"),
      E = n("on57"),
      C = n("B5Rv"),
      P = n("kCJ5"),
      R = n("LQE8"),
      T = n("nucZ"),
      z = n("pUwf")
    let N = { type: "spring", stiffness: 350, damping: 28, mass: 0.65 }
    function A(e) {
      let t,
        n,
        a,
        s,
        c,
        u,
        f,
        p,
        g,
        b,
        v,
        x,
        w,
        y,
        _,
        S,
        k,
        D,
        j,
        M,
        A,
        U,
        V,
        L,
        I,
        O,
        F = (0, o.c)(65)
      F[0] !== e
        ? (({
            children: t,
            contentProps: n,
            overlayClassName: s,
            shouldIgnoreClickOutside: u,
            onRequestClose: a,
            ...c
          } = e),
          (F[0] = e),
          (F[1] = t),
          (F[2] = n),
          (F[3] = a),
          (F[4] = s),
          (F[5] = c),
          (F[6] = u))
        : ((t = F[1]), (n = F[2]), (a = F[3]), (s = F[4]), (c = F[5]), (u = F[6]))
      let K = (0, m.dz)(),
        B = (0, d.Ul)(h.x),
        H = (0, C.m)(),
        q = (0, P.d)(0),
        G = (0, l.useRef)(null),
        W = (0, l.useRef)(null),
        $ = (0, l.useRef)(0),
        Q = (0, l.useRef)(u),
        Z = (0, l.useRef)(null),
        [X, J] = (0, l.useState)(!1)
      F[7] !== B ? ((f = B ? { duration: 0 } : N), (F[7] = B), (F[8] = f)) : (f = F[8])
      let Y = f
      ;(F[9] !== u
        ? ((p = () => {
            Q.current = u
          }),
          (g = [u]),
          (F[9] = u),
          (F[10] = p),
          (F[11] = g))
        : ((p = F[10]), (g = F[11])),
        (0, l.useLayoutEffect)(p, g),
        F[12] === Symbol.for("react.memo_cache_sentinel")
          ? ((b = () => () => {
              ;(($.current = $.current + 1), W.current?.stop(), null != Z.current && cancelAnimationFrame(Z.current))
            }),
            (v = []),
            (F[12] = b),
            (F[13] = v))
          : ((b = F[12]), (v = F[13])),
        (0, l.useEffect)(b, v),
        F[14] !== q || F[15] !== Y
          ? ((x = () => {
              ;(J(!1), (W.current = (0, R.i)(q, 0, Y)), (Z.current = requestAnimationFrame(() => G.current?.focus())))
            }),
            (F[14] = q),
            (F[15] = Y),
            (F[16] = x))
          : (x = F[16]))
      let ee = x,
        et = u || X
      F[17] !== et || F[18] !== q || F[19] !== a || F[20] !== ee || F[21] !== Y
        ? ((w = async () => {
            if (et || null == G.current) return
            J(!0)
            let e = ($.current = $.current + 1)
            if (((W.current = (0, R.i)(q, G.current.offsetHeight, Y)), await W.current, e === $.current)) {
              if (Q.current) return void ee()
              a(ee)
            }
          }),
          (F[17] = et),
          (F[18] = q),
          (F[19] = a),
          (F[20] = ee),
          (F[21] = Y),
          (F[22] = w))
        : (w = F[22])
      let en = w
      ;(F[23] !== K
        ? ((y = (e) => {
            let { x: t, y: n } = e
            return { x: t / K, y: n / K }
          }),
          (F[23] = K),
          (F[24] = y))
        : (y = F[24]),
        F[25] !== n ? ((_ = { ...n, asChild: !0 }), (F[25] = n), (F[26] = _)) : (_ = F[26]))
      let er = X && "opacity-0"
      return (
        F[27] !== s || F[28] !== er ? ((S = (0, E.A)(s, er)), (F[27] = s), (F[28] = er), (F[29] = S)) : (S = F[29]),
        F[30] !== en
          ? ((k = (e) => {
              e || en()
            }),
            (F[30] = en),
            (F[31] = k))
          : (k = F[31]),
        F[32] === Symbol.for("react.memo_cache_sentinel") ? ((D = { y: 0 }), (F[32] = D)) : (D = F[32]),
        F[33] !== B ? ((j = !B && { y: "100%" }), (F[33] = B), (F[34] = j)) : (j = F[34]),
        F[35] !== q ? ((M = { y: q }), (F[35] = q), (F[36] = M)) : (M = F[36]),
        F[37] === Symbol.for("react.memo_cache_sentinel") ? ((A = { top: 0 }), (F[37] = A)) : (A = F[37]),
        F[38] !== et || F[39] !== H
          ? ((U = (e) => {
              e.target !== e.currentTarget || et || H.start(e)
            }),
            (F[38] = et),
            (F[39] = H),
            (F[40] = U))
          : (U = F[40]),
        F[41] !== en || F[42] !== q || F[43] !== u || F[44] !== Y
          ? ((V = (e, t) => {
              let n = G.current?.offsetHeight ?? 0
              !u && (q.get() > n / 2 || t.velocity.y > 500) ? en() : (W.current = (0, R.i)(q, 0, Y))
            }),
            (F[41] = en),
            (F[42] = q),
            (F[43] = u),
            (F[44] = Y),
            (F[45] = V))
          : (V = F[45]),
        F[46] !== t ||
        F[47] !== H ||
        F[48] !== X ||
        F[49] !== j ||
        F[50] !== M ||
        F[51] !== U ||
        F[52] !== V ||
        F[53] !== Y
          ? ((L = (0, r.jsx)(T.P.div, {
              ref: G,
              className: "touch-pan-x",
              inert: X,
              animate: D,
              initial: j,
              transition: Y,
              style: M,
              drag: "y",
              dragControls: H,
              dragConstraints: A,
              dragElastic: 0,
              dragListener: !1,
              dragMomentum: !1,
              onPointerDown: U,
              onDragEnd: V,
              children: t,
            })),
            (F[46] = t),
            (F[47] = H),
            (F[48] = X),
            (F[49] = j),
            (F[50] = M),
            (F[51] = U),
            (F[52] = V),
            (F[53] = Y),
            (F[54] = L))
          : (L = F[54]),
        F[55] !== et || F[56] !== c || F[57] !== S || F[58] !== k || F[59] !== L || F[60] !== _
          ? ((I = (0, r.jsx)(i.lG, {
              ...c,
              contentProps: _,
              overlayClassName: S,
              shouldIgnoreClickOutside: et,
              onOpenChange: k,
              children: L,
            })),
            (F[55] = et),
            (F[56] = c),
            (F[57] = S),
            (F[58] = k),
            (F[59] = L),
            (F[60] = _),
            (F[61] = I))
          : (I = F[61]),
        F[62] !== I || F[63] !== y
          ? ((O = (0, r.jsx)(z.x, { transformPagePoint: y, children: I })), (F[62] = I), (F[63] = y), (F[64] = O))
          : (O = F[64]),
        O
      )
    }
    var U = n("zDDz")
    function V(e) {
      let t,
        n,
        s,
        u,
        f,
        p,
        g,
        b,
        v,
        S,
        k,
        E,
        C,
        P,
        R,
        T,
        z,
        N,
        V,
        K,
        W,
        $,
        Q,
        Z,
        X,
        J,
        Y,
        ee,
        et,
        en,
        er,
        eo,
        el,
        ea,
        es,
        ei,
        ec,
        eu,
        ed,
        ef,
        em,
        eh,
        ep,
        eg,
        eb = (0, o.c)(155),
        {
          allowCloseWhileSaving: ev,
          editor: ex,
          canSave: ew,
          doneLabel: ey,
          isSaving: e_,
          isDarkMode: eS,
          onRequestClose: ek,
          onDone: eD,
        } = e,
        ej = (0, w.A)(),
        eM = (0, m.dz)(),
        [eE] = (0, l.useState)(H),
        [eC, eP] = (0, l.useState)(null)
      eb[0] !== ex ? ((t = () => ex.getSurfaceBounds()), (eb[0] = ex), (eb[1] = t)) : (t = eb[1])
      let [eR, eT] = (0, l.useState)(t),
        [ez, eN] = (0, l.useState)(null),
        [eA, eU] = (0, l.useState)(null),
        [eV, eL] = (0, l.useState)(null),
        eI = (0, d.Ul)(h.x)
      eb[2] !== eI ? ((n = () => !eI), (eb[2] = eI), (eb[3] = n)) : (n = eb[3])
      let [eO, eF] = (0, l.useState)(n),
        eK = (0, l.useRef)("pen"),
        eB = (0, x.B4)(ex),
        eH = !ew || e_,
        eq = e_ && !(void 0 !== ev && ev)
      eb[4] !== ey || eb[5] !== ej || eb[6] !== e_
        ? ((s = e_ ? ej.formatMessage(M.D.saving) : (ey ?? ej.formatMessage(M.D.done))),
          (eb[4] = ey),
          (eb[5] = ej),
          (eb[6] = e_),
          (eb[7] = s))
        : (s = eb[7])
      let eG = s
      eH && null != eA && eU(null)
      let eW = eH || 0 === eB.effectiveDocument.objects.length,
        e$ = eS ? "#212121" : "#ffffff",
        eQ = null != eR && null != ez,
        eZ = eQ ? Math.min(ez.width / eR.width, ez.height / eR.height) : 1
      ;(eb[8] !== eO
        ? ((u = () => {
            if (!eO) return
            let e = window.setTimeout(() => eF(!1), 600)
            return () => window.clearTimeout(e)
          }),
          (f = [eO]),
          (eb[8] = eO),
          (eb[9] = u),
          (eb[10] = f))
        : ((u = eb[9]), (f = eb[10])),
        (0, l.useEffect)(u, f),
        eb[11] !== eC || eb[12] !== eV
          ? ((p = () => {
              let e = [eC?.closest('[role="dialog"]'), eV].filter(B).map(F)
              return () => e.forEach(O)
            }),
            (g = [eC, eV]),
            (eb[11] = eC),
            (eb[12] = eV),
            (eb[13] = p),
            (eb[14] = g))
          : ((p = eb[13]), (g = eb[14])),
        (0, l.useLayoutEffect)(p, g),
        eb[15] !== eC
          ? ((v = () => {
              if (null == eC) return
              let e = () => {
                let e = eC.clientWidth,
                  t = eC.clientHeight
                e <= 0 ||
                  t <= 0 ||
                  (eT((n) => n ?? { width: e, height: t }),
                  eN((n) => (n?.width === e && n.height === t ? n : { width: e, height: t })))
              }
              e()
              let t = new ResizeObserver(e)
              return (t.observe(eC), () => t.disconnect())
            }),
            (b = [eC]),
            (eb[15] = eC),
            (eb[16] = b),
            (eb[17] = v))
          : ((b = eb[16]), (v = eb[17])),
        (0, l.useLayoutEffect)(v, b),
        eb[18] !== ex || eb[19] !== eE || eb[20] !== eB.activeTool || eb[21] !== eB.selectionId
          ? ((S = () => {
              eE &&
                ((0, U.L)(eB.activeTool)
                  ? ((eK.current = eB.activeTool), null != eB.selectionId && ex.clearSelection())
                  : "select" === eB.activeTool && ex.setTool(eK.current))
            }),
            (k = [ex, eE, eB.activeTool, eB.selectionId]),
            (eb[18] = ex),
            (eb[19] = eE),
            (eb[20] = eB.activeTool),
            (eb[21] = eB.selectionId),
            (eb[22] = S),
            (eb[23] = k))
          : ((S = eb[22]), (k = eb[23])),
        (0, l.useLayoutEffect)(S, k),
        eb[24] !== e$ || eb[25] !== eC || eb[26] !== eR || eb[27] !== eM
          ? ((E = (e) => {
              if (null == eC || null == eR) return null
              let t = eC.getBoundingClientRect(),
                n = eC.ownerDocument.defaultView?.visualViewport,
                r = Math.min(t.width / eR.width, t.height / eR.height)
              return {
                left: (t.left + (n?.offsetLeft ?? 0) + (t.width - eR.width * r) / 2 + e.x * r) / eM,
                top: (t.top + (n?.offsetTop ?? 0) + (t.height - eR.height * r) / 2 + e.y * r) / eM,
                width: (e.width * r) / eM,
                height: (e.height * r) / eM,
                backgroundColor: e$,
                borderRadius: 12,
              }
            }),
            (eb[24] = e$),
            (eb[25] = eC),
            (eb[26] = eR),
            (eb[27] = eM),
            (eb[28] = E))
          : (E = eb[28]))
      let eX = E
      eb[29] !== eC || eb[30] !== ex
        ? ((C = () => {
            ;(eC?.querySelector("textarea:focus") != null &&
              eC.querySelector('canvas[role="application"]')?.focus({ preventScroll: !0 }),
              ex.commitPendingTextEdit())
          }),
          (eb[29] = eC),
          (eb[30] = ex),
          (eb[31] = C))
        : (C = eb[31])
      let eJ = C
      eb[32] !== eq || eb[33] !== ek
        ? ((P = () => {
            eq || ek()
          }),
          (eb[32] = eq),
          (eb[33] = ek),
          (eb[34] = P))
        : (P = eb[34])
      let eY = P
      eb[35] !== eE
        ? ((R = eE ? { component: A, size: "sheet", contentClassName: "pb-4" } : { component: i.lG, size: "square" }),
          (eb[35] = eE),
          (eb[36] = R))
        : (R = eb[36])
      let { component: e0, size: e1, contentClassName: e2 } = R,
        e5 = eI ? void 0 : "transition-opacity duration-250 starting:opacity-0",
        e3 = eq || null != eA
      ;(eb[37] !== eE || eb[38] !== eM
        ? ((T = eE ? { height: `calc(70dvh / ${eM} + 1rem)` } : void 0), (eb[37] = eE), (eb[38] = eM), (eb[39] = T))
        : (T = eb[39]),
        eb[40] !== eC || eb[41] !== eH || eb[42] !== ex || eb[43] !== eA || eb[44] !== eV
          ? ((z = (e) => {
              let t = e.target
              if (
                e.defaultPrevented ||
                e.nativeEvent.isComposing ||
                !(t instanceof HTMLElement) ||
                (!e.currentTarget.contains(t) && !eV?.contains(t)) ||
                t.isContentEditable ||
                t.matches('textarea, select, input:not([type="color"]):not([type="range"])')
              )
                return
              let n = q(e.nativeEvent)
              if (null != n) {
                if ("color" === eA) {
                  let e = eC?.querySelector('input[type="color"]')
                  if (!globalThis.CSS?.supports?.("selector(:open)") || e?.matches(":open") !== !1) return
                  eU(null)
                }
                ;(e.preventDefault(), e.stopPropagation(), eH || ex[n]())
              }
            }),
            (eb[40] = eC),
            (eb[41] = eH),
            (eb[42] = ex),
            (eb[43] = eA),
            (eb[44] = eV),
            (eb[45] = z))
          : (z = eb[45]),
        eb[46] !== eq || eb[47] !== ex || eb[48] !== e_
          ? ((N = (e) => {
              let t = ex.getSnapshot()
              ;(eq ||
                (!e_ &&
                  e.target instanceof Element &&
                  null != e.target.closest("[data-sketch-canvas-surface]") &&
                  (t.hasActiveGesture || t.hasPendingTextEdit || null != t.selectionId || "text" === t.activeTool))) &&
                e.preventDefault()
            }),
            (eb[46] = eq),
            (eb[47] = ex),
            (eb[48] = e_),
            (eb[49] = N))
          : (N = eb[49]),
        eb[50] !== T || eb[51] !== z || eb[52] !== N
          ? ((V = {
              "aria-describedby": void 0,
              style: T,
              shouldStopPointerDownPropagation: !1,
              onKeyDown: z,
              onOpenAutoFocus: I,
              onEscapeKeyDown: N,
            }),
            (eb[50] = T),
            (eb[51] = z),
            (eb[52] = N),
            (eb[53] = V))
          : (V = eb[53]),
        eb[54] !== eY
          ? ((K = (e) => {
              e || eY()
            }),
            (eb[54] = eY),
            (eb[55] = K))
          : (K = eb[55]),
        eb[56] === Symbol.for("react.memo_cache_sentinel")
          ? ((W = (0, r.jsx)(i.L3, { className: "sr-only", children: (0, r.jsx)(a.A, { ...M.D.title }) })),
            (eb[56] = W))
          : (W = eb[56]),
        eb[57] !== eW || eb[58] !== eX || eb[59] !== eD
          ? (($ = (e) => {
              ;(e.preventDefault(), e.stopPropagation(), eW || eD(eX))
            }),
            (eb[57] = eW),
            (eb[58] = eX),
            (eb[59] = eD),
            (eb[60] = $))
          : ($ = eb[60]),
        eb[61] !== eA
          ? ((Q = (e) => {
              null != eA &&
                e.target instanceof Element &&
                null != e.target.closest("[data-sketch-canvas-surface]") &&
                e.preventDefault()
            }),
            (eb[61] = eA),
            (eb[62] = Q))
          : (Q = eb[62]),
        eb[63] !== e$ ||
        eb[64] !== eQ ||
        eb[65] !== eC ||
        eb[66] !== eH ||
        eb[67] !== ex ||
        eb[68] !== eZ ||
        eb[69] !== ej ||
        eb[70] !== eR ||
        eb[71] !== ez ||
        eb[72] !== eM
          ? ((Z =
              eQ &&
              (0, r.jsx)("div", {
                className: "absolute",
                style: {
                  zoom: 1 / eM,
                  left: ((ez.width - eR.width * eZ) / 2) * eM,
                  top: ((ez.height - eR.height * eZ) / 2) * eM,
                  width: eR.width * eZ * eM,
                  height: eR.height * eZ * eM,
                },
                children: (0, r.jsx)(x.fp, {
                  "aria-label": ej.formatMessage(M.D.canvas),
                  className: "h-full w-full",
                  backgroundColor: e$,
                  clipboardScope: eC,
                  editor: ex,
                  surfaceSize: eR,
                  readOnly: eH,
                }),
              })),
            (eb[63] = e$),
            (eb[64] = eQ),
            (eb[65] = eC),
            (eb[66] = eH),
            (eb[67] = ex),
            (eb[68] = eZ),
            (eb[69] = ej),
            (eb[70] = eR),
            (eb[71] = ez),
            (eb[72] = eM),
            (eb[73] = Z))
          : (Z = eb[73]),
        eb[74] !== ej ? ((X = ej.formatMessage(M.D.close)), (eb[74] = ej), (eb[75] = X)) : (X = eb[75]),
        eb[76] === Symbol.for("react.memo_cache_sentinel")
          ? ((J = (0, r.jsx)(_.b5, { icon: { 16: y.EjW, 20: y.P9U } })), (eb[76] = J))
          : (J = eb[76]),
        eb[77] !== eq || eb[78] !== eY || eb[79] !== X
          ? ((Y = (0, r.jsx)("div", {
              className: "absolute inset-y-0 start-0 flex items-center",
              children: (0, r.jsx)(G, { label: X, disabled: eq, onClick: eY, children: J }),
            })),
            (eb[77] = eq),
            (eb[78] = eY),
            (eb[79] = X),
            (eb[80] = Y))
          : (Y = eb[80]),
        eb[81] !== eJ ||
        eb[82] !== eH ||
        eb[83] !== ex ||
        eb[84] !== eE ||
        eb[85] !== eA ||
        eb[86] !== eB.activeTool ||
        eb[87] !== eB.hasActiveGesture
          ? ((ee =
              (!eE || !eB.hasActiveGesture) &&
              (0, r.jsx)(j.h2, {
                activeTool: eB.activeTool,
                disabled: eH,
                isMobile: eE,
                open: "shapes" === eA,
                shapesContentRef: eL,
                onOpenChange: (e) => eU(e ? "shapes" : null),
                onToolChange: (e) => {
                  ;(eJ(), (0, U.L)(e) && (eK.current = e), ex.setTool(e))
                },
              })),
            (eb[81] = eJ),
            (eb[82] = eH),
            (eb[83] = ex),
            (eb[84] = eE),
            (eb[85] = eA),
            (eb[86] = eB.activeTool),
            (eb[87] = eB.hasActiveGesture),
            (eb[88] = ee))
          : (ee = eb[88]),
        eb[89] !== ej ? ((et = ej.formatMessage(M.D.undo)), (eb[89] = ej), (eb[90] = et)) : (et = eb[90]))
      let e4 = eH || !eB.canUndo
      ;(eb[91] !== eJ || eb[92] !== ex
        ? ((en = () => {
            ;(eJ(), ex.undo())
          }),
          (eb[91] = eJ),
          (eb[92] = ex),
          (eb[93] = en))
        : (en = eb[93]),
        eb[94] === Symbol.for("react.memo_cache_sentinel")
          ? ((er = (0, r.jsx)(_.b5, { icon: { 16: y.O8y, 20: y.jlm } })), (eb[94] = er))
          : (er = eb[94]),
        eb[95] !== et || eb[96] !== e4 || eb[97] !== en
          ? ((eo = (0, r.jsx)(G, { label: et, disabled: e4, onClick: en, children: er })),
            (eb[95] = et),
            (eb[96] = e4),
            (eb[97] = en),
            (eb[98] = eo))
          : (eo = eb[98]),
        eb[99] !== eJ || eb[100] !== eH || eb[101] !== ex || eb[102] !== ej || eb[103] !== eE || eb[104] !== eB.canRedo
          ? ((el =
              !eE &&
              (0, r.jsx)(G, {
                label: ej.formatMessage(M.D.redo),
                disabled: eH || !eB.canRedo,
                onClick: () => {
                  ;(eJ(), ex.redo())
                },
                children: (0, r.jsx)(_.b5, { icon: { 16: y.trM, 20: y.w_N } }),
              })),
            (eb[99] = eJ),
            (eb[100] = eH),
            (eb[101] = ex),
            (eb[102] = ej),
            (eb[103] = eE),
            (eb[104] = eB.canRedo),
            (eb[105] = el))
          : (el = eb[105]),
        eb[106] !== eo || eb[107] !== el
          ? ((ea = (0, r.jsxs)("div", {
              className: "absolute inset-y-0 end-0 flex items-center gap-token-button-composer-gap",
              children: [eo, el],
            })),
            (eb[106] = eo),
            (eb[107] = el),
            (eb[108] = ea))
          : (ea = eb[108]),
        eb[109] !== Y || eb[110] !== ee || eb[111] !== ea
          ? ((es = (0, r.jsxs)("div", {
              className:
                "pointer-events-none absolute inset-x-button-toolbar-inline top-3 z-30 flex h-token-button-composer items-center justify-center",
              children: [Y, ee, ea],
            })),
            (eb[109] = Y),
            (eb[110] = ee),
            (eb[111] = ea),
            (eb[112] = es))
          : (es = eb[112]))
      let e6 = eO && !eI
      eb[113] !== eH || eb[114] !== ex || eb[115] !== eB || eb[116] !== e6
        ? ((ei = (0, r.jsx)("div", {
            className:
              "pointer-events-none absolute start-button-toolbar-inline top-1/2 z-30 flex w-token-button-composer -translate-y-1/2 justify-center",
            children: (0, r.jsx)(j.h3, {
              className: "pointer-events-auto shrink-0",
              editor: ex,
              snapshot: eB,
              disabled: eH,
              forceExpanded: e6,
            }),
          })),
          (eb[113] = eH),
          (eb[114] = ex),
          (eb[115] = eB),
          (eb[116] = e6),
          (eb[117] = ei))
        : (ei = eb[117])
      let e7 = "color" === eA
      return (
        eb[118] === Symbol.for("react.memo_cache_sentinel")
          ? ((ec = (e) => eU(e ? "color" : null)), (eb[118] = ec))
          : (ec = eb[118]),
        eb[119] !== eJ ||
        eb[120] !== eC ||
        eb[121] !== eH ||
        eb[122] !== ex ||
        eb[123] !== eS ||
        eb[124] !== eB ||
        eb[125] !== e7
          ? ((eu = (0, r.jsx)("div", {
              className:
                "horizontal-scroll-fade-mask pointer-events-auto min-w-0 flex-1 [scrollbar-width:none] overflow-x-auto overflow-y-hidden overscroll-x-contain [--edge-fade-distance:1.25rem] @[552px]/sketch-canvas:pointer-events-none @[552px]/sketch-canvas:absolute @[552px]/sketch-canvas:inset-x-0 @[552px]/sketch-canvas:flex @[552px]/sketch-canvas:justify-center",
              children: (0, r.jsx)(D.l, {
                editor: ex,
                snapshot: eB,
                disabled: eH,
                isDarkMode: eS,
                open: e7,
                dismissalBoundary: eC,
                preserveTextFocus: eB.hasPendingTextEdit,
                onBeforeChange: eJ,
                onOpenChange: ec,
              }),
            })),
            (eb[119] = eJ),
            (eb[120] = eC),
            (eb[121] = eH),
            (eb[122] = ex),
            (eb[123] = eS),
            (eb[124] = eB),
            (eb[125] = e7),
            (eb[126] = eu))
          : (eu = eb[126]),
        eb[127] === Symbol.for("react.memo_cache_sentinel")
          ? ((ed = (0, r.jsx)(_.b5, { icon: { 16: y.yIE, 20: y.JwD } })), (eb[127] = ed))
          : (ed = eb[127]),
        eb[128] !== eW || eb[129] !== e_ || eb[130] !== eG
          ? ((ef = (0, r.jsx)("button", {
              className:
                "pointer-events-auto ms-auto flex size-token-button-composer shrink-0 cursor-interaction items-center justify-center rounded-full bg-composer-primary p-0 text-composer-primary transition-opacity focus-visible:outline-2 focus-visible:outline-background-composer-primary disabled:cursor-default disabled:opacity-50",
              "aria-label": eG,
              "aria-busy": e_,
              disabled: eW,
              title: eG,
              type: "submit",
              onPointerDown: L,
              children: ed,
            })),
            (eb[128] = eW),
            (eb[129] = e_),
            (eb[130] = eG),
            (eb[131] = ef))
          : (ef = eb[131]),
        eb[132] !== eu || eb[133] !== ef
          ? ((em = (0, r.jsxs)("div", {
              className:
                "pointer-events-none absolute inset-x-button-toolbar-inline bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] z-30 flex h-token-button-composer items-center gap-token-button-composer-gap",
              children: [eu, ef],
            })),
            (eb[132] = eu),
            (eb[133] = ef),
            (eb[134] = em))
          : (em = eb[134]),
        eb[135] !== Q || eb[136] !== Z || eb[137] !== es || eb[138] !== ei || eb[139] !== em
          ? ((eh = (0, r.jsxs)("div", {
              ref: eP,
              className: "@container/sketch-canvas relative h-full w-full overflow-hidden bg-surface-secondary",
              onPointerDownCapture: Q,
              children: [Z, es, ei, em],
            })),
            (eb[135] = Q),
            (eb[136] = Z),
            (eb[137] = es),
            (eb[138] = ei),
            (eb[139] = em),
            (eb[140] = eh))
          : (eh = eb[140]),
        eb[141] !== e_ || eb[142] !== $ || eb[143] !== eh
          ? ((ep = (0, r.jsx)(c.R4, {
              as: "form",
              variant: "chatgpt",
              size: "full",
              "aria-busy": e_,
              onSubmit: $,
              children: eh,
            })),
            (eb[141] = e_),
            (eb[142] = $),
            (eb[143] = eh),
            (eb[144] = ep))
          : (ep = eb[144]),
        eb[145] !== e0 ||
        eb[146] !== e2 ||
        eb[147] !== ek ||
        eb[148] !== e1 ||
        eb[149] !== e5 ||
        eb[150] !== e3 ||
        eb[151] !== V ||
        eb[152] !== K ||
        eb[153] !== ep
          ? ((eg = (0, r.jsxs)(e0, {
              open: !0,
              onRequestClose: ek,
              size: e1,
              contentClassName: e2,
              overlayClassName: e5,
              showDialogClose: !1,
              shouldIgnoreClickOutside: e3,
              contentProps: V,
              onOpenChange: K,
              children: [W, ep],
            })),
            (eb[145] = e0),
            (eb[146] = e2),
            (eb[147] = ek),
            (eb[148] = e1),
            (eb[149] = e5),
            (eb[150] = e3),
            (eb[151] = V),
            (eb[152] = K),
            (eb[153] = ep),
            (eb[154] = eg))
          : (eg = eb[154]),
        eg
      )
    }
    function L(e) {
      return e.preventDefault()
    }
    function I(e) {
      ;(e.preventDefault(), e.currentTarget instanceof HTMLElement && e.currentTarget.focus())
    }
    function O(e) {
      return e()
    }
    function F(e) {
      return (0, S.Y)(e, K)
    }
    function K(e) {
      return null != q(e)
    }
    function B(e) {
      return null != e
    }
    function H() {
      return window.matchMedia("(max-width: 639px)").matches
    }
    function q(e) {
      return (0, k.eg)(e, "CmdOrCtrl+Z")
        ? "undo"
        : (0, k.eg)(e, "CmdOrCtrl+Shift+Z") || (0, k.eg)(e, "Ctrl+Y")
          ? "redo"
          : null
    }
    function G(e) {
      let t,
        n = (0, o.c)(5),
        { children: l, disabled: a, label: i, onClick: c } = e
      return (
        n[0] !== l || n[1] !== a || n[2] !== i || n[3] !== c
          ? ((t = (0, r.jsx)(s.$, {
              className: "pointer-events-auto *:pointer-events-none",
              "aria-label": i,
              color: "ghostSecondary",
              disabled: a,
              radius: "full",
              size: "composer",
              title: i,
              type: "button",
              uniform: !0,
              onPointerDown: W,
              onClick: c,
              children: l,
            })),
            (n[0] = l),
            (n[1] = a),
            (n[2] = i),
            (n[3] = c),
            (n[4] = t))
          : (t = n[4]),
        t
      )
    }
    function W(e) {
      return e.preventDefault()
    }
    function $(e) {
      let t,
        n,
        a,
        s,
        i = (0, o.c)(18),
        { state: c, composerInput: u, canOpenSketch: d, canEditSketch: f, isDarkMode: m } = e,
        h = (0, l.useSyncExternalStore)(c.subscribe, c.getSnapshot, c.getSnapshot),
        p = h.active
      return (
        i[0] !== f || i[1] !== d || i[2] !== u || i[3] !== p || i[4] !== m || i[5] !== c
          ? ((t =
              null == p
                ? null
                : (0, r.jsx)(
                    V,
                    {
                      editor: p.editor,
                      isDarkMode: m,
                      canSave: f && (null != p.uploadId || d),
                      isSaving: null != p.saving,
                      onRequestClose: c.requestClose,
                      onDone: (e) => c.save(null == u || u.getClientRects().length > 0 ? e : void 0),
                    },
                    p.id,
                  )),
            (i[0] = f),
            (i[1] = d),
            (i[2] = u),
            (i[3] = p),
            (i[4] = m),
            (i[5] = c),
            (i[6] = t))
          : (t = i[6]),
        i[7] !== h.confirmingDiscard || i[8] !== c.discard || i[9] !== c.keepEditing
          ? ((n = h.confirmingDiscard ? (0, r.jsx)(Q, { onDiscard: c.discard, onKeepEditing: c.keepEditing }) : null),
            (i[7] = h.confirmingDiscard),
            (i[8] = c.discard),
            (i[9] = c.keepEditing),
            (i[10] = n))
          : (n = i[10]),
        i[11] !== h.transition || i[12] !== c.completeTransition
          ? ((a =
              null == h.transition
                ? null
                : (0, r.jsx)(g, { transition: h.transition, onComplete: c.completeTransition })),
            (i[11] = h.transition),
            (i[12] = c.completeTransition),
            (i[13] = a))
          : (a = i[13]),
        i[14] !== t || i[15] !== n || i[16] !== a
          ? ((s = (0, r.jsxs)(r.Fragment, { children: [t, n, a] })), (i[14] = t), (i[15] = n), (i[16] = a), (i[17] = s))
          : (s = i[17]),
        s
      )
    }
    function Q(e) {
      let t,
        n,
        l,
        d,
        f,
        m,
        h,
        p,
        g,
        b,
        v,
        x,
        w = (0, o.c)(21),
        { onDiscard: y, onKeepEditing: _ } = e,
        S = (0, u.I)()
      w[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = (0, r.jsx)(a.A, {
            id: "chatgpt.sketch.composer.discard_confirmation.title",
            defaultMessage: "Discard changes?",
          })),
          (w[0] = t))
        : (t = w[0])
      let k = t
      w[1] === Symbol.for("react.memo_cache_sentinel")
        ? ((n = (0, r.jsx)(a.A, {
            id: "chatgpt.sketch.composer.discard_confirmation.description",
            defaultMessage: "Your changes won't be saved",
          })),
          (w[1] = n))
        : (n = w[1])
      let D = n
      w[2] !== _
        ? ((l = (e) => {
            e || _()
          }),
          (w[2] = _),
          (w[3] = l))
        : (l = w[3])
      let j = S ? void 0 : "transition-opacity duration-250 starting:opacity-0"
      return (
        w[4] !== _
          ? ((d = (e) => {
              ;(e.preventDefault(), e.stopPropagation(), _())
            }),
            (w[4] = _),
            (w[5] = d))
          : (d = w[5]),
        w[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((f = (0, r.jsx)("header", {
              className: "flex min-h-13 items-center justify-center py-2.5 ps-4 pe-2.5 pointer-coarse:min-h-14",
              children: (0, r.jsx)(i.L3, { className: "heading-dialog text-center", children: k }),
            })),
            (w[6] = f))
          : (f = w[6]),
        w[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((m = (0, r.jsx)(i.rr, {
              className: "mb-6.5 text-center text-base leading-6 text-balance text-secondary",
              children: D,
            })),
            (w[7] = m))
          : (m = w[7]),
        w[8] === Symbol.for("react.memo_cache_sentinel")
          ? ((h = (0, r.jsx)(s.$, {
              className: "w-full",
              color: "primary",
              size: "beaconAction",
              type: "submit",
              children: (0, r.jsx)(a.A, {
                id: "chatgpt.sketch.composer.discard_confirmation.back",
                defaultMessage: "Keep editing",
              }),
            })),
            (w[8] = h))
          : (h = w[8]),
        w[9] !== y ? ((p = () => y()), (w[9] = y), (w[10] = p)) : (p = w[10]),
        w[11] === Symbol.for("react.memo_cache_sentinel")
          ? ((g = (0, r.jsx)(a.A, {
              id: "chatgpt.sketch.composer.discard_confirmation.confirm",
              defaultMessage: "Discard changes",
            })),
            (w[11] = g))
          : (g = w[11]),
        w[12] !== p
          ? ((b = (0, r.jsxs)("div", {
              className: "p-4 pt-1",
              children: [
                m,
                (0, r.jsxs)("div", {
                  className: "flex flex-col gap-3",
                  children: [
                    h,
                    (0, r.jsx)(s.$, {
                      className: "w-full",
                      color: "danger",
                      size: "beaconAction",
                      type: "button",
                      onClick: p,
                      children: g,
                    }),
                  ],
                }),
              ],
            })),
            (w[12] = p),
            (w[13] = b))
          : (b = w[13]),
        w[14] !== b || w[15] !== d
          ? ((v = (0, r.jsxs)(c.R4, { as: "form", className: "select-none", onSubmit: d, children: [f, b] })),
            (w[14] = b),
            (w[15] = d),
            (w[16] = v))
          : (v = w[16]),
        w[17] !== v || w[18] !== l || w[19] !== j
          ? ((x = (0, r.jsx)(i.lG, {
              open: !0,
              onOpenChange: l,
              showDialogClose: !1,
              size: "compact",
              overlayClassName: j,
              children: v,
            })),
            (w[17] = v),
            (w[18] = l),
            (w[19] = j),
            (w[20] = x))
          : (x = w[20]),
        x
      )
    }
  },
  nNy5(e, t, n) {
    var r = n("alUj"),
      o = n("niyd"),
      l = n("VKZQ"),
      a = n("AApV"),
      s = n("VsZQ"),
      i = n("ygO2"),
      c = n("BsAN"),
      u = n("bVeK"),
      d = n("nzx4"),
      f = n("UxN3"),
      m = n("ZzFq"),
      h = n("zDDz")
    let p = {
      select: (0, r.jsx)(f.b5, { className: "translate-x-px translate-y-px", icon: { 16: u.NN5, 20: u.cW$ } }),
      text: (0, r.jsx)(f.b5, { icon: { 16: u.K95, 20: u.T8H } }),
      pen: (0, r.jsx)(f.b5, { icon: { 16: u.geE, 20: u.nQe } }),
      eraser: (0, r.jsx)(f.b5, { icon: { 16: u.sKD, 20: u.lRG } }),
      line: (0, r.jsx)(f.b5, { icon: { 16: u.vmb, 20: u._ds } }),
      arrow: (0, r.jsx)(f.b5, { icon: { 16: u.C_B, 20: u.liE } }),
      rectangle: (0, r.jsx)(f.b5, { icon: { 16: u.yyY, 20: u.x6o } }),
      ellipse: (0, r.jsx)(f.b5, { icon: { 16: u.NC6, 20: u.GuK } }),
      triangle: (0, r.jsx)(f.b5, { icon: { 16: u.jJp, 20: u.a6s } }),
      diamond: (0, r.jsx)(f.b5, { icon: { 16: u.pfE, 20: u.U8U } }),
      star: (0, r.jsx)(f.b5, { icon: { 16: u.DFs, 20: u.YTp } }),
      heart: (0, r.jsx)(f.b5, { icon: { 16: u.ZbA, 20: u.aVB } }),
    }
    function g(e) {
      let t,
        n,
        l,
        a = (0, o.c)(8)
      a[0] !== e
        ? (({ isUnifiedViewerEnabled: n, ...t } = e), (a[0] = e), (a[1] = t), (a[2] = n))
        : ((t = a[1]), (n = a[2]))
      let s = void 0 !== n && n,
        c = !0 === t["aria-pressed"] ? "segmentedSelected" : "ghostSecondary",
        u = s ? "large" : "full",
        d = s ? "imageToolbar" : "composer"
      return (
        a[3] !== t || a[4] !== c || a[5] !== u || a[6] !== d
          ? ((l = (0, r.jsx)(i.$, { ...t, color: c, radius: u, size: d, type: "button", uniform: !0 })),
            (a[3] = t),
            (a[4] = c),
            (a[5] = u),
            (a[6] = d),
            (a[7] = l))
          : (l = a[7]),
        l
      )
    }
    n.d(
      t,
      {},
      {
        Jj: g,
        h2: function (e) {
          let t,
            n,
            l,
            i,
            c,
            b,
            v,
            x,
            w,
            y,
            _ = (0, o.c)(36),
            {
              activeTool: S,
              disabled: k,
              isMobile: D,
              isUnifiedViewerEnabled: j,
              open: M,
              shapesContentRef: E,
              onOpenChange: C,
              onToolChange: P,
              tools: R,
              leadingControls: T,
              children: z,
              trailingControls: N,
            } = e,
            A = void 0 !== j && j,
            U = void 0 === R ? (D ? h.NJ : h.VX) : R,
            V = (0, s.A)(),
            L = (0, a.useRef)(!1),
            I = (0, a.useRef)(null)
          _[0] !== C ? ((t = () => C(!1)), (_[0] = C), (_[1] = t)) : (t = _[1])
          let O = (0, a.useEffectEvent)(t)
          ;(_[2] !== O ? ((n = () => () => O()), (_[2] = O), (_[3] = n)) : (n = _[3]),
            _[4] === Symbol.for("react.memo_cache_sentinel") ? ((l = []), (_[4] = l)) : (l = _[4]),
            (0, a.useEffect)(n, l),
            _[5] !== O || _[6] !== k || _[7] !== M
              ? ((i = () => {
                  let e = I.current
                  if (!M || k || null == e) return
                  let t = e.ownerDocument,
                    n = e.closest('[role="dialog"]'),
                    r = (r) => {
                      let o = r.target,
                        l = e.getAttribute("aria-controls"),
                        a = null == l ? null : t.getElementById(l)
                      !(o instanceof Node) ||
                        e.contains(o) ||
                        a?.contains(o) ||
                        (((o instanceof Element && null != o.closest("[data-sketch-canvas-surface]")) ||
                          (null != n && !n.contains(o))) &&
                          (r.preventDefault(), r.stopPropagation()),
                        O())
                    }
                  return (t.addEventListener("pointerdown", r, !0), () => t.removeEventListener("pointerdown", r, !0))
                }),
                (_[5] = O),
                (_[6] = k),
                (_[7] = M),
                (_[8] = i))
              : (i = _[8]),
            _[9] !== k || _[10] !== M ? ((c = [k, M]), (_[9] = k), (_[10] = M), (_[11] = c)) : (c = _[11]),
            (0, a.useEffect)(i, c),
            _[12] !== V ? ((b = V.formatMessage(m.D.tools)), (_[12] = V), (_[13] = b)) : (b = _[13]))
          let F = A
            ? "flex min-w-0 items-center"
            : "flex max-w-full items-center gap-0.5 rounded-full border border-default bg-surface-elevated p-1 text-default shadow-sm"
          return (
            _[14] !== S ||
            _[15] !== k ||
            _[16] !== V ||
            _[17] !== D ||
            _[18] !== A ||
            _[19] !== C ||
            _[20] !== P ||
            _[21] !== M ||
            _[22] !== E ||
            _[23] !== U
              ? ((v = U.map((e) =>
                  "shapes" === e
                    ? (0, r.jsxs)(
                        d.AM,
                        {
                          open: M && !k,
                          onOpenChange: C,
                          children: [
                            (0, r.jsx)(d.Wv, {
                              asChild: !0,
                              children: (0, r.jsx)(g, {
                                ref: I,
                                isUnifiedViewerEnabled: A,
                                "aria-label": V.formatMessage(m.D.shapes),
                                "aria-pressed": h.OD.some((e) => e === S),
                                disabled: k,
                                title: V.formatMessage(m.D.shapes),
                                onPointerDown: (e) => {
                                  ;((L.current = !0), e.preventDefault(), D && C(!M))
                                },
                                onClick: (e) => {
                                  ;(e.preventDefault(),
                                    e.stopPropagation(),
                                    0 === e.detail ? ((L.current = !1), C(!M)) : D || C(!M))
                                },
                                onKeyDown: () => {
                                  L.current = !1
                                },
                                children: (0, r.jsx)(f.b5, { icon: { 16: u.$5v, 20: u.Evk } }),
                              }),
                            }),
                            (0, r.jsx)(d.hl, {
                              ref: E,
                              "aria-label": V.formatMessage(m.D.shapes),
                              align: "center",
                              collisionPadding: 10,
                              opaque: !0,
                              side: A ? "top" : "bottom",
                              size: "content",
                              onEscapeKeyDown: (e) => {
                                ;(e.stopPropagation(), (L.current = !1))
                              },
                              onKeyDown: () => {
                                L.current = !1
                              },
                              onOpenAutoFocus: (e) => {
                                L.current && e.preventDefault()
                              },
                              onCloseAutoFocus: (e) => {
                                ;(!D && L.current && e.preventDefault(), (L.current = !1))
                              },
                              children: (0, r.jsx)("div", {
                                className: "grid grid-cols-4 grid-rows-2 gap-0.5",
                                children: h.OD.map((e) =>
                                  (0, r.jsx)(
                                    g,
                                    {
                                      "aria-label": V.formatMessage(m.D[e]),
                                      "aria-pressed": S === e,
                                      disabled: k,
                                      title: V.formatMessage(m.D[e]),
                                      onPointerDown: (e) => {
                                        D || e.preventDefault()
                                      },
                                      onClick: () => {
                                        ;(D && (L.current = !1), P(e), C(!1))
                                      },
                                      children: p[e],
                                    },
                                    e,
                                  ),
                                ),
                              }),
                            }),
                          ],
                        },
                        e,
                      )
                    : (0, r.jsx)(
                        g,
                        {
                          isUnifiedViewerEnabled: A,
                          "aria-label": V.formatMessage(m.D[e]),
                          "aria-pressed": S === e,
                          disabled: k,
                          title: V.formatMessage(m.D[e]),
                          onPointerDown: (e) => {
                            D || e.preventDefault()
                          },
                          onClick: () => P(e),
                          children: p[e],
                        },
                        e,
                      ),
                )),
                (_[14] = S),
                (_[15] = k),
                (_[16] = V),
                (_[17] = D),
                (_[18] = A),
                (_[19] = C),
                (_[20] = P),
                (_[21] = M),
                (_[22] = E),
                (_[23] = U),
                (_[24] = v))
              : (v = _[24]),
            _[25] !== z || _[26] !== T || _[27] !== v
              ? ((x = (0, r.jsxs)("div", {
                  className: "no-scrollbar flex min-w-0 items-center gap-0.5 overflow-x-auto",
                  children: [T, v, z],
                })),
                (_[25] = z),
                (_[26] = T),
                (_[27] = v),
                (_[28] = x))
              : (x = _[28]),
            _[29] !== x || _[30] !== F || _[31] !== N
              ? ((w = (0, r.jsxs)("div", { className: F, children: [x, N] })),
                (_[29] = x),
                (_[30] = F),
                (_[31] = N),
                (_[32] = w))
              : (w = _[32]),
            _[33] !== w || _[34] !== b
              ? ((y = (0, r.jsx)("fieldset", {
                  className: "pointer-events-auto m-0 min-w-0 border-0 p-0 select-none",
                  "aria-label": b,
                  children: w,
                })),
                (_[33] = w),
                (_[34] = b),
                (_[35] = y))
              : (y = _[35]),
            y
          )
        },
        h3: function (e) {
          let t,
            n,
            i,
            u,
            d,
            f,
            h,
            p,
            g,
            b,
            v,
            x,
            w,
            y,
            _,
            S,
            k,
            D,
            j = (0, o.c)(59),
            { className: M, editor: E, forceExpanded: C, snapshot: P, disabled: R, viewportScale: T } = e,
            z = void 0 === T ? 1 : T,
            N = (0, s.A)(),
            A = (0, a.useId)(),
            U = (0, a.useRef)(0),
            V = (0, a.useRef)(void 0),
            [L, I] = (0, a.useState)(null)
          if (
            j[0] !== M ||
            j[1] !== N ||
            j[2] !== L ||
            j[3] !== P.activeTool ||
            j[4] !== P.document.objects ||
            j[5] !== P.drawingWidthPx ||
            j[6] !== P.eraserSizePx ||
            j[7] !== P.hasPendingTextEdit ||
            j[8] !== P.selectionId ||
            j[9] !== P.style.width ||
            j[10] !== P.textSizePx ||
            j[11] !== z
          ) {
            let e
            ;(j[25] !== P.selectionId
              ? ((e = (e) => e.id === P.selectionId), (j[25] = P.selectionId), (j[26] = e))
              : (e = j[26]),
              (b = P.document.objects.find(e)),
              (d = "text" === P.activeTool || b?.kind === "text"),
              (i = !(u = "eraser" === P.activeTool) && b?.kind === "ink"),
              (n = "comment" === P.activeTool || b?.kind === "comment"),
              j[27] !== n || j[28] !== d || j[29] !== P.drawingWidthPx || j[30] !== P.textSizePx
                ? ((g = n ? void 0 : P.drawingWidthPx),
                  d && (g = P.textSizePx),
                  (j[27] = n),
                  (j[28] = d),
                  (j[29] = P.drawingWidthPx),
                  (j[30] = P.textSizePx),
                  (j[31] = g))
                : (g = j[31]),
              (w = P.style.width),
              u ? (w = P.eraserSizePx) : null != g && (w = null == b ? g : P.style.width * z))
            let r = "stroke"
            if (
              (u ? (r = "eraser") : d && (r = "text"),
              (p = {
                stroke: {
                  min: Math.min(null == g ? l.O7 : l.J5, w),
                  max: Math.max(null == g ? l.cP : l.j5, w),
                  name: "sketch-stroke-width",
                  label: m.D.strokeWidth,
                },
                text: { min: Math.min(l.PQ, w), max: Math.max(l.dw, w), name: "sketch-text-size", label: m.D.textSize },
                eraser: { min: l._G, max: l.eD, name: "sketch-eraser-size", label: m.D.eraserSize },
              }[r]),
              ({ min: h, max: f } = p),
              !u && (null != b || P.hasPendingTextEdit))
            ) {
              let e = b?.id ?? null,
                t = L?.objectId === e && L.viewportScale === z
              ;(t && ((h = Math.min(h, L.min)), (f = Math.max(f, L.max))),
                (t && L.min === h && L.max === f) || I({ objectId: e, viewportScale: z, min: h, max: f }))
            } else null != L && I(null)
            ;((t = c.F),
              (v = M),
              (x = N.formatMessage(p.label)),
              (j[0] = M),
              (j[1] = N),
              (j[2] = L),
              (j[3] = P.activeTool),
              (j[4] = P.document.objects),
              (j[5] = P.drawingWidthPx),
              (j[6] = P.eraserSizePx),
              (j[7] = P.hasPendingTextEdit),
              (j[8] = P.selectionId),
              (j[9] = P.style.width),
              (j[10] = P.textSizePx),
              (j[11] = z),
              (j[12] = t),
              (j[13] = n),
              (j[14] = i),
              (j[15] = u),
              (j[16] = d),
              (j[17] = f),
              (j[18] = h),
              (j[19] = p),
              (j[20] = g),
              (j[21] = b),
              (j[22] = v),
              (j[23] = x),
              (j[24] = w))
          } else
            ((t = j[12]),
              (n = j[13]),
              (i = j[14]),
              (u = j[15]),
              (d = j[16]),
              (f = j[17]),
              (h = j[18]),
              (p = j[19]),
              (g = j[20]),
              (b = j[21]),
              (v = j[22]),
              (x = j[23]),
              (w = j[24]))
          let O = R || i || (!u && n)
          return (
            j[32] !== N || j[33] !== i
              ? ((y = i
                  ? N.formatMessage({
                      id: "chatgpt.sketch.composer_modal.stroke_width.erased_help_text",
                      defaultMessage:
                        "Width cannot be changed after partial erasing. Use the selection handles to resize.",
                    })
                  : void 0),
                (j[32] = N),
                (j[33] = i),
                (j[34] = y))
              : (y = j[34]),
            j[35] !== A
              ? ((_ = () => {
                  V.current = `${A}-${(U.current = U.current + 1)}`
                }),
                (j[35] = A),
                (j[36] = _))
              : (_ = j[36]),
            j[37] === Symbol.for("react.memo_cache_sentinel")
              ? ((S = () => {
                  V.current = void 0
                }),
                (j[37] = S))
              : (S = j[37]),
            j[38] !== E || j[39] !== u || j[40] !== d || j[41] !== g || j[42] !== b || j[43] !== z
              ? ((k = (e) => {
                  u
                    ? E.setEraserSize(e)
                    : null != g && null == b
                      ? d
                        ? E.setTextSize(e)
                        : E.setDrawingWidth(e)
                      : E.setStyle({ width: null == g ? e : e / z }, { historyGroup: V.current })
                }),
                (j[38] = E),
                (j[39] = u),
                (j[40] = d),
                (j[41] = g),
                (j[42] = b),
                (j[43] = z),
                (j[44] = k))
              : (k = j[44]),
            j[45] !== t ||
            j[46] !== C ||
            j[47] !== d ||
            j[48] !== f ||
            j[49] !== h ||
            j[50] !== p.name ||
            j[51] !== v ||
            j[52] !== x ||
            j[53] !== O ||
            j[54] !== y ||
            j[55] !== _ ||
            j[56] !== k ||
            j[57] !== w
              ? ((D = (0, r.jsx)(t, {
                  className: v,
                  "aria-label": x,
                  disabled: O,
                  forceExpanded: C,
                  min: h,
                  max: f,
                  name: p.name,
                  preserveTextFocus: d,
                  title: y,
                  value: w,
                  onInteractionStart: _,
                  onInteractionEnd: S,
                  onValueChange: k,
                })),
                (j[45] = t),
                (j[46] = C),
                (j[47] = d),
                (j[48] = f),
                (j[49] = h),
                (j[50] = p.name),
                (j[51] = v),
                (j[52] = x),
                (j[53] = O),
                (j[54] = y),
                (j[55] = _),
                (j[56] = k),
                (j[57] = w),
                (j[58] = D))
              : (D = j[58]),
            D
          )
        },
      },
    )
  },
  ZzFq(e, t, n) {
    let r = (0, n("H5Qk").YK)({
      title: { id: "chatgpt.sketch.composer_modal.title", defaultMessage: "Sketch editor" },
      canvas: { id: "chatgpt.sketch.composer_modal.canvas.aria_label", defaultMessage: "Sketch canvas" },
      close: { id: "chatgpt.sketch.composer_modal.close.button_label", defaultMessage: "Close sketch editor" },
      undo: { id: "chatgpt.sketch.composer_modal.undo.button_label", defaultMessage: "Undo" },
      redo: { id: "chatgpt.sketch.composer_modal.redo.button_label", defaultMessage: "Redo" },
      done: { id: "chatgpt.sketch.composer_modal.done.button_label", defaultMessage: "Attach sketch" },
      saving: { id: "chatgpt.sketch.composer_modal.saving.button_label", defaultMessage: "Saving sketch" },
      tools: { id: "chatgpt.sketch.composer_modal.tools.aria_label", defaultMessage: "Drawing tools" },
      colors: { id: "chatgpt.sketch.composer_modal.colors.legend", defaultMessage: "Ink color" },
      select: { id: "chatgpt.sketch.composer_modal.tool.select", defaultMessage: "Select" },
      pen: { id: "chatgpt.sketch.composer_modal.tool.pen", defaultMessage: "Pen" },
      text: { id: "chatgpt.sketch.composer_modal.tool.text", defaultMessage: "Text" },
      eraser: { id: "chatgpt.sketch.composer_modal.tool.eraser", defaultMessage: "Eraser" },
      line: { id: "chatgpt.sketch.composer_modal.tool.line", defaultMessage: "Line" },
      arrow: { id: "chatgpt.sketch.composer_modal.tool.arrow", defaultMessage: "Arrow" },
      rectangle: { id: "chatgpt.sketch.composer_modal.tool.rectangle", defaultMessage: "Rectangle" },
      ellipse: { id: "chatgpt.sketch.composer_modal.tool.ellipse", defaultMessage: "Ellipse" },
      triangle: { id: "chatgpt.sketch.composer_modal.tool.triangle", defaultMessage: "Triangle" },
      diamond: { id: "chatgpt.sketch.composer_modal.tool.diamond", defaultMessage: "Diamond" },
      star: { id: "chatgpt.sketch.composer_modal.tool.star", defaultMessage: "Star" },
      heart: { id: "chatgpt.sketch.composer_modal.tool.heart", defaultMessage: "Heart" },
      shapes: { id: "chatgpt.sketch.composer_modal.tool.shapes", defaultMessage: "Shapes" },
      strokeWidth: { id: "chatgpt.sketch.composer_modal.stroke_width.aria_label", defaultMessage: "Stroke width" },
      eraserSize: { id: "chatgpt.sketch.composer_modal.eraser_size.aria_label", defaultMessage: "Eraser size" },
      textSize: { id: "chatgpt.sketch.composer_modal.text_size.aria_label", defaultMessage: "Text size" },
      customColor: { id: "chatgpt.sketch.composer_modal.color.custom", defaultMessage: "Choose a custom color" },
      black: { id: "chatgpt.sketch.composer_modal.color.black", defaultMessage: "Use black" },
      white: { id: "chatgpt.sketch.composer_modal.color.white", defaultMessage: "Use white" },
      gray: { id: "chatgpt.sketch.composer_modal.color.gray", defaultMessage: "Use gray" },
      brown: { id: "chatgpt.sketch.composer_modal.color.brown", defaultMessage: "Use brown" },
      red: { id: "chatgpt.sketch.composer_modal.color.red", defaultMessage: "Use red" },
      orange: { id: "chatgpt.sketch.composer_modal.color.orange", defaultMessage: "Use orange" },
      yellow: { id: "chatgpt.sketch.composer_modal.color.yellow", defaultMessage: "Use yellow" },
      green: { id: "chatgpt.sketch.composer_modal.color.green", defaultMessage: "Use green" },
      teal: { id: "chatgpt.sketch.composer_modal.color.teal", defaultMessage: "Use teal" },
      cyan: { id: "chatgpt.sketch.composer_modal.color.cyan", defaultMessage: "Use cyan" },
      blue: { id: "chatgpt.sketch.composer_modal.color.blue", defaultMessage: "Use blue" },
      indigo: { id: "chatgpt.sketch.composer_modal.color.indigo", defaultMessage: "Use indigo" },
      purple: { id: "chatgpt.sketch.composer_modal.color.purple", defaultMessage: "Use purple" },
      pink: { id: "chatgpt.sketch.composer_modal.color.pink", defaultMessage: "Use pink" },
    })
    n.d(t, {}, { D: r })
  },
  zDDz(e, t, n) {
    var r = n("v2mk")
    n.d(
      t,
      {},
      {
        L: function (e) {
          return !(0, r.E)(e, "select", "text", "comment")
        },
        NJ: ["pen", "shapes", "eraser"],
        OD: ["line", "arrow", "rectangle", "ellipse", "triangle", "diamond", "star", "heart"],
        VX: ["select", "pen", "text", "shapes", "eraser"],
      },
    )
  },
  duD4(e, t, n) {
    function r(e, [t, n]) {
      return Math.min(n, Math.max(t, e))
    }
    ;((0, Object.defineProperty)(r, "name", { value: "clamp", configurable: !0 }), n.d(t, {}, { q: r }))
  },
  Snxv(e, t, n) {
    n.d(t, { Q6: () => U, bL: () => E, zi: () => K, CC: () => N })
    var r = n("AApV"),
      o = n("duD4"),
      l = n("kUVq"),
      a = n("JIN0"),
      s = n("MX4S"),
      i = n("qAKv"),
      c = n("oo8q")
    function u(e) {
      let t = r.useRef({ value: e, previous: e })
      return r.useMemo(
        () => (
          t.current.value !== e && ((t.current.previous = t.current.value), (t.current.value = e)),
          t.current.previous
        ),
        [e],
      )
    }
    ;(0, Object.defineProperty)(u, "name", { value: "usePrevious", configurable: !0 })
    var d = n("CrIL"),
      f = n("JEaY"),
      m = n("amC3"),
      h = n("alUj"),
      p = Object.defineProperty,
      g = (e, t) => p(e, "name", { value: t, configurable: !0 }),
      b = ["PageUp", "PageDown"],
      v = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"],
      x = {
        "from-left": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-right": ["Home", "PageDown", "ArrowDown", "ArrowRight"],
        "from-bottom": ["Home", "PageDown", "ArrowDown", "ArrowLeft"],
        "from-top": ["Home", "PageDown", "ArrowUp", "ArrowLeft"],
      },
      w = "Slider",
      [y, _, S] = (0, m.N)(w),
      [k, D] = (0, s.A)(w, [S]),
      [j, M] = k(w),
      E = r.forwardRef(
        g(function (e, t) {
          let {
              name: n,
              min: s = 0,
              max: c = 100,
              step: u = 1,
              orientation: d = "horizontal",
              disabled: f = !1,
              minStepsBetweenThumbs: m = 0,
              defaultValue: p = [s],
              value: x,
              onValueChange: w = g(() => {}, "onValueChange"),
              onValueCommit: _ = g(() => {}, "onValueCommit"),
              inverted: S = !1,
              form: k,
              ...D
            } = e,
            M = r.useRef(new Set()),
            E = r.useRef(0),
            C = r.useRef(!1),
            P = "horizontal" === d,
            [z, N] = r.useState(null),
            A = (0, a.s)(t, N),
            [U = [], V] = (0, i.i)({
              prop: x,
              defaultProp: p,
              onChange: g((e) => {
                let t = [...M.current]
                ;(t[E.current]?.focus({ preventScroll: !0, focusVisible: C.current }), (C.current = !1), w(e))
              }, "onChange"),
            }),
            L = r.useRef(U),
            I = r.useRef(U)
          function O(e) {
            let t = W(U, e)
            B(e, t)
          }
          function F(e) {
            B(e, E.current)
          }
          function K() {
            String(U) !== String(L.current) && _(U)
          }
          function B(e, t, { commit: n } = { commit: !1 }) {
            let r = J(u),
              l = Y(Math.round((e - s) / u) * u + s, r),
              a = (0, o.q)(l, [s, c])
            V((e = []) => {
              let r = H(e, a, t)
              if (!Z(r, m * u)) return e
              {
                E.current = r.indexOf(a)
                let t = String(r) !== String(e)
                return (t && n && _(r), t ? r : e)
              }
            })
          }
          return (
            r.useEffect(() => {
              let e = k ? z?.ownerDocument.getElementById(k) : z?.closest("form")
              if (e instanceof HTMLFormElement) {
                let t = g(() => V(I.current), "reset")
                return (e.addEventListener("reset", t), () => e.removeEventListener("reset", t))
              }
            }, [z, k, V]),
            g(O, "handleSlideStart"),
            g(F, "handleSlideMove"),
            g(K, "handleSlideEnd"),
            g(B, "updateValues"),
            (0, h.jsx)(j, {
              scope: e.__scopeSlider,
              name: n,
              disabled: f,
              min: s,
              max: c,
              valueIndexToChangeRef: E,
              thumbs: M.current,
              values: U,
              orientation: d,
              form: k,
              children: (0, h.jsx)(y.Provider, {
                scope: e.__scopeSlider,
                children: (0, h.jsx)(y.Slot, {
                  scope: e.__scopeSlider,
                  children: (0, h.jsx)(P ? R : T, {
                    "aria-disabled": f,
                    "data-disabled": f ? "" : void 0,
                    ...D,
                    ref: A,
                    onPointerDown: (0, l.mK)(D.onPointerDown, () => {
                      f || ((L.current = U), (C.current = !1))
                    }),
                    min: s,
                    max: c,
                    inverted: S,
                    onSlideStart: f ? void 0 : O,
                    onSlideMove: f ? void 0 : F,
                    onSlideEnd: f ? void 0 : K,
                    onHomeKeyDown: () => {
                      f || ((C.current = !0), B(s, 0, { commit: !0 }))
                    },
                    onEndKeyDown: () => {
                      f || ((C.current = !0), B(c, U.length - 1, { commit: !0 }))
                    },
                    onStepKeyDown: ({ event: e, direction: t }) => {
                      if (!f) {
                        C.current = !0
                        let n = b.includes(e.key) || (e.shiftKey && v.includes(e.key)),
                          r = E.current
                        B(ee(U[r], { min: s, step: u, direction: t, multiplier: n ? 10 : 1 }), r, { commit: !0 })
                      }
                    },
                  }),
                }),
              }),
            })
          )
        }, "Slider"),
      ),
      [C, P] = k(w, { startEdge: "left", endEdge: "right", size: "width", direction: 1 }),
      R = r.forwardRef(
        g(function (e, t) {
          let {
              min: n,
              max: o,
              dir: l,
              inverted: s,
              onSlideStart: i,
              onSlideMove: u,
              onSlideEnd: d,
              onStepKeyDown: f,
              ...m
            } = e,
            [p, b] = r.useState(null),
            v = (0, a.s)(t, b),
            w = r.useRef(void 0),
            y = (0, c.useDirection)(l),
            _ = "ltr" === y,
            S = (_ && !s) || (!_ && s)
          function k(e) {
            let t = w.current || p.getBoundingClientRect(),
              r = X([0, t.width], S ? [n, o] : [o, n])
            return ((w.current = t), r(e - t.left))
          }
          return (
            g(k, "getValueFromPointer"),
            (0, h.jsx)(C, {
              scope: e.__scopeSlider,
              startEdge: S ? "left" : "right",
              endEdge: S ? "right" : "left",
              direction: S ? 1 : -1,
              size: "width",
              children: (0, h.jsx)(z, {
                dir: y,
                "data-orientation": "horizontal",
                ...m,
                ref: v,
                style: { ...m.style, "--radix-slider-thumb-transform": "translateX(-50%)" },
                onSlideStart: (e) => {
                  let t = k(e.clientX)
                  i?.(t)
                },
                onSlideMove: (e) => {
                  let t = k(e.clientX)
                  u?.(t)
                },
                onSlideEnd: () => {
                  ;((w.current = void 0), d?.())
                },
                onStepKeyDown: (e) => {
                  let t = x[S ? "from-left" : "from-right"].includes(e.key)
                  f?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderHorizontal"),
      ),
      T = r.forwardRef(
        g(function (e, t) {
          let {
              min: n,
              max: o,
              inverted: l,
              onSlideStart: s,
              onSlideMove: i,
              onSlideEnd: c,
              onStepKeyDown: u,
              ...d
            } = e,
            f = r.useRef(null),
            m = (0, a.s)(t, f),
            p = r.useRef(void 0),
            b = !l
          function v(e) {
            let t = p.current || f.current.getBoundingClientRect(),
              r = X([0, t.height], b ? [o, n] : [n, o])
            return ((p.current = t), r(e - t.top))
          }
          return (
            g(v, "getValueFromPointer"),
            (0, h.jsx)(C, {
              scope: e.__scopeSlider,
              startEdge: b ? "bottom" : "top",
              endEdge: b ? "top" : "bottom",
              size: "height",
              direction: b ? 1 : -1,
              children: (0, h.jsx)(z, {
                "data-orientation": "vertical",
                ...d,
                ref: m,
                style: { ...d.style, "--radix-slider-thumb-transform": "translateY(50%)" },
                onSlideStart: (e) => {
                  let t = v(e.clientY)
                  s?.(t)
                },
                onSlideMove: (e) => {
                  let t = v(e.clientY)
                  i?.(t)
                },
                onSlideEnd: () => {
                  ;((p.current = void 0), c?.())
                },
                onStepKeyDown: (e) => {
                  let t = x[b ? "from-bottom" : "from-top"].includes(e.key)
                  u?.({ event: e, direction: t ? -1 : 1 })
                },
              }),
            })
          )
        }, "SliderVertical"),
      ),
      z = r.forwardRef(
        g(function (e, t) {
          let {
              __scopeSlider: n,
              onSlideStart: r,
              onSlideMove: o,
              onSlideEnd: a,
              onHomeKeyDown: s,
              onEndKeyDown: i,
              onStepKeyDown: c,
              ...u
            } = e,
            d = M(w, n)
          return (0, h.jsx)(f.sG.span, {
            ...u,
            ref: t,
            onKeyDown: (0, l.mK)(e.onKeyDown, (e) => {
              "Home" === e.key
                ? (s(e), e.preventDefault())
                : "End" === e.key
                  ? (i(e), e.preventDefault())
                  : b.concat(v).includes(e.key) && (c(e), e.preventDefault())
            }),
            onPointerDown: (0, l.mK)(e.onPointerDown, (e) => {
              let t = e.target
              ;(t.setPointerCapture(e.pointerId),
                e.preventDefault(),
                d.thumbs.has(t) ? t.focus({ preventScroll: !0, focusVisible: !1 }) : r(e))
            }),
            onPointerMove: (0, l.mK)(e.onPointerMove, (e) => {
              e.target.hasPointerCapture(e.pointerId) && o(e)
            }),
            onPointerUp: (0, l.mK)(e.onPointerUp, (e) => {
              let t = e.target
              t.hasPointerCapture(e.pointerId) && (t.releasePointerCapture(e.pointerId), a(e))
            }),
          })
        }, "SliderImpl"),
      ),
      N = r.forwardRef(
        g(function (e, t) {
          let { __scopeSlider: n, ...r } = e,
            o = M("SliderTrack", n)
          return (0, h.jsx)(f.sG.span, {
            "data-disabled": o.disabled ? "" : void 0,
            "data-orientation": o.orientation,
            ...r,
            ref: t,
          })
        }, "SliderTrack"),
      ),
      A = "SliderRange",
      U = r.forwardRef(
        g(function (e, t) {
          let { __scopeSlider: n, ...o } = e,
            l = M(A, n),
            s = P(A, n),
            i = r.useRef(null),
            c = (0, a.s)(t, i),
            u = l.values.length,
            d = l.values.map((e) => q(e, l.min, l.max)),
            m = u > 1 ? Math.min(...d) : 0,
            p = 100 - Math.max(...d)
          return (0, h.jsx)(f.sG.span, {
            "data-orientation": l.orientation,
            "data-disabled": l.disabled ? "" : void 0,
            ...o,
            ref: c,
            style: { ...e.style, [s.startEdge]: m + "%", [s.endEdge]: p + "%" },
          })
        }, "SliderRange"),
      ),
      [V, L] = k("SliderThumb")
    function I(e) {
      let { __scopeSlider: t, name: n, children: o, internal_do_not_use_render: l } = e,
        a = M("SliderThumbProvider", t),
        s = _(t),
        [i, c] = r.useState(null),
        u = r.useMemo(() => (i ? s().findIndex((e) => e.ref.current === i) : -1), [s, i]),
        f = (0, d.X)(i),
        m = !i || !!a.form || !!i.closest("form"),
        p = a.values[u],
        g = n ?? (a.name ? a.name + (a.values.length > 1 ? "[]" : "") : void 0),
        b = void 0 === p ? 0 : q(p, a.min, a.max)
      r.useEffect(() => {
        if (i)
          return (
            a.thumbs.add(i),
            () => {
              a.thumbs.delete(i)
            }
          )
      }, [i, a.thumbs])
      let v = {
        value: p,
        name: g,
        form: a.form,
        isFormControl: m,
        index: u,
        thumb: i,
        onThumbChange: c,
        percent: b,
        size: f,
      }
      return (0, h.jsx)(V, { scope: t, ...v, children: et(l) ? l(v) : o })
    }
    g(I, "SliderThumbProvider")
    var O = "SliderThumbTrigger",
      F = r.forwardRef(
        g(function (e, t) {
          let { __scopeSlider: n, ...r } = e,
            o = M(O, n),
            s = P(O, n),
            { index: i, value: c, percent: u, size: d, onThumbChange: m } = L(O, n),
            p = (0, a.s)(t, m),
            g = G(i, o.values.length),
            b = d?.[s.size],
            v = b ? $(b, u, s.direction) : 0
          return (0, h.jsx)("span", {
            style: {
              transform: "var(--radix-slider-thumb-transform)",
              position: "absolute",
              [s.startEdge]: `calc(${u}% + ${v}px)`,
            },
            children: (0, h.jsx)(y.ItemSlot, {
              scope: n,
              children: (0, h.jsx)(f.sG.span, {
                role: "slider",
                "aria-label": e["aria-label"] || g,
                "aria-valuemin": o.min,
                "aria-valuenow": c,
                "aria-valuemax": o.max,
                "aria-orientation": o.orientation,
                "data-orientation": o.orientation,
                "data-disabled": o.disabled ? "" : void 0,
                tabIndex: o.disabled ? void 0 : 0,
                ...r,
                ref: p,
                style: void 0 === c ? { display: "none" } : e.style,
                onFocus: (0, l.mK)(e.onFocus, () => {
                  o.valueIndexToChangeRef.current = i
                }),
              }),
            }),
          })
        }, "SliderThumbTrigger"),
      ),
      K = r.forwardRef(
        g(function (e, t) {
          let { __scopeSlider: n, name: r, ...o } = e
          return (0, h.jsx)(I, {
            __scopeSlider: n,
            name: r,
            internal_do_not_use_render: ({ index: e, isFormControl: r }) =>
              (0, h.jsxs)(h.Fragment, {
                children: [
                  (0, h.jsx)(F, { ...o, ref: t, __scopeSlider: n }),
                  r ? (0, h.jsx)(B, { __scopeSlider: n }, e) : null,
                ],
              }),
          })
        }, "SliderThumb"),
      ),
      B = r.forwardRef(
        g(function ({ __scopeSlider: e, ...t }, n) {
          let { value: o, name: l, form: s } = L("SliderBubbleInput", e),
            i = r.useRef(null),
            c = (0, a.s)(i, n),
            d = u(o)
          return (
            r.useEffect(() => {
              let e = i.current
              if (!e) return
              let t = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set
              if (d !== o && t) {
                let n = new Event("input", { bubbles: !0 })
                ;(t.call(e, o), e.dispatchEvent(n))
              }
            }, [d, o]),
            (0, h.jsx)(f.sG.input, { style: { display: "none" }, name: l, form: s, ...t, ref: c, defaultValue: o })
          )
        }, "SliderBubbleInput"),
      )
    function H(e = [], t, n) {
      let r = [...e]
      return ((r[n] = t), r.sort((e, t) => e - t))
    }
    function q(e, t, n) {
      return (0, o.q)((100 / (n - t)) * (e - t), [0, 100])
    }
    function G(e, t) {
      return t > 2 ? `Value ${e + 1} of ${t}` : 2 === t ? ["Minimum", "Maximum"][e] : void 0
    }
    function W(e, t) {
      if (1 === e.length) return 0
      let n = e.map((e) => Math.abs(e - t)),
        r = Math.min(...n)
      return n.indexOf(r)
    }
    function $(e, t, n) {
      let r = e / 2,
        o = X([0, 50], [0, r])
      return (r - o(t) * n) * n
    }
    function Q(e) {
      return e.slice(0, -1).map((t, n) => e[n + 1] - t)
    }
    function Z(e, t) {
      return !(t > 0) || Math.min(...Q(e)) >= t
    }
    function X(e, t) {
      return (n) => {
        if (e[0] === e[1] || t[0] === t[1]) return t[0]
        let r = (t[1] - t[0]) / (e[1] - e[0])
        return t[0] + r * (n - e[0])
      }
    }
    function J(e) {
      if (!Number.isFinite(e)) return 0
      let t = e.toString()
      if (t.includes("e")) {
        let [e, n] = t.split("e"),
          r = e.split(".")[1] || "",
          o = Number(n)
        return Math.max(0, r.length - o)
      }
      let n = t.split(".")[1]
      return n ? n.length : 0
    }
    function Y(e, t) {
      let n = Math.pow(10, t)
      return Math.round(e * n) / n
    }
    function ee(e, { min: t, step: n, direction: r, multiplier: o }) {
      let l,
        a = J(n),
        s = (e - t) / n,
        i = Math.round(s)
      return ((l = Y(i * n + t, a) === Y(e, a) ? i + o * r : r > 0 ? Math.ceil(s) : Math.floor(s)), Y(l * n + t, a))
    }
    function et(e) {
      return "function" == typeof e
    }
    ;(g(H, "getNextSortedValues"),
      g(q, "convertValueToPercentage"),
      g(G, "getLabel"),
      g(W, "getClosestValueIndex"),
      g($, "getThumbInBoundsOffset"),
      g(Q, "getStepsBetweenValues"),
      g(Z, "hasMinStepsBetweenValues"),
      g(X, "linearScale"),
      g(J, "getDecimalCount"),
      g(Y, "roundValue"),
      g(ee, "getNextStepValue"),
      g(et, "isFunction"))
  },
  B5Rv(e, t, n) {
    var r = n("emwQ")
    class o {
      constructor() {
        this.componentControls = new Set()
      }
      subscribe(e) {
        return (this.componentControls.add(e), () => this.componentControls.delete(e))
      }
      start(e, t) {
        this.componentControls.forEach((n) => {
          n.start(e.nativeEvent || e, t)
        })
      }
      cancel() {
        this.componentControls.forEach((e) => {
          e.cancel()
        })
      }
      stop() {
        this.componentControls.forEach((e) => {
          e.stop()
        })
      }
    }
    let l = () => new o()
    n.d(
      t,
      {},
      {
        m: function () {
          return (0, r.M)(l)
        },
      },
    )
  },
  kCJ5(e, t, n) {
    var r = n("iOtI"),
      o = n("AApV"),
      l = n("r5zX"),
      a = n("emwQ")
    n.d(
      t,
      {},
      {
        d: function (e) {
          let t = (0, a.M)(() => (0, r.OQ)(e)),
            { isStatic: n } = (0, o.useContext)(l.Q)
          if (n) {
            let [, n] = (0, o.useState)(e)
            ;(0, o.useEffect)(() => t.on("change", n), [])
          }
          return t
        },
      },
    )
  },
}
//# sourceMappingURL=832742.f6ea8d708b.js.map
