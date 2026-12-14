export const __rspack_esm_ids = [434397]
export const __webpack_modules__ = {
  W2xS(e, t, n) {
    n.d(
      t,
      {},
      {
        B: function (e) {
          if (!e.startsWith("---\n")) return e
          let t = e.indexOf("\n---", 4)
          if (-1 === t) return e
          let n = e.slice(t + 4)
          return n.startsWith("\n") ? n.slice(1) : n
        },
        v: function (e) {
          return e.find((e) => "SKILL.md" === e) ?? [...e].sort().find((e) => e.endsWith("/SKILL.md"))
        },
      },
    )
  },
  OuPJ(e, t, n) {
    let a = {
      document: ["document", "google-docs"],
      presentation: ["presentation", "google-slides"],
      spreadsheet: ["spreadsheet", "google-sheets"],
      site: ["site"],
    }
    function r(e) {
      return a[e]
    }
    n.d(
      t,
      {},
      {
        AH: function (e) {
          switch (e) {
            case "documents":
            case "documents-router":
            case "documents-router@openai-curated-remote":
            case "documents@openai-primary-runtime":
            case "connector_openai_documents":
            case "google-docs":
              return "document"
            case "presentations":
            case "presentations-router":
            case "presentations-router@openai-curated-remote":
            case "presentations@openai-primary-runtime":
            case "connector_openai_presentations":
            case "google-slides":
              return "presentation"
            case "spreadsheets":
            case "spreadsheets-router":
            case "spreadsheets-router@openai-curated-remote":
            case "spreadsheets@openai-primary-runtime":
            case "connector_openai_spreadsheets":
            case "google-sheets":
              return "spreadsheet"
            default:
              return null
          }
        },
        C$: function (e, t) {
          return e.filter((e) => t.includes(e.type))
        },
        IP: function (e, t) {
          let n = r(t),
            a = new Set()
          return e
            .filter(({ template: e, enabled: t }) => !(!t || !n.includes(e.type) || a.has(e.id)) && (a.add(e.id), !0))
            .toSorted((e, t) =>
              e.personal !== t.personal
                ? e.personal
                  ? -1
                  : 1
                : (e.personal && (t.template.createdAt ?? -1 / 0) - (e.template.createdAt ?? -1 / 0)) || 0,
            )
            .map(({ template: e }) => e)
        },
        K$: function e(t) {
          return "string" == typeof t ? "document" === t || "google-docs" === t : t.length > 0 && t.every(e)
        },
        Zk: function (e) {
          return Object.entries(a).find((t) => t[1].some((t) => t === e))?.[0] ?? null
        },
        qt: r,
      },
    )
  },
  N55g(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("AApV"),
      s = n("Uokk"),
      l = n("TUMj"),
      o = n("Fl60")
    n.d(
      t,
      {},
      {
        D: function (e) {
          let t,
            n,
            c = (0, r.c)(6),
            { stage: u, errorClass: d } = e,
            m = (0, l.Rn)(),
            p = (0, i.useContext)(o.b),
            f = p ? "true" : void 0,
            h = p ? (u ?? "") : void 0,
            x = p ? d : void 0
          c[0] === Symbol.for("react.memo_cache_sentinel")
            ? ((t = (0, a.jsx)(s.A, {
                id: "dil.modelWrittenV2.responseFailure",
                defaultMessage: "This response couldn\u2019t load",
              })),
              (c[0] = t))
            : (t = c[0])
          let v = m?.dilFailureAction
          return (
            c[1] !== f || c[2] !== h || c[3] !== x || c[4] !== v
              ? ((n = (0, a.jsxs)("div", {
                  role: "status",
                  "data-dil-render-failed": "",
                  "data-internal-render-dil-render-failure": f,
                  "data-internal-render-dil-v2-failure-stage": h,
                  "data-internal-render-dil-v2-error-class": x,
                  children: [t, v],
                })),
                (c[1] = f),
                (c[2] = h),
                (c[3] = x),
                (c[4] = v),
                (c[5] = n))
              : (n = c[5]),
            n
          )
        },
      },
    )
  },
  KUNU(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("on57"),
      s = n("AApV"),
      l = n("tsSe"),
      o = n("IlRO")
    n.d(
      t,
      {},
      {
        P: function (e) {
          let t,
            c,
            u,
            d,
            m,
            p,
            f,
            h,
            x,
            v,
            g,
            y,
            b,
            j,
            A,
            w,
            M,
            _,
            N,
            k,
            S = (0, r.c)(73),
            {
              className: z,
              glowEnabled: C,
              onDraw: P,
              onRenderError: q,
              onStateSample: $,
              paletteIndex: E,
              placement: V,
              presentation: R,
              presentationAnchorRef: L,
              phase: U,
              previewAudioLevel: W,
              previewTimeMs: O,
              subscribeToAudio: T,
              voiceActivity: H,
            } = e,
            I = void 0 === C || C,
            D = void 0 === E ? 0 : E,
            K = void 0 === R ? "overlay" : R,
            G = void 0 === W ? 0 : W,
            J = void 0 === T ? l.NY : T,
            [F, Y] = (0, s.useState)(!1),
            Z = (0, s.useRef)(null),
            B = (0, s.useRef)(null),
            X = (0, s.useRef)(null),
            Q = (0, s.useRef)(null)
          ;(S[0] !== O ? ("live" !== O && (t = O), (S[0] = O), (S[1] = t)) : (t = S[1]),
            S[2] !== D || S[3] !== U || S[4] !== G || S[5] !== t || S[6] !== H
              ? ((c = { paletteIndex: D, phase: U, previewAudioLevel: G, previewTimeMs: t, voiceActivity: H }),
                (S[2] = D),
                (S[3] = U),
                (S[4] = G),
                (S[5] = t),
                (S[6] = H),
                (S[7] = c))
              : (c = S[7]))
          let ee = (0, s.useRef)(c)
          S[8] !== P || S[9] !== K || S[10] !== G || S[11] !== t
            ? ((u = (e) => {
                "preview" === K || null != t || G > 0 || P?.(e)
              }),
              (S[8] = P),
              (S[9] = K),
              (S[10] = G),
              (S[11] = t),
              (S[12] = u))
            : (u = S[12])
          let et = (0, s.useEffectEvent)(u)
          S[13] !== $ || S[14] !== K || S[15] !== G || S[16] !== t
            ? ((d = (e) => {
                "preview" !== K && null == t && 0 === G && $?.(e)
              }),
              (S[13] = $),
              (S[14] = K),
              (S[15] = G),
              (S[16] = t),
              (S[17] = d))
            : (d = S[17])
          let en = (0, s.useEffectEvent)(d)
          S[18] !== q
            ? ((m = () => {
                ;(Y(!0), q?.())
              }),
              (S[18] = q),
              (S[19] = m))
            : (m = S[19])
          let ea = (0, s.useEffectEvent)(m)
          S[20] !== V || S[21] !== L
            ? ((p = (e) => {
                ;((B.current = e), (null == e || e.dataset.avatarOverlayPlacement === V) && L?.(e, e?.parentElement))
              }),
              (S[20] = V),
              (S[21] = L),
              (S[22] = p))
            : (p = S[22])
          let er = p
          ;(S[23] !== et || S[24] !== ea || S[25] !== en || S[26] !== F || !1 !== S[27] || S[28] !== K
            ? ((f = () => {
                if (F) return
                let e = B.current,
                  t = X.current,
                  a = e?.parentElement
                if (null == e || null == t || null == a) return
                let r = !1,
                  i = null,
                  s = null,
                  l = () => {
                    let n = String(Math.max(1, Math.floor(Math.min(e.clientWidth, e.clientHeight)))) + "px"
                    ;(t.style.width !== n || t.style.height !== n) && ((t.style.width = n), (t.style.height = n))
                  }
                return (
                  l(),
                  "u" > typeof ResizeObserver && (s = new ResizeObserver(l)).observe(e),
                  (async () => (await n.e(317638).then(() => n("HNEj"))).HorizonVoiceOrbController)()
                    .then((e) => {
                      var n, i
                      let s, l
                      return r
                        ? null
                        : e.create(t, {
                            displayScale:
                              ((n = a),
                              (i = t),
                              (s = Math.max(1, Math.min(n.clientWidth, n.clientHeight))),
                              (l = Math.max(1, Math.min(i.clientWidth || s + 40, i.clientHeight || s + 40))),
                              Math.min(1, s / l)),
                            onDraw: (e) => {
                              r || et(e)
                            },
                            onRenderError: () => {
                              r || ea()
                            },
                            onStateSample: void 0,
                            presentation: K,
                          })
                    })
                    .then((e) => {
                      r
                        ? e?.dispose()
                        : null != e && ((i = e), (Z.current = e), e.setAudioLevels(Q.current), e.setInputs(ee.current))
                    })
                    .catch(() => {
                      r || ea()
                    }),
                  () => {
                    ;((r = !0), s?.disconnect(), i?.dispose(), (Z.current = null))
                  }
                )
              }),
              (S[23] = et),
              (S[24] = ea),
              (S[25] = en),
              (S[26] = F),
              (S[27] = !1),
              (S[28] = K),
              (S[29] = f))
            : (f = S[29]),
            S[30] !== F || !1 !== S[31] || S[32] !== K
              ? ((h = [F, !1, K]), (S[30] = F), (S[31] = !1), (S[32] = K), (S[33] = h))
              : (h = S[33]),
            (0, s.useLayoutEffect)(f, h),
            S[34] !== D || S[35] !== U || S[36] !== G || S[37] !== t || S[38] !== H
              ? ((x = () => {
                  let e = { paletteIndex: D, phase: U, previewAudioLevel: G, previewTimeMs: t, voiceActivity: H }
                  ;((ee.current = e), Z.current?.setInputs(e))
                }),
                (S[34] = D),
                (S[35] = U),
                (S[36] = G),
                (S[37] = t),
                (S[38] = H),
                (S[39] = x))
              : (x = S[39]),
            S[40] !== D || S[41] !== U || S[42] !== G || S[43] !== t || S[44] !== H
              ? ((v = [D, U, G, t, H]), (S[40] = D), (S[41] = U), (S[42] = G), (S[43] = t), (S[44] = H), (S[45] = v))
              : (v = S[45]),
            (0, s.useEffect)(x, v))
          let ei = !F && "inactive" !== U
          ;(S[46] !== ei || S[47] !== J
            ? ((g = () => {
                if (!ei) {
                  ;((Q.current = null), Z.current?.setAudioLevels(null))
                  return
                }
                return J((e) => {
                  ;((Q.current = e), Z.current?.setAudioLevels(e))
                })
              }),
              (y = [ei, J]),
              (S[46] = ei),
              (S[47] = J),
              (S[48] = g),
              (S[49] = y))
            : ((g = S[48]), (y = S[49])),
            (0, s.useEffect)(g, y),
            S[50] !== V
              ? ((b = (0, i.A)(
                  "pointer-events-none absolute block h-[calc(100%+40px)] w-[calc(100%+40px)] max-w-none",
                  "center" === V
                    ? "-top-5 -left-5"
                    : [V.endsWith("end") ? "right-0" : "left-0", V.startsWith("top") ? "bottom-0" : "top-0"],
                )),
                (S[50] = V),
                (S[51] = b))
              : (b = S[51]))
          let es = b
          S[52] !== F || S[53] !== D
            ? ((j = F ? (0, o.V)(D) : null), (S[52] = F), (S[53] = D), (S[54] = j))
            : (j = S[54])
          let el = j
          ;(S[55] !== I || S[56] !== D
            ? ((A = I ? `drop-shadow(0 0 4px color-mix(in srgb, ${(0, o.P)(D)} 55%, transparent))` : void 0),
              (S[55] = I),
              (S[56] = D),
              (S[57] = A))
            : (A = S[57]),
            S[58] !== A ? ((w = { filter: A }), (S[58] = A), (S[59] = w)) : (w = S[59]))
          let eo = w
          return (
            S[60] !== z
              ? ((M = (0, i.A)("codex-avatar-root relative h-full w-full", z)), (S[60] = z), (S[61] = M))
              : (M = S[61]),
            S[62] !== eo || S[63] !== el
              ? ((_ =
                  null != el
                    ? (0, a.jsx)("div", {
                        className:
                          "absolute top-1/2 left-1/2 size-[50px] max-h-[calc(100%-40px)] max-w-[calc(100%-40px)] -translate-x-1/2 -translate-y-1/2 rounded-full",
                        "data-testid": "voice-static-orb",
                        style: {
                          background: `linear-gradient(155deg, ${el.fallbackColors[0]}, ${el.fallbackColors[1]} 46%, ${el.fallbackColors[2]})`,
                        },
                      })
                    : (0, a.jsx)("canvas", {
                        ref: X,
                        className:
                          "pointer-events-none absolute top-1/2 left-1/2 block max-w-none -translate-x-1/2 -translate-y-1/2",
                        style: eo,
                      })),
                (S[62] = eo),
                (S[63] = el),
                (S[64] = _))
              : (_ = S[64]),
            S[65] !== es || S[66] !== V || S[67] !== er || S[68] !== _
              ? ((N = (0, a.jsx)("div", { ref: er, className: es, "data-avatar-overlay-placement": V, children: _ })),
                (S[65] = es),
                (S[66] = V),
                (S[67] = er),
                (S[68] = _),
                (S[69] = N))
              : (N = S[69]),
            S[70] !== M || S[71] !== N
              ? ((k = (0, a.jsx)("div", {
                  "aria-hidden": "true",
                  className: M,
                  "data-avatar-mascot": "true",
                  "data-chromatic": "ignore",
                  "data-realtime-voice-orb": !0,
                  "data-testid": "avatar-overlay-voice-orb",
                  children: N,
                })),
                (S[70] = M),
                (S[71] = N),
                (S[72] = k))
              : (k = S[72]),
            k
          )
        },
      },
    )
  },
  IlRO(e, t, n) {
    var a = n("jtJ9")
    let r = [a.l.blue, a.l.blue, a.l.green, a.l.yellow, a.l.pink, a.l.orange, a.l.purple, a.l.black],
      i = new Map()
    function s(e) {
      return r[e] ?? a.l.blue
    }
    n.d(
      t,
      {},
      {
        P: s,
        V: function (e) {
          let t,
            n,
            a,
            r,
            l,
            o,
            c,
            u = s(e),
            d = i.get(u)
          if (null != d) return d
          let m =
            ((t = getComputedStyle(document.documentElement)
              .getPropertyValue(u.slice(4, -1))
              .trim()
              .replace(/^#([\da-f])([\da-f])([\da-f])$/i, "#$1$1$2$2$3$3")),
            (a = (n = [1, 3, 5].map((e) => parseInt(t.slice(e, e + 2), 16))).map((e) => e / 255)),
            (l = (r = n.every((e) => 0 === e) ? [0.08, 0.08, 0.08] : a).map((e) => Math.max(0, e + 0.9465623 - 1))),
            (o = r.map((e) => {
              let t = e <= 0.25 ? ((16 * e - 12) * e + 4) * e : Math.sqrt(e)
              return e + 0.79764306 * (t - e)
            })),
            (c = r.map((e) => 1 - (1 - e) * (1 - 0.63704175))),
            {
              accentColor: [...a, 1],
              fallbackColors: [
                `rgb(${l.map((e) => 255 * e).join(" ")})`,
                `rgb(${o.map((e) => 255 * e).join(" ")} / 98%)`,
                `rgb(${c.map((e) => 255 * e).join(" ")} / 98%)`,
              ],
            })
          return (i.set(u, m), m)
        },
      },
    )
  },
  atrN(e, t, n) {
    n.d(t, { W: () => h })
    var a = n("alUj"),
      r = n("niyd"),
      i = n("on57"),
      s = n("kCJ5"),
      l = n("rxNx"),
      o = n("nucZ"),
      c = n("AApV")
    let u = 2 * Math.PI * (1088 / 520),
      d = 0.7332121111929343 * u,
      m = Math.atan(d / (0.68 * u)) / d,
      p = (1.06 - 1) / ((Math.exp(-0.68 * u * m) * Math.sin(d * m)) / d)
    var f = n("Mbqw")
    function h(e) {
      let t,
        n,
        m,
        h,
        y,
        b,
        j,
        A,
        w,
        M,
        _,
        N,
        k,
        S,
        z,
        C,
        P,
        q,
        $,
        E,
        V = (0, r.c)(63),
        { isConnecting: R, onHandoffComplete: L, orb: U, orbDiameter: W, reduceMotion: O } = e,
        T = (0, c.useRef)(null),
        H = (0, c.useRef)(!1),
        I = (0, c.useRef)(!1),
        D = (0, s.d)(+!R),
        K = (0, s.d)(50)
      V[0] !== D || V[1] !== W || V[2] !== K
        ? ((t = () =>
            (function (e, t, n) {
              let a = Math.max(0, e)
              if (a >= 1125) return n
              if (a <= 325) {
                let e = a / 325
                return t + e ** 2 * (3 - 2 * e) * (12 - t)
              }
              let r = 12 / n
              if (a <= 520) {
                let e = Math.max(1 - r, 1e-4),
                  i = (((6 * (t / n - r)) / 0.10562500000000001) * (0.038025 / e)) / 2,
                  s = 1 - i,
                  l = (0.195 * p) / e - 2 * i - 3 * s,
                  o = ((-1.36 * u * p * 0.038025) / e - 2 * i - 6 * s - 6 * l) / 2,
                  c = l - 2 * o,
                  d = (a - 325) / 195
                return n * (r + (1 - r) * (d ** 2 * (o * d ** 3 + c * d ** 2 + (s - o - c) * d + i)))
              }
              let i = (a - 520) / 1e3
              return n * (1 + (p / d) * Math.exp(-0.68 * u * i) * Math.sin(d * i))
            })(1125 * D.get(), K.get(), W)),
          (V[0] = D),
          (V[1] = W),
          (V[2] = K),
          (V[3] = t))
        : (t = V[3])
      let G = (0, l.G)(t),
        J = (0, l.G)(D, v),
        F = (0, l.G)(J, x)
      V[4] !== W ? ((n = (e) => e / W), (V[4] = W), (V[5] = n)) : (n = V[5])
      let Y = (0, l.G)(G, n)
      V[6] !== G || V[7] !== K ? ((m = () => G.get() / K.get()), (V[6] = G), (V[7] = K), (V[8] = m)) : (m = V[8])
      let Z = (0, l.G)(m)
      V[9] !== D || V[10] !== R || V[11] !== L || V[12] !== O
        ? ((h = () => {
            R || (!O && 1 > D.get()) || H.current || ((H.current = !0), L?.())
          }),
          (V[9] = D),
          (V[10] = R),
          (V[11] = L),
          (V[12] = O),
          (V[13] = h))
        : (h = V[13])
      let B = h,
        X = (0, c.useEffectEvent)(B)
      ;(V[14] !== X || V[15] !== R
        ? ((y = () => {
            if (R) return
            let e = requestAnimationFrame(X)
            return () => {
              cancelAnimationFrame(e)
            }
          }),
          (V[14] = X),
          (V[15] = R),
          (V[16] = y))
        : (y = V[16]),
        V[17] !== R ? ((b = [R]), (V[17] = R), (V[18] = b)) : (b = V[18]),
        (0, c.useEffect)(y, b),
        V[19] !== W ? ((j = { height: W, width: W }), (V[19] = W), (V[20] = j)) : (j = V[20]))
      let Q = O ? f.TU : f.Eq,
        ee = R && "pointer-events-none"
      ;(V[21] !== ee ? ((A = (0, i.A)("absolute inset-0", ee)), (V[21] = ee), (V[22] = A)) : (A = V[22]),
        V[23] !== J || V[24] !== Y
          ? ((w = { opacity: J, scale: Y }), (V[23] = J), (V[24] = Y), (V[25] = w))
          : (w = V[25]),
        V[26] !== U || V[27] !== A || V[28] !== w
          ? ((M = (0, a.jsx)(o.P.div, { className: A, style: w, children: U })),
            (V[26] = U),
            (V[27] = A),
            (V[28] = w),
            (V[29] = M))
          : (M = V[29]),
        V[30] !== F || V[31] !== Z
          ? ((_ = { opacity: F, scale: Z }), (V[30] = F), (V[31] = Z), (V[32] = _))
          : (_ = V[32]),
        V[33] !== O ? ((N = (0, a.jsx)(g, { ref: T, reduceMotion: O })), (V[33] = O), (V[34] = N)) : (N = V[34]),
        V[35] !== _ || V[36] !== N
          ? ((k = (0, a.jsx)(o.P.div, {
              className: "pointer-events-none absolute inset-0 flex items-center justify-center",
              style: _,
              children: N,
            })),
            (V[35] = _),
            (V[36] = N),
            (V[37] = k))
          : (k = V[37]))
      let et = +!R
      ;(V[38] !== et ? ((S = { opacity: et }), (V[38] = et), (V[39] = S)) : (S = V[39]),
        V[40] !== R || V[41] !== K
          ? ((z = () => {
              let e = T.current
              if (R) {
                ;((I.current = !1), (H.current = !1), null != e && (e.style.animationPlayState = ""))
                return
              }
              if (((I.current = !0), null == e)) return
              let t = e.getBoundingClientRect().width
              ;(t > 0 && K.set(t), (e.style.animationPlayState = "paused"))
            }),
            (V[40] = R),
            (V[41] = K),
            (V[42] = z))
          : (z = V[42]),
        V[43] !== B || V[44] !== R || V[45] !== O
          ? ((C = () => {
              R || O || !I.current || ((I.current = !1), B())
            }),
            (V[43] = B),
            (V[44] = R),
            (V[45] = O),
            (V[46] = C))
          : (C = V[46]),
        V[47] !== D ? ((P = { opacity: D }), (V[47] = D), (V[48] = P)) : (P = V[48]))
      let en = O ? 0 : R ? 0.325 : 1.125
      return (
        V[49] !== en ? ((q = { duration: en, ease: "linear" }), (V[49] = en), (V[50] = q)) : (q = V[50]),
        V[51] !== S || V[52] !== z || V[53] !== C || V[54] !== P || V[55] !== q
          ? (($ = (0, a.jsx)(o.P.span, {
              "aria-hidden": !0,
              animate: S,
              className: "pointer-events-none absolute size-0",
              initial: !1,
              onAnimationStart: z,
              onAnimationComplete: C,
              style: P,
              transition: q,
            })),
            (V[51] = S),
            (V[52] = z),
            (V[53] = C),
            (V[54] = P),
            (V[55] = q),
            (V[56] = $))
          : ($ = V[56]),
        V[57] !== M || V[58] !== k || V[59] !== $ || V[60] !== j || V[61] !== Q
          ? ((E = (0, a.jsxs)(o.P.div, {
              "aria-hidden": !0,
              className: "relative flex items-center justify-center",
              initial: !1,
              animate: j,
              transition: Q,
              children: [M, k, $],
            })),
            (V[57] = M),
            (V[58] = k),
            (V[59] = $),
            (V[60] = j),
            (V[61] = Q),
            (V[62] = E))
          : (E = V[62]),
        E
      )
    }
    function x(e) {
      return 1 - e
    }
    function v(e) {
      let t
      return (t = Math.min(1, Math.max(0, (1125 * e - 325) / 195))) ** 3 * (t * (6 * t - 15) + 10)
    }
    function g(e) {
      let t,
        n,
        s = (0, r.c)(5),
        { ref: l, reduceMotion: o } = e,
        c = !o && "pulsing-dot"
      return (
        s[0] !== c ? ((t = (0, i.A)("size-[50px] rounded-full bg-text", c)), (s[0] = c), (s[1] = t)) : (t = s[1]),
        s[2] !== l || s[3] !== t
          ? ((n = (0, a.jsx)("div", { ref: l, className: t })), (s[2] = l), (s[3] = t), (s[4] = n))
          : (n = s[4]),
        n
      )
    }
  },
  h0ld(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("RqCy"),
      s = n("nucZ"),
      l = n("PGrW"),
      o = n("Uokk"),
      c = n("To5n"),
      u = n("q3HK"),
      d = n("ygO2"),
      m = n("fUne"),
      p = n("mUDD"),
      f = n("T1PX"),
      h = n("pPxA"),
      x = n("KUNU"),
      v = n("GaA7"),
      g = n("OWtl"),
      y = n("atrN"),
      b = n("XLpU"),
      j = n("kXFg"),
      A = n("Mbqw"),
      w = n("XL6s"),
      M = n("hJzG"),
      _ = n("NolR")
    function N() {}
    function k() {}
    function S() {}
    function z() {}
    function C() {}
    n.d(
      t,
      {},
      {
        RealtimeVoiceLaunchSurface: function (e) {
          let t,
            n,
            P,
            q,
            $,
            E,
            V,
            R,
            L,
            U,
            W = (0, r.c)(97),
            { threadLocator: O } = e,
            T = (0, i.gh)(g.u),
            H = (0, c.zy)(),
            I = (0, l.L7)((0, i.yv)(j.RJ)),
            D = (0, l.L7)((0, i.yv)(b._A)),
            K = (0, l.L7)((0, i.yv)(w.qE)),
            G = (0, f.I)(),
            J = (0, _.w)(),
            F =
              null == O
                ? I?.request.source === "composer_button_new_thread" &&
                  (0, j.Yc)(`${H.pathname}${H.search}`, I.originPath, (0, j.uO)(D, K))
                : (0, j.ml)(I, O.conversationId, O.hostId)
          if (null == I || !F) return null
          if ("waiting_for_microphone" === I.phase) {
            let e, t, n, r
            return (
              W[0] === Symbol.for("react.memo_cache_sentinel")
                ? ((e = (0, a.jsx)("p", {
                    className: "text-base font-medium text-default select-none",
                    role: "status",
                    children: (0, a.jsx)(o.A, {
                      id: "realtimeVoice.launch.waitingForMicrophone",
                      defaultMessage: "Waiting for microphone\u2026",
                    }),
                  })),
                  (W[0] = e))
                : (e = W[0]),
              W[1] !== T
                ? ((t = () => {
                    ;(0, j.jS)(T).catch(C)
                  }),
                  (W[1] = T),
                  (W[2] = t))
                : (t = W[2]),
              W[3] === Symbol.for("react.memo_cache_sentinel")
                ? ((n = (0, a.jsx)(o.A, { id: "composer.realtime.cancel.label", defaultMessage: "Cancel" })),
                  (W[3] = n))
                : (n = W[3]),
              W[4] !== t
                ? ((r = (0, a.jsx)("div", {
                    className: "absolute inset-0 z-30 flex items-center justify-center bg-surface",
                    children: (0, a.jsxs)("div", {
                      className: "flex flex-col items-center gap-4 text-center",
                      children: [e, (0, a.jsx)(d.$, { color: "secondary", onClick: t, size: "medium", children: n })],
                    }),
                  })),
                  (W[4] = t),
                  (W[5] = r))
                : (r = W[5]),
              r
            )
          }
          if ("failed" === I.phase && null != I.usageLimit) {
            let e,
              t,
              n,
              r,
              i,
              s,
              l,
              c,
              u,
              f = I.usageLimit.voice_limit_message
            W[6] !== T
              ? ((e = () => {
                  ;(0, j.jS)(T).catch(z)
                }),
                (W[6] = T),
                (W[7] = e))
              : (e = W[7])
            let x = e
            W[8] !== x
              ? ((t = (e) => {
                  e || x()
                }),
                (W[8] = x),
                (W[9] = t))
              : (t = W[9])
            let v = f?.title ?? I.usageLimit.message
            return (
              W[10] !== v
                ? ((n = (0, a.jsx)(m.L3, {
                    className: "text-heading-lg leading-7 font-semibold select-none",
                    variant: "promotional",
                    children: v,
                  })),
                  (W[10] = v),
                  (W[11] = n))
                : (n = W[11]),
              W[12] !== f
                ? ((r =
                    null != f &&
                    (0, a.jsx)(m.rr, {
                      className: "text-onboarding-body text-secondary select-none",
                      asChild: !0,
                      children: (0, a.jsx)(h.o, { children: f.description_markdown }),
                    })),
                  (W[12] = f),
                  (W[13] = r))
                : (r = W[13]),
              W[14] !== n || W[15] !== r
                ? ((i = (0, a.jsxs)("div", { className: "flex flex-col gap-4", children: [n, r] })),
                  (W[14] = n),
                  (W[15] = r),
                  (W[16] = i))
                : (i = W[16]),
              W[17] !== x || W[18] !== f
                ? ((s =
                    null != f && f.buttons.length > 0
                      ? f.buttons.map((e) =>
                          (0, a.jsx)(
                            d.$,
                            {
                              className: "w-full",
                              color: "tertiary" === e.style ? "ghost" : e.style,
                              size: "promotionalAction",
                              onClick: x,
                              children: e.title,
                            },
                            e.action,
                          ),
                        )
                      : (0, a.jsx)(d.$, {
                          className: "w-full",
                          size: "promotionalAction",
                          onClick: x,
                          children: (0, a.jsx)(o.A, { id: "voice.rateLimitModal.dismiss", defaultMessage: "OK" }),
                        })),
                  (W[17] = x),
                  (W[18] = f),
                  (W[19] = s))
                : (s = W[19]),
              W[20] !== s
                ? ((l = (0, a.jsx)(p.Es, { className: "flex-col", children: s })), (W[20] = s), (W[21] = l))
                : (l = W[21]),
              W[22] !== i || W[23] !== l
                ? ((c = (0, a.jsx)(p.R4, {
                    variant: "chatgpt",
                    children: (0, a.jsxs)("div", {
                      className: "flex flex-col gap-8 p-6 pt-14 text-center sm:p-10",
                      children: [i, l],
                    }),
                  })),
                  (W[22] = i),
                  (W[23] = l),
                  (W[24] = c))
                : (c = W[24]),
              W[25] !== t || W[26] !== c
                ? ((u = (0, a.jsx)(m.lG, {
                    open: !0,
                    variant: "centeredText",
                    size: "feature",
                    onOpenChange: t,
                    children: c,
                  })),
                  (W[25] = t),
                  (W[26] = c),
                  (W[27] = u))
                : (u = W[27]),
              u
            )
          }
          if (
            ("composer_button_existing_thread" === I.request.source &&
              "in-window" === I.request.preferredPresentationSurface) ||
            (("composer_button_existing_thread" === I.request.source || null != I.request.pageCompanion) &&
              "failed" !== I.phase)
          )
            return null
          if ("failed" === I.phase) {
            let e,
              t,
              n,
              r,
              i,
              s,
              l,
              c,
              m,
              p,
              f,
              h,
              x,
              g,
              y,
              b,
              A = I.error === j.zW,
              w = v.appServices.systemPermissions
            ;(W[28] !== A
              ? ((e = (0, a.jsx)("h2", {
                  className: "text-base font-medium text-default",
                  children: A
                    ? (0, a.jsx)(o.A, {
                        id: "realtimeVoice.launch.microphonePermissionDeniedTitle",
                        defaultMessage: "Microphone permission denied",
                      })
                    : (0, a.jsx)(o.A, {
                        id: "realtimeVoice.launch.failedTitle",
                        defaultMessage: "Voice chat couldn\u2019t start",
                      }),
                })),
                (W[28] = A),
                (W[29] = e))
              : (e = W[29]),
              W[30] !== I.error || W[31] !== A
                ? ((t = A
                    ? (0, a.jsx)(o.A, {
                        id: "realtimeVoice.launch.microphonePermissionDeniedDescription",
                        defaultMessage: "Allow microphone access in system settings to start a voice chat",
                      })
                    : (0, j.Rr)(I.error) ||
                      (0, a.jsx)(o.A, {
                        id: "realtimeVoice.launch.failedDescription",
                        defaultMessage: "Try again, or go back",
                      })),
                  (W[30] = I.error),
                  (W[31] = A),
                  (W[32] = t))
                : (t = W[32]),
              W[33] !== t
                ? ((n = (0, a.jsx)("p", { className: "text-sm text-secondary", children: t })),
                  (W[33] = t),
                  (W[34] = n))
                : (n = W[34]),
              W[35] !== e || W[36] !== n
                ? ((r = (0, a.jsxs)("div", { className: "flex flex-col gap-1", children: [e, n] })),
                  (W[35] = e),
                  (W[36] = n),
                  (W[37] = r))
                : (r = W[37]),
              W[38] !== A
                ? ((i =
                    A &&
                    null != w &&
                    (0, a.jsx)(d.$, {
                      color: "primary",
                      onClick: () => {
                        w.openMicrophoneSettings().catch(S)
                      },
                      size: "medium",
                      children: (0, a.jsx)(o.A, {
                        id: "realtimeVoice.launch.openMicrophoneSettings",
                        defaultMessage: "Open system settings",
                      }),
                    })),
                  (W[38] = A),
                  (W[39] = i))
                : (i = W[39]))
            let M = A && null != w ? "secondary" : "primary"
            return (
              W[40] !== I.originPath ||
              W[41] !== I.request ||
              W[42] !== I.sourceComposerScope ||
              W[43] !== I.workHomePolicyAcceptance ||
              W[44] !== T
                ? ((s = () => {
                    ;(0, j.eE)(T, I.sourceComposerScope, I.request, I.originPath, I.workHomePolicyAcceptance).catch(k)
                  }),
                  (W[40] = I.originPath),
                  (W[41] = I.request),
                  (W[42] = I.sourceComposerScope),
                  (W[43] = I.workHomePolicyAcceptance),
                  (W[44] = T),
                  (W[45] = s))
                : (s = W[45]),
              W[46] === Symbol.for("react.memo_cache_sentinel")
                ? ((l = (0, a.jsx)(o.A, { id: "realtimeVoice.launch.retry", defaultMessage: "Try again" })),
                  (W[46] = l))
                : (l = W[46]),
              W[47] !== M || W[48] !== s
                ? ((c = (0, a.jsx)(d.$, { color: M, onClick: s, size: "medium", children: l })),
                  (W[47] = M),
                  (W[48] = s),
                  (W[49] = c))
                : (c = W[49]),
              W[50] !== I.error
                ? ((m = () => {
                    ;(0, u.d1)("feedback", "realtime_voice_startup_failure", { feedbackDetails: I.error })
                  }),
                  (W[50] = I.error),
                  (W[51] = m))
                : (m = W[51]),
              W[52] === Symbol.for("react.memo_cache_sentinel")
                ? ((p = (0, a.jsx)(o.A, { id: "realtimeVoice.launch.feedback", defaultMessage: "Send feedback" })),
                  (W[52] = p))
                : (p = W[52]),
              W[53] !== m
                ? ((f = (0, a.jsx)(d.$, { color: "secondary", onClick: m, size: "medium", children: p })),
                  (W[53] = m),
                  (W[54] = f))
                : (f = W[54]),
              W[55] !== T
                ? ((h = () => {
                    ;(0, j.jS)(T).catch(N)
                  }),
                  (W[55] = T),
                  (W[56] = h))
                : (h = W[56]),
              W[57] === Symbol.for("react.memo_cache_sentinel")
                ? ((x = (0, a.jsx)(o.A, { id: "realtimeVoice.launch.back", defaultMessage: "Back" })), (W[57] = x))
                : (x = W[57]),
              W[58] !== h
                ? ((g = (0, a.jsx)(d.$, { color: "secondary", onClick: h, size: "medium", children: x })),
                  (W[58] = h),
                  (W[59] = g))
                : (g = W[59]),
              W[60] !== f || W[61] !== g || W[62] !== i || W[63] !== c
                ? ((y = (0, a.jsxs)("div", {
                    className: "flex flex-wrap justify-center gap-2",
                    children: [i, c, f, g],
                  })),
                  (W[60] = f),
                  (W[61] = g),
                  (W[62] = i),
                  (W[63] = c),
                  (W[64] = y))
                : (y = W[64]),
              W[65] !== y || W[66] !== r
                ? ((b = (0, a.jsx)("div", {
                    className: "absolute inset-0 z-30 flex items-center justify-center bg-surface",
                    children: (0, a.jsxs)("div", {
                      className: "flex flex-col items-center gap-4 text-center",
                      children: [r, y],
                    }),
                  })),
                  (W[65] = y),
                  (W[66] = r),
                  (W[67] = b))
                : (b = W[67]),
              b
            )
          }
          let Y = "active" === D.phase && "main-thread" === D.preferredPresentationSurface,
            Z = "connected" === I.phase && I.handoffComplete,
            B = J && K?.surface === "main-thread" && K.handoff?.from === "global-overlay" ? M.vY : M.Ke,
            X = +!Z
          ;(W[68] !== X ? ((t = { opacity: X }), (W[68] = X), (W[69] = t)) : (t = W[69]),
            W[70] !== Z || W[71] !== I.request || W[72] !== T
              ? ((n = () => {
                  Z && (0, j.hW)(T, I.request)
                }),
                (W[70] = Z),
                (W[71] = I.request),
                (W[72] = T),
                (W[73] = n))
              : (n = W[73]))
          let Q = G ? A.TU : A.sk
          ;(W[74] === Symbol.for("react.memo_cache_sentinel")
            ? ((P = (0, a.jsx)("span", {
                className: "sr-only",
                role: "status",
                children: (0, a.jsx)(o.A, {
                  id: "realtimeVoice.launch.starting",
                  defaultMessage: "Starting voice chat",
                }),
              })),
              (W[74] = P))
            : (P = W[74]),
            W[75] !== B ? ((q = { transform: B }), (W[75] = B), (W[76] = q)) : (q = W[76]),
            W[77] === Symbol.for("react.memo_cache_sentinel")
              ? (($ = { height: 112, width: 112 }), (W[77] = $))
              : ($ = W[77]))
          let ee = !Y
          W[78] !== I.request || W[79] !== T
            ? ((E = () => (0, j.Kj)(T, I.request)), (W[78] = I.request), (W[79] = T), (W[80] = E))
            : (E = W[80])
          let et = "inactive" === D.phase ? "starting" : D.phase,
            en = "inactive" === D.phase ? "idle" : D.activity
          return (
            W[81] !== et || W[82] !== en
              ? ((V = (0, a.jsx)(x.P, {
                  className: "!aspect-square !size-full",
                  glowEnabled: !1,
                  phase: et,
                  placement: "center",
                  voiceActivity: en,
                })),
                (W[81] = et),
                (W[82] = en),
                (W[83] = V))
              : (V = W[83]),
            W[84] !== G || W[85] !== V || W[86] !== ee || W[87] !== E
              ? ((R = (0, a.jsx)("div", {
                  className: "relative flex",
                  style: $,
                  children: (0, a.jsx)(y.W, {
                    isConnecting: ee,
                    onHandoffComplete: E,
                    orb: V,
                    orbDiameter: 112,
                    reduceMotion: G,
                  }),
                })),
                (W[84] = G),
                (W[85] = V),
                (W[86] = ee),
                (W[87] = E),
                (W[88] = R))
              : (R = W[88]),
            W[89] !== R || W[90] !== q
              ? ((L = (0, a.jsx)("div", {
                  className: M.Jn,
                  children: (0, a.jsx)("div", { className: M.$S, style: q, children: R }),
                })),
                (W[89] = R),
                (W[90] = q),
                (W[91] = L))
              : (L = W[91]),
            W[92] !== L || W[93] !== t || W[94] !== n || W[95] !== Q
              ? ((U = (0, a.jsxs)(s.P.div, {
                  animate: t,
                  className: "absolute inset-0 z-30 bg-surface",
                  initial: !1,
                  onAnimationComplete: n,
                  transition: Q,
                  children: [P, L],
                })),
                (W[92] = L),
                (W[93] = t),
                (W[94] = n),
                (W[95] = Q),
                (W[96] = U))
              : (U = W[96]),
            U
          )
        },
      },
    )
  },
  Mbqw(e, t, n) {
    ;(n("V8uZ"),
      n.d(
        t,
        {},
        {
          Eq: { duration: 0.28, ease: [0.33, 1, 0.68, 1] },
          TU: { duration: 0 },
          sk: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
        },
      ))
  },
  hJzG(e, t, n) {
    n.d(
      t,
      {},
      {
        $S: "absolute inset-x-12 top-0 flex flex-col items-center gap-1",
        Jn: "pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto h-52 w-full max-w-[900px] px-12",
        Ke: "translateY(52px)",
        vY: "translateY(-28px)",
      },
    )
  },
  NolR(e, t, n) {
    var a = n("niyd"),
      r = n("XYHU"),
      i = n("hZax")
    n.d(
      t,
      {},
      {
        w: function () {
          let e,
            t = (0, a.c)(2),
            n = (0, i.Zj)("620613358")
          return (t[0] !== n ? ((e = "macOS" === (0, r.tR)() && n), (t[0] = n), (t[1] = e)) : (e = t[1]), e)
        },
      },
    )
  },
  jvxw(e, t, n) {
    var a = n("alUj"),
      r = n("niyd"),
      i = n("on57"),
      s = n("VsZQ"),
      l = n("DcH0"),
      o = n("sDfK")
    function c(e) {
      let t,
        n,
        i = (0, r.c)(8),
        { animate: o, children: c, className: u, style: d } = e,
        m = (0, s.A)()
      return (
        i[0] !== m
          ? ((t = m.formatMessage({ id: "codex.visualization.loading", defaultMessage: "Loading visualization" })),
            (i[0] = m),
            (i[1] = t))
          : (t = i[1]),
        i[2] !== o || i[3] !== c || i[4] !== u || i[5] !== d || i[6] !== t
          ? ((n = (0, a.jsx)(l._, {
              role: "status",
              "aria-label": t,
              className: u,
              animate: o,
              style: d,
              children: c,
            })),
            (i[2] = o),
            (i[3] = c),
            (i[4] = u),
            (i[5] = d),
            (i[6] = t),
            (i[7] = n))
          : (n = i[7]),
        n
      )
    }
    n.d(
      t,
      {},
      {
        EM: function (e) {
          let t,
            n,
            s,
            l,
            u,
            d = (0, r.c)(15),
            { height: m, isWide: p, variant: f } = e,
            h = void 0 === m ? 240 : m,
            x = void 0 !== p && p,
            v = void 0 === f ? "inline" : f,
            g = x && o.A.VisualizationWideBlock
          d[0] !== g ? ((t = (0, i.A)(o.A.VisualizationBlock, g)), (d[0] = g), (d[1] = t)) : (t = d[1])
          let y = x ? "true" : void 0,
            b = x ? "visualization" : void 0,
            j = "inline" === v,
            A = "inline" === v && "rounded-lg border border-subtle"
          return (
            d[2] !== A ? ((n = (0, i.A)("w-full", A)), (d[2] = A), (d[3] = n)) : (n = d[3]),
            d[4] !== h ? ((s = { height: h }), (d[4] = h), (d[5] = s)) : (s = d[5]),
            d[6] !== n || d[7] !== s || d[8] !== j
              ? ((l = (0, a.jsx)(c, { animate: j, className: n, style: s })),
                (d[6] = n),
                (d[7] = s),
                (d[8] = j),
                (d[9] = l))
              : (l = d[9]),
            d[10] !== l || d[11] !== t || d[12] !== y || d[13] !== b
              ? ((u = (0, a.jsx)("div", {
                  className: t,
                  "data-wide-markdown-block": y,
                  "data-wide-markdown-block-kind": b,
                  children: l,
                })),
                (d[10] = l),
                (d[11] = t),
                (d[12] = y),
                (d[13] = b),
                (d[14] = u))
              : (u = d[14]),
            u
          )
        },
        iJ: c,
        ql: function (e) {
          let t,
            n,
            s = (0, r.c)(7),
            { fallback: l, variant: o } = e
          if (null != l) {
            let e
            return (
              s[0] !== l
                ? ((e = (0, a.jsx)("div", { className: "absolute inset-0 z-10", children: l })), (s[0] = l), (s[1] = e))
                : (e = s[1]),
              e
            )
          }
          let u = "inline" === o,
            d = "live" === o ? "inset-0" : "inset-[var(--visualize-paint-gutter)] rounded-lg border border-subtle"
          return (
            s[2] !== d ? ((t = (0, i.A)("absolute z-10", d)), (s[2] = d), (s[3] = t)) : (t = s[3]),
            s[4] !== u || s[5] !== t
              ? ((n = (0, a.jsx)(c, { animate: u, className: t })), (s[4] = u), (s[5] = t), (s[6] = n))
              : (n = s[6]),
            n
          )
        },
      },
    )
  },
}
//# sourceMappingURL=434397.5b47e65af2.js.map
