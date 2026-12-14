export const __rspack_esm_ids = [96823]
export const __webpack_modules__ = {
  sG4p(e, t) {
    t.A = {
      darkTheme: "darkTheme-gibVsx",
      miniSurface: "miniSurface-co74kh",
      expandedSurface: "expandedSurface-No5JUb",
    }
  },
  hYPy(e, t, a) {
    a.d(t, { S: () => p })
    var i = a("alUj"),
      n = a("niyd"),
      o = a("on57"),
      s = a("AApV"),
      r = a("VsZQ"),
      l = a("Uokk"),
      c = a("ygO2"),
      d = a("bVeK"),
      u = a("RNul"),
      m = a("xBek"),
      h = a("v2mk")
    function p(e) {
      let t,
        a,
        p,
        f,
        y,
        x,
        g,
        b,
        v,
        j,
        w,
        _,
        M,
        S,
        k,
        A,
        C,
        N,
        E,
        P,
        z,
        K,
        T,
        B,
        D,
        F,
        I,
        q,
        G,
        R,
        L,
        U,
        O,
        W,
        J,
        V,
        $,
        H,
        Y,
        Z,
        Q,
        X = (0, n.c)(123),
        { shortcut: ee, microphoneGranted: et, disabled: ea, onRequestMicrophone: ei, session: en, loadFailed: eo } = e,
        es = void 0 !== eo && eo,
        er = (0, r.A)(),
        el = (0, s.useRef)(!1)
      X[0] !== en ? ((t = en ?? {}), (X[0] = en), (X[1] = t)) : (t = X[1])
      let {
          transcript: ec,
          error: ed,
          isDictationStarting: eu,
          isDictating: em,
          isTranscribing: eh,
          isMicrophoneBusy: ep,
          canRetryDictation: ef,
          waveformCanvasRef: ey,
        } = t,
        ex = void 0 !== eu && eu,
        eg = void 0 !== eh && eh,
        eb = void 0 !== ep && ep,
        ev = void 0 !== ef && ef
      X[2] !== es || X[3] !== ed
        ? ((a = es
            ? (0, i.jsx)(l.A, {
                id: "dictation.setup.demo.loadFailed",
                defaultMessage: "Couldn\u2019t load the dictation trial",
              })
            : ed),
          (X[2] = es),
          (X[3] = ed),
          (X[4] = a))
        : (a = X[4])
      let ej = a,
        ew = ex || (void 0 !== em && em),
        e_ = ea || eg || eb || (et && null == en)
      X[5] === Symbol.for("react.memo_cache_sentinel")
        ? ((p = (0, i.jsx)(l.A, { id: "dictation.setup.demo.try", defaultMessage: "Try it" })), (X[5] = p))
        : (p = X[5])
      let eM = p
      X[6] === Symbol.for("react.memo_cache_sentinel")
        ? ((f = (0, i.jsx)(l.A, { id: "dictation.setup.demo.hold", defaultMessage: "Press and hold to speak" })),
          (X[6] = f))
        : (f = X[6])
      let eS = f
      if (null == en && et && !es) {
        let e, t
        ;(X[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(l.A, { id: "dictation.setup.demo.loading", defaultMessage: "Getting ready" })), (X[7] = e))
          : (e = X[7]),
          (eM = e),
          X[8] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(l.A, { id: "dictation.setup.demo.loadingGuidance", defaultMessage: "Just a moment" })),
              (X[8] = t))
            : (t = X[8]),
          (eS = t))
      } else if (eg) {
        let e, t
        ;(X[9] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(l.A, { id: "dictation.setup.demo.finishing", defaultMessage: "Finishing up" })),
            (X[9] = e))
          : (e = X[9]),
          (eM = e),
          X[10] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(l.A, { id: "dictation.setup.demo.wait", defaultMessage: "Just a moment" })), (X[10] = t))
            : (t = X[10]),
          (eS = t))
      } else if (ew) {
        let e, t
        ;(X[11] !== ex
          ? ((e = ex
              ? (0, i.jsx)(l.A, { id: "dictation.setup.demo.starting", defaultMessage: "Getting ready" })
              : (0, i.jsx)(l.A, { id: "dictation.setup.demo.listening", defaultMessage: "Listening" })),
            (X[11] = ex),
            (X[12] = e))
          : (e = X[12]),
          (eM = e),
          X[13] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, i.jsx)(l.A, { id: "dictation.setup.demo.inserted", defaultMessage: "Release to insert" })),
              (X[13] = t))
            : (t = X[13]),
          (eS = t))
      } else if (et) {
        if (eb) {
          let e
          ;(X[15] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(l.A, { id: "dictation.setup.demo.busy", defaultMessage: "Microphone in use" })),
              (X[15] = e))
            : (e = X[15]),
            (eS = e))
        } else if (ec) {
          let e, t
          ;(X[16] === Symbol.for("react.memo_cache_sentinel")
            ? ((e = (0, i.jsx)(l.A, { id: "dictation.setup.demo.done", defaultMessage: "Just like that" })),
              (X[16] = e))
            : (e = X[16]),
            (eM = e),
            X[17] === Symbol.for("react.memo_cache_sentinel")
              ? ((t = (0, i.jsx)(l.A, {
                  id: "dictation.setup.demo.again",
                  defaultMessage: "Press and hold to try again",
                })),
                (X[17] = t))
              : (t = X[17]),
            (eS = t))
        }
      } else {
        let e
        ;(X[14] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(l.A, {
              id: "dictation.setup.demo.allowMicrophone",
              defaultMessage: "Allow your microphone",
            })),
            (X[14] = e))
          : (e = X[14]),
          (eS = e))
      }
      let ek = "Fn" === ee ? "fn" : ee,
        eA = (ew || eg) && "cursorStill-OXg5U6"
      ;(X[18] !== eA ? ((y = (0, o.A)("cursor-y7MClr", eA)), (X[18] = eA), (X[19] = y)) : (y = X[19]),
        X[20] !== y
          ? ((x = (0, i.jsx)("span", { className: y, "aria-hidden": "true" })), (X[20] = y), (X[21] = x))
          : (x = X[21]))
      let eC = x
      X[22] !== et || X[23] !== ei || X[24] !== ew || X[25] !== en || X[26] !== e_
        ? ((g = function () {
            return !e_ && !ew && (et ? (en?.start(), !0) : (ei(), !1))
          }),
          (X[22] = et),
          (X[23] = ei),
          (X[24] = ew),
          (X[25] = en),
          (X[26] = e_),
          (X[27] = g))
        : (g = X[27])
      let eN = g
      X[28] !== en
        ? ((b = function () {
            el.current && ((el.current = !1), en?.stop())
          }),
          (X[28] = en),
          (X[29] = b))
        : (b = X[29])
      let eE = b
      X[30] !== ew || X[31] !== en
        ? ((v = () => {
            ;((el.current = !1), ew && en?.stop())
          }),
          (X[30] = ew),
          (X[31] = en),
          (X[32] = v))
        : (v = X[32])
      let eP = (0, s.useEffectEvent)(v)
      X[33] !== en ? ((j = () => en?.abort()), (X[33] = en), (X[34] = j)) : (j = X[34])
      let ez = (0, s.useEffectEvent)(j)
      ;(X[35] !== ez || X[36] !== eP
        ? ((w = () => (
            window.addEventListener("blur", eP),
            () => {
              ;(window.removeEventListener("blur", eP), ez())
            }
          )),
          (X[35] = ez),
          (X[36] = eP),
          (X[37] = w))
        : (w = X[37]),
        X[38] === Symbol.for("react.memo_cache_sentinel") ? ((_ = []), (X[38] = _)) : (_ = X[38]),
        (0, s.useEffect)(w, _),
        X[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((M = (0, i.jsxs)("div", {
              className: "lights-bJARJ4",
              "aria-hidden": "true",
              children: [
                (0, i.jsx)("span", { className: "bg-red" }),
                (0, i.jsx)("span", { className: "bg-yellow" }),
                (0, i.jsx)("span", { className: "bg-green" }),
              ],
            })),
            (X[39] = M))
          : (M = X[39]),
        X[40] === Symbol.for("react.memo_cache_sentinel")
          ? ((S = (0, i.jsxs)("div", {
              className: "toolbar-qsuBrI",
              children: [
                M,
                (0, i.jsx)("span", {
                  className: "compose-Ifj_p2",
                  "aria-hidden": "true",
                  children: (0, i.jsx)(d.JSV, {}),
                }),
              ],
            })),
            (X[40] = S))
          : (S = X[40]))
      let eK = !ec && eC
      ;(X[41] === Symbol.for("react.memo_cache_sentinel")
        ? ((k = (0, i.jsx)(l.A, { id: "dictation.setup.demo.noteTitle", defaultMessage: "Weekend plans" })),
          (X[41] = k))
        : (k = X[41]),
        X[42] !== eK
          ? ((A = (0, i.jsxs)("h2", { className: "noteTitle-eqxrmR", children: [eK, k] })), (X[42] = eK), (X[43] = A))
          : (A = X[43]))
      let eT = ec && eC
      ;(X[44] !== eT || X[45] !== ec
        ? ((C = (0, i.jsxs)("p", { className: "transcript-lN12GX", "aria-live": "polite", children: [ec, eT] })),
          (X[44] = eT),
          (X[45] = ec),
          (X[46] = C))
        : (C = X[46]),
        X[47] !== A || X[48] !== C
          ? ((N = (0, i.jsxs)("div", {
              className: "notes-zB7oh3",
              children: [S, (0, i.jsxs)("div", { className: "paper-KEP2FZ", children: [A, C] })],
            })),
            (X[47] = A),
            (X[48] = C),
            (X[49] = N))
          : (N = X[49]))
      let eB = (ew || eg) && "barVisible-nC5HlD"
      X[50] !== eB ? ((E = (0, o.A)("bar-sjG5Tr", eB)), (X[50] = eB), (X[51] = E)) : (E = X[51])
      let eD = eg ? "transcribing" : "listening",
        eF = eg && "hidden"
      return (
        X[52] !== eF ? ((P = (0, o.A)("h-4 min-w-0 flex-1 text-default", eF)), (X[52] = eF), (X[53] = P)) : (P = X[53]),
        X[54] !== P || X[55] !== ey
          ? ((z = (0, i.jsx)("canvas", { ref: ey, className: P })), (X[54] = P), (X[55] = ey), (X[56] = z))
          : (z = X[56]),
        X[57] !== eg
          ? ((K = eg && (0, i.jsx)(u.y, { className: "icon-xs text-secondary" })), (X[57] = eg), (X[58] = K))
          : (K = X[58]),
        X[59] !== eD || X[60] !== z || X[61] !== K
          ? ((T = (0, i.jsxs)(m.C, { status: eD, children: [z, K] })),
            (X[59] = eD),
            (X[60] = z),
            (X[61] = K),
            (X[62] = T))
          : (T = X[62]),
        X[63] !== E || X[64] !== T
          ? ((B = (0, i.jsx)("div", { className: E, "aria-hidden": "true", children: T })),
            (X[63] = E),
            (X[64] = T),
            (X[65] = B))
          : (B = X[65]),
        X[66] !== N || X[67] !== B
          ? ((D = (0, i.jsxs)("div", { className: "scene-UleMFB", children: [N, B] })),
            (X[66] = N),
            (X[67] = B),
            (X[68] = D))
          : (D = X[68]),
        X[69] === Symbol.for("react.memo_cache_sentinel")
          ? ((F = (0, o.A)("key-h2Wi5K", "cursor-interaction")), (X[69] = F))
          : (F = X[69]),
        X[70] !== er || X[71] !== ee
          ? ((I = er.formatMessage(
              { id: "dictation.setup.demo.tryKey", defaultMessage: "Hold the {shortcut} button to try dictation" },
              { shortcut: ee },
            )),
            (X[70] = er),
            (X[71] = ee),
            (X[72] = I))
          : (I = X[72]),
        X[73] !== eN
          ? ((q = (e) => {
              0 === e.button && eN() && ((el.current = !0), e.currentTarget.setPointerCapture(e.pointerId))
            }),
            (X[73] = eN),
            (X[74] = q))
          : (q = X[74]),
        X[75] !== en
          ? ((G = () => {
              ;((el.current = !1), en?.abort())
            }),
            (X[75] = en),
            (X[76] = G))
          : (G = X[76]),
        X[77] !== eN || X[78] !== ew || X[79] !== en
          ? ((R = (e) => {
              ;("Escape" === e.key && ew && (e.stopPropagation(), (el.current = !1), en?.abort()),
                (0, h.E)(e.code, "Space", "Enter") && (e.preventDefault(), !e.repeat && eN() && (el.current = !0)))
            }),
            (X[77] = eN),
            (X[78] = ew),
            (X[79] = en),
            (X[80] = R))
          : (R = X[80]),
        X[81] !== eE
          ? ((L = (e) => {
              ;(0, h.E)(e.code, "Space", "Enter") && (e.preventDefault(), eE())
            }),
            (X[81] = eE),
            (X[82] = L))
          : (L = X[82]),
        X[83] !== eN || X[84] !== ew || X[85] !== en
          ? ((U = (e) => {
              0 === e.detail && (ew ? en?.stop() : eN())
            }),
            (X[83] = eN),
            (X[84] = ew),
            (X[85] = en),
            (X[86] = U))
          : (U = X[86]),
        X[87] !== ee
          ? ((O = "Fn" === ee && (0, i.jsx)("span", { className: "globe-t1Rubu", children: (0, i.jsx)(d.ZEl, {}) })),
            (X[87] = ee),
            (X[88] = O))
          : (O = X[88]),
        X[89] !== ek
          ? ((W = (0, i.jsx)("span", { className: "keyLabel-TD6yxz", children: ek })), (X[89] = ek), (X[90] = W))
          : (W = X[90]),
        X[91] !== ew ||
        X[92] !== eE ||
        X[93] !== I ||
        X[94] !== q ||
        X[95] !== G ||
        X[96] !== R ||
        X[97] !== L ||
        X[98] !== U ||
        X[99] !== O ||
        X[100] !== W ||
        X[101] !== e_
          ? ((J = (0, i.jsxs)("button", {
              className: F,
              type: "button",
              "aria-label": I,
              "aria-describedby": "dictation-demo-guidance",
              "aria-pressed": ew,
              "aria-disabled": e_,
              onPointerDown: q,
              onPointerUp: eE,
              onPointerCancel: G,
              onLostPointerCapture: eE,
              onBlur: eE,
              onKeyDown: R,
              onKeyUp: L,
              onClick: U,
              children: [O, W],
            })),
            (X[91] = ew),
            (X[92] = eE),
            (X[93] = I),
            (X[94] = q),
            (X[95] = G),
            (X[96] = R),
            (X[97] = L),
            (X[98] = U),
            (X[99] = O),
            (X[100] = W),
            (X[101] = e_),
            (X[102] = J))
          : (J = X[102]),
        X[103] !== eM ? ((V = (0, i.jsx)("strong", { children: eM })), (X[103] = eM), (X[104] = V)) : (V = X[104]),
        X[105] !== eS ? (($ = (0, i.jsx)("span", { children: eS })), (X[105] = eS), (X[106] = $)) : ($ = X[106]),
        X[107] !== V || X[108] !== $
          ? ((H = (0, i.jsxs)("div", {
              id: "dictation-demo-guidance",
              className: "guidance-mKLCxe",
              role: "status",
              children: [V, $],
            })),
            (X[107] = V),
            (X[108] = $),
            (X[109] = H))
          : (H = X[109]),
        X[110] !== J || X[111] !== H
          ? ((Y = (0, i.jsxs)("div", { className: "controls-C1XZQX", children: [J, H] })),
            (X[110] = J),
            (X[111] = H),
            (X[112] = Y))
          : (Y = X[112]),
        X[113] !== ev || X[114] !== ej || X[115] !== eg || X[116] !== es || X[117] !== en
          ? ((Z =
              null != ej &&
              (0, i.jsxs)("div", {
                className: "mt-4 flex flex-col items-center gap-2 text-center text-sm text-secondary",
                role: "alert",
                children: [
                  (0, i.jsx)("p", { children: ej }),
                  (es || ev) &&
                    (0, i.jsx)(c.$, {
                      size: "compact",
                      disabled: eg,
                      onClick: () => {
                        es ? window.location.reload() : en?.retry()
                      },
                      children: (0, i.jsx)(l.A, { id: "dictation.setup.demo.retry", defaultMessage: "Try again" }),
                    }),
                ],
              })),
            (X[113] = ev),
            (X[114] = ej),
            (X[115] = eg),
            (X[116] = es),
            (X[117] = en),
            (X[118] = Z))
          : (Z = X[118]),
        X[119] !== D || X[120] !== Y || X[121] !== Z
          ? ((Q = (0, i.jsxs)("div", { className: "w-full", children: [D, Y, Z] })),
            (X[119] = D),
            (X[120] = Y),
            (X[121] = Z),
            (X[122] = Q))
          : (Q = X[122]),
        Q
      )
    }
  },
  SJoB(e, t, a) {
    a.d(t, { initializeDictationSetup: () => A })
    var i = a("aPIw"),
      n = a("WSqI"),
      o = a("alUj"),
      s = a("YgBJ"),
      r = a("V6y6"),
      l = a("AApV"),
      c = a("gbzJ"),
      d = a("ay3C"),
      u = a("z37S"),
      m = a("WFY2"),
      h = a("meUz"),
      p = a("W0tK"),
      f = a("ncZO")
    async function y(e) {
      let [t, a, i, n, o, s] = await Promise.all([
          e?.read(h.Szl.localeOverride.key),
          e?.read(h.oKj.theme.key),
          e?.read(h.oKj.lightChromeTheme.key),
          e?.read(h.oKj.darkChromeTheme.key),
          e?.read(h.oKj.lightCodeThemeId.key),
          e?.read(h.oKj.darkCodeThemeId.key),
        ]).catch(
          (e) => (m.v.warning("Could not read dictation setup appearance", { safe: {}, sensitive: { error: e } }), []),
        ),
        r = h.Szl.localeOverride.schema.safeParse(t?.effective).data ?? navigator.language,
        l = (0, p.UK)(r)
      return {
        locale: l?.locale ?? r,
        messages:
          null == l
            ? void 0
            : await (0, p.d5)(l).catch((e) => {
                m.v.warning("Could not load dictation setup translations", { safe: {}, sensitive: { error: e } })
              }),
        appearanceMode: h.oKj.theme.schema.safeParse(a?.effective).data ?? h.oKj.theme.default,
        themes: {
          light: (0, f.e8)(
            h.oKj.lightChromeTheme.schema.safeParse(i?.effective).data,
            "light",
            h.oKj.lightCodeThemeId.schema.safeParse(o?.effective).data,
          ),
          dark: (0, f.e8)(
            h.oKj.darkChromeTheme.schema.safeParse(n?.effective).data,
            "dark",
            h.oKj.darkCodeThemeId.schema.safeParse(s?.effective).data,
          ),
        },
      }
    }
    var x = a("niyd"),
      g = a("Qj3r"),
      b = a("yC2B"),
      v = a("GrLh"),
      j = a("BxtS"),
      w = a("v5Gb")
    function _(e) {
      let t,
        a = (0, x.c)(3),
        i = (0, l.useSyncExternalStore)(S, k, k)
      return (
        a[0] !== e || a[1] !== i
          ? ((t = i ? (0, o.jsx)(M, { ...e }) : null), (a[0] = e), (a[1] = i), (a[2] = t))
          : (t = a[2]),
        t
      )
    }
    function M(e) {
      let t,
        a,
        i,
        n,
        s,
        r,
        c,
        d = (0, x.c)(19),
        { service: u, settings: m, queryCache: h, presentation: p } = e
      ;(d[0] === Symbol.for("react.memo_cache_sentinel")
        ? ((t = ["dictation-setup-presentation"]), (d[0] = t))
        : (t = d[0]),
        d[1] !== m ? ((a = () => y(m)), (d[1] = m), (d[2] = a)) : (a = d[2]),
        d[3] !== p || d[4] !== a
          ? ((i = {
              queryKey: t,
              queryFn: a,
              initialData: p,
              staleTime: 0,
              retry: !1,
              networkMode: "always",
              refetchOnMount: "always",
            }),
            (d[3] = p),
            (d[4] = a),
            (d[5] = i))
          : (i = d[5]))
      let { data: _ } = (0, g.I)(i)
      return (
        d[6] !== _.appearanceMode || d[7] !== _.locale || d[8] !== _.themes
          ? ((n = () => {
              ;((document.documentElement.lang = _.locale), (document.documentElement.dir = (0, b.b)(_.locale)))
              let e = () => {
                let e =
                  "system" === _.appearanceMode
                    ? ((0, j.PN)() ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"))
                    : _.appearanceMode
                ;(0, f.e0)(document, _.themes, e)
              }
              return (e(), (0, j.We)(e))
            }),
            (d[6] = _.appearanceMode),
            (d[7] = _.locale),
            (d[8] = _.themes),
            (d[9] = n))
          : (n = d[9]),
        d[10] !== _ ? ((s = [_]), (d[10] = _), (d[11] = s)) : (s = d[11]),
        (0, l.useLayoutEffect)(n, s),
        d[12] !== h || d[13] !== u
          ? ((r = (0, o.jsx)(w.GlobalDictationSetupWindow, { service: u, queryCache: h })),
            (d[12] = h),
            (d[13] = u),
            (d[14] = r))
          : (r = d[14]),
        d[15] !== _.locale || d[16] !== _.messages || d[17] !== r
          ? ((c = (0, o.jsx)(v.t, { locale: _.locale, messages: _.messages, children: r })),
            (d[15] = _.locale),
            (d[16] = _.messages),
            (d[17] = r),
            (d[18] = c))
          : (c = d[18]),
        c
      )
    }
    function S(e) {
      return (
        document.addEventListener("visibilitychange", e),
        () => document.removeEventListener("visibilitychange", e)
      )
    }
    function k() {
      return "hidden" !== document.visibilityState
    }
    async function A() {
      let e = { stack: [], error: void 0, hasError: !1 }
      try {
        let t = (0, i._)(e, new DisposableStack(), !1),
          a = t.use((0, d.o)(new u.d())),
          [n, h, p] = await Promise.all([a.services.globalDictationSetup, a.services.settings, a.services.queryCache])
        ;(t.use(n), t.use(h), t.use(p))
        let f = await y(h),
          x = new s.E()
        t.defer(() => x.clear())
        let g = (0, c.$M)()
        ;((document.documentElement.dataset.codexWindowType = "electron"),
          (document.documentElement.dataset.windowType = "electron"),
          (document.documentElement.dataset.codexOs = g),
          (document.documentElement.dataset.codexWindowChrome = (0, c.jy)("electron", g)),
          document.documentElement.classList.add("compact-window"))
        let b = t.move()
        return (
          window.addEventListener("pagehide", () => b.dispose(), { once: !0 }),
          m.v.info("Dictation setup renderer initialized", { safe: { elapsedMs: Math.round(performance.now()) } }),
          (0, o.jsx)(l.StrictMode, {
            children: (0, o.jsx)(r.Ht, {
              client: x,
              children: (0, o.jsx)(_, { service: n, settings: h, queryCache: p, presentation: f }),
            }),
          })
        )
      } catch (t) {
        ;((e.error = t), (e.hasError = !0))
      } finally {
        ;(0, n._)(e)
      }
    }
  },
  v5Gb(e, t, a) {
    a.d(t, { GlobalDictationSetupWindow: () => k })
    var i = a("alUj"),
      n = a("niyd"),
      o = a("Qj3r"),
      s = a("AApV"),
      r = a("Uokk"),
      l = a("Kfzx"),
      c = a("GaA7"),
      d = a("WFY2"),
      u = a("xvF4")
    let m = (0, u.a)({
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
      h = (0, u.a)({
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
    var f = a("ygO2"),
      y = a("HOLv"),
      x = a("bVeK"),
      g = a("Bbed"),
      b = a("jDEJ"),
      v = a("h5BB"),
      j = a("hYPy")
    let w = (0, g._)(
      async () =>
        (
          await Promise.all([
            a.e(364086),
            a.e(124660),
            a.e(290032),
            a.e(677686),
            a.e(563538),
            a.e(177121),
            a.e(945204),
            a.e(863972),
            a.e(773276),
            a.e(897228),
            a.e(448563),
            a.e(880972),
            a.e(23568),
            a.e(599846),
            a.e(127431),
          ]).then(() => a("bKwR"))
        ).loadSetupDictationDemo(),
      { fallback: (e) => e.fallback, errorFallback: (e) => (0, i.jsx)(j.S, { ...e, loadFailed: !0 }) },
    )
    function _(e) {
      let t,
        a,
        o,
        s,
        l,
        c,
        d,
        u,
        x,
        g,
        v,
        j,
        w,
        _,
        k,
        A,
        C,
        N,
        E,
        P,
        z,
        K,
        T,
        B,
        D,
        F,
        I,
        q = (0, n.c)(69),
        {
          onClose: G,
          state: R,
          pending: L,
          error: U,
          onRequestPermission: O,
          onFinish: W,
          onRetry: J,
          demoEnabled: V,
        } = e,
        $ = void 0 !== V && V,
        H = R?.microphone === "granted",
        Y = R?.inputMonitoring === "granted",
        Z = R?.accessibility === !0,
        Q = H && Y && Z,
        X = L || null == R || !R.supported
      ;(q[0] !== G
        ? ((t = (e) => {
            "Escape" === e.key && G()
          }),
          (q[0] = G),
          (q[1] = t))
        : (t = q[1]),
        q[2] !== Q || q[3] !== X || q[4] !== W
          ? ((a = (e) => {
              ;(e.preventDefault(), Q && !X && W())
            }),
            (q[2] = Q),
            (q[3] = X),
            (q[4] = W),
            (q[5] = a))
          : (a = q[5]),
        q[6] === Symbol.for("react.memo_cache_sentinel")
          ? ((o = (0, i.jsx)("div", { className: "titlebar-LGwwMg", "aria-hidden": !0 })), (q[6] = o))
          : (o = q[6]),
        q[7] === Symbol.for("react.memo_cache_sentinel")
          ? ((s = (0, i.jsx)("header", {
              className: "text-center",
              children: (0, i.jsx)("h1", {
                id: "dictation-setup-title",
                className: "title-Sb5LS_",
                children: (0, i.jsx)(r.A, { id: "dictation.setupPrototype.title", defaultMessage: "Dictate anywhere" }),
              }),
            })),
            (q[7] = s))
          : (s = q[7]),
        q[8] === Symbol.for("react.memo_cache_sentinel") ? ((l = (0, b.X)("Fn", !0)), (q[8] = l)) : (l = q[8]),
        q[9] !== O ? ((c = () => O("microphone")), (q[9] = O), (q[10] = c)) : (c = q[10]),
        q[11] !== $ || q[12] !== X || q[13] !== H || q[14] !== c
          ? ((d = (0, i.jsx)(S, {
              shortcut: l,
              microphoneGranted: H,
              disabled: X,
              onRequestMicrophone: c,
              enabled: $,
            })),
            (q[11] = $),
            (q[12] = X),
            (q[13] = H),
            (q[14] = c),
            (q[15] = d))
          : (d = q[15]),
        q[16] !== R
          ? ((u =
              R?.holdHotkey != null &&
              "Fn" !== R.holdHotkey &&
              (0, i.jsx)("p", {
                className: "text-center text-sm text-secondary",
                children: (0, i.jsx)(r.A, {
                  id: "dictation.setup.trialShortcut",
                  defaultMessage: "Use Fn for this demo. Your shortcut in other apps is {shortcut}.",
                  values: { shortcut: (0, b.X)(R.holdHotkey, !0) },
                }),
              })),
            (q[16] = R),
            (q[17] = u))
          : (u = q[17]),
        q[18] === Symbol.for("react.memo_cache_sentinel")
          ? ((x = (0, i.jsx)("div", { className: "microphoneIcon-KWKKWi", children: (0, i.jsx)(y.I, { asset: p }) })),
            (q[18] = x))
          : (x = q[18]))
      let ee = !H,
        et = R?.microphone === "denied" || R?.microphone === "restricted"
      ;(q[19] !== O ? ((g = () => O("microphone")), (q[19] = O), (q[20] = g)) : (g = q[20]),
        q[21] === Symbol.for("react.memo_cache_sentinel")
          ? ((v = (0, i.jsx)(r.A, { id: "dictation.setupPrototype.microphone", defaultMessage: "Microphone" })),
            (j = (0, i.jsx)(r.A, {
              id: "dictation.setupPrototype.microphoneReason",
              defaultMessage: "Allows ChatGPT to record your voice for dictation",
            })),
            (q[21] = v),
            (q[22] = j))
          : ((v = q[21]), (j = q[22])),
        q[23] !== X || q[24] !== H || q[25] !== ee || q[26] !== et || q[27] !== g
          ? ((w = (0, i.jsx)(M, {
              icon: x,
              granted: H,
              next: ee,
              disabled: X,
              openSettings: et,
              onAllow: g,
              label: v,
              description: j,
            })),
            (q[23] = X),
            (q[24] = H),
            (q[25] = ee),
            (q[26] = et),
            (q[27] = g),
            (q[28] = w))
          : (w = q[28]),
        q[29] === Symbol.for("react.memo_cache_sentinel")
          ? ((_ = (0, i.jsx)("div", { className: "keyboardIcon-NCzyIo", children: (0, i.jsx)(y.I, { asset: h }) })),
            (q[29] = _))
          : (_ = q[29]))
      let ea = H && !Y,
        ei = X || R?.inputMonitoring === "unavailable"
      ;(q[30] !== O ? ((k = () => O("inputMonitoring")), (q[30] = O), (q[31] = k)) : (k = q[31]),
        q[32] === Symbol.for("react.memo_cache_sentinel")
          ? ((A = (0, i.jsx)(r.A, {
              id: "dictation.setupPrototype.inputMonitoring",
              defaultMessage: "Input Monitoring",
            })),
            (C = (0, i.jsx)(r.A, {
              id: "dictation.setupPrototype.inputMonitoringReason",
              defaultMessage: "Allows ChatGPT to recognize your shortcut across apps",
            })),
            (q[32] = A),
            (q[33] = C))
          : ((A = q[32]), (C = q[33])),
        q[34] !== Y || q[35] !== ea || q[36] !== ei || q[37] !== k
          ? ((N = (0, i.jsx)(M, { icon: _, granted: Y, next: ea, disabled: ei, onAllow: k, label: A, description: C })),
            (q[34] = Y),
            (q[35] = ea),
            (q[36] = ei),
            (q[37] = k),
            (q[38] = N))
          : (N = q[38]),
        q[39] === Symbol.for("react.memo_cache_sentinel")
          ? ((E = (0, i.jsx)("div", {
              className: "accessibilityIcon-Wd3va1",
              children: (0, i.jsx)(y.I, { asset: m }),
            })),
            (q[39] = E))
          : (E = q[39]))
      let en = H && Y && !Z
      return (
        q[40] !== O ? ((P = () => O("accessibility")), (q[40] = O), (q[41] = P)) : (P = q[41]),
        q[42] === Symbol.for("react.memo_cache_sentinel")
          ? ((z = (0, i.jsx)(r.A, { id: "dictation.setupPrototype.accessibility", defaultMessage: "Accessibility" })),
            (K = (0, i.jsx)(r.A, {
              id: "dictation.setupPrototype.accessibilityReason",
              defaultMessage: "Allows ChatGPT to insert dictated text into the app you\u2019re using",
            })),
            (q[42] = z),
            (q[43] = K))
          : ((z = q[42]), (K = q[43])),
        q[44] !== Z || q[45] !== Q || q[46] !== X || q[47] !== L || q[48] !== en || q[49] !== P
          ? ((T = (0, i.jsx)(M, {
              icon: E,
              granted: Z,
              next: en,
              disabled: X,
              onAllow: P,
              finish: Q,
              checkingShortcut: L,
              label: z,
              description: K,
            })),
            (q[44] = Z),
            (q[45] = Q),
            (q[46] = X),
            (q[47] = L),
            (q[48] = en),
            (q[49] = P),
            (q[50] = T))
          : (T = q[50]),
        q[51] !== w || q[52] !== N || q[53] !== T
          ? ((B = (0, i.jsxs)("div", { className: "permissions-K2sJae", children: [w, N, T] })),
            (q[51] = w),
            (q[52] = N),
            (q[53] = T),
            (q[54] = B))
          : (B = q[54]),
        q[55] !== U || q[56] !== J || q[57] !== L || q[58] !== R
          ? ((D =
              (null != U || null == R) &&
              (0, i.jsxs)("div", {
                className: "feedback-mppBdJ",
                "aria-live": "polite",
                children: [
                  null != U &&
                    (0, i.jsxs)("div", {
                      className: "flex flex-col items-center gap-3",
                      role: "alert",
                      children: [
                        U,
                        null != J &&
                          (0, i.jsx)(f.$, {
                            size: "compact",
                            onClick: J,
                            disabled: L,
                            children: (0, i.jsx)(r.A, { id: "dictation.setup.retry", defaultMessage: "Try again" }),
                          }),
                      ],
                    }),
                  null == U &&
                    null == R &&
                    (0, i.jsx)("p", {
                      children: (0, i.jsx)(r.A, {
                        id: "dictation.setup.checking",
                        defaultMessage: "Checking macOS permissions\u2026",
                      }),
                    }),
                ],
              })),
            (q[55] = U),
            (q[56] = J),
            (q[57] = L),
            (q[58] = R),
            (q[59] = D))
          : (D = q[59]),
        q[60] !== B || q[61] !== D || q[62] !== d || q[63] !== u
          ? ((F = (0, i.jsxs)("div", { className: "content-thxZ0M", children: [s, d, u, B, D] })),
            (q[60] = B),
            (q[61] = D),
            (q[62] = d),
            (q[63] = u),
            (q[64] = F))
          : (F = q[64]),
        q[65] !== t || q[66] !== a || q[67] !== F
          ? ((I = (0, i.jsxs)("form", {
              className: "window-StprZk",
              "aria-labelledby": "dictation-setup-title",
              onKeyDown: t,
              onSubmit: a,
              children: [o, F],
            })),
            (q[65] = t),
            (q[66] = a),
            (q[67] = F),
            (q[68] = I))
          : (I = q[68]),
        I
      )
    }
    function M(e) {
      let t,
        a,
        o,
        l,
        c = (0, n.c)(31),
        {
          icon: d,
          granted: u,
          next: m,
          label: h,
          description: p,
          onAllow: y,
          finish: g,
          checkingShortcut: b,
          disabled: j,
          openSettings: w,
        } = e,
        _ = void 0 !== b && b,
        M = void 0 !== w && w,
        S = (0, s.useId)()
      if (void 0 !== g && g) {
        let e, a
        ;(c[0] !== _
          ? ((e = _
              ? (0, i.jsx)(r.A, { id: "dictation.setup.checkingShortcut", defaultMessage: "Checking shortcut\u2026" })
              : (0, i.jsx)(r.A, { id: "dictation.setupPrototype.done", defaultMessage: "Done" })),
            (c[0] = _),
            (c[1] = e))
          : (e = c[1]),
          c[2] !== j || c[3] !== e
            ? ((a = (0, i.jsx)(f.$, {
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
              (c[4] = a))
            : (a = c[4]),
          (t = a))
      } else if (u) {
        let e
        ;(c[5] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsxs)("span", {
              className: "text-green",
              role: "status",
              children: [
                (0, i.jsx)("span", {
                  className: "sr-only",
                  children: (0, i.jsx)(r.A, {
                    id: "dictation.setupPrototype.permissionAllowed",
                    defaultMessage: "Done",
                  }),
                }),
                (0, i.jsx)(x.jFD, {}),
              ],
            })),
            (c[5] = e))
          : (e = c[5]),
          (t = e))
      } else {
        let e,
          a,
          n,
          o = m && !j ? "next" : "pending",
          s = `${S}-action ${S}-label`,
          l = `${S}-description`,
          d = m ? "primary" : "secondary",
          u = `${S}-action`
        ;(c[6] !== M
          ? ((e = M
              ? (0, i.jsx)(r.A, { id: "dictation.setup.openSettings", defaultMessage: "Open Settings" })
              : (0, i.jsx)(r.A, { id: "dictation.setupPrototype.allow", defaultMessage: "Allow" })),
            (c[6] = M),
            (c[7] = e))
          : (e = c[7]),
          c[8] !== u || c[9] !== e
            ? ((a = (0, i.jsx)("span", { id: u, children: e })), (c[8] = u), (c[9] = e), (c[10] = a))
            : (a = c[10]),
          c[11] !== j ||
          c[12] !== m ||
          c[13] !== y ||
          c[14] !== a ||
          c[15] !== o ||
          c[16] !== s ||
          c[17] !== l ||
          c[18] !== d
            ? ((n = (0, i.jsx)(
                f.$,
                {
                  "aria-labelledby": s,
                  "aria-describedby": l,
                  autoFocus: m,
                  color: d,
                  radius: "full",
                  size: "compact",
                  disabled: j,
                  onClick: y,
                  children: a,
                },
                o,
              )),
              (c[11] = j),
              (c[12] = m),
              (c[13] = y),
              (c[14] = a),
              (c[15] = o),
              (c[16] = s),
              (c[17] = l),
              (c[18] = d),
              (c[19] = n))
            : (n = c[19]),
          (t = n))
      }
      let k = `${S}-label`
      c[20] !== h || c[21] !== k
        ? ((a = (0, i.jsx)("span", { id: k, className: "font-semibold whitespace-normal", children: h })),
          (c[20] = h),
          (c[21] = k),
          (c[22] = a))
        : (a = c[22])
      let A = `${S}-description`
      return (
        c[23] !== p || c[24] !== A
          ? ((o = (0, i.jsx)("span", { id: A, className: "whitespace-normal", children: p })),
            (c[23] = p),
            (c[24] = A),
            (c[25] = o))
          : (o = c[25]),
        c[26] !== t || c[27] !== d || c[28] !== a || c[29] !== o
          ? ((l = (0, i.jsx)(v.B, { variant: "system", icon: d, title: a, subtitle: o, actions: t })),
            (c[26] = t),
            (c[27] = d),
            (c[28] = a),
            (c[29] = o),
            (c[30] = l))
          : (l = c[30]),
        l
      )
    }
    function S(e) {
      let t,
        a,
        o,
        s,
        r = (0, n.c)(9)
      ;(r[0] !== e ? (({ enabled: t, ...a } = e), (r[0] = e), (r[1] = t), (r[2] = a)) : ((t = r[1]), (a = r[2])),
        r[3] !== a ? ((o = (0, i.jsx)(j.S, { ...a })), (r[3] = a), (r[4] = o)) : (o = r[4]))
      let l = o
      return (
        r[5] !== t || r[6] !== l || r[7] !== a
          ? ((s = t ? (0, i.jsx)(w, { ...a, fallback: l }) : l), (r[5] = t), (r[6] = l), (r[7] = a), (r[8] = s))
          : (s = r[8]),
        s
      )
    }
    function k(e) {
      let t,
        a,
        u,
        m,
        h,
        p,
        f,
        y,
        x,
        g,
        b,
        v,
        j,
        w = (0, n.c)(40),
        { service: M, queryCache: S } = e,
        k = M ?? c.appServices?.globalDictationSetup,
        C = S ?? c.appServices?.queryCache
      ;(w[0] === Symbol.for("react.memo_cache_sentinel") ? ((t = ["global-dictation-setup"]), (w[0] = t)) : (t = w[0]),
        w[1] !== k ? ((a = async () => (await k?.getState()) ?? null), (w[1] = k), (w[2] = a)) : (a = w[2]))
      let N = null != k
      w[3] !== a || w[4] !== N
        ? ((u = {
            queryKey: t,
            queryFn: a,
            enabled: N,
            staleTime: 0,
            gcTime: 0,
            retry: !1,
            refetchOnWindowFocus: !1,
            refetchOnReconnect: !1,
            networkMode: "always",
          }),
          (w[3] = a),
          (w[4] = N),
          (w[5] = u))
        : (u = w[5])
      let { data: E, isError: P, refetch: z } = (0, o.I)(u)
      ;(w[6] !== z
        ? ((m = () => {
            let e = () => {
              z()
            }
            return (window.addEventListener("focus", e), () => window.removeEventListener("focus", e))
          }),
          (h = [z]),
          (w[6] = z),
          (w[7] = m),
          (w[8] = h))
        : ((m = w[7]), (h = w[8])),
        (0, s.useEffect)(m, h))
      let K = null != E
      ;(w[9] !== P || w[10] !== K
        ? ((p = () => {
            d.v.info("Dictation setup content rendered", {
              safe: { elapsedMs: Math.round(performance.now()), permissionStateReady: K, isError: P },
            })
          }),
          (f = [P, K]),
          (w[9] = P),
          (w[10] = K),
          (w[11] = p),
          (w[12] = f))
        : ((p = w[11]), (f = w[12])),
        (0, s.useEffect)(p, f))
      let [T, B] = (0, s.useState)(!1),
        [D, F] = (0, s.useState)(!1),
        [I, q] = (0, s.useState)(null)
      w[13] !== T || w[14] !== C || w[15] !== z || w[16] !== k
        ? ((y = async function (e) {
            if (null != k && !T) {
              ;(B(!0), F(!1), q(null))
              try {
                if (null != e) await k.requestPermission(e)
                else {
                  let e = await k.enable()
                  e.success
                    ? (await Promise.all([
                        C?.invalidateQueryCache({ queryKey: ["vscode", "global-dictation-hotkey-state"] }),
                        C?.invalidateQueryCache({ queryKey: l.p }),
                      ]),
                      window.close())
                    : q(e)
                }
              } catch {
                F(!0)
              }
              ;(await z(), B(!1))
            }
          }),
          (w[13] = T),
          (w[14] = C),
          (w[15] = z),
          (w[16] = k),
          (w[17] = y))
        : (y = w[17])
      let G = y
      w[18] !== D
        ? ((x = D
            ? (0, i.jsx)(r.A, {
                id: "dictation.setup.error",
                defaultMessage: "Couldn\u2019t complete dictation setup. Try again.",
              })
            : null),
          (w[18] = D),
          (w[19] = x))
        : (x = w[19])
      let R = x
      if (I?.success === !1)
        switch (I.reason) {
          case "permissions-required": {
            let e
            ;(w[20] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(r.A, {
                  id: "dictation.setup.permissionsRequired",
                  defaultMessage: "Allow all three permissions below, then try again",
                })),
                (w[20] = e))
              : (e = w[20]),
              (R = e))
            break
          }
          case "shortcut-conflict": {
            let e
            ;(w[21] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(r.A, {
                  id: "dictation.setup.shortcutConflict",
                  defaultMessage:
                    "This shortcut is already in use. Choose another shortcut in Settings \u2192 Voice, then return to setup.",
                })),
                (w[21] = e))
              : (e = w[21]),
              (R = e))
            break
          }
          case "shortcut-not-ready": {
            let e
            ;(w[22] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(r.A, {
                  id: "dictation.setup.shortcutNotReady",
                  defaultMessage:
                    "Your shortcut hasn\u2019t connected yet. Try again, or reopen the app if macOS asks you to.",
                })),
                (w[22] = e))
              : (e = w[22]),
              (R = e))
            break
          }
          case "shortcut-unavailable": {
            let e
            ;(w[23] === Symbol.for("react.memo_cache_sentinel")
              ? ((e = (0, i.jsx)(r.A, {
                  id: "dictation.setup.shortcutUnavailable",
                  defaultMessage:
                    "Couldn\u2019t enable this shortcut. Close other app instances using dictation, or choose another shortcut in Settings \u2192 Voice.",
                })),
                (w[23] = e))
              : (e = w[23]),
              (R = e))
          }
        }
      if (null == k || E?.supported === !1) {
        let e
        ;(w[24] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(r.A, {
              id: "dictation.setup.unavailable",
              defaultMessage: "Global dictation isn\u2019t available in this app right now",
            })),
            (w[24] = e))
          : (e = w[24]),
          (R = e))
      } else if (P || E?.inputMonitoring === "unavailable") {
        let e
        ;(w[25] === Symbol.for("react.memo_cache_sentinel")
          ? ((e = (0, i.jsx)(r.A, {
              id: "dictation.setup.readFailed",
              defaultMessage: "Couldn\u2019t check macOS permissions. Try again.",
            })),
            (w[25] = e))
          : (e = w[25]),
          (R = e))
      }
      let L = E ?? void 0
      return (
        w[26] !== G
          ? ((g = (e) => {
              G(e)
            }),
            (b = () => {
              G(null)
            }),
            (w[26] = G),
            (w[27] = g),
            (w[28] = b))
          : ((g = w[27]), (b = w[28])),
        w[29] !== P || w[30] !== z || w[31] !== E?.inputMonitoring
          ? ((v =
              P || E?.inputMonitoring === "unavailable"
                ? () => {
                    z()
                  }
                : void 0),
            (w[29] = P),
            (w[30] = z),
            (w[31] = E?.inputMonitoring),
            (w[32] = v))
          : (v = w[32]),
        w[33] !== R || w[34] !== T || w[35] !== L || w[36] !== g || w[37] !== b || w[38] !== v
          ? ((j = (0, i.jsx)(_, {
              demoEnabled: !0,
              onClose: A,
              state: L,
              pending: T,
              error: R,
              onRequestPermission: g,
              onFinish: b,
              onRetry: v,
            })),
            (w[33] = R),
            (w[34] = T),
            (w[35] = L),
            (w[36] = g),
            (w[37] = b),
            (w[38] = v),
            (w[39] = j))
          : (j = w[39]),
        j
      )
    }
    function A() {
      return window.close()
    }
  },
  xBek(e, t, a) {
    var i = a("alUj"),
      n = a("niyd"),
      o = a("on57"),
      s = a("v2mk"),
      r = a("sG4p")
    a.d(
      t,
      {},
      {
        C: function (e) {
          let t,
            a,
            l,
            c,
            d = (0, n.c)(8)
          return (
            d[0] !== e ? (({ status: a, ...t } = e), (d[0] = e), (d[1] = t), (d[2] = a)) : ((t = d[1]), (a = d[2])),
            d[3] !== a
              ? ((l = (0, o.A)(
                  r.A.darkTheme,
                  "flex items-center overflow-hidden border shadow-lg shadow-black/20 forced-colors:bg-[Canvas] forced-colors:backdrop-blur-none",
                  "idle" !== a &&
                    "transition-[width,height,border-radius,background-color] duration-basic [transition-timing-function:cubic-bezier(0.77,0,0.175,1)] motion-reduce:transition-none",
                  "error" === a ? "draggable" : "no-drag",
                  (0, s.E)(a, "initializing", "idle")
                    ? [r.A.miniSurface, "h-2 w-10 justify-center rounded-[4px] border-text-secondary/70 px-0"]
                    : [r.A.expandedSurface, "border-border/80"],
                  "idle" === a &&
                    "group-hover:h-[30px] group-hover:w-[72px] group-hover:rounded-full group-hover:border-border/80 group-data-[state=delayed-open]:h-[30px] group-data-[state=delayed-open]:w-[72px] group-data-[state=delayed-open]:rounded-full group-data-[state=delayed-open]:border-border/80",
                  {
                    "h-[30px] w-[72px] justify-center rounded-full px-2": (0, s.E)(a, "listening", "transcribing"),
                    "h-8 w-fit max-w-[304px] gap-2 rounded-2xl px-2": "error" === a,
                  },
                )),
                (d[3] = a),
                (d[4] = l))
              : (l = d[4]),
            d[5] !== t || d[6] !== l
              ? ((c = (0, i.jsx)("section", { ...t, className: l })), (d[5] = t), (d[6] = l), (d[7] = c))
              : (c = d[7]),
            c
          )
        },
      },
    )
  },
  h5BB(e, t, a) {
    a.d(t, { B: () => s })
    var i = a("alUj"),
      n = a("niyd")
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
    function s(e) {
      let t,
        a,
        s,
        r,
        l,
        c,
        d = (0, n.c)(21),
        { actions: u, icon: m, subtitle: h, title: p, variant: f } = e,
        y = o[void 0 === f ? "default" : f]
      return (
        d[0] !== y.icon || d[1] !== m
          ? ((t = (0, i.jsx)("div", { className: y.icon, children: m })), (d[0] = y.icon), (d[1] = m), (d[2] = t))
          : (t = d[2]),
        d[3] !== y.title || d[4] !== p
          ? ((a = (0, i.jsx)("div", { className: y.title, children: p })), (d[3] = y.title), (d[4] = p), (d[5] = a))
          : (a = d[5]),
        d[6] !== y.subtitle || d[7] !== h
          ? ((s = null == h ? null : (0, i.jsx)("div", { className: y.subtitle, children: h })),
            (d[6] = y.subtitle),
            (d[7] = h),
            (d[8] = s))
          : (s = d[8]),
        d[9] !== y.copy || d[10] !== a || d[11] !== s
          ? ((r = (0, i.jsxs)("div", { className: y.copy, children: [a, s] })),
            (d[9] = y.copy),
            (d[10] = a),
            (d[11] = s),
            (d[12] = r))
          : (r = d[12]),
        d[13] !== u || d[14] !== y.actions
          ? ((l = (0, i.jsx)("div", { className: y.actions, children: u })),
            (d[13] = u),
            (d[14] = y.actions),
            (d[15] = l))
          : (l = d[15]),
        d[16] !== y.card || d[17] !== t || d[18] !== r || d[19] !== l
          ? ((c = (0, i.jsxs)("div", { className: y.card, children: [t, r, l] })),
            (d[16] = y.card),
            (d[17] = t),
            (d[18] = r),
            (d[19] = l),
            (d[20] = c))
          : (c = d[20]),
        c
      )
    }
  },
  v2mk(e, t, a) {
    a.d(
      t,
      {},
      {
        E: function (e, ...t) {
          return t.includes(e)
        },
        d: function (e, ...t) {
          return t.includes(e.type)
        },
      },
    )
  },
}
//# sourceMappingURL=96823.6a88cf2e66.js.map
