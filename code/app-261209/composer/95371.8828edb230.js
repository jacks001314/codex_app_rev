export const __rspack_esm_ids = [95371]
export const __webpack_modules__ = {
  sG4p(e, t) {
    t.A = {
      darkTheme: "darkTheme-gibVsx",
      miniSurface: "miniSurface-co74kh",
      expandedSurface: "expandedSurface-No5JUb",
    }
  },
  hYPy(e, t, i) {
    i.d(t, { S: () => p })
    var a = i("alUj"),
      s = i("niyd"),
      o = i("on57"),
      n = i("AApV"),
      l = i("VsZQ"),
      r = i("Uokk"),
      c = i("ygO2"),
      d = i("bVeK"),
      u = i("RNul"),
      h = i("xBek"),
      m = i("v2mk")
    function p(e) {
      let t,
        i,
        p,
        f,
        x,
        y,
        b,
        g,
        v,
        j,
        w,
        _,
        M,
        S,
        A,
        k,
        N,
        C,
        z,
        P,
        B,
        E,
        D,
        T,
        F,
        K,
        R,
        G,
        I,
        q,
        U,
        L,
        V,
        J,
        O,
        $,
        W,
        H,
        X,
        Z,
        Q,
        Y = (0, s.c)(123),
        { shortcut: ee, microphoneGranted: et, disabled: ei, onRequestMicrophone: ea, session: es, loadFailed: eo } = e,
        en = void 0 !== eo && eo,
        el = (0, l.A)(),
        er = (0, n.useRef)(!1)
      Y[0] !== es ? ((t = es ?? {}), (Y[0] = es), (Y[1] = t)) : (t = Y[1])
      let {
          transcript: ec,
          error: ed,
          isDictationStarting: eu,
          isDictating: eh,
          isTranscribing: em,
          isMicrophoneBusy: ep,
          canRetryDictation: ef,
          waveformCanvasRef: ex,
        } = t,
        ey = void 0 !== eu && eu,
        eb = void 0 !== em && em,
        eg = void 0 !== ep && ep,
        ev = void 0 !== ef && ef
      Y[2] !== en || Y[3] !== ed
        ? ((i = en
            ? (0, a.jsx)(r.A, {
                id: "dictation.setup.demo.loadFailed",
                defaultMessage: "Couldn\u2019t load the dictation trial",
              })
            : ed),
          (Y[2] = en),
          (Y[3] = ed),
          (Y[4] = i))
        : (i = Y[4])
      let ej = i,
        ew = ey || (void 0 !== eh && eh),
        e_ = ei || eb || eg || (et && null == es)
      Y[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((p = (0, a.jsx)(r.A, { id: "dictation.setup.demo.try", defaultMessage: "Try it" })), (Y[5] = p))
        : (p = Y[5])
      let eM = p
      Y[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = (0, a.jsx)(r.A, { id: "dictation.setup.demo.hold", defaultMessage: "Press and hold to speak" })),
          (Y[6] = f))
        : (f = Y[6])
      let eS = f
      if (null == es && et && !en) {
        let e, t
        ;(Y[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(r.A, { id: "dictation.setup.demo.loading", defaultMessage: "Getting ready" })), (Y[7] = e))
          : (e = Y[7]),
          (eM = e),
          Y[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(r.A, { id: "dictation.setup.demo.loadingGuidance", defaultMessage: "Just a moment" })),
              (Y[8] = t))
            : (t = Y[8]),
          (eS = t))
      } else if (eb) {
        let e, t
        ;(Y[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(r.A, { id: "dictation.setup.demo.finishing", defaultMessage: "Finishing up" })),
            (Y[9] = e))
          : (e = Y[9]),
          (eM = e),
          Y[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(r.A, { id: "dictation.setup.demo.wait", defaultMessage: "Just a moment" })), (Y[10] = t))
            : (t = Y[10]),
          (eS = t))
      } else if (ew) {
        let e, t
        ;(Y[11] !== ey
          ? ((e = ey
              ? (0, a.jsx)(r.A, { id: "dictation.setup.demo.starting", defaultMessage: "Getting ready" })
              : (0, a.jsx)(r.A, { id: "dictation.setup.demo.listening", defaultMessage: "Listening" })),
            (Y[11] = ey),
            (Y[12] = e))
          : (e = Y[12]),
          (eM = e),
          Y[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(r.A, { id: "dictation.setup.demo.inserted", defaultMessage: "Release to insert" })),
              (Y[13] = t))
            : (t = Y[13]),
          (eS = t))
      } else if (et) {
        if (eg) {
          let e
          ;(Y[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(r.A, { id: "dictation.setup.demo.busy", defaultMessage: "Microphone in use" })),
              (Y[15] = e))
            : (e = Y[15]),
            (eS = e))
        } else if (ec) {
          let e, t
          ;(Y[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, a.jsx)(r.A, { id: "dictation.setup.demo.done", defaultMessage: "Just like that" })),
              (Y[16] = e))
            : (e = Y[16]),
            (eM = e),
            Y[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, a.jsx)(r.A, {
                  id: "dictation.setup.demo.again",
                  defaultMessage: "Press and hold to try again",
                })),
                (Y[17] = t))
              : (t = Y[17]),
            (eS = t))
        }
      } else {
        let e
        ;(Y[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(r.A, {
              id: "dictation.setup.demo.allowMicrophone",
              defaultMessage: "Allow your microphone",
            })),
            (Y[14] = e))
          : (e = Y[14]),
          (eS = e))
      }
      let eA = "Fn" === ee ? "fn" : ee,
        ek = (ew || eb) && "cursorStill-OXg5U6"
      ;(Y[18] !== ek ? ((x = (0, o.A)("cursor-y7MClr", ek)), (Y[18] = ek), (Y[19] = x)) : (x = Y[19]),
        Y[20] !== x
          ? ((y = (0, a.jsx)("span", { className: x, "aria-hidden": "true" })), (Y[20] = x), (Y[21] = y))
          : (y = Y[21]))
      let eN = y
      Y[22] !== et || Y[23] !== ea || Y[24] !== ew || Y[25] !== es || Y[26] !== e_
        ? ((b = function () {
            return !e_ && !ew && (et ? (es?.start(), !0) : (ea(), !1))
          }),
          (Y[22] = et),
          (Y[23] = ea),
          (Y[24] = ew),
          (Y[25] = es),
          (Y[26] = e_),
          (Y[27] = b))
        : (b = Y[27])
      let eC = b
      Y[28] !== es
        ? ((g = function () {
            er.current && ((er.current = !1), es?.stop())
          }),
          (Y[28] = es),
          (Y[29] = g))
        : (g = Y[29])
      let ez = g
      Y[30] !== ew || Y[31] !== es
        ? ((v = () => {
            ;((er.current = !1), ew && es?.stop())
          }),
          (Y[30] = ew),
          (Y[31] = es),
          (Y[32] = v))
        : (v = Y[32])
      let eP = (0, n.useEffectEvent)(v)
      Y[33] !== es ? ((j = () => es?.abort()), (Y[33] = es), (Y[34] = j)) : (j = Y[34])
      let eB = (0, n.useEffectEvent)(j)
      ;(Y[35] !== eB || Y[36] !== eP
        ? ((w = () => (
            window.addEventListener("blur", eP),
            () => {
              ;(window.removeEventListener("blur", eP), eB())
            }
          )),
          (Y[35] = eB),
          (Y[36] = eP),
          (Y[37] = w))
        : (w = Y[37]),
        Y[38] === Symbol.for("react.memo_cache_sentinel") ? ((_ = []), (Y[38] = _)) : (_ = Y[38]),
        (0, n.useEffect)(w, _),
        Y[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, a.jsxs)("div", {
              className: "lights-bJARJ4",
              "aria-hidden": "true",
              children: [
                (0, a.jsx)("span", { className: "bg-red" }),
                (0, a.jsx)("span", { className: "bg-yellow" }),
                (0, a.jsx)("span", { className: "bg-green" }),
              ],
            })),
            (Y[39] = M))
          : (M = Y[39]),
        Y[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, a.jsxs)("div", {
              className: "toolbar-qsuBrI",
              children: [
                M,
                (0, a.jsx)("span", {
                  className: "compose-Ifj_p2",
                  "aria-hidden": "true",
                  children: (0, a.jsx)(d.JSV, {}),
                }),
              ],
            })),
            (Y[40] = S))
          : (S = Y[40]))
      let eE = !ec && eN
      ;(Y[41] === Symbol.for("react.memo_cache_sentinel")
        ? ((A = (0, a.jsx)(r.A, { id: "dictation.setup.demo.noteTitle", defaultMessage: "Weekend plans" })),
          (Y[41] = A))
        : (A = Y[41]),
        Y[42] !== eE
          ? ((k = (0, a.jsxs)("h2", { className: "noteTitle-eqxrmR", children: [eE, A] })), (Y[42] = eE), (Y[43] = k))
          : (k = Y[43]))
      let eD = ec && eN
      ;(Y[44] !== eD || Y[45] !== ec
        ? ((N = (0, a.jsxs)("p", { className: "transcript-lN12GX", "aria-live": "polite", children: [ec, eD] })),
          (Y[44] = eD),
          (Y[45] = ec),
          (Y[46] = N))
        : (N = Y[46]),
        Y[47] !== k || Y[48] !== N
          ? ((C = (0, a.jsxs)("div", {
              className: "notes-zB7oh3",
              children: [S, (0, a.jsxs)("div", { className: "paper-KEP2FZ", children: [k, N] })],
            })),
            (Y[47] = k),
            (Y[48] = N),
            (Y[49] = C))
          : (C = Y[49]))
      let eT = (ew || eb) && "barVisible-nC5HlD"
      Y[50] !== eT ? ((z = (0, o.A)("bar-sjG5Tr", eT)), (Y[50] = eT), (Y[51] = z)) : (z = Y[51])
      let eF = eb ? "transcribing" : "listening",
        eK = eb && "hidden"
      return (
        Y[52] !== eK ? ((P = (0, o.A)("h-4 min-w-0 flex-1 text-default", eK)), (Y[52] = eK), (Y[53] = P)) : (P = Y[53]),
        Y[54] !== P || Y[55] !== ex
          ? ((B = (0, a.jsx)("canvas", { ref: ex, className: P })), (Y[54] = P), (Y[55] = ex), (Y[56] = B))
          : (B = Y[56]),
        Y[57] !== eb
          ? ((E = eb && (0, a.jsx)(u.y, { className: "icon-xs text-secondary" })), (Y[57] = eb), (Y[58] = E))
          : (E = Y[58]),
        Y[59] !== eF || Y[60] !== B || Y[61] !== E
          ? ((D = (0, a.jsxs)(h.C, { status: eF, children: [B, E] })),
            (Y[59] = eF),
            (Y[60] = B),
            (Y[61] = E),
            (Y[62] = D))
          : (D = Y[62]),
        Y[63] !== z || Y[64] !== D
          ? ((T = (0, a.jsx)("div", { className: z, "aria-hidden": "true", children: D })),
            (Y[63] = z),
            (Y[64] = D),
            (Y[65] = T))
          : (T = Y[65]),
        Y[66] !== C || Y[67] !== T
          ? ((F = (0, a.jsxs)("div", { className: "scene-UleMFB", children: [C, T] })),
            (Y[66] = C),
            (Y[67] = T),
            (Y[68] = F))
          : (F = Y[68]),
        Y[69] === Symbol.for("react.memo_cache_sentinel")
          ? ((K = (0, o.A)("key-h2Wi5K", "cursor-interaction")), (Y[69] = K))
          : (K = Y[69]),
        Y[70] !== el || Y[71] !== ee
          ? ((R = el.formatMessage(
              { id: "dictation.setup.demo.tryKey", defaultMessage: "Hold the {shortcut} button to try dictation" },
              { shortcut: ee },
            )),
            (Y[70] = el),
            (Y[71] = ee),
            (Y[72] = R))
          : (R = Y[72]),
        Y[73] !== eC
          ? ((G = (e) => {
              0 === e.button && eC() && ((er.current = !0), e.currentTarget.setPointerCapture(e.pointerId))
            }),
            (Y[73] = eC),
            (Y[74] = G))
          : (G = Y[74]),
        Y[75] !== es
          ? ((I = () => {
              ;((er.current = !1), es?.abort())
            }),
            (Y[75] = es),
            (Y[76] = I))
          : (I = Y[76]),
        Y[77] !== eC || Y[78] !== ew || Y[79] !== es
          ? ((q = (e) => {
              ;("Escape" === e.key && ew && (e.stopPropagation(), (er.current = !1), es?.abort()),
                (0, m.E)(e.code, "Space", "Enter") && (e.preventDefault(), !e.repeat && eC() && (er.current = !0)))
            }),
            (Y[77] = eC),
            (Y[78] = ew),
            (Y[79] = es),
            (Y[80] = q))
          : (q = Y[80]),
        Y[81] !== ez
          ? ((U = (e) => {
              ;(0, m.E)(e.code, "Space", "Enter") && (e.preventDefault(), ez())
            }),
            (Y[81] = ez),
            (Y[82] = U))
          : (U = Y[82]),
        Y[83] !== eC || Y[84] !== ew || Y[85] !== es
          ? ((L = (e) => {
              0 === e.detail && (ew ? es?.stop() : eC())
            }),
            (Y[83] = eC),
            (Y[84] = ew),
            (Y[85] = es),
            (Y[86] = L))
          : (L = Y[86]),
        Y[87] !== ee
          ? ((V = "Fn" === ee && (0, a.jsx)("span", { className: "globe-t1Rubu", children: (0, a.jsx)(d.ZEl, {}) })),
            (Y[87] = ee),
            (Y[88] = V))
          : (V = Y[88]),
        Y[89] !== eA
          ? ((J = (0, a.jsx)("span", { className: "keyLabel-TD6yxz", children: eA })), (Y[89] = eA), (Y[90] = J))
          : (J = Y[90]),
        Y[91] !== ew ||
        Y[92] !== ez ||
        Y[93] !== R ||
        Y[94] !== G ||
        Y[95] !== I ||
        Y[96] !== q ||
        Y[97] !== U ||
        Y[98] !== L ||
        Y[99] !== V ||
        Y[100] !== J ||
        Y[101] !== e_
          ? ((O = (0, a.jsxs)("button", {
              className: K,
              type: "button",
              "aria-label": R,
              "aria-describedby": "dictation-demo-guidance",
              "aria-pressed": ew,
              "aria-disabled": e_,
              onPointerDown: G,
              onPointerUp: ez,
              onPointerCancel: I,
              onLostPointerCapture: ez,
              onBlur: ez,
              onKeyDown: q,
              onKeyUp: U,
              onClick: L,
              children: [V, J],
            })),
            (Y[91] = ew),
            (Y[92] = ez),
            (Y[93] = R),
            (Y[94] = G),
            (Y[95] = I),
            (Y[96] = q),
            (Y[97] = U),
            (Y[98] = L),
            (Y[99] = V),
            (Y[100] = J),
            (Y[101] = e_),
            (Y[102] = O))
          : (O = Y[102]),
        Y[103] !== eM ? (($ = (0, a.jsx)("strong", { children: eM })), (Y[103] = eM), (Y[104] = $)) : ($ = Y[104]),
        Y[105] !== eS ? ((W = (0, a.jsx)("span", { children: eS })), (Y[105] = eS), (Y[106] = W)) : (W = Y[106]),
        Y[107] !== $ || Y[108] !== W
          ? ((H = (0, a.jsxs)("div", {
              id: "dictation-demo-guidance",
              className: "guidance-mKLCxe",
              role: "status",
              children: [$, W],
            })),
            (Y[107] = $),
            (Y[108] = W),
            (Y[109] = H))
          : (H = Y[109]),
        Y[110] !== O || Y[111] !== H
          ? ((X = (0, a.jsxs)("div", { className: "controls-C1XZQX", children: [O, H] })),
            (Y[110] = O),
            (Y[111] = H),
            (Y[112] = X))
          : (X = Y[112]),
        Y[113] !== ev || Y[114] !== ej || Y[115] !== eb || Y[116] !== en || Y[117] !== es
          ? ((Z =
              null != ej &&
              (0, a.jsxs)("div", {
                className: "mt-4 flex flex-col items-center gap-2 text-center text-sm text-secondary",
                role: "alert",
                children: [
                  (0, a.jsx)("p", { children: ej }),
                  (en || ev) &&
                    (0, a.jsx)(c.$, {
                      size: "compact",
                      disabled: eb,
                      onClick: () => {
                        en ? window.location.reload() : es?.retry()
                      },
                      children: (0, a.jsx)(r.A, { id: "dictation.setup.demo.retry", defaultMessage: "Try again" }),
                    }),
                ],
              })),
            (Y[113] = ev),
            (Y[114] = ej),
            (Y[115] = eb),
            (Y[116] = en),
            (Y[117] = es),
            (Y[118] = Z))
          : (Z = Y[118]),
        Y[119] !== F || Y[120] !== X || Y[121] !== Z
          ? ((Q = (0, a.jsxs)("div", { className: "w-full", children: [F, X, Z] })),
            (Y[119] = F),
            (Y[120] = X),
            (Y[121] = Z),
            (Y[122] = Q))
          : (Q = Y[122]),
        Q
      )
    }
  },
  v5Gb(e, t, i) {
    i.d(t, { GlobalDictationSetupWindow: () => A })
    var a = i("alUj"),
      s = i("niyd"),
      o = i("Qj3r"),
      n = i("AApV"),
      l = i("Uokk"),
      r = i("Kfzx"),
      c = i("GaA7"),
      d = i("WFY2"),
      u = i("xvF4")
    let h = (0, u.a)({
        name: "hand-palm-regular-24",
        canvas: {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          frame: { x: 0, y: 0, width: 24, height: 24 },
          inkBounds: { x: 4, y: 1.75, width: 16, height: 20.25 },
          visualBounds: { x: 4, y: 1.75, width: 16, height: 20.25 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 4, y: 1.75, width: 16, height: 20.25 },
          center: { x: 12, y: 11.875 },
          insets: { top: 1.75, right: 4, bottom: 2, left: 4 },
          anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 11.875 }, foreground: { x: 12, y: 11.875 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M12.50625 1.74375c0.65625 0 1.29375 0.24375 1.7625 0.7125 0.13125 0.15 0.24375 0.28125 0.3375 0.45 0.28125-0.1125 0.58125-0.15 0.9-0.15 0.6375 0 1.275 0.225 1.7625 0.69375 0.46875 0.46875 0.73125 1.125 0.73125 1.85625v1.725c1.125 0.15 2.00625 1.125 2.00625 2.30625v4.66875c0 4.40625-3.58125 7.9875-8.00625 7.9875-4.425 0-8.00625-3.58125-8.00625-7.9875v-7.6875c0-1.5 1.125-2.56875 2.5125-2.56875 0.1875 0 0.35625 0.01875 0.54375 0.05625 0.09375-0.525 0.31875-0.975 0.675-1.35 0.4875-0.46875 1.10625-0.7125 1.78125-0.7125 0.54375 0 1.06875 0.16875 1.5 0.4875 0.43125-0.31875 0.95625-0.4875 1.5-0.4875zM12.50625 3.75c-0.16875 0-0.28125 0.05625-0.35625 0.13125-0.075 0.05625-0.15 0.1875-0.15 0.43125v4.6875c0 0.54375-0.45 0.99375-0.99375 0.99375-0.5625 0-1.0125-0.45-1.0125-0.99375v-4.6875c0-0.24375-0.075-0.375-0.13125-0.43125-0.075-0.075-0.1875-0.13125-0.35625-0.13125-0.16875 0-0.28125 0.05625-0.35625 0.13125-0.075 0.05625-0.15 0.1875-0.15 0.43125v5.68125c0 0.5625-0.45 1.0125-0.99375 1.0125-0.5625 0-1.0125-0.45-1.0125-1.0125v-3.675c0-0.24375-0.075-0.375-0.15-0.43125-0.05625-0.075-0.1875-0.13125-0.3375-0.13125-0.16875 0-0.28125 0.05625-0.35625 0.13125-0.075 0.05625-0.15 0.1875-0.15 0.43125v7.6875c0 3.3 2.68125 6 6 6 3.31875 0 6-2.7 6-6v-4.66875c0-0.1875-0.15-0.3375-0.3375-0.3375-0.91875 0-1.66875 0.75-1.66875 1.66875v1.8375c0 0.43125-0.2625 0.80625-0.675 0.9375l-0.6375 0.20625c-0.99375 0.3375-1.6875 1.29375-1.6875 2.34375 0 0.5625-0.45 1.0125-0.99375 1.0125-0.54375 0-0.99375-0.45-0.99375-1.0125 0-1.89375 1.2-3.58125 3-4.21875v-1.10625c0-0.225 0.01875-0.46875 0.05625-0.675-0.01875 0-0.0375 0-0.05625 0-0.5625 0-1.0125-0.45-1.0125-1.0125v-4.66875c0-0.24375-0.075-0.375-0.13125-0.43125-0.075-0.075-0.1875-0.13125-0.35625-0.13125zM15.50625 4.74375c-0.1875 0-0.3 0.075-0.375 0.13125-0.05625 0.05625-0.13125 0.1875-0.13125 0.43125v2.85c0.28125-0.3 0.61875-0.5625 0.99375-0.75v-2.1c0-0.24375-0.075-0.375-0.13125-0.43125-0.075-0.05625-0.1875-0.13125-0.35625-0.13125z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      m = (0, u.a)({
        name: "keyboard-regular-24",
        canvas: {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          frame: { x: 0, y: 0, width: 24, height: 24 },
          inkBounds: { x: 1, y: 3.5, width: 22, height: 17 },
          visualBounds: { x: 1, y: 3.5, width: 22, height: 17 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 1, y: 3.5, width: 22, height: 17 },
          center: { x: 12, y: 12 },
          insets: { top: 3.5, right: 1, bottom: 3.5, left: 1 },
          anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12 }, foreground: { x: 12, y: 12 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M17.00625 15c0.54375 0 0.99375 0.45 0.99375 0.99375 0 0.5625-0.45 1.0125-0.99375 1.0125h-10.0125c-0.54375 0-0.99375-0.45-0.99375-1.0125 0-0.54375 0.45-0.99375 0.99375-0.99375h10.0125z" fill="currentColor"/> <path d="M7.9875 10.70625c0.7125 0 1.275 0.58125 1.275 1.29375 0 0.7125-0.5625 1.29375-1.275 1.29375-0.7125 0-1.29375-0.58125-1.29375-1.29375 0-0.7125 0.58125-1.29375 1.29375-1.29375z" fill="currentColor"/> <path d="M12.01875 10.70625c0.7125 0 1.29375 0.58125 1.29375 1.29375 0 0.7125-0.58125 1.29375-1.29375 1.29375-0.7125 0-1.29375-0.58125-1.29375-1.29375 0-0.7125 0.58125-1.29375 1.29375-1.29375z" fill="currentColor"/> <path d="M16.0125 10.70625c0.7125 0 1.29375 0.58125 1.29375 1.29375 0 0.7125-0.58125 1.29375-1.29375 1.29375-0.7125 0-1.275-0.58125-1.275-1.29375 0-0.7125 0.5625-1.29375 1.275-1.29375z" fill="currentColor"/> <path d="M6.28125 6.69375c0.7125 0 1.29375 0.58125 1.29375 1.29375 0 0.7125-0.58125 1.275-1.29375 1.275-0.7125 0-1.275-0.5625-1.275-1.275 0-0.7125 0.5625-1.29375 1.275-1.29375z" fill="currentColor"/> <path d="M10.3125 6.69375c0.7125 0 1.29375 0.58125 1.29375 1.29375 0 0.7125-0.58125 1.275-1.29375 1.275-0.69375 0-1.275-0.5625-1.275-1.275 0-0.7125 0.58125-1.29375 1.275-1.29375z" fill="currentColor"/> <path d="M14.325 6.69375c0.7125 0 1.275 0.58125 1.275 1.29375 0 0.7125-0.5625 1.275-1.275 1.275-0.7125 0-1.29375-0.5625-1.29375-1.275 0-0.7125 0.58125-1.29375 1.29375-1.29375z" fill="currentColor"/> <path d="M18.31875 6.69375c0.7125 0 1.29375 0.58125 1.29375 1.29375 0 0.7125-0.58125 1.275-1.29375 1.275-0.7125 0-1.29375-0.5625-1.29375-1.275 0-0.7125 0.58125-1.29375 1.29375-1.29375z" fill="currentColor"/> <path d="M19.2 3.50625c2.1 0 3.80625 1.6875 3.80625 3.7875v9.4125c0 2.1-1.70625 3.7875-3.80625 3.7875h-14.4c-2.1 0-3.80625-1.6875-3.80625-3.7875v-9.4125c0-2.1 1.70625-3.7875 3.80625-3.7875h14.4zM4.8 5.49375c-0.99375 0-1.8 0.80625-1.8 1.8v9.4125c0 0.99375 0.80625 1.8 1.8 1.8h14.4c0.99375 0 1.8-0.80625 1.8-1.8v-9.4125c0-0.99375-0.80625-1.8-1.8-1.8h-14.4z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      }),
      p = (0, u.a)({
        name: "microphone-regular-24",
        canvas: {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          frame: { x: 0, y: 0, width: 24, height: 24 },
          inkBounds: { x: 3.581543, y: 1.25, width: 16.836914, height: 21.75 },
          visualBounds: { x: 3.581543, y: 1.25, width: 16.836914, height: 21.75 },
        },
        paint: { kind: "monochrome" },
        optical: {
          shape: "non-circular",
          bounds: { x: 3.581543, y: 1.25, width: 16.836914, height: 21.75 },
          center: { x: 12, y: 12.125 },
          insets: { top: 1.25, right: 3.581543, bottom: 1, left: 3.581543 },
          anchors: { frame: { x: 12, y: 12 }, ink: { x: 12, y: 12.125 }, foreground: { x: 12, y: 12.125 } },
        },
        capabilities: ["icon"],
        body: [
          '<path d="M18.4875 13.36875c0.20625-0.50625 0.7875-0.75 1.3125-0.54375 0.50625 0.20625 0.75 0.7875 0.54375 1.29375-1.21875 3-3.99375 5.2125-7.35 5.56875v2.30625c0 0.5625-0.45 1.0125-0.99375 1.0125-0.54375 0-0.99375-0.45-0.99375-1.0125v-2.30625c-3.35625-0.35625-6.13125-2.56875-7.35-5.56875-0.20625-0.50625 0.0375-1.0875 0.54375-1.29375 0.525-0.20625 1.10625 0.0375 1.3125 0.54375 1.03125 2.56875 3.54375 4.3875 6.4875 4.3875 2.94375 0 5.45625-1.81875 6.4875-4.3875z" fill="currentColor"/> <path d="M12 1.25625c2.75625 0 5.00625 2.23125 5.00625 4.9875v4.48125c0 2.775-2.25 5.00625-5.00625 5.00625-2.75625 0-5.00625-2.23125-5.00625-5.00625v-4.48125c0-2.75625 2.25-4.9875 5.00625-4.9875zM12 3.24375c-1.65 0-3 1.35-3 3v4.48125c0 1.66875 1.35 3 3 3 1.65 0 3-1.33125 3-3v-4.48125c0-1.65-1.35-3-3-3z" fill-rule="evenodd" clip-rule="evenodd" fill="currentColor"/>',
        ],
      })
    var f = i("ygO2"),
      x = i("HOLv"),
      y = i("bVeK"),
      b = i("Bbed"),
      g = i("jDEJ"),
      v = i("h5BB"),
      j = i("hYPy")
    let w = (0, b._)(
      async () =>
        (
          await Promise.all([
            i.e(364086),
            i.e(124660),
            i.e(290032),
            i.e(677686),
            i.e(563538),
            i.e(177121),
            i.e(945204),
            i.e(863972),
            i.e(773276),
            i.e(897228),
            i.e(448563),
            i.e(880972),
            i.e(23568),
            i.e(599846),
            i.e(127431),
          ]).then(() => i("bKwR"))
        ).loadSetupDictationDemo(),
      { fallback: (e) => e.fallback, errorFallback: (e) => (0, a.jsx)(j.S, { ...e, loadFailed: !0 }) },
    )
    function _(e) {
      let t,
        i,
        o,
        n,
        r,
        c,
        d,
        u,
        y,
        b,
        v,
        j,
        w,
        _,
        A,
        k,
        N,
        C,
        z,
        P,
        B,
        E,
        D,
        T,
        F,
        K,
        R,
        G = (0, s.c)(69),
        {
          onClose: I,
          state: q,
          pending: U,
          error: L,
          onRequestPermission: V,
          onFinish: J,
          onRetry: O,
          demoEnabled: $,
        } = e,
        W = void 0 !== $ && $,
        H = q?.microphone === "granted",
        X = q?.inputMonitoring === "granted",
        Z = q?.accessibility === !0,
        Q = H && X && Z,
        Y = U || null == q || !q.supported
      ;(G[0] !== I
        ? ((t = (e) => {
            "Escape" === e.key && I()
          }),
          (G[0] = I),
          (G[1] = t))
        : (t = G[1]),
        G[2] !== Q || G[3] !== Y || G[4] !== J
          ? ((i = (e) => {
              ;(e.preventDefault(), Q && !Y && J())
            }),
            (G[2] = Q),
            (G[3] = Y),
            (G[4] = J),
            (G[5] = i))
          : (i = G[5]),
        G[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, a.jsx)("div", { className: "titlebar-LGwwMg", "aria-hidden": !0 })), (G[6] = o))
          : (o = G[6]),
        G[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((n = (0, a.jsx)("header", {
              className: "text-center",
              children: (0, a.jsx)("h1", {
                id: "dictation-setup-title",
                className: "title-Sb5LS_",
                children: (0, a.jsx)(l.A, { id: "dictation.setupPrototype.title", defaultMessage: "Dictate anywhere" }),
              }),
            })),
            (G[7] = n))
          : (n = G[7]),
        G[8] === Symbol.for("react.memo_cache_sentinel") ? ((r = (0, g.X)("Fn", !0)), (G[8] = r)) : (r = G[8]),
        G[9] !== V ? ((c = () => V("microphone")), (G[9] = V), (G[10] = c)) : (c = G[10]),
        G[11] !== W || G[12] !== Y || G[13] !== H || G[14] !== c
          ? ((d = (0, a.jsx)(S, {
              shortcut: r,
              microphoneGranted: H,
              disabled: Y,
              onRequestMicrophone: c,
              enabled: W,
            })),
            (G[11] = W),
            (G[12] = Y),
            (G[13] = H),
            (G[14] = c),
            (G[15] = d))
          : (d = G[15]),
        G[16] !== q
          ? ((u =
              q?.holdHotkey != null &&
              "Fn" !== q.holdHotkey &&
              (0, a.jsx)("p", {
                className: "text-center text-sm text-secondary",
                children: (0, a.jsx)(l.A, {
                  id: "dictation.setup.trialShortcut",
                  defaultMessage: "Use Fn for this demo. Your shortcut in other apps is {shortcut}.",
                  values: { shortcut: (0, g.X)(q.holdHotkey, !0) },
                }),
              })),
            (G[16] = q),
            (G[17] = u))
          : (u = G[17]),
        G[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((y = (0, a.jsx)("div", { className: "microphoneIcon-KWKKWi", children: (0, a.jsx)(x.I, { asset: p }) })),
            (G[18] = y))
          : (y = G[18]))
      let ee = !H,
        et = q?.microphone === "denied" || q?.microphone === "restricted"
      ;(G[19] !== V ? ((b = () => V("microphone")), (G[19] = V), (G[20] = b)) : (b = G[20]),
        G[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, a.jsx)(l.A, { id: "dictation.setupPrototype.microphone", defaultMessage: "Microphone" })),
            (j = (0, a.jsx)(l.A, {
              id: "dictation.setupPrototype.microphoneReason",
              defaultMessage: "Allows ChatGPT to record your voice for dictation",
            })),
            (G[21] = v),
            (G[22] = j))
          : ((v = G[21]), (j = G[22])),
        G[23] !== Y || G[24] !== H || G[25] !== ee || G[26] !== et || G[27] !== b
          ? ((w = (0, a.jsx)(M, {
              icon: y,
              granted: H,
              next: ee,
              disabled: Y,
              openSettings: et,
              onAllow: b,
              label: v,
              description: j,
            })),
            (G[23] = Y),
            (G[24] = H),
            (G[25] = ee),
            (G[26] = et),
            (G[27] = b),
            (G[28] = w))
          : (w = G[28]),
        G[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, a.jsx)("div", { className: "keyboardIcon-NCzyIo", children: (0, a.jsx)(x.I, { asset: m }) })),
            (G[29] = _))
          : (_ = G[29]))
      let ei = H && !X,
        ea = Y || q?.inputMonitoring === "unavailable"
      ;(G[30] !== V ? ((A = () => V("inputMonitoring")), (G[30] = V), (G[31] = A)) : (A = G[31]),
        G[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((k = (0, a.jsx)(l.A, {
              id: "dictation.setupPrototype.inputMonitoring",
              defaultMessage: "Input Monitoring",
            })),
            (N = (0, a.jsx)(l.A, {
              id: "dictation.setupPrototype.inputMonitoringReason",
              defaultMessage: "Allows ChatGPT to recognize your shortcut across apps",
            })),
            (G[32] = k),
            (G[33] = N))
          : ((k = G[32]), (N = G[33])),
        G[34] !== X || G[35] !== ei || G[36] !== ea || G[37] !== A
          ? ((C = (0, a.jsx)(M, { icon: _, granted: X, next: ei, disabled: ea, onAllow: A, label: k, description: N })),
            (G[34] = X),
            (G[35] = ei),
            (G[36] = ea),
            (G[37] = A),
            (G[38] = C))
          : (C = G[38]),
        G[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = (0, a.jsx)("div", {
              className: "accessibilityIcon-Wd3va1",
              children: (0, a.jsx)(x.I, { asset: h }),
            })),
            (G[39] = z))
          : (z = G[39]))
      let es = H && X && !Z
      return (
        G[40] !== V ? ((P = () => V("accessibility")), (G[40] = V), (G[41] = P)) : (P = G[41]),
        G[42] === Symbol.for("react.memo_cache_sentinel")
          ? ((B = (0, a.jsx)(l.A, { id: "dictation.setupPrototype.accessibility", defaultMessage: "Accessibility" })),
            (E = (0, a.jsx)(l.A, {
              id: "dictation.setupPrototype.accessibilityReason",
              defaultMessage: "Allows ChatGPT to insert dictated text into the app you\u2019re using",
            })),
            (G[42] = B),
            (G[43] = E))
          : ((B = G[42]), (E = G[43])),
        G[44] !== Z || G[45] !== Q || G[46] !== Y || G[47] !== U || G[48] !== es || G[49] !== P
          ? ((D = (0, a.jsx)(M, {
              icon: z,
              granted: Z,
              next: es,
              disabled: Y,
              onAllow: P,
              finish: Q,
              checkingShortcut: U,
              label: B,
              description: E,
            })),
            (G[44] = Z),
            (G[45] = Q),
            (G[46] = Y),
            (G[47] = U),
            (G[48] = es),
            (G[49] = P),
            (G[50] = D))
          : (D = G[50]),
        G[51] !== w || G[52] !== C || G[53] !== D
          ? ((T = (0, a.jsxs)("div", { className: "permissions-K2sJae", children: [w, C, D] })),
            (G[51] = w),
            (G[52] = C),
            (G[53] = D),
            (G[54] = T))
          : (T = G[54]),
        G[55] !== L || G[56] !== O || G[57] !== U || G[58] !== q
          ? ((F =
              (null != L || null == q) &&
              (0, a.jsxs)("div", {
                className: "feedback-mppBdJ",
                "aria-live": "polite",
                children: [
                  null != L &&
                    (0, a.jsxs)("div", {
                      className: "flex flex-col items-center gap-3",
                      role: "alert",
                      children: [
                        L,
                        null != O &&
                          (0, a.jsx)(f.$, {
                            size: "compact",
                            onClick: O,
                            disabled: U,
                            children: (0, a.jsx)(l.A, { id: "dictation.setup.retry", defaultMessage: "Try again" }),
                          }),
                      ],
                    }),
                  null == L &&
                    null == q &&
                    (0, a.jsx)("p", {
                      children: (0, a.jsx)(l.A, {
                        id: "dictation.setup.checking",
                        defaultMessage: "Checking macOS permissions\u2026",
                      }),
                    }),
                ],
              })),
            (G[55] = L),
            (G[56] = O),
            (G[57] = U),
            (G[58] = q),
            (G[59] = F))
          : (F = G[59]),
        G[60] !== T || G[61] !== F || G[62] !== d || G[63] !== u
          ? ((K = (0, a.jsxs)("div", { className: "content-thxZ0M", children: [n, d, u, T, F] })),
            (G[60] = T),
            (G[61] = F),
            (G[62] = d),
            (G[63] = u),
            (G[64] = K))
          : (K = G[64]),
        G[65] !== t || G[66] !== i || G[67] !== K
          ? ((R = (0, a.jsxs)("form", {
              className: "window-StprZk",
              "aria-labelledby": "dictation-setup-title",
              onKeyDown: t,
              onSubmit: i,
              children: [o, K],
            })),
            (G[65] = t),
            (G[66] = i),
            (G[67] = K),
            (G[68] = R))
          : (R = G[68]),
        R
      )
    }
    function M(e) {
      let t,
        i,
        o,
        r,
        c = (0, s.c)(31),
        {
          icon: d,
          granted: u,
          next: h,
          label: m,
          description: p,
          onAllow: x,
          finish: b,
          checkingShortcut: g,
          disabled: j,
          openSettings: w,
        } = e,
        _ = void 0 !== g && g,
        M = void 0 !== w && w,
        S = (0, n.useId)()
      if (void 0 !== b && b) {
        let e, i
        ;(c[0] !== _
          ? ((e = _
              ? (0, a.jsx)(l.A, { id: "dictation.setup.checkingShortcut", defaultMessage: "Checking shortcut\u2026" })
              : (0, a.jsx)(l.A, { id: "dictation.setupPrototype.done", defaultMessage: "Done" })),
            (c[0] = _),
            (c[1] = e))
          : (e = c[1]),
          c[2] !== j || c[3] !== e
            ? ((i = (0, a.jsx)(f.$, {
                autoFocus: !0,
                color: "primary",
                radius: "full",
                size: "compact",
                type: "submit",
                disabled: j,
                children: e,
              })),
              (c[2] = j),
              (c[3] = e),
              (c[4] = i))
            : (i = c[4]),
          (t = i))
      } else if (u) {
        let e
        ;(c[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsxs)("span", {
              className: "text-green",
              role: "status",
              children: [
                (0, a.jsx)("span", {
                  className: "sr-only",
                  children: (0, a.jsx)(l.A, {
                    id: "dictation.setupPrototype.permissionAllowed",
                    defaultMessage: "Done",
                  }),
                }),
                (0, a.jsx)(y.jFD, {}),
              ],
            })),
            (c[5] = e))
          : (e = c[5]),
          (t = e))
      } else {
        let e,
          i,
          s,
          o = h && !j ? "next" : "pending",
          n = `${S}-action ${S}-label`,
          r = `${S}-description`,
          d = h ? "primary" : "secondary",
          u = `${S}-action`
        ;(c[6] !== M
          ? ((e = M
              ? (0, a.jsx)(l.A, { id: "dictation.setup.openSettings", defaultMessage: "Open Settings" })
              : (0, a.jsx)(l.A, { id: "dictation.setupPrototype.allow", defaultMessage: "Allow" })),
            (c[6] = M),
            (c[7] = e))
          : (e = c[7]),
          c[8] !== u || c[9] !== e
            ? ((i = (0, a.jsx)("span", { id: u, children: e })), (c[8] = u), (c[9] = e), (c[10] = i))
            : (i = c[10]),
          c[11] !== j ||
          c[12] !== h ||
          c[13] !== x ||
          c[14] !== i ||
          c[15] !== o ||
          c[16] !== n ||
          c[17] !== r ||
          c[18] !== d
            ? ((s = (0, a.jsx)(
                f.$,
                {
                  "aria-labelledby": n,
                  "aria-describedby": r,
                  autoFocus: h,
                  color: d,
                  radius: "full",
                  size: "compact",
                  disabled: j,
                  onClick: x,
                  children: i,
                },
                o,
              )),
              (c[11] = j),
              (c[12] = h),
              (c[13] = x),
              (c[14] = i),
              (c[15] = o),
              (c[16] = n),
              (c[17] = r),
              (c[18] = d),
              (c[19] = s))
            : (s = c[19]),
          (t = s))
      }
      let A = `${S}-label`
      c[20] !== m || c[21] !== A
        ? ((i = (0, a.jsx)("span", { id: A, className: "font-semibold whitespace-normal", children: m })),
          (c[20] = m),
          (c[21] = A),
          (c[22] = i))
        : (i = c[22])
      let k = `${S}-description`
      return (
        c[23] !== p || c[24] !== k
          ? ((o = (0, a.jsx)("span", { id: k, className: "whitespace-normal", children: p })),
            (c[23] = p),
            (c[24] = k),
            (c[25] = o))
          : (o = c[25]),
        c[26] !== t || c[27] !== d || c[28] !== i || c[29] !== o
          ? ((r = (0, a.jsx)(v.B, { variant: "system", icon: d, title: i, subtitle: o, actions: t })),
            (c[26] = t),
            (c[27] = d),
            (c[28] = i),
            (c[29] = o),
            (c[30] = r))
          : (r = c[30]),
        r
      )
    }
    function S(e) {
      let t,
        i,
        o,
        n,
        l = (0, s.c)(9)
      ;(l[0] !== e ? (({ enabled: t, ...i } = e), (l[0] = e), (l[1] = t), (l[2] = i)) : ((t = l[1]), (i = l[2])),
        l[3] !== i ? ((o = (0, a.jsx)(j.S, { ...i })), (l[3] = i), (l[4] = o)) : (o = l[4]))
      let r = o
      return (
        l[5] !== t || l[6] !== r || l[7] !== i
          ? ((n = t ? (0, a.jsx)(w, { ...i, fallback: r }) : r), (l[5] = t), (l[6] = r), (l[7] = i), (l[8] = n))
          : (n = l[8]),
        n
      )
    }
    function A(e) {
      let t,
        i,
        u,
        h,
        m,
        p,
        f,
        x,
        y,
        b,
        g,
        v,
        j,
        w = (0, s.c)(40),
        { service: M, queryCache: S } = e,
        A = M ?? c.appServices?.globalDictationSetup,
        N = S ?? c.appServices?.queryCache
      ;(w[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = ["global-dictation-setup"]), (w[0] = t)) : (t = w[0]),
        w[1] !== A ? ((i = async () => (await A?.getState()) ?? null), (w[1] = A), (w[2] = i)) : (i = w[2]))
      let C = null != A
      w[3] !== i || w[4] !== C
        ? ((u = {
            queryKey: t,
            queryFn: i,
            enabled: C,
            staleTime: 0,
            gcTime: 0,
            retry: !1,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
            networkMode: "always",
          }),
          (w[3] = i),
          (w[4] = C),
          (w[5] = u))
        : (u = w[5])
      let { data: z, isError: P, refetch: B } = (0, o.I)(u)
      ;(w[6] !== B
        ? ((h = () => {
            let e = () => {
              B()
            }
            return (window.addEventListener("focus", e), () => window.removeEventListener("focus", e))
          }),
          (m = [B]),
          (w[6] = B),
          (w[7] = h),
          (w[8] = m))
        : ((h = w[7]), (m = w[8])),
        (0, n.useEffect)(h, m))
      let E = null != z
      ;(w[9] !== P || w[10] !== E
        ? ((p = () => {
            d.v.info("Dictation setup content rendered", {
              safe: { elapsedMs: Math.round(performance.now()), permissionStateReady: E, isError: P },
            })
          }),
          (f = [P, E]),
          (w[9] = P),
          (w[10] = E),
          (w[11] = p),
          (w[12] = f))
        : ((p = w[11]), (f = w[12])),
        (0, n.useEffect)(p, f))
      let [D, T] = (0, n.useState)(!1),
        [F, K] = (0, n.useState)(!1),
        [R, G] = (0, n.useState)(null)
      w[13] !== D || w[14] !== N || w[15] !== B || w[16] !== A
        ? ((x = async function (e) {
            if (null != A && !D) {
              ;(T(!0), K(!1), G(null))
              try {
                if (null != e) await A.requestPermission(e)
                else {
                  let e = await A.enable()
                  e.success
                    ? (await Promise.all([
                        N?.invalidateQueryCache({ queryKey: ["vscode", "global-dictation-hotkey-state"] }),
                        N?.invalidateQueryCache({ queryKey: r.p }),
                      ]),
                      window.close())
                    : G(e)
                }
              } catch {
                K(!0)
              }
              ;(await B(), T(!1))
            }
          }),
          (w[13] = D),
          (w[14] = N),
          (w[15] = B),
          (w[16] = A),
          (w[17] = x))
        : (x = w[17])
      let I = x
      w[18] !== F
        ? ((y = F
            ? (0, a.jsx)(l.A, {
                id: "dictation.setup.error",
                defaultMessage: "Couldn\u2019t complete dictation setup. Try again.",
              })
            : null),
          (w[18] = F),
          (w[19] = y))
        : (y = w[19])
      let q = y
      if (R?.success === !1)
        switch (R.reason) {
          case "permissions-required": {
            let e
            ;(w[20] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(l.A, {
                  id: "dictation.setup.permissionsRequired",
                  defaultMessage: "Allow all three permissions below, then try again",
                })),
                (w[20] = e))
              : (e = w[20]),
              (q = e))
            break
          }
          case "shortcut-conflict": {
            let e
            ;(w[21] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(l.A, {
                  id: "dictation.setup.shortcutConflict",
                  defaultMessage:
                    "This shortcut is already in use. Choose another shortcut in Settings \u2192 Voice, then return to setup.",
                })),
                (w[21] = e))
              : (e = w[21]),
              (q = e))
            break
          }
          case "shortcut-not-ready": {
            let e
            ;(w[22] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(l.A, {
                  id: "dictation.setup.shortcutNotReady",
                  defaultMessage:
                    "Your shortcut hasn\u2019t connected yet. Try again, or reopen the app if macOS asks you to.",
                })),
                (w[22] = e))
              : (e = w[22]),
              (q = e))
            break
          }
          case "shortcut-unavailable": {
            let e
            ;(w[23] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, a.jsx)(l.A, {
                  id: "dictation.setup.shortcutUnavailable",
                  defaultMessage:
                    "Couldn\u2019t enable this shortcut. Close other app instances using dictation, or choose another shortcut in Settings \u2192 Voice.",
                })),
                (w[23] = e))
              : (e = w[23]),
              (q = e))
          }
        }
      if (null == A || z?.supported === !1) {
        let e
        ;(w[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(l.A, {
              id: "dictation.setup.unavailable",
              defaultMessage: "Global dictation isn\u2019t available in this app right now",
            })),
            (w[24] = e))
          : (e = w[24]),
          (q = e))
      } else if (P || z?.inputMonitoring === "unavailable") {
        let e
        ;(w[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, a.jsx)(l.A, {
              id: "dictation.setup.readFailed",
              defaultMessage: "Couldn\u2019t check macOS permissions. Try again.",
            })),
            (w[25] = e))
          : (e = w[25]),
          (q = e))
      }
      let U = z ?? void 0
      return (
        w[26] !== I
          ? ((b = (e) => {
              I(e)
            }),
            (g = () => {
              I(null)
            }),
            (w[26] = I),
            (w[27] = b),
            (w[28] = g))
          : ((b = w[27]), (g = w[28])),
        w[29] !== P || w[30] !== B || w[31] !== z?.inputMonitoring
          ? ((v =
              P || z?.inputMonitoring === "unavailable"
                ? () => {
                    B()
                  }
                : void 0),
            (w[29] = P),
            (w[30] = B),
            (w[31] = z?.inputMonitoring),
            (w[32] = v))
          : (v = w[32]),
        w[33] !== q || w[34] !== D || w[35] !== U || w[36] !== b || w[37] !== g || w[38] !== v
          ? ((j = (0, a.jsx)(_, {
              demoEnabled: !0,
              onClose: k,
              state: U,
              pending: D,
              error: q,
              onRequestPermission: b,
              onFinish: g,
              onRetry: v,
            })),
            (w[33] = q),
            (w[34] = D),
            (w[35] = U),
            (w[36] = b),
            (w[37] = g),
            (w[38] = v),
            (w[39] = j))
          : (j = w[39]),
        j
      )
    }
    function k() {
      return window.close()
    }
  },
  xBek(e, t, i) {
    var a = i("alUj"),
      s = i("niyd"),
      o = i("on57"),
      n = i("v2mk"),
      l = i("sG4p")
    i.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            i,
            r,
            c,
            d = (0, s.c)(8)
          return (
            d[0] !== e ? (({ status: i, ...t } = e), (d[0] = e), (d[1] = t), (d[2] = i)) : ((t = d[1]), (i = d[2])),
            d[3] !== i
              ? ((r = (0, o.A)(
                  l.A.darkTheme,
                  "flex items-center overflow-hidden border shadow-lg shadow-black/20 forced-colors:bg-[Canvas] forced-colors:backdrop-blur-none",
                  "idle" !== i &&
                    "transition-[width,height,border-radius,background-color] duration-basic [transition-timing-function:cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none",
                  "error" === i ? "draggable" : "no-drag",
                  (0, n.E)(i, "initializing", "idle")
                    ? [l.A.miniSurface, "h-2 w-10 justify-center rounded-[4px] border-text-secondary/70 px-0"]
                    : [l.A.expandedSurface, "border-border/80"],
                  "idle" === i &&
                    "group-hover:h-[30px] group-hover:w-[72px] group-hover:rounded-full group-hover:border-border/80 group-data-[state=delayed-open]:h-[30px] group-data-[state=delayed-open]:w-[72px] group-data-[state=delayed-open]:rounded-full group-data-[state=delayed-open]:border-border/80",
                  {
                    "h-[30px] w-[72px] justify-center rounded-full px-2": (0, n.E)(i, "listening", "transcribing"),
                    "h-8 w-fit max-w-[304px] gap-2 rounded-2xl px-2": "error" === i,
                  },
                )),
                (d[3] = i),
                (d[4] = r))
              : (r = d[4]),
            d[5] !== t || d[6] !== r
              ? ((c = (0, a.jsx)("section", { ...t, className: r })), (d[5] = t), (d[6] = r), (d[7] = c))
              : (c = d[7]),
            c
          )
        },
      },
    )
  },
  h5BB(e, t, i) {
    i.d(t, { B: () => n })
    var a = i("alUj"),
      s = i("niyd")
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
    function n(e) {
      let t,
        i,
        n,
        l,
        r,
        c,
        d = (0, s.c)(21),
        { actions: u, icon: h, subtitle: m, title: p, variant: f } = e,
        x = o[void 0 === f ? "default" : f]
      return (
        d[0] !== x.icon || d[1] !== h
          ? ((t = (0, a.jsx)("div", { className: x.icon, children: h })), (d[0] = x.icon), (d[1] = h), (d[2] = t))
          : (t = d[2]),
        d[3] !== x.title || d[4] !== p
          ? ((i = (0, a.jsx)("div", { className: x.title, children: p })), (d[3] = x.title), (d[4] = p), (d[5] = i))
          : (i = d[5]),
        d[6] !== x.subtitle || d[7] !== m
          ? ((n = null == m ? null : (0, a.jsx)("div", { className: x.subtitle, children: m })),
            (d[6] = x.subtitle),
            (d[7] = m),
            (d[8] = n))
          : (n = d[8]),
        d[9] !== x.copy || d[10] !== i || d[11] !== n
          ? ((l = (0, a.jsxs)("div", { className: x.copy, children: [i, n] })),
            (d[9] = x.copy),
            (d[10] = i),
            (d[11] = n),
            (d[12] = l))
          : (l = d[12]),
        d[13] !== u || d[14] !== x.actions
          ? ((r = (0, a.jsx)("div", { className: x.actions, children: u })),
            (d[13] = u),
            (d[14] = x.actions),
            (d[15] = r))
          : (r = d[15]),
        d[16] !== x.card || d[17] !== t || d[18] !== l || d[19] !== r
          ? ((c = (0, a.jsxs)("div", { className: x.card, children: [t, l, r] })),
            (d[16] = x.card),
            (d[17] = t),
            (d[18] = l),
            (d[19] = r),
            (d[20] = c))
          : (c = d[20]),
        c
      )
    }
  },
}
//# sourceMappingURL=95371.8828edb230.js.map
